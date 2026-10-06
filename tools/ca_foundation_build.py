#!/usr/bin/env python3
"""CA Foundation Papers 3/4: reader output + verified key -> checked, subject-split, tagged questions -> content/pyq/ca_foundation/<paper>.json.

No human review and no per-question LLM: stages (all local, deterministic):
  process  data/ca/<paper>/read.json (WeVisDoc markdown) + sources/ca_foundation/keys/*.json -> tools/ca_foundation_data/<paper>.json: cleaned stem/options,
           automatic GATES (issues), the official answer, and the SUBJECT. Paper 4 is all Business Economics. Paper 3 is shuffled across three subjects, so each question gets a
           subject first: zero-shot syllabus scores per subject, then a greedy assignment under the official quota (Part A Business Mathematics 40 / B Logical Reasoning 20 /
           C Statistics 40 questions of 1 mark, ICAI syllabus), most confident first.
  tag      embedding tagger (tools/embed_tag.py) over every processed paper: chapter + subtopic INSIDE the question's subject, with its margin.
  assemble tools/ca_foundation_data/*.json -> content/pyq/ca_foundation/*.json + content/sources.json (no GPU/model; this is what build_all.py reruns).
A question that fails any gate is kept as its original image (stem = the scan, options blank), never dropped, never guessed.
    .venv/bin/python tools/ca_foundation_build.py process 2026-01 3 | tag | assemble
"""
import json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO))
sys.path.insert(0, str(REPO / "tools" / "ingest"))
import ca_foundation as ca  # noqa: E402
from ingestion import gemini  # noqa: E402

EXAM = "ca_foundation"
DATA = REPO / "tools" / "ca_foundation_data"
CONTENT = REPO / "content"
MONTHS = {"01": "January", "05": "May", "09": "September"}
QUOTA = {"ca-bm": 40, "ca-lr": 20, "ca-stat": 40}  # ICAI syllabus, Paper 3: Part A 40 / B 20 / C 40 marks, 1 mark each
SECTION = {"ca-bm": "bm", "ca-lr": "lr", "ca-stat": "stat", "ca-econ": "econ"}
SECTION_NAME = {"bm": "Business Mathematics", "lr": "Logical Reasoning", "stat": "Statistics", "econ": "Business Economics"}
PAPER_NAME = {3: "Quantitative Aptitude", 4: "Business Economics"}
FIG = re.compile(r"\b(figure|fig\.|shown (below|above)|in the (graph|diagram|chart|picture)|following (graph|chart|diagram|curve|picture|figure)|(graph|diagram|chart|curve) (below|above|shows|given))\b", re.I)  # a drawing is referred to (the words histogram/ogive alone are just terms)
JUNK_TAIL = re.compile(r"^(?:\(\s*\d+\s*\)|[A-Z]{2,6}(?:\([A-Z]\))?(?:/[A-Z]{2,6}(?:-[A-Z])?)?|[^\w$\\]*)$")  # page number, booklet code, scan marks after the last option
NUM = r"(?:[-•*]\s*)?(\d(?:\s?\d){0,2})\s*\.\s*(?:\\q?quad\s*)?"  # an optional list dash before the number: "- 54."  # the question number: '5.', '100.', '1 5.' (the reader spaces digits inside formulas)
LEAD = re.compile(r"^\s*" + NUM)


def strip_tail(raw):
    paras = re.split(r"\n\s*\n", raw.strip())
    while paras and JUNK_TAIL.match(paras[-1].strip()):
        paras.pop()
    return "\n\n".join(paras)


def strip_num(s, n):
    """Remove the question's own number; (text, found it equal to n)."""
    m = LEAD.match(s)
    if not m or int(re.sub(r"\s", "", m[1])) != n:
        return s, False
    return s[m.end():].lstrip(), True


