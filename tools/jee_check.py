"""Per-paper sanity report: python3 tools/jee_check.py <exam> <paper> [q ...]   (exam = jee_main | jee_adv)
Prints structure, answer distribution, dropped/flags, image sizes, review.todo() equality, and the stored answer of the given question numbers."""
import collections, json, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO))
from ingestion import review  # noqa: E402

exam, paper, want = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3:]]
d = json.loads((REPO / f"content/pyq/{exam}/{paper}.json").read_text())
qs, m = d["questions"], d["meta"]
print(f"{paper}: {len(qs)} questions, total_marks {m['total_marks']}, sections {[(s['id'], s['type'], s.get('attempt_limit')) for s in m['sections']]}")
by = collections.OrderedDict()
for q in qs:
    by.setdefault((q["subject"], q["type"]), []).append(q["number"])
print("blocks:", {f"{s}/{t}": (v[0], v[-1], len(v)) for (s, t), v in by.items()})
mc = [q["answer"] for q in qs if q["type"] in ("mcq",) and q.get("answer") is not None]
print("mcq answer distribution:", dict(sorted(collections.Counter(mc).items())), "| dropped:", [q["number"] for q in qs if q.get("dropped")])
big = [(q["id"], (REPO / "content" / q["stem"][q["stem"].index("(") + 1:-1]).stat().st_size) for q in qs]
print("images:", len(big), "max KB", max(s for _, s in big) // 1000)
todo = review.todo(d)
print("review.todo:", len(todo), "of", len(qs), "OK" if len(todo) == len(qs) else "MISMATCH")
for n in want:
    q = next(x for x in qs if x["number"] == n)
    print(f"  q{n}: {q['subject']} {q['type']} answer={q.get('answer')} {'(option ' + str(q['answer'] + 1) + ')' if q['type'] == 'mcq' and q.get('answer') is not None else ''}")
