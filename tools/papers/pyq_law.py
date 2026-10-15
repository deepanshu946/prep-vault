"""Year-wise past papers for CLAT UG (`clat`), CLAT PG (`clat_pg`) and AILET (`ailet`) from HTML pages only (no PDF, no OCR).

Sources (scraped by tools/law_scrape.py / tools/law_notes.py / tools/law_cd.py):
  * EduRev note pages: "CLAT Previous Year Paper - 2014..2021" (the whole paper, with section headings) and "Previous Year Questions <year> <section>" (2020-2026),
    plus the 30-question "CLAT <year> Past Year Paper" quiz tests;
  * Collegedunia question-paper articles (+ their per-passage solution pages): CLAT UG 2023/2026, CLAT PG 2022-2026, AILET B.A.LL.B. and LL.M. 2025/2026.
A paper is assembled per year from every source that has it: questions are matched by their option text, a question seen in two sources keeps one copy,
the key must agree (a disagreement keeps the paper's own published key and flags the question for review) and only questions with a key are published,
so a paper is marked partial (`real_paper_questions`) when the pages did not give a key for every question. Marks/minutes scale with the questions kept.
Sets that Collegedunia labels "memory based" (CLAT PG 2026 Set C) are never used. Tags here are provisional (zero-shot, inside the section's chapters);
tools/law_tag.py re-tags the whole law set with the classifier trained on the source-labelled bank.
    python3 tools/papers/pyq_law.py
"""
import collections, json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools")), sys.path.insert(0, str(REPO / "tools" / "ingest"))
import law_notes as ln  # noqa: E402
import law_tag  # noqa: E402
from tag import Tagger  # noqa: E402

TAX = json.loads((REPO / "content/taxonomy.json").read_text())
EDU, CD = REPO / "sources/web/edurev", REPO / "sources/web/collegedunia"
LET = "ABCDE"
SECTIONS = {"clat": [("english", "English Language"), ("gk", "Current Affairs including General Knowledge"), ("legal", "Legal Reasoning"), ("logical", "Logical Reasoning"), ("quant", "Quantitative Techniques")],
            "ailet": [("english", "English Language"), ("gk", "Current Affairs and General Knowledge"), ("logical", "Logical Reasoning")]}
SEC_RX = [("english", r"english|verbal|comprehension"), ("gk", r"general knowledge|current affairs|\bgk\b|general awareness"), ("legal", r"legal"), ("logical", r"logical|analytical|critical"),
          ("quant", r"quantitative|mathemat|maths|numerical")]
REAL_Q = {("clat", y): n for y, n in {2011: 200, 2012: 200, 2013: 200, 2014: 200, 2015: 200, 2016: 200, 2017: 200, 2018: 200, 2019: 200, 2020: 150, 2021: 150, 2022: 150, 2023: 150, 2024: 120, 2025: 120, 2026: 120}.items()}
OFFICIAL = {"clat": "Consortium of NLUs", "clat_pg": "Consortium of NLUs", "ailet": "National Law University, Delhi"}
NAME = {"clat": "CLAT UG", "clat_pg": "CLAT PG", "ailet": "AILET"}


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def okey(opts):
    return "|".join(norm(o)[:60] for o in opts)


def section_of(text):
    for sid, rx in SEC_RX:
        if re.search(rx, text, re.I):
            return sid
    return None


def edurev_items():
    """{year: [item]} for CLAT UG from the EduRev note pages and quiz tests."""
    out = collections.defaultdict(list)
    for f in sorted((EDU / "clat").glob("*.json")):
        if f.name.startswith("_"):
            continue
        d = json.loads(f.read_text())
        t = d["title"]
        if not re.search(r"previous year|past year", t, re.I) or re.search(r"UGC|UPSC|AILET|\bPG\b|DU LLB|PU LLB|CUET", t):
            continue
        m = re.search(r"\b(20[12]\d)\b", t)
        if not m:
            continue
        year = int(m[1])
        full = re.search(r"Previous Year Paper|Past Year Paper", t) is not None
        tsec = None if full else section_of(re.sub(r"CLAT|Previous Year Questions?|20[12]\d", " ", t.split(" - ")[0]))
        if not full and not tsec:
            continue
        quiz = f.stem.isdigit()
        for q in d["questions"]:
            sec = section_of(q.get("section", "")) if q.get("section") else tsec
            if quiz:
                sec = "english" if not q.get("section") else sec  # the public quiz markup carries the first 30 questions of the paper = the English section
            if not sec or not q["site_answer"]:
                continue
            out[year].append({"sec": sec, "n": q["n"], "stem": q["stem"], "options": q["options"], "key": q["site_answer"][0], "expl": q.get("explanation", ""),
                              "src": "edurev", "url": d["url"], "file": f.stem})
    return out


