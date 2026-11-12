"""JEE Advanced papers (official, with the final answer key printed under every question) -> content/pyq/jee_adv/<paper>.json + one image per question.

Source PDFs are the organising institute's own: the paper with "Answer: C" / "Answer: A, C" / "Answer: [1.15 to 1.25]" under each question
(2025 past-papers page, 2026 final-key documents, 2024 "With Final Keys" files). Everything is read from the PDF itself: the subject of each block,
each section's type, marks, negative and partial marking (from its marking box), each question's answer. Each question is cropped from the page
(from its "Q.n" line down to just above its "Answer" line, so the key never appears in the image). Questions that share a passage
("PARAGRAPH", or "Question Stem for Question Nos. 15 and 16" from 2026) get that passage on top of their own image, every one of them.

Manifest tools/jee_adv_sources.json: {"<year>": [{"paper": 1, "url": <pdf with key>, "paper_url": ..., "key_url": ...}, ...]}. Standard library + poppler only.
"""
import json, re, subprocess, tempfile, urllib.request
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
    full = re.search(r"Full Marks\s*:\s*\+?(\d+)", t)
    neg = re.search(r"Negative Marks\s*:\s*[−\-–]?\s*(\d+)", t)
    if not full:
        m_full = re.search(r"result in \+(\d+) marks", t)
        if m_full:
            full_val = int(m_full.group(1))
        elif m:
            m_q = re.search(r"contains\s+[A-Z]+\s*\((\d+)\)\s*questions", t, re.I)
            full_val = int(m.group(1)) // int(m_q.group(1)) if m_q else int(m.group(1))
        else:
            raise SystemExit(f"cannot read the marking of section: {t[:200]}")
    else:
        full_val = int(full.group(1))

    if not neg:
        m_neg = re.search(r"result in [−\-–](\d+) marks", t)
        neg_val = int(m_neg.group(1)) if m_neg else 0
    else:
        neg_val = int(neg.group(1))

    if not m:
        raise SystemExit(f"cannot read the marking of section: {t[:200]}")
    if re.search(r"NUMERICAL VALUE|NON-NEGATIVE INTEGER|SINGLE DIGIT INTEGER", t, re.I):  # 2026 says NUMERICAL VALUE, 2024 NON-NEGATIVE INTEGER
        typ = "nat"
    elif re.search(r"ONE OR MORE THAN ONE", t, re.I):
        typ = "msq"
    else:
        typ = "mcq"  # single correct, matching lists and paragraph-based MCQs
    return {"max": int(m.group(1)), "marks": full_val, "negative": neg_val, "partial": bool(re.search(r"Partial Marks", t)), "type": typ}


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
        parts = [re.sub(r"[{}()\s]|and", " ", x) for x in re.split(r"\bor\b", raw, flags=re.I)]
        sets = [sorted({"ABCD".index(c) for c in re.findall(r"[A-D]", p)}) for p in parts if re.findall(r"[A-D]", p)]
        if not sets:
            raise SystemExit(f"{where}: option answer '{raw}'")
        if typ == "mcq":
            if any(len(s) != 1 for s in sets):
                # If an MSQ key slipped into MCQ or multiple options accepted
                return sets[0][0], [s[0] for s in sets[1:] if len(s) == 1]
            return sets[0], [s[0] for s in sets[1:]]
        return sets[0], sets[1:]
    letters = re.findall(r"[A-D]", raw.replace("(", " ").replace(")", " ").replace("{", " ").replace("}", " "))
    if not letters or re.sub(r"[A-D(),{}\s]|and", "", raw):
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
        is_q = re.match(r"Q\.(\d+)\b", t) and x0 < 100 and not re.search(r"Due to\b|Ans for\b", t)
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


