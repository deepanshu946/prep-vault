#!/usr/bin/env python3
"""Add RRB & RPF exams (NTPC, Group D, ALP, JE, RPF Constable, RPF SI, Technician) to content/taxonomy.json (idempotent).

These exams share the SSC chapters (tools/add_ssc.py), so each exam id is added to the `exams` list of its
shared chapters. add_ssc.py calls apply() after it rebuilds the SSC chapters, because that rebuild resets every chapter's `exams`.
    python3 tools/add_rrb.py
"""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAXO = REPO / "content/taxonomy.json"
SCIENCE = {"physics", "chemistry", "biology", "environment", "science-technology"}

EXAMS = [
    (
        "rrb_ntpc",
        "RRB NTPC",
        "RRB Non-Technical Popular Categories (CEN): Mathematics, General Intelligence & Reasoning, and General Awareness. "
        "Chapters reuse the SSC ones (tools/add_ssc.py); see content/exams/rrb_ntpc.json",
        [
            ("qa", "Mathematics", "ssc-qa", lambda c: True),
            ("rea", "General Intelligence and Reasoning", "ssc-rea", lambda c: True),
            ("ga", "General Awareness", "ssc-gs", lambda c: True),
        ],
    ),
    (
        "rrb_group_d",
        "RRB Group D",
        "RRB Group D (Level 1 CEN): General Science, Mathematics, General Intelligence & Reasoning, and General Awareness & Current Affairs. "
        "Chapters reuse the SSC ones (tools/add_ssc.py); see content/exams/rrb_group_d.json",
        [
            ("sci", "General Science", "ssc-gs", lambda c: c in SCIENCE),
            ("qa", "Mathematics", "ssc-qa", lambda c: True),
            ("rea", "General Intelligence and Reasoning", "ssc-rea", lambda c: True),
            ("ga", "General Awareness and Current Affairs", "ssc-gs", lambda c: c not in SCIENCE),
        ],
    ),
    (
        "rrb_alp",
        "RRB ALP",
        "RRB Assistant Loco Pilot (CEN): Mathematics, Mental Ability & Reasoning, General Science, and General Awareness. "
        "Chapters reuse the SSC ones (tools/add_ssc.py); see content/exams/rrb_alp.json",
        [
            ("qa", "Mathematics", "ssc-qa", lambda c: True),
            ("rea", "Mental Ability and Reasoning", "ssc-rea", lambda c: True),
            ("sci", "General Science", "ssc-gs", lambda c: c in SCIENCE),
            ("ga", "General Awareness", "ssc-gs", lambda c: c not in SCIENCE),
        ],
    ),
    (
        "rrb_je",
        "RRB JE",
        "RRB Junior Engineer (CEN): Mathematics, General Intelligence & Reasoning, General Science, General Awareness, "
        "Computers, and Civil/Electrical/Mechanical Engineering. Chapters reuse the SSC ones (tools/add_ssc.py); see content/exams/rrb_je.json",
        [
            ("qa", "Mathematics", "ssc-qa", lambda c: True),
            ("rea", "General Intelligence and Reasoning", "ssc-rea", lambda c: True),
            ("sci", "General Science", "ssc-gs", lambda c: c in SCIENCE),
            ("ga", "General Awareness", "ssc-gs", lambda c: c not in SCIENCE),
            ("cs", "Basics of Computers and Applications", "ssc-cs", lambda c: True),
            ("ce", "Civil Engineering", "ssc-ce", lambda c: True),
            ("ee", "Electrical Engineering", "ssc-ee", lambda c: True),
            ("me", "Mechanical Engineering", "ssc-me", lambda c: True),
        ],
    ),
    (
        "rpf_constable",
        "RPF Constable",
        "RPF Constable (CEN): Arithmetic, General Intelligence & Reasoning, and General Awareness. "
        "Chapters reuse the SSC ones (tools/add_ssc.py); see content/exams/rpf_constable.json",
        [
            ("qa", "Arithmetic", "ssc-qa", lambda c: True),
            ("rea", "General Intelligence and Reasoning", "ssc-rea", lambda c: True),
            ("ga", "General Awareness", "ssc-gs", lambda c: True),
        ],
    ),
    (
        "rpf_si",
        "RPF SI",
        "RPF Sub-Inspector (CEN): Arithmetic, General Intelligence & Reasoning, and General Awareness. "
        "Chapters reuse the SSC ones (tools/add_ssc.py); see content/exams/rpf_si.json",
        [
            ("qa", "Arithmetic", "ssc-qa", lambda c: True),
            ("rea", "General Intelligence and Reasoning", "ssc-rea", lambda c: True),
            ("ga", "General Awareness", "ssc-gs", lambda c: True),
        ],
    ),
    (
        "rrb_technician",
        "RRB Technician",
        "RRB Technician Grade I & Grade III (CEN): Mathematics, General Intelligence & Reasoning, General Science, and General Awareness. "
        "Chapters reuse the SSC ones (tools/add_ssc.py); see content/exams/rrb_technician.json",
        [
            ("qa", "Mathematics", "ssc-qa", lambda c: True),
            ("rea", "General Intelligence and Reasoning", "ssc-rea", lambda c: True),
            ("sci", "General Science", "ssc-gs", lambda c: c in SCIENCE),
            ("ga", "General Awareness", "ssc-gs", lambda c: c not in SCIENCE),
        ],
    ),
]


def apply(T):
    subj = {s["id"]: s for s in T["subjects"]}
    for exam, short, source, sections in EXAMS:
        secs = []
        for sid, name, sub, keep in sections:
            ids = []
            for c in subj[sub]["chapters"]:
                if not keep(c["id"]):
                    continue
                if exam not in c["exams"]:
                    c["exams"] = list(c["exams"]) + [exam]
                ids.append(f"{sub}/{c['id']}")
            secs.append({"id": sid, "name": name, "chapters": ids})
        T["exams"][exam] = short
        T["exam_syllabus"][exam] = {
            "short": short,
            "source": source,
            "sections": secs,
        }
        print(exam, [(s["id"], len(s["chapters"])) for s in secs])


if __name__ == "__main__":
    T = json.loads(TAXO.read_text())
    apply(T)
    TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
