#!/usr/bin/env python3
"""Publish content/live/<exam>.json (dates, status, notices) to Supabase `exam_live`. No site deploy needed: the site reads this table at runtime.

Git stays the source of truth. Same config as tools/publish_supabase.py (env vars or repo-root .env.publish; table from supabase/schema.sql).
  python3 tools/publish_exam_live.py --dry-run   validate and list what would be published (no network)
  python3 tools/publish_exam_live.py --db        validate, upsert one row per file, delete rows whose file is gone
  python3 tools/publish_exam_live.py --verify    read the rows back (with SUPABASE_ANON_KEY if set, i.e. the public path) and compare with the files
No flag = --db.
"""
import json, sys, time
from pathlib import Path

import exams_validate
from publish_supabase import fetch_all, load_env, need, rest

LIVE = Path(__file__).resolve().parent.parent / "content" / "live"


def local():
    exams_validate.main()  # refuses to publish an invalid overlay: the site trusts these dates
    return {f.stem: json.loads(f.read_text()) for f in sorted(LIVE.glob("*.json"))}


def publish_db(docs):
    key = need("SUPABASE_SERVICE_KEY")[0]
    now = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    rest("POST", "exam_live?on_conflict=exam", key, [{"exam": e, "doc": d, "updated_at": now} for e, d in docs.items()], "resolution=merge-duplicates,return=minimal")
    gone = [r["exam"] for r in fetch_all("exam_live?select=exam&order=exam", key) if r["exam"] not in docs]
    for e in gone:
        rest("DELETE", f"exam_live?exam=eq.{e}", key)
    print(f"published {len(docs)} live overlays" + (f", removed {len(gone)} ({', '.join(gone)})" if gone else ""))


def verify(docs):
    import os
    key = os.environ.get("SUPABASE_ANON_KEY") or need("SUPABASE_SERVICE_KEY")[0]
    got = {r["exam"]: r["doc"] for r in fetch_all("exam_live?select=exam,doc&order=exam", key)}
    problems = [f"{e}: {'missing in Supabase' if e not in got else 'differs from the file'}" for e, d in docs.items() if got.get(e) != d]
    problems += [f"{e}: in Supabase but no file" for e in got if e not in docs]
    print("\n".join(problems) or f"verify ok: {len(docs)} overlays match ({'public key' if os.environ.get('SUPABASE_ANON_KEY') else 'service key'})")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    load_env()
    a = set(sys.argv[1:])
    docs = local()
    if "--dry-run" in a:
        for e, d in docs.items():
            print(f"{e}: {d['cycle']} · {len(d['events'])} events · {len(d.get('notices') or [])} notices · verified {d['verified_at']}")
    elif "--verify" in a:
        verify(docs)
    else:
        publish_db(docs)
