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
import collections, hashlib, json, math, re, runpy, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO / "tools" / "ingest"))
from tag import Tagger  # noqa: E402
from embed_tag import classify as embed_classify  # noqa: E402
from check_pyq_overlap import corpus  # noqa: E402
from weblib import SITES, candidates, gset  # noqa: E402

TARGET = {"jam_bt": 5000, "gate_xl": 5000, "tifr": 10 ** 6, "jam_ph": 5000, "jam_cy": 5000, "jam_ma": 5000,
          "jam_ms": 5000, "jam_gg": 5000, "jam_en": 5000, "gate_cs": 5000, "gate_ec": 5000, "gatb": 5000,
          "jee_main": 10 ** 6, "jee_adv": 10 ** 6, "neet_pg": 10 ** 6, "cuet_ug": 10 ** 6, "cat": 10 ** 6,
          "ssc_cgl": 10 ** 6, "ssc_je": 10 ** 6, "ca_foundation": 15000, "clat": 10 ** 6, "clat_pg": 10 ** 6,
          "upsc_cse": 10 ** 6, "uppsc_pcs": 10 ** 6, "upsc_ese": 10 ** 6, "cds": 10 ** 6, "nda": 10 ** 6, "capf_ac": 10 ** 6, "afcat": 10 ** 6,
          "rrb_ntpc": 4000,  # capped at ~3.5-4k net new Railway bank questions (General Science + GA/Maths/Reasoning)
          "gate_ce": 3500, "gate_ee": 3500, "gate_me": 3500, "gate_da": 3500, "gate_in": 3500, "gate_bt": 3500}
# "ssc_cgl" = the shared pool of the five general SSC exams (CGL, CHSL, CPO, GD, MTS: reasoning / maths / English / GA / computer), "ssc_je" = JE (+ engineering).
# Both tag against their exam_syllabus; a question's exam_tags then come from the exams of the tagged CHAPTER (chapter_exams), not from the pool name.
SSC = {"ssc_cgl", "ssc_je"}
# Law pools (tools/add_law.py, tools/law_scrape.py): "clat" = every UG-style source (CLAT UG / AILET / SLAT / DU LLB ... : English, Current Affairs, Legal, Logical, Quant), "clat_pg" = LL.B.-subject law MCQs
# (CLAT PG, LL.M. entrances, judiciary, AIBE, UGC NET Law). A question is tagged for the exams of its chapter that share the pool (LAW_SHARE): English / GK / Logical also serve AILET UG, the PG subjects AILET's LL.M. paper.
LAW = {"clat", "clat_pg"}
LAW_SHARE = {"clat": {"clat", "ailet"}, "clat_pg": {"clat_pg", "ailet"}}
# Civil-services / defence pools (tools/add_defence.py): a source's pool is the exam it was written for; the question is tagged for the exams of its CHAPTER (chapter.exams) that share that
# pool's difficulty tier: UPSC-level sources feed CSE / UPPSC / CAPF, defence-level sources (NDA / CDS / AFCAT) feed the defence exams; ESE and UPPSC-only stay alone.
DEFENCE = {"upsc_cse", "uppsc_pcs", "upsc_ese", "cds", "nda", "capf_ac", "afcat"}
# (uppsc_pcs also feeds upsc_cse: its sources are the UPSC-level NCERT / Laxmikanth / mock courses; the gs-up chapters stay UPPSC-only)
DEFENCE_SHARE = {"upsc_cse": {"upsc_cse", "uppsc_pcs", "capf_ac"}, "uppsc_pcs": {"uppsc_pcs", "upsc_cse"}, "upsc_ese": {"upsc_ese"},
                 "nda": {"nda", "cds", "afcat", "capf_ac"}, "cds": {"nda", "cds", "afcat", "capf_ac"}, "afcat": {"nda", "cds", "afcat", "capf_ac"}, "capf_ac": {"nda", "cds", "afcat", "capf_ac", "upsc_cse", "uppsc_pcs"}}
RRB = {"rrb_ntpc"}
RRB_ALL = {"rrb_ntpc", "rrb_group_d", "rrb_alp", "rrb_je", "rpf_constable", "rpf_si", "rrb_technician"}
BULK = SSC | DEFENCE | LAW | RRB  # big pools: sketch-based near-duplicate check, keep-everything stem lengths, source explanations cleaned like SSC's
FIG = re.compile(r"\b(figure|diagram|graph|pedigree|picture|image|shown below|as shown|the above|table (below|given)|in the table|following (structure|scheme|curve|plot|table|reaction)|plot)\b", re.I)
SUBJECT_MARGIN = 1.2
GATE_NEW = {"gate_ce", "gate_ee", "gate_me", "gate_da", "gate_in", "gate_bt"}
SELF_TRAIN = {"jee_main", "jee_adv", "neet_pg", "cuet_ug", "ssc_cgl", "ssc_je"} | DEFENCE | LAW | RRB | GATE_NEW  # every question gets a tag: classify, retrain on its own most confident tags, repeat; tag_margin is kept per question
EMBED_MARGIN = 0.1  # low bar (not the 1.15 96%-precision JEE calibration): prioritize volume over strictness per user direction
OFF_SYLLABUS = {  # source-test title patterns that are NOT this exam's syllabus at all, per exam - exclusion only
    "jam_ma": [r"Trigonometric", r"Dimensional Geometry", r"Probability and Statistics", r"Vector Calculus"],
    "jam_en": [r"Algebra", r"Logarithm", r"Business Finance", r"Corporate Finance"],
    "gate_xl": [
        r"IIT\s*JAM", r"CSIR\s*NET", r"CUET\s*PG",
        r"Organometallic", r"Bio\s*Inorganic", r"Bioinorganic",
        r"Solid\s*State", r"Spectroscopy\s*Level", r"(?:Molecular|Physical|NMR|IR)\s*Spectroscopy",
        r"Pericyclic", r"Photochemistry", r"Group\s*Theory", r"Phase\s*diagrams", r"Gibbs\s*Phase\s*Rule",
        r"Chemical\s*-\s*Phase\s*-\s*Ionic", r"Quantum\s*Mechanical\s*Model", r"Atomic\s*Structure\s*&\s*Quantum",
        r"Kinetics\s*-\s*Nuclear\s*-\s*Surface", r"Main\s*Group", r"Mole\s*Concept", r"Mole\s*-\s*Volumetry",
        r"Level\s*-\s*[34]",
    ],
    "gate_bt": [
        r"IIT\s*JAM", r"CSIR\s*NET", r"CUET\s*PG",
        r"Mole\s*Concept", r"Mole\s*-\s*Volumetry", r"Molecular\s*Spectroscopy",
        r"Organometallic", r"Bio\s*Inorganic", r"Bioinorganic",
        r"General\s*Organic\s*Chemistry", r"Level\s*-\s*[34]",
    ],
    "gate_ph": [
        r"IIT\s*JAM\s*Physics", r"CSIR\s*NET\s*Physical\s*Science\s*Mock\s*Test",
    ],
}
NOT_ECON = re.compile(
    r"\b(capital budgeting|internal rate of return|\bIRR\b|net present value|\bNPV\b|profitability index|"
    r"WACC|cost of equity|cost of debt|debenture(s)?|bonus share(s)?|sweat equity|preference share(s)?|"
    r"working capital management|inventory management|operating cycle|cash flow statement|funds flow statement|"
    r"financial leverage|operating leverage|\bEBIT\b|\bEPS\b|Walter('s)? (valuation )?model|Gordon('s)? dividend|"
    r"Modigliani-Miller dividend|surveyor(s)?|loss assessor(s)?|fire sprinkler(s)?|marine insurance|life insurance|"
    r"endowment policy|presidency bank(s)?|bank of hindustan|general bank of india|bank of calcutta|"
    r"cheque endorsement|demand draft|\bATM\b|credit card|debit card|e-banking|passbook|locker\b|\bKYC\b|\bRTGS\b|\bNEFT\b|\bIMPS\b|"
    r"RTI Act|Right to Information|project supervisor|thesis supervisor|dissertation supervisor|questionnaire design|"
    r"Likert scale|\bSPSS\b|\bSTATA\b|Mini Tab|bibliography formatting)\b|a\s*\*\s*b\s*=",
    re.I
)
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
    e = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", lambda m: "\\0" if m[0] == "\x00" else " ", e)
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
    from fetch_web_images import IMG_SITES, target
    if site not in IMG_SITES or "stem_imgs" not in q:
        return None
    rel = lambda p: p.relative_to(REPO / "content").as_posix()
    stem = []
    for i, u in enumerate(q["stem_imgs"]):
        p = target(q["file"], q["n"], f"s{i}", u, site)
        if not p.exists():
            return None
        stem.append(rel(p))
    placed = place(q["stem"], stem)
    opts = []
    for j, (o, us) in enumerate(zip(q["options"], q["opt_imgs"])):
        paths = []
        for i, u in enumerate(us):
            p = target(q["file"], q["n"], "abcde"[j] + (str(i) if i else ""), u, site)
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
    t = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", lambda m: "\\0" if m[0] == "\x00" else " ", t)  # NUL (C-string questions) shown as the text \0: Postgres cannot store U+0000
    t = re.sub(r"[ \t\xa0]+", " ", t).strip()
    parts = re.split(r"(!\[[^\]]*\]\([^)]*\))", t)
    return "".join(p if i % 2 else re.sub(r"\](?=\()", r"\\]", p) for i, p in enumerate(parts))


