#!/usr/bin/env python3
"""Clean a halftone-dotted ICAI scan (May 2025: every page is a dot screen Tesseract cannot read and a crop is 500 kB): render at 200 dpi, blur 2.0 px, threshold 130, save
a bilevel PDF under the original name; the original is kept as <name>.orig.pdf. Run with .venv-vlm (PIL + numpy):
    .venv-vlm/bin/python tools/ca_declean.py sources/ca_foundation/2025-05_p3.pdf [...]"""
import re, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

DPI, BLUR, THRESH = 200, 2.0, 130

for src in map(Path, sys.argv[1:]):
    orig = src.with_suffix(".orig.pdf")
    if not orig.exists():
        src.rename(orig)
    n = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", str(orig)], capture_output=True, text=True, check=True).stdout).group(1))
    pages = []
    with tempfile.TemporaryDirectory() as tmp:
        for p in range(1, n + 1):
            base = Path(tmp) / "p"
            subprocess.run(["pdftoppm", "-r", str(DPI), "-f", str(p), "-l", str(p), "-gray", "-png", "-singlefile", str(orig), str(base)], check=True)
            a = np.asarray(Image.open(str(base) + ".png").filter(ImageFilter.GaussianBlur(BLUR)))
            pages.append(Image.fromarray(((a > THRESH) * 255).astype("uint8")).convert("1"))
    pages[0].save(src, save_all=True, append_images=pages[1:], resolution=DPI)
    print(src.name, n, "pages cleaned,", src.stat().st_size // 1000, "kB")
