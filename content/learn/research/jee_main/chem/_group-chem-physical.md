# Group chem-physical: JEE Main Chemistry, physical chemistry units 1 to 8

Checked: 2026-10-16.

## Sources
- Official NTA site not fetched (403 per BRIEF_SPEC).
- https://engineering.careers360.com/articles/jee-main-chemistry-syllabus : per-unit topic summaries with short verbatim excerpts (used for topic mapping). Quoted excerpts: "Dalton's atomic theory; Concept of atom, molecule, element, and compound."; "shapes of s, p and d - orbitals, electron spin and spin quantum number."; "Molecular Orbital Theory - Its important features, LCAOs, types of molecular orbitals."; "Spontaneity of processes, ΔS of the universe and ΔGof the system as criteria for spontaneity."; "Colligative properties of dilute solutions."; "Solid-liquid, liquid-gas, gas-gas and solid-gas equilibria, Henry's law."; "Nernst equation and its applications, relationship between cell potential and Gibbs' energy change."; "Arrhenius theory, activation energy and its calculation, collision theory of bi-molecular gaseous reactions."
- https://www.pw.live/iit-jee/exams/jee-main-chemistry-syllabus : unit titles only (it omits Chemical Bonding from its physical list, a page layout issue; Careers360 and our taxonomy both list it).
- Everything beyond the quoted excerpts is the NTA 2024-onward reduced syllabus as recalled: `verify` against the NTA PDF before a sheet prints "NTA says".

## 1. NTA topics per chapter (`verify` = not confirmed word for word)
| Chapter id | NTA unit | Topics mapped (paraphrase unless quoted) |
|---|---|---|
| basic-concepts | Some Basic Concepts in Chemistry | matter and its nature, Dalton's atomic theory, atom/molecule/element/compound, laws of chemical combination, atomic and molecular masses, mole concept, molar mass, percentage composition, empirical and molecular formulae, chemical equations and stoichiometry `verify` |
| structure-of-atom | Atomic Structure | EM radiation, photoelectric effect, hydrogen spectrum, Bohr model (energy, radius), limitations, dual nature (de Broglie), Heisenberg uncertainty, quantum-mechanical model (psi, psi^2 meaning), quantum numbers, shapes of s, p, d orbitals, spin, Aufbau, Pauli, Hund, extra stability of half-filled and filled orbitals `verify` |
| chemical-bonding | Chemical Bonding and Molecular Structure | Kossel-Lewis, ionic bond and lattice enthalpy, covalent bond, electronegativity, Fajans' rule, dipole moment, VSEPR and shapes, VBT, hybridisation (s, p, d), resonance, MOT (LCAO, bonding/antibonding, sigma/pi, homonuclear diatomics, bond order, length, energy), hydrogen bonding, metallic bonding (elementary) `verify` |
| chemical-thermodynamics | Chemical Thermodynamics | system/surroundings, extensive/intensive, state functions, first law, work, heat, internal energy, enthalpy, heat capacity, Hess's law, enthalpies of bond dissociation, combustion, formation, atomisation, sublimation, phase transition, hydration, ionisation, solution; second law, entropy, spontaneity, ΔS(universe), ΔG(system), standard Gibbs energy and equilibrium constant `verify` |
| solutions | Solutions | concentration units (molarity, molality, mole fraction, % by mass/volume), vapour pressure, Raoult's law, ideal and non-ideal solutions, vapour pressure-composition plots, colligative properties (RLVP, ΔTb, ΔTf, osmotic pressure), molar mass from colligative data, abnormal molar mass, van't Hoff factor `verify` |
| chemical-equilibrium | Equilibrium | physical equilibria incl. Henry's law (quoted above), law of chemical equilibrium, Kp, Kc, ΔG and ΔG°, Le Chatelier; ionic: weak/strong electrolytes, ionisation, Arrhenius/Brønsted-Lowry/Lewis acids, ionisation of acids and bases, pH, hydrolysis of salts, buffers, solubility product, common ion effect `verify` |
| redox-electrochemistry | Redox Reactions and Electrochemistry | electron-transfer view, oxidation number, balancing redox; electrolytic and metallic conduction, conductance, molar conductivity vs concentration, Kohlrausch's law; galvanic and electrolytic cells, electrodes, standard electrode potential, emf, Nernst equation (quoted above), Ecell-ΔG relation, dry cell, lead accumulator, fuel cells `verify` (Faraday's laws of electrolysis: not sure they are still named; PYQs still ask them) |
| chemical-kinetics | Chemical Kinetics | rate, factors (concentration, temperature, pressure, catalyst), elementary and complex reactions, order and molecularity, rate law, rate constant, units, differential and integral forms of zero and first order, half-life, effect of temperature, Arrhenius theory, activation energy, collision theory of bimolecular gaseous reactions (quoted above) `verify` |

