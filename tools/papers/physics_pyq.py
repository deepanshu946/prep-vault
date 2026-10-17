"""Year-wise PYQ papers for GATE PH, CSIR NET Physical Sciences, JEST Physics and TIFR GS Physics from the S. N. Bose Physics Learning Center topic pages
(sources/web/snbose, tools/scrape_snbose.py). Usage: python3 tools/papers/physics_pyq.py   (idempotent; figures are downloaded once into content/img/snbose/).

Each page header names the exam and session ("CSIR Dec-2015", "GATE-2019"), so a (exam, session) group is one year's paper, as far as the source lists it: the topic pages hold ~40-55 of
each paper's questions (the physics MCQ / MSQ / NAT items), NOT the whole paper, and say nothing about the original numbering or marks. So the papers are COMPILED: questions are ordered
by syllabus chapter, every question counts 1 mark, and the duration is scaled to the question count. Chapter = the page the question sits on; subtopic = keyword rules inside that chapter
(tools/physics_tags.py); the key is the one printed on the page (not re-solved)."""
import hashlib, json, re, subprocess, sys, urllib.request
from collections import Counter, defaultdict
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools"))
import physics_tags as pt  # noqa: E402
from add_msc_physics import SYLLABUS  # noqa: E402

SRC = REPO / "sources/web/snbose"
IMG = REPO / "content/img/snbose"
EXAM = {"GATE": "gate_ph", "JEST": "jest", "TIFR": "tifr_ph"}  # CSIR NET PS is built from the full paper PDFs by tools/papers/csir_net_full.py (the topic pages only hold ~50 of its 75 questions)
NAME = {"csir_net": "CSIR NET Physical Sciences", "gate_ph": "GATE Physics (PH)", "jest": "JEST Physics", "tifr_ph": "TIFR GS Physics"}
SHORT = {"csir_net": "CSIR NET", "gate_ph": "GATE PH", "jest": "JEST", "tifr_ph": "TIFR GS"}
NEG = {"csir_net": 0.25, "gate_ph": 1 / 3, "jest": 1 / 3, "tifr_ph": 1 / 3}  # the official wrong-answer ratio of the lower-mark section (CSIR: 25% in every part)
MIN_PER_Q = {"csir_net": 3.3, "gate_ph": 2.8, "jest": 4.5, "tifr_ph": 4.5}  # 180 min / (questions to attempt) of the real paper
MONTH = {"jun": "jun", "june": "jun", "dec": "dec", "dce": "dec", "feb": "feb", "sep": "sep", "sept": "sep", "dece": "dec"}
MONTH_NAME = {"jun": "June", "dec": "December", "feb": "February", "sep": "September"}
BASE = "https://snboseplc.com/"
ORDER = {f"phy/{c}": i for i, c in enumerate([c[0] for c in pt.CHAPTERS])}


def session(label, exam):
    """'CSIR Dec-2015' / 'CSIR -JUNE--2023' / 'Assam CSIR Dec-2019' / 'GATE-2012' -> (year, paper id, label) or None."""
    y = re.search(r"(20[012]\d)", label)
    if not y:
        return None
    year = int(y[1])
    if exam != "csir_net":
        return year, str(year), str(year)
    m = re.search(r"\b(jun[e]?|dec|dce|dece|feb|sep[t]?)\b", label.lower().replace("-", " "))
    if not m:
        return None
    mon = MONTH[m[1]]
    extra = "-assam" if "assam" in label.lower() else ""
    return year, f"{year}{mon}{extra}", MONTH_NAME[mon] + (" (Assam centre)" if extra else "")


def norm(t):
    t = t.replace(" ", " ")
    t = re.sub(r"\\\[\s*(.*?)\s*\\\]", lambda m: "\n$$\n" + m[1] + "\n$$\n", t, flags=re.S)
    t = re.sub(r"\\\(\s*(.*?)\s*\\\)", lambda m: "$" + m[1] + "$", t, flags=re.S)
    return re.sub(r"[ \t]+\n", "\n", re.sub(r"\n{3,}", "\n\n", t)).strip()


