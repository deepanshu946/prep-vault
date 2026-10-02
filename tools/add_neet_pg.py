#!/usr/bin/env python3
"""Add NEET PG to content/taxonomy.json (idempotent) from the label tree extracted off the web by tools/edurev_labels.py
(sources/syllabus/neet_pg/topics.json: EduRev's NEET PG subject courses, topic pages = chapters). NBEMS publishes only the 19 subject
names (the MBBS curriculum), so chapters are the source's own topic labels. Each subject becomes taxonomy subject `pg-<id>`; chapters
carry one `general` subtopic (the source has no finer level). Run tools/edurev_labels.py first.
    python3 tools/add_neet_pg.py
"""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAXO = REPO / "content/taxonomy.json"
NAMES = {"anatomy": "Anatomy", "physiology": "Physiology", "biochemistry": "Biochemistry", "pathology": "Pathology",
         "pharmacology": "Pharmacology", "microbiology": "Microbiology", "fmt": "Forensic Medicine & Toxicology",
         "psm": "Community Medicine (PSM)", "medicine": "General Medicine", "surgery": "General Surgery",
         "obgyn": "Obstetrics & Gynaecology", "paediatrics": "Paediatrics", "orthopaedics": "Orthopaedics", "ent": "ENT",
         "ophthalmology": "Ophthalmology", "dermatology": "Dermatology & Venereology", "psychiatry": "Psychiatry",
         "anaesthesia": "Anaesthesia", "radiology": "Radiology"}

T = json.loads(TAXO.read_text())
tree = json.loads((REPO / "sources/syllabus/neet_pg/topics.json").read_text())
have = {s["id"]: s for s in T["subjects"]}
secs = []
for subj, topics in tree.items():
    sid = f"pg-{subj}"
    chapters = [{"id": t[:48].strip("-"), "name": v["name"], "exams": ["neet_pg"], "subtopics": {"general": "General"}} for t, v in topics.items()]
    seen, uniq = set(), []
    for c in chapters:
        if c["id"] not in seen:
            seen.add(c["id"])
            uniq.append(c)
    sub = {"id": sid, "name": NAMES[subj], "chapters": uniq}
    if sid in have:
        have[sid].update(sub)
    else:
        T["subjects"].append(sub)
    secs.append({"id": subj, "name": NAMES[subj], "chapters": [f"{sid}/{c['id']}" for c in uniq]})
    print(sid, len(uniq))
T["exams"]["neet_pg"] = "NEET PG"
T["exam_syllabus"]["neet_pg"] = {"short": "NEET PG", "source": "NBEMS NEET PG: 19 MBBS subjects; chapters = EduRev NEET PG subject-course topics (tools/edurev_labels.py)", "sections": secs}
TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
