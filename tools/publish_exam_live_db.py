#!/usr/bin/env python3
"""Publish content/live/<exam>.json (dates, status, notices) to Turso `exam_live`.

Git stays the source of truth.
  python3 tools/publish_exam_live_db.py --dry-run   validate and list overlays
  python3 tools/publish_exam_live_db.py --db        upsert one row per file, delete removed overlays
  python3 tools/publish_exam_live_db.py --verify    read rows back from Turso and compare with files
No flag = --db.
"""
import json, sys, time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import exams_validate
import turso_http as db

LIVE = Path(__file__).resolve().parent.parent / "content" / "live"


def local():
    exams_validate.main()
    return {f.stem: json.loads(f.read_text()) for f in sorted(LIVE.glob("*.json"))}


def publish_db(docs):
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
    now = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    have_rows = db.query("SELECT exam, doc FROM exam_live ORDER BY exam")
    have_docs = {r["exam"]: json.loads(r["doc"]) for r in have_rows}
    changed = [
        (e, d) for e, d in docs.items()
        if e not in have_docs or have_docs[e] != d
    ]
    stmts = [
        (
            "INSERT INTO exam_live (exam, doc, updated_at) VALUES (?, ?, ?) "
            "ON CONFLICT(exam) DO UPDATE SET doc=excluded.doc, updated_at=excluded.updated_at",
            (e, json.dumps(d, ensure_ascii=False, separators=(",", ":")), now),
        )
        for e, d in changed
    ]
    gone = sorted(set(have_docs) - set(docs))
    if gone:
        ph = ",".join("?" for _ in gone)
        stmts.append((f"DELETE FROM exam_live WHERE exam IN ({ph})", gone))
    if stmts:
        db.exec_tx(stmts)
    print(
        f"published {len(changed)}/{len(docs)} changed live overlays"
        + (f", {len(docs) - len(changed)} unchanged" if len(docs) != len(changed) else "")
        + (f", removed {len(gone)} ({', '.join(gone)})" if gone else "")
    )


def verify(docs):
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
    got = {r["exam"]: json.loads(r["doc"]) for r in db.query("SELECT exam, doc FROM exam_live ORDER BY exam")}
    problems = [f"{e}: {'missing in Turso' if e not in got else 'differs from file'}" for e, d in docs.items() if got.get(e) != d]
    problems += [f"{e}: in Turso but no file" for e in got if e not in docs]
    print("\n".join(problems) or f"verify ok: {len(docs)} overlays match")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    db.load_env()
    a = set(sys.argv[1:])
    docs = local()
    if "--dry-run" in a:
        for e, d in docs.items():
            print(f"{e}: {d['cycle']} · {len(d['events'])} events · {len(d.get('notices') or [])} notices · verified {d['verified_at']}")
    elif "--verify" in a:
        verify(docs)
    else:
        publish_db(docs)