def cd_items(key):
    f = next(CD.glob(f"*/{key}.json"), None)
    if not f:
        return []
    d = json.loads(f.read_text())
    out = []
    for q in d["questions"]:
        if not q["site_answer"] or not q.get("matched", True) and len(q["stem"]) > 700 and re.search(r"Show Solution|Verified By|Correct Option is|Updated On:", q["stem"]):  # (a stem that swallowed the solution text)
            continue
        stem = (ln.quote([q["passage"]]) if q.get("passage") else "") + q["stem"]
        out.append({"sec": None, "n": q["n"], "stem": stem, "options": q["options"], "key": q["site_answer"][0], "expl": q.get("explanation", ""), "src": "collegedunia",
                    "url": d["url"], "conflict": q.get("key_conflict")})
    return out


LBMETA = {}  # paper key -> (questions the paper declares, withdrawn numbers, url)
HEADING = re.compile(r"^(Section\s+[IVX]+\s*[–-]\s*)?(English|Current|General Knowledge|Legal|Logical|Quantitative|Elementary|Mathemat|Maths)", re.I)


def lb_items(key):
    """Legal Bites 'solved paper' pages (tools/law_lb.py): the WHOLE paper as HTML (passage + question + options + key, no explanation)."""
    f = next((REPO / "sources/web/legalbites").glob(f"*/{key}.json"), None)
    if not f:
        return []
    d = json.loads(f.read_text())
    LBMETA[key] = (d.get("declared", len(d["questions"])), d.get("withdrawn", []), d["url"])
    return [{"sec": section_of(q["section"]) if q.get("section") and HEADING.match(q["section"]) else None, "n": q["n"],
             "stem": (ln.quote(q["passage"].split("\n\n")) if q.get("passage") else "") + q["stem"], "options": q["options"], "key": q["site_answer"][0], "expl": "",
             "src": "legalbites", "url": d["url"]} for q in d["questions"] if q["site_answer"]]


def enrich(base, others):
    """A complete paper (base) takes the explanation and a second key from the other sources' copies of the same questions; copies that match no base
    question are paraphrases or other sets and are ignored, so the paper never grows past what the base page printed. Every other copy votes: one that
    names the same answer confirms the key (and may bring its explanation); the question is flagged only when copies disagree and none confirms it."""
    votes = collections.defaultdict(list)
    for o in others:
        if not 0 <= o["key"] < len(o["options"]):
            continue
        best, score = None, 0.0
        for k, b in enumerate(base):
            if not same(b, o):
                continue
            sc = jac(toks(" ".join(b["options"])), toks(" ".join(o["options"]))) + jac(toks(qtext(b["stem"])), toks(qtext(o["stem"])))
            if sc > score:
                best, score = k, sc
        if best is not None:
            votes[best].append(o)
    for k, os_ in votes.items():
        b = base[k]
        yes = [o for o in os_ if key_agrees(b, o) and not o.get("conflict")]
        no = [o for o in os_ if not key_agrees(b, o) or o.get("conflict")]
        for o in os_:
            b["sec"] = b["sec"] or o["sec"]
        if yes:  # (an explanation that names another answer than the key is never attached)
            b["two"] = True
            b["expl"] = b["expl"] or next((o["expl"] for o in yes if o["expl"]), "")
        elif no:
            o = no[0]
            b["flag"] = f"Sources disagree on the key: {b['src']} gives {LET[b['key']]} ({b['options'][b['key']][:50]}), {o['src']} gives {LET[o['key']]} ({o['options'][o['key']][:50]}). Shown with {b['src']}'s key."
    return base


def toks(s):
    return set(re.findall(r"[a-z0-9]{3,}", s.lower()))


def jac(a, b):
    return len(a & b) / len(a | b) if a | b else 0.0


def key_agrees(a, b):
    """Do two copies of a question name the same answer? Same position, or the same option text (another set may shuffle the options)."""
    if a["key"] == b["key"]:
        return True
    x, y = a["options"][a["key"]], b["options"][b["key"]]
    return norm(x) == norm(y) or jac(toks(x), toks(y)) >= 0.5


def qtext(stem):
    return stem.split("\n\n")[-1]


