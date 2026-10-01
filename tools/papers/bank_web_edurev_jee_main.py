"""Question bank (web): EduRev JEE Main & Advanced chapter-wise tests and mock series (non-PYQ). Bulk build: tools/webbank.py.
Questions the source lists for both JEE Main and Advanced carry exam_tags [jee_main, jee_adv]."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from webbank import write

write("edurev", "jee_main")
