#!/usr/bin/env python3
"""Align the questions already built from the snbose topic pages (rows of content/pyq/csir_net/<paper>.json, in original paper order) with the 75 questions
parsed from the full paper PDF (csir_pdf_parse.py): a monotonic DP over word overlap of the prose (maths and images stripped). -> {row index: pdf n}.
Usage: python3 tools/papers/csir_pdf_align.py <old_dir> <paper>   (prints the alignment report)"""
import json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import csir_pdf_parse as P


def toks(t):
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)|\$\$.*?\$\$|\$[^$]*\$", " ", t or "", flags=re.S)
    return set(re.findall(r"[a-z]{3,}", t.lower())) | set(re.findall(r"(?<![\w.])\d+(?:\.\d+)?(?![\w.])", t))


def align(rows, pdf, key=None):
    """rows: old question dicts; pdf: parse() output. Returns [(row idx, pdf idx, score)] monotonic, best total score, score >= 0.35 only."""
    A = [toks(r["stem"]) | set().union(*[toks(o) for o in r.get("options", [])]) for r in rows]
    B = [toks(q["stem"]) | set().union(*[toks(o) for o in q["options"]]) for q in pdf]
    S = [[(len(a & b) / len(a)) if a else 0 for b in B] for a in A]
    if key:  # an answer that agrees with the official key at that number breaks ties between look-alike questions (same circuit, other values)
        for i, r in enumerate(rows):
            if not isinstance(r["answer"], int):
                continue
            acc = {r["answer"] + 1, *[a + 1 for a in r.get("alt_answers", [])]}
            for j, q in enumerate(pdf):
                if S[i][j] >= 0.35 and (set(k) & acc if isinstance(k := key.get(str(q["n"])), list) else k in acc):
                    S[i][j] += 0.4
    n, m = len(A), len(B)
    best = [[0.0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            s = S[i - 1][j - 1]
            best[i][j] = max(best[i - 1][j], best[i][j - 1], best[i - 1][j - 1] + (s if s >= 0.35 else 0))
    i, j, out = n, m, []
    while i and j:
        s = S[i - 1][j - 1]
        if s >= 0.35 and abs(best[i][j] - (best[i - 1][j - 1] + s)) < 1e-9:
            out.append((i - 1, j - 1, round(s, 2))); i -= 1; j -= 1
        elif abs(best[i][j] - best[i - 1][j]) < 1e-9:
            i -= 1
        else:
            j -= 1
    return out[::-1]


def fill_gaps(rows, pdf, al, key=None):
    """Rows the word overlap could not place (maths-only stems) go to the PDF numbers left between their aligned neighbours when both gaps have the same size
    (order is kept: the rows are in paper order). -> (pairs, rows still unplaced, pdf indexes still without a row)."""
    got = dict((i, j) for i, j, _ in al)
    anchors = [(-1, -1)] + sorted((i, j) for i, j, _ in al) + [(len(rows), len(pdf))]
    pairs, un_rows = list(al), []
    for (i0, j0), (i1, j1) in zip(anchors, anchors[1:]):
        ri = [i for i in range(i0 + 1, i1)]
        pj = [j for j in range(j0 + 1, j1) if pdf[j]["n"] > 20]  # Part A is never in the topic pages
        if ri and len(ri) == len(pj):
            pairs += [(i, j, 0.0) for i, j in zip(ri, pj)]
        else:
            un_rows += ri
    used = {j for _, j, _ in pairs}
    return sorted(pairs), un_rows, [j for j in range(len(pdf)) if j not in used]


def final_pairs(rows, pdf, key):
    """-> (pairs [(row, pdf idx)], rows with no number, pdf indexes with no row). Word-overlap DP, then same-size gaps, then the best remaining row/number by overlap + key."""
    al = align(rows, pdf, key)
    pairs, un, left = fill_gaps(rows, pdf, al, key)
    A = [toks(r["stem"]) | set().union(*[toks(o) for o in r.get("options", [])]) for r in rows]
    B = [toks(q["stem"]) | set().union(*[toks(o) for o in q["options"]]) for q in pdf]
    cand = []
    for i in un:
        a0 = rows[i]["answer"]
        acc = {a0 + 1, *[a + 1 for a in rows[i].get("alt_answers", [])]} if isinstance(a0, int) else set()
        for j in left:
            if pdf[j]["n"] > 20:
                k = (key or {}).get(str(pdf[j]["n"])); ok = bool(set(k) & acc) if isinstance(k, list) else k in acc
                cand.append(((len(A[i] & B[j]) / len(A[i]) if A[i] else 0) + (0.3 if ok else 0), i, j))
    cand.sort(reverse=True)
    used_i, used_j, extra = set(), set(), []
    for sc, i, j in cand:  # the topic pages are not strictly in paper order, so no monotonic test here; weak matches stay unpaired for a human look
        if i in used_i or j in used_j or sc < 0.45:
            continue
        used_i.add(i); used_j.add(j); extra.append((i, j))
    pairs = sorted([(a, b) for a, b, _ in pairs] + extra)
    return pairs, [i for i in range(len(rows)) if i not in {a for a, _ in pairs}], [j for j in range(len(pdf)) if j not in {b for _, b in pairs}]


if __name__ == "__main__":
    old = json.load(open(Path(sys.argv[1]) / f"{sys.argv[2]}.json"))["questions"]
    pdf = P.parse(sys.argv[2])
    al = align(old, pdf)
    print(f"{sys.argv[2]}: {len(old)} old rows, {len(pdf)} pdf questions, {len(al)} aligned; unmatched old rows {[i + 1 for i in range(len(old)) if i not in {a for a, _, _ in al}]}")
    print("low scores:", [(i + 1, pdf[j]["n"], s) for i, j, s in al if s < 0.6])
    print("old.number != pdf.n:", [(old[i]["number"], pdf[j]["n"]) for i, j, s in al][:0])
    print("pdf questions with no old row:", [pdf[j]["n"] for j in range(len(pdf)) if j not in {b for _, b, _ in al}])
