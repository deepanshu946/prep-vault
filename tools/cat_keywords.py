#!/usr/bin/env python3
"""Merge CAT keyword rules into tools/ingest/keywords.json (the zero-shot Tagger's rule file; webtag._rx adds the word-start boundary).
Used by tools/webbank.py to pick the SUBTOPIC inside a chapter that the source's test title (or the embedding classifier) already fixed.
Re-runnable: python3 tools/cat_keywords.py"""
import json
from pathlib import Path

F = Path(__file__).resolve().parent / "ingest/keywords.json"
R = {
    "varc/reading-comprehension/main-idea": ["main idea", "central (idea|theme|point)", "title", "best (describes|captures|summari)", "primary (purpose|concern)", "passage is about", "gist", "overall"],
    "varc/reading-comprehension/inference": ["infer", "implie", "suggest", "can be concluded", "most likely", "reasonably", "conclude"],
    "varc/reading-comprehension/specific-detail": ["according to the (passage|author)", "as per the passage", "not true", "except", "mentioned in the passage", "stated", "which of the following is true"],
    "varc/reading-comprehension/tone-purpose": ["tone", "attitude", "author'?s? (view|stance|opinion|position)", "purpose", "author (would|believes|feels)", "stance", "sentiment"],
    "varc/reading-comprehension/application": ["analog", "weaken", "strengthen", "similar to", "parallel", "most closely", "hypothetical", "apply", "consistent with"],
    "varc/reading-comprehension/vocab-context": ["meaning of", "as used in", "closest in meaning", "word", "phrase", "expression"],
    "varc/reading-comprehension/structure": ["function of", "role of", "paragraph", "structure", "serves to", "organi[sz]ed", "in order to"],
    "qa/geometry/triangles": ["triangle", "isosceles", "equilateral", "median", "altitude", "incircle", "circumcircle", "similar", "pythagoras", "right.angled"],
    "qa/geometry/circles": ["circle", "chord", "tangent", "arc", "radius", "radii", "diameter", "sector", "concentric"],
    "qa/geometry/polygons": ["polygon", "hexagon", "pentagon", "rectangle", "square", "rhombus", "parallelogram", "trapezi", "quadrilateral", "octagon"],
    "qa/geometry/coordinate-geometry": ["coordinate", "slope", "x.axis", "y.axis", "straight line", "origin", "locus", "intercept", "vertices at"],
    "qa/geometry/trigonometry": ["sin", "cos", "tan", "elevation", "depression", "trigonometr", "height of"],
    "qa/mensuration/mensuration-2d": ["area", "perimeter", "circumference", "lawn", "path", "rectangle", "square", "circle", "triangle"],
    "qa/mensuration/mensuration-3d": ["volume", "cylinder", "cone", "sphere", "cube", "cuboid", "hemisphere", "surface area", "prism", "frustum", "pyramid", "melted", "recast"],
    "qa/number-system/divisibility-remainders": ["remainder", "divisible", "divisib", "modulo", "leaves a remainder"],
    "qa/number-system/hcf-lcm": ["hcf", "lcm", "gcd", "highest common", "least common", "greatest common"],
    "qa/number-system/factors-primes": ["factor", "prime", "composite", "divisors", "number of divisors", "perfect square"],
    "qa/number-system/base-systems": ["base", "binary", "octal", "hexadecimal", "radix"],
    "qa/number-system/digits-cyclicity": ["unit digit", "units digit", "last digit", "last two digits", "factorial", "trailing zero", "cyclicity", "sum of the digits", "digit"],
    "qa/number-system/integer-solutions": ["integer solution", "positive integers", "non.negative integer", "natural number", "integral", "ordered pairs", "how many integers"],
    "qa/algebra/linear-equations": ["linear equation", "two equations", "simultaneous", "system of equations", "pair of equations"],
    "qa/algebra/quadratic-polynomials": ["quadratic", "roots", "polynomial", "discriminant", "real roots", "sum of the roots", "product of the roots"],
    "qa/algebra/inequalities-modulus": ["inequalit", "modulus", "absolute value", "\\|x"],
    "qa/algebra/functions-graphs": ["function", "f\\(x\\)", "graph of", "domain", "range of", "floor", "ceiling", "min\\(", "max\\("],
    "qa/algebra/logs-indices": ["log", "logarithm", "surd", "indices", "exponent", "power of", "index"],
    "qa/algebra/progressions": ["ap\\b", "gp\\b", "progression", "sequence", "series", "nth term", "arithmetic mean", "geometric mean", "terms of"],
    "qa/algebra/max-min": ["maximum value", "minimum value", "greatest value", "least value", "maximi[sz]e", "minimi[sz]e", "optimal"],
    "dilr/data-interpretation/tables": ["table"],
    "dilr/data-interpretation/bar-line-charts": ["bar (graph|chart)", "line (graph|chart)", "histogram"],
    "dilr/data-interpretation/pie-charts": ["pie"],
    "dilr/data-interpretation/other-charts": ["radar", "bubble", "area chart", "scatter"],
    "dilr/data-interpretation/caselets": ["caselet", "following information", "according to the information"],
    "dilr/arrangements/linear": ["in a line", "in a row", "facing", "left of", "right of", "next to", "adjacent"],
    "dilr/arrangements/circular": ["circular", "round table", "around a table", "seated around", "circle"],
    "dilr/arrangements/grid": ["grid", "matrix", "cell", "square layout", "row and column", "rows and columns", "floor"],
    "dilr/arrangements/grouping-selection": ["group", "select", "team", "committee", "choose", "panel"],
    "dilr/arrangements/scheduling": ["schedule", "slot", "timetable", "monday", "tuesday", "week", "meeting", "session"],
    "dilr/arrangements/ranking-ordering": ["rank", "tallest", "heavier", "taller", "ordering", "position"],
    "dilr/games-tournaments/round-robin": ["round.robin", "league", "each team plays", "every team plays", "plays against every"],
    "dilr/games-tournaments/knockout": ["knockout", "eliminat", "semi.?final", "quarter.?final"],
    "dilr/games-tournaments/scoring": ["points", "won", "lost", "draw", "score", "matches"],
    "dilr/puzzles-logic/statements-truth": ["truth", "liar", "lies", "tells the truth", "true statement", "false statement"],
    "dilr/puzzles-logic/number-puzzles": ["digits", "number", "sum of", "product of"],
    "dilr/puzzles-logic/conditional-rules": ["unless", "only if", "must", "cannot", "condition", "rule"],
    "dilr/puzzles-logic/allocation": ["allocat", "assign", "distribut", "each person", "each student", "each employee"],
    "dilr/puzzles-logic/binary-logic": ["yes", "no", "binary", "true or false"],
    "dilr/networks-routes/routes": ["route", "path", "road", "city", "cities", "travel"],
    "dilr/networks-routes/flow": ["node", "flow", "edge", "connect", "network", "link"],
}


def main():
    k = json.loads(F.read_text())
    k.update(R)
    F.write_text("{\n" + ",\n".join(f"{json.dumps(t)}: {json.dumps(p, ensure_ascii=False)}" for t, p in k.items()) + "\n}\n")  # the file's own one-entry-per-line layout
    print(f"{len(R)} CAT subtopic rules merged, {len(k)} total")


if __name__ == "__main__":
    main()
