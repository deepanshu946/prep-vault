---
chapter: chemical-equilibrium
name: Equilibrium
nta_topics: ["Equilibrium: meaning of equilibrium, concept of dynamic equilibrium; equilibria involving physical processes: solid-liquid, liquid-gas, gas-gas and solid-gas equilibria, Henry's law; general characteristics of equilibrium involving physical processes; equilibrium involving chemical processes: law of chemical equilibrium, equilibrium constants (Kp and Kc) and their significance, significance of ΔG and ΔG° in chemical equilibrium, factors affecting equilibrium concentration, pressure, temperature, effect of catalyst; Le Chatelier's principle; ionic equilibrium: weak and strong electrolytes, ionisation of electrolytes, various concepts of acids and bases (Arrhenius, Brønsted-Lowry and Lewis) and their ionisation, acid-base equilibria (including multistage ionisation) and ionisation constants, ionisation of water, pH scale, common ion effect, hydrolysis of salts and pH of their solutions, solubility of sparingly soluble salts and solubility products, buffer solutions (Careers360 summary; only 'Solid-liquid, liquid-gas, gas-gas and solid-gas equilibria, Henry's law' confirmed verbatim; rest verify)"]
ncert: ["XI: Equilibrium"]
reference_books: ["P. Bahadur, Numerical Chemistry: Chemical Equilibrium; Ionic Equilibrium", "O.P. Tandon, Physical Chemistry: Chemical Equilibrium; Ionic Equilibrium"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- chemical-equilibrium: law of mass action, Kc, Kp, Kx, manipulating K, reaction quotient, degree of dissociation, heterogeneous equilibria, ΔG° and K, van't Hoff temperature dependence.
- le-chatelier: effect of concentration, pressure, volume, inert gas, temperature, catalyst.
- ionic-equilibrium: acid-base concepts, Kw, pH, weak acid/base ionisation (Ostwald), polyprotic acids, salt hydrolysis, buffers, indicators.
- solubility-product: Ksp and molar solubility, common-ion effect, precipitation condition.

## Must-know formulas
### Chemical equilibrium
**Kc and Kp**: for $aA+bB\rightleftharpoons cC+dD$: $K_c=\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$, $K_p=\dfrac{p_C^cp_D^d}{p_A^ap_B^b}$.
**Relation**: $K_p=K_c(RT)^{\Delta n_g}$: R = 0.0821 L atm K$^{-1}$mol$^{-1}$ (p in atm) or 0.0831 L bar K$^{-1}$mol$^{-1}$ (p in bar).
**Mole-fraction form**: $K_p=K_x\,P^{\Delta n_g}$.
**Manipulating K**: reverse -> $1/K$; multiply equation by n -> $K^n$; add equations -> multiply K's.
**Reaction quotient**: $Q<K$ forward, $Q>K$ backward, $Q=K$ at equilibrium.
**Gibbs link**: $\Delta G^\circ=-2.303RT\log K$; $\Delta G=\Delta G^\circ+2.303RT\log Q$.
**van't Hoff (T dependence)**: $\log\dfrac{K_2}{K_1}=\dfrac{\Delta H^\circ}{2.303R}\left(\dfrac1{T_1}-\dfrac1{T_2}\right)$.
**Dissociation from vapour density**: $\alpha=\dfrac{D-d}{(n-1)d}$: D = initial VD, d = equilibrium VD, n = moles of gas from one mole.
**PCl5 ⇌ PCl3 + Cl2**: $K_p=\dfrac{\alpha^2P}{1-\alpha^2}$.
**N2O4 ⇌ 2NO2**: $K_p=\dfrac{4\alpha^2P}{1-\alpha^2}$.
**A ⇌ B + ½C**: $K_p=\dfrac{\alpha^{3/2}P^{1/2}}{\sqrt2\,(1-\alpha)(1+\alpha/2)^{1/2}}$; small α: $K_p\approx\dfrac{\alpha^{3/2}P^{1/2}}{\sqrt2}$.
### Ionic equilibrium
**Water**: $K_w=[H^+][OH^-]=10^{-14}$ at 298 K; $pH+pOH=14$; $K_w$ rises with T (neutral pH < 7 above 298 K).
**pH**: $pH=-\log[H^+]$.
**Conjugate pair**: $K_aK_b=K_w$, $pK_a+pK_b=14$.
**Weak acid (Ostwald, α small)**: $\alpha=\sqrt{\dfrac{K_a}{C}}$, $[H^+]=\sqrt{K_aC}$, $pH=\tfrac12(pK_a-\log C)$.
**Weak base**: $[OH^-]=\sqrt{K_bC}$, $pOH=\tfrac12(pK_b-\log C)$.
**Exact Ostwald**: $K_a=\dfrac{C\alpha^2}{1-\alpha}$.
**Salt of WA + SB** (CH3COONa): $pH=7+\tfrac12pK_a+\tfrac12\log C$; $K_h=K_w/K_a$, $h=\sqrt{K_h/C}$.
**Salt of SA + WB** (NH4Cl): $pH=7-\tfrac12pK_b-\tfrac12\log C$.
**Salt of WA + WB** (CH3COONH4): $pH=7+\tfrac12(pK_a-pK_b)$ (independent of C); $h=\sqrt{K_w/(K_aK_b)}$.
**Acidic buffer (Henderson)**: $pH=pK_a+\log\dfrac{[\text{salt}]}{[\text{acid}]}$.
**Basic buffer**: $pOH=pK_b+\log\dfrac{[\text{salt}]}{[\text{base}]}$.
**Half-neutralisation**: $pH=pK_a$ (equal salt and acid).
**Very dilute strong acid ($C<10^{-6}$ M)**: $[H^+]=C+[OH^-]$ from water, e.g. $10^{-8}$ M HCl has pH ≈ 6.98.
### Solubility product
**Ksp**: for $A_xB_y\rightleftharpoons xA^{y+}+yB^{x-}$: $K_{sp}=x^xy^y\,s^{x+y}$.
**Common cases**: AB: $s^2$; AB2 or A2B: $4s^3$; AB3: $27s^4$; A3B2: $108s^5$; A3B4 (Zr3(PO4)4): $6912\,s^7$.
**Common ion (AB2 in C M of B)**: $s\approx\dfrac{K_{sp}}{C^2}$ (for AB: $K_{sp}/C$).
**Precipitation**: ionic product $Q_{sp}>K_{sp}$ precipitates.

## Facts, trends and reactions
**Le Chatelier summary**
| Change | Shift |
|---|---|
| Add reactant / remove product | forward |
| Increase pressure (decrease volume) | to fewer gaseous moles |
| Inert gas at constant volume | no shift |
| Inert gas at constant pressure | to more gaseous moles |
| Raise T, endothermic forward | forward, K increases |
| Raise T, exothermic forward | backward, K decreases |
| Catalyst | no shift; equilibrium reached faster |

- K changes only with temperature. Pure solids and liquids do not appear in K.
- Physical equilibria: ice ⇌ water (higher pressure lowers m.p. of ice), water ⇌ vapour, solid ⇌ vapour (sublimation of iodine, camphor), dissolved gas ⇌ gas (Henry's law).
- Haber process: N2 + 3H2 ⇌ 2NH3, exothermic; favoured by high pressure, moderate T (~700 K), Fe catalyst.
- Acid-base definitions: Arrhenius (H+/OH- in water), Brønsted-Lowry (proton donor/acceptor, conjugate pairs differ by one H+), Lewis (electron-pair acceptor/donor: BF3, AlCl3, Co3+ are Lewis acids; NH3, H2O, OH- are Lewis bases).
- Stronger acid has weaker conjugate base. Polyprotic acids: $K_{a1}\gg K_{a2}\gg K_{a3}$; [H+] comes from the first step.
- Indicators: methyl orange range 3.1 to 4.4 (strong acid-weak base titration); phenolphthalein 8.3 to 10 (weak acid-strong base).
- Buffer capacity is maximum when [salt] = [acid] (pH = pKa).
- Common-ion examples: NH4Cl suppresses NH4OH ionisation (group III precipitation); HCl suppresses H2S ionisation (group II sulphides).

## Standard results and shortcuts
- CH3COONH4 with $K_a=K_b=1.8\times10^{-5}$: pH = 7.
- 0.02 M NH4Cl with $K_b=10^{-5}$: pH = 7 - 2.5 - ½ log 0.02 = 5.35.
- Acetic acid partly neutralised to equal acid and salt: pH = pKa (jee_main-20260404s2-q55: 14.2 mL is half of 28.4 mL).
- For $K_p=K_c$: $\Delta n_g=0$ (H2 + I2 ⇌ 2HI).
- Heterogeneous: CaCO3(s) ⇌ CaO(s) + CO2(g), $K_p=p_{CO_2}$.

## Method templates
1. **ICE table**: initial moles, change (stoichiometry × x or α), equilibrium; convert to concentrations (divide by V) or partial pressures (mole fraction × P).
2. **Combining equilibria**: write target as sum/multiple/reverse of given ones; combine K accordingly.
3. **Kp from ΔG°f data**: $\Delta G^\circ_r=\sum\Delta G^\circ_f(\text{prod})-\sum\Delta G^\circ_f(\text{react})$, then $K=10^{-\Delta G^\circ/2.303RT}$.
4. **pH of a mixture**: first do the neutralisation stoichiometry (mmol), then classify what is left: excess strong acid/base, buffer, or salt only (hydrolysis).
5. **Ksp**: write dissolution with stoichiometry, express ions in s, plug; with common ion neglect s next to C.
6. **Coupled heterogeneous equilibria** (CaCO3 + C): fix $p_{CO_2}=K_{p1}$ from the first, use it in the second.

## Common traps and misconceptions
- Kp uses partial pressures in the unit the paper states; mixing atm and bar changes R.
- Inert gas at constant volume does not shift equilibrium; catalyst never changes K.
- Do not use Henderson for a solution where the weak acid is fully neutralised (that is salt hydrolysis).
- pH of 10^-8 M HCl is not 8.
- Concentrated weak electrolyte: α is not small; use the exact $K=C\alpha^2/(1-\alpha)$ (or the general form for $A_xB_y$).
- Ksp from s: forget the stoichiometric power factors $x^xy^y$ at your peril.
- Raising temperature always speeds both directions; K rises only if forward is endothermic.

## How JEE Main asks it
Numerical value: Kp from % dissociation and total pressure, combined K values, Kp from ΔG°f, pH of mixtures and salt solutions, equilibrium moles in a flask. MCQ: Kp-α-P relation for given stoichiometry, Ksp-s relation for odd salts (Zr3(PO4)4), incorrect statements about a given equilibrium (Le Chatelier), pH of ammonium acetate, Lewis acid identification.

## PYQ evidence
67 tagged: chemical-equilibrium 30, ionic-equilibrium 24, solubility-product 12, le-chatelier 1 (Le Chatelier statements mostly tagged chemical-equilibrium).
- jee_main-20240131s2-q35: "$A_{g} \rightleftharpoons B_{g} + \frac{C}{2^{g}}$. The correct relationship between $K_{p}$, $\alpha$ and equilibrium pressure $P$ is"
- jee_main-20250122s2-q58: "The molar solubility(s) of zirconium phosphate with molecular formula $\left(\mathrm{Zr}^{4+}\right)_{3}\left(\mathrm{PO}_{4}^{3-}\right)_{4}$ is given by relation:" ($s=(K_{sp}/6912)^{1/7}$)
- jee_main-20240201s1-q54: "K_{a} for CH_{3}COOH is $1.8 \times 10^{-5}$ and K_{b} for NH_{4}OH is $1.8 \times 10^{-5}$. The pH of ammonium acetate solution will be" (7)
- jee_main-20190410s2-q37: "The pH of a 0.02 M NH_{4}Cl solution will be [Given: $K_{b}NH_{4}OH = 10^{-5}$ and $\log 2 = 0.301$]" (5.35)
- jee_main-20260406s2-q74: "In a closed flask at 600 K, one mole of $\mathrm{X_2Y_4(g)}$ attains equilibrium as given below : $$\mathrm{X_2Y_4(g) \rightleftharpoons 2XY_2(g)}$$ At equilibrium, 75% $\mathrm{X_2Y_4(g)}$ was dissociated and the total pressure i..."

## Figures worth drawing
- Concentration vs time approaching equilibrium (forward and reverse rates meeting).
- Le Chatelier summary table as a card.
- Titration curves: strong acid-strong base, weak acid-strong base (buffer region, pH = pKa at half equivalence), with indicator ranges.
- pH scale strip with common solutions.

## Needs verification
- NTA wording "effect of catalyst" and "multistage ionisation" (recalled).
- General concentrated-electrolyte formula for $A_xB_y$ asked in jee_main-20260406s2-q56: options not checked here; derive on the sheet only if verified.
