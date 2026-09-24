"""JEE Advanced papers (official, with the final answer key printed under every question) -> content/pyq/jee_adv/<paper>.json + one image per question.

Source PDFs are the organising institute's own: the paper with "Answer: C" / "Answer: A, C" / "Answer: [1.15 to 1.25]" under each question
(2025 past-papers page, 2026 final-key documents, 2024 "With Final Keys" files). Everything is read from the PDF itself: the subject of each block,
each section's type, marks, negative and partial marking (from its marking box), each question's answer. Each question is cropped from the page
(from its "Q.n" line down to just above its "Answer" line, so the key never appears in the image). Questions that share a passage
("PARAGRAPH", or "Question Stem for Question Nos. 15 and 16" from 2026) get that passage on top of their own image, every one of them.

Manifest tools/jee_adv_sources.json: {"<year>": [{"paper": 1, "url": <pdf with key>, "paper_url": ..., "key_url": ...}, ...]}. Standard library + poppler only.
"""
import json, re, tempfile, urllib.request
from pathlib import Path

import jee_main as J

CONTENT, CACHE = J.CONTENT, J.REPO / "sources/papers/jee_adv"
MANIFEST = J.REPO / "tools/jee_adv_sources.json"
DPI = 130
PT = DPI / 72
TOP, BOTTOM = 50, 790  # pt: page header above, page footer ("3/9") below
PASSAGE = r"[“\"']?PARAGRAPH|Question Stem for Question"  # a passage shared by the next questions
X0, X1 = 38, 557  # pt
SUBJ_NAME = dict(J.SUBJECTS)


def fetch(url, dest):
    dest.parent.mkdir(parents=True, exist_ok=True)
    data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=180).read()
    if data[:4] != b"%PDF":
        raise SystemExit(f"{url}: not a pdf")
    dest.write_bytes(data)


def lines_of(words):
    """[(page, y0, y1, x0, text)] one per printed line, in reading order (words within 2.5pt vertically share a line)."""
    out = []
    for p in sorted({w[0] for w in words}):
        ws = sorted((w for w in words if w[0] == p), key=lambda w: (w[2], w[1]))
        cur = []
        for w in ws:
            if cur and abs(w[2] - cur[0][2]) > 2.5:
                out.append(cur)
                cur = []
            cur.append(w)
        if cur:
            out.append(cur)
    res = []
    for ln in out:
        ln = sorted(ln, key=lambda w: w[1])
        res.append((ln[0][0], min(w[2] for w in ln), max(w[4] for w in ln), ln[0][1], " ".join(w[5] for w in ln), ln))
    res.sort(key=lambda l: (l[0], l[1]))
    return res


def parse_section(text):
    """Type, marks, negative and partial marking from a section's instruction box."""
    t = re.sub(r"\s+", " ", text)
    m = re.search(r"Maximum Marks:\s*(\d+)", t)
    full = re.search(r"Full Marks\s*:\s*\+(\d+)", t)
    neg = re.search(r"Negative Marks\s*:\s*[−\-–]\s*(\d+)", t)
    if not (m and full):
        raise SystemExit(f"cannot read the marking of section: {t[:200]}")
    if re.search(r"NUMERICAL VALUE|NON-NEGATIVE INTEGER|SINGLE DIGIT INTEGER", t, re.I):  # 2026 says NUMERICAL VALUE, 2024 NON-NEGATIVE INTEGER
        typ = "nat"
    elif re.search(r"ONE OR MORE THAN ONE", t, re.I):
        typ = "msq"
    else:
        typ = "mcq"  # single correct, matching lists and paragraph-based MCQs
    return {"max": int(m.group(1)), "marks": int(full.group(1)), "negative": int(neg.group(1)) if neg else 0, "partial": bool(re.search(r"Partial Marks", t)), "type": typ}


