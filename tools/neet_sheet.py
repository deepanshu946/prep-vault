"""Contact sheet of question images with their figure boxes in red, to LOOK at figure detection.

    .venv/bin/python tools/neet_sheet.py <paper> <out.png> 2 5 9 ...      (boxes from data/pilot/neet_<paper>/figs.json if present)
Cells are 2 columns wide; figs.json = {"<n>": [{"part": "...", "box": [x0,y0,x1,y1]}]} in question-image pixels.
"""
import json, sys
from pathlib import Path
import pymupdf

REPO = Path(__file__).resolve().parent.parent
paper, out, nums = sys.argv[1], sys.argv[2], [int(n) for n in sys.argv[3:]]
figs = {}
fp = REPO / "data" / "pilot" / f"neet_{paper}" / "figs.json"
if fp.exists():
    figs = json.loads(fp.read_text())
import os
W, GAP, COLS = int(os.environ.get("NEET_W", 400)), 6, int(os.environ.get("NEET_COLS", 3))
doc = pymupdf.open()
cells, col_h = [], [0] * COLS
for n in nums:
    img = REPO / "content" / "img" / "neet_ug" / paper / f"q{n:02d}.png"
    pm = pymupdf.Pixmap(str(img))
    k = W / pm.width
    c = col_h.index(min(col_h))
    cells.append((n, img, k, c, col_h[c], pm.height * k))
    col_h[c] += pm.height * k + 14 + GAP
page = doc.new_page(width=COLS * (W + GAP), height=max(col_h))
for n, img, k, c, y, h in cells:
    x = c * (W + GAP)
    page.insert_text((x + 2, y + 10), f"Q{n}", fontsize=9, color=(0, 0, 1))
    page.insert_image(pymupdf.Rect(x, y + 12, x + W, y + 12 + h), filename=str(img))
    for f in figs.get(str(n), []):
        b = f["box"]
        page.draw_rect(pymupdf.Rect(x + b[0] * k, y + 12 + b[1] * k, x + b[2] * k, y + 12 + b[3] * k), color=(1, 0, 0), width=1.2)
page.get_pixmap(dpi=72).save(out)
print(out, len(nums), "questions")
