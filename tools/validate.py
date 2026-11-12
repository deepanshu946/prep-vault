#!/usr/bin/env python3
"""Validate every content file against taxonomy + schema, print coverage. Exit 1 on errors.

Content file shape (content/pyq/<exam>/<year>.json and content/bank/<source>/*.json):
  {"meta": {"source", "source_url", "license", ["exam", "year", "duration_min", "sections"]},
   "questions": [ {id, subject, chapter, subtopic, type, stem, options?, answer, solution?,
                   images?, reviewed, exam_tags? (bank), section?/marks?/negative? (pyq)} ]}
answer: mcq -> option index (int), msq -> sorted list of indices, nat -> number or {"min","max"}
optional: dropped (question removed by exam body; answer may be null), flag (reviewer note),
  retired (never delete or renumber a question: ids are referenced by user attempts)
Also: every file must be listed in content/sources.json, and images must be <= 200 KB.
"""
import json, re, sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content"
tax = json.loads((ROOT / "taxonomy.json").read_text())
EXAMS = set(tax["exams"])
SOURCES = {f: sid for sid, src in json.loads((ROOT / "sources.json").read_text()).items() if not sid.startswith("_") for f in src["files"]}
TREE = {s["id"]: {c["id"]: set(c["subtopics"]) for c in s["chapters"]} for s in tax["subjects"]}

errors, ids, stems = [], set(), {}

# each exam's practice sections must cover exactly the chapters tagged for that exam
for exam, syl in tax.get("exam_syllabus", {}).items():
    placed = {c for sec in syl["sections"] for c in sec["chapters"]}
    tagged = {f"{s}/{c['id']}" for s in TREE for c in next(x for x in tax["subjects"] if x["id"] == s)["chapters"] if exam in c["exams"]}
    for c in sorted(placed - tagged):
        errors.append(f"exam_syllabus[{exam}]: {c} is not a chapter tagged for {exam}")
    for c in sorted(tagged - placed):
        errors.append(f"exam_syllabus[{exam}]: chapter {c} is tagged for {exam} but in no section")
for exam in EXAMS - set(tax.get("exam_syllabus", {})):
    errors.append(f"exam {exam} has no exam_syllabus entry")
by_chapter, by_source, by_exam = Counter(), Counter(), Counter()


def check(q, where, is_pyq, exam):
    e = lambda msg: errors.append(f"{where} [{q.get('id')}]: {msg}")
    for k in ("id", "subject", "chapter", "subtopic", "type", "stem", "answer", "reviewed"):
        if k not in q:
            e(f"missing {k}")
    if q.get("id") in ids:
        e("duplicate id")
    ids.add(q.get("id"))
    s, c, t = q.get("subject"), q.get("chapter"), q.get("subtopic")
    if s not in TREE:
        e(f"unknown subject {s}")
    elif c not in TREE[s]:
        e(f"unknown chapter {s}/{c}")
    elif t not in TREE[s][c]:
        e(f"unknown subtopic {s}/{c}/{t}")
    typ, ans, opts = q.get("type"), q.get("answer"), q.get("options") or []
    n = len(opts)
    if "retired" in q and not isinstance(q["retired"], bool):
        e("retired must be true/false")
    if q.get("dropped"):  # removed by the exam body: kept for the paper, not scored
        pass
    elif typ == "mcq":
        if n < 2 or not (isinstance(ans, int) and 0 <= ans < n):
            e(f"mcq needs options and an int answer in range, got {ans!r}")
    elif typ == "msq":
        if n < 2 or not (isinstance(ans, list) and ans and ans == sorted(set(ans)) and all(isinstance(a, int) and 0 <= a < n for a in ans)):
            e(f"msq needs a sorted unique index list, got {ans!r}")
    elif typ == "nat":
        ok = isinstance(ans, (int, float)) or (isinstance(ans, dict) and ans.get("min", 1) <= ans.get("max", 0))
        if n or not ok:
            e(f"nat needs no options and number or {{min<=max}}, got {ans!r}")
    else:
        e(f"bad type {typ}")
    tags = [exam] if is_pyq else q.get("exam_tags", [])
    if not tags or not set(tags) <= EXAMS:
        e(f"bad exam_tags {tags}")
    if is_pyq and not isinstance(q.get("marks"), (int, float)):
        e("pyq question needs marks")
    key = re.sub(r"\W+", "", q.get("stem", "").lower())
    if key in stems:
        print(f"warn: possible duplicate stem {q.get('id')} ~ {stems[key]}")
    stems[key] = q.get("id")
    by_chapter[f"{s}/{c}"] += 1
    for x in tags:
        by_exam[x] += 1


for f in sorted(ROOT.glob("*/**/*.json")):
    rel = f.relative_to(ROOT)
    if rel.parts[0] in ("exams", "tests", "live"):  # exam catalog metadata (content/exams/*.json), live exam overlays (content/live/*.json) and the generated Test series (content/tests/*.json), not question content
        continue
    doc = json.loads(f.read_text())
    meta = doc.get("meta", {})
    is_pyq = rel.parts[0] == "pyq"
    if rel.as_posix() not in SOURCES:
        errors.append(f"{rel}: not registered in content/sources.json")
    for k in ("source", "source_url", "license"):
        if not meta.get(k):
            errors.append(f"{rel}: meta missing {k}")
    if is_pyq and meta.get("exam") not in EXAMS:
        errors.append(f"{rel}: meta.exam must be one of {sorted(EXAMS)}")
    for q in doc.get("questions", []):
        check(q, rel, is_pyq, meta.get("exam"))
    by_source[meta.get("source")] += len(doc.get("questions", []))

for f in sorted(SOURCES):
    if not (ROOT / f).exists():
        errors.append(f"sources.json lists missing file {f}")
for img in sorted((ROOT / "img").rglob("*.*")):
    if img.stat().st_size > 200_000:
        errors.append(f"{img.relative_to(ROOT)}: {img.stat().st_size // 1000} KB, keep images under 200 KB")

print(f"{len(ids)} questions")
for title, counter in (("source", by_source), ("exam", by_exam), ("chapter", by_chapter)):
    print(f"\nby {title}:")
    for k, v in sorted(counter.items(), key=lambda x: str(x[0])):
        print(f"  {v:5}  {k}")
empty = [f"{s}/{c}" for s in TREE for c in TREE[s] if not by_chapter[f"{s}/{c}"]]
print(f"\nchapters with no questions ({len(empty)}): {', '.join(empty)}")
if errors:
    print(f"\n{len(errors)} ERRORS:", *errors, sep="\n  ")
    sys.exit(1)
