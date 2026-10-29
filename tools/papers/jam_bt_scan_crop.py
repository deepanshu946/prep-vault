"""Cut a SCANNED JAM BT paper (no text layer, no OCR) into one PNG per question.

Layout of the 2017 scan: every question starts with a 'Q.n' label in a fixed left-margin column; the section banners
('Q. 1 - Q.10 carry one mark each', bold 'Q. 11' ...) sit in the same column just above the real label (< 70 px at 150 dpi),
so a label followed by another within 70 px is a banner and is dropped. Exactly 60 labels must remain (checked).
The last page of the PDF is the official key table, so only pages before it are cut.
    python3 tools/papers/jam_bt_scan_crop.py <pdf> <outdir> <n_question_pages>        (PyMuPDF: .venv python)
"""
import sys
from pathlib import Path
import pymupdf

DPI = 150


def labels(doc, pages):
    out = []  # (page, y_top_px, page_h_px) of every candidate label, then banners dropped
    for pno in pages:
        pix = doc[pno].get_pixmap(dpi=DPI, colorspace=pymupdf.csGRAY)
        w, h, s = pix.width, pix.height, pix.samples
        x0, x1 = int(0.125 * w), int(0.172 * w)
        band = [sum(1 for x in range(x0, x1) if s[y * pix.stride + x] < 170) for y in range(h)]
        y, runs = 0, []
        while y < h:
            if band[y] > 0 and 0.075 * h < y < 0.88 * h:
                a = y
                while y < h and (band[y] > 0 or any(band[y:y + 4])):
                    y += 1
                if 14 <= y - a <= 45:  # one text line
                    runs.append((pno, a, h))
            y += 1
        out += runs
    keep = [m for i, m in enumerate(out) if not (i + 1 < len(out) and out[i + 1][0] == m[0] and out[i + 1][1] - m[1] < 70)]
    return keep


def crop(pdf, dest, npages):
    doc = pymupdf.open(pdf)
    marks = labels(doc, range(npages))
    assert len(marks) == 60, f"{len(marks)} question labels (expected 60)"
    Path(dest).mkdir(parents=True, exist_ok=True)
    for i, (pno, a, h) in enumerate(marks):
        pg = doc[pno]
        nxt = marks[i + 1] if i + 1 < len(marks) else None
        b = nxt[1] - 8 if nxt and nxt[0] == pno else int(0.88 * h)
        # banners above a label ("Section B" ...) are not part of the previous question: stop at the next label minus a margin
        clip = pymupdf.Rect(30, (a - 10) * 72 / DPI, pg.rect.width - 30, b * 72 / DPI)
        pix = pg.get_pixmap(dpi=DPI, colorspace=pymupdf.csGRAY, clip=clip)
        ink = [y for y in range(pix.height) if min(pix.samples[y * pix.stride:y * pix.stride + pix.width]) < 170]
        if ink and ink[-1] + 14 < pix.height:  # trim the blank tail below the last line
            clip.y1 = clip.y0 + (ink[-1] + 10) * 72 / DPI
            pix = pg.get_pixmap(dpi=DPI, colorspace=pymupdf.csGRAY, clip=clip)
        pix.save(str(Path(dest) / f"q{i + 1:02d}.png"))
    return marks


if __name__ == "__main__":
    m = crop(sys.argv[1], sys.argv[2], int(sys.argv[3]))
    print(len(m), "crops; per page:", {p: sum(1 for x in m if x[0] == p) for p in sorted({x[0] for x in m})})
