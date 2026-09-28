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
from weblib import SITES, candidates, gset  # noqa: E402

TARGET = {"jam_bt": 5000, "gate_xl": 5000, "tifr": 5000, "jam_ph": 5000, "jam_cy": 5000, "jam_ma": 5000,
          "jam_ms": 5000, "jam_gg": 5000, "jam_en": 5000, "gate_cs": 5000, "gate_ec": 5000, "gatb": 5000,
          "jee_main": 5000, "jee_adv": 5000}  # no cap: take everything usable
FIG = re.compile(r"\b(figure|diagram|graph|pedigree|picture|image|shown below|as shown|the above|table (below|given)|in the table|following (structure|scheme|curve|plot|table|reaction)|plot)\b", re.I)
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
SUBS = {f"{s['id']}/{c['id']}/{t}" for s in TAX["subjects"] for c in s["chapters"] for t in c["subtopics"]}


def expl_ok(q):
    """The site's explanation often says 'correct answer is Option X': it must match the site key."""
    m = re.search(r"correct (?:answer|option)(?: is| would be)?[:\s]*\(?(?:option\s*)?\(?([A-E])\b", q.get("explanation", ""), re.I)
    return not m or "ABCDE".index(m[1].upper()) == q["key"]


def clean(e):
    e = re.sub(r"\n{2,}", "\n\n", e).strip()
    return e if len(e) <= 1100 else e[:1100].rsplit(".", 1)[0] + "."


def local_imgs(site, q):
    """Downloaded figures of an EduRev question -> (stem image paths, options with option images inlined) or None if any is missing."""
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
    opts = []
    for j, (o, us) in enumerate(zip(q["options"], q["opt_imgs"])):
        parts = [o] if o.strip() else []
        for i, u in enumerate(us):
            p = target(q["file"], q["n"], "abcde"[j] + (str(i) if i else ""), u)
            if not p.exists():
                return None
            parts.append(f"![({'ABCDE'[j]})]({rel(p)})")
        if not parts:
            return None
        opts.append(" ".join(parts))
    return stem, opts


def entries(site, exam):
    """Quality-filtered candidates for one site, untagged (tagging happens once in bulk in select())."""
    off = OFF_SYLLABUS.get(exam, [])
    out = []
    for k, q in candidates(site, exam):
        if off and any(re.search(rx, q["title"], re.I) for rx in off):
            continue
        if isinstance(q["key"], list) and not q["key"]:
            continue
        is_nat = not q["options"]
        if not is_nat and (not 2 <= len(q["options"]) <= 5 or (not isinstance(q["key"], list) and not expl_ok(q))):
            continue
        if q["images"]:  # figure question: needs its downloaded images
            li = local_imgs(site, q)
            if not li:
                continue
            q = dict(q, images=li[0], options=li[1])
        elif not all(o.strip() for o in q["options"]) or len(q["stem"]) < 20 or FIG.search(q["stem"]):
            continue
        out.append((site, k, q))
    return out


def _default_subject(exam):
    """The exam's one dominant subject (all current single-subject JAM/GATE exams have exactly one
    non-'apt' subject); multi-subject exams (jee_main, tifr, jam_bt, gate_xl, gatb, jee_adv) need
    per-item subject inference instead - not yet wired up, add when reached."""
    subs = {c.split("/")[0] for sec in TAX["exam_syllabus"][exam]["sections"] for c in sec["chapters"]} - {"apt"}
    return next(iter(subs)) if len(subs) == 1 else None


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
    default_subject = _default_subject(exam)
    subject_of = lambda site: "bio" if site == "ebc" else default_subject
    items = [(f"{site}#{k}", subject_of(site), q["stem"] + "\n" + "\n".join(q["options"] or []))
             for site, k, q in pool]
    embedded = embed_classify(exam, items) if all(s for _, s, _ in items) else {}
    tagged = []
    for site, k, q in pool:
        key = f"{site}#{k}"
        subject = subject_of(site)
        e = embedded.get(key)
        if e and e.get("chapter") and e.get("margin", 0) >= EMBED_MARGIN:
            t = _full_tag(subject, e["chapter"], e["subtopic"])
        else:
            t = zs.tag(q["stem"], q["options"], subject=subject).tag
        if t and t in SUBS:
            tagged.append((site, k, q, t))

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
        if any(len(g & h) / max(1, min(len(g), len(h))) >= 0.6 for h in seen):
            continue
        seen.append(g)
        per[ch] = per.get(ch, 0) + 1
        chosen.append((site, k, q, t, curated[k][2] if cur else clean(q.get("explanation", "")), not cur))
    return chosen


def _full_tag(subject, chapter, subtopic):
    """subject + bare chapter id (as tag_worker.py returns it) + subtopic -> full 'subject/chapter/subtopic'."""
    t = f"{subject}/{chapter}/{subtopic}"
    return t if t in SUBS else None


def write(site, exam):
    qs = []
    for s, k, q, t, sol, auto in select(exam):
        if s != site:
            continue
        sub, c, tt = t.split("/")
        f, n = k.split("#")
        typ = "nat" if not q["options"] else ("msq" if isinstance(q["key"], list) else "mcq")
        d = {"id": f"{site}-{exam}-{f}-q{int(n):02d}", "subject": sub, "chapter": c, "subtopic": tt, "exam_tags": [exam],
             "type": typ,
             "stem": q["stem"], "options": q["options"], "answer": q["key"], "solution": sol, "images": q["images"], "reviewed": False,
             "source_url": q["url"], "source_label": f"{SITES[site]} · {q['title']}"}
        if auto:
            d["auto_tag"] = True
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
