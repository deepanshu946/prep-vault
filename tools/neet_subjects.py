"""Subject of each NEET UG block from KEYWORD EVIDENCE, for papers that print no PHYSICS/CHEMISTRY/BOTANY/ZOOLOGY headers.

NEET UG is 4 blocks of 45 questions (Physics, Chemistry, Botany, Zoology) but the ORDER differs by year (2020 code E1: Biology, Chemistry, Physics).
block_plan(texts) scores every question of a block against 4 vocabularies and returns the block -> subject map only when the evidence is
unambiguous (each subject wins exactly one block, winning by a clear margin); otherwise raises, and the paper is held (ask the user).
The subject stored on a question is then the block's: tagging can never move a question to another subject.
"""
import re
from collections import Counter

V = {
    "phy": "velocity acceleration force newton momentum torque capacitor capacitance magnetic inductance resistor resistance voltage current ampere ohm lens focal refractive "
           "wavelength frequency amplitude photon photoelectric gravitational kinetic pendulum spring pressure fluid viscosity semiconductor diode transistor logic gate "
           "interference diffraction polaris nucleus radioactive half-life displacement projectile friction rotational oscillat coulomb dipole flux emf".split(),
    "chem": "mole molar molarity reaction compound acid alkali oxidation reduction hybridi bond alkyl benzene phenol aldehyde ketone amine enthalpy entropy equilibrium isomer "
            "ligand coordination orbital periodic electronegativ catalyst polymer haloalkane alcohol ether carboxylic ph titration solubility electrolysis cell-emf valence "
            "ionisation ionization electron-gain lanthan transition-metal".split(),
    "bot": "plant flower leaf leaves root stem seed photosynthesis chloroplast xylem phloem pollen ovary ovule cell-wall algae fungi fungus bryophyte pteridophyte gymnosperm "
           "angiosperm meristem auxin gibberellin cytokinin stomata transpiration chlorophyll mitochondria tissue-culture calvin krebs dicot monocot fruit vascular bundle "
           "lichen virus bacteria mycorrhiza nitrogen-fixation photoperiod".split(),
    "zoo": "human blood heart kidney neuron nerve hormone muscle insect animal vertebrate mammal digestion respiratory reproductive sperm ovum placenta gland bone antibod "
           "malaria phylum cockroach earthworm frog fish amphibian reptile bird excretory urine hemoglobin haemoglobin cardiac lymph pituitary thyroid insulin embryo "
           "menstrual fertili zygote skeleton tooth teeth".split(),
}
WORDS = {s: [re.compile(r"\b" + re.escape(w)) for w in ws] for s, ws in V.items()}


def score(text):
    t = text.lower()
    return Counter({s: sum(1 for w in ws if w.search(t)) for s, ws in WORDS.items()})


def vote(text):
    """The subject a question votes for (highest vocabulary score), or None on a tie/no evidence."""
    c = score(text).most_common(2)
    return c[0][0] if c[0][1] and (len(c) < 2 or c[0][1] > c[1][1]) else None


def block_plan(texts, size=45, min_share=0.6):
    """texts: question texts in order. -> ([(first, last, subject, None)] 1-based, evidence) or ValueError when unclear.
    Each block of `size` questions is physics, chemistry or biology by the majority of its questions' votes (bot+zoo count as biology);
    a paper must have exactly one physics block, one chemistry block and the rest biology."""
    assert len(texts) % size == 0, f"{len(texts)} questions are not whole blocks of {size}"
    ev, kind = [], []
    for b, i in enumerate(range(0, len(texts), size)):
        v = Counter(vote(t) for t in texts[i:i + size])
        v["bio"] = v["bot"] + v["zoo"]
        ev.append(dict(v))
        n = max(v["phy"], v["chem"], v["bio"])
        if n < min_share * (v["phy"] + v["chem"] + v["bio"]):
            raise ValueError(f"block {b + 1}: unclear {dict(v)}")
        kind.append(max(("phy", "chem", "bio"), key=lambda k: v[k]))
    if kind.count("phy") != 1 or kind.count("chem") != 1:
        raise ValueError(f"expected one physics and one chemistry block: {kind} {ev}")
    return [(b * size + 1, (b + 1) * size, k, None) for b, k in enumerate(kind)], ev
