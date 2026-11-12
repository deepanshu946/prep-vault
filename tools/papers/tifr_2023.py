"""TIFR GS 2023 Biology (JGEEBILS). Answers = bold option in official PDF; numbering restarts per section.
Q1 was removed by TIFR ('This question has not been taken into account for the purpose of evaluation').
The official Chemistry section had 14 questions (Q37 duplicate of enzyme curve on p16/p17)."""
import re, subprocess, sys
from pathlib import Path
import xml.etree.ElementTree as ET

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from paperlib import tifr_paper

D = "D"
SECTIONS_2023 = [
    ("A", "General", 1, 15),
    ("B", "Physics", 16, 30),
    ("C", "Chemistry", 31, 44),
    ("D", "Biology", 45, 59),
]

KEY = (
    "-DBDACBCABCBDCC"  # General: Q1-Q15 (Q1 dropped by TIFR)
    "BBBCDABADBBAADA"  # Physics: Q16-Q30
    "ADBBABACAABCBD"   # Chemistry: Q31-Q44
    "DCDBCADCBDCCADD"  # Biology: Q45-Q59
)


def build_draft():
    pdf = Path(__file__).resolve().parents[2] / "sources/papers/tifr_GS2023_bio.pdf"
    xml_data = subprocess.run(["pdftohtml", "-xml", "-stdout", str(pdf)], capture_output=True, text=True, check=True).stdout
    root = ET.fromstring(xml_data)

    pages = root.findall("page")
    qs = []
    cur_stem = []
    cur_opts = []
    cur_opt = []
    prev_top = None
    prev_p = None
    state = "stem"
    cur_sec = "General"

    for p in pages:
        p_num = int(p.attrib["number"])
        for t in p.findall("text"):
            txt = "".join(t.itertext()).strip()
            if not txt or "GS2023 - Biology" in txt or txt in ("fi",):
                continue
            m_sec = re.search(r"^(GENERAL QUESTIONS:|PHYSICS|CHEMISTRY|BIOLOGY)$", txt)
            if m_sec:
                if cur_stem or cur_opts:
                    if cur_opt:
                        cur_opts.append(" ".join(cur_opt))
                        cur_opt = []
                    qs.append({"sec": cur_sec, "stem": " ".join(cur_stem), "options": cur_opts})
                    cur_stem, cur_opts = [], []
                    state = "stem"
                    prev_top, prev_p = None, None
                cur_sec = m_sec.group(1)
                continue
            top = int(t.attrib["top"])
            left = int(t.attrib["left"])

            # Handle Iodoform question (Q33) which has structure options on page 14
            if txt.startswith("Among the following, the one that gives a positive Iodoform"):
                if cur_stem or cur_opts:
                    if cur_opt:
                        cur_opts.append(" ".join(cur_opt))
                        cur_opt = []
                    qs.append({"sec": cur_sec, "stem": " ".join(cur_stem), "options": cur_opts})
                cur_stem = [txt]
                cur_opts = ["(A)", "(B)", "(C)", "(D)"]
                cur_opt = []
                qs.append({"sec": cur_sec, "stem": " ".join(cur_stem), "options": cur_opts})
                cur_stem, cur_opts = [], []
                state = "stem"
                prev_top, prev_p = None, None
                continue

            if txt.startswith("Correct Answer is B"):
                continue

            if left == 139:
                state = "opts"
                is_wrap = prev_p == p_num and prev_top is not None and 0 < top - prev_top < 32 and len(cur_opts) < 4
                if is_wrap and cur_opt:
                    cur_opt.append(txt)
                else:
                    if cur_opt:
                        cur_opts.append(" ".join(cur_opt))
                        cur_opt = []
                    cur_opt.append(txt)
                prev_top, prev_p = top, p_num
            elif state == "opts":
                if left < 100:
                    if cur_opt:
                        cur_opts.append(" ".join(cur_opt))
                        cur_opt = []
                    qs.append({"sec": cur_sec, "stem": " ".join(cur_stem), "options": cur_opts})
                    cur_stem, cur_opts = [txt], []
                    state = "stem"
                    prev_top, prev_p = None, None
                else:
                    cur_opt.append(txt)
            else:
                cur_stem.append(txt)

    if cur_stem or cur_opts:
        if cur_opt:
            cur_opts.append(" ".join(cur_opt))
        qs.append({"sec": cur_sec, "stem": " ".join(cur_stem), "options": cur_opts})

    draft = {}
    for i, q in enumerate(qs, 1):
        draft[i] = {"stem": q["stem"], "options": q["options"]}
    return draft


