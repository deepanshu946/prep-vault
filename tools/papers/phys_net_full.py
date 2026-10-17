#!/usr/bin/env python3
"""GATE PH / JEST / TIFR GS physics papers, completed from the full paper PDFs with their real marking schemes: tools/papers/data/<exam>/<paper>.json (written once by
phys_pdf_assemble.py; meta + questions, section / marks / negative already applied) -> content/pyq/<exam>/<paper>.json and the registrations in content/sources.json.
Needs no PDF. Replaces the gate_ph / jest / tifr_ph part of physics_pyq.py (the topic pages only hold ~50 questions of a paper and carried one marks rule for all)."""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
DATA = REPO / "tools/papers/data"
EXAMS = ("gate_ph", "jest", "tifr_ph")


def main():
    reg_f = REPO / "content/sources.json"
    reg = json.loads(reg_f.read_text())
    n = 0
    for exam in EXAMS:
        for f in sorted((DATA / exam).glob("*.json")):
            d = json.loads(f.read_text())
            assert all(q["answer"] is not None or q.get("dropped") for q in d["questions"]), f
            dst = REPO / "content/pyq" / exam / f.name
            dst.parent.mkdir(parents=True, exist_ok=True)
            dst.write_text(json.dumps(d, indent=1, ensure_ascii=False))
            key = f"{exam}_{f.stem}"
            if key in reg:
                reg[key]["builder"] = "tools/papers/phys_net_full.py"
            n += len(d["questions"])
    reg_f.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")
    print(sum(1 for e in EXAMS for _ in (DATA / e).glob("*.json")), "papers", n, "questions")


if __name__ == "__main__":
    main()
