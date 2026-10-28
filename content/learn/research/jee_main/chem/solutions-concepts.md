---
chapter: solutions
name: Solutions
nta_topics: ["Solutions (2026 reduced JEE Main list): methods of expressing concentration (molality, molarity, mole fraction, % by volume, % by mass); vapour pressure of solutions and Raoult's law; ideal and non-ideal solutions, vapour pressure-composition plots; colligative properties of dilute solutions (relative lowering of vapour pressure, depression of freezing point, elevation of boiling point, osmotic pressure); determination of molecular mass using colligative properties; abnormal molar mass, van't Hoff factor. Henry's law is listed under Equilibrium in the NTA list (verify)."]
status: coverage checklist for the cheat sheet, not the sheet itself
---

# Solutions: JEE Main concept coverage checklist

Built from `solutions.md` (the brief) and checked against the PYQ evidence in the brief. Items marked (verify) are from memory or from a source that disagreed; check them before they go on the sheet.

## 1. Concept map (teaching order)

1. **Solution, solute, solvent.** A homogeneous mixture; the solvent is the component present in larger amount. Solutions can be gas, liquid or solid.
2. **Concentration by mass.** Mass percent (w/w) = mass of solute / mass of solution $\times 100$; w/v % = mass of solute / volume of solution $\times 100$; ppm = parts per million by mass.
3. **Concentration by volume.** Volume percent = volume of solute / volume of solution $\times 100$. Volumes are not always additive.
4. **Molarity.** Moles of solute per litre of solution. Depends on temperature (volume changes).
5. **Molality.** Moles of solute per kilogram of solvent. Independent of temperature.
6. **Mole fraction.** Moles of one component / total moles. The mole fractions of all components add to 1.
7. **Normality (recap from basic concepts).** Gram equivalents per litre; needed only where a question uses it.
8. **Conversions between concentration terms.** Molality from mole fraction; molarity from molality and density.
9. **Vapour pressure.** Pressure of the vapour in equilibrium with the liquid at a given temperature. Increases with temperature.
10. **Volatile and non-volatile components.** Volatile liquids contribute measurable vapour pressure; a non-volatile solute contributes none.
11. **Raoult's law (ideal solutions, volatile components).** Partial pressure of a component equals its mole fraction times its pure vapour pressure.
12. **Dalton's law in solutions.** Total pressure is the sum of partial pressures; vapour mole fraction is the partial pressure divided by the total.
13. **Vapour pressure-composition plots.** Ideal solutions give straight lines; the total pressure varies linearly with $x_A$.
14. **Ideal solution properties.** $\Delta H_{mix}=0$, $\Delta V_{mix}=0$, and $\Delta G_{mix}<0$ because $\Delta S_{mix}>0$ (mixing is spontaneous).
15. **Non-ideal solutions: positive deviation.** Like-unlike interactions are weaker; $\Delta H_{mix}>0$, $\Delta V_{mix}>0$; vapour pressure is above the Raoult line.
16. **Non-ideal solutions: negative deviation.** Like-unlike interactions are stronger (for example hydrogen bonding); $\Delta H_{mix}<0$, $\Delta V_{mix}<0$; vapour pressure is below the Raoult line.
17. **Azeotropes.** Mixtures that boil at a fixed composition, so simple distillation cannot separate them past that point. Minimum-boiling azeotropes come from positive deviation; maximum-boiling azeotropes come from negative deviation.
18. **Henry's law.** Solubility of a gas in a liquid is proportional to the partial pressure of the gas above the liquid.
19. **Effect of temperature on gas solubility.** Gas solubility falls as temperature rises, so $K_H$ increases.
20. **Colligative properties.** Properties that depend only on the number of solute particles, not on their identity; there are four: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, osmotic pressure.
21. **Relative lowering of vapour pressure (RLVP).** The fractional drop in vapour pressure equals the mole fraction of the solute (for a non-volatile solute, dilute).
22. **Elevation of boiling point.** $\Delta T_b$ is proportional to molality; a solution boils at a higher temperature than the pure solvent.
23. **Depression of freezing point.** $\Delta T_f$ is proportional to molality; the solution freezes at a lower temperature. Freezing point depression is the basis of antifreeze.
24. **Molal constants $K_b$ and $K_f$.** Properties of the solvent; their units are K kg mol$^{-1}$.
25. **Osmosis and semipermeable membranes.** Solvent flows from the dilute side to the concentrated side through a membrane that lets solvent through but not solute.
26. **Osmotic pressure.** The pressure that just stops osmosis; it depends on concentration and temperature.
27. **Isotonic, hypertonic and hypotonic solutions.** Isotonic solutions have equal osmotic pressure; the saline (0.9% NaCl) solution is isotonic with blood.
28. **Plasmolysis and reverse osmosis.** Cells shrink in a hypertonic solution; reverse osmosis applies pressure above the osmotic pressure to force solvent through the membrane (desalination).
29. **Abnormal molar mass and van't Hoff factor.** Electrolytes dissociate and association lowers the particle count; the van't Hoff factor $i$ corrects every colligative formula.
30. **Degree of dissociation and association.** The fraction of solute that dissociates or associates; both are found from $i$.
31. **Molar mass by colligative properties.** Any colligative property can be inverted to give the molar mass of an unknown solute.

