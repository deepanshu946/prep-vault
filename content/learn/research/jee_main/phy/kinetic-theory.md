---
chapter: kinetic-theory
name: Kinetic Theory of Gases
nta_topics: ["Kinetic Theory of Gases: equation of state of a perfect gas, work done on compressing a gas; kinetic theory of gases: assumptions, the concept of pressure; kinetic interpretation of temperature: RMS speed of gas molecules; degrees of freedom; law of equipartition of energy and applications to specific heat capacities of gases; mean free path; Avogadro's number (verify)"]
ncert: ["XI: Kinetic Theory"]
reference_books: ["Vol 2: Kinetic Theory of Gases; Specific Heat Capacities of Gases"]
tier: low
confidence: high
---
## Subtopics
- Ideal gas equation and gas laws.
- Pressure from kinetic theory, molecular speeds, temperature.
- Degrees of freedom, equipartition, $C_V$, $C_P$, $\gamma$, mixtures.
- Mean free path.

## Must-know formulas
**Ideal gas** — $PV=nRT=Nk_BT$; $R=8.314\ \mathrm{J\,mol^{-1}K^{-1}}$, $k_B=1.38\times10^{-23}\ \mathrm{J/K}$
**Pressure** — $P=\tfrac13\rho v_{rms}^2=\tfrac13\frac{N}{V}mv_{rms}^2$
**Mean KE per molecule (translational)** — $\tfrac32k_BT$
**Speeds** — $v_{rms}=\sqrt{\frac{3RT}{M}}$, $v_{avg}=\sqrt{\frac{8RT}{\pi M}}$, $v_{mp}=\sqrt{\frac{2RT}{M}}$ — M in kg/mol.
**Equipartition** — energy $\tfrac12k_BT$ per degree of freedom per molecule; $U=\frac f2nRT$
**Heat capacities** — $C_V=\frac f2R$, $C_P=\left(\frac f2+1\right)R$, $\gamma=1+\frac2f$
**Degrees of freedom** — monatomic 3; diatomic rigid 5 (7 with vibration at high T); non-linear polyatomic rigid 6
**Mixture** — $C_{V,mix}=\frac{n_1C_{V1}+n_2C_{V2}}{n_1+n_2}$; $\gamma_{mix}=\frac{C_{P,mix}}{C_{V,mix}}$
**Mean free path** — $\lambda=\frac{1}{\sqrt2\,\pi d^2 n}=\frac{k_BT}{\sqrt2\,\pi d^2P}$ — n = number density.

## Standard results and shortcuts
- $v_{rms}:v_{avg}:v_{mp}\approx1.73:1.60:1.41$; $v_{rms}>v_{avg}>v_{mp}$.
- $v_{rms}\propto\sqrt{T/M}$, independent of P at fixed T (PYQ jee_main-20190409s1-q11: pressure change is a distractor).
- $\gamma$: monatomic 5/3, diatomic 7/5, rigid non-linear polyatomic 4/3.
- Energy per mole: $U=\frac f2RT$ (total, not just translational).

## Method templates
- Speed at new T: scale by $\sqrt{T_2/T_1}$ in kelvin; ignore P unless T changes.
- Mixture: add moles, add $nC_V$, then $C_P=C_V+R$.
- Given $C_P,C_V$ in J/mol K: $R=C_P-C_V$ and $f=2C_V/R$.

## Common traps
- Celsius in $\sqrt T$: convert to kelvin.
- Molar mass in kg/mol, not g/mol.
- "Rotational + translational + vibrational" HCl (PYQ jee_main-20190409s1-q12): count only what the question says.
- Mean free path depends on number density, not on molecular speed.

## How JEE Main asks it
MCQ/integer: rms speed changes, escape-speed temperature, $\gamma$ of mixtures, degrees of freedom statements, ratio of speeds.

## PYQ evidence
43 tagged: ideal-gas 24, dof-specific-heat 15, mean-free-path 4. Small sample.
- jee_main-20190408s2-q12: "The temperature, at which the root mean square velocity of hydrogen molecules equals their escape their escape velocity from the earth, is closest to:"
- jee_main-20190409s1-q11: "For given gas at 1 atm pressure, rms speed of the molecules is 200 m/s at $127^{\circ}$C. At 2 atm pressure and at $227^{\circ}$C, the rms speed of the molecules will be:"
- jee_main-20190409s1-q12: "An HCl molecule has rotational, translational and vibrational motions. If the rms velocity of HCl molecules in its gaseous phase is v, m is its mass and k_{B} is Boltzmann's constant, then its..."
- jee_main-20190409s2-q11: "The specific heats, $C_{p}$ and $C_{v}$ of a gas of diatomic molecules, A, are given (in units of J mol$^{-1}$ K$^{-1}$) by 29 and 22, respectively..."

## Figures worth drawing
- Maxwell speed distribution with $v_{mp}$, $v_{avg}$, $v_{rms}$ marked; shift with T.
- Table: f, $C_V$, $C_P$, $\gamma$ for mono, di, poly.

## Needs verification
- NTA wording (recalled).
- The Maxwell distribution curve itself may be outside the NCERT/NTA scope; keep it as a picture, not a formula.
