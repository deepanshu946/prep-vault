"""Bulk web question bank: sources/web/<site>/<exam>/*.json (scrapers) -> content/bank/web_<site>/<exam>.json.

select(exam) picks up to TARGET questions across all sites: text-only (figure items skipped), key present, key consistent with the
site's own explanation, not a PYQ, not a duplicate, tagged to the exam's syllabus by tools/webtag.py (auto_tag=true, subtopic best
effort), chapter-balanced. Hand-curated picks (tools/papers/bank_edurev_jam_bt.py: P) keep their tags and our own solutions.
Each site builder calls write(site, exam). Usage: python3 tools/papers/bank_web_<site>_<exam>.py
"""
import json, math, re, runpy, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
from webtag import tag as autotag  # noqa: E402
from weblib import SITES, candidates, gset  # noqa: E402

TARGET = {"jam_bt": 5000, "gate_xl": 5000, "tifr": 5000, "jam_ph": 5000, "jam_cy": 5000, "jam_ma": 5000,
          "jam_ms": 5000, "jam_gg": 5000, "jam_en": 5000, "gate_cs": 5000, "gate_ec": 5000, "gatb": 5000,
          "jee_main": 5000, "jee_adv": 5000}  # no cap: take everything usable
FIG = re.compile(r"\b(figure|diagram|graph|pedigree|picture|image|shown below|as shown|the above|table (below|given)|in the table|following (structure|scheme|curve|plot|table|reaction)|plot)\b", re.I)
RESTRICT = [
            # IIT JAM Physics (EduRev "Topic wise Tests for IIT JAM Physics" -> jamph-* chapters, per-question source topic)
            (r"Newton|Friction Force", ["phy/jamph-newtonian-mechanics"]), (r"Circular Motion", ["phy/jamph-newtonian-mechanics"]),
            (r"Central Force", ["phy/jamph-central-force-gravitation"]), (r"Centre Of Mass|Center Of Mass", ["phy/jamph-particle-systems"]),
            (r"Rigid Body", ["phy/jamph-rigid-body"]), (r"Fluid Dynamics", ["phy/jamph-fluids"]),
            (r"Work,? Power And Energy|Work And Energy(?! In Electro)", ["phy/jamph-particle-systems"]),
            (r"Simple Harmonic", ["phy/jamph-oscillations"]), (r"^(?!.*Electromagnetic).*\bWaves\b", ["phy/jamph-waves"]),
            (r"Vector Calculus", ["phy/jamph-calculus-vectors"]), (r"Differential Calculus|Partial Derivatives", ["phy/jamph-calculus-vectors"]),
            (r"Integral Calculus", ["phy/jamph-calculus-vectors"]), (r"Differential Equation", ["phy/jamph-odes-fourier"]),
            (r"Linear Algebra", ["phy/jamph-matrices-complex"]), (r"Complex Number", ["phy/jamph-matrices-complex"]),
            (r"Work And Energy In Electro", ["phy/jamph-electrostatics"]), (r"Polari[sz]ation Of Dielectric", ["phy/jamph-electrostatics"]),
            (r"Electric Charge|Electric Field|Electric Flux|Gauss Law|Electrostatics|Capacitance", ["phy/jamph-electrostatics"]),
            (r"Current Electricity", ["phy/jamph-circuits"]), (r"Alternating Current", ["phy/jamph-circuits"]),
            (r"Magnetic Effect|Magnetostatics", ["phy/jamph-magnetism-induction"]), (r"Electromagnetic Induction|Faraday", ["phy/jamph-magnetism-induction"]),
            (r"Maxwell.?s Equation|Propagation Of E?M Wave", ["phy/jamph-maxwell-em-waves"]),
            (r"Kinetic Theory", ["phy/jamph-kinetic-theory"]),
            (r"First Law Of T[eh]ermodynamic", ["phy/jamph-thermodynamics"]), (r"Second Law Of T[eh]ermodynamic", ["phy/jamph-thermodynamics"]),
            (r"Maxwell.?s Relation|Thermodynamic Potential", ["phy/jamph-thermodynamics"]),
            (r"Statistical Physics", ["phy/jamph-statistical-physics"]), (r"Special Theory Of Relativity", ["phy/jamph-relativity"]),
            (r"Origin Of Quantum", ["phy/jamph-quantum-origins"]), (r"Postulates Of Quantum|Application Of Schrodinger|Quantum Mechanics In Three", ["phy/jamph-quantum-mechanics"]),
            (r"Nuclear Physics", ["phy/jamph-nuclear-physics"]), (r"Crystals", ["phy/jamph-solid-state"]),
            (r"Semiconductor Diode", ["phy/jamph-semiconductor-devices"]), (r"Bipolar Junction Transistor", ["phy/jamph-semiconductor-devices"]),
            (r"OP.?AMP|Op.?amp", ["phy/jamph-analog-electronics"]), (r"Digital Electronics|Logic Gates", ["phy/jamph-digital-electronics"]),
            (r"Diffraction", ["phy/jamph-wave-optics"]), (r"Interference", ["phy/jamph-wave-optics"]),
            (r"Polari[sz]ation(?! Of Dielectric)", ["phy/jamph-wave-optics"]),
            # IIT JAM Mathematics (EduRev "Topic-wise Tests"/"Mock Test Series" courses -> jama-* chapters)
            (r"Differential [Ee]quation", ["math/jama-differential-equations"]),
            (r"Group [Tt]heory", ["math/jama-groups"]),
            (r"Indeterminate [Ff]orm", ["math/jama-real-functions"]),
            (r"Linear [Tt]ransform", ["math/jama-vector-spaces"]),
            (r"Linear [Aa]lgebra", ["math/jama-vector-spaces", "math/jama-matrices"]),
            (r"\bMatrix\b|\bMatrices\b", ["math/jama-matrices"]),
            (r"Permutations? and Combinations?", ["math/jama-basic-algebra"]),
            (r"Binomial [Tt]heorem", ["math/jama-basic-algebra"]),
            (r"Sequences? and Series", ["math/jama-sequences-series"]),
            (r"Integral [Cc]alculus|\bIntegrals\b", ["math/jama-integral-calculus"]),
            (r"Functions of One,? Two,? or Three", ["math/jama-multivariable-functions", "math/jama-real-functions"]),
            (r"Real Analysis(?! of)", ["math/jama-real-functions", "math/jama-sequences-series"]),
            (r"Ecology|Animal Behav", ["bio/ecology"]), (r"Genetics", ["bio/genetics"]), (r"Molecular Biology", ["bio/molecular-biology"]),
            (r"Animal Physiology", ["bio/animal-physiology", "bio/cell-signalling"]), (r"Mathematics", ["math/algebra", "math/matrices", "math/trig-geometry", "math/calculus", "math/probability-statistics"]),
            (r"Organic Chem", ["chem/organic-basics", "chem/organic-compounds"]), (r"Physical Chem", ["chem/atomic-structure", "chem/bonding", "chem/equilibrium", "chem/thermodynamics", "chem/kinetics", "chem/electrochemistry", "chem/photochemistry"]),
            (r"Inorganic", ["chem/inorganic", "chem/bonding", "chem/atomic-structure"]), (r"Physics", ["phy/mechanics", "phy/thermal", "phy/electromagnetism", "phy/optics", "phy/modern-physics"]),
            (r"Biotech .*Techniques|Techniques", ["bio/techniques", "bio/rdna", "bio/bioinformatics", "bio/plant-biotech", "bio/animal-biotech"]), (r"Cell Biology", ["bio/cell-biology", "bio/cell-signalling"]),
            (r"Microbiology MCQ", ["bio/microbiology", "bio/immunology"]), (r"Development", ["bio/developmental-biology"]), (r"Plant Physiology", ["bio/plant-biology"]),
            (r"Carbohydrates|Lipids|Nucleic Acids", ["bio/biomolecules"]), (r"Bioenergetics", ["bio/enzymes-bioenergetics"]), (r"Metabolism MCQ", ["bio/metabolism"])]