def unwrap(s):
    r"""The reader sometimes returns a whole question (or one option) as a display formula: \text{..} words, \begin{array}..\\ line breaks, the number as \text{49.} or
    '1 5. \quad'. Turn each such block back into text lines with inline math."""
    def f(m):
        body = m[1]
        if "\\text" not in body and not re.match(r"\s*" + NUM, body) and not re.search(r"\(\\mathrm\s*\{[A-D]\}\)", body):
            return m[0]
        body = re.sub(r"\\begin\{array\}\{[a-z|]*\}|\\end\{array\}", "", body).replace("\\\\", "\n")
        body = re.sub(r"^\s*" + NUM, lambda k: "\\text{" + re.sub(r"\s", "", k[1]) + ".} ", body)
        body = re.sub(r"\(\\mathrm\s*\{([A-D])\}\)", r"(\1)", body)
        lines = []
        for ln in body.split("\n"):
            out = []
            for i, p in enumerate(re.split(r"\\text\s*\{([^{}]*)\}", ln)):
                p = p.strip()
                if i % 2:
                    out.append(p)
                else:
                    lab = re.match(r"\(([A-D])\)\s*(?:\\q?quad)?\s*", p)  # an option label that ended up inside the formula
                    if lab:
                        out.append(f"({lab[1]})")
                        p = p[lab.end():]
                    p = re.sub(r"^(?:\\q?quad)\s*|\s*(?:\\q?quad)$", "", p).strip()
                    if re.search(r"[A-Za-z0-9\\]", p):
                        out.append(f"${p}$")
            if out:
                lines.append(" ".join(out))
        return "\n\n".join(lines)
    return re.sub(r"\$\$(.+?)\$\$", f, s, flags=re.S)


def tables(s):
    """HTML <table> (the reader's table format) -> GFM table, the form the site renders; (text, has merged cells)."""
    spans = []
    def conv(m):
        rows = [re.findall(r"<t[dh]([^>]*)>(.*?)</t[dh]>", r, re.S) for r in re.findall(r"<tr[^>]*>(.*?)</tr>", m[0], re.S)]
        rows = [r for r in rows if r]
        if not rows:
            return m[0]
        spans.extend(1 for r in rows for a, _ in r if re.search(r"(row|col)span", a))
        cell = lambda t: re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", t)).strip().replace("|", "\\|")
        w = max(len(r) for r in rows)
        line = lambda r: "| " + " | ".join([cell(c) for _, c in r] + [""] * (w - len(r))) + " |"
        return "\n\n" + "\n".join([line(rows[0]), "|" + " --- |" * w] + [line(r) for r in rows[1:]]) + "\n\n"
    return re.sub(r"<table.*?</table>", conv, s, flags=re.S | re.I), bool(spans)


def split_any_order(s):
    """Options when the reader wrote the 2x2 grid column by column (A, C, B, D): every label (A)..(D) exactly once outside math, any order. -> (stem, [A, B, C, D]) or (s, [])."""
    masked = re.sub(r"\$\$.+?\$\$|\$[^$]+?\$", lambda m: "\0" * len(m[0]), s, flags=re.S)
    labs = [(m.start(), m.end(), m[1]) for m in re.finditer(r"(?<![A-Za-z0-9])\(([A-D])\)", masked)]
    if sorted(x[2] for x in labs) != list("ABCD"):
        return s, []
    ends = [x[0] for x in labs[1:]] + [len(s)]
    by = {x[2]: s[x[1]:e].strip() for x, e in zip(labs, ends)}
    return s[:labs[0][0]].strip(), [by[c] for c in "ABCD"]


