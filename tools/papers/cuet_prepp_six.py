"""Raw Prepp text/options/solution of the questions whose options were lost (the 6 'left out of scoring')."""
import json
import re
from pathlib import Path

import cuet_prepp as P

dropped = {}
for f in (P.REPO / "content/pyq/cuet_ug").glob("2*.json"):
    for q in json.loads(f.read_text())["questions"]:
        if q.get("dropped") and "options missing" in q.get("flag", ""):
            dropped.setdefault(f.stem, []).append(q["number"])
print(dropped)
for pid, info, d in P.plan(False):
    for n in dropped.get(pid, []):
        q = next(x for s in d["sections"] for x in s["questions"] if x["qIndex"] + 1 == n)
        print("=" * 30, pid, n)
        print("TEXT:", repr(q["text"][:600]))
        for i, o in enumerate(q["options"], 1):
            print(f"OPT{i} ok={o['ok']}:", repr(o["c"][:700]))
        print("SOL:", repr(P.md(q["sol"])[0][:700]))
