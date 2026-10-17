#!/usr/bin/env python3
"""Render pieces of a CSIR NET paper PDF for checking and for the site: a question's page regions stitched into one tall PNG (crop), and its diagrams as
separate PNGs (the raw embedded image when the diagram is one picture, so no watermark; a clipped render otherwise).
Usage: python3 tools/papers/csir_pdf_render.py <paper> <n> [<n> ...] <out_dir>   (writes <out_dir>/<paper>-q<NN>.png)"""
import sys
from pathlib import Path

import pymupdf

sys.path.insert(0, str(Path(__file__).resolve().parent))
import csir_pdf_parse as P

COLW = 262  # one text column, pt


def doc(paper):
    return pymupdf.open(P.PDFS / f"{paper}.pdf")


def crop(paper, q, dpi=110, d=None):
    """One PNG (bytes) of everything the question occupies, column by column; q = an item of csir_pdf_parse.parse()."""
    d = d or doc(paper)
    regs = q["regions"]
    out = pymupdf.open()
    h = sum(y1 - y0 + 6 for _, _, y0, y1 in regs)
    pg = out.new_page(width=COLW + 10, height=h + 4)
    y = 2
    for pno, col, y0, y1 in regs:
        x0 = 40 if col == 0 else 306
        pg.show_pdf_page(pymupdf.Rect(5, y, COLW + 5, y + (y1 - y0)), d, pno, clip=pymupdf.Rect(x0, y0, x0 + COLW, y1))
        y += y1 - y0 + 6
    return pg.get_pixmap(dpi=dpi).tobytes("png")


def figure(paper, cluster, dpi=200, d=None):
    """PNG bytes of one diagram cluster (page, [x0, y0, x1, y1], xref or None)."""
    d = d or doc(paper)
    pno, r, xref = cluster
    if xref:
        pix = pymupdf.Pixmap(d, xref)
        if pix.n - pix.alpha > 3 or pix.colorspace is None or pix.colorspace.n != 3:
            pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
        return pix.tobytes("png")
    return d[pno].get_pixmap(clip=pymupdf.Rect(*r), dpi=dpi).tobytes("png")


if __name__ == "__main__":
    paper, *rest = sys.argv[1:]
    out = Path(rest.pop())
    out.mkdir(parents=True, exist_ok=True)
    qs = {q["n"]: q for q in P.parse(paper)}
    d = doc(paper)
    for n in map(int, rest):
        (out / f"{paper}-q{n:02d}.png").write_bytes(crop(paper, qs[n], d=d))
