# Chemical Thermodynamics: JEE Main concept checklist

Chapter id: `chemical-thermodynamics`. Built from the brief in this folder, with the format of `phy/atoms-nuclei-concepts.md`. Sign convention throughout: IUPAC, $\Delta U=q+w$, with $w$ the work done on the system. Units: $R=8.314\ \text{J K}^{-1}\text{mol}^{-1}$ unless stated, $1\ \text{L atm}=101.3\ \text{J}$, $1\ \text{L bar}=100\ \text{J}$. Items marked (verify) are from memory or from one source.

## 1 Concept map (teaching order)

1. **System, surroundings, boundary.** Open system exchanges matter and energy; closed exchanges energy only; isolated exchanges neither.
2. **Extensive and intensive properties.** Extensive scales with amount ($V$, $U$, $H$, $S$, $G$, heat capacity, mass). Intensive does not ($T$, $p$, density, molar quantities, specific heat, emf).
3. **State and path functions.** $U$, $H$, $S$, $G$, $p$, $V$, $T$ depend only on the state. $q$ and $w$ depend on the path. A cyclic process returns every state function to its start.
4. **Types of process.** Isothermal ($T$ const), isobaric ($p$ const), isochoric ($V$ const), adiabatic ($q=0$), cyclic, reversible (infinitely slow, system always at equilibrium), irreversible (finite step), free expansion (into vacuum).
5. **Work.** Pressure-volume work $w=-p_{ext}\,\Delta V$. Sign: positive when work is done on the system (compression).
6. **Heat.** $q$ is positive when heat flows into the system.
7. **First law.** $\Delta U=q+w$: energy is conserved.
8. **Enthalpy.** $H=U+pV$, a state function. Constant-pressure heat equals $\Delta H$.
9. **$\Delta H$ versus $\Delta U$.** They differ only by $\Delta n_g RT$, where $\Delta n_g$ counts gases only.
10. **Heat capacity.** $C=q/\Delta T$, molar $C$, specific heat, $C_p$, $C_V$. For an ideal gas $C_p-C_V=R$; $\gamma=C_p/C_V$.
11. **Calorimetry.** Bomb calorimeter (constant $V$, gives $\Delta U$); coffee-cup calorimeter (constant $p$, gives $\Delta H$). Calorimeter constant $C_{cal}$ and $q=C\Delta T$.
12. **Standard state.** Pure substance at 1 bar and the stated $T$ (usually 298 K). Standard enthalpy $\Delta H^\circ$.
13. **Enthalpy of formation.** Formation of exactly one mole of compound from elements in their standard states; elements have $\Delta_fH^\circ=0$.
14. **Enthalpy of combustion.** Complete burning of one mole of substance in excess $O_2$ (CO$_2$, H$_2$O(l), etc.).
15. **Enthalpy of neutralisation.** Heat when an acid and base give one mole of water.
16. **Enthalpy of solution, hydration, lattice.** Dissolution, ion hydration (always exothermic), and lattice enthalpy of an ionic solid.
17. **Phase-change enthalpies.** Fusion, vaporisation, sublimation ($\Delta_{sub}H=\Delta_{fus}H+\Delta_{vap}H$).
18. **Atomisation and bond enthalpy.** Atomisation of an element to gaseous atoms; mean bond dissociation enthalpy for gas-phase bonds.
19. **Hess's law.** The enthalpy of a reaction is the sum of the enthalpies of any path between the same states.
20. **Born-Haber cycle.** Applies Hess's law to ionic compound formation.
21. **Kirchhoff's law.** Change of $\Delta H$ with temperature through $\Delta C_p$.
22. **Spontaneity.** Natural processes go one way; spontaneity is not speed.
23. **Entropy.** Measure of dispersal; $\Delta S=q_{rev}/T$; units J K$^{-1}$ mol$^{-1}$ for molar values.
24. **Second law.** $\Delta S_{universe}>0$ for a spontaneous process; $\Delta S_{surr}=-\Delta H_{sys}/T$.
25. **Third law.** Entropy of a perfect crystal at 0 K is zero. Standard entropies of elements are not zero.
26. **Gibbs energy.** $G=H-TS$; at constant $T$ and $p$, $\Delta G<0$ means spontaneous.
27. **$\Delta G$ versus $\Delta G^\circ$.** $\Delta G^\circ$ is the standard value; $\Delta G=0$ at equilibrium.
28. **Link to equilibrium.** $\Delta G^\circ=-RT\ln K$; reaction quotient $Q$; $\Delta G=\Delta G^\circ+RT\ln Q$.
29. **Temperature dependence of spontaneity.** Crossover temperature $T=\Delta H/\Delta S$; van 't Hoff relation for $K$ at two temperatures.