R = [
    # ---------------- Section A: General (Q1 - Q15) ----------------
    (1, "math/probability-statistics/probability",
     "In a population of a remote Pacific island, the frequency of people with green eyes is 3%. In that same population, the frequency of people having dimples is 0.5%. Assuming independent assortment, what is the expected number of people who will have both dimples and green eyes, given that the population of the island is 3400 individuals?",
     D, "Expected number = 3400 × 0.03 × 0.005 = 0.51. The printed options (51, 102, 119, 150) were off by a factor of 100; TIFR officially dropped this question from evaluation.", [], {"dropped": True}),
    (2, "math/probability-statistics/descriptive-stats", "", D,
     "In a right-skewed distribution with a long right tail, extreme high values pull the mean rightward the most, followed by the median, while the mode stays at the distribution peak: mode < median < mean."),
    (3, "phy/mechanics/oscillations-waves", "", D,
     "The echo round-trip travel time is 10 ms = 0.01 s. One-way distance to the object d = (v × t) / 2 = (340 m/s × 0.01 s) / 2 = 1.7 m."),
    (4, "apt/quantitative/arithmetic", "", D,
     "In a single-elimination tournament of 128 players: Round 1 (128 → 64), Round 2 (64 → 32), Round 3 (32 → 16), Round 4 (16 → 8, quarter-finals), Round 5 (8 → 4, semi-finals). A player must win 5 matches to reach the semi-finals."),
    (5, "bio/animal-physiology/energetics", "", D,
     "Kleiber's law states metabolic rate scales as M^(3/4). With a mass ratio of 80: 80^(3/4) ≈ (81)^(3/4) = (3^4)^(3/4) = 3^3 = 27 times the energy of the mouse."),
    (6, "math/algebra/equations", "Where would the graph of $y = x^2$ and $y = x^3$ intersect?", D,
     "$x^2 = x^3 \\implies x^2(x - 1) = 0 \\implies x = 0$ or $x = 1$. The curves intersect at (0, 0) and (1, 1)."),
    (7, "math/algebra/pnc-binomial", "", D,
     "Selecting and hanging 2 distinct paintings on 2 designated wall hooks from 8 paintings: P(8, 2) = 8 × 7 = 56 different arrangements."),
    (8, "math/probability-statistics/descriptive-stats", "", D,
     "Adding a constant c = 5 to every sample observation shifts the mean by +5, but leaves deviations from the mean unchanged; thus the standard deviation remains identical."),
    (9, "bio/ecology/pollution-climate", "", D,
     "Electric vehicles operate with zero tailpipe emissions, eliminating local vehicular air pollutants (CO, NOx, particulates)."),
    (10, "math/geometry/mensuration",
     "A large sealed drum with a radius of 1 m and a height of 20 m, needs to be painted all over. Assuming 1 litre of paint covers 6 square meters, how many litres of paint will be required to paint the drum?",
     D, "Total surface area of a closed cylinder A = 2πr² + 2πrh = 2π(1)² + 2π(1)(20) = 42π ≈ 131.95 m². Litres of paint required = 131.95 / 6 ≈ 21.99 ≈ 22 litres.", ["q10.png"]),
    (11, "apt/quantitative/arithmetic", "", D,
     "Total profit is 16,000 and Badima's share is 1,600 (10%). Let Badima invest for m months: Badima's capital-months = 1500m. Total capital-months = 3000 × 12 + 2000 × 9 + 1500m = 54000 + 1500m. Then 1500m / (54000 + 1500m) = 0.10 ⇒ 1500m = 5400 + 150m ⇒ 1350m = 5400 ⇒ m = 4 months."),
    (12, "bio/animal-physiology/nervous", "", D,
     "In darkness, the pupillary sphincter muscle relaxes and radial dilator contracts to dilate the pupil into a wide circle, maximizing light capture onto the retina."),
    (13, "apt/quantitative/arithmetic", "", D,
     "Arctic tern journey is ~20,000 km. At 40 km/h: 20,000 / (40 × 24) ≈ 20.8 flight days, translating to ~45 days with stopovers (~65% in a month). Usain Bolt's record pace (100 m in 9.58 s = 37.58 km/h) requires ~22.2 non-stop days, or ~50 days factored similarly. All three statements are correct."),
    (14, "bio/ecology/plant-animal-interactions", "", D,
     "To prove that day vs. night covering specifically controls pollination by day-flying sunbirds vs. nocturnal hawkmoths, the required reciprocal test is covering red flowers during the day and white flowers during the night."),
    (15, "apt/reasoning/logic", "", D,
     "The data shows a statistically significant correlation between Toxoplasma seroprevalence and traffic accidents. Correlation does not demonstrate direct causality (I is invalid; II is false; III is correct).", ["q15.png"]),

    # ---------------- Section B: Physics (Q16 - Q30) ----------------
    (16, "phy/mechanics/oscillations-waves",
     "The diagram below represents a periodic wave. Which point on the wave is 90° out of phase with point P?",
     D, "One complete wavelength λ represents a 360° phase difference. A 90° phase shift corresponds to a quarter-wavelength (λ/4). Moving λ/4 from crest P along the wave reaches zero-crossing point B.", ["q16.png"]),
    (17, "phy/electromagnetism/electrostatics", "", D,
     "Capacitance C = εA/d. With higher surface area, C1 > C2. In series, both capacitors carry equal charge Q. Since V = Q/C, the smaller capacitor C2 develops a higher voltage drop."),
    (18, "math/calculus/functions",
     "Which of the following equations best represents the graph shown below?",
     D, "The curve is strictly increasing, concave upward, passes through (0, 1), and approaches 0 as x → −∞: characteristic of the exponential function Y = e^x.", ["q18.png"]),
    (19, "phy/electromagnetism/current",
     "What is the value of the current I given below?",
     D, "Applying nodal analysis to the unbalanced bridge circuit with 6 V supply yields a bridge branch current I = 0.02 A through the 50 Ω resistor.", ["q19.png"]),
    (20, "phy/mechanics/oscillations-waves", "", D,
     "The decibel (dB) is a logarithmic unit quantifying sound intensity or acoustic pressure level, measuring the physical amplitude of sound relative to standard threshold reference."),
    (21, "phy/mechanics/solids-fluids", "", D,
     "When the bullet's density matches water exactly, gravitational weight is balanced by buoyant force (F_b = mg). Hydrodynamic drag decelerates the bullet until its downward velocity reaches zero, bringing it to rest at an intermediate depth."),
    (22, "chem/thermodynamics/second-law", "", D,
     "Gibbs free energy change ΔG = ΔH − TΔS. For P: ΔH < 0 and ΔS > 0 ensures ΔG < 0 at all temperatures (always spontaneous). For Q: ΔH > 0 and ΔS > 0 gives ΔG < 0 only when TΔS > ΔH, i.e., at high temperatures."),
    (23, "phy/modern-physics/astrophysics", "", D,
     "Spectral emission and absorption lines from distant galaxies are Doppler-shifted towards lower frequencies / longer wavelengths (red shifted), indicating universal cosmic expansion."),
    (24, "phy/mechanics/solids-fluids", "", D,
     "Tire heating, internal air expansion, centrifugal radial stretching at high rotational speed, and reduced vehicle weight all expand tire diameter; rubber fatigue and structural degradation decrease stiffness, making it the least important contributory factor."),
    (25, "math/probability-statistics/descriptive-stats", "", D,
     "Sphere volume V = (4/3)πr³. Because the cubic function f(r) = r³ is strictly convex for r > 0, Jensen's inequality guarantees that the arithmetic mean of cubes of uniformly spaced radii exceeds the cube of the median radius: Mean > Median."),
    (26, "phy/mechanics/kinematics", "", D,
     "Under free fall from rest through height h = 30 m without air resistance: v = √(2gh) = √(2 × 9.8 m/s² × 30 m) = √588 ≈ 24.25 m/s."),
    (27, "bio/cell-biology/membranes-transport", "", D,
     "Adding 100 mM NaCl creates a hypertonic extracellular environment. Water exits the cell by osmosis down its chemical potential gradient, while osmotic pressure is directed inward."),
    (28, "bio/cell-biology/membranes-transport", "", D,
     "The microscopic translational diffusion coefficient D = k_B T / (6πηr) (Stokes–Einstein relation) depends solely on temperature, solvent viscosity, and molecular hydrodynamic radius, remaining identical regardless of macroscopic stirring."),
    (29, "phy/mechanics/rotation", "", D,
     "Dropping vertically converts all gravitational potential energy into translational kinetic energy (½mv²). Rolling down the hill without slipping partitions potential energy between translational kinetic energy and rotational kinetic energy of the wheels (½Iω²), resulting in a lower final linear speed."),
    (30, "math/linear-algebra/eigenvalues",
     "The Pauli spin matrices are defined as $\\sigma_x = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}, \\sigma_y = \\begin{pmatrix} 0 & -i \\\\ i & 0 \\end{pmatrix}, \\sigma_z = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$. Which of these matrices has an eigenvector $[1, -1]^T$?",
     D, "Multiplying $\\sigma_x$ by $[1, -1]^T$: $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 1 \\end{pmatrix} = -1 \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$. Thus $[1, -1]^T$ is an eigenvector of $\\sigma_x$ with eigenvalue −1."),

    # ---------------- Section C: Chemistry (Q31 - Q44) ----------------
    (31, "chem/bonding/vsepr-hybridization", "", D,
     "The resonance contributors of nitrous oxide are :N≡N⁺–O⁻ ↔ ⁻N=N⁺=O. In both forms, the central N forms two σ bonds with no lone pairs (sp hybridization), and the terminal N forms one σ bond with one lone pair (sp hybridization): both nitrogen atoms are sp hybridized."),
    (32, "chem/redox/oxidation-number",
     "Which statement is true for the following chemical reactions? $\\text{CuCO}_3 + \\text{heat} \\to \\text{CuO} + \\text{CO}_2$; $\\text{CuO} + \\text{SnO} \\to \\text{Cu} + \\text{SnO}_2$",
     D, "In $\\text{CuO} + \\text{SnO} \\to \\text{Cu} + \\text{SnO}_2$: tin increases its oxidation state from +2 in SnO to +4 in SnO₂ (oxidation), while copper decreases from +2 in CuO to 0 in metallic Cu (reduction)."),
    (33, "chem/organic-compounds/carbonyls-acids",
     "Among the following, the one that gives a positive Iodoform test upon reaction with $I_2$ and $NaOH$ is:",
     ["(A)", "(B)", "(C)", "(D)"],
     "The iodoform test gives a yellow precipitate of $CHI_3$ with compounds containing a methyl carbonyl group ($CH_3-C=O$) or a secondary methyl carbinol group ($CH_3-CH(OH)-$). Structure B possesses the required acetyl group.", ["q33.png"]),
    (34, "chem/equilibrium/le-chatelier",
     "Dinitrogen tetroxide ($N_2O_4$) breaks down into nitrogen dioxide ($NO_2$). If the reaction is reversible and endothermic, which condition will give the largest yield of $NO_2$?",
     D, "$N_2O_4(g) \\rightleftharpoons 2NO_2(g)$ with $\\Delta H > 0$. By Le Chatelier's principle, an endothermic forward reaction is favoured by high temperature, and the production of more moles of gas (2 moles from 1 mole) is favoured by low pressure."),
    (35, "bio/biomolecules/protein-folding", "", D,
     "At physiological temperature (37 °C), the ambient temperature exceeds the protein's thermal melting denaturation midpoint (Tm = 33 °C). The protein undergoes thermal denaturation and exists predominantly in an unfolded, disordered conformation."),
    (36, "chem/equilibrium/concentration", "", D,
     "Mass = volume × concentration = 20 µL × 10 mg/mL = 0.2 mg for both proteins. Moles of A = 0.2 mg / 10 kDa; moles of B = 0.2 mg / 20 kDa. The molar ratio A : B = (0.2/10) : (0.2/20) = 2 : 1."),
    (37, "bio/enzymes-bioenergetics/enzyme-kinetics", "", D,
     "In Michaelis–Menten enzyme kinetics, plotting initial reaction velocity v against substrate concentration [S] yields a rectangular hyperbolic curve approaching Vmax asymptotically."),
    (38, "chem/equilibrium/acids-bases", "", D,
     "Phosphoric acid has pKa values of 2.14, 6.86, and 12.4. At pH 3.2 (between pKa₁ and pKa₂), the first proton has dissociated while the second remains mostly bound, so the monovalent dihydrogen phosphate anion ($H_2PO_4^-$) predominates."),
    (39, "bio/molecular-biology/transcription", "", D,
     "An 11 kDa polypeptide comprises 11,000 / 110 = 100 amino acids. The open reading frame (ORF) consists of 100 amino acid codons plus 1 termination codon = 101 codons = 303 nucleotides. Mass = 303 nt × 330 Da/nt = 99,990 Daltons."),
    (40, "bio/enzymes-bioenergetics/enzyme-kinetics", "", D,
     "Plotting initial velocity of enzyme activity against substrate concentration yields a rectangular hyperbolic curve (duplicate in official paper)."),
    (41, "chem/photochemistry/spectroscopy-basics", "", D,
     "Pure rotational microwave absorption requires a permanent molecular electric dipole moment (μ ≠ 0). The set HCl, CH₃Cl, CH₂Cl₂, and H₂O consists exclusively of polar molecules with permanent dipole moments."),
    (42, "bio/enzymes-bioenergetics/enzyme-catalysis", "", D,
     "Active-site histidine imidazole residues commonly function in catalytic proton transfer or radical stabilization; the official answer key indicates free radical-catalysed."),
    (43, "bio/biomolecules/carbohydrates", "", D,
     "In branched glucans such as amylopectin, regardless of the number of α(1→6) branch points, the polymer possesses only one reducing end containing a free hemiacetal -OH group."),
    (44, "bio/enzymes-bioenergetics/enzyme-kinetics", "", D,
     "Operating at intracellular substrate concentration near Km ([S] ≈ Km) places the enzyme at ~50% Vmax, the steepest region of the Michaelis–Menten response curve, providing maximum sensitivity to regulate flux in response to physiological changes in substrate availability."),

    # ---------------- Section D: Biology (Q45 - Q59) ----------------
    (45, "bio/genetics/mendelian", "", D,
     "Carrier parents have genotype Aa × Aa, producing 1/4 AA, 2/4 Aa, 1/4 aa. Given that the son is phenotypically normal (not aa), the conditional probability that he is a heterozygous carrier is P(Aa | normal) = (2/4) / (3/4) = 2/3."),
    (46, "bio/techniques/spectroscopy", "", D,
     "Tandem mass spectrometry (MS/MS) measures mass-to-charge ratios of intact peptide ions and their collision-induced fragments, uniquely mapping post-translational modifications (e.g., +80 Da for phosphorylation, +14 Da for methylation) to specific amino acid residues."),
    (47, "bio/biomolecules/amino-acids-proteins", "", D,
     "Surface exposure in aqueous solvent correlates with side chain hydrophilicity: charged aspartic acid > polar uncharged threonine > aliphatic non-polar leucine > hydrophobic aromatic phenylalanine."),
    (48, "bio/animal-physiology/nervous", "", D,
     "During repolarization, voltage-gated K+ channels open, allowing rapid potassium efflux out of the cell to restore negative resting membrane potential, with subsequent Na+/K+ pump activity restoring baseline gradients."),
    (49, "bio/biomolecules/amino-acids-proteins", "", D,
     "There are 5 standard amino acids with charged side chains at physiological pH (Lys, Arg, His, Asp, Glu). For a peptide with 3 variable positions 'x', the total number of distinct sequences is 5³ = 125."),
    (50, "bio/molecular-biology/nucleic-acids", "", D,
     "In double-stranded DNA, Chargaff's rules dictate %G = %C = 18%. The remaining bases are %A + %T = 100% − 36% = 64%, so %A = %T = 32%. Therefore A, G, and T percentages are 32%, 18%, 32%."),
    (51, "bio/ecology/ecosystems", "", D,
     "Warm year-round temperatures and high precipitation in tropical biomes promote high photosynthetic rates, extended growing seasons, and maximum net primary productivity (NPP)."),
    (52, "bio/cell-biology/cell-cycle",
     "The stages of the cell cycle for a cultured mammalian cell line require the following periods of time: G1 = 8 hr, S = 5 hr, G2 = 1 hr, M = 1 hr. An asynchronous culture of these cells is exposed to radioactive thymidine for five minutes and then allowed to continue to grow in nonradioactive medium. The figure below shows the results. If the length of G2 were increased by one hour, which of the following statements would be true regarding the slope of the line from the first appearance of labelled mitotic cells until all cells are labelled?",
     D, "Lengthening G2 delays the arrival of labelled cells at mitosis (shifting the curve to the right by 1 hour), but the slope depends on the rate at which cells traverse mitosis (M = 1 hr), which remains unchanged: the slope stays the same.", ["q52.png"]),
    (53, "bio/genetics/mendelian", "", D,
     "Human males possess a single X chromosome (hemizygous, XY). Lacking a second homologous X chromosome to mask mutant alleles, males express X-linked recessive disorders whenever they inherit the mutant allele."),
    (54, "bio/evolution/phylogenetics",
     "Which of the following statement is correct, given this phylogeny of four species?",
     D, "Taxa B, C, and D form a monophyletic clade sharing an exclusive common ancestral node after diverging from lineage A, demonstrating that B, C, and D share a common ancestor.", ["q54.png"]),
    (55, "bio/genetics/linkage-mapping",
     "A trihybrid test cross (order of loci unknown) produced progeny classes as follows: 35 AbC/abc, 37 aBc/abc, 8 ABc/abc, 10 abC/abc, 3 ABC/abc, 5 abc/abc, 1 Abc/abc, 1 aBC/abc. The gene order is",
     D, "The most frequent progeny are parental non-crossovers: AbC (35) and aBc (37). The rarest progeny are double crossovers (DCO): Abc (1) and aBC (1). Comparing DCO to parental reveals that only allele B has swapped relative to A and C, placing gene B in the middle: gene order BCA (or ACB)."),
    (56, "bio/molecular-biology/genetic-code", "", D,
     "For an organism using N distinct nucleotide bases with codon length k, the number of possible codons is N^k. With 3 bases and quartet codons (k = 4), 3⁴ = 81 distinct codons can encode 75 unique amino acids."),
    (57, "bio/evolution/comparative-anatomy", "", D,
     "A sagittal crest is a sagittal ridge of bone along the dorsal midline of the skull that provides an expanded attachment surface for the temporalis muscle, indicating powerful jaw bite forces."),
    (58, "bio/microbiology/microbial-genetics", "", D,
     "Bacteria divide once every 20 minutes (3 generations per hour). After 500 minutes (25 generations), exponential expansion generates enough replication cycles to ensure that both cultures accumulate at least one mutant bacterium with high statistical probability."),
    (59, "bio/animal-physiology/energetics",
     "Scientists measured the resting metabolic rate (RMR) of males and females from 12 different insect species. Given the results shown in the figure, which statement is correct? Circles with a cross inside indicate species that feed on plants.",
     D, "Across nearly all examined insect species, data points lie below the 1:1 parity line (where male RMR equals female RMR), indicating that males generally have higher resting metabolic rates than females.", ["q59.png"]),
]

if __name__ == "__main__":
    draft = build_draft()
    print(tifr_paper(2023, R, KEY, "https://www.tifr.res.in/academics/docs/past_QP/GS2023_QP_Bio_JGEEBILS.pdf",
                     sections=SECTIONS_2023, restart=True, draft=draft,
                     notes="Q1 was removed by TIFR (not evaluated). The official Chemistry section contained 14 questions."))