def same(x, y):
    """Same question in two sources (the pages word options and stems slightly differently)?"""
    if len(x["options"]) != len(y["options"]):
        return False
    o = jac(toks(" ".join(x["options"])), toks(" ".join(y["options"])))
    q = jac(toks(qtext(x["stem"])), toks(qtext(y["stem"])))
    return (o >= 0.5 and q >= 0.3) or (o >= 0.6 and (q >= 0.2 or o >= 0.85)) or (q >= 0.7 and o >= 0.3)


def solo(items):
    """One source holds the whole paper: its questions are kept as printed (the fuzzy matcher of merge() mistakes sibling questions with similar options for duplicates)."""
    return [dict(it) for it in items if 0 <= it["key"] < len(it["options"])]


def merge(items):
    """One copy per question; the key of both copies must name the same option text, else the first source's key stays and the question is flagged."""
    kept = []
    for it in items:
        if not 0 <= it["key"] < len(it["options"]):
            continue
        old = next((k for k in kept if same(k, it)), None)
        if old is None:
            kept.append(dict(it))
            continue
        if jac(toks(old["options"][old["key"]]), toks(it["options"][it["key"]])) < 0.5:
            old["flag"] = f"Sources disagree on the key: {old['src']} gives {LET[old['key']]} ({old['options'][old['key']][:50]}), {it['src']} gives {LET[it['key']]} ({it['options'][it['key']][:50]}). Shown with {old['src']}'s key."
        else:
            old["two"] = True
        old["sec"] = old["sec"] or it["sec"]
        old["expl"] = old["expl"] or it["expl"]
        if it["stem"].lstrip().startswith(">") and not old["stem"].lstrip().startswith(">"):
            old["stem"] = it["stem"]  # the copy that carries the passage
    return kept


def assign_sections(items, order):
    """Collegedunia papers carry no section headings: questions matched to a sectioned EduRev copy keep its section, the rest take it from their
    neighbours in paper order (a gap between two anchors that skips a section belongs to that section)."""
    anchors = [(i, it["sec"]) for i, it in enumerate(items) if it["sec"]]
    for i, it in enumerate(items):
        if it["sec"]:
            continue
        prev = next((s for j, s in reversed(anchors) if j < i), None)
        nxt = next((s for j, s in anchors if j > i), None)
        if prev and nxt and prev == nxt:
            it["sec"] = prev
        elif prev and nxt and order.index(nxt) - order.index(prev) == 2:  # a gap that skips one section belongs to that section
            it["sec"] = order[order.index(prev) + 1]
        elif prev and nxt:
            it["sec"] = prev
        else:  # head or tail of the paper: the zero-shot guess, kept on the allowed side of the one anchor
            g = guess_section(it)
            lo = order.index(prev) if prev else 0
            hi = order.index(nxt) if nxt else len(order) - 1
            it["sec"] = g if g in order and lo <= order.index(g) <= hi else (prev or nxt or order[0])
    return items


