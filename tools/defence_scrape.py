#!/usr/bin/env python3
"""Scrape the EduRev tests listed by tools/defence_edurev.py for one pool (skips tests already on disk), optionally one shard of N so a few streams can run side by side
(EduRev blocked us at ~8 parallel workers: keep the total of streams at 4 or fewer).
    python3 tools/defence_scrape.py <pool> [shard n_shards]
"""
import json, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
pool = sys.argv[1]
shard, n = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, 1)
d = json.loads((REPO / "sources/syllabus/defence/edurev_tests.json").read_text())[pool]
have = {p.stem for p in (REPO / f"sources/web/edurev/{pool}").glob("*.json")}
SKIP_COURSES = {"20144"}  # "Famous Books ... Summary Tests": quizzes on books (1,942 tests), not on the exam syllabus
ids = sorted({i for slug, c in d.items() if slug.split("_")[0] not in SKIP_COURSES for t in c.values() for i in t["tests"]} - have, key=int)[shard::n]
print(pool, "shard", shard, "of", n, ":", len(ids), "tests", flush=True)
for i in range(0, len(ids), 40):  # chunks: one process per 40 tests keeps the output flowing
    subprocess.run([sys.executable, "-u", str(REPO / "tools/scrape_edurev.py"), pool, "--trust", *ids[i:i + 40]], check=False)
