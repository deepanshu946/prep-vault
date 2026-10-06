#!/usr/bin/env python3
"""Fill the CA Foundation catalog entry (content/exams/ca_foundation.json) with what the extracted objective papers show and mark it live in content/exams/index.json.
Idempotent. Facts: ICAI Foundation scheme (syllabus PDF in sources/syllabus/ca_foundation), exam instruction pages of the MCQ booklets
(100 questions, 2 hours, one mark each, 1/4 mark deducted per wrong answer)."""
import json, re
from pathlib import Path

EX = Path(__file__).resolve().parent.parent / "content" / "exams"
f = EX / "ca_foundation.json"
d = json.loads(f.read_text())
paper = lambda name, parts: {"name": name, "duration_min": 120, "total_questions": 100, "total_marks": 100, "question_types": ["MCQ"],
                             "marking": {"correct": 1, "wrong": -0.25, "unattempted": 0, "notes": "Objective (OMR); one mark each, 1/4 mark deducted for a wrong answer; some questions are later awarded to all candidates (ICAI key footnote)"}, "sections": parts}
d["pattern"]["papers"][2] = paper("Paper 3 Quantitative Aptitude (Business Mathematics, Logical Reasoning, Statistics)",
                                  [{"name": "Part A Business Mathematics", "questions": 40}, {"name": "Part B Logical Reasoning", "questions": 20}, {"name": "Part C Statistics", "questions": 40}])
d["pattern"]["papers"][3] = paper("Paper 4 Business Economics", [{"name": "Business Economics", "questions": 100}])
d["syllabus"] = [
    {"section": "Paper 3 Quantitative Aptitude", "units": [
        {"name": "Part A Business Mathematics: ratio, proportion, indices, logarithms; equations; linear inequalities; mathematics of finance; permutations and combinations; sequence and series; sets, relations, functions, limits; calculus", "topics": []},
        {"name": "Part B Logical Reasoning: number series, coding-decoding, odd man out; direction tests; seating arrangements; blood relations", "topics": []},
        {"name": "Part C Statistics: representation of data; sampling; central tendency and dispersion; probability; theoretical distributions; correlation and regression; index numbers", "topics": []}]},
    {"section": "Paper 4 Business Economics", "units": [
        {"name": "Introduction; demand and supply; production and cost; price determination in markets; national income; business cycles; public finance; money market; international trade; Indian economy", "topics": []}]}]
d["pyq_availability"] = "ICAI publishes the objective-paper MCQ booklets with answer keys on icai.org (Sep 2024 onwards). Papers 3 and 4 are on this site; Papers 1-2 are written answers (not supported)."
d["extraction"]["question_formats"] = ["MCQ (P3, P4): on the site", "Descriptive (P1, P2): not on the site"]
d["extraction"]["key_format"] = "official key table at the end of each ICAI MCQ booklet"
d["extraction"]["chapter_tagging"] = "ICAI syllabus: Business Mathematics, Logical Reasoning, Statistics, Business Economics"
d["question_bank_fit"] = "Objective Papers 3 and 4"
d["syllabus_source"] = "https://resource.cdn.icai.org/76829bos61899-foundation.pdf"
d["last_verified"] = "2026-10-04"
f.write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")

idx = EX / "index.json"
txt = idx.read_text()
new = re.sub(r'(\{"id": "ca_foundation"[^}]*"on_site": )false', r"\1true", txt)
idx.write_text(new)
print("catalog updated;", "on_site now true" if new != txt else "on_site already true")
