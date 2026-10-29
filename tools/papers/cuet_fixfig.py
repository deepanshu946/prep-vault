"""Hand-set diagrams where the automatic clusters (cuet_text.prep) split or miss a picture: crop the box (x0, y0, x1, y1 in pixels of content/img/cuet_ug/<paper>/qNN.png)
as the question's ONLY figure q<NN>-f1.png, drop its other figure files, and set the stem/options that go with it in tools/papers/data/cuet/<paper>.text.json.
Run again after `cuet_text.py prep` (prep recreates the automatic figures)."""
import json
from pathlib import Path

import pymupdf

R = Path(__file__).resolve().parent.parent.parent
FIXES = [
    # (paper, question, box, new stem (with [[FIG1]]) or None, new options or None)
    ("20240515-306", 37, (78, 82, 972, 786), "In the following table, match the reactants given in List-I with the correct product in List-II as per the reaction of hydration of alkene under acidic condition.\n\n"
     "[[FIG1]]\n\nChoose the correct answer from the options given below :", None),
    ("20240516-322", 39, (60, 135, 1100, 545), "The graph correctly representing the variation of image distance '$v$' for a convex lens of focal length '$f$' versus object distance '$u$' is ____________.\n\n"
     "Fill in the blank with the correct answer from the options given below.\n\n[[FIG1]]", ["Graph (1)", "Graph (2)", "Graph (3)", "Graph (4)"]),
]
for paper, n, box, stem, opts in FIXES:
    img = R / "content/img/cuet_ug" / paper
    page = pymupdf.open(str(img / f"q{n:02d}.png"))[0]  # an image opens as a page of its own size
    k = page.rect.width / pymupdf.Pixmap(str(img / f"q{n:02d}.png")).width  # page units per pixel
    tmp = img / f"q{n:02d}-t.png"
    page.get_pixmap(matrix=pymupdf.Matrix(1 / k, 1 / k), clip=pymupdf.Rect(*[v * k for v in box])).save(str(tmp))
    for f in img.glob(f"q{n:02d}-f*.png"):
        f.unlink()
    tmp.rename(img / f"q{n:02d}-f1.png")
    tf = R / f"tools/papers/data/cuet/{paper}.text.json"
    d = json.loads(tf.read_text())
    t = d[str(n)]
    t["stem"] = stem
    if opts:
        t["options"] = opts
    if "missing figure" in t.get("flag", ""):
        t.pop("flag")
    tf.write_text(json.dumps(d, indent=1, ensure_ascii=False))
    wf = R / f"sources/cuet_work/{paper}.json"
    w = json.loads(wf.read_text())
    w[str(n)]["figures"] = [f"img/cuet_ug/{paper}/q{n:02d}-f1.png"]
    wf.write_text(json.dumps(w, indent=1, ensure_ascii=False))
