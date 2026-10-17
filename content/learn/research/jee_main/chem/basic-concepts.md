---
chapter: basic-concepts
name: Some Basic Concepts of Chemistry
nta_topics: ["Some Basic Concepts in Chemistry: matter and its nature, Dalton's atomic theory; concept of atom, molecule, element and compound; laws of chemical combination; atomic and molecular masses, mole concept, molar mass, percentage composition, empirical and molecular formulae; chemical equations and stoichiometry (summary of Careers360 mirror; only 'Dalton's atomic theory; Concept of atom, molecule, element, and compound' confirmed verbatim; rest verify)"]
ncert: ["XI: Some Basic Concepts of Chemistry"]
reference_books: ["P. Bahadur, Numerical Chemistry: Mole Concept", "R.C. Mukherjee, Modern Approach to Chemical Calculations: Mole Concept; Equivalent Concept"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- mole-concept: mole, Avogadro number, atomic/molecular mass, counting atoms in a given mass/volume; Dalton's theory and laws of chemical combination (statement questions).
- empirical-formula: percentage composition, empirical and molecular formula from mass %.
- stoichiometry: balanced equations, limiting reagent, % yield, mixture analysis (heating carbonates), gas volumes at STP.
- concentration-terms: molarity, molality, mole fraction, %w/w, %w/v, ppm, density conversions, dilution and mixing, volume strength of H2O2.

## Must-know formulas
### Mole concept
**Moles**: $n=\dfrac{m}{M}=\dfrac{N}{N_A}=\dfrac{V_{gas}}{V_m}$: $N_A=6.022\times10^{23}\,\text{mol}^{-1}$.
**Molar volume**: $V_m=22.4\ \text{L mol}^{-1}$ at STP (273.15 K, 1 atm, old convention); $22.7\ \text{L mol}^{-1}$ at 273.15 K, 1 bar (IUPAC STP). Use the value the paper gives; most JEE papers still use 22.4 L.
**Ideal gas (tool only)**: $pV=nRT$, $R=8.314\ \text{J K}^{-1}\text{mol}^{-1}=0.0821\ \text{L atm K}^{-1}\text{mol}^{-1}$.
**Atoms in a sample**: $N_{atoms}=n\times(\text{atoms per formula unit})\times N_A$.
**amu**: $1\ \text{u}=\tfrac{1}{12}$ mass of one C-12 atom $=1.66\times10^{-24}$ g $=1/N_A$ g.
**Average atomic mass**: $\bar M=\sum x_iM_i$ (isotope fractions $x_i$).
### Composition and formulae
**Mass %**: $\%X=\dfrac{(\text{atoms of }X)\times M_X}{M_{compound}}\times100$.
**Molecular formula**: $(\text{EF})_n$, $n=\dfrac{M}{M_{EF}}$, $n$ an integer.
**Vapour density**: $M=2\times VD$ (gas).
### Stoichiometry
**Limiting reagent**: smallest $\dfrac{n_i}{\nu_i}$ (moles divided by stoichiometric coefficient).
**% yield**: $\dfrac{\text{actual}}{\text{theoretical}}\times100$.
**Purity**: moles of pure substance $=\dfrac{m\times(\%\text{purity}/100)}{M}$.
### Concentration terms
**Molarity**: $M=\dfrac{n_{solute}}{V_{solution}(\text{L})}$ (temperature dependent).
**Molality**: $m=\dfrac{n_{solute}}{w_{solvent}(\text{kg})}$ (temperature independent).
**Mole fraction**: $x_A=\dfrac{n_A}{\sum n}$, $\sum x=1$.
**Molarity from %w/w and density**: $M=\dfrac{10\,x\,d}{M_{solute}}$: $x$ = %w/w, $d$ in g mL$^{-1}$.
**Molarity to molality**: $m=\dfrac{1000\,M}{1000\,d-M\,M_{solute}}$: $d$ in g mL$^{-1}$.
**Mole fraction to molality (aqueous)**: $m=\dfrac{1000\,x_{solute}}{x_{solvent}\,M_{solvent}}$.
**ppm**: $\dfrac{\text{mass of solute}}{\text{mass of solution}}\times10^6$.
**Dilution**: $M_1V_1=M_2V_2$. **Mixing (same solute)**: $M_{mix}=\dfrac{M_1V_1+M_2V_2}{V_1+V_2}$ (volumes additive).
**Normality**: $N=M\times n_f$ (n-factor); equivalents react 1:1.
**Volume strength of H2O2**: $\text{vol. strength}=11.2\times M=5.6\times N$ (at STP, 22.4 L convention): from $2\text{H}_2\text{O}_2\to2\text{H}_2\text{O}+\text{O}_2$.

## Facts, trends and reactions
- Laws of chemical combination: conservation of mass (Lavoisier), definite proportions (Proust), multiple proportions (Dalton), gaseous volumes (Gay-Lussac), Avogadro's law.
- Dalton postulates and which are now wrong: atoms are indivisible (wrong: subatomic particles), all atoms of an element identical in mass (wrong: isotopes), atoms of different elements differ (correct), compounds form in fixed simple ratios (correct), atoms are neither created nor destroyed in reactions (correct).
- Mass vs weight: mass = amount of matter (constant); weight = gravitational force (varies). Temperatures below 0 K are impossible (asked as a statement in jee_main-20250129s1-q66).
- Heating carbonates: $\text{CaCO}_3\to\text{CaO}+\text{CO}_2$, $\text{MgCO}_3\to\text{MgO}+\text{CO}_2$ (residue = oxides).
- Significant figures: trailing zeros after a decimal count; leading zeros never count; exact numbers have infinite sig figs.

## Standard results and shortcuts
- 1 M H2O2 = 11.2 volume = 34 g L$^{-1}$ = 3.4 % w/v.
- 18 g water = 1 mol = $N_A$ molecules = $3N_A$ atoms.
- Molality > molarity for dilute aqueous solutions (density near 1, solvent mass < solution volume in kg).
- For mixtures losing gas on heating, solve two unknowns with mass balance: $x+y=\text{initial mass}$ and mass of residues = final mass.

## Method templates
1. **Count atoms**: grams -> moles (divide by M) -> multiply by atoms per formula unit; compare in units of $N_A$.
2. **Limiting reagent**: compute $n/\nu$ for each reactant; the smallest decides product moles; product moles = (n/ν)min × ν(product).
3. **Empirical formula**: % -> divide by atomic mass -> divide by smallest -> multiply to integers (watch 1.5, 1.33, 1.25 multipliers) -> scale by $M/M_{EF}$.
4. **Concentration conversion**: assume 1 L solution (for M given) or 100 g solution (for %w/w given), get mass of solute and solvent from density, then compute the asked term.
5. **Mixture by heating**: let mass of each component be x, y; write residue masses; two equations.
6. **Redox/titration stoichiometry**: equivalents of oxidant = equivalents of reductant (links to redox chapter).

## Common traps and misconceptions
- Molarity uses volume of SOLUTION; molality uses mass of SOLVENT (in kg). Subtract solute mass from solution mass.
- STP convention: 22.4 L (1 atm) vs 22.7 L (1 bar); read the paper (e.g. jee_main-20260404s2-q51 gives 90.8 L of H2 at STP = 4 mol using 22.7 L).
- Counting "atoms" vs "molecules": sucrose C12H22O11 has 45 atoms per molecule.
- Dilution never changes moles of solute; mixing two different solutes does not average molarities.
- Mass % of an element in a hydrate includes the water of crystallisation.
- Mg/Ca carbonate mixtures: mass lost is CO2 only.

## How JEE Main asks it
Mostly numerical-value (integer) questions: molarity from % purity and specific gravity, molarity to molality with density, mixing solutions, limiting reagent product amount, mixture composition by heating. MCQ: statements on Dalton's theory, mass vs weight; match list of mass vs number of atoms; order of number of atoms in samples.

## PYQ evidence
75 tagged: stoichiometry 40, concentration-terms 19, mole-concept 8, empirical-formula 8 (subtopic tags rough).
- jee_main-20240131s2-q51: "The molarity of 1L orthophosphoric acid $H_{3}PO_{4}$ having 70% purity by weight (specific gravity 1.54 g cm$^{-3}$) is ___ M." (answer 11)
- jee_main-20240409s1-q51: "Molarity (M) of an aqueous solution containing x g of anhyd. CuSO₄ in 500 mL solution at 32°C is $2 \times 10^{-1}$M. Its molality will be ___ $\times 10^{-3}$ m. (nearest integer). [Given density of the solution = 1.25 g/mL]" (answer 164)
- jee_main-20240131s2-q31: "A sample of CaCO₃ and MgCO₃ weighed 2.21 g is ignited to constant weight of 1.152 g. The composition of the mixture is:"
- jee_main-20250122s2-q72: "20 mL of 2 M NaOH solution is added to 400 mL of 0.5 M NaOH solution. The final concentration of the solution is ___ $\times 10^{-2}$M." (answer 57)
- jee_main-20240405s1-q31: "An organic compound has 42.1% carbon, 6.4% hydrogen and a remainder is oxygen. If its molecular weight is 342, then its molecular formula is:"

## Figures worth drawing
- Mole map: mass <-> moles <-> particles <-> gas volume (arrows labelled ÷M, ×N_A, ×22.4/22.7).
- Concentration conversion table: rows M, m, x, %w/w, ppm with the "assume 1 L / 100 g" starting point.
- Empirical-formula worked layout (columns: %, ÷ atomic mass, ÷ smallest, integer).

## Needs verification
- Whether the NTA unit still lists "laws of chemical combination" and "significant figures" explicitly (recalled; Careers360 summary did not quote them).
- Volume-strength factor uses 22.4 L; if a paper uses 22.7 L the factor becomes 11.35. State on the sheet that 11.2 assumes 1 atm STP.
