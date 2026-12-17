"""Internationalisation: runtime language selection, catalogues and localised UI."""
import json
import os
import re
import time
import xml.etree.ElementTree as ET
from pathlib import Path

import pytest

os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")
QtWidgets = pytest.importorskip("PySide6.QtWidgets")
from PySide6.QtCore import QCoreApplication, QEventLoop  # noqa: E402
from PySide6.QtGui import QAction  # noqa: E402

from vektorfil import app_paths, i18n  # noqa: E402
from vektorfil.filters import FilterSpec, design  # noqa: E402
from vektorfil.filters.design import parse_mask  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="module")
def app():
    return QtWidgets.QApplication.instance() or QtWidgets.QApplication([])


@pytest.fixture(autouse=True)
def english_and_temporary_settings(app, monkeypatch, tmp_path):
    """Every test starts in English and cannot touch the user's real settings file."""
    monkeypatch.delenv(i18n.LANGUAGE_ENV, raising=False)
    monkeypatch.setattr(app_paths, "data_dir", lambda: tmp_path)
    i18n.install(app, "en")
    yield
    i18n.install(app, "en")


def wait_until(app, condition, timeout=60.0):
    t0 = time.time()
    while not condition() and time.time() - t0 < timeout:
        app.processEvents(QEventLoop.AllEvents, 50)
        time.sleep(0.02)
    return condition()


# --------------------------------------------------------------------------- codes

def test_normalize_language_accepts_common_spellings():
    assert i18n.normalize_language("zh_CN") == "zh_CN"
    assert i18n.normalize_language("zh-CN") == "zh_CN"
    assert i18n.normalize_language("zh") == "zh_CN"
    assert i18n.normalize_language("zh_Hans_CN") == "zh_CN"
    assert i18n.normalize_language("en") == "en"
    assert i18n.normalize_language("en_US") == "en"
    assert i18n.normalize_language("system") == "system"
    assert i18n.normalize_language("auto") == "system"
    assert i18n.normalize_language("fr") is None
    assert i18n.normalize_language("zh_TW") is None
    assert i18n.normalize_language(None) is None


def test_catalogue_is_present_and_complete():
    available = {lang.code: lang for lang in i18n.available_languages()}
    assert set(available) >= {"en", "zh_CN"}
    assert available["zh_CN"].native_name == "简体中文"
    # Application strings and the pyqtgraph UI strings (plot context menus etc.) live
    # in separate catalogues; both must be complete.
    for name, minimum in (("vektorfil", 250), ("pyqtgraph", 100)):
        qm_path = i18n.catalogue_file(name, "zh_CN")
        assert qm_path is not None and qm_path.suffix == ".qm"
        assert qm_path.stat().st_size > 1000
        ts = ROOT / "vektorfil" / "translations" / f"{name}_zh_CN.ts"
        root = ET.parse(ts).getroot()
        messages = root.findall(".//message")
        assert len(messages) >= minimum
        unfinished = []
        for message in messages:
            translation = message.find("translation")
            if translation is None or not (translation.text or "").strip() \
                    or translation.get("type") in ("unfinished", "obsolete"):
                unfinished.append(message.findtext("source"))
        assert unfinished == []
        # Named format placeholders must survive translation unchanged.
        def fields(text):
            return sorted(re.findall(r"\{([^{}:]+)(?::[^{}]*)?\}", text))
        for message in messages:
            source = message.findtext("source")
            translation = message.findtext("translation")
            assert fields(source) == fields(translation), source


def test_translation_catalogue_keeps_python_extraction_edge_cases():
    """Guard Python strings that Qt's lupdate scanner only finds outside f-strings."""
    root = ET.parse(ROOT / "vektorfil" / "translations" / "vektorfil_zh_CN.ts").getroot()
    messages = {(context.findtext("name"), message.findtext("source"))
                for context in root.findall("context") for message in context.findall("message")}
    assert {
        ("DiplexerModel", "Diplexer"),
        ("FilterWindow", "Delay"),
        ("FilterWindow", "choose a frequency {side}"),
    } <= messages


def test_project_contains_chinese_user_guide():
    chinese = app_paths.resource("docs", "index.zh-CN.html")
    english = app_paths.resource("docs", "index.html")
    assert chinese.is_file() and english.is_file()
    text = chinese.read_text(encoding="utf-8")
    assert '<html lang="zh-CN">' in text
    assert "VektorFIL 用户指南" in text
    assert "index.html" in text
    assert "index.zh-CN.html" in english.read_text(encoding="utf-8")


# --------------------------------------------------------------------------- runtime