def parse_answer(raw, typ, where):
    """(answer, alternative answers) from the printed key."""
    raw = raw.strip()
    if typ == "nat":
        def one(part):
            m = re.fullmatch(r"\[?\s*(-?[\d.]+)\s*(?:to|–|-)\s*(-?[\d.]+)\s*\]?", part.strip(), re.I)  # "[1.15 to 1.25]" / "[3.9 TO 4.1]"
            if m:
                lo, hi = float(m.group(1)), float(m.group(2))
                return lo if lo == hi else {"min": lo, "max": hi}
            single = re.fullmatch(r"\[?\s*(-?[\d.]+)\s*\]?", part.strip())  # "105" or "[2520]"
            if single:
                v = float(single.group(1))
                return int(v) if v == int(v) else v
            raise SystemExit(f"{where}: numerical answer '{raw}'")
        vals = [one(p) for p in re.split(r"\bor\b", raw, flags=re.I)]  # "0.5 OR 0.75": either value is accepted
        return vals[0], vals[1:]
    if re.search(r"\bor\b", raw, re.I):  # "A or B" (single correct) / "BD or D" (multiple correct): the key accepts either
        parts = [x.strip("() ") for x in re.split(r"\bor\b", raw, flags=re.I)]
        if not all(re.fullmatch(r"[A-D](?:\s*,?\s*[A-D])*", p) for p in parts):
            raise SystemExit(f"{where}: option answer '{raw}'")
        sets = [sorted({"ABCD".index(c) for c in re.findall(r"[A-D]", p)}) for p in parts]
        if typ == "mcq":
            if any(len(s) != 1 for s in sets):
                raise SystemExit(f"{where}: single-correct question with answer '{raw}'")
            return sets[0][0], [s[0] for s in sets[1:]]
        return sets[0], sets[1:]
    letters = re.findall(r"[A-D]", raw.replace("(", " ").replace(")", " "))
    if not letters or re.sub(r"[A-D(),\s]|and", "", raw):
        raise SystemExit(f"{where}: option answer '{raw}'")
    idx = sorted({"ABCD".index(x) for x in letters})
    if typ == "mcq":
        if len(idx) != 1:
            raise SystemExit(f"{where}: single-correct question with answer '{raw}'")
        return idx[0], []
    return idx, []