## 2. Formulas, conditions and units

Symbols: $w_1$, $w_2$ mass of solvent and solute (g); $n_1$, $n_2$ moles of solvent and solute; $M_1$, $M_2$ molar masses (g mol$^{-1}$); $V$ volume of solution (L); $d$ density (g mL$^{-1}$ or g cm$^{-3}$).

**Concentration terms**

- Molarity: $M=\dfrac{n_2}{V\,(\text{L})}$, unit mol L$^{-1}$; temperature dependent.
- Molality: $m=\dfrac{n_2}{w_1\,(\text{kg})}=\dfrac{1000\,n_2}{w_1\,(\text{g})}$, unit mol kg$^{-1}$; temperature independent.
- Mole fraction: $x_2=\dfrac{n_2}{n_1+n_2}$; dimensionless.
- Mass percent: $\dfrac{w_2}{w_2+w_1}\times100$.
- Conversion from molarity to molality: $m=\dfrac{1000\,M}{1000\,d-M M_2}$ ($d$ in g mL$^{-1}$).
- Conversion from mole fraction to molality: $m=\dfrac{1000\,x_2}{x_1 M_1}$.
- Conversion from molality to mole fraction: $x_2=\dfrac{m M_1}{1000+m M_1}$.

**Raoult's law and vapour pressure**

- Ideal, volatile components: $p_A=x_Ap_A^\circ$; $p_{total}=x_Ap_A^\circ+x_Bp_B^\circ=p_B^\circ+(p_A^\circ-p_B^\circ)x_A$ (with $x_A+x_B=1$).
- Vapour composition: $y_A=\dfrac{p_A}{p_{total}}$; also $\dfrac{1}{p_{total}}=\dfrac{y_A}{p_A^\circ}+\dfrac{y_B}{p_B^\circ}$.
- Relative lowering (non-volatile solute): $\dfrac{p^\circ-p_s}{p^\circ}=x_2$ for an ideal dilute solution; for an electrolyte multiply by $i$: $\dfrac{p^\circ-p_s}{p^\circ}=i\,x_2$.
- Exact form (no dilute approximation): $\dfrac{p^\circ-p_s}{p_s}=i\dfrac{n_2}{n_1}$; this is the form that is exact for the mole-number ratio.
- Dilute approximation: $\dfrac{p^\circ-p_s}{p^\circ}\approx i\dfrac{n_2}{n_1}=i\dfrac{w_2M_1}{w_1M_2}$.

