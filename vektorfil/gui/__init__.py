"""The user interface (Qt for Python / PySide6, plots with pyqtgraph).

    filter_window    the main window: specification, plots, schematic, menus
    diplexer_window  Tools -> Diplexer
    schematic        schematic drawing of a ladder
    smith            Smith chart of S11
    montecarlo_tab   the Monte Carlo tab
    coil_dialog      Tools -> Air-core coil
    report           File -> Export report (PDF)
    plotstyle        shared plot colours and styling
"""
# pyqtgraph chooses a Qt binding the first time it is imported.  Import PySide6 here
# first, so the GUI always uses the binding VektorFIL is written for (even on machines
# where PyQt is installed as well).
import PySide6.QtCore  # noqa: F401