def image(url):
    """Download once to content/img/snbose/<hash>.<ext> (WordPress thumbnails 'name-300x123.png' -> the original); returns 'img/snbose/...' or None."""
    full = re.sub(r"-\d+x\d+(?=\.\w+$)", "", url)
    ext = re.search(r"\.(png|jpe?g|gif|webp)$", full, re.I)
    if not ext:
        return None
    p = IMG / f"{hashlib.sha1(full.encode()).hexdigest()[:12]}.{ext[1].lower()}"
    if not p.exists():
        IMG.mkdir(parents=True, exist_ok=True)
        for u in (full, url):
            try:
                p.write_bytes(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read())
                break
            except Exception:
                continue
        else:
            return None
        if p.stat().st_size > 190_000:  # validate.py: images <= 200 KB
            for px in (1100, 900, 750, 600, 480):  # shrink until it fits (screenshots of option grids are large PNGs)
                if p.stat().st_size <= 190_000:
                    break
                subprocess.run(["sips", "-Z", str(px), str(p)], capture_output=True)
    return f"img/snbose/{p.name}" if p.exists() and p.stat().st_size <= 200_000 else None


def nat_from_key(q):
    """NAT key the scraper did not read ('Ans \\(100\\)', 'Ans 8 OR 9', 'Ans (-0.67 TO -0.66)') -> (answer, alt_answers) or None; only plain numbers / ranges are accepted."""
    m = re.match(r"(?i)ans(?:wer)?\.?[\s:]*(.+)$", (q.get("key_raw") or "").strip())
    if not m:
        return None
    body = re.sub(r"\\\(|\\\)", "", m[1]).strip().strip("()").strip()
    num = r"-?\d+(?:\.\d+)?"
    r = re.fullmatch(rf"({num})\s*(?:to|-)\s*({num})", body, re.I)
    if r:
        lo, hi = sorted((float(r[1]), float(r[2])))
        return {"min": lo, "max": hi}, []
    parts = re.split(r"(?i)\s+or\s+", body)
    if all(re.fullmatch(num, x.strip()) for x in parts):
        v = [float(x) for x in parts]
        v = [int(x) if x == int(x) else x for x in v]
        return v[0], v[1:]
    return None


def answer(q, nopt):
    """-> (type, answer, alt_answers, note) from the page's key; ('drop', ..) for grace / no-correct-option items; None if unreadable."""
    k = (q.get("key_raw") or "").strip()
    if re.search(r"grace|no options|bonus|marks? to all|none of", k, re.I):
        return "drop", None, [], f"Key on the source page: '{k}' (no single correct option)."
    if not nopt:
        if "nat_answer" in q:
            a = q["nat_answer"]
            r = q.get("nat_range")
            return "nat", ({"min": min(r), "max": max(r)} if r else a), [], ""
        n = nat_from_key(q)
        return ("nat", n[0], n[1], "") if n else None
    m = re.match(r"(?i)options?\b[\s:.-]*(.+)$", k)
    if not m:
        return None
    body = re.sub(r"(?i)\band\b|&|_|/|,|;", " , ", m[1])
    toks = re.findall(r"(?i)\bor\b|[a-e]\b|[1-9]\b", body)
    idx = lambda t: (int(t) if t.isdigit() else "abcde".index(t.lower())) - (1 if t.isdigit() else 0)
    if any(t.lower() == "or" for t in toks):
        vals = [idx(t) for t in toks if t.lower() != "or"]
        if vals and all(0 <= v < nopt for v in vals):
            return "mcq", vals[0], vals[1:], "Two options are accepted by the source."
        return None
    vals = sorted({idx(t) for t in toks})
    if not vals or vals[-1] >= nopt:
        return None
    return ("mcq", vals[0], [], "") if len(vals) == 1 else ("msq", vals, [], "")


def tag_of(slug, text):
    pg = pt.page(slug)
    return pt.tag(pg[0], text, pg[1], pg[2]) if pg else None