def entries(site, exam):
    """Quality-filtered candidates for one site, untagged (tagging happens once in bulk in select())."""
    off = OFF_SYLLABUS.get(exam, [])
    out = []
    for k, q in candidates(site, exam, dedupe=exam not in BULK):
        sp = (lambda t: _clean_text(t).replace("`", "₹")) if exam == "ca_foundation" else _clean_text  # ICAI's font prints the rupee sign as a backtick
        q = dict(q, stem=sp(q["stem"]), options=[sp(o) for o in q["options"]])
        if off and any(re.search(rx, q["title"], re.I) for rx in off):
            continue
        if isinstance(q["key"], list) and not q["key"]:
            continue
        if exam == "clat_pg" and NOT_LAW.search(q["stem"]):
            continue  # English-language items inside the LL.B. subject courses (CLAT PG has no English section)
        if exam == "jam_en" and NOT_ECON.search(q["stem"] + " " + " ".join(q["options"])):
            continue  # Corporate finance, bank clerk operations, qualitative research, and arithmetic puzzles outside JAM EN syllabus
        if exam in DEFENCE and re.search(r"[\u0900-\u097F]", q["stem"] + "".join(q["options"])):
            continue  # Hindi-medium item: the bank is English, Hindi comes from the site's translate switch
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
        elif not all(o.strip() for o in q["options"]) or len(q["stem"]) < (8 if exam in BULK else 20) or (FIG.search(q["stem"]) and "![" not in q["stem"]):  # inline figure = already placed; SSC vocabulary stems are short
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
    if exam in LAW:  # the law PYQs are tagged by tools/law_tag.py from this very bank: they are not training data for it
        return gold
    srcs = [exam] + (["jee_main"] if exam == "jee_adv" else [])  # same physics/chemistry/maths chapters
    for f in sorted(f for e in srcs for f in ((REPO / "content/pyq" / e).glob("*.json") if (REPO / "content/pyq" / e).exists() else [])):
        for q in json.loads(f.read_text())["questions"]:
            if q.get("subject") and q.get("chapter") and q.get("subtopic") and "unsorted" not in q["chapter"] and len(re.sub(r"!\[[^\]]*\]\([^)]*\)", "", q.get("stem", "")).strip()) > 25:
                gold.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), q["subject"], q["chapter"], q["subtopic"]))
    return gold


# SSC: the sources hold ~150k keyed questions; the owner wants 10-15k per exam. Per-subject budgets of the pool (a question counts for every SSC exam whose syllabus has
# its chapter): the "ssc_cgl" pool gives CGL ~14.5k, CHSL ~13.5k, CPO ~12.8k, GD / MTS ~12.6k; JE = the shared reasoning + GA (~6k) + the engineering budget below (~8k).
SUBJECT_BUDGET = {"ssc_cgl": {"ssc-rea": 3300, "ssc-qa": 3500, "ssc-eng": 3300, "ssc-gs": 2700, "ssc-cs": 1400, "ssc-stat": 800, "ssc-fin": 1200},
                  "ssc_je": {"ssc-ce": 2700, "ssc-ee": 2700, "ssc-me": 2700}}
# chapters the sources hold few questions of (trigonometry, heights & distances): take every usable one instead of a balanced share
TAKE_ALL = {"ssc-qa/trigonometry", "ssc-qa/heights-and-distances"}
GROW = {"ssc-cs", "ssc-stat", "ssc-fin"}  # (+ TAKE_ALL chapters): the owner asked to top up only the thin groups; every other subject keeps its published set


def _qid(exam, site, k):
    f, n = k.split("#")
    return f"{site}-{exam}-{f}-q{int(n):02d}"


