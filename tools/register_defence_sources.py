#!/usr/bin/env python3
"""Register the civil-services / defence content in content/sources.json (idempotent): the past-paper builders first (the bank builder skips questions that repeat a past paper), then the bank.
Run after the builders:  python3 tools/register_defence_sources.py"""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"
POOLS = ("upsc_cse", "uppsc_pcs", "upsc_ese", "cds", "nda", "capf_ac", "afcat")
reg_path = CONTENT / "sources.json"
reg = json.loads(reg_path.read_text())
rel = lambda fs: sorted(f.relative_to(CONTENT).as_posix() for f in fs)
cse = sorted((CONTENT / "pyq/upsc_cse").glob("*.json"))
entries = {
    "pyq_upsc_cse_anantam": {"kind": "pyq", "exam": "upsc_cse", "year": 2026, "name": "UPSC Civil Services Prelims GS Paper I 2013-2026 (Anantam IAS)",
                             "paper_url": "https://anantamias.com/year-asked-in/2026/", "key_url": "https://upsc.gov.in/examinations/previous-question-papers",
                             "license": "UPSC question papers (public documents) with answer keys and explanations from Anantam IAS (robots.txt: ai-train=yes); reproduced for education",
                             "builder": "tools/papers/pyq_web_anantam.py", "files": rel(f for f in cse if f.stem.endswith("p1") and int(f.stem[:4]) >= 2013), "status": "live"},
    "pyq_upsc_cse_superkalam": {"kind": "pyq", "exam": "upsc_cse", "year": 2026, "name": "UPSC Civil Services Prelims CSAT 2013-2026 and GS Paper I 2011-2012 (SuperKalam); GS keys cross-checked against Anantam",
                                "paper_url": "https://superkalam.com/upsc-prelims/previous-year-question-paper/2026/", "key_url": "https://upsc.gov.in/examinations/previous-question-papers",
                                "license": "UPSC question papers (public documents) with answer keys and explanations from SuperKalam (robots.txt allows crawling); reproduced for education",
                                "builder": "tools/papers/pyq_web_superkalam.py", "files": rel(f for f in cse if f.stem.endswith("p2") or int(f.stem[:4]) < 2013), "status": "live"},
    "pyq_edurev_nda_cds": {"kind": "pyq", "exam": "nda", "year": 2019, "name": "NDA and CDS past papers, first 30 questions of each paper (EduRev)",
                           "paper_url": "https://edurev.in/courses/17159_NDA-National-Defence-Academy-Past-Year-Papers", "key_url": "https://edurev.in/courses/17007_CDS-Combined-Defence-Services-Previous-Years-Papers",
                           "license": "Past-year papers as published (public exams), first 30 questions of each paper, with the site's answer key and explanations; reproduced for education",
                           "builder": "tools/papers/pyq_web_edurev.py", "files": rel(list((CONTENT / "pyq/nda").glob("*.json")) + list((CONTENT / "pyq/cds").glob("*.json"))), "status": "live"},
    "bank_web_defence": {"kind": "bank", "name": "UPSC CSE / UPPSC PCS / UPSC ESE / CDS / NDA / CAPF AC / AFCAT practice questions (EduRev, Examveda, IndiaBIX, IASbaba; non-PYQ)",
                         "paper_url": "https://edurev.in/", "license": "Questions from public practice pages (per-question source_url); answer key and explanation as published there; excludes past-year papers; near-duplicates and label mismatches removed",
                         "builder": "tools/papers/bank_web_defence.py",
                         "files": rel(f for site in ("edurev", "examveda", "indiabix", "anantam", "iasbaba") for f in (CONTENT / f"bank/web_{site}").glob("*.json") if f.stem.split("_")[0] + ("_" + f.stem.split("_")[1] if f.stem.startswith(("upsc_", "uppsc_", "capf_")) else "") in POOLS),
                         "status": "live"},
}
for k, v in entries.items():
    reg.pop(k, None)
    reg[k] = v  # re-inserted at the end, past builders before the bank builder
reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")
for k, v in entries.items():
    print(k, len(v["files"]), "files")
