"""Bulk web question bank: sources/web/<site>/<exam>/*.json (scrapers) -> content/bank/web_<site>/<exam>.json.

select(exam) picks up to TARGET questions across all sites: text-only (figure items skipped), key present, key consistent with the
site's own explanation, not a PYQ, not a duplicate, tagged to the exam's syllabus by tools/ingest/tag.py's Tagger (auto_tag=true,
subtopic best effort), chapter-balanced. Hand-curated picks (tools/papers/bank_edurev_jam_bt.py: P) keep their tags and our own
solutions. Each site builder calls write(site, exam). Usage: python3 tools/papers/bank_web_<site>_<exam>.py

Tagging is two-stage, both local and free of per-question LLM/API cost:
  1. tools/ingest/tag.py's zero-shot Tagger (keyword rules + TF-IDF against the taxonomy's own subtopic text) scores
     every candidate - no exam-specific title regex needed, generic phrasing scores against a chapter's profile even
     with no exact keyword hit. Its confident output seeds "gold" examples for stage 2.
  2. tools/embed_tag.py's embedding classifier (ingestion/tag_worker.py: MiniLM + kNN + softmax, calibrated ~96%
     precision at margin >= EMBED_MARGIN in the JEE pipeline this reuses) re-scores everything, including items
     stage 1 missed entirely. Only its margin-gated output is trusted for the final tag.
An OFF_SYLLABUS per-exam title-exclusion list drops questions from source tests that are not about this exam's
syllabus at all (e.g. a generic "Probability and Statistics" test under an "IIT JAM Math" course, when the exam's
own syllabus has no probability chapter) - a content classifier restricted to this exam's chapters will always
pick its least-bad available chapter for such a question, confidently, even when none actually apply; title-level
exclusion is the only signal that catches that.
This replaced an earlier title-regex ("RESTRICT") approach that (a) required hand-written per-exam patterns that
silently missed real-cased text without re.I, and (b) let one exam's rule shadow another exam's rule in the same
shared list.
"""
import json, math, re, runpy, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO / "tools" / "ingest"))
from tag import Tagger  # noqa: E402
from embed_tag import classify as embed_classify  # noqa: E402
from check_pyq_overlap import corpus  # noqa: E402
from weblib import SITES, candidates, gset  # noqa: E402

TARGET = {"jam_bt": 5000, "gate_xl": 5000, "tifr": 5000, "jam_ph": 5000, "jam_cy": 5000, "jam_ma": 5000,
          "jam_ms": 5000, "jam_gg": 5000, "jam_en": 5000, "gate_cs": 5000, "gate_ec": 5000, "gatb": 5000,
          "jee_main": 10 ** 6, "jee_adv": 10 ** 6, "neet_pg": 10 ** 6, "cuet_ug": 10 ** 6, "cat": 10 ** 6, "ca_foundation": 15000}  # no cap: take everything usable
FIG = re.compile(r"\b(figure|diagram|graph|pedigree|picture|image|shown below|as shown|the above|table (below|given)|in the table|following (structure|scheme|curve|plot|table|reaction)|plot)\b", re.I)
SUBJECT_MARGIN = 1.2
SELF_TRAIN = {"jee_main", "jee_adv", "neet_pg", "cuet_ug"}  # every question gets a tag: classify, retrain on its own most confident tags, repeat; tag_margin is kept per question
EMBED_MARGIN = 0.1  # low bar (not the 1.15 96%-precision JEE calibration): prioritize volume over strictness per user direction
OFF_SYLLABUS = {  # source-test title patterns that are NOT this exam's syllabus at all, per exam - exclusion only
    "jam_ma": [r"Trigonometric", r"Dimensional Geometry", r"Probability and Statistics", r"Vector Calculus"],
}
_TAGGERS = {}


def tagger(exam):
    if exam not in _TAGGERS:
        _TAGGERS[exam] = Tagger(exam)
    return _TAGGERS[exam]
TAX = json.loads((REPO / "content/taxonomy.json").read_text())
SUBS_LIST = [f"{s['id']}/{c['id']}/{t}" for s in TAX["subjects"] for c in s["chapters"] for t in c["subtopics"]]
SUBS = set(SUBS_LIST)