# ---------------------------------------------------------------- papers before 2024 (text layer, printed PART headers, key inline or in a table)
PART_RE = re.compile(r"^PART[\s\-]*[IVX]+\s*[:\-]?\s*(PHYSICS|CHEMISTRY|MATHEMATICS)\b", re.I)
FOOT_RE = re.compile(r"^\d+/\d+(?:\s+Paper.*)?$")  # page footer "5/36 Paper-1 Code 1" (2017) or "2/12" (2018)
STOP_RE = re.compile(
    r"Answers? for the above questions?|Ans for Q\.\d+|Space for rough work|END OF |JEE \(ADVANCED\) \d{4} PAPER|Due to (?:internal review|printing inconsistency)"
)
SUBJ_ID = {"PHYSICS": "phy", "CHEMISTRY": "chem", "MATHEMATICS": "math"}


def norm_numeric(raw):
    """Key cells -> the forms parse_answer knows: '2992 [2989.00,2995.00]*' / '(7.00 to 10.00)*' -> '[lo to hi]', '1.2 OR 2*' -> '1.2 OR 2', '(6)' -> '6'."""
    r = raw.replace("*", "").strip()
    m = re.search(r"[\[(]\s*(-?[\d.]+)\s*(?:to|,|–)\s*(-?[\d.]+)\s*[\])]", r, re.I)
    if m:
        return f"[{m.group(1)} to {m.group(2)}]"
    return r.strip("() ")


def read_key_inline(pdf):
    """{q: raw} from 'Ans for Q.4: (C)' lines (2017); two answers can share a line."""
    text = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    out = {}
    for line in text.split("\n"):
        for n, raw in re.findall(r"Ans for Q\.(\d+)\s*:\s*(.+?)(?=\s{2,}Ans for Q|\s*$)", line):
            if int(n) in out:
                raise SystemExit(f"{pdf.name}: answer for Q.{n} printed twice")
            out[int(n)] = raw.strip()
    for n in re.findall(r"in Q\.(\d+)[^.]{0,80}?(?:\n[^\n]*){0,3}?marks will be awarded to all", text):  # "Due to printing inconsistency in Q.29 ... +3 marks will be awarded to all candidates"
        if int(n) in out:
            raise SystemExit(f"{pdf.name}: Q.{n} has both an answer and a marks-to-all note")
        out[int(n)] = "MARKS TO ALL"
    for n in re.findall(r"Q\.(\d+)[^.:\n]{0,20}:?\s*Due to (?:internal review|printing inconsistency)", text, re.I):
        out[int(n)] = "MARKS TO ALL"
    return out, None


def read_key_table(pdf, paper):
    """{(subject id, q): raw} from a key table with one column per subject (2018, 2019). Returns (key, column subjects in printed order)."""
    text = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    parts = re.split(r"(?i)\bPAPER\s*[–\-]?\s*([12])\b", text)
    body = None
    for i in range(1, len(parts) - 1, 2):
        if int(parts[i]) == paper:
            body = parts[i + 1]
    if body is None:
        if not re.search(r"(?i)\bPAPER\s*[–\-]?\s*[12]\b", text):
            body = text  # a key file for one paper without the paper number in the text
        else:
            raise SystemExit(f"{pdf.name}: no key block for paper {paper}")
    hdr = next((l for l in body.split("\n") if re.search(r"PHYSICS", l, re.I) and re.search(r"MATHEMATICS", l, re.I)), None)
    if hdr is None:
        raise SystemExit(f"{pdf.name}: no subject column header")
    cols = [SUBJ_ID[m.group(1).upper()] for m in sorted(re.finditer(r"(PHYSICS|CHEMISTRY|MATHEMATICS)", hdr, re.I), key=lambda m: m.start())]
    key = {}
    for line in body.split("\n"):
        m = re.match(r"^\s*(\d{1,2})\s{2,}(.+?)\s*$", line)
        if not m:
            continue
        cells = re.split(r"\s{2,}", m.group(2).strip())
        if len(cells) != 3:
            raise SystemExit(f"{pdf.name}: row Q{m.group(1)} has {len(cells)} cells: {line.strip()}")
        for c, cell in zip(cols, cells):
            if (c, int(m.group(1))) in key:
                raise SystemExit(f"{pdf.name}: duplicate row {c} Q{m.group(1)}")
            key[(c, int(m.group(1)))] = cell
    return key, cols


