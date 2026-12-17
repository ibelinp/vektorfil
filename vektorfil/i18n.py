"""Internationalisation (i18n) for VektorFIL.

The interface is translated with Qt's own ``.ts`` / ``.qm`` mechanism: source strings in
the code are English, ``vektorfil/translations/vektorfil_<locale>.qm`` holds the
translations, and Qt's translator files (dialogs, standard buttons) are loaded as well.

Language selection, in order of precedence:

* ``--lang <locale>`` on the command line (e.g. ``--lang zh_CN``),
* the ``VEKTORFIL_LANGUAGE`` environment variable,
* the language saved from the Language menu (``settings.json`` in the user's data folder),
* the system locale.

``system`` means "follow the system locale".  Strings that have no translation fall back
to English, so a partially translated language still works.

Adding a language: create ``vektorfil/translations/vektorfil_<locale>.ts`` with
``python tools/update_translations.py``, translate it (Qt Linguist or a text editor), run
the tool again to compile the ``.qm`` and add the language to ``LANGUAGES`` if it is not
picked up from the ``.qm`` files automatically.  The Language menu lists every
``vektorfil_*.qm`` found in the translations folder.
"""
from __future__ import annotations

import json
import os
from dataclasses import dataclass
from pathlib import Path

from PySide6.QtCore import QCoreApplication, QLibraryInfo, QLocale, QObject, QTranslator, Signal
from PySide6.QtGui import QAction, QActionGroup
from PySide6.QtWidgets import QMenu

from vektorfil import app_paths

ENGLISH = "en"
SYSTEM_LANGUAGE = "system"
DEFAULT_LANGUAGE = ENGLISH
LANGUAGE_ENV = "VEKTORFIL_LANGUAGE"
LANGUAGE_ARG = "--lang"
SETTINGS_KEY = "language"
#: Catalogues loaded for a language, in order.  ``vektorfil`` is the application's own
#: interface; ``pyqtgraph`` covers the Qt widgets (plot context menus, export dialog)
#: that pyqtgraph supplies and translates through QCoreApplication.translate.
CATALOGUES = ("vektorfil", "pyqtgraph")


@dataclass(frozen=True)
class Language:
    """One interface language: internal locale code, English name and native name."""
    code: str
    name: str
    native_name: str


LANGUAGES = (
    Language("en", "English", "English"),
    Language("zh_CN", "Chinese (Simplified)", "简体中文"),
)
LANGUAGE_NAMES = {lang.code: lang.native_name for lang in LANGUAGES}

_current = ENGLISH             # resolved language currently shown
_preference = SYSTEM_LANGUAGE  # "system" or one of the language codes
_translators: list[QTranslator] = []
_installed_for: str | None = None


class _Signals(QObject):
    """Signals emitted when the selection changes; GUI windows rebuild on them."""
    language_changed = Signal(str)      # resolved code that is now in use
    preference_changed = Signal(str)    # "system", "en", "zh_CN", ...


signals = _Signals()


# --------------------------------------------------------------------------- discovery

def translation_dirs() -> list[Path]:
    """Folders that may hold ``vektorfil_<locale>.qm`` files (source tree first)."""
    dirs = [Path(__file__).resolve().parent / "translations",
            app_paths.resource("vektorfil", "translations"),
            app_paths.resource("translations")]
    out, seen = [], set()
    for d in dirs:
        try:
            key = str(d.resolve())
        except OSError:
            key = str(d)
        if key not in seen and d.is_dir():
            seen.add(key)
            out.append(d)
    return out


def catalogue_file(name: str, code: str) -> Path | None:
    """Path of the compiled catalogue *name*_<code>.qm, or None when not installed."""
    for folder in translation_dirs():
        p = folder / f"{name}_{code}.qm"
        if p.is_file():
            return p
    return None


def translation_file(code: str) -> Path | None:
    """Path of the application catalogue for *code*, or None when it is not installed."""
    return catalogue_file("vektorfil", code)


