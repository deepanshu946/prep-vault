"""One line per downloaded CUET PDF: pages, words on page 1-2, first header lines (subject / date / shift)."""
import re
from pathlib import Path
import pymupdf

DL = Path(__file__).resolve().parent.parent.parent / "sources/cuet_work/dl"
for f in sorted(DL.glob("*.pdf")):
    try:
        d = pymupdf.open(f)
    except Exception as e:
        print(f.name, "ERR", e)
        continue
    t = " ".join(d[0].get_text().split())[:160] if len(d) else ""
    w = sum(len(d[i].get_text("words")) for i in range(min(3, len(d))))
    print(f"{f.name[:48]:48} p={len(d):3} words3={w:5} imgs0={len(d[0].get_images()) if len(d) else 0} | {t}")