## 2 Formulas with conditions and units

**Work and first law (ideal gas, $n$ mol)**

- First law: $\Delta U=q+w$ (J).
- Constant external pressure (any path): $w=-p_{ext}\Delta V$. Convert L atm to J with $101.3$.
- Free expansion (vacuum, $p_{ext}=0$): $w=0$, $q=0$, $\Delta U=0$, $\Delta T=0$ for an ideal gas, $\Delta S=nR\ln\dfrac{V_2}{V_1}>0$.
- Reversible isothermal (ideal): $w=-nRT\ln\dfrac{V_2}{V_1}=-2.303\,nRT\log\dfrac{V_2}{V_1}=-2.303\,nRT\log\dfrac{p_1}{p_2}$; $\Delta U=0$, $q=-w$.
- Irreversible isothermal against constant $p_{ext}$: $w=-p_{ext}(V_2-V_1)$, $|w_{irr}|<|w_{rev}|$ for expansion.
- Isochoric ($\Delta V=0$): $w=0$, $q_V=\Delta U=nC_V\Delta T$.
- Isobaric (reversible): $w=-p\Delta V=-nR\Delta T$, $q_p=\Delta H=nC_p\Delta T$.
- Reversible adiabatic (ideal): $q=0$; $w=\Delta U=nC_V\Delta T$; $pV^\gamma=\text{const}$; $TV^{\gamma-1}=\text{const}$; $w=\dfrac{p_2V_2-p_1V_1}{\gamma-1}$.
- Irreversible adiabatic against constant $p_{ext}$: $q=0$, $w=\Delta U=-p_{ext}(V_2-V_1)$.
- Cyclic process: $\Delta U=\Delta H=\Delta S=\Delta G=0$; $q=-w$.

**Enthalpy and heat capacity**

- $H=U+pV$; $\Delta H=\Delta U+\Delta n_gRT$ ($\Delta n_g$ = gaseous moles of products minus reactants; J with $R$ in J).
- $\Delta(pV)=nR\Delta T$ for an ideal gas.
- Ideal gas, any process: $\Delta U=nC_V\Delta T$, $\Delta H=nC_p\Delta T$.
- $C_p-C_V=R$ (ideal gas only); $\gamma=C_p/C_V$.
- Calorimetry: $q=C\Delta T=mc\Delta T$; bomb: $\Delta_cU=-\dfrac{C_{cal}\Delta T}{n}$.

**Thermochemistry**

- Formation: $\Delta_rH^\circ=\sum\nu\Delta_fH^\circ(\text{products})-\sum\nu\Delta_fH^\circ(\text{reactants})$.
- Combustion: $\Delta_rH^\circ=\sum\nu\Delta_cH^\circ(\text{reactants})-\sum\nu\Delta_cH^\circ(\text{products})$.
- Bond enthalpy (gas phase only): $\Delta_rH=\sum BE(\text{bonds broken})-\sum BE(\text{bonds formed})$, with BE positive.
- Hess's law: add, subtract and scale equations; reversing a step flips the sign of its $\Delta H$; scaling multiplies it.
- Born-Haber (formation of MX$_n$ from solid M and gaseous X$_2$): $\Delta_fH=\Delta_{sub}H+IE+\tfrac12 D(X_2)+\Delta_{eg}H(X)+\Delta_{lat}H$, with $\Delta_{eg}H$ and $\Delta_{lat}H$ negative for an exothermic step.
- Hydration from solution data: $\Delta_{hyd}H=\Delta_{sol}H(\text{anhydrous})-\Delta_{sol}H(\text{hydrate})$.
- Kirchhoff: $\Delta H_2=\Delta H_1+\Delta C_p(T_2-T_1)$, with $\Delta C_p=\sum C_p(\text{products})-\sum C_p(\text{reactants})$, valid when $\Delta C_p$ is constant over the range (verify NTA scope).

