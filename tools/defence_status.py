#!/usr/bin/env python3
"""Progress of the civil-services / defence scrapes: discovered EduRev tests vs scraped files, other sources' file and question counts. Prints a few lines."""
import glob, json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
disc = json.loads((REPO / "sources/syllabus/defence/edurev_tests.json").read_text())
for pool in ("nda", "cds", "afcat", "capf_ac", "upsc_ese", "uppsc_pcs", "upsc_cse"):
    d = disc.get(pool, {})
    n = len({i for c in d.values() for t in c.values() for i in t["tests"]})
    files = glob.glob(str(REPO / f"sources/web/edurev/{pool}/*.json"))
    q = sum(len(json.load(open(f))["questions"]) for f in files)
    print(f"edurev {pool}: {len(d)} courses discovered, {n} tests, {len(files)} scraped, {q} questions")
for site in ("examveda", "indiabix", "mcqmate", "anantam"):
    for d in sorted(glob.glob(str(REPO / f"sources/web/{site}/*/"))):
        files = [f for f in glob.glob(d + "*.json") if not f.endswith("labels.json") and "/_" not in f]
        if files:
            print(f"{site} {Path(d).name}: {len(files)} files, {sum(len(json.load(open(f))['questions']) for f in files)} questions")