def _qm_languages() -> list[Language]:
    """Languages on top of the built-in list, discovered from extra .qm files."""
    known = {lang.code for lang in LANGUAGES}
    extra: dict[str, Language] = {}
    for folder in translation_dirs():
        for p in folder.glob("vektorfil_*.qm"):
            code = p.stem[len("vektorfil_"):]
            if code in known or code in extra or code.lower() in ("", "en"):
                continue
            native = QLocale(code).nativeLanguageName() or code
            extra[code] = Language(code, native, native)
    return [extra[k] for k in sorted(extra)]


def available_languages() -> list[Language]:
    """English (the source language) plus every language that has a loaded catalogue."""
    out = []
    for lang in LANGUAGES:
        if lang.code == ENGLISH or translation_file(lang.code) is not None:
            out.append(lang)
    out.extend(_qm_languages())
    return out


# --------------------------------------------------------------------------- codes

def normalize_language(code: str | None) -> str | None:
    """Return a locale code, ``'system'``, or None when *code* is not understood.

    Accepts the common spellings users and environments produce (``zh``, ``zh-CN``,
    ``zh_Hans_CN``, ``en_US``, ...).  Only languages with an interface catalogue are
    accepted, in addition to English, the source language.
    """
    if code is None:
        return None
    text = str(code).strip().replace("-", "_")
    low = text.lower()
    if low in ("", "system", "auto", "default"):
        return SYSTEM_LANGUAGE
    available = available_languages()
    # An exact catalogue code always wins, including extra languages added as .qm files.
    for lang in available:
        if low == lang.code.lower():
            return lang.code
    if low in ("en", "en_us", "en_gb", "english"):
        return ENGLISH
    if low in ("zh", "zh_cn", "zh_hans", "zh_hans_cn", "zh_chs", "chinese", "simplified_chinese"):
        return "zh_CN"
    if low.startswith("zh_"):
        # Traditional Chinese variants are not Chinese (Simplified); leave them to fall
        # back to English until a catalogue for them exists (an exact .qm above wins).
        if any(part in low for part in ("tw", "hk", "mo", "hant", "cht")):
            return None
        return "zh_CN"
    if low.startswith("en_"):
        return ENGLISH
    # Language-only spellings ("fr", "de_DE") match a catalogue for that language, e.g.
    # vektorfil_fr_FR.qm, regardless of the region.
    try:
        wanted = QLocale(text).language()
    except (TypeError, ValueError):
        return None
    if wanted != QLocale.Language.C:
        for lang in available:
            if lang.code == ENGLISH:
                continue
            if QLocale(lang.code).language() == wanted:
                return lang.code
    return None


def system_language() -> str:
    """Best supported language for the current system locale (English as fallback)."""
    ui_languages = list(QLocale.system().uiLanguages())
    for candidate in [QLocale.system().name(), *ui_languages]:
        code = normalize_language(candidate)
        if code not in (None, SYSTEM_LANGUAGE):
            return code
    return ENGLISH


def resolve_language(preference: str | None) -> str:
    """Resolve a preference (``'system'`` or a locale) to a concrete locale code."""
    pref = normalize_language(preference) or SYSTEM_LANGUAGE
    if pref == SYSTEM_LANGUAGE:
        return system_language()
    if pref == ENGLISH or translation_file(pref) is not None:
        return pref
    return ENGLISH


def language_native_name(code: str) -> str:
    """Native name shown in the Language menu."""
    for lang in available_languages():
        if lang.code == code:
            return lang.native_name
    return LANGUAGE_NAMES.get(code, code)


def current_language() -> str:
    """Resolved language in use, e.g. ``'en'`` or ``'zh_CN'``."""
    return _current


def current_preference() -> str:
    """Stored preference: ``'system'`` or a locale code."""
    return _preference


# --------------------------------------------------------------------------- persistence

def _read_saved_preference() -> str | None:
    try:
        data = json.loads(app_paths.settings_file().read_text(encoding="utf-8"))
    except (OSError, ValueError, TypeError):
        return None
    if not isinstance(data, dict):
        return None
    pref = normalize_language(data.get(SETTINGS_KEY))
    return pref if pref is not None else None


