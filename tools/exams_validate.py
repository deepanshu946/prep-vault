#!/usr/bin/env python3
"""Checks content/exams/*.json (schema in content/exams/SCHEMA.md) and content/live/*.json. Exits 1 with every problem listed.

Lenient about legacy exam files (no keyed events, free-text dates): only what a file declares is checked, so exams are upgraded one at a time.
Strict about the live overlay, which the site trusts for dates: every event needs a key, an ISO date (or null = not announced), a status and a source.
Usage: python3 tools/exams_validate.py   (also run by tools/build_all.py)
"""
import json, re, sys
from datetime import date
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
EXAMS, LIVE = REPO / "content" / "exams", REPO / "content" / "live"
# Keep in step with EVENT_KEYS / EventStatus in web/src/lib/exams.ts.
KEYS = {"apply_open", "apply_close", "correction", "admit_card", "exam_start", "exam_end", "answer_key", "result", "counselling"}
STATUS = {"confirmed", "tentative", "expected", "postponed", "done"}
ISO = re.compile(r"^\d{4}-\d{2}-\d{2}$")
URL = re.compile(r"^https?://\S+$")


def iso_ok(s):
    try:
        date.fromisoformat(s)
        return bool(ISO.match(s))
    except (TypeError, ValueError):
        return False


def check_exam(f, info, ids, errs):
    def bad(msg):
        errs.append(f"{f.name}: {msg}")
    seen = set()
    for e in (info.get("timeline") or {}).get("events") or []:
        if "key" not in e:
            continue
        if e["key"] not in KEYS:
            bad(f"event key {e['key']!r} is not one of {sorted(KEYS)}")
        if e.get("status") not in STATUS:
            bad(f"keyed event {e['key']} needs status in {sorted(STATUS)}")
        d = e.get("date")
        if d is not None and not (isinstance(d, str) and iso_ok(d.split(" ")[0])):
            bad(f"keyed event {e['key']} date {d!r} must be YYYY-MM-DD (use `end` for a range)")
        if e.get("end") is not None and not iso_ok(e["end"]):
            bad(f"keyed event {e['key']} end {e['end']!r} must be YYYY-MM-DD")
        if d and not URL.match(e.get("source_url") or ""):
            bad(f"keyed event {e['key']} has a date but no source_url")
        k = (e["key"], e.get("session"))
        if k in seen:
            bad(f"duplicate event {k}: one cycle per file, the next cycle replaces this one")
        seen.add(k)
    for r in info.get("fees") or []:
        if not r.get("category") or not (r.get("amount") is None or isinstance(r["amount"], (int, float))):
            bad(f"fees row {r!r}: needs category and a numeric (INR) amount or null")
    for r in info.get("past_stats") or []:
        if not isinstance(r.get("year"), int) or not URL.match(r.get("source") or ""):
            bad(f"past_stats row for {r.get('year')!r}: needs integer year and a source URL")
    for blk, lists in (("prep", ["strategy", "common_mistakes"]), ("apply", ["steps", "documents"]), ("exam_day", ["allowed", "prohibited"])):
        for name in lists:
            v = (info.get(blk) or {}).get(name)
            if v is not None and not (isinstance(v, list) and all(isinstance(x, str) and x for x in v)):
                bad(f"{blk}.{name} must be a list of non-empty strings")
    for p in (info.get("prep") or {}).get("plan_by_months") or []:
        f_ = p.get("focus")
        if not isinstance(p.get("months"), int) or not (isinstance(f_, list) and f_ and all(isinstance(x, str) and x for x in f_)):
            bad(f"prep.plan_by_months row {p!r}: needs integer months and a focus list")
    for rel in info.get("related") or []:
        if rel not in ids or rel == info["id"]:
            bad(f"related {rel!r} is not another catalogued exam")
    # the retired "not verified" free text must not creep back into structured fields
    for fld in ("approx_applicants", "seats_or_vacancies", "application_fee", "cutoff_notes"):
        if re.search(r"not verified|unverified", str(info.get(fld) or ""), re.I) and info.get("fees"):
            bad(f"{fld} still says 'not verified' although fees are structured: use null or a sourced value")


