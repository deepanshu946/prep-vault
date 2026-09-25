"""Jobs: one source (file) -> data/ingest/<job>/{raw.json, questions.json, assets/}, with resumable state.

Status per job in data/ingest/state.json: PROCESSING -> EXTRACTED -> CLASSIFIED -> VALIDATED (all auto) | LLM_PENDING | FAILED.
A job whose input sha256 and pipeline/adapter version are unchanged and whose status is final is skipped (use --force).
"""
import hashlib, json, os, re, sys, time
from collections import Counter, defaultdict
from pathlib import Path

from . import PIPELINE_VERSION, record as R
from .adapters import legacy, pick

REPO = Path(__file__).resolve().parent.parent
DATA = Path(os.environ.get("INGEST_DATA", REPO / "data" / "ingest"))
FINAL = {"VALIDATED", "LLM_PENDING"}
sys.path.insert(0, str(REPO / "tools" / "ingest"))


def slug(s):
    """Safe single path component (never trust filenames: no '/', '..', or odd characters)."""
    return re.sub(r"[^a-z0-9]+", "-", str(s).lower()).strip("-")[:80] or "job"


def sha256(path):
    h = hashlib.sha256()
    p = Path(path)
    for f in sorted(p.rglob("*.json")) if p.is_dir() else [p]:
        h.update(f.read_bytes())
    return h.hexdigest()


def _write(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=1))
    tmp.replace(path)  # atomic: a crash never leaves half a file


def load_state():
    f = DATA / "state.json"
    return json.loads(f.read_text()) if f.exists() else {}


def save_state(state):
    _write(DATA / "state.json", state)


# ---------------------------------------------------------------- classification
_taggers, _cache = {}, []


def _legacy():
    if not _cache:
        _cache.extend(legacy.extract({"input": legacy.CONTENT})["records"])
    return _cache


def classify(records, exclude_paper=None):
    """Fill taxonomy for records that have none, with the rule/TF-IDF tagger restricted to the record's exam syllabus.
    Few-shot examples: confirmed tags of the same exam from the legacy content, minus the paper being classified."""
    from tag import TAX, Tagger  # tools/ingest/tag.py (stdlib only)
    for r in records:
        tx = r["taxonomy"]
        exams = [e for e in r["exam_tags"] if e in TAX["exam_syllabus"]]
        if tx["chapter"] or not exams:
            continue
        key = (exams[0], exclude_paper)
        if key not in _taggers:
            t = Tagger(exams[0])
            ex = []
            for q in _legacy():
                if exams[0] in q["exam_tags"] and q["taxonomy"]["method"] == "legacy" and q["taxonomy"]["chapter"] != "jee-unsorted" \
                        and not (exclude_paper and q["exam"] and (q["exam"]["id"], q["exam"]["year"]) == exclude_paper):
                    ex.append((R.text_of(q["stem"]) + " " + " ".join(R.text_of(o["text"]) for o in q["options"]),
                               f"{q['taxonomy']['subject']}/{q['taxonomy']['chapter']}/{q['taxonomy']['topic']}"))
            t.add_examples(ex)
            _taggers[key] = t
        res = _taggers[key].tag(R.text_of(r["stem"]), [R.text_of(o["text"]) for o in r["options"]])
        if res.tag:
            s, c, t = res.tag.split("/")
            tx.update(subject=s, chapter=c, topic=t, method="rule", confidence=res.margin,
                      needs_llm=not res.confident, candidates=[x for x, _ in res.top])
        else:
            tx.update(method=None, needs_llm=True, candidates=[x for x, _ in res.top])


def finish(records, root):
    for r in records:
        R.validate(r, root)
        R.score(r)


# ---------------------------------------------------------------- jobs
def expand(paths):
    """Paths/folders -> job dicts. In a folder, 'x_key.pdf' / 'x-key.pdf' / 'x_answers.pdf' is the key of 'x.pdf'."""
    jobs = []
    for p in map(Path, paths):
        if p.is_dir() and p.resolve() != legacy.CONTENT.resolve():
            files = sorted(f for f in p.rglob("*.pdf"))
            keys = {re.sub(r"[_-](key|answers?|ans|answer[_-]?key)$", "", f.stem, flags=re.I): f for f in files
                    if re.search(r"[_-](key|answers?|ans|answer[_-]?key)$", f.stem, re.I)}
            for f in files:
                if f not in keys.values():
                    jobs.append({"input": str(f), **({"key": str(keys[f.stem])} if f.stem in keys else {})})
        else:
            jobs.append({"input": str(p)})
    return jobs