def build_paper(year, entry):
    paper = entry["paper"]
    slug = f"{year}p{paper}"
    pdf = CACHE / f"{slug}.pdf"
    if not pdf.exists():
        fetch(entry["url"], pdf)
    words, size = J.pdf_words(pdf)
    lines = lines_of(words)
    # page footer "i/n": a new subject block starts where i == 1
    foot = {}
    for p, y0, y1, x0, t, _w in lines:
        m = re.fullmatch(r"(\d+)/(\d+)", t)
        if m and y0 > BOTTOM:
            foot[p] = int(m.group(1))
    starts = [p for p in sorted(foot) if foot[p] == 1]
    if len(starts) != 3:
        raise SystemExit(f"{slug}: expected 3 subject blocks, found page footers restarting at {starts}")
    block_of = lambda p: max(i for i, s in enumerate(starts) if s <= p)
    named = {}  # subject names printed in the page header of a block's first page (2024, 2025)
    for p, y0, y1, x0, t, _w in lines:
        if y1 < TOP and p in starts:
            m = re.search(r"\b(Mathematics|Physics|Chemistry)\b", t)
            if m:
                named[block_of(p)] = {"Mathematics": "math", "Physics": "phy", "Chemistry": "chem"}[m.group(1)]

    # ---- walk the lines: sections, question starts, answers
    qs, sec, sec_text, sec_open = [], None, [], False
    start, qn, secs = None, None, {}
    pending = None  # (page, y) where the next question's region begins
    para = None  # the passage the following questions share: {"start": (page, y), "end": (page, y) or None}
    for li, (p, y0, y1, x0, t, lw) in enumerate(lines):
        if y1 < TOP or (y0 > BOTTOM and not t.startswith("Answer")):  # page header / footer (an answer can be pushed down into the footer zone)
            continue
        b = block_of(p)
        m = re.match(r"SECTION (\d+) \(Maximum Marks", t)
        if m:
            sec = {"block": b, "n": int(m.group(1))}
            sec_text, sec_open, pending, qn, para = [t], True, None, None, None
            secs[(b, sec["n"])] = sec
            continue
        is_q = re.match(r"Q\.(\d+)\b", t) and x0 < 70
        is_par = re.match(PASSAGE, t)
        if sec_open and not (is_q or is_par):
            sec_text.append(t)
            continue
        if sec_open:  # the box ends where the first question (or paragraph) starts
            sec.update(parse_section(" ".join(sec_text)))
            sec_open = False
        if is_par:  # a passage starts; it ends where its first question starts
            para, pending = {"start": (p, y0 - 3), "end": None}, None
            continue
        if is_q:
            if para is not None and para["end"] is None:
                para["end"] = (p, y0 - 3)
            if pending is None:
                pending = (p, y0 - 3)
            if is_q:
                qn = int(re.match(r"Q\.(\d+)", t).group(1))
            continue
        if qn is not None:
            # "Answer: C" / "Answer Q3: B" / "Answer: [1.15 to 1.25]", usually on its own line but sometimes right after the last row of options on the same line
            for i in range(len(lw)):
                tail = " ".join(w[5] for w in lw[i:])
                m = re.match(r"Answer(?: Q\d+)?\s*:\s*(.*)$", tail) or re.match(r"(?:Question Dropped\.?\s*)?(MARKS TO ALL|BONUS)\b", tail)  # a dropped question has no answer
                if m:
                    # on its own line the answer ends the question; when it shares a line with an option row (2024) the question goes on below it
                    qs.append({"block": b, "sec": sec, "q": qn, "start": pending, "end": (p, y0 - 2) if i == 0 else None, "para": para, "li": li, "raw": m.group(1),
                               "blank": (p, min(w[1] for w in lw[i:]), y0, max(w[3] for w in lw[i:]), y1)})  # the answer words (and their red box), painted out of the page image
                    pending, qn = None, None
                    break
    if not qs:
        raise SystemExit(f"{slug}: no questions found")

    def question_end(li):
        """Where a question whose answer sat mid-question ends: just above the next question, paragraph, section or end marker."""
        for p, y0, y1, x0, t, _w in lines[li + 1:]:
            if y1 < TOP or y0 > BOTTOM:
                continue
            if re.match(r"SECTION \d+ \(Maximum Marks", t) or (re.match(r"Q\.\d+\b", t) and x0 < 70) or re.match(PASSAGE, t) or t.startswith("END OF THE QUESTION PAPER"):
                return (p, y0 - 3)
        raise SystemExit(f"{slug}: no end found for a question whose answer is on an option line")
    for q in qs:
        if q["end"] is None:
            q["end"] = question_end(q["li"])

    # ---- checks against the printed marking boxes
    for (b, n), s in secs.items():
        got = [q for q in qs if q["sec"] is s]
        if len(got) * s["marks"] != s["max"]:
            raise SystemExit(f"{slug}: block {b} section {n}: {len(got)} questions x {s['marks']} != printed maximum {s['max']}")
    total = sum(q["sec"]["marks"] for q in qs)
    if total != 180:
        raise SystemExit(f"{slug}: total marks {total}, expected 180")

    # ---- subjects
    with tempfile.TemporaryDirectory() as tmp:
        pages = {p: (w, h, bytearray(rgb)) for p, (w, h, rgb) in J.render_pages(pdf, range(1, len(size) + 1), tmp, dpi=DPI).items()}
        for q in qs:  # the printed key must never appear in an image, even where it shares a line with the options
            p, xa, ya, xb, yb = q["blank"]
            w, h, rgb = pages[p]
            xa_, xb_ = max(0, int(xa * PT) - 2), min(w, int(xb * PT) + 2)
            for y in range(max(0, int(ya * PT) - 1), min(h, int(yb * PT) + 2)):
                rgb[(y * w + xa_) * 3:(y * w + xb_) * 3] = b"\xff" * ((xb_ - xa_) * 3)
            # the key PDFs draw a red box around each answer: clear red pixels around the answer words
            ex0, ex1 = max(0, int(xa * PT) - 45), min(w, int(xb * PT) + 60)
            for y in range(max(0, int(ya * PT) - 16), min(h, int(yb * PT) + 14)):
                for x in range(ex0, ex1):
                    o = (y * w + x) * 3
                    if rgb[o] > 150 and rgb[o + 1] < 120 and rgb[o + 2] < 120:
                        rgb[o:o + 3] = b"\xff\xff\xff"
        x0, x1 = int(X0 * PT), int(X1 * PT)
        top_px, bot_px = int(TOP * PT), int(BOTTOM * PT)
        imgdir = CONTENT / "img/jee_adv" / slug
        for old in imgdir.glob("q*.png") if imgdir.exists() else []:
            old.unlink()
        texts = [[] for _ in range(3)]
        for i, q in enumerate(qs):
            def region(start, end):
                (sp, sy), (ep, ey) = start, end
                return [(sp, int(sy * PT), int(ey * PT))] if sp == ep else \
                    [(sp, int(sy * PT), bot_px)] + [(mp, top_px, bot_px) for mp in range(sp + 1, ep)] + [(ep, top_px, int(ey * PT))]
            segs = region(q["start"], q["end"])
            if q["para"]:  # the shared passage first, then this question
                segs = region(q["para"]["start"], q["para"]["end"]) + segs
            rows = [r for p, a, b in segs for r in J.crop_rows(pages[p], max(a, top_px), min(b, bot_px), x0, x1)]
            red = lambda r: any(a > 150 and b < 120 and c < 120 for a, b, c in zip(r[0::3], r[1::3], r[2::3]))
            while rows and (min(rows[-1]) > 245 or red(rows[-1])):  # trim blank rows and stray bits of the answer's red box at the end, and blank rows at the start
                rows.pop()
            while rows and min(rows[0]) > 245:
                rows.pop(0)
            q["rows"] = rows
            q["words"] = " ".join(w[5] for w in words if any(w[0] == p and a <= w[2] * PT and w[4] * PT <= b + 4 for p, a, b in segs)).lower()
            texts[q["block"]].append(q["words"])
        det, score = J.classify([" ".join(t) for t in texts])
        subj = [named.get(b, det[b]) for b in range(3)]
        if len(set(subj)) != 3:
            raise SystemExit(f"{slug}: could not tell the subjects apart: named {named}, detected {det}, {score}")
        if named and any(named.get(b) not in (None, det[b]) for b in range(3)):
            print(f"  note {slug}: header subjects {named} differ from keyword detection {det}; using the header")
        out, sections, seen = [], [], {}
        for n, q in enumerate(qs, 1):
            s, b = q["sec"], q["block"]
            sid = f"{subj[b]}-{s['n']}"
            if sid not in seen:
                seen[sid] = True
                sections.append({"id": sid, "name": f"{SUBJ_NAME[subj[b]]} · Section {s['n']}", "group": SUBJ_NAME[subj[b]], "type": s["type"]})
            size_b = J.write_png(imgdir / f"q{n:02d}.png", q["rows"], x1 - x0)
            if size_b > 200_000:
                raise SystemExit(f"{slug} q{n}: image {size_b // 1000} KB (limit 200 KB)")
            # `number` is the number printed in the question image (restarts for each subject, as in the real paper); the id keeps the running order
            d = {"id": f"jee_adv-{slug}-q{n:02d}", "number": q["q"], "section": sid, "subject": subj[b], "chapter": "jee-unsorted", "subtopic": "all", "type": s["type"],
                 "marks": s["marks"], "negative": s["negative"], "stem": f"![Q{n}](img/jee_adv/{slug}/q{n:02d}.png)", "images": [], "reviewed": False, "verification": "official_key"}
            if s["partial"]:
                d["partial"] = True
            if s["type"] in ("mcq", "msq"):
                d["options"] = ["", "", "", ""]
            if re.match(r"(MARKS TO ALL|BONUS)", q["raw"], re.I):
                d["answer"], d["dropped"], d["flag"] = None, True, "Marks to all (question dropped by the exam body)."
            else:
                d["answer"], alts = parse_answer(q["raw"], s["type"], f"{slug} {SUBJ_NAME[subj[b]]} Q.{q['q']}")
                if alts:
                    d["alt_answers"] = alts
            out.append(d)
    meta = {"source": f"JEE Advanced {year} · Paper {paper}", "exam": "jee_adv", "year": year, "paper": slug, "label": f"Paper {paper}", "duration_min": 180, "total_marks": total,
            "interface": "jee", "practice": False, "source_url": entry["paper_url"], "key_url": entry["key_url"],
            "license": f"Official question paper and final answer key of JEE (Advanced) {year} (organising IIT). Each question is a crop of the official PDF.",
            "sections": sections, "negative_fraction": {}}
    path = CONTENT / "pyq/jee_adv" / f"{slug}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"meta": meta, "questions": out}, indent=1, ensure_ascii=False))
    return slug, path, meta


def build_year(year):
    slugs = []
    for e in json.loads(MANIFEST.read_text())[str(year)]:
        slug, path, meta = build_paper(year, e)
        qs = json.loads(path.read_text())["questions"]
        print(f"{slug}: {len(qs)} questions, {meta['total_marks']} marks")
        slugs.append(slug)
    reg_path = CONTENT / "sources.json"
    reg = json.loads(reg_path.read_text())
    e0 = json.loads(MANIFEST.read_text())[str(year)][0]
    reg[f"jee_adv_{year}"] = {"kind": "pyq", "exam": "jee_adv", "year": year, "name": f"JEE Advanced {year} (Paper 1 and 2)", "paper_url": "https://jeeadv.ac.in/archive.html", "key_url": "https://jeeadv.ac.in/archive.html",
                              "license": f"Official question papers and final answer keys of JEE (Advanced) {year}.", "builder": f"tools/papers/jee_adv_{year}.py",
                              "files": [f"pyq/jee_adv/{s}.json" for s in slugs], "status": "live"}
    reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")
