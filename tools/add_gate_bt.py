#!/usr/bin/env python3
"""Add GATE Biotechnology (gate_bt) to content/taxonomy.json (idempotent).

Maps the official GATE 2027 BT syllabus (GA + Engineering Mathematics + 5 BT subject areas)
onto existing apt, math and bio chapters, adding gate_bt to their `exams` list and registering
gate_bt in taxonomy.exams and taxonomy.exam_syllabus.
"""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAXO = REPO / "content/taxonomy.json"
EXAM = "gate_bt"

SECTIONS = [
    {
        "id": "ga",
        "name": "General Aptitude",
        "chapters": [
            "apt/quantitative",
            "apt/reasoning",
            "apt/verbal",
            "apt/gate_bt-unsorted",
        ],
    },
    {
        "id": "eng-math",
        "name": "Engineering Mathematics",
        "chapters": [
            "math/matrices",
            "math/calculus",
            "math/differential-equations",
            "math/probability-statistics",
        ],
    },
    {
        "id": "gen-bio",
        "name": "General Biology",
        "chapters": [
            "bio/biomolecules",
            "bio/enzymes-bioenergetics",
            "bio/metabolism",
            "bio/microbiology",
            "bio/immunology",
        ],
    },
    {
        "id": "gen-cell-mol",
        "name": "Genetics, Cellular & Molecular Biology",
        "chapters": [
            "bio/genetics",
            "bio/evolution",
            "bio/cell-biology",
            "bio/cell-signalling",
            "bio/molecular-biology",
        ],
    },
    {
        "id": "bioeng",
        "name": "Fundamentals of Biological Engineering",
        "chapters": [
            "bio/bioprocess",
        ],
    },
    {
        "id": "pamb",
        "name": "Plant, Animal & Microbial Biotechnology",
        "chapters": [
            "bio/plant-biotech",
            "bio/plant-biology",
            "bio/animal-biotech",
            "bio/animal-physiology",
            "bio/developmental-biology",
        ],
    },
    {
        "id": "rdna-tools",
        "name": "Recombinant DNA Technology & Tools",
        "chapters": [
            "bio/rdna",
            "bio/techniques",
            "bio/bioinformatics",
            "bio/gate_bt-unsorted",
        ],
    },
]


def apply(T):
    subj_map = {s["id"]: s for s in T["subjects"]}

    # Ensure unsorted chapters exist in apt and bio
    apt_ch = {c["id"]: c for c in subj_map["apt"]["chapters"]}
    if "gate_bt-unsorted" not in apt_ch:
        subj_map["apt"]["chapters"].append({
            "id": "gate_bt-unsorted",
            "name": "GATE BT (chapters to be tagged)",
            "exams": [EXAM],
            "subtopics": {"all": "All"},
        })

    bio_ch = {c["id"]: c for c in subj_map["bio"]["chapters"]}
    if "gate_bt-unsorted" not in bio_ch:
        subj_map["bio"]["chapters"].append({
            "id": "gate_bt-unsorted",
            "name": "GATE BT (chapters to be tagged)",
            "exams": [EXAM],
            "subtopics": {"all": "All"},
        })

    # Add EXAM to chapters' exams list
    all_ch_keys = set()
    for sec in SECTIONS:
        for full_id in sec["chapters"]:
            all_ch_keys.add(full_id)
            sid, cid = full_id.split("/")
            c_entry = next((c for c in subj_map[sid]["chapters"] if c["id"] == cid), None)
            if c_entry and EXAM not in c_entry["exams"]:
                c_entry["exams"].append(EXAM)

    T["exams"][EXAM] = "GATE Biotechnology (BT)"
    T["exam_syllabus"][EXAM] = {
        "short": "GATE BT",
        "source": "GATE 2027 BT syllabus (gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/BT_GATE2027_Syllabus.pdf)",
        "sections": SECTIONS,
    }
    print(f"Added {EXAM} with {len(SECTIONS)} sections and {len(all_ch_keys)} chapters")


if __name__ == "__main__":
    T = json.loads(TAXO.read_text())
    apply(T)
    TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
