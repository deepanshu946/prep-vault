"""Print a few converted Prepp questions: one with a table, one with picture options, one with a passage, one with LaTeX."""
import cuet_prepp as P

want = {"table": lambda t, o: "|" in t and "---" in t, "images": lambda t, o: any("![" in x for x in o), "passage": lambda t, o: False, "latex": lambda t, o: t.count("$") >= 4}
got = {}
for pid, info, d in P.plan(False):
    for s in d["sections"]:
        for q in s["questions"]:
            n = q["qIndex"] + 1
            t = P.render(q["text"], pid, n, "s")[0]
            o = [P.render(x["c"], pid, n, f"o{i}-", True)[0] for i, x in enumerate(q["options"], 1)]
            for k, f in want.items():
                if k not in got and (f(t, o) or (k == "passage" and q["parent"])):
                    got[k] = (pid, n, (P.render(q["parent"], pid, n, "p")[0][:200] + "\n>>> " if q["parent"] else "") + t, o, [i + 1 for i, x in enumerate(q["options"]) if x["ok"]], P.render(q["sol"], pid, n, "x")[0][:500])
for k, (pid, n, t, o, a, sol) in got.items():
    print("=" * 20, k, pid, n)
    print(t[:900])
    print(o, "KEY", a)
    print("SOL:", sol)