TAX = json.loads((REPO / "content/taxonomy.json").read_text())
SUBS = {f"{s['id']}/{c['id']}/{t}" for s in TAX["subjects"] for c in s["chapters"] for t in c["subtopics"]}


def syllabus(exam):
    return {c for sec in TAX["exam_syllabus"][exam]["sections"] for c in sec["chapters"]}


def expl_ok(q):
    """The site's explanation often says 'correct answer is Option X': it must match the site key."""
    m = re.search(r"correct (?:answer|option)(?: is| would be)?[:\s]*\(?(?:option\s*)?\(?([A-E])\b", q.get("explanation", ""), re.I)
    return not m or "ABCDE".index(m[1].upper()) == q["key"]


def clean(e):
    e = re.sub(r"\n{2,}", "\n\n", e).strip()
    return e if len(e) <= 1100 else e[:1100].rsplit(".", 1)[0] + "."


def local_imgs(site, q):
    """Downloaded figures of an EduRev question -> (stem image paths, options with option images inlined) or None if any is missing."""
    if site != "edurev" or "stem_imgs" not in q:
        return None
    from fetch_web_images import target
    rel = lambda p: p.relative_to(REPO / "content").as_posix()
    stem = []
    for i, u in enumerate(q["stem_imgs"]):
        p = target(q["file"], q["n"], f"s{i}", u)
        if not p.exists():
            return None
        stem.append(rel(p))
    opts = []
    for j, (o, us) in enumerate(zip(q["options"], q["opt_imgs"])):
        parts = [o] if o.strip() else []
        for i, u in enumerate(us):
            p = target(q["file"], q["n"], "abcde"[j] + (str(i) if i else ""), u)
            if not p.exists():
                return None
            parts.append(f"![({'ABCDE'[j]})]({rel(p)})")
        if not parts:
            return None
        opts.append(" ".join(parts))
    return stem, opts


