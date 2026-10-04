#!/usr/bin/env python3
"""Add CA Foundation Papers 3 and 4 (the objective papers) to content/taxonomy.json (idempotent) from the official ICAI Foundation syllabus
(sources/syllabus/ca_foundation/foundation_syllabus.pdf, https://resource.cdn.icai.org/76829bos61899-foundation.pdf).

Paper 3 Quantitative Aptitude = three subjects (Part A Business Mathematics 40, Part B Logical Reasoning 20, Part C Statistics 40); the booklet order is
shuffled, so a question's subject is assigned by tools/ca_foundation_tag.py (subject first, then chapter inside it). Paper 4 = Business Economics only.
Chapters follow the syllabus numbering (13 is split in two: representation of data / sampling, its two Units); subtopics are the syllabus's own items.
    python3 tools/add_ca_foundation.py
"""
import json, re
from pathlib import Path

TAXO = Path(__file__).resolve().parent.parent / "content" / "taxonomy.json"
EXAM = "ca_foundation"
KEYWORDS_FILE = Path(__file__).resolve().parent / "ingest" / "keywords.json"
SOURCE = "ICAI CA Foundation syllabus (Papers 3 and 4), resource.cdn.icai.org/76829bos61899-foundation.pdf"
# subject id -> (name, [(chapter name, [subtopic names])])
SUBJECTS = {
    "ca-bm": ("Business Mathematics", [
        ("Ratio and Proportion, Indices and Logarithms", ["Ratio and Proportion", "Time and Work", "Laws of Indices", "Exponents", "Logarithms and Antilogarithms"]),
        ("Equations", ["Simultaneous Linear Equations", "Quadratic Equations", "Cubic Equations", "Business Applications of Equations"]),
        ("Linear Inequalities", ["Inequalities in One Variable", "Inequalities in Two Variables", "Solution Space"]),
        ("Mathematics of Finance", ["Simple Interest", "Compound Interest", "Nominal and Effective Rate of Interest", "Present Value", "Net Present Value", "Future Value",
                                    "Perpetuity", "Annuities", "Sinking Funds", "EMI", "Nominal and Effective Rate of Return", "CAGR"]),
        ("Permutations and Combinations", ["Factorial", "Permutations", "Circular Permutations", "Permutations with Restrictions", "Combinations"]),
        ("Sequence and Series", ["Sequences and Series", "Arithmetic Progression", "Geometric Progression", "AM and GM", "Sum of Special Series", "Business Applications of Series"]),
        ("Sets, Relations and Functions", ["Sets", "Relations", "Functions", "Limits", "Continuity"]),
        ("Differential and Integral Calculus", ["Differentiation in Business", "Integration in Business", "Maxima and Minima", "Marginal Cost and Revenue"]),
    ]),
    "ca-lr": ("Logical Reasoning", [
        ("Number Series, Coding-Decoding and Odd Man Out", ["Number Series", "Coding and Decoding", "Odd Man Out"]),
        ("Direction Tests", ["Direction Tests"]),
        ("Seating Arrangements", ["Linear Seating", "Circular Seating"]),
        ("Blood Relations", ["Blood Relations"]),
    ]),
    "ca-stat": ("Statistics", [
        ("Statistical Representation of Data", ["Diagrammatic Representation", "Frequency Distribution", "Histogram", "Frequency Polygon and Ogive", "Pie Chart"]),
        ("Sampling", ["Sampling Theory", "Sample Survey and Complete Enumeration", "Types of Sampling", "Sampling and Non-Sampling Errors"]),
        ("Measures of Central Tendency and Dispersion", ["Mean", "Median", "Mode", "Mean Deviation", "Quartiles and Quartile Deviation", "Standard Deviation", "Coefficient of Variation"]),
        ("Probability", ["Independent and Dependent Events", "Mutually Exclusive Events", "Total and Compound Probability", "Bayes' Theorem"]),
        ("Theoretical Distributions", ["Random Variables", "Expectation of a Random Variable", "Binomial Distribution", "Poisson Distribution", "Normal Distribution"]),
        ("Correlation and Regression", ["Scatter Diagram", "Karl Pearson's Coefficient of Correlation", "Rank Correlation", "Regression Lines", "Regression Coefficients"]),
        ("Index Numbers", ["Uses of Index Numbers", "Construction of Index Numbers", "Methods of Index Numbers", "BSE SENSEX and NSE"]),
    ]),
    "ca-econ": ("Business Economics", [
        ("Introduction to Business Economics", ["Meaning and Scope of Business Economics", "Basic Problems of an Economy", "Role of Price Mechanism"]),
        ("Theory of Demand and Supply", ["Demand and its Determinants", "Law of Demand", "Elasticity of Demand", "Indifference Curve Approach", "Supply and its Determinants",
                                         "Elasticity of Supply", "Market Equilibrium and Social Efficiency"]),
        ("Theory of Production and Cost", ["Factors of Production", "Short Run and Long Run", "Law of Variable Proportions", "Returns to Scale", "Producer's Equilibrium", "Concepts of Costs"]),
        ("Price Determination in Different Markets", ["Perfect Competition", "Monopoly", "Monopolistic Competition", "Oligopoly and Game Theory", "Price-Output Determination"]),
        ("Determination of National Income", ["Macroeconomic Aggregates", "Measurement of National Income", "Keynes' Two Sector Model", "Three and Four Sector Models"]),
        ("Business Cycles", ["Meaning and Phases of Business Cycles", "Features and Causes of Business Cycles"]),
        ("Public Finance", ["Fiscal Functions", "Market Failure and Government Intervention", "Budget Making and Public Debt", "Fiscal Policy"]),
        ("Money Market", ["Demand for Money", "Money Supply and Cryptocurrency", "Monetary Policy"]),
        ("International Trade", ["Theories of International Trade", "Trade Policy and Trade Negotiations", "Exchange Rates", "Foreign Direct Investment and Capital Movements"]),
        ("Indian Economy", ["Indian Economy before 1950", "Indian Economy 1950-1991", "Indian Economy from 1991"]),
    ]),
}


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48].strip("-")


