"""TIFR GS 2022 Biology (JGEEBILS). Answers = yellow-highlighted options in the official PDF.
Paper has 60 questions: General (1-15), Physics (16-30), Chemistry (31-45), Biology (46-60)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from paperlib import tifr_paper

KEY = (
    "ACDBCDDCBCACDCA"  # General: Q1-Q15
    "CBDACDCBDBBACAD"  # Physics: Q16-Q30
    "ACDDACBACCABBCB"  # Chemistry: Q31-Q45
    "DBAACDBCBCBBCCA"  # Biology: Q46-Q60
)

R = [
    # General (Q1 - Q15)
    (1, "bio/ecology/pollution-climate",
     "The last United Nations Climate Change Conference was referred to as \"COP26\". What is COP an abbreviation of?",
     ["Conference of Parties", "Concerns of People", "Climate on Precipice", "Congress of Preservation"],
     "COP stands for 'Conference of the Parties', the decision-making body of the United Nations Framework Convention on Climate Change (UNFCCC)."),

    (2, "math/probability-statistics/probability",
     "What is the probability that 2 friends have their birthdays on the same day?",
     ["1/360", "1/365²", "1/365", "1 − (364/365)²"],
     "Assuming 365 days in a year and equal probability for each day, once the first friend's birthday is fixed, the probability that the second friend shares that exact birthday is 1/365."),

    (3, "apt/reasoning/logic",
     "An axiom is",
     ["A neuronal cell type", "a statement or proposition that summarises a principle",
      "a statement or proposition that can be proved to be true",
      "a statement or proposition which is regarded as being self-evidently true."],
     "In logic and mathematics, an axiom is a statement or proposition accepted as true without proof, serving as a premise or starting point for further reasoning."),

    (4, "math/probability-statistics/probability",
     "A family has three children. What is the probability that they have exactly one daughter?",
     ["1/8", "3/8", "1/4", "3/4"],
     "There are 2³ = 8 equally likely gender outcomes for 3 children. Outcomes with exactly one daughter (D, B, B in some order) are DBB, BDB, and BBD (3 outcomes). P = 3/8."),

    (5, "math/calculus/limits",
     "The maximum value of the function $f(x) = 1 - e^x$ in the range $-\\infty \\le x \\le \\infty$ is",
     ["$\\infty$", "2", "1", "0"],
     "Since $e^x > 0$ for all real $x$, $1 - e^x < 1$. As $x \\to -\\infty$, $e^x \\to 0$, so $\\sup f(x) = 1$."),

    (6, "apt/quantitative/arithmetic",
     "You and your pet pigeon drive 24 km due east and then 32 km due north to a clearing in a forest. You release the pigeon so that it can fly home. If the pigeon flies at an approximate speed of 40 km/h, and you average 50 km/h on the drive home, who gets home first?",
     ["You arrive first, by about 30 minutes", "You arrive first, by about 12 minutes",
      "Both you and the pigeon arrive at the same time", "You arrive last"],
     "The pigeon flies straight line distance = $\\sqrt{24^2 + 32^2} = 40$ km at 40 km/h, taking 1.0 hour (60 minutes). You drive the roads back ($24 + 32 = 56$ km) at 50 km/h, taking $56/50 = 1.12$ hours (67.2 minutes). You arrive about 7.2 minutes after the pigeon, so you arrive last."),

    (7, "math/probability-statistics/distributions",
     "For a normal distribution, if the mean is doubled, how does the area under the curve change?",
     ["Doubles", "Halves", "Need standard deviation to estimate area", "Remains same"],
     "The total area under any probability density function is always identically 1, regardless of the mean or standard deviation."),

    (8, "math/algebra/pnc-binomial",
     "If only two nucleotides A and G occur in a 4-base pair DNA sequence, how many such sequences are possible?",
     ["4", "8", "16", "32"],
     "With 2 possible choices at each of the 4 independent base positions, the number of distinct sequences is $2^4 = 16$."),

    (9, "bio/ecology/pollution-climate",
     "Many of the world's deserts occur in two bands centred at around 30˚N and 30˚S latitude. This can be explained by",
     ["Patterns of continental drift",
      "Patterns of atmospheric circulation above and below the equator",
      "Global climate changes that have occurred",
      "Latitudinal variation in soil types"],
     "Hadley circulation cells cause warm moist air to rise at the equator and descend as dry, high-pressure air around 30°N and 30°S latitudes (subtropical ridges), inhibiting cloud formation and producing major desert belts."),

    (10, "apt/reasoning/logic",
     "A hypothesis is a statement that is:",
     ["A best guess about a particular process", "Provable using experiments",
      "Testable using experiments", "Can neither be proved or disproved"],
     "A scientific hypothesis must be testable through empirical experimentation and capable of being falsified."),

    (11, "bio/cell-biology/membranes-transport",
     "Bacterial cell membrane is composed of an almost equal amount of protein and lipids. Assuming a bacterial cell as a sphere of diameter 2 micrometer, approximately how many lipids molecules will be there in that bacterial cell membrane. Assume, the surface area per lipid headgroup is 0.2 nm²",
     ["3 × 10⁷", "3 × 10⁶", "3 × 10⁵", "3 × 10⁴"],
     "Surface area of sphere = $4\\pi r^2 = 4\\pi (1000\\text{ nm})^2 \\approx 1.26 \\times 10^7\\text{ nm}^2$. A lipid bilayer has two leaflets ($2 \\times 1.26 \\times 10^7 \\approx 2.51 \\times 10^7\\text{ nm}^2$), and lipids occupy roughly half the membrane area, giving $\\approx 1.26 \\times 10^7\\text{ nm}^2$. At $0.2\\text{ nm}^2$ per lipid headgroup, $N \\approx 1.26 \\times 10^7 / 0.2 \\approx 6.3 \\times 10^7$, or for a single surface $\\approx 3.1 \\times 10^7 \\approx 3 \\times 10^7$."),

    (12, "bio/microbiology/virology",
     "Identify the odd one out",
     ["Nipah", "Covid-19", "Small Pox", "Rabies"],
     "Smallpox is caused by Variola virus, a double-stranded DNA virus, and is the only eradicated human disease listed; Nipah, Covid-19, and Rabies are all single-stranded RNA viruses and zoonotic pathogens."),

    (13, "math/probability-statistics/probability",
     "If a healthy individual has a probability of 0.5 to contract COVID when s/he comes in contact with 1 COVID-positive individual, then what is the probability that the healthy individual has contracted COVID after coming in contact with 4 COVID-positive individuals?",
     ["2", "1", "0.0625", "0.9375"],
     "Probability of not contracting COVID from a single contact = $1 - 0.5 = 0.5$. Assuming independent exposures, probability of avoiding infection in all 4 contacts = $(0.5)^4 = 0.0625$. Probability of contracting COVID = $1 - 0.0625 = 0.9375$."),

    (14, "bio/molecular-biology/replication",
     "A mammalian cell typically has 1.2 meters (when completely outstretched) of double stranded DNA. The total time to duplicate the DNA is 5 hours. How many origins of replication are there if the rate of duplication is 16 µm/min?",
     ["2500", "25", "250", "500"],
     "Total DNA length = 1.2 m = $1.2 \\times 10^6\\ \\mu\\text{m}$. In 5 hours (300 min), a replication fork moving at $16\\ \\mu\\text{m/min}$ covers $16 \\times 300 = 4800\\ \\mu\\text{m}$. Number of origins required = $1.2 \\times 10^6 / 4800 = 250$."),

    (15, "math/probability-statistics/probability",
     "Imagine that you are looking at one cancer cell under the microscope, and trying to estimate the probability that it will die due to a chemotherapy regime. You know that 95% of cells treated with the chemotherapy turn on the P53 gene and that these cells have 80% chance of dying. The remaining 5% do not turn on P53 and have only 10% chance of dying. What is the probability that the cell you're looking at will die?",
     ["76.5%", "66.5%", "86.5%", "69.75%"],
     "By the law of total probability: $P(\\text{die}) = P(\\text{die} \\mid P53)P(P53) + P(\\text{die} \\mid \\text{no } P53)P(\\text{no } P53) = 0.80 \\times 0.95 + 0.10 \\times 0.05 = 0.76 + 0.005 = 0.765 = 76.5\\%$."),

    # Physics (Q16 - Q30)
    (16, "phy/mechanics/solids-fluids",
     "Heat and water loss in animals is proportional to the ratio of their surface area to volume. Imagine a spherical cow. When the radius of the cow doubles, its surface area-to-volume ratio:",
     ["Reduces by 3/r", "Remains unchanged.", "Becomes half.", "Doubles"],
     "For a sphere, surface area to volume ratio is $A/V = 4\\pi r^2 / ((4/3)\\pi r^3) = 3/r$. When the radius doubles ($r \\to 2r$), the ratio becomes $3/(2r) = \\frac{1}{2}(3/r)$, which is half of the original value."),

    (17, "phy/modern-physics/atoms-nuclei",
     "Electromagnetic radiation that is emitted from a nucleus is in the form of:",
     ["Cherenkov radiation", "Gamma rays", "Ultraviolet light", "Microwaves"],
     "Nuclear de-excitation transitions involve mega-electron-volt (MeV) energy scales, releasing energetic electromagnetic radiation in the form of gamma rays."),

    (18, "phy/mechanics/kinematics",
     "A particle of mass m and initial velocity V is faced with a damping force proportional to the square of its velocity and equal to a v². In how much time will the particle come to a stop?",
     ["2m/aV", "2 ma/V", "2 mV/a", "Never stop"],
     "Equation of motion: $m\\,dv/dt = -a v^2 \\implies -dv/v^2 = (a/m)\\,dt \\implies 1/v - 1/V = (a/m)t \\implies v(t) = \\frac{V}{1 + (aV/m)t}$. As $t \\to \\infty$, $v(t) \\to 0$ asymptotically, so the particle never comes to a complete stop in any finite time."),

    (19, "phy/modern-physics/dual-nature",
     "Electrons can be scattered from the surface of a metal to form a diffraction pattern. This shows that:",
     ["Electrons can behave like waves", "Electrons have charge",
      "Electrons can behave like waves and particles", "Electrons can behave like particles"],
     "Diffraction is an exclusively wave phenomenon; the observed diffraction pattern (Davisson–Germer experiment) proves that electrons exhibit wave-like behavior."),

    (20, "phy/modern-physics/atoms-nuclei",
     "How are chemical elements greater than atomic mass of iron are thought to be formed?",
     ["In the core of stars", "In the core of earth", "By neutron star merger", "During the big bang"],
     "Nuclear fusion in stellar cores terminates at iron ($^{56}\\text{Fe}$), which has the highest binding energy per nucleon. Heavier elements are formed through rapid neutron capture (r-process) during catastrophic events such as neutron star mergers and core-collapse supernovae."),

    (21, "phy/mechanics/units",
     "A solid cylindrical glass rod has length 20.0 ± 0.1 cm and diameter 5.00 ± 0.01 mm. What is the percentage uncertainty in the calculated volume of this rod?",
     ["0.1%", "0.2%", "0.7%", "0.9%"],
     "Volume $V = \\frac{\\pi}{4} D^2 L$. Relative uncertainty $\\frac{\\Delta V}{V} = 2 \\frac{\\Delta D}{D} + \\frac{\\Delta L}{L} = 2\\left(\\frac{0.01}{5.00}\\right) + \\frac{0.1}{20.0} = 2(0.002) + 0.005 = 0.004 + 0.005 = 0.009 = 0.9\\%$."),

    (22, "phy/mechanics/rotation",
     "The returning motion of the boomerang is primarily driven by",
     ["Aerodynamic forces acting on the two arms of the boomerang",
      "Due to central forces acting on the boomerang",
      "A combination of aerodynamic forces on the two arms and gyroscopic precession",
      "Adverse winds that blow back the boomerang towards the thrower"],
     "Unequal airspeeds over the top and bottom spinning wings generate differential lift forces, producing a torque perpendicular to the spin angular momentum. This induces gyroscopic precession, continuously turning the plane of rotation and guiding the boomerang in a curved circular trajectory back to the thrower."),

    (23, "phy/modern-physics/atoms-nuclei",
     "If the ionisation energy of a hydrogen atom is E. When the electron in a hydrogen atom jumps from the first excited state to the ground state, the energy emitted is:",
     ["E", "< E", "> E", "0"],
     "Ionization energy from ground state is $E_1 = -E$. The first excited state ($n=2$) has energy $E_2 = -E/4$. The emitted photon energy is $\\Delta E = E_2 - E_1 = -E/4 - (-E) = \\frac{3}{4}E < E$."),

    (24, "phy/electromagnetism/magnetism",
     "What happens to the protons in a given sample when an external magnetic field is applied?",
     ["All protons align with the field", "All protons align opposite to the field",
      "All protons assume a random orientation", "Some protons align with the field and some align opposite to it"],
     "Protons possess a spin quantum number $I = 1/2$. In an external magnetic field, their magnetic moments split into two quantized Zeeman energy states: spin-up (parallel, lower energy) and spin-down (antiparallel, higher energy), populated according to Boltzmann statistics."),

    (25, "math/probability-statistics/distributions",
     "100 photons, one after the other, are sent to a photon detector that has a quantum efficiency of 0.1. How many times will the detector detect photons?",
     ["exactly 10 times", "an average of 10 times with a root-mean-square deviation of 3",
      "an average of 10 times with a root-mean-square deviation of 1",
      "an average of 10 times with a root-mean-square deviation of 0.1"],
     "For a binomial process with $n = 100$ and $p = 0.1$, the expected number of detections is $\\mu = np = 10$, and the standard deviation (RMS deviation) is $\\sigma = \\sqrt{np(1-p)} = \\sqrt{100 \\times 0.1 \\times 0.9} = \\sqrt{9} = 3$."),

    (26, "phy/mechanics/solids-fluids",
     "Our skin is easy to pinch, but very hard to pull apart. Based on this property, which of these curves most likely represents the mechanical properties of skin?",
     ["A", "B", "C", "B and C"],
     "Skin exhibits non-linear, strain-stiffening mechanical behavior represented by curve B: at small strains elastin fibers easily deform with low stress (easy to pinch), while at larger strains uncrimped collagen fibers engage to dramatically increase stiffness (hard to pull apart).",
     ["q26.png"]),

    (27, "phy/mechanics/work-energy",
     "If the energy and momentum of a ball are E and P, respectively, its velocity will scale as:",
     ["$E/P$", "$P/E$", "$\\sqrt{E/P}$", "$\\sqrt{P/E}$"],
     "For a classical particle, kinetic energy is $E = \\frac{1}{2}mv^2$ and momentum is $P = mv$. Dividing gives $E/P = \\frac{1}{2}v \\implies v = 2E/P \\propto E/P$."),

    (28, "phy/mechanics/solids-fluids",
     "Both ends of an actin fibre of length L are pinned to two parallel surfaces, as shown below. The elasticity modulus is E, and the moment of inertia is I. A load P is applied as shown. What is the maximum load that this fiber can withstand without buckling?",
     ["$\\dfrac{\\pi E^2 I}{L^2}$", "$\\dfrac{\\pi^2 E I}{L}$", "$\\dfrac{\\pi^2 E I}{L^2}$", "$\\dfrac{\\pi^2 E I^2}{L^2}$"],
     "Euler's critical buckling formula for a pinned-pinned column of length $L$, bending modulus $E$, and second moment of area $I$ is $P_{cr} = \\frac{\\pi^2 E I}{L^2}$.",
     ["q28.png"]),

    (29, "phy/thermal/kinetic-theory",
     "A particle is performing Brownian motion with a diffusion constant D, and has a half-life of τ. The root mean square distance it will be displaced from its starting position before decaying will scale as:",
     ["$\\sqrt{D\\tau}$", "$D\\tau$", "$\\sqrt{D/\\tau}$", "$D/\\tau$"],
     "Mean squared displacement in diffusion scales linearly with time, $\\langle r^2 \\rangle \\sim Dt \\sim D\\tau$. The root-mean-square displacement therefore scales as $\\sqrt{\\langle r^2 \\rangle} \\sim \\sqrt{D\\tau}$."),

    (30, "phy/mechanics/oscillations-waves",
     "The first 4 harmonics produced by an organ pipe open at both ends are 50Hz, 100Hz, 150Hz and 200Hz. Which of the harmonics will remain once one end of the pipe is closed?",
     ["50Hz and 150Hz only", "100Hz and 200Hz only", "150Hz and 200Hz only", "None"],
     "An open pipe has fundamental frequency $f_1 = v/(2L) = 50$ Hz and produces all integer harmonics ($50, 100, 150, 200$ Hz). Closing one end changes the fundamental to $f_1' = v/(4L) = 25$ Hz, and a closed-at-one-end pipe supports only odd harmonics: $f_n' = (2n-1)f_1' = 25, 75, 125, 175, 225$ Hz. None of the original frequencies (50, 100, 150, 200 Hz) remain."),

    # Chemistry (Q31 - Q45)
    (31, "chem/equilibrium/concentration",
     "What is the molarity of water if its density is 1000 kg/m³ (Molar mass of water is 18 g/mol)?",
     ["55.55 moles", "45.46 moles", "60.0 moles", "40.56 moles"],
     "1000 kg/m³ corresponds to 1000 g per litre. Molarity = $(1000\\text{ g/L}) / (18\\text{ g/mol}) \\approx 55.55\\text{ M}$ (mol/L)."),

    (32, "chem/organic-compounds/carbonyls-acids",
     "The roasting of cocoa beans or the baking of bread, gives us the flavours and aromas that we savour in these foods. It also produces melanoidins that give the brown colour associated with roasting or baking. Which chemical reaction is responsible for this delicious outcome?",
     ["Diels-Alder reaction", "Wittig’s reaction", "Maillard reaction", "Perkin’s reaction"],
     "The Maillard reaction is a non-enzymatic browning reaction between amino acids and reducing sugars that produces characteristic aroma compounds and brown polymeric melanoidin pigments during roasting and baking."),

    (33, "chem/kinetics/rate-laws",
     "The rate of reaction for a second order reaction can be",
     ["dependent on concentration of one reactant", "dependent on concentration of two reactants",
      "independent of product concentration", "all of the above"],
     "A second-order reaction rate law may take forms such as $\\text{rate} = k[A]^2$ (one reactant) or $\\text{rate} = k[A][B]$ (two reactants), and does not depend on product concentration in initial-rate conditions. Hence all statements are valid."),

    (34, "chem/thermodynamics/second-law",
     "When large globular proteins are homogeneously mixed with short polymer chains, which of the following statements is true?",
     ["Depletion interaction will keep the mixture homogeneous",
      "the smaller polymers will keep the larger proteins separated to maximize the protein entropy",
      "the smaller polymers will bind to the larger proteins",
      "the smaller polymers can push the larger proteins together to maximize their own entropy"],
     "The Asakura–Oosawa depletion interaction states that when larger colloidal particles or proteins approach each other, their exclusion zones overlap, increasing the accessible volume for smaller polymer chains and thus maximizing polymer conformational entropy, which drives attractive aggregation between the proteins."),

    (35, "bio/enzymes-bioenergetics/enzyme-kinetics",
     "What does kcat/Km signify?",
     ["Specificity of enzyme for different substrates", "Rate of product formation",
      "Rate of substrate consumption", "Maximum rate of reaction"],
     "$k_{cat}/K_m$ is the specificity constant or catalytic efficiency of an enzyme; it measures how efficiently an enzyme converts substrate to product at low substrate concentrations and determines substrate preference when competing substrates are present."),

    (36, "bio/biomolecules/amino-acids-proteins",
     "Which one of the following statements is wrong?",
     ["Cellulose is a polysaccharide", "Uracil is a pyrimidine",
      "Serine is a sulphur containing amino acid", "Sucrose is a disaccharide"],
     "Serine contains an aliphatic hydroxyl group (–CH₂OH) and contains no sulfur. Cysteine and methionine are the two standard sulfur-containing amino acids."),

    (37, "chem/p-block/group-13-14",
     "Silicates, Silicone and silica all share the follow:",
     ["A linear chair structure", "Si-O bonds", "Si-Si bonds", "Catalysis for hydrogenation"],
     "Silicates (containing $[\\text{SiO}_4]^{4-}$ tetrahedral units), silicones ($[\\text{R}_2\\text{SiO}]_n$ polymers), and silica (network $\\text{SiO}_2$) all contain silicon–oxygen (Si–O) bonds."),

    (38, "chem/bonding/intermolecular",
     "Choose the most appropriate option from below for the spectroscopic evidence of hydrogen bond formation. D—H····A where D and A are the hydrogen bond donor and acceptor respectively. H is the hydrogen atom.",
     ["Red-shift in the D—H vibrational frequency and de-shielding of H in D—H is observed in IR and NMR spectrum respectively.",
      "Blue-shift in the D—H vibrational frequency and de-shielding of H in D—H is observed in IR and NMR spectrum respectively.",
      "Blue-shift in the D—H vibrational frequency and shielding of H in D—H is observed in IR and NMR spectrum respectively.",
      "Red-shift in the D—H vibrational frequency and shielding of H in D—H is observed in IR and NMR spectrum respectively."],
     "Hydrogen bonding weakens the covalent D–H bond, lowering its stretching force constant and producing a red-shift (shift to lower frequency/wavenumber) in IR spectra. Simultaneously, polarization by the acceptor deshields the hydrogen nucleus, shifting its NMR chemical shift downfield."),

    (39, "phy/thermal/kinetic-theory",
     "You have added a drop of high concentration sugar solution in a bowl of water at room temperature. A few minutes later, which of the following statements is true?",
     ["Sugar solution has high viscosity. Hence, the rate of change of concentration of the sugar solution will be zero.",
      "The rate of change of concentration of the sugar solution at a point in space is proportional to the second derivative of concentration with time",
      "The molar flux of sugar molecules is proportional to the concentration gradient",
      "The temperature gradient will be proportional to the second derivative concentration with time"],
     "Fick's first law of diffusion states that the molar flux $J$ of solute molecules is directly proportional to the negative spatial concentration gradient: $J = -D \\nabla C$."),

    (40, "chem/s-block-hydrogen/alkali-metals",
     "What chemical would you add to D2O to produce ND3",
     ["TiN", "NO₂", "Li₃N", "NaNO₂"],
     "Lithium nitride ($\text{Li}_3\text{N}$) readily reacts with heavy water at room temperature to produce deuterated ammonia and lithium deuteroxide: $\\text{Li}_3\\text{N} + 3\\text{D}_2\\text{O} \\to 3\\text{LiOD} + \\text{ND}_3$."),

    (41, "bio/animal-physiology/respiratory",
     "Identify the statement about haemoglobin that is not correct",
     ["Oxygen binds the porphyrin ligands of the haem groups",
      "Oxygen binding is sensitive to pH",
      "Carbon Monoxide is toxic as it binds haemoglobin with a higher affinity than oxygen",
      "Oxygen binding to Haemoglobin is reversible."],
     "Oxygen binds directly to the central ferrous iron ($Fe^{2+}$) coordinated within the protoporphyrin IX ring, not to the organic porphyrin ligand itself."),

    (42, "bio/biomolecules/amino-acids-proteins",
     "Which of the following options show the appropriate solubility (S) curve of globular protein in polar solvent when plotted as a function of pH. IEP is the isoelectric point of the protein.",
     ["Curve 1", "Curve 2", "Curve 3", "Curve 4"],
     "At the isoelectric point (IEP), the net electrical charge on the protein is zero. Electrostatic repulsion between molecules is minimized, promoting hydrophobic association and precipitation, resulting in a characteristic U-shaped curve with a sharp solubility minimum at the IEP (Curve 2).",
     ["q42.png"]),

    (43, "bio/enzymes-bioenergetics/enzyme-kinetics",
     "The data in the table in the table below is collected for an enzyme-catalyzed reaction.\n\n| [S] mM | $V_0$ (µmol/min) |\n|---|---|\n| $8 \\times 10^{-6}$ | 80 |\n| $2 \\times 10^{-5}$ | 140 |\n| $8 \\times 10^{-5}$ | 224 |\n| $4 \\times 10^{-3}$ | 277 |\n| $2 \\times 10^{-2}$ | 280 |\n| $1 \\times 10^{-1}$ | 279 |\n\nThe Km for this enzyme is approximately:",
     ["8 × 10⁻⁶ mM", "2.0 × 10⁻⁵ mM", "8.0 × 10⁻⁵ mM", "2 × 10⁻² mM"],
     "At high substrate concentrations $[S] \\ge 2 \\times 10^{-2}$ mM, the reaction reaches its maximum velocity $V_{max} \\approx 280\\ \\mu\\text{mol/min}$. By definition, $K_m$ is the substrate concentration at which $V_0 = V_{max}/2 = 140\\ \\mu\\text{mol/min}$, which corresponds directly in the table to $[S] = 2.0 \\times 10^{-5}$ mM."),

    (44, "chem/organic-compounds/hydrocarbons",
     "A series of alkanes is shown below. Which one has the lowest melting point",
     ["2", "3", "1", "4"],
     "Structure 1 is cyclopropane, which has the smallest molecular weight (3 carbons) and the lowest melting point (−128 °C) among the cycloalkanes shown (cyclopentane: −94 °C; cyclobutane: −91 °C; cyclohexane: 6.5 °C).",
     ["q44.png"]),

    (45, "chem/organic-basics/stereochemistry",
     "Which of the following molecules is a tautomer of the structure shown?",
     ["![Option 1](q45_a.png)", "![Option 2](q45_b.png)", "![Option 3](q45_c.png)", "![Option 4](q45_d.png)"],
     "The molecule shown in the stem is uracil in its predominant diketo (lactam) form. Option 2 depicts the lactim (enol) tautomer (2,4-dihydroxypyrimidine), where proton shifts from the ring nitrogens to carbonyl oxygens generate aromatic enolic hydroxyl groups.",
     ["q45_stem.png"]),

    # Biology (Q46 - Q60)
    (46, "bio/animal-physiology/nervous",
     "If a person has memory loss which part of the brain is most likely affected?",
     ["Amygdala", "Spinal cord", "Neocortex", "Hippocampus"],
     "The hippocampus, located in the medial temporal lobe, is essential for consolidating information from short-term memory to long-term declarative memory."),

    (47, "bio/genetics/extrachromosomal",
     "A mitochondrial mutation is detected in a man. This mutation is only lethal beyond the age of 70. He marries a woman who does not carry the mutation, and they then have children. What percentage of his grand-daughters would be carriers for this mutation",
     ["100%", "0%", "25%", "33%"],
     "Mitochondrial DNA is strictly inherited maternally via the egg cytoplasm. Males do not transmit mitochondrial genomes to their progeny; hence 0% of his children and 0% of his grandchildren will carry the mutation."),

    (48, "bio/animal-physiology/nervous",
     "The nervous systems of invertebrates differ from the nervous systems of vertebrates in the following way:",
     ["Invertebrate neurons lack a myelin sheath around their axons.",
      "Invertebrate neurons do not generate action potentials",
      "Invertebrate neurons lack electrical synapses",
      "All of the above"],
     "True multi-lamellar myelin sheaths are a characteristic evolutionary innovation of vertebrates (absent in typical invertebrates, which instead evolved giant axons to achieve high conduction velocities). Invertebrates readily generate action potentials and possess widespread electrical synapses."),

    (49, "bio/cell-biology/organelles",
     "While culturing a eukaryotic cell line, you add radio-labelled methionine in the culture media. After addition, you are able to cleanly separate individual organelles at different times. In which organelle would you detect radioactivity first?",
     ["Rough Endoplasmic Reticulum", "Lysosome", "Mitochondria", "Nucleus"],
     "Secretory and membrane-bound proteins are co-translationally translocated into the lumen and membrane of the rough endoplasmic reticulum, making it the first organelle to accumulate newly synthesized radioactive proteins in a pulse-chase experiment."),

    (50, "bio/animal-physiology/circulatory",
     "Mature vertebrate erythrocytes always:",
     ["Lack a nucleus", "Have a bi-concave shape", "Use haemoglobin to carry oxygen", "All of the above"],
     "Enucleated, biconcave erythrocytes are exclusive to mammals; birds, reptiles, amphibians, and fish retain nucleated, oval erythrocytes. However, all vertebrate erythrocytes utilize hemoglobin as their oxygen-transport metalloprotein."),

    (51, "bio/animal-diversity-behaviour/classification",
     "Which of the following phyla are considered diploblastic (i.e. consisting of two germ layers)?",
     ["Echinodermata", "Chordata", "Mollusca", "Cnidaria"],
     "Cnidarians (corals, jellyfish, sea anemones) develop from only two embryonic germ layers: ectoderm and endoderm (diploblastic). Chordates, echinoderms, and molluscs are all triploblastic (having ectoderm, mesoderm, and endoderm)."),

    (52, "bio/molecular-biology/replication",
     "An altered form of a replicative DNA polymerase lacks 3’→ 5’ exonuclease activity. This alteration would most likely result in which of the following?",
     ["A decrease in processivity", "An increased mutation rate",
      "An inability to replicate DNA", "An inability to remove RNA primers"],
     "The 3'→5' exonuclease domain performs proofreading during DNA synthesis, excising mismatched nucleotides. Loss of this activity impairs proofreading fidelity, resulting in an elevated mutation rate."),

    (53, "bio/molecular-biology/translation",
     "On an expedition to Mars, the newest rovers discover microbial life. Yay! On further probing, scientists discover that Martian microbes also use DNA, RNA, and proteins. Researchers changed one nucleotide in a Martian gene and found that the resultant mutant protein had changes in 3 adjacent amino acids. These observations are consistent with a Martian genetic code consisting of:",
     ["Non-overlapping 2 codons", "Overlapping 2 base codons",
      "Overlapping triplet codons", "Overlapping 4 base codons"],
     "In an overlapping triplet code, each single nucleotide is shared by three consecutive codons. Therefore, a point mutation in a single nucleotide alters all three overlapping codons simultaneously, resulting in substitutions at 3 adjacent amino acids in the translated polypeptide."),

    (54, "bio/ecology/pollution-climate",
     "Species that live on mountain tops are more prone to extinction due to climatic warming. This is because:",
     ["They are all long-lived, and adapting to these changes in climate is not possible.",
      "Mountain tops have small areas, and species cannot shift their distributions upwards.",
      "Mountains are eroding over time and mountaintops are physically unstable.",
      "Mountain tops have low oxygen and adapting to both increased temperature and low oxygen is not possible."],
     "As warming occurs, species are forced upward to seek cooler microclimates ('escalator to extinction'). Mountaintop species encounter shrinking land area and ultimately have no higher elevations to migrate to, severely elevating their extinction risk."),

    (55, "bio/animal-diversity-behaviour/classification",
     "Acorn worms have been extensively studied as a way to understand the evolution of the chordates. Which of the following features is a distinct chordate affinity found in acorn worms.",
     ["presence of post-anal tail", "radially symmetrical body plan",
      "presence of pharyngeal gill slits", "ventral hollow nerve cord"],
     "Acorn worms (phylum Hemichordata) possess pharyngeal gill slits, a shared derived homologous character linking hemichordates with chordates within the Deuterostomia clade."),

    (56, "bio/microbiology/growth-nutrition",
     "Over time, cracks and damage occur in concrete. One way to repair this is by introducing microbes into concrete during the building process. These would heal the concrete if cracks appear. Which type of microbial species have been found suitable in self-healing concrete.",
     ["Aspergillus sp.", "Bacillus sp.", "Methanococcus sp.", "Dictyostelium sp."],
     "Alkaliphilic, spore-forming bacteria such as Bacillus species (e.g., Bacillus pseudofirmus, Bacillus sphaericus) can withstand the high-pH environment of concrete for decades as dormant endospores, metabolizing nutrients and precipitating calcium carbonate (calcite) to seal cracks when water penetrates."),

    (57, "bio/animal-diversity-behaviour/behaviour",
     "Co-operation, including seemingly altruistic behaviours can be advantageous when there is Reciprocity. This theory of reciprocal altruism provides one explanation for cases of seemingly altruistic behaviour by various animals (for example, sharing of blood meal in vampire bats). Under which of the following conditions this theory cannot be used as an explanation of co-operative behaviour?",
     ["The animal is an invertebrate",
      "The animal is distributed such that repeated encounter between conspecifics is very rare",
      "The animal cannot recognize kins from non-kins",
      "The animal can recognize non-kins, but cannot distinguish between close and distant distant genetic relatives"],
     "Reciprocal altruism (Trivers) requires repeated interactions between conspecifics over time with opportunities to reciprocate benefits and punish non-cooperators. If repeated encounters are rare, reciprocity cannot be sustained."),

    (58, "bio/molecular-biology/eukaryotic-regulation",
     "E. coli was engineered to express two different fluorescent proteins (GFP and RFP) under identical promoters. The strain is engineered such that the two proteins are expressed at a 1:1 ratio, giving the bacteria a ‘yellow’ colour. As the culture grows further over time, which of the following scenarios is most likely? Assuming that neither GFP nor RFP confers any kind of selection pressure.",
     ["GFP starts predominating over RFP, turning the cultures green",
      "RFP starts predominating over GFP, turning the culture red",
      "Individual bacterium in the culture starts expressing the two proteins distinctly, providing a mosaic pattern",
      "Robust regulatory mechanisms for transcription and translation ensure the maintenance of 1:1 ratio, thus the culture will remain ‘yellow’."],
     "Due to stochasticity (intrinsic noise) in gene expression during transcription and translation, individual clonal cells independently fluctuate in their relative GFP and RFP expression levels, giving rise to cell-to-cell phenotypic heterogeneity and a mosaic pattern of colors across the population (classic Elowitz et al., 2002 demonstration of stochastic gene expression)."),

    (59, "bio/genetics/linkage-mapping",
     "There are three genes a, b, and c. Percentage of crossing over between a and b is 20%, b and c is 28% and a and c is 8%. What is the order of arrangement of these three genes on the chromosome?",
     ["a, b, c", "a, c, b", "b, a, c", "c, b, a"],
     "Recombination frequencies correspond to genetic map distances: $d(a, b) = 20$, $d(a, c) = 8$, and $d(b, c) = 28$. Since $d(b, a) + d(a, c) = 20 + 8 = 28 = d(b, c)$, gene 'a' lies between 'b' and 'c'. The linear order is therefore b – a – c."),

    (60, "phy/mechanics/solids-fluids",
     "Many organisms use cilia to move inside fluids. Which of the following statements is true for ciliary motion?",
     ["The viscous friction coefficient for the motion of a cilium parallel to its axis is smaller than the viscous friction coefficient for the motion of a cilium perpendicular to its axis.",
      "The viscous friction coefficient for the motion of a cilium parallel to its axis is equal to the viscous friction coefficient for the motion of a cilium perpendicular to its axis.",
      "The viscous friction coefficient for the motion of a cilium parallel to its axis is larger than the viscous friction coefficient for the motion of a cilium perpendicular to its axis.",
      "The viscous friction coefficient for the motion of a cilium parallel to its axis tends to infinity when compared with the viscous friction coefficient for the motion of a cilium perpendicular to its axis."],
     "In low Reynolds number hydrodynamics (resistive force theory for slender filaments), viscous drag for motion perpendicular to the cylinder axis is approximately twice as large as that for motion parallel to its axis ($\\zeta_\\perp \\approx 2 \\zeta_\\parallel$). Consequently, the parallel viscous friction coefficient is smaller than the perpendicular one.")
]

if __name__ == "__main__":
    tifr_paper(
        2022,
        R,
        KEY,
        "https://www.tifr.res.in/academics/docs/past_QP/GS2022_QP_Bio_JGEEBILS.pdf",
        notes="Answers = yellow-highlighted options in the official PDF; 15 questions per section (General, Physics, Chemistry, Biology)."
    )