**Entropy and Gibbs energy**

- $\Delta S=\dfrac{q_{rev}}{T}$ (J K$^{-1}$); phase change at equilibrium $\Delta S=\dfrac{\Delta H_{trans}}{T_{trans}}$.
- Ideal gas, isothermal: $\Delta S=nR\ln\dfrac{V_2}{V_1}=2.303\,nR\log\dfrac{V_2}{V_1}$.
- Ideal gas, general: $\Delta S=nC_V\ln\dfrac{T_2}{T_1}+nR\ln\dfrac{V_2}{V_1}$; also $\Delta S=nC_p\ln\dfrac{T_2}{T_1}-nR\ln\dfrac{p_2}{p_1}$.
- Surroundings (constant $T,p$): $\Delta S_{surr}=-\dfrac{\Delta H_{sys}}{T}$.
- Second law: spontaneous if $\Delta S_{univ}=\Delta S_{sys}+\Delta S_{surr}>0$.
- Gibbs: $G=H-TS$; $\Delta G=\Delta H-T\Delta S$ (constant $T$, $p$); $\Delta G=-T\Delta S_{univ}$.
- Standard Gibbs energy and equilibrium: $\Delta G^\circ=-RT\ln K=-2.303\,RT\log K$; $\Delta G=\Delta G^\circ+RT\ln Q$.
- For gases, $K=K_p$ with partial pressures in bar; $K_p=K_c(RT)^{\Delta n_g}$.
- Crossover temperature (where $\Delta G=0$): $T=\dfrac{\Delta H}{\Delta S}$; $\Delta H$ in J and $\Delta S$ in J K$^{-1}$.
- Van 't Hoff (constant $\Delta H^\circ$): $\ln\dfrac{K_2}{K_1}=-\dfrac{\Delta H^\circ}{R}\left(\dfrac1{T_2}-\dfrac1{T_1}\right)$.
- Gibbs-Helmholtz: $\left[\dfrac{\partial(\Delta G/T)}{\partial T}\right]_p=-\dfrac{\Delta H}{T^2}$.
- Electrochemical link (not this chapter): $\Delta G=-nFE_{cell}$.
- Trouton's rule: $\Delta_{vap}S\approx88\ \text{J K}^{-1}\text{mol}^{-1}$ for non-hydrogen-bonded liquids (verify NTA scope; shortcut only).

## 3 Facts, exceptions, trends and standard values

