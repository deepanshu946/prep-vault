"""TIFR GS 2014 Biology (JGEEBILS). Answers = green tick stamps in the official PDF.
Paper has 60 questions: General (1-15), Physics (16-30), Chemistry (31-45), Biology (46-60)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from paperlib import tifr_paper

D = "D"

KEY = (
    "CCBBABCCCCCCAAA"  # General: Q1-Q15
    "ACBACACCCCBCBBB"  # Physics: Q16-Q30
    "BCACAADBAAABAAB"  # Chemistry: Q31-Q45
    "ABADCDCCDABAADB"  # Biology: Q46-Q60
)

R = [
    # General (Q1 - Q15)
    (1, "bio/animal-physiology/nervous", "", D,
     "The auditory system (hearing) possesses the finest temporal and frequency resolution, discriminating frequency differences of less than 0.2% across a wide bandwidth (20 Hz–20 kHz) via basilar membrane tonotopy and hair-cell mechanotransduction."),

    (2, "phy/modern-physics/atoms-nuclei", "", D,
     "The Sun generates energy primarily through the proton–proton chain nuclear fusion reaction, converting hydrogen nuclei into helium nuclei with release of energy ($\Delta m c^2$)."),

    (3, "math/algebra/sequences", "", D,
     "The sum of integers from 1 to $N$ is $N(N + 1)/2$. For $N = 10^6$: $10^6 \times 1,000,001 / 2 = 500,000,500,000$."),

    (4, "apt/reasoning/spatial", "", D,
     "A is next to B, C is next to D, and D is not next to A. The only arrangement satisfying these adjacencies on the wall is B sitting next to C: the sequence from left to right is A - B - C - D (or D - C - B - A)."),

    (5, "phy/mechanics/oscillations-waves", "", D,
     "Acoustic feedback occurs when sound from the loudspeaker enters the microphone in positive feedback. Moving the speaker away from the microphone increases path loss and breaks the acoustic feedback loop while allowing the speaker to remain audible."),

    (6, "bio/animal-physiology/circulatory", "", D,
     "In adult Drosophila melanogaster (~2 mg body weight), hemolymph (blood) volume constitutes approximately 5–10% of body mass, which corresponds to roughly 0.1–0.2 µL (the closest option is 0.2 microlitre)."),

    (7, "math/trig-geometry/mensuration", "", D,
     "Volume of cylinder = $\pi r^2 h = \pi (0.5)^2 (1) = \pi/4 \approx 0.785\text{ m}^3 = 785$ litres. Volume of sphere = $(4/3)\pi r^3 = (4/3)\pi (0.5)^3 = \pi/6 \approx 0.524\text{ m}^3 = 524$ litres. Water needed to fill the remaining space = $785 - 524 \approx 261$ litres (closest option is 260 litres)."),

    (8, "apt/reasoning/logic", "", D,
     "Local noon (when the Sun reaches its highest point) determines the local meridian, and the Sun's altitude at noon along with star positions gives latitude and North/South directions. However, determining longitude requires an accurate time reference (clock) comparing local solar time to Greenwich Mean Time."),

    (9, "phy/optics/wave", "", D,
     "Each pixel in a standard colour display contains red, green, and blue sub-pixels (the three primary additive colours of human vision)."),

    (10, "math/trig-geometry/mensuration", "", D,
     "For points A, B, C to form a non-degenerate triangle, the triangle inequality must hold: $a + b > c$. If two sides decrease from 6 cm at 0.1 cm/sec each while the third remains 6 cm, their sum becomes $2(6 - 0.1t)$. The triangle degenerates when $2(6 - 0.1t) = 6 \implies 12 - 0.2t = 6 \implies 0.2t = 6 \implies t = 30$ seconds."),

    (11, "math/trig-geometry/mensuration", "", D,
     "Both shapes have base radius $R$. Volume of hemisphere = $\\frac{2}{3}\\pi R^3$. Volume of cone = $\\frac{1}{3}\\pi R^2 h = \\frac{2}{3}\\pi R^3 \\implies h = 2R$. Surface area of hemisphere (excluding base) = $2\\pi R^2$. Curved surface area of cone = $\\pi R l = \\pi R \\sqrt{R^2 + h^2} = \\pi R \\sqrt{R^2 + 4R^2} = \\sqrt{5}\\pi R^2 \\approx 2.24\\pi R^2$. Since $2.24 > 2$, the cone has greater surface area."),

    (12, "math/calculus/limits",
     "The function Y = X * (1 – X) is best represented by:",
     ["(a)", "(b)", "(c)", "(d)"],
     "$Y = X(1 - X) = -X^2 + X$ is a concave-down (downward-opening) parabola with roots at $X = 0$ and $X = 1$, reaching its maximum value of $Y = 0.25$ at $X = 0.5$ (represented by Curve c).",
     ["q12.png"]),

    (13, "math/algebra/equations",
     "$(80 \\times 0.40)^3 (40 \\times 1.6)^2 / (128)^4 = (2)^x$. What is the value of $x$?",
     ["-1", "-2", "1", "2"],
     "$80 \\times 0.40 = 32 = 2^5 \\implies (2^5)^3 = 2^{15}$. $40 \\times 1.6 = 64 = 2^6 \\implies (2^6)^2 = 2^{12}$. Numerator $= 2^{15} \\times 2^{12} = 2^{27}$. Denominator $= (128)^4 = (2^7)^4 = 2^{28}$. Fraction $= 2^{27}/2^{28} = 2^{-1} \\implies x = -1$."),

    (14, "math/probability-statistics/distributions", "", D,
     "In a Gaussian distribution, the probability that an individual's height is more than one standard deviation below the mean is $P(Z < -1) \\approx 0.1587 \\approx 1/6$. For three randomly chosen independent males, the probability that all three are shorter than this threshold is $(1/6)^3 = 1/216$."),

    (15, "bio/ecology/population-ecology", "", D,
     "Lincoln–Petersen mark-recapture index: $N = (M \\times C) / R$, where marked $M = 50$, total captured in sample $C = 50$, and recaptured marked fish $R = 10$. Total fish population $N = (50 \\times 50) / 10 = 250$."),

    # Physics (Q16 - Q30)
    (16, "phy/mechanics/solids-fluids", "", D,
     "When the tank is filled, the block experiences an upward buoyant force equal to the weight of the displaced liquid ($F_b = V \\rho g$). By Newton's third law, the block exerts an equal downward reaction force on the liquid, increasing the normal force exerted by the tank floor on the table by $F_b$."),

    (17, "phy/electromagnetism/current", "", D,
     "Both feet of a bird rest on the same conductor with negligible distance between them, resulting in an imperceptible potential difference across the bird's body. Without a complete circuit or potential difference to ground or another phase, negligible current flows through the bird."),

    (18, "phy/electromagnetism/current", "", D,
     "Resistance $R = V^2 / P = (250)^2 / 100 = 62500 / 100 = 625\ \\Omega$. Rated current $I = P/V = 100 / 250 = 0.4$ A."),

    (19, "phy/thermal/thermal-properties", "", D,
     "Brass is a metal with a much higher thermal conductivity than wood ($k_{\\text{brass}} \\approx 110\\text{ W/m}\\cdot\\text{K}$ vs $k_{\\text{wood}} \\approx 0.15\\text{ W/m}\\cdot\\text{K}$). When touched at a temperature lower than skin temperature (~37 °C), brass conducts heat away from the hand much faster, making it feel colder."),

    (20, "phy/thermal/thermodynamics", "", D,
     "The gravitational potential energy ($mgh$) of the falling water is converted to kinetic energy, which upon impact is dissipated through viscous friction and turbulence, ultimately transforming into thermal energy (heat) of the water and floor."),

    (21, "phy/modern-physics/semiconductors",
     "The temperature variation of resistivity of three materials A, B and C are shown below. Which of the following statements that follow are true?",
     ["A and B are semiconductors and C is a metal",
      "A is a semiconductor, B is a metal and C is an insulator",
      "A and B are metals and C is a semiconductor",
      "A, B and C all are metals"],
     "Materials A and B show negative temperature coefficients of resistivity ($d\\rho/dT < 0$), characteristic of semiconductors where thermal excitation increases carrier concentration. Material C exhibits positive temperature coefficient ($d\\rho/dT > 0$), characteristic of metallic conductors where lattice vibrations increase carrier scattering.",
     ["q21.png"]),

    (22, "phy/optics/geometrical", "", D,
     "Apparent depth $d' = d / n \\implies 15 = 20 / n \\implies n = 20/15 = 4/3 \\approx 1.33$."),

    (23, "phy/mechanics/work-energy", "", D,
     "By the work-energy theorem: Work done = Gain in kinetic energy + Heat dissipated $\\implies 500\\text{ J} = \\frac{1}{2}mv^2 + 375\\text{ J} \\implies \\frac{1}{2}(10)v^2 = 125\\text{ J} \\implies 5v^2 = 125 \\implies v^2 = 25 \\implies v = 5$ m/s."),

    (24, "phy/electromagnetism/current", "", D,
     "When stretched to double its original length ($L' = 2L$), the volume $V = A L$ remains constant, so the cross-sectional area halves ($A' = A/2$). The new resistance is $R' = \\rho L' / A' = \\rho (2L) / (A/2) = 4 (\\rho L / A) = 4R$."),

    (25, "phy/mechanics/solids-fluids", "", D,
     "Floating ice in fresh water displaces a volume of water equal to its mass ($V_{\\text{disp}} = M/\\rho_{\\text{water}}$). If the lake water was saline (denser, $\\rho_{\\text{saline}} > \\rho_{\\text{fresh}}$), the ice displaced a smaller volume of water than its melted freshwater volume ($M/\\rho_{\\text{fresh}} > M/\\rho_{\\text{saline}}$), causing the water level to rise upon melting."),

    (26, "phy/electromagnetism/magnetism", "", D,
     "By the Lorentz force equation $\\vec{F} = I(\\vec{L} \\times \\vec{B})$: current flows along the wall from left to right ($\hat{i}$), and magnetic field is directed vertically upwards ($\hat{j}$). The magnetic force is $\hat{i} \\times \hat{j} = \hat{k}$ (pointing perpendicularly outward from the wall)."),

    (27, "phy/thermal/kinetic-theory", "", D,
     "Average kinetic energy per molecule is $\\frac{3}{2} k_B T$, which depends strictly on absolute temperature and is identical for both gases at thermal equilibrium. However, helium has a much smaller molar mass ($M = 4\\text{ g/mol}$) than oxygen ($M = 32\\text{ g/mol}$), so its root-mean-square velocity $v_{\\text{rms}} = \\sqrt{3RT/M}$ is $\\sqrt{32/4} = \\sqrt{8}$ times greater than that of oxygen."),

    (28, "phy/electromagnetism/current", "", D,
     "Resistance of bar per unit length: $R/L = \\rho / A = (1.7 \\times 10^{-8}) / (25 \\times 10^{-6}) = 6.8 \\times 10^{-4}\\ \\Omega/\\text{m}$. Power dissipated per unit length: $P/L = I^2 (R/L) = (100)^2 \\times 6.8 \\times 10^{-4} = 6.8\\text{ W/m}$. Mass per unit length: $m/L = \\rho_{\\text{density}} A = (8900) \\times (25 \\times 10^{-6}) = 0.2225\\text{ kg/m}$. Rate of temperature rise: $dT/dt = (P/L) / ((m/L) c) = 6.8 / (0.2225 \\times 385) \\approx 0.079\\text{ °C/s}$."),

    (29, "phy/mechanics/units", "", D,
     "Planck's constant has units of $\\text{J}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$, which matches the dimensions of angular momentum ($L = m v r = \\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}\\cdot\\text{m} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$)."),

    (30, "phy/mechanics/rotation", "", D,
     "A general rigid body in three-dimensional space has 6 degrees of freedom (3 translational coordinates for the center of mass, and 3 rotational Euler angles for orientation)."),

    # Chemistry (Q31 - Q45)
    (31, "chem/equilibrium/concentration", "", D,
     "A $10^3$-fold dilution in a single step (10 µL into 10 mL) has high pipetting error. A two-step serial dilution (e.g. 1 mL of 1 M into 31.6 mL or serial 1:31.6 steps) minimizes volumetric pipetting error while conserving solvent."),

    (32, "chem/bonding/ionic-covalent", "", D,
     "In polar covalent bonds, unequal sharing of the bonding electron pair arises from an electronegativity difference between the two bonded atoms, creating a dipole moment, whereas non-polar covalent bonds share electrons symmetrically between atoms of similar electronegativity."),

    (33, "chem/organic-compounds/hydrocarbons", "", D,
     "Anthracite is the highest rank of coal formed at the culmination of the coalification process, exhibiting the highest carbon content (>90%), lowest volatile matter, and highest energy density."),

    (34, "chem/kinetics/rate-laws", "", D,
     "For a second-order reaction, rate $= k[A]^2 \\implies k = \\text{rate}/[A]^2 = (\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}) / (\\text{mol}\\cdot\\text{L}^{-1})^2 = \\text{L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$."),

    (35, "chem/thermodynamics/first-law", "", D,
     "Internal energy $U$ and enthalpy $H$ are state functions: their changes depend solely on initial and final states of the thermodynamic system and are independent of the path taken."),

    (36, "chem/states-of-matter/gas-laws", "", D,
     "By Avogadro's law, volume at equal temperature and pressure is proportional to the number of moles ($V \\propto n = m/M$). For equal mass $m$: $V_{O2} / V_{N2} = (m/32) / (m/28) = 28/32 = 7/8$."),

    (37, "chem/organic-compounds/hydrocarbons", "", D,
     "A monocyclic alkane (single-ring cycloalkane) possesses one degree of unsaturation (ring), giving the general molecular formula $C_n H_{2n}$ (identical to alkenes)."),

    (38, "chem/bonding/intermolecular", "", D,
     "Each water molecule can participate in a maximum of 4 hydrogen bonds: 2 as a hydrogen-bond donor (via its two O–H bonds) and 2 as a hydrogen-bond acceptor (via the two lone pairs on oxygen), forming a tetrahedral lattice in ice."),

    (39, "chem/bonding/ionic-covalent", "", D,
     "Ammonium chloride ($\text{NH}_4\text{Cl}$) contains an ionic bond between $\text{NH}_4^+$ and $\text{Cl}^-$, three covalent $\text{N–H}$ bonds, and one coordinate covalent (dative) $\text{N}\to\text{H}^+$ bond."),

    (40, "phy/modern-physics/atoms-nuclei", "", D,
     "Alpha decay ($\alpha$) emits a helium nucleus ($^4_2\\text{He}$), decreasing mass number $A$ by 4 and atomic number $Z$ by 2. Beta-minus decay ($\beta^-$) converts a neutron to a proton, increasing $Z$ by 1 while keeping $A$ constant."),

    (41, "chem/kinetics/rate-laws", "", D,
     "When equal volumes of 2 M A and 1 M B are mixed, their initial concentrations in the mixture become $[A]_0 = 1$ M and $[B]_0 = 0.5$ M. As the reaction proceeds, B is the limiting reagent and decreases twice as rapidly in percentage."),

    (42, "chem/d-f-block/transition-elements", "", D,
     "Spin-only magnetic moment is $\\mu_s = \\sqrt{n(n+2)}\\ \\mu_B$, where $n$ is the number of unpaired electrons. A high-spin $3d^5$ configuration has 5 unpaired electrons ($n=5$), yielding the maximum magnetic moment $\\mu_s = \\sqrt{35} \\approx 5.92\\ \\mu_B$."),

    (43, "chem/states-of-matter/gas-laws", "", D,
     "For gaseous reactions, equal volumes of gases contain equal numbers of moles at identical temperature and pressure. When reaction produces fewer moles of gas than reactants, the product volume contracts."),

    (44, "chem/organic-compounds/carbonyls-acids",
     "The compound that liberates CO2 on treatment with aqueous sodium bicarbonate solution is:",
     ["Benzoic acid", "Phenol", "Benzaldehyde", "Methyl benzoate"],
     "Sodium bicarbonate ($\text{NaHCO}_3$, $pK_a$ of conjugate acid $\text{H}_2\text{CO}_3 \\approx 6.4$) reacts only with acids stronger than carbonic acid. Benzoic acid ($pK_a \\approx 4.2$) protonates bicarbonate to release $\text{CO}_2$ gas, whereas phenols ($pK_a \\approx 10$), aldehydes, and esters do not react."),

    (45, "bio/enzymes-bioenergetics/enzyme-kinetics",
     "The effect of an enzyme inhibitor is shown in the following graph. Which type of inhibitor is it?",
     ["Non-competitive", "Competitive", "Uncompetitive", "None of the above"],
     "The Lineweaver–Burk double reciprocal plot shows that the lines for enzyme with inhibitor and without inhibitor intersect at the same y-intercept ($1/V_{max}$), meaning $V_{max}$ is unchanged while the x-intercept ($-1/K_m$) becomes less negative ($K_m$ increases), which is the diagnostic hallmark of competitive inhibition.",
     ["q45.png"]),

    # Biology (Q46 - Q60)
    (46, "bio/metabolism/photosynthesis", "", D,
     "During the light-dependent reactions of oxygenic photosynthesis, photolysis of water ($2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$) at the oxygen-evolving complex of Photosystem II is the sole source of evolved molecular oxygen (demonstrated by Ruben and Kamen using $^{18}\\text{O}$ water)."),

    (47, "bio/cell-biology/cell-cycle", "", D,
     "Drosophila melanogaster has $2n = 8$ chromosomes in diploid somatic nuclei. In non-dividing (G1) somatic cells, each unreplicated chromosome corresponds to one double-stranded DNA molecule, giving 8 dsDNA molecules."),

    (48, "bio/genetics/extrachromosomal", "", D,
     "Genomic imprinting is an epigenetic phenomenon in which gene expression depends on whether the allele was inherited from the maternal or paternal parent due to sex-specific DNA methylation during gametogenesis."),

    (49, "bio/techniques/interaction-assays",
     "A cell membrane isolated from a eukaryote was analysed for specific binding of hormone receptor by performing saturation binding assays with increasing concentrations of $[^3\\text{H}]$-hormone. Which of the following graphs best depicts the expected results?",
     ["(A)", "(B)", "(C)", "(D)", "(E)"],
     "Specific hormone-receptor binding demonstrates saturable, hyperbolic binding kinetics that asymptotically approaches a plateau ($B_{max}$) as receptor sites become fully occupied (Curve D).",
     ["q49.png"]),

    (50, "bio/immunology/antibodies", "", D,
     "Antigen-antibody recognition and binding are mediated entirely by non-covalent interactions (electrostatic interactions, hydrogen bonds, hydrophobic interactions, and van der Waals forces). Covalent bonds do not participate in reversible antigen-antibody complex formation."),

    (51, "bio/immunology/adaptive", "", D,
     "Athymic 'nude mice' (Foxn1 mutation) lack a functional thymus and therefore cannot develop mature T lymphocytes, leading to deficient cell-mediated immunity and immune surveillance against oncogenic virus-induced tumors."),

    (52, "bio/cell-biology/cell-cycle", "", D,
     "The canonical eukaryotic cell cycle progresses through the sequential stages: Gap 1 ($G_1$) $\\to$ Synthesis ($S$) $\\to$ Gap 2 ($G_2$) $\\to$ Mitosis ($M$)."),

    (53, "bio/biomolecules/nucleic-acids", "", D,
     "The presence of uracil (U) proves the genome is RNA, and unequal purine/pyrimidine base pairing ($\\text{A} \\ne \\text{U}$: 30% vs 20%) violates Chargaff's rules, confirming that the viral genome is single-stranded RNA (ssRNA)."),

    (54, "bio/molecular-biology/replication", "", D,
     "In the Meselson–Stahl experiment, bacteria grown in $^{15}\\text{N}$ were transferred to $^{14}\\text{N}$. After one generation (first round), 100% of the DNA was hybrid ($^{15}\\text{N}\\text{-}^{14}\\text{N}$). After two generations, 50% was hybrid and 50% was light ($^{14}\\text{N}\\text{-}^{14}\\text{N}$); since every hybrid molecule has one light strand and every light molecule has two light strands, 100% of DNA duplexes contain at least one light strand."),

    (55, "bio/genetics/mendelian", "", D,
     "Mendel's law of segregation: selfing or crossing two monohybrid heterozygotes ($Aa \\times Aa$) yields a genotypic ratio of $1\\ AA : 2\\ Aa : 1\\ aa$ (25% AA, 50% Aa, 25% aa)."),

    (56, "bio/animal-physiology/nervous", "", D,
     "At resting membrane potential (~−70 mV), the neuronal membrane is much more permeable to potassium ($\text{K}^+$) than to sodium ($\text{Na}^+$) due to open resting potassium leak channels."),

    (57, "bio/cell-biology/membranes-transport", "", D,
     "Glycolipids and glycoproteins are glycosylated inside the lumen of the Golgi apparatus. When transport vesicles fuse with the plasma membrane, the luminal leaflet becomes the outer (exoplasmic) leaflet of the cell surface."),

    (58, "bio/animal-physiology/nervous", "", D,
     "Congenital insensitivity to pain is caused by loss-of-function mutations in the SCN9A gene encoding the voltage-gated sodium channel Nav1.7, which is preferentially expressed in nociceptive sensory neurons."),

    (59, "bio/ecology/population-ecology",
     "Some species of plants and animals invade new habitats across continents, and an interesting problem is to understand why they become successful. In an experiment, native Coccinella ladybird beetles and invasive Harmonia ladybird beetles were infected with microsporidia parasites. The survival of native Coccinella was tracked after infection and after heat treatment. What can be concluded from the survival curve?",
     ["Microsporidia cause substantial mortality in the native Coccinella",
      "Microsporidia are susceptible to heat",
      "Microsporidia kill most Coccinella within 4 days",
      "Both a and b"],
     "The survival data demonstrate that native Coccinella infected with microsporidia experience severe mortality compared to controls (a), while heat treatment inactivates microsporidia and rescues beetle survival (b), so both statements a and b are supported.",
     ["q59.png"]),

    (60, "bio/evolution/natural-selection",
     "In a recently published study, Tenaillon and colleagues allowed 114 independent replicate populations of Escherichia coli to adapt to high temperature (42.2 °C) over 2000 generations. What does the distribution of shared and unique structural mutations across evolved lines reveal?",
     ["Approximately 60% of gene duplications are unique to a single evolved line",
      "Mutations unique to a single evolved line are more likely to be duplications",
      "Most large deletions are shared between many different lines",
      "The probability of observing a shared mutation between 2 to 5 lines is very low"],
     "The comparative bar chart demonstrates that while insertion sequences and deletions are frequently shared across multiple independent lineages due to common mutational hotspots, mutations unique to a single evolved line are disproportionately duplications (~60% of duplications occur in only 1 line).",
     ["q60.png"])
]

if __name__ == "__main__":
    tifr_paper(
        2014,
        R,
        KEY,
        "https://www.tifr.res.in/academics/docs/past_QP/GS2014_QP_Bio_JGEEBILS.pdf",
        restart=True,
        notes="Answers = green tick stamps in the official PDF; 15 questions per section (General, Physics, Chemistry, Biology)."
    )
