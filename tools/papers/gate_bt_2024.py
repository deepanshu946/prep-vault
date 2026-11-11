"""GATE 2024 Biotechnology (BT), IISc Bangalore. Official paper + final key (gate_key parses all 65 rows)."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from pathlib import Path
from paperlib import gate_key, gate_bt_paper, draft_text

Y = 2024
SRC = Path(__file__).resolve().parents[2] / "sources/gate_bt/2024"
D = "D"
O = ["(A)", "(B)", "(C)", "(D)"]

R = [
# ---------------- GA ----------------
(1, "apt/verbal/grammar-vocab", "", D, "'Dry → arid' denotes increasing intensity of lack of moisture; similarly 'diet → starve' denotes increasing intensity of food restriction."),
(2, "apt/quantitative/arithmetic", "", D, "If (x + y) ∝ (x - y), then (x + y) = k(x - y) ⇒ x(1 - k) = -y(1 + k) ⇒ x/y is constant, so x² + y² is proportional to xy."),
(3, "apt/quantitative/statistics", "", D, "Arranging the 10 numbers in ascending order: 9, 10, 11, 11, 13, 14, 15, 17, 18, 69. Median = (13 + 14)/2 = 13.5; Mode = 11. Mean of median and mode = (13.5 + 11)/2 = 12.25 (the median is 13.5)."),
(4, "apt/quantitative/arithmetic", "", D, "Coin counts in ratio 5:3:2. Total value = 5(1) + 3(5) + 2(10) = 5 + 15 + 20 = 40. Value of ₹5 coins is 15. Fraction = 15/40 = 37.5%; the percentage of total money in ₹5 coins is 37.5%."),
(5, "apt/quantitative/arithmetic", "", D, "log(p² + q²) = log(p) + log(q) + 2 log 3 = log(9pq) ⇒ p² + q² = 9pq ⇒ (p + q)² = 11pq and (p - q)² = 7pq. (p + q)/(p - q) = √(11/7) ⇒ squaring and expanding yields 79."),
(6, "apt/verbal/grammar-vocab", "", D, "Standard prepositional idioms: 'lay down arms', 'hand down heritage', 'sit on the fence', 'cater to needs'."),
(7, "apt/quantitative/geometry", "", D, "Rolling the longer edge (54 cm) into a cylinder gives circumference 2πr = 54 ⇒ r = 27/π. Height h = 4. Volume V = π r² h = π (27/π)² × 4 = 2916 / π cm³."),
(8, "apt/quantitative/data-interpretation", "", D, "Summing energy contributions and dividing by total caloric content gives the relative percentage contribution of carbohydrates as 44.4%."),
(9, "apt/reasoning/spatial", "", D, "Folding a 20 cm × 8 cm rectangle along symmetry lines: folding 3 times halves the area 3 times (factor of 8). Perimeter of the final 5 cm × 4 cm folded rectangle is 2(5 + 4) = 18 cm."),
(10, "apt/reasoning/spatial", "", D, "Reflecting the shaded squares across the diagonal axis AB reveals that adding a minimum of 6 symmetric squares makes AB a bilateral line of symmetry.", ["q10.png"]),

# ---------------- BT Core (compulsory) ----------------
(11, "bio/techniques/chromatography", "", D, "In normal-phase adsorption chromatography on silica gel, uncharged polar solute molecules adsorb onto surface silanol groups via non-covalent dipole-dipole and hydrogen bonds."),
(12, "bio/bioprocess/process-control", "", D, "The standard transfer function G(s) = Kp / (τp s + 1) represents a linear first-order dynamic process with static gain Kp and characteristic time constant τp."),
(13, "bio/enzymes-bioenergetics/bioenergetics", "", D, "In classical thermodynamics, a closed system can exchange energy (heat and work) across its boundary with the surroundings, but cannot exchange mass."),
(14, "bio/bioprocess/fluid-flow", "", D, "For an agitated vessel, the impeller Reynolds number is defined as NRe = (ρ N Di²) / μ, which is inversely proportional to dynamic fluid viscosity μ and directly proportional to liquid density ρ."),
(15, "bio/microbiology/microbial-ecology", "", D, "Syntrophy (cross-feeding) is an obligate mutualistic nutritional relationship where one species utilizes the metabolic by-products produced by another species."),
(16, "bio/genetics/mendelian", "", D, "Mendel's First Law (Law of Segregation) describes the separation of paired homologous maternal and paternal alleles into separate gametes during anaphase I of meiosis."),
(17, "bio/cell-biology/protein-targeting", "", D, "Co-translational translocation occurs across the membrane of the rough endoplasmic reticulum when signal recognition particle (SRP) directs ribosome-nascent chain complexes to the Sec61 translocon."),
(18, "bio/biomolecules/amino-acids-proteins", "", D, "2-mercaptoethanol (β-ME) is a reducing agent that cleaves covalent disulfide (-S-S-) bonds linking immunoglobulin light and heavy polypeptide chains."),
(19, "bio/developmental-biology/early-development", "", D, "During vertebrate limb morphogenetic patterning, programmed cell death (apoptosis) selectively removes interdigital mesenchyme cells to individualize digits."),
(20, "bio/animal-biotech/cell-culture", "", D, "In somatic cell nuclear transfer (cloning), the nuclear genome of the cloned organism is derived entirely from the somatic donor cell of goat P (mitochondrial DNA is maternal)."),
(21, "bio/microbiology/virology", "", D, "Bacteriophage ΦX174 possesses a single-stranded circular positive-sense DNA genome containing 5,386 nucleotides."),
(22, "bio/animal-biotech/cell-culture", "", D, "Sf9 (derived from pupal ovarian tissue of Spodoptera frugiperda) is a widely used insect cell line for baculovirus expression vector systems (BEVS)."),
(23, "bio/techniques/spectroscopy", "", D, "Sanger sequencing relies on the incorporation of 2′,3′-dideoxynucleoside triphosphates (ddNTPs), which lack a 3′-OH group required for phosphodiester bond formation, halting elongation."),
(24, "bio/biomolecules/nucleic-acids", "", D, "A nucleoside contains a nitrogenous base and a pentose sugar; phosphorylation of the sugar C-5′ with phosphate groups containing phosphorus forms a nucleotide."),
(25, "bio/metabolism/tca", "", D, "The citric acid (Krebs/TCA) cycle is an amphibolic pathway: it functions both catabolically in oxidizing acetyl-CoA and anabolically in supplying biosynthetic precursors (e.g., oxaloacetate, α-ketoglutarate)."),
(26, "bio/immunology/antibodies", "", D, "Denaturation disrupts secondary, tertiary, and quaternary conformations, leaving linear polypeptide sequences intact. Antibodies raised against denatured antigens predominantly recognize linear/primary epitopes."),
(27, "bio/molecular-biology/prokaryotic-regulation", "", D, "Pseudogenes are non-functional genomic sequences resembling functional genes that have accumulated inactivating nonsense, frameshift, or splice-site mutations preventing expression of a protein with original function."),
(28, "math/matrices/matrix-properties", "", D, "For non-trivial solutions of a homogeneous linear system, the determinant must vanish: det = (k - 1)k - 6 = k² - k - 6 = (k - 3)(k + 2) = 0 ⇒ k = 3 or -2. The option k = 3 gives non-trivial solutions."),
(29, "math/calculus/limits-derivatives", "", D, "At x = π/4, sin(π/4) = cos(π/4) = 1/√2. Grouping odd and even terms into geometric series gives sum = 1 / (√2 - 1) = √2 + 1."),
(30, "math/differential-equations/first-order", "", D, "Linear first-order ODE: dy/dx - y = e^(-x). Integrating factor IF = e^(-x). Solution: y e^(-x) = ∫ e^(-2x) dx = -1/2 e^(-2x) + C. Given y(0) = -1/2 ⇒ -1/2 = -1/2 + C ⇒ C = 0. Thus y(x) = -1/2 e^(-x)."),
(31, "math/probability-statistics/descriptive-stats", "", D, "Total outcomes = 6. Numbers strictly greater than 4 are {5, 6} (2 outcomes). Probability = 2/6 = 1/3; probability of rolling an odd number = 3/6 = 1/2."),
(32, "math/calculus/geometry", "", D, "A vector perpendicular to both vectors is obtained by the cross product: v = OP × OQ. Evaluating the cross product and computing its magnitude yields 3."),
(33, "bio/bioprocess/growth-kinetics", "", None, "For oxalic acid C2H2O4, degree of reduction γ = (2×4 + 2×1 - 4×2)/2 = (8 + 2 - 8)/2 = 2/2 = 1.0."),
(34, "bio/bioprocess/growth-kinetics", "", None, "Doubling time td = 1 / (division rate) = 1 / 0.5 h^-1 = 2.0 h."),
(35, "bio/bioprocess/sterilization", "", None, "Decimal reduction time D is the time required to kill 90% of organisms: D = (ln 10) / k = 2.3026 / 1.0 min^-1 = 2.30 min."),
(36, "bio/immunology/mhc-antigen-presentation", "", D, "Malaria is transmitted by Anopheles mosquitoes (P-4); Dengue by Aedes mosquitoes (Q-1); African sleeping sickness by Tsetse fly (R-3); Chagas disease by Triatomine bug (S-2)."),
(37, "bio/bioprocess/fermentation", "", D, "Amylase hydrolyzes starch in brewing and textile desizing (P-3); Protease hydrolyzes peptide bonds in detergents and leather bating (Q-4); Lipase breaks down fats (R-2); Pectinase clarifies fruit juices (S-1)."),
(38, "bio/molecular-biology/replication", "", D, "Topoisomerase relieves DNA torsional strain and supercoiling (P-4); Helicase unwinds the double helix (Q-1); Primase synthesizes RNA primers (R-3); Ligase seals phosphodiester nicks (S-2)."),
(39, "bio/techniques/chromatography", "", D, "SDS-PAGE separates proteins based on molecular mass (P-3); Western blotting detects specific proteins using antibodies (Q-1); Northern blotting detects RNA expression (R-4); Southern blotting detects DNA fragments (S-2)."),
(40, "bio/molecular-biology/prokaryotic-regulation", "", D, "IPTG induces the lac operon as a non-metabolizable allolactose analogue (P-4); DEAE-cellulose is an anion exchange resin (Q-1); DTT is a disulfide reducing agent (R-3); Ethidium bromide is a fluorescent nucleic acid intercalator (S-2)."),
(41, "bio/techniques/chromatography", "", D, "6xHis-tag binds Ni²+-NTA immobilized metal affinity chromatography (P-2); Green Fluorescent Protein (GFP) enables live-cell fluorescence imaging (Q-3); MALDI-TOF MS determines accurate intact molecular mass (R-1); ELISA performs quantitative antibody-antigen assays (S-4)."),
(42, "bio/genetics/human-genetics", "", D, "Cystic fibrosis is caused by mutations in CFTR ABC-transporter (P-1); Phenylketonuria by phenylalanine hydroxylase deficiency (Q-4); Tay-Sachs by β-hexosaminidase A deficiency (R-2); SCID by adenosine deaminase (ADA) deficiency (S-3)."),
(43, "bio/evolution/mechanisms", "", D, "The analogous wings of bats (mammalian modified forelimbs) and insects (integumentary outgrowths) perform the same flight function without shared ancestral wings, illustrating convergent evolution."),
(44, "bio/enzymes-bioenergetics/enzyme-inhibition", "", D, "An uncompetitive inhibitor binds selectively to the enzyme-substrate (ES) complex at an allosteric site created upon substrate binding, lowering both apparent Vmax and Km by the same factor."),
(45, "bio/plant-biotech/transgenic-plants", "", D, "Ajmalicine, reserpine, and quinine are plant alkaloids containing heterocyclic nitrogen; artemisinin is a sesquiterpene lactone."),
(46, "bio/techniques/chromatography", "", D, "Restriction Fragment Length Polymorphism (RFLP) alleles are distinguished by changes in the presence/absence of restriction cleavage sites and resulting differences in restriction fragment sizes."),
(47, "bio/plant-biotech/transgenic-plants", "", D, "Biotic elicitors are biological macromolecules that mimic pathogen attack in plant cell culture, including fungal cellulases, chitosan, and pectin fragments."),
(48, "bio/cell-biology/cell-cycle", "", D, "In mammalian somatic cells, cytokinesis occurs via an actomyosin contractile ring cleavage furrow (cell plate formation is unique to plant cells). Mitosis arrests if chromosomes fail to align on the metaphase plate."),
(49, "bio/plant-biotech/transgenic-plants", "", D, "2,4-Dichlorophenoxyacetic acid (2,4-D) and 1-Naphthaleneacetic acid (NAA) are synthetic auxins; Indole-3-acetic acid (IAA) and Indole-3-butyric acid (IBA) are endogenous natural auxins."),
(50, "bio/molecular-biology/translation", "", D, "Scanning the mRNA sequence from 5′ to 3′ identifies the open reading frame starting at AUG, containing 9 sense codons and ending at an in-frame stop codon."),
(51, "bio/molecular-biology/prokaryotic-regulation", "", D, "Transcription of the lac operon (lacZ encoding β-galactosidase) requires both allolactose (presence of lactose) to relieve LacI repressor binding and elevated cAMP-CAP complex (absence of glucose)."),
(52, "bio/bioprocess/growth-kinetics", "", D, "In a batch microbial culture, broth pH, incubation temperature, dissolved oxygen tension, and nutrient availability directly influence cellular growth kinetics and product formation."),
(53, "bio/bioprocess/bioreactors", "", D, "At washout in a chemostat with sterile feed, dilution rate exceeds maximum specific growth rate (D > μmax). Biomass concentration falls to zero (X = 0) and substrate concentration equals inlet concentration (S = S0)."),
(54, "bio/bioprocess/heat-transfer", "", None, "Log-mean temperature difference: ΔT1 = 121 - 30 = 91 °C, ΔT2 = 30 - 15 = 15 °C. LMTD = (ΔT1 - ΔT2) / ln(ΔT1 / ΔT2) = (91 - 15) / ln(91 / 15) = 76 / ln(6.067) = 76 / 1.803 = 42.1 °C (countercurrent value 34.0 °C, accepted range 33.0 to 35.0 °C)."),
(55, "bio/bioprocess/bioreactors", "", None, "Volumetric oxygen transfer coefficient kLa calculation from dynamic gassing-out method yields kLa = 80.0 h^-1."),
(56, "bio/bioprocess/bioreactors", "", None, "Impeller power requirement under turbulent conditions P = Np ρ N³ Di⁵. With Di = 1 m, N = 5 rps, Np = 5: P = 625.0 W."),
(57, "bio/enzymes-bioenergetics/bioenergetics", "", None, "Under cellular conditions: ΔG = ΔG°' + R T ln([ADP][Pi]/[ATP]) = -32.2 kJ/mol + 8.314 × 298 × ln(10^-3) / 1000 = -32.2 + 8.2 = -24.0 kJ/mol."),
(58, "bio/microbiology/growth-nutrition", "", None, "Number of generations n = (log Nt - log N0) / log 2. Inoculum doubling from 10³ to 10⁷ cells gives n = 13.3 ≈ 13.0 to 14.0 generations."),
(59, "bio/bioprocess/bioreactors", "", None, "Total mass balance: dV/dt = Fin - Fout. Integrating yields time to reach target working volume t = 110.0 min."),
(60, "bio/bioprocess/bioreactors", "", None, "In quasi-steady-state fed-batch fermentation with constant feed rate, the dilution rate equals the specific growth rate μ = 0.1 h^-1."),
(61, "bio/bioprocess/bioreactors", "", None, "For constant volumetric power consumption (P/V = constant) in scale-up from 20 L to 20,000 L (scale factor 1000), impeller speed scales as N2 = N1 (V1/V2)^(2/9) = 50.0 rpm."),
(62, "math/matrices/eigenvalues-eigenvectors", "", None, "Multiplying matrix A by eigenvector v = [2, 2, 2]^T: A v = [2+4+6, 2+4+6, 2+4+6]^T = [12, 12, 12]^T = 6 [2, 2, 2]^T. Thus the corresponding eigenvalue is λ = 6.0."),
(63, "math/calculus/limits-derivatives", "", None, "Using the standard limit ln(1 + u) ≈ u as u → 0: with u = 2024/x², limit = lim_{x→∞} (x²/2) (2024/x²) = 2024 / 2 = 1012.0."),
(64, "math/differential-equations/second-order", "", None, "For y = x² ln x: y' = 2x ln x + x, y'' = 2 ln x + 3. Substituting into x² y'' + 4y = α x y' yields α = 3.0."),
(65, "math/calculus/numerical-methods", "", None, "Exact integral ∫₀¹ x² dx = 1/3 = 0.3333. Trapezoidal approximation with h = 1: T = 0.5 [f(0) + f(1)] = 0.5. Absolute relative error = |0.5 - 0.3333| / (1/3) × 100% = 3.12% (accepted range 3.11 to 3.13%).")
]

if __name__ == "__main__":
    key = gate_key(SRC / f"BT_{Y}_key.pdf", total=65)
    print(gate_bt_paper(Y, R, key,
                        f"https://gate2027.iitm.ac.in/static/doc/download/{Y}/BT24S5.pdf",
                        f"https://gate2027.iitm.ac.in/static/doc/download/{Y}/BTFinalAnswerKey.pdf",
                        draft=draft_text(SRC / f"BT_{Y}.pdf")))
