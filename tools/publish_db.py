#!/usr/bin/env python3
"""Publish content/ to Turso (questions, question_solutions, question_exams, papers) + AWS S3 (images).

Git stays the source of truth; run after tools/build_all.py (and `npm run content` in web/ for --dry-run/--verify).
  python3 tools/publish_db.py --dry-run   build rows offline and check against web/public/content/chapters
  python3 tools/publish_db.py --db        upsert only new/changed papers+questions (stable seq), delete removed ones
  python3 tools/publish_db.py --images    upload missing/changed content/img/** to S3
  python3 tools/publish_db.py --verify    read every paper/question back from Turso and compare with local build
No flag = --db --images. Config: env vars or repo-root .env.publish (TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, S3_*).
"""
import json, sys, time, zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import publish_supabase as sb
import turso_http as db

MAX_UPDATES = sb.MAX_UPDATES
DB_CHUNK = 200


def _compact(obj) -> str:
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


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


def db_state():
    """{id: (hash, seq)} of every question row in Turso, using keyset pagination."""
    have, last = {}, None
    while True:
        if last is None:
            rows = db.query("SELECT id, hash, seq FROM questions ORDER BY id LIMIT 10000")
        else:
            rows = db.query("SELECT id, hash, seq FROM questions WHERE id > ? ORDER BY id LIMIT 10000", (last,))
        for r in rows:
            have[r["id"]] = (r["hash"], r["seq"])
        print(f"\rreading hashes {len(have)}", end="", flush=True)
        if len(rows) < 10000:
            break
        last = rows[-1]["id"]
    print()
    return have


def publish_db():
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
    build_id = time.strftime("%Y%m%dT%H%M%S")
    have = db_state()
    papers, questions = sb.build_rows(build_id, {i: v[1] for i, v in have.items()})
    sb.enforce_policy(questions)

    changed = [r for r in questions if (have.get(r["id"]) or (None,))[0] != r["hash"]]
    updates = sum(r["id"] in have for r in changed)
    print(f"{len(changed)} to write: {len(changed) - updates} new, {updates} changed")
    if updates > MAX_UPDATES and "--allow-big-update" not in sys.argv:
        sys.exit(
            f"REFUSING: {updates} existing rows would be rewritten (limit {MAX_UPDATES}). "
            "If intended, rerun with --allow-big-update."
        )

    have_p = {r["file"]: sb.canon(json.loads(r["meta"])) for r in db.query("SELECT file, meta FROM papers ORDER BY file")}
    new_p = [p for p in papers if have_p.get(p["file"]) != sb.canon(p["meta"])]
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
            q_tuples.append(qt)
            if sb_blob is not None:
                sol_tuples.append((r["id"], sb_blob))
            elif r["id"] in have:
                sol_del_ids.append(r["id"])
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
        print(f"\rquestions {min(i + DB_CHUNK, len(changed))}/{len(changed)} changed", end="", flush=True)
    if changed:
        print()

    want_ids = {r["id"] for r in questions}
    stale = sorted(set(have) - want_ids)
    for i in range(0, len(stale), DB_CHUNK):
        chunk = stale[i:i + DB_CHUNK]
        ph = ",".join("?" for _ in chunk)
        db.exec_tx([
            (f"DELETE FROM question_exams WHERE question_id IN ({ph})", chunk),
            (f"DELETE FROM question_solutions WHERE id IN ({ph})", chunk),
            (f"DELETE FROM questions WHERE id IN ({ph})", chunk),
        ])

    want_files = {p["file"] for p in papers}
    stale_p = sorted(set(have_p) - want_files)
    for i in range(0, len(stale_p), DB_CHUNK):
        chunk = stale_p[i:i + DB_CHUNK]
        ph = ",".join("?" for _ in chunk)
        db.exec_tx([(f"DELETE FROM papers WHERE file IN ({ph})", chunk)])

    print(
        f"published {len(papers)} papers, {len(questions)} questions: "
        f"{len(changed)} written, {len(questions) - len(changed)} unchanged, "
        f"{len(stale)} removed (build {build_id})"
    )


def verify_db():
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
    have = db_state()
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
    a = set(sys.argv[1:])
    if "--dry-run" in a:
        papers, questions = sb.build_rows("dry")
        print(f"{len(papers)} papers, {len(questions)} questions, {sum(r['live'] for r in questions)} live")
        bad = sb.compare_shards(sb.shard_docs(questions), "dry-run", {p["file"]: p["meta"] for p in papers})
        sb.free_report(questions)
        sb.enforce_policy(questions)
        sb.publish_images(dry=True)
        sys.exit(1 if bad else 0)
    if "--verify" in a:
        verify_db()
    if not a or "--db" in a:
        publish_db()
    if not a or "--images" in a:
        sb.publish_images()
