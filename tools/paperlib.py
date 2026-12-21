"""Helpers to turn an extracted exam paper into content/pyq/<exam>/<year>.json.

parse_jam_key(pdf) reads any year's official JAM key (formats differ yearly) using the fixed
JAM layout: Q1-30 MCQ, Q31-40 MSQ, Q41-60 NAT. write_paper() attaches keys to hand-written rows.
"""
import json, re, subprocess
from draft_text import draft as draft_text  # noqa: F401  (re-exported for paper builders)
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "content"
CHAPTER_EXAMS = {(s["id"], c["id"]): c["exams"] for s in json.loads((CONTENT / "taxonomy.json").read_text())["subjects"] for c in s["chapters"]}
RANGE = r"-?\d+(?:\.\d+)?\s*(?:to|TO)\s*-?\d+(?:\.\d+)?"
TOK = re.compile(rf"MTA|Marks to All|{RANGE}|[A-D](?:\s*[;,]\s*[A-D])+|\b[A-D]\b|-?\d+(?:\.\d+)?|\bor\b|MCQ|MSQ|NAT")


def jam_type(n):
    return "mcq" if n <= 30 else "msq" if n <= 40 else "nat"


def _key_value(tok, typ, plain_ok=False):
    if tok in ("MTA", "Marks to All"):
        return "MTA"
    if typ == "mcq" and re.fullmatch(r"[A-D]", tok):
        return "ABCD".index(tok)
    if typ == "msq" and re.fullmatch(r"[A-D](?:\s*[;,]\s*[A-D])*", tok):
        return sorted({"ABCD".index(c) for c in re.findall(r"[A-D]", tok)})
    if typ == "nat":
        m = re.fullmatch(rf"(-?\d+(?:\.\d+)?)\s*(?:to|TO)\s*(-?\d+(?:\.\d+)?)", tok)
        if m:
            lo, hi = float(m[1]), float(m[2])
            return lo if lo == hi else {"min": lo, "max": hi}
        if plain_ok and re.fullmatch(r"-?\d+(?:\.\d+)?", tok):
            return float(tok)
    return None


def parse_jam_key(pdf, total=60):
    text = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True).stdout
    text = re.sub("[\u2010\u2011\u2012\u2013\u2014\u2212]", "-", text)
    keys, notes, alts = {}, {}, {}
    for line in text.splitlines():
        toks = TOK.findall(line)
        i = 0
        while i < len(toks):
            t = toks[i]
            if re.fullmatch(r"\d{1,2}", t) and 1 <= int(t) <= total and int(t) not in keys:
                n, typ = int(t), jam_type(int(t))
                ahead = toks[i + 1:i + 6]
                start = i + 1 + (ahead.index(typ.upper()) + 1 if typ.upper() in ahead[:3] else 0)
                sec = {"mcq": "A", "msq": "B", "nat": "C"}[typ]
                if start + 1 < len(toks) and toks[start] == sec and _key_value(toks[start + 1], typ, True) is not None:
                    start += 1  # skip a "Section" column (JAM 2024 layout)
                for j in range(start, min(start + 4, len(toks))):
                    v = _key_value(toks[j], typ, plain_ok=(j == start))
                    if v is not None:
                        keys[n] = v
                        k = j
                        while k + 2 < len(toks) + 1 and k + 1 < len(toks) and toks[k + 1] == "or" and k + 2 < len(toks):
                            a = _key_value(toks[k + 2], typ, plain_ok=True)
                            if a is None:
                                break
                            alts.setdefault(n, []).append(a)
                            k += 2
                        i = k
                        break
            i += 1
    missing = [n for n in range(1, total + 1) if n not in keys]
    for n, a in alts.items():
        notes[n] = "Official key also accepts: " + json.dumps(a)
    return keys, alts, missing


