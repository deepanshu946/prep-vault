"""JEE Main shifts published by the NTA (digialm PDFs) -> content/pyq/jee_main/<paper>.json + one image per question.

Each question in these PDFs is a header line (Question Number / Question Id / Question Type MCQ|SA), an image for the question, and for MCQs
four option images each beside its option id. We crop those images from the rendered page and stack them into one PNG per question, drawing
"(1)".."(4)" where the option ids were. Answers come from the NTA final answer key (question id -> correct option id, or the number for SA).

Manifest entries (tools/jee_main_sources.json): {"date": "2026-04-02", "shift": 1, "src": "nta", "url": <paper pdf>, "key_url": <NTA final key pdf>}
Standard library + poppler only.
"""
import html, json, re, subprocess, tempfile, urllib.request
from pathlib import Path

import jee_main as J

SUBJ = {"Mathematics": "math", "Physics": "phy", "Chemistry": "chem"}
GLYPHS = {  # 5x7 pixel digits for the option labels
    "(": ["..#..", ".#...", "#....", "#....", "#....", ".#...", "..#.."],
    ")": ["..#..", "...#.", "....#", "....#", "....#", "...#.", "..#.."],
    "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
    "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
    "3": [".###.", "#...#", "....#", "..##.", "....#", "#...#", ".###."],
    "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
}
DPI = 122  # about the resolution the NTA images were made at
S = DPI / 108  # pdftohtml coordinates are 1.5 x PDF points
M = 8  # margin px
LABEL_W = 46
GAP = 10
SC = 2  # glyph scale


def fetch(url, dest):
    dest.parent.mkdir(parents=True, exist_ok=True)
    data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=120).read()
    if data[:4] != b"%PDF":
        raise SystemExit(f"{url}: not a pdf")
    dest.write_bytes(data)


# ---------------------------------------------------------------- reading the paper
def _events(pdf):
    """Images and text of every page in reading order: (page, top, left, 'img', bbox) / (page, top, left, 'txt', text). bbox = (page, left, top, w, h), pdftohtml units."""
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(["pdftohtml", "-xml", "-q", str(pdf), f"{tmp}/x"], check=True, capture_output=True)
        xml = Path(f"{tmp}/x.xml").read_text(encoding="utf8", errors="replace")
    ev = []
    for pg in re.split(r"<page ", xml)[1:]:
        p = int(re.search(r'number="(\d+)"', pg).group(1))
        for m in re.finditer(r'<image top="(-?\d+)" left="(-?\d+)" width="(\d+)" height="(\d+)"', pg):
            t, l, w, h = map(int, m.groups())
            ev.append((p, t, l, "img", (p, l, t, w, h)))
        for m in re.finditer(r'<text top="(-?\d+)" left="(-?\d+)" width="(\d+)" height="(\d+)"[^>]*>(.*?)</text>', pg, re.S):
            t, l = int(m.group(1)), int(m.group(2))
            ev.append((p, t, l, "txt", html.unescape(re.sub(r"<[^>]+>", "", m.group(5))).strip()))
    ev.sort(key=lambda e: (e[0], e[1], e[2]))
    return ev


def parse_paper(pdf):
    """Questions in paper order: {n, qid, type, subject, section, stem: [bbox], opt_ids: [str], opts: [[bbox]]}. bbox = (page, left, top, w, h) in pdftohtml units."""
    ev = _events(pdf)
    qs, cur, sec = [], None, None
    for p, t, l, kind, val in ev:
        if kind == "txt":
            m = re.match(r"(Mathematics|Physics|Chemistry) Section ([AB])$", val)
            if m:
                sec = (SUBJ[m.group(1)], m.group(1), m.group(2))
                continue
            m = re.match(r"Question Number : (\d+) Question Id : (\d+) Question Type : (\w+)", val)
            if m:
                cur = {"n": int(m.group(1)), "qid": m.group(2), "type": m.group(3), "sec": sec, "stem": [], "opt_ids": [], "opt_pos": [], "opt_imgs": [], "in_opts": False}
                qs.append(cur)
            elif cur and val == "Options :":
                cur["in_opts"] = True
            elif cur and cur["in_opts"] and l < 100 and re.fullmatch(r"\d+\.", val):
                cur["opt_ids"].append(val[:-1])
                cur["opt_pos"].append((p, t))
        elif cur:
            (cur["opt_imgs"] if cur["in_opts"] else cur["stem"]).append(val)
    return _finish(qs)