**Colligative formulas (with van't Hoff factor)**

- Elevation of boiling point: $\Delta T_b=i\,K_b\,m$; boiling point of solution $=T_b^\circ+\Delta T_b$.
- Depression of freezing point: $\Delta T_f=i\,K_f\,m$; freezing point of solution $=T_f^\circ-\Delta T_f$.
- Osmotic pressure: $\pi=iCRT=i\dfrac{n_2}{V}RT$, with $C$ in mol L$^{-1}$, $T$ in K.
- R values: $R=0.0821$ L atm K$^{-1}$ mol$^{-1}$ (pressure in atm); $R=0.0831$ L bar K$^{-1}$ mol$^{-1}$ (pressure in bar); $R=8.314$ J K$^{-1}$ mol$^{-1}$ (SI, pressure in Pa). The unit of R must match the unit of $\pi$.
- Net osmotic pressure across a membrane: $\pi_{net}=\left(\sum iC_{\text{side 1}}-\sum iC_{\text{side 2}}\right)RT$; solvent flows toward the side with the larger $\sum iC$.

**Molar mass from colligative properties (non-electrolyte, $i=1$)**

- From boiling point: $M_2=\dfrac{1000\,K_b\,w_2}{\Delta T_b\,w_1}$ ($w$ in g).
- From freezing point: $M_2=\dfrac{1000\,K_f\,w_2}{\Delta T_f\,w_1}$.
- From osmotic pressure: $M_2=\dfrac{w_2RT}{\pi V}$ ($V$ in L, $\pi$ and $R$ in matching units).
- From relative lowering: $M_2=\dfrac{w_2M_1}{w_1}\cdot\dfrac{p^\circ}{p^\circ-p_s}$ (dilute form).

**Molal constants from solvent data**

- $K_b=\dfrac{R\,T_b^2\,M_1}{1000\,\Delta_{vap}H}$ with $R=8.314$ J K$^{-1}$ mol$^{-1}$, $T_b$ in K, $M_1$ in g mol$^{-1}$, $\Delta_{vap}H$ in J mol$^{-1}$. Check: for water, $T_b=373$ K, $M_1=18$, $\Delta_{vap}H=40.7$ kJ mol$^{-1}$ gives $K_b\approx0.51$ K kg mol$^{-1}$.
- $K_f=\dfrac{R\,T_f^2\,M_1}{1000\,\Delta_{fus}H}$, same units, with the fusion enthalpy.

**Henry's law**

- $p=K_H\,x_{gas}$ (pressure of the gas above the liquid equals $K_H$ times its mole fraction in the liquid).
- Units: $K_H$ in bar, kbar or atm, matching the pressure unit. A larger $K_H$ means less gas dissolves at a given pressure (because $x=p/K_H$).
- Valid for dilute solutions, for gases that do not react with the solvent, and at moderate pressure. HCl and NH$_3$ in water do not follow it (they react).

**van't Hoff factor and degree of change**

- Definition: $i=\dfrac{\text{observed colligative property}}{\text{calculated colligative property assuming no dissociation or association}}=\dfrac{\text{normal molar mass}}{\text{observed molar mass}}$.
- Dissociation into $n$ particles total (for example $A_xB_y$ gives $x+y=n$ ions): $i=1+(n-1)\alpha$; $\alpha=\dfrac{i-1}{n-1}$.
- Association of $n$ molecules: $i=1-\alpha\left(1-\dfrac1n\right)$; for dimers $i=1-\dfrac{\alpha}{2}$; $\alpha=2(1-i)$.
- Complete dissociation ($\alpha=1$): $i$ equals the number of ions produced per formula unit. Complete dimerisation gives $i=0.5$.

## 3. Facts, exceptions, trends and standard values

**Ideal and non-ideal solutions (summary table)**

| Type | Interactions | $\Delta H_{mix}$, $\Delta V_{mix}$ | Deviation from Raoult | Azeotrope | Examples |
|---|---|---|---|---|---|
| Ideal | A-B = A-A = B-B | 0, 0 | none | none | benzene + toluene; n-hexane + n-heptane; bromoethane + chloroethane |
| Positive | A-B weaker | > 0, > 0 | total p above line | minimum boiling | ethanol + water; ethanol + acetone; acetone + CS$_2$ (verify the ethanol-acetone and acetone-CS$_2$ classifications) |
| Negative | A-B stronger | < 0, < 0 | total p below line | maximum boiling | chloroform + acetone (H-bond); HNO$_3$ + water; HCl + water; phenol + aniline (verify) |

**Azeotropes (values approximate)**

- Ethanol + water: minimum-boiling azeotrope, about 95.6% ethanol by mass, boils at about 78 °C (verify exact figure). Ordinary distillation cannot give absolute ethanol.
- HNO$_3$ + water: maximum-boiling azeotrope, about 68% HNO$_3$ by mass (verify).
- HCl + water: maximum-boiling azeotrope, about 20% HCl (verify).
- At the azeotrope composition the vapour and the liquid have the same composition.

**Trends and key statements**

- Colligative properties depend on the number of solute particles, not their nature. Equimolal solutions of NaCl and glucose differ in $\Delta T$ because NaCl gives two ions.
- Higher boiling point, lower freezing point and lower vapour pressure all follow the largest $i\,m$.
- Osmotic pressure is the preferred method for macromolecules (proteins, polymers): it is measurable at room temperature and gives a large signal even for a small molar concentration.
- Isotonic solutions: equal osmotic pressure. 0.9% w/v NaCl is isotonic with blood. Hypertonic outside a cell causes plasmolysis (shrinking); hypotonic causes swelling.
- Reverse osmosis: pressure above $\pi$ is applied on the solution side to push solvent out (desalination, water purification).
- As an electrolyte is diluted, its $i$ approaches the full ideal value: NaCl to 2, K$_2$SO$_4$ to 3, K$_4$[Fe(CN)$_6$] to 5. Weak electrolytes stay below the full value.
- Association in benzene: acetic acid and benzoic acid dimerise, so $i<1$ and the observed molar mass is larger than the formula mass.
- Henry's law gas uses: carbonated drinks sealed under CO$_2$ pressure (foam on opening); scuba-diver decompression (N$_2$ comes out of blood, bends); low O$_2$ solubility at altitude.
- Gas solubility decreases with temperature; the dissolution of gases is usually exothermic.
- In an ideal binary liquid mixture the vapour is richer in the more volatile component than the liquid is.

**Standard molal constants (common solvents; verify each before printing)**

| Solvent | Boiling point (K) | $K_b$ (K kg mol$^{-1}$) | Freezing point (K) | $K_f$ (K kg mol$^{-1}$) |
|---|---|---|---|---|
| Water | 373.15 | 0.52 (JEE papers use 0.52 or 0.512) | 273.15 | 1.86 |
| Benzene | 353.2 | 2.53 | 278.6 | 5.12 |
| Ethanol | 351.4 | 1.22 | 159 | about 2.0 (verify) |
| Acetic acid | 391.2 | 3.07 | 289.8 | 3.90 |
| Carbon tetrachloride | 350.0 | 5.03 | 250.5 | 29.8 |
| Camphor | 480.9 | about 5.95 (verify) | 452 | 39.7 |
| Phenol | 455 | 3.04 | 316 | 7.27 |

When a question gives its own $K$ value, use that value, not the table.

**Standard example values used in the checklist**

- $p^\circ$ of water at 298 K is about 23.8 mmHg (verify; use the value printed in a question).
- Equimolal aqueous solutions, ordered by $i$: Al$_2$(SO$_4$)$_3$ (5) > K$_3$[Fe(CN)$_6$] (4) > CaCl$_2$, Na$_2$SO$_4$ (3) > NaCl, KCl (2) > glucose, urea (1).

## 4. Reactions used in the chapter (balanced)

These are the equations that appear in the chapter. Most are dissociation, association or dissolution steps.

1. Dissociation of NaCl: $\mathrm{NaCl(aq)\rightarrow Na^+(aq)+Cl^-(aq)}$ ($i=2$ at full dissociation).
2. Dissociation of CaCl$_2$: $\mathrm{CaCl_2(aq)\rightarrow Ca^{2+}(aq)+2Cl^-(aq)}$ ($i=3$).
3. Dissociation of K$_2$SO$_4$: $\mathrm{K_2SO_4(aq)\rightarrow 2K^+(aq)+SO_4^{2-}(aq)}$ ($i=3$).
4. Dissociation of Al$_2$(SO$_4$)$_3$: $\mathrm{Al_2(SO_4)_3(aq)\rightarrow 2Al^{3+}(aq)+3SO_4^{2-}(aq)}$ ($i=5$).
5. Dissociation of K$_4$[Fe(CN)$_6$]: $\mathrm{K_4[Fe(CN)_6](aq)\rightarrow 4K^+(aq)+[Fe(CN)_6]^{4-}(aq)}$ ($i=5$).
6. Generic partial dissociation of A$_2$B: $\mathrm{A_2B\rightleftharpoons 2A^+ + B^{2-}}$ ($n=3$, $i=1+2\alpha$ with $\alpha$ the fraction dissociated).
7. Generic partial dissociation of MX$_2$: $\mathrm{MX_2\rightleftharpoons M^{2+}+2X^-}$ ($n=3$; $\alpha=(i-1)/2$).
8. Dimerisation of acetic acid in benzene: $\mathrm{2CH_3COOH\rightleftharpoons (CH_3COOH)_2}$ (association; $i<1$).
9. Dimerisation of benzoic acid in benzene: $\mathrm{2C_6H_5COOH\rightleftharpoons (C_6H_5COOH)_2}$.
10. Dissolution of CO$_2$ (Henry's law): $\mathrm{CO_2(g)\rightleftharpoons CO_2(aq)}$ (a true physical equilibrium; the hydration to H$_2$CO$_3$ is a separate step).
11. Dissolution of HCl (not Henry's law; it reacts): $\mathrm{HCl(g)+H_2O(l)\rightarrow H_3O^+(aq)+Cl^-(aq)}$.
12. Dissolution of NH$_3$ (reacts with water, so Henry's law does not hold): $\mathrm{NH_3(g)+H_2O(l)\rightleftharpoons NH_4^+(aq)+OH^-(aq)}$.

No chemical reaction is involved in Raoult's law, osmosis, or the colligative effects; those questions are about particle counting and mole fraction.

## 5. Shortcuts and method templates for numericals

1. **Colligative numerical.** Compute molality (or molarity for osmotic pressure), multiply by $i$ (from $\alpha$ or from complete ionisation), multiply by $K$ (or $R T$). For molar mass, invert the formula.
2. **Raoult with two volatile liquids.** Write $p_{total}$ at two compositions; this gives two linear equations in $p_A^\circ$ and $p_B^\circ$. Solve by subtraction: the difference in total pressure divided by the difference in $x_A$ gives $p_A^\circ-p_B^\circ$.
3. **Degree of dissociation from abnormal molar mass.** $i=M_{normal}/M_{obs}$, then $\alpha=(i-1)/(n-1)$.
4. **Degree of association.** $i=M_{normal}/M_{obs}$, then $\alpha=2(1-i)$ for dimers; for $n$-mers use $\alpha=(1-i)/(1-1/n)$.
5. **Membrane problems.** Compute $\sum iC$ on each side (complete dissociation unless told otherwise), subtract, multiply by $RT$.
6. **$K_b$ or $K_f$ from enthalpy.** Use $T$ in K, $M_1$ in g mol$^{-1}$, enthalpy in J mol$^{-1}$, and the factor 1000 to convert g to kg.
7. **Same solute in two solvents.** $\dfrac{\Delta T_A}{\Delta T_B}=\dfrac{K_A}{K_B}$ at the same molality.
8. **Ratio of two solutes in one solvent at the same $\Delta T$.** Their molalities are in inverse ratio to their $i$ values.
9. **Osmotic pressure of a mixture.** Add all $iC$ values first, then multiply by $RT$ once.
10. **Relative lowering with dilute approximation.** Use $\Delta p/p^\circ = i\,n_2/n_1$ only when the solution is dilute; use $n_2/(n_1+n_2)$ otherwise.
11. **Henry's law with a mole fraction target.** $x=p/K_H$, then convert to moles if a mass or volume is asked.
12. **Units first.** Write the units of every given number before substituting; most lost marks are unit errors.

## 6. Common mistakes and traps

- Molality (per kg of solvent) goes into $\Delta T$ formulas; molarity (per litre of solution) goes into $\pi=CRT$.
- The freezing point is depressed: $\Delta T_f$ is positive, and $T_f=T_f^\circ-\Delta T_f$.
- A higher $K_H$ means lower solubility (it is $p/x$, not $x/p$).
- Count every ion: K$_4$[Fe(CN)$_6$] gives 5 particles, FeCl$_3$ gives 4, Al$_2$(SO$_4$)$_3$ gives 5.
- Association (benzoic or acetic acid in benzene) gives $i<1$ and a larger observed molar mass.
- RLVP depends on the mole fraction of the solute, not on its molality, unless the solution is dilute.
- The $R$ value must match the unit of $\pi$ (atm, bar or Pa).
- Temperature in osmotic pressure must be in kelvin.
- Molarity changes with temperature; molality does not.
- Volumes of solute and solvent are not additive, so a mixed-solution volume is not the sum.
- Weak electrolytes do not reach the full $i$ value; a full-dissociation assumption is wrong unless the question says so.
- In a non-ideal solution the Raoult formula gives the wrong vapour pressure; use the given data.
- Positive deviation gives a minimum-boiling azeotrope; negative deviation gives a maximum-boiling azeotrope. Students reverse these often.
- Henry's law does not apply to gases that react with the solvent (HCl, NH$_3$).
- The vapour is richer in the more volatile component; this does not mean the liquid is.
- A higher boiling point of a solution does not mean the solvent's vapour pressure rises; the solution's vapour pressure is lower at a given temperature.

## 7. Ten worked numerical examples (JEE style)

**Example 1: freezing point.** 1.8 g of glucose ($M=180$ g mol$^{-1}$) is dissolved in 250 g of water. $K_f=1.86$ K kg mol$^{-1}$. Find the freezing point of the solution (pure water freezes at 273.15 K).

Solution: moles of glucose $=1.8/180=0.01$ mol; molality $=0.01/0.25=0.04$ mol kg$^{-1}$; $i=1$. $\Delta T_f=1\times1.86\times0.04=0.0744$ K. $T_f=273.15-0.0744=273.08$ K.
Final answer: 273.08 K.

**Example 2: molar mass from boiling point.** 2 g of a non-electrolyte in 100 g of water raises the boiling point by 0.52 K. $K_b=0.52$ K kg mol$^{-1}$. Find the molar mass.

Solution: $M_2=\dfrac{1000\,K_b\,w_2}{\Delta T_b\,w_1}=\dfrac{1000\times0.52\times2}{0.52\times100}=20$ g mol$^{-1}$.
Final answer: 20 g mol$^{-1}$.

**Example 3: van't Hoff factor and freezing point.** 0.1 m CaCl$_2$ solution has $\alpha=0.8$. $K_f=1.86$ K kg mol$^{-1}$. Find $\Delta T_f$.

Solution: CaCl$_2$ gives 3 ions, so $n=3$. $i=1+(n-1)\alpha=1+2(0.8)=2.6$. $\Delta T_f=2.6\times1.86\times0.1=0.4836$ K.
Final answer: about 0.48 K.

**Example 4: degree of association.** Benzoic acid (normal $M=122$ g mol$^{-1}$) in benzene shows an observed molar mass of 152.5 g mol$^{-1}$. Find the fraction associated as dimers.

Solution: $i=122/152.5=0.80$. For dimers $i=1-\alpha/2$, so $\alpha/2=0.20$ and $\alpha=0.40$.
Final answer: 40% associated (dimerised), $\alpha=0.4$.

**Example 5: osmotic pressure from a non-electrolyte.** 3 g of urea ($M=60$ g mol$^{-1}$) is dissolved in 250 mL of solution at 300 K. Find the osmotic pressure in atm ($R=0.0821$ L atm K$^{-1}$ mol$^{-1}$).

Solution: $n=3/60=0.05$ mol; $C=0.05/0.25=0.2$ mol L$^{-1}$; $i=1$. $\pi=0.2\times0.0821\times300=4.93$ atm.
Final answer: 4.93 atm.

**Example 6: molar mass of a protein from osmotic pressure.** 2 g of a protein is dissolved in 100 mL of solution at 300 K and gives $\pi=0.0821$ atm. Find the molar mass ($R=0.0821$ L atm K$^{-1}$ mol$^{-1}$).

Solution: $M_2=\dfrac{w_2RT}{\pi V}=\dfrac{2\times0.0821\times300}{0.0821\times0.1}=\dfrac{600}{0.1}=6000$ g mol$^{-1}$.
Final answer: 6000 g mol$^{-1}$.

**Example 7: osmotic pressure across a membrane.** Inside a membrane: 0.3 M sucrose (non-electrolyte). Outside: 0.1 M NaCl (fully dissociated). Temperature 280 K. Find the net osmotic pressure in atm and say which way solvent flows.

Solution: $\sum iC_{\text{inside}}=0.3\times1=0.3$; $\sum iC_{\text{outside}}=0.1\times2=0.2$. Net $=0.1$ mol L$^{-1}$; $\pi_{net}=0.1\times0.0821\times280=2.30$ atm. The inside is more concentrated, so solvent flows in.
Final answer: 2.30 atm; solvent flows into the sucrose side.

**Example 8: Raoult with two volatile liquids.** An ideal solution of A and B has total pressure 350 torr at $x_A=0.4$ and 500 torr at $x_A=0.8$ (at the same temperature). Find $p_A^\circ$, $p_B^\circ$ and the vapour mole fraction $y_A$ at $x_A=0.8$.

Solution: $p_{total}=p_B^\circ+(p_A^\circ-p_B^\circ)x_A$. Subtracting the two equations: $150=(p_A^\circ-p_B^\circ)\times0.4$, so $p_A^\circ-p_B^\circ=375$. Then $350=p_B^\circ+375\times0.4$, so $p_B^\circ=200$ torr and $p_A^\circ=575$ torr. At $x_A=0.8$: $p_A=0.8\times575=460$ torr; $y_A=460/500=0.92$.
Final answer: $p_A^\circ=575$ torr, $p_B^\circ=200$ torr, $y_A=0.92$.

**Example 9: Henry's law.** The Henry's law constant of a gas in water is $K_H=4\times10^4$ atm. The gas partial pressure above the solution is 2 atm. Find its mole fraction in the solution.

Solution: $x=p/K_H=2/(4\times10^4)=5\times10^{-5}$.
Final answer: $5\times10^{-5}$. (Doubling the pressure doubles $x$; a larger $K_H$ would reduce $x$.)

**Example 10: relative lowering of vapour pressure.** Water at 298 K has vapour pressure $p^\circ=23.8$ mmHg. 18 g of glucose ($M=180$ g mol$^{-1}$) is dissolved in 180 g of water. Find the vapour pressure of the solution.

Solution: $n_2=18/180=0.1$; $n_1=180/18=10$. $x_2=0.1/10.1=0.0099$. $\Delta p=p^\circ x_2=23.8\times0.0099=0.236$ mmHg. $p=23.8-0.236=23.56$ mmHg.
Final answer: 23.56 mmHg (about 23.6 mmHg).

## 8. Diagrams and tables worth drawing

1. **Vapour pressure vs mole fraction (three curves on one axes).** Ideal: straight line from $p_B^\circ$ at $x_A=0$ to $p_A^\circ$ at $x_A=1$, with the Raoult line dashed. Positive deviation: curve bulges above the dashed line. Negative deviation: curve dips below it. Label the axes $x_A$ and $p_{total}$.
2. **Boiling point vs composition (temperature-composition diagram).** For a minimum-boiling azeotrope (ethanol-water), draw the boiling curve with a minimum at the azeotrope and mark the composition. For a maximum-boiling azeotrope (HNO$_3$-water), the curve has a maximum.
3. **Vapour and liquid composition on one plot.** Two curves (liquid and vapour) meeting at the azeotrope point, with a horizontal tie line at a given pressure.
4. **Freezing-point and boiling-point shift on a phase diagram.** Pure solvent and solution as two lines on a $p$-$T$ diagram; the solution's boiling line is shifted up and its freezing line is shifted down relative to the solvent. Mark $\Delta T_b$ and $\Delta T_f$ on the temperature axis.
5. **Osmosis apparatus.** A U-tube with a semipermeable membrane in the middle; solvent on one side, solution on the other; the column rise is $h$ and the balancing pressure is $\pi$.
6. **Reverse osmosis.** The same U-tube, but with pressure above $\pi$ applied on the solution side and solvent flowing out of the solution.
7. **Henry's law plot.** $p$ on the vertical axis and $x$ on the horizontal axis: straight lines through the origin with slope $K_H$. Put two gases on one plot (a larger slope means a larger $K_H$ and lower solubility).
8. **Effect of $i$ on dilution.** $i$ vs concentration for NaCl (flat near 2 at high dilution, lower at high concentration); this shows why measured $i$ rises toward the ideal value on dilution.
9. **Table of ion counts.** Columns: formula, ions per formula unit, $i$ at full dissociation, and $\alpha$ from $i$. Include NaCl, CaCl$_2$, K$_2$SO$_4$, Al$_2$(SO$_4$)$_3$, K$_4$[Fe(CN)$_6$], glucose.
10. **Association diagram.** Two molecules joined by a dashed hydrogen bond (acetic acid dimer) with a note that $i<1$.