def write_paper(exam, year, meta, rows, keys, marks_of, section_of, type_of, alts=None, img=None, draft=None, bank_tags=None):
    """bank_tags: write to content/bank/<exam>/<year>.json as a sister-exam paper serving these of our exams."""
    """rows: (n, 'subj/chap/sub', stem, options|None, solution[, images[, extra]])"""
    alts = alts or {}
    qs = []
    for row in rows:
        n, tag, stem, opts, sol = row[:5]
        if draft is not None:  # None/"" means: take text extracted from the PDF
            stem = stem or draft[n]["stem"]
            if opts == "D":
                opts = draft[n]["options"]
        imgs = row[5] if len(row) > 5 else []
        extra = row[6] if len(row) > 6 else {}
        s, c, t = tag.split("/")
        q = {"id": f"{exam}-{year}-q{n:02d}", "number": n, "section": section_of(n), "subject": s, "chapter": c,
             "subtopic": t, "type": type_of(n), "marks": marks_of(n), "stem": stem}
        if opts:
            q["options"] = [re.sub(r"\]\((?!img/|http)([^)]+)\)", lambda m: f"]({img}{m[1]})", o) if img else o for o in opts]
        ans = keys.get(n)
        if ans == "MTA":
            q["dropped"], ans = True, None
            q["flag"] = "Marks to all (question dropped by the exam body)."
        q.update({"answer": ans, "solution": sol, "images": [f"{img}{x}" if img and "/" not in x else x for x in imgs], "reviewed": False})
        if n in alts:
            q["alt_answers"] = alts[n]
        if bank_tags:  # "auto" = the exams the chapter is tagged for in taxonomy.json
            q["exam_tags"] = CHAPTER_EXAMS[(s, c)] if bank_tags == "auto" else bank_tags
        q.update(extra)
        qs.append(q)
    out = CONTENT / ("bank" if bank_tags else "pyq") / exam / f"{year}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False))
    return out


def jam_meta(year, qp_url, key_url):
    return {"source": f"IIT JAM {year} Biotechnology (BT)", "exam": "jam_bt", "year": year, "duration_min": 180, "total_marks": 100,
            "source_url": qp_url, "key_url": key_url,
            "license": f"Official question paper and answer key (JAM {year}), reproduced for education; solutions original",
            "sections": [{"id": "A", "name": "Section A · MCQ", "type": "mcq"}, {"id": "B", "name": "Section B · MSQ", "type": "msq"},
                         {"id": "C", "name": "Section C · NAT", "type": "nat"}],
            "negative_fraction": {"mcq": 1 / 3, "msq": 0, "nat": 0}, "msq_scoring": "all-or-nothing"}


JAM = dict(marks_of=lambda n: 1 if n <= 10 or 41 <= n <= 50 else 2,
           section_of=lambda n: "A" if n <= 30 else "B" if n <= 40 else "C", type_of=jam_type)


TIFR_SECTIONS = [("A", "General", 1, 15), ("B", "Physics", 16, 30), ("C", "Chemistry", 31, 45), ("D", "Biology", 46, 60)]


def tifr_paper(year, rows, key, url, notes="", sections=TIFR_SECTIONS, one_mark=10, restart=False, duration_min=180, key_url=None, draft=None):
    """TIFR JGEEBILS paper: key = 'ABCD…' string (one letter per question, '-' = dropped) or {n: letter}.
    Marks inferred as `one_mark` × 1-mark then 2-mark questions per section (as labelled in GS2024)."""
    key = dict(enumerate(key, 1)) if isinstance(key, str) else key
    assert len(key) == sections[-1][3] and all(r[0] in key for r in rows), (len(rows), len(key))  # rows may skip questions
    sec = lambda n: next(s for s in sections if s[2] <= n <= s[3])
    meta = {"source": f"TIFR GS {year} Biology (JGEEBILS)", "exam": "tifr", "year": year, "duration_min": duration_min,
            "source_url": url, "key_url": key_url or url,
            "license": "Official question paper and final answer key © TIFR, reproduced for education; solutions original",
            "sections": [{"id": a, "name": f"{b} (Q{lo}–Q{hi})", "type": "mcq"} for a, b, lo, hi in sections],
            "negative_fraction": {"mcq": 0.5},
            "notes": ("Marks per question inferred (1-mark then 2-mark questions per section, as labelled in GS2024). "
                      "Negative marking amount not stated officially; 0.5 × marks assumed. " + notes).strip()}
    keys = {n: None if k == "-" else "ABCD".index(k.upper()) for n, k in key.items()}
    if draft is None:
        draft = draft_text(Path(__file__).resolve().parent.parent / "sources/papers" / f"tifr_GS{year}_bio.pdf", restart=restart)
    junk = r"\s*(\(ans[.:][^)]*\)|\(?2 MARKS? QUESTIONS\)?|\(?2 marks?\)?|JGEEBILS [A-Z]\w+|CHEMISTRY|BIOLOGY|PHYSICS).*$"
    for q in draft.values():  # answer notes and section headers leak into the last option
        q["options"] = [re.sub(junk, "", o).strip() for o in q["options"]]
    rows = [r if len(r) > 6 or key[r[0]] != "-" else (*r[:5], r[5] if len(r) > 5 else [], {"dropped": True}) for r in rows]
    return write_paper("tifr", year, meta, rows, keys, marks_of=lambda n: 1 if n - sec(n)[2] < one_mark else 2,
                       section_of=lambda n: sec(n)[0], type_of=lambda n: "mcq", img=f"img/tifr/{year}/",
                       draft=draft)


