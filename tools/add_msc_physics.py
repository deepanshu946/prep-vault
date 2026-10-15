#!/usr/bin/env python3
"""Add GATE Physics (gate_ph), CSIR NET Physical Sciences (csir_net), JEST Physics (jest) and TIFR GS Physics (tifr_ph) to content/taxonomy.json (idempotent).

The four syllabi are the same MSc-level physics, so they share one set of chapters (subject `phy`, ids `msc-*`); each exam's `exam_syllabus` groups
those chapters into the sections of ITS OWN official syllabus, and a chapter's `exams` lists the exams whose syllabus contains it. A question's chapter is
fixed by its source (page / test title) and never leaves it; only the subtopic is chosen inside the chapter.
Syllabus sources (sources/syllabus/msc_physics/): GATE 2027 PH (gate2027.iitm.ac.in, 11 sections), JEST syllabus pdf (jest.org.in, 6 sections), Joint CSIR-UGC NET
December 2026 information bulletin (Physical Sciences: Part A/B/C scheme), TIFR GS physics areas (admission test description).
    python3 tools/add_msc_physics.py
"""
import json, re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TAXO = REPO / "content/taxonomy.json"
EXAMS = {"gate_ph": "GATE Physics (PH)", "csir_net": "CSIR NET Physical Sciences", "jest": "JEST Physics", "tifr_ph": "TIFR GS Physics"}
ALL = list(EXAMS)


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48].strip("-")


# (chapter id, name, exams, subtopics)
CHAPTERS = [
    ("msc-measurements-error", "Measurements and Error Analysis", ALL,
     ["Units and dimensions", "Least count and significant figures", "Error analysis and propagation", "Statistics of measurements and curve fitting", "Resistance and other electrical measurements", "Grounding, noise and lock-in detection", "Power supply design", "Experimental techniques and detectors"]),
    ("msc-math-physics", "Mathematical Methods of Physics", ALL,
     ["Linear algebra (vector spaces, matrices, eigenvalues)", "Calculus and series", "Vector calculus and curvilinear coordinates", "Tensors", "Ordinary differential equations", "Partial differential equations and Sturm-Liouville theory", "Special functions", "Complex analysis and residues", "Fourier series and transforms", "Laplace transforms", "Group theory", "Probability and distributions", "Numerical methods"]),
    ("msc-classical-mechanics", "Classical Mechanics", ALL,
     ["Newtonian mechanics, collisions and rotating frames", "Lagrangian formulation and variational principles", "Hamiltonian formulation and canonical transformations", "Symmetries and conservation laws", "Central force and Kepler problem", "Small oscillations and normal modes", "Rigid body dynamics", "Special relativity"]),
    ("msc-thermo-stat", "Thermodynamics and Statistical Mechanics", ALL,
     ["Laws of thermodynamics and thermodynamic potentials", "Kinetic theory and transport", "Probability distributions and random walk", "Ensembles and partition function (classical statistics)", "Quantum statistics (Fermi and Bose gases)", "Black body radiation and Bose-Einstein condensation", "Phase transitions and critical phenomena", "Paramagnetism and spin systems"]),
    ("msc-em-theory", "Electromagnetic Theory", ALL,
     ["Electrostatics and boundary value problems", "Dielectrics and conductors", "Magnetostatics and magnetic materials", "Maxwell's equations, potentials and gauges", "Electromagnetic waves in media", "Reflection, transmission and polarization", "Poynting theorem and radiation", "Relativistic electrodynamics", "Transmission lines and waveguides"]),
    ("msc-optics", "Optics", ALL,
     ["Wave equation, superposition and group velocity", "Interference", "Diffraction", "Polarization and birefringence", "Geometrical optics and matrices", "Lasers and Einstein coefficients"]),
    ("msc-quantum-mechanics", "Quantum Mechanics", ALL,
     ["Basic ideas, wave function and uncertainty principle", "Hilbert space, operators and formalism", "One-dimensional potentials, tunnelling and box", "Harmonic oscillator", "Angular momentum and spin", "Central potentials and hydrogen atom", "Time-independent perturbation theory", "Variational method and WKB", "Time-dependent perturbation theory", "Scattering theory", "Identical particles"]),
    ("msc-atomic-molecular", "Atomic and Molecular Physics", ALL,
     ["Atomic spectra and quantum numbers", "Coupling schemes and fine structure", "Zeeman, Paschen-Back and Stark effects", "Hyperfine structure", "Selection rules and transitions", "Rotational and vibrational spectra", "Electronic spectra and Franck-Condon principle", "Raman effect", "NMR, ESR and Mossbauer spectroscopy", "Lasers (population inversion, Einstein coefficients)"]),
    ("msc-condensed-matter", "Condensed Matter Physics", ALL,
     ["Crystal structure and X-ray diffraction", "Bonding in solids", "Lattice vibrations and specific heat", "Free electron theory", "Band theory", "Semiconductors", "Dielectric properties and ferroelectricity", "Magnetism", "Superconductivity"]),
    ("msc-nuclear-particle", "Nuclear and Particle Physics", ALL,
     ["Nuclear properties and binding energy", "Nuclear models (liquid drop and shell)", "Radioactive decays (alpha, beta, gamma)", "Nuclear reactions, fission and fusion", "Accelerators and detectors", "Elementary particles and quark model", "Symmetries and conservation laws"]),
    ("msc-electronics", "Electronics", ALL,
     ["Diodes and rectifiers", "Bipolar junction transistors", "Field effect transistors", "Feedback and oscillators", "Operational amplifiers", "Active filters and waveform generators", "Digital logic and Boolean algebra", "Combinational and sequential circuits", "ADC, DAC and timers"]),
]
CH = {c[0]: c for c in CHAPTERS}

