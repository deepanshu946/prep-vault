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
            if hindi and p <= n - 5:  # the Hindi copy repeats the English questions: not read (only the last pages, which carry the answer key)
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
                    hindi = hindi or (re.match(r"\(hindi", c[11].strip(), re.I) is not None and t * k < 0.2 * size[p][1])  # "(Hindi Version)" banner; a stem may contain the word Hindi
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


def hindi_page(words, size, edges=None):
    """First page of the Hindi copy: the page whose top area carries the banner '(Hindi Version)'; else (edges given) the first page where the question numbers restart
    (a digit 1-3 in the number column after numbers >= 80 were seen). None if neither."""
    ps = [w[0] for w in words if re.match(r"\(hindi", w[5], re.I) and w[2] < 0.2 * size[w[0]][1]]
    if ps or not edges:
        return min(ps) if ps else None
    # no banner: the Hindi copy is the first page whose English function words ("the", "of", "is"...) almost vanish after English pages
    stop = {"the", "of", "is", "and", "to", "in", "for", "if", "then", "are", "be", "by", "with", "which", "that", "as", "at", "on", "will", "from", "what", "how", "an", "has"}
    hits = {p: sum(1 for w in words if w[0] == p and w[5].lower().strip(".,?:") in stop) for p in sorted(edges)}
    for p in sorted(hits)[3:]:
        if hits.get(p - 1, 0) >= 15 and hits[p] <= 10 and hits.get(p + 1, 0) <= 12:  # English pages read 20-56 of these, Hindi pages 0-8
            return p
    top = 0  # else: where the question numbers restart (a digit 1-3 in the number column after numbers >= 80 were read)
    for p in sorted(edges):
        e = edges[p]
        ds = [int(w[5].strip(".")) for w in words if w[0] == p and re.fullmatch(r"\d{1,3}\.?", w[5]) and e + NUM_DX[0] - 6 <= w[1] <= e + NUM_DX[1] + 4]
        if top >= 80 and any(d <= 3 for d in ds):
            return p
        top = max([top] + [d for d in ds if d <= N_Q])
    return None


