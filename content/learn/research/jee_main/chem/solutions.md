---
chapter: solutions
name: Solutions
nta_topics: ["Solutions: different methods of expressing the concentration of solutions (molality, molarity, mole fraction, percentage by volume and mass both); vapour pressure of solutions and Raoult's law; ideal and non-ideal solutions, vapour pressure-composition plots for ideal and non-ideal solutions; colligative properties of dilute solutions: relative lowering of vapour pressure, depression of freezing point, elevation of boiling point and osmotic pressure; determination of molecular mass using colligative properties; abnormal value of molar mass, van't Hoff factor and its significance (Careers360 summary; only 'Colligative properties of dilute solutions' confirmed verbatim; rest verify). Henry's law sits in the NTA Equilibrium unit."]
ncert: ["XII: Solutions"]
reference_books: ["P. Bahadur, Numerical Chemistry: Dilute Solutions and Colligative Properties", "O.P. Tandon, Physical Chemistry: Solutions"]
tier: low
confidence: high
---
## Subtopics (revision order)
- concentration-raoult: concentration terms (recap from basic-concepts), Raoult's law, vapour and liquid composition, ideal vs non-ideal, azeotropes.
- colligative: RLVP, ΔTb, ΔTf, osmotic pressure, molar mass determination, van't Hoff factor, degree of dissociation/association.
- henry-solubility: Henry's law, gas solubility vs pressure and temperature (NTA places it under Equilibrium).