def _prev_ids(exam):
    """Ids already in content/bank (published on the site): question ids are permanent, so a rebuild may add questions but never drops or replaces one of these."""
    import os, subprocess
    ref = os.environ.get("SSC_PREV_REF", "HEAD")  # the committed (= published) state, NOT the working tree: an earlier rebuild may already have dropped questions there
    ids = {}  # id -> its published "subject/chapter/subtopic" (kept as is: a new classifier run must not move a live question to another chapter / exam)
    files = subprocess.run(["git", "ls-files", "content/bank"], cwd=REPO, capture_output=True, text=True).stdout.split()
    for f in files:
        if re.fullmatch(rf"content/bank/web_[a-z]+/{exam}_[a-z]+\.json", f):
            doc = json.loads(subprocess.run(["git", "show", f"{ref}:{f}"], cwd=REPO, capture_output=True, text=True).stdout)
            ids.update({q["id"]: f"{q['subject']}/{q['chapter']}/{q['subtopic']}" for q in doc["questions"]})
    return ids


# a stem that names the exam and a year ("[SSC CGL 2017]", "(CHSL 2019 Tier-I)") is a past-year question: PYQs are a separate task, so they stay out of the bank
PYQ_MARK = re.compile(r"[\[(]\s*(?:SSC|CGL|CHSL|CPO|MTS|GD|JE|UPSC|RRB|IBPS|SBI|RBI|CDS|NDA|CAPF|LIC|NABARD|DP|CRPF|SI|ASI)\b[^\])]{0,60}?\b(?:19|20)\d\d\b[^\])]*[\])]"
                      r"|\b(?:SSC|CGL|CHSL|CPO|MTS)\b[^.\n?]{0,25}\b(?:19|20)\d\d\b", re.I)


_DEVA = re.compile(r"[ऀ-ॿ]")  # Hindi text: the bank is English
# a question that needs a passage / a numbered blank the source page does not carry (EduRev puts it only in the first question of a set)
_NEEDS_PASSAGE = re.compile(r"\b(the|this|above|given|following|below) (passage|paragraph|extract|excerpt|poem|text)\b|according to the (author|writer|passage|paragraph)|"
                            r"\b(blank|gap)\s*(no\.?|number)?\s*\(?\d\)?(?!\d)|\bfill in the blank\s*\(?\d\)?|\bcloze\b", re.I)


_NO_EXPL = re.compile(r"check the correct answer above|no answer description|click here|subscribe to|telegram|whatsapp|join our (?:channel|group)|download (?:the )?pdf", re.I)
_PAGE_JUNK = re.compile(r"add questions|\bedurev\b", re.I)  # scrape artifacts glued into an option / stem ("... Add Questions _ EduRev ...")


def _ssc_sol(e):
    """The source's explanation as published, minus placeholders ("Check the correct answer above"), promo / link lines and non-breaking spaces."""
    if _NO_EXPL.search(e):
        return ""
    e = re.sub(r"\\\((.*?)\\\)", r"$\1$", e.replace("\xa0", " "), flags=re.S)
    return "\n".join(l for l in e.split("\n") if "http" not in l).strip()


def _waterfill(avail, budget):
    """Balanced split of `budget` over keys with `avail` questions each: small chapters give all they have, the rest is shared equally (no chapter starves, none dominates)."""
    quota, left = {}, budget
    for i, (k, a) in enumerate(sorted(avail.items(), key=lambda kv: kv[1])):
        quota[k] = min(a, int(left / (len(avail) - i)))
        left -= quota[k]
    return quota


def _order(items, n, site_of, expl_of, margin_of=lambda x: 9.0):
    """The best n of `items`, an even MIX of the sites: n is split equally over the sites that have items here (a site with fewer gives all it has, the rest is shared by the
    others), and inside a site the best come first: has the source's explanation, classifier-confident, then a stable pseudo-random order."""
    by_site = {}
    for it in items:
        by_site.setdefault(site_of(it), []).append(it)
    key = lambda it: (-(len(expl_of(it)) >= 25), -round(margin_of(it), 1), hashlib.md5((str(site_of(it)) + str(it[1])).encode()).hexdigest())
    quota = _waterfill({s: len(v) for s, v in by_site.items()}, n)
    return [it for s, v in by_site.items() for it in sorted(v, key=key)[:quota[s]]]


def _ssc_preselect(exam, pool, label_of, subject_of, prev=frozenset()):
    """Before any embedding: drop past-year-marked and duplicate items, cap every exact-labelled chapter at ~2x its final quota (best first), and sample the items that still
    need a classifier (broad "subject" labels, unlabelled mocks) so the embedding job stays small. The final per-chapter budget is applied after tagging (_ssc_final)."""
    budget, seen, exact, broad, unk = SUBJECT_BUDGET[exam], set(), {}, {}, []
    nz = lambda s: re.sub(r"\W+", "", s.lower())

    def ident(q):  # the same question whatever the order of its options
        return nz(q["stem"])[:240] + "|" + "|".join(sorted(nz(o)[:60] for o in q["options"]))

    def key_text(q):
        k = q["key"]
        return None if isinstance(k, list) or not q["options"] else nz(q["options"][k])

    # the same question often sits on several sites: keep the copy of the smallest source (so the big ones do not swallow the small ones' share of the mix)
    # (already published ids go first: a new copy of the same question on another site must never replace the published one)
    pool = sorted(pool, key=lambda e: (_qid(exam, e[0], e[1]) not in prev, {"indiabix": 0, "mcqmate": 1, "edurev": 2, "examveda": 3}.get(e[0], 4)))
    answers = {}  # same question in several sources/pages: do they agree on the answer?
    for e in pool:
        if e[2]["options"]:
            answers.setdefault(ident(e[2]), set()).add(key_text(e[2]))
    conflicts = {i for i, a in answers.items() if len(a) > 1}
    drop, keep_prev = collections.Counter(), []
    for e in pool:
        q = e[2]
        why = ("pyq" if PYQ_MARK.search(q["stem"]) else "devanagari" if _DEVA.search(q["stem"] + "".join(q["options"])) else
               "link" if "http" in q["stem"] + "".join(q["options"]) else "page-junk" if _PAGE_JUNK.search(re.sub(r"!\[[^\]]*\]\([^)]*\)", "", q["stem"] + " ".join(q["options"]))) else "no-passage" if _NEEDS_PASSAGE.search(q["stem"]) and len(q["stem"]) < 420 and "![" not in q["stem"] else
               "repeated-option" if len({nz(o) for o in q["options"]}) < len(q["options"]) else "conflicting-key" if ident(q) in conflicts and _qid(exam, e[0], e[1]) not in prev else
               "empty-option" if any(not nz(o) and "![" not in o for o in q["options"]) else None)
        norm = ident(q)
        if _qid(exam, e[0], e[1]) in prev and not why:  # published: always stays (it was kept under the earlier, same rules)
            seen.add(norm)
            keep_prev.append(e)
            continue
        if why or norm in seen or label_of(e[0], e[1]) == "-":
            drop[why or "duplicate"] += 1
            continue
        seen.add(norm)
        lab, subj = label_of(e[0], e[1]), subject_of(e[0], e[1])
        if lab and "/" in lab and lab.split("/")[0] in budget:
            exact.setdefault(tuple(lab.split("/")[:2]), []).append(e)
        elif lab and "/" not in lab and lab in budget:
            broad.setdefault(lab, []).append(e)
        elif not lab:
            unk.append(e)
    keep = []
    expl = lambda e: e[2].get("explanation", "")
    for subj, b in budget.items():
        chapters = {k: v for k, v in exact.items() if k[0] == subj}
        quota = _waterfill({k: len(v) for k, v in chapters.items()}, int(b * 1.1)) if chapters else {}
        for k, v in chapters.items():
            keep += _order(v, len(v) if f"{k[0]}/{k[1]}" in TAKE_ALL else max(2 * quota[k], 60), lambda e: e[0], expl)
        keep += _order(broad.get(subj, []), int(b * 0.6), lambda e: e[0], expl)  # a broad-labelled topic ("Indian History") still needs its chapter from the classifier
    keep += _order(unk, 4000, lambda e: e[0], expl)  # unlabelled mock-test items: subject inferred by the classifier, kept only if it lands in a budgeted subject
    have = {id(e) for e in keep}
    keep += [e for e in keep_prev if id(e) not in have]
    print(f"{exam}: pre-selection dropped {dict(drop)}", file=sys.stderr)
    print(f"{exam}: pre-selection kept {len(keep)} of {len(pool)} (exact-labelled {sum(map(len, exact.values()))}, broad {sum(map(len, broad.values()))}, unlabelled {len(unk)})", file=sys.stderr)
    return keep


