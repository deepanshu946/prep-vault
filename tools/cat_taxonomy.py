#!/usr/bin/env python3
"""Add CAT to content/taxonomy.json (idempotent: re-running changes nothing).

The IIMs publish NO syllabus: the information bulletin only names the three sections (VARC, DILR, QA). The chapters below are the question types and topics
that actually recur in the papers (checked against CAT 2018-2024, see sources/cat/README.md), grouped the way every CAT section analysis does.
CAT gets its own three subjects (varc / dilr / qa); the existing `apt` subject belongs to GATE aptitude.
Run: python3 tools/cat_taxonomy.py
"""
import json
from pathlib import Path

TAX = Path(__file__).resolve().parent.parent / "content" / "taxonomy.json"
EX = "cat"
S = lambda **kw: kw  # subtopics: slug -> name

SUBJECTS = {
    "varc": ("Verbal Ability & Reading Comprehension", [
        ("reading-comprehension", "Reading Comprehension", S(**{
            "main-idea": "Main idea, gist & title", "inference": "Inference & implication", "specific-detail": "Specific detail (as per the passage)",
            "tone-purpose": "Author's tone, attitude & purpose", "application": "Application, analogy, strengthen & weaken",
            "vocab-context": "Vocabulary & word in context", "structure": "Structure & function of a part of the passage"})),
        ("para-jumbles", "Para Jumbles", S(**{"ordering": "Sentence ordering (TITA)"})),
        ("para-summary", "Paragraph Summary", S(**{"summary": "Choose the best summary"})),
        ("odd-sentence-out", "Odd Sentence Out", S(**{"odd-one": "Identify the odd sentence (TITA)"})),
        ("sentence-placement", "Sentence Placement & Paragraph Completion", S(**{"placement": "Where does the sentence fit", "completion": "Complete the paragraph"})),
        # coaching syllabi list grammar + vocabulary under CAT verbal ability although recent papers rarely ask them directly (owner decision: keep them)
        ("grammar", "English Grammar & Usage", S(**{
            "tenses": "Tenses & verb forms", "parts-of-speech": "Nouns, pronouns, adjectives, adverbs & articles", "prepositions-conjunctions": "Prepositions & conjunctions",
            "voice-speech": "Active/passive voice & direct/indirect speech", "error-spotting": "Spotting errors & sentence correction", "punctuation": "Punctuation"})),
        ("vocabulary", "Vocabulary & Verbal Usage", S(**{
            "synonyms-antonyms": "Synonyms & antonyms", "idioms-phrases": "Idioms, proverbs & one-word substitutes", "spelling-words": "Spellings & word usage",
            "cloze": "Cloze test & fill in the blanks", "word-ordering": "Ordering of words & sentence improvement"})),
    ]),
    "dilr": ("Data Interpretation & Logical Reasoning", [
        ("data-interpretation", "Data Interpretation", S(**{
            "tables": "Tables", "bar-line-charts": "Bar & line charts", "pie-charts": "Pie charts", "other-charts": "Radar, bubble, area & mixed charts",
            "caselets": "Caselets (data in text)"})),
        ("arrangements", "Arrangements", S(**{
            "linear": "Linear arrangement", "circular": "Circular & seating", "grid": "Grid & matrix placement", "grouping-selection": "Grouping & selection",
            "scheduling": "Scheduling & timetables", "ranking-ordering": "Ranking & ordering"})),
        ("games-tournaments", "Games & Tournaments", S(**{"round-robin": "Round-robin & league", "knockout": "Knockout & elimination", "scoring": "Scoring & points tables"})),
        ("puzzles-logic", "Puzzles & Logical Deduction", S(**{
            "statements-truth": "Truth-tellers, liars & statements", "number-puzzles": "Number puzzles", "conditional-rules": "Conditions & rules",
            "allocation": "Allocation & distribution", "binary-logic": "Binary & yes/no logic"})),
        ("networks-routes", "Networks & Routes", S(**{"routes": "Routes & paths", "flow": "Flows, nodes & connections"})),
        ("sets-venn", "Sets & Venn Diagrams", S(**{"venn": "Venn diagrams & overlapping sets"})),
        ("verbal-reasoning", "Verbal & Coding Reasoning", S(**{
            "blood-relations": "Blood relations & directions", "series-coding": "Number/letter series, coding-decoding & analogy", "classification-odd": "Classification & odd one out",
            "cause-effect": "Cause & effect, logical sequence & statements", "data-sufficiency": "Data sufficiency", "calendar-clock-dice": "Calendars, clocks, dice & cubes"})),
    ]),
    "qa": ("Quantitative Ability", [
        ("arithmetic", "Arithmetic", S(**{
            "percentages": "Percentages", "profit-loss": "Profit, loss & discount", "ratio-proportion": "Ratio, proportion & variation", "mixtures": "Mixtures & alligation",
            "tsd": "Time, speed & distance", "time-work": "Time & work, pipes", "interest": "Simple & compound interest", "averages": "Averages & partnerships"})),
        ("algebra", "Algebra", S(**{
            "linear-equations": "Linear equations & word problems", "quadratic-polynomials": "Quadratics & polynomials", "inequalities-modulus": "Inequalities & modulus",
            "functions-graphs": "Functions & graphs", "logs-indices": "Logarithms, indices & surds", "progressions": "Progressions (AP, GP, HP)", "max-min": "Maxima, minima & optimisation"})),
        ("geometry", "Geometry", S(**{
            "triangles": "Triangles", "circles": "Circles", "polygons": "Polygons & quadrilaterals", "coordinate-geometry": "Coordinate geometry", "trigonometry": "Trigonometry & heights-distances"})),
        ("mensuration", "Mensuration", S(**{"mensuration-2d": "2D figures", "mensuration-3d": "3D solids"})),
        ("number-system", "Number System", S(**{
            "divisibility-remainders": "Divisibility & remainders", "hcf-lcm": "HCF & LCM", "factors-primes": "Factors & primes", "base-systems": "Base systems",
            "digits-cyclicity": "Digits, cyclicity & factorials", "integer-solutions": "Integer solutions"})),
        ("modern-math", "Modern Maths", S(**{"permutation-combination": "Permutation & combination", "probability": "Probability", "set-theory": "Set theory & Venn", "counting": "Counting & sequences"})),
    ]),
}