def parse_response(pdf):
    """Same result for an NTA candidate response sheet: 'Q.n' + question image + 'Options' + '1.'..'4.' beside option images, and a right-hand column
    of ids. Only the question id, question type and option ids are read from that column; the candidate's status, chosen option and given answer are ignored,
    and only image boxes are ever cropped, so nothing personal (the header table, responses) reaches the output."""
    qs, cur, sec, label = [], None, None, None
    for p, t, l, kind, val in _events(pdf):
        if kind == "img":
            if cur:
                (cur["opt_imgs"] if cur["in_opts"] else cur["stem"]).append(val)
            continue
        m = re.match(r"(Mathematics|Physics|Chemistry) Section ([AB])$", val)
        if m:
            sec = (SUBJ[m.group(1)], m.group(1), m.group(2))
            continue
        m = re.fullmatch(r"Q\.(\d+)", val)
        if m and l < 60:
            prev, cur = cur, {"n": int(m.group(1)), "qid": None, "type": None, "sec": sec, "stem": [], "opt_ids": [], "opt_pos": [], "opt_imgs": [], "in_opts": False}
            qs.append(cur)
            label = None
            if prev:  # the question image can sit a unit above its label, so it was filed under the previous question
                for lst in (prev["stem"], prev["opt_imgs"]):
                    for b in [b for b in lst if b[0] == p and b[2] >= t - 6]:
                        lst.remove(b)
                        cur["stem"].append(b)
        elif cur and val == "Options":
            cur["in_opts"] = True
            # the first option image can sit a unit above the label and so sort before it: option images are indented more than the question image
            late = [b for b in cur["stem"] if b[0] == p and b[1] >= 78 and b[2] >= t - 15]
            for b in late:
                cur["stem"].remove(b)
                cur["opt_imgs"].append(b)
        elif cur and cur["in_opts"] and l < 80 and re.fullmatch(r"\d+\.", val):
            cur["opt_pos"].append((p, t))
        elif cur and l >= 600:  # the id column: a label ending in ':' then its value
            if val.endswith(":"):
                label = val
            elif label:
                if label == "Question Type :":
                    cur["type"] = val
                elif label == "Question ID :":
                    cur["qid"] = val
                elif re.fullmatch(r"Option \d ID :", label):
                    cur["opt_ids"].append(val)
                label = None
    for q in qs:
        if not q["qid"] or not q["type"]:
            raise SystemExit(f"question {q['n']}: question id / type not found")
    return _finish(qs, wide=78)


