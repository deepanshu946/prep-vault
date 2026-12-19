"""Question bank (web): GATE branches (CE, EE, ME, DA, IN, BT) from EduRev mock & practice tests. Non-PYQ only. Bulk build: tools/webbank.py."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from webbank import REPO, write  # noqa: E402

for exam in ("gate_ce", "gate_ee", "gate_me", "gate_da", "gate_in", "gate_bt"):
    if (REPO / "sources/web/edurev" / exam).exists():
        write("edurev", exam)
