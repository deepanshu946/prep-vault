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
NUM_DX = (-72, -12)  # the number column, relative to the left edge of the "(A)" label, in points (58 pt left in Jan 2026 booklets, ~26 pt in Sep 2025); never closer than 14 pt to the page edge (scan shadow)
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
        hindi = False
        for p in range(1, n + 1):
            if hindi and p <= n - 3:  # the Hindi copy repeats the English questions: not read (only the last pages, which carry the answer key)
                size[p] = size[p - 1]
                continue
            base = Path(tmp) / f"p{p}"
            for d in (dpi, 130, 100):  # a noisy page can send Tesseract into a minutes-long loop: retry smaller, then give up on the page
                k = 72 / d
                _run("pdftoppm", "-r", str(d), "-f", str(p), "-l", str(p), "-gray", "-png", "-singlefile", str(pdf), str(base))
                png = base.with_suffix(".png").read_bytes()
                size[p] = (int.from_bytes(png[16:20], "big") * k, int.from_bytes(png[20:24], "big") * k)
                try:
                    tsv = subprocess.run(["tesseract", str(base) + ".png", "stdout", "--psm", "11", "tsv"], capture_output=True, check=True, timeout=45).stdout.decode("utf8", "replace")
                    if tsv.count("\n") < 15:  # a noisy/dithered scan page gives no words at all with the default binarisation: Sauvola local thresholding reads it (138 words vs 0)
                        tsv = subprocess.run(["tesseract", str(base) + ".png", "stdout", "--psm", "11", "-c", "thresholding_method=2", "tsv"], capture_output=True, check=True, timeout=45).stdout.decode("utf8", "replace")
                    break
                except subprocess.TimeoutExpired:
                    tsv = ""
            for row in tsv.splitlines()[1:]:
                c = row.split("\t")
                if len(c) == 12 and c[0] == "5" and c[11].strip() and float(c[10]) >= 0:
                    l, t, w, h = int(c[6]), int(c[7]), int(c[8]), int(c[9])
                    words.append((p, l * k, t * k, (l + w) * k, (t + h) * k, c[11].strip()))
                    hindi = hindi or (re.match(r"\(?hindi", c[11].strip(), re.I) is not None and t * k < 0.2 * size[p][1])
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


def blobs(page, xa, xb, y0, y1, gap=6, min_h=8, ink=INK):
    """[(y_top_px, y_bottom_px)] of ink rows in the vertical band [xa, xb) of a rendered page (rows closer than `gap` px are one blob)."""
    w, h, rgb = page
    xa, xb = max(0, xa), min(w, xb)
    if xb - xa < 4:
        return []
    rows = [y for y in range(max(0, y0), min(h, y1)) if min(rgb[(y * w + xa) * 3 + 1:(y * w + xb) * 3:3]) < ink]  # green channel: text is dark in it, yellow/orange paper (blue channel dark) is not
    out = []
    for y in rows:
        if out and y - out[-1][1] <= gap:
            out[-1][1] = y
        else:
            out.append([y, y])
    return [(a, b) for a, b in out if min_h <= b - a + 1 <= 60]  # a number is short; a box border or a table rule in the band is tall


HEAD_TOKEN = re.compile(r"^\(\s*\d{1,3}\s*\)?$|^\d{1,3}\)$|^[A-Z]{2,6}\([A-Z]?\)?$")  # the page number "(17)" and the booklet code "TRD(H)" (both parenthesised, tolerant of OCR cutting a bracket; a bare digit in a stem line is not a header)


def page_head(words, p, H, W):
    """Bottom of the running header: only the page number and booklet code at the top centre count (the first stem line can start right below them, even above y=0.11 H)."""
    return max((w[4] for w in words if w[0] == p and w[4] < 0.11 * H and 0.3 * W < w[1] < 0.7 * W and HEAD_TOKEN.match(w[5])), default=0)


def hindi_page(words, size):
    """First page whose top area carries the banner '(Hindi Version)': the booklet repeats the paper in Hindi from there; None if there is no such banner."""
    ps = [w[0] for w in words if re.match(r"\(?hindi", w[5], re.I) and w[2] < 0.2 * size[w[0]][1]]
    return min(ps) if ps else None