# Keyword rules for the zero-shot tagger (tools/ingest/tag.py reads tools/ingest/keywords.json; tools/webtag.py _rx adds the word-start boundary, <= 4-char words are whole-word).
# One list per chapter (it is put on the chapter's first subtopic: the tagger ranks chapters by their best subtopic); a few subtopics get their own list below.
KEYWORDS = {
    "Ratio and Proportion, Indices and Logarithms": ["ratio", "proportion", "time and work", "work done", "complete the work", "complete a work", "pipe", "cistern", "tap", "indices", "index law",
                                                      "exponent", "surd", "logarithm", "antilog", "log", "ln", "mean proportional", "duplicate ratio", "compounded ratio", "men can"],
    "Equations": ["simultaneous", "linear equation", "quadratic", "cubic", "roots? of", "discriminant", "sum of the roots", "product of the roots", "system of equations", "solve for", "equation"],
    "Linear Inequalities": ["inequalit", "solution space", "feasible", "satisf(y|ies) the inequalit"],
    "Mathematics of Finance": ["simple interest", "compound interest", "per annum", "p.a", "rate of interest", "nominal rate", "effective rate", "present value", "net present value", "npv", "future value",
                               "perpetuity", "annuit", "sinking fund", "emi", "equated monthly", "cagr", "compound annual growth", "depreciation", "interest", "instalment", "installment", "loan", "deposit",
                               "compounded (annually|semi|half|quarterly|monthly)"],
    "Permutations and Combinations": ["permutation", "combination", "factorial", "arrangement", "in how many ways", "how many ways", "committee", "circular", "words? can be formed", "digits? numbers?",
                                      "npr", "ncr", "selected from"],
    "Sequence and Series": ["progression", "arithmetic progression", "geometric progression", "common difference", "common ratio", "sum of n terms", "nth term", "n-th term", "series", "sequence", "ap", "gp",
                            "harmonic", "am and gm", "terms? of"],
    "Sets, Relations and Functions": ["set", "sets", "union", "intersection", "subset", "cardinality", "universal set", "relation", "reflexive", "symmetric", "transitive", "function", "domain",
                                     "range of", "one-one", "onto", "bijective", "limit", "lim", "continuous", "continuity", "venn"],
    "Differential and Integral Calculus": ["derivative", "differentiat", "integral", "integrat", "marginal cost", "marginal revenue", "maxima", "minima", "maximum", "minimum", "average cost", "profit function",
                                          "revenue function", "cost function", "dy/dx", "rate of change"],
    "Number Series, Coding-Decoding and Odd Man Out": ["number series", "next (number|term)", "missing (number|term)", "coded", "code language", "decoded", "coding", "odd man", "odd one", "does not belong",
                                                        "different from the rest", "series", "letters? series", "alphabet"],
    "Direction Tests": ["north", "south", "east", "west", "direction", "facing", "turns? (left|right)", "walks?", "kilometres?", "km towards", "metres? towards"],
    "Seating Arrangements": ["sitting", "seated", "seat", "row", "circle", "circular table", "round table", "facing the centre", "facing outside", "to the left of", "to the right of", "arranged in",
                             "immediate left", "immediate right", "neighbour"],
    "Blood Relations": ["father", "mother", "brother", "sister", "uncle", "aunt", "nephew", "niece", "son", "daughter", "grandfather", "grandmother", "grandson", "husband", "wife", "cousin", "in-law",
                        "related to", "relation of", "pointing to"],
    "Statistical Representation of Data": ["histogram", "frequency polygon", "ogive", "pie chart", "pie diagram", "bar diagram", "bar chart", "diagram", "frequency distribution", "class interval",
                                           "class mark", "class width", "class boundar", "cumulative frequency", "tally", "frequency curve", "class", "frequency", "graphical", "less than ogive"],
    "Sampling": ["sampl", "population", "census", "enumeration", "stratified", "systematic", "cluster", "simple random", "non-sampling", "sampling error", "judgement", "quota", "parameter", "statistic",
                 "lottery method", "random numbers?"],
    "Measures of Central Tendency and Dispersion": ["mean", "median", "mode", "modal", "average", "mean deviation", "quartile", "decile", "percentile", "standard deviation", "variance", "coefficient of variation",
                                                    "dispersion", "range", "skewness", "weighted", "arithmetic mean", "geometric mean", "harmonic mean", "interquartile"],
    "Probability": ["probability", "dice", "die", "coin", "cards?", "urn", "bag contains", "balls?", "independent events", "mutually exclusive", "conditional", "bayes", "at random", "favourable",
                   "sample space", "exhaustive", "at least one", "defective"],
    "Theoretical Distributions": ["random variable", "expectation", "expected value", "variance of", "binomial", "poisson", "normal distribution", "normal curve", "standard normal", "probability distribution",
                                  "probability mass", "probability density", "mean and variance", "bernoulli", "trials?"],
    "Correlation and Regression": ["correlation", "regression", "scatter", "rank", "karl pearson", "spearman", "regression line", "regression coefficient", "coefficient of correlation", "bxy", "byx",
                                   "lines? of regression", "covariance"],
    "Index Numbers": ["index number", "price index", "quantity index", "laspeyres", "paasche", "fisher", "marshall", "edgeworth", "weighted aggregate", "base year", "cost of living", "time reversal",
                      "factor reversal", "consumer price index", "cpi", "wpi", "sensex", "nifty", "chain base", "splicing", "deflating", "price relative", "dorbish", "bowley", "index"],
    "Introduction to Business Economics": ["economics", "scarcity", "opportunity cost", "production possibility", "ppc", "basic problems", "what to produce", "price mechanism", "positive economics",
                                           "normative", "microeconomics", "macroeconomics", "economic problem", "scarce", "wants", "economic system", "capitalis", "socialis", "mixed economy", "central problems?"],
    "Theory of Demand and Supply": ["demand", "supply", "elastic", "elasticity", "indifference", "budget line", "marginal rate of substitution", "mrs", "utility", "equilibrium price", "shortage", "surplus",
                                    "normal good", "inferior good", "giffen", "veblen", "substitute", "complement", "price ceiling", "price floor", "consumer's surplus", "consumer surplus", "producer surplus",
                                    "market equilibrium", "social efficiency", "law of demand", "law of supply"],
    "Theory of Production and Cost": ["production", "factors? of production", "short run", "long run", "fixed factor", "variable factor", "variable proportions", "diminishing returns", "marginal product",
                                      "average product", "total product", "returns to scale", "increasing returns", "constant returns", "economies of scale", "isoquant", "isocost", "iso-cost",
                                      "producer's equilibrium", "expansion path", "total cost", "fixed cost", "variable cost", "average cost", "marginal cost", "afc", "avc", "atc", "tfc", "explicit cost",
                                      "implicit cost", "sunk cost", "cost curve"],
    "Price Determination in Different Markets": ["perfect competition", "monopoly", "monopolistic", "oligopoly", "duopoly", "game theory", "prisoner", "nash", "dominant strategy", "price discrimination",
                                                 "kinked", "collusion", "cartel", "price leader", "marginal revenue", "average revenue", "break-even", "shutdown", "normal profit", "supernormal",
                                                 "abnormal profit", "differentiated", "barriers? to entry", "homogeneous", "price taker", "price maker", "market structure", "firm"],
    "Determination of National Income": ["national income", "gdp", "gnp", "nnp", "ndp", "factor cost", "market price", "circular flow", "consumption function", "propensity to consume", "mpc", "mps",
                                         "multiplier", "investment", "aggregate demand", "aggregate supply", "keynes", "injection", "leakage", "two.sector", "three.sector", "four.sector", "net exports",
                                         "disposable income", "per capita income", "value added", "nominal gdp", "real gdp", "deflator", "macroeconomic aggregate", "saving"],
    "Business Cycles": ["business cycle", "trough", "peak", "recession", "depression", "boom", "recovery", "expansion", "contraction", "cyclical", "stagflation", "upswing", "downswing", "phase", "cycle"],
    "Public Finance": ["public finance", "fiscal", "budget", "deficit", "revenue receipts", "capital receipts", "public goods?", "externalit", "market failure", "tax", "subsidy", "public debt",
                       "government expenditure", "frbm", "progressive", "regressive", "direct tax", "indirect tax", "gst", "merit goods?", "free rider", "taxation", "union budget", "primary deficit",
                       "non-rival", "non-excludable", "government intervention"],
    "Money Market": ["money supply", "money demand", "demand for money", "monetary policy", "rbi", "repo", "reverse repo", "crr", "slr", "interest rate", "liquidity preference", "quantity theory",
                     "cryptocurrency", "m1", "m3", "inflation", "bank rate", "open market operations", "money multiplier", "transactions? demand", "speculative", "precautionary", "cambridge", "money market",
                     "central bank", "high powered money", "reserve money"],
    "International Trade": ["international trade", "comparative advantage", "absolute advantage", "heckscher", "ohlin", "krugman", "tariff", "quota", "exchange rate", "balance of payments", "fdi", "wto",
                            "appreciation", "devaluation", "foreign direct", "portfolio", "trade policy", "dumping", "free trade", "protection", "terms of trade", "intra-industry", "current account",
                            "capital account", "forex", "exports?", "imports?", "brics", "gatt", "foreign exchange", "trade negotiation"],
    "Indian Economy": ["indian economy", "chanakya", "arthashastra", "nand", "oecd", "1991", "new economic policy", "liberali[sz]ation", "privati[sz]ation", "globali[sz]ation", "five.year plan",
                       "licen[cs]e raj", "swadeshi", "colonial", "mauryan", "pre-independence", "lpg", "reforms", "niti", "green revolution", "public sector", "planning commission", "mahalanobis"],
}
SUB_KEYWORDS = {  # (chapter, subtopic) -> patterns, on top of the chapter list
    ("Mathematics of Finance", "Simple Interest"): ["simple interest"], ("Mathematics of Finance", "Compound Interest"): ["compound interest", "compounded"],
    ("Mathematics of Finance", "Present Value"): ["present value"], ("Mathematics of Finance", "Net Present Value"): ["net present value", "npv"],
    ("Mathematics of Finance", "Future Value"): ["future value", "amount of"], ("Mathematics of Finance", "Perpetuity"): ["perpetuity"], ("Mathematics of Finance", "Annuities"): ["annuit"],
    ("Mathematics of Finance", "Sinking Funds"): ["sinking fund"], ("Mathematics of Finance", "EMI"): ["emi", "equated monthly", "instalment"], ("Mathematics of Finance", "CAGR"): ["cagr", "compound annual"],
    ("Measures of Central Tendency and Dispersion", "Mean"): ["mean", "average"], ("Measures of Central Tendency and Dispersion", "Median"): ["median"],
    ("Measures of Central Tendency and Dispersion", "Mode"): ["mode", "modal"], ("Measures of Central Tendency and Dispersion", "Mean Deviation"): ["mean deviation"],
    ("Measures of Central Tendency and Dispersion", "Quartiles and Quartile Deviation"): ["quartile", "decile", "percentile"],
    ("Measures of Central Tendency and Dispersion", "Standard Deviation"): ["standard deviation", "variance"], ("Measures of Central Tendency and Dispersion", "Coefficient of Variation"): ["coefficient of variation"],
    ("Theoretical Distributions", "Binomial Distribution"): ["binomial"], ("Theoretical Distributions", "Poisson Distribution"): ["poisson"], ("Theoretical Distributions", "Normal Distribution"): ["normal"],
    ("Probability", "Bayes' Theorem"): ["bayes"], ("Probability", "Mutually Exclusive Events"): ["mutually exclusive"],
    ("Statistical Representation of Data", "Histogram"): ["histogram"], ("Statistical Representation of Data", "Frequency Polygon and Ogive"): ["polygon", "ogive"],
    ("Statistical Representation of Data", "Pie Chart"): ["pie"], ("Statistical Representation of Data", "Frequency Distribution"): ["frequency", "class interval"],
    ("Correlation and Regression", "Rank Correlation"): ["rank", "spearman"], ("Correlation and Regression", "Regression Lines"): ["regression line", "lines? of regression"],
    ("Correlation and Regression", "Karl Pearson's Coefficient of Correlation"): ["karl pearson", "coefficient of correlation"],
    ("Theory of Demand and Supply", "Elasticity of Demand"): ["elasticity of demand", "price elasticity", "income elasticity", "cross elasticity", "elastic"],
    ("Theory of Demand and Supply", "Indifference Curve Approach"): ["indifference", "budget line", "utility"],
    ("Number Series, Coding-Decoding and Odd Man Out", "Coding and Decoding"): ["coded", "code language", "decoded", "coding"],
    ("Number Series, Coding-Decoding and Odd Man Out", "Odd Man Out"): ["odd man", "odd one", "does not belong"],
    ("Seating Arrangements", "Circular Seating"): ["circle", "circular", "round table"],
}