- Spontaneity table: $\Delta H<0$, $\Delta S>0$: spontaneous at all $T$. $\Delta H>0$, $\Delta S<0$: never. $\Delta H<0$, $\Delta S<0$: spontaneous below $T=\Delta H/\Delta S$. $\Delta H>0$, $\Delta S>0$: spontaneous above $T=\Delta H/\Delta S$.
- $\Delta G<0$ says nothing about the rate of reaction.
- Entropy order: solid < liquid < gas at the same substance. Entropy rises with dissolution of a solid, increase in gaseous moles, and heating.
- $\Delta H$ and $\Delta U$ differ only through gaseous moles.
- Neutralisation (strong acid + strong base): about $-57$ kJ mol$^{-1}$ of water (NCERT quotes $-57.1$; some data sets $-55.8$). Weak acid or base gives a smaller magnitude because part of the heat goes into ionisation. Per mole of acid, H$_2$SO$_4$ gives twice the heat of HCl (two moles of water).
- Ion hydration is always exothermic. Lattice enthalpy is exothermic (negative) when defined as formation of a solid from gaseous ions.
- Bond enthalpy values (kJ mol$^{-1}$, approximate): H–H 436, Cl–Cl 242, O=O 498, N$\equiv$N 945, C–H 414, C–C 347, C=C 614, C$\equiv$C 839, O–H 463, C=O (CO$_2$) 799.
- Standard enthalpies of formation (kJ mol$^{-1}$, approximate): H$_2$O(l) $-285.8$; H$_2$O(g) $-241.8$; CO$_2$(g) $-393.5$; CO(g) $-110.5$; CH$_4$(g) $-74.8$; NH$_3$(g) $-46.1$; O$_3$(g) $+142.7$; diamond $+1.9$ (verify).
- Enthalpy of fusion of ice about $6.0$ kJ mol$^{-1}$; vaporisation of water about $40.7$ kJ mol$^{-1}$ at 373 K. At 373 K, $\Delta G=0$ for vaporisation, so $\Delta S\approx109$ J K$^{-1}$ mol$^{-1}$.
- Lattice enthalpy of NaCl about $-788$ kJ mol$^{-1}$; $\Delta_fH(\text{NaCl})\approx-411$ kJ mol$^{-1}$.
- $\Delta_fH^\circ$ of an element in its most stable standard state is zero; graphite is the reference for carbon.
- $\gamma$ values: monatomic $5/3$ ($C_V=\tfrac32R$, $C_p=\tfrac52R$); linear diatomic $7/5$ ($C_V=\tfrac52R$ without vibration); nonlinear polyatomic $4/3$ ($C_V=3R$, classical).
- Standard state of gas: 1 bar (not 1 atm); the difference is about 1.3 % in $p^\circ$ and about 55 J in $RT\ln(p^\circ)$ at 298 K.
- Free expansion of an ideal gas: all of $q$, $w$, $\Delta U$, $\Delta T$ are zero; $\Delta S$ is positive.
- Reversible isothermal work is the maximum work of expansion and the minimum work of compression.
- Third law: $S^\circ$ of a perfect crystal at 0 K is zero; $S^\circ$ of elements at 298 K is positive.
- For a spontaneous reaction, $\Delta G<0$; for equilibrium, $\Delta G=0$ but $\Delta G^\circ=-RT\ln K$ need not be zero.

## 4 Reactions used in the chapter

All at 298 K and 1 bar unless stated. Enthalpies in kJ mol$^{-1}$ are typical textbook values.