def entries(site, exam):
    allowed_all, out = syllabus(exam), []
    for k, q in candidates(site, exam):
        if isinstance(q["key"], list) and not q["key"]:
            continue
        is_nat = not q["options"]
        if not is_nat and (not 2 <= len(q["options"]) <= 5 or (not isinstance(q["key"], list) and not expl_ok(q))):
            continue
        if q["images"]:  # figure question: needs its downloaded images
            li = local_imgs(site, q)
            if not li:
                continue
            q = dict(q, images=li[0], options=li[1])
        elif not all(o.strip() for o in q["options"]) or len(q["stem"]) < 20 or FIG.search(q["stem"]):
            continue
        allowed, prior = allowed_all, None
        if site == "ebc":  # the EasyBiologyClass mocks we use are all biology
            allowed = {c for c in allowed_all if c.startswith("bio/")}
        for rx, chs in RESTRICT:
            if re.search(rx, q["title"]) and "Mock Test" not in q["title"]:
                inter = allowed_all & set(chs)
                if inter:  # a title match that names another exam's chapters doesn't apply here; keep scanning
                    allowed, prior = inter, chs[0] if chs[0] in inter else next(iter(inter))
                    break
        t = autotag(q["stem"], " ".join(q["options"]), allowed or allowed_all, prior)
        if t and t in SUBS:
            out.append((site, k, q, t))
    return out


def select(exam):
    curated = {}
    for site, fn in (("edurev", "bank_edurev_jam_bt.py"),):
        if exam == "jam_bt":
            curated = runpy.run_path(str(REPO / "tools/papers" / fn), run_name="curated")["P"]
    pool, seen = [], []
    from weblib import raw
    sites = [s for s in SITES if (REPO / "sources/web" / s / exam).exists()]
    for site in sites:
        pool += entries(site, exam)
    pool.sort(key=lambda e: (e[1] not in curated or e[0] != "edurev",))  # curated first, stable otherwise
    chosen, per, cap = [], {}, 10 ** 9
    by_key, rank = {}, {}
    for e in pool:  # interleave sites/chapters: rank within (chapter, site)
        ch = e[3].rsplit("/", 1)[0]
        rank[e[:2]] = by_key.setdefault((ch, e[0]), 0)
        by_key[(ch, e[0])] += 1
    order = sorted(pool, key=lambda e: (not (e[0] == "edurev" and e[1] in curated), rank[e[:2]]))
    for site, k, q, t in order:
        cur = site == "edurev" and k in curated
        if cur:
            t = curated[k][0]
        ch = t.rsplit("/", 1)[0]
        g = gset(q)
        if len(chosen) >= TARGET[exam] or (per.get(ch, 0) >= cap and not cur):
            continue
        if any(len(g & h) / max(1, min(len(g), len(h))) >= 0.6 for h in seen):
            continue
        seen.append(g)
        per[ch] = per.get(ch, 0) + 1
        chosen.append((site, k, q, t, curated[k][2] if cur else clean(q.get("explanation", "")), not cur))
    return chosen


def write(site, exam):
    qs = []
    for s, k, q, t, sol, auto in select(exam):
        if s != site:
            continue
        sub, c, tt = t.split("/")
        f, n = k.split("#")
        typ = "nat" if not q["options"] else ("msq" if isinstance(q["key"], list) else "mcq")
        d = {"id": f"{site}-{exam}-{f}-q{int(n):02d}", "subject": sub, "chapter": c, "subtopic": tt, "exam_tags": [exam],
             "type": typ,
             "stem": q["stem"], "options": q["options"], "answer": q["key"], "solution": sol, "images": q["images"], "reviewed": False,
             "source_url": q["url"], "source_label": f"{SITES[site]} · {q['title']}"}
        if auto:
            d["auto_tag"] = True
        qs.append(d)
    out = REPO / "content/bank" / f"web_{site}" / f"{exam}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"meta": {
        "kind": "web_bank", "source": f"{SITES[site]} practice sets", "source_url": qs[0]["source_url"] if qs else "",
        "license": f"Questions from {SITES[site]} pages listed for this exam (per-question source_url); answer key and explanation as published there, checked for consistency; excludes PYQs",
        "notes": "auto_tag: chapter/subtopic assigned by keyword rules (tools/webtag.py), best effort."}, "questions": qs}, indent=1, ensure_ascii=False))
    print(out.relative_to(REPO), len(qs))
    return qs


if __name__ == "__main__":
    import collections
    exam = sys.argv[1]
    ch = select(exam)
    print(exam, len(ch), dict(collections.Counter(c[0] for c in ch)))
    for c, n in sorted(collections.Counter(c[3].rsplit("/", 1)[0] for c in ch).items(), key=lambda x: -x[1]):
        print(f"  {c}: {n}")