## 2. Tagged-PYQ counts
Counted from `content/pyq/jee_main/*.json`, `subject == chem`, `chapter != jee-unsorted`. The tagged set is actually papers from 2019, 2024, 2025 **and 2026** (chem tagged per year: 2019 180, 2024 600, 2025 250, 2026 474). I counted all tagged papers (2026 included) because they are the most recent evidence.

Tier cut: 21 chem chapters ranked by tagged count, split into thirds of 7. High = ranks 1 to 7 (>= 79), medium = ranks 8 to 14 (63 to 75), low = ranks 15 to 21 (<= 62).

| Chapter | Total | Rank | Tier | Subtopics |
|---|---|---|---|---|
| redox-electrochemistry | 101 | 4 | high | cells-nernst 40, redox 32, conductance 15, electrolysis 14 |
| chemical-bonding | 98 | 5 | high | vsepr-hybridisation 35, ionic-covalent 23, dipole-hbond 22, mot 18 |
| basic-concepts | 75 | 8 | medium | stoichiometry 40, concentration-terms 19, mole-concept 8, empirical-formula 8 |
| structure-of-atom | 74 | 9 | medium | bohr-spectra 30, quantum-numbers 23, electronic-configuration 11, dual-nature-uncertainty 10 |
| chemical-thermodynamics | 73 | 10 | medium | first-law-enthalpy 52, entropy-gibbs 21 |
| chemical-equilibrium | 67 | 11 | medium | chemical-equilibrium 30, ionic-equilibrium 24, solubility-product 12, le-chatelier 1 |
| chemical-kinetics | 63 | 14 | medium | integrated-rate 27, rate-law-order 18, arrhenius 15, mechanism 3 |
| solutions | 54 | 17 | low | colligative 35, concentration-raoult 16, henry-solubility 3 |

Other chem chapters for the cut: oxygen-compounds 112, goc 110, coordination-compounds 102, hydrocarbons 82, d-f-block 79, nitrogen-compounds 65, p-block 64, biomolecules 62, periodicity 59, purification-characterisation 52, haloalkanes 47, practical-chemistry 37, polymers-everyday 28.

Caveat: subtopic tags are classifier output; spot checks show some mis-tags (a photoelectric question under bohr-spectra, an ionisation-enthalpy question under bohr-spectra, a Raoult's-law VP question under colligative). Treat subtopic splits as rough.

## 3. Mapping gaps
- **Henry's law**: NTA places it under Equilibrium (physical equilibria); our taxonomy has `henry-solubility` under solutions. Sheets: cover it in solutions, cross-reference in equilibrium.
- **Gas laws / states of matter**: not in the NTA units (States of Matter was dropped in the 2024 reduction, `verify`). PV = nRT still appears as a tool in mole concept (volume at STP), thermodynamics and Kp problems; give it one line in basic-concepts, no separate chapter.
- **Ionisation enthalpy** questions get tagged to structure-of-atom; they belong to periodicity.
- **Le Chatelier** has 1 tagged question: the classifier puts most of these under chemical-equilibrium; not a real gap.
- No chapter in this group lacks an NTA topic.
