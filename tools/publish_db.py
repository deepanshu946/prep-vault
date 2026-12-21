#!/usr/bin/env python3
"""Publish content/ to Turso (questions, question_solutions, question_exams, papers) + AWS S3 (images).

Git stays the source of truth; run after tools/build_all.py (and `npm run content` in web/ for --dry-run/--verify).
  python3 tools/publish_db.py --dry-run   build rows offline and check against web/public/content/chapters
  python3 tools/publish_db.py --plan      estimate exact per-table Turso writes (offline via cache, or vs DB with --only)
  python3 tools/publish_db.py --db        upsert only new/changed papers+questions (stable seq), delete removed ones
  python3 tools/publish_db.py --only PFX  scope reads/writes/deletes to file prefixes (e.g. --only pyq/gate_)
  python3 tools/publish_db.py --no-cache  ignore .turso_publish_cache.json and query Turso directly
  python3 tools/publish_db.py --images    upload missing/changed content/img/** to S3
  python3 tools/publish_db.py --verify    read every paper/question back from Turso and compare with local build
No flag = --db --images. Config: env vars or repo-root .env.publish (TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, S3_*).
"""
import hashlib, json, sys, time, zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import publish_supabase as sb
import turso_http as db

MAX_UPDATES = sb.MAX_UPDATES
DB_CHUNK = 200
CACHE_PATH = sb.REPO / ".turso_publish_cache.json"


def _compact(obj) -> str:
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


def row_hashes(r):
    """Return (sol_hash, exam_hash) for granular per-table diffing."""
    doc = r["doc"]
    sol = doc.get("solution")
    sol_hash = hashlib.md5(sb.canon(sol).encode()).hexdigest() if sol is not None else ""
    kind = "pyq" if r["file"].startswith("pyq/") else "bank"
    exam_payload = [r["live"], r["exams"], r["subject"], r["chapter"], kind, r["seq"]]
    exam_hash = hashlib.md5(sb.canon(exam_payload).encode()).hexdigest()
    return sol_hash, exam_hash


def load_cache(use_cache=True):
    if not use_cache or not CACHE_PATH.exists():
        return {}
    try:
        data = json.loads(CACHE_PATH.read_text())
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_cache(cache):
    CACHE_PATH.write_text(_compact(cache))


def parse_only_args(argv):
    prefixes = []
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--only" and i + 1 < len(argv):
            prefixes.append(argv[i + 1])
            i += 2
        elif a.startswith("--only="):
            prefixes.append(a.split("=", 1)[1])
            i += 1
        else:
            i += 1
    return [p for p in prefixes if p]


def matches_only(file_path, prefixes):
    return not prefixes or any(file_path.startswith(p) for p in prefixes)


def _like_clause(prefixes, col="file"):
    if not prefixes:
        return "", ()
    conds = " OR ".join(f"{col} LIKE ?" for _ in prefixes)
    return f"({conds})", tuple(f"{p}%" for p in prefixes)


def split_row(r):
    """Split a build_rows() question dict into (questions tuple, compressed solution blob | None, question_exams tuples)."""
    doc = r["doc"]
    sol = doc.get("solution")
    list_doc_obj = {k: v for k, v in doc.items() if k != "solution"}
    list_doc_json = _compact(list_doc_obj)
    sol_blob = zlib.compress(_compact(sol).encode("utf-8"), 6) if sol is not None else None
    subtopic = doc.get("subtopic") or ""
    kind = "pyq" if r["file"].startswith("pyq/") else "bank"
    exams_json = _compact(r["exams"])
    q_tuple = (
        r["id"], r["file"], r["seq"], r["subject"], r["chapter"], subtopic,
        kind, exams_json, 1 if r["live"] else 0,
        1 if r["free"] else 0, 1 if r["free_mock"] else 0,
        list_doc_json, r["hash"],
    )
    exam_tuples = (
        [(e, r["subject"], r["chapter"], kind, r["seq"], r["id"]) for e in r["exams"]]
        if r["live"] else []
    )
    return q_tuple, sol_blob, exam_tuples


def _multi_insert_sql(prefix: str, n_rows: int, n_cols: int, suffix: str = "") -> str:
    ph = "(" + ",".join("?" for _ in range(n_cols)) + ")"
    values = ",".join(ph for _ in range(n_rows))
    return f"{prefix} VALUES {values} {suffix}".strip()