## Must-know formulas
### Raoult's law and vapour pressure
**Raoult (volatile components)**: $p_A=x_Ap_A^\circ$, $p_{total}=x_Ap_A^\circ+x_Bp_B^\circ=p_B^\circ+(p_A^\circ-p_B^\circ)x_A$.
**Vapour composition (Dalton)**: $y_A=\dfrac{p_A}{p_{total}}$; also $\dfrac1{p_{total}}=\dfrac{y_A}{p_A^\circ}+\dfrac{y_B}{p_B^\circ}$.
**Relative lowering (non-volatile solute)**: $\dfrac{p^\circ-p}{p^\circ}=i\,x_{solute}$; dilute: $\approx i\dfrac{n_2}{n_1}=i\dfrac{w_2M_1}{w_1M_2}$.
**Exact form (no dilute approximation)**: $\dfrac{p^\circ-p}{p}=i\dfrac{n_2}{n_1}$.
### Colligative properties
**Boiling-point elevation**: $\Delta T_b=i\,K_b\,m$.
**Freezing-point depression**: $\Delta T_f=i\,K_f\,m$.
**Constants for water**: $K_b=0.52$ K kg mol$^{-1}$, $K_f=1.86$ K kg mol$^{-1}$ (use paper's values).
**Molar mass from ΔT**: $M_2=\dfrac{1000\,K\,w_2}{\Delta T\,w_1}$ ($w$ in g, non-electrolyte).
**Kb from solvent data**: $K_b=\dfrac{RT_b^2M_1}{1000\,\Delta_{vap}H}$ ($M_1$ in g mol$^{-1}$, ΔH in J mol$^{-1}$); same form for $K_f$ with $T_f$ and $\Delta_{fus}H$.
**Osmotic pressure**: $\pi=iCRT=i\dfrac{n_2}{V}RT$; $R=0.0821$ L atm K$^{-1}$mol$^{-1}$ or $0.083$ L bar K$^{-1}$mol$^{-1}$.
**Molar mass from π**: $M_2=\dfrac{w_2RT}{\pi V}$.
**Osmosis across a membrane**: net $\pi=(\sum iC_{side1}-\sum iC_{side2})RT$; solvent flows to the side with higher $iC$.
### van't Hoff factor
**Definition**: $i=\dfrac{\text{observed colligative property}}{\text{calculated (no dissociation)}}=\dfrac{\text{normal molar mass}}{\text{observed molar mass}}$.
**Dissociation into n ions**: $i=1+(n-1)\alpha$, $\alpha=\dfrac{i-1}{n-1}$.
**Association of n molecules**: $i=1-\alpha\left(1-\tfrac1n\right)$; dimer: $i=1-\tfrac{\alpha}2$.
### Henry's law
**Henry's law**: $p=K_H\,x_{gas}$: larger $K_H$ = lower solubility at a given pressure; $K_H$ increases with temperature (solubility falls).

## Facts, trends and reactions
**Ideal vs non-ideal**
| Type | Interactions | ΔH_mix, ΔV_mix | Deviation | Azeotrope | Examples |
|---|---|---|---|---|---|
| Ideal | A-B = A-A, B-B | 0, 0 | none | none | benzene + toluene, n-hexane + n-heptane, bromoethane + chloroethane |
| Positive | A-B weaker | > 0, > 0 | p above Raoult line | minimum boiling | ethanol + water, ethanol + acetone, acetone + CS2 |
| Negative | A-B stronger | < 0, < 0 | p below Raoult line | maximum boiling | chloroform + acetone (H bond), HNO3 + water, HCl + water, phenol + aniline |

- Ethanol-water azeotrope ≈ 95% ethanol (minimum boiling); HNO3-water azeotrope ≈ 68% HNO3 (maximum boiling).
- Colligative properties depend on number of solute particles, not their nature.
- Osmotic pressure is the preferred method for macromolecules (proteins, polymers): measurable at room temperature, large value even for small molar concentration.
- Isotonic solutions have equal osmotic pressure; 0.9% NaCl (saline) is isotonic with blood; hypertonic outside cells -> plasmolysis (shrink), hypotonic -> swelling.
- Reverse osmosis: apply pressure greater than π on the solution side (desalination).
- i for strong electrolytes approaches the ideal value (NaCl -> 2, K2SO4 -> 3, K4[Fe(CN)6] -> 5) as dilution increases; association in benzene: acetic acid dimerises (i < 1).
- Henry's law uses: soda bottles sealed under CO2 pressure, scuba bends (N2), low O2 at altitude (anoxia).

## Standard results and shortcuts
- For same molality, ΔT ratio = ratio of $iK$ values; for the same solute in two solvents, $\Delta T_A/\Delta T_B=K_A/K_B$.
- Equimolal aqueous solutions: colligative property order follows i: Al2(SO4)3 (5) > K3[Fe(CN)6] (4) > CaCl2, Na2SO4 (3) > NaCl, KCl (2) > glucose, urea (1).
- Highest boiling point / lowest freezing point / lowest vapour pressure = largest $i\,m$.
- $A_2B$ 30% ionised: $i=1+2(0.3)=1.6$. $MX_2$ with M_normal/M_obs = 164/65.6 = 2.5 gives α = 75%.
- In an ideal binary mixture the vapour is richer in the more volatile component.

## Method templates
1. **Colligative numerical**: get $m$ (or C), multiply by $i$ (from α or complete dissociation), apply $K$; for molar mass invert.
2. **Raoult with two volatile liquids**: write $p_{total}$ at two compositions -> two equations in $p_A^\circ$, $p_B^\circ$.
3. **Degree of dissociation from abnormal molar mass**: $i=M_{normal}/M_{obs}$, then $\alpha=(i-1)/(n-1)$.
4. **Membrane problems**: compute $\sum iC$ on each side (complete dissociation unless told otherwise), subtract, multiply by RT.
5. **Kb/Kf from enthalpy**: plug $T$ in K, $M_1$ in g mol$^{-1}$, enthalpy in J mol$^{-1}$; the 1000 converts g to kg.

## Common traps and misconceptions
- Molality (per kg solvent) in ΔT formulas, molarity in π.
- Freezing point is DEPRESSED (ΔTf positive means new Tf = Tf° - ΔTf).
- Higher $K_H$ means LESS soluble (it is p/x, not x/p).
- Count all ions: K4[Fe(CN)6] gives 5 particles, FeCl3 gives 4.
- Association (benzoic or acetic acid in benzene) makes i < 1 and observed molar mass larger.
- RLVP depends on mole fraction of solute, not molality, unless dilute.
- R value must match π units (atm vs bar vs Pa).

## How JEE Main asks it
Numerical value: i from % ionisation, α from observed molar mass, osmotic pressure difference across a membrane, ΔTb ratios, Raoult two-composition problems, molar mass of a protein from π. MCQ: order of i with dilution, statement pairs on Henry's constant, graphs of log p vs log x (Henry), positive/negative deviation identification, effect of adding solute on freezing point.

## PYQ evidence
54 tagged: colligative 35, concentration-raoult 16, henry-solubility 3 (some Raoult questions tagged colligative).
- jee_main-20250129s1-q75: "If $A_{2}B$ is 30% ionised in an aqueous solution, then the value of van't Hoff factor (i) is ___ $\times 10^{-1}$." (answer 16)
- jee_main-20250124s2-q72: "The observed and normal molar masses of compound $MX_{2}$ are 65.6 and 164 respectively. The percent degree of ionisation of $MX_{2}$ is ___." (answer 75)
- jee_main-20240405s1-q55: "An artificial cell is made by encapsulating 0.2M glucose solution within a semipermeable membrane. The osmotic pressure developed when the artificial cell is placed within a 0.05M solution of NaCl at 300 K is ___" (net 0.1 M × 0.0821 × 300 ≈ 2.46 atm; key 25, i.e. × 10^-1)
- jee_main-20240201s1-q43: "We have three aqueous solutions of NaCl labelled as 'A', 'B' and 'C' with concentration 0.1 M, 0.01 M and 0.001 M, respectively. The value of van't Haft factor i for these solutions will be in the order."
- jee_main-20190408s2-q45: "For the solution of the gases w, x, y and z in water at 298 K, the Henry's law constants ($K_H$) are 0.5, 2, 35 and 40 kbar, respectively. The correct plot for the given data is:"

## Figures worth drawing
- Vapour pressure vs mole fraction: ideal (straight lines), positive deviation (bulge up), negative deviation (dip down).
- Boiling/freezing point shift on a p-T phase diagram of solvent vs solution.
- Osmosis/reverse osmosis U-tube with semipermeable membrane.
- Henry's law: p vs x straight lines with slopes K_H.

## Needs verification
- NTA placement of Henry's law: Careers360 excerpt puts it in Equilibrium; our taxonomy puts it here. Sheet should cross-reference.
- Ethanol + water as the standard positive-deviation example: NCERT lists it; azeotrope percentages (95%, 68%) quoted from memory, approximate.
- Whether NTA still lists "vapour pressure-composition plots" explicitly (recalled).
