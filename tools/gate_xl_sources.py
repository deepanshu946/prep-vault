#!/usr/bin/env python3
"""GATE XL bank sources: deterministic manifests over existing non-PYQ scrapes.

Writes:
  sources/web/edurev/gate_xl.{include,subjects,labels}.json
  sources/web/indiabix/gate_xl.{include,subjects}.json

Run: python3 tools/gate_xl_sources.py
"""
import json
import re
from collections import Counter
from pathlib import Path

W = Path(__file__).resolve().parent.parent / "sources/web"

PYQ_PAGE = re.compile(
    r"previous year|past year|\bpyqs?\b|question paper|past paper|"
    r"\b20[012]\d\b.*(paper|solved)|35\s*Year|Archive|JEE\s*Adv",
    re.I,
)

# Off-syllabus Chemistry topics for GATE XL0 (must NOT enter chem/)
CHEM_EXCLUDE = re.compile(
    r"solid\s*state|unit\s*cell|crystal\s*lattice|packing|bragg|imperfections\s*in\s*solids|"
    r"surface\s*chemistry|adsorption|colloid|emulsion|micelle|"
    r"gaseous\s*state|states\s*of\s*matter|liquid\s*state|real\s*gas|van\s*der\s*waals\s*gas|"
    r"metallurgy|isolation\s*of\s*elements|ores|ellingham|refining\s*of\s*crude|"
    r"polymer|chemistry\s*in\s*everyday|environmental\s*chemistry|nuclear\s*chemistry|"
    r"heterocyclic|pericyclic|sigmatropic|photochemistry|organometallic|group\s*theory|"
    r"spectroscopy|nmr|mass\s*spectrometry|mole\s*concept|stoichiometry|percentage\s*composition|"
    r"matter\b|measurement|uncertainty|significant\s*figures|dimensional|"
    r"f-block|lanthan|actin|hydrogen\b|level\s*-\s*[345]",
    re.I,
)

# Map clean NEET/JEE Chemistry test titles -> GATE XL0 chapters
CHEM_CHAPTER_RULES = [
    ("chem/atomic-structure", r"atomic\s*structure|structure\s*of\s*atom|subatomic|atomic\s*model|bohr|quantum\s*number|electronic\s*config|periodic|mendeleev|nomenclature\s*of\s*elements"),
    ("chem/bonding", r"chemical\s*bonding|molecular\s*structure|vsepr|hybridi[sz]|valence\s*bond|molecular\s*orbital|hydrogen\s*bond|dipole|lattice\s*energy|ionic\s*solid|tetravalence"),
    ("chem/inorganic", r"coordination|cft|crystal\s*field|d-block|s-block|p-block|group-1[345678]|nitrogen\s*&\s*phosphorus|oxygen\s*&\s*sulphur|halogen|alkali|alkaline\s*earth|transition\s*element"),
    ("chem/electrochemistry", r"electrochem|redox|nernst|conductance|kohlrausch|electrochemical\s*series|cell\s*potential|galvanic|electrolytic"),
    ("chem/kinetics", r"kinetic|rate\s*law|order\s*of\s*a?\s*chemical\s*reaction|zero\s*order|first\s*order|arrhenius|collision\s*theory|catalysis"),
    ("chem/thermodynamics", r"thermodynamic|thermochem|enthalpy|entropy|gibbs|hess|first\s*law|second\s*law|spontaneity"),
    ("chem/equilibrium", r"equilibri|ionic\s*equilibri|acid|base|buffer|\bph\b|solubility\s*product|common\s*ion|hydrolysis\s*of\s*salt|solution|colligative|henry|raoult|osmotic|boiling\s*point|freezing\s*point|van't\s*hoff"),
    ("chem/organic-compounds", r"aldehyde|ketone|carboxyl|amine|diazonium|cannizzaro|aldol|biomolecule|carbohydrate|amino\s*acid|protein|lipid|nucleic\s*acid"),
    ("chem/organic-basics", r"organic\s*chemistry|basic\s*principles|goc|isomer|stereochem|aromatic|hydrocarbon|alkane|alkene|alkyne|benzene|haloalkane|haloarene|alkyl\s*halide|sn1|sn2|e1|e2|alcohol|phenol|ether|grignard|tautomer|electrophilic|nucleophilic|reaction\s*mechanism|hyperconjugation|inductive|resonance"),
]