GATE_SECTIONS = {"GA": "General Aptitude", "XL-P": "Chemistry", "XL-Q": "Biochemistry", "XL-R": "Botany",
                 "XL-S": "Microbiology", "XL-T": "Zoology", "XL-U": "Food Technology"}
_XL_OFFSETS = {"GA": 0, "XL-P": 10, "XL-Q": 25, "XL-R": 45, "XL-S": 65, "XL-T": 85, "XL-U": 105}
_XL_LEGACY = {"XL-H": "XL-P", "XL-I": "XL-Q", "XL-J": "XL-R", "XL-K": "XL-S", "XL-L": "XL-T", "XL-M": "XL-U"}
_GATE_ANS = r"MTA|Marks?\s+to\s+All|-?\d+(?:\.\d+)?\s*to\s*-?\d+(?:\.\d+)?(?:\s+(?:or|OR)\s+-?\d+(?:\.\d+)?\s*to\s*-?\d+(?:\.\d+)?)*|[A-D](?:\s*(?:[;,]|or)\s*[A-D])+|[A-D]|-?\d+(?:\.\d+)?"
_GATE_ROW = re.compile(rf"^\s*(\d{{1,3}})\s+(?:\d\s+)?(MCQ|MSQ|NAT)\s+(GA|BT|PI|XL\s*[-‐]\s*[H-MP-U])\s+({_GATE_ANS})\*?(?:\s+([12]))?(?:\s+https?://\S*)?(?:\s+([12]))?\b", re.I)


def gate_key(pdf, total=None, shift_bt=False, shift_xl=False, shift_pi=False):
    """Official GATE key table → {n: (type, section, answer, marks)}. MCQ → index, MSQ → [indices],
    NAT → number or {min, max}, 'MTA' (marks to all) kept as 'MTA'. Asserts 1..total are all present."""
    text = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True).stdout
    text = re.sub("[‐‑‒–—−]", "-", text)
    # Fix wrapped table cells in GATE keys
    text = re.sub(r'(-0\.86 to -)\s*\n\s*4\s+6\s+NAT\s+XL-P\s+1\s+0\s*\n\s*(0\.84)', r'4 6 NAT XL-P \1\2 1 0', text)
    text = re.sub(r'(321\.0 to)\s*\n\s*12\s+6\s+NAT\s+XL-P\s+2\s+0\s*\n\s*(321\.2)', r'12 6 NAT XL-P \1\2 2 0', text)
    text = re.sub(r'(137\.4 to\s*\n\s*137\.6)\s*\n\s*10\s+6\s+NAT\s+XL-R\s+OR\s+1\s+0\s*\n\s*(-137\.6 to\s*\n\s*-137\.4)', r'10 6 NAT XL-R 137.4 to 137.6 OR -137.6 to -137.4 1 0', text)
    text = re.sub(r'(1024 to)\s*\n\s*17\s+6\s+NAT\s+XL-S\s+2\s+0\s*\n\s*(1024)', r'17 6 NAT XL-S \1\2 2 0', text)
    text = re.sub(r'(6\.20 to)\s*\n\s*20\s+6\s+NAT\s+XL-S\s+2\s+0\s*\n\s*(6\.30)', r'20 6 NAT XL-S \1\2 2 0', text)
    out = {}
    for line in text.splitlines():
        m = _GATE_ROW.match(line)
        if not m:
            continue
        n, typ, sec, key = int(m[1]), m[2].lower(), re.sub(r"\s", "", m[3]).upper(), m[4].strip()
        sec = _XL_LEGACY.get(sec, sec)
        marks = int(m[5] or m[6] or 1)
        if shift_bt and sec == "BT":
            n += 10
        if shift_pi and sec == "PI":
            n += 10
        if shift_xl and sec in _XL_OFFSETS:
            n += _XL_OFFSETS[sec]
        if re.search(r"MTA|Marks?\s+to\s+All", key, re.I):
            ans = "MTA"
        elif typ == "nat":
            primary = re.split(r"\bor\b", key, flags=re.I)[0].strip()
            r = re.fullmatch(r"(-?\d+(?:\.\d+)?)\s*to\s*(-?\d+(?:\.\d+)?)", primary, re.I)
            lo, hi = (float(r[1]), float(r[2])) if r else (float(primary), float(primary))
            ans = lo if lo == hi else {"min": lo, "max": hi}
        elif typ == "msq":
            ans = sorted("ABCD".index(c) for c in re.findall(r"[A-D]", key))
        else:
            ans = "ABCD".index(key.strip()[0])
        out.setdefault(n, (typ, sec, ans, marks))
    if total:
        assert sorted(out) == list(range(1, total + 1)), [n for n in range(1, total + 1) if n not in out]
    return out