def dp_sections(items, order, guess):
    """Sections of a paper are contiguous blocks in a fixed order: pick the block boundaries that agree most with the per-question guesses (zero-shot tags)."""
    n, k = len(items), len(order)
    g = [order.index(guess(it)) if guess(it) in order else -1 for it in items]
    dp = [[0] * k for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(k):
            dp[i][j] = max(dp[i - 1][j] + (g[i - 1] == j), dp[i][j - 1] if j else 0)
    j, i, sec = k - 1, n, [None] * n
    while i > 0:
        if j > 0 and dp[i][j] == dp[i][j - 1] and dp[i][j] != dp[i - 1][j] + (g[i - 1] == j):
            j -= 1
            continue
        sec[i - 1] = order[j]
        i -= 1
    for it, sc in zip(items, sec):
        it["sec"] = sc
    return items


SUBJ_SEC = {"lw-eng": "english", "lw-gk": "gk", "lw-leg": "legal", "lw-log": "logical", "lw-qt": "quant"}


def guess_section(it):
    chapters = [c for sec in TAX["exam_syllabus"]["clat"]["sections"] for c in sec["chapters"]]
    return SUBJ_SEC.get(tag("clat", chapters, it).split("/")[0])


_TAG = {}
WRITTEN = {}


def tag(exam, chapters, q):
    t = _TAG.setdefault((exam, tuple(chapters)), Tagger(exam, chapters=list(chapters)))
    r = t.tag(q["stem"], q["options"], subject=None)
    if r.tag:
        return r.tag
    s, c = chapters[0].split("/")
    sub = next(x for x in TAX["subjects"] if x["id"] == s)
    ch = next(x for x in sub["chapters"] if x["id"] == c)
    return f"{s}/{c}/{next(iter(ch['subtopics']))}"


def caps_for(year):
    """Most questions each CLAT UG section can have (the Consortium prints 28-32 Legal Reasoning etc.; 2014-2019: 200 questions in 40/50/50/40/20)."""
    if year <= 2019:
        return {"english": 40, "gk": 50, "legal": 50, "logical": 40, "quant": 20}
    if year <= 2023:
        return {"english": 32, "gk": 39, "legal": 39, "logical": 32, "quant": 17}
    return {"english": 26, "gk": 32, "legal": 32, "logical": 26, "quant": 14}


def write(exam, code, year, label, items, real_q, sections, urls, minutes_full=120, neg=0.25, note="", caps=None, withdrawn=0, min_frac=0.85):
    """sections: [(id, name, [chapter paths])]; items already carry 'sec'."""
    order = [s[0] for s in sections]
    items = sorted(items, key=lambda it: (order.index(it["sec"]), it["src"] != "collegedunia", it["n"]))
    if caps:  # a section never has more questions than the real paper: extra copies are paraphrases of questions already kept
        seen = collections.Counter()
        kept = []
        for it in items:
            seen[it["sec"]] += 1
            if seen[it["sec"]] <= caps.get(it["sec"], 10 ** 6):
                kept.append(it)
        items = kept
    if len(items) < 10:
        return 0
    if len(items) < min_frac * (real_q - withdrawn):  # a page that holds only part of a paper is no paper (30 of 150 questions is not a mock): not published
        print(f"{exam}/{code}: only {len(items)} of {real_q} questions on the pages: not published", flush=True)
        return 0
    while len(items) > real_q:  # a duplicate paraphrase slipped through: drop the last copy that came from the second source
        j = max((k for k, it in enumerate(items) if it["src"] != "collegedunia"), default=len(items) - 1)
        items.pop(j)
    chap = {sid: paths for sid, _, paths in sections}
    nq = len(items)
    per_q = 1.0
    qs = []
    rows = [(f"{code}-{i}", sorted({p.split("/")[0] for p in chap[it["sec"]]}), it["stem"] + "\n" + "\n".join(it["options"])) for i, it in enumerate(items, 1)]
    classified = law_tag.tag_items(exam, rows)  # the classifier trained on the tagged bank; zero-shot inside the section's chapters until the bank exists
    for i, it in enumerate(items, 1):
        cl = classified.get(f"{code}-{i}")
        if cl and "/".join(cl[0].split("/")[:2]) in chap[it["sec"]]:
            s, c, st = cl[0].split("/")
        else:
            cl = None
            s, c, st = tag(exam, chap[it["sec"]], it).split("/")
        q = {"id": f"{exam}-{code}-q{i:02d}", "number": i, "section": it["sec"], "subject": s, "chapter": c, "subtopic": st, "type": "mcq", "marks": per_q, "negative": per_q * neg,
             "stem": it["stem"], "options": it["options"], "answer": it["key"], "solution": it["expl"].strip(), "images": [], "reviewed": False,
             "verification": "two_sources" if it.get("two") else "site_key", "auto_tag": True, "source_url": it["url"]}
        if cl:
            q["tag_margin"] = round(cl[1], 3)
        if it.get("flag"):
            q["verification"], q["flag"] = "flagged", it["flag"]
        if it.get("conflict"):
            q["verification"], q["flag"] = "flagged", "The question page's own solution names a different option than the paper's published key (kept: the paper's key); explanation dropped."
        qs.append(q)
    partial = nq < real_q - withdrawn
    minutes = max(5, round(minutes_full * nq / real_q))
    meta = {"source": f"{NAME[exam]} {year}{' ' + label if label else ''}: question paper" + (f" ({nq} of {real_q} questions)" if partial else ""), "exam": exam, "year": year, "paper": code,
            "label": (label + " · " if label else "") + (f"{nq} of {real_q} questions" if partial else f"{nq} questions" + (f" ({withdrawn} withdrawn)" if withdrawn else "")),
            "duration_min": minutes, "total_marks": round(per_q * nq, 2), "option_labels": "ABCD", "practice": True, "draft": False, "partial": partial, "real_paper_questions": real_q,
            "source_url": urls[0], "key_url": urls[0],
            "license": f"Question paper: {OFFICIAL[exam]} ({NAME[exam]} {year}), a public exam. Text, keys and explanations as reproduced on the HTML pages listed in `sources`; no PDF or OCR used. {note}".strip(),
            "sources": urls, "sections": [{"id": sid, "name": nm, "group": nm, "type": "mcq"} for sid, nm, _ in sections if any(q["section"] == sid for q in qs)], "negative_fraction": {"mcq": neg},
            "extraction": "HTML question lists; keys from the pages (two-source agreement where both exist); zero-shot provisional tags"}
    out = REPO / "content/pyq" / exam
    out.mkdir(parents=True, exist_ok=True)
    (out / f"{code}.json").write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False))
    WRITTEN.setdefault(exam, {})[f"pyq/{exam}/{code}.json"] = meta
    print(f"{exam}/{code}: {nq}/{real_q} questions, sections", dict(collections.Counter(q['section'] for q in qs)), "flags", sum(1 for q in qs if q.get("flag")), flush=True)
    return nq