def build_questions():
    """-> {(exam, paper): {"year", "label", "qs": [row]}} (rows still untagged by number); prints a skip report."""
    skip, rows, seen = Counter(), defaultdict(list), set()
    for f in sorted(SRC.glob("*.json")):
        if f.name.startswith("_"):
            continue
        slug, doc = f.stem, json.loads(f.read_text())
        pg = pt.page(slug)
        if pg is None:  # mixed-chapter pages (misc / solution write-ups): no source label for the chapter, left out rather than guessed
            skip["mixed-chapter page"] += len(doc["questions"])
            continue
        for q in doc["questions"]:
            lab = q["label"]
            ex = next((e for k, e in EXAM.items() if re.search(k, lab, re.I)), None)
            s = session(lab, ex) if ex else None
            if not s:
                skip["no exam/session on the header"] += 1
                continue
            year, paper, plabel = s
            opts = [norm(o) for o in q["options"]]
            if len(opts) < 4 and any(re.search(r"\n\([a-z1-9]\)\n", o) for o in opts):  # a mistyped label on the page ("(d)" for "(b)") glued the next options into this one
                opts = [x.strip() for o in opts for x in re.split(r"\n\([a-z1-9]\)\n", o)]
            if opts and len(opts) < 2:
                skip["options lost"] += 1
                continue
            imgs = [image(u) for u in q["images"]]
            if any(i is None for i in imgs):
                skip["figure not downloadable / too large"] += 1
                continue
            stem_imgs = [image(u) for u in q["stem_imgs"]]
            opt_imgs = [[image(u) for u in us] for us in q["opt_imgs"]] if q["opt_imgs"] else []
            stem = norm(q["stem"])
            if len(re.sub(r"\W", "", stem)) < 15 and not stem_imgs:
                skip["stem too short"] += 1
                continue
            nopt = len(opts)
            letter = bool(re.search(r"(?i)option[s]?\s*[a-e]\b", q.get("key_raw") or ""))
            if not opts and "nat_answer" not in q and not nat_from_key(q):  # options live in figures
                allimgs = [i for i in imgs if i]
                if len(allimgs) >= 4:
                    opts, stem_imgs = [f"![({'ABCD'[i]})]({allimgs[-4:][i]})" for i in range(4)], allimgs[:-4]
                elif allimgs and re.search(r"(?i)option", q.get("key_raw") or ""):  # one picture holds the whole option list (a)-(d) / (1)-(4)
                    stem_imgs = allimgs
                    opts = ["(a)", "(b)", "(c)", "(d)"] if letter else ["(1)", "(2)", "(3)", "(4)"]
                else:
                    skip["options missing"] += 1
                    continue
                nopt = 4
            else:
                for j, us in enumerate(opt_imgs):
                    if j < len(opts):
                        opts[j] = (opts[j] + " " + " ".join(f"![({'ABCDE'[j]})]({u})" for u in us if u)).strip()
                if any(not o.strip() for o in opts):
                    skip["empty option"] += 1
                    continue
            a = answer(q, nopt)
            if a is None:
                skip["key unreadable"] += 1
                continue
            typ, ans, alts, note = a
            if typ == "msq" and ex in ("csir_net", "tifr_ph"):  # single-correct exams: a two-option key means either option is accepted
                typ, ans, alts, note = "mcq", ans[0], ans[1:], "More than one option is accepted by the source key."
            if stem_imgs and not opts:
                pass
            body = stem + "".join(f"\n\n![]({i})" for i in stem_imgs if i)
            if typ == "nat" and ans is None:
                skip["nat key unreadable"] += 1
                continue
            text = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", body + " " + " ".join(opts))
            chapter, names, default = pt.page_for(slug, text)
            tg = pt.tag(chapter, text, names, default)
            norm_key = re.sub(r"\W+", "", (stem + "".join(opts)).lower())[:300]
            if (ex, paper, norm_key) in seen:
                skip["duplicate (same paper)"] += 1
                continue
            seen.add((ex, paper, norm_key))
            rows[(ex, paper)].append({"year": year, "label": plabel, "tag": tg, "slug": slug, "n": q["n"], "type": "mcq" if typ == "drop" else typ, "stem": body, "options": opts if typ != "nat" else [],
                                      "answer": ans, "alt": alts, "note": note, "drop": typ == "drop", "url": doc["url"], "sess": q["label"]})
    print("skipped:", dict(skip), file=sys.stderr)
    return rows


