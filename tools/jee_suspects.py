"""List per-question subject outliers recorded in reports/jee_2015_2023_subjects.json: python3 tools/jee_suspects.py [year ...]
A suspect = a question whose block subject has no keyword while another subject has strong evidence. Topic overlap is normal (photoelectric effect is Chemistry in JEE, so is
nuclear chemistry), so this is a review list, not an error list. Edge = within 2 questions of a subject boundary."""
import json, sys
from pathlib import Path

ev = json.loads((Path(__file__).resolve().parent.parent / "reports/jee_2015_2023_subjects.json").read_text())
years = [a for a in sys.argv[1:] if a.isdigit()]
tot = 0
for slug, e in sorted(ev.items()):
    if slug.startswith("adv-") or (years and slug[:4] not in years):
        continue
    if e.get("status") != "ok":
        print(f"{slug}: STATUS {e.get('status')}: {str(e.get('reason'))[:150]}")
        continue
    sus = e.get("suspect_questions")
    if sus is None:
        print(f"{slug}: (no suspect data, rebuild)")
        continue
    if not sus:
        continue
    bl = e["blocks"]
    edge = lambda q: any(abs(q - a) <= 2 or abs(q - b) <= 2 for a, b in bl.values())
    tot += 1
    print(f"{slug}: " + ", ".join(f"q{s['q']}{'*' if edge(s['q']) else ''}({s['block_subject']}->{s['looks_like']} {max(v for k, v in s['scores'].items() if k != s['block_subject'])}/{s['scores'][s['block_subject']]})" for s in sus))
print(f"\n{tot} papers with suspects (* = at a block edge)")