def entry(raw, n, looped=False):
    """raw reader markdown -> {"stem", "options", "issues"}; any issue = the question is kept as its image."""
    issues = []
    s = strip_tail(raw)
    s, ok = strip_num(unwrap(re.sub(r"(?m)^#{1,6}\s+", "", s)), n)  # the reader sometimes makes the number line or a 'Column A' line a markdown heading
    if not ok:
        issues.append("number")
    s, merged = tables(s)
    if merged:
        issues.append("merged-cells")
    s = gemini.fix_math(s)
    stem, opts = gemini.split_options(s, "ABCD", n=4)
    if len(opts) != 4:
        stem, opts = split_any_order(s)
    opts =[re.sub(r"\s*\n+\s*", " ", o).strip() for o in opts]
    stem = stem.strip()
    if len(opts) != 4:
        issues.append("options")
    elif not all(opts):
        issues.append("empty-option")
    if len(stem) < 6:
        issues.append("short-stem")
    if looped:
        issues.append("looped")
    if any(FIG.search(t) for t in [stem] + opts):  # each string on its own: "...indifference curve" + option "(B) below..." must not read as "curve below"
        issues.append("figure?")
    if re.search(r"match the following|column\s*[AB1I]\b", stem, re.I) and "| ---" not in stem:
        issues.append("match-list")  # a two-column match list comes out as one column or loses a column: only a real table is trusted
    return {"stem": stem, "options": opts, "issues": issues}


def check_math(entries):
    """KaTeX renders every string of every question (one node call); a string that fails = issue 'math'."""
    strings, spans = [], {}
    for n, e in entries.items():
        spans[n] = (len(strings), 1 + len(e["options"]))
        strings += [e["stem"]] + e["options"]
    normed = gemini.norm(strings)
    for n, e in entries.items():
        a, k = spans[n]
        if any(x is None for x in normed[a:a + k]) or any(re.sub(r"\$\$", "", t).count("$") % 2 for t in strings[a:a + k]):
            e["issues"].append("math")


def subjects(entries, paper):
    """{n: subject id}. Paper 4: Business Economics. Paper 3: zero-shot syllabus score per subject, greedy assignment under QUOTA (most confident first)."""
    if paper == 4:
        return {n: "ca-econ" for n in entries}, {}
    from tag import Tagger
    t = Tagger(EXAM)
    score = {}
    for n, e in entries.items():
        by = {}
        for tag, v in t.scores(e["stem"], e["options"]).items():
            by[tag.split("/")[0]] = max(by.get(tag.split("/")[0], 0.0), v)
        score[n] = by
    def order(n):
        r = sorted(QUOTA, key=lambda s: -score[n].get(s, 0.0))
        return r, score[n].get(r[0], 0.0) - score[n].get(r[1], 0.0)
    free = {n: order(n)[0][0] for n in entries}
    left, out = dict(QUOTA), {}
    for n in sorted(entries, key=lambda n: -order(n)[1]):
        out[n] = next(s for s in order(n)[0] if left[s] > 0)
        left[out[n]] -= 1
    moved = sum(out[n] != free[n] for n in entries)
    return out, {"unconstrained": {s: sum(1 for v in free.values() if v == s) for s in QUOTA}, "moved_by_quota": moved}


def process(attempt, paper):
    pid = ca.paper_id(attempt, paper)
    reads = json.loads((ca.READ / pid / "read.json").read_text())
    key = json.loads((ca.SRC / "keys" / f"{attempt}_p{paper}.json").read_text())
    entries = {}
    for n in range(1, ca.N_Q + 1):
        r = reads[f"q{n:02d}"]
        entries[n] = entry(r["raw"], n, bool(r.get("looped")))
    check_math(entries)
    subj, info = subjects(entries, paper)
    q = {}
    for n, e in entries.items():
        q[f"{n:02d}"] = {**e, "raw": reads[f"q{n:02d}"]["raw"], "answer": key[str(n)], "subject": subj[n]}
    DATA.mkdir(exist_ok=True)
    (DATA / f"{pid}.json").write_text(json.dumps({"attempt": attempt, "paper": paper, "subject_info": info, "q": q}, indent=1, ensure_ascii=False) + "\n")
    held = {n: v["issues"] for n, v in q.items() if v["issues"]}
    print(f"{pid}: {len(q)} questions, {len(held)} held as images {sorted({i for v in held.values() for i in v})}; subjects {info}")
    return held