def _audit(exam, pool, label_of, folds=5):
    """Cross-fitted check of the source's own labels (EduRev / Examveda topics are sometimes wrong: a biology question filed under reasoning). Every exact-labelled question is
    classified by a model trained on the OTHER folds' labels; a confident disagreement on the subject (margin >= 0.5) or on the chapter (>= 1.0) means the label or the question is
    off-syllabus for this chapter, so it is not published. Returns the keys to drop."""
    ex = [(f"{e[0]}#{e[1]}", e) for e in pool if (label_of(e[0], e[1]) or "").count("/") == 1 or (exam in DEFENCE and label_of(e[0], e[1]) not in (None, "", "-") and "/" not in label_of(e[0], e[1]))]  # defence: subject-only labels too
    if not ex:
        return set()
    text = lambda e: e[2]["stem"] + "\n" + "\n".join(e[2]["options"] or [])
    lab = lambda e: label_of(e[0], e[1]).split("/")
    extra = _cgl_subject_sample() if exam == "ssc_je" else []  # JE: engineering vs the shared reasoning / GA / English / maths
    bad = set()
    for f in range(folds):
        test, train = [x for i, x in enumerate(ex) if i % folds == f], [x for i, x in enumerate(ex) if i % folds != f]
        sg = [(text(e), "all", lab(e)[0], "x") for _, e in train] + [(t, "all", s, "x") for t, s in extra]
        r = embed_classify(exam, [(k, "all", text(e)) for k, e in test], extra_gold=sg, bootstrap=False)
        cg = [(text(e), lab(e)[0], lab(e)[1], _first_sub(*lab(e))) for _, e in train if len(lab(e)) == 2 and _first_sub(*lab(e))]
        c = embed_classify(exam, [(k, lab(e)[0], text(e)) for k, e in test if len(lab(e)) == 2], extra_gold=cg, bootstrap=False)
        for k, e in test:
            s_, c_ = (lab(e) + [None])[:2]
            x, y = r.get(k) or {}, c.get(k) or {}
            ts, tc = (0.4, 0.6) if exam in DEFENCE or exam in LAW else (0.5, 1.0)  # defence pools: stricter (EduRev topic labels of the mock-style courses are looser than SSC's)
            if (x.get("chapter") and x["chapter"] != s_ and x.get("margin", 0) >= ts) or (c_ and y.get("chapter") and y["chapter"] != c_ and y.get("margin", 0) >= tc):
                bad.add(k)
        print(f"{exam}: audit fold {f + 1}/{folds}: {len(bad)} flagged so far", file=sys.stderr)
    return bad


def _ssc_final(exam, tagged, prev=frozenset()):
    """After tagging: per-subject budget, balanced over chapters (water-filling), best questions first."""
    budget, out = SUBJECT_BUDGET[exam], []
    margin = lambda e: e[2].get("_margin", 9.0)
    n0 = len(tagged)
    is_prev = lambda e: _qid(exam, e[0], e[1]) in prev
    tagged = [e for e in tagged if margin(e) >= 0.6 or is_prev(e)]  # the chapter came from the classifier and it was not clearly sure (held-out JEE: < 0.3 about a coin flip, >= 0.8 94% right): not published
    print(f"{exam}: dropped {n0 - len(tagged)} low-confidence classifier tags", file=sys.stderr)
    for subj, b in budget.items():
        by_ch = {}
        for e in tagged:
            if e[3].split("/")[0] == subj:
                by_ch.setdefault(e[3].rsplit("/", 1)[0], []).append(e)
        quota = _waterfill({k: len(v) for k, v in by_ch.items()}, int(b * 1.03))  # ~3% slack for the near-duplicate pass that follows
        for k, v in by_ch.items():
            pub = [e for e in v if is_prev(e)]  # published questions stay, whatever the new quota, and count towards it: new ones only fill the gap
            new = [e for e in v if not is_prev(e)]
            n = len(new) if k in TAKE_ALL else max(0, quota[k] - len(pub)) if subj in GROW else 0
            out += pub + _order(new, n, lambda e: e[0], lambda e: e[2].get("explanation", ""), margin)
    print(f"{exam}: final selection {len(out)} of {len(tagged)} tagged", file=sys.stderr)
    return out


def _cgl_subject_sample(per_file=40, cap=6000):
    """(text, subject) of labelled reasoning / general-awareness / English / maths questions of the ssc_cgl pool, to tell them apart from engineering in the JE mocks."""
    out = []
    for site in ("examveda", "indiabix"):
        f = REPO / "sources/web" / site / "ssc_cgl.labels.json"
        if not f.exists():
            continue
        for stem, lab in json.loads(f.read_text()).items():
            subj = lab.split("/")[0]
            p = REPO / "sources/web" / site / "ssc_cgl" / f"{stem}.json"
            if subj in ("ssc-rea", "ssc-gs", "ssc-eng", "ssc-qa") and p.exists() and len(out) < cap:
                out += [(q["stem"] + "\n" + "\n".join(q.get("options") or []), subj) for q in json.loads(p.read_text())["questions"][:per_file]]
    return out


