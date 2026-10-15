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

MERGE = json.loads((REPO / "sources/syllabus/neet_pg/merge.json").read_text())  # fine EduRev topics -> ~10-20 coarse chapters per subject
def mk(g):
    return {"id": g, "name": g.replace("-", " ").title().replace(" And ", " and ").replace(" Of ", " of ").replace(" In ", " in "),
            "exams": ["neet_pg"], "subtopics": {"general": "General"}}


REMAP = {}  #"pg-<subj>/<fine>" -> coarse "pg-<subj>/<coarse>" (None = dropped), also applied to the hand-checked seed labels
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
    fine = {c["id"] for c in uniq}
    groups = MERGE.get(subj, {})
    members = [m for g in groups.values() for m in g]
    assert all(m in fine for m in members) and len(members) == len(set(members)), f"{subj}: bad merge member"
    drop = set(MERGE["_drop"].get(subj, []))
    assert drop <= fine, f"{subj}: bad drop"
    for g, ms in groups.items():
        for m in ms:
            REMAP[f"{sid}/{m}"] = f"{sid}/{g}"
    for d in drop:
        REMAP[f"{sid}/{d}"] = None
    uniq = [c for c in uniq if c["id"] not in set(members) | drop] + [mk(g) for g in groups]
    for level in ("_level2", "_level3"):  # further merges over the previous level's chapters (or still-fine ones)
        groups2 = MERGE[level].get(subj, {})
        members2 = [m for g in groups2.values() for m in g]
        assert all(m in {c["id"] for c in uniq} for m in members2) and len(members2) == len(set(members2)), f"{subj}: bad {level} member"
        for g, ms in groups2.items():
            for k, v in REMAP.items():
                if v and v.startswith(f"{sid}/") and v[len(sid) + 1:] in ms:
                    REMAP[k] = f"{sid}/{g}"
            for m in ms:
                REMAP[f"{sid}/{m}"] = f"{sid}/{g}"
        uniq = [c for c in uniq if c["id"] not in set(members2)] + [mk(g) for g in groups2]
    sub = {"id": sid, "name": NAMES[subj], "chapters": uniq}
    if sid in have:
        have[sid].update(sub)
    else:
        T["subjects"].append(sub)
    secs.append({"id": subj, "name": NAMES[subj], "chapters": [f"{sid}/{c['id']}" for c in uniq]})
    print(sid, len(uniq))
for name in ("neet_pg", "neet_pg.topic", "neet_pg.haiku"):  # hand-checked seed, MedMCQA topic labels, LLM labels: idempotent, labels already coarse are left alone
    f = REPO / f"sources/seed/{name}.json"
    if f.exists():
        lab = json.loads(f.read_text())
        lab = {k: REMAP.get(v, v) for k, v in lab.items() if REMAP.get(v, v)}
        f.write_text(json.dumps(lab, indent=1, ensure_ascii=False) + "\n")
        print(name, "labels", len(lab))
T["exams"]["neet_pg"] = "NEET PG"
T["exam_syllabus"]["neet_pg"] = {"short": "NEET PG", "source": "NBEMS NEET PG: 19 MBBS subjects; chapters = EduRev NEET PG topics merged into coarse chapters (sources/syllabus/neet_pg/merge.json)", "sections": secs}
TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
