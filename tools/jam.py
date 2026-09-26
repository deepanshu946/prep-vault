"""IIT JAM paper -> content/pyq/<exam>/<year>.json + one cropped PNG per question (pattern of tools/jee_main.py).

Sources: sources/jam/<SUBJ>/<SUBJ><year>.pdf (official paper) + <SUBJ><year>_key.pdf (official key; see sources/jam/README.md).
A JAM paper is 60 questions: Q1-30 MCQ (A), Q31-40 MSQ (B), Q41-60 NAT (C); 1 mark for Q1-10 and Q41-50, else 2.
Every paper is ONE subject, printed in the page header; it is checked on the pages and stored on each question.
Usage: python3 tools/jam.py jam_ph 2026        (run with the .venv python: PyMuPDF reads the key, poppler the pages)
"""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from jee_main import PT, _run, content_bottom, crop_rows, pdf_words, render_pages, write_png  # noqa: E402
from jee_text import dewatermark  # noqa: E402
from jam_key import jam_type, read_key  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
SRC = REPO / "sources/jam"
CONTENT = REPO / "content"
# exam id -> (paper code, subject id, name printed in the page header, name)
EXAMS = {"jam_ph": ("PH", "phy", "Physics", "IIT JAM Physics (PH)"), "jam_cy": ("CY", "chem", "Chemistry", "IIT JAM Chemistry (CY)"),
         "jam_ma": ("MA", "math", "Mathematics", "IIT JAM Mathematics (MA)"), "jam_ms": ("MS", "stat", "Mathematical Statistics", "IIT JAM Mathematical Statistics (MS)"),
         "jam_gg": ("GG", "geo", "Geology", "IIT JAM Geology (GG)"), "jam_en": ("EN", "econ", "Economics", "IIT JAM Economics (EN)")}
MARKS = lambda n: 1 if n <= 10 or 41 <= n <= 50 else 2
SECTION = lambda n: "A" if n <= 30 else "B" if n <= 40 else "C"
PAD = 10  # points above a question marker that belong to its table row


def paper_key(code, year):
    f = SRC / code / f"{code}{year}_key.pdf"
    if not f.exists():  # ponytail: 2016-2018 keys sit in the last pages of the paper PDF; extract them when those years are built
        raise SystemExit(f"{code} {year}: no key file {f} (see sources/jam/README.md for the gaps)")
    keys, alts, _ = read_key(f)  # raises unless two independent readers agree on all 60 (tools/jam_key.py)
    return keys, alts


def pdf_words_ocr(pdf, dpi=200):
    """Word boxes of an image-only paper by Tesseract (same shape as pdf_words: [(page, x0, y0, x1, y1, text)] in points), cached in data/ocr/. Only used when there is no text layer."""
    cache = REPO / "data/ocr" / f"{Path(pdf).parent.name}-{Path(pdf).stem}.json"
    if cache.exists():
        d = json.loads(cache.read_text())
        return [tuple(w) for w in d["words"]], {int(k): tuple(v) for k, v in d["size"].items()}
    words, size = [], {}
    with tempfile.TemporaryDirectory() as tmp:
        n = int(re.search(r"Pages:\s+(\d+)", _run("pdfinfo", str(pdf)).decode()).group(1))
        for p in range(1, n + 1):
            base = Path(tmp) / f"p{p}"
            _run("pdftoppm", "-r", str(dpi), "-f", str(p), "-l", str(p), "-gray", "-png", "-singlefile", str(pdf), str(base))
            tsv = _run("tesseract", str(base) + ".png", "stdout", "--psm", "11", "tsv").decode("utf8", "replace")
            png = (base.with_suffix(".png")).read_bytes()
            wpx, hpx = int.from_bytes(png[16:20], "big"), int.from_bytes(png[20:24], "big")
            k = 72 / dpi
            size[p] = (wpx * k, hpx * k)
            for row in tsv.splitlines()[1:]:
                c = row.split("\t")
                if len(c) == 12 and c[0] == "5" and c[11].strip() and float(c[10]) >= 0:
                    l, t, w, h = int(c[6]), int(c[7]), int(c[8]), int(c[9])
                    words.append((p, l * k, t * k, (l + w) * k, (t + h) * k, c[11].strip()))
            # second pass on the left-margin strip only, digits and "Q." allowed: question numbers are lost or misspelt ("Ql") in the full-page pass, the watermark sits on some
            sd = 300
            xs, ws_ = int(40 / 72 * sd), int(110 / 72 * sd)
            strip = Path(tmp) / f"s{p}"
            _run("pdftoppm", "-r", str(sd), "-f", str(p), "-l", str(p), "-x", str(xs), "-y", "0", "-W", str(ws_), "-H", str(int(size[p][1] / 72 * sd)), "-gray", "-png", "-singlefile", str(pdf), str(strip))
            tsv = _run("tesseract", str(strip) + ".png", "stdout", "--psm", "11", "-c", "tessedit_char_whitelist=Q.0123456789", "tsv").decode("utf8", "replace")
            for row in tsv.splitlines()[1:]:
                c = row.split("\t")
                if len(c) == 12 and re.fullmatch(r"Q\.?\d{1,2}\.?", c[11].strip()):
                    l, t, w, h = int(c[6]) + xs, int(c[7]), int(c[8]), int(c[9])
                    words.append((p, l * 72 / sd, t * 72 / sd, (l + w) * 72 / sd, (t + h) * 72 / sd, c[11].strip()))
    cache.parent.mkdir(parents=True, exist_ok=True)
    cache.write_text(json.dumps({"words": words, "size": {str(k): v for k, v in size.items()}}))
    return words, size