# TIFR: the Part A test has four equal topics (General aptitude & maths, Physics, Chemistry, Biology), so the bank is split evenly over its four syllabus
# sections (content/taxonomy.json exam_syllabus.tifr), chapters inside a section share it by water-filling. Only items with a worked explanation from the
# source are taken (the owner wants solutions); EasyBiologyClass items (already live) stay as they are.
TIFR_SECTION_BUDGET = 1400
TIFR_MIN_MARGIN = 0.6


_PYQ_YEAR = re.compile(r"\b(?:JEE|NEET|AIEEE|AIPMT|IIT|GATE|JAM|CSIR|AIIMS|CBSE|CET|NET|UPSEE|BITSAT|TIFR)\b[^.\n]{0,30}\b(?:19|20)\d\d\b|[(\[]\s*(?:19|20)\d\d\s*[A-Za-z]?\s*(?:[-–,]\s*\d+\s*[Mm]arks?)?\s*[)\]]|\[\s*[A-Z]{2,}[A-Za-z.\- ]{0,22}[’']?\d{2,4}[A-Za-z ,\-0-9]*\]")


# Law pools: the sources hold far more than a bank needs and are lopsided (the judiciary mocks alone are 44% criminal law). Each pool keeps about LAW_TOTAL questions split by the
# paper's own blueprint: CLAT UG's five areas (120 questions: English 22-26, GK 28-32, Legal 28-32, Logical 22-26, Quant 10-14) and the 13 CLAT PG subjects (marks per subject as
# guided by the Consortium's note and prep guides). A subject with less than its share gives all it has and the rest goes to the others in proportion; inside a subject the chapters
# are filled evenly (_waterfill); inside a chapter the questions of the exam's own courses come first, then those with a source explanation, then the confident tags.
LAW_TOTAL = {"clat": 7000, "clat_pg": 7000}
LAW_WEIGHT = {"clat": {"lw-eng": 20, "lw-gk": 25, "lw-leg": 25, "lw-log": 20, "lw-qt": 10},
              "clat_pg": {"lp-const": 22, "lp-juris": 12, "lp-admin": 6, "lp-contract": 9, "lp-tort": 6, "lp-family": 5, "lp-crim": 12, "lp-prop": 5, "lp-comp": 6, "lp-pil": 6,
                          "lp-tax": 4, "lp-env": 6, "lp-labour": 5}}
NOT_LAW = re.compile(r"(choose|select|pick) the (word|option|correct).{0,60}(similar|opposite) in meaning|\b(synonym|antonym)s?\b|grammatically (correct|incorrect)|spot the error|one[- ]word substitution|idiom", re.I)
LAW_CORE = re.compile(r"CLAT|AILET", re.I)  # courses made for these exams (not the judiciary / AIBE / UGC NET mocks, which only fill the gaps)


def _law_final(exam, tagged):
    by_sub = {}
    for e in tagged:
        by_sub.setdefault(e[3].split("/")[0], []).append(e)
    w, total = LAW_WEIGHT[exam], LAW_TOTAL[exam]
    quota, left, open_ = {}, total, {k for k in by_sub if w.get(k)}
    while open_:  # subjects short of their share give all they have; the rest is shared among the others by weight
        wsum = sum(w[k] for k in open_)
        short = {k for k in open_ if len(by_sub[k]) <= left * w[k] / wsum}
        if not short:
            quota.update({k: int(left * w[k] / wsum) for k in open_})
            break
        for k in short:
            quota[k] = len(by_sub[k])
            left -= len(by_sub[k])
        open_ -= short
    prio = lambda e: (not LAW_CORE.search(f"{e[2].get('label') or ''} {e[2].get('title') or ''}"), not e[2].get("explanation"), -e[2].get("_margin", 0))
    out = []
    for sub, items in by_sub.items():
        chap = {}
        for e in items:
            chap.setdefault(e[3].rsplit("/", 1)[0], []).append(e)
        take = _waterfill({c: len(v) for c, v in chap.items()}, quota.get(sub, 0))
        for c, v in chap.items():
            out += sorted(v, key=prio)[:take.get(c, 0)]
    print(f"{exam}: law blueprint kept {len(out)} of {len(tagged)}: " + ", ".join(f"{k} {sum(1 for e in out if e[3].startswith(k + '/'))}/{len(v)}" for k, v in sorted(by_sub.items())), file=sys.stderr)
    return out


def _gate_xl_final(tagged):
    """GATE XL: restrict to the 27 official syllabus chapters, apply quality gates + Helium audit manifest (if present), and balance chapters."""
    syl_chs = {c for sec in TAX["exam_syllabus"]["gate_xl"]["sections"] for c in sec["chapters"]}
    audit_path = REPO / "tools/papers/data/gate_xl_audit.json"
    audit = json.loads(audit_path.read_text()) if audit_path.exists() else {}
    margin = lambda e: e[2].get("_margin", 9.0)

    def ok(e):
        si, k, q, t = e
        ch = t.rsplit("/", 1)[0]
        if ch not in syl_chs:
            return False
        o = {x.strip().lower() for x in q["options"]}
        if len(q["options"]) < 4 or o <= {"true", "false"}:
            return False
        if len(_IMG_MD.sub("", q["stem"]).strip()) < 25:
            return False
        if _PYQ_YEAR.search(q["stem"] + " " + " ".join(q["options"])):
            return False
        if _dangling(t, q):
            return False
        if si != "ebc" and len(q.get("explanation", "").strip()) < 20 and not audit:
            # Prefer questions with explanations, but allow ebc (which has no explanations)
            pass
        return True

    good = []
    dropped_audit = 0
    retagged_audit = 0
    skipped_unaudited = 0
    for e in tagged:
        si, k, q, t = e
        qid = _qid("gate_xl", si, k)
        if audit:
            if qid not in audit:
                skipped_unaudited += 1
                continue
            act = audit[qid]
            if act.get("action") == "DROP":
                dropped_audit += 1
                continue
            if act.get("action") == "RETAG" and act.get("chapter"):
                new_ch = act["chapter"]
                if new_ch in syl_chs:
                    sub, ch_id = new_ch.split("/")
                    subt = _first_sub(sub, ch_id)
                    if subt:
                        t = f"{sub}/{ch_id}/{subt}"
                        e = (si, k, q, t)
                        retagged_audit += 1
        if ok(e):
            good.append(e)

    print(f"gate_xl: {len(tagged)} -> {len(good)} after quality/syllabus filter (audit dropped={dropped_audit}, retagged={retagged_audit}, unaudited={skipped_unaudited})", file=sys.stderr)

    if audit:
        print(f"gate_xl: keeping all {len(good)} audited questions", file=sys.stderr)
        return good

    # Balance per section: XL0 chem (~800), GA (~350), XL1-XL5 bio (~2000)
    secs = {s["id"]: set(s["chapters"]) for s in TAX["exam_syllabus"]["gate_xl"]["sections"]}
    sec_budget = {"ga": 350, "xl0": 800}
    bio_chs = {c for sid, chs in secs.items() if sid not in ("ga", "xl0") for c in chs}

    out = []
    used_chs = set()
    for sid, b in sec_budget.items():
        by_ch = {}
        for e in good:
            ch = e[3].rsplit("/", 1)[0]
            if ch in secs[sid]:
                by_ch.setdefault(ch, []).append(e)
        used_chs |= set(by_ch)
        quota = _waterfill({k: len(v) for k, v in by_ch.items()}, b)
        for k, v in by_ch.items():
            out += _order(v, quota[k], lambda e: e[0], lambda e: e[2].get("explanation", ""), margin)

    by_ch_bio = {}
    for e in good:
        ch = e[3].rsplit("/", 1)[0]
        if ch in bio_chs and ch not in used_chs:
            by_ch_bio.setdefault(ch, []).append(e)
    quota_bio = _waterfill({k: len(v) for k, v in by_ch_bio.items()}, 2000)
    for k, v in by_ch_bio.items():
        out += _order(v, quota_bio[k], lambda e: e[0], lambda e: e[2].get("explanation", ""), margin)

    print(f"gate_xl: final balanced {len(out)} questions across {len(used_chs) + len(by_ch_bio)} chapters", file=sys.stderr)
    return out


