"""CA Foundation (ICAI) MCQ booklet -> one cropped PNG per question (pattern of tools/jam.py; helpers from tools/jee_main.py).

Sources: sources/ca_foundation/<yyyy-mm>_p<3|4>.pdf (official ICAI MCQ booklet, SCANNED, with the answer-key table on its last page; tools/ca_foundation_fetch_sources.py).
Paper 3 = Quantitative Aptitude (Business Maths, Logical Reasoning, Statistics), Paper 4 = Business Economics. The booklet order is "jumbled" (the key page says so),
so a question's subject is NOT its position: it comes from tagging, never from block arithmetic.
The scans are shifted differently on every page, so question starts are found geometrically: Tesseract finds the "(A)" option labels (the column of the stem),
the question number sits ~58 pt left of it; an ink blob in that band = one question start. They must be exactly 1..N_Q in order, and every number Tesseract did read
in the band must equal its position.
Usage (.venv python):   python3 tools/ca_foundation.py images 2026-01 3     # writes content/img/ca_foundation/<paper>/qNN.png
"""
import json, re, statistics, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from jee_main import PT, _run, content_bottom, crop_rows, render_pages, write_png  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
SRC = REPO / "sources" / "ca_foundation"
CONTENT = REPO / "content"
PAD = 11  # points above a question number (a fraction or exponent in the first line rises above it)
N_Q = 100
NUM_DX = (-72, -42)  # the number column, relative to the left edge of the "(A)" label, in points
CROP_FROM, CROP_W = -66, 500  # crop window relative to the "(A)" edge, points
INK = 140


def paper_id(attempt, paper):
    return attempt.replace("-", "") + f"p{paper}"  # 2026-01, 3 -> 202601p3


def ocr_words(pdf, dpi=200):
    """[(page, x0, y0, x1, y1, text)] in points + {page: (w, h)} of an image-only booklet by Tesseract, cached in data/ocr/."""
    cache = REPO / "data/ocr" / f"ca-{Path(pdf).stem}.json"
    if cache.exists():
        d = json.loads(cache.read_text())
        return [tuple(w) for w in d["words"]], {int(k): tuple(v) for k, v in d["size"].items()}
    words, size, k = [], {}, 72 / dpi
    with tempfile.TemporaryDirectory() as tmp:
        n = int(re.search(r"Pages:\s+(\d+)", _run("pdfinfo", str(pdf)).decode()).group(1))
        for p in range(1, n + 1):
            base = Path(tmp) / f"p{p}"
            for d in (dpi, 130, 100):  # a noisy page can send Tesseract into a minutes-long loop: retry smaller, then give up on the page
                k = 72 / d
                _run("pdftoppm", "-r", str(d), "-f", str(p), "-l", str(p), "-gray", "-png", "-singlefile", str(pdf), str(base))
                png = base.with_suffix(".png").read_bytes()
                size[p] = (int.from_bytes(png[16:20], "big") * k, int.from_bytes(png[20:24], "big") * k)
                try:
                    tsv = subprocess.run(["tesseract", str(base) + ".png", "stdout", "--psm", "11", "tsv"], capture_output=True, check=True, timeout=45).stdout.decode("utf8", "replace")
                    break
                except subprocess.TimeoutExpired:
                    tsv = ""
            for row in tsv.splitlines()[1:]:
                c = row.split("\t")
                if len(c) == 12 and c[0] == "5" and c[11].strip() and float(c[10]) >= 0:
                    l, t, w, h = int(c[6]), int(c[7]), int(c[8]), int(c[9])
                    words.append((p, l * k, t * k, (l + w) * k, (t + h) * k, c[11].strip()))
    cache.parent.mkdir(parents=True, exist_ok=True)
    cache.write_text(json.dumps({"words": words, "size": {str(k_): v for k_, v in size.items()}}))
    return words, size


def column_edges(words):
    """{page: x of the left edge of the "(A)"/"(C)" labels} for the question pages (>= 2 labels); pages with none inherit the previous page's."""
    by = {}
    for w in words:
        if re.match(r"\([AC]\)?", w[5]) and len(w[5]) <= 6:
            by.setdefault(w[0], []).append(w[1])
    edges = {p: statistics.median(xs) for p, xs in by.items() if len(xs) >= 2}
    return edges


