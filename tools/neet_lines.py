"""Print, in question-image pixels, the figure boxes and the text lines of some questions (to pick a crop box for a hand fix).
    .venv/bin/python tools/neet_lines.py <paper> <n> [<n> ...]"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO / "tools" / "papers"))
import neet_lib as N, neet_ug_aakash as A

paper, nums = sys.argv[1], [int(n) for n in sys.argv[2:]]
c, pdf, doc, qs = A.load(paper)
s = N.DPI / 72
for n in nums:
    q = qs[n - 1]
    print(f"== q{n}")
    for f in N.figures(pdf, doc, q, min_h=8):
        print("  fig", f["part"], f["kind"], f["box"])
    off = 0.0
    for pn, r in N.pieces(doc, q):
        for b in doc[pn].get_text("dict", clip=r)["blocks"]:
            for l in b.get("lines", []):
                t = "".join(sp["text"] for sp in l["spans"]).strip()
                if t:
                    x0, y0, x1, y1 = l["bbox"]
                    print("  txt", [round((x0 - r.x0) * s), round((y0 - r.y0 + off) * s), round((x1 - r.x0) * s), round((y1 - r.y0 + off) * s)], t[:60])
        off += r.height
