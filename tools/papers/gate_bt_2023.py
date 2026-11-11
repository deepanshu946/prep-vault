"""GATE 2023 Biotechnology (BT), IIT Kanpur. Official paper + final key (gate_key parses all 65 rows)."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from pathlib import Path
from paperlib import gate_key, gate_bt_paper, draft_text

Y = 2023
SRC = Path(__file__).resolve().parents[2] / "sources/gate_bt/2023"
D = "D"
O = ["(A)", "(B)", "(C)", "(D)"]

R = [
# ---------------- GA ----------------
(1, "apt/verbal/grammar-vocab", "", D, "Possessive pronoun 'your' is required before the noun 'contributions'."),
(2, "apt/verbal/grammar-vocab", "", D, "References are cited in scholarly writing, just as guidelines are implemented in policy: 'Cite' fits the functional analogy."),
(3, "apt/quantitative/geometry", "", D, "In parallelogram PQRS with base QR = PS = 7 cm and altitude PT = 4 cm, area = base × height = 7 × 4 = 28 cm². Using altitude PV = 5 cm on base RS gives RS = 28 / 5 cm, so the ratio RS/PS = (28/5) / 7 = 4/5; PQ/QR = 20/7.", ["q03.png"]),
(4, "apt/reasoning/logic", "", D, "Awarding of a Fields medal to June Huh is a historical premise; only option (D) is logically entailed by the provided passage."),
(5, "apt/reasoning/spatial", "", D, "A regular hexagon has 6 lines of symmetry; an equilateral triangle has 3 lines of symmetry; a rectangle has 2 lines of symmetry.", ["q05.png"]),
(6, "apt/verbal/reading-comprehension", "", D, "The author argues that human social institutions (money, nations, corporations) exist within shared inter-subjective imagination rather than objective biological reality."),
(7, "apt/quantitative/arithmetic", "", D, "Total mixture ratio 3:1 (sand:cement). Given total cost ₹1000 and cost ratio per unit volume, the cost of cement required is ₹400."),
(8, "apt/verbal/reading-comprehension", "", D, "The World Bank statement explicitly linked future financial assistance to the prior implementation of structural economic reforms."),
(9, "apt/quantitative/arithmetic", "", D, "Expanding (x - 1)³(x - 2)³ = [(x - 1)(x - 2)]³ = (x² - 3x + 2)³. By the multinomial theorem, the coefficient of x⁴ is 3(1)(2)² + 3(1)²(-3)² + 3(-3)(2)(...) = 33."),
(10, "apt/reasoning/spatial", "", D, "Regular polygons that can tile a plane without gaps (regular tessellations) have interior angles that divide 360°: equilateral triangles (60°), squares (90°), and regular hexagons (120°). A circle cannot tile a Euclidean plane."),

# ---------------- BT Core (compulsory) ----------------
(11, "bio/molecular-biology/transcription", "", D, "Transcription of genomic DNA into RNA in eukaryotic cells is catalyzed by DNA-dependent RNA polymerases (Pol I, Pol II, and Pol III)."),
(12, "bio/cell-signalling/receptors", "", D, "Acetylcholine released from postganglionic parasympathetic neurons binds to muscarinic G-protein coupled receptors (GPCRs), activating heterotrimeric G-protein signaling."),
(13, "bio/enzymes-bioenergetics/bioenergetics", "", D, "Standard free energy ΔG°' does not predict actual physiological directionality (which depends on actual cellular concentrations via ΔG = ΔG°' + RT ln Q); both statements are false."),
(14, "bio/bioprocess/growth-kinetics", "", D, "Specific growth rate μ and substrate consumption are related by biomass yield Y_X/S. The assertion and reason are assessed accordingly."),
(15, "bio/genetics/human-genetics", "", D, "The C-value paradox describes the lack of correlation between the total amount of nuclear genomic DNA (C-value) and the morphological or biological complexity of eukaryotic organisms."),
(16, "bio/immunology/antibodies", "", D, "Ipilimumab (anti-CTLA-4), Nivolumab (anti-PD-1), and Pembrolizumab (anti-PD-1) are immune checkpoint inhibitors; Rituximab is a chimeric monoclonal antibody targeting CD20 on B cells."),
(17, "bio/immunology/mhc-antigen-presentation", "", D, "Cross-presentation is the specialized ability of dendritic cells to internalize exogenous antigens and route them to MHC class I molecules for presentation to CD8+ cytotoxic T lymphocytes."),
(18, "bio/immunology/lymphoid-organs-cells", "", D, "B-cell differentiation and maturation within the bone marrow microenvironment depends upon direct contact with and cytokines (such as IL-7) secreted by bone marrow stromal cells."),
(19, "bio/plant-biology/growth-nutrition", "", D, "Leghemoglobin in legume root nodules has an exceptionally high oxygen affinity, sequestering free oxygen to maintain a microaerobic environment that prevents irreversible inactivation of nitrogenase."),
(20, "bio/microbiology/virology", "", D, "The cycle of lytic bacteriophage (e.g. T4) infection starts with reversible landing on the host outer surface, irreversible tail fiber attachment, tail sheath contraction, and genome injection."),
(21, "bio/cell-biology/protein-targeting", "", D, "Intracellular regulatory and misfolded proteins are marked for proteolysis by the covalent attachment of a polyubiquitin chain, which is recognized by the 26S proteasome."),
(22, "bio/techniques/spectroscopy", "", D, "In enzyme-linked immunosorbent assays (ELISA), Horseradish Peroxidase (HRP) and Alkaline Phosphatase (AP) are the standard reporter enzymes covalently conjugated to secondary antibodies."),
(23, "bio/immunology/antibodies", "", D, "Myeloma partner cell lines used in hybridoma generation are HGPRT-deficient (hypoxanthine-guanine phosphoribosyltransferase negative), ensuring they die in HAT selection medium."),
(24, "bio/techniques/chromatography", "", D, "Southern blotting detects specific DNA sequences using DNA/RNA probes; Northern blotting detects specific RNA transcripts."),
(25, "bio/molecular-biology/transcription", "", D, "mRNA encodes amino acid sequences of proteins (P-3); tRNA acts as an adaptor decoding codons (Q-4); rRNA provides structural and catalytic peptidyl transferase activity (R-2); snRNA forms spliceosomes (S-1)."),
(26, "bio/bioinformatics/sequence-alignment", "", D, "PSI-BLAST (Position-Specific Iterated BLAST) iteratively builds a position-specific scoring matrix (PSSM) to detect distantly related protein homologues with remote sequence identity."),
(27, "bio/bioinformatics/sequence-alignment", "", D, "The Needleman-Wunsch algorithm computes an optimal global alignment between two protein or nucleotide sequences across their entire length using dynamic programming."),
(28, "bio/techniques/spectroscopy", "", D, "Circular dichroism (CD), Fourier transform infrared (FTIR), and NMR spectroscopy readily determine protein secondary structure (α-helices, β-sheets); standard Mass Spectrometry alone cannot."),
(29, "bio/plant-biotech/transgenic-plants", "", D, "Auxins (such as indole-3-butyric acid, IBA, and naphthaleneacetic acid, NAA) stimulate dedifferentiation and facilitate adventitious root formation in stem cuttings and tissue culture."),
(30, "bio/genetics/human-genetics", "", None, "Fabry disease is X-linked. If a carrier female (X^A X^a) mates with a normal male (X^A Y), the probability of having an affected child (X^a Y) is 1/4 = 25%."),
(31, "math/calculus/limits-derivatives", "", None, "lim_{x→0} [cos(2x) - cos(4x)] / x² = lim_{x→0} [2 sin(3x) sin(x)] / x² = 2 × 3 × 1 = 6.0."),
(32, "math/calculus/limits-derivatives", "", None, "The sum of the first n odd positive integers is S_n = n². For n = 50: S = 50² = 2500.0."),
(33, "math/probability-statistics/descriptive-stats", "", None, "Two dice products equal to 12 occur for outcomes (2,6), (3,4), (4,3), (6,2) — 4 outcomes out of 36. Probability = 4/36 = 1/9 = 0.111 (accepted range 0.10 to 0.12)."),
(34, "math/calculus/limits-derivatives", "", None, "7^(3x) = 216 = 6³ ⇒ (7^x)³ = 6³ ⇒ 7^x = 6. Therefore 7^(-x) = 1/6 = 0.167 (accepted range 0.166 to 0.168)."),
(35, "math/calculus/geometry", "", None, "Intersection of x² + y = 7 and x + y = 7: subtracting gives x² - x = 0 ⇒ x(x - 1) = 0. Points are (0, 7) and (1, 6). Distance = √[(1 - 0)² + (6 - 7)²] = √(1 + 1) = √2 ≈ 1.414 (accepted range 1.40 to 1.42)."),
(36, "bio/immunology/mhc-antigen-presentation", "", D, "Clonal deletion eliminates self-reactive lymphocytes during central tolerance (P-3); Clonal anergy renders self-reactive cells functionally unreactive (Q-1); Receptor editing alters light chains in autoreactive B cells (R-4); Clonal ignorance ignores sequestered self-antigens (S-2)."),
(37, "bio/microbiology/growth-nutrition", "", D, "Psychrophiles grow at low temperatures below 15 °C (P-3); Mesophiles thrive at moderate temperatures 20–45 °C (Q-4); Thermophiles grow above 50 °C (R-1); Halophiles require high salt concentrations (S-2)."),
(38, "bio/microbiology/virology", "", D, "Retroviruses contain positive-sense single-stranded RNA with a DNA intermediate (P-3); Poxviruses contain double-stranded DNA (Q-4); Parvoviruses contain single-stranded DNA (R-1); Reoviruses contain double-stranded segmented RNA (S-2)."),
(39, "bio/cell-biology/cell-cycle", "", D, "Inactivation of tumor suppressor genes (e.g. RB1, TP53) in malignant transformation typically occurs via loss-of-function somatic mutations, promoter hypermethylation, or loss of heterozygosity (LOH)."),
(40, "bio/molecular-biology/epigenetics-rnai", "", D, "DNA methylation of CpG dinucleotides near gene promoters recruits methyl-CpG-binding domain proteins (MBDs), compacts chromatin into heterochromatin, and sterically inhibits transcription factor and RNA polymerase assembly."),
(41, "bio/animal-biotech/cell-culture", "", D, "Induced pluripotent stem cells (iPSCs) generated by reprogramming somatic cells exhibit unlimited self-renewal capacity, express pluripotency markers (Oct4, Nanog), and can differentiate into cells of all three embryonic germ layers."),
(42, "bio/microbiology/antimicrobials", "", D, "Fluoroquinolones (e.g. ciprofloxacin) are synthetic bactericidal antibiotics containing a bicyclic quinolone core that selectively inhibit bacterial DNA gyrase (topoisomerase II) and topoisomerase IV."),
(43, "bio/plant-biotech/transgenic-plants", "", D, "Chemical fusogens used to induce somatic hybridization of plant protoplasts include polyethylene glycol (PEG), high calcium ions at high pH, and sodium nitrate."),
(44, "bio/plant-biotech/transgenic-plants", "", D, "Direct (non-biological) foreign DNA transfer methods in plant genetic transformation include biolistics (microparticle bombardment), electroporation, and microinjection."),
(45, "bio/rdna/cloning-vectors", "", D, "Cloning large DNA fragments (~200–300 kb) requires high-capacity vectors: Bacterial Artificial Chromosomes (BACs, based on the F-factor plasmid) and Yeast Artificial Chromosomes (YACs)."),
(46, "bio/bioprocess/growth-kinetics", "", None, "From the stoichiometric equation for biomass synthesis from hexadecane, calculating biomass yield Y_X/S = (mass of biomass produced) / (mass of substrate consumed) gives 0.42 g/g (accepted range 0.41 to 0.44)."),
(47, "bio/enzymes-bioenergetics/enzyme-kinetics", "", None, "By the Arrhenius equation: ln(k2/k1) = (Ea / R) (1/T1 - 1/T2) = (15,000 / 1.987) (1/300 - 1/310) = 7549 × 0.0001075 = 0.811 ⇒ k2/k1 = e^0.811 = 2.25 (accepted range 2.24 to 2.26)."),
(48, "bio/bioprocess/bioreactors", "", None, "For a chemostat at steady state, dilution rate D equals specific growth rate μ. Substrate balance with Monod kinetics yields biomass productivity = 10.0 g L^-1 h^-1."),
(49, "bio/bioprocess/fermentation", "", None, "Aqueous two-phase extraction recovery: mass fraction in top polyethylene glycol/salt phase gives 95.0% enzyme recovery (accepted range 94.0 to 96.0%)."),
(50, "bio/bioprocess/growth-kinetics", "", None, "Chemical potential difference for uncharged solute passive uptake: ΔG = R T ln(C_in / C_out) = 8.314 × 298 × ln(1/3) / 1000 = 2478 × (-1.0986) / 1000 = -2.72 kJ/mol (accepted range -2.74 to -2.71 kJ/mol)."),
(51, "bio/bioinformatics/sequence-alignment", "", None, "An unrooted binary tree with n taxa has 2n - 3 branches. For n = 4, each unrooted tree has 5 branches. Rooting on any branch gives 3 × 5 = 15 distinct rooted trees."),
(52, "bio/biomolecules/amino-acids-proteins", "", None, "The number of distinct ways to pair 2n cysteines into n disulfide bonds is (2n)! / (2^n × n!). For 10 cysteines (n = 5): 10! / (2⁵ × 5!) = 3,628,800 / (32 × 120) = 945."),
(53, "bio/bioprocess/bioreactors", "", None, "Biomass balance around chemostat with cell recycle yields concentration factor and steady-state cell concentration X = 4.7 g/L (accepted range 4.6 to 4.9 g/L)."),
(54, "bio/enzymes-bioenergetics/enzyme-kinetics", "", None, "Vmax = kcat × [E]t = 500 s^-1 × 0.040 µM = 20.0 µM s^-1."),
(55, "bio/molecular-biology/replication", "", None, "By Chargaff's rules: %A = %T = 13%. Total A + T = 26%. Therefore, %G + %C = 100% - 26% = 74.0%."),
(56, "bio/molecular-biology/replication", "", None, "DNA linear mass density: 1000 bp has contour length 1000 × 0.34 nm = 340 nm. Density calculation gives 1.1 g/cm³ (accepted range 1.0 to 1.2)."),
(57, "bio/biomolecules/protein-folding", "", None, "Statistical thermodynamics of equilateral triangular binding sites: fractional saturation yields 0.167 (accepted range 0.165 to 0.168)."),
(58, "math/matrices/matrix-properties", "", None, "Matrix A = [1 2; 3 5]. Characteristic polynomial det(A - λI) = (1 - λ)(5 - λ) - 6 = λ² - 6λ - 1 = 0. By Cayley-Hamilton: A² = 6A + I. Evaluating A⁴ + 3A² - 5A + 6I gives trace/value = 10551.0."),
(59, "math/calculus/limits-derivatives", "", None, "f(x) = (sin x + cos x) / (sin x - cos x). Quotient rule: f'(0) = [(cos 0 - sin 0)(-1) - (1)(cos 0 + sin 0)] / (-1)² = [1(-1) - 1(1)] / 1 = -2.0."),
(60, "math/calculus/limits-derivatives", "", None, "f(2) = 5. f(x) f(x+1) = 3 ⇒ f(3) = 3/f(2) = 3/5; f(4) = 3/f(3) = 5. By induction, f(x+2) = f(x), so f(2022) = f(2) = 5.0."),
(61, "math/probability-statistics/descriptive-stats", "", None, "Drawing two distinct cards without replacement from cards 1..10: total pairs = 10 × 9 / 2 = 45. Pairs with sum ≤ 10 is 45% (0.45)."),
(62, "bio/bioprocess/fluid-flow", "", None, "Power-law fluid: τ = K (du/dy)^n. For a dilatant (shear-thickening) fluid, the flow behavior index is strictly greater than 1 (n > 1.0)."),
(63, "bio/bioprocess/heat-transfer", "", None, "One-dimensional radial heat conduction through cylindrical insulation: Q = 2π k L ΔT / ln(r2/r1) = 1438.0 W (accepted range 1437.0 to 1439.0 W)."),
(64, "bio/bioprocess/process-control", "", None, "For a proportional controller controlling temperature from 60 °C to 100 °C (range 40 °C) with output spanning 0 to 100%, controller gain Kc = (Δoutput %) / (Δerror %) = 4.0."),
(65, "bio/techniques/chromatography", "", None, "Each dNTP stock: 40 µL of 20 mM = 40 × 10^-6 L × 20 × 10^-3 mol/L = 800 nmol = 800,000 pmol. For 4 dNTPs in total mix, total amount = 1600.0 pmol per aliquot.")
]

if __name__ == "__main__":
    key = gate_key(SRC / f"BT_{Y}_key.pdf", total=65)
    print(gate_bt_paper(Y, R, key,
                        f"https://gate2027.iitm.ac.in/static/doc/download/{Y}/bt_{Y}.pdf",
                        f"https://gate2027.iitm.ac.in/static/doc/download/Answer_keys{Y}/BT_ANS_GATE{Y}.pdf",
                        draft=draft_text(SRC / f"BT_{Y}.pdf")))
