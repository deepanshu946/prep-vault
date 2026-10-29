"""Crop whole questions of a text-layer JAM BT paper to PNG (figure / structure / equation questions).

    python3 tools/papers/jam_bt_crop.py <year> <outdir> <n> [<n> ...]      -> <outdir>/q<NN>.png
Geometry comes from the text layer (jam.find_markers): from a question's "Q.n" marker to the next marker or section banner.
"""
import sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from jee_main import PT, content_bottom, crop_rows, pdf_words, render_pages, write_png  # noqa: E402
from jam import PAD, find_markers, merge_q  # noqa: E402
from jam_bt_old import SRC  # noqa: E402


def crop(y, outdir, nums):
    pdf = SRC / f"jam_BT{y}.pdf"
    words, size = pdf_words(pdf)
    words = merge_q(words)
    marks, banners, mode_x = find_markers(words, size)
    assert [m[1] for m in marks] == list(range(1, 61)), (y, [m[1] for m in marks])
    head = max((w[4] for w in words if w[4] < 0.1 * size[1][1]), default=0)  # running page header
    foot = min((w[2] for w in words if w[2] > size[1][1] - 60), default=size[1][1] - 30)
    top_px, limit_px = int((head + 3) * PT), int((foot - 2) * PT)
    x0, x1 = int((mode_x - 8) * PT), int((size[1][0] - mode_x + 8) * PT)
    stops = sorted([(m[0], m[2]) for m in marks] + [tuple(b) for b in banners])
    with tempfile.TemporaryDirectory() as tmp:
        pages = render_pages(pdf, range(1, marks[-1][0] + 1), tmp)
    bottom = {p: content_bottom(pages[p], top_px, limit_px) for p in pages}
    for pg, n, ypt, _ in marks:
        if n not in nums:
            continue
        nxt = next((s for s in stops if s > (pg, ypt)), None)
        y0 = int((ypt - PAD) * PT)
        if nxt is None:
            segs = [(pg, y0, bottom[pg])]
        elif nxt[0] == pg:
            segs = [(pg, y0, int((nxt[1] - PAD) * PT))]
        else:
            segs = [(pg, y0, bottom[pg])] + [(m, top_px, bottom[m]) for m in range(pg + 1, nxt[0])]
            if nxt[1] - head > 30:  # the next stop is well below the header: the question continues on that page
                segs.append((nxt[0], top_px, int((nxt[1] - PAD) * PT)))
        rows = [r for p, a, b in segs for r in crop_rows(pages[p], a, b, x0, x1)]
        kb = write_png(Path(outdir) / f"q{n:02d}.png", rows, x1 - x0)
        print(y, n, f"{kb // 1000} KB" if kb else "")


if __name__ == "__main__":
    crop(int(sys.argv[1]), sys.argv[2], {int(a) for a in sys.argv[3:]})
