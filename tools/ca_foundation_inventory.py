#!/usr/bin/env python3
"""Inventory of sources/ca_foundation/*.pdf: pages, producer (scan vs born-digital), text-layer size. Needs PyMuPDF (.venv/bin/python)."""
from pathlib import Path

import pymupdf

for f in sorted((Path(__file__).resolve().parent.parent / "sources" / "ca_foundation").glob("*.pdf")):
    d = pymupdf.open(f)
    chars = sum(len(d[i].get_text()) for i in (2, 3, 4))
    print(f"{f.name:16} pages={len(d):3} producer={d.metadata.get('producer', '')[:36]!r:40} text_chars(p3-5)={chars} size={d[2].rect.width:.0f}x{d[2].rect.height:.0f}")
