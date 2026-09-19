"""Question bank (web): EduRev tests listed for GATE Life Sciences (XL). Bulk build: tools/webbank.py."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from webbank import write

write("edurev", "gate_xl")
