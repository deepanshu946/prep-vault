#!/usr/bin/env python3
"""Keep `ib_acio` in the exam_tags of the SSC bank rows whose chapter is in IB ACIO's syllabus (taxonomy chapter `exams`, tools/add_ib_acio.py).

tools/webbank.py chapter_exams() gives a freshly built SSC row the same tag; this step does it for the rows already committed, because the SSC bank
builder needs the scraped sources (git-ignored) and is not re-run for every build. Idempotent: only the ib_acio entry is added or removed.
Run by tools/build_all.py after the builders.   python3 tools/bank_exam_tags.py
"""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
EXAM = "ib_acio"
TAX = json.loads((REPO / "content/taxonomy.json").read_text())
CH = {(s["id"], c["id"]): EXAM in (c.get("exams") or []) for s in TAX["subjects"] for c in s["chapters"]}

changed = rows = 0
for f in sorted((REPO / "content/bank").glob("web_*/ssc_*.json")):
    doc = json.loads(f.read_text())
    dirty = False
    for q in doc["questions"]:
        want = CH.get((q["subject"], q["chapter"]), False)
        tags = q.get("exam_tags") or []
        if want and EXAM not in tags:
            q["exam_tags"] = tags + [EXAM]
            dirty = True
            rows += 1
        elif not want and EXAM in tags:
            q["exam_tags"] = [t for t in tags if t != EXAM]
            dirty = True
            rows += 1
    if dirty:
        f.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
        changed += 1
print(f"bank_exam_tags: {rows} rows retagged in {changed} files")
