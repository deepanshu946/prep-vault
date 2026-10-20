"""Figure-box helpers for question images (PyMuPDF only; run with /Users/HP/Desktop/Question_bank/.venv/bin/python).

  figtools.py grid <scan.png> <out.png>                          scan with a labelled 50 px coordinate grid (for reading box coordinates)
  figtools.py snap <scan.png> <out.png> x0,y0,x1,y1 [...]        snap each rough box onto the ink, print the exact boxes, draw them (numbered)

snap(): the rough box only has to touch the figure. Ink is clustered (strokes closer than ~8 px join, so a drawing and its
labels are one cluster, a line of prose is another); a cluster belongs to the figure when at least half of it lies inside the rough box
and it is not a text line (10-28 px tall, >= 120 px wide). The exact box is the union of those clusters + 6 px: a figure is never cut,
and prose lines that the rough box merely grazes are left out. Returns None when no ink qualifies.
"""
import sys

import pymupdf

INK, GAPX, GAPY, PAD, MARGIN = 170, 4, 1, 6, 14  # ink threshold, cluster radius in 2 px cells (8 px sideways, 2 px vertically: a drawing under a line of prose stays apart from it), margin


def _gray(png):
    p = pymupdf.Pixmap(png)
    g = pymupdf.Pixmap(pymupdf.csGRAY, p) if p.n > 1 else p
    if g.alpha:
        g = pymupdf.Pixmap(g, 0)
    return g.width, g.height, g.samples


_CACHE = {}


def _load(png):
    if png not in _CACHE:
        _CACHE.clear()
        _CACHE[png] = _gray(png)
    return _CACHE[png]