def gate_paper(year, rows, key, paper_url, key_url, notes="", draft=None):
    """GATE XL paper. key = gate_key(...) result. Rows may skip questions (not included)."""
    secs = []
    for n in sorted(key):
        if key[n][1] not in secs:
            secs.append(key[n][1])
    meta = {"source": f"GATE {year} Life Sciences (XL)", "exam": "gate_xl", "year": year, "duration_min": 180, "total_marks": 100,
            "optional_pick": 2, "source_url": paper_url, "key_url": key_url,
            "license": f"Official question paper and answer key (GATE {year}), reproduced for education; solutions original",
            "sections": [{"id": s, "name": f"{GATE_SECTIONS[s]} ({s})", "optional": s not in ("GA", "XL-P")} for s in secs],
            "negative_fraction": {"mcq": 1 / 3, "msq": 0, "nat": 0}, "msq_scoring": "all-or-nothing",
            "notes": ("Candidates answer GA + XL-P (Chemistry) + any two of XL-Q to XL-U. " + notes).strip()}
    keys = {n: v[2] for n, v in key.items()}
    return write_paper("gate_xl", year, meta, rows, keys, marks_of=lambda n: key[n][3], section_of=lambda n: key[n][1],
                       type_of=lambda n: key[n][0], img=f"img/gate_xl/{year}/", draft=draft)


def gate_bt_paper(year, rows, key, paper_url, key_url, notes="", draft=None):
    """GATE BT paper. key = gate_key(...) result. All 65 questions are compulsory."""
    meta = {"source": f"GATE {year} Biotechnology (BT)", "exam": "gate_bt", "year": year, "duration_min": 180, "total_marks": 100,
            "source_url": paper_url, "key_url": key_url,
            "license": f"Official question paper and answer key (GATE {year}), reproduced for education; solutions original",
            "sections": [{"id": "GA", "name": "General Aptitude", "optional": False},
                         {"id": "BT", "name": "Biotechnology", "optional": False}],
            "negative_fraction": {"mcq": 1 / 3, "msq": 0, "nat": 0}, "msq_scoring": "all-or-nothing",
            "notes": ("All 65 questions compulsory: GA Q1–10 (15 marks) + BT Q11–65 (85 marks, including Engineering Mathematics). " + notes).strip()}
    keys = {n: v[2] for n, v in key.items()}
    return write_paper("gate_bt", year, meta, rows, keys, marks_of=lambda n: key[n][3], section_of=lambda n: key[n][1],
                       type_of=lambda n: key[n][0], img=f"img/gate_bt/{year}/", draft=draft)


if __name__ == "__main__":  # self-check: parse every JAM key we have and compare 2026 with the stored paper
    src = Path(__file__).resolve().parent.parent / "sources" / "papers"
    for y in range(2016, 2027):
        k, alts, miss = parse_jam_key(src / f"jam_BT{y}_key.pdf")
        print(y, len(k), "missing:", miss, alts or "")
    k, _, _ = parse_jam_key(src / "jam_BT2026_key.pdf")
    stored = {q["number"]: q["answer"] for q in json.loads((CONTENT / "pyq/jam_bt/2026.json").read_text())["questions"]}
    assert k == stored, {n: (k.get(n), stored[n]) for n in stored if k.get(n) != stored[n]}
    print("2026 parse matches stored answers")