# Marking schemes per exam and year. Sources: GATE brochures + each paper's "Q. a - Q. b carry one/two mark(s)" headings (25 one-mark + 30 two-mark physics questions,
# MCQ -1/3 of the marks, MSQ / NAT no negative); CSIR NET bulletin (Part A 2 / B 3.5 / C 5 marks, 25% negative in every part); JEST papers' own headings (2013-2016: Part A
# three-mark, Part B one-mark) and the JEST 2021 / 2024 papers + 2026 FAQ (Part A 1 mark -1/3, Part B 3 marks -1, Part C 3-mark numerical, no negative); TIFR papers' headings
# (2011: Part A 20 x 3, Part B 8 x 5; 2012: Part A 20 x 3, Part B 10 x 4) and TIFR's GS instructions (from 2019: Section A +3 / -1, Sections B and C +5 / 0).
# Where neither the paper nor an official text states the marks (JEST 2012, TIFR 2013-2018) every question counts 1 mark, no negative, and the notes say so.
def scheme(exam, year, pl, typ):
    """-> (section id, section name, marks, negative) for one question placed in its paper (pl = tools/physics_qnum.place() or None)."""
    part = pl and pl["part"]
    num = pl and pl.get("num_ok") and pl["num"]  # only when the paper's numbering was read completely (a stalled read repeats its last number)
    if exam == "gate_ph":  # the number beats the printed headings (the 2022 copy says "Q. 36 - Q. 65 carry one mark")
        mk = ((1 if num <= 25 else 2) if year <= 2013 else (1 if num <= 35 else 2)) if num else (pl and pl["marks"])
        if not mk:
            return None
        neg = round(mk / 3, 4) if typ == "mcq" else 0
        return ("PH", "Physics (PH)", float(mk), neg)
    if exam == "csir_net":
        if not part and num:
            part = "A" if num <= 20 else "B" if num <= 45 else "C"
        if part not in ("A", "B", "C"):
            return None
        mk = {"A": 2.0, "B": 3.5, "C": 5.0}[part]
        return (part, {"A": "Part A · General aptitude", "B": "Part B · Physics (core)", "C": "Part C · Physics (advanced)"}[part], mk, round(mk * 0.25, 4))
    if exam == "jest":
        if year == 2012:
            return ("P", "Physics", 1.0, 0)
        if not part:
            return None
        if year <= 2016:
            return {"A": ("A", "Part A · three-mark questions", 3.0, 1.0), "B": ("B", "Part B · one-mark questions", 1.0, round(1 / 3, 4))}.get(part)
        return {"A": ("A", "Part A · 1-mark MCQ", 1.0, round(1 / 3, 4)), "B": ("B", "Part B · 3-mark MCQ", 3.0, 1.0),
                "C": ("C", "Part C · 3-mark numerical", 3.0, 0)}.get(part)
    if exam == "tifr_ph":
        if year in (2011, 2012):
            return {"A": ("A", "Part A", 3.0, 0), "B": ("B", "Part B", 5.0 if year == 2011 else 4.0, 0)}.get(part)
        if year >= 2019:
            if num:  # Section A = Q1-25, B (Integrated PhD) = Q26-40, C (PhD) = Q41-55; the copies' headings are missing / duplicated in some years
                part = "A" if num <= 25 else "B" if num <= 40 else "C"
            return {"A": ("A", "Section A (common)", 3.0, 1.0), "B": ("B", "Section B (Integrated PhD)", 5.0, 0), "C": ("C", "Section C (PhD)", 5.0, 0)}.get(part)
        return ("P", "Physics", 1.0, 0) if pl else None  # 2013-2018: marks not printed in the paper
    return None


