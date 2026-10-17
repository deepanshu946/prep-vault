#!/usr/bin/env python3
"""CSIR NET Physical Sciences papers, complete: tools/papers/data/csir_net/<paper>.json (75 questions each: Part A 20, Part B 25, Part C 30; written once by
csir_pdf_assemble.py from the full paper PDFs + the snbose topic pages, hand-checked, keys from the official key tables) -> content/pyq/csir_net/<paper>.json
and the registrations in content/sources.json. Needs no PDF. Replaces the csir_net part of physics_pyq.py (which only had the questions found on topic pages)."""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
DATA = REPO / "tools/papers/data/csir_net"
MARKS = {"A": 2.0, "B": 3.5, "C": 5.0}  # Joint CSIR-UGC NET: 25% negative marking in every part
ATTEMPT = {"A": 15, "B": 20, "C": 20}  # the real paper asks for this many answers per part
NAMES = {"A": "Part A · General aptitude", "B": "Part B · Physics (core)", "C": "Part C · Physics (advanced)"}
URL = "https://snboseplc.com/previous-year-question-papers-csir-net-gate-jest-tifr-and-iit-jam-in-physics/"


def build(paper):
    d = json.loads((DATA / f"{paper}.json").read_text())
    qs = []
    for x in d["questions"]:
        assert x["chapter"] and x["subtopic"] and x["stem"].strip() and "??" not in x["stem"] + "".join(x["options"]), (paper, x["n"], "unfinished")
        assert x.get("dropped") or (len(x["options"]) == 4 and x["answer"] is not None), (paper, x["n"], "needs 4 options and a key")
        m = MARKS[x["part"]]
        q = {"id": f"csir_net-{paper}-q{x['n']:02d}", "number": x["n"], "section": x["part"], "subject": x["subject"], "chapter": x["chapter"], "subtopic": x["subtopic"],
             "type": "mcq", "marks": m, "negative": round(m * 0.25, 4), "stem": x["stem"], "options": x["options"], "answer": x["answer"], "solution": "", "images": [],
             "reviewed": False, "verification": "source_key", "source_url": URL}
        for k in ("alt_answers", "flag", "dropped"):
            if x.get(k):
                q[k] = x[k]
        qs.append(q)
    n = {p: sum(q["section"] == p for q in qs) for p in "ABC"}
    meta = {"source": f"CSIR NET Physical Sciences {d['label']} {d['year']}", "exam": "csir_net", "year": d["year"], "paper": paper, "label": d["label"], "duration_min": 180,
            "total_marks": sum(q["marks"] for q in qs if not q.get("dropped")), "option_labels": "ABCD", "practice": True, "draft": False, "source_url": URL, "key_url": URL,
            "license": "Questions of the official paper as reproduced by S. N. Bose Physics Learning Center (snboseplc.com); answer keys are the official CSIR-UGC / NTA final keys printed with the paper; no worked solutions",
            "sections": [{"id": p, "name": NAMES[p], "type": "mcq", "attempt": ATTEMPT[p], "count": n[p]} for p in "ABC"], "negative_fraction": {"mcq": 0.25, "msq": 0, "nat": 0},
            "msq_scoring": "all-or-nothing",
            "notes": (f"All {len(qs)} questions of the paper in their original order and parts (A {n['A']}, B {n['B']}, C {n['C']}). The real paper asks for 15 of Part A, 20 of Part B and 20 "
                      "of Part C (maximum 200 marks); the mock lets you answer every question, so its total is the sum of all questions. Marks per question: A 2, B 3.5, C 5; 25% negative marking.")}
    f = REPO / "content/pyq/csir_net" / f"{paper}.json"
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False))
    return meta, len(qs)


def main():
    out = {p.stem: build(p.stem) for p in sorted(DATA.glob("*.json"))}
    reg_f = REPO / "content/sources.json"
    reg = json.loads(reg_f.read_text())
    for paper, (meta, n) in out.items():
        reg[f"csir_net_{paper}"] = {"kind": "pyq", "exam": "csir_net", "year": meta["year"], "name": meta["source"], "paper_url": URL, "key_url": URL, "license": meta["license"],
                                    "builder": "tools/papers/csir_net_full.py", "files": [f"pyq/csir_net/{paper}.json"], "status": "live"}
    reg_f.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")
    print(len(out), "papers", sum(n for _, n in out.values()), "questions")


if __name__ == "__main__":
    main()