# Map clean NEET Biology test titles -> GATE XL1-XL4 chapters
BIO_CHAPTER_RULES = [
    ("bio/biomolecules", r"\bbiomolecule|carbohydrate|amino\s*acid|protein\s*structure|lipid|nucleotide|nucleic\s*acid"),
    ("bio/enzymes-bioenergetics", r"\benzyme|bioenergetic"),
    ("bio/metabolism", r"\bmetabolism|glycolysis|krebs|tca\s*cycle|oxidative\s*phosphorylation|respiration\s*in\s*plants|cellular\s*respiration"),
    ("bio/cell-biology", r"\bcell\b|mitosis|meiosis|cell\s*cycle|cell\s*division|organelle|membrane\s*transport|cytoskeleton"),
    ("bio/molecular-biology", r"molecular\s*basis|dna\s*replication|transcription|translation|genetic\s*code|operon|gene\s*expression|dna\s*repair"),
    ("bio/genetics", r"\bgenetic|mendel|inheritance|linkage|crossing\s*over|pedigree|chromosomal\s*disorder|sex\s*determination"),
    ("bio/evolution", r"\bevolution|hardy\s*weinberg|natural\s*selection|origin\s*of\s*life|speciation"),
    ("bio/ecology", r"\becolog|ecosystem|biodiversity|conservation|population\s*interaction|biogeochemical|succession|environmental\s*issue"),
    ("bio/immunology", r"\bimmun|vaccin|antibod|antigen|lymphocyte|hypersensitivity|aids\b|cancer\b|human\s*health\s*and\s*disease"),
    ("bio/microbiology", r"\bmicrob|bacteri|virus|fungi|ferment|sewage\s*treatment|biogas|antibiotic"),
    ("bio/rdna", r"recombinant\s*dna|biotechnolog|pcr\b|cloning|plasmid|restriction\s*enzyme|gel\s*electrophoresis|gene\s*therapy|transgenic"),
    ("bio/plant-biology", r"\bplant|flowering\s*plant|photosynthes|transpiration|mineral\s*nutrition|photoperiod|vernaliz|auxin|gibberellin|cytokinin|abscisic|ethylene|anatomy\s*of\s*flowering|morphology\s*of\s*flowering|angiosperm|bryophyte|pteridophyte|gymnosperm|algae"),
    ("bio/animal-diversity-behaviour", r"animal\s*kingdom|chordata|hemichordata|arthropoda|mollusca|annelida|platyhelminthes|cnidaria|porifera|frog|cockroach|earthworm|animal\s*behaviour|living\s*world|biological\s*classification"),
    ("bio/animal-physiology", r"digest|breath|respiratory\s*organ|body\s*fluid|circulat|heart|excret|micturition|locomotion|muscle|neural|nervous|brain|eye|ear|endocrine|hormone|chemical\s*coordination|structural\s*organisation\s*in\s*animals"),
    ("bio/developmental-biology", r"reproduction|gametogenesis|spermatogenesis|oogenesis|fertilis|embryo|cleavage|gastrulation|placenta|contraception"),
]

# Explicit physics / non-bio exclusions for unlabelled NEET tests
PHYS_EXCLUDE = re.compile(
    r"motion|force|work,\s*energy|power|gravitation|wave|optics|electrostat|magnet|"
    r"current\s*electricity|capacitor|induction|fluid\s*mechanics|elastic|visco|surface\s*tension|"
    r"kinematic|projectile|vector|ray\s*optics|lens|mirror|semiconductor|diode|transistor|"
    r"photoelectric|alternating\s*current|oscillation|shm|pendulum|sound|doppler|calorimet|"
    r"kinetic\s*theory|thermal\s*properties|electric\s*field|dipole|electric\s*charge|"
    r"gauss|kirchhoff|wheatstone|potentiometer|transformer|logic\s*gate|communication\s*system|"
    r"rotational|torque|angular\s*momentum|moment\s*of\s*inertia|centre\s*of\s*mass|friction|newton",
    re.I,
)


def match_rule(text, rules):
    for label, rx in rules:
        if re.search(rx, text, re.I):
            return label
    return None


