"""Question bank (web) for GATE Physics, CSIR NET Physical Sciences, JEST Physics and TIFR GS Physics: one shared pool of EduRev physics tests
(sources/web/edurev/{gate_ph,csir_net,jam_ph}, tools/scrape_edurev.py), given to each of the four exams as its OWN copy (ids edurev-<exam>-<test>-qNN,
exam_tags [<exam>]), so every exam stays separately locked and paid. Usage: python3 tools/papers/physics_bank_edurev.py
(-> content/bank/web_edurev/{gate_ph,csir_net,jest,tifr_ph}.json)

The four syllabi are the same MSc physics (tools/add_msc_physics.py); the IIT JAM Physics topic tests cover its BSc core (mechanics, EM, quantum,
thermal, electronics, mathematical methods), so they are part of the pool. JAM topics outside these syllabi (fluids, DC / AC circuits) are left out.
Extraction: webbank.entries() keeps the usable items (options + key consistent with the explanation, figures downloaded); MSQ items EduRev ships
WITHOUT options and numericals without a stated number are dropped there. Past-year repeats are dropped here (a bank item must not repeat a PYQ we show).
Tagging, in this order of authority:
  1. SUBJECT (physics vs general aptitude): the test title when it says so, else a classifier trained on official GATE General Aptitude questions vs the
     physics PYQs; low margin -> dropped. Aptitude goes only to exams whose syllabus has it (GATE PH, CSIR NET Part A).
  2. CHAPTER: the test title when it names one ("Test: Quantum Mechanics - 1", "Crystals MCQ Level - 1"); mixed / combined tests and mocks: the embedding
     classifier trained on the tagged physics PYQs, kept only above MIN_MARGIN (held-out check: tools/physics_eval.py). A question never leaves the chapter its
     test names.
  3. SUBTOPIC: keyword rules inside the chapter (tools/physics_tags.py), limited to the subtopics the title allows.
Explanations are the source's, complete (no length cap), with their equation images placed back in the text."""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools"))
import webbank as wb  # noqa: E402
import physics_tags as pt  # noqa: E402
from embed_tag import classify  # noqa: E402
from fetch_web_images import target  # noqa: E402

EXAMS = ("gate_ph", "csir_net", "jest", "tifr_ph")
SOURCES = (("edurev", "gate_ph"), ("edurev", "csir_net"), ("edurev", "jam_ph"), ("chemcontent", "physics"))  # sources/web/<site>/<dir>
APT_EXAMS = {"gate_ph", "csir_net"}
MIN_MARGIN = 0.7  # chapter classifier: held-out physics PYQs (tools/physics_eval.py, 2026-10-14): 95.2% right at >= 0.7, keeping 88%; 91.3% with no threshold
SUBJ_MARGIN = 0.3
X = "skip"  # a topic outside the four syllabi
# test title -> (chapter, allowed subtopic prefixes or None = all of the chapter); None = not one chapter (mixed / mock test); "apt" = general aptitude
TITLE = [
    (r"general aptitude", ("apt", None)),
    (r"fluid|current electricity|alternating current", (X, None)),
    (r"perturbation", (pt.QM, ("Time-independent",))), (r"origin of quantum", (pt.QM, ("Basic ideas",))), (r"postulates of quantum", (pt.QM, ("Hilbert", "Basic ideas"))),
    (r"quantum mechanics in three", (pt.QM, ("Central potentials", "Angular momentum"))), (r"schrodinger", (pt.QM, ("One-dimensional", "Harmonic", "Basic ideas"))),
    (r"quantum", (pt.QM, None)),
    (r"nuclear|particle physics", (pt.NP, None)), (r"atomic|molecular", (pt.AM, None)), (r"solid state|crystal", (pt.CMP, None)),
    (r"bipolar", (pt.EL, ("Bipolar",))), (r"semiconductor diode", (pt.EL, ("Diodes",))), (r"digital|logic gate", (pt.EL, ("Digital logic", "Combinational", "ADC"))),
    (r"op.?amp|op[–-]amp", (pt.EL, ("Operational", "Active filters", "Feedback"))), (r"electronics", (pt.EL, None)),
    (r"capacitance|polari[sz]ation of dielectric", (pt.EM, ("Dielectrics",))),
    (r"electric charge|electric field|electric flux|gauss law|electrostatic", (pt.EM, ("Electrostatics", "Dielectrics"))),
    (r"magnetic effect|magnetostatic|emt - magneto", (pt.EM, ("Magnetostatics",))), (r"electromagnetic induction|faraday", (pt.EM, ("Maxwell",))),
    (r"maxwell's equation|propagation of em", (pt.EM, ("Maxwell", "Electromagnetic waves", "Reflection", "Poynting"))), (r"electromagnetic|electrodynamics", (pt.EM, None)),
    (r"maxwell's relation|thermodynamic potential|law of th?ermodynamic", (pt.TS, ("Laws of thermo",))), (r"kinetic theory", (pt.TS, ("Kinetic",))),
    (r"statistical|thermo", (pt.TS, None)),
    (r"special theory of relativity", (pt.CM, ("Special relativity",))), (r"central force", (pt.CM, ("Central force",))), (r"rigid body", (pt.CM, ("Rigid body",))),
    (r"simple harmonic", (pt.CM, ("Small oscillations",))), (r"centre of mass|newton's law|friction|circular motion|work, power", (pt.CM, ("Newtonian",))),
    (r"classical mechanics", (pt.CM, None)),
    (r"complex number", (pt.M, ("Complex analysis",))), (r"differential calculus|integral calculus|partial derivative", (pt.M, ("Calculus",))),
    (r"differential equation", (pt.M, ("Ordinary", "Partial"))), (r"linear algebra", (pt.M, ("Linear algebra",))), (r"vector calculus", (pt.M, ("Vector calculus",))),
    (r"mathematical physics", (pt.M, None)),
    (r"interference", (pt.OP, ("Interference",))), (r"diffraction", (pt.OP, ("Diffraction",))), (r"polari[sz]ation", (pt.OP, ("Polarization",))), (r"\bwaves\b", (pt.OP, ("Wave equation",))),
    (r"optics", (pt.OP, None)),
]
COMBINED = re.compile(r"combined|mock test|minor test|test report", re.I)


