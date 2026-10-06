"""Question bank (web): ICAI Mock Test Papers and Revision Test Papers for CA Foundation Paper 3 / Paper 4 (official, non-PYQ). Read from the PDFs by tools/ca_bank_pdf.py. Bulk build: tools/webbank.py."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from webbank import write

write("icai", "ca_foundation")
