"""Tools -> Air-core coil: turns of wire for an inductor of the current design.

Pick an inductor of the design (or type a value), the form diameter, the wire gauge
and the spacing; the turns, winding length and wire length update as you type.  The
calculation is vektorfil.analysis.coil (Wheeler's 1982 single-layer formula).
"""
from __future__ import annotations

from PySide6.QtCore import Qt
from PySide6.QtWidgets import (QComboBox, QDialog, QDialogButtonBox, QDoubleSpinBox, QLabel,
                               QLineEdit)

from vektorfil import i18n
from vektorfil.analysis.coil import awg_mm, design_coil
from vektorfil.gui.filter_window import form_layout

AWG = range(10, 33)


class CoilDialog(QDialog):
    """Live air-core coil calculator."""
    def __init__(self, parent, inductors=()):
        """inductors: (designator, henry) pairs of the current design."""
        super().__init__(parent)
        i18n.ensure_installed()
        self.setWindowTitle(self.tr("Air-core coil"))
        self._lay = form_layout(self)
        self.c_pick = QComboBox()
        self.c_pick.addItem(self.tr("Typed value"), None)
        for name, value in inductors:
            from vektorfil.gui.schematic import eng
            self.c_pick.addItem(f"{name}   {eng(value, 'H')}", value)
        self.e_l = QLineEdit("100")
        self.e_form = QDoubleSpinBox()
        self.e_form.setRange(0.5, 200.0)
        self.e_form.setDecimals(2)
        self.e_form.setValue(5.0)
        self.e_form.setSuffix(" mm")
        self.c_awg = QComboBox()
        for g in AWG:
            self.c_awg.addItem(f"AWG {g}  ({awg_mm(g):.3f} mm)", g)
        self.c_awg.setCurrentIndex(list(AWG).index(22))
        self.e_pitch = QDoubleSpinBox()
        self.e_pitch.setRange(0.0, 50.0)
        self.e_pitch.setDecimals(3)
        self.e_pitch.setSuffix(" mm")
        self.e_pitch.setSpecialValueText(self.tr("close wound"))
        self.l_pick = QLabel(self.tr("Inductor"))
        self.l_l = QLabel(self.tr("Inductance (nH)"))
        self.l_form = QLabel(self.tr("Form diameter"))
        self.l_wire = QLabel(self.tr("Wire"))
        self.l_pitch = QLabel(self.tr("Turn spacing"))
        self._lay.addRow(self.l_pick, self.c_pick)
        self._lay.addRow(self.l_l, self.e_l)
        self._lay.addRow(self.l_form, self.e_form)
        self._lay.addRow(self.l_wire, self.c_awg)
        self._lay.addRow(self.l_pitch, self.e_pitch)
        self.out = QLabel()
        self.out.setTextFormat(Qt.RichText)
        self.out.setTextInteractionFlags(Qt.TextSelectableByMouse)
        self._lay.addRow(self.out)
        self.note = QLabel(self.tr(
            "Single-layer air core, Wheeler's formula (about 0.1 % for the current sheet). "
            "Leads, wire thickness effects and self-capacitance are not included: trim by "
            "spreading or squeezing the turns."))
        self.note.setWordWrap(True)
        self._lay.addRow(self.note)
        bb = QDialogButtonBox(QDialogButtonBox.Close)
        bb.rejected.connect(self.reject)
        self._lay.addRow(bb)
        self.c_pick.currentIndexChanged.connect(self._picked)
        self.e_l.textChanged.connect(self.recalc)
        self.e_form.valueChanged.connect(self.recalc)
        self.c_awg.currentIndexChanged.connect(self.recalc)
        self.e_pitch.valueChanged.connect(self.recalc)
        if inductors:
            self.c_pick.setCurrentIndex(1)
        self.recalc()
        i18n.signals.language_changed.connect(self._retranslate)

    def _retranslate(self, *_):
        """Update all texts of the open dialog after a language switch."""
        self.setWindowTitle(self.tr("Air-core coil"))
        self.c_pick.setItemText(0, self.tr("Typed value"))
        self.e_pitch.setSpecialValueText(self.tr("close wound"))
        self.l_pick.setText(self.tr("Inductor"))
        self.l_l.setText(self.tr("Inductance (nH)"))
        self.l_form.setText(self.tr("Form diameter"))
        self.l_wire.setText(self.tr("Wire"))
        self.l_pitch.setText(self.tr("Turn spacing"))
        self.note.setText(self.tr(
            "Single-layer air core, Wheeler's formula (about 0.1 % for the current sheet). "
            "Leads, wire thickness effects and self-capacitance are not included: trim by "
            "spreading or squeezing the turns."))
        self.recalc()

    def _picked(self):
        v = self.c_pick.currentData()
        if v is not None:
            self.e_l.setText(f"{v * 1e9:.5g}")

    def recalc(self):
        """Update the turns and lengths from the current inputs."""
        from vektorfil.gui.filter_window import parse_value
        try:
            lt = parse_value(self.e_l.text(), 1e-9)
            if not lt:
                raise ValueError(self.tr("enter an inductance"))
            wire = awg_mm(self.c_awg.currentData()) * 1e-3
            pitch = self.e_pitch.value() * 1e-3
            d = design_coil(lt, self.e_form.value() * 1e-3, wire, pitch or None)
        except Exception as e:
            self.out.setText(f"<i>{e}</i>")
            return
        self.out.setText(self.tr(
            "Turns: <b>{turns:.2f}</b> &nbsp;(<b>{whole}</b> turns give {l_whole:.4g} nH)<br>"
            "Winding length: <b>{length:.2f} mm</b> &nbsp; pitch {pitch:.3f} mm<br>"
            "Coil diameter to wire centre: {diameter:.2f} mm<br>"
            "Wire in the winding: {wire:.0f} mm (plus leads)").format(
            turns=d.turns, whole=d.turns_whole, l_whole=d.l_whole * 1e9,
            length=d.length * 1e3, pitch=d.pitch * 1e3,
            diameter=d.mean_diameter * 1e3, wire=d.wire_length * 1e3))
