#!/usr/bin/env python3
"""Add NEET UG to content/taxonomy.json (idempotent: re-running changes nothing).

NEET UG (NMC/NTA syllabus, unchanged 2024-2026): Physics 20 units, Chemistry 20 units, Biology 10 units (Botany + Zoology).
- Physics/Chemistry: the SAME 20+20 NTA units as JEE Main, so NEET is added to those chapters' `exams` (the JEE-tagged text is gold for them).
  Chapters that older NEET papers (2016-2023, pre-rationalised syllabus) still test but the 2024+ syllabus dropped are NEET-only chapters: they stay
  so past papers can be tagged (marked "(earlier syllabus)").
- Biology: new NCERT-chapter tree (ids ncert-*) that only NEET uses; existing bio chapters belong to the research exams (TIFR/JAM/GATE).
- Subject is fixed per question by the paper (phy/chem/bio): the tagger only ever sees that subject's chapters.
Run: python3 tools/neet_taxonomy.py
"""
import json
from pathlib import Path

TAX = Path(__file__).resolve().parent.parent / "content" / "taxonomy.json"
EX = "neet_ug"
S = lambda **kw: kw  # subtopics: slug -> name

PHY_EXTRA = [("communication-systems", "Communication Systems (earlier syllabus)", S(
    **{"modulation": "Modulation, bandwidth & transmission", "propagation": "Propagation of EM waves, sky/space waves", "communication-basics": "Elements of a communication system"}))]
