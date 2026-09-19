"""JAM BT 2023. Stems/options from the PDF text layer ("" / "D"), overridden where math, tables or figures need it."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from paperlib import parse_jam_key, write_paper, jam_meta, JAM, draft_text

Y = 2023
T = lambda head, *g: head + "\n\n| Group I | Group II |\n|---|---|\n" + "\n".join(f"| {a} | {b} |" for a, b in g)
D = "D"
R = [
(1,"bio/cell-biology/cytoskeleton","",D,"Vinblastine (a vinca alkaloid) binds tubulin dimers and blocks their polymerisation; taxol does the opposite (stabilises microtubules)."),
(2,"chem/atomic-structure/periodicity","",D,"Pauling values: Na 0.93 < Be 1.57 < C 2.55 < Br 2.96."),
(3,"bio/plant-biology/anatomy","",D,"Periderm is the secondary protective (dermal) tissue; xylem, phloem and the stele make up the vascular system."),
(4,"bio/plant-biology/hormones","",D,"Mechanical impedance raises ethylene, producing the triple response: shorter, thicker stem and horizontal growth."),
(5,"bio/immunology/antibodies","",D,"The J chain links the monomers of dimeric (secretory) IgA and pentameric IgM."),
(6,"bio/rdna/restriction-enzymes","",D,"Neoschizomers share a recognition site but cut at a different position (e.g. SmaI/XmaI); isoschizomers cut the same site identically."),
(7,"bio/ecology/ecosystems","",D,"Estuaries are brackish mixing zones of river and sea, not freshwater; lentic, lotic and wetlands are freshwater."),
(8,"bio/molecular-biology/transcription","",D,"RNA Pol III transcribes tRNAs, 5S rRNA and U6 snRNA; Pol I makes 18S/28S rRNA; Pol II makes mRNA and most miRNAs."),
(9,"math/algebra/sets-functions","",D,"A ∩ B = {8, 10, 12}; B ∩ C = {8, 10, 12}; union = {8, 10, 12}."),
(10,"phy/mechanics/kinematics","",D,"Relative to the person the rain moves eastward at 16 m/s and down at 40 m/s, so it comes from the west at tan⁻¹(16/40) ≈ 22° to the vertical; tilt the umbrella towards the west."),
(11,"bio/cell-biology/cell-cycle","",D,"The G1 checkpoint checks size, nutrients, growth signals and DNA damage; completion of replication is checked at G2/M."),
(12,"bio/cell-signalling/signal-transduction","",D,"NO is a gas that diffuses freely across membranes but is short-lived, so it acts only locally (paracrine/autocrine): the reason explains the assertion."),
(13,"bio/genetics/mendelian","",D,"YY × yy gives only Yy offspring; no yy in F1."),
(14,"chem/bonding/ionic-covalent",T("Match the molecules in Group I with the type of bonds present in them, in Group II",("P) NaCl","1) Coordination bond"),("Q) H₂","2) Polar covalent bond"),("R) Pd–P bond in Pd(PPh₃)₄","3) Covalent bond"),("S) C–Cl bond in CH₃Cl","4) Ionic bond")),D,"NaCl ionic; H₂ non-polar covalent; phosphine lone pair → Pd is a coordinate bond; C–Cl is polar covalent."),
(15,"chem/photochemistry/spectroscopy-basics","What is the splitting pattern of proton Hᵃ of the following compound in its ¹H NMR spectrum?",D,"Hᵃ (on the acetal carbon) has two equivalent neighbouring CH₂ protons: n + 1 = 3, a triplet.",["q15.png"]),
(16,"bio/cell-biology/membranes-transport","",D,"P-type ATPases (e.g. Na⁺/K⁺-ATPase) autophosphorylate an Asp residue during each cycle. Charged solutes do follow the electrical gradient, and all ABC transporters have nucleotide-binding domains."),
(17,"bio/molecular-biology/dna-repair",T("Match the type of DNA repair mechanism in Group I with the enzyme(s) involved in Group II",("P) Mismatch repair","1) DNA glycosylase"),("Q) Base excision repair","2) UvrA, UvrB, UvrC and UvrD"),("R) Nucleotide excision repair","3) RecA"),("S) Double strand break repair","4) MutL, MutS and MutH")),D,"MMR – MutS/L/H; BER – glycosylase; NER – UvrABCD; DSB repair by homologous recombination – RecA."),
(18,"bio/microbiology/antimicrobials","",D,"Tetracycline binds the 30S subunit and blocks aminoacyl-tRNA from entering the A site."),
(19,"bio/rdna/blotting-hybridization","",D,"A labelled complementary DNA probe hybridises to the target on the membrane."),
(20,"bio/genetics/human-genetics","",D,"Both parents are affected and they have an unaffected daughter and son, so the trait cannot be recessive (two affected recessive parents give only affected children); an unaffected daughter of an affected father rules out X-linked dominant. Autosomal dominant.",["q20.png"]),
(21,"bio/plant-biology/photobiology","",D,"Phototropins are blue-light receptors, so saying they are insensitive to blue light is incorrect."),
(22,"bio/microbiology/pathogenesis",T("Match the microorganisms in Group I with the human disease in Group II",("P) *Treponema pallidum*","1) Sleeping sickness"),("Q) *Trypanosoma cruzi*","2) Whooping cough"),("R) *Trypanosoma gambiense*","3) Chagas disease"),("S) *Bordetella pertussis*","4) Syphilis")),D,"T. pallidum – syphilis; T. cruzi – Chagas; T. gambiense – sleeping sickness; B. pertussis – whooping cough."),
(23,"bio/microbiology/microbial-genetics","",D,"Hfr cells transfer chromosomal genes at high frequency, but the F factor transfers last and rarely completes, so recipients seldom become F⁺."),
(24,"bio/animal-physiology/circulatory","",D,"Double circulation re-pressurises blood after the low-pressure pulmonary loop, giving vigorous systemic flow."),
(25,"bio/genetics/population-genetics","",D,"q² = 64/400 = 0.16, q = 0.4, p = 0.6; heterozygotes = 2pq × 400 = 0.48 × 400 = 192."),
(26,"bio/genetics/linkage-mapping","",D,"Linkage maps order genes by recombination frequency (relative positions), not physical distance."),
(27,"bio/immunology/mhc-antigen-presentation","",D,"MHC II is on professional APCs (B cells, dendritic cells, macrophages); human resting T cells do not express it (the key treats T cells as MHC II-negative)."),
(28,"bio/microbiology/virology","",D,"Negative-strand RNA must be copied into mRNA by a virion-carried RNA-dependent RNA polymerase."),
(29,"bio/evolution/natural-selection","The relationship between birth weight and degree of survival (log [survivors/non-survivors]) in 6908 human births in an obstetric hospital is shown in the figure below. The mode of selection for birth weight is",D,"Survival peaks at an intermediate weight (~3 kg) and falls at both extremes: stabilising selection.",["q29.png"]),
(30,"bio/rdna/gene-transfer-therapy",T("Match the recombinant DNA products in Group I with its application in Group II",("P) Tissue plasminogen activator","1) Emergency treatment of heart attack"),("Q) Erythropoietin","2) Treatment of anemia"),("R) Superoxide dismutase","3) Prevents tissue damage"),("S) Interferon","4) Stimulates cells to inhibit viral replication")),D,"tPA dissolves clots, EPO boosts RBC production, SOD removes superoxide radicals, interferons induce antiviral states."),
(31,"bio/cell-biology/cell-cycle","",D,"In telophase the nuclear envelope re-forms around the separated chromosomes and cytokinesis begins; daughter chromosomes already formed in anaphase."),
(32,"bio/cell-biology/apoptosis-ecm","",D,"Apoptosis: membrane blebbing, cytoskeletal collapse, chromatin condensation and fragmentation. Swelling and bursting is necrosis."),
(33,"bio/evolution/speciation","",D,"Geographic isolation followed by loss of interbreeding = allopatric speciation; they are now different species."),
(34,"chem/organic-basics/aromaticity","Which of the following compound(s) is/are aromatic?",[f"![(A)](q34a.png)",f"![(B)](q34b.png)",f"![(C)](q34c.png)",f"![(D)](q34d.png)"],"(B) Pyridinium is planar with 6π electrons and aromatic; (D) the benzyne ring keeps benzene's 6π system. (A) N-protonated pyrrole has an sp³ nitrogen and breaks the cycle; (C) cyclobutadiene is antiaromatic."),
(35,"chem/organic-basics/stereochemistry","Which of the following statement(s) is/are correct for the following compound?",D,"2,4-Dimethylhexane: C2 bears two methyls (not a stereocentre); only C4 is a stereocentre, so the molecule is chiral with 2 stereoisomers.",["q35.png"]),
(36,"bio/rdna/pcr","",D,"High-fidelity PCR polymerases (Pfu, Q5) need 3′→5′ proofreading exonuclease and thermostability with an optimum ≥ 72 °C."),
(37,"bio/evolution/natural-selection","",D,"Bird and bat wings are analogous as wings — similar function evolved independently (convergence) — even though the forelimb bones are homologous."),
(38,"bio/metabolism/photosynthesis","Different segments of a photosynthetic filamentous alga are exposed to different wavelengths of light as shown below. After a period of time, bacteria known to migrate towards high oxygen concentration, is spread on the surface of the alga. Which region(s) of the alga will have maximum bacterial congregation?",D,"Engelmann's experiment: chlorophyll absorbs blue (~400–450 nm) and red (~650–700 nm), so O₂ evolution — and aerotactic bacteria — peak in regions P and R.",["q38.png"]),
(39,"bio/animal-physiology/respiratory","",D,"Hyperventilation blows off CO₂, lowering [H⁺] and raising pH (respiratory alkalosis); arterial O₂ changes little as Hb is already saturated."),
(40,"bio/rdna/mutagenesis-editing","",D,"Phosphoramidite synthesis adds nucleotides 3′→5′; oligos serve as mutagenic primers and labelled probes."),
(41,"bio/metabolism/glycolysis-gluconeogenesis","",None,"Glyceraldehyde-3-P dehydrogenase makes 2 NADH per glucose."),
(42,"math/algebra/pnc-binomial","",None,"4! = 24 orderings."),
(43,"chem/organic-compounds/amines","Among i-BuNH₂, NH₃, Me₂NH, EtNH₂, the number of compound(s) more basic than MeNH₂ is/are ______.",None,"More alkyl donation raises basicity in water: Me₂NH, EtNH₂ and i-BuNH₂ are stronger bases than MeNH₂; NH₃ is weaker. Answer 3."),
(44,"chem/atomic-structure/periodicity","Among K⁺, Li⁺, Rb⁺, Cs⁺, the number of cation(s) having ionic radii more than Na⁺ is/are ______.",None,"Radii increase down group 1: K⁺, Rb⁺, Cs⁺ are larger than Na⁺; Li⁺ is smaller. Answer 3."),
(45,"chem/photochemistry/spectroscopy-basics","Among the five fragments given below, the number of fragment(s) accelerated to the analyzer tube in mass spectrometer with electron ionization is/are ______.",None,"Only charged species are accelerated: the allyl cation CH₂=CH–CH₂⁺ and the radical cation [CH₃CH₂CH₃]⁺•. Neutral radicals and molecules are not. Answer 2.",["q45.png"]),
(46,"bio/rdna/restriction-enzymes","",None,"Probability of a given 3-base site = (1/4)³ = 1/64 = 0.016."),
(47,"phy/mechanics/oscillations-waves","",None,"k = mg/x = 0.5 × 10 / 0.5 = 10 N m⁻¹."),
(48,"phy/mechanics/solids-fluids","Whales can dive undersea to depths of 2 km. The pressure on the whale at this depth (ignoring atmospheric pressure) is ______ × 10⁶ Pa. (Density of sea water = 1 g cm⁻³ and g = 10 m s⁻²)",None,"P = ρgh = 1000 × 10 × 2000 = 2 × 10⁷ Pa = 20 × 10⁶ Pa."),
(49,"math/calculus/diff-equations","The order of differential equation $\\dfrac{d^3y}{dx^3} + 2\\dfrac{d^2y}{dx^2} - 3\\dfrac{dy}{dx} + 6x^4y = 0$ is ______.",None,"Order = highest derivative present = 3."),
(50,"math/calculus/limits","The value of $\\displaystyle\\lim_{x\\to -3}\\frac{2x+6}{x+3}$ is ______.",None,"$\\frac{2(x+3)}{x+3} = 2$."),
(51,"bio/enzymes-bioenergetics/bioenergetics","The ΔG°′ and K′eq values of ATP hydrolysis are −32.34 kJ mol⁻¹ and 4.6 × 10⁵, respectively. The ΔG°′ and K′eq values of enzymatic hydrolysis of glucose-6-phosphate to glucose and phosphate are −13.18 kJ mol⁻¹ and 203.8, respectively. The ΔG°′ value of reaction of glucose-6-phosphate formation from glucose and ATP by hexokinase is ______ kJ mol⁻¹ (rounded off to 2 decimal places). [All reactions are carried out at pH 7.0 and 25 °C].",None,"Glucose + ATP → G6P + ADP = (ATP hydrolysis) − (G6P hydrolysis): −32.34 + 13.18 = −19.16 kJ mol⁻¹."),
(52,"bio/enzymes-bioenergetics/enzyme-inhibition","",None,"Competitive: v = V[S]/(Kₘ(1 + [I]/Kᵢ) + [S]) = 30 × 200/(5 × 11 + 200) = 23.53 μM min⁻¹."),
(53,"phy/thermal/thermal-properties","",None,"Heat 20→100 °C: 2 × 4.2 × 80 = 672 kJ; vaporise: 2 × 2256 = 4512 kJ; total 5184 kJ."),
(54,"phy/modern-physics/dual-nature","",None,"λ = h/√(2meV) = 6.6×10⁻³⁴/√(2 × 9.1×10⁻³¹ × 1.6×10⁻¹⁹ × 200) = 8.65×10⁻¹¹ m ≈ 0.09 nm."),
(55,"math/probability-statistics/descriptive","Given data consists of distinct values of xᵢ occurring with frequencies fᵢ. The mean value for the data is ______. (rounded off to one decimal place)\n\n| xᵢ | 5 | 6 | 8 | 10 |\n|---|---|---|---|---|\n| fᵢ | 8 | 10 | 10 | 12 |",None,"Σfx = 40 + 60 + 80 + 120 = 300; Σf = 40; mean = 7.5."),
(56,"math/probability-statistics/distributions","A random variable X and its probability distribution is given below. The value of P(X < 5) is ______. (rounded off to one decimal place)\n\n| X | 0 | 1 | 2 | 3 | 4 | 5 |\n|---|---|---|---|---|---|---|\n| P(X) | 0 | k | 2k | 3k | 6k | 8k |",None,"20k = 1 ⇒ k = 0.05; P(X < 5) = 12k = 0.6."),
(57,"bio/techniques/spectroscopy","",None,"A = −log 0.40 = 0.398; doubling path length doubles A to 0.796, so T = 10⁻⁰·⁷⁹⁶ = 16%."),
(58,"bio/microbiology/growth-nutrition","",None,"4 h / 30 min = 8 doublings: 2 × 2⁸ = 512 cells."),
(59,"bio/molecular-biology/transcription","",None,"110 kDa / 110 Da = 1000 aa → 3000 nt + 3 nt stop = 3003 nt; 3003/50 = 60.1 min."),
(60,"chem/kinetics/rate-laws","",None,"[A] = 100 e^(−0.01×10) = 100 × 0.905 = 90.5 mol L⁻¹."),
]
keys, alts, missing = parse_jam_key("sources/papers/jam_BT2023_key.pdf")
assert not missing, missing
meta = jam_meta(Y, "https://jam2026.iitb.ac.in/files/BT2023.pdf", "https://media.collegedekho.com/media/uploads/2023/08/01/biotechnology-key.pdf")
meta["notes"] = "Official JAM 2023 key, taken from a mirror copy (jam.iitg.ac.in no longer resolves)."
print(write_paper("jam_bt", Y, meta, R, keys, alts=alts, img=f"img/jam_bt/{Y}/", draft=draft_text("sources/papers/jam_BT2023.pdf"), **JAM))