1. Combustion of benzoic acid (bomb calorimeter): $\text{C}_6\text{H}_5\text{COOH(s)}+\tfrac{15}{2}\text{O}_2(g)\to7\text{CO}_2(g)+3\text{H}_2\text{O(l)}$; $\Delta n_g=-\tfrac12$, so $\Delta H=\Delta U-\tfrac12RT=\Delta U-150R$ J at 300 K.
2. Combustion of methane: $\text{CH}_4(g)+2\text{O}_2(g)\to\text{CO}_2(g)+2\text{H}_2\text{O(l)}$, $\Delta_cH\approx-890$; $\Delta n_g=-2$, so $\Delta U=\Delta H+2RT$.
3. Formation of carbon monoxide (Hess): $\text{C(graphite)}+\tfrac12\text{O}_2\to\text{CO}$; $\Delta H=-393.5-(-283.0)=-110.5$.
4. Formation of water: $\text{H}_2(g)+\tfrac12\text{O}_2(g)\to\text{H}_2\text{O(l)}$, $-285.8$.
5. Hydrogenation of ethene: $\text{C}_2\text{H}_4(g)+\text{H}_2(g)\to\text{C}_2\text{H}_6(g)$; bond-enthalpy estimate $-125$.
6. Haber process: $\text{N}_2(g)+3\text{H}_2(g)\rightleftharpoons2\text{NH}_3(g)$; $\Delta H\approx-92$ kJ, $\Delta S\approx-198$ J K$^{-1}$.
7. Vaporisation of water: $\text{H}_2\text{O(l)}\to\text{H}_2\text{O(g)}$, $\Delta H=+40.7$ kJ at 373 K (equilibrium).
8. Neutralisation: $\text{HCl(aq)}+\text{NaOH(aq)}\to\text{NaCl(aq)}+\text{H}_2\text{O(l)}$, about $-57$ kJ; $\text{H}_2\text{SO}_4$ + 2 NaOH gives about $-114$.
9. Dissolution of anhydrous copper sulphate: $\text{CuSO}_4(s)\to\text{Cu}^{2+}(aq)+\text{SO}_4^{2-}(aq)$, $\Delta_{sol}H=-70$ (given data); dissolution of CuSO$_4\cdot5$H$_2$O: $\Delta_{sol}H=+12$.
10. Hydration: $\text{CuSO}_4(s)+5\text{H}_2\text{O(l)}\to\text{CuSO}_4\cdot5\text{H}_2\text{O}(s)$, $\Delta H=-82$.
11. Dissociation of N$_2$O$_5$ (equilibrium): $2\text{N}_2\text{O}_5(g)\rightleftharpoons2\text{N}_2\text{O}_4(g)+\text{O}_2(g)$; used for $K_p$ and $\Delta G^\circ$ with degree of dissociation.
12. Born-Haber cycle for NaCl: Na(s) $\to$ Na(g) (sublimation); Na(g) $\to$ Na$^+$(g) + e$^-$ (ionisation); $\tfrac12$Cl$_2\to$Cl(g) (half bond dissociation); Cl(g) + e$^-\to$Cl$^-$(g) (electron gain); Na$^+$(g) + Cl$^-$(g) $\to$ NaCl(s) (lattice).
13. Decomposition of calcium carbonate (qualitative $\Delta S>0$, $\Delta H>0$, spontaneous at high $T$): $\text{CaCO}_3(s)\to\text{CaO}(s)+\text{CO}_2(g)$.
14. Ice melting (qualitative): $\text{H}_2\text{O(s)}\to\text{H}_2\text{O(l)}$, $\Delta H>0$, $\Delta S>0$, spontaneous above 273 K.

## 5 Shortcuts and method templates

1. **Work in a named process.** Name it first (reversible or irreversible, isothermal or adiabatic). Pick the formula from section 2. Convert L atm to J with $101.3$ before adding to other J values.
2. **Scale-free ratio for reversible isothermal work.** $\dfrac{w_1}{w_2}=\dfrac{n_1\ln(V_2/V_1)_1}{n_2\ln(V_2/V_1)_2}$; use $\log$ values from the question if given.
3. **Adiabatic reversible jump.** Compute $T_2=T_1\left(\dfrac{V_1}{V_2}\right)^{\gamma-1}$ first, then $\Delta U=nC_V\Delta T$, and $w=\Delta U$. Use $\gamma$ from the atomicity of the gas.
4. **$\Delta U$ from $\Delta H$ (or the reverse).** Balance the equation per mole of the substance asked. Count $\Delta n_g$ from gases only. Apply $\Delta H=\Delta U+\Delta n_gRT$ with $R$ in J and $T$ in K, then convert to kJ.
5. **Bomb calorimeter to $\Delta_fH$.** Heat released per mole burnt gives $\Delta_cU$. Convert to $\Delta_cH$. Use Hess with $\Delta_fH$(CO$_2$) and $\Delta_fH$(H$_2$O).
6. **Hess's law.** Write the target equation. Scale and reverse the given equations until the intermediates cancel. Add the $\Delta H$ values with the same signs.
7. **Bond enthalpy.** Draw both sides with all bonds. Broken minus formed. Count only the bonds that change; cancel identical bonds on both sides.
8. **Hydration or lattice cycle.** Draw a cycle: solid to ions (lattice or sol. of anhydrous), hydrate to ions, difference is the hydration step.
9. **Spontaneity and crossover.** Put $\Delta H$ in J (multiply kJ by $10^3$) and $\Delta S$ in J K$^{-1}$, then $T=\Delta H/\Delta S$. Read off the table in section 3.
10. **$K$ from $\Delta G^\circ$ or reverse.** $\Delta G^\circ=-2.303RT\log K$; take $K$ in bar for gas equilibria; check the sign of $\Delta G^\circ$ before trusting the answer (positive means $K<1$).
11. **Degree of dissociation to $K_p$.** Tabulate moles, total moles $n_{tot}$, partial pressures $x_i p_{tot}$, then $K_p$. Use $\Delta G^\circ=-RT\ln K_p$.
12. **Van 't Hoff check.** For two temperatures, take the log ratio of $K$ values and multiply by $-R$ over the difference of inverse temperatures.