def write_papers(rows):
    out = {}
    import physics_qnum as pq
    for (exam, paper), items in sorted(rows.items()):
        if len(items) < 12:  # a stray header variant, not a paper
            print(f"  skip {exam} {paper}: only {len(items)} questions", file=sys.stderr)
            continue
        year, label = items[0]["year"], items[0]["label"]
        placed, unplaced = [], 0
        for r in items:
            pl = pq.place(exam, paper, r["stem"])
            if pl:
                pl["num_ok"] = sum(pq.paper(exam, paper)[2]) >= {"gate_ph": 60, "csir_net": 70, "jest": 38, "tifr_ph": 28}[exam]
            sc = scheme(exam, year, pl, r["type"])
            if sc is None:  # not found in the full paper, or its part / marks are unknown: a mock must not guess the marks
                unplaced += 1
                continue
            placed.append(((pl or {}).get("pos", 10 ** 6), r, sc, (pl or {}).get("num") if (pl or {}).get("num_ok") else None))
        if len(placed) < 12:
            print(f"  skip {exam} {paper}: only {len(placed)} questions placed in the paper", file=sys.stderr)
            continue
        placed.sort(key=lambda x: x[0])  # the original order of the paper
        secs, qs = [], []
        for _, r, sc, _ in placed:
            if sc[0] not in [x["id"] for x in secs]:
                secs.append({"id": sc[0], "name": sc[1], "type": "nat" if sc[1].endswith("numerical") else "mcq"})
        secs.sort(key=lambda x: x["id"])
        placed.sort(key=lambda x: ([s["id"] for s in secs].index(x[2][0]), x[0]))
        for i, (_, r, sc, num) in enumerate(placed, 1):
            s, c, t = r["tag"].split("/")
            q = {"id": f"{exam}-{paper}-q{i:02d}", "number": i, "section": sc[0], "subject": s, "chapter": c, "subtopic": t, "type": r["type"], "marks": sc[2], "negative": sc[3], "stem": r["stem"]}
            if num:
                q["paper_number"] = num  # number in the original paper
            if r["options"]:
                q["options"] = r["options"]
            q.update({"answer": r["answer"], "solution": "", "images": [], "reviewed": False, "verification": "source_key", "source_url": r["url"]})
            if r["alt"]:
                q["alt_answers"] = r["alt"]
            if r["drop"]:
                q.update(dropped=True, flag=r["note"])
            elif r["note"]:
                q["flag"] = r["note"]
            qs.append(q)
        total = sum(q["marks"] for q in qs if not q.get("dropped"))
        equal = all(q["marks"] == 1.0 and q["negative"] == 0 for q in qs)
        meta = {"source": f"{NAME[exam]} {label + ' ' if exam == 'csir_net' else ''}{year}", "exam": exam, "year": year, "paper": paper, "label": label,
                "duration_min": 180, "total_marks": total, "option_labels": "ABCD", "practice": True, "draft": False,
                "source_url": BASE + "previous-year-question-papers-csir-net-gate-jest-tifr-and-iit-jam-in-physics/", "key_url": BASE + "previous-year-question-papers-csir-net-gate-jest-tifr-and-iit-jam-in-physics/",
                "license": "Questions of the official paper as reproduced by S. N. Bose Physics Learning Center (snboseplc.com); the answer key is the one printed there, not cross-checked with the exam body's key; no worked solutions",
                "sections": secs, "negative_fraction": {"mcq": NEG[exam], "msq": 0, "nat": 0}, "msq_scoring": "all-or-nothing",
                "notes": (f"The source lists {len(qs)} questions of this paper (its physics MCQ / MSQ / NAT items; diagram-only and garbled items are left out), so the paper is shorter than the original. "
                          "Questions keep the original paper's order, part and marks (located in the full paper; paper_number = the original question number). "
                          + ("Marks per question are not printed in this paper or an official text for this year, so every question counts 1 mark with no negative marking." if equal else "Marks and negative marking follow the exam's scheme for this year."))}
        d = REPO / "content/pyq" / exam
        d.mkdir(parents=True, exist_ok=True)
        (d / f"{paper}.json").write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False))
        out[(exam, paper)] = (meta, len(qs))
        print(f"  {exam:9} {paper:14} {len(qs):3} q, {unplaced:2} not placed, sections {[(x['id'], sum(q['section'] == x['id'] for q in qs)) for x in secs]}, {total:g} marks", file=sys.stderr)
    return out


def register(out):
    p = REPO / "content/sources.json"
    reg = json.loads(p.read_text())
    for k in [k for k, v in reg.items() if isinstance(v, dict) and v.get("builder") == "tools/papers/physics_pyq.py" and (v["exam"], k.split("_", 2)[-1]) not in out]:
        f = REPO / "content" / reg[k]["files"][0]
        f.unlink(missing_ok=True)  # a paper this build no longer produces (e.g. not placeable in its full paper): no stale file, no stale registration
        del reg[k]
        print("removed", k, file=sys.stderr)
    for (exam, paper), (meta, n) in out.items():
        reg[f"{exam}_{paper}"] = {"kind": "pyq", "exam": exam, "year": meta["year"], "name": meta["source"], "paper_url": meta["source_url"], "key_url": meta["key_url"], "license": meta["license"],
                                  "builder": "tools/papers/physics_pyq.py", "files": [f"pyq/{exam}/{paper}.json"], "status": "live"}
    p.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    out = write_papers(build_questions())
    register(out)
    by = Counter()
    for (exam, paper), (meta, n) in out.items():
        by[exam] += n
    print(len(out), "papers", dict(by))
    for (exam, paper), (meta, n) in out.items():
        print(f"  {exam:9} {paper:14} {n:3} q  {meta['duration_min']} min")
