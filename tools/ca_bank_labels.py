#!/usr/bin/env python3
"""Chapter labels the source itself gives: an EduRev test or MCQ document titled "Test: Probability ... - 3" or "MCQs Unit-II Theory of Cost" is about that chapter.
Writes sources/web/edurev/ca_foundation.labels.json ({file stem: "subject/chapter"}); tools/webbank.py prefers such labels to the classifier's guess (only the subtopic
comes from the classifier). Full mock tests and titles that fit no rule (or two chapters) get no label and are tagged by the embedding classifier.
    python3 tools/ca_bank_labels.py
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "sources/web/edurev"
RULES = [  # first match wins: the narrower rule goes first
    (r"number series|coding|odd man", "ca-lr/number-series-coding-decoding-and-odd-man-out"),
    (r"seating", "ca-lr/seating-arrangements"), (r"blood relation", "ca-lr/blood-relations"), (r"direction (sense|test)", "ca-lr/direction-tests"),
    (r"money (market|supply|demand)|monetary|banking system|money multiplier", "ca-econ/money-market"),
    (r"probability", "ca-stat/probability"), (r"index number", "ca-stat/index-numbers"), (r"correlation|regression", "ca-stat/correlation-and-regression"),
    (r"sampling", "ca-stat/sampling"), (r"binomial|poisson|normal distribution|theoretical distribution", "ca-stat/theoretical-distributions"),
    (r"central tendency|dispersion|standard deviation|\bmean\b|median|\bmode\b|quartile", "ca-stat/measures-of-central-tendency-and-dispersion"),
    (r"statistical (description|representation)|diagram|frequency distribution|histogram|ogive|tabulation", "ca-stat/statistical-representation-of-data"),
    (r"permutation|combination", "ca-bm/permutations-and-combinations"), (r"progression|\ba\.?p\.?\b|\bg\.?p\.?\b|sequence", "ca-bm/sequence-and-series"),
    (r"compound interest|annuit|depreciation|time value|simple interest|sinking fund|mathematics of finance", "ca-bm/mathematics-of-finance"),
    (r"ratio|proportion|indices|logarithm", "ca-bm/ratio-and-proportion-indices-and-logarithms"), (r"inequalit", "ca-bm/linear-inequalities"),
    (r"equation", "ca-bm/equations"), (r"\bsets?\b|relations?\b|functions?\b", "ca-bm/sets-relations-and-functions"), (r"calculus|differentiation|integration|derivative", "ca-bm/differential-and-integral-calculus"),
    (r"national income|keynesian|multiplier", "ca-econ/determination-of-national-income"), (r"business cycle", "ca-econ/business-cycles"),
    (r"fiscal|public finance|budget|market failure|public debt", "ca-econ/public-finance"),
    (r"international trade|exchange rate|trade policy|trade negotiation|capital movement|instruments of trade|theories of international", "ca-econ/international-trade"), (r"indian economy", "ca-econ/indian-economy"),
    (r"demand|supply|elasticity|consumer behaviour|utility", "ca-econ/theory-of-demand-and-supply"), (r"production|\bcost\b|costs\b", "ca-econ/theory-of-production-and-cost"),
    (r"perfect competition|monopol|oligopol|market (form|structure)|types of markets|price (and output )?determination|determination of prices", "ca-econ/price-determination-in-different-markets"),
    (r"introduction|nature and scope|basic problems|business economics - ?\d|scope of business economics", "ca-econ/introduction-to-business-economics"),
]


def label(title):
    t = re.sub(r"^(Test|MCQs?)\s*:?\s*|CA Foundation|Business Economics for|Quantitative Aptitude for", "", title, flags=re.I)
    if re.search(r"mock test|full length|sectional", t, re.I):
        return None
    hits = {c for rx, c in RULES if re.search(rx, t, re.I)}
    first = next((c for rx, c in RULES if re.search(rx, t, re.I)), None)
    return first if len(hits) == 1 else None  # a title that fits two chapters ("Description of Data and Sampling") is too general to be a label


if __name__ == "__main__":
    out = {}
    for f in sorted((ROOT / "ca_foundation").glob("*.json")):
        d = json.loads(f.read_text())
        c = label(d["title"])
        if c:
            out[f.stem] = c
    (ROOT / "ca_foundation.labels.json").write_text(json.dumps(out, indent=1) + "\n")
    n = len(list((ROOT / "ca_foundation").glob("*.json")))
    print(len(out), "of", n, "EduRev files labelled")