def test_install_loads_chinese_catalogue_and_qt_translations(app):
    assert i18n.install(app, "zh_CN") == "zh_CN"
    assert i18n.current_language() == "zh_CN"
    assert i18n.current_preference() == "zh_CN"
    assert QCoreApplication.translate("FilterTerms", "Chebyshev") == "切比雪夫"
    assert i18n.tr("FilterWindow", "Ready") == "就绪"
    # The pyqtgraph catalogue is loaded as well (plot context menus use its contexts).
    assert QCoreApplication.translate("Exporter", "CSV of original plot data") == "原始绘图数据 CSV"
    # Standard Qt buttons come from the qtbase_zh_CN catalogue.
    box = QtWidgets.QDialogButtonBox(QtWidgets.QDialogButtonBox.Close)
    assert box.button(QtWidgets.QDialogButtonBox.Close).text() == "关闭"
    box.deleteLater()

    assert i18n.install(app, "en") == "en"
    assert i18n.current_language() == "en"
    assert QCoreApplication.translate("FilterTerms", "Chebyshev") == "Chebyshev"
    box_ok = QtWidgets.QDialogButtonBox(QtWidgets.QDialogButtonBox.Ok)
    assert box_ok.button(QtWidgets.QDialogButtonBox.Ok).text() in ("OK", "&OK")
    box_ok.deleteLater()


def test_environment_and_explicit_language(app, monkeypatch):
    monkeypatch.setenv(i18n.LANGUAGE_ENV, "zh_CN")
    assert i18n.install(app) == "zh_CN"
    # An explicit argument (e.g. --lang) has priority over the environment.
    assert i18n.install(app, "en") == "en"


def test_pop_language_argument():
    argv = ["prog", "--lang", "zh_CN", "--selftest"]
    assert i18n.pop_language_argument(argv) == "zh_CN"
    assert argv == ["prog", "--selftest"]
    argv = ["prog", "--lang=zh-CN", "-q"]
    assert i18n.pop_language_argument(argv) == "zh-CN"
    assert argv == ["prog", "-q"]
    argv = ["prog", "--lang"]
    assert i18n.pop_language_argument(argv) is None
    assert argv == ["prog"]
    argv = ["prog", "--lang", "--selftest"]
    assert i18n.pop_language_argument(argv) is None
    assert argv == ["prog", "--selftest"]


def test_saved_preference_is_read_back(app, monkeypatch, tmp_path):
    assert i18n.set_language("zh_CN", persist=True) == "zh_CN"
    settings = json.loads((tmp_path / "settings.json").read_text(encoding="utf-8"))
    assert settings["language"] == "zh_CN"
    assert i18n.install(app, None) == "zh_CN"
    assert i18n.set_language("system", persist=True) == i18n.system_language()
    assert json.loads((tmp_path / "settings.json").read_text(encoding="utf-8"))["language"] == "system"
    # The explicit argument still wins over the stored preference.
    assert i18n.install(app, "en") == "en"


def test_unsupported_language_is_rejected(app):
    with pytest.raises(ValueError):
        i18n.set_language("xx_XX")


# --------------------------------------------------------------------------- GUI

