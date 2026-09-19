"""Check that every PYQ lands in a section of its exam's practice page (taxonomy.exam_syllabus).

python3 tools/check_sections.py [taxonomy.json]   # default: content/taxonomy.json
Lists questions whose chapter is not in any section of their exam's syllabus; exit 1 if any.
"""
import json, sys
from collections import Counter
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "content"
tax = json.loads(Path(sys.argv[1] if len(sys.argv) > 1 else CONTENT / "taxonomy.json").read_text())
syl = tax.get("exam_syllabus", {})
if not syl:
    sys.exit("taxonomy has no exam_syllabus")
covered = {ex: {c for s in v["sections"] for c in s["chapters"]} for ex, v in syl.items()}
missing = Counter()
for f in sorted(CONTENT.glob("pyq/*/*.json")):
    exam = f.parent.name
    for q in json.loads(f.read_text())["questions"]:
        chap = f"{q['subject']}/{q['chapter']}"
        if chap not in covered.get(exam, ()):
            missing[(exam, chap)] += 1
            print(f"{q['id']}: {chap}/{q['subtopic']} not in any {exam} section | {q['stem'][:60]}")
print(f"{sum(missing.values())} questions outside their exam's sections:", dict(missing))
sys.exit(1 if missing else 0)
