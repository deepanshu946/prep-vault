"""Question bank (web): IndiaBIX tests listed for IIT JAM Economics (EN). Bulk build: tools/webbank.py."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from webbank import write

if __name__ == "__main__":
    write("indiabix", "jam_en")
