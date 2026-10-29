"""Size of the converted solutions of the kept Prepp papers (to decide whether they need trimming)."""
import statistics
import cuet_prepp as P

lens, big = [], 0
for pid, info, d in P.plan(False):
    for s in d["sections"]:
        for q in s["questions"]:
            n = len(P.render(q["sol"], pid, q["qIndex"] + 1, "x")[0])
            lens.append(n)
            big += n > 3500
print(len(lens), "solutions; total MB", round(sum(lens) / 1e6, 1), "median", statistics.median(lens), "p90", sorted(lens)[int(len(lens) * .9)], "over 3500:", big)