def _tifr_final(tagged):
    secs = {s["id"]: set(s["chapters"]) for s in TAX["exam_syllabus"]["tifr"]["sections"]}
    margin = lambda e: e[2].get("_margin", 0.0)
    import subprocess  # the EasyBiologyClass TIFR questions are live: they keep their published chapter / subtopic and nothing else from that site is added
    pub = subprocess.run(["git", "show", "HEAD:content/bank/web_ebc/tifr.json"], cwd=REPO, capture_output=True, text=True).stdout
    live = {q["id"]: f"{q['subject']}/{q['chapter']}/{q['subtopic']}" for q in json.loads(pub)["questions"]} if pub else {}
    tagged = [(si, k, q, live[_qid("tifr", si, k)] if si == "ebc" else t) for si, k, q, t in tagged if si != "ebc" or _qid("tifr", si, k) in live]

    def ok(e):  # TIFR is four-option MCQ: no numerical-answer items, no True/False, a stem long enough to stand alone, and a worked explanation from the source
        q = e[2]
        if e[0] == "ebc":  # EasyBiologyClass TIFR mocks are already live (ids are permanent)
            return True
        o = {x.strip().lower() for x in q["options"]}
        if q.get("_margin", 0.0) < TIFR_MIN_MARGIN or re.search(r"\b(?:provided|given|above) (?:passage|paragraph|extract)\b", q["stem"]) and len(q["stem"]) < 400:  # chapter the classifier was not sure of (held-out JEE: < 0.3 is a coin flip, >= 0.8 94% right) / a passage the page does not carry
            return False
        if _PYQ_YEAR.search(q["stem"] + " " + " ".join(q["options"])):  # a stem that carries its exam year is a past-year question: PYQs are shown separately
            return False
        return len(q["options"]) >= 4 and not o <= {"true", "false"} and len(_IMG_MD.sub("", q["stem"]).strip()) >= 25 and len(q.get("explanation", "").strip()) >= 40 and not _dangling(e[3], q)

    good = [e for e in tagged if ok(e)]
    print(f"tifr: {len(tagged) - len(good)} dropped (no options / true-false / too short / no explanation / needs a passage)", file=sys.stderr)
    out = []
    for sec, chs in secs.items():
        by_ch = {}
        for e in good:
            ch = e[3].rsplit("/", 1)[0]
            if ch in chs:
                by_ch.setdefault(ch, []).append(e)
        quota = _waterfill({k: len(v) for k, v in by_ch.items()}, TIFR_SECTION_BUDGET)
        for k, v in by_ch.items():
            out += _order(v, quota[k], lambda e: e[0], lambda e: e[2].get("explanation", ""), margin)
        print(f"tifr: {sec}: {sum(map(len, by_ch.values()))} available, {sum(quota.values())} taken over {len(by_ch)} chapters", file=sys.stderr)
    return out