def main():
    t = json.loads(TAX.read_text())
    t["exams"][EX] = "CAT"
    subj = {s["id"]: s for s in t["subjects"]}
    for sid, (name, chapters) in SUBJECTS.items():
        s = subj.get(sid)
        if s is None:
            s = {"id": sid, "name": name, "chapters": []}
            t["subjects"].append(s)
            subj[sid] = s
        have = {c["id"]: c for c in s["chapters"]}
        for cid, cname, sub in chapters + [(f"{EX}-unsorted", "CAT (chapters to be tagged)", {"all": "All"})]:
            if cid in have:
                have[cid].update({"name": cname, "exams": [EX], "subtopics": sub})
            else:
                s["chapters"].append({"id": cid, "name": cname, "exams": [EX], "subtopics": sub})
    t["exam_syllabus"][EX] = {
        "short": "CAT",
        "source": "No official syllabus: the IIM CAT bulletin names only the three sections. Chapters = question types and topics recurring in CAT 2018-2024.",
        "sections": [{"id": sid, "name": {"varc": "VARC", "dilr": "DILR", "qa": "QA"}[sid],
                      "chapters": [f"{sid}/{c['id']}" for c in subj[sid]["chapters"] if EX in c["exams"]]} for sid in SUBJECTS],
    }
    TAX.write_text(json.dumps(t, indent=1, ensure_ascii=False) + "\n")
    print({sid: len(subj[sid]["chapters"]) for sid in SUBJECTS}, sum(len(c["subtopics"]) for sid in SUBJECTS for c in subj[sid]["chapters"] if EX in c["exams"]), "subtopics")


if __name__ == "__main__":
    main()
