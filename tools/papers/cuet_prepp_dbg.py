"""Show the questions behind the audit findings: empty options, short solutions, leftover html."""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent.parent / "content/pyq/cuet_ug"
for f in sorted(root.glob("*.json")):
    for q in json.loads(f.read_text())["questions"]:
        why = []
        if any(not o.strip() for o in q["options"]):
            why.append("emptyopt")
        if len(q["solution"]) < 40:
            why.append("shortsol")
        for fld in [q["stem"], q["solution"]] + q["options"]:
            m = re.search(r"</?(p|div|br|table|tr|td|span|img|b|i|strong|em|sub|sup|ul|li|h\d|small|latex|figure)\b[^>]*>", fld)
            if m:
                why.append("html " + fld[max(0, m.start() - 30):m.start() + 60].replace("\n", " "))
                break
        if why:
            print(q["id"], why, "|", q["stem"][:80].replace("\n", " "), "|", [o[:25] for o in q["options"]], "|", repr(q["solution"][:80]))
