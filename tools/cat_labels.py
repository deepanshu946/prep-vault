#!/usr/bin/env python3
"""EduRev CAT test titles -> the source's own labels (pure regex, no LLM). Re-runnable; reads sources/web/edurev/cat/*.json.

Writes sources/web/edurev/cat.labels.json   {test_id: "subject/chapter[/subtopic]"}  for tests whose title names a topic ("Test Level 2: Mensuration",
                                            "Simple Past Tense - Test"); a 3-part label is final, a 2-part one lets the embedding classifier pick the subtopic.
       sources/web/edurev/cat.subjects.json {test_id: "varc|dilr|qa"}                for sectional mixes ("CAT Quantitative Aptitude - 5"; chapter = classifier).
Titles that match nothing (full mocks, diagnostics) get no label: webbank infers their subject + chapter with the embedding classifier trained on the labelled ones.
Grammar / vocabulary / verbal-reasoning tests are kept (owner decision): they map to varc/grammar, varc/vocabulary and dilr/verbal-reasoning (tools/cat_taxonomy.py).
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
RAW = REPO / "sources/web/edurev/cat"

RULES = [  # first match wins: (regex on the cleaned title, label)
    (r"main idea|\btitle\b", "varc/reading-comprehension/main-idea"),
    (r"specific detail|\bvic\b|vocabulary in context", "varc/reading-comprehension/specific-detail"),
    (r"inference|tone|author", "varc/reading-comprehension/inference"),
    (r"reading comprehension|\brc\b|passage", "varc/reading-comprehension"),
    (r"para(graph)? completion", "varc/sentence-placement/completion"),
    (r"grammar|parallelism|modifier", "varc/grammar/error-spotting"),
    (r"alphabet test", "dilr/verbal-reasoning/series-coding"),
    (r"input.?output", "dilr/puzzles-logic"),
    (r"verbal reasoning|analytical reasoning", "dilr/verbal-reasoning/cause-effect"),
    (r"ordering of sentences|para(graph)? ?jumble|paragraph formation|sentence formation|sentence arrangement|rearrang", "varc/para-jumbles/ordering"),
    (r"paragraph summary|para summary|summary", "varc/para-summary/summary"),
    (r"odd (one|sentence)", "varc/odd-sentence-out/odd-one"),
    (r"paragraph completion|sentence placement|completing statements", "varc/sentence-placement"),
    (r"tense|modal|\bverbs?\b|auxiliar", "varc/grammar/tenses"),
    (r"noun|pronoun|adjective|adverb|article|determiner|quantifier|parts of speech", "varc/grammar/parts-of-speech"),
    (r"preposition|conjunction", "varc/grammar/prepositions-conjunctions"),
    (r"voice|speech", "varc/grammar/voice-speech"),
    (r"spotting|sentence correction|subject.verb|agreement", "varc/grammar/error-spotting"),
    (r"punctuat", "varc/grammar/punctuation"),
    (r"synonym|antonym|vocab", "varc/vocabulary/synonyms-antonyms"),
    (r"idiom|proverb|one word|substitut|phrasal", "varc/vocabulary/idioms-phrases"),
    (r"spelling|selecting words|word usage", "varc/vocabulary/spelling-words"),
    (r"cloze|fill in the blank", "varc/vocabulary/cloze"),
    (r"ordering of words|sentence improvement", "varc/vocabulary/word-ordering"),
    (r"blood relation|direction", "dilr/verbal-reasoning/blood-relations"),
    (r"number series|letter series|series type|coding|decoding|analog", "dilr/verbal-reasoning/series-coding"),
    (r"classification|odd man", "dilr/verbal-reasoning/classification-odd"),
    (r"cause and effect|logical sequence|logical connectives|critical reasoning|assertion|logical consistency|inference and application|argumentation|categorisation", "dilr/verbal-reasoning/cause-effect"),
    (r"abstract reasoning", "dilr/verbal-reasoning/series-coding"),
    (r"team formation", "dilr/arrangements/grouping-selection"),
    (r"^table|missing data", "dilr/data-interpretation"),
    (r"data sufficiency", "dilr/verbal-reasoning/data-sufficiency"),
    (r"calendar|clock|\bdice\b|cube(?!\s*(and|&)?\s*root)", "dilr/verbal-reasoning/calendar-clock-dice"),
    (r"binary logic", "dilr/puzzles-logic/binary-logic"),
    (r"pie", "dilr/data-interpretation/pie-charts"),
    (r"line (chart|graph)|bar (chart|graph)", "dilr/data-interpretation/bar-line-charts"),
    (r"caselet", "dilr/data-interpretation/caselets"),
    (r"mixed (chart|graph)|radar|bubble|area chart", "dilr/data-interpretation/other-charts"),
    (r"table", "dilr/data-interpretation/tables"),
    (r"data interpretation|graphs?\b|charts?\b", "dilr/data-interpretation"),
    (r"seating|arrangement|scheduling|ranking", "dilr/arrangements"),
    (r"tournament|games?\b", "dilr/games-tournaments"),
    (r"network|route", "dilr/networks-routes"),
    (r"venn", "dilr/sets-venn/venn"),
    (r"syllogism|logical matching|logical deduction|puzzle|truth|statements?|conditional", "dilr/puzzles-logic"),
    (r"permutation|combination", "qa/modern-math/permutation-combination"),
    (r"probability", "qa/modern-math/probability"),
    (r"set theory", "qa/modern-math/set-theory"),
    (r"mensuration", "qa/mensuration"),
    (r"coordinate", "qa/geometry/coordinate-geometry"),
    (r"trigonometry|height and distance|heights and distances", "qa/geometry/trigonometry"),
    (r"geometry|triangle|circle|polygon", "qa/geometry"),
    (r"hcf|lcm", "qa/number-system/hcf-lcm"),
    (r"number system|remainder|divisib|square root|cube root|cube & cube|digits|factorial|base system|prime|factors", "qa/number-system"),
    (r"surds|indices|logarithm|exponent", "qa/algebra/logs-indices"),
    (r"quadratic", "qa/algebra/quadratic-polynomials"),
    (r"linear equation", "qa/algebra/linear-equations"),
    (r"inequalit|modulus", "qa/algebra/inequalities-modulus"),
    (r"function", "qa/algebra/functions-graphs"),
    (r"progression|sequence|series", "qa/algebra/progressions"),
    (r"polynomial|algebra|equation", "qa/algebra"),
    (r"percent", "qa/arithmetic/percentages"),
    (r"profit|loss|discount", "qa/arithmetic/profit-loss"),
    (r"ratio|proportion", "qa/arithmetic/ratio-proportion"),
    (r"mixture|alligation", "qa/arithmetic/mixtures"),
    (r"speed|distance|train|boats?|stream", "qa/arithmetic/tsd"),
    (r"time (&|and) work|pipes?|cistern|work and wages", "qa/arithmetic/time-work"),
    (r"interest|\bsi\b|\bci\b", "qa/arithmetic/interest"),
    (r"average|partnership", "qa/arithmetic/averages"),
    (r"stocks?|banker|arithmetic", "qa/arithmetic"),
]
RULES = [(re.compile(r, re.I), lab) for r, lab in RULES]
SECTION = [  # sectional mixes: subject only
    (re.compile(r"quant|\bqa\b", re.I), "qa"),
    (re.compile(r"verbal|\bvarc\b|\bvr\b|reading", re.I), "varc"),
    (re.compile(r"\blr\b|\bdi\b|logical reasoning|data interpretation|dilr|lrdi", re.I), "dilr"),
]
NOISE = re.compile(r"^(?:Test Level \d:|Test:|Practice Test:|Arun Sharma(?: Based Level \d)?(?: Test)?:|CAT Practice:|One Time Test:|Basic Practice:|Important Questions Test:|MCQ:|Practice Quiz:|Sample Test:|Miscellaneous Test:)\s*", re.I)
MIX = re.compile(r"(CAT )?(Quantitative (Aptitude|Reasoning)|Verbal & Reading Comprehension|Logical Reasoning & Data Interpretation|LR & DI|Verbal Aptitude|Verbal Ability|Quant)( \(.*\))?", re.I)


def classify(title):
    t = re.sub(r"\s*\((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s+\d+\)\s*$", "", title.strip())  # "(October 21)" daily-test date
    t = re.sub(r"\s*[-(]?\s*\d+\)?\s*$", "", NOISE.sub("", t))
    if re.search(r"sectional|progress test|sample test", title, re.I) or MIX.fullmatch(t):
        for rx, sub in SECTION:
            if rx.search(title):
                return ("subject", sub)
        return (None, t)
    for rx, lab in RULES:
        if rx.search(t):
            return ("label", lab)
    return (None, t)


def main():
    labels, subjects, rest = {}, {}, {}
    for f in sorted(RAW.glob("*.json")):
        d = json.loads(f.read_text())
        kind, v = classify(d["title"])
        if kind == "label":
            labels[f.stem] = v
        elif kind == "subject":
            subjects[f.stem] = v
        else:
            rest[d["title"]] = rest.get(d["title"], 0) + len(d["questions"])
    for name, obj in (("labels", labels), ("subjects", subjects)):
        (REPO / f"sources/web/edurev/cat.{name}.json").write_text(json.dumps(obj, indent=0, ensure_ascii=False))
    nq = lambda ids: sum(len(json.loads((RAW / f"{i}.json").read_text())["questions"]) for i in ids)
    print(f"labelled {len(labels)} tests ({nq(labels)} Qs), subject-only {len(subjects)} ({nq(subjects)}), unlabelled {len(rest)} titles ({sum(rest.values())} Qs)")
    if "-v" in sys.argv:
        for t, n in sorted(rest.items(), key=lambda x: -x[1])[:60]:
            print(f"  {n:4d} {t}")


if __name__ == "__main__":
    main()
