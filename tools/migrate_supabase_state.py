#!/usr/bin/env python3
"""Idempotently migrate live transactional state (trials, payments, entitlements, utm_daily) from Supabase to Turso.

Safe to run repeatedly (before and right after cutover for zero-loss delta sync):
  python3 tools/migrate_supabase_state.py            # sync Supabase -> Turso
  python3 tools/migrate_supabase_state.py --verify   # verify every Supabase row matches Turso
  python3 tools/migrate_supabase_state.py --backup out.json  # export Turso state tables to JSON
"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import publish_supabase as sb
import turso_http as db

CHUNK = 200


def _sb_rows(table: str, order: str, optional: bool = False):
    key = db.need("SUPABASE_SERVICE_KEY")[0]
    url = db.need("SUPABASE_URL")[0].rstrip("/") + "/rest/v1/" + f"{table}?select=*&order={order}"
    if not optional:
        return sb.fetch_all(f"{table}?select=*&order={order}", key)
    import urllib.error, urllib.request
    h = {"apikey": key, "Content-Type": "application/json", "Range-Unit": "items", "Range": "0-0"}
    if key.startswith("eyJ"):
        h["Authorization"] = f"Bearer {key}"
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=30) as r:
            r.read()
    except urllib.error.HTTPError as e:
        if e.code == 404:
            print(f"note: {table} not present in Supabase; skipping")
            return []
        raise
    return sb.fetch_all(f"{table}?select=*&order={order}", key)


def sync():
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
    trials = _sb_rows("trials", "uid")
    payments = _sb_rows("payments", "order_id")
    entitlements = _sb_rows("entitlements", "uid,exam")
    utm = _sb_rows("utm_daily", "day,utm_source,utm_medium,utm_campaign,utm_content,landing_path", optional=True)

    for i in range(0, len(trials), CHUNK):
        c = trials[i:i + CHUNK]
        ph = ",".join("(?,?)" for _ in c)
        sql = f"INSERT INTO trials (uid, ends_at) VALUES {ph} ON CONFLICT(uid) DO UPDATE SET ends_at=excluded.ends_at"
        db.exec_tx([(sql, [v for r in c for v in (r["uid"], r["ends_at"])])])

    for i in range(0, len(payments), CHUNK):
        c = payments[i:i + CHUNK]
        ph = ",".join("(?,?,?,?,?,?,?)" for _ in c)
        sql = (
            f"INSERT INTO payments (order_id, uid, exam, amount, status, payment_id, created_at) VALUES {ph} "
            "ON CONFLICT(order_id) DO UPDATE SET "
            "status=CASE WHEN payments.status='paid' THEN 'paid' ELSE excluded.status END, "
            "payment_id=COALESCE(excluded.payment_id, payments.payment_id)"
        )
        db.exec_tx([(sql, [v for r in c for v in (r["order_id"], r["uid"], r["exam"], r["amount"], r["status"], r.get("payment_id"), r["created_at"])])])

    for i in range(0, len(entitlements), CHUNK):
        c = entitlements[i:i + CHUNK]
        ph = ",".join("(?,?,?,?)" for _ in c)
        sql = f"INSERT INTO entitlements (uid, exam, order_id, created_at) VALUES {ph} ON CONFLICT(uid, exam) DO NOTHING"
        db.exec_tx([(sql, [v for r in c for v in (r["uid"], r["exam"], r["order_id"], r["created_at"])])])

    for i in range(0, len(utm), CHUNK):
        c = utm[i:i + CHUNK]
        ph = ",".join("(?,?,?,?,?,?,?)" for _ in c)
        sql = (
            f"INSERT INTO utm_daily (day, utm_source, utm_medium, utm_campaign, utm_content, landing_path, hits) VALUES {ph} "
            "ON CONFLICT(day, utm_source, utm_medium, utm_campaign, utm_content, landing_path) "
            "DO UPDATE SET hits=MAX(utm_daily.hits, excluded.hits)"
        )
        db.exec_tx([(sql, [v for r in c for v in (r["day"], r["utm_source"], r["utm_medium"], r["utm_campaign"], r["utm_content"], r["landing_path"], r["hits"])])])

    print(
        f"synced state -> Turso: trials={len(trials)}, payments={len(payments)}, "
        f"entitlements={len(entitlements)}, utm_daily={len(utm)}"
    )


def verify():
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
    bad = 0

    sb_t = {r["uid"]: r["ends_at"] for r in _sb_rows("trials", "uid")}
    tu_t = {r["uid"]: r["ends_at"] for r in db.query("SELECT uid, ends_at FROM trials")}
    miss_t = [u for u in sb_t if u not in tu_t]
    if miss_t:
        print(f"[trials] missing in Turso: {len(miss_t)}")
        bad += len(miss_t)

    sb_p = {r["order_id"]: r for r in _sb_rows("payments", "order_id")}
    tu_p = {r["order_id"]: r for r in db.query("SELECT order_id, uid, exam, amount, status, payment_id FROM payments")}
    for oid, r in sb_p.items():
        tr = tu_p.get(oid)
        if not tr or (r["status"] == "paid" and tr["status"] != "paid") or tr["uid"] != r["uid"] or tr["amount"] != r["amount"]:
            print(f"[payments] mismatch/missing {oid}")
            bad += 1

    sb_e = {(r["uid"], r["exam"]) for r in _sb_rows("entitlements", "uid,exam")}
    tu_e = {(r["uid"], r["exam"]) for r in db.query("SELECT uid, exam FROM entitlements")}
    miss_e = sb_e - tu_e
    if miss_e:
        print(f"[entitlements] missing in Turso: {len(miss_e)}")
        bad += len(miss_e)

    sb_u = {
        (r["day"], r["utm_source"], r["utm_medium"], r["utm_campaign"], r["utm_content"], r["landing_path"]): r["hits"]
        for r in _sb_rows("utm_daily", "day,utm_source,utm_medium,utm_campaign,utm_content,landing_path", optional=True)
    }
    tu_u = {
        (r["day"], r["utm_source"], r["utm_medium"], r["utm_campaign"], r["utm_content"], r["landing_path"]): r["hits"]
        for r in db.query("SELECT day, utm_source, utm_medium, utm_campaign, utm_content, landing_path, hits FROM utm_daily")
    }
    for k, h in sb_u.items():
        if tu_u.get(k, -1) < h:
            print(f"[utm_daily] mismatch/missing {k}")
            bad += 1

    print(
        f"[verify state] trials={len(tu_t)} (sb={len(sb_t)}), payments={len(tu_p)} (sb={len(sb_p)}), "
        f"entitlements={len(tu_e)} (sb={len(sb_e)}), utm_daily={len(tu_u)} (sb={len(sb_u)}), errors={bad}"
    )
    sys.exit(1 if bad else 0)


def backup(path: str):
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")
    out = {
        "trials": db.query("SELECT * FROM trials ORDER BY uid"),
        "payments": db.query("SELECT * FROM payments ORDER BY created_at, order_id"),
        "entitlements": db.query("SELECT * FROM entitlements ORDER BY uid, exam"),
        "utm_daily": db.query("SELECT * FROM utm_daily ORDER BY day, utm_source"),
    }
    Path(path).write_text(json.dumps(out, indent=2, ensure_ascii=False))
    print(f"backed up state to {path}")


if __name__ == "__main__":
    db.load_env()
    args = sys.argv[1:]
    if "--verify" in args:
        verify()
    elif "--backup" in args:
        idx = args.index("--backup")
        if idx + 1 >= len(args):
            sys.exit("usage: --backup <path.json>")
        backup(args[idx + 1])
    else:
        sync()
