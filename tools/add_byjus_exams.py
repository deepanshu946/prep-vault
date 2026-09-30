#!/usr/bin/env python3
"""Add KCET and WBJEE to content/taxonomy.json (idempotent) so the bank builder can tag against them.

Both are NCERT class 11-12 entrance exams, so their syllabus reuses existing chapters instead of a new chapter list:
  wbjee = every JEE Main chapter (physics, chemistry, mathematics)
  kcet  = JEE Main physics/chemistry/mathematics chapters + NEET UG biology chapters (KCET PUC: PCM + biology)
Each chapter just gains the exam id in its `exams` list; `exam_syllabus[<exam>]` mirrors the source exam's sections.
ponytail: chapter lists are the nearest existing exams', not each exam's official syllabus document; refine chapter sets when that is extracted.
    python3 tools/add_byjus_exams.py
"""
import json
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "content/taxonomy.json"
T = json.loads(P.read_text())
NAMES = {"kcet": ("KCET", "Karnataka CET (KCET)"), "wbjee": ("WBJEE", "West Bengal JEE (WBJEE)")}
SRC = {"kcet": ["jee_main", "neet_ug"], "wbjee": ["jee_main"]}
ch = {f"{s['id']}/{c['id']}": c for s in T["subjects"] for c in s["chapters"]}

for ex, srcs in SRC.items():
    T["exams"][ex] = NAMES[ex][1]
    sections, seen = [], set()
    for src in srcs:
        for sec in T["exam_syllabus"][src]["sections"]:
            if src == "neet_ug" and sec["id"] not in ("botany", "zoology"):
                continue
            chs = [c for c in sec["chapters"] if not c.endswith("-unsorted")]
            chs = [c for c in chs if c not in seen]
            seen.update(chs)
            if chs:
                sections.append({"id": sec["id"], "name": sec["name"], "chapters": chs})
    for sec in sections:
        for c in sec["chapters"]:
            if ex not in ch[c]["exams"]:
                ch[c]["exams"].append(ex)
    T["exam_syllabus"][ex] = {"short": NAMES[ex][0], "source": "NCERT class 11-12 syllabus, chapters shared with " + " + ".join(srcs) + " (see tools/add_byjus_exams.py)", "sections": sections}
    print(ex, [(s["id"], len(s["chapters"])) for s in sections])

P.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