def expl_ok(q):
    """The site's explanation often says 'correct answer is Option X': it must match the site key."""
    m = re.search(r"correct (?:answer|option)(?: is| would be)?[:\s]*\(?(?:option\s*)?\(?([A-E])\b", q.get("explanation", ""), re.I)
    return not m or "ABCDE".index(m[1].upper()) == q["key"]


def clean(e):
    e = re.sub(r"\n{2,}", "\n\n", e).strip()
    return e if len(e) <= 1100 else e[:1100].rsplit(".", 1)[0] + "."


def img_height(p):
    """Pixel height from a PNG/GIF/JPEG header (no PIL); None if unreadable."""
    import struct
    b = p.read_bytes()
    if b[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">I", b[20:24])[0]
    if b[:6] in (b"GIF87a", b"GIF89a"):
        return struct.unpack("<H", b[8:10])[0]
    i = 2
    while b[:2] == b"\xff\xd8" and i + 9 < len(b):
        if b[i] != 0xFF:
            return None
        m, ln = b[i + 1], struct.unpack(">H", b[i + 2:i + 4])[0]
        if 0xC0 <= m <= 0xCF and m not in (0xC4, 0xC8, 0xCC):
            return struct.unpack(">H", b[i + 5:i + 7])[0]
        i += 2 + ln
    return None


def place(text, paths, alt=""):
    """Put each downloaded image back at its ⟦i⟧ position as a markdown image; small ones (<= 70 px: inline formulas) get alt 'eq' so the
    site shows them inline in the sentence. Tokens absent (older scrapes): returns None and the caller appends the images instead."""
    if "⟦" not in text:
        return None
    for i, p in enumerate(paths):
        h = img_height(REPO / "content" / p)
        text = text.replace(f"⟦{i}⟧", f"![{'eq' if h and h <= 70 else alt}]({p})")
    return re.sub(r"[ \t]*(!\[[^\]]*\]\([^)]*\))[ \t]*", r" \1 ", text).strip() if "⟦" not in text else None


def local_imgs(site, q):
    """Downloaded figures of an EduRev question -> (stem, stem image paths, options with images placed) or None if any image is missing.
    New scrapes carry ⟦i⟧ position tokens (images go back inline, stem_paths == []); older ones append the images below the text."""
    if site != "edurev" or "stem_imgs" not in q:
        return None
    from fetch_web_images import target
    rel = lambda p: p.relative_to(REPO / "content").as_posix()
    stem = []
    for i, u in enumerate(q["stem_imgs"]):
        p = target(q["file"], q["n"], f"s{i}", u)
        if not p.exists():
            return None
        stem.append(rel(p))
    placed = place(q["stem"], stem)
    opts = []
    for j, (o, us) in enumerate(zip(q["options"], q["opt_imgs"])):
        paths = []
        for i, u in enumerate(us):
            p = target(q["file"], q["n"], "abcde"[j] + (str(i) if i else ""), u)
            if not p.exists():
                return None
            paths.append(rel(p))
        inl = place(o, paths, f"({'ABCDE'[j]})")
        if inl is None:
            parts = [o] if o.strip() else []
            parts += [f"![({'ABCDE'[j]})]({r})" for r in paths]
            inl = " ".join(parts)
        if not inl.strip():
            return None
        opts.append(inl)
    out = (placed, [], opts) if placed is not None else (q["stem"], stem, opts)
    return None if "⟦" in out[0] or any("⟦" in o for o in out[2]) else out  # a leftover token = an image we could not place: skip, never publish half


def _clean_text(t):
    """nbsp/doubled spaces out; "[..](x)" in chemistry text ("[Co(NH3)5](NO3)3") must not become a markdown link, so its "](" is escaped,
    but real image markdown ("![eq](img/..)", already placed by an earlier build) is left alone: escaping it breaks the image."""
    t = re.sub(r"[ \t\xa0]+", " ", t).strip()
    parts = re.split(r"(!\[[^\]]*\]\([^)]*\))", t)
    return "".join(p if i % 2 else re.sub(r"\](?=\()", r"\\]", p) for i, p in enumerate(parts))


