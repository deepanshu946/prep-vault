#!/usr/bin/env python3
"""Audit all GATE question banks against each exam's official PYQ syllabus & level.
Run: python3 tools/audit_gate_bank.py
"""
import json, re, sys
from collections import Counter, defaultdict
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"

GATE_EXAMS = ["gate_xl", "gate_bt", "gate_ce", "gate_cs", "gate_da", "gate_ec", "gate_ee", "gate_in", "gate_me", "gate_ph"]

# Suspicious source_label patterns that indicate wrong-exam, over-level, or off-syllabus tests
SUSPECT_LABEL = re.compile(
    r"\b(IIT\s*JAM|CSIR\s*NET|UGC\s*NET|GATE\s*CY|GATE\s*PH|CUET\s*PG|NEET|JEE|"
    r"Level\s*-\s*3|Organometallic|Solid\s*State|Bio\s*Inorganic|Nuclear\s*Physics|"
    r"Mole\s*-\s*Volumetry|Mole\s*Concept|Molecular\s*Spectroscopy)\b",
    re.I,
)

for ex in GATE_EXAMS:
    # 1. Collect PYQ subject/chapter distribution
    pyq_files = sorted((CONTENT / "pyq" / ex).glob("*.json"))
    pyq_chaps = Counter()
    pyq_subjs = Counter()
    for pf in pyq_files:
        d = json.loads(pf.read_text())
        for q in d.get("questions", []):
            pyq_subjs[q.get("subject")] += 1
            pyq_chaps[f"{q.get('subject')}/{q.get('chapter')}"] += 1

    # 2. Collect Bank questions for this exam
    bank_qs = []
    for bf in sorted((CONTENT / "bank").rglob("*.json")):
        d = json.loads(bf.read_text())
        meta_ex = (d.get("meta") or {}).get("exam")
        for q in d.get("questions", []):
            tags = q.get("exam_tags") or ([meta_ex] if meta_ex else [])
            if ex in tags:
                bank_qs.append((bf.relative_to(CONTENT).as_posix(), q))

    print(f"\n==================== {ex} ====================")
    print(f"PYQ: {len(pyq_files)} papers, subjects={dict(pyq_subjs)}")
    print(f"Bank: {len(bank_qs)} questions")

    by_subj = Counter(q.get("subject") for _, q in bank_qs)
    print(f"Bank subjects: {dict(by_subj)}")

    # Suspect labels
    suspect_lbls = Counter()
    other_exam_lbls = Counter()
    for _, q in bank_qs:
        lbl = q.get("source_label") or ""
        if SUSPECT_LABEL.search(lbl):
            suspect_lbls[(q.get("subject"), lbl)] += 1
        elif ex == "gate_xl" and q.get("subject") == "chem":
            other_exam_lbls[lbl] += 1

    if suspect_lbls:
        print(f"Suspect source_labels ({sum(suspect_lbls.values())} Qs):")
        for (subj, lbl), cnt in suspect_lbls.most_common(25):
            print(f"  {cnt:4d}  [{subj}] {lbl}")

    # Chapters in bank that NEVER appear in PYQs
    bank_chaps = Counter(f"{q.get('subject')}/{q.get('chapter')}" for _, q in bank_qs)
    unseen_chaps = [(ch, n) for ch, n in bank_chaps.most_common() if ch not in pyq_chaps]
    if unseen_chaps:
        print(f"Bank chapters absent from {ex} PYQs ({sum(n for _, n in unseen_chaps)} Qs across {len(unseen_chaps)} chapters):")
        for ch, n in unseen_chaps[:15]:
            print(f"  {n:4d}  {ch}")
