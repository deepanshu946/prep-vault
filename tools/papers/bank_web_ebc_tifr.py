"""Question bank (web): EasyBiologyClass mock tests listed for TIFR GS Biology. Bulk build: tools/webbank.py."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from webbank import write

write("ebc", "tifr")
