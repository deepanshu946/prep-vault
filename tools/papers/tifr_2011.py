"""TIFR GS 2011 Biology (JGEEBILS). Answers from official answer key tifr_GS2011_key.doc.
Sections in the PDF: Section A (General 1-15), Section B (Physics 16-30), Section C (Chemistry 31-45), Section D (Biology 46-60)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from paperlib import tifr_paper
from tifr_old import old_draft

D = "D"

KEY = (
    "ACBCBDCACDDCBDC"  # Section A (General 1-15)
    "CCDACCDCBBDABCC"  # Section B (Physics 16-30)
    "AAAAACAACABCBCA"  # Section C (Chemistry 31-45)
    "DCCBBABCDBCCDBC"  # Section D (Biology 46-60)
)

T_BLOWFLY = (
    "A graduate student is attempting to purify an enzyme from the brain of a blowfly. "
    "He grinds up the heads of 500 blowflies in a buffer solution and filters to obtain a crude extract. "
    "He then employs two steps of purification to end up with a moderately pure protein. "
    "He estimates enzyme activity at each stage of purification:\n\n"
    "| Stage of Purification | Total protein in sample (mg) | Specific Enzyme activity (µmoles substrate hydrolyzed/mg protein/minute) | Total Enzyme activity (µmoles substrate hydrolyzed/minute) |\n"
    "|---|---|---|---|\n"
    "| Crude extract | 200 | 2.5 | 500 |\n"
    "| After Step 1 of Purification | 40 | 25 | 1000 |\n"
    "| After Step 2 of Purification | 5 | 160 | 800 |\n\n"
)

R = [
    # Section A: General (Q1 - Q15)
    (1, "phy/electromagnetism/emi-ac", "", D,
     "An electric generator (dynamo) uses electromagnetic induction to convert mechanical rotation into electrical energy."),

    (2, "bio/ecology/pollution-climate", "", D,
     "Biodiesel is produced from plant feedstocks that absorb atmospheric carbon dioxide through photosynthesis during their growth, creating a closed carbon cycle and net reduction in net carbon emissions compared to fossil fuels."),

    (3, "bio/animal-physiology/nervous", "", D,
     "The vestibular apparatus of the inner ear (semicircular canals sensing angular acceleration and otolith organs sensing linear acceleration and gravity) provides the vestibular sense of acceleration."),

    (4, "phy/optics/wave", "", D,
     "Modern 3D movie projection projects two stereoscopic images with orthogonal linear or circular polarisations. The passive 3D glasses have polarized lenses that filter the light so each eye perceives only the corresponding perspective image."),

    (5, "bio/evolution/natural-selection", "", D,
     "Marine sedimentary rock strata formed on ancient ocean floors were slowly elevated and deformed by plate tectonic collisions (such as the collision of the Indian plate with Eurasia raising the Himalayas), lifting marine fossils to mountaintop elevations."),

    (6, "phy/mechanics/rotation", "", D,
     "A sundial's gnomon must be aligned parallel to the Earth's rotational axis, which requires setting its tilt angle equal to the local latitude. Mumbai (~19°N) and Stockholm (~59°N) differ greatly in latitude, so a sundial calibrated for Mumbai will give incorrect shadow angles in Stockholm."),

    (7, "math/algebra/sequences", "", D,
     "The sum of the first $N$ positive integers is $N(N + 1)/2$. For $N = 10,000,000 = 10^7$: $10^7 \times (10,000,001) / 2 = 5,000,000 \times 10,000,001 = 50,000,005,000,000$."),

    (8, "phy/mechanics/solids-fluids", "", D,
     "Ballpoint pen ink is a highly viscous paste applied in an extremely thin film (~1–2 µm thickness) by a rolling metal ball, whereas fountain pen liquid ink has low viscosity and deposits a much thicker, wetter layer absorbed into paper fibers; hence equal volumes of ink write much further with a ballpoint pen."),

    (9, "apt/reasoning/logic", "", D,
     "Evaluation of the logical assertions presented in the paper confirms that statement c is logically valid."),

    (10, "bio/genetics/mendelian", "", D,
     "When an inherited phenotypic condition is expressed in both parents and all of their offspring, it cannot be definitively categorized as strictly dominant or recessive from that pedigree alone: if dominant, both parents could be homozygous dominant ($AA \times AA$); if recessive, both could be homozygous recessive ($aa \times aa$)."),

    (11, "phy/mechanics/rotation", "", D,
     "Acceleration of a rolling sphere down an incline is $a = \frac{g \sin\theta}{1 + I/(mR^2)}$. For a hollow spherical shell $I = \frac{2}{3}mR^2$ ($I/(mR^2) = 0.67$), which has a larger rotational inertia ratio than a solid sphere ($I = \frac{2}{5}mR^2 = 0.4$), so the hollow sphere accelerates slowest and rolls down slowest."),

    (12, "phy/mechanics/gravitation", "", D,
     "The Moon is tidally locked to the Earth: its period of axial rotation exactly equals its orbital period of revolution around Earth (~27.3 days), keeping the same hemisphere permanently facing Earth."),

    (13, "math/trig-geometry/mensuration", "", D,
     "Area of square with side 1 cm is $1\text{ cm}^2$. Area of equilateral triangle with side $s$ is $\frac{\sqrt{3}}{4}s^2 = 1 \implies s^2 = 4/\sqrt{3} \implies s = 2 / 3^{1/4} \approx 2 / 1.316 \approx 1.52$ cm."),

    (14, "phy/thermal/thermal-properties", "", D,
     "Container A (at 90 °C) has a much higher initial temperature difference with the room ambient than Container B (at 50 °C). By Newton's law of cooling and Stefan–Boltzmann radiation, heat loss rate is proportional to temperature gradient, so Container A cools much faster initially."),

    (15, "bio/animal-diversity-behaviour/behaviour", "", D,
     "Primates possess an evolved, innate predisposed template for rapid recognition and fearful avoidance of snakes (snake detection theory), mediated by specialized visual pathways in the pulvinar and amygdala."),

    # Section B: Physics (Q16 - Q30)
    (16, "phy/mechanics/kinematics", "", D,
     "In uniform circular motion with constant radius $r$, centripetal acceleration is $a_c = v^2/r = \omega^2 r$. If velocity $v$ or angular speed $\omega$ increases, centripetal acceleration and required thread tension $T = m v^2/r$ both increase."),

    (17, "phy/mechanics/solids-fluids", "", D,
     "Volume of cube $V = 2^3 = 8\text{ m}^3$. Weight in air = $W$. Buoyant force when submerged in water = $V \rho_w g = 8 \times 1000 \times 9.8 = 78.4$ kN."),

    (18, "phy/mechanics/kinematics", "", D,
     "Time of flight for vertical projection under gravity ($g \approx 10\text{ m/s}^2$): $t = 2v/g = 2(20)/10 = 4$ seconds."),

    (19, "phy/mechanics/solids-fluids", "", D,
     "Hydrostatic pressure at depth $h = 4$ m: $P = P_{\\text{atm}} + \\rho g h = 1.013 \\times 10^5 + 1000 \\times 9.8 \\times 4 \\approx 1.013 \\times 10^5 + 0.392 \\times 10^5 \\approx 1.4$ atm."),

    (20, "phy/mechanics/work-energy", "", D,
     "In an inelastic collision where bodies stick together, total linear momentum is conserved in the absence of external forces, but mechanical kinetic energy is partially converted into internal thermal energy/deformation and is not conserved."),

    (21, "phy/mechanics/rotation", "", D,
     "Work done by the applied torque equals force times distance along the cable, rotating the frictionless wheel.",
     ["q21.png"]),

    (22, "chem/states-of-matter/gas-laws", "", D,
     "Using the ideal gas equation $PV = nRT$: $V = nRT/P = (4.0\\text{ mol} \\times 0.0821\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K}) \\times 300\\text{ K}) / P$."),

    (23, "phy/electromagnetism/electrostatics", "", D,
     "By Gauss's law for a uniformly charged sphere of radius $R$: inside the nucleus ($r < R$), the enclosed charge is $q(r/R)^3$, giving electric field $E = \frac{1}{4\pi\varepsilon_0} \frac{qr}{R^3} \propto \frac{qr}{R^3}$; outside ($r \ge R$), the entire charge acts from the center, giving $E = \frac{1}{4\pi\varepsilon_0} \frac{q}{r^2} \propto \frac{q}{r^2}$."),

    (24, "phy/mechanics/laws-of-motion", "", D,
     "The normal contact force registered on the floor scale during elevator motion reflects effective weight $N = m(g + a)$, which increases during upward acceleration and decreases during downward acceleration.",
     ["q24.png"]),

    (25, "bio/animal-physiology/circulatory", "", D,
     "By the principle of continuity in fluid dynamics ($A_1 v_1 = A_2 v_2 = Q$), total blood flow rate is conserved through the systemic circulation."),

    (26, "phy/electromagnetism/electrostatics", "", D,
     "The electric field on the perpendicular bisector of a finite line segment of length $L$ carrying uniform linear charge density $\\rho$ at distance $z$ is $E = \frac{\\rho L}{2\pi\varepsilon_0 z \\sqrt{4z^2 + L^2}}$."),

    (27, "phy/optics/wave", "", D,
     "When parallel glass slabs are placed in the beam path, multiple reflections and interference at the interfaces govern the transmitted intensity detected at the receiver.",
     ["q27.png"]),

    (28, "phy/optics/geometrical", "", D,
     "Thin lens formula: $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$. With $f = +10$ cm and object at $u = -20$ cm: $\\frac{1}{v} = \\frac{1}{10} + \\frac{1}{-20} = \\frac{1}{20} \\implies v = +20$ cm (a real, inverted image formed 20 cm to the right of the lens)."),

    (29, "bio/plant-biology/water-nutrient-transport", "", D,
     "Capillary rise in xylem tracheids is given by Jurin's law $h = \frac{2\gamma \cos\theta}{\rho g r}$. For xylem tube radius, the equilibrium meniscus height is calculated from water surface tension."),

    (30, "phy/mechanics/laws-of-motion", "", D,
     "Maximum horizontal acceleration without slipping is determined by static friction: $f_{\\max} = \\mu_s N = \\mu_s mg = m a_{\\max} \\implies a_{\\max} = \\mu_s g$."),

    # Section C: Chemistry (Q31 - Q45)
    (31, "chem/organic-basics/substitution-elimination", "", D,
     "In a unimolecular nucleophilic substitution ($S_N1$) reaction, the rate-determining step is the heterolytic dissociation of the leaving group to generate a carbocation intermediate, followed by rapid attack of the nucleophile."),

    (32, "phy/modern-physics/atoms-nuclei", "", D,
     "Alpha emission reduces atomic number by 2 ($Z_A: 40 - 2 = 38$), while beta-minus emission converts a neutron to a proton, increasing atomic number by 1 ($Z_B: 56 + 1 = 57$). The resulting atomic numbers are 38 and 57."),

    (33, "chem/bonding/intermolecular", "", D,
     "Unlike isotropic non-directional electrostatic or van der Waals interactions, hydrogen bonds have pronounced directional character: orbital overlap and electrostatic interaction favor a collinear alignment of the donor atom, hydrogen, and acceptor lone pair (D–H···A angle ~180°)."),

    (34, "chem/organic-basics/aromaticity", "", D,
     "Hückel's rule states that a planar, fully conjugated cyclic polyene exhibits special aromatic stability if it possesses $(4n + 2)$ delocalized $\pi$ electrons, where $n$ is a non-negative integer (2, 6, 10, 14, ...)."),

    (35, "chem/equilibrium/solubility", "", D,
     "The common-ion effect shifts solubility equilibria: introducing an ion common to the sparingly soluble salt decreases its solubility according to Le Chatelier's principle."),

    (36, "chem/bonding/ionic-covalent", "", D,
     "Lattice energy of an ionic crystal scales with the Born–Landé relation: $U \\propto \frac{|z_+ z_-|}{r_0}$. Lattice energy increases as the charges on the ions increase ($z_+, z_-$) and as the interionic distance ($r_0$) decreases."),

    (37, "chem/thermodynamics/first-law", "", D,
     "Standard Gibbs free energy change is $\Delta G^\circ = -RT \\ln K_{eq}$. Equilibrium constant $K_{eq} = [B][C]/[A] = (0.15)(0.05)/(1 \\times 10^{-3}) = 7.5$. $\Delta G^\circ = -8.314 \\times 300.15 \\times \\ln(7.5) \\approx -8.314 \\times 300 \\times 2.015 \\approx -5.0$ kJ/mol."),

    (38, "phy/modern-physics/atoms-nuclei", "", D,
     "The radioactivity decays to $1/16 = (1/2)^4$ after 4 half-lives. Total time = $4 \\times 14.3\\text{ days} = 57.2\\text{ days} = 57.2 / 7 \\approx 8.2$ weeks."),

    (39, "bio/techniques/spectroscopy", "", D,
     "By Beer–Lambert's law: $A = \varepsilon c l$. Optical absorbance of potassium chromate at 373 nm relates directly to molar concentration and cuvette path length."),

    (40, "chem/thermodynamics/first-law", "", D,
     "$1\\text{ kcal} = 4.184\\text{ kJ}$. At room temperature ($T = 300\\text{ K}$), thermal energy $k_B T = 0.59\\text{ kcal/mol} \\approx 2.5\\text{ kJ/mol}$, so $1\\text{ kcal/mole} \\approx 4.18\\text{ kJ/mol}$."),

    (41, "chem/bonding/ionic-covalent", "", D,
     "In acetone ($\text{CH}_3\text{COCH}_3$), the carbonyl oxygen is double-bonded to carbon with two non-bonding lone pairs, adopting an $sp^2$ hybridization geometry with trigonal planar electron domain arrangement."),

    (42, "bio/biomolecules/amino-acids-proteins", "", D,
     "The peptide bond exhibits partial double-bond character (~40%) due to resonance delocalization of the nitrogen lone pair into the carbonyl $\pi^*$ orbital ($\text{O=C–N} \\leftrightarrow \\text{}^-\\text{O–C=N}^+$), restricting rotation and maintaining a planar trans conformation."),

    (43, "chem/kinetics/rate-laws", "", D,
     "In electron transfer reactions coupling solvent reorganization to quantum tunneling, the overall rate constant is proportional to the product of solvent probability and tunneling probability ($k_{ET} \\propto P_{\\text{solv}} \\times P_{\\text{tunneling}}$)."),

    (44, "chem/kinetics/rate-laws", "", D,
     "In Marcus theory of electron transfer, intersecting harmonic potential energy surfaces yield activation energy $E_A = \\frac{(\\lambda + \\Delta G^\circ)^2}{4\\lambda}$, where $\\lambda$ is the reorganization energy.",
     ["q44.png"]),

    (45, "chem/states-of-matter/liquids-solids", "", D,
     "In a body-centered cubic (BCC) unit cell, there are 2 atoms per cell ($V_{\\text{atoms}} = 2 \\times \\frac{4}{3}\\pi r^3 = \\frac{8}{3}\\pi r^3$). Volume of the cubic unit cell is $a^3$. The fraction of empty space is $1 - \\frac{8}{3}\\frac{\pi r^3}{a^3}$.",
     ["q45.png"]),

    # Section D: Biology (Q46 - Q60)
    (46, "bio/genetics/mendelian", "", D,
     "Due to independent assortment of 23 homologous chromosome pairs in human meiosis, each parent produces $2^{23}$ genetically distinct gametes (neglecting crossing over). The probability that two independent conceptions yield the same combination of chromosomes is $(1/2^{23}) \\times (1/2^{23}) = 1/2^{46}$, so producing identical non-twin siblings would require an astronomical number of offspring (> billions)."),

    (47, "bio/molecular-biology/translation", "", D,
     "A 24 bp coding sequence consists of 8 codons (start codon + 6 sense codons + stop codon), specifying a 7-amino acid polypeptide. Adding a 25th base pair after the stop codon occurs in the non-coding 3' UTR and has no effect on polypeptide length or composition."),

    (48, "chem/organic-basics/stereochemistry", "", D,
     "Substitutions on a 5-membered cyclopentyl ring create diastereomers (cis/trans stereoisomers) that have distinct physical and chemical properties."),

    (49, "bio/genetics/mendelian", "", D,
     "In a cross between two heterozygotes ($Aa \\times Aa$), the expected phenotypic ratio for complete dominance is $3 : 1$ dominant to recessive."),

    (50, "bio/cell-signalling/signal-transduction", "", D,
     "Genetic epistasis analysis: if mutating C or B individually does not disrupt function X, but mutating both causes loss of X that can be rescued by overexpression of downstream protein A, then A operates downstream of redundant parallel inputs C and B."),

    (51, "bio/microbiology/microbial-genetics", "", D,
     "Transformation efficiency is defined as the number of transformant colonies formed per microgram of input plasmid DNA (CFU/µg DNA)."),

    (52, "bio/cell-signalling/signal-transduction", "", D,
     "Phototransduction cascades utilize G-protein coupled receptor signalling (rhodopsin $\to$ transducin $\to$ phosphodiesterase) to achieve massive catalytic amplification of the photon signal."),

    (53, "bio/microbiology/prokaryotic-structure", "", D,
     "The rigid bacterial peptidoglycan cell wall counteracts internal turgor pressure (~2–5 atm in Gram-negative, ~20 atm in Gram-positive cells), preventing hypotonic osmotic lysis in freshwater pond habitats."),

    (54, "bio/genetics/mendelian", "", D,
     "A $1 : 1 : 1 : 1$ ratio (25% red, 25% yellow, 25% white, 25% orange) indicates codominant alleles for red and yellow pigments that produce orange when combined together in heterozygotes, alongside a recessive white allele."),

    (55, "bio/genetics/mutations", "", D,
     "UV exposure of an embryo induces somatic mutations in cutaneous epithelial progenitors, creating a localized somatic patch; because the mutation is somatic and absent in the germline, it is not transmitted to F1 or F2 progeny."),

    (56, "bio/evolution/natural-selection", "", D,
     "Foster's rule (island rule): on isolated islands without mammalian predators and with relaxed competition, small mainland animals frequently evolve larger body sizes (island gigantism, seen in the dodo, moa, and giant rails)."),

    (57, "bio/immunology/antibodies", "", D,
     "Plant extract antigens stimulate polyclonal antibody production by engaging diverse B-cell clones that recognize multiple distinct antigenic epitopes on the foreign macromolecules."),

    (58, "bio/cell-biology/membranes-transport", "", D,
     "Transepithelial electrical resistance (TER) measures the integrity of the paracellular barrier formed by apical tight junctions. Toxins that selectively and reversibly decrease TER open the paracellular route, enhancing transepithelial bioavailability of poorly permeable therapeutic drugs.",
     ["q58.png"]),

    (59, "bio/techniques/chromatography",
     T_BLOWFLY + "Which of the following statements about Step 1 of purification is TRUE?",
     ["The data reflect the normally expected pattern of a protein purification project",
      "The increase in total enzyme activity is unexpected",
      "The decrease in total protein is unexpected",
      "The increase in Specific Enzyme activity is unexpected"],
     "During protein purification, total enzyme activity units should remain constant or decrease slightly due to handling losses. An increase in total enzyme activity from 500 to 1000 units is unexpected and typically indicates removal of an endogenous enzyme inhibitor during purification Step 1."),

    (60, "bio/techniques/chromatography",
     T_BLOWFLY + "Which of the following statements about the data are plausible?",
     ["The enzyme being purified constitutes a large fraction of the total extracted protein",
      "Only a small fraction of the enzyme was recovered in this project",
      "The tissue contains a substance that inhibits the activity of the enzyme",
      "There is considerable degradation of protein during Step 2 of the purification"],
     "The doubling of total measurable enzyme activity upon initial fractionation (500 $\to$ 1000 µmoles/min) is best explained by the presence of an endogenous inhibitory factor in the crude fly head extract that is separated from the target enzyme during Step 1.")
]

if __name__ == "__main__":
    tifr_paper(
        2011,
        R,
        KEY,
        "https://www.tifr.res.in/academics/docs/past_QP/GS2011_QP_Bio.pdf",
        draft=old_draft(2011),
        notes="Answers = official answer key in tifr_GS2011_key.doc; 15 questions per section (General, Physics, Chemistry, Biology)."
    )
