"""Small Qt widgets shared by the VektorFIL windows."""
from __future__ import annotations

from PySide6.QtWidgets import QComboBox


class DataComboBox(QComboBox):
    """A combo box whose entries keep an internal value as user data.

    The visible text follows the interface language, while the value used by the
    program stays language independent (e.g. ``'Chebyshev'``).  ``setCurrentText``
    accepts both the visible text and the internal value, so scripts written for
    older versions (``combo.setCurrentText('Chebyshev')``) keep working in every
    language.
    """
    def setCurrentText(self, text: str) -> None:
        index = self.findData(text)
        if index >= 0:
            self.setCurrentIndex(index)
        else:
            super().setCurrentText(text)

    def currentValue(self):
        """The internal value of the selected entry (None when the box is empty)."""
        return self.currentData()
