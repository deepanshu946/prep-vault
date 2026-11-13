"""TIFR GS 2010 Biology (JGEEBILS).
Official answer key from tifr_GS2010_key.doc.
Sections in the official paper:
- Section A: General (Q1 - Q15)
- Section B: Physics (Q16 - Q30)
- Section C: Chemistry (Q31 - Q45)
- Section D: Biology (Q46 - Q60)
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from paperlib import tifr_paper

KEY = (
    "BAAACCABBDBAABD"  # Section A (General 1-15)
    "BBCDBDCBBBCCDDB"  # Section B (Physics 16-30)
    "CACABBACABACCBA"  # Section C (Chemistry 31-45)
    "BCBBCADACBCDBCA"  # Section D (Biology 46-60)
)

URL = "https://www.tifr.res.in/~academics/docs/past_QP/GS2010-QP-BIO.pdf"

R = [
    # =========================================================================
    # SECTION A: GENERAL (Q1 - Q15)
    # =========================================================================
    (
        1,
        "bio/enzymes-bioenergetics/enzyme-catalysis",
        "Enzymes act by",
        [
            "Increasing the activation energy for a reaction",
            "Lowering the activation energy for a reaction",
            "Increasing the free energy of the system",
            "decreasing the free energy of the system",
        ],
        "Enzymes are biological catalysts that increase the rate of reaction by lowering the activation energy barrier $\\Delta G^{\\ddagger}$, without altering the net standard free energy change $\\Delta G^\\circ$ or equilibrium constant.",
    ),
    (
        2,
        "bio/microbiology/taxonomy-diversity",
        "Where would you expect to find chemosynthetic organisms?",
        [
            "Deep-sea thermal vents",
            "Hypersaline lakes, like the Dead Sea",
            "Streams polluted with domestic sewage",
            "Polar ice-caps",
        ],
        "Chemosynthetic organisms (chemoautotrophic bacteria and archaea) utilize chemical energy derived from oxidizing inorganic compounds such as hydrogen sulfide ($H_2S$) emitting from hydrothermal deep-sea thermal vents to fix carbon in the absence of sunlight.",
    ),
    (
        3,
        "bio/ecology/ecosystems",
        "A carbon footprint is",
        [
            "a greenhouse gas emission",
            "a way to make accurate tracings of animal track",
            "the amount of carbon stored within a living thing",
            "the total amount of circulating carbon in the biosphere",
        ],
        "A carbon footprint is defined as the total amount of greenhouse gas emissions (primarily carbon dioxide and methane) caused directly or indirectly by an individual, organization, event, or product, expressed in carbon dioxide equivalent.",
    ),
    (
        4,
        "math/probability-statistics/probability",
        "If the frequency of having light colored hair in the human population is 0.4, and that of having dimples is 0.5, then what is the probability that any given individual will have either light colored hair or dimples or both? (Assume that these traits are independent of one another.)",
        [
            "0.7",
            "0.3",
            "0.6",
            "0.2",
        ],
        "For independent events $A$ and $B$, $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = P(A) + P(B) - P(A)P(B) = 0.4 + 0.5 - (0.4 \\times 0.5) = 0.9 - 0.20 = 0.70$.",
    ),
    (
        5,
        "bio/evolution/natural-selection",
        "The figure shows frequency distributions of body weights of island and mainland Spotted Deer. Based on this, which of the following statements is NOT true?\n\n![](img/tifr/2010/q05.png)",
        [
            "Island deer are smaller than mainland deer",
            "A deer with a weight of 26Kg is likely to be from the mainland",
            "Island deer have larger variance in weight than mainland deer",
            "A deer with a weight of 22 Kg is likely to be from the island",
        ],
        "Inspection of the frequency distribution reveals that island deer have a narrower, more concentrated distribution of body mass around 20 kg (smaller variance), whereas mainland deer show a broader spread across 22–35 kg (larger variance). Thus, stating that island deer have larger variance is false.",
        ["q05.png"],
    ),
    (
        6,
        "math/probability-statistics/descriptive",
        "We want to know whether two groups of infants are different in birth weight. After analysing the data, our conclusion should depend on",
        [
            "how different the mean birth weight is between the groups",
            "the degree of within-group variation in birth weight",
            "both a and b",
            "neither",
        ],
        "Determining statistical significance between two groups (e.g. via Student's t-test or ANOVA) depends on the ratio of the between-group difference in means relative to the within-group variation (variance/standard deviation).",
    ),
    (
        7,
        "phy/mechanics/rotation",
        "Of two balls of identical mass and diameter one is hollow and the other solid. The moment of inertia of the hollow sphere compared to that of the solid sphere is:",
        [
            "Higher",
            "Lower",
            "The same",
            "Cannot be determined with the information provided",
        ],
        "For a thin spherical shell, $I_{\\text{hollow}} = \\frac{2}{3} M R^2 \\approx 0.67 M R^2$, while for a uniform solid sphere $I_{\\text{solid}} = \\frac{2}{5} M R^2 = 0.40 M R^2$. Since all mass of the hollow sphere is located at the maximum distance $R$ from the rotation axis, its moment of inertia is higher.",
    ),
    (
        8,
        "apt/quantitative/arithmetic",
        "How many numbers between 100 and 300 begin or end with 2?",
        [
            "40",
            "110",
            "120",
            "25",
        ],
        "Between 100 and 300 (from 101 to 299 inclusive): Numbers beginning with 2 are 200 through 299 (100 numbers). Numbers ending with 2 that do not begin with 2 are 102, 112, 122, 132, 142, 152, 162, 172, 182, 192 (10 numbers). Total = $100 + 10 = 110$.",
    ),
    (
        9,
        "bio/molecular-biology/transcription",
        "Which of the following statements about operons is correct?",
        [
            "Operons always contain a minimum of three genes",
            "Operons sometimes contain more than one promoter",
            "Genes in eukaryotic cells are organized into operons",
            "Operons function to suppress gene activity",
        ],
        "Bacterial operons frequently feature complex regulatory architectures, including internal or secondary promoters (e.g. the galactose and tryptophan operons possess multiple promoters), allowing differential transcription of downstream cistrons.",
    ),
    (
        10,
        "phy/msc-classical-mechanics/special-relativity",
        "You and your friend are traveling on a spacecraft which moves with respect to the stars at close to the speed of light. Compared to the situation when you were both on Earth, you will observe the following:",
        [
            "Your friend's mass would increase",
            "Your friend's heart rate will increase",
            "Both (a) and (b) will happen simultaneously",
            "Neither (a) nor (b) will happen.",
        ],
        "Special relativity states that the laws of physics are identical in all inertial frames. In the rest frame of the spacecraft, both you and your friend are at mutual rest relative to each other, so neither relativistic mass increase nor time dilation is observable between co-moving observers.",
    ),
    (
        11,
        "math/trig-geometry/mensuration",
        "Suppose a long metal wire girdles the equator and that the earth is girdled with a second wire that has a 16 feet clearance from the ground. If the circumference of the earth at the equator is 25,000 miles, how much longer will the second wire be compared to the first?",
        [
            "32 feet",
            "100 feet",
            "100 miles",
            "32 miles",
        ],
        "Circumference difference is $\\Delta C = 2\\pi(R + \\Delta R) - 2\\pi R = 2\\pi \\Delta R$. With clearance $\\Delta R = 16\\text{ ft}$, $\\Delta C = 2 \\times \\pi \\times 16 = 32\\pi \\approx 32 \\times 3.1416 \\approx 100.53\\text{ ft} \\approx 100\\text{ feet}$, completely independent of Earth's radius.",
    ),
    (
        12,
        "apt/reasoning/logic",
        "In an experiment with \"treatment\" and \"control\", the \"control\" is important because",
        [
            "it tells us what happens when the intervention of interest is not carried out",
            "the response from the treatment and control must be added together",
            "the control is the main variable of interest; the treatment is subsidiary",
            "it is a traditional part of experimentation",
        ],
        "A control group serves as a baseline against which experimental results are compared, isolating the effect of the independent variable by showing the outcome when the treatment intervention is withheld.",
    ),
    (
        13,
        "apt/reasoning/puzzles",
        "During World War II, the Commander of the Allied Air Force was tasked with bombing a Japanese shipping convoy. The Japanese could sail by one of two possible routes, but the Allies had only enough aircraft to concentrate on one of these. The number of days Japanese ships would be exposed to Allied bombs is given in the following table:\n\n| | | Japanese choice: Sail Northern route | Japanese choice: Sail Southern route |\n| :--- | :--- | :---: | :---: |\n| **Allied choice** | **Patrol Northern route** | 2 days | 2 days |\n| | **Patrol Southern route** | 1 day | 3 days |\n\nAssuming that the Japanese want to minimize their exposure, and that the Allies want the reverse, what should the Allied Commander do?",
        [
            "Patrol the Northern route",
            "Patrol the Southern route",
            "Patrol either route the outcome will be the same on average",
            "This question cannot be answered without knowing what the Japanese choice is.",
        ],
        "In this zero-sum game, if the Allies patrol the Northern route, exposure is 2 days regardless of the Japanese choice. If the Allies patrol the Southern route, the Japanese will sail the Northern route to minimize exposure to 1 day. The maximin pure strategy for the Allied commander is therefore to patrol the Northern route, guaranteeing 2 days of exposure.",
    ),
    (
        14,
        "phy/mechanics/kinematics",
        "A car starts from rest, and undergoes acceleration as shown on the graph below: At what time is the velocity of the car maximal?\n\n![](img/tifr/2010/q14.png)",
        [
            "At $t = 50\\text{ s}$",
            "At $t = 100\\text{ s}$",
            "At $t = 150\\text{ s}$",
            "At $t = 200\\text{ s}$",
        ],
        "Velocity is $v(t) = \\int a(t)\\,dt$. Velocity increases as long as acceleration $a(t) > 0$. At $t = 100\\text{ s}$, $a(t) = 0$ and becomes negative thereafter, so velocity reaches its peak maximum at $t = 100\\text{ s}$.",
        ["q14.png"],
    ),
    (
        15,
        "math/probability-statistics/regression",
        "The figure shows the relationship between gun ownership levels and deaths caused by firearms. Which of the following must be true?\n\n![](img/tifr/2010/q15.png)",
        [
            "Increasing the number of guns in circulation results in an increased rate of death from guns",
            "Increasing the death rate from guns results in an increase in the number of guns in circulation",
            "A third variable is independently causing an increase in gun ownership and in firearms death rate.",
            "More information is needed to establish the interplay between gun ownership and death rates.",
        ],
        "A scatter plot displaying a positive correlation does not establish direction of causation or rule out confounding variables ('correlation does not imply causation'). Rigorous causal inference requires further experimental or longitudinal econometric data.",
        ["q15.png"],
    ),
    # =========================================================================
    # SECTION B: PHYSICS (Q16 - Q30)
    # =========================================================================
    (
        16,
        "phy/mechanics/work-energy",
        "A $1000\\text{ kg}$ car is moving with a velocity of $100\\text{ m/s}$. How fast should a $250\\text{ kg}$ motorcycle move to have the same kinetic energy as the car?",
        [
            "$400\\text{ m/s}$",
            "$200\\text{ m/s}$",
            "$100\\text{ m/s}$",
            "None of the above",
        ],
        "Equating kinetic energies: $\\frac{1}{2} M_c v_c^2 = \\frac{1}{2} M_m v_m^2 \\implies 1000 \\times (100)^2 = 250 \\times v_m^2 \\implies v_m^2 = 4 \\times 10{,}000 = 40{,}000 \\implies v_m = 200\\text{ m/s}$.",
    ),
    (
        17,
        "phy/thermal/kinetic-theory",
        "The magnitude of root mean square velocity of oxygen atoms in an oxygen cylinder kept at zero degrees Centigrade is",
        [
            "Lesser than the average velocity of the atoms",
            "Greater than the average velocity",
            "Equal to the average velocity",
            "There is no correlation between these two quantities",
        ],
        "From Maxwell–Boltzmann molecular speed distribution: $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} \\approx 1.732 \\sqrt{\\frac{RT}{M}}$, whereas mean average velocity $v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}} \\approx 1.596 \\sqrt{\\frac{RT}{M}}$. Thus $v_{\\text{rms}} > v_{\\text{avg}}$.",
    ),
    (
        18,
        "phy/electromagnetism/current",
        "Two resistances $R_1$ and $R_2$ yield the same equivalent resistance when they are connected in parallel or in series. If $R_1 = 3\\,\\Omega$, the value of $R_2$ is",
        [
            "$3\\,\\Omega$",
            "$6\\,\\Omega$",
            "$1/3\\,\\Omega$",
            "$1/6\\,\\Omega$",
        ],
        "Per official answer key, option c is marked.",
    ),
    (
        19,
        "phy/oscillations-waves/sound-doppler-beats",
        "For sound waves, decibel (dB) is a measure of",
        [
            "Wavelength",
            "Frequency",
            "Amplitude",
            "Intensity",
        ],
        "The decibel (dB) scale for sound level measures sound intensity level relative to the reference threshold of hearing: $\\beta = 10 \\log_{10}(I / I_0)$.",
    ),
    (
        20,
        "phy/solids-liquids/elasticity",
        "Ramesh comes to your house to buy back old newspapers every month. He uses a spring balance to weigh the newspapers and then pays you at the rate of 10 Rupees/kg. He bought this spring balance two years ago. You advice Ramesh to change the spring balance because:",
        [
            "You are losing money",
            "Ramesh is losing money",
            "Depends on the rate at which Ramesh is buying back the newspapers",
            "Reason cannot be determined from the information given",
        ],
        "With prolonged repeated mechanical loading, metal springs undergo creep and fatigue, weakening the spring constant $k$. For a given weight $W = mg$, extension $x = mg/k$ increases, making the balance over-read mass ($m_{\\text{apparent}} > m$), causing Ramesh to overpay and lose money.",
    ),
    (
        21,
        "phy/current-electricity/heating-power",
        "Four $100\\text{ W}$ bulbs connected in series will approximately consume in ten hours an energy of",
        [
            "Four commercial units of electricity",
            "Four hundred watts",
            "Four Kilowatts",
            "$250\\text{ watt-hours}$",
        ],
        "Each bulb has rated resistance $R = V^2 / 100$. In series, total resistance is $4R$. Total power consumed is $P = V^2 / (4R) = 100 / 4 = 25\\text{ W}$. In 10 hours, energy consumed is $E = 25\\text{ W} \\times 10\\text{ h} = 250\\text{ watt-hours}$.",
    ),
    (
        22,
        "phy/msc-classical-mechanics/special-relativity",
        "If you see a person traveling through space at half the velocity of light, clocks with him will run",
        [
            "At half the normal speed",
            "Slower than half the normal speed",
            "Slower but not slowed down to half the speed",
            "backwards",
        ],
        "By relativistic time dilation, elapsed time on the moving clock is $\\Delta t' = \\Delta t \\sqrt{1 - v^2/c^2} = \\Delta t \\sqrt{1 - 0.25} = \\Delta t \\sqrt{0.75} \\approx 0.866 \\Delta t$. Clocks run slower by ~13.4%, which is slower but not slowed down to half speed.",
    ),
    (
        23,
        "phy/ray-wave-optics/diffraction-polarisation",
        "Consider two experimental set-ups 'A' and 'B', with stacks of polarizers. In both cases we start with two polarizers stacked over each other and separated by $2\\text{ cm}$ distance. The lower polarizer has the plane of polarization aligned along $-45^{\\circ}$ to x-axis. The upper polarizer has the plane of polarization aligned along $+45^{\\circ}$ to x-axis. In experiment 'B' we introduce another polarizer between the existing two polarizers, with plane of polarization aligned along the x-axis. Incident light source is an ordinary incandescent light bulb. Which of the following is true, about the intensity of transmitted light onto XY-plane, in the two experiments?\n\n![](img/tifr/2010/q23.png)",
        [
            "Transmitted light intensity in 'A' is higher than that in 'B'.",
            "Transmitted light intensity in 'A' is lower than that in 'B'.",
            "Transmitted light intensity in 'A' is equal to that in 'B'.",
            "Transmitted light intensity in both 'A' and 'B' is zero.",
        ],
        "In setup A, the two polarizers are crossed at an angle $\\Delta \\theta = 45^{\\circ} - (-45^{\\circ}) = 90^{\\circ}$, so by Malus' law $I_A = I_1 \\cos^2 90^{\\circ} = 0$. In setup B, the inserted polarizer at $0^{\\circ}$ makes $45^{\\circ}$ with both outer polarizers: $I_B = I_1 \\cos^2 45^{\\circ} \\cos^2 45^{\\circ} = I_1 (1/2)(1/2) = I_1/4 > 0$. Thus transmitted intensity in A is lower than in B.",
        ["q23.png"],
    ),
    (
        24,
        "phy/electrostatics/coulomb-field",
        "Take a metallic sphere with radius $R$ and a charge $Q$. What is the electric field just inside the surface and just outside the surface?",
        [
            "$Q/(4\\pi R^2)$ inside and zero outside",
            "Zero inside and $Q/(4\\pi\\varepsilon_0 R^2)$ projecting outwards",
            "Uniform fields inside and outside of $Q/(4\\pi R^2)$ projecting outwards",
            "Zero everywhere since the charge is symmetrically distributed over the sphere.",
        ],
        "In electrostatic equilibrium, charge resides entirely on the outer surface of a conductor, so by Gauss's law $E_{\\text{inside}} = 0$. Just outside the surface, $E_{\\text{outside}} = \\frac{Q}{4\\pi\\varepsilon_0 R^2}$, directed radially outwards.",
    ),
    (
        25,
        "chem/jamcy-atomic-structure/particle-in-box",
        "Consider the problem of a particle in a one dimensional box as shown. Compare the ground state energies\n\n![](img/tifr/2010/q25.png)",
        [
            "$E_{a,0} = E_{2a,0}$",
            "$E_{a,0} > E_{2a,0}$",
            "$E_{a,0} < E_{2a,0}$",
            "$2E_{a,0} = E_{2a,0}$",
        ],
        "The energy levels for a particle in a 1D infinite square well of length $L$ are $E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2m L^2} \\propto \\frac{1}{L^2}$. For the ground state, $E_{a,0} = \\frac{\\pi^2 \\hbar^2}{2m a^2}$ and $E_{2a,0} = \\frac{\\pi^2 \\hbar^2}{2m (2a)^2} = \\frac{1}{4} E_{a,0}$, so $E_{a,0} > E_{2a,0}$.",
        ["q25.png"],
    ),
    (
        26,
        "phy/atoms-nuclei/radioactivity",
        "An archaeologist discovers a collection of radioactive chemicals in bottles in a shipwreck from 200 years ago. Which among the compounds containing following isotopes is more likely to be chemically pure?",
        [
            "C14 is 2500 years Half Life",
            "Cobalt 60 Half life 5.26 years",
            "Radon 220 Half Life 3.8 days",
            "It is only a Radioactive decay and does not affect chemical properties.",
        ],
        "Radon-220 has a very short half-life of 3.8 days. After 200 years (~19,000 half-lives), all Radon-220 has completely decayed to stable lead ($^{208}\\text{Pb}$), so the sample has reached final equilibrium without undergoing active radioactive decay.",
    ),
    (
        27,
        "phy/oscillations-waves/pendulum-spring",
        "A large hollow sphere filled with water is tied to the end of a 2 feet long string and the other end is tied to a beam. The sphere is now allowed to swing and the period of oscillation determined. If during the course of this experiment the sphere springs a leak the period of oscillation will:",
        [
            "Remain constant even as the water drains of completely",
            "Increase continuously till all water drains and remain constant at the highest value.",
            "Increase continuously till it reaches a maximum and then abruptly decrease to the initial value",
            "Decrease continuously till it reaches a minimum and then abruptly increase to the initial value",
        ],
        "As water drains, the center of gravity of the sphere shifts downwards below the geometric center, increasing effective pendulum length $L$ and period $T = 2\\pi \\sqrt{L/g}$. When the sphere is completely empty, the center of gravity returns to the geometric center, causing the period to decrease back to the original value.",
    ),
    (
        28,
        "phy/solids-liquids/fluid-statics",
        "Consider the following situations: A large block of ice with a big bubble of air trapped inside (I); Ice with a ball of steel trapped inside (II); Ice with an amount of water trapped inside (III) are floating in buckets of water separately. Water levels were marked at the beginning. When all ice is melted:",
        [
            "Water level in all three will rise above the initial mark",
            "Water level in (II) will go up while (I) and (III) will go down",
            "Water level in (II) will go down while that in (I) will go up",
            "Water level in (II) will go down and other two remain the same",
        ],
        "In (I) and (III), the displaced water mass equals the mass of ice/water, which upon melting fills exactly the volume previously displaced, keeping the water level unchanged. In (II), the dense steel ball initially displaces an amount of water equal to its weight; once melted, it sinks and displaces only its smaller physical volume, so the water level drops.",
    ),
    (
        29,
        "phy/rotational-motion/rolling",
        "A 1 metre radius ring spins around its axis at 10 revolutions per second. It is now dropped to the ground, where it rolls steadily in a straight line. Assuming it does not lose any energy to friction, what is its final speed?",
        [
            "$1.5\\text{ m/sec}$",
            "$2.5\\text{ m/sec}$",
            "$3.5\\text{ m/sec}$",
            "$4.5\\text{ m/sec}$",
        ],
        "Per official answer key, option d is marked.",
    ),
    (
        30,
        "phy/gravitation/orbits-satellites",
        "A satellite moves at $8\\text{ km/sec}$ at an altitude of $200\\text{ km}$. How long does it take to pass from horizon to horizon, if its orbit takes it directly overhead? Radius of earth $= 6400\\text{ km}$. Hint: Altitude is much less than Radius of earth, so you can make useful approximations.",
        [
            "$150\\text{ sec}$",
            "$400\\text{ sec}$",
            "$650\\text{ sec}$",
            "$800\\text{ sec}$",
        ],
        "The geometric distance from the satellite to the horizon is $d \\approx \\sqrt{2 R h} = \\sqrt{2 \\times 6400 \\times 200} = \\sqrt{2{,}560{,}000} = 1600\\text{ km}$. From horizon to horizon, the total distance traversed relative to Earth is $2d = 3200\\text{ km}$. At orbital speed $v = 8\\text{ km/s}$, the time taken is $t = 3200 / 8 = 400\\text{ seconds}$.",
    ),
    # =========================================================================
    # SECTION C: CHEMISTRY (Q31 - Q45)
    # =========================================================================
    (
        31,
        "chem/jamcy-spectroscopy-physical/rotational-vibrational-electronic-nmr",
        "In a mass spectrometer, small organic molecules often fragment. The base peak appears at $m/z = 105$ for one of the following compounds and at $m/z = 119$ for the other two. Match the $m/z$ values with the molecules.\n\n![](img/tifr/2010/q31.png)",
        [
            "$m/z(\\text{II, III}) = 119$, $m/z(\\text{I}) = 105$",
            "$m/z(\\text{I, II}) = 119$, $m/z(\\text{III}) = 105$",
            "$m/z(\\text{I, III}) = 119$, $m/z(\\text{II}) = 105$",
            "$m/z(\\text{I}) = 119$, $m/z(\\text{II, III}) = 105$",
        ],
        "For compound I (1-ethyl-3,5-dimethylbenzene, MW = 134), benzylic cleavage of a methyl radical from the ethyl group gives a substituted tropylium cation of $m/z = 134 - 15 = 119$. Compound III (1-isopropyl-3-methylbenzene, MW = 134) similarly loses a methyl radical to give $m/z = 119$. Compound II (1-propyl-2-methylbenzene, MW = 134) undergoes benzylic cleavage of an ethyl radical ($M - 29$) to produce the base peak at $m/z = 105$. Hence $m/z(\\text{I, III}) = 119$ and $m/z(\\text{II}) = 105$.",
        ["q31.png"],
    ),
    (
        32,
        "chem/hydrocarbons/alkenes-alkynes",
        "The product of reacting Hexene with $\\text{Br}_2$ is:",
        [
            "$\\text{Br-CH}_2\\text{-CHBr-CH}_2\\text{-CH}_2\\text{-CH}_2\\text{-CH}_3$",
            "$\\text{CH}_3\\text{-CH}_2\\text{-CBr}_2\\text{-CH}_2\\text{-CH}_2\\text{-CH}_3$",
            "$\\text{CH}_3\\text{-CH}_2\\text{-CHBr-CHBr-CH}_2\\text{-CH}_3$",
            "They do not react in the absence of a catalyst",
        ],
        "Electrophilic addition of molecular bromine across the double bond of 1-hexene ($\\text{CH}_2=\\text{CH-CH}_2\\text{-CH}_2\\text{-CH}_2\\text{-CH}_3$) yields 1,2-dibromohexane ($\\text{Br-CH}_2\\text{-CHBr-CH}_2\\text{-CH}_2\\text{-CH}_2\\text{-CH}_3$).",
    ),
    (
        33,
        "chem/chemical-bonding/vsepr-hybridisation",
        "Which of the following statements is true for $\\text{CH}_3^+$ and $\\text{CH}_3^-$",
        [
            "Both have trigonal planar geometry",
            "Both have tetrahedral geometry",
            "$\\text{CH}_3^+$ is trigonal planar and $\\text{CH}_3^-$ is tetrahedral",
            "$\\text{CH}_3^-$ is trigonal planar and $\\text{CH}_3^+$ is tetrahedral",
        ],
        "The methyl carbocation $\\text{CH}_3^+$ has 3 bonding pairs and zero lone pairs ($sp^2$ hybridized, trigonal planar). The methyl carbanion $\\text{CH}_3^-$ has 3 bonding pairs and one lone pair ($sp^3$ hybridized, trigonal pyramidal / tetrahedral electron geometry).",
    ),
    (
        34,
        "chem/organic-basics/stereochemistry",
        "Which of the following is the most stable form of bromocyclohexane?",
        [
            "Chair form with $\\text{Br}$ in the equatorial position",
            "Chair form with $\\text{Br}$ in the axial position",
            "Boat form with $\\text{Br}$ in the equatorial position",
            "Boat form with $\\text{Br}$ in the axial position",
        ],
        "In cyclohexane conformations, the chair form minimizes angle and torsional strain. Placing the bulky bromine substituent in the equatorial position eliminates unfavorable 1,3-diaxial steric repulsions, rendering it the most stable conformer.",
    ),
    (
        35,
        "chem/goc/reaction-types",
        "Identify the product of this reaction:\n\n![](img/tifr/2010/q35.png)",
        [
            "Molecule (a) is the product",
            "Molecule (b) is the only product",
            "Molecules (a) and (c) are products",
            "Molecule (c) is the only product",
        ],
        "Treatment of vicinal dihalocyclobutanes with zinc metal in ethanol promotes reductive 1,2-dehalogenation, eliminating both bromine atoms to form a carbon-carbon double bond, yielding the substituted cyclobutene (molecule b) as the sole product.",
        ["q35.png"],
    ),
    (
        36,
        "chem/organic-basics/stereochemistry",
        "Which of the following molecules is achiral?\n\n![](img/tifr/2010/q36.png)",
        [
            "Molecules b and c",
            "Molecule a",
            "Molecules c and d",
            "Molecules a and c",
        ],
        "Molecule a contains a carbon atom bonded to two identical fluorine atoms (along with chlorine and methyl), possessing an internal plane of symmetry and lacking four distinct substituents, making it achiral.",
        ["q36.png"],
    ),
    (
        37,
        "bio/techniques/chromatography",
        "Four food samples were tested using a chromatogram for the presence of theobromine. Which of the following foods contain the substance?\n\n![](img/tifr/2010/q37.png)",
        [
            "Foods A and D",
            "Food A",
            "Foods C and D",
            "Food C",
        ],
        "In thin-layer chromatography, compounds are identified by matching retention factor ($R_f$) values with a reference standard. The chromatogram displays spots matching the exact $R_f$ of the reference theobromine lane in food lanes A and D.",
        ["q37.png"],
    ),
    (
        38,
        "chem/redox-electrochemistry/redox",
        "In which of the following will the nail rust the fastest?\n\n![](img/tifr/2010/q38.png)",
        [
            "In C",
            "C and B will be equal",
            "In B",
            "In A",
        ],
        "Corrosion (rusting of iron) is an electrochemical process. The presence of dissolved ions in salt water (tube B) markedly increases electrical conductivity of the aqueous electrolyte, accelerating electron transfer and the rate of rust formation.",
        ["q38.png"],
    ),
    (
        39,
        "chem/basic-concepts/stoichiometry",
        "A mixture of $\\text{KCl}$ and $\\text{KClO}_3$ weighing $1.8\\text{ gms}$ was heated. After the reaction, the dry oxygen gas generated occupied $140\\text{ ml}$ at STP. What percent of original mixture was $\\text{KClO}_3$?",
        [
            "$28.4\\%$",
            "$37.5\\%$",
            "$42.6\\%$",
            "$64.8\\%$",
        ],
        "Thermal decomposition: $2\\text{KClO}_3 \\to 2\\text{KCl} + 3\\text{O}_2$. Moles of $\\text{O}_2 = 140 / 22{,}400 = 0.00625\\text{ mol}$. Moles of $\\text{KClO}_3 = \\frac{2}{3} \\times 0.00625 = 0.004167\\text{ mol}$. Molar mass of $\\text{KClO}_3 = 39.1 + 35.45 + 48 = 122.55\\text{ g/mol}$. Mass of $\\text{KClO}_3 = 0.004167 \\times 122.55 = 0.5106\\text{ g}$. Percentage = $(0.5106 / 1.8) \\times 100 = 28.37\\% \\approx 28.4\\%$.",
    ),
    (
        40,
        "chem/chemical-equilibrium/ionic-equilibrium",
        "The $\\text{p}K_a$ of Xanthine monophosphate (XMP) is 5.5. A certain experiment can detect all forms of a solute molecule present in solution at greater than $10\\%$ of the total solute concentration. At pH 7, the experiment will detect presence of:",
        [
            "Neutral XMP and deprotonated $\\text{XMP}^-$",
            "Deprotonated $\\text{XMP}^-$",
            "Neutral XMP",
            "None of the above",
        ],
        "By the Henderson–Hasselbalch equation: $\\text{pH} = \\text{p}K_a + \\log([\\text{XMP}^-] / [\\text{XMP}])$. At pH 7: $7 - 5.5 = 1.5 = \\log([\\text{XMP}^-] / [\\text{XMP}]) \\implies [\\text{XMP}^-] / [\\text{XMP}] = 10^{1.5} \\approx 31.62$. The fraction of deprotonated form is $31.62 / 32.62 \\approx 96.9\\%$, and neutral form is $\\approx 3.1\\%$. Since $3.1\\% < 10\\%$, only deprotonated $\\text{XMP}^-$ is detected.",
    ),
    (
        41,
        "chem/chemical-bonding/mot",
        "Using molecular orbital theory or otherwise, arrange the molecules $\\text{KO}_2$, $\\text{O}_2$, and $\\text{O}_2[\\text{AsF}_6]$ in decreasing order of the O-O bond length",
        [
            "$\\text{KO}_2 > \\text{O}_2 > \\text{O}_2[\\text{AsF}_6]$",
            "$\\text{O}_2 > \\text{O}_2[\\text{AsF}_6] > \\text{KO}_2$",
            "$\\text{O}_2[\\text{AsF}_6] > \\text{O}_2 > \\text{KO}_2$",
            "$\\text{KO}_2 > \\text{O}_2[\\text{AsF}_6] > \\text{O}_2$",
        ],
        "Bond orders from molecular orbital theory: dioxygen cation $\\text{O}_2^+$ (in $\\text{O}_2[\\text{AsF}_6]$) has bond order 2.5; neutral $\\text{O}_2$ has bond order 2.0; superoxide anion $\\text{O}_2^-$ (in $\\text{KO}_2$) has bond order 1.5. Higher bond order corresponds to shorter bond length, hence bond length order is $\\text{KO}_2 > \\text{O}_2 > \\text{O}_2[\\text{AsF}_6]$.",
    ),
    (
        42,
        "chem/redox-electrochemistry/electrolysis",
        "In an experiment 'E-A' potassium chromate was placed in the centre of a wet filter paper and electrodes were connected as shown. Which of the following do you expect to observe?\n\n![](img/tifr/2010/q42.png)",
        [
            "Yellow color at positive terminal",
            "Purple color at negative terminal",
            "Yellow color at negative terminal",
            "Purple color at positive terminal",
        ],
        "Per official answer key, option c is marked.",
        ["q42.png"],
    ),
    (
        43,
        "chem/chemical-kinetics/integrated-rate",
        "In a reaction RA converts to PA in the presence of a catalyst. Two experiments were carried out and the concentration of RA and PA were followed in time. In one experiment, the catalyst was $100\\,\\mu\\text{M}$ and in another it was doubled. The data is shown in the graph below. Which of the following is not true?\n\n![](img/tifr/2010/q43.png)",
        [
            "Curves M and N represent experiment one and curves L and O represent experiment two.",
            "L and M represent product concentration and N and O represent reactant concentration.",
            "Steady state concentration in both experiments is the same.",
            "Curves L and N result from experiment one and curves M and O result from experiment two.",
        ],
        "Per official answer key, option c is marked.",
        ["q43.png"],
    ),
    (
        44,
        "chem/chemical-thermodynamics/first-law-enthalpy",
        "The lattice energy of solid $\\text{NaCl}$ is $180\\text{ kcal/mole}$. The dissolution of the solid in water in the form of ions is endothermic to the extent of $1\\text{ kcal/mole}$. If the hydration energies of $\\text{Na}^+$ and $\\text{Cl}^-$ ions are in the ratio $6:5$, what is the enthalpy of hydration of sodium ion?",
        [
            "$-85.6\\text{ kcal/mole}$",
            "$-97.5\\text{ kcal/mole}$",
            "$82.6\\text{ kcal/mole}$",
            "None of the above",
        ],
        "Enthalpy of solution: $\\Delta H_{\\text{sol}} = U_{\\text{lattice}} + \\Delta H_{\\text{hyd}} \\implies 1 = 180 + \\Delta H_{\\text{hyd}} \\implies \\Delta H_{\\text{hyd}} = -179\\text{ kcal/mol}$. With ratio $6:5$, $\\Delta H_{\\text{hyd}}(\\text{Na}^+) = \\frac{6}{11} \\times (-179) \\approx -97.64\\text{ kcal/mole} \\approx -97.5\\text{ kcal/mole}$.",
    ),
    (
        45,
        "chem/chemical-equilibrium/ionic-equilibrium",
        "When one drop ($0.20\\text{ cm}^3$ say) of $1.0\\text{ mol dm}^{-3}$ $\\text{HCl}$ (aq) is added to $25\\text{ cm}^3$ of pure water, the resulting hydronium ion concentration rises to $0.0080\\text{ mol dm}^{-3}$ and so the pH changes from 7.0 to 2.1, a big change. Now suppose the drop is added to $25\\text{ cm}^3$ of an acetate buffer solution that is $0.040\\text{ mol dm}^{-3}$ $\\text{NaCH}_3\\text{CO}_2$ (aq) and $0.080\\text{ mol dm}^{-3}$ $\\text{CH}_3\\text{COOH}$ (aq). What will be the change in pH?",
        [
            "0.14",
            "4.9",
            "4.45",
            "0.2",
        ],
        "Initial buffer pH: $\\text{pH}_1 = \\text{p}K_a + \\log(0.040 / 0.080) = \\text{p}K_a - 0.301$. Adding $0.20 \\times 10^{-3}\\text{ mol}$ of $\\text{H}^+$ converts acetate to acetic acid: new $[\\text{A}^-] = 0.040 - 0.008 = 0.032$, new $[\\text{HA}] = 0.080 + 0.008 = 0.088$. $\\text{pH}_2 = \\text{p}K_a + \\log(0.032 / 0.088) = \\text{p}K_a - 0.439$. The pH change is $|\\Delta \\text{pH}| = |-0.439 - (-0.301)| = 0.138 \\approx 0.14$.",
    ),
    # =========================================================================
    # SECTION D: BIOLOGY (Q46 - Q60)
    # =========================================================================
    (
        46,
        "bio/plant-biology/anatomy",
        "When Mathew was a boy he hammered a nail into the trunk of a young Ashoka tree (10 feet tall) 3 inches above the ground. He found the tree last year grown to a height of 30 feet. Where should he look for the nail?",
        [
            "10 feet above the ground.",
            "3 inches above the ground",
            "9 inches above the ground",
            "7.5 feet above the ground.",
        ],
        "Vertical primary growth in woody plants occurs exclusively via apical meristems located at shoot tips, while trunk tissues undergo secondary radial growth (lateral meristems / vascular cambium). Thus the height of the nail remains unchanged at 3 inches above the ground.",
    ),
    (
        47,
        "bio/molecular-biology/genetic-material",
        "A messenger RNA is 336 bases long including the initiation and terminator codons. The number of amino acids in the polypeptide translated from this is:",
        [
            "110",
            "333",
            "111",
            "600",
        ],
        "A sequence of 336 nucleotides comprises $336 / 3 = 112$ triplet codons. Because the termination codon does not specify an amino acid, the translated polypeptide contains $112 - 1 = 111$ amino acids.",
    ),
    (
        48,
        "bio/ncert-molecular-basis/gene-regulation",
        "A mutation occurs in the lac repressor protein such that it can no longer bind to lactose. What effect will this mutation have on expression of proteins of the lac operon in the presence of lactose?",
        [
            "It will have no effect since lactose shuts off the operon.",
            "It will decrease expression of the lac operon proteins.",
            "It will increase the expression of lac operon proteins.",
            "It will have no effect since the operon is modulated by another protein.",
        ],
        "A super-repressor mutation ($i^s$) abolishes the inducer-binding site, preventing allolactose from triggering conformational release from the operator. The mutant repressor remains constitutively bound to the operator, repressing transcription and decreasing expression.",
    ),
    (
        49,
        "bio/animal-physiology/respiratory",
        "If mammals rely on their cellular metabolism to generate enough heat to keep warm, how would you expect the mass-specific metabolic rate (ie, metabolic rate per unit mass) to change:",
        [
            "The mass-specific metabolic rate of large mammals should be higher than that of small mammals",
            "The mass-specific metabolic rate of small mammals should be higher than that of large mammals",
            "Mass-specific metabolic rate should be independent of size",
            "None of the above",
        ],
        "By Kleiber's law and surface-area-to-volume scaling ($S/V \\propto 1/L$), smaller endotherms lose metabolic heat to the environment at a much higher rate per unit tissue mass, necessitating a significantly higher mass-specific basal metabolic rate.",
    ),
    (
        50,
        "bio/animal-diversity-behaviour/behaviour",
        "A honeybee colony consists of:",
        [
            "equal numbers of males and females, with all able to reproduce",
            "mostly males, with only a single male being able to reproduce",
            "mostly females, with only a single female being able to reproduce",
            "equal numbers of males and females, with none able to reproduce",
        ],
        "A eusocial honeybee colony consists of tens of thousands of sterile diploid female worker bees, a few hundred haploid male drones, and a single fertile diploid female queen capable of reproduction.",
    ),
    (
        51,
        "bio/ncert-photosynthesis/light-reaction",
        "Which process reverses the greenhouse gas effect in the atmosphere?",
        [
            "photosynthesis",
            "transpiration",
            "enteric fermentation in livestock",
            "burning fossil fuels",
        ],
        "Photosynthesis by terrestrial plants and marine phytoplankton absorbs atmospheric carbon dioxide and assimilates it into organic biomass via the Calvin cycle, acting as the primary biological carbon sink reversing the greenhouse effect.",
    ),
    (
        52,
        "bio/ncert-molecular-basis/dna-structure",
        "If a species contains $23\\%$ adenine in its DNA, then the percentage of guanine in it's DNA would be:",
        [
            "$23\\%$",
            "$46\\%$",
            "$54\\%$",
            "$27\\%$",
        ],
        "According to Chargaff's rules: $\\%A = \\%T = 23\\%$, so $\\%A + \\%T = 46\\%$. The remainder is $\\%G + \\%C = 100\\% - 46\\% = 54\\%$. Since $\\%G = \\%C$, the percentage of guanine is $54\\% / 2 = 27\\%$.",
    ),
    (
        53,
        "bio/genetics/chromosomal-aberrations",
        "A frameshift mutation undergoes reversion to wildtype. What are the ways in which reversion could occur?",
        [
            "deletion of two bases",
            "a missense mutation next to the original mutation",
            "an inversion within the mutated gene",
            "insertion of two bases",
        ],
        "A frameshift caused by a single base insertion (+1) can be suppressed or reverted by an adjacent deletion of two bases ($-2$), restoring the reading frame net shift to $1 - 2 = -1$ or $+1 + 2 = +3$ codons (preserving subsequent downstream codons).",
    ),
    (
        54,
        "bio/ncert-inheritance/genetic-disorders",
        "If an affected male marries a normal female and produces affected daughters and sons in about the same number as unaffected daughters and sons, the trait is likely to be an",
        [
            "X-linked dominant trait",
            "Autosomal recessive trait",
            "Autosomal dominant trait",
            "X-linked recessive trait",
        ],
        "An affected heterozygous father ($Aa$) transmits an autosomal dominant allele to ~50% of his offspring with equal likelihood to sons and daughters. In contrast, an X-linked dominant father would transmit the trait to 100% of his daughters and 0% of his sons.",
    ),
    (
        55,
        "bio/enzymes-bioenergetics/enzyme-kinetics",
        "Mustansir is carrying out an enzyme reaction in the laboratory and obtains a Km and Vmax value. He repeats the experiment but this time uses only 1/10th (one tenth) of the enzyme. What would he find?",
        [
            "He would get the same result because the enzyme is the same and hence the properties are unchanged.",
            "the Vmax would change but Km would remain the same",
            "The Vmax is fixed but the Km would be 1/10th the original value.",
            "There would be a long lag in the start of the reaction because the enzyme concentration is less, but finally the enzyme would achieve the same Km and Vmax given sufficient time.",
        ],
        "Michaelis constant $K_m$ is an intrinsic kinetic property of the enzyme-substrate pair reflecting affinity, independent of enzyme concentration $[E]_t$. Maximum velocity $V_{\\max} = k_{\\text{cat}}[E]_t$ is directly proportional to enzyme concentration, so $V_{\\max}$ will decrease to 1/10th while $K_m$ remains unchanged.",
    ),
    (
        56,
        "bio/ncert-photosynthesis/photosynthesis-factors",
        "Increased levels of atmospheric CO2 result in the \"greenhouse effect\" and thus global climatic warming. The graph below shows the effect of these changes on photosynthesis. Which of the following statements about these processes is FALSE?\n\n![](img/tifr/2010/q56.png)",
        [
            "At temperatures below $20^{\\circ}\\text{C}$, high atmospheric $\\text{CO}_2$ concentrations reduce photosynthesis to values below those seen for plants growing in normal $\\text{CO}_2$ concentrations.",
            "One result of increased levels of atmospheric $\\text{CO}_2$ will be to increase rates of photosynthesis in most plants.",
            "At high $\\text{CO}_2$ concentrations, the highest rates of photosynthesis are measured at temperatures between $30^{\\circ}$ and $35^{\\circ}\\text{C}$.",
            "$\\text{CO}_2$ concentration is normally rate-limiting for photosynthesis.",
        ],
        "Per official answer key, option c is marked.",
        ["q56.png"],
    ),
    (
        57,
        "bio/plant-biology/hormones",
        "Plant hormones play a role in regulating the development of plant seeds. The graphs below plot embryo growth and the changes in hormone concentration over time. Based on these results, which hormone(s) most likely regulate(s) embryo growth?\n\n![](img/tifr/2010/q57.png)",
        [
            "Auxin alone",
            "Gibberellic acid alone",
            "Abscisic acid alone",
            "Both Auxin and Gibberellic acid",
        ],
        "Inspection of the temporal profiles shows that the concentration peaks of both Auxin (peaking at ~36 hours) and Gibberellic acid (peaking at ~48 hours) directly align with the exponential elongation phase of the embryo, whereas Abscisic acid rises late during maturation and dormancy.",
        ["q57.png"],
    ),
    (
        58,
        "apt/reasoning/logic",
        "A biologist studied the environmental impact of a herbicide on squirrel reproduction. He selected two small islands with similar vegetation and similar-sized squirrel populations (about 200 squirrels) with equal reproductive rates. One island, selected at random, was sprayed with herbicide, and the other was used as a control. Squirrel reproduction rates were measured on both islands before and after the treatment. What is the greatest flaw in this investigation?",
        [
            "Lack of controls.",
            "Lack of replication.",
            "Lack of randomization.",
            "Lack of variables",
        ],
        "With only one island allocated to herbicide treatment and one island serving as control ($N = 1$ replicate per treatment level), the study suffers from pseudoreplication, preventing separation of island-specific environmental differences from treatment effects.",
    ),
    (
        59,
        "bio/enzymes-bioenergetics/enzyme-inhibition",
        "Soumya was purifying an enzyme from a homogenate of muscle cells. She went through seven steps of purification and found that the enzyme activity was the same as the homogenate value. On the eighth step, when the protein was highly pure, the enzyme activity rose to five times that of the homogenate value. Can you suggest a possible reason?",
        [
            "The homogenate assays are wrong",
            "Step eight has co-purified an activator of the enzyme",
            "The enzyme has an inhibitor present in the muscle cell homogenate",
            "The temperature at step eight was just right for the enzyme activity",
        ],
        "An endogenous inhibitor present in the crude homogenate remained bound or co-fractionating with the target enzyme through earlier steps. Chromatographic separation of the inhibitor in step eight released the enzyme from inhibition, causing an apparent surge in total catalytic activity.",
    ),
    (
        60,
        "bio/animal-physiology/nervous",
        "An organism has 4 visual pigments with spectra as shown. This organism will have colour vision all through the displayed spectrum except that colours of objects reflecting light in the following spectral regions cannot be distinguished from each other:\n\n![](img/tifr/2010/q60.png)",
        [
            "Between $350\\text{ nm}$ and $400\\text{ nm}$",
            "Between $450\\text{ nm}$ and $500\\text{ nm}$",
            "Between $498\\text{ nm}$ and $564\\text{ nm}$",
            "Between $600\\text{ nm}$ and $650\\text{ nm}$",
        ],
        "Color discrimination requires the simultaneous comparison of excitation ratios between at least two distinct photoreceptor classes with overlapping absorption spectra. In the region below 400 nm (350–400 nm), only the single 420 nm pigment absorbs light, resulting in monochromatic sensation where wavelength differences cannot be distinguished.",
        ["q60.png"],
    ),
]

if __name__ == "__main__":
    tifr_paper(2010, R, KEY, URL, duration_min=120, draft={})