CHEM_EXTRA = [
    ("states-of-matter", "States of Matter (earlier syllabus)", S(**{"gaseous-state": "Gas laws & ideal gas equation", "kinetic-theory": "Kinetic theory & real gases", "liquid-state": "Liquids: vapour pressure, viscosity, surface tension", "solid-state": "Solid state & crystal lattices"})),
    ("s-block-hydrogen", "Hydrogen & s-Block Elements (earlier syllabus)", S(**{"hydrogen": "Hydrogen, hydrides, water, H2O2", "alkali-metals": "Alkali metals & compounds", "alkaline-earth": "Alkaline earth metals & compounds"})),
    ("surface-environmental", "Surface Chemistry & Environmental Chemistry (earlier syllabus)", S(**{"adsorption-catalysis": "Adsorption, catalysis", "colloids": "Colloids & emulsions", "pollution": "Environmental pollution"})),
]
# (id, name, group, {subtopic slug: name}); group decides the syllabus section (Botany / Zoology), the SUBJECT is always bio
BIO = [
    ("ncert-living-world", "The Living World", "botany", S(**{"diversity-taxonomy": "Diversity, taxonomy & nomenclature", "taxonomic-categories": "Taxonomic categories & hierarchy", "taxonomical-aids": "Taxonomical aids (herbarium, museum, keys)"})),
    ("ncert-biological-classification", "Biological Classification", "botany", S(**{"monera": "Kingdom Monera (bacteria)", "protista": "Kingdom Protista", "fungi": "Kingdom Fungi", "plantae-animalia": "Plantae, Animalia & five kingdoms", "viruses-lichens": "Viruses, viroids & lichens"})),
    ("ncert-plant-kingdom", "Plant Kingdom", "botany", S(**{"algae": "Algae", "bryophytes": "Bryophytes", "pteridophytes": "Pteridophytes", "gymnosperms": "Gymnosperms", "angiosperms-life-cycles": "Angiosperms & alternation of generations"})),
    ("ncert-morphology-plants", "Morphology of Flowering Plants", "botany", S(**{"root": "Root", "stem": "Stem", "leaf": "Leaf", "inflorescence-flower": "Inflorescence & flower", "fruit-seed": "Fruit & seed", "families": "Families (Fabaceae, Solanaceae, Liliaceae)"})),
    ("ncert-anatomy-plants", "Anatomy of Flowering Plants", "botany", S(**{"tissues": "Meristematic & permanent tissues", "tissue-systems": "Tissue systems", "dicot-monocot-anatomy": "Anatomy of dicot & monocot organs", "secondary-growth": "Secondary growth"})),
    ("ncert-cell-unit-of-life", "Cell: The Unit of Life", "botany", S(**{"cell-theory-types": "Cell theory, prokaryotic & eukaryotic cells", "cell-envelope": "Cell envelope, membrane & wall", "membranous-organelles": "Membrane-bound organelles", "non-membranous-organelles": "Ribosomes, cytoskeleton, centrioles", "nucleus": "Nucleus & chromosomes"})),
    ("ncert-biomolecules", "Biomolecules", "botany", S(**{"carbohydrates-lipids": "Carbohydrates & lipids", "amino-acids-proteins": "Amino acids & proteins", "nucleic-acids": "Nucleic acids", "enzymes": "Enzymes", "biomolecule-analysis": "Analysis, metabolism basics"})),
    ("ncert-cell-cycle", "Cell Cycle and Cell Division", "botany", S(**{"cell-cycle": "Cell cycle phases", "mitosis": "Mitosis", "meiosis": "Meiosis"})),
    ("ncert-transport-plants", "Transport in Plants", "botany", S(**{"water-relations": "Diffusion, osmosis & water potential", "xylem-transport": "Absorption & ascent of sap, transpiration", "phloem-transport": "Phloem transport (mass flow)", "mineral-uptake": "Uptake & transport of minerals"})),
    ("ncert-mineral-nutrition", "Mineral Nutrition", "botany", S(**{"essential-elements": "Essential elements & criteria", "deficiency": "Deficiency symptoms", "nitrogen-metabolism": "Nitrogen fixation & metabolism"})),
    ("ncert-photosynthesis", "Photosynthesis in Higher Plants", "botany", S(**{"pigments-early-experiments": "Early experiments & pigments", "light-reaction": "Light reactions", "calvin-c3-c4": "Calvin cycle, C3 & C4 pathways", "photosynthesis-factors": "Photorespiration & limiting factors"})),
    ("ncert-respiration-plants", "Respiration in Plants", "botany", S(**{"glycolysis-fermentation": "Glycolysis & fermentation", "krebs-ets": "Krebs cycle & electron transport", "respiratory-quotient": "Respiratory quotient, amphibolic pathway"})),
    ("ncert-plant-growth", "Plant Growth and Development", "botany", S(**{"growth-phases": "Growth phases & kinetics", "plant-hormones": "Plant growth regulators", "photoperiodism-vernalisation": "Photoperiodism & vernalisation"})),
    ("ncert-reproduction-organisms", "Reproduction in Organisms", "botany", S(**{"asexual": "Asexual reproduction", "sexual": "Sexual reproduction, events & life span"})),
    ("ncert-sexual-repro-plants", "Sexual Reproduction in Flowering Plants", "botany", S(**{"flower-structure": "Flower, stamen, pistil", "micro-megasporogenesis": "Micro & megasporogenesis, embryo sac", "pollination": "Pollination & pollen-pistil interaction", "fertilisation-seed-fruit": "Double fertilisation, seed & fruit", "apomixis-polyembryony": "Apomixis & polyembryony"})),
    ("ncert-inheritance", "Principles of Inheritance and Variation", "botany", S(**{"mendel": "Mendel's laws & crosses", "deviations": "Incomplete dominance, codominance, multiple alleles", "linkage-crossing-over": "Linkage, crossing over & chromosomal theory", "sex-determination": "Sex determination & sex linkage", "genetic-disorders": "Mutation & genetic disorders"})),
    ("ncert-molecular-basis", "Molecular Basis of Inheritance", "botany", S(**{"dna-structure": "DNA structure & packaging", "replication": "DNA replication", "transcription": "Transcription", "translation-genetic-code": "Genetic code & translation", "gene-regulation": "Lac operon & gene regulation", "genome-fingerprinting": "Human genome & DNA fingerprinting"})),
    ("ncert-biotech-principles", "Biotechnology: Principles and Processes", "botany", S(**{"rdna-tools": "Restriction enzymes, vectors, tools", "rdna-processes": "PCR, cloning & bioreactors"})),
    ("ncert-biotech-applications", "Biotechnology and its Applications", "botany", S(**{"agriculture": "GM crops, Bt, RNAi", "medicine": "Insulin, gene therapy, molecular diagnosis", "ethics": "Transgenic animals, biosafety, biopiracy"})),
    ("ncert-microbes", "Microbes in Human Welfare", "botany", S(**{"household-industrial": "Household & industrial products", "sewage-biogas": "Sewage treatment & biogas", "biocontrol-biofertilisers": "Biocontrol agents & biofertilisers"})),
    ("ncert-organisms-populations", "Organisms and Populations", "botany", S(**{"adaptations": "Organism & environment, adaptations", "population-attributes": "Population attributes & growth", "interactions": "Population interactions"})),
    ("ncert-ecosystem", "Ecosystem", "botany", S(**{"structure-productivity": "Structure & productivity", "energy-flow-decomposition": "Decomposition & energy flow", "pyramids": "Ecological pyramids", "nutrient-cycling": "Nutrient cycling", "succession": "Ecological succession"})),
    ("ncert-biodiversity", "Biodiversity and Conservation", "botany", S(**{"patterns": "Biodiversity patterns", "loss-conservation": "Loss & conservation"})),
    ("ncert-environmental-issues", "Environmental Issues", "botany", S(**{"pollution": "Pollution & control", "ozone-greenhouse": "Ozone depletion & greenhouse effect", "deforestation": "Deforestation & waste"})),
    ("ncert-animal-kingdom", "Animal Kingdom", "zoology", S(**{"classification-basis": "Basis of classification", "non-chordates": "Non-chordates (Porifera to Echinodermata)", "chordates": "Chordates"})),
    ("ncert-structural-animals", "Structural Organisation in Animals", "zoology", S(**{"animal-tissues": "Animal tissues", "frog": "Frog", "cockroach": "Cockroach", "earthworm": "Earthworm"})),
    ("ncert-digestion", "Digestion and Absorption", "zoology", S(**{"alimentary-canal": "Alimentary canal & glands", "digestion-enzymes": "Digestion of food", "absorption-disorders": "Absorption & disorders"})),
    ("ncert-breathing", "Breathing and Exchange of Gases", "zoology", S(**{"respiratory-system": "Respiratory organs & mechanism", "gas-exchange-transport": "Exchange & transport of gases", "regulation-disorders": "Regulation & disorders"})),
    ("ncert-body-fluids", "Body Fluids and Circulation", "zoology", S(**{"blood-lymph": "Blood & lymph", "heart-cardiac-cycle": "Heart & cardiac cycle", "ecg-disorders": "ECG, regulation & disorders"})),
    ("ncert-excretion", "Excretory Products and their Elimination", "zoology", S(**{"nephron-urine": "Human excretory system & urine formation", "osmoregulation-disorders": "Regulation, other organs & disorders"})),
    ("ncert-locomotion", "Locomotion and Movement", "zoology", S(**{"muscle-contraction": "Muscle & contraction", "skeleton-joints": "Skeletal system & joints", "disorders": "Disorders of muscles & bones"})),
    ("ncert-neural-control", "Neural Control and Coordination", "zoology", S(**{"neuron-impulse": "Neuron & nerve impulse", "cns-reflex": "Central nervous system & reflex", "sense-organs": "Eye & ear"})),
    ("ncert-chemical-coordination", "Chemical Coordination and Integration", "zoology", S(**{"endocrine-glands": "Endocrine glands & hormones", "hormone-action": "Mechanism of hormone action"})),
    ("ncert-human-reproduction", "Human Reproduction", "zoology", S(**{"reproductive-systems": "Male & female reproductive systems", "gametogenesis": "Gametogenesis", "menstrual-fertilisation-pregnancy": "Menstrual cycle, fertilisation, pregnancy & parturition"})),
    ("ncert-reproductive-health", "Reproductive Health", "zoology", S(**{"contraception-mtp": "Contraception & MTP", "sti-infertility": "STIs, infertility & ART"})),
    ("ncert-evolution", "Evolution", "zoology", S(**{"origin-of-life": "Origin of life", "evidences": "Evidences of evolution", "natural-selection": "Darwin, natural selection & adaptive radiation", "hardy-weinberg": "Hardy-Weinberg principle", "human-evolution": "Human evolution"})),
    ("ncert-human-health", "Human Health and Disease", "zoology", S(**{"pathogens-diseases": "Common diseases & pathogens", "immunity": "Immunity & vaccination", "aids-cancer": "AIDS & cancer", "drugs-alcohol": "Drugs & alcohol abuse"})),
    ("ncert-food-production", "Strategies for Enhancement in Food Production", "zoology", S(**{"animal-husbandry": "Animal husbandry", "plant-breeding": "Plant breeding", "tissue-culture-scp": "Tissue culture & single cell protein"})),
]


