---
chapter: thermodynamics
name: Thermodynamics
nta_topics: ["Thermodynamics: thermal equilibrium, zeroth law of thermodynamics, the concept of temperature; heat, work and internal energy; first law of thermodynamics, isothermal and adiabatic processes; second law of thermodynamics: reversible and irreversible processes (recalled, verify; Carnot engine is listed by eSaral)"]
ncert: ["XI: Thermodynamics"]
reference_books: ["Vol 2: Laws of Thermodynamics; Specific Heat Capacities of Gases"]
tier: medium
confidence: high
---
## Subtopics
- Zeroth law, temperature, internal energy.
- First law and processes: isochoric, isobaric, isothermal, adiabatic, polytropic, cyclic.
- Indicator (P-V) diagrams and work.
- Second law, heat engines, refrigerators, Carnot.

## Must-know formulas
**First law** — $\Delta Q=\Delta U+W$ ($W$ = work done BY gas)
**Work** — $W=\int P\,dV$ = area under P-V curve
**Internal energy (ideal)** — $\Delta U=nC_V\Delta T$ for any process
**Mayer** — $C_P-C_V=R$; $\gamma=C_P/C_V$
**Isothermal** — $W=nRT\ln\frac{V_2}{V_1}$, $\Delta U=0$
**Adiabatic** — $PV^\gamma$=const, $TV^{\gamma-1}$=const, $P^{1-\gamma}T^\gamma$=const; $W=\frac{P_1V_1-P_2V_2}{\gamma-1}=\frac{nR(T_1-T_2)}{\gamma-1}$
**Isobaric** — $W=P\Delta V=nR\Delta T$, $Q=nC_P\Delta T$, $\frac{W}{Q}=\frac{R}{C_P}=1-\frac1\gamma$
**Polytropic** $PV^x$=const — $C=C_V+\frac{R}{1-x}$, $W=\frac{nR\Delta T}{1-x}$
**Slopes** — isothermal $\frac{dP}{dV}=-\frac PV$; adiabatic $-\gamma\frac PV$
**Engine efficiency** — $\eta=\frac{W}{Q_H}=1-\frac{Q_C}{Q_H}$
**Carnot** — $\eta=1-\frac{T_C}{T_H}$ (kelvin)
**Refrigerator COP** — $\beta=\frac{Q_C}{W}=\frac{T_C}{T_H-T_C}$ (Carnot)

## Standard results and shortcuts
- Cyclic process: $\Delta U=0$, net W = enclosed area (clockwise on P-V: positive work by gas).
- Free expansion: $W=0$, $Q=0$, $\Delta U=0$, T unchanged for ideal gas.
- $\beta=\frac{1-\eta}{\eta}$ for engine run backwards (same reservoirs, reversible).
- Heat at constant volume (heating gas in rigid cylinder): $Q=nC_V\Delta T$.

## Common traps
- Sign convention: NCERT uses $\Delta Q=\Delta U+\Delta W$ with $W$ by the system. Some books use work on system. State it.
- Temperatures in kelvin in Carnot and gas formulas.
- Adiabatic is not isothermal: $Q=0$ but T changes.
- Data in kcal vs J: 1 cal = 4.18 or 4.2 J as given (PYQ jee_main-20240127s1-q08).
- STP molar volume 22.4 L (older) vs 22.7 L (IUPAC 1 bar): use what the paper implies.

## How JEE Main asks it
Numerical: process given as P(V) relation, find work/heat; W/Q ratio for isobaric; cycle efficiency from P-V diagram; adiabatic compression temperature; Carnot statements.

## PYQ evidence
58 tagged: first-law-processes 54, thermal-equilibrium 2, second-law-engines 2. Engines look under-tagged; the sample is small and skewed.
- jee_main-20190410s1-q08: "n moles of an ideal gas with constant volume heat capacity $C_{v}$ undergo an isobaric expansion by certain volume. The ratio of the work done in the process, to the heat supplied is"
- jee_main-20190410s1-q09: "A cylinder with fixed capacity of 67.2 litre contains helium gas at STP. The amount of heat needed to raise the temperature of the gas by $20^{\circ}$C is:"
- jee_main-20240127s1-q08: "0.08 kg air is heated at constant volume through $5^{\circ}$C. The specific heat of air at constant volume is 0.17 kcal kg$^{-1}$ $^{\circ}$C$^{-1}$..."

## Figures worth drawing
- P-V diagram with all four processes from one point (adiabatic steeper than isothermal). Carnot cycle. Engine/refrigerator block diagram.

## Needs verification
- Whether NTA lists Carnot engine/efficiency explicitly in the current text (eSaral says yes; recalled NTA text mentions only reversible/irreversible processes).
