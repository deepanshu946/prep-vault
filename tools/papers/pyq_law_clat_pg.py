"""clat_pg: past papers built from HTML pages (see tools/papers/pyq_law.py)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import pyq_law

pyq_law.build("clat_pg")
