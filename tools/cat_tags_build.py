#!/usr/bin/env python3
"""Writes tools/cat_tags/<paper>.json = {qNN: {"subject", "chapter", "subtopic"}} for every CAT question: VARC by the wording rules (tools/cat_tag_rules.py), DILR by set
and QA question by question (decided by reading each question; the tables below are those decisions). Every tag is checked against content/taxonomy.json.
The tags are applied to the content with `python -m ingestion review tags tools/cat_tags/<paper>.apply.json` once a paper's text has been reviewed (see ingestion/review.py).
Run: .venv/bin/python tools/cat_tags_build.py
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO))
import cat_crosscheck as X  # noqa: E402
import cat_tag_rules as T  # noqa: E402

QA = {  # short code -> (chapter, subtopic)
    "pct": ("arithmetic", "percentages"), "pl": ("arithmetic", "profit-loss"), "rp": ("arithmetic", "ratio-proportion"), "mix": ("arithmetic", "mixtures"), "tsd": ("arithmetic", "tsd"),
    "tw": ("arithmetic", "time-work"), "int": ("arithmetic", "interest"), "avg": ("arithmetic", "averages"),
    "lin": ("algebra", "linear-equations"), "quad": ("algebra", "quadratic-polynomials"), "ineq": ("algebra", "inequalities-modulus"), "fun": ("algebra", "functions-graphs"),
    "log": ("algebra", "logs-indices"), "prog": ("algebra", "progressions"), "max": ("algebra", "max-min"),
    "tri": ("geometry", "triangles"), "cir": ("geometry", "circles"), "pol": ("geometry", "polygons"), "coord": ("geometry", "coordinate-geometry"), "trig": ("geometry", "trigonometry"),
    "m2": ("mensuration", "mensuration-2d"), "m3": ("mensuration", "mensuration-3d"),
    "div": ("number-system", "divisibility-remainders"), "hcf": ("number-system", "hcf-lcm"), "fac": ("number-system", "factors-primes"), "base": ("number-system", "base-systems"),
    "dig": ("number-system", "digits-cyclicity"), "isol": ("number-system", "integer-solutions"),
    "pc": ("modern-math", "permutation-combination"), "prob": ("modern-math", "probability"), "set": ("modern-math", "set-theory"), "cnt": ("modern-math", "counting"),
}
DILR = {  # short code -> (chapter, subtopic)
    "tab": ("data-interpretation", "tables"), "bar": ("data-interpretation", "bar-line-charts"), "oth": ("data-interpretation", "other-charts"), "cas": ("data-interpretation", "caselets"),
    "lin": ("arrangements", "linear"), "grid": ("arrangements", "grid"), "grp": ("arrangements", "grouping-selection"), "sch": ("arrangements", "scheduling"),
    "rr": ("games-tournaments", "round-robin"), "sco": ("games-tournaments", "scoring"),
    "rule": ("puzzles-logic", "conditional-rules"), "alloc": ("puzzles-logic", "allocation"), "num": ("puzzles-logic", "number-puzzles"), "bin": ("puzzles-logic", "binary-logic"),
    "route": ("networks-routes", "routes"), "venn": ("sets-venn", "venn"),
}

# DILR sets: "first-last code" (running question numbers of the paper)
DILR_SETS = {
    "20241124s1": "25-29 rr, 30-33 alloc, 34-37 bar, 38-41 oth, 42-46 rule",
    "20241124s2": "25-28 route, 29-33 grid, 34-37 bar, 38-41 oth, 42-46 grp",
    "20241124s3": "25-29 bar, 30-33 bar, 34-37 tab, 38-42 grid, 43-46 tab",
    "20221127s1": "25-29 route, 30-34 alloc, 35-39 num, 40-44 venn",
    "20211128s1": "25-28 alloc, 29-34 sch, 35-38 bar, 39-44 grid",
    "20201129s2": "27-32 sch, 33-38 tab, 39-42 lin, 43-46 grid, 47-50 tab",
    "20201129s3": "27-32 sco, 33-36 bin, 37-40 venn, 41-44 tab, 45-50 grid",
    "20191124s1": "35-38 alloc, 39-42 route, 43-46 bar, 47-50 oth, 51-54 lin, 55-58 sco, 59-62 num, 63-66 grp",
    "20191124s2": "35-38 oth, 39-42 sco, 43-46 cas, 47-50 venn, 51-54 grp, 55-58 sch, 59-62 oth, 63-66 grid",
}
QA_TAGS = {
    "20241124s1": "47 tsd, 48 pc, 49 cir, 50 rp, 51 prog, 52 int, 53 log, 54 quad, 55 pc, 56 rp, 57 div, 58 lin, 59 pl, 60 log, 61 quad, 62 cnt, 63 mix, 64 log, 65 m3, 66 coord, 67 avg, 68 tw",
    "20241124s2": "47 quad, 48 fun, 49 log, 50 quad, 51 cir, 52 prog, 53 mix, 54 fac, 55 pol, 56 coord, 57 lin, 58 pct, 59 div, 60 pl, 61 ineq, 62 avg, 63 log, 64 tsd, 65 pc, 66 int, 67 tw, 68 ineq",
    "20241124s3": "47 avg, 48 ineq, 49 prog, 50 pc, 51 ineq, 52 div, 53 lin, 54 log, 55 tsd, 56 set, 57 fun, 58 tw, 59 mix, 60 pol, 61 tri, 62 log, 63 pct, 64 m2, 65 int, 66 log, 67 pct, 68 pl",
    "20221127s1": "45 rp, 46 ineq, 47 avg, 48 div, 49 rp, 50 coord, 51 int, 52 avg, 53 mix, 54 pl, 55 pol, 56 pol, 57 quad, 58 isol, 59 set, 60 tsd, 61 pl, 62 isol, 63 ineq, 64 fun, 65 prog, 66 pc",
    "20211128s1": "45 int, 46 quad, 47 avg, 48 pl, 49 tw, 50 pc, 51 log, 52 rp, 53 pol, 54 prog, 55 ineq, 56 avg, 57 ineq, 58 rp, 59 mix, 60 cir, 61 tsd, 62 prog, 63 dig, 64 m2, 65 lin, 66 tw",
    "20201129s2": "51 isol, 52 pl, 53 max, 54 tsd, 55 set, 56 ineq, 57 log, 58 tsd, 59 pc, 60 avg, 61 int, 62 tri, 63 tsd, 64 m2, 65 max, 66 lin, 67 quad, 68 log, 69 tw, 70 pct, 71 prog, 72 cir, 73 cir, 74 rp, 75 lin, 76 tsd",
    "20201129s3": "51 div, 52 coord, 53 mix, 54 pol, 55 tsd, 56 fun, 57 pc, 58 coord, 59 lin, 60 log, 61 tw, 62 prog, 63 tsd, 64 pl, 65 log, 66 tsd, 67 lin, 68 cir, 69 quad, 70 cnt, 71 isol, 72 pct, 73 int, 74 avg, 75 fac, 76 log",
    "20191124s1": "67 pct, 68 log, 69 pc, 70 set, 71 cir, 72 pct, 73 pol, 74 coord, 75 fun, 76 prog, 77 int, 78 quad, 79 pl, 80 tsd, 81 tw, 82 prog, 83 fun, 84 pct, 85 tsd, 86 prog, 87 cir, 88 tsd, 89 int, 90 log, 91 mix, 92 log, 93 m3, 94 coord, 95 ineq, 96 tw, 97 ineq, 98 m2, 99 fun, 100 avg",
    "20191124s2": "67 pl, 68 log, 69 max, 70 log, 71 prog, 72 cir, 73 log, 74 lin, 75 mix, 76 pct, 77 tri, 78 prog, 79 pct, 80 tri, 81 quad, 82 avg, 83 rp, 84 pl, 85 prog, 86 dig, 87 fac, 88 tsd, 89 pol, 90 tw, 91 quad, 92 int, 93 isol, 94 tsd, 95 m3, 96 rp, 97 m3, 98 fun, 99 tsd, 100 isol",
}


def parse(spec, codes, ranges=False):
    out = {}
    for part in spec.split(","):
        a, code = part.split()
        lo, hi = (int(x) for x in a.split("-")) if "-" in a else (int(a),) * 2
        for n in range(lo, hi + 1):
            out[n] = codes[code]
    return out


def main():
    tax = json.loads((REPO / "content/taxonomy.json").read_text())
    valid = {(s["id"], c["id"]): set(c["subtopics"]) for s in tax["subjects"] for c in s["chapters"]}
    (REPO / "tools/cat_tags").mkdir(exist_ok=True)
    report = {}
    for slug in DILR_SETS:
        o = X.ours(slug)
        by_num = {}  # running question number (qNN) -> key
        doc = json.loads((REPO / f"content/pyq/cat/{slug}.json").read_text())
        for q in doc["questions"]:
            by_num[int(q["id"].rsplit("-q", 1)[1])] = (q["id"].rsplit("-", 1)[1], q["section"])
        dil, qa = parse(DILR_SETS[slug], DILR), parse(QA_TAGS[slug], QA)
        tags, missing = {}, []
        for n, (k, sec) in sorted(by_num.items()):
            if sec == "varc":
                t = T.varc_tag(o[k])
            elif sec == "dilr":
                t = dil.get(n)
            else:
                t = qa.get(n)
            if t is None:
                missing.append(k)
                continue
            assert t[1] in valid.get((sec, t[0]), ()), f"{slug} {k}: {sec}/{t} is not in the taxonomy"
            tags[k] = {"subject": sec, "chapter": t[0], "subtopic": t[1]}
        (REPO / "tools/cat_tags" / f"{slug}.json").write_text(json.dumps(tags, indent=1))
        report[slug] = (len(tags), len(by_num), missing)
        print(slug, f"{len(tags)}/{len(by_num)} tagged", "missing:", missing)


if __name__ == "__main__":
    main()
