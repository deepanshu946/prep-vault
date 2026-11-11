"""GATE 2026 Biotechnology (BT), IIT Guwahati. Official paper + final key (gate_key parses all 65 rows)."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from pathlib import Path
from paperlib import gate_key, gate_bt_paper, draft_text

Y = 2026
SRC = Path(__file__).resolve().parents[2] / "sources/gate_bt/2026"
D = "D"
O = ["(A)", "(B)", "(C)", "(D)"]

R = [
# ---------------- GA ----------------
(1, "apt/verbal/grammar-vocab", "", D, "The manager warns against false claims, meaning honesty creates or brings about trust: 'exaggerates; engenders' fits grammatically and contextually."),
(2, "apt/reasoning/spatial", "In the sequence of tiles shown below, the missing tile indicated by the question mark should be", O, "Dot counts on consecutive tiles (0, 1, 1, 2, 3, 5) follow the Fibonacci sequence. The next tile must have 3 + 5 = 8 dots, which corresponds to tile (B).", ["q02.png", "q02o.png"]),
(3, "apt/reasoning/logic", "", D, "By the Pigeonhole Principle, distributing 100 students into 10 standards means that if every standard had at most 9 students, the total would be at most 90. Therefore, at least one standard must have 10 or more students."),
(4, "apt/quantitative/permutations-combinations", "", D, "The single-digit prime numbers are 2, 3, 5, and 7 (4 primes). The number of 3-digit numbers formed using 3 distinct single-digit primes is P(4, 3) = 4 × 3 × 2 = 24."),
(5, "apt/quantitative/arithmetic", "", D, "Using the principle of inclusion-exclusion: |M ∪ E| = |M| + |E| - |M ∩ E| = 10 + 12 - 4 = 18. Total students = |M ∪ E| + Neither = 18 + 6 = 24."),
(6, "apt/verbal/grammar-vocab", "", D, "Charity is an act performed by someone who is magnanimous (generous); retaliation is an act performed by someone who is vindictive (vengeful)."),
(7, "apt/reasoning/spatial", "", D, "Analyzing the folding pattern along the dashed lines in Panel I shows that only cube (i) preserves the spatial adjacency and orientation of the shaded faces.", ["q07.png"]),
(8, "apt/reasoning/spatial", "", D, "A cube is a bipartite graph: vertices can be partitioned into two sets such that no two adjacent vertices share an edge. Thus, exactly 2 colors suffice.", ["q08.png"]),
(9, "apt/reasoning/logic", "", D, "H2 and H3 are interior (neither easternmost nor westernmost). Two hills are west of H2, placing H2 third from west. Southernmost has at least 2 hills to its east, and is neither extreme west nor extreme east, which uniquely identifies H3 as the southernmost hill."),
(10, "apt/quantitative/geometry", "", D, "Square side s = 4. Distance from corner V to O1 is r1√2 = √2. Distance from corner X to O2 is r2√2. Total diagonal VX = 4√2 = r1√2 + r1 + r2 + r2√2 = (1 + √2)(1 + r2) ⇒ 1 + r2 = 4√2 / (√2 + 1) = 4√2(√2 - 1) = 8 - 4√2 ⇒ r2 = 7 - 4√2 cm.", ["q10.png"]),

# ---------------- BT Core (compulsory) ----------------
(11, "math/calculus/limits-derivatives", "", D, "lim_{x→2} [ (x² - 4)/(x - 2) + (x² - 2x + 2) ] = lim_{x→2} [ (x + 2) + (x² - 2x + 2) ] = (2 + 2) + (4 - 4 + 2) = 4 + 2 = 6."),
(12, "math/matrices/eigenvalues-eigenvectors", "", D, "Characteristic equation det(A - λI) = (3 - λ)(-3 - λ) - 16 = -(9 - λ²) - 16 = λ² - 25 = 0 ⇒ λ = ±5. Thus 5 is an eigenvalue."),
(13, "math/calculus/integration", "", D, "Area = ∫₀¹⁰ y dx: (A) ∫(x+8)dx = [x²/2 + 8x]₀¹⁰ = 50 + 80 = 130; (B) ∫(3x)dx = [1.5x²]₀¹⁰ = 150; (C) ∫(2x+1)dx = [x² + x]₀¹⁰ = 110; (D) ∫(x+2)dx = [x²/2 + 2x]₀¹⁰ = 70. The highest area is 150 for y = 3x."),
(14, "bio/techniques/flow-cytometry", "", D, "Flow cytometry permits single-cell quantitative analysis of intracellular protein expression (like TP53) across thousands of cells in a tumor suspension, directly quantifying intra-tumoral heterogeneity."),
(15, "bio/bioprocess/process-control", "", D, "In a Proportional-Integral controller, the integral term integrates the error over time, which provides reset action to eliminate steady-state offset."),
(16, "bio/metabolism/metabolic-regulation", "", D, "Catalase decomposes hydrogen peroxide (H2O2) into water and oxygen, protecting cells from oxidative damage caused by reactive oxygen species."),
(17, "bio/metabolism/nitrogen-metabolism", "", D, "In biological nitrogen fixation, electrons flow sequentially from reduced ferredoxin to the Fe protein (dinitrogenase reductase), and then to the MoFe protein (dinitrogenase), which reduces N2 to NH3."),
(18, "bio/immunology/antibodies", "", D, "In hybridoma technology using HAT medium, aminopterin blocks the de novo nucleotide synthesis pathway. Hypoxanthine provides the purine precursor for the salvage pathway mediated by HGPRT."),
(19, "bio/techniques/chromatography", "", D, "In size-exclusion (gel filtration) chromatography, molecules elute in decreasing order of molecular weight: BSA (66 kDa) > Carbonic anhydrase (29 kDa) > Cytochrome c (12 kDa) > Insulin (6 kDa). The third to elute is Cytochrome c."),
(20, "bio/molecular-biology/translation", "", D, "Puromycin resembles the 3′ end of aminoacyl-tRNA (tyrosyl-tRNA analogue). It enters the ribosomal A site and accepts the nascent polypeptide, causing premature chain termination."),
(21, "bio/enzymes-bioenergetics/enzyme-kinetics", "", D, "The catalytic efficiency of an enzyme is quantitatively defined as the specificity constant kcat / Km, reflecting both substrate binding affinity and catalytic turnover."),
(22, "bio/molecular-biology/replication", "", D, "In prokaryotic DNA replication, the 5′→3′ exonuclease activity of DNA Polymerase I removes the RNA primer laid down by primase and fills the gap with deoxyribonucleotides."),
(23, "bio/biomolecules/carbohydrates", "", D, "Lactose has β(1→4) Gal-Glc linkage (P-4); Maltose has α(1→4) Glc-Glc linkage (Q-3); Sucrose has α(1↔2β) Glc-Fru linkage (R-2); Trehalose has α(1↔1α) Glc-Glc linkage (S-1)."),
(24, "bio/bioprocess/fermentation", "", D, "Anaerobic degradation of complex organic matter to biogas proceeds in four successive biological stages: Hydrolysis → Acidogenesis → Acetogenesis → Methanogenesis."),
(25, "bio/metabolism/photosynthesis", "", D, "The light-dependent reactions of photosynthesis split water to evolve O2 and use electron transport to synthesize ATP and NADPH in the chloroplast thylakoid."),
(26, "bio/rdna/gene-editing", "", D, "The single guide RNA (sgRNA) is a synthetic chimeric construct fusing crRNA and tracrRNA into a single RNA molecule engineered by Doudna and Charpentier."),
(27, "math/differential-equations/second-order", "", D, "Substituting y = e^(Ax) into y'' - y = 0 gives A² e^(Ax) - e^(Ax) = 0 ⇒ A² - 1 = 0 ⇒ A = ±1. Both 1 and -1 are valid solutions."),
(28, "bio/metabolism/oxphos", "", D, "Atractyloside (interfering from the cytosolic face) and bongkrekic acid (from the matrix face) are specific inhibitors of the mitochondrial ADP/ATP translocase (adenine nucleotide translocator)."),
(29, "bio/cell-biology/apoptosis-ecm", "", D, "Fibronectin and laminin are major glycoproteins of the extracellular matrix and basal lamina. Myosin and actin are intracellular contractile/cytoskeletal proteins."),
(30, "bio/bioinformatics/sequence-alignment", "", D, "BLASTX translates a nucleotide query in all six reading frames and compares it against a protein sequence database; translated BLAST (TBLASTN) compares a protein query against a translated nucleotide database."),
(31, "math/probability-statistics/descriptive-stats", "", None, "Sum = 0.01 + 0.02 + 0.04 + 0.08 + 0.16 + 0.32 + 0.64 + 1.28 + 2.56 - 0.06 = 5.05. Mean = 5.05 / 10 = 0.505."),
(32, "bio/enzymes-bioenergetics/enzyme-kinetics", "", None, "According to Michaelis-Menten kinetics, the substrate concentration at which reaction velocity reaches half of Vmax is equal to Km. Since v = 0.5 Vmax at [S] = 20 µM, Km = 20 µM."),
(33, "bio/microbiology/methods-sterilization", "", None, "Viable count = (number of colonies) / (volume plated in mL × dilution factor) = 20 / (0.05 mL × 10^-2) = 20 / 0.0005 = 40,000 CFU/mL."),
(34, "bio/enzymes-bioenergetics/bioenergetics", "", None, "ΔG° = -n F ΔE°'. For a 1 electron-equivalent reaction, ΔG = -106.12 kJ / e- eq."),
(35, "bio/techniques/chromatography", "", None, "Specific activity = Total activity / Total protein. Initial = 100 U / 60 mg = 1.67 U/mg; Final = 10 U / 0.1 mg = 100 U/mg. Purification fold = 100 / 1.67 = 60. Final protein concentration = 0.016 to 0.017 mg/mL."),
(36, "bio/bioprocess/process-control", "", D, "For an open-loop first order system Gp(s) = Kp / (τp s + 1) subjected to a step input of magnitude M (U(s) = M/s), the output is Y(s) = M Kp / [s(τp s + 1)]. Taking the inverse Laplace transform yields y(t) = M Kp (1 - e^(-t/τp)).", ["q36.png"]),
(37, "bio/immunology/mhc-antigen-presentation", "", D, "Hapten: small molecule needing a carrier to induce antibody response (P-3); Epitope: specific antigenic determinant recognized by immune receptor (Q-4); Adjuvant: enhances immune response to antigen (R-2); Superantigen: binds outside the MHC-peptide groove to polyclonal T-cells (S-1)."),
(38, "bio/genetics/human-genetics", "", D, "Sickle cell anemia is caused by a point mutation (Glu6Val) in HBB (P-1); Huntington disease is caused by CAG trinucleotide repeat expansion in HTT (Q-3); Down syndrome is trisomy 21 (R-4); Turner syndrome is 45,X monosomy (S-2)."),
(39, "bio/biomolecules/lipids", "", D, "Phosphatidylcholine: major structural phospholipid of cell membranes (P-3); Cholesterol: modulates membrane fluidity and precursor of steroid hormones (Q-2); Prostaglandin: local lipid mediator of inflammation (R-1); Triacylglycerol: major energy storage lipid (S-4)."),
(40, "bio/bioprocess/growth-kinetics", "", D, "Dividing weight percentages by atomic weights: C: 50.2/12 = 4.18; H: 8.0/1 = 8.0; O: 24.3/16 = 1.52; N: 10.1/14 = 0.72. Normalizing to N = 1: C = 4.18/0.72 = 5.8, H = 8.0/0.72 = 11.1, O = 1.52/0.72 = 2.1; giving C5.8H11.2O1.7N."),
(41, "math/matrices/matrix-properties", "", D, "Evaluating the determinant: det(A) = 3(-3 - 0) - 1(6 - 0) + 5(4 - (-5)) = -9 - 6 + 45 = 30 ≠ 0. Since det(A) ≠ 0, the 3×3 matrix is invertible and full rank (rank 3)."),
(42, "bio/molecular-biology/translation", "", D, "Translation initiates at AUG and terminates at in-frame stop codons UAA, UAG, or UGA. Options A and C correctly reflect the reading frame and peptide length constraints."),
(43, "bio/genetics/mutations", "", D, "A single-base substitution altering a codon to specify a different amino acid is a missense mutation; if it produces a stop codon, it is a nonsense mutation. Here, the alteration results in missense consequences."),
(44, "bio/bioprocess/bioreactors", "", D, "Under continuous steady aeration in a growing culture, dissolved oxygen falls when the oxygen uptake rate (OUR) matches or exceeds oxygen transfer rate (OTR), reaching a low critical steady-state dissolved oxygen concentration."),
(45, "bio/bioprocess/fluid-flow", "", D, "For a Newtonian fluid, Newton's law of viscosity states τ = μ (du/dy). A plot of shear stress against shear rate is a straight line passing through the origin with slope equal to dynamic viscosity μ."),
(46, "bio/bioprocess/bioreactors", "", D, "Oxygen transfer rate OTR = kLa (C* - CL). Using pure oxygen increases the saturation solubility C*, and increasing agitation speed enhances interfacial area and mass transfer coefficient kLa."),
(47, "bio/bioprocess/fluid-flow", "", D, "Reynolds number Re = ρ v D / μ. Increasing pipe diameter D increases the Reynolds number for a given fluid velocity, promoting transition to turbulent flow."),
(48, "bio/molecular-biology/epigenetics-rnai", "", D, "Histone arginine methylation (by PRMTs) and lysine methylation/acetylation are classic post-translational modifications regulating chromatin compaction and transcriptional epigenetics."),
(49, "bio/bioprocess/bioreactors", "", D, "An ideal plug flow reactor has complete radial mixing and zero axial backmixing; its residence time distribution is equivalent to that of an infinite series of infinitely small CSTRs."),
(50, "bio/enzymes-bioenergetics/bioenergetics", "", D, "Thermodynamics dictates reaction spontaneity (ΔG < 0), but reaction rate is governed by the activation energy barrier (kinetics). A large negative ΔG does not imply a fast reaction rate."),
(51, "math/calculus/numerical-methods", "", None, "Trapezoidal rule for ∫₁² (1/x) dx with h = 0.25: nodes are 1, 1.25, 1.5, 1.75, 2. T = (0.25/2) [f(1) + 2f(1.25) + 2f(1.5) + 2f(1.75) + f(2)] = 0.125 [1 + 1.6 + 1.333 + 1.143 + 0.5] = 0.125 [5.576] = 0.697 ≈ 0.70."),
(52, "math/calculus/limits-derivatives", "", None, "Slopes must be equal: Line 1: m1 = -4/7. Line 2: m2 = -3a/42 = -a/14. Equating slopes: -4/7 = -a/14 ⇒ a = (4 × 14) / 7 = 8."),
(53, "math/calculus/geometry", "", None, "Circle center (1, 1) and radius R = 1. Distance d from (1, 1) to line x - y - 1 = 0 is |1 - 1 - 1| / √(1² + (-1)²) = 1/√2. Chord length = 2 √(R² - d²) = 2 √(1 - 1/2) = 2 / √2 = √2 ≈ 1.414."),
(54, "bio/bioprocess/heat-transfer", "", None, "dT/dt = -k(T - 30). T(t) - 30 = (90 - 30) e^(-kt) = 60 e^(-kt). At t = 30 min, 70 - 30 = 40 = 60 e^(-30k) ⇒ k = ln(1.5)/30 = 0.013515 min^-1. At t = 51.5 min, T(51.5) - 30 = 60 e^(-0.013515 × 51.5) = 60 e^(-0.696) = 29.9 ⇒ T = 59.9 ≈ 60 °C."),
(55, "bio/bioprocess/growth-kinetics", "", None, "Substrate concentration S = 23 g/L = 23,000 mg/L >> Ks = 1 mg/L, so μ ≈ μmax = 0.1 h^-1 = 2.4 day^-1. Net specific growth rate = μ - kd = 2.4 - 0.1 = 2.3 day^-1."),
(56, "bio/bioprocess/bioreactors", "", None, "Mean cell residence time θc = (Total biomass in reactor) / (Biomass loss rate in effluent) = (V × X) / (Q × X_effluent) = (100 m³ × 200 mg/L) / (10 m³/day × 20 mg/L) = 20,000 / 200 = 100 days."),
(57, "bio/bioprocess/stoichiometry", "", None, "Acetate CH3COO- oxidation: CH3COO- + 2 H2O → 2 CO2 + 7 H+ + 8 e-. Thus 1 mole of acetate (MW = 59 g/mol) corresponds to 8 electron equivalents. In 10 g/L solution: (10 g/L / 59 g/mol) × 8 e-eq/mol = 1.356 ≈ 1.4 e-eq/L."),
(58, "math/calculus/integration", "", None, "y(3) = y(2) + ∫₂³ (dy/dx) dx. From the plot, the area under the trapezoid between x = 2 and x = 3 is (3 + 4)/2 × 1 = 3.5. Therefore y(3) = 5 + 3.5 = 8.5."),
(59, "bio/bioprocess/sterilization", "", None, "Sterilization follows first-order kinetics: ln(N0/Nt) = k t. Here N0 = 10^10 cells/m³, Nt = 10 cells/m³. Del factor ∇ = ln(10^9) = 9 × 2.3026 = 20.72. t = 20.72 / 0.69 min^-1 = 30.0 min."),
(60, "bio/bioprocess/growth-kinetics", "", None, "For a zero-order reaction, -d[S]/dt = k0. Rate k0 = (42 - 14) / 4 = 28 / 4 = 7 g L^-1 h^-1. Total time for complete consumption of 42 g/L is 42 / 7 = 6 hours."),
(61, "bio/bioprocess/bioreactors", "", None, "Washout occurs when dilution rate D = F / V equals the maximum specific growth rate μmax. Here μmax = 0.5 h^-1 and V = 5 L. Washout flow rate F_washout = D × V = 0.5 h^-1 × 5 L = 2.5 L/h."),
(62, "bio/bioprocess/stoichiometry", "", None, "Formula C5H7O2N has molecular weight = 5(12) + 7(1) + 2(16) + 14 = 113 g/mol. Nitrogen mass fraction = 14 / 113 = 12.39%. For 150 mg dry biomass, total nitrogen = 150 × (14/113) = 18.58 mg. Phosphorus required = 20% of N = 0.20 × 18.58 = 3.72 ≈ 3.7 mg."),
(63, "bio/cell-biology/cell-cycle", "", None, "Doubling time is 24 h. In first 48 h (2 doublings), 1 cell becomes 4 cells. One cell dies of apoptosis, leaving 3 viable cells at t = 48 h. In the remaining 5 days (120 h = 5 doublings), each cell produces 2^5 = 32 progeny. Total cells = 3 × 32 = 96."),
(64, "bio/genetics/mendelian", "", None, "Mother is a carrier (X^A X^a), father is normal (X^A Y). Since the child is already known to be a son, he received the Y chromosome from his father. The probability he inherited the disease allele X^a from his mother is 1/2 = 0.5."),
(65, "bio/bioprocess/bioreactors", "", None, "Column cross-sectional area A = π D² / 4 = π (0.1 m)² / 4 = 0.007854 m². Superficial velocity u = Q / A = (0.025 × 10^-3 m³/s) / 0.007854 m² = 0.003183 m/s. Void fraction ε = u / v_interstitial = 0.003183 m/s / 0.01 m/s = 0.318 ≈ 0.32.")
]

if __name__ == "__main__":
    key = gate_key(SRC / f"BT_{Y}_key.pdf", total=65)
    print(gate_bt_paper(Y, R, key,
                        f"https://gate2027.iitm.ac.in/static/doc/download/{Y}/QPs/BT.pdf",
                        f"https://gate2027.iitm.ac.in/static/doc/download/{Y}/Keys/BT_Keys.pdf",
                        draft=draft_text(SRC / f"BT_{Y}.pdf")))
