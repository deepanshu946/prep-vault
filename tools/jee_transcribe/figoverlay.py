"""figoverlay.py <scan.png> <out.png> x0,y0,x1,y1 [x0,y0,x1,y1 ...]

Draws every box on the scan (red, numbered 1.. in the order given) so a figure box can be judged in ONE look: does box N
hold the whole figure N with its labels, and nothing else (no question text, no option label "(1)", no other option's picture)?
Needs PyMuPDF: /Users/HP/Desktop/Question_bank/.venv/bin/python tools/jee_transcribe/figoverlay.py ...
"""
import sys

import pymupdf

COLORS = [(1, 0, 0), (0, 0.45, 1), (0, 0.65, 0), (0.9, 0.5, 0), (0.7, 0, 0.8)]


def overlay(scan, out, boxes):
    src = pymupdf.Pixmap(scan)
    doc = pymupdf.open()
    page = doc.new_page(width=src.width, height=src.height)
    page.insert_image(page.rect, filename=scan)
    for i, (x0, y0, x1, y1) in enumerate(boxes):
        c = COLORS[i % len(COLORS)]
        page.draw_rect(pymupdf.Rect(x0, y0, x1, y1), color=c, width=2)
        page.insert_text((x0 + 3, max(y0 + 14, 14)), str(i + 1), fontsize=13, color=c)
    page.get_pixmap(matrix=pymupdf.Matrix(1, 1)).save(out)


if __name__ == "__main__":
    scan, out = sys.argv[1:3]
    overlay(scan, out, [[float(v) for v in a.split(",")] for a in sys.argv[3:]])
    print(out)