def find_markers(pages, words, size, edges, fill=False, exempt=False, prune=False, near=62, gap=False, left=14, strays=(), inserts=()):
    """Options (images() tries combinations until exactly N_Q markers agree with the OCR-read digits): fill = fill clear gaps with the faint pass; exempt = a blob with an OCR digit
    needs no option labels below it; gap = where the OCR digits prove numbers are missing, take them from the faint pass; prune = an OCR digit below the running count drops up to 2 crowded strays before it; near = closer than this (pt) to the previous marker = a speck."""
    """[(page, n, y_top_pt, a_edge_pt)] one per ink blob in the number column, in reading order, numbered 1.. in each language copy (validated against the digits OCR did read)."""
    first_all = min(edges)
    H = size[first_all][1]
    cands, labs, faints = [], {}, {}
    prev_edge = None
    split = hindi_page(words, size, edges)
    for p in sorted(pages):
        e = edges.get(p, prev_edge)
        if e is None:
            continue
        prev_edge = e
        head = page_head(words, p, H, size[p][0])
        foot = min((w[2] for w in words if w[0] == p and w[2] > 0.9 * H), default=H - 30)
        band = lambda dx, ink, min_h: blobs(pages[p], int(max(left, e + dx[0]) * PT), int((e + dx[1]) * PT), int((head + 2) * PT), int((foot - 4) * PT), min_h=min_h, ink=ink)
        lab_ys = [w[2] for w in words if w[0] == p and re.fullmatch(r"\([A-D]\)?", w[5])]
        labs[p] = lab_ys
        if split and p >= split:
            continue  # the Hindi copy repeats the English questions: not built
        n_a = sum(1 for w in words if w[0] == p and re.fullmatch(r"\(A\)?", w[5]) and abs(w[1] - e) < 8)  # one "(A)" per question that ends on this page
        def tidy(found):
            out = []
            for a, b in found:
                digit = next((int(w[5].strip(".")) for w in words if w[0] == p and re.fullmatch(r"\d{1,3}\.?", w[5]) and w[3] - w[1] < 25 and e + NUM_DX[0] - 6 <= w[1] <= e + NUM_DX[1] + 4 and abs(w[2] - a / PT) < 8), None)
                # a real number has option labels below it on the page (or an OCR-read digit: its question may continue on the next page); a speck near the footer has neither
                text_row = digit is not None or (any(w[0] == p and w[1] > e - 2 and abs(w[2] - a / PT) < 14 for w in words)  # a number has the first stem line beside it; a bar or mark in the margin has not
                                                 and not any(w[0] == p and abs(w[2] - a / PT) < 6 and re.fullmatch(r"\([A-D]\)?", w[5]) for w in words))  # and it is not the left edge of an option label row
                if text_row and ((exempt and digit is not None) or not lab_ys or any(0 < ly - a / PT < 260 for ly in lab_ys)):
                    out.append([p, digit, a / PT, e])
            return out
        strict = [c for c in tidy(band(NUM_DX, INK, 8)) if not any(sp == p and abs(sy - c[2]) < 12 for sp, sy in strays)]  # strays: marks a person looked at and ruled out (see STRAYS)
        for w in words:  # a number Tesseract read in the number column is a marker even where the ink blob was missed (watermark seals, faint print)
            if w[0] == p and re.fullmatch(r"\d{1,3}\.?", w[5]) and w[3] - w[1] < 25 and e + NUM_DX[0] - 6 <= w[1] <= e + NUM_DX[1] + 4 and not any(abs(s[2] - w[2]) < 20 for s in strict) \
                    and (not lab_ys or any(0 < ly - w[2] < 260 for ly in lab_ys)):
                strict.append([p, int(w[5].strip(".")), w[2], e])
        strict += [[p, None, iy, e] for ip, iy in inserts if ip == p]  # a number a person saw that no blob shows (see INSERTS)
        strict.sort(key=lambda s: s[2])
        faint = [c for c in tidy(band((NUM_DX[0] - 10, NUM_DX[1] + 6), 185, 6)) if not any(sp == p and abs(sy - c[2]) < 12 for sp, sy in strays)]  # wider and lighter pass: finds faint numbers, but also specks (yellow stock): used only to fill a clear gap
        faints[p] = faint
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
        ms, nt, want, last, had, dig = [], [], 1, None, [], []
        for ci, (p, digit, y, e) in enumerate(cs):
            if digit is not None and want < digit <= want + 3:  # a jump must be corroborated by the next OCR-read number (a misread 75 -> 78 would shift every later number)
                nxt = next(((k, c[1]) for k, c in enumerate(cs[ci + 1:ci + 7], 1) if c[1] is not None), None)
                if nxt is not None and abs(nxt[1] - (digit + nxt[0])) > 2:
                    digit = None
            if last is not None and last[0] == p and abs(y - last[1]) < near:  # real questions are >= 65 pt apart: this one is a speck/duplicate, unless it has a digit and the last did not
                if digit is not None and not had[-1]:
                    ms.pop(); had.pop(); dig.pop(); want -= 1
                else:
                    continue
            if prune and digit is not None and digit < want:
                # the count is ahead of this OCR-read number: (want - digit) strays came after the last digit-confirmed marker. Drop the most crowded ones (smallest spacing to a neighbour).
                k0 = max([i for i, h in enumerate(had) if h], default=-1) + 1
                extra = want - digit
                if 0 < extra <= min(2, len(ms) - k0):  # at most 2 at once: a misread digit must not delete real questions
                    for _ in range(extra):
                        idx = list(range(k0, len(ms)))
                        pts = ([(ms[k0 - 1][0], ms[k0 - 1][2])] if k0 else []) + [(ms[i][0], ms[i][2]) for i in idx] + [(p, y)]
                        off = 1 if k0 else 0
                        crowd = lambda j: min(abs(pts[j + off][1] - q[1]) if q[0] == pts[j + off][0] else 999 for q in (pts[j + off - 1], pts[j + off + 1]) if q is not None)
                        worst = min(range(len(idx)), key=crowd)
                        ms.pop(idx[worst]); had.pop(idx[worst]); dig.pop(idx[worst])
                    for i in range(k0, len(ms)):
                        ms[i][1] = (ms[k0 - 1][1] if k0 else 0) + (i - k0) + 1
                    want = digit
            if digit is not None and want < digit <= want + 3:  # a real gap is a few numbers wide; a bigger jump is an OCR misread (13 -> 18)
                nt.append(f"page {p}: blob at y={y:.0f} is question {digit} but {want} was expected (a number was missed before it)")
                if gap and ms:  # the missed numbers sit between the previous marker and this one: faint-pass blobs there, >= 70 pt apart (real questions are)
                    pm = ms[-1]
                    pool = [f for f in faints.get(pm[0], []) if f[2] > pm[2] + 60 and (pm[0] != p or f[2] < y - 60)] + ([f for f in faints.get(p, []) if f[2] < y - 60] if pm[0] != p else [])
                    got, ly, lp = [], pm[2], pm[0]
                    for f in pool:
                        if len(got) < digit - want and (f[0] != lp or f[2] - ly >= 70):
                            got.append(f); ly, lp = f[2], f[0]
                    if len(got) == digit - want:
                        for f in got:
                            ms.append([f[0], want, f[2], f[3]]); had.append(False); dig.append(None); want += 1
                            nt.append(f"page {f[0]}: question {want - 1} taken from the faint pass at y={f[2]:.0f}")
                want = digit
            ms.append([p, want, y, e])
            had.append(digit is not None)
            dig.append(digit)
            want, last = want + 1, (p, y)
        keepi = [i for i, m in enumerate(ms) if dig[i] is not None or not (i + 1 < len(ms) and ms[i + 1][0] == m[0] and labs.get(m[0]) and not any(m[2] < ly < ms[i + 1][2] for ly in labs[m[0]]))]  # an OCR-read number is a question even where OCR missed its labels (fractions)
        if len(keepi) != len(ms):  # a "question" with no option label before the next number is a mark in a table/figure region, not a question
            ms, dig = [ms[i] for i in keepi], [dig[i] for i in keepi]
            for i, m in enumerate(ms):
                m[1] = i + 1
        for m, d in zip(ms, dig):  # an OCR-read digit that disagrees with the assigned number: a stray shifted the count (or OCR misread: a couple are fine)
            if d is not None and d != m[1] and abs(d - m[1]) <= 5:  # a shifted count reads as a digit a few off; a wild digit ('70' for 96) is OCR noise
                nt.append(f"page {m[0]}: marker #{m[1]} at y={m[2]:.0f} but OCR read '{d}'")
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