def _write_saved_preference(preference: str) -> bool:
    """Save the menu choice; failures (read-only disk, sandbox) are not fatal."""
    path = app_paths.settings_file()
    try:
        data = {}
        if path.exists():
            try:
                loaded = json.loads(path.read_text(encoding="utf-8"))
                if isinstance(loaded, dict):
                    data = loaded
            except (OSError, ValueError, TypeError):
                pass
        data[SETTINGS_KEY] = preference
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return True
    except OSError:
        return False


# --------------------------------------------------------------------------- translators

def _qt_translation_file(code: str) -> Path | None:
    try:
        base = Path(QLibraryInfo.path(QLibraryInfo.LibraryPath.TranslationsPath))
    except (AttributeError, TypeError):
        return None
    for name in (f"qtbase_{code}.qm", f"qt_{code}.qm"):
        p = base / name
        if p.is_file():
            return p
    return None


def _clear_translators(app: QCoreApplication | None) -> None:
    global _installed_for
    if app is not None:
        for translator in _translators:
            app.removeTranslator(translator)
    _translators.clear()
    _installed_for = None


def _apply_translators(code: str, app: QCoreApplication | None) -> None:
    """Install the application catalogue and Qt's own translations for *code*."""
    global _installed_for
    _clear_translators(app)
    if app is None or code == ENGLISH:
        _installed_for = code
        return
    for catalogue in CATALOGUES:
        app_file = catalogue_file(catalogue, code)
        if app_file is None:
            continue
        translator = QTranslator()
        if translator.load(str(app_file)):
            app.installTranslator(translator)
            _translators.append(translator)
    qt_file = _qt_translation_file(code)
    if qt_file is not None:
        qt_translator = QTranslator()
        if qt_translator.load(str(qt_file)):
            app.installTranslator(qt_translator)
            _translators.append(qt_translator)
    _installed_for = code


def ensure_installed() -> None:
    """Lazily install translators if a language was selected before an app existed."""
    app = QCoreApplication.instance()
    if app is not None and _installed_for != _current:
        _apply_translators(_current, app)


def install(app: QCoreApplication | None = None, language: str | None = None) -> str:
    """Select and install the startup language; returns the resolved locale code.

    Precedence: explicit *language*, ``VEKTORFIL_LANGUAGE``, the saved menu choice, the
    system locale.  *app* defaults to the existing ``QCoreApplication`` instance; it must
    exist because Qt translators are installed on it.
    """
    global _current, _preference, _installed_for
    app = app or QCoreApplication.instance()
    if app is None:
        raise RuntimeError("i18n.install() needs a QApplication/QCoreApplication instance")

    explicit = normalize_language(language) if language is not None else None
    env = normalize_language(os.environ.get(LANGUAGE_ENV)) if os.environ.get(LANGUAGE_ENV) else None
    pref = explicit or env or _read_saved_preference() or SYSTEM_LANGUAGE
    resolved = resolve_language(pref)
    previous_pref, previous = _preference, _current
    _preference, _current = pref, resolved
    _installed_for = None
    _apply_translators(resolved, app)

    # UI listeners can rebuild their windows on these signals.
    if pref != previous_pref:
        signals.preference_changed.emit(pref)
    if resolved != previous:
        signals.language_changed.emit(resolved)
    elif _installed_for != resolved:       # translator was loaded above; keep state consistent
        _installed_for = resolved
    return resolved


def set_language(language: str, *, persist: bool = False) -> str:
    """Switch the interface language now and notify open windows.

    *language* may be ``'system'`` or a locale code.  With no QApplication yet the
    translators are installed as soon as a window calls :func:`ensure_installed`, so
    tests and scripts can select a language before constructing the GUI.  Returns the
    resolved locale code.  Raises ValueError for an unknown language.
    """
    global _current, _preference
    pref = normalize_language(language)
    if pref is None:
        raise ValueError(f"unsupported language: {language!r}")
    resolved = resolve_language(pref)
    app = QCoreApplication.instance()
    previous_pref, previous = _preference, _current
    _preference, _current = pref, resolved
    if app is not None:
        _apply_translators(resolved, app)
    if persist:
        _write_saved_preference(pref)
    if pref != previous_pref:
        signals.preference_changed.emit(pref)
    if resolved != previous:
        signals.language_changed.emit(resolved)
    return resolved


