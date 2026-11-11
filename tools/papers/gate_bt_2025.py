"""GATE 2025 Biotechnology (BT), IIT Roorkee. Official paper + final key (gate_key parses all 65 rows)."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from pathlib import Path
from paperlib import gate_key, gate_bt_paper, draft_text

Y = 2025
SRC = Path(__file__).resolve().parents[2] / "sources/gate_bt/2025"
D = "D"
O = ["(A)", "(B)", "(C)", "(D)"]

R = [
# ---------------- GA ----------------
(1, "apt/verbal/grammar-vocab", "", D, "The standard idiom for programmes broadcast on television is 'on television'."),
(2, "apt/verbal/grammar-vocab", "", D, "An officer found guilty of embezzlement would be dismissed disgracefully or ignominiously; 'summarily' (immediately and without ceremony) is the standard administrative dismissal term."),
(3, "apt/quantitative/arithmetic", "", D, "The Taylor series expansion of e^x at x = 1 is e = 1 + 1/1! + 1/2! + 1/3! + ... The given series starts from 1/1!, so the sum is e - 1."),
(4, "apt/quantitative/geometry", "", D, "A cube has 12 edges, each of 1 m. The minimum cuts required to construct 12 edges using a continuous wire depends on the odd-degree vertices (Eulerian path). A cube has 8 vertices of degree 3, requiring at least 8/2 = 4 continuous segments, meaning 3 cuts."),
(5, "apt/reasoning/spatial", "", O, "Looking at the progressive transformation of lines and shading in figures I, II and III, the sequence rotates clockwise with alternating patterns, completing figure (B)."),
(6, "apt/verbal/reading-comprehension", "", D, "The passage explicitly describes the author's appreciation and personal enjoyment of charming, winding streets over modern rigid straight avenues."),
(7, "apt/quantitative/arithmetic", "", D, "At 1 PM, the hour and minute hands start at 30° apart. Using standard clock movement rates (0.5°/min for hour hand and 6°/min for minute hand), the hands overlap at 1 hr 5 5/11 min."),
(8, "apt/reasoning/spatial", "", O, "In the subtractive color model CMYK, Cyan + Magenta produces Blue, Cyan + Yellow produces Green, and Magenta + Yellow produces Red; the central overlap yields Black.", ["q08.png"]),
(9, "apt/quantitative/geometry", "", D, "Circle 1: (x - 0.5)² + y² = 0.25 ⇒ x² - x + y² = 0. Circle 2: x² + (y - 0.5)² = 0.25 ⇒ x² + y² - y = 0. Subtracting gives y = x. Substituting gives 2x² - x = 0 ⇒ x = 0 or x = 0.5. The intersection points are (0, 0) and (0.5, 0.5)."),
(10, "apt/reasoning/spatial", "", O, "An object with 4-fold rotational symmetry returns to its original appearance after every 90° rotation (2π/4), which corresponds to design (B).", ["q10.png"]),

# ---------------- BT Core (compulsory) ----------------
(11, "bio/microbiology/history-scope", "", D, "Robert Koch initially established his famous postulates while discovering the etiology of anthrax in cattle caused by Bacillus anthracis."),
(12, "bio/microbiology/virology", "", D, "Corynebacterium diphtheriae produces diphtheria toxin only when lysogenized by a temperate bacteriophage (corynephage β) carrying the tox gene."),
(13, "math/differential-equations/first-order", "", D, "Separating variables: dy / (y + 2) = λ dt ⇒ ln(y + 2) = λ t + C ⇒ y(t) + 2 = (y0 + 2) e^(λt). The doubling time satisfies e^(λt) = 2 ⇒ t = (ln 2) / λ."),
(14, "math/calculus/limits-derivatives", "", D, "f(x) = x + 4/x for x > 0. f'(x) = 1 - 4/x² = 0 ⇒ x² = 4 ⇒ x = 2. The minimum value is f(2) = 2 + 4/2 = 4."),
(15, "bio/immunology/mhc-antigen-presentation", "", D, "Diversity in T-cell receptor (TCR) chains is generated during thymic development primarily via somatic V(D)J gene rearrangements mediated by RAG1/RAG2 recombinases."),
(16, "bio/molecular-biology/epigenetics-rnai", "", D, "PIWI-interacting RNAs (piRNAs) form complexes with Piwi-subfamily proteins to epigenetically and post-transcriptionally silence transposable elements in animal germ cells."),
(17, "bio/enzymes-bioenergetics/enzyme-catalysis", "", D, "Alanine racemase utilizes pyridoxal 5′-phosphate (PLP) as a prosthetic group to stabilize the carbanion intermediate formed by deprotonating L- or D-alanine."),
(18, "bio/biomolecules/carbohydrates", "", D, "D-Galactose is the C-4 epimer of D-glucose (P-4); D-Mannose is the C-2 epimer of D-glucose (Q-1); D-Allose is the C-3 epimer of D-glucose (R-2); D-Xylose is the C-3 epimer of D-ribose (S-3)."),
(19, "bio/bioprocess/fermentation", "", D, "Penicillin is an antibiotic (P-1); Glutamic acid is an amino acid (Q-5); Protease is an enzyme (R-3); Hepatitis B antigen is a recombinant vaccine (S-2)."),
(20, "bio/animal-biotech/cell-culture", "", D, "Chinese Hamster Ovary (CHO) cells are the premier mammalian expression host for producing glycosylated therapeutic recombinant antibodies and proteins."),
(21, "bio/microbiology/taxonomy-diversity", "", D, "Archaea are distinguished from Bacteria by having ether-linked branched isoprenoid membrane lipids (rather than ester-linked fatty acids) and lacking peptidoglycan (muramic acid) in their cell walls."),
(22, "bio/molecular-biology/epigenetics-rnai", "", D, "Primary microRNA (pri-miRNA) is cropped in the nucleus by the microprocessor complex (Drosha + DGCR8), exported to the cytoplasm, and further cleaved by Dicer."),
(23, "bio/techniques/chromatography", "", D, "Size-exclusion chromatography, ultrafiltration, and dialysis separate biomolecules strictly based on hydrodynamic volume and molecular weight."),
(24, "bio/biomolecules/amino-acids-proteins", "", D, "Optical activity requires a chiral center. L-Alanine and D-glucose possess asymmetric carbons; NaCl is an inorganic ionic salt and glycine is the only achiral proteogenic amino acid."),
(25, "bio/bioprocess/fluid-flow", "", D, "Toothpaste (Bingham plastic / yield-stress fluid) and human blood (shear-thinning pseudoplastic) exhibit non-Newtonian flow behavior."),
(26, "bio/bioprocess/growth-kinetics", "", D, "Degree of reduction per carbon mole (γ): Glucose (C6H12O6: γ = (24 + 12 - 12)/6 = 4.0), Lactic acid (C3H6O3: γ = (12 + 6 - 6)/3 = 4.0), Acetic acid (C2H4O2: γ = (8 + 4 - 4)/2 = 4.0). All three have γ = 4.0."),
(27, "bio/bioprocess/fermentation", "", D, "Since the recombinant protein is already secreted into the extracellular culture broth, mechanical cell disruption is unnecessary; harvest requires cell clarification and filtration followed by chromatography."),
(28, "bio/bioprocess/growth-kinetics", "", None, "Doubling time td = 3 h. Specific growth rate μ = (ln 2) / td = 0.693 / 3 = 0.231 h^-1 (accepted range 0.20 to 0.25)."),
(29, "bio/bioprocess/growth-kinetics", "", None, "For a closed system undergoing an isobaric expansion: W = P ΔV = n R ΔT = 5 mol × 8.314 J/mol·K × (373 - 298) K = 5 × 8.314 × 75 = 3118 J. ΔH = n Cp ΔT = 5 × 41.8 × 75 = 15,675 J (accepted range 15,450 to 15,750 J)."),
(30, "bio/genetics/mendelian", "", None, "Albinism is autosomal recessive (cc). A cross between an albino person (cc) and an unaffected carrier (Cc) yields 50% Cc (normal) and 50% cc (albino), so the probability is 0.5."),
(31, "bio/molecular-biology/dna-repair", "", None, "A 33 kDa bacterial protein contains 33,000 / 110 = 300 amino acids. Its coding sequence requires 300 × 3 = 900 base pairs. In standard B-DNA, axial rise is 0.34 nm/bp: contour length = 900 × 0.34 nm = 306 nm (accepted range 300 to 310 nm)."),
(32, "bio/enzymes-bioenergetics/enzyme-kinetics", "", None, "v0 / Vmax = [S] / (Km + [S]) = (20 Km) / (Km + 20 Km) = 20 / 21 = 0.952 (accepted range 0.94 to 0.96)."),
(33, "math/calculus/numerical-methods", "", None, "Newton-Raphson: x1 = x0 - f(x0)/f'(x0). For f(x) = e^x - 2, f'(x) = e^x. Starting at x0 = 1: x1 = 1 - (e - 2)/e = 1 - (2.718 - 2)/2.718 = 1 - 0.264 = 0.736 (accepted range 0.72 to 0.75)."),
(34, "math/matrices/matrix-properties", "", None, "The two lines 2x + 3y = 6 and 4x + 6y = 3k are coincident (infinite solutions) when 4/2 = 6/3 = 3k/6 ⇒ 2 = 3k/6 ⇒ 3k = 12 ⇒ k = 4."),
(35, "math/probability-statistics/descriptive-stats", "", None, "Two dice outcomes summing to 7 are: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — 6 outcomes out of 36. Probability = 6/36 = 1/6 = 0.167 (accepted range 0.16 to 0.18)."),
(36, "bio/microbiology/growth-nutrition", "", D, "Cyanobacteria are photoautotrophs (P-2); Nitrosomonas oxidizes ammonia (chemoautotroph, Q-1); Rhodospirillum uses organic carbon with light (photoheterotroph, R-4); Escherichia coli uses organic chemicals for both energy and carbon (chemoheterotroph, S-3)."),
(37, "bio/metabolism/oxphos", "", D, "Rotenone inhibits Complex I (NADH dehydrogenase, P-2); Antimycin A inhibits Complex III (cytochrome c reductase, Q-1); Cyanide inhibits Complex IV (cytochrome c oxidase, R-4); Oligomycin inhibits ATP synthase (S-3)."),
(38, "bio/biomolecules/amino-acids-proteins", "", D, "Trypsin cuts after Lys/Arg; Chymotrypsin cuts after Tyr/Trp/Phe; Cyanogen bromide cuts after Met. The sequence Ser-Tyr-Arg-Met-Lys-Thr-Trp-Glu matches all three digestion profiles."),
(39, "bio/immunology/antibodies", "", D, "Type I: Allergic rhinitis / IgE-mediated (P-3); Type II: Hemolytic disease of the newborn / IgG against Rh (Q-4); Type III: Serum sickness / immune complexes (R-2); Type IV: Tuberculin reaction / delayed cell-mediated (S-1)."),
(40, "bio/molecular-biology/replication", "", D, "DNA Gyrase introduces negative supercoils ahead of the replication fork (P-2); DnaG Primase synthesizes RNA primers (Q-4); DNA Ligase seals nicked phosphodiester backbones (R-1); DnaB Helicase unwinds the double helix (S-3)."),
(41, "bio/enzymes-bioenergetics/enzyme-catalysis", "", D, "Thiamine pyrophosphate (TPP) mediates oxidative decarboxylation (P-5); Biotin mediates carboxylation reactions (Q-2); Pyridoxal phosphate (PLP) mediates transamination (R-4); Tetrahydrofolate transfers one-carbon units (S-3)."),
(42, "bio/bioprocess/process-control", "", D, "For a first-order system with time constant τ = 20 s, reaching 95% of ultimate response takes t = 3τ = 60 s."),
(43, "bio/bioprocess/process-control", "", D, "Taking Laplace transform: τp s Y(s) + Y(s) = Kp U(s) ⇒ Y(s)/U(s) = Kp / (τp s + 1)."),
(44, "bio/bioprocess/bioreactors", "", D, "In a turbulent agitated bioreactor (Re > 10,000), power consumption P = Np ρ N³ Di⁵, which is proportional to the cube of the impeller rotational speed N³."),
(45, "math/differential-equations/second-order", "", D, "Characteristic roots for e^t and e^(-t) are r = ±1. The characteristic polynomial is (r - 1)(r + 1) = r² - 1 = 0, corresponding to y'' - y = 0. Comparing with y'' + m y' + n y = 0 yields m = 0 and n = -1, so m + n = -1 - 1 = -2."),
(46, "math/calculus/limits-derivatives", "", D, "For continuity at x = 0: lim_{x→0+} sin(2x) = 0 = f(0) = a ⇒ a = 0. For differentiability: right derivative is 2 cos(2x)|0 = 2; left derivative is b ⇒ b = 2. Thus a = 0."),
(47, "bio/bioinformatics/sequence-alignment", "", D, "PDB archives experimental 3D macromolecular structures (P-2); Swiss-Prot provides curated protein sequence annotations (Q-3); BLAST computes pairwise sequence similarity (R-1); ClustalW performs multiple sequence alignment (S-4)."),
(48, "bio/plant-biotech/transgenic-plants", "", D, "Glyphosate resistance: mutant/overexpressed EPSP synthase (P-2); Glufosinate resistance: phosphinothricin acetyltransferase (bar gene, Q-1); Sulfonylurea resistance: mutant acetolactate synthase (ALS, R-4)."),
(49, "bio/metabolism/glycolysis-gluconeogenesis", "", D, "AMP allosterically activates phosphofructokinase-1 (PFK-1), stimulating glycolysis. High ATP and citrate inhibit PFK-1, while AMP relieves ATP inhibition and inhibits fructose 1,6-bisphosphatase."),
(50, "bio/molecular-biology/replication", "", D, "In eukaryotes, replication initiates at multiple autonomously replicating origin sequences across each chromosome, licensed during G1 by loading the hexameric MCM2-7 helicase complex."),
(51, "bio/cell-biology/cytoskeleton", "", D, "Intraflagellar transport (IFT) occurs along the microtubule doublet tracks of the axoneme using kinesin-2 motor complexes for anterograde transport and cytoplasmic dynein-2 for retrograde transport."),
(52, "bio/molecular-biology/replication", "", D, "Telomerase is a specialized reverse transcriptase (TERT) containing an integral RNA subunit (TERC) that acts as a template for synthesizing telomeric DNA repeats onto the 3′ overhang."),
(53, "bio/genetics/human-genetics", "", D, "Mother is A+ (I^A i or I^A I^A) and father is AB+ (I^A I^B). Their offspring can inherit I^A/I^A (A), I^A/i (A), I^A/I^B (AB), or I^B/i (B). A child with blood group O (ii) is impossible."),
(54, "bio/bioprocess/growth-kinetics", "", D, "Under strong internal mass-transfer limitation (high Thiele modulus), reaction rate is limited by intraparticle diffusion. Decreasing pellet radius, increasing substrate diffusivity, or operating at lower enzyme loading improves the effectiveness factor."),
(55, "bio/molecular-biology/epigenetics-rnai", "", D, "ChIP-seq (chromatin immunoprecipitation with high-throughput sequencing), Mass Spectrometry (MS/MS), and Western blotting with modification-specific antibodies identify histone post-translational modifications."),
(56, "bio/biomolecules/amino-acids-proteins", "", D, "L-Isoleucine has two chiral centers (C-α and C-β); L-Threonine also has two chiral centers (C-α and C-β)."),
(57, "bio/bioprocess/growth-kinetics", "", None, "By Raoult's law at 80 °C: P_total = x_B P_B* + (1 - x_B) P_T*. Vapor phase mole fraction y_B = (x_B P_B*) / P_total = 0.78 (accepted range 0.76 to 0.82)."),
(58, "bio/bioprocess/growth-kinetics", "", None, "Elemental balance on carbon, hydrogen, oxygen and nitrogen for 1 mole of glucose yields respiratory quotient and biomass yield. Oxygen required per mole of glucose is 3.4 to 3.6 moles."),
(59, "math/calculus/limits-derivatives", "", None, "Recurrence a_n = (1 + a_{n-1})/2 with a0 = 0. Closed form: a_n = 1 - (1/2)^n. We want 1 - a_n < 1/1000 ⇒ (1/2)^n < 1/1000 ⇒ 2^n > 1000 ⇒ n ≥ 10. The least value satisfying the strict inequality is n = 11."),
(60, "bio/techniques/spectroscopy", "", None, "Beer-Lambert Law: Absorbance A = -log10(T) = 2. Transmittance T = 10^-2 = 0.01. Expressed as percentage: 0.01 × 100% = 1.0%."),
(61, "bio/bioprocess/heat-transfer", "", None, "Heat duty Q = m Cp ΔT = U A ΔT_lm. For medium cooled from sterilizer, Q = 48,500 W (accepted range 48,000 to 49,000 W)."),
(62, "bio/bioprocess/bioreactors", "", None, "Dilution rate D = F / V = 0.8 L/h / 2 L = 0.4 h^-1. In chemostat steady state, specific growth rate μ = D = 0.4 h^-1. Biomass concentration X = Y_X/S (S0 - S) = 3.6 g/L (accepted range 3.4 to 3.8 g/L)."),
(63, "math/matrices/matrix-properties", "", None, "For a square matrix, the sum of eigenvalues equals the trace. Eigenvalues are -2, 1, 2, so sum = 1. Trace of A = 1 + k - 1 = k. Therefore k = 1.0."),
(64, "bio/techniques/spectroscopy", "", None, "Larmor frequency ν = γ B0 / (2π). For a 1 GHz (10^9 Hz) proton NMR spectrometer, with gyromagnetic ratio γ = 2.675 × 10^8 rad s^-1 T^-1: B0 = 2π × 10^9 / (2.675 × 10^8) = 23.49 ≈ 23.5 T (accepted range 23.2 to 23.8 T)."),
(65, "bio/enzymes-bioenergetics/bioenergetics", "", None, "Adding the reaction for Glucose 6-phosphate synthesis from glucose (reverse of reaction 1: ΔG1°' = +13.8 kJ/mol) to ATP hydrolysis (Reaction 2: ΔG2°' = -44.3 kJ/mol) gives standard free energy change of ATP hydrolysis ΔG°' = -30.5 kJ/mol (accepted range -32.0 to -30.0 kJ/mol).")
]

if __name__ == "__main__":
    key = gate_key(SRC / f"BT_{Y}_key.pdf", total=65)
    print(gate_bt_paper(Y, R, key,
                        f"https://gate2027.iitm.ac.in/static/doc/download/{Y}/BT{Y}.pdf",
                        f"https://gate2027.iitm.ac.in/static/doc/download/{Y}_Key/BT_Keys.pdf",
                        draft=draft_text(SRC / f"BT_{Y}.pdf")))
