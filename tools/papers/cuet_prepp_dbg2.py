"""2025 Accountancy: the questions where Prepp's key differs from the NTA final key (position-matched: the 2025 option order looks preserved here)."""
import cuet_prepp as P
import pymupdf

toks = pymupdf.open(P.REPO / "sources/cuet_work/dl25/Accountancy.pdf")[0].get_text().split()
keys, i = {}, toks.index("Key") + 1
while i + 1 < len(toks):
    if len(toks[i]) == 12 and toks[i].isdigit() and toks[i + 1] in "1234":
        keys[int(toks[i])] = int(toks[i + 1])
        i += 2
    else:
        i += 1
first = min(keys)
d = [d for _, d in P.papers() if "Accountancy" in d["name"] and "2025" in d["name"]][0]
qs = [q for s in d["sections"] for q in s["questions"]]
for pos in (10, 12, 18, 29, 42, 44, 45, 48, 49, 50):
    q = qs[pos - 1]
    mine = [k + 1 for k, o in enumerate(q["options"]) if o["ok"]]
    print(f"--- Q{pos} Prepp key {mine} NTA key {keys.get(first + pos - 1)} solution: {P.md(q['sol'])[0][:60]!r}")
    print(P.md(q["text"])[0][:330])
    for k, o in enumerate(q["options"], 1):
        print("   ", k, P.md(o["c"], True)[0][:90])