def run_job(job, state, force=False):
    adapter = pick(job["input"], job.get("adapter"))
    jid = slug(job.get("id") or (f"{job['exam']}-{job.get('paper') or job.get('year')}" if job.get("exam") else Path(job["input"]).stem))
    job["sha256"] = sha256(job["input"])
    st = state.get(jid, {})
    if not force and st.get("status") in FINAL and st.get("sha256") == job["sha256"] and st.get("version") == [PIPELINE_VERSION, adapter.VERSION]:
        return jid, st, True
    out = DATA / jid
    t0 = time.time()
    st = state[jid] = {"input": job["input"], "key": job.get("key"), "sha256": job["sha256"], "version": [PIPELINE_VERSION, adapter.VERSION], "status": "PROCESSING"}
    save_state(state)
    try:
        res = adapter.extract(job, out)
        _write(out / "raw.json", res["raw"])
        st["status"] = "EXTRACTED"
        recs = res["records"]
        classify(recs, (job["exam"], job.get("year")) if job.get("exam") else None)
        st["status"] = "CLASSIFIED"
        finish(recs, out)
        _write(out / "questions.json", recs)
        routes = Counter(r["processing"]["route"] for r in recs)
        st.update(status="LLM_PENDING" if len(recs) - routes["auto"] or res["scanned_pages"] else "VALIDATED",
                  questions=len(recs), routes=dict(routes), scanned_pages=res["scanned_pages"],
                  classify_llm=sum(bool(r["taxonomy"].get("needs_llm")) for r in recs), seconds=round(time.time() - t0, 2), error=None)
    except Exception as e:  # one bad file must not stop a batch
        st.update(status="FAILED", error=f"{type(e).__name__}: {e}", seconds=round(time.time() - t0, 2))
    save_state(state)
    return jid, st, False


def ingest(jobs, force=False, log=print):
    state = load_state()
    tot = Counter()
    for i, job in enumerate(jobs, 1):
        jid, st, skipped = run_job(job, state, force)
        tot[st["status"]] += 1
        for k, v in (st.get("routes") or {}).items():
            tot[k] += v
        tot["questions"] += st.get("questions", 0)
        tot["classify_llm"] += st.get("classify_llm", 0)
        log(f"[{i}/{len(jobs)}] {jid}: {'skipped (done) ' if skipped else ''}{st['status']} "
            f"q={st.get('questions', 0)} routes={st.get('routes', {})} {st.get('seconds', 0)}s {st.get('error') or ''}")
    log(f"\n{len(jobs)} jobs: " + ", ".join(f"{k}={tot[k]}" for k in ("VALIDATED", "LLM_PENDING", "FAILED") if tot[k]))
    log(f"{tot['questions']} questions: auto={tot['auto']} llm_check={tot['llm_check']} llm_rebuild={tot['llm_rebuild']}; "
        f"classification needing LLM: {tot['classify_llm']}")
    return tot


def all_records():
    for f in sorted(DATA.glob("*/questions.json")):
        for r in json.loads(f.read_text()):
            yield f.parent.name, r


def review_queue():
    """data/ingest/llm_queue.jsonl: every non-auto record, lowest confidence first - the input of the LLM verifier."""
    rows = [{"job": j, "id": r["id"], "route": r["processing"]["route"], "confidence": r["processing"]["confidence"],
             "issues": r["validation"]["issues"], "signals": r["processing"]["signals"], "source": r["source"]}
            for j, r in all_records() if r["processing"]["route"] != "auto"]
    rows.sort(key=lambda x: x["confidence"])
    DATA.mkdir(parents=True, exist_ok=True)
    (DATA / "llm_queue.jsonl").write_text("".join(json.dumps(x, ensure_ascii=False) + "\n" for x in rows))
    return rows


def duplicates():
    """Groups of records with the same normalised stem+options (exact) - kept, not deleted: one canonical question,
    several sources. ponytail: exact fingerprint only; add MinHash/embeddings when near-duplicates across coaching sets matter."""
    groups = defaultdict(list)
    for j, r in all_records():
        if len(R.norm_text(R.text_of(r["stem"]))) >= 20:
            groups[r["fingerprint"]["full"]].append(f"{j}:{r['id']}")
    return [g for g in groups.values() if len(g) > 1]