def main():
    T = json.loads(TAXO.read_text())
    have = {s["id"]: s for s in T["subjects"]}
    secs = []
    for sid, (name, chs) in SUBJECTS.items():
        chapters = [{"id": slug(cn), "name": cn, "exams": [EXAM], "subtopics": {slug(s): s for s in subs}} for cn, subs in chs]
        chapters.append({"id": "ca-unsorted", "name": "Unsorted (CA Foundation)", "exams": [EXAM], "subtopics": {"all": "All"}})
        syl = [f"{sid}/{c['id']}" for c in chapters]  # like cat/neet_ug: the unsorted chapter is part of the exam's sections
        sub = {"id": sid, "name": name, "chapters": chapters}
        if sid in have:
            have[sid].update(sub)
        else:
            T["subjects"].append(sub)
        secs.append({"id": sid.removeprefix("ca-"), "name": name, "chapters": syl})
        print(sid, len(syl), "chapters,", sum(len(c["subtopics"]) for c in chapters), "subtopics")
    T["exams"][EXAM] = "CA Foundation"
    T["exam_syllabus"][EXAM] = {"short": "CA Foundation", "source": SOURCE, "sections": secs}
    TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
    # keyword rules: tag key = "subject/chapter/subtopic"; existing ca- rules are replaced (idempotent)
    kw = json.loads(KEYWORDS_FILE.read_text())
    kw = {t: p for t, p in kw.items() if not t.startswith("ca-")}
    for sid, (_, chs) in SUBJECTS.items():
        for cn, subs in chs:
            kw[f"{sid}/{slug(cn)}/{slug(subs[0])}"] = list(KEYWORDS[cn])
            for (c2, sn), pats in SUB_KEYWORDS.items():
                if c2 == cn:
                    kw.setdefault(f"{sid}/{slug(cn)}/{slug(sn)}", []).extend(pats)
    KEYWORDS_FILE.write_text("{\n" + ",\n".join(f"{json.dumps(t)}: {json.dumps(p, ensure_ascii=False)}" for t, p in kw.items()) + "\n}\n")  # the file's own layout: one rule list per line
    print(sum(1 for t in kw if t.startswith("ca-")), "keyword rule lists")


if __name__ == "__main__":
    main()
