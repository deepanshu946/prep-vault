#!/usr/bin/env python3
"""Which exams' live dates need re-checking against the official site. Read-only: prints a list, changes nothing.

An exam is listed when its overlay (content/live/<id>.json) was verified more than STALE_AFTER days ago while one of its events is within STALE_WINDOW days
(the same rule the site uses to show "check the official site", see STALE_AFTER_DAYS / STALE_WINDOW_DAYS in web/src/lib/exams.ts), or when a
tentative/expected date is within SOON days, or when an event date has passed but is not marked done.
Usage: python3 tools/exam_freshness.py [--today YYYY-MM-DD]     exit 0 always; a scheduled agent reads the list, opens the source_url of each event,
and edits content/live/<id>.json (never publishes: the owner runs tools/publish_exam_live.py).
"""
import json, sys
from datetime import date, timedelta
from pathlib import Path

LIVE = Path(__file__).resolve().parent.parent / "content" / "live"
STALE_AFTER, STALE_WINDOW, SOON = 45, 60, 30  # keep in step with web/src/lib/exams.ts


def due(doc, today):
    out = []
    age = (today - date.fromisoformat(doc["verified_at"])).days
    for e in doc["events"]:
        if not e.get("start"):
            continue
        s = date.fromisoformat(e["start"])
        end = date.fromisoformat(e["end"]) if e.get("end") else s
        days = (s - today).days
        where = f"{e['key']}{'/' + e['session'] if e.get('session') else ''} {e['start']} ({e['status']})"
        if end < today and e["status"] != "done":
            out.append(f"date passed, not marked done: {where}")
        elif age > STALE_AFTER and -1 <= days <= STALE_WINDOW:
            out.append(f"verified {age} days ago, event in {days} days: {where}")
        elif e["status"] in ("tentative", "expected") and 0 <= days <= SOON:
            out.append(f"{e['status']} date is {days} days away, look for the official notice: {where}")
    return out


def main(argv):
    today = date.fromisoformat(argv[argv.index("--today") + 1]) if "--today" in argv else date.today()
    n = 0
    for f in sorted(LIVE.glob("*.json")):
        found = due(json.loads(f.read_text(encoding="utf-8")), today)
        if found:
            n += 1
            print(f"{f.stem}:")
            for line in found:
                print(f"  - {line}")
    print(f"{n} exam(s) to re-check on {today}" if n else f"all live dates are fresh on {today}")


if __name__ == "__main__":
    main(sys.argv[1:])
    # self-check: a stale overlay with a near event is flagged, a fresh one is not
    d = {"verified_at": "2026-01-01", "events": [{"key": "exam_start", "start": "2026-10-20", "status": "confirmed"}]}
    assert due(d, date(2026, 10, 4)) and not due({**d, "verified_at": "2026-10-01"}, date(2026, 10, 4))
