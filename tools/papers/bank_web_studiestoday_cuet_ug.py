"""Question bank (web): StudiesToday chapter-wise MCQ pages listed for CUET UG. Bulk build: tools/webbank.py."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from webbank import write

write("studiestoday", "cuet_ug")
