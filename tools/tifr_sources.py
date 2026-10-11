#!/usr/bin/env python3
"""TIFR bank sources: the Part A syllabus (General aptitude + maths, physics, chemistry, biology at UG level) is covered by scrapes made for other exams,
so instead of copying files this lists them in sources/web/<site>/tifr.include.json (read by tools/weblib.py files()) and states each test's subject in
sources/web/<site>/tifr.subjects.json (tools/webbank.py). Tests whose subject the title / course / source exam does not state are left out of the subjects
file: webbank infers them from the TIFR PYQs. Fresh TIFR-targeted scrapes live in sources/web/edurev/tifr/ (JAM / CSIR chemistry, CSIR life science).

    python3 tools/tifr_sources.py        # rewrites the manifests (deterministic)
"""
import json, re
from pathlib import Path

W = Path(__file__).resolve().parent.parent / "sources/web"
SUBJ = [("bio", r"biolog|botan|zoolog"), ("chem", r"chemi"), ("phy", r"physic"), ("math", r"\bmaths?\b|mathematics")]
JAM_BT = [("math", r"mathematics"), ("chem", r"organic chemistry|physical chemistry|inorganic chemistry"), ("phy", r"physics")]  # JAM BT topic tests; "<topic> MCQ" otherwise biology
JAM_MA_OK = r"Linear Algebra|Permutations|Trigonometric|Dimensional Geometry|Probability and Statistics|Integral Calculus|Sequences And Series|Differential Calculus|Matri|Calculus"  # UG-level maths; group theory / real analysis / PDE are beyond TIFR


NEET_BIO = (r"plant|flower|seed|fruit|leaf|root|stem|photosynthes|respiration|mineral nutrition|transport in|growth|animal|human|neural|nervous|digest|breath|body fluid|circulat|excret|locomotion|"
            r"hormone|endocrine|chemical coordination|reproduct|gamete|embryo|genetic|inherit|heredit|dna|rna|replication|transcription|translation|molecular basis|evolution|ecolog|ecosystem|"
            r"biodiversity|environment|pollution|biotechnology|microb|immun|disease|health|food production|biomolecule|cell|mitosis|meiosis|kingdom|classification|taxonomy|morpholog|anatomy|"
            r"organism|population|species|living world|bacteria|virus|fung|alga|enzyme|protein|carbohydrate|lipid|metabolism|krebs|glycolysis|photoperiod|vernaliz|tissue|blood|heart|kidney|brain|eye|ear")


def load(p):
    return json.loads(p.read_text())


def find(s, rules):
    return next((k for k, rx in rules if re.search(rx, s, re.I)), None)


def main():
    inc, sub = {}, {}

    def add(site, exam, f, subject=None):
        inc.setdefault(site, {})
        key = f"{exam}/{f.name}"
        assert f.stem not in {Path(p).stem for p in inc[site].values()} or inc[site].get(f.stem) == key, f"stem collision {key}"
        inc[site][f.stem] = key
        if subject:
            sub.setdefault(site, {})[f.stem] = subject

    def files(site, exam):
        return [f for f in sorted((W / site / exam).glob("*.json")) if not f.name.startswith("_")]

    # physics + chemistry + maths: JEE Main practice tests (EduRev) and chapter MCQ sets (StudiesToday) - class 11-12 / UG concepts
    js = load(W / "edurev/jee_main.subjects.json")
    for f in files("edurev", "jee_main"):
        if f.stem in js:
            add("edurev", "jee_main", f, js[f.stem])
    # (StudiesToday chapter MCQ sets carry no explanations, so they are not used here)
    # NEET UG topic tests (physics / chemistry / biology): subject from the breadcrumb or title when it says so
    for f in files("edurev", "neet_ug"):
        d = load(f)
        sj = find(d["course"] or "", SUBJ) or find(d["title"], SUBJ) or ("bio" if re.search(NEET_BIO, d["title"], re.I) else None)
        if sj:  # a test that does not state its subject is left out: guessing it put chemistry questions under physics
            add("edurev", "neet_ug", f, sj)
    # IIT JAM physics / maths (UG level, harder end)
    for f in files("edurev", "jam_ph"):
        add("edurev", "jam_ph", f, "phy")
    for f in files("edurev", "jam_ma"):
        if re.search(JAM_MA_OK, load(f)["title"], re.I) and not re.search(r"Practice Test", load(f)["title"]):
            add("edurev", "jam_ma", f, "math")
    # biology at the TIFR end: JAM BT, GATE XL (EduRev; EasyBiologyClass has no explanations, so only its live TIFR mocks stay)
    for f in files("edurev", "jam_bt"):
        t = load(f)["title"]
        add("edurev", "jam_bt", f, None if re.search(r"Mock Test", t) else find(t, JAM_BT) or "bio")
    for f in files("edurev", "gate_xl"):
        add("edurev", "gate_xl", f, "bio")  # GATE Life Science mocks: Botany & Zoology / Biochemistry & Microbiology
    # general aptitude: CAT quantitative aptitude + logical reasoning tests (verbal ability excluded)
    cs = load(W / "edurev/cat.subjects.json")
    for f in files("edurev", "cat"):
        if cs.get(f.stem) in ("qa", "dilr"):
            add("edurev", "cat", f, "apt")
    # fresh TIFR-targeted scrapes (sources/web/edurev/tifr): chemistry question banks name their subject, CSIR life-science mocks mix biology + Part A aptitude
    for f in files("edurev", "tifr"):
        d = load(f)
        s = None if re.search(r"CSIR NET Life", d["course"] or "", re.I) else find(d["course"] or "", SUBJ) or find(d["title"], SUBJ)
        if s:
            sub.setdefault("edurev", {})[f.stem] = s
    for f in files("indiabix", "tifr"):  # IndiaBIX aptitude / logical reasoning / data interpretation (scrape_indiabix.py tifr ...)
        sub.setdefault("indiabix", {})[f.stem] = "apt"
    for site in sorted(set(inc) | set(sub)):
        m = inc.get(site, {})
        (W / site / "tifr.include.json").write_text(json.dumps(sorted(m.values()), indent=0))
        (W / site / "tifr.subjects.json").write_text(json.dumps(sub.get(site, {}), indent=0, sort_keys=True))
        print(site, len(m), "files,", len(sub.get(site, {})), "with a stated subject")


if __name__ == "__main__":
    main()
