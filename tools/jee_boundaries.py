"""Montage of the boundary images of a paper for eyeballing the subject blocks: python3 tools/jee_boundaries.py <exam> <paper> out.png
Picks the first and last question of every (subject, type) block, in paper order."""
import json, sys
from pathlib import Path

import jee_montage as M

REPO = Path(__file__).resolve().parent.parent
exam, paper, out = sys.argv[1:4]
qs = json.loads((REPO / f"content/pyq/{exam}/{paper}.json").read_text())["questions"]
picks, prev = [], None
for i, q in enumerate(qs):
    key = (q["subject"], q["type"])
    if key != prev:
        picks.append(i)
        if i:
            picks.append(i - 1)
        prev = key
picks.append(len(qs) - 1)
if "--only" in sys.argv:  # one subject at a time keeps the montage readable
    picks = [i for i in picks if qs[i]["subject"] == sys.argv[sys.argv.index("--only") + 1]]
picks = sorted(set(picks))
paths = [str(REPO / "content" / qs[i]["stem"][qs[i]["stem"].index("(") + 1:-1]) for i in picks]
print(paper, "boundary questions:", [(qs[i]["number"], qs[i]["subject"], qs[i]["type"]) for i in picks])
M.montage(out, paths, cols=2, half="--half" in sys.argv)