def db_state(prefixes=()):
    """{id: (hash, seq)} of question rows in Turso (scoped by `prefixes` if non-empty), plus global max_seq."""
    have, last = {}, None
    where_like, like_args = _like_clause(prefixes)
    max_seq = -1
    if prefixes:
        row = db.query("SELECT COALESCE(MAX(seq), -1) AS m FROM questions")[0]
        max_seq = int(row["m"])
    while True:
        clauses = []
        args = []
        if where_like:
            clauses.append(where_like)
            args.extend(like_args)
        if last is not None:
            clauses.append("id > ?")
            args.append(last)
        where_sql = ("WHERE " + " AND ".join(clauses)) if clauses else ""
        rows = db.query(f"SELECT id, hash, seq FROM questions {where_sql} ORDER BY id LIMIT 10000", tuple(args))
        for r in rows:
            have[r["id"]] = (r["hash"], r["seq"])
            if r["seq"] > max_seq:
                max_seq = r["seq"]
        print(f"\rreading hashes {len(have)}", end="", flush=True)
        if len(rows) < 10000:
            break
        last = rows[-1]["id"]
    print()
    return have, max_seq


def compute_delta(questions, have, cache):
    """Return (changed_rows, delta_flags_by_id, stale_ids) where delta_flags_by_id[qid] = (sol_changed, exam_changed)."""
    changed = []
    delta = {}
    for r in questions:
        qid = r["id"]
        prev_have = have.get(qid)
        if prev_have is not None and prev_have[0] == r["hash"]:
            continue
        sol_h, exam_h = row_hashes(r)
        r["_sol_hash"] = sol_h
        r["_exam_hash"] = exam_h
        is_new = prev_have is None
        c_entry = cache.get(qid) if isinstance(cache, dict) else None
        # Only trust cached sub-hashes when the cached row hash matches what is currently in the DB
        cache_valid = (not is_new) and c_entry and c_entry.get("hash") == prev_have[0]
        sol_changed = is_new or (not cache_valid) or c_entry.get("sol_hash") != sol_h
        exam_changed = is_new or (not cache_valid) or c_entry.get("exam_hash") != exam_h
        changed.append(r)
        delta[qid] = (sol_changed, exam_changed)
    want_ids = {r["id"] for r in questions}
    stale = sorted(set(have) - want_ids)
    return changed, delta, stale


def estimate_writes(papers_changed, changed, delta, stale, stale_p, have):
    """Exact Turso row-write count breakdown by table."""
    q_writes = len(changed)
    sol_writes = sum(
        1 for r in changed
        if delta[r["id"]][0] and (r["doc"].get("solution") is not None or r["id"] in have)
    )
    exam_dels = sum(1 for r in changed if delta[r["id"]][1] and r["id"] in have)
    exam_ins = sum(len(r["exams"]) for r in changed if delta[r["id"]][1] and r["live"])
    stale_q_dels = len(stale) * 3  # questions + question_solutions + question_exams
    return {
        "papers": len(papers_changed) + len(stale_p),
        "questions": q_writes,
        "question_solutions": sol_writes,
        "question_exams": exam_dels + exam_ins,
        "deletes": stale_q_dels + len(stale_p),
        "total": len(papers_changed) + q_writes + sol_writes + exam_dels + exam_ins + stale_q_dels + len(stale_p),
    }


def plan_writes(prefixes=(), use_cache=True):
    """Offline write estimator using .turso_publish_cache.json (zero Turso reads)."""
    cache = load_cache(use_cache)
    have = {qid: (v["hash"], v["seq"]) for qid, v in cache.items()}
    papers, questions = sb.build_rows("plan", {i: v[1] for i, v in have.items()})
    if prefixes:
        papers = [p for p in papers if matches_only(p["file"], prefixes)]
        questions = [r for r in questions if matches_only(r["file"], prefixes)]
        # Without DB file paths in cache, only estimate updates/inserts for matching files
        have_scoped = {r["id"]: have[r["id"]] for r in questions if r["id"] in have}
    else:
        have_scoped = have
    changed, delta, stale = compute_delta(questions, have_scoped, cache)
    est = estimate_writes(papers if not cache else [], changed, delta, stale, [], have_scoped)
    print(
        f"[plan{' ' + ','.join(prefixes) if prefixes else ''}] "
        f"{len(questions)} questions ({len(changed)} changed, {len(stale)} stale) -> "
        f"est writes: total={est['total']} (q={est['questions']}, sol={est['question_solutions']}, "
        f"exam_links={est['question_exams']}, del={est['deletes']})"
    )
    return est


