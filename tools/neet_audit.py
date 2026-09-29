"""Audit sheet for a NEET paper: every question that has figure boxes (final boxes from tools/jee_text/neet_ug/<paper>.json) drawn in red,
and optionally a random sample of text-only questions.   .venv/bin/python tools/neet_audit.py <paper> [--sample N]
Writes data/pilot/neet_<paper>/figs.json + audit_*.png sheets (12 questions each) to look at with the image viewer."""
import json, random, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
paper = sys.argv[1]
sample = int(sys.argv[sys.argv.index("--sample") + 1]) if "--sample" in sys.argv else 0
ent = json.loads((REPO / "tools" / "jee_text" / "neet_ug" / f"{paper}.json").read_text())
d = REPO / "data" / "pilot" / f"neet_{paper}"
d.mkdir(parents=True, exist_ok=True)
figs = {str(int(k[1:])): [{"box": b} for b in e["figs"]] for k, e in ent.items() if e.get("figs")}
(d / "figs.json").write_text(json.dumps(figs))
nums = sorted(int(n) for n in figs)
if sample:
    random.seed(7)
    nums += sorted(random.sample([int(k[1:]) for k, e in ent.items() if not e.get("figs")], sample))
for i in range(0, len(nums), 12):
    out = d / f"audit_{i // 12}.png"
    subprocess.run([sys.executable, str(REPO / "tools" / "neet_sheet.py"), paper, str(out)] + [str(n) for n in nums[i:i + 12]], check=True)
print(len(figs), "figure questions;", len(nums), "in", (len(nums) + 11) // 12, "sheets ->", d)