def blobs(page, xa, xb, y0, y1, gap=6, min_h=8):
    """[(y_top_px, y_bottom_px)] of ink rows in the vertical band [xa, xb) of a rendered page (rows closer than `gap` px are one blob)."""
    w, h, rgb = page
    xa, xb = max(0, xa), min(w, xb)
    if xb - xa < 4:
        return []
    rows = [y for y in range(max(0, y0), min(h, y1)) if min(rgb[(y * w + xa) * 3:(y * w + xb) * 3]) < INK]
    out = []
    for y in rows:
        if out and y - out[-1][1] <= gap:
            out[-1][1] = y
        else:
            out.append([y, y])
    return [(a, b) for a, b in out if b - a + 1 >= min_h]


def find_markers(pages, words, size, edges):
    """[(page, n, y_top_pt, a_edge_pt)] one per ink blob in the number column, in reading order, numbered 1.. (validated against the digits OCR did read)."""
    first_all = min(edges)
    H = size[first_all][1]
    marks, notes = [], []
    prev_edge = None
    for p in sorted(pages):
        e = edges.get(p, prev_edge)
        if e is None:
            continue
        prev_edge = e
        head = max((w[4] for w in words if w[0] == p and w[4] < 0.11 * H and w[1] > 100 and w[3] < size[p][0] - 100), default=0)  # centred running header
        foot = min((w[2] for w in words if w[0] == p and w[2] > 0.9 * H), default=H - 30)
        for a, b in blobs(pages[p], int((e + NUM_DX[0]) * PT), int((e + NUM_DX[1]) * PT), int((head + 2) * PT), int((foot - 4) * PT)):
            marks.append([p, len(marks) % N_Q + 1, a / PT, e])  # the booklet repeats the paper in Hindi after the English copy: numbers restart at 1
    for p, n, y, e in marks[:N_Q]:  # cross-check against what Tesseract read in the number column
        for w in words:
            if w[0] == p and re.fullmatch(r"\d{1,3}", w[5]) and e + NUM_DX[0] - 6 <= w[1] <= e + NUM_DX[1] + 8 and abs(w[2] - y) < 8 and int(w[5]) != n:
                notes.append(f"page {p}: marker #{n} at y={y:.0f} but OCR read '{w[5]}'")
    return marks, notes