def label_of(title):
    if COMBINED.search(title):
        return None
    return next((v for rx, v in TITLE if re.search(rx, title, re.I)), None)


def expl_text(q):
    """The source's explanation with its equation images in place; cleaned of promo lines; never shortened. '' when it is a placeholder or an image is missing."""
    if q.get("_site", "edurev") != "edurev":
        return wb._ssc_sol(q.get("explanation", ""))
    if q.get("expl_imgs") and q.get("explanation_tok"):
        rel = lambda p: p.relative_to(REPO / "content").as_posix()
        paths = [target(q["file"], q["n"], f"x{i}", u, "edurev") for i, u in enumerate(q["expl_imgs"])]
        if not all(p.exists() for p in paths):
            return ""  # a half-readable solution is worse than none
        placed = wb.place(q["explanation_tok"], [rel(p) for p in paths])
        return wb._ssc_sol(placed) if placed else ""
    return wb._ssc_sol(q.get("explanation", ""))


def gold():
    """Tagged physics PYQs (chapter gold) and official GATE General Aptitude questions (apt gold), as (text, subject, chapter, subtopic)."""
    phy, apt = [], []
    for e in EXAMS:
        for f in sorted((REPO / "content/pyq" / e).glob("*.json")):
            for q in json.loads(f.read_text())["questions"]:
                phy.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), "phy", q["chapter"], q["subtopic"]))
    for e in ("gate_cs", "gate_ec", "gate_xl"):
        for f in sorted((REPO / "content/pyq" / e).glob("*.json")):
            for q in json.loads(f.read_text())["questions"]:
                if q.get("subject") == "apt" and q.get("chapter") in ("quantitative", "reasoning", "verbal"):
                    apt.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), "apt", q["chapter"], q["subtopic"]))
    return phy, apt


