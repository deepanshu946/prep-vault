#!/usr/bin/env python3
"""Crop figures from a PDF at 150 dpi.  Usage: python3 tools/crop.py paper.pdf outdir name:page:x:y:w:h ...
Coordinates are pixels at 150 dpi (x2.14 from a 70-dpi preview)."""
import subprocess, sys
from pathlib import Path

pdf, out = sys.argv[1], Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
for spec in " ".join(sys.argv[3:]).split():
    name, p, x, y, w, h = spec.split(":")
    subprocess.run(["pdftoppm", "-r", "150", "-png", "-f", p, "-l", p, "-x", x, "-y", y, "-W", w, "-H", h, "-singlefile", pdf, str(out / name)], check=True)
    print(out / f"{name}.png")