# --------------------------------------------------------------------------- helpers

def tr(context: str, source: str, disambiguation: str | None = None, n: int = -1) -> str:
    """Translate *source* in *context* (thin wrapper for use outside QObject classes)."""
    if disambiguation is None:
        return QCoreApplication.translate(context, source, None, n)
    return QCoreApplication.translate(context, source, disambiguation, n)


def language_menu(parent, *, object_name: str = "languageMenu") -> QMenu:
    """Build the Language menu used by the main and diplexer windows.

    Each language appears under its native name; a final "Follow system" entry selects
    the system locale.  Choosing an entry switches the language immediately, updates
    every open window through ``signals.language_changed``, and saves the choice.
    """
    menu = QMenu(parent)
    menu.setObjectName(object_name)
    group = QActionGroup(menu)
    group.setExclusive(True)
    for lang in available_languages():
        action = QAction(lang.native_name, menu)
        action.setCheckable(True)
        action.setData(lang.code)
        action.setObjectName(f"language_{lang.code}")
        group.addAction(action)
        menu.addAction(action)
    menu.addSeparator()
    system_action = QAction(menu)
    system_action.setCheckable(True)
    system_action.setData(SYSTEM_LANGUAGE)
    system_action.setObjectName("language_system")
    group.addAction(system_action)
    menu.addAction(system_action)
    retranslate_language_menu(menu)
    menu.aboutToShow.connect(lambda: sync_language_menu(menu))

    def choose(action: QAction) -> None:
        if action.isChecked():
            set_language(action.data(), persist=True)
        sync_language_menu(menu)

    group.triggered.connect(choose)
    sync_language_menu(menu)
    return menu


def retranslate_language_menu(menu: QMenu) -> None:
    """Update the title, "Follow system" entry and tool tips of a Language menu."""
    menu.setTitle(QCoreApplication.translate("LanguageMenu", "&Language"))
    for action in menu.actions():
        code = action.data()
        if not code:
            continue
        if code == SYSTEM_LANGUAGE:
            action.setText(QCoreApplication.translate("LanguageMenu", "Follow system"))
            action.setStatusTip(QCoreApplication.translate(
                "LanguageMenu", "Use the language of the operating system"))
        else:
            action.setStatusTip(QCoreApplication.translate(
                "LanguageMenu", "Switch the interface language"))


def sync_language_menu(menu: QMenu) -> None:
    """Check the entry for the current preference (used when only the preference changes)."""
    for action in menu.actions():
        code = action.data()
        if code:
            action.setChecked(code == _preference)


def pop_language_argument(argv: list[str]) -> str | None:
    """Remove ``--lang <locale>`` / ``--lang=<locale>`` from *argv* and return the value."""
    value = None
    i = 0
    while i < len(argv):
        arg = argv[i]
        if arg == LANGUAGE_ARG:
            if i + 1 < len(argv) and not argv[i + 1].startswith("-"):
                value = argv[i + 1]
                del argv[i:i + 2]
            else:
                del argv[i]            # a bare --lang must not leak into Qt's own arguments
            continue
        if arg.startswith(LANGUAGE_ARG + "="):
            value = arg.split("=", 1)[1]
            del argv[i]
            continue
        i += 1
    return value


__all__ = [
    "CATALOGUES", "DEFAULT_LANGUAGE", "ENGLISH", "LANGUAGES", "LANGUAGE_ARG", "LANGUAGE_ENV", "LANGUAGE_NAMES",
    "SYSTEM_LANGUAGE", "Language", "available_languages", "catalogue_file", "current_language",
    "current_preference", "ensure_installed", "install", "language_menu", "language_native_name",
    "normalize_language", "pop_language_argument", "resolve_language", "retranslate_language_menu",
    "set_language", "signals", "sync_language_menu", "system_language", "tr", "translation_dirs",
    "translation_file",
]
