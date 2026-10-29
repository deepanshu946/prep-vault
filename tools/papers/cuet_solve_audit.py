"""Structure of every blind-solve file + agreement of each batch with Prepp's key (a batch written by the wrong script would show ~25%)."""
import json
from pathlib import Path

import cuet_prepp as P

key = {}
for pid, info, d in P.plan(False):
    for s in d["sections"]:
        for q in s["questions"]:
            key[P.sha(q)] = [i + 1 for i, o in enumerate(q["options"]) if o["ok"]]
bad = 0
for f in sorted((P.REPO / "sources/cuet_work/solve_in").glob("*.json")):
    b = json.loads(f.read_text())
    sf = P.DATA / "solve" / f.name
    if not sf.exists():
        print("MISSING", f.stem)
        continue
    s = json.loads(sf.read_text())
    ok = all(q["h"] in s and s[q["h"]] in (1, 2, 3, 4, None) for q in b["questions"]) and len(s) == len(b["questions"])
    ag = sum(1 for q in b["questions"] if s.get(q["h"]) in key.get(q["h"], []))
    n = sum(1 for q in b["questions"] if s.get(q["h"]) is not None)
    rate = 100 * ag / max(1, n)
    if not ok or rate < 70:
        bad += 1
        print("CHECK", f.stem, "structure ok" if ok else "STRUCTURE BAD", f"agree {ag}/{n} = {rate:.0f}%")
print("batches checked; suspicious:", bad)