def pool():
    """-> [(test#n, question, 'subject/chapter/subtopic', margin or None)] for the whole pool, once (every exam gets a copy of it)."""
    pyq = wb.corpus()
    phy, apt = gold()
    rows, seen, drop = [], set(), {"repeats a PYQ": 0, "duplicate": 0, "outside the syllabi": 0}
    for site_, src in SOURCES:
        for site, k, q in wb.entries(site_, src):
            g = wb.gset(q)
            if len(g) >= 4 and len(g & pyq) / len(g) >= 0.5:
                drop["repeats a PYQ"] += 1
                continue
            norm = re.sub(r"\W+", "", q["stem"].lower()) + "|" + "|".join(sorted(re.sub(r"\W+", "", o.lower()) for o in q["options"]))
            if norm in seen:
                drop["duplicate"] += 1
                continue
            seen.add(norm)
            lab = label_of(q["title"])
            if lab and lab[0] == X:
                drop["outside the syllabi"] += 1
                continue
            q = dict(q, _site=site, stem=re.sub(r"^\s*Question\s*\d+\s*[.:]?\s*", "", q["stem"]))  # ChemContent numbers its stems
            rows.append((f"{site}:{k}", q, lab))
    text = lambda q: q["stem"] + "\n" + "\n".join(q["options"] or [])
    unk = [(k, q) for k, q, lab in rows if lab is None]
    subj = {}
    if unk:
        r = classify("gate_ph", [(k, "all", text(q)) for k, q in unk], extra_gold=[(t, "all", s, "x") for t, s, _, _ in phy + apt], bootstrap=False)
        subj = {k: (r.get(k, {}).get("chapter"), r.get(k, {}).get("margin", 0)) for k, _ in unk}
    chap = {}
    for sub, g in (("phy", phy), ("apt", apt)):
        items = [(k, sub, text(q)) for k, q, lab in rows
                 if (lab is None and subj.get(k, (None, 0))[0] == sub and subj[k][1] >= SUBJ_MARGIN) or (sub == "apt" and lab and lab[0] == "apt")]
        if items:
            r = classify("gate_ph", items, extra_gold=g, bootstrap=False)
            chap.update({k: (r[k]["chapter"], r[k].get("margin", 0)) for k, _, _ in items if r.get(k, {}).get("chapter")})
    out = []
    drop.update({"subject unsure": 0, "chapter unsure": 0})
    for k, q, lab in rows:
        body = q["stem"] + " " + " ".join(q["options"])
        if lab and lab[0] != "apt":
            ch, prefixes = lab
            names = pt.S(ch, *prefixes) if prefixes else None
            out.append((k, q, pt.tag(ch, body, names, names[0] if names else None), None))
            continue
        s, m = subj.get(k, (None, 0))
        is_apt = bool(lab and lab[0] == "apt") or (not lab and s == "apt" and m >= SUBJ_MARGIN)
        is_phy = not lab and s == "phy" and m >= SUBJ_MARGIN
        if not (is_apt or is_phy):
            drop["subject unsure"] += 1
            continue
        if k not in chap or chap[k][1] < MIN_MARGIN:
            drop["chapter unsure"] += 1
            continue
        if is_apt:
            out.append((k, q, next(t for t in wb.SUBS_LIST if t.startswith(f"apt/{chap[k][0]}/")), chap[k][1]))
        else:
            out.append((k, q, pt.tag(chap[k][0], body), chap[k][1]))
    print(f"pool: {len(out)} tagged questions; dropped {drop}", file=sys.stderr)
    return out


def write(exam, rows):
    qs = []
    for k, q, tag, margin in rows:
        sub, c, t = tag.split("/")
        if sub == "apt" and (exam not in APT_EXAMS or (exam == "csir_net" and c == "verbal")):
            continue  # JEST / TIFR physics have no general-aptitude section; CSIR NET Part A is quantitative + reasoning only
        site, k = k.split(":", 1)
        f, n = k.split("#")
        typ = "nat" if not q["options"] else ("msq" if isinstance(q["key"], list) else "mcq")
        d = {"id": f"{site}-{exam}-{f}-q{int(n):02d}", "subject": sub, "chapter": c, "subtopic": t, "exam_tags": [exam], "type": typ, "stem": q["stem"], "options": q["options"],
             "answer": q["key"], "solution": expl_text(q), "images": q["images"], "reviewed": False, "source_url": q["url"], "source_label": f"{wb.SITES[site]} · {q['title']}", "auto_tag": True}
        if margin is not None:
            d["tag_margin"] = round(margin, 3)
        qs.append(d)
    out = REPO / "content/bank/web_edurev" / f"{exam}.json"
    out.write_text(json.dumps({"meta": {"kind": "web_bank", "source": "EduRev physics practice sets (GATE PH, CSIR NET PS and IIT JAM Physics tests)", "source_url": qs[0]["source_url"] if qs else "",
                                        "license": "Questions from EduRev physics tests (per-question source_url); answer key and explanation as published there, checked for consistency; excludes PYQs",
                                        "notes": "One shared physics pool, copied per exam. Chapter: the test title, else the embedding classifier above a calibrated margin. Subtopic: keyword rules inside the chapter."},
                               "questions": qs}, indent=1, ensure_ascii=False))
    print(out.relative_to(REPO), len(qs))


if __name__ == "__main__":
    rows = pool()
    for e in EXAMS:
        write(e, rows)
