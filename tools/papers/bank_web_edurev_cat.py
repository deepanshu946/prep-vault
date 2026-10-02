"""Question bank (web): EduRev CAT topic tests, sectional tests and mock series (non-PYQ). Bulk build: tools/webbank.py.
Labels come from tools/cat_labels.py (test titles), tags from the embedding classifier; no LLM, no hand-written solutions (EduRev's explanation is kept)."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from webbank import write

write("edurev", "cat")