def find_markers(pages, words, size, edges, fill=False):
    """[(page, n, y_top_pt, a_edge_pt)] one per ink blob in the number column, in reading order, numbered 1.. in each language copy (validated against the digits OCR did read)."""
    first_all = min(edges)
    H = size[first_all][1]
    cands = []
    prev_edge = None
    split = hindi_page(words, size)
    for p in sorted(pages):
        e = edges.get(p, prev_edge)
        if e is None:
            continue
        prev_edge = e
        head = page_head(words, p, H, size[p][0])
        foot = min((w[2] for w in words if w[0] == p and w[2] > 0.9 * H), default=H - 30)
        band = lambda dx, ink, min_h: blobs(pages[p], int(max(14, e + dx[0]) * PT), int((e + dx[1]) * PT), int((head + 2) * PT), int((foot - 4) * PT), min_h=min_h, ink=ink)
        lab_ys = [w[2] for w in words if w[0] == p and re.fullmatch(r"\([A-D]\)?", w[5])]
        if split and p >= split:
            continue  # the Hindi copy repeats the English questions: not built
        n_a = sum(1 for w in words if w[0] == p and re.fullmatch(r"\(A\)?", w[5]) and abs(w[1] - e) < 8)  # one "(A)" per question that ends on this page
        def tidy(found):
            out = []
            for a, b in found:
                digit = next((int(w[5].strip(".")) for w in words if w[0] == p and re.fullmatch(r"\d{1,3}\.?", w[5]) and e + NUM_DX[0] - 6 <= w[1] <= e + NUM_DX[1] + 14 and abs(w[2] - a / PT) < 8), None)
                # a real number has option labels below it on the page (or an OCR-read digit: its question may continue on the next page); a speck near the footer has neither
                if digit is not None or not lab_ys or any(0 < ly - a / PT < 260 for ly in lab_ys):
                    out.append([p, digit, a / PT, e])
            return out
        strict = tidy(band(NUM_DX, INK, 8))
        faint = tidy(band((NUM_DX[0] - 10, NUM_DX[1] + 6), 185, 6))  # wider and lighter pass: finds faint numbers, but also specks (yellow stock): used only to fill a clear gap
        ys = [c[2] for c in strict]
        pitch = statistics.median([b - a for a, b in zip(ys, ys[1:])]) if len(ys) >= 3 else 120.0
        bounds = [head + pitch * 0.5] + ys + [foot - pitch * 0.3]
        for lo, hi in zip(bounds, bounds[1:]) if fill else ():
            while hi - lo > 1.7 * pitch:  # a question number is missing in this gap: the faint-pass blob nearest to where the next one should be
                c = [f for f in faint if lo + 0.5 * pitch < f[2] < hi - 0.5 * pitch and not any(abs(f[2] - s[2]) < 40 for s in strict)]
                if not c:
                    break
                f = min(c, key=lambda f: abs(f[2] - (lo + pitch)))
                strict.append(f)
                lo = f[2]
        cands += sorted(strict, key=lambda k: k[2])

    def number(cs):
        """Blobs in reading order -> markers. An OCR digit above the expected one means a number was missed before it (noted, the sequence jumps); a digit below it is an OCR
        misread (the sequence decides); a blob within 45 pt of the previous one is a speck/duplicate (real questions are >= 70 pt apart)."""
        ms, nt, want, last = [], [], 1, None
        for p, digit, y, e in cs:
            if last is not None and last[0] == p and abs(y - last[1]) < 45:
                continue
            if digit is not None and digit > want:
                nt.append(f"page {p}: blob at y={y:.0f} is question {digit} but {want} was expected (a number was missed before it)")
                want = digit
            ms.append([p, want, y, e])
            want, last = want + 1, (p, y)
        return ms, nt
    return number(cands)


def fill_edges(edges, lo, hi):
    """{page: "(A)" column edge} for every page lo..hi: a page whose labels Tesseract missed takes the nearest page's edge."""
    known = sorted(edges)
    return {p: edges[min(known, key=lambda q: abs(q - p))] for p in range(lo, hi + 1)} if known else {}


def find_markers_global(pages, words, size, edges, dx, inline):
    """The structural rule, across page breaks: every question has exactly one "(A)" label, and its number is the FIRST number-column ink blob between the previous
    "(A)" and its own. dx = the number column relative to the "(A)" edge (points); inline: the number sits against the labels (older scanners), so blobs on option-label rows
    are dropped. English pages only (`pages`). -> ([(page, n, y_pt, edge)], notes)."""
    H = size[min(pages)][1]
    cand, labels = [], []
    for p in sorted(pages):
        e = edges[p]
        head = page_head(words, p, H, size[p][0])
        foot = min((w[2] for w in words if w[0] == p and w[2] > 0.9 * H), default=H - 30)
        a_ys = sorted(w[2] for w in words if w[0] == p and re.fullmatch(r"\(A\)?", w[5]) and abs(w[1] - e) < 10)
        rows = [(w[2] - 3, w[4] + 3) for w in words if w[0] == p and re.fullmatch(r"\([A-D]\)?", w[5]) and abs(w[1] - e) < 10]
        band = lambda d, ink, min_h: blobs(pages[p], int(max(14, e + d[0]) * PT), int((e + d[1]) * PT), int((head + 2) * PT), int((foot - 4) * PT), min_h=min_h, ink=ink)
        found = band(dx, INK, 8)
        if len(found) < len(a_ys):
            found = max(found, band((dx[0] - 10, dx[1] + 6), 185, 6), key=len)
        if inline:
            found = [b for b in found if not any(lo <= (b[0] + b[1]) / 2 / PT <= hi for lo, hi in rows)]
        cand += [(p, b[0] / PT, e) for b in found]
        labels += [(p, y) for y in a_ys]
    marks, prev = [], (0, 0.0)
    for p, ay in sorted(labels):
        c = next((c for c in cand if prev < (c[0], c[1]) < (p, ay)), None)
        if c:
            marks.append([c[0], len(marks) + 1, c[1], c[2]])
        prev = (p, ay)
    if len(marks) != N_Q and len(cand) == N_Q:  # a missed "(A)" label: the blobs alone are exactly one per question
        marks = [[c[0], i + 1, c[1], c[2]] for i, c in enumerate(cand)]
    notes = []
    for p, n, y, e in marks:
        for w in words:
            if w[0] == p and re.fullmatch(r"\d{1,3}", w[5]) and e + dx[0] - 6 <= w[1] <= e + dx[1] + 14 and abs(w[2] - y) < 8 and int(w[5]) != n:
                notes.append(f"page {p}: marker #{n} at y={y:.0f} but OCR read '{w[5]}'")
    return marks, notes


