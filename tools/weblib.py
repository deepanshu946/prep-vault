"""Web question-bank sources (sources/web/<site>/<exam>/*.json, written by tools/scrape_*.py) -> content/bank/web_<site>/<exam>.json.

A builder lists PICKS {"<file>#<n>": (tag, answer, solution[, extra])}: answer is OUR solve (MCQ index / MSQ list);
build() asserts it equals the site's key, so only items where both agree are published. Items that repeat a PYQ
(tools/check_pyq_overlap.py) or another bank item are refused. exam_tags = the exam the site lists the question for.

`python3 tools/weblib.py <site> <exam> [from] [count]` prints unpicked candidates for curation.
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
from check_pyq_overlap import corpus, grams, words  # noqa: E402

PYQ_PAGE = re.compile(r"previous year|past year|\bpyq\b|question paper|past paper|\b20[012]\d\b.*(paper|solved)", re.I)
SITES = {"edurev": "EduRev", "ebc": "EasyBiologyClass", "studiestoday": "StudiesToday", "medmcqa": "MedMCQA", "examveda": "Examveda", "indiabix": "IndiaBIX",
         "mcqmate": "MCQMate", "anantam": "Anantam IAS", "iasbaba": "IASbaba", "superkalam": "SuperKalam", "cracku": "Cracku", "testbook": "Testbook", "adda247": "Adda247", "smartkeeda": "Smartkeeda", "icai": "ICAI", "chemcontent": "ChemContent"}


_TITA = [re.compile(p, re.I) for p in (r"(?:correct\s+)?answer\s*(?:is|=|:)\s*:?\s*(-?\d+(?:\.\d+)?)", r"(-?\d+(?:\.\d+)?)\s+is\s+the\s+(?:correct\s+)?answer")]


def _tita_from_expl(expl):
    """Numeric key from the END of a source explanation ("The answer is 26", "1432 is the correct answer."); anything not that explicit -> None (item dropped)."""
    tail = re.sub(r"[\s\xa0]+", " ", expl).strip()[-80:]
    for rx in _TITA:
        m = [m for m in rx.finditer(tail) if re.fullmatch(r"[\s.,;!]*", tail[m.end():])]
        if m:
            v = float(m[-1][1])
            return int(v) if v == int(v) else v
    return None


def files(site, exam):
    """The exam's own source files plus any listed in sources/web/<site>/<exam>.include.json (paths relative to sources/web/<site>/): an exam
    whose syllabus is covered by other exams' scrapes (tifr: JEE / NEET / JAM / CAT) reuses those files instead of copying them."""
    d = REPO / "sources/web" / site
    inc = d / f"{exam}.include.json"
    return sorted((d / exam).glob("*.json")) + ([d / p for p in json.loads(inc.read_text())] if inc.exists() else [])


def raw(site, exam):
    out = {}
    for f in files(site, exam):
        if f.name.startswith("_"):  # scraper bookkeeping (_seen*.json), not question files
            continue
        d = json.loads(f.read_text())
        if PYQ_PAGE.search(d["title"] + " " + (d.get("course") or "")):  # the source itself tags this page as a past paper
            continue
        for q in d["questions"]:
            q = dict(q, file=f.stem, url=d["url"], title=d["title"], label=d.get("course") or d.get("label"))
            if not q.get("options"):  # NAT: options is empty, the answer is a number/range, not an index
                nat = q.get("nat_answer")
                if nat is None and exam == "cat":  # CAT TITA: the source states the key as the last sentence of its explanation
                    nat = _tita_from_expl(q.get("explanation", ""))
                q["key"] = {"min": q["nat_range"][0], "max": q["nat_range"][1]} if q.get("nat_range") else nat
                out[f"{f.stem}#{q['n']}"] = q
                continue
            sa = q.get("site_answer")
            if isinstance(sa, str):  # EBC gives the answer text
                m = [i for i, o in enumerate(q["options"]) if o.strip() == sa.strip()]
                sa = m[:1] if m else None
            q["key"] = sa if sa is None else (sa[0] if len(sa) == 1 else sorted(sa))
            out[f"{f.stem}#{q['n']}"] = q
    return out


def gset(q):
    return grams(words(q["stem"] + " " + " ".join(q.get("options") or [])))


def candidates(site, exam, dedupe=True):
    """Unique, non-PYQ, keyed items with 4 options, in file order. dedupe=False: no stem-only filter (SSC: tools/webbank.py compares stem AND options, published ids first)."""
    seen = set()
    for k, q in raw(site, exam).items():
        norm = re.sub(r"\W+", "", q["stem"].lower())
        if q["key"] is None or (q["options"] and len(q["options"]) < 2) or not q["stem"] or (dedupe and norm in seen):
            continue
        seen.add(norm)
        yield k, q


def build(site, exam, picks, fixes=None):
    fixes = fixes or {}
    pool, pyq, qs, seen = raw(site, exam), corpus(), [], set()
    syl = {c for sec in json.loads((REPO / "content/taxonomy.json").read_text())["exam_syllabus"][exam]["sections"] for c in sec["chapters"]}
    for k, row in picks.items():
        tag, ans, sol = row[:3]
        extra = dict(row[3]) if len(row) > 3 else {}
        q = pool[k]
        stem, opts = extra.pop("stem", q["stem"]), extra.pop("options", q["options"])
        assert ans == q["key"], f"{k}: our answer {ans} != site key {q['key']}"
        g = grams(words(stem + " " + " ".join(opts)))
        assert not (len(g) >= 4 and len(g & pyq) / len(g) >= 0.5), f"{k} repeats a PYQ"
        norm = re.sub(r"\W+", "", stem.lower())
        assert norm not in seen, f"{k} duplicate stem"
        seen.add(norm)
        s, c, t = tag.split("/")
        assert f"{s}/{c}" in syl, f"{k}: {s}/{c} is not in the {exam} syllabus sections"
        f, n = k.split("#")
        qs.append({"id": f"{site}-{exam}-{f}-q{int(n):02d}", "subject": s, "chapter": c, "subtopic": t, "exam_tags": [exam],
                   "type": "msq" if isinstance(ans, list) else "mcq", "stem": stem, "options": opts, "answer": ans,
                   "solution": sol, "images": extra.pop("images", []), "reviewed": False,
                   "source_url": q["url"], "source_label": f"{SITES[site]} · {q['title']}", **extra})
    doc = {"meta": {"kind": "web_bank", "source": f"{SITES[site]} practice questions for {exam}",
                    "source_url": sorted({q['source_url'] for q in qs})[0] if qs else "",
                    "license": f"Questions from {SITES[site]} pages that list them for this exam (per-question source_url); answers independently re-solved; solutions original",
                    "notes": "Only items whose site key matches our own solve are published."}, "questions": qs}
    out = REPO / "content/bank" / f"web_{site}" / f"{exam}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
    print(out, len(qs))


if __name__ == "__main__":
    site, exam = sys.argv[1], sys.argv[2]
    start, count = (int(sys.argv[3]) if len(sys.argv) > 3 else 0), (int(sys.argv[4]) if len(sys.argv) > 4 else 40)
    items = list(candidates(site, exam))
    print(f"# {len(items)} candidates")
    for k, q in items[start:start + count]:
        key = q["key"]
        ks = "".join("ABCDE"[i] for i in key) if isinstance(key, list) else "ABCDE"[key]
        print(f"[{k}] KEY={ks} {q['stem']}" + (f"  IMG={q['images']}" if q["images"] else ""))
        for i, o in enumerate(q["options"]):
            print(f"   {'ABCDE'[i]}. {o}")
