"""JAM BT 2022. Stems/options from the official paper's text layer, overridden where math, tables or figures need it.
Q26 and Q28 were marks-to-all in the official key."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from paperlib import parse_jam_key, write_paper, jam_meta, JAM, draft_text

Y = 2022
D = "D"
O = ["(A)", "(B)", "(C)", "(D)"]
T = lambda head, cols, *rows: head + "\n\n| " + " | ".join(cols) + " |\n|" + "---|" * len(cols) + "\n" + "\n".join("| " + " | ".join(r) + " |" for r in rows)
R = [
(1,"bio/immunology/innate","",D,"Toll-like receptors recognise microbial patterns in innate immunity; TCR, BCR and MHC-II belong to adaptive immunity."),
(2,"bio/microbiology/virology","",D,"HIV is a lentivirus in the family Retroviridae; Ebola (Filoviridae), dengue (Flaviviridae) and influenza (Orthomyxoviridae) are not."),
(3,"bio/biomolecules/lipids","",D,"Cerebrosides are glycosphingolipids (ceramide + one sugar); the others are phospholipids."),
(4,"bio/microbiology/prokaryotic-structure","",D,"Calcium dipicolinate in the endospore core helps give heat resistance."),
(5,"bio/evolution/origin-of-life","",D,"In petrifaction (permineralisation) mineral-rich water fills the pores of organic remains and the minerals replace them."),
(6,"bio/genetics/population-genetics","",D,"Random changes in allele frequency, strongest in small populations, are genetic drift."),
(7,"bio/genetics/chromosomal-aberrations","",D,"Barr bodies = number of X chromosomes − 1. Turner syndrome (45,X) has one X, so 0."),
(8,"bio/plant-biology/anatomy","",D,"Mangroves grow pneumatophores, negatively geotropic aerial roots with lenticels for gas exchange."),
(9,"bio/plant-biology/development","",D,"Meristems keep dividing throughout the plant's life, giving indeterminate growth."),
(10,"bio/plant-biology/water-nutrient-transport","",D,"By definition the water potential of pure water at atmospheric pressure is 0 MPa; solutes make it negative."),
(11,"bio/microbiology/prokaryotic-structure","",D,"A tuft of flagella at one pole is lophotrichous."),
(12,"bio/rdna/vectors","",D,"The Klenow fragment keeps the 5′→3′ polymerase and 3′→5′ exonuclease activities but lacks the 5′→3′ exonuclease."),
(13,"bio/genetics/mutations","",D,"Acridines intercalate into DNA and cause insertions/deletions (frameshifts); 5-BU causes transitions."),
(14,"bio/ecology/ecosystems","",D,"In the dark benthic (profundal) zone, respiration by decomposers exceeds photosynthesis."),
(15,"bio/immunology/parasitology","",D,"Wuchereria bancrofti blocks lymphatics, causing lymphatic filariasis (elephantiasis)."),
(16,"bio/genetics/mendelian","",D,"TT × tt: every child is Tt, so both son and daughter are tasters."),
(17,"bio/metabolism/metabolic-disorders","",D,"Alkaptonuria is due to homogentisate 1,2-dioxygenase (homogentisic acid oxidase) deficiency."),
(18,"bio/microbiology/pathogenesis","",D,"S. aureus grows on mannitol salt agar (7.5% NaCl) and ferments mannitol; S. epidermidis does not ferment it."),
(19,"bio/microbiology/antimicrobials",T("Match the following:",("Group I","Group II"),("P) Streptomycin","1) Inhibits beta-subunit of RNA polymerase"),("Q) Cycloheximide","2) Inhibits peptidyl transferase activity of 50S subunit"),("R) Rifamycin","3) Inhibits peptidyl transferase activity of 60S subunit"),("S) Chloramphenicol","4) Inhibits binding of formyl methionine tRNA to ribosome")),D,"Streptomycin – blocks fMet-tRNA initiation on 30S; cycloheximide – eukaryotic 60S peptidyl transferase; rifamycin – β subunit of RNA polymerase; chloramphenicol – 50S peptidyl transferase."),
(20,"chem/organic-basics/substitution-elimination","The major product formed in the given reaction is",O,"HNO₂ turns the amine into a diazonium ion. With the conformation locked by the t-butyl group, the neighbouring OH is anti-periplanar to the leaving N₂ and displaces it intramolecularly, giving the epoxide (B).",["q20.png","q20o.png"]),
(21,"bio/molecular-biology/replication","",D,"DNA gyrase (type II topoisomerase) uses ATP to introduce negative supercoils."),
(22,"bio/techniques/chromatography","",D,"CM (carboxymethyl) cellulose is a cation exchanger; DEAE is an anion exchanger and Sephadex is for gel filtration."),
(23,"bio/techniques/microscopy","",D,"A TEM has an electron gun/beam, condenser lens, objective lens and projector lens in a vacuum column."),
(24,"bio/evolution/natural-selection","",D,"Sterile workers helping their queen (close relative) spread shared genes: kin selection."),
(25,"bio/enzymes-bioenergetics/enzyme-kinetics","",D,"v = Vmax[S]/(Km + [S]); at [S] = Km, v = 0.5 Vmax."),
(26,"bio/metabolism/glycolysis-gluconeogenesis","The net equation for aerobic glycolysis is",["Glucose + 2ATP → 2 lactate + 2ADP + 2Pi","Glucose + 2ADP + 2Pi + 2NAD⁺ → 2 pyruvate + 2ATP + 2NADH + 2H₂O + 2H⁺","Glucose + 2ADP + 2Pi → 2 pyruvate + 2ATP + 2H₂O","Glucose + 2ADP + 2Pi + 2NAD⁺ → 2 lactate + 2ATP + 2NADH + 2H₂O + 4H⁺"],"Aerobic glycolysis: glucose + 2 ADP + 2 Pi + 2 NAD⁺ → 2 pyruvate + 2 ATP + 2 NADH + 2 H⁺ + 2 H₂O. The printed option had 4H⁺, so marks were given to all."),
(27,"bio/biomolecules/vitamins-coenzymes","",D,"FMN exists in three redox states (oxidised, semiquinone, reduced) and can accept or donate one or two electrons."),
(28,"bio/molecular-biology/prokaryotic-regulation","",D,"σ^S (σ³⁸, RpoS) controls stationary-phase transcription; it is not among the options, which is why marks were given to all."),
(29,"bio/developmental-biology/gametogenesis-fertilization","",D,"The Ca²⁺ wave triggers cortical granule exocytosis, which lifts the fertilisation envelope (slow block to polyspermy)."),
(30,"bio/animal-physiology/excretory","",D,"Filtrate flows PCT → descending limb → ascending limb → distal convoluted tubule → collecting duct."),
(31,"bio/plant-biology/water-nutrient-transport","",D,"Cavitation creates vapour/air embolisms in xylem that break the water column; gravity and root pressure do not."),
(32,"bio/rdna/gene-transfer-therapy","",D,"Electroporation, lipofection and calcium (phosphate/chloride)-mediated transfection deliver plasmids into animal cells."),
(33,"bio/microbiology/taxonomy-diversity","",D,"Archaeal lipids are ether-linked branched isoprenoid (phytanyl) chains."),
(34,"bio/ecology/ecosystems","",D,"Macrophytes, phytoplankton and cyanobacteria photosynthesise (producers); zooplankton are consumers."),
(35,"bio/plant-biology/hormones","",D,"Ethylene, ABA and cytokinins participate in wound responses (the key calls them wound hormones); dextrin is a carbohydrate."),
(36,"bio/microbiology/methods-sterilization","",D,"Blood agar, chocolate agar and Loeffler's serum are enriched media; selenite F broth is an enrichment (selective) broth."),
(37,"bio/microbiology/prokaryotic-structure",T("Match the bacterial structure to function:",("Structure","Function"),("(i) Cell wall","(a) Virulence factor"),("(ii) Glycocalyx","(b) Selective permeability"),("","(c) Attachment to surfaces"),("","(d) Protection from osmotic lysis")),D,"The cell wall protects against osmotic lysis; the glycocalyx (capsule/slime) is a virulence factor and also mediates attachment. So (i)-(d) with (ii)-(a) or (ii)-(c)."),
(38,"bio/microbiology/growth-nutrition","Identify the correct pairs: (i) Thermophile, (ii) Mesophile, (iii) Psychrophile, (iv) Halophile with (a) grows optimally at 37 °C, (b) grows optimally at low temperature, (c) grows optimally at high saline conditions, (d) grows optimally at 67 °C.",["(i)-(d)","(ii)-(b)","(iii)-(a)","(iv)-(c)"],"Thermophile – high temperature (d); halophile – high salt (c). The mesophile and psychrophile pairs listed are swapped."),
(39,"bio/genetics/human-genetics","",D,"In sickle-trait cells infected RBCs sickle and are cleared, and HbS binds/delivers O₂ less well, limiting parasite growth (the key accepts A and B)."),
(40,"chem/organic-basics/substitution-elimination","",D,"SN2 is concerted with backside attack: inversion at a chiral centre, through a trigonal-bipyramidal transition state; there is no carbocation. Polar aprotic solvents accelerate it (the key also accepts B, C, D)."),
(41,"math/probability-statistics/probability","A deck of ten cards is given to you as shown below in the figure. One card is drawn at random from this deck. The probability of selecting a number less than 9 is ____ (to one decimal place).",None,"Cards 1–8 are less than 9: 8/10 = 0.8.",["q41.png"]),
(42,"math/algebra/sequences","",None,"Even numbers 2, 4, …, 40 (20 terms) average (2 + 40)/2 = 21."),
(43,"math/algebra/complex","The smallest positive (non-zero) integer n for which $\\left(\\dfrac{1+i}{1-i}\\right)^n = 1$ holds true, is ____.",None,"(1 + i)/(1 − i) = (1 + i)²/2 = i, and iⁿ = 1 first at n = 4."),
(44,"math/trig-geometry/trigonometry","Given that A = sin θ cos θ tan θ + sin θ cos θ cot θ, the value of A is ____.",None,"sin θ cos θ tan θ = sin²θ and sin θ cos θ cot θ = cos²θ; their sum is 1."),
(45,"phy/optics/geometrical","",None,"1/v − 1/u = 1/f with u = −10, f = −10: 1/v = −1/10 − 1/10 ⇒ v = −5 cm (virtual, on the object side, halfway to the lens). The key accepts −5 or 5."),
(46,"bio/biomolecules/water-ph-buffers","",None,"Each water can donate two H-bonds (its two H) and accept two (two lone pairs on O): 4."),
(47,"bio/genetics/human-genetics","",None,"46 chromosomes = 22 autosome pairs + XX/XY."),
(48,"phy/electromagnetism/current","Calculate the temperature (in K) at which the resistance of a metal becomes 20% more than its resistance at 300 K. The temperature coefficient of resistance for this metal is 2.0 × 10⁻⁴ K⁻¹.",None,"R = R₃₀₀[1 + α(T − 300)] ⇒ 0.20 = 2 × 10⁻⁴ (T − 300) ⇒ T = 1300 K."),
(49,"chem/photochemistry/spectroscopy-basics","In the ¹H NMR spectrum of ethanol at 400 MHz, the methyl group splits into ____ number of peaks.",None,"CH₃ couples to the two CH₂ protons: n + 1 = 3 (triplet)."),
(50,"bio/techniques/electrophoresis","",None,"Adult HbA is α₂β₂; denaturing PAGE separates the α and β globins: 2 bands."),
(51,"phy/mechanics/kinematics","",None,"v₁² = 12² + 2g(12) = 144 + 235.2 = 379.2 ⇒ v₁ = 19.47 m/s. v₂² = 2g(12) = 235.2 ⇒ v₂ = 15.34 m/s. v₁/v₂ = 1.27."),
(52,"phy/mechanics/gravitation","What is the acceleration due to gravity (m/s²) on the surface of a planet if its radius is 1/4th that of earth and its mass is 1/80th that of earth? Assume that the gravity on the surface of the earth is 10 m/s².",None,"g ∝ M/R²: 10 × (1/80)/(1/16) = 2 m/s²."),
(53,"bio/genetics/population-genetics","",None,"2pq = 2 × 0.7 × 0.3 = 0.42."),
(54,"phy/modern-physics/dual-nature","",None,"λ = h/√(2meV) ∝ 1/√V. Quadrupling V halves λ: factor 0.5 (key also accepts 2)."),
(55,"bio/techniques/microscopy","",None,"Best lateral resolution ≈ 0.4λ/NA to 0.61λ/NA; with a high-NA (~1.4) objective, ≈ 180–220 nm (key range 180–250 nm)."),
(56,"chem/organic-basics/aromaticity","Assuming the molecule shown below is aromatic, the value of n according to Hückel's rule is",None,"[14]Annulene has 14 π electrons: 4n + 2 = 14 ⇒ n = 3.",["q56.png"]),
(57,"bio/microbiology/growth-nutrition","",None,"1,048,576 = 2²⁰ from one cell, so after 5 generations there were 2⁵ = 32 cells."),
(58,"bio/biomolecules/nucleic-acids","A double stranded DNA molecule of total 5000 base pairs has a melting temperature of 85 °C. What will be the % AT base pairs in this sample? (up to one decimal place)",None,"Marmur–Doty: Tm = 69.3 + 0.41(%GC) ⇒ %GC = (85 − 69.3)/0.41 = 38.3 ⇒ %AT = 61.7."),
(59,"bio/molecular-biology/translation","",None,"Each translocation (peptidyl-tRNA A → P, deacylated tRNA P → E) uses one GTP on EF-G."),
(60,"chem/bonding/vsepr-hybridization","Amongst the molecules given below, the total number of molecules that have at least one sp² hybridized atom is ____.\n\nC₆H₆, NO₂, BF₃, H₂O₂, SO₂, C₂H₂, L-Tryptophan",None,"sp² atoms: benzene (C), NO₂ (N), BF₃ (B), SO₂ (S), tryptophan (aromatic C, COOH). H₂O₂ (sp³ O) and C₂H₂ (sp C) have none. Total 5."),
]
keys, alts, missing = parse_jam_key("sources/papers/jam_BT2022_key.pdf")
assert not missing, missing
meta = jam_meta(Y, "https://jam2026.iitb.ac.in/files/BT2022.pdf", "https://jam2026.iitb.ac.in/files/BT2022.pdf")
print(write_paper("jam_bt", Y, meta, R, keys, alts=alts, img=f"img/jam_bt/{Y}/", draft=draft_text("sources/papers/jam_BT2022.pdf"), **JAM))