INSERTS = {("2025-05", 4): [(21, 160)]}  # (page, y pt) of a question number merged into a table border (Q88), added by hand
STRAYS = {("2025-05", 4): [(17, 606)]}  # (page, y pt) of a ruled-out blob per paper: the left border of a table is not a question number


def images(attempt, paper):
    pdf = SRC / f"{attempt}_p{paper}.pdf"
    words, size = ocr_words(pdf)
    edges = column_edges(words)
    qp = sorted(edges)
    with tempfile.TemporaryDirectory() as tmp:
        pages = render_pages(pdf, range(qp[0], qp[-1] + 1), tmp)
    outdir = CONTENT / "img" / "ca_foundation" / paper_id(attempt, paper)
    split = hindi_page(words, size, edges)
    # English copy first, then the Hindi copy (same questions): only English is built. Try the marker rules in order; the first that gives exactly N_Q markers whose
    # numbers agree with the digits OCR read (at most 2 disagreements) wins; otherwise the closest attempt is kept for the report / the second method.
    configs = [{}, {"exempt": True}, {"gap": True}, {"gap": True, "exempt": True}, {"left": 2}, {"left": 2, "gap": True}, {"left": 2, "gap": True, "exempt": True}, {"fill": True}, {"fill": True, "exempt": True}, {"prune": True}, {"prune": True, "exempt": True}, {"near": 45}, {"near": 45, "exempt": True},
               {"near": 45, "fill": True}, {"near": 45, "fill": True, "exempt": True, "prune": True}]
    best = None
    for cfg in configs:
        marks, notes = find_markers(pages, words, size, edges, strays=STRAYS.get((attempt, paper), ()), inserts=INSERTS.get((attempt, paper), ()), **cfg)
        eng = [m for m in marks if not split or m[0] < split]
        score = (abs(len(eng) - N_Q), len(notes))
        if best is None or score < best[0]:
            best = (score, marks, notes, eng, cfg)
        if score[0] == 0 and score[1] < 3:
            best = (score, marks, notes, eng, cfg)
            break
    _, marks, notes, eng, cfg = best
    print(f"{attempt} P{paper}: question pages {qp[0]}-{qp[-1]} ({len(qp)} with option labels), marker rules {cfg or 'default'}: {len(eng)} English markers, OCR digit disagreements {len(notes)}")
    for n in notes[:10]:
        print("  ", n)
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
    """PaddleOCR-VL (ingestion/paddle_worker.py) reads every question image of the paper; resumable. GPU: one job at a time. (Papers up to Jan 2026 were read by WeVisDoc-2B: raw format differs, see ca_foundation_build.clean.)"""
    pid = paper_id(attempt, paper)
    imgs = sorted((CONTENT / "img" / "ca_foundation" / pid).glob("q*.png"))
    if len(imgs) != N_Q:
        raise SystemExit(f"{pid}: {len(imgs)} images, run `images` first")
    d = READ / pid
    d.mkdir(parents=True, exist_ok=True)
    (d / "in.json").write_text(json.dumps([{"key": f.stem, "path": str(f)} for f in imgs]))
    subprocess.run([str(REPO / ".venv-vlm/bin/python"), str(REPO / "ingestion/paddle_worker.py"), str(d / "in.json"), str(d / "read.json")], check=True)  # PaddleOCR-VL (the project reader; WeVisDoc was removed from the machine by the owner)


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