## 6 Common mistakes and traps

- Sign of $w$: IUPAC (work done on system is positive). Older books use $q-w$; JEE questions follow the IUPAC convention, so read the sign given.
- Free expansion is not reversible; the formula $w=-nRT\ln(V_2/V_1)$ does not apply to it.
- Using $\Delta n_g$ with liquids or solids. Only gases count.
- Units: R in J, $\Delta H$ often in kJ. Convert before $\Delta H-T\Delta S$ or $T=\Delta H/\Delta S$.
- L atm to J: $101.3$, not $100$, unless the question says L bar.
- Units of an expression like "$-321.30-xR$ kJ": if $xR$ is in J, $x=150$ means $0.150R$ kJ. Match the unit of the $R$ term to the unit of the rest.
- Enthalpy of formation must form exactly one mole of product from elements in standard states. Diamond and graphite differ.
- Bond enthalpy works only in the gas phase; include phase-change enthalpies otherwise.
- $\Delta G=0$ is equilibrium; $\Delta G^\circ=0$ means $K=1$, not equilibrium.
- $\Delta G<0$ says nothing about speed.
- Higher bond enthalpy means stronger bond; higher lattice enthalpy means more stable solid. Do not swap signs when the cycle is drawn in the other direction.
- For a reversed reaction, $\Delta H$ flips sign and $K$ becomes $1/K$; $\Delta G^\circ$ flips sign.
- Neutralisation with a weak acid is not $-57$ kJ.
- $\Delta H$ for a process with no change in gaseous moles equals $\Delta U$ (true for the benzoic-acid-type reaction only if $\Delta n_g=0$).
- Confusing $q_p$ with $q_V$: $q_p=\Delta H$ at constant pressure, $q_V=\Delta U$ at constant volume.
- Using $\ln$ and $\log$ interchangeably: $\Delta G^\circ=-RT\ln K=-2.303RT\log K$.
- Adiabatic expansions do not stay at the same $T$: $\Delta T\neq0$ unless $q=w=0$ and $\Delta U=0$.

## 7 Ten worked examples (JEE style)

**Example 1. Reversible isothermal work.** 2.0 mol ideal gas expands reversibly and isothermally at 300 K from 5 L to 50 L. Find $w$ and $q$. 
Solution: $w=-2.303\,nRT\log\dfrac{V_2}{V_1}=-2.303\times2\times8.314\times300\times\log10=-11{,}488$ J. $\Delta U=0$ so $q=+11{,}488$ J. 
Final answer: $w\approx-1.15\times10^4$ J (about $-11.5$ kJ), $q=+11.5$ kJ.

**Example 2. Irreversible one-step expansion.** 1.0 mol ideal gas at 300 K expands from 1 L to 10 L against a constant external pressure of 1 atm. Find $w$ in J.
Solution: $w=-p_{ext}\Delta V=-1\times(10-1)=-9$ L atm $=-9\times101.3=-912$ J (about $-911.7$ J).
Final answer: $w\approx-912$ J.

**Example 3. Free expansion.** 1.0 mol ideal gas at 300 K expands from 1 L into a vacuum until the volume is 5 L. Find $q$, $w$, $\Delta U$ and $\Delta S$.
Solution: $p_{ext}=0$ so $w=0$; the walls are adiabatic so $q=0$; $\Delta U=0$ (ideal gas, no $\Delta T$). $\Delta S=nR\ln\dfrac{V_2}{V_1}=8.314\ln5=13.38$ J K$^{-1}$.
Final answer: $q=0$, $w=0$, $\Delta U=0$, $\Delta S=+13.4$ J K$^{-1}$.