def select(exam):
    curated = {}
    for site, fn in (("edurev", "bank_edurev_jam_bt.py"),):
        if exam == "jam_bt":
            curated = runpy.run_path(str(REPO / "tools/papers" / fn), run_name="curated")["P"]
    pool = []
    sites = [s for s in SITES if (REPO / "sources/web" / s / exam).exists() or (REPO / "sources/web" / s / f"{exam}.include.json").exists()]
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

    prev = _prev_ids(exam) if exam in SSC else {}
    if exam in SSC:  # 150k keyed questions -> a balanced ~2x candidate set before the (CPU-heavy) embedding step
        pool = _ssc_preselect(exam, pool, label_of, subject_of, prev)
    gold = _pyq_gold(exam)
    unk = [e for e in pool if not subject_of(e[0], e[1])]
    # no usable PYQ gold (CAT PYQs are sheet images): the questions whose subject the source states (test title) train the subject inference instead
    known = [] if gold else [(q["stem"] + "\n" + "\n".join(q["options"] or []), subject_of(s, k)) for s, k, q in pool if subject_of(s, k)]
    if exam == "ssc_je":  # JE full mocks mix reasoning / GA questions in with engineering: teach the subject inference what those look like (they live in the ssc_cgl pool)
        known = known + _cgl_subject_sample()
    if unk and (gold or known):  # mixed-subject tests (mock series): infer each question's subject from the PYQs, keep only confident ones
        sg = [(t, "all", sub, "x") for t, sub, _, _ in gold] + [(t, "all", sub, "x") for t, sub in known]
        inf = embed_classify(exam, [(f"{e[0]}#{e[1]}", "all", e[2]["stem"] + "\n" + "\n".join(e[2]["options"] or [])) for e in unk], extra_gold=sg, bootstrap=False)
        for e in unk:
            r = inf.get(f"{e[0]}#{e[1]}")
            if r and r.get("chapter") and (exam not in RRB or r.get("margin", 0) >= 0.4):  # always assigned; Railway requires margin >= 0.4 on subject inference
                inferred[f"{e[0]}#{e[1]}"] = r["chapter"]
    if exam == "ssc_je":  # reasoning / GA / English items of the JE mocks are in the ssc_cgl pool already (their chapters are tagged for ssc_je too): only engineering stays
        pool = [e for e in pool if subject_of(e[0], e[1]) in ("ssc-ce", "ssc-ee", "ssc-me") or _qid(exam, e[0], e[1]) in prev]  # (a published one stays, even if it was mis-filed)
    pool = [e for e in pool if subject_of(e[0], e[1]) and label_of(e[0], e[1]) != "-" and (not repeats_pyq(e[2]) or _qid(exam, e[0], e[1]) in prev)]  # (a published one stays even if a PYQ merged later repeats it)  # label "" = page outside the syllabus: kept, flagged off_syllabus; label "-" = excluded (tools/ssc_labels.py)  # unknown subject / PYQ repeat: not tagged, not published
    print(f"{exam}: {len(pool)} candidates after subject + PYQ filters", file=sys.stderr)
    if exam in BULK:
        flagged = _audit(exam, pool, label_of)
        pool = [e for e in pool if f"{e[0]}#{e[1]}" not in flagged or _qid(exam, e[0], e[1]) in prev]  # (published ones stay)
        print(f"{exam}: audit dropped {len(flagged)} questions whose source label disagrees with their content", file=sys.stderr)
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
    llm = _llm_labels(exam)  # LLM-labelled sample (Haiku, ~80-88% right vs hand-checked): training examples AND final tags for those questions
    for site, k, q in pool:
        ll = llm.get(f"{site}#{k}")
        if ll and f"{site}#{k}" not in seed and _first_sub(*ll.split("/")):
            gold.append((q["stem"] + "\n" + "\n".join(q["options"] or []), *ll.split("/"), _first_sub(*ll.split("/"))))
    topic = _topic_labels(exam)  # the source's own weaker labels (MedMCQA topic_name -> chapter, ~73% right): extra training examples, never final tags
    for site, k, q in pool:
        tl = topic.get(f"{site}#{k}")
        if tl and f"{site}#{k}" not in seed and _first_sub(*tl.split("/")):
            gold.append((q["stem"] + "\n" + "\n".join(q["options"] or []), *tl.split("/"), _first_sub(*tl.split("/"))))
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
    strong = len(gold) >= 500 and exam != "tifr"  # tifr: ~650 PYQs over 40 chapters (plant biology 2, immunology 4, signalling 4) - the thin chapters need the zero-shot bootstrap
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
        ll = llm.get(key)
        if ll and _first_sub(*ll.split("/")):  # LLM-labelled: final (unless hand-checked above)
            tagged.append((site, k, dict(q, _llm=True), f"{ll}/{_first_sub(*ll.split('/'))}"))
            continue
        if lab == "":
            q = dict(q, _off=True)
        if lab and _label_tag(lab, e):
            t = _label_tag(lab, e)
        elif exam in SELF_TRAIN and e and e.get("chapter"):  # always the classifier's best chapter; its margin travels with the question
            t = _full_tag(subject, e["chapter"], e.get("subtopic")) or (f"{subject}/{e['chapter']}/{_first_sub(subject, e['chapter'])}" if _first_sub(subject, e["chapter"]) else None)
            q = dict(q, _margin=e.get("margin", 0))
        elif exam == "jam_en":
            # For JAM EN: keyword rule match is primary and most accurate
            zs_res = zs.tag(q["stem"], q["options"], subject=subject)
            if zs_res.tag and zs_res.confident and zs_res.margin >= 0.2:
                t = zs_res.tag
            elif e and e.get("chapter") and e.get("margin", 0) >= 0.35:
                t = _full_tag(subject, e["chapter"], e.get("subtopic"))
            else:
                t = None
        elif e and e.get("chapter") and e.get("margin", 0) >= EMBED_MARGIN:
            t = _full_tag(subject, e["chapter"], e["subtopic"])
            if exam == "tifr":
                q = dict(q, _margin=e["margin"])
        else:
            t = zs.tag(q["stem"], q["options"], subject=subject).tag
        if (exam == "cat" or exam in DEFENCE) and t and lab not in SUBS:  # chapter is fixed (title label / embedding): subtopic from the keyword rules of that chapter only
            t = _refine_sub(exam, t, q)
        if t and t in SUBS:
            tagged.append((site, k, q, t))

    if exam == "cat":
        n0 = len(tagged)
        tagged = [e for e in tagged if not _dangling(e[3], e[2])]
        print(f"cat: {n0 - len(tagged)} set-child questions dropped (passage/data of their set is not in the scraped test)", file=sys.stderr)
    if exam in SSC:
        tagged = [(si, k, q, prev.get(_qid(exam, si, k), t)) for si, k, q, t in tagged]  # published questions keep their published tag
        tagged = _ssc_final(exam, tagged, prev)
    if exam == "tifr":
        tagged = _tifr_final(tagged)
    if exam == "gate_xl":
        tagged = _gate_xl_final(tagged)
    if exam in LAW:
        tagged = _law_final(exam, tagged)
    if exam in RRB:
        n0 = len(tagged)
        tagged = [
            e for e in tagged
            if len(e[2].get("options") or []) == 4
            and e[2].get("key") in (0, 1, 2, 3)
            and {x.strip().lower() for x in e[2]["options"]} - {"true", "false"}
            and e[2].get("_margin", 0.0) >= 0.35
        ]
        print(f"{exam}: {n0 - len(tagged)} dropped (non-4-option / low tag margin < 0.35)", file=sys.stderr)
    tagged.sort(key=lambda e: (e[1] not in curated or e[0] != "edurev",))  # curated first, stable otherwise
    chosen, per, cap, seen, seen_idx = [], {}, 10 ** 9, [], {}
    by_key, rank = {}, {}
    for e in tagged:  # interleave sites/chapters: rank within (chapter, site)
        ch = e[3].rsplit("/", 1)[0]
        rank[e[:2]] = by_key.setdefault((ch, e[0]), 0)
        by_key[(ch, e[0])] += 1
    order = sorted(tagged, key=lambda e: (_qid(exam, e[0], e[1]) not in prev, not (e[0] == "edurev" and e[1] in curated), rank[e[:2]]))  # published first: they win any near-duplicate tie
    for site, k, q, t in order:
        cur = site == "edurev" and k in curated
        if cur:
            t = curated[k][0]
        ch = t.rsplit("/", 1)[0]
        g = gset(q)
        if len(chosen) >= TARGET[exam] or (per.get(ch, 0) >= cap and not cur):
            continue
        sk = sorted(g, key=lambda x: hashlib.md5(x.encode()).digest())[:4]  # bottom-k sketch: near-identical texts share a gram; avoids the O(n^2) scan (SSC pools are 30k+)
        cand = {i for x in sk for i in seen_idx.get(x, ())} if exam in BULK else range(len(seen))  # the other exams keep the exact full scan: their question ids must not change
        if _qid(exam, site, k) not in prev and any(len(g & seen[i]) / max(1, min(len(g), len(seen[i]))) >= 0.9 for i in cand):  # near-identical copy of a kept question (published ones are never dropped)
            continue
        for x in sk:
            seen_idx.setdefault(x, []).append(len(seen))
        seen.append(g)
        per[ch] = per.get(ch, 0) + 1
        chosen.append((site, k, q, t, curated[k][2] if cur else (_ssc_sol if exam in BULK else (lambda x: x))(clean(q.get("explanation", ""))), not cur))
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
        try:
            _CH_TAGGERS[ch] = Tagger(exam, chapters=[ch])
        except Exception:  # chapter outside this pool's syllabus (a source label pointing at another exam's chapter): keep the tag as is
            return t
    r = _CH_TAGGERS[ch].tag(q["stem"], q["options"], subject=ch.split("/")[0])
    return r.tag if r.tag in SUBS else t