# exam sections (ids are stable: the paywall / UI key on them) -> chapters of that exam's own syllabus
GA = ["apt/quantitative", "apt/reasoning", "apt/verbal"]
P = lambda *ids: [f"phy/{i}" for i in ids]
SYLLABUS = {
    "gate_ph": {"short": "GATE PH", "source": "GATE 2027 PH syllabus (gate2027.iitm.ac.in, IIT Madras): General Aptitude + sections 1-11", "sections": [
        {"id": "ga", "name": "General Aptitude", "chapters": GA},
        {"id": "s1", "name": "1. Measurements and Error Analysis", "chapters": P("msc-measurements-error")},
        {"id": "s2", "name": "2. Mathematical Physics", "chapters": P("msc-math-physics")},
        {"id": "s3", "name": "3. Classical Mechanics", "chapters": P("msc-classical-mechanics")},
        {"id": "s4", "name": "4. Thermodynamics and Statistical Mechanics", "chapters": P("msc-thermo-stat")},
        {"id": "s5", "name": "5. Electromagnetic Theory", "chapters": P("msc-em-theory")},
        {"id": "s6", "name": "6. Optical Physics", "chapters": P("msc-optics")},
        {"id": "s7", "name": "7. Quantum Mechanics", "chapters": P("msc-quantum-mechanics")},
        {"id": "s8", "name": "8. Atomic and Molecular Physics", "chapters": P("msc-atomic-molecular")},
        {"id": "s9", "name": "9. Solid State Physics", "chapters": P("msc-condensed-matter")},
        {"id": "s10", "name": "10. Nuclear and Particle Physics", "chapters": P("msc-nuclear-particle")},
        {"id": "s11", "name": "11. Electronics", "chapters": P("msc-electronics")}]},
    "csir_net": {"short": "CSIR NET PS", "source": "Joint CSIR-UGC NET Physical Sciences (705): Part A general aptitude + the physics units of Parts B and C (information bulletin December 2026)", "sections": [
        {"id": "part-a", "name": "Part A · General Aptitude", "chapters": GA[:2]},
        {"id": "u1", "name": "1. Mathematical Methods of Physics", "chapters": P("msc-math-physics")},
        {"id": "u2", "name": "2. Classical Mechanics", "chapters": P("msc-classical-mechanics")},
        {"id": "u3", "name": "3. Electromagnetic Theory", "chapters": P("msc-em-theory", "msc-optics")},
        {"id": "u4", "name": "4. Quantum Mechanics", "chapters": P("msc-quantum-mechanics")},
        {"id": "u5", "name": "5. Thermodynamics and Statistical Physics", "chapters": P("msc-thermo-stat")},
        {"id": "u6", "name": "6. Electronics and Experimental Methods", "chapters": P("msc-electronics", "msc-measurements-error")},
        {"id": "u7", "name": "7. Atomic and Molecular Physics", "chapters": P("msc-atomic-molecular")},
        {"id": "u8", "name": "8. Condensed Matter Physics", "chapters": P("msc-condensed-matter")},
        {"id": "u9", "name": "9. Nuclear and Particle Physics", "chapters": P("msc-nuclear-particle")}]},
    "jest": {"short": "JEST", "source": "JEST syllabus (jest.org.in, JEST-Syllabus.pdf): six sections; atomic / condensed matter / nuclear questions appear in past papers", "sections": [
        {"id": "math", "name": "Mathematical Methods", "chapters": P("msc-math-physics")},
        {"id": "cm", "name": "Classical Mechanics", "chapters": P("msc-classical-mechanics")},
        {"id": "em", "name": "Electromagnetism & Optics", "chapters": P("msc-em-theory", "msc-optics")},
        {"id": "qm", "name": "Quantum Mechanics", "chapters": P("msc-quantum-mechanics")},
        {"id": "thermo", "name": "Thermodynamics & Statistical Physics", "chapters": P("msc-thermo-stat")},
        {"id": "electronics", "name": "Electronics", "chapters": P("msc-electronics", "msc-measurements-error")},
        {"id": "other", "name": "Atomic, Condensed Matter & Nuclear (asked in past papers)", "chapters": P("msc-atomic-molecular", "msc-condensed-matter", "msc-nuclear-particle")}]},
    "tifr_ph": {"short": "TIFR PH", "source": "TIFR GS physics admission test: Classical Mechanics, Mathematics relevant to Physics, Electricity and Magnetism, Quantum Mechanics, Heat/Thermodynamics/Statistical Physics, General Physics, Modern Physics, Electronics and Experimental Physics", "sections": [
        {"id": "cm", "name": "Classical Mechanics", "chapters": P("msc-classical-mechanics")},
        {"id": "math", "name": "Mathematics relevant to Physics", "chapters": P("msc-math-physics")},
        {"id": "em", "name": "Electricity and Magnetism", "chapters": P("msc-em-theory")},
        {"id": "qm", "name": "Quantum Mechanics", "chapters": P("msc-quantum-mechanics")},
        {"id": "thermo", "name": "Heat, Thermodynamics and Statistical Physics", "chapters": P("msc-thermo-stat")},
        {"id": "general", "name": "General Physics (waves and optics)", "chapters": P("msc-optics")},
        {"id": "modern", "name": "Modern Physics (atomic, solid state, nuclear)", "chapters": P("msc-atomic-molecular", "msc-condensed-matter", "msc-nuclear-particle")},
        {"id": "electronics", "name": "Electronics and Experimental Physics", "chapters": P("msc-electronics", "msc-measurements-error")}]},
}