**Example 4. Reversible adiabatic expansion.** 1.0 mol monatomic ideal gas at $T_1=300$ K expands reversibly and adiabatically from $V_1=1$ L to $V_2=8$ L. Find $T_2$ and $w$.
Solution: $\gamma=\tfrac53$, $\gamma-1=\tfrac23$. $T_2=T_1(V_1/V_2)^{\gamma-1}=300\times(1/8)^{2/3}=300\times\tfrac14=75$ K. $\Delta U=nC_V\Delta T=1\times\tfrac32\times8.314\times(75-300)=-2{,}806$ J; $w=\Delta U$.
Final answer: $T_2=75$ K, $w=-2.81$ kJ.

**Example 5. $\Delta H$ from $\Delta U$.** The combustion enthalpy of CH$_4(g)$ at 298 K is $-890.3$ kJ mol$^{-1}$. Find $\Delta U$ for the same reaction.
Solution: $\text{CH}_4(g)+2\text{O}_2(g)\to\text{CO}_2(g)+2\text{H}_2\text{O(l)}$; $\Delta n_g=1-(1+2)=-2$. $\Delta U=\Delta H-\Delta n_gRT=-890.3-(-2)(8.314)(298)\times10^{-3}=-890.3+4.96=-885.3$ kJ.
Final answer: $\Delta U\approx-885.3$ kJ mol$^{-1}$.

**Example 6. Hess's law.** Given: $\text{C(s)}+\text{O}_2\to\text{CO}_2$, $\Delta H=-393.5$; $\text{CO(g)}+\tfrac12\text{O}_2\to\text{CO}_2$, $\Delta H=-283.0$. Find $\Delta H$ for $\text{C(s)}+\tfrac12\text{O}_2\to\text{CO(g)}$.
Solution: Target = (first equation) minus (second equation). $\Delta H=-393.5-(-283.0)=-110.5$ kJ.
Final answer: $-110.5$ kJ mol$^{-1}$.

**Example 7. Bond enthalpy.** Estimate $\Delta H$ for $\text{C}_2\text{H}_4(g)+\text{H}_2(g)\to\text{C}_2\text{H}_6(g)$ using C=C 614, C–C 347, C–H 414, H–H 436 kJ mol$^{-1}$.
Solution: Broken: C=C + H–H $=614+436=1050$. Formed: C–C + 2 new C–H $=347+2(414)=1175$. $\Delta H=1050-1175$.
Final answer: $\Delta H\approx-125$ kJ mol$^{-1}$ (estimate).

**Example 8. Spontaneity and crossover.** For a reaction, $\Delta H=+92.0$ kJ and $\Delta S=+198$ J K$^{-1}$. Find the temperature above which it is spontaneous and $\Delta G$ at 500 K.
Solution: $T_c=\dfrac{\Delta H}{\Delta S}=\dfrac{92{,}000}{198}=464.6$ K. Both $\Delta H$ and $\Delta S$ positive: spontaneous above $T_c$. At 500 K: $\Delta G=92{,}000-500(198)=92{,}000-99{,}000=-7{,}000$ J.
Final answer: spontaneous above about 465 K; $\Delta G(500\ \text{K})\approx-7.0$ kJ mol$^{-1}$.

**Example 9. $\Delta G^\circ$ from equilibrium.** For $\text{PCl}_5(g)\rightleftharpoons\text{PCl}_3(g)+\text{Cl}_2(g)$ at 500 K, 1 mol PCl$_5$ is 50 % dissociated at a total pressure of 2 atm. Find $K_p$ and $\Delta G^\circ$ (use atm as the standard state for this estimate, and note it).
Solution: Moles: PCl$_5$ 0.5, PCl$_3$ 0.5, Cl$_2$ 0.5; total 1.5 mol. Partial pressures: each $\tfrac{0.5}{1.5}\times2=0.667$ atm. $K_p=\dfrac{(0.667)(0.667)}{0.667}=0.667$. $\Delta G^\circ=-RT\ln K_p=-8.314\times500\times\ln0.667=+1{,}686$ J.
Final answer: $K_p\approx0.67$, $\Delta G^\circ\approx+1.69$ kJ mol$^{-1}$ (with 1 bar standard state the value changes by about 55 J; verify the convention the question uses).