def clusters(png, region=None):
    """Ink clusters (strokes closer than ~8 px join) inside `region` [x0,y0,x1,y1] (default: whole image)."""
    W, H, s = _load(png)
    rx0, ry0, rx1, ry1 = [int(v) for v in (region or (0, 0, W, H))]
    rx0, ry0, rx1, ry1 = max(0, rx0), max(0, ry0), min(W, rx1), min(H, ry1)
    ink = {}
    for y in range(ry0, ry1):
        row = y * W
        for x in range(rx0, rx1):
            if s[row + x] < INK:
                ink[(y // 2, x // 2)] = True
    seen, out = set(), []
    for start in ink:
        if start in seen:
            continue
        seen.add(start)
        st, cells = [start], []
        while st:
            cy, cx = st.pop()
            cells.append((cy, cx))
            for dy in range(-GAPY, GAPY + 1):
                for dx in range(-GAPX, GAPX + 1):
                    n = (cy + dy, cx + dx)
                    if n in ink and n not in seen:
                        seen.add(n)
                        st.append(n)
        ys, xs = [c[0] for c in cells], [c[1] for c in cells]
        out.append({"box": [min(xs) * 2, min(ys) * 2, (max(xs) + 1) * 2, (max(ys) + 1) * 2], "cells": cells})
    return W, H, out


def _is_text_line(bx):
    w, h = bx[2] - bx[0], bx[3] - bx[1]
    return 10 <= h <= 28 and w >= 120


def snap(png, rough, cl=None):
    """rough box -> exact box on the ink (see module doc), or None."""
    x0, y0, x1, y1 = rough
    rg = [x0 - MARGIN, y0 - MARGIN, x1 + MARGIN, y1 + MARGIN]
    W, H, cl = clusters(png, rg)
    picked = []
    for c in cl:
        bx = c["box"]
        inside = sum(1 for cy, cx in c["cells"] if x0 <= cx * 2 < x1 and y0 <= cy * 2 < y1)
        if _is_text_line(bx) and inside < 0.85 * len(c["cells"]):  # a line of prose that the rough box mostly misses (a row that only pokes out a few px is the drawing's)
            continue
        if inside >= 0.5 * len(c["cells"]):
            picked.append(bx)
    if not picked:
        return None
    u = [min(b[0] for b in picked), min(b[1] for b in picked), max(b[2] for b in picked), max(b[3] for b in picked)]
    for _ in range(2):  # small clusters hugging the box (a caption such as "(Pink)", an axis label) belong to the drawing
        for c in cl:
            bx = c["box"]
            w, h = bx[2] - bx[0], bx[3] - bx[1]
            near = bx[0] - 10 <= u[2] and u[0] - 10 <= bx[2] and bx[1] - 10 <= u[3] and u[1] - 10 <= bx[3]
            cut = bx[0] <= rg[0] + 2 or bx[1] <= rg[1] + 2 or bx[2] >= rg[2] - 2 or bx[3] >= rg[3] - 2  # prose line cut off by the search region
            if near and not cut and not _is_text_line(bx) and w < 70 and 6 <= h < 60 and bx[2] > 46 and bx not in picked:
                picked.append(bx)
                u = [min(u[0], bx[0]), min(u[1], bx[1]), max(u[2], bx[2]), max(u[3], bx[3])]
    # margin of PAD px, but never into ink that is not part of the drawing (the line of prose just above, an option label)
    rest = [c["box"] for c in cl if c["box"] not in picked]
    ov_x = lambda b: b[0] < u[2] and u[0] < b[2]
    ov_y = lambda b: b[1] < u[3] and u[1] < b[3]
    pad = [min([PAD] + [max(0, u[0] - b[2] - 1) for b in rest if ov_y(b) and b[2] <= u[0]]),
           min([PAD] + [max(0, u[1] - b[3] - 1) for b in rest if ov_x(b) and b[3] <= u[1]]),
           min([PAD] + [max(0, b[0] - u[2] - 1) for b in rest if ov_y(b) and b[0] >= u[2]]),
           min([PAD] + [max(0, b[1] - u[3] - 1) for b in rest if ov_x(b) and b[1] >= u[3]])]
    return [max(0, u[0] - pad[0]), max(0, u[1] - pad[1]), min(W, u[2] + pad[2]), min(H, u[3] + pad[3])]


def cut(png, box, dest):
    """Write the exact box of the scan as a PNG (no padding: snap() already left a margin that never touches other ink)."""
    src = pymupdf.Pixmap(png)
    if src.alpha:
        src = pymupdf.Pixmap(src, 0)
    r = pymupdf.IRect(int(box[0]), int(box[1]), min(src.width, int(box[2])), min(src.height, int(box[3])))
    out = pymupdf.Pixmap(src.colorspace, r, False)
    out.copy(src, r)
    out.save(dest)


def prose(png, box):
    """Words of running text Tesseract finds inside the box (a drawing's own labels are short: <= 4 letters or not words)."""
    import subprocess, tempfile
    from pathlib import Path
    with tempfile.TemporaryDirectory() as t:
        pix = pymupdf.Pixmap(png)
        doc = pymupdf.open()
        pg = doc.new_page(width=pix.width, height=pix.height)
        pg.insert_image(pg.rect, filename=png)
        clip = pymupdf.Rect(*box)
        out = Path(t) / "c.png"
        pg.get_pixmap(matrix=pymupdf.Matrix(2, 2), clip=clip).save(out)
        r = subprocess.run(["tesseract", str(out), "-", "--psm", "6"], capture_output=True, text=True, errors="replace").stdout
    return [w for w in r.split() if len(w) >= 5 and w.isalpha()]


def grid(png, out):
    src = pymupdf.Pixmap(png)
    doc = pymupdf.open()
    page = doc.new_page(width=src.width, height=src.height)
    page.insert_image(page.rect, filename=png)
    for x in range(0, src.width, 50):
        page.draw_line((x, 0), (x, src.height), color=(0.75, 0.75, 1), width=0.4 if x % 100 else 0.9)
        if x % 100 == 0:
            page.insert_text((x + 2, 9), str(x), fontsize=8, color=(0, 0, 0.8))
    for y in range(0, src.height, 50):
        page.draw_line((0, y), (src.width, y), color=(0.75, 0.75, 1), width=0.4 if y % 100 else 0.9)
        if y % 100 == 0:
            page.insert_text((2, y - 2), str(y), fontsize=8, color=(0, 0, 0.8))
    page.get_pixmap(matrix=pymupdf.Matrix(1, 1)).save(out)


if __name__ == "__main__":
    cmd, png, out = sys.argv[1:4]
    if cmd == "grid":
        grid(png, out)
    else:
        sys.path.insert(0, __file__.rsplit("/", 1)[0])
        from figoverlay import overlay
        boxes = []
        for a in sys.argv[4:]:
            r = [float(v) for v in a.split(",")]
            b = snap(png, r)
            print(a, "->", b)
            boxes.append(b or r)
        overlay(png, out, boxes)