def test_language_menu_switches_the_window_live(app, tmp_path):
    from vektorfil.gui.filter_window import FilterWindow

    w = FilterWindow()
    w.show()
    try:
        w.s_order.setValue(7)
        w.e_fc.setText("150")
        assert w.windowTitle() == "VektorFIL — L-C filter synthesis"
        actions = {a.objectName(): a for a in w.findChildren(QAction)}
        assert "language_zh_CN" in actions and "language_system" in actions
        assert "language_en" in actions
        assert actions["language_zh_CN"].text() == "简体中文"

        actions["language_zh_CN"].trigger()
        assert wait_until(app, lambda: w.result is not None)
        assert i18n.current_language() == "zh_CN"
        assert i18n.current_preference() == "zh_CN"
        assert w.windowTitle() == "VektorFIL — L-C 滤波器综合"
        assert w.tabs.tabText(0) == "响应"
        assert w.type_group.button(0).text() == "低通"
        assert w.c_approx.currentText() == "切比雪夫"
        assert w.c_approx.currentData() == "Chebyshev"
        assert w.c_circuit.itemText(0) == "并联元件在前"
        assert w.s_order.value() == 7 and w.e_fc.text() == "150"
        assert [a.text() for a in w.menuBar().actions()][:4] == ["文件(&F)", "视图(&V)", "工具(&T)", "语言(&L)"]
        # pyqtgraph's right-click menus and their embedded controls are localised too.
        plot_item = w.plot_resp.getPlotItem()
        assert plot_item.ctrlMenu.title() == "绘图选项"
        assert [a.text() for a in plot_item.ctrlMenu.actions()] == [
            "变换", "降采样", "平均", "透明度", "网格", "数据点"]
        assert plot_item.ctrl.alphaGroup.title() == "透明度"
        assert plot_item.ctrl.logXCheck.text() == "X 轴对数"
        view_menu = plot_item.getViewBox().menu
        assert [a.text() for a in view_menu.actions()][:1] == ["全部显示"]
        assert "X 轴" in [a.text() for a in view_menu.actions()]
        assert view_menu.ctrl[0].autoRadio.text() == "自动"
        assert view_menu.ctrl[0].manualRadio.text() == "手动"
        assert w.plot_resp.scene().contextMenu[0].text() == "导出…"
        stored = json.loads((tmp_path / "settings.json").read_text(encoding="utf-8"))
        assert stored["language"] == "zh_CN"

        # Programmatic selection still works with the internal names while Chinese is shown.
        w.select(ftype="Bandpass", approximation="Elliptic", circuit="Zig-zag, fewest inductors (Saal–Ulbrich)",
                 single=False)
        assert w.c_approx.currentText() == "椭圆"
        assert w.c_approx.currentData() == "Elliptic"
        assert w.current_subtype() == "Zig-zag, fewest inductors (Saal–Ulbrich)"
        w.c_approx.setCurrentText("Chebyshev")       # internal value accepted
        assert w.c_approx.currentData() == "Chebyshev"
        w.select(ftype="Lowpass", approximation="Chebyshev")

        actions["language_en"].trigger()
        assert wait_until(app, lambda: w.result is not None)
        assert i18n.current_language() == "en"
        assert w.windowTitle() == "VektorFIL — L-C filter synthesis"
        assert w.tabs.tabText(0) == "Response"
        assert w.c_approx.currentText() == "Chebyshev"
        assert w.s_order.value() == 7 and w.e_fc.text() == "150"
        assert w.menuBar().actions()[3].text() == "&Language"
        # The rebuilt plot uses pyqtgraph's English menu strings again.
        assert w.plot_resp.getPlotItem().ctrlMenu.title() == "Plot Options"
        assert w.plot_resp.scene().contextMenu[0].text() == "Export..."
    finally:
        w.close()


def test_diplexer_window_is_localised_and_keeps_inputs(app):
    from vektorfil.gui.diplexer_window import DiplexerWindow

    i18n.install(app, "zh_CN")
    w = DiplexerWindow()
    w.show()
    try:
        assert w.windowTitle() == "VektorFIL — 双工器"
        assert w.lp.title() == "低通通道（端口 2）"
        assert w.hp.shape.currentText() == "巴特沃斯"
        assert w.hp.shape.currentData() == "Butterworth"
        assert [a.text() for a in w.menuBar().actions()] == ["语言(&L)"]
        assert wait_until(app, lambda: w.result is not None)
        assert "公共端口" in w.info.text()
        assert w.lp.l_ripple.text() == "通带纹波 (dB)"

        w.lp.order.setValue(7)
        w.lp.shape.setCurrentText("Elliptic")
        i18n.set_language("en")
        assert w.windowTitle() == "VektorFIL — Diplexer"
        assert w.lp.title() == "Lowpass channel (port 2)"
        assert w.lp.order.value() == 7
        assert w.lp.shape.currentData() == "Elliptic"
        assert w.lp.shape.currentText() == "Elliptic"
    finally:
        w.close()


def test_design_layer_messages_and_titles_are_chinese(app):
    i18n.install(app, "zh_CN")
    r = design(FilterSpec(ftype="Bandpass", shape="Chebyshev",
                          subtype="Shunt resonators, capacitive coupling", order=5,
                          fc=100e6, bw=5e6, resonator=1e-9))
    assert r.ladder.title == "切比雪夫带通，阶数 5，并联谐振器，电容耦合"
    assert any("谐振器取值已限制到可用范围" in warning for warning in r.warnings)
    table = r.ladder.table()
    assert "源" in table and "负载" in table
    assert "并联谐振器" in table
    with pytest.raises(ValueError, match="无法读取模板段"):
        parse_mask("not-a-segment")


def test_coil_dialog_translates_live(app):
    from vektorfil.gui.coil_dialog import CoilDialog

    i18n.install(app, "zh_CN")
    dlg = CoilDialog(None)
    try:
        assert dlg.windowTitle() == "空芯线圈"
        assert dlg.l_l.text() == "电感量 (nH)"
        assert dlg.note.text().startswith("单层空芯线圈")
        i18n.set_language("en")
        assert dlg.windowTitle() == "Air-core coil"
        assert dlg.l_l.text() == "Inductance (nH)"
    finally:
        dlg.close()