def merge_q(words):
    """Some papers (2021, 2023) print 'Q.' and '1' as two words: join a 'Q.'/'Q' with the digit word right of it on the same line into 'Q.1' (same order, one word)."""
    digits = {}
    for i, w in enumerate(words):
        if re.fullmatch(r"\d{1,2}", w[5]):
            digits.setdefault(w[0], []).append(i)
    used, out = set(), []
    for i, w in enumerate(words):
        if i in used:
            continue
        if w[5] in ("Q.", "Q"):
            hit = next((j for j in digits.get(w[0], []) if j not in used and abs(words[j][2] - w[2]) < 3 and 0 <= words[j][1] - w[3] < 12), None)
            if hit is not None:
                used.add(hit)
                d = words[hit]
                w = (w[0], w[1], min(w[2], d[2]), d[3], max(w[4], d[4]), "Q." + d[5])
        out.append(w)
    return out


def find_markers(words, size):
    """[(page, n, y_top_pt)] of every 'Q.n' at the table's left margin, plus 'Section X:' banner rows [(page, y)] (they end the question above)."""
    cand = [(w[0], int(re.fullmatch(r"Q\.?(\d+)\.?", w[5])[1]), w[2], w[1]) for w in words if re.fullmatch(r"Q\.?\d+\.?", w[5]) and 15 < w[1] < 130]
    mode_x = max(set(round(c[3]) for c in cand), key=lambda x: sum(1 for c in cand if abs(c[3] - x) < 4))
    # the questions are a strict 1..60 sequence in reading order: take, for each n, the first marker after the previous one, at the margin if there is one
    # (some pages shift the margin by a few points, a stray "Q30" in the preamble must not count), else any 'Q.n' in the left part of the page
    carry = [(w[0], w[2]) for w in words if w[5].lower() == "carry"]  # "Q.1 - Q.10 Carry ONE mark each": a Q.n on that line is a banner, not a question
    cand = [c for c in cand if not any(p == c[0] and abs(y - c[2]) < 3 for p, y in carry)]
    marks, prev = [], (0, 0.0)
    for n in range(1, 61):
        after = [c for c in cand if c[1] == n and (c[0], c[2]) > prev]
        pick = sorted((c for c in after if abs(c[3] - mode_x) <= 12), key=lambda m: (m[0], m[2])) or sorted(after, key=lambda m: (m[0], m[2]))
        if pick:
            marks.append(pick[0])
            prev = (pick[0][0], pick[0][2])
    by_page = {}
    for w in words:
        by_page.setdefault(w[0], []).append(w)
    banners = []
    for p, ws in by_page.items():
        ws.sort(key=lambda w: (round(w[2]), w[1]))
        for a, b in zip(ws, ws[1:]):
            if a[5].lower() == "section" and abs(a[1] - mode_x) < 15 and re.fullmatch(r"[ABC]:?", b[5]) and abs(a[2] - b[2]) < 3:
                banners.append((p, a[2]))
    for p, ws in by_page.items():  # 2016-2021 style banner line: "Q. 11 - Q. 30 carry two marks each."
        rows = {}
        for w in ws:
            rows.setdefault(round(w[2] / 3), []).append(w)
        for row in rows.values():
            line = " ".join(w[5] for w in sorted(row, key=lambda w: w[1]))
            if re.search(r"Q\.?\s*\d+\D{0,6}Q\.?\s*\d+\s+carry\b", line, re.I):
                banners.append((p, min(w[2] for w in row)))
    return marks, banners, mode_x


