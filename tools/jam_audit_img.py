"""Padded crops of JAM questions straight from the source PDF, for auditing reviewed text against ground truth.

The review images cut at the question marker minus PAD points: a tall matrix or a first line with an exponent can be clipped there (seen: MA 2021 Q58-60,
CY 2026 Q55 `10^-8`). These crops start 40 points higher and end just above the next marker.
    .venv/bin/python tools/jam_audit_img.py jam_ma 2021 58 59 60   -> data/recheck/jam_ma-2021/audit/qNN.png
"""
import sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import jam as J  # noqa: E402
from jee_main import PT, crop_rows, pdf_words, render_pages, write_png  # noqa: E402

UP = 40  # points above the marker


def main(exam, year, nums):
    code = J.EXAMS[exam][0]
    pdf = J.SRC / code / f"{code}{year}.pdf"
    words, size = pdf_words(pdf)
    marks, banners, mode_x = J.find_markers(J.merge_q(words), size)
    out = J.REPO / "data/recheck" / f"{exam}-{year}" / "audit"
    out.mkdir(parents=True, exist_ok=True)
    x0, x1 = 0, int(size[1][0] * PT)  # full page width: the review crops are symmetric about the marker column and can clip the end of a line
    with tempfile.TemporaryDirectory() as tmp:
        pages = render_pages(pdf, range(1, max(m[0] for m in marks) + 1), tmp)
    for n in nums:
        i = next(k for k, m in enumerate(marks) if m[1] == n)
        pg, _, y, _ = marks[i]
        end = marks[i + 1] if i + 1 < len(marks) else None
        h = pages[pg][1]
        rows = crop_rows(pages[pg], int((y - UP) * PT), int((end[2] - 2) * PT) if end and end[0] == pg else h, x0, x1)
        if end and end[0] != pg:  # continues on the next page(s): add up to the next marker
            for p in range(pg + 1, end[0] + 1):
                rows += crop_rows(pages[p], 0, int((end[2] - 2) * PT) if p == end[0] else pages[p][1], x0, x1)
        write_png(out / f"q{n:02d}.png", rows, x1 - x0)
        print(out / f"q{n:02d}.png")


if __name__ == "__main__":
    main(sys.argv[1], int(sys.argv[2]), [int(a) for a in sys.argv[3:]])
