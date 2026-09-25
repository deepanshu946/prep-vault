"""Print stored answers: python3 tools/jee_answers.py <paper>:<q>[,<q>...] ...   e.g. 20230415s1:1,30  (mcq -> 'option n' (1-based), nat -> number)"""
import json, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
for arg in sys.argv[1:]:
    slug, qs = arg.split(":")
    d = json.loads((REPO / f"content/pyq/{'jee_adv' if 'p' in slug[4:5] else 'jee_main'}/{slug}.json").read_text())
    by = {q["number"]: q for q in d["questions"]}
    out = []
    for n in qs.split(","):
        q = by[int(n)]
        a = q.get("answer")
        out.append(f"q{n}={'option ' + str(a + 1) if q['type'] == 'mcq' and a is not None else a}")
    print(slug, " ".join(out))
