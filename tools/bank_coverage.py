#!/usr/bin/env python3
"""Syllabus coverage of the WEB question bank per exam: questions per syllabus section/chapter, and subtopics with none.
Usage: python3 tools/bank_coverage.py [exam ...]   (default: jam_bt gate_xl tifr)"""
import glob, json, sys
from collections import Counter
from pathlib import Path

C = Path(__file__).resolve().parent.parent / "content"
tax = json.loads((C / "taxonomy.json").read_text())
chap = {f"{s['id']}/{c['id']}": (c["name"], c["subtopics"]) for s in tax["subjects"] for c in s["chapters"]}
for exam in sys.argv[1:] or ["jam_bt", "gate_xl", "tifr"]:
    cnt, per_site = Counter(), Counter()
    for f in glob.glob(str(C / "bank/web_*/*.json")):
        for q in json.loads(Path(f).read_text())["questions"]:
            if exam in q["exam_tags"]:
                cnt[f"{q['subject']}/{q['chapter']}/{q['subtopic']}"] += 1
                per_site[Path(f).parent.name] += 1
    syl = tax["exam_syllabus"][exam]
    print(f"\n=== {syl['short']}: {sum(cnt.values())} questions {dict(per_site)}")
    empty_total = subtopics_total = 0
    for sec in syl["sections"]:
        rows = []
        for ch in sec["chapters"]:
            name, subs = chap[ch]
            n = sum(cnt[f"{ch}/{t}"] for t in subs)
            empty = [t for t in subs if not cnt[f"{ch}/{t}"]]
            empty_total += len(empty); subtopics_total += len(subs)
            rows.append((ch, name, n, len(subs) - len(empty), len(subs), empty))
        print(f" {sec['name']}: {sum(r[2] for r in rows)}")
        for ch, name, n, have, tot, empty in rows:
            print(f"   {name:34.34} {n:4}  subtopics covered {have}/{tot}" + (f"  missing: {', '.join(empty)}" if empty else ""))
    print(f" -> subtopics with no question: {empty_total}/{subtopics_total}")
