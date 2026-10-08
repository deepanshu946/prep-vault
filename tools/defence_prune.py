#!/usr/bin/env python3
"""Remove scraped EduRev files of courses that are not exam material (tools/defence_scrape.py SKIP_COURSES) so they never reach the bank builder."""
import glob, json, os, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
disc = json.loads((REPO / "sources/syllabus/defence/edurev_tests.json").read_text())
SKIP = {"20144"}
for pool, courses in disc.items():
    bad = {i for slug, c in courses.items() if slug.split("_")[0] in SKIP for t in c.values() for i in t["tests"]}
    n = 0
    for f in glob.glob(str(REPO / f"sources/web/edurev/{pool}/*.json")):
        if os.path.basename(f)[:-5] in bad and not f.endswith("labels.json"):
            os.remove(f)
            n += 1
    print(pool, "removed", n, "files of skipped courses;", len(glob.glob(str(REPO / f"sources/web/edurev/{pool}/*.json"))), "kept")
