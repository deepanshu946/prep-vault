#!/usr/bin/env python3
"""What is still to do on EduRev: per pool, discovered tests (minus skipped courses) vs scraped files, and whether the figures were downloaded."""
import glob, json, os
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SKIP = {"20144"}
disc = json.loads((REPO / "sources/syllabus/defence/edurev_tests.json").read_text())
for pool, courses in disc.items():
    ids = {i for slug, c in courses.items() if slug.split("_")[0] not in SKIP for t in c.values() for i in t["tests"]}
    have = {os.path.basename(f)[:-5] for f in glob.glob(str(REPO / f"sources/web/edurev/{pool}/*.json")) if not f.endswith("labels.json")}
    qs = sum(len(json.load(open(f))["questions"]) for f in glob.glob(str(REPO / f"sources/web/edurev/{pool}/*.json")) if not f.endswith("labels.json"))
    left = ids - have
    # figures: a test whose images are not on disk yet
    nimg = sum(1 for f in glob.glob(str(REPO / f"sources/web/edurev/{pool}/*.json")) if not f.endswith("labels.json") for q in json.load(open(f))["questions"] if q.get("stem_imgs") or any(q.get("opt_imgs") or []))
    print(f"{pool}: discovered {len(ids)}, scraped {len(have)} ({qs} questions, {nimg} with figures), still to fetch {len(left)}")
