"""oldgeom.py: where every question image of a MathonGo shift PDF (tools/jee_main.py build_paper) sits on the PDF pages, and which
PDF figure objects (embedded pictures, vector drawings) fall inside it, in the coordinates of the question image qNN.png.

    layout(slug, pdf)  -> {n: {"segs": [(page, y0_px, y1_px)], "x0": px, "w": px, "h": px, "words": [...]}}   same maths as build_paper
    figures(slug, pdf) -> {n: [{"box": [x0,y0,x1,y1] in qNN.png px, "kind": "img"|"vec"}]}  reading order (top to bottom, left to right)

`python3 oldgeom.py check <slug> <pdf>` compares the computed image sizes with the real content/img/jee_main/<slug>/qNN.png (must match).
PDF points -> px: x PT (= 130/72), as the builder renders at 130 dpi. Needs PyMuPDF (the repo .venv) and poppler.
"""
import re
import struct
import sys
import tempfile
from pathlib import Path

import pymupdf

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
import jee_main as J  # noqa: E402

REPO = HERE.parent.parent
PT, PAD = J.PT, int(3 * J.PT)


def layout(slug, pdf):
    words, size = J.pdf_words(pdf)
    cand = [(w[0], int(w[5][1:].rstrip(".")), w[2], w[1]) for w in words if re.fullmatch(r"Q\d+\.?", w[5]) and 15 < w[1] < 130]
    mode_x = max(set(round(c[3]) for c in cand), key=lambda x: sum(1 for c in cand if abs(c[3] - x) < 4), default=0)
    marks = sorted([c for c in cand if abs(c[3] - mode_x) < 4], key=lambda m: (m[0], m[2]))
    last_q_page, first_marker_y = marks[-1][0], marks[0][2]
    head = max((w[4] for w in words if w[0] == 1 and w[2] < first_marker_y - 5), default=0)
    top_pt = head + 3
    with tempfile.TemporaryDirectory() as tmp:
        pages = J.render_pages(pdf, range(1, len(size) + 1), tmp)
    top_px = int(top_pt * PT)
    footer = min((w[2] for w in words if w[2] > 790), default=size[1][1] + 2)
    limit_px = int((footer - 2) * PT)
    bottom = {p: J.content_bottom(pages[p], top_px, limit_px) for p in range(1, last_q_page + 1)}
    margin = min(m[3] for m in marks) - 6
    x0, x1 = int(margin * PT), int((size[1][0] - margin) * PT)
    out = {}
    for i, (pg, n, y, _x) in enumerate(marks):
        nxt = marks[i + 1] if i + 1 < len(marks) else None
        y0 = int(y * PT) - PAD
        if nxt is None:
            segs = [(pg, y0, bottom[pg])]
        elif nxt[0] == pg:
            segs = [(pg, y0, int(nxt[2] * PT) - PAD)]
        else:
            segs = [(pg, y0, bottom[pg])]
            for mid in range(pg + 1, nxt[0]):
                segs.append((mid, top_px, bottom[mid]))
            if nxt[2] - top_pt > 20:
                segs.append((nxt[0], top_px, int(nxt[2] * PT) - PAD))
        h = sum(len(J.crop_rows(pages[p], a, b, x0, x1)) for p, a, b in segs)
        inq = [w for w in words if any(w[0] == p and a <= w[2] * PT and w[4] * PT <= b + PAD for p, a, b in segs)]
        out[n] = {"segs": segs, "x0": x0, "w": x1 - x0, "h": h, "words": inq}
    return out


def _objects(page):
    """Figure-like objects of a PDF page in points: embedded pictures and clusters of vector strokes."""
    pw = page.rect.width
    objs = []
    for im in page.get_image_info():
        b = im["bbox"]
        if b[3] - b[1] >= 22 and b[2] - b[0] >= 22 and b[2] - b[0] < 0.9 * pw:
            objs.append({"b": list(b), "kind": "img"})
    cl = []
    for d in page.get_drawings():
        r = pymupdf.Rect(d["rect"])
        if r.width < 0.5 and r.height < 0.5:
            continue
        cl.append(pymupdf.Rect(r) + (-4, -4, 4, 4))
    ch = True
    while ch:
        ch = False
        for i in range(len(cl)):
            for j in range(i + 1, len(cl)):
                if cl[i].intersects(cl[j]):
                    cl[i] |= cl[j]
                    del cl[j]
                    ch = True
                    break
            if ch:
                break
    for c in cl:
        c = c + (4, 4, -4, -4)
        if c.height >= 25 and c.width >= 25 and c.height < 420 and c.width < 0.9 * pw:
            objs.append({"b": list(c), "kind": "vec"})
    return objs


def figures(slug, pdf, lay=None):
    lay = lay or layout(slug, pdf)
    doc = pymupdf.open(pdf)
    objs = {p: _objects(doc[p - 1]) for p in {s[0] for q in lay.values() for s in q["segs"]}}
    res = {}
    for n, q in lay.items():
        found, off = [], 0
        for p, a, b in q["segs"]:
            for o in objs[p]:
                x0, y0, x1, y1 = [v * PT for v in o["b"]]
                cy = (y0 + y1) / 2
                if a - 4 <= cy <= b + 4 and x1 > q["x0"] and x0 < q["x0"] + q["w"]:
                    found.append({"box": [max(0, round(x0 - q["x0"])), max(0, round(y0 - a + off)),
                                          min(q["w"], round(x1 - q["x0"])), min(q["h"], round(y1 - a + off))], "kind": o["kind"]})
            off += b - a
        # an embedded picture and the vector strokes drawn over it are one figure: drop vector boxes that sit inside a picture
        imgs = [f for f in found if f["kind"] == "img"]
        found = [f for f in found if f["kind"] == "img" or not any(
            i["box"][0] - 3 <= f["box"][0] and i["box"][1] - 3 <= f["box"][1] and f["box"][2] <= i["box"][2] + 3 and f["box"][3] <= i["box"][3] + 3 for i in imgs)]
        res[n] = sorted(found, key=lambda f: (f["box"][1] // 15, f["box"][0]))
    return res


def png_size(path):
    d = Path(path).read_bytes()[:24]
    return struct.unpack(">II", d[16:24])


if __name__ == "__main__":
    if sys.argv[1] == "check":
        slug, pdf = sys.argv[2:4]
        lay = layout(slug, pdf)
        bad = 0
        for n, q in lay.items():
            w, h = png_size(REPO / "content/img/jee_main" / slug / f"q{n:02d}.png")
            if (w, h) != (q["w"], q["h"]):
                bad += 1
                print(f"q{n}: computed {q['w']}x{q['h']} but the image is {w}x{h}")
        print(f"{slug}: {len(lay)} questions, {bad} size mismatches")
