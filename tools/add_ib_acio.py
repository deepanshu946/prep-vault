#!/usr/bin/env python3
"""Add IB ACIO (Intelligence Bureau ACIO-II/Executive, Tier I) to content/taxonomy.json (idempotent).

Tier I is five 20-question sections: Current Affairs, General Studies, Numerical Aptitude, Reasoning, English (content/exams/ib_acio.json).
It has no chapters of its own: it reuses the SSC chapters (tools/add_ssc.py), so `ib_acio` is added to the `exams` list of the shared chapters and a
bank question tagged for those chapters becomes an IB ACIO question too (tools/webbank.py chapter_exams). add_ssc.py calls apply() after it rebuilds
the SSC chapters, because that rebuild resets every chapter's `exams`.
    python3 tools/add_ib_acio.py
"""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAXO = REPO / "content/taxonomy.json"
EXAM = "ib_acio"
NOT_IN_SYLLABUS = {"ssc-qa/trigonometry", "ssc-qa/heights-and-distances"}  # the ACIO numerical syllabus has no trigonometry
SECTIONS = [  # id, name, subject, chapter filter
    ("ca", "Current Affairs", "ssc-gs", lambda c: c == "current-affairs"),
    ("gs", "General Studies", "ssc-gs", lambda c: c != "current-affairs"),
    ("qa", "Numerical Aptitude", "ssc-qa", lambda c: True),
    ("rea", "Reasoning and Logical Aptitude", "ssc-rea", lambda c: True),
    ("eng", "English Language", "ssc-eng", lambda c: True),
]


def apply(T):
    subj = {s["id"]: s for s in T["subjects"]}
    secs = []
    for sid, name, sub, keep in SECTIONS:
        ids = []
        for c in subj[sub]["chapters"]:
            if f"{sub}/{c['id']}" in NOT_IN_SYLLABUS or not keep(c["id"]):
                continue
            if EXAM not in c["exams"]:
                c["exams"] = list(c["exams"]) + [EXAM]
            ids.append(f"{sub}/{c['id']}")
        secs.append({"id": sid, "name": name, "chapters": ids})
    T["exams"][EXAM] = "IB ACIO"
    T["exam_syllabus"][EXAM] = {
        "short": "IB ACIO",
        "source": "Intelligence Bureau ACIO-II/Executive Tier I (100 questions, five sections of 20): Current Affairs, General Studies, Numerical Aptitude, Reasoning, English. "
                  "The notification lists headings only, so the chapters are the SSC ones (tools/add_ssc.py); see content/exams/ib_acio.json",
        "sections": secs,
    }
    print(EXAM, [(s["id"], len(s["chapters"])) for s in secs])


if __name__ == "__main__":
    T = json.loads(TAXO.read_text())
    apply(T)
    TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
