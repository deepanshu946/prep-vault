#!/usr/bin/env python3
"""Recover raw-style source files (sources/web/<site>/<exam>/<test>.json) from an already built bank file, so tools/webbank.py can re-tag and
rebuild it without re-scraping. Used when the origin site stops answering (EduRev IP block, 2026-10-01): the first JEE build kept every
question's text, inline-image markdown, key and explanation. Existing source files are never overwritten (fresh scrapes win).

    python3 tools/bank_to_sources.py content/bank/web_edurev/jee_main.json edurev jee_main
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
bank, site, exam = sys.argv[1:4]
qs = json.loads(Path(bank).read_text())["questions"]
by = {}
for q in qs:
    m = re.match(rf"{site}-{exam}-(.+)-q(\d+)$", q["id"])
    by.setdefault(m[1], []).append((int(m[2]), q))
out = REPO / "sources/web" / site / exam
out.mkdir(parents=True, exist_ok=True)
made = kept = 0
for test, rows in by.items():
    f = out / f"{test}.json"
    if f.exists():
        kept += 1
        continue
    first = rows[0][1]
    questions = []
    for n, q in sorted(rows):
        row = {"n": n, "stem": q["stem"], "options": q["options"], "images": [], "explanation": q.get("solution", "")}
        if q["type"] == "nat":
            row["nat_answer"] = q["answer"]
        else:
            row["site_answer"] = q["answer"] if isinstance(q["answer"], list) else [q["answer"]]
        questions.append(row)
    f.write_text(json.dumps({"url": first["source_url"], "title": first["source_label"].split(" · ", 1)[-1],
                             "course": "recovered from the built bank (source pages not re-fetched)", "questions": questions}, ensure_ascii=False))
    made += 1
print(f"{made} test files recovered, {kept} already present (fresh scrape kept)")