def crops(pages, marks, words, size, outdir):
    """One PNG per question. A question ends at the next marker or the page footer; a question that runs onto the next page continues there."""
    H = size[min(pages)][1]
    PW = int(CROP_W * PT)
    edge_of = {}
    for m in marks:
        edge_of[m[0]] = m[3]
    head = {p: int((page_head(words, p, H, size[p][0]) + 3) * PT) for p in pages}
    foot = {p: int((min((w[2] for w in words if w[0] == p and w[2] > 0.9 * H), default=H - 30) - 2) * PT) for p in pages}
    bottom = {p: content_bottom(pages[p], head[p], foot[p]) for p in pages}
    for old in outdir.glob("q*.png"):
        old.unlink()
    x0 = lambda p: max(0, int((edge_of[min(edge_of, key=lambda q: abs(q - p))] + CROP_FROM) * PT))  # a page without a question number (continuation) takes the nearest page's column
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
        opts = [sum(1 for t in inw if re.fullmatch(rf"\({c}\)?|{c}\)", t)) for c in "ABCD"]  # option labels only: "(A.P.)" in a stem is not one
        info[n] = {"kb": kb // 1000, "opts_found": sum(o >= 1 for o in opts), "dup_labels": max(opts) > 1, "segs": len(segs), "h_px": len(rows)}  # dup_labels: a label twice = two questions in one crop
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
    split = hindi_page(words, size)
    eng = [m for m in marks if not split or m[0] < split]  # English copy first, then the Hindi copy (same questions, behind a '(Hindi Version)' banner): only English is built
    if len(eng) != N_Q or len(notes) >= 3:  # strict pass wrong: retry filling clear gaps with the wider/lighter pass (faint numbers)
        marks, notes = find_markers(pages, words, size, edges, fill=True)
        eng = [m for m in marks if not split or m[0] < split]
    if len(eng) != N_Q or len(notes) >= 3:  # one misread digit does not matter when the count is exactly right
        # second method (older scanners, noisy or coloured pages): the "(A)" rule across pages, English pages only, number column wide or against the labels
        last = (split - 1) if split else max(edges)
        first_q = min(edges)  # instruction pages before the first page with option labels carry boxes and numbered rules that are not questions
        fe = fill_edges(edges, first_q, last)
        with tempfile.TemporaryDirectory() as tmp:
            pages2 = render_pages(pdf, range(first_q, last + 1), tmp)
        for name, dx, inline in (("number column", NUM_DX, False), ("number against the labels", (-10, 2), True)):
            eng2, notes2 = find_markers_global(pages2, words, size, fe, dx, inline)
            print(f"  global '(A)' rule, {name}: {len(eng2)} markers, {len(notes2)} OCR digit mismatches")
            if len(eng2) == N_Q and len(notes2) < 3:
                eng, notes, pages = eng2, notes2, pages2
                break
        else:
            per = {}
            for m in marks:
                per[m[0]] = per.get(m[0], 0) + 1
            raise SystemExit(f"  English markers {len(eng)} (Hindi copy from page {split}); markers per page: {per}")
    print(f"  English copy pages {eng[0][0]}-{eng[-1][0]}; Hindi copy {'from page %s' % split if split else 'not found'} ({len(marks) - len(eng)} markers, ignored)")
    marks = eng
    info = crops({p: v for p, v in pages.items() if p <= marks[-1][0]}, marks, words, size, outdir)
    bad = {n: v for n, v in info.items() if v["opts_found"] < 3 or v["kb"] > 200 or v["dup_labels"]}
    print(f"  {len(info)} crops -> {outdir}; suspicious (options found <3, >200 kB, or an option label twice): {bad}")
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