def crops(pages, marks, words, size, outdir):
    """One PNG per question. A question ends at the next marker or the page footer; a question that runs onto the next page continues there."""
    H = size[min(pages)][1]
    PW = int(CROP_W * PT)
    edge_of = {}
    for m in marks:
        edge_of[m[0]] = m[3]
    head = {p: int((max((w[4] for w in words if w[0] == p and w[4] < 0.11 * H and w[1] > 100 and w[3] < size[p][0] - 100), default=0) + 3) * PT) for p in pages}
    foot = {p: int((min((w[2] for w in words if w[0] == p and w[2] > 0.9 * H), default=H - 30) - 2) * PT) for p in pages}
    bottom = {p: content_bottom(pages[p], head[p], foot[p]) for p in pages}
    for old in outdir.glob("q*.png"):
        old.unlink()
    x0 = lambda p: max(0, int((edge_of.get(p, 0) + CROP_FROM) * PT))
    info = {}
    for i, (pg, n, y, _) in enumerate(marks):
        nxt = marks[i + 1] if i + 1 < len(marks) else None
        y0 = int((y - PAD) * PT)
        if nxt is None:
            segs = [(pg, y0, bottom[pg])]
        elif nxt[0] == pg:
            segs = [(pg, y0, int((nxt[2] - PAD) * PT))]
        else:
            segs = [(pg, y0, bottom[pg])]
            for m in range(pg + 1, nxt[0]):
                segs.append((m, head[m], bottom[m]))
            if int(nxt[2] * PT) - head[nxt[0]] > 40:  # the next question starts well below the header: this one continues on that page
                segs.append((nxt[0], head[nxt[0]], int((nxt[2] - PAD) * PT)))
        rows = []
        for p, a, b in segs:
            xa = x0(p)
            rows += crop_rows(pages[p], a, b, xa, min(pages[p][0], xa + PW)) if xa + PW <= pages[p][0] else [r + b"\xff" * (3 * (PW - len(r) // 3)) for r in crop_rows(pages[p], a, b, xa, pages[p][0])]
        kb = write_png(outdir / f"q{n:02d}.png", rows, PW)
        inw = [w[5] for w in words if any(w[0] == p and a <= w[2] * PT and w[4] * PT <= b + PAD * PT for p, a, b in segs)]
        opts = [sum(1 for t in inw if t.startswith(f"({c}") or t in (f"{c})",)) for c in "ABCD"]
        info[n] = {"kb": kb // 1000, "opts_found": sum(o >= 1 for o in opts), "segs": len(segs), "h_px": len(rows)}
    return info


def images(attempt, paper):
    pdf = SRC / f"{attempt}_p{paper}.pdf"
    words, size = ocr_words(pdf)
    edges = column_edges(words)
    qp = sorted(edges)
    with tempfile.TemporaryDirectory() as tmp:
        pages = render_pages(pdf, range(qp[0], qp[-1] + 1), tmp)
    marks, notes = find_markers(pages, words, size, edges)
    outdir = CONTENT / "img" / "ca_foundation" / paper_id(attempt, paper)
    print(f"{attempt} P{paper}: question pages {qp[0]}-{qp[-1]} ({len(qp)} with option labels), markers {len(marks)}/{N_Q}, OCR digit mismatches {len(notes)}")
    for n in notes[:10]:
        print("  ", n)
    if len(marks) not in (N_Q, 2 * N_Q) or len(notes) >= 3:  # one misread digit does not matter when the count is exactly right
        per = {}
        for m in marks:
            per[m[0]] = per.get(m[0], 0) + 1
        raise SystemExit(f"  markers per page: {per}")
    if len(marks) == 2 * N_Q:  # English copy first, then the Hindi copy (same questions): only the English one is built
        print(f"  English copy pages {marks[0][0]}-{marks[N_Q - 1][0]}, Hindi copy pages {marks[N_Q][0]}-{marks[-1][0]} (ignored)")
        marks = marks[:N_Q]
    info = crops({p: v for p, v in pages.items() if p <= marks[-1][0]}, marks, words, size, outdir)
    bad = {n: v for n, v in info.items() if v["opts_found"] < 3 or v["kb"] > 200}
    print(f"  {len(info)} crops -> {outdir}; suspicious (options found <3 or >200 kB): {bad}")
    return info


READ = REPO / "data" / "ca"  # per paper: read.json {qNN: {raw, sec}} (WeVisDoc markdown of the question image), git-ignored


def read(attempt, paper):
    """WeVisDoc-2B (8-bit MLX, ingestion/wevisdoc_worker.py) reads every question image of the paper; resumable. GPU: one job at a time."""
    pid = paper_id(attempt, paper)
    imgs = sorted((CONTENT / "img" / "ca_foundation" / pid).glob("q*.png"))
    if len(imgs) != N_Q:
        raise SystemExit(f"{pid}: {len(imgs)} images, run `images` first")
    d = READ / pid
    d.mkdir(parents=True, exist_ok=True)
    (d / "in.json").write_text(json.dumps([{"key": f.stem, "path": str(f)} for f in imgs]))
    subprocess.run([str(REPO / ".venv-vlm/bin/python"), str(REPO / "ingestion/wevisdoc_worker.py"), str(d / "in.json"), str(d / "read.json"),
                    str(REPO / "data/models/wevisdoc-2b-8bit")], check=True)


if __name__ == "__main__":
    if sys.argv[1] == "read":
        read(sys.argv[2], int(sys.argv[3]))
    elif sys.argv[1] == "images":
        images(sys.argv[2], int(sys.argv[3]))
    elif sys.argv[1] == "all-images":  # every booklet in sources/ca_foundation; a layout the checks reject is reported, not built
        for f in sorted(SRC.glob("*_p?.pdf")):
            try:
                images(f.stem[:7], int(f.stem[-1]))
            except SystemExit as e:
                print(f"  SKIPPED {f.name}: {e}")