def entries(site, exam):
    """Quality-filtered candidates for one site, untagged (tagging happens once in bulk in select())."""
    off = OFF_SYLLABUS.get(exam, [])
    out = []
    for k, q in candidates(site, exam):
        sp = (lambda t: _clean_text(t).replace("`", "₹")) if exam == "ca_foundation" else _clean_text  # ICAI's font prints the rupee sign as a backtick
        q = dict(q, stem=sp(q["stem"]), options=[sp(o) for o in q["options"]])
        if off and any(re.search(rx, q["title"], re.I) for rx in off):
            continue
        if isinstance(q["key"], list) and not q["key"]:
            continue
        is_nat = not q["options"]
        if not is_nat and (not 2 <= len(q["options"]) <= 5 or (not isinstance(q["key"], list) and not expl_ok(q))):
            continue
        if not is_nat and not isinstance(q["key"], list) and not 0 <= q["key"] < len(q["options"]):  # key points past the parsed options (an option was lost in the scrape)
            continue
        if exam == "ca_foundation" and (len(q["options"]) != 4 or any(re.sub(r"\\\$|\$\$", "", t).count("$") % 2 for t in [q["stem"]] + q["options"])):
            continue  # an option lost in the scrape, or math the reader left half open
        if q["images"]:  # figure question: needs its downloaded images
            li = local_imgs(site, q)
            if not li:
                continue
            q = dict(q, stem=li[0], images=li[1], options=li[2])
        elif not all(o.strip() for o in q["options"]) or len(q["stem"]) < 20 or (FIG.search(q["stem"]) and "![" not in q["stem"]):  # inline figure = already placed
            continue
        out.append((site, k, q))
    return out


def _default_subject(exam):
    """The exam's one dominant subject (all current single-subject JAM/GATE exams have exactly one
    non-'apt' subject); multi-subject exams (jee_main, tifr, jam_bt, gate_xl, gatb, jee_adv) need
    per-item subject inference instead - not yet wired up, add when reached."""
    subs = {c.split("/")[0] for sec in TAX["exam_syllabus"][exam]["sections"] for c in sec["chapters"]} - {"apt"}
    return next(iter(subs)) if len(subs) == 1 else None


def _site_map(exam, kind):
    """{site: {test/page id: value}} from sources/web/<site>/<exam>.<kind>.json (kind = subjects | labels):
    subjects = tools/edurev_subjects.py / tools/add_cuet_ug.py, labels = tools/edurev_labels.py (the source's own 'subject/chapter' per test)."""
    return {f.parent.name: json.loads(f.read_text()) for f in (REPO / "sources/web").glob(f"*/{exam}.{kind}.json")}


def _pyq_gold(exam):
    """Human-tagged PYQs of the same exam as extra training examples for the embedding tagger (JEE: ~4.5k)."""
    gold = []
    srcs = [exam] + (["jee_main"] if exam == "jee_adv" else [])  # same physics/chemistry/maths chapters
    for f in sorted(f for e in srcs for f in ((REPO / "content/pyq" / e).glob("*.json") if (REPO / "content/pyq" / e).exists() else [])):
        for q in json.loads(f.read_text())["questions"]:
            if q.get("subject") and q.get("chapter") and q.get("subtopic") and "unsorted" not in q["chapter"] and len(re.sub(r"!\[[^\]]*\]\([^)]*\)", "", q.get("stem", "")).strip()) > 25:
                gold.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), q["subject"], q["chapter"], q["subtopic"]))
    return gold