def main():
    t = json.loads(TAXO.read_text())
    t["exams"].update(EXAMS)
    phy = next(s for s in t["subjects"] if s["id"] == "phy")
    have = {c["id"] for c in phy["chapters"]}
    for cid, name, exams, subs in CHAPTERS:
        entry = {"id": cid, "name": name, "exams": exams, "subtopics": {slug(s): s for s in subs}}
        if cid in have:
            phy["chapters"] = [entry if c["id"] == cid else c for c in phy["chapters"]]
        else:
            phy["chapters"].append(entry)
    apt = next(s for s in t["subjects"] if s["id"] == "apt")
    for c in apt["chapters"]:  # general aptitude is shared: GATE GA (all three) and CSIR NET Part A (quantitative + reasoning)
        if c["id"] in ("quantitative", "reasoning", "verbal"):
            add = ["gate_ph"] + (["csir_net"] if c["id"] != "verbal" else [])
            c["exams"] = sorted(set(c.get("exams") or []) | set(add))
    t["exam_syllabus"].update(SYLLABUS)
    for e, s in SYLLABUS.items():  # every section chapter must exist
        for sec in s["sections"]:
            for ch in sec["chapters"]:
                sj, c = ch.split("/")
                assert any(x["id"] == c for x in next(y for y in t["subjects"] if y["id"] == sj)["chapters"]), (e, ch)
    TAXO.write_text(json.dumps(t, indent=1, ensure_ascii=False) + "\n")
    idx = REPO / "content/exams/index.json"
    d = json.loads(idx.read_text())
    cats = {"gate_ph": "Science & Research", "tifr_ph": "Science & Research"}  # next to gate_xl / the JAM exams
    for e, name in EXAMS.items():
        row = next((r for r in d["exams"] if r["id"] == e), None)
        if row is None:
            row = {"id": e, "category": cats[e]}
            d["exams"].append(row)
        row.update(name=name, on_site=True)
    rows = ",\n".join("  " + json.dumps(r, ensure_ascii=False) for r in d["exams"])  # keep the file's one-row-per-exam layout (small diffs)
    idx.write_text('{\n "categories": ' + json.dumps(d["categories"], ensure_ascii=False) + ',\n "exams": [\n' + rows + "\n ]\n}\n")
    print("ok", {e: sum(len(s["chapters"]) for s in v["sections"]) for e, v in SYLLABUS.items()})


if __name__ == "__main__":
    main()