def render_clean(pdf, last_page, tmp):
    """{page: (w, h, rgb)} of the pages with the page watermark divided out (tools/flatfield.py, numpy in .venv-vlm); None if that is not possible (scan, few pages, no numpy)."""
    py = REPO / ".venv-vlm/bin/python"
    if not py.exists():
        return None
    out = Path(tmp) / "ff"
    if subprocess.run([str(py), str(REPO / "tools/flatfield.py"), str(pdf), "130", str(out)], capture_output=True).returncode:
        return None
    res = {}
    for p in range(1, last_page + 1):
        raw = (out / f"p{p}.ppm").read_bytes()
        m = re.match(rb"P6\s+(\d+)\s+(\d+)\s+255\s", raw)
        res[p] = (int(m[1]), int(m[2]), raw[m.end():])
    return res


def build(exam, year, images_only=False):
    """images_only: redo the PNGs only (same geometry, cleaner pixels) for a paper that already exists or is already reviewed; nothing else is written."""
    code, subj, subj_name, title = EXAMS[exam]
    if not images_only and (REPO / "tools/jee_text" / exam / f"{year}.json").exists():
        raise SystemExit(f"{exam} {year}: already reviewed (tools/jee_text): not rebuilding")
    pdf = SRC / code / f"{code}{year}.pdf"
    words, size = pdf_words(pdf)
    ocr = sum(1 for w in words if w[0] < len(size)) < 20 * (len(size) - 1)  # image-only paper (2017 scans keep a text layer only on the appended key page)
    if ocr:  # image-only paper: the same checks run on Tesseract's word boxes
        words, size = pdf_words_ocr(pdf)
    words = merge_q(words)
    keys, alts = paper_key(code, year)
    marks, banners, mode_x = find_markers(words, size)
    nums = [m[1] for m in marks]
    if nums != list(range(1, 61)) or sorted(keys) != nums:
        raise SystemExit(f"{exam} {year}: question markers {nums[:3]}..{nums[-3:]} ({len(nums)}) do not match key ({len(keys)})")
    # ---- subject evidence: the running page header names the paper's subject
    seen = {}
    for w in words:
        if w[4] < 0.15 * size[1][1]:
            seen.setdefault((round(w[1]), round(w[2]), w[5]), set()).add(w[0])
    qp = marks[-1][0]  # the question pages: 2016-2018 papers append the key pages, which have no running header
    header = [k for k, pgs in seen.items() if len({p for p in pgs if p <= qp}) >= 0.8 * qp]  # running header: same text at the same position on nearly every page
    head_pages = {p for p in size if p <= qp and any(re.sub(r"\W", "", k[2].lower()) in subj_name.lower().replace("-", " ").split() and p in seen[k] for k in header)}
    header_ok = len(head_pages) >= 0.9 * qp
    # ---- printed marks banners ("Q.11 - Q.30 Carry TWO marks each") vs the fixed JAM structure
    text = " ".join(w[5] for w in words)
    printed = {(int(a), int(b)): (1 if m.upper() == "ONE" else 2) for a, b, m in re.findall(r"Q\.\s*(\d+)\s*[–-]\s*Q\.\s*(\d+)\s*Carry\s+(ONE|TWO)", text, re.I)}
    bad = [(r, m) for r, m in printed.items() if any(MARKS(n) != m for n in range(r[0], r[1] + 1))]
    ev = {"paper_header_names_subject": header_ok, "header_pages": f"{len(head_pages)}/{qp}", "printed_mark_banners": {f"{a}-{b}": m for (a, b), m in sorted(printed.items())},
          "banners_disagree_with_structure": bad, "markers": len(marks), "keys": len(keys), "ocr_markers": ocr}
    if not header_ok or bad or (not printed and not ocr):  # OCR cannot read the marks banners reliably: the key rows carry marks and are checked in jam_key
        raise SystemExit(f"{exam} {year}: subject/marks not verified: {ev}")
    # ---- crops
    header_ys = {k[1] for k in header}
    head = max((w[4] for w in words if w[4] < 0.15 * size[1][1] and any(abs(w[2] - y) < 4 for y in header_ys)), default=0)  # the whole header line (page numbers differ per page)
    foot = min((w[2] for w in words if w[2] > size[1][1] - 60), default=size[1][1] - 30)
    top_px, limit_px = int((head + 3) * PT), int((foot - 2) * PT)
    x0, x1 = int((mode_x - 8) * PT), int((size[1][0] - mode_x + 8) * PT)
    last_page = marks[-1][0]
    with tempfile.TemporaryDirectory() as tmp:
        pages = render_pages(pdf, range(1, last_page + 1), tmp)
        clean = (None if ocr else render_clean(pdf, last_page, tmp)) or pages  # crop geometry comes from `pages`, pixels from `clean`
    bottom = {p: content_bottom(pages[p], top_px, limit_px) for p in pages}
    ends = [(w[0], w[2]) for w, w2 in zip(words, words[1:]) if w[5] == "END" and w2[5] == "OF" and w2[0] == w[0] and abs(w2[2] - w[2]) < 3]  # "END OF THE QUESTION PAPER"
    stops = sorted([(m[0], m[2], "q") for m in marks] + [(p, y, "s") for p, y in banners + ends])  # question starts and section banners in page order
    imgdir = CONTENT / "img" / exam / str(year)
    for old in imgdir.glob("q*.png") if imgdir.exists() and not images_only else []:
        old.unlink()
    out = []
    for i, (pg, n, y) in enumerate([(m[0], m[1], m[2]) for m in marks]):
        nxt = next((s for s in stops if (s[0], s[1]) > (pg, y)), None)
        y0 = int((y - PAD) * PT)
        if nxt is None:
            segs = [(pg, y0, bottom[pg])]
        elif nxt[0] == pg:
            segs = [(pg, y0, int((nxt[1] - PAD) * PT))]
        else:
            segs = [(pg, y0, bottom[pg])] + [(mid, top_px, bottom[mid]) for mid in range(pg + 1, nxt[0])]
            if nxt[1] - head > 30:  # the next stop is well below the header: this question continues on that page
                segs.append((nxt[0], top_px, int((nxt[1] - PAD) * PT)))
        rows = [r for p, a, b in segs for r in crop_rows(clean[p], a, b, x0, x1)]  # watermark divided out (flat-field)
        if clean is pages:  # no flat-field possible (scan, few pages): whiten the pale tinted watermark instead
            rows = dewatermark(rows)
        kb = write_png(imgdir / f"q{n:02d}.tmp.png", rows, x1 - x0)
        os.replace(imgdir / f"q{n:02d}.tmp.png", imgdir / f"q{n:02d}.png")  # atomic: a running Paddle read never sees a half-written file
        if kb > 200_000:
            raise SystemExit(f"{exam} {year} q{n}: image {kb // 1000} KB (limit 200 KB)")
        typ = jam_type(n)
        # completeness: the words inside the crop hold the marker once and, for MCQ/MSQ, (B)(C)(D) exactly once and (A) at least once
        inw = [w for w in words if any(w[0] == p and a <= w[2] * PT and w[4] * PT <= b + PAD * PT for p, a, b in segs)]
        dup = lambda w: any(o is not w and o[0] == w[0] and abs(o[1] - w[1]) < 3 and abs(o[2] - w[2]) < 3 and (re.fullmatch(r"[A-Za-z]+Q\d+", o[5]) or re.fullmatch(r"Q\.?%d\.?" % n, o[5])) for o in inw)  # OCR: the digits pass repeats "MCQ1" as "Q1", or misreads the marker, in the same box
        inq = [w[5] for w in inw]
        opts = [sum(1 for t in inq if t.startswith(f"({c})") or t in (f"{c})", f"({c}")) for c in "ABCD"]  # "(A)X is granite": the label may be glued to the first word  # some papers print "A)" without the bracket
        others = [w[5] for w in inw if re.fullmatch(r"Q\.?\d+\.?", w[5]) and w[5].strip("Q.") != str(n) and not dup(w) and (not ocr or abs(w[1] - mode_x) < 6)]  # OCR: stray digits-pass tokens sit off the marker column
        if not any(re.fullmatch(r"Q\.?%d\.?" % n, t) for t in inq) or others or (typ != "nat" and ((sum(o >= 1 for o in opts) < 3) if ocr else (opts[0] < 1 or opts[1:] != [1, 1, 1]))):  # (A) may also be a symbol in the stem; OCR may miss one label
            raise SystemExit(f"{exam} {year} q{n}: crop incomplete or mixed (markers {others}, options {opts})")
        q = {"id": f"{exam}-{year}-q{n:02d}", "number": n, "section": SECTION(n), "subject": subj, "chapter": "jam-unsorted", "subtopic": "all", "type": typ,
             "marks": MARKS(n), "stem": f"![Q{n}](img/{exam}/{year}/q{n:02d}.png)", "images": [], "reviewed": False, "verification": "official_key"}
        if typ != "nat":
            q["options"] = ["", "", "", ""]
        ans = keys[n]
        if ans == "MTA":
            q["answer"], q["dropped"], q["flag"] = None, True, "Marks to all (question dropped by the exam body)."
        else:
            q["answer"], q["verified"] = ans, True
        if n in alts:
            q["alt_answers"] = alts[n]
        out.append(q)
    meta = {"source": f"{title} {year}", "exam": exam, "year": year, "paper": str(year), "label": str(year), "duration_min": 180, "total_marks": 100, "option_labels": "ABCD",
            "practice": False, "draft": True, "source_url": f"https://jam2026.iitb.ac.in/files/{code}{year}.pdf" if year < 2026 else f"https://jam2026.iitb.ac.in/files/{code}_QP.pdf",
            "key_url": next((json.loads(l)["url"] for l in open(SRC / "manifest.jsonl") if json.loads(l)["file"] == f"{code}/{code}{year}_key.pdf"), None),
            "license": f"Official question paper and answer key (JAM {year}), reproduced for education",
            "sections": [{"id": "A", "name": "Section A · MCQ", "type": "mcq"}, {"id": "B", "name": "Section B · MSQ", "type": "msq"}, {"id": "C", "name": "Section C · NAT", "type": "nat"}],
            "negative_fraction": {"mcq": 1 / 3, "msq": 0, "nat": 0}, "msq_scoring": "all-or-nothing"}
    if images_only:
        return imgdir, ev
    path = CONTENT / "pyq" / exam / f"{year}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"meta": meta, "questions": out}, indent=1, ensure_ascii=False))
    ev_path = REPO / "reports" / f"{exam}_subjects.json"
    d = json.loads(ev_path.read_text()) if ev_path.exists() else {}
    d[str(year)] = {"status": "ok", "subject": subj, **ev}
    ev_path.parent.mkdir(exist_ok=True)
    ev_path.write_text(json.dumps(dict(sorted(d.items())), indent=1, ensure_ascii=False) + "\n")
    return path, ev


if __name__ == "__main__":
    if sys.argv[1] == "images":  # python tools/jam.py images [exam year]: refresh the PNGs of one paper, or of every paper that exists
        todo = [(sys.argv[2], int(sys.argv[3]))] if len(sys.argv) > 3 else [(f.parent.name, int(f.stem)) for f in sorted((CONTENT / "pyq").glob("jam_*/20*.json")) if f.parent.name in EXAMS]
        for exam, year in todo:
            try:
                print(exam, year, build(exam, year, images_only=True)[0], flush=True)
            except SystemExit as e:
                print(exam, year, "SKIPPED:", str(e)[:200], flush=True)
    else:
        path, ev = build(sys.argv[1], int(sys.argv[2]))
        print(path, json.dumps(ev))