def parse_paper_2022(pdf):
    """The two other NTA layouts of 2022. (a) 30 Jun: "Q:" n, "Topic Name:" <Subject>-Section A|B, "ItemCode:" id, stem image, "Question:", then each option's image beside a
    letter A-D (the key answers with the letter). (b) 30 Jul: "Topic:" <Subject>-Section A|B, "Item No:" n, "Question ID:" id, "Question Type:" MCQ|SA, stem image, "Question:",
    then "A:".."D:" with each option's image (the key answers with 1-4). Same result as parse_paper; opt_ids are the letters (a) / the digits 1-4 (b)."""
    events = _events(pdf)
    style = "a" if any(k == "txt" and v.replace("\xa0", " ").strip() == "Q:" for _, _, _, k, v in events) else "b"
    qs, cur, pending = [], None, None
    for p, t, l, kind, val in events:  # values are recognised by pattern and column, not by the order of their labels: at a page break a value can sort above its label
        if kind == "img":
            if cur:
                (cur["opt_imgs"] if cur["in_opts"] else cur["stem"]).append(val)
            continue
        val = val.replace("\xa0", " ").strip()
        m = re.fullmatch(r"(Mathematics|Physics|Chemistry)-Section ([AB])", val)
        if m:
            pending = (SUBJ[m.group(1)], m.group(1), m.group(2))
            if style == "a" and cur and cur["sec"] is None:
                cur["sec"] = pending
            continue
        if re.fullmatch(r"\d{1,2}", val) and ((style == "a" and 15 <= l <= 30) or (style == "b" and l >= 100)):  # the question number
            cur = {"n": int(val), "qid": None, "type": None, "sec": pending if style == "b" else None, "stem": [], "opt_ids": [], "opt_pos": [], "opt_imgs": [], "in_opts": False}
            qs.append(cur)
            continue
        if re.fullmatch(r"\d{5,}", val) and cur and cur["qid"] is None:  # ItemCode / Question ID
            cur["qid"] = val
            continue
        if cur and re.fullmatch(r"Question Type:\s*\w+", val):
            cur["type"] = val.split(":")[1].strip()
            continue
        m = re.fullmatch(r"([A-D]):?", val)
        if m and cur and l < 40 and (cur["in_opts"] or cur["stem"]):
            if not cur["in_opts"]:  # the first option's image can sit a unit or two above its letter and so sort before it: it is indented like the option images
                late = [b for b in cur["stem"][1:] if b[0] == p and b[2] - 3 <= t <= b[2] + b[4] + 3 and b[1] >= 20]  # the image's vertical extent contains the letter
                for b in late:
                    cur["stem"].remove(b)
                    cur["opt_imgs"].append(b)
            cur["in_opts"] = True
            cur["opt_ids"].append(m.group(1) if style == "a" else str("ABCD".index(m.group(1)) + 1))
            cur["opt_pos"].append((p, t))
    for q in qs:
        q["type"] = "MCQ" if q["opt_ids"] else "SA"
        if not q["qid"] or not q["sec"]:
            raise SystemExit(f"question {q['n']}: id or topic not found")
    return _finish(qs, wide=20)


def _finish(qs, wide=100):
    for q in qs:  # group each option image with the option label printed beside it
        groups = [[] for _ in q["opt_pos"]]
        for b in q["opt_imgs"]:
            if b[1] < wide:  # a wide option: NTA prints its id on the line above and the image below, at the left margin
                above = [i for i, pos in enumerate(q["opt_pos"]) if pos <= (b[0], b[2])]
                groups[above[-1] if above else 0].append(b)
            else:  # a narrow option: the image sits beside its id, which is at or a little below the image top
                below = [i for i, pos in enumerate(q["opt_pos"]) if pos >= (b[0], b[2] - 5)]
                groups[below[0] if below else len(groups) - 1].append(b)
        q["opts"] = groups
        if not q["stem"]:
            raise SystemExit(f"question {q['n']}: no question image found")
        if q["type"] == "MCQ" and (len(q["opt_ids"]) != 4 or any(not g for g in groups)):
            raise SystemExit(f"question {q['n']}: expected 4 options with images, got ids {len(q['opt_ids'])}, image groups {[len(g) for g in groups]}\n"
                             f"  id positions (page, top): {q['opt_pos']}\n  option images (page, left, top, w, h): {q['opt_imgs']}")
        if q["type"] != "MCQ" and q["opt_ids"]:
            raise SystemExit(f"question {q['n']}: numerical question with options")
    return qs


def _head_ok(head, date, shift):
    """Does a key block header ("26.08.2021  Exam Shift : First" / "30-07-2022  Shift : 2") name this date and shift?"""
    m = re.match(r"\s*(\d\d)[.-](\d\d)[.-](\d{4})", head)
    sh = re.search(r"Shift\s*:\s*(\w+)", head)
    return bool(m and sh and f"{m.group(3)}-{m.group(2)}-{m.group(1)}" == date and {"1": 1, "first": 1, "2": 2, "second": 2}.get(sh.group(1).lower()) == shift)