def publish_db(prefixes=(), use_cache=True):
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
    build_id = time.strftime("%Y%m%dT%H%M%S")
    have, max_seq = db_state(prefixes)
    seq_map = {i: v[1] for i, v in have.items()}
    if max_seq >= 0:
        seq_map["__max_seq__"] = max_seq
    papers, questions = sb.build_rows(build_id, seq_map)
    sb.enforce_policy(questions)
    if prefixes:
        papers = [p for p in papers if matches_only(p["file"], prefixes)]
        questions = [r for r in questions if matches_only(r["file"], prefixes)]

    cache = load_cache(use_cache)
    changed, delta, stale = compute_delta(questions, have, cache)
    updates = sum(r["id"] in have for r in changed)
    print(f"{len(changed)} to write: {len(changed) - updates} new, {updates} changed" + (f" (scoped: {', '.join(prefixes)})" if prefixes else ""))
    if updates > MAX_UPDATES and "--allow-big-update" not in sys.argv:
        sys.exit(
            f"REFUSING: {updates} existing rows would be rewritten (limit {MAX_UPDATES}). "
            "If intended, rerun with --allow-big-update."
        )

    where_like, like_args = _like_clause(prefixes)
    p_sql = f"SELECT file, meta FROM papers {'WHERE ' + where_like if where_like else ''} ORDER BY file"
    have_p = {r["file"]: sb.canon(json.loads(r["meta"])) for r in db.query(p_sql, like_args)}
    new_p = [p for p in papers if have_p.get(p["file"]) != sb.canon(p["meta"])]
    stale_p = sorted(set(have_p) - {p["file"] for p in papers})
    est = estimate_writes(new_p, changed, delta, stale, stale_p, have)
    print(
        f"write plan: total={est['total']} (papers={est['papers']}, q={est['questions']}, "
        f"sol={est['question_solutions']}, exam_links={est['question_exams']}, del={est['deletes']})"
    )

    for i in range(0, len(new_p), DB_CHUNK):
        chunk = new_p[i:i + DB_CHUNK]
        sql = _multi_insert_sql(
            "INSERT INTO papers (file, meta, build)", len(chunk), 3,
            "ON CONFLICT(file) DO UPDATE SET meta=excluded.meta, build=excluded.build",
        )
        args = [v for p in chunk for v in (p["file"], _compact(p["meta"]), p["build"])]
        db.exec_tx([(sql, args)])
    if new_p:
        print(f"papers: {len(new_p)} written")

    for i in range(0, len(changed), DB_CHUNK):
        chunk = changed[i:i + DB_CHUNK]
        stmts = []
        q_tuples, sol_tuples, sol_del_ids, exam_tuples, upd_ids = [], [], [], [], []
        for r in chunk:
            qt, sb_blob, ets = split_row(r)
            sol_changed, exam_changed = delta[r["id"]]
            q_tuples.append(qt)
            if sol_changed:
                if sb_blob is not None:
                    sol_tuples.append((r["id"], sb_blob))
                elif r["id"] in have:
                    sol_del_ids.append(r["id"])
            if exam_changed:
                if r["id"] in have:
                    upd_ids.append(r["id"])
                exam_tuples.extend(ets)

        q_sql = _multi_insert_sql(
            "INSERT INTO questions (id,file,seq,subject,chapter,subtopic,kind,exams,live,free,free_mock,list_doc,hash)",
            len(q_tuples), 13,
            "ON CONFLICT(id) DO UPDATE SET "
            "file=excluded.file, seq=excluded.seq, subject=excluded.subject, chapter=excluded.chapter, "
            "subtopic=excluded.subtopic, kind=excluded.kind, exams=excluded.exams, live=excluded.live, "
            "free=excluded.free, free_mock=excluded.free_mock, list_doc=excluded.list_doc, hash=excluded.hash",
        )
        stmts.append((q_sql, [v for t in q_tuples for v in t]))

        if sol_tuples:
            s_sql = _multi_insert_sql(
                "INSERT INTO question_solutions (id, solution)",
                len(sol_tuples), 2,
                "ON CONFLICT(id) DO UPDATE SET solution=excluded.solution",
            )
            stmts.append((s_sql, [v for t in sol_tuples for v in t]))

        if sol_del_ids:
            ph = ",".join("?" for _ in sol_del_ids)
            stmts.append((f"DELETE FROM question_solutions WHERE id IN ({ph})", sol_del_ids))

        if upd_ids:
            ph = ",".join("?" for _ in upd_ids)
            stmts.append((f"DELETE FROM question_exams WHERE question_id IN ({ph})", upd_ids))

        for j in range(0, len(exam_tuples), 500):
            ec = exam_tuples[j:j + 500]
            e_sql = _multi_insert_sql(
                "INSERT OR IGNORE INTO question_exams (exam,subject,chapter,kind,seq,question_id)",
                len(ec), 6,
            )
            stmts.append((e_sql, [v for t in ec for v in t]))

        db.exec_tx(stmts)
        for r in chunk:
            cache[r["id"]] = {
                "hash": r["hash"],
                "sol_hash": r.get("_sol_hash") if "_sol_hash" in r else row_hashes(r)[0],
                "exam_hash": r.get("_exam_hash") if "_exam_hash" in r else row_hashes(r)[1],
                "seq": r["seq"],
            }
        print(f"\rquestions {min(i + DB_CHUNK, len(changed))}/{len(changed)} changed", end="", flush=True)
    if changed:
        print()

    for i in range(0, len(stale), DB_CHUNK):
        chunk = stale[i:i + DB_CHUNK]
        ph = ",".join("?" for _ in chunk)
        db.exec_tx([
            (f"DELETE FROM question_exams WHERE question_id IN ({ph})", chunk),
            (f"DELETE FROM question_solutions WHERE id IN ({ph})", chunk),
            (f"DELETE FROM questions WHERE id IN ({ph})", chunk),
        ])
        for qid in chunk:
            cache.pop(qid, None)

    for i in range(0, len(stale_p), DB_CHUNK):
        chunk = stale_p[i:i + DB_CHUNK]
        ph = ",".join("?" for _ in chunk)
        db.exec_tx([(f"DELETE FROM papers WHERE file IN ({ph})", chunk)])

    if use_cache:
        # Also ensure unchanged rows from this run are seeded in cache for future delta runs
        for r in questions:
            if r["id"] not in cache:
                sol_h, exam_h = row_hashes(r)
                cache[r["id"]] = {"hash": r["hash"], "sol_hash": sol_h, "exam_hash": exam_h, "seq": r["seq"]}
        save_cache(cache)

    print(
        f"published {len(papers)} papers, {len(questions)} questions: "
        f"{len(changed)} written, {len(questions) - len(changed)} unchanged, "
        f"{len(stale)} removed (build {build_id})"
    )


