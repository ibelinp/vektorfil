"""Extract and compile VektorFIL's Qt translation catalogues.

Usage (from the repository root, in the same environment as the program):

    python tools/update_translations.py                 # update + compile zh_CN
    python tools/update_translations.py zh_CN fr_FR     # one or more locales
    python tools/update_translations.py --allow-unfinished zh_CN

The first step runs ``pyside6-lupdate`` (falling back to ``pylupdate6``) over the
package: new strings are added to ``vektorfil/translations/vektorfil_<locale>.ts`` and
obsolete ones are removed, while existing translations are kept.  The second step
compiles that file, and any ``pyqtgraph_<locale>.ts`` catalogue next to it, into the .qm
files read by the application (``pyside6-lrelease``).  The pyqtgraph catalogue localises
the plot context menus and panels that pyqtgraph provides; its source strings belong to
pyqtgraph, so it is updated separately and only compiled here (missing entries simply
stay English).

The Qt command line tools come with PySide6; if they are not on PATH, install PySide6
in the active virtual environment (``pip install -r requirements.txt``) or run the
Qt Linguist binaries from the PySide6 installation.  Translate the .ts files with Qt
Linguist or any text editor before compiling: unfinished messages fall back to English.
"""
from __future__ import annotations

import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "vektorfil"
TRANSLATIONS = SOURCE / "translations"
DEFAULT_LOCALES = ("zh_CN",)


def find_tool(name: str) -> str:
    """Path of a Qt command line tool from PATH or the running Python's Scripts folder."""
    suffixes = (".exe", ".bat", ".cmd") if os.name == "nt" else ("",)
    candidates = [name, name + ".exe"] if os.name == "nt" else [name]
    for suffix in suffixes:
        candidates.append(str(Path(sys.executable).with_name(name + suffix)))
    for candidate in candidates:
        found = shutil.which(candidate)
        if found:
            return found
    raise SystemExit(f"Qt tool '{name}' was not found. Install PySide6 (pip install -r requirements.txt) "
                     f"or run this script from the PySide6 virtual environment.")


def find_first_tool(names: tuple[str, ...]) -> tuple[str, str]:
    """Return (name, path) for the first available Qt tool in *names*."""
    for name in names:
        try:
            return name, find_tool(name)
        except SystemExit:
            continue
    joined = "' / '".join(names)
    raise SystemExit(f"Qt tools '{joined}' were not found. Install PySide6 "
                     f"(pip install -r requirements.txt) or run this script from the PySide6 "
                     f"virtual environment.")


def run(cmd: list[str]) -> None:
    print(">>", " ".join(str(x) for x in cmd), flush=True)
    result = subprocess.run(cmd, cwd=ROOT)
    if result.returncode:
        raise SystemExit(result.returncode)


def main(argv: list[str]) -> int:
    allow_unfinished = "--allow-unfinished" in argv
    locales = [arg for arg in argv if not arg.startswith("-")] or list(DEFAULT_LOCALES)
    TRANSLATIONS.mkdir(parents=True, exist_ok=True)
    update_tool_name, update_tool = find_first_tool(("pyside6-lupdate", "pylupdate6"))
    _, lrelease = find_first_tool(("pyside6-lrelease", "lrelease"))
    for locale in locales:
        ts = TRANSLATIONS / f"vektorfil_{locale}.ts"
        if update_tool_name == "pyside6-lupdate":
            # The Qt lupdate tool only scans Python when asked to (the old Python-only
            # pylupdate6 did this implicitly).
            run([update_tool, "-extensions", "py", "-target-language", locale,
                 str(SOURCE), "-ts", str(ts), "-no-obsolete"])
        else:
            run([update_tool, str(SOURCE), "-ts", str(ts), "--no-obsolete"])
        if not ts.exists():
            raise SystemExit(f"{update_tool_name} did not create {ts}")
        catalogues = [ts] + sorted(TRANSLATIONS.glob(f"pyqtgraph_{locale}.ts"))
        for path in catalogues:
            qm = path.with_suffix(".qm")
            compile_cmd = [lrelease, str(path), "-qm", str(qm)]
            if not allow_unfinished:
                compile_cmd.insert(1, "-fail-on-unfinished")
            run(compile_cmd)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