def select(exam):
    curated = {}
    for site, fn in (("edurev", "bank_edurev_jam_bt.py"),):
        if exam == "jam_bt":
            curated = runpy.run_path(str(REPO / "tools/papers" / fn), run_name="curated")["P"]
    pool = []
    sites = [s for s in SITES if (REPO / "sources/web" / s / exam).exists()]
    for site in sites:
        pool += entries(site, exam)

    # bulk tag: embedding classifier (margin-gated) first, zero-shot Tagger fills anything it skips/misses
    zs = tagger(exam)
    default_subject, subj_map, labels = _default_subject(exam), _site_map(exam, "subjects"), _site_map(exam, "labels")
    inferred = {}  # "<site>#<test>#<n>" -> subject, for questions of mixed-subject tests

    def label_of(site, k):  # the source's own "subject/chapter" for this test, if it has one
        return labels.get(site, {}).get(k.split("#")[0])

    seed = _seed(exam)

    def subject_of(site, k):
        if site == "ebc":
            return "bio"
        if f"{site}#{k}" in seed:
            return seed[f"{site}#{k}"].split("/")[0]
        lab = label_of(site, k)
        return default_subject or (lab.split("/")[0] if lab else None) or subj_map.get(site, {}).get(k) or subj_map.get(site, {}).get(k.split("#")[0]) or inferred.get(f"{site}#{k}")

    pyq = corpus()  # a bank question must not repeat any PYQ we show (check_pyq_overlap.py fails the build otherwise)

    def repeats_pyq(q):
        g = gset(q)
        return len(g) >= 4 and len(g & pyq) / len(g) >= 0.5

    gold = _pyq_gold(exam)
    unk = [e for e in pool if not subject_of(e[0], e[1])]
    # no usable PYQ gold (CAT PYQs are sheet images): the questions whose subject the source states (test title) train the subject inference instead
    known = [] if gold else [(q["stem"] + "\n" + "\n".join(q["options"] or []), subject_of(s, k)) for s, k, q in pool if subject_of(s, k)]
    if unk and (gold or known):  # mixed-subject tests (mock series): infer each question's subject from the PYQs, keep only confident ones
        sg = [(t, "all", sub, "x") for t, sub, _, _ in gold] + [(t, "all", sub, "x") for t, sub in known]
        inf = embed_classify(exam, [(f"{e[0]}#{e[1]}", "all", e[2]["stem"] + "\n" + "\n".join(e[2]["options"] or [])) for e in unk], extra_gold=sg, bootstrap=False)
        for e in unk:
            r = inf.get(f"{e[0]}#{e[1]}")
            if r and r.get("chapter"):  # always assigned; held-out JEE PYQs: 97.7% right overall, 99.8% at margin >= 1.2
                inferred[f"{e[0]}#{e[1]}"] = r["chapter"]
    pool = [e for e in pool if subject_of(e[0], e[1]) and not repeats_pyq(e[2])]  # label "" = page outside the syllabus: kept, flagged off_syllabus  # unknown subject / PYQ repeat: not tagged, not published
    print(f"{exam}: {len(pool)} candidates after subject + PYQ filters", file=sys.stderr)
    # questions of a test the source itself files under a chapter are gold for the classifier (human labels beat any guess)
    for site, k, q in pool:
        lab = label_of(site, k)
        t0 = _label_tag(lab, None) if lab else None
        if t0:
            gold.append((q["stem"] + "\n" + "\n".join(q["options"] or []), *t0.split("/")))
    for site, k, q in pool:  # seed labels: training examples (subtopic = the chapter's first one, the classifier refines only chapter)
        sl = seed.get(f"{site}#{k}")
        if sl and _first_sub(*sl.split("/")):
            gold.append((q["stem"] + "\n" + "\n".join(q["options"] or []), *sl.split("/"), _first_sub(*sl.split("/"))))
    gold_subjects = {g[1] for g in gold}
    items = [(f"{site}#{k}", subject_of(site, k), q["stem"] + "\n" + "\n".join(q["options"] or []))
             for site, k, q in pool]
    if exam in SELF_TRAIN and any(site == "medmcqa" for site, _, _ in pool):
        sm = _clean_subjects(exam, items, fixed={f"{site}#{k}" for site, k, _ in pool if f"{site}#{k}" in seed})  # MedMCQA's own subject label is a noisy hint
        items = [(k, sm[k], t) for k, _, t in items]
        smap = {k: s for k, s, _ in items}
        subject_of = (lambda f: lambda site, k: smap.get(f"{site}#{k}") or f(site, k))(subject_of)
    # With >= 500 real labelled examples (JEE: ~4.4k text PYQs) the classifier trains on those alone: adding its own zero-shot guesses as gold or
    # retraining on its own tags LOWERED held-out chapter accuracy (81.7% -> 68.6% -> 68.0%). Without real labels (CUET, NEET PG) it bootstraps and self-trains.
    strong = len(gold) >= 500
    embedded = embed_classify(exam, items, extra_gold=gold, bootstrap=not strong) if all(s for _, s, _ in items) else {}
    if exam in SELF_TRAIN and embedded and not strong:
        embedded = _self_train(exam, items, gold, embedded)
    tagged = []
    for site, k, q in pool:
        key = f"{site}#{k}"
        subject = subject_of(site, k)
        e = embedded.get(key)
        lab = label_of(site, k)
        sl = seed.get(f"{site}#{k}")
        if sl and _first_sub(*sl.split("/")):  # hand-checked: final
            tagged.append((site, k, dict(q, _seed=True), f"{sl}/{_first_sub(*sl.split('/'))}"))
            continue
        if lab == "":
            q = dict(q, _off=True)
        if lab and _label_tag(lab, e):
            t = _label_tag(lab, e)
        elif exam in SELF_TRAIN and e and e.get("chapter"):  # always the classifier's best chapter; its margin travels with the question
            t = _full_tag(subject, e["chapter"], e.get("subtopic")) or (f"{subject}/{e['chapter']}/{_first_sub(subject, e['chapter'])}" if _first_sub(subject, e["chapter"]) else None)
            q = dict(q, _margin=e.get("margin", 0))
        elif e and e.get("chapter") and e.get("margin", 0) >= EMBED_MARGIN:
            t = _full_tag(subject, e["chapter"], e["subtopic"])
        else:
            t = zs.tag(q["stem"], q["options"], subject=subject).tag
        if exam == "cat" and t and lab not in SUBS:  # chapter is fixed (title label / embedding): subtopic from the keyword rules of that chapter only
            t = _refine_sub(exam, t, q)
        if t and t in SUBS:
            tagged.append((site, k, q, t))

    if exam == "cat":
        n0 = len(tagged)
        tagged = [e for e in tagged if not _dangling(e[3], e[2])]
        print(f"cat: {n0 - len(tagged)} set-child questions dropped (passage/data of their set is not in the scraped test)", file=sys.stderr)
    tagged.sort(key=lambda e: (e[1] not in curated or e[0] != "edurev",))  # curated first, stable otherwise
    chosen, per, cap, seen = [], {}, 10 ** 9, []
    by_key, rank = {}, {}
    for e in tagged:  # interleave sites/chapters: rank within (chapter, site)
        ch = e[3].rsplit("/", 1)[0]
        rank[e[:2]] = by_key.setdefault((ch, e[0]), 0)
        by_key[(ch, e[0])] += 1
    order = sorted(tagged, key=lambda e: (not (e[0] == "edurev" and e[1] in curated), rank[e[:2]]))
    for site, k, q, t in order:
        cur = site == "edurev" and k in curated
        if cur:
            t = curated[k][0]
        ch = t.rsplit("/", 1)[0]
        g = gset(q)
        if len(chosen) >= TARGET[exam] or (per.get(ch, 0) >= cap and not cur):
            continue
        if any(len(g & h) / max(1, min(len(g), len(h))) >= 0.9 for h in seen):  # near-identical copy of a kept question
            continue
        seen.append(g)
        per[ch] = per.get(ch, 0) + 1
        chosen.append((site, k, q, t, curated[k][2] if cur else clean(q.get("explanation", "")), not cur))
    return chosen