def read_key(pdf, date, shift):
    """{question id: correct option id or number} for one shift, from the block for centres in India (the overseas block follows it)."""
    text = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    text = text.split("(For Centers Outside India)")[0]
    want = f"{date[8:]}.{date[5:7]}.{date[:4]}"
    blocks = re.split(r"Exam Date\s*:\s*", text)[1:]
    out = {}
    for b in blocks:
        head = b.split("\n", 1)[0]
        if not _head_ok(head, date, shift):
            continue
        prev = []  # (question id, value column) of the last row that had entries
        for line in b.split("\n")[1:]:
            if "QUESTION ID" in line or "NATIONAL" in line or "SESSION" in line:
                continue
            # a row holds (question id, answer) for up to 3 subject columns; an answer is an option id, a number, "41 or 42", "Dropped" or "Any non -negative Integer"
            row = [(m.group(1), m.start(2), m.group(2)) for m in re.finditer(r"(\d{6,})\s+(.+?)(?=\s{2,}\d{6,}\s|\s*$)", line)]
            if row:
                for qid, _, val in row:
                    out[qid] = re.sub(r"\s+", " ", val.strip())
                prev = [(qid, col) for qid, col, _ in row]
            elif line.strip() and prev:
                # a long list of accepted options wraps onto the next line, directly under its value column
                for m in re.finditer(r"\d[\d, ]*\d,?", line):
                    hit = [qid for qid, col in prev if abs(col - m.start()) <= 3 and out[qid].endswith(",")]
                    if hit:
                        out[hit[0]] += " " + m.group(0).strip()
    if not out:
        raise SystemExit(f"no answer key found for {date} shift {shift} in {pdf}")
    return out


def read_key_subjects(pdf, date, shift):
    """{question id: subject} from the "( Physics ) ( Chemistry ) ( Mathematics )" column headers of the key block of one shift (2021 keys), or {} when the key
    has none. An independent signal against the subject headers printed in the paper itself."""
    text = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True, check=True).stdout.split("(For Centers Outside India)")[0]
    want = f"{date[8:]}.{date[5:7]}.{date[:4]}"
    out = {}
    for b in re.split(r"Exam Date\s*:\s*", text)[1:]:
        head = b.split("\n", 1)[0]
        if not _head_ok(head, date, shift):
            continue
        cols = []  # (start column, subject) of the latest header line
        for line in b.split("\n")[1:]:
            hdr = [(m.start(), SUBJ[m.group(1)]) for m in re.finditer(r"\(\s*(Physics|Chemistry|Mathematics)\s*\)", line)]
            if hdr:
                cols = hdr
                continue
            for m in re.finditer(r"(?<!\d)(\d{6,})(?=\s|$)", line):
                if cols:
                    out[m.group(1)] = min(cols, key=lambda c: abs(c[0] - m.start(1)))[1]
    return out


# ---------------------------------------------------------------- image assembly
def _crop(pages, b):
    p, l, t, w, h = b
    x0, x1 = int(l * S) - 1, int((l + w) * S) + 1
    return J.crop_rows(pages[p], int(t * S) - 1, int((t + h) * S) + 1, max(0, x0), min(pages[p][0], x1)), x1 - x0


def _label(rows, x, y, text):
    for gi, ch in enumerate(text):
        for r, line in enumerate(GLYPHS[ch]):
            for c, v in enumerate(line):
                if v == "#":
                    for dy in range(SC):
                        row = rows[y + r * SC + dy]
                        x0 = (x + (gi * 6 + c) * SC) * 3
                        row[x0:x0 + SC * 3] = b"\x00" * (SC * 3)