def tag_all():
    from embed_tag import classify
    from tag import Tagger
    files = sorted(DATA.glob("*.json"))
    docs = {f: json.loads(f.read_text()) for f in files}
    items = [(f"{f.stem}#{n}", v["subject"], v["stem"] + "\n" + "\n".join(v["options"])) for f, d in docs.items() for n, v in d["q"].items()]
    res = classify(EXAM, items)
    zs = Tagger(EXAM)
    miss = 0
    for f, d in docs.items():
        for n, v in d["q"].items():
            r = res.get(f"{f.stem}#{n}")
            if r and r.get("chapter"):
                v["chapter"], v["subtopic"], v["margin"] = r["chapter"], r.get("subtopic") or "all", round(r.get("margin", 0), 3)
            else:  # embedding env missing or no answer: zero-shot syllabus tagger inside the subject
                z = zs.tag(v["stem"], v["options"], subject=v["subject"])
                miss += 1
                if z.tag:
                    _, v["chapter"], v["subtopic"] = z.tag.split("/")
                    v["margin"] = z.margin
                else:
                    v["chapter"], v["subtopic"], v["margin"] = "ca-unsorted", "all", 0.0
        f.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")
    print(f"tagged {len(items)} questions in {len(docs)} papers ({miss} by the zero-shot fallback)")


def _urls():
    return {json.loads(l)["file"]: json.loads(l)["url"] for l in (ca.SRC / "manifest.jsonl").read_text().splitlines() if l.strip()}


def assemble():
    """tools/ca_foundation_data/*.json -> content/pyq/ca_foundation/<paper>.json, registered in content/sources.json. Pure assembly: no model, no GPU."""
    tax = json.loads((CONTENT / "taxonomy.json").read_text())
    valid = {f"{s['id']}/{c['id']}/{t}" for s in tax["subjects"] if s["id"].startswith("ca-") for c in s["chapters"] for t in c["subtopics"]}
    urls = _urls()
    reg_path = CONTENT / "sources.json"
    reg = json.loads(reg_path.read_text())
    for f in sorted(DATA.glob("*.json")):
        d = json.loads(f.read_text())
        pid, paper = f.stem, d["paper"]
        year, month = d["attempt"].split("-")
        full = f"{MONTHS[month]} {year} · Paper {paper}"
        label = f"{MONTHS[month]} · Paper {paper}"  # the site prints the year before the label
        secs = ["bm", "lr", "stat"] if paper == 3 else ["econ"]
        qs, held = [], 0
        for n, v in sorted(d["q"].items()):
            none = v["answer"] == "NONE"  # 'NO CORRECT OPTION': the exam body awarded the mark to every candidate
            letters = [] if none else v["answer"].split("&")
            tag = f"{v['subject']}/{v.get('chapter')}/{v.get('subtopic')}"
            if tag not in valid:
                tag = f"{v['subject']}/ca-unsorted/all"
            _, chapter, subtopic = tag.split("/")
            hold = bool(v["issues"])
            held += hold
            q = {"id": f"{EXAM}-{pid}-q{n}", "number": int(n), "section": SECTION[v["subject"]], "subject": v["subject"], "chapter": chapter, "subtopic": subtopic, "type": "mcq",
                 "marks": 1, "negative": 0.25, "stem": f"![Q{int(n)}](img/{EXAM}/{pid}/q{n}.png)" if hold else v["stem"], "images": [], "reviewed": False,
                 "verification": "official_key", "options": ["", "", "", ""] if hold else v["options"], "answer": None if none else "ABCD".index(letters[0]), "verified": True,
                 "tag_margin": v.get("margin", 0.0), "auto_tag": True}
            if none:
                q["answer"], q["dropped"], q["verified"] = None, True, False
                q["flag"] = "No correct option: the exam body awarded one mark to all candidates who appeared (ICAI key footnote)."
            if len(letters) > 1:
                q["alt_answers"] = ["ABCD".index(x) for x in letters[1:]]
            if not hold:
                q["scan"] = f"img/{EXAM}/{pid}/q{n}.png"
            else:
                q["flag"] = (q.get("flag", "") + " Reader gate failed (" + ", ".join(v["issues"]) + "): shown as the original image.").strip()
            qs.append(q)
        pdf = f"{d['attempt']}_p{paper}.pdf"
        meta = {"source": f"CA Foundation {full}", "exam": EXAM, "year": int(year), "paper": pid, "label": label, "duration_min": 120, "total_marks": 100, "option_labels": "ABCD",
                "practice": held == 0, "draft": False, "source_url": urls[pdf], "key_url": urls[pdf],
                "license": f"Official ICAI question paper (MCQ booklet) and answer key, CA Foundation {full}, reproduced for education",
                "sections": [{"id": s, "name": SECTION_NAME[s], "group": SECTION_NAME[s], "type": "mcq"} for s in secs], "negative_fraction": {"mcq": 0.25},
                "extraction": "WeVisDoc-2B reader + automatic gates, answers read twice (tools/ca_foundation_key.py); no human review"}
        out = CONTENT / "pyq" / EXAM / f"{pid}.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False) + "\n")
        reg[f"{EXAM}_{pid}"] = {"kind": "pyq", "exam": EXAM, "year": int(year), "name": meta["source"], "paper_url": urls[pdf], "key_url": urls[pdf], "license": meta["license"],
                                "builder": "tools/papers/ca_foundation.py", "files": [f"pyq/{EXAM}/{pid}.json"], "status": "live"}
        print(f"{pid}: {len(qs)} questions ({held} as images) -> {out}")
    reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")