**Example 10. Hydration enthalpy from solution enthalpies.** The enthalpy of solution of anhydrous CuSO$_4$ is $-70$ kJ mol$^{-1}$; of CuSO$_4\cdot5$H$_2$O it is $+12$ kJ mol$^{-1}$. Find the enthalpy of hydration of CuSO$_4$ to CuSO$_4\cdot5$H$_2$O.
Solution: $\Delta_{hyd}H=\Delta_{sol}H(\text{anhydrous})-\Delta_{sol}H(\text{hydrate})=(-70)-(+12)=-82$ kJ. The sign is negative (hydration releases heat), so the question's "$-x$" form gives $x=82$.
Final answer: $-82$ kJ mol$^{-1}$, so $x=82$.

## 8 Diagrams and tables worth drawing

1. **p-V diagram** (three curves from the same start point $(p_1,V_1)$ to the same $V_2$): reversible isothermal (hyperbola $pV=\text{const}$), reversible adiabatic (steeper curve, slope $-\gamma p/V$), and irreversible one-step expansion (horizontal line at $p_{ext}$, then vertical drop). Shade the area under each as the work magnitude; the isothermal area is the largest.
2. **Spontaneity 2 × 2 grid**: rows $\Delta H<0$ and $\Delta H>0$, columns $\Delta S>0$ and $\Delta S<0$. Each cell gives "always", "never", or "$T$ below/above $\Delta H/\Delta S$". Add a line $\Delta G=\Delta H-T\Delta S$ against $T$ with intercept $\Delta H$ and slope $-\Delta S$, crossing zero at $T_c$.
3. **Free expansion** diagram: two chambers joined by a valve, one holding gas and one vacuum; mark $p_{ext}=0$, $w=0$, $q=0$, $\Delta U=0$, $\Delta S>0$.
4. **Hess cycle for CO**: C(s) $\to$ CO$_2$ directly ($-393.5$), and C(s) $\to$ CO(g) $\to$ CO$_2$ ($-110.5$ then $-283.0$), with the same final state.
5. **Born-Haber cycle for NaCl**: an energy ladder from Na(s) + $\tfrac12$Cl$_2$(g) at the bottom up to NaCl(s) below; steps: sublimation, $\tfrac12$ bond dissociation, ionisation, electron gain, lattice (downward to solid). Check: $\Delta_fH=-411$.
6. **Hydration cycle for CuSO$_4$**: a triangle with CuSO$_4$(s) and CuSO$_4\cdot5$H$_2$O(s) on the top, both dissolving into Cu$^{2+}$(aq) + SO$_4^{2-}$(aq) at the bottom; left arrow $-70$, right arrow $+12$, top arrow the hydration $-82$.
7. **Table of process types**: rows isothermal, isobaric, isochoric, adiabatic, free expansion, cyclic; columns $q$, $w$, $\Delta U$, $\Delta H$, $\Delta S$. Fill with the section 2 results; this is the single most-used JEE summary.
8. **Table of standard formation enthalpy and standard entropy** for H$_2$O(l), H$_2$O(g), CO, CO$_2$, CH$_4$, NH$_3$ (values in section 3), used for quick $\Delta_rH$ and $\Delta S$ checks.

## 9 Items to verify before the sheet is written

- Whether NTA still lists Kirchhoff's law, Trouton's rule, and the Gibbs-Helmholtz relation (verify).
- Exact mean bond enthalpies quoted by NCERT and whether the question uses NCERT or another data set (verify).
- Neutralisation value (NCERT $-57.1$ versus $-55.8$ in other sources; sheet should say "about $-57$").
- Standard state convention in PYQs with atm-based $K_p$ (verify with the question's data table).
- Diamond $\Delta_fH^\circ$ and some standard entropy values quoted from memory (verify before printing).
