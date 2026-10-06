#!/usr/bin/env python3
"""CA Foundation bank scrapes -> only Paper 3 (Quantitative Aptitude) and Paper 4 (Business Economics) stay in sources/web/edurev/ca_foundation/.
Accounting, Business Laws and anything else is moved to sources/web/edurev/ca_foundation_other/ (not read by the bank builder). Paper 4 files get subject ca-econ in
sources/web/edurev/ca_foundation.subjects.json (the builder infers Paper 3's subject - Business Mathematics / Logical Reasoning / Statistics - from the PYQs).
EduRev files the mock tests under "Mock Tests & Past Year Papers": that is a course title, not a past paper, so the words are dropped from `course` (tools/weblib.py skips pages that call themselves past papers).
    python3 tools/ca_bank_sort.py
"""
import json, re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "sources/web/edurev"
P3 = re.compile(r"Quantitative Aptitude|Business Mathematics|Business Maths|Logical Reasoning|Statistics|Quantitative", re.I)
P4 = re.compile(r"Business Economics|\bEconomics\b", re.I)
OTHER = re.compile(r"Accounting|Accounts|Business Laws?|Law\b|Contract|Partnership|Indian Contract|Sale of Goods|Companies Act|Depreciation|Journal|Ledger|Trial Balance|Debenture|Bank Reconciliation|Final Accounts|Rectification|Bill of Exchange", re.I)


def paper_of(d):
    parts = [x.strip() for x in d["course"].split("›")]
    where = " › ".join(parts[-3:-1]) + " " + d["title"]  # the course and topic names, not the site's root menu
    if re.search(r"Quantitative Aptitude for CA Foundation|Quantitative Aptitude", where):
        return 3
    if re.search(r"Business Economics for CA Foundation|Business Economics", where):
        return 4
    if re.search(r"Business Laws? for CA Foundation|Accounting for CA Foundation", where):
        return 0
    t = d["title"]  # mock tests / crash course / docs: decide by the title
    if OTHER.search(t):
        return 0
    if P3.search(t):
        return 3
    if P4.search(t):
        return 4
    return 0


def main():
    src = ROOT / "ca_foundation"
    oth = ROOT / "ca_foundation_other"
    oth.mkdir(exist_ok=True)
    subj, n = {}, {3: 0, 4: 0, 0: 0}
    for f in sorted(src.glob("*.json")):
        d = json.loads(f.read_text())
        p = paper_of(d)
        n[p] += len(d["questions"])
        if p == 0:
            shutil.move(str(f), oth / f.name)
            continue
        if "Past Year Papers" in d["course"]:
            d["course"] = d["course"].replace("Mock Tests & Past Year Papers", "Mock Tests")
            f.write_text(json.dumps(d, indent=1, ensure_ascii=False))
        if p == 4:
            subj[f.stem] = "ca-econ"
    (ROOT / "ca_foundation.subjects.json").write_text(json.dumps(subj, indent=1) + "\n")
    print("questions: Paper 3", n[3], "| Paper 4", n[4], "| moved away (accounting, law, other)", n[0])


if __name__ == "__main__":
    main()