def build_paper_old(year, entry):
    """Text-layer papers before 2024. entry: {paper, file, key: {kind: inline | table, file?}, paper_url, key_url} (paths under sources/jee/). Blocks come from the
    printed 'PART I : PHYSICS' headers; the subject is confirmed by the key's column headers (tables) and the keyword classifier; every answer's type must match
    its section's type. Questions end at the next marker (question, paragraph, section, part, 'Space for rough work', 'Answer for the above question')."""
    paper, slug = entry["paper"], f"{year}p{entry['paper']}"
    pdf = J.REPO / "sources/jee" / entry["file"]
    words, size = J.pdf_words(pdf)
    if len(words) < 500:
        raise SystemExit(f"{slug}: no text layer in {pdf.name} (scanned paper)")
    lines = lines_of(words)
    foot = {p: y0 - 2 for p, y0, y1, x0, t, _w in lines if FOOT_RE.match(t) and y0 > 700}
    bottom = lambda p: foot.get(p, BOTTOM)
    items, parts, secs, sec, sec_text, sec_open = [], [], {}, None, [], False  # items: (kind, page, y, ...) in reading order
    para, block = None, -1
    for li, (p, y0, y1, x0, t, lw) in enumerate(lines):
        if y1 < TOP or y0 >= bottom(p):
            continue
        m = PART_RE.match(t)
        if m:
            block += 1
            parts.append(SUBJ_ID[m.group(1).upper()])
            sec_open, para = False, None
            items.append(("part", p, y0))
            continue
        m = re.match(r"SECTION (\d+) \(Maximum Marks", t)
        if m:
            sec = {"block": block, "n": int(m.group(1))}
            sec_text, sec_open, para = [t], True, None
            secs[(block, sec["n"])] = sec
            items.append(("sec", p, y0))
            continue
        is_q = re.match(r"Q\.(\d+)\b", t) and x0 < 100 and not re.search(r"Due to\b|Ans for\b", t)
        is_par = re.match(PASSAGE, t)
        if sec_open and not (is_q or is_par):
            sec_text.append(t)
            continue
        if sec_open:
            sec.update(parse_section(" ".join(sec_text)))
            sec_open = False
        if is_par:
            para = {"start": (p, y0 - 3), "end": None}
            items.append(("para", p, y0, para))
        elif is_q:
            if para is not None and para["end"] is None:
                para["end"] = (p, y0 - 3)
            items.append(("q", p, y0, int(re.match(r"Q\.(\d+)", t).group(1)), sec, block, para))
        elif STOP_RE.search(t):
            items.append(("stop", p, y0))
    if len(parts) != 3 or len(set(parts)) != 3:
        raise SystemExit(f"{slug}: expected 3 printed PART headers with distinct subjects, found {parts}")
    qs = []
    for k, it in enumerate(items):
        if it[0] != "q":
            continue
        nxt = items[k + 1] if k + 1 < len(items) else None
        if nxt is None:
            raise SystemExit(f"{slug}: no end marker after Q.{it[3]}")
        qs.append({"q": it[3], "sec": it[4], "block": it[5], "para": it[6], "start": (it[1], it[2] - 3), "end": (nxt[1], nxt[2] - 3)})
    if not qs:
        raise SystemExit(f"{slug}: no questions found")
    # ---- key
    kind = entry["key"]["kind"]
    if kind == "inline":
        key, key_cols = read_key_inline(pdf)
        lookup = lambda subj, n: key.get(n)
    elif kind == "table":
        key, key_cols = read_key_table(J.REPO / "sources/jee" / entry["key"]["file"], paper)
        lookup = lambda subj, n: key.get((subj, n))
    else:
        raise SystemExit(f"{slug}: unknown key kind {kind}")
    # ---- checks against the printed marking boxes
    for (b, n), s in secs.items():
        got = [q for q in qs if q["sec"] is s]
        if not got or len(got) * s["marks"] != s["max"]:
            raise SystemExit(f"{slug}: block {b} section {n}: {len(got)} questions x {s.get('marks')} != printed maximum {s.get('max')}")
    total = sum(s["max"] for s in secs.values())
    per_block = {b: sum(1 for q in qs if q["block"] == b) for b in range(3)}
    if len(set(per_block.values())) != 1:
        raise SystemExit(f"{slug}: unequal question counts per subject {per_block}")
    # ---- render + crop
    x0, x1 = int(X0 * PT), int(X1 * PT)

    def region(start, end):
        (sp, sy), (ep, ey) = start, end
        if sp == ep:
            return [(sp, sy, ey)]
        return [(sp, sy, bottom(sp))] + [(mp, TOP, bottom(mp)) for mp in range(sp + 1, ep)] + ([(ep, TOP, ey)] if ey > TOP + 2 else [])
    subj_words = [[] for _ in range(3)]
    with tempfile.TemporaryDirectory() as tmp:
        pages = J.render_pages(pdf, range(1, len(size) + 1), tmp, dpi=DPI)
        imgdir = CONTENT / "img/jee_adv" / slug
        for old in imgdir.glob("q*.png") if imgdir.exists() else []:
            old.unlink()
        for q in qs:
            segs = region(q["start"], q["end"])
            if q["para"]:
                segs = region(q["para"]["start"], q["para"]["end"]) + segs
            rows = [r for p, a, b in segs for r in J.crop_rows(pages[p], max(int(a * PT), int(TOP * PT)), int(b * PT), x0, x1)]
            rule = lambda r: sum(1 for v in r[0::3] if v < 150) > 0.5 * (len(r) // 3)  # a page rule / separator line spanning the crop
            while rows and (min(rows[-1]) > 245 or rule(rows[-1])):
                rows.pop()
            while rows and min(rows[0]) > 245:
                rows.pop(0)
            if len(rows) < 20:
                raise SystemExit(f"{slug} Q.{q['q']}: empty crop")
            q["rows"] = rows
            q["words"] = " ".join(w[5] for w in words if any(w[0] == p and a <= w[2] and w[4] <= b + 2 for p, a, b in segs)).lower()
            subj_words[q["block"]].append(q["words"])
    # ---- subjects: printed PART headers (parts) must equal the key's column headers (tables) and the keyword classifier
    blocks, a = [], 0
    for b in range(3):
        blocks.append((a, per_block[b], 0))
        a += per_block[b]
    texts = [t for blk in subj_words for t in blk]
    det, ev = J.verify_subjects(slug, texts, blocks)
    if det != parts:
        raise J.SubjectUnverified(f"{slug}: printed PART headers {parts} differ from the keyword classifier {det}")
    if key_cols is not None and sorted(key_cols) != sorted(parts):
        raise J.SubjectUnverified(f"{slug}: key columns {key_cols} differ from the paper's parts {parts}")
    ev.update({"printed_part_headers": parts, "key_subject_columns": key_cols or "inline answers (no columns)"})
    # ---- answers and output
    out, sections, seen = [], [], {}
    for n, q in enumerate(qs, 1):
        s, subj = q["sec"], parts[q["block"]]
        sid = f"{subj}-{s['n']}"
        if sid not in seen:
            seen[sid] = True
            sections.append({"id": sid, "name": f"{SUBJ_NAME[subj]} · Section {s['n']}", "group": SUBJ_NAME[subj], "type": s["type"]})
        size_b = J.write_png(imgdir / f"q{n:02d}.png", q["rows"], x1 - x0)
        if size_b > 200_000:
            raise SystemExit(f"{slug} q{n}: image {size_b // 1000} KB (limit 200 KB)")
        d = {"id": f"jee_adv-{slug}-q{n:02d}", "number": q["q"], "section": sid, "subject": subj, "chapter": "jee-unsorted", "subtopic": "all", "type": s["type"],
             "marks": s["marks"], "negative": s["negative"], "stem": f"![Q{n}](img/jee_adv/{slug}/q{n:02d}.png)", "images": [], "reviewed": False, "verification": "official_key"}
        if s["partial"]:
            d["partial"] = True
        if s["type"] in ("mcq", "msq"):
            d["options"] = ["", "", "", ""]
        raw = lookup(subj, q["q"])
        if raw is None:
            raise SystemExit(f"{slug}: no key entry for {SUBJ_NAME[subj]} Q.{q['q']}")
        raw = norm_numeric(raw) if s["type"] == "nat" else raw.replace("*", "").strip()
        if re.match(r"(MARKS TO ALL|BONUS)", raw, re.I):
            d["answer"], d["dropped"], d["flag"] = None, True, "Marks to all (question dropped by the exam body)."
        else:
            d["answer"], alts = parse_answer(raw, s["type"], f"{slug} {SUBJ_NAME[subj]} Q.{q['q']}")
            d["verified"] = True
            if alts:
                d["alt_answers"] = alts
        out.append(d)
    if kind == "table":  # every key row must have been used exactly once
        unused = set(key) - {(parts[q["block"]], q["q"]) for q in qs}
        if unused:
            raise SystemExit(f"{slug}: key rows not matched to a question: {sorted(unused)[:6]}")
    elif set(key) != {q["q"] for q in qs}:
        raise SystemExit(f"{slug}: inline answers for {sorted(set(key) ^ {q['q'] for q in qs})[:8]} do not match the questions")
    ev["blocks"] = {parts[b]: [sum(per_block[x] for x in range(b)) + 1, sum(per_block[x] for x in range(b + 1))] for b in range(3)}
    meta = {"source": f"JEE Advanced {year} · Paper {paper}", "exam": "jee_adv", "year": year, "paper": slug, "label": f"Paper {paper}", "duration_min": 180, "total_marks": total,
            "interface": "jee", "option_labels": "ABCD", "practice": False, "source_url": entry["paper_url"], "key_url": entry["key_url"],
            "license": entry.get("license", f"Official question paper and final answer key of JEE (Advanced) {year} (organising IIT). Each question is a crop of the official PDF."),
            "sections": sections, "negative_fraction": {}}
    path = CONTENT / "pyq/jee_adv" / f"{slug}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"meta": meta, "questions": out}, indent=1, ensure_ascii=False))
    return slug, path, meta, ev


def build_year(year, only=None, resume=False):
    slugs, skipped = [], []
    for e in json.loads(MANIFEST.read_text())[str(year)]:
        if only and e["paper"] not in only:
            continue
        want = f"{year}p{e['paper']}"
        if resume and (CONTENT / "pyq/jee_adv" / f"{want}.json").exists():
            slugs.append(want)
            continue
        try:
            res = build_paper_old(year, e) if e.get("file") else build_paper(year, e)
        except J.SubjectUnverified as ex:
            print(f"SKIPPED {want}: {ex}")
            J.save_evidence("adv-" + want, {"status": "subject_unverified", "reason": str(ex)})
            skipped.append(want)
            continue
        slug, path, meta = res[:3]
        if len(res) > 3:
            J.save_evidence("adv-" + slug, {"status": "ok", **res[3]})
        qs = json.loads(path.read_text())["questions"]
        print(f"{slug}: {len(qs)} questions, {meta['total_marks']} marks")
        slugs.append(slug)
    if only:
        return slugs, skipped
    reg_path = CONTENT / "sources.json"
    reg = json.loads(reg_path.read_text())
    e0 = json.loads(MANIFEST.read_text())[str(year)][0]
    reg[f"jee_adv_{year}"] = {"kind": "pyq", "exam": "jee_adv", "year": year, "name": f"JEE Advanced {year} (Paper 1 and 2)", "paper_url": "https://jeeadv.ac.in/archive.html", "key_url": "https://jeeadv.ac.in/archive.html",
                              "license": f"Official question papers and final answer keys of JEE (Advanced) {year}.", "builder": f"tools/papers/jee_adv_{year}.py",
                              "files": [f"pyq/jee_adv/{s}.json" for s in slugs], "status": "live"}
    reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")
    return slugs, skipped