_IMG_MD = re.compile(r"!\[[^\]]*\]\([^)]*\)")
_PASSAGE_REF = re.compile(r"\b(the|this) (passage|author|paragraph|writer|article|text|excerpt)\b|according to the (author|passage|writer)|\b(in|from) the passage\b", re.I)
_SELF = re.compile(r"jumbled|sentences|summary|labell?ed|\bstatements?:|conclusions?", re.I)  # prompts that carry their own text
_SET_CHAPTERS = {"dilr/data-interpretation", "dilr/arrangements", "dilr/games-tournaments", "dilr/networks-routes", "dilr/sets-venn", "dilr/puzzles-logic"}


def _dangling(t, q):
    """CAT: EduRev puts a set's passage/table/conditions only in the first question's page (not in the scraped quiz), so the later questions of an RC or
    DILR set read "Who is from Pakistan?" / "According to the author...". Heuristic, favours dropping: an RC stem citing the passage without carrying one,
    or a short image-free stem of a set-type chapter."""
    s = _IMG_MD.sub("", q["stem"]).strip()
    if _PASSAGE_REF.search(s) and len(s) < 450 and not _SELF.search(s):
        return True
    ch = t.rsplit("/", 1)[0]
    return ch in _SET_CHAPTERS and "![" not in q["stem"] and len(s) < (140 if ch == "dilr/puzzles-logic" else 200) and not re.search(r"\bstatements?:|conclusions?:", s, re.I)