def chapter(cid, name, sub):
    return {"id": cid, "name": name, "exams": [EX], "subtopics": sub}


def main():
    t = json.loads(TAX.read_text())
    t["exams"][EX] = "NEET UG"
    subj = {s["id"]: s for s in t["subjects"]}

    def add(sid, ch):
        have = {c["id"]: c for c in subj[sid]["chapters"]}
        if ch["id"] in have:
            c = have[ch["id"]]
            if EX not in c["exams"]:
                c["exams"].append(EX)
        else:
            subj[sid]["chapters"].append(ch)

    for sid in ("phy", "chem"):  # shared 20+20 NTA units (JEE Main chapters) + NEET-only earlier-syllabus chapters
        for c in subj[sid]["chapters"]:
            if "jee_main" in c["exams"] and c["id"] != "jee-unsorted" and EX not in c["exams"]:
                c["exams"].append(EX)
    for cid, name, sub in PHY_EXTRA:
        add("phy", chapter(cid, name, sub))
    for cid, name, sub in CHEM_EXTRA:
        add("chem", chapter(cid, name, sub))
    for cid, name, grp, sub in BIO:
        add("bio", chapter(cid, name, sub))
    for sid in ("phy", "chem", "bio"):
        add(sid, chapter(f"{EX}-unsorted", "NEET UG (chapters to be tagged)", {"all": "All"}))

    def ids(sid, pred, unsorted=True):  # the "<exam>-unsorted" placeholder sits in a section, like jee-unsorted in JEE Main's
        return [f"{sid}/{c['id']}" for c in subj[sid]["chapters"] if EX in c["exams"] and ((c["id"] == f"{EX}-unsorted" and unsorted) or (c["id"] != f"{EX}-unsorted" and pred(c["id"])))]
    bio_grp = {cid: g for cid, _, g, _ in BIO}
    t["exam_syllabus"][EX] = {
        "short": "NEET UG",
        "source": "NMC/NTA NEET (UG) syllabus 2024-2026 (Physics 20 units, Chemistry 20 units, Biology 10 units: Botany + Zoology); earlier-syllabus chapters kept for past papers",
        "sections": [
            {"id": "physics", "name": "Physics", "chapters": ids("phy", lambda c: True)},
            {"id": "chemistry", "name": "Chemistry", "chapters": ids("chem", lambda c: True)},
            {"id": "botany", "name": "Botany", "chapters": ids("bio", lambda c: bio_grp.get(c) == "botany")},
            {"id": "zoology", "name": "Zoology", "chapters": ids("bio", lambda c: bio_grp.get(c) == "zoology", unsorted=False)},
        ],
    }
    TAX.write_text(json.dumps(t, indent=1, ensure_ascii=False) + "\n")
    print({s["id"]: len(s["chapters"]) for s in t["subjects"] if s["id"] in ("phy", "chem", "bio")},
          {s["id"]: len(s["chapters"]) for s in t["exam_syllabus"][EX]["sections"]})


if __name__ == "__main__":
    main()
