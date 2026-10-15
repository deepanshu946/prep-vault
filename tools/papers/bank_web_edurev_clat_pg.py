"""clat_pg: EduRev law question bank (see tools/papers/bank_web_edurev_law.py)."""
import sys
from pathlib import Path
sys.argv = [sys.argv[0], "clat_pg"]
exec(compile((Path(__file__).resolve().parent / "bank_web_edurev_law.py").read_text(), "bank_web_edurev_law.py", "exec"))