_CH_TAGGERS = {}


def _refine_sub(exam, t, q):
    """'subject/chapter/subtopic' whose chapter is trusted -> same chapter, subtopic from the zero-shot Tagger restricted to that chapter
    (keyword rules in tools/ingest/keywords.json + subtopic names); kept as is when no rule scores."""
    ch = t.rsplit("/", 1)[0]
    if sum(1 for s in SUBS_LIST if s.startswith(ch + "/")) < 2:
        return t
    if ch not in _CH_TAGGERS:
        _CH_TAGGERS[ch] = Tagger(exam, chapters=[ch])
    r = _CH_TAGGERS[ch].tag(q["stem"], q["options"], subject=ch.split("/")[0])
    return r.tag if r.tag in SUBS else t


def _seed(exam):
    """Hand-checked seed labels {"<site>#<file>#<n>": "subject/chapter"} (sources/seed/<exam>.json): the classifier's training examples when a source
    has no chapter labels of its own (NEET PG / MedMCQA). Their subject is trusted over any hint, and their tag is final."""
    f = REPO / f"sources/seed/{exam}.json"
    return json.loads(f.read_text()) if f.exists() else {}


def _first_sub(subject, chapter):
    return next((t.split("/")[2] for t in SUBS_LIST if t.startswith(f"{subject}/{chapter}/")), None)


def _clean_subjects(exam, items, folds=5, fixed=frozenset()):
    """Cross-fitted subject smoothing for items whose subject is only a noisy hint (MedMCQA's subject_name): each fold is re-classified by the
    embedding classifier trained on the OTHER folds' hints, so a mislabelled question follows its neighbours' majority instead of its own label."""
    out = {k: s for k, s, _ in items}
    for f in range(folds):
        test = [it for i, it in enumerate(items) if i % folds == f]
        gold = [(t, "all", s, "x") for i, (k, s, t) in enumerate(items) if i % folds != f and s != "?"]
        res = embed_classify(exam, [(k, "all", t) for k, _, t in test], extra_gold=gold)
        for k, _, _ in test:
            # only "?" hints are replaced: on 694 hand-checked questions the raw MedMCQA subject is right 75.6% of the time, the kNN smoothing only 65%
            if k.startswith("medmcqa#") and k not in fixed and out[k] == "?" and res.get(k, {}).get("chapter"):  # sources with true subjects (EduRev topic labels) stay as they are
                out[k] = res[k]["chapter"]
    changed = sum(out[k] != s for k, s, _ in items)
    print(f"{exam}: subject smoothing changed {changed} of {len(items)} hints", file=sys.stderr)
    return out