def verify_db():
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
    have, _ = db_state()
    papers, questions = sb.build_rows("verify", {i: v[1] for i, v in have.items()})
    want_by_id = {r["id"]: r for r in questions}
    want_sol_count = sum(1 for r in questions if r["doc"].get("solution") is not None)
    want_exam_count = sum(len(r["exams"]) for r in questions if r["live"])

    counts = db.query(
        "SELECT "
        "(SELECT COUNT(*) FROM papers) AS n_papers, "
        "(SELECT COUNT(*) FROM questions) AS n_questions, "
        "(SELECT COUNT(*) FROM questions WHERE live = 1) AS n_live, "
        "(SELECT COUNT(*) FROM question_solutions) AS n_solutions, "
        "(SELECT COUNT(*) FROM question_exams) AS n_exams"
    )[0]
    bad = 0
    expected_counts = {
        "n_papers": len(papers),
        "n_questions": len(questions),
        "n_live": sum(1 for r in questions if r["live"]),
        "n_solutions": want_sol_count,
        "n_exams": want_exam_count,
    }
    for k, want_n in expected_counts.items():
        if counts[k] != want_n:
            print(f"[counts] MISMATCH {k}: db={counts[k]} vs local={want_n}")
            bad += 1
    print(f"[counts] papers={counts['n_papers']}, questions={counts['n_questions']}, live={counts['n_live']}, solutions={counts['n_solutions']}, exam_links={counts['n_exams']}")

    # Papers check
    db_papers = {r["file"]: json.loads(r["meta"]) for r in db.query("SELECT file, meta FROM papers ORDER BY file")}
    want_papers = {p["file"]: p["meta"] for p in papers}
    if set(db_papers) != set(want_papers):
        print(f"[papers] key mismatch: db={len(db_papers)} vs local={len(want_papers)}")
        bad += 1
    for f, wm in want_papers.items():
        if sb.canon(db_papers.get(f)) != sb.canon(wm):
            print(f"[papers] META MISMATCH {f}")
            bad += 1
            if bad > 20:
                break

    # Full question-by-question parity check (streams via keyset pagination)
    checked, last = 0, None
    PAGE_SIZE = 2000
    while True:
        sql = (
            "SELECT q.id, q.file, q.seq, q.subject, q.chapter, q.subtopic, q.kind, "
            "q.exams, q.live, q.free, q.free_mock, q.list_doc, s.solution "
            "FROM questions q LEFT JOIN question_solutions s ON s.id = q.id "
            + ("WHERE q.id > ? " if last is not None else "")
            + f"ORDER BY q.id LIMIT {PAGE_SIZE}"
        )
        rows = db.query(sql, (last,) if last is not None else ())
        for r in rows:
            qid = r["id"]
            w = want_by_id.get(qid)
            if not w:
                print(f"[questions] EXTRA in db: {qid}")
                bad += 1
                continue
            doc = json.loads(r["list_doc"])
            if r["solution"] is not None:
                doc["solution"] = json.loads(zlib.decompress(r["solution"]).decode("utf-8"))
            if sb.canon(doc) != sb.canon(w["doc"]):
                print(f"[questions] DOC MISMATCH {qid}")
                bad += 1
            elif (
                r["seq"] != w["seq"]
                or bool(r["free"]) != bool(w["free"])
                or bool(r["free_mock"]) != bool(w["free_mock"])
                or bool(r["live"]) != bool(w["live"])
                or json.loads(r["exams"]) != w["exams"]
            ):
                print(f"[questions] META/FLAG MISMATCH {qid}")
                bad += 1
            checked += 1
        print(f"\rverified {checked}/{len(questions)} questions", end="", flush=True)
        if len(rows) < PAGE_SIZE:
            break
        last = rows[-1]["id"]
    print()

    # Sample index-backed queries
    sample_live = next(r for r in questions if r["live"] and r["exams"])
    s_chap = db.query(
        "SELECT id FROM questions WHERE live = 1 AND subject = ? AND chapter = ? AND seq > -1 ORDER BY seq LIMIT 50",
        (sample_live["subject"], sample_live["chapter"]),
    )
    want_chap = [r["id"] for r in questions if r["live"] and r["subject"] == sample_live["subject"] and r["chapter"] == sample_live["chapter"]][:50]
    if [x["id"] for x in s_chap] != want_chap:
        print("[query] chapter index query mismatch")
        bad += 1

    ex0 = sample_live["exams"][0]
    s_exam = db.query(
        "SELECT q.id FROM question_exams qe JOIN questions q ON q.id = qe.question_id "
        "WHERE qe.exam = ? AND qe.subject = ? AND qe.chapter = ? AND qe.seq > -1 ORDER BY qe.seq LIMIT 50",
        (ex0, sample_live["subject"], sample_live["chapter"]),
    )
    want_exam = [r["id"] for r in questions if r["live"] and r["subject"] == sample_live["subject"] and r["chapter"] == sample_live["chapter"] and ex0 in r["exams"]][:50]
    if [x["id"] for x in s_exam] != want_exam:
        print("[query] question_exams index query mismatch")
        bad += 1

    print(f"[verify] {len(papers)} papers, {checked} questions checked, {bad} mismatches")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    db.load_env()
    prefixes = parse_only_args(sys.argv[1:])
    use_cache = "--no-cache" not in sys.argv
    a = {x for x in sys.argv[1:] if x.startswith("--") and not x.startswith("--only") and x != "--no-cache"}
    if "--dry-run" in a:
        papers, questions = sb.build_rows("dry")
        print(f"{len(papers)} papers, {len(questions)} questions, {sum(r['live'] for r in questions)} live")
        bad = sb.compare_shards(sb.shard_docs(questions), "dry-run", {p["file"]: p["meta"] for p in papers})
        sb.free_report(questions)
        sb.enforce_policy(questions)
        plan_writes(prefixes, use_cache=use_cache)
        sb.publish_images(dry=True)
        sys.exit(1 if bad else 0)
    if "--plan" in a:
        plan_writes(prefixes, use_cache=use_cache)
        sys.exit(0)
    if "--verify" in a:
        verify_db()
    if not a or "--db" in a:
        publish_db(prefixes, use_cache=use_cache)
    if not a or "--images" in a:
        sb.publish_images()