def compose(pages, q):
    """One image: the question, then for MCQs '(1)'..'(4)' with each option's image beside its label."""
    parts = []  # (x, rows, width)
    y = M
    placed = []
    for b in q["stem"]:
        rows, w = _crop(pages, b)
        placed.append((M, y, rows, w))
        y += len(rows) + 4
    labels = []
    if q["type"] == "MCQ":
        y += GAP
        for i, grp in enumerate(q["opts"]):
            top = y
            for b in grp:
                rows, w = _crop(pages, b)
                placed.append((M + LABEL_W, y, rows, w))
                y += len(rows) + 2
            h = y - top
            labels.append((M, top + max(0, (h - 7 * SC) // 2), f"({i + 1})"))
            y += GAP
    height = y + M - GAP if q["type"] == "MCQ" else y + M
    width = max(x + w for x, _, _, w in placed) + M
    canvas = [bytearray(b"\xff" * (width * 3)) for _ in range(height)]
    for x, y0, rows, w in placed:
        for i, r in enumerate(rows):
            canvas[y0 + i][x * 3:x * 3 + len(r)] = r
    for x, y0, text in labels:
        _label(canvas, x, y0, text)
    return [bytes(r) for r in canvas], width


# ---------------------------------------------------------------- one paper
def build_paper(year, entry):
    date, shift = entry["date"], entry["shift"]
    slug = f"{date.replace('-', '')}s{shift}"
    label = f"{int(date[8:])} {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][int(date[5:7]) - 1]} · Shift {shift}"
    # local mode: "file" / "key_file" (paths under sources/jee/) are read as they are, nothing is downloaded
    pdf = J.REPO / "sources/jee" / entry["file"] if entry.get("file") else J.CACHE / f"{slug}.pdf"
    if not pdf.exists():
        fetch(entry["url"], pdf)
    keypdf = J.REPO / "sources/jee" / entry["key_file"] if entry.get("key_file") else J.CACHE / ("key_" + re.sub(r"\W", "", entry["key_url"])[-24:] + ".pdf")
    if not keypdf.exists():
        fetch(entry["key_url"], keypdf)
    response = entry.get("src") == "nta_response"  # a candidate response sheet: the sheet's URL and contents are never published, only the question images
    qs = (parse_response if response else parse_paper_2022 if entry.get("layout") == "2022" else parse_paper)(pdf)
    key = read_key(keypdf, date, shift)
    nums = [q["n"] for q in qs]
    if nums != list(range(1, len(nums) + 1)):
        raise SystemExit(f"{slug}: question numbers {nums[:5]}..{nums[-5:]}")
    missing = [q["qid"] for q in qs if q["qid"] not in key]
    if missing:
        raise SystemExit(f"{slug}: {len(missing)} question ids not in the key, e.g. {missing[:3]}")
    col = read_key_subjects(keypdf, date, shift)
    if col:
        bad = [q["n"] for q in qs if col.get(q["qid"]) != q["sec"][0]]
        if bad:
            raise J.SubjectUnverified(f"{slug}: the paper's section headers and the key's subject columns disagree for questions {bad[:10]}")
    with tempfile.TemporaryDirectory() as tmp:
        pages = J.render_pages(pdf, sorted({b[0] for q in qs for b in q["stem"] + [x for g in q["opts"] for x in g]}), tmp, dpi=DPI)
    imgdir = J.CONTENT / "img/jee_main" / slug
    for old in imgdir.glob("q*.png") if imgdir.exists() else []:
        old.unlink()
    order = []  # sections in paper order
    for q in qs:
        s = q["sec"]
        if s is None:
            raise SystemExit(f"{slug}: question {q['n']} before any section header")
        if s not in order:
            order.append(s)
    per = {s: [q for q in qs if q["sec"] == s] for s in order}
    n_mcq = max(len(v) for s, v in per.items() if s[2] == "A")
    n_nat = max(len(v) for s, v in per.items() if s[2] == "B")
    marks, neg_m, neg_n, limit = J.scheme(year, n_mcq, n_nat)
    sections, out = [], []
    for s in order:
        sid = f"{s[0]}-{s[2].lower()}"
        typ = "mcq" if s[2] == "A" else "nat"
        sec = {"id": sid, "name": f"{s[1]} · Section {s[2]}", "group": s[1], "type": typ}
        if typ == "nat" and limit:
            sec["attempt_limit"] = limit
        sections.append(sec)
    for q in qs:
        s = q["sec"]
        mcq = q["type"] == "MCQ"
        if mcq != (s[2] == "A"):
            raise SystemExit(f"{slug} q{q['n']}: type {q['type']} in Section {s[2]}")
        rows, width = compose(pages, q)
        size = J.write_png(imgdir / f"q{q['n']:02d}.png", rows, width)
        if size > 200_000:
            raise SystemExit(f"{slug} q{q['n']}: image {size // 1000} KB (limit 200 KB)")
        d = {"id": f"jee_main-{slug}-q{q['n']:02d}", "number": q["n"], "section": f"{s[0]}-{s[2].lower()}", "subject": s[0], "chapter": "jee-unsorted", "subtopic": "all",
             "type": "mcq" if mcq else "nat", "marks": marks, "negative": neg_m if mcq else neg_n,
             "stem": f"![Q{q['n']}](img/jee_main/{slug}/q{q['n']:02d}.png)", "images": [], "reviewed": False, "verification": "official_key"}
        raw = key[q["qid"]]
        d["verified"] = True
        if mcq:
            d["options"] = ["", "", "", ""]
        if re.fullmatch(r"drop(ped)?|bonus", raw, re.I):
            d["answer"], d["dropped"], d["flag"] = None, True, "Dropped by the NTA in the final answer key (marks are awarded to all candidates)."
        elif mcq:
            ids = re.split(r"\s*(?:\bor\b|,)\s*", raw)  # "A or B" / "A, B": either option is accepted
            if all(i in q["opt_ids"] for i in ids):
                d["answer"] = q["opt_ids"].index(ids[0])
                if len(ids) > 1:
                    d["alt_answers"] = [q["opt_ids"].index(i) for i in ids[1:]]
            else:
                d["answer"], d["dropped"], d["flag"] = None, True, f"NTA key value '{raw}' is not one of this question's options: check the NTA final key."
        elif re.fullmatch(r"Any non\s*-?\s*negative Integer", raw, re.I):
            d["answer"], d["flag"] = {"min": 0, "max": 1e9}, "The NTA key accepts any non-negative integer for this question."
        else:
            nums = [float(x) for x in raw.split(" or ")]  # "41 or 42": either answer is accepted
            num = lambda v: int(v) if v == int(v) else v
            d["answer"] = num(nums[0])
            if len(nums) > 1:
                d["alt_answers"] = [num(x) for x in nums[1:]]
        if d.get("dropped"):
            d.pop("verified", None)
        out.append(d)
    blocks = {}
    for q in qs:
        b = blocks.setdefault(q["sec"][0], [q["n"], q["n"]])
        b[0], b[1] = min(b[0], q["n"]), max(b[1], q["n"])
    evidence = {"printed_section_headers": [f"{s[1]} Section {s[2]}" for s in order],
                "key_subject_columns": "agree with the paper headers for every question" if col else "this key has no subject columns", "blocks": blocks}
    meta = {"source": f"JEE Main {year} · {label}", "exam": "jee_main", "year": year, "paper": slug, "label": label, "date": date,
            "duration_min": 180, "total_marks": marks * 3 * (n_mcq + (limit or n_nat)), "interface": "jee", "option_labels": "1234", "practice": False,
            "source_url": "https://jeemain.nta.nic.in/" if response else entry["url"], "key_url": entry["key_url"],
            "license": ("Question paper and final answer key: National Testing Agency (JEE Main). Question images taken from an NTA candidate response sheet (the candidate's details and responses are not used); answers from the NTA final key."
                        if response else "Question paper and final answer key: National Testing Agency (JEE Main). Questions cropped from the NTA PDF; key as published by the NTA."),
            "sections": sections, "negative_fraction": {}}
    path = J.CONTENT / "pyq/jee_main" / f"{slug}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"meta": meta, "questions": out}, indent=1, ensure_ascii=False))
    return slug, path, meta, evidence