def syllabus_sections(exam):
    syl = {s["id"]: s["chapters"] for s in TAX["exam_syllabus"][exam]["sections"]}
    return syl


def build(only=None):
    """only: "clat" | "clat_pg" | "ailet" builds that exam's papers (one builder per exam in content/sources.json)."""
    edu = edurev_items()
    ug_syl = syllabus_sections("clat")
    order = [x[0] for x in SECTIONS["clat"]]
    for year in sorted(set(edu) | set(range(2011, 2027))) if only in (None, "clat") else []:
        ed = edu.get(year, [])
        lb = lb_items(f"clat{year}")
        others = cd_items(f"clat{year}") + cd_items(f"clat{year}b") + ed  # Collegedunia's wording first, then EduRev (shortened stems)
        if lb:  # the whole paper from Legal Bites: the other sources only add explanations and a second key
            for it in lb:
                hit = next((e for e in ed if same(e, it)), None)
                it["sec"] = hit["sec"] if hit else (None if year in (2021, 2024, 2026) else it["sec"])  # (those pages print wrong or no section headings)
            items = assign_sections(lb, order) if sum(1 for it in lb if it["sec"]) >= 5 else dp_sections(lb, order, guess_section)
            items = enrich(items, others)
            declared, withdrawn, url = LBMETA[f"clat{year}"]
            urls = [url]
            urls += sorted({o["url"] for o in others if any(same(o, b) for b in items)})
            caps, real, wd = None, declared, len(withdrawn)
        else:
            items = merge(others)
            urls = sorted({it["url"] for it in items})
            caps, real, wd = caps_for(year), REAL_Q[("clat", year)], 0
        if not items:
            continue
        sections = [(sid, nm, ug_syl[sid]) for sid, nm in SECTIONS["clat"]]
        write("clat", str(year), year, "", items, real, sections, urls or ["https://consortiumofnlus.ac.in"], note="Consortium of NLUs paper.", caps=caps, withdrawn=wd)
    # AILET UG: 2025+ have English 1-50, Current Affairs/GK 51-80, Logical Reasoning 81-150; 2022-2024 had more areas (English, GK, Legal Aptitude, Reasoning, Maths):
    # their blocks come from the zero-shot guesses, Legal Aptitude is filed under Logical Reasoning (legal principles are part of it now), Maths has no AILET section and is left out
    al_syl = syllabus_sections("ailet")
    for key, code, label in (("ailet2022", "2022", "B.A.LL.B."), ("ailet2023", "2023", "B.A.LL.B."), ("ailet2024", "2024", "B.A.LL.B."), ("ailet2025", "2025", "B.A.LL.B."), ("ailet2026", "2026", "B.A.LL.B.")) if only in (None, "ailet") else ():
        its = cd_items(key)
        if not its:
            continue
        its.sort(key=lambda it: it["n"])
        if code != "2023":  # 2022, 2024-2026: English 1-50, Current Affairs / GK 51-80, Logical Reasoning 81-150 (checked on the question order of each paper)
            for it in its:
                it["sec"] = "english" if it["n"] <= 50 else "gk" if it["n"] <= 80 else "logical"
        else:  # the 2023 paper runs its English, legal and reasoning passages together (questions 1-113) and ends with 37 current-affairs questions
            for it in its:
                it["sec"] = "gk" if it["n"] >= 114 else "english"
        sections = [(sid, nm, al_syl[sid]) for sid, nm in SECTIONS["ailet"]]
        if code == "2023":
            sections = [("english", "English Language and Reasoning (passage-based)", al_syl["english"] + al_syl["logical"]), ("gk", "Current Affairs and General Knowledge", al_syl["gk"])]
        write("ailet", code, int(code), label, solo(its), 150, sections, [its[0]["url"]], note="NLU Delhi paper.")
    # LL.M. papers and CLAT PG: one mixed-subject section, tagged over all the LL.B. subject chapters
    pg_chapters = [c for sid, ch in syllabus_sections("clat_pg").items() for c in ch]
    for key, exam, code, year, label, real in (("ailetllm2022", "ailet", "2022llm", 2022, "LL.M.", 100), ("ailetllm2023", "ailet", "2023llm", 2023, "LL.M.", 50), ("ailetllm2024", "ailet", "2024llm", 2024, "LL.M.", 100),
                                                ("ailetllm2025", "ailet", "2025llm", 2025, "LL.M.", 100), ("ailetllm2026", "ailet", "2026llm", 2026, "LL.M.", 100),
                                                ("clatpg2016", "clat_pg", "2016", 2016, "", 150), ("clatpg2017", "clat_pg", "2017", 2017, "", 150), ("clatpg2018", "clat_pg", "2018", 2018, "", 150),
                                                ("clatpg2019", "clat_pg", "2019", 2019, "", 100), ("clatpg2020", "clat_pg", "2020", 2020, "", 120), ("clatpg2021", "clat_pg", "2021", 2021, "", 120),
                                                ("clatpg2022", "clat_pg", "2022", 2022, "", 120), ("clatpg2023", "clat_pg", "2023", 2023, "", 120),
                                                ("clatpg2024", "clat_pg", "2024", 2024, "", 120), ("clatpg2025", "clat_pg", "2025", 2025, "", 120),
                                                ("clatpg2026", "clat_pg", "2026", 2026, "", 120)):
        if only and exam != only:
            continue
        cdi = cd_items(key) + (cd_items(key + "b") if key == "clatpg2026" else [])
        lb = lb_items(key)
        its = cdi + lb
        if not its:
            continue
        wd = 0
        urls = [its[0]["url"]]
        if exam == "clat_pg":
            for it in its:
                it["sec"] = "obj"
            secs = [("obj", "Law (passage-based objective questions)", pg_chapters)]
            if lb:  # the whole paper from Legal Bites; Collegedunia adds explanations and a second key
                declared, withdrawn, url = LBMETA[key]
                its, real, wd = enrich(lb, cdi), declared, len(withdrawn)
                urls = [url] + sorted({o["url"] for o in cdi if any(same(o, b) for b in its)})
            else:
                its = merge(its)
        else:  # LL.M. papers: some years open with English-language questions, then the law questions (a prefix of English, the rest law)
            its.sort(key=lambda it: it["n"])
            eng_ch = al_syl["english"]
            guess = [tag("ailet", eng_ch + pg_chapters, it).startswith("lw-eng") for it in its]
            cut = max(range(len(its) + 1), key=lambda c: sum(guess[:c]) + sum(not g for g in guess[c:]))
            for k, it in enumerate(its):
                it["sec"] = "english" if k < cut else "llm"
            secs = [("english", "English Language", eng_ch), ("llm", "LL.M. paper: branches of law", pg_chapters)]
        if exam != "clat_pg":
            its = solo(its)
        write(exam, code, year, label, its, real, secs, urls, note="Consortium of NLUs paper." if exam == "clat_pg" else "NLU Delhi LL.M. paper.", withdrawn=wd)
    reg_path = REPO / "content/sources.json"
    reg = json.loads(reg_path.read_text())
    for k in [k for k in reg if k.startswith("pyq_law_") and "_20" in k]:
        del reg[k]  # (first version registered every paper separately)
    for exam, papers in WRITTEN.items():
        old = set(reg.get(f"pyq_law_{exam}", {}).get("files", []))
        for f in old - set(papers):
            (REPO / "content" / f).unlink(missing_ok=True)
        years = sorted(m["year"] for m in papers.values())
        reg[f"pyq_law_{exam}"] = {"kind": "pyq", "exam": exam, "year": years[-1], "name": f"{NAME[exam]} past papers {years[0]}-{years[-1]} (HTML question lists)",
                                  "paper_url": next(iter(papers.values()))["source_url"], "key_url": next(iter(papers.values()))["key_url"],
                                  "license": next(iter(papers.values()))["license"], "builder": f"tools/papers/pyq_law_{exam}.py", "files": sorted(papers), "status": "live"}
    reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else None)
