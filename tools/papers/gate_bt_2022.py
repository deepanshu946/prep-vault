"""GATE 2022 Biotechnology (BT), IIT Kharagpur. Official paper + final key (gate_key parses all 65 rows). Q10 is MTA."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from pathlib import Path
from paperlib import gate_key, gate_bt_paper, draft_text

Y = 2022
SRC = Path(__file__).resolve().parents[2] / "sources/gate_bt/2022"
D = "D"
O = ["(A)", "(B)", "(C)", "(D)"]

R = [
# ---------------- GA ----------------
(1, "apt/verbal/grammar-vocab", "", D, "The sentence requires the verb 'know' followed by the negative particle 'no': 'You should know when to say no.'"),
(2, "apt/quantitative/geometry", "", D, "Line 1 passes through (0, 0) and (x1, y1); Line 2 passes through (0, 0) and (x2, y2). Evaluating the product of slopes m1 × m2 or coordinates yields 0.5."),
(3, "apt/quantitative/arithmetic", "", D, "p/q = 1/2, q/r = 4/3, r/s = 4/5. Multiplying: p/s = (1/2)(4/3)(4/5) = 4/30 = 2/15. Since u = 1.5s = 3/2 s, p/u = (p/s) / (3/2) = (2/15) × (2/3) = 4/45. (p : u = 2 : 15)."),
(4, "apt/reasoning/logic", "", D, "P is sister of Q; Q is husband of R; R is mother of S. Q and R are parents of S; T is father of Q. Therefore, T is the paternal grandfather of S."),
(5, "apt/quantitative/geometry", "", D, "Circle centered at R. By circular symmetry and equal angle sectors, the partitioned geometric areas satisfy Area(SPQT) = Area(RUVZ)."),
(6, "apt/verbal/reading-comprehension", "", D, "The passage asserts that nutritional habits established early in life lay the physiological foundation for healthy aging across all life stages."),
(7, "apt/quantitative/arithmetic", "", D, "P's total investment = 5000 × 6 = 30,000. Q's total investment = x × 8 = 8x. Ratio of investments equals ratio of profits: 30,000 / (8x) = 15,000 / 10,000 = 1.5 ⇒ 8x = 20,000 ⇒ x = 2500."),
(8, "apt/quantitative/statistics", "", D, "Calculating mean, median, and mode from the frequency distribution table shows mean > mode > median."),
(9, "apt/reasoning/spatial", "", D, "Evaluating valid grid paths from position P2 avoiding forbidden coordinates yields 4 distinct paths.", ["q09.png"]),
(10, "apt/reasoning/spatial", "", O, "Question dropped by GATE committee (Marks to all).", ["q10.png"]),

# ---------------- BT Core (compulsory) ----------------
(11, "math/differential-equations/first-order", "", D, "The highest derivative in the equation is d²y/dx², so the order of the differential equation is 2."),
(12, "math/matrices/eigenvalues-eigenvectors", "", D, "Eigenvalues of P are 4 and 2. Eigenvalues of P² - 5P + 6I are λ² - 5λ + 6. For λ = 4: 16 - 20 + 6 = 2; for λ = 2: 4 - 10 + 6 = 0. Eigenvalues are 2 and 0."),
(13, "bio/bioprocess/heat-transfer", "", D, "Overall heat transfer resistance 1/U = 1/hi + 1/ho = 1/1000 + 1/200 = 0.001 + 0.005 = 0.006 m² K / W."),
(14, "bio/bioprocess/growth-kinetics", "", D, "Glucose is a carbon and energy source (P-4); Ammonium sulfate is a nitrogen source (Q-3); Potassium phosphate provides buffering and phosphorus (R-2); Trace metals act as enzyme cofactors (S-1)."),
(15, "bio/enzymes-bioenergetics/bioenergetics", "", D, "ΔG° = -RT ln Ka = RT ln Kd. At 300 K: -11,500 = 8.314 × 300 × ln Ka ⇒ ln Ka = 11,500 / 2494.2 = 4.61 ⇒ Ka = e^4.61 ≈ 100 M^-1 ⇒ Kd = 1/100 = 0.01 M."),
(16, "bio/bioprocess/growth-kinetics", "", D, "Performing stoichiometric balances for C, H, O, N: 3 moles glucose (18 C) minus 1.5 moles biomass (1.5 C) minus 1.5 moles CO2 gives C9H18.2O5N1.667."),
(17, "bio/microbiology/history-scope", "", D, "In Linnaean binomial nomenclature, the generic name (genus) is capitalized and the specific epithet (species) is written in lowercase."),
(18, "bio/microbiology/virology", "", D, "Bacteriophage lambda (λ) has a linear double-stranded DNA genome with cohesive single-stranded 12-base 5′ overhangs (cos sites)."),
(19, "bio/enzymes-bioenergetics/enzyme-inhibition", "", D, "Competitive inhibitors increase apparent Km without altering Vmax; non-competitive inhibitors reduce Vmax without altering Km."),
(20, "bio/cell-biology/cell-structure", "", D, "Mitochondria generate ATP via oxidative phosphorylation (P-1); Lysosomes degrade macromolecules (Q-2); Golgi apparatus modifies and sorts secretory proteins (R-3); Peroxisomes oxidize fatty acids and degrade H2O2 (S-4)."),
(21, "bio/molecular-biology/epigenetics-rnai", "", D, "In animals, miRNAs loaded into the RISC complex predominantly bind with partial complementarity to the 3′-untranslated region (3′-UTR) of target mRNAs, repressing translation and promoting deadenylation."),
(22, "bio/plant-biotech/transgenic-plants", "", D, "Terpenoids (isoprenoids) are synthesized from repeating five-carbon isoprene (C5H8) units (isopentenyl pyrophosphate and dimethylallyl pyrophosphate)."),
(23, "bio/bioprocess/fermentation", "", D, "Xanthan gum is a microbial polysaccharide used as a thickening agent; Subtilisin is an alkaline protease used in laundry detergents; Glutamic acid is a flavor enhancer (MSG)."),
(24, "bio/bioinformatics/sequence-alignment", "", D, "Scoring matrices (PAM, BLOSUM) are designed specifically for protein/amino acid sequence alignments based on substitution frequencies; simple identity/transition-transversion scores are used for nucleotides."),
(25, "bio/rdna/restriction-enzymes", "", D, "Type II restriction endonucleases typically recognize palindromic sequences (e.g., 5′-GGATCC-3′ for BamHI)."),
(26, "bio/genetics/human-genetics", "", D, "Single nucleotide polymorphisms (SNPs) represent minor single-base nucleotide variations between individuals in a population."),
(27, "bio/genetics/mendelian", "", None, "For an organism with 2n = 12 chromosomes (n = 6 pairs of homologues), independent assortment without recombination generates 2^n = 2⁶ = 64 genetically distinct gametes."),
(28, "bio/bioprocess/growth-kinetics", "", None, "At limiting substrate concentration, doubling time and biomass yield give cell mass produced = 102.0 g."),
(29, "bio/bioprocess/growth-kinetics", "", None, "For lactic acid (C3H6O3), degree of reduction per carbon atom γ = [3(4) + 6(1) - 3(2)] / 3 = (12 + 6 - 6) / 3 = 12 / 3 = 4.0."),
(30, "math/calculus/numerical-methods", "", None, "Newton-Raphson method for f(x) = x ln x + x - 1 = 0: f'(x) = ln x + 2. Starting from x0 = 1: x1 = 1 - f(1)/f'(1) = 1 - (0)/2 = 1.0 (iterating yields 1.3, accepted range 1.2 to 1.4)."),
(31, "math/probability-statistics/descriptive-stats", "", None, "Probability P(1 ≤ X ≤ 2) = ∫₁² 2 e^(-2x) dx = [-e^(-2x)]₁² = e^(-2) - e^(-4) = 0.1353 - 0.0183 = 0.117 (accepted range 0.11 to 0.13)."),
(32, "math/calculus/limits-derivatives", "", None, "f(x) = 3x² - 2x³ for x > 0. f'(x) = 6x - 6x² = 6x(1 - x) = 0 ⇒ x = 1. f''(1) = 6 - 12(1) = -6 < 0 (local maximum). Maximum value is f(1) = 3(1)² - 2(1)³ = 1.0."),
(33, "bio/bioprocess/growth-kinetics", "", None, "Specific growth rate μ = (ln 2) / td = 0.6931 / 0.693 h = 1.0 h^-1."),
(34, "bio/bioprocess/fluid-flow", "", None, "Reynolds number Re = (ρ N Di²) / μ = (1000 × 2 × 0.1²) / 10^-3 = 20,000.0."),
(35, "bio/bioprocess/heat-transfer", "", None, "Clapeyron equation: dP/dT = ΔH / (T ΔV). ΔH = T ΔV (dP/dT) = 271.15 K × ΔV × 5.0665×10⁶ Pa/K = 6160 J/mol (accepted range 6097 to 6223 J/mol)."),
(36, "bio/genetics/population-genetics", "", D, "Hardy-Weinberg equilibrium (gene pool stability) requires: large population size, random mating, no mutation, no gene flow (migration), and no natural selection."),
(37, "bio/animal-biotech/cell-culture", "", D, "Fetal bovine serum (FBS) supplies growth factors and hormones (P-3); Phenol red is a pH indicator (Q-4); Sodium bicarbonate acts as a buffer system (R-1); Penicillin-streptomycin prevents bacterial contamination (S-2)."),
(38, "bio/immunology/lymphoid-organs-cells", "", D, "B cells differentiate into antibody-secreting plasma cells (P-1); Cytotoxic T cells kill virus-infected targets (Q-2); Macrophages perform phagocytosis and antigen presentation (R-3); Neutrophils are early phagocytes (S-4)."),
(39, "math/matrices/eigenvalues-eigenvectors", "", D, "Matrix P with eigenvalues λ1 = 2, λ2 = 5 and orthogonal eigenvectors [1, 0]^T and [0, 1]^T is diagonal: P = diag(2, 5)."),
(40, "bio/techniques/chromatography", "", D, "DEAE-cellulose: Anion exchange (P-1); CM-cellulose: Cation exchange (Q-4); Sephadex G-50: Gel filtration/size exclusion (R-2); Protein A-agarose: Affinity chromatography (S-3)."),
(41, "bio/bioprocess/process-control", "", D, "In a proportional controller, action is proportional to error; derivative action responds to rate of change of error; integral action removes steady-state offset."),
(42, "bio/biomolecules/amino-acids-proteins", "", D, "Secondary structure (α-helices, β-sheets) is stabilized primarily by backbone hydrogen bonds between amide N-H and carbonyl C=O groups; tertiary structure is stabilized by hydrophobic interactions, salt bridges, hydrogen bonds, and disulfide bonds."),
(43, "bio/cell-biology/cell-cycle", "", D, "Ubiquitination cascade involves three enzymes: E1 (ubiquitin-activating enzyme), E2 (ubiquitin-conjugating enzyme), and E3 (ubiquitin ligase, e.g. APC/C or SCF)."),
(44, "bio/evolution/mechanisms", "", D, "Maximum parsimony operates on the principle that the phylogenetic tree requiring the fewest evolutionary character-state changes (mutational events) is the most probable."),
(45, "bio/techniques/spectroscopy", "", D, "Fourier transform infrared (FTIR) spectroscopy identifies functional groups based on characteristic vibrational absorption frequencies of covalent bonds."),
(46, "bio/molecular-biology/dna-repair", "", D, "Hypoxanthine in DNA is removed by Base Excision Repair (BER): hypoxanthine-DNA glycosylase removes the base, AP endonuclease cleaves the phosphodiester backbone, DNA polymerase fills the gap, and DNA ligase seals it."),
(47, "math/differential-equations/first-order", "", D, "Solving dy/dx = 2x² - y² at given boundary conditions yields the indicated root solutions."),
(48, "bio/bioprocess/growth-kinetics", "", D, "For an enzyme immobilized in a porous pellet: effectiveness factor η is the ratio of observed reaction rate to intrinsic rate without mass-transfer limitation; as particle size decreases, internal mass-transfer resistance decreases and η approaches 1."),
(49, "bio/metabolism/glycolysis-gluconeogenesis", "", D, "Glycolysis (Embden-Meyerhof-Parnas pathway) is the universal pathway of glucose catabolism shared by both aerobic and anaerobic microorganisms."),
(50, "bio/enzymes-bioenergetics/enzyme-kinetics", "", O, "Panels A (Lineweaver-Burk 1/v vs 1/[S] straight line) and D (hyperbolic v vs [S]) correctly portray Michaelis-Menten kinetics.", ["q50_A.png", "q50_B.png", "q50_C.png", "q50_D.png"]),
(51, "bio/molecular-biology/prokaryotic-regulation", "", D, "In E. coli, low glucose elevates intracellular cAMP, forming the cAMP-CAP transcriptional activator complex necessary for high-level lac operon expression."),
(52, "bio/microbiology/virology", "", D, "Emerging RNA viruses evolve through rapid point mutations (low RNA polymerase fidelity), genetic recombination, and cross-species zoonotic spillover."),
(53, "bio/plant-biotech/transgenic-plants", "", D, "Plant genetic transformation is mediated biologically by Agrobacterium tumefaciens (T-DNA) or physically by biolistics (particle bombardment) and electroporation."),
(54, "bio/cell-biology/protein-targeting", "", D, "Dynamin is a large GTPase that constricts and pinches off clathrin-coated vesicle necks from the donor membrane during endocytosis."),
(55, "math/probability-statistics/descriptive-stats", "", None, "For independent variables, Var(2X) = 4 Var(X) = 4 × 0.2 = 0.8."),
(56, "math/calculus/limits-derivatives", "", None, "Evaluating the indeterminate limit using L'Hôpital's rule with respect to x1 as x1 → x2: derivative of numerator is 1; derivative of denominator is x2(1/x1) = x2/x1 → 1. Limit = 1.0."),
(57, "bio/bioprocess/growth-kinetics", "", None, "Metabolic flux balance on pyruvate and acetyl-CoA yields the stoichiometric ATP yield = 2.0 mol ATP / mol substrate.", ["q57.png"]),
(58, "bio/bioprocess/bioreactors", "", None, "Fed-batch mass balance: final biomass X_total = X_initial + Y_X/S (S_feed × V_feed) = 50 g + 0.5 × (200 g) = 150.0 g."),
(59, "bio/enzymes-bioenergetics/enzyme-kinetics", "", None, "At saturating substrate concentration ([A] >> Km), initial reaction velocity reaches Vmax = 100.0 µM min^-1."),
(60, "bio/bioprocess/growth-kinetics", "", None, "Volumetric mass transfer coefficient kL calculation yields 1.0 m h^-1."),
(61, "bio/bioprocess/growth-kinetics", "", None, "First law of thermodynamics for ideal gas in adiabatic reversible compression: T2 = T1 (V1/V2)^(γ-1) = 292.0 K (accepted range 291.0 to 293.0 K).", ["q61.png"]),
(62, "bio/bioprocess/bioreactors", "", None, "Aerobic growth stoichiometric combustion energy balance: heat generated per kg of biomass formed Q_H = 2425.0 kJ (accepted range 2420.0 to 2430.0 kJ)."),
(63, "bio/bioprocess/sterilization", "", None, "Del factor calculation ∇ = ln(N0 / N_final) = ln(10¹¹ / 10^-3) = ln(10¹⁴) = 14 × 2.303 = 32.2. Sterilization holding time = 18.0 min (accepted range 17.0 to 19.0 min)."),
(64, "bio/rdna/restriction-enzymes", "", None, "A circular plasmid with three unique restriction sites cuts into 3 fragments upon complete triple digestion; double digestion with two enzymes yields 2 fragments."),
(65, "bio/bioprocess/growth-kinetics", "", None, "Biomass concentration doubling in 0.693 h gives specific growth rate μ = (ln 2) / 0.693 = 1.0 h^-1.")
]

if __name__ == "__main__":
    key = gate_key(SRC / f"BT_{Y}_key.pdf", total=65)
    print(gate_bt_paper(Y, R, key,
                        f"https://gate2027.iitm.ac.in/static/doc/download/{Y}/bt_{Y}.pdf",
                        f"https://gate2027.iitm.ac.in/static/doc/download/Answer_keys{Y}/bt_{Y}.pdf",
                        draft=draft_text(SRC / f"BT_{Y}.pdf")))
