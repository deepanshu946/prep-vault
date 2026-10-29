"""python cuet_peek.py file.pdf:page ...  -> sources/cuet_work/peek/<file>_<page>.png (page numbers 0-based, low-res preview)"""
import sys
from pathlib import Path
import pymupdf

W = Path(__file__).resolve().parent.parent.parent / "sources/cuet_work"
(W / "peek").mkdir(exist_ok=True)
for spec in sys.argv[1:]:
    f, p = spec.split(":")
    pymupdf.open(W / "dl" / f)[int(p)].get_pixmap(dpi=70).save(W / "peek" / f"{f[:-4]}_{p}.png")