def audit():
    """Answers are the product: for every built paper, the content must equal the saved official key row by row (index, alt answers, dropped); prints the answer
    distribution and lists every special row (two accepted answers, no correct option) so the owner can look at exactly those rows of the ICAI key page."""
    bad = 0
    for f in sorted((CONTENT / "pyq" / EXAM).glob("*.json")):
        d = json.loads(f.read_text())
        att = json.loads((DATA / f.name).read_text())
        key = json.loads((ca.SRC / "keys" / f"{att['attempt']}_p{att['paper']}.json").read_text())
        qs = d["questions"]
        assert len(qs) == ca.N_Q == len(key), (f.name, len(qs), len(key))
        special, dist = [], {c: 0 for c in "ABCD"}
        for q in qs:
            k = key[str(q["number"])]
            want = None if k == "NONE" else "ABCD".index(k.split("&")[0])
            alts = [] if k == "NONE" else ["ABCD".index(x) for x in k.split("&")[1:]]
            if q["answer"] != want or q.get("alt_answers", []) != alts or bool(q.get("dropped")) != (k == "NONE") or not re.fullmatch(r"NONE|[A-D](&[A-D])?", k):
                print(f"  MISMATCH {f.name} q{q['number']}: key {k} vs content {q['answer']}/{q.get('alt_answers')}")
                bad += 1
            if k == "NONE" or "&" in k:
                special.append(f"q{q['number']}={k}")
            elif k in dist:
                dist[k] += 1
        top = max(dist.values()) / max(1, sum(dist.values()))
        print(f"{f.stem}: 100 answers match the key; A/B/C/D = {'/'.join(str(dist[c]) for c in 'ABCD')}{' SKEWED' if top > 0.45 else ''}; special rows: {special or 'none'}")
        bad += top > 0.45
    print("AUDIT OK" if not bad else f"AUDIT: {bad} problem(s)")
    return bad


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "audit":
        sys.exit(1 if audit() else 0)
    if cmd == "process-all":  # every paper that has a saved key and a complete read
        for kf in sorted((ca.SRC / "keys").glob("20??-??_p?.json")):
            att, pap = kf.stem[:7], int(kf.stem[-1])
            rf = ca.READ / ca.paper_id(att, pap) / "read.json"
            if rf.exists() and len(json.loads(rf.read_text())) == ca.N_Q:
                process(att, pap)
    elif cmd == "process":
        process(sys.argv[2], int(sys.argv[3]))
    elif cmd == "tag":
        tag_all()
    elif cmd == "assemble":
        assemble()
