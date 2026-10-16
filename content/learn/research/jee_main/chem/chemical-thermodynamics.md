---
chapter: chemical-thermodynamics
name: Chemical Thermodynamics
nta_topics: ["Chemical Thermodynamics: fundamentals; system and surroundings, extensive and intensive properties, state functions, types of processes; first law of thermodynamics, concept of work, heat, internal energy and enthalpy, heat capacity, molar heat capacity; Hess's law of constant heat summation; enthalpies of bond dissociation, combustion, formation, atomisation, sublimation, phase transition, hydration, ionisation and solution; second law of thermodynamics: spontaneity of processes, ΔS of the universe and ΔG of the system as criteria for spontaneity, ΔG° (standard Gibbs energy change) and equilibrium constant (Careers360 summary; only 'Spontaneity of processes, ΔS of the universe and ΔGof the system as criteria for spontaneity' confirmed verbatim; rest verify)"]
ncert: ["XI: Thermodynamics"]
reference_books: ["P. Bahadur, Numerical Chemistry: Thermodynamics and Thermochemistry", "O.P. Tandon, Physical Chemistry: Thermodynamics; Thermochemistry"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- first-law-enthalpy: system types, state functions, work (reversible/irreversible/free expansion), ΔU and ΔH, heat capacities, calorimetry, Hess's law, enthalpies of formation/combustion/neutralisation/solution/hydration, bond enthalpy.
- entropy-gibbs: entropy and its changes, second law, ΔG = ΔH - TΔS, spontaneity table, ΔG° and K, third law (elementary).

## Must-know formulas
### First law and work (IUPAC sign: work done ON the system is positive)
**First law**: $\Delta U=q+w$.
**Irreversible expansion against constant pressure**: $w=-p_{ext}\Delta V$; free expansion ($p_{ext}=0$): $w=0$.
**Reversible isothermal (ideal gas)**: $w=-2.303\,nRT\log\dfrac{V_2}{V_1}=-2.303\,nRT\log\dfrac{p_1}{p_2}$; $\Delta U=0$, $q=-w$.
**Adiabatic**: $q=0$, $w=\Delta U=nC_{V}\Delta T$; reversible: $pV^\gamma=\text{const}$, $TV^{\gamma-1}=\text{const}$, $w=\dfrac{p_2V_2-p_1V_1}{\gamma-1}$.
**Unit conversion**: $1\ \text{L atm}=101.3$ J; $1\ \text{L bar}=100$ J.
### Enthalpy and heat capacity
**Enthalpy**: $H=U+pV$; $\Delta H=\Delta U+\Delta n_gRT$ ($\Delta n_g$ = gaseous moles of products minus reactants).
**Heat at constant V / p**: $q_V=\Delta U$ (bomb calorimeter), $q_p=\Delta H$ (coffee-cup).
**Molar heat capacities (ideal gas)**: $C_p-C_V=R$; monatomic $C_V=\tfrac32R$, $C_p=\tfrac52R$, $\gamma=\tfrac53$; diatomic (no vibration) $C_V=\tfrac52R$, $\gamma=\tfrac75$.
**ΔU, ΔH for ideal gas (any process)**: $\Delta U=nC_V\Delta T$, $\Delta H=nC_p\Delta T$, $\Delta(pV)=nR\Delta T$.
**Calorimetry**: $q=C\Delta T=mc\Delta T$.
### Thermochemistry
**From formation enthalpies**: $\Delta_rH^\circ=\sum\nu\,\Delta_fH^\circ(\text{products})-\sum\nu\,\Delta_fH^\circ(\text{reactants})$; $\Delta_fH^\circ$ of elements in standard state $=0$.
**From bond enthalpies (gas phase)**: $\Delta_rH=\sum BE(\text{bonds broken})-\sum BE(\text{bonds formed})$.
**From combustion enthalpies**: $\Delta_rH=\sum\Delta_cH(\text{reactants})-\sum\Delta_cH(\text{products})$.
**Hess's law**: ΔH of a reaction = sum of ΔH of steps (add/subtract/scale equations; reversing flips sign).
**Heat of hydration (from solution enthalpies)**: $\Delta_{hyd}H=\Delta_{sol}H(\text{anhydrous})-\Delta_{sol}H(\text{hydrate})$.
**Phase change**: $\Delta_{sub}H=\Delta_{fus}H+\Delta_{vap}H$.
### Entropy and Gibbs energy
**Entropy change**: $\Delta S=\dfrac{q_{rev}}{T}$; phase transition $\Delta S=\dfrac{\Delta H_{trans}}{T_{trans}}$.
**Ideal gas, isothermal**: $\Delta S=2.303\,nR\log\dfrac{V_2}{V_1}$.
**Ideal gas, general**: $\Delta S=nC_V\ln\dfrac{T_2}{T_1}+nR\ln\dfrac{V_2}{V_1}$.
**Second law**: spontaneous if $\Delta S_{total}=\Delta S_{sys}+\Delta S_{surr}>0$; $\Delta S_{surr}=-\dfrac{\Delta H_{sys}}{T}$.
**Gibbs energy**: $\Delta G=\Delta H-T\Delta S$; spontaneous at constant T, p if $\Delta G<0$; $\Delta G=-T\Delta S_{total}$.
**Equilibrium link**: $\Delta G^\circ=-RT\ln K=-2.303\,RT\log K$; $\Delta G=\Delta G^\circ+RT\ln Q$.
**Electrochemical link**: $\Delta G=-nFE_{cell}$ (see redox-electrochemistry).
**Crossover temperature**: $T=\dfrac{\Delta H}{\Delta S}$ (where ΔG = 0, both same sign).
**Trouton's rule**: $\dfrac{\Delta_{vap}H}{T_b}\approx88\ \text{J K}^{-1}\text{mol}^{-1}$ (non-H-bonded liquids).

## Facts, trends and reactions
**Spontaneity table**
| ΔH | ΔS | ΔG | Spontaneous? |
|---|---|---|---|
| - | + | always - | at all T |
| + | - | always + | never |
| - | - | - at low T | below T = ΔH/ΔS |
| + | + | - at high T | above T = ΔH/ΔS |

- State functions: U, H, S, G, p, V, T. Path functions: q, w.
- Intensive: T, p, density, molar quantities, emf, specific heat. Extensive: mass, V, U, H, S, G, heat capacity.
- Systems: open (mass + energy exchange), closed (energy only), isolated (neither).
- Enthalpy of neutralisation (strong acid + strong base): about -57 kJ per mole of water formed (NCERT data quotes -57.1 kJ mol$^{-1}$); weaker in magnitude for a weak acid or base (part of the energy goes into ionisation). Per mole of acid it scales with basicity: H2SO4 gives twice HCl.
- Standard state: pure substance at 1 bar and the stated temperature (usually 298 K).
- Entropy increases: solid < liquid < gas; dissolution of a solid; increase in gaseous moles; heating.
- Third law: entropy of a perfect crystal at 0 K is zero.

## Standard results and shortcuts
- Free expansion of an ideal gas (adiabatic or not): $q=0$, $w=0$, $\Delta U=0$, $\Delta T=0$, but $\Delta S>0$.
- Reversible isothermal work is the maximum work obtainable; magnitude of irreversible work is smaller for expansion.
- For a cyclic process: $\Delta U=0$, $\Delta H=0$, $q=-w$.
- Combustion of benzoic acid: $\text{C}_6\text{H}_5\text{COOH(s)}+\tfrac{15}{2}\text{O}_2\to7\text{CO}_2+3\text{H}_2\text{O(l)}$, $\Delta n_g=-\tfrac12$, so $\Delta H=\Delta U-\tfrac12RT$ (300 K: $\Delta U-150R$).
- $\Delta n_g$ ignores solids and liquids.
- Heat of hydration CuSO4 -> CuSO4·5H2O = (-70) - (+12) = -82 kJ mol$^{-1}$ with the 2024 data.

## Method templates
1. **Work in a named process**: identify reversible/irreversible, isothermal/adiabatic; pick the formula; watch sign convention and L atm to J.
2. **ΔU from ΔH (or bomb calorimeter)**: balance the reaction per mole of the substance asked, find $\Delta n_g$, apply $\Delta H=\Delta U+\Delta n_gRT$.
3. **Bomb-calorimeter to ΔfH**: heat released / moles burnt = $-\Delta_cU$; convert to $\Delta_cH$; use Hess with ΔfH of CO2, H2O.
4. **Hess's law**: write target equation; combine given equations by scaling/reversing to cancel intermediates.
5. **Spontaneity / temperature**: $T=\Delta H/\Delta S$ with units matched (kJ vs J).
6. **K from ΔG°** or reverse: $\Delta G^\circ=-2.303RT\log K$; for gas reactions K is $K_p$ in bar.

## Common traps and misconceptions
- Sign convention: IUPAC $\Delta U=q+w$ (w on system). Older books use $q-w$; JEE uses IUPAC.
- ΔH and ΔU differ only through gaseous moles; liquids/solids do not count.
- Units: R = 8.314 J, ΔH usually in kJ: convert before using $T=\Delta H/\Delta S$ or $\Delta H-T\Delta S$.
- Enthalpy of formation must form exactly 1 mol of product from elements in standard states.
- Bond enthalpy method is valid for gas-phase species only; include phase-change enthalpies otherwise.
- ΔG < 0 says nothing about rate.
- $\Delta G^\circ=0$ does not mean equilibrium in general; it means K = 1. $\Delta G=0$ is equilibrium.

## How JEE Main asks it
Numerical value dominates: reversible isothermal work, ΔH from ΔU for combustion, enthalpy of formation from bomb-calorimeter data, reaction enthalpy from ΔfH, heat of hydration from solution enthalpies, ΔG° from equilibrium data. MCQ: match processes with expressions (reversible, free expansion, irreversible), free-expansion conditions, assertion-reason on neutralisation enthalpy, spontaneity sign table.

## PYQ evidence
73 tagged: first-law-enthalpy 52, entropy-gibbs 21.
- jee_main-20240131s2-q53: "If 5 moles of an ideal gas expands from 10L to a volume of 100L at 300K under isothermal and reversible condition then work, w, is -x J. The value of x is -___." (5 × 8.314 × 300 × 2.303 ≈ 28721)
- jee_main-20240405s1-q54: "The heat of combustion of solid benzoic acid at constant volume is -321.30 kJ at $27^{\circ}$C. The heat of combustion at constant pressure is $(-321.30 - xR)$kJ, the value of x is ___." (answer 150)
- jee_main-20240409s1-q54: "The heat of solution of anhydrous CuSO₄ and CuSO₄·5H₂O are -70 kJ mol⁻¹ and +12 kJ mol⁻¹ respectively. The heat of hydration of CuSO₄ to CuSO₄·5H₂O is -x kJ." (answer 82)
- jee_main-20240201s1-q35: "Choose the correct option for free expansion of an ideal gas under adiabatic condition from the following:"
- jee_main-20260404s2-q72: "For the following reaction at 50 °C and at 2 atm pressure, $2\mathrm{N_2O_5(g)} = 2\mathrm{N_2O_4(g)} + \mathrm{O_2(g)}$ $\mathrm{N_2O_5}$ is 50% dissociated. The magnitude of standard free energy change at this temperature..." (key 2474 J; links to equilibrium)

## Figures worth drawing
- p-V diagram: reversible isothermal vs adiabatic vs irreversible one-step expansion (areas = work).
- Spontaneity table as a 2 × 2 grid with ΔG vs T lines.
- Hess's law cycle (e.g. formation of CO via C -> CO2 and CO -> CO2).
- Born-Haber cycle for NaCl (shared with bonding).

## Needs verification
- jee_main-20260404s2-q72: my check (Kp = 0.4 atm, R = 8.314, T = 323 K) gives |ΔG°| ≈ 2461 J, the key says 2474; the gap likely comes from the R value or atm vs bar used. Do not print this as a worked example without rechecking.
- Neutralisation enthalpy: NCERT data and coaching sources quote -57.1 or -55.84 kJ mol$^{-1}$ depending on data set; sheet should say "about -57 kJ mol$^{-1}$".
- Whether NTA still lists "Trouton's rule" (not in the recalled list); keep it in shortcuts only.