def _seed(exam):
    """Hand-checked seed labels {"<site>#<file>#<n>": "subject/chapter"} (sources/seed/<exam>.json): the classifier's training examples when a source
    has no chapter labels of its own (NEET PG / MedMCQA). Their subject is trusted over any hint, and their tag is final."""
    f = REPO / f"sources/seed/{exam}.json"
    return json.loads(f.read_text()) if f.exists() else {}


def _llm_labels(exam):
    """{"<site>#<file>#<n>": "subject/chapter"} from sources/seed/<exam>.haiku.json (LLM-labelled sample); {} if the exam has none."""
    f = REPO / f"sources/seed/{exam}.haiku.json"
    return json.loads(f.read_text()) if f.exists() else {}


def _topic_labels(exam):
    """{"<site>#<file>#<n>": "subject/chapter"} from sources/seed/<exam>.topic.json (tools/medmcqa_topic_labels.py); {} if the exam has none."""
    f = REPO / f"sources/seed/{exam}.topic.json"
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
    if "/" not in lab:  # subject-only label (tools/ssc_labels.py): the source's topic is broader than our chapters, the classifier picks the chapter
        return None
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


CH_EXAMS = {(s["id"], c["id"]): c.get("exams") or [] for s in TAX["subjects"] for c in s["chapters"]}
_SELECTED = {}


def chapter_exams(exam, tag):
    """SSC: the six exams share most of their syllabus and the sources do not say which exam a question is for, so a question is tagged for exactly
    the SSC exams whose syllabus contains its (tagged) chapter (tools/add_ssc.py: chapter `exams`). Other exams: the exam whose source listed it."""
    s, c, _ = tag.split("/")
    if exam in DEFENCE:  # tools/add_defence.py: the chapter's exams that share this pool's difficulty tier (DEFENCE_SHARE)
        return sorted(e for e in CH_EXAMS[(s, c)] if e in DEFENCE_SHARE[exam]) or [exam]
    if exam in LAW:
        return sorted(e for e in CH_EXAMS[(s, c)] if e in LAW_SHARE[exam]) or [exam]
    if exam in RRB:
        return sorted(e for e in CH_EXAMS[(s, c)] if e in RRB_ALL) or [exam]
    if exam not in SSC:
        return [exam]
    return [e for e in CH_EXAMS[(s, c)] if e.startswith(("ssc_", "rrb_", "rpf_")) or e == "ib_acio"]  # IB ACIO Tier I and Railway exams share the SSC chapters


def write(site, exam):
    qs = []
    if exam not in _SELECTED:  # one tagging run per exam, however many site builders call write()
        _SELECTED[exam] = select(exam)
    for s, k, q, t, sol, auto in _SELECTED[exam]:
        if s != site:
            continue
        sub, c, tt = t.split("/")
        f, n = k.split("#")
        typ = "nat" if not q["options"] else ("msq" if isinstance(q["key"], list) else "mcq")
        d = {"id": f"{site}-{exam}-{f}-q{int(n):02d}", "subject": sub, "chapter": c, "subtopic": tt, "exam_tags": chapter_exams(exam, t),
             "type": typ,
             "stem": q["stem"], "options": q["options"], "answer": q["key"], "solution": sol, "images": q["images"], "reviewed": False,
             "source_url": q["url"], "source_label": f"{SITES[site]} · {q['title']}"}
        if auto:
            d["auto_tag"] = True
        if q.get("_seed"):
            d["tag_checked"] = True  # chapter confirmed by hand (seed labels), not predicted
        if q.get("_llm"):
            d["tag_llm"] = True  # chapter labelled by an LLM from the question text (sources/seed/<exam>.haiku.json), not predicted by the classifier
        if q.get("_off"):
            d["off_syllabus"] = True  # the source page covers a unit NTA dropped from the current syllabus; chapter = nearest
        if "_margin" in q:
            d["tag_margin"] = round(q["_margin"], 3)  # classifier confidence; held-out JEE PYQs: >= 0.8 -> 94% right chapter, < 0.3 -> about half
        qs.append(d)
    if exam in SSC:  # file order = the paywall's "first 2 questions per chapter are free" order and the DB seq: published questions keep their place, new ones go after them
        pos = {i: n for n, i in enumerate(_prev_ids(exam))}  # insertion order of the published files
        qs.sort(key=lambda d: pos.get(d["id"], len(pos)))  # stable: new questions stay in build order
    # SSC pools are 10-20k questions per site: one file per subject (ids stay <site>-<exam>-<test>-qNN, the file split is only for size)
    groups = {f"{exam}_{s.removeprefix('ssc-')}": [q for q in qs if q["subject"] == s] for s in sorted({q["subject"] for q in qs})} if exam in BULK else {exam: qs}
    if exam in DEFENCE or exam in RRB:  # a subject that no longer has questions must not leave its old file behind (duplicate ids, stale unregistered files)
        for old in (REPO / "content/bank" / f"web_{site}").glob(f"{exam}_*.json"):
            if old.stem not in groups:
                old.unlink()
    for name, part in groups.items():
        out = REPO / "content/bank" / f"web_{site}" / f"{name}.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps({"meta": {
            "kind": "web_bank", "source": f"{SITES[site]} practice sets", "source_url": part[0]["source_url"] if part else "",
            "license": f"Questions from {SITES[site]} pages listed for this exam (per-question source_url); answer key and explanation as published there, checked for consistency; excludes PYQs",
            "notes": "auto_tag: chapter/subtopic assigned by tools/ingest/tag.py's Tagger (keyword rules + TF-IDF), best effort."}, "questions": part}, indent=1, ensure_ascii=False))
        print(out.relative_to(REPO), len(part))
    return qs


if __name__ == "__main__":
    import collections
    exam = sys.argv[1]
    ch = select(exam)
    print(exam, len(ch), dict(collections.Counter(c[0] for c in ch)))
    for c, n in sorted(collections.Counter(c[3].rsplit("/", 1)[0] for c in ch).items(), key=lambda x: -x[1]):
        print(f"  {c}: {n}")