def _self_train(exam, items, gold, res, rounds=(0.5, 0.75, 0.9)):
    """Retrain on the classifier's own most confident tags and re-classify everything; each round promotes a larger share (by margin)."""
    text, subj = {k: t for k, _, t in items}, {k: s for k, s, _ in items}
    for frac in rounds:
        ranked = sorted((k for k in text if res.get(k, {}).get("chapter")), key=lambda k: -res[k].get("margin", 0))[:int(len(text) * frac)]
        g2 = list(gold) + [(text[k], subj[k], res[k]["chapter"], res[k].get("subtopic") or _first_sub(subj[k], res[k]["chapter"]))
                           for k in ranked if (res[k].get("subtopic") or _first_sub(subj[k], res[k]["chapter"]))]
        res = embed_classify(exam, items, extra_gold=g2)
        print(f"{exam}: self-training round promoting {frac:.0%}: {len(g2)} examples", file=sys.stderr)
    return res


def _label_tag(lab, e):
    """Source-assigned 'subject/chapter' -> full tag: the classifier's subtopic if it picked the same chapter, else the chapter's first subtopic.
    A label that already names a subtopic ('varc/grammar/tenses', CAT titles) is final."""
    if lab in SUBS:
        return lab
    if e and e.get("chapter") and f"{lab.split('/')[0]}/{e['chapter']}" == lab and f"{lab}/{e.get('subtopic')}" in SUBS:
        return f"{lab}/{e['subtopic']}"
    return next((t for t in SUBS_LIST if t.startswith(lab + "/")), None)


def _full_tag(subject, chapter, subtopic):
    """subject + bare chapter id (as tag_worker.py returns it) + subtopic -> full 'subject/chapter/subtopic'."""
    t = f"{subject}/{chapter}/{subtopic}"
    return t if t in SUBS else None


def exam_tags(exam, q):
    """Exactly the exam whose source listed the question. Never a second exam: content_for unlocks a question for anyone who owns ANY exam in
    its tags, so a "JEE Main & Advanced" course tagged for both made JEE Main buyers see JEE Advanced's bank for free."""
    return [exam]


def write(site, exam):
    qs = []
    for s, k, q, t, sol, auto in select(exam):
        if s != site:
            continue
        sub, c, tt = t.split("/")
        f, n = k.split("#")
        typ = "nat" if not q["options"] else ("msq" if isinstance(q["key"], list) else "mcq")
        d = {"id": f"{site}-{exam}-{f}-q{int(n):02d}", "subject": sub, "chapter": c, "subtopic": tt, "exam_tags": exam_tags(exam, q),
             "type": typ,
             "stem": q["stem"], "options": q["options"], "answer": q["key"], "solution": sol, "images": q["images"], "reviewed": False,
             "source_url": q["url"], "source_label": f"{SITES[site]} · {q['title']}"}
        if auto:
            d["auto_tag"] = True
        if q.get("_seed"):
            d["tag_checked"] = True  # chapter confirmed by hand (seed labels), not predicted
        if q.get("_off"):
            d["off_syllabus"] = True  # the source page covers a unit NTA dropped from the current syllabus; chapter = nearest
        if "_margin" in q:
            d["tag_margin"] = round(q["_margin"], 3)  # classifier confidence; held-out JEE PYQs: >= 0.8 -> 94% right chapter, < 0.3 -> about half
        qs.append(d)
    out = REPO / "content/bank" / f"web_{site}" / f"{exam}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"meta": {
        "kind": "web_bank", "source": f"{SITES[site]} practice sets", "source_url": qs[0]["source_url"] if qs else "",
        "license": f"Questions from {SITES[site]} pages listed for this exam (per-question source_url); answer key and explanation as published there, checked for consistency; excludes PYQs",
        "notes": "auto_tag: chapter/subtopic assigned by tools/ingest/tag.py's Tagger (keyword rules + TF-IDF), best effort."}, "questions": qs}, indent=1, ensure_ascii=False))
    print(out.relative_to(REPO), len(qs))
    return qs


if __name__ == "__main__":
    import collections
    exam = sys.argv[1]
    ch = select(exam)
    print(exam, len(ch), dict(collections.Counter(c[0] for c in ch)))
    for c, n in sorted(collections.Counter(c[3].rsplit("/", 1)[0] for c in ch).items(), key=lambda x: -x[1]):
        print(f"  {c}: {n}")