def check_live(f, doc, ids, errs):
    def bad(msg):
        errs.append(f"live/{f.name}: {msg}")
    if doc.get("exam") != f.stem or f.stem not in ids:
        bad(f"`exam` must equal the file name and be a catalogued exam (got {doc.get('exam')!r})")
    if not doc.get("cycle"):
        bad("missing cycle")
    if not iso_ok(doc.get("verified_at")):
        bad("verified_at must be YYYY-MM-DD")
    sessions = {s["key"] for s in doc.get("sessions") or []}
    seen = set()
    for e in doc.get("events") or []:
        tag = f"event {e.get('key')}/{e.get('session')}"
        if e.get("key") not in KEYS:
            bad(f"{tag}: key must be one of {sorted(KEYS)}")
        if e.get("status") not in STATUS:
            bad(f"{tag}: status must be one of {sorted(STATUS)}")
        if not e.get("label"):
            bad(f"{tag}: missing label")
        s = e.get("start")
        if s is not None and not iso_ok(s):
            bad(f"{tag}: start {s!r} must be YYYY-MM-DD or null (null = not announced)")
        if e.get("end") is not None and not (iso_ok(e["end"]) and s and e["end"] >= s):
            bad(f"{tag}: end must be YYYY-MM-DD, not before start")
        if s and not URL.match(e.get("source_url") or ""):
            bad(f"{tag}: a dated event needs a source_url")
        if s and not iso_ok(e.get("verified_at")):
            bad(f"{tag}: a dated event needs verified_at (YYYY-MM-DD)")
        if e.get("previous") is not None and not iso_ok(e["previous"]):
            bad(f"{tag}: previous must be YYYY-MM-DD")
        if e.get("status") == "expected" and not (s and e.get("end") and (e.get("basis") or "").strip()):
            bad(f"{tag}: an `expected` (pattern-based) event needs a start..end window and a `basis` saying which past years it rests on")
        if e.get("basis") and e.get("status") != "expected":
            bad(f"{tag}: `basis` is only for status `expected`")
        if e.get("session") and e["session"] not in sessions:
            bad(f"{tag}: session is not declared in `sessions`")
        k = (e.get("key"), e.get("session"))
        if k in seen:
            bad(f"duplicate {tag}")
        seen.add(k)
    for n in doc.get("notices") or []:
        if not (n.get("title") and iso_ok(n.get("date")) and URL.match(n.get("url") or "")):
            bad(f"notice {n!r}: needs title, YYYY-MM-DD date and an official url")


def check_complete(f, info, cats, errs):
    """What a freshly researched exam file must have (stage mode only: older files are upgraded one at a time)."""
    def bad(msg):
        errs.append(f"{f.name}: {msg}")
    for k in ("id", "name", "full_name", "category", "purpose", "conducting_body", "level", "frequency", "mode", "confidence"):
        if not info.get(k):
            bad(f"missing {k}")
    if info.get("category") not in cats:
        bad(f"category {info.get('category')!r} must be one of {sorted(cats)}")
    if not URL.match(info.get("official_website") or ""):
        bad("official_website must be one URL")
    if not iso_ok(info.get("last_verified")):
        bad("last_verified must be YYYY-MM-DD")
    if not info.get("sources"):
        bad("sources must list every page used")
    if not (info.get("pattern") or {}).get("papers"):
        bad("pattern.papers is empty")
    if not info.get("syllabus"):
        bad("syllabus is empty")
    if not info.get("eligibility"):
        bad("eligibility is missing")
    if not (info.get("fees") or info.get("application_fee")):
        bad("needs fees (or application_fee text)")
    for k in ("apply", "prep", "related"):
        if not info.get(k):
            bad(f"missing {k}")
    if re.search(r"not verified|unverified|to be announced", json.dumps(info), re.I):
        bad("contains 'not verified' text: use null for what is unknown")


def stage(d):
    """python3 tools/exams_validate.py --stage DIR : DIR is named after the exam id and holds <id>.json and (optionally) live.json."""
    d = Path(d)
    idx = json.loads((EXAMS / "index.json").read_text())
    ids = {e["id"] for e in idx["exams"]} | {d.name}
    errs = []
    f = d / f"{d.name}.json"
    if not f.exists():
        sys.exit(f"missing {f}")
    info = json.loads(f.read_text())
    check_exam(f, info, ids, errs)
    check_complete(f, info, set(idx["categories"]), errs)
    if info.get("id") != d.name:
        errs.append(f"{f.name}: id {info.get('id')!r} must equal the folder name {d.name!r}")
    live = d / "live.json"
    if live.exists():
        check_live(Path(f"{d.name}.json"), json.loads(live.read_text()), ids, errs)
    else:
        errs.append("live.json is missing: add the current cycle's dates (events may be empty only if nothing is known)")
    if errs:
        sys.exit("staged exam has problems:\n" + "\n".join(f"  {e}" for e in errs))
    print(f"staged exam ok: {d.name}")


def main():
    if len(sys.argv) == 3 and sys.argv[1] == "--stage":
        return stage(sys.argv[2])
    ids = {e["id"] for e in json.loads((EXAMS / "index.json").read_text())["exams"]}
    errs = []
    for f in sorted(EXAMS.glob("*.json")):
        if f.name != "index.json":
            check_exam(f, json.loads(f.read_text()), ids, errs)
    for f in sorted(LIVE.glob("*.json")) if LIVE.exists() else []:
        check_live(f, json.loads(f.read_text()), ids, errs)
    if errs:
        sys.exit("exam info problems:\n" + "\n".join(f"  {e}" for e in errs))
    print(f"exam info ok: {len(ids)} exams, {len(list(LIVE.glob('*.json'))) if LIVE.exists() else 0} live overlays")


if __name__ == "__main__":
    main()