def main():
    inc_edurev = {}
    subj_edurev = {}
    lab_edurev = {}
    stats = Counter()

    def add_edurev(exam, f, subject=None, label=None):
        key = f"{exam}/{f.name}"
        assert f.stem not in inc_edurev or inc_edurev[f.stem] == key, f"stem collision {key}"
        inc_edurev[f.stem] = key
        if subject:
            subj_edurev[f.stem] = subject
        if label:
            lab_edurev[f.stem] = label
        stats[(exam, subject or "infer", label or "-")] += 1

    def files(site, exam):
        return [f for f in sorted((W / site / exam).glob("*.json")) if not f.name.startswith("_")]

    # 1. edurev/gate_xl: keep own 10 GATE XL mock tests (all bio; will be audited Q-by-Q)
    # Note: files in sources/web/edurev/gate_xl/ are auto-loaded by weblib.files(), so only add subjects/labels here
    for f in files("edurev", "gate_xl"):
        subj_edurev[f.stem] = "bio"
        stats[("gate_xl", "bio", "-")] += 1

    # 2. edurev/jam_bt: Biology topic tests only (skip pure Physics/Math/Chem & mixed mocks)
    for f in files("edurev", "jam_bt"):
        d = json.loads(f.read_text())
        t = d.get("title") or ""
        if re.search(r"Mock\s*Test|Physics|Mathematics|Organic\s*Chemistry|Physical\s*Chemistry|Inorganic\s*Chemistry", t, re.I):
            continue
        ch = match_rule(t, BIO_CHAPTER_RULES)
        add_edurev("jam_bt", f, "bio", ch)

    # 3. edurev/tifr: ONLY CSIR NET Life Sciences Mock Tests (exclude Chemistry/Physics/Math)
    for f in files("edurev", "tifr"):
        d = json.loads(f.read_text())
        c = d.get("course") or ""
        if re.search(r"CSIR\s*NET\s*Life", c, re.I):
            add_edurev("tifr", f, None, None)

    # 4. edurev/neet_ug: Class 11-12 / UG Chemistry (XL0) and Biology (XL1-XL4)
    for f in files("edurev", "neet_ug"):
        d = json.loads(f.read_text())
        t, c = d.get("title") or "", d.get("course") or ""
        if PYQ_PAGE.search(t + " " + c):
            continue
        is_bio_course = bool(re.search(r"biolog|botan|zoolog", c, re.I))
        is_chem_course = bool(re.search(r"chemi", c, re.I))

        if is_chem_course or (not is_bio_course and not PHYS_EXCLUDE.search(t) and match_rule(t, CHEM_CHAPTER_RULES)):
            if CHEM_EXCLUDE.search(t):
                continue
            ch = match_rule(t, CHEM_CHAPTER_RULES)
            if ch:
                add_edurev("neet_ug", f, "chem", ch)
        elif is_bio_course or (not PHYS_EXCLUDE.search(t) and match_rule(t, BIO_CHAPTER_RULES)):
            ch = match_rule(t, BIO_CHAPTER_RULES)
            if ch or is_bio_course:
                add_edurev("neet_ug", f, "bio", ch)

    # 5. edurev/jee_main: ONLY non-PYQ, non-JEE-Adv Chemistry matching XL0 syllabus
    js_path = W / "edurev/jee_main.subjects.json"
    js = json.loads(js_path.read_text()) if js_path.exists() else {}
    for f in files("edurev", "jee_main"):
        if js.get(f.stem) != "chem":
            continue
        d = json.loads(f.read_text())
        t, c = d.get("title") or "", d.get("course") or ""
        if PYQ_PAGE.search(t + " " + c) or CHEM_EXCLUDE.search(t):
            continue
        ch = match_rule(t, CHEM_CHAPTER_RULES)
        if ch:
            add_edurev("jee_main", f, "chem", ch)

    # 6. General Aptitude & Probability/Stats from GATE EC/PH/CS
    for ex in ("gate_ec", "gate_ph"):
        for f in files("edurev", ex):
            d = json.loads(f.read_text())
            t = d.get("title") or ""
            if re.search(r"^Test:\s*General\s*Aptitude", t, re.I):
                add_edurev(ex, f, "apt", None)
    for f in files("edurev", "gate_cs"):
        d = json.loads(f.read_text())
        t = d.get("title") or ""
        if re.search(r"Probability", t, re.I):
            add_edurev("gate_cs", f, "math", "math/probability-statistics")

    (W / "edurev/gate_xl.include.json").write_text(json.dumps(sorted(inc_edurev.values()), indent=1))
    (W / "edurev/gate_xl.subjects.json").write_text(json.dumps(subj_edurev, indent=1, sort_keys=True))
    (W / "edurev/gate_xl.labels.json").write_text(json.dumps(lab_edurev, indent=1, sort_keys=True))

    # 7. indiabix/tifr -> indiabix/gate_xl (General Aptitude)
    inc_ib, subj_ib = [], {}
    for f in files("indiabix", "tifr"):
        inc_ib.append(f"tifr/{f.name}")
        subj_ib[f.stem] = "apt"
    (W / "indiabix/gate_xl.include.json").write_text(json.dumps(sorted(inc_ib), indent=1))
    (W / "indiabix/gate_xl.subjects.json").write_text(json.dumps(subj_ib, indent=1, sort_keys=True))

    print(f"edurev: {len(inc_edurev)} included files, {len(subj_edurev)} subjects, {len(lab_edurev)} labels")
    print(f"indiabix: {len(inc_ib)} included files")
    by_subj = Counter()
    for (ex, s, l), cnt in stats.items():
        by_subj[s] += cnt
    print("Files by subject:", dict(by_subj))
    for (ex, s, l), cnt in sorted(stats.items()):
        print(f"  {ex:10s} {s:6s} {l:32s} {cnt:3d}")


if __name__ == "__main__":
    main()
