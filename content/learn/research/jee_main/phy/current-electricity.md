---
chapter: current-electricity
name: Current Electricity
nta_topics: ["Current Electricity: electric current, drift velocity, mobility and their relation with electric current; Ohm's law, electrical resistance, V-I characteristics of ohmic and non-ohmic conductors, electrical energy and power, electrical resistivity and conductivity; series and parallel combinations of resistors; temperature dependence of resistance; internal resistance, potential difference and emf of a cell, combination of cells in series and parallel; Kirchhoff's laws and their applications; Wheatstone bridge, metre bridge (verify; potentiometer is in the older list, check whether still present)"]
ncert: ["XII: Current Electricity"]
reference_books: ["Vol 2: Electric Current in Conductors; Thermal and Chemical Effects of Electric Current"]
tier: high
confidence: high
---
## Subtopics
- Current, drift velocity, mobility, resistivity, temperature dependence.
- Resistor combinations, stretched wires.
- Kirchhoff's laws, Wheatstone bridge, symmetric networks.
- Cells: emf, internal resistance, combinations, max power.
- Heating and power.
- Instruments: ammeter/voltmeter conversion, metre bridge, (potentiometer).
- RC circuits (as tagged).

## Must-know formulas
**Current** — $I=\frac{dq}{dt}=neAv_d$
**Drift velocity** — $v_d=\frac{eE\tau}{m}$; mobility $\mu=\frac{v_d}{E}=\frac{e\tau}{m}$
**Resistance** — $R=\frac{\rho l}{A}$; $\rho=\frac{m}{ne^2\tau}$
**Ohm (micro)** — $\vec J=\sigma\vec E$
**Temperature** — $R_T=R_0(1+\alpha\Delta T)$
**Series / parallel** — $R_s=\sum R_i$; $\frac1{R_p}=\sum\frac1{R_i}$
**Kirchhoff** — junction $\sum I=0$; loop $\sum\Delta V=0$
**Wheatstone balance** — $\frac PQ=\frac RS$
**Metre bridge** — $\frac{R}{S}=\frac{l}{100-l}$ (l in cm)
**Cell terminal voltage** — $V=\varepsilon-Ir$ (discharging), $\varepsilon+Ir$ (charging)
**Cells in series** — $\varepsilon_{eq}=\sum\varepsilon_i$, $r_{eq}=\sum r_i$
**Cells in parallel** — $\varepsilon_{eq}=\frac{\sum\varepsilon_i/r_i}{\sum1/r_i}$, $\frac1{r_{eq}}=\sum\frac1{r_i}$
**Power** — $P=VI=I^2R=\frac{V^2}{R}$
**Max power transfer** — $R=r$, $P_{max}=\frac{\varepsilon^2}{4r}$
**Ammeter shunt** — $S=\frac{I_gG}{I-I_g}$
**Voltmeter series resistance** — $R=\frac{V}{I_g}-G$
**Potentiometer** — $\frac{\varepsilon_1}{\varepsilon_2}=\frac{l_1}{l_2}$; internal resistance $r=R\left(\frac{l_1}{l_2}-1\right)$
**RC charging** — $q=Q_0(1-e^{-t/RC})$; discharging $q=Q_0e^{-t/RC}$; $\tau=RC$

## Standard results and shortcuts
- Wire stretched n times (volume constant): $R\to n^2R$ (PYQ jee_main-20190409s2-q17).
- Wire bent into circle, points diametrically opposite: $R/4$; points subtending angle $\theta$: $\frac{R\theta(2\pi-\theta)}{4\pi^2}$.
- Bulbs in series: lower-wattage (higher R) glows brighter; in parallel: higher-wattage glows brighter.
- Ideal ammeter R = 0, ideal voltmeter R = ∞.
- Colour code: B B R O Y G B V G W = 0–9; gold 5%, silver 10%.

## Method templates
- Network: look for Wheatstone balance or symmetry (equal-potential points) before Kirchhoff.
- Instrument conversion: write $I_gG=(I-I_g)S$ or $V=I_g(G+R)$.
- Meter bridge with swapped resistors: two balance lengths, eliminate end error.
- RC steady state: no current through capacitor branch; capacitor voltage = voltage across parallel branch.

## Common traps
- Max power in R occurs at $R=r$, but efficiency is then only 50%.
- Drift speed is tiny (~mm/s); signal travels at near light speed.
- $\alpha$ negative for semiconductors.
- Parallel cells formula needs consistent polarity (sign of emf).

## How JEE Main asks it
Very frequent: galvanometer conversion, network equivalent resistance, Kirchhoff with two cells, metre bridge, drift velocity, stretched wire, colour code, RC time constant.

## PYQ evidence
116 tagged: circuits-kirchhoff 43, instruments 25, ohm-resistivity 21, heating-power 11, cells-emf 9, rc-circuits 7.
- jee_main-20190408s2-q19: "A cell of internal resistance r drives current through an external resistance R. The power delivered by the cell to the external resistance will be maximum when:"
- jee_main-20190409s1-q20: "A moving coil galvanometer has resistance $50 \, \Omega$ and it indicates full deflection at 4 mA current. A voltmeter is made using this galvanometer and a $5 \, k\Omega$ resistance..."
- jee_main-20190409s2-q17: "A metal wire of resistance $3\,\Omega$ is elongated to make a uniform wire of double its previous length. This new wire is now bent and the ends joined to make a circle..."
- jee_main-20190409s2-q18: "The resistance of a galvanometer is 50 ohm and the maximum current which can be passed through it is 0.002 A. What resistance must be connected to it in order to convert it into an ammeter o..."

## Figures worth drawing
- Wheatstone bridge; metre bridge set-up; ammeter (shunt) and voltmeter (series R) conversions; V-I of ohmic vs non-ohmic; RC charging curve.

## Needs verification
- Potentiometer: in older NTA lists; recalled 2024+ list may have dropped it, and eSaral's experiment list no longer includes it. Keep formulas but mark scope.
- RC circuits: NCERT covers capacitors and resistors separately; whether NTA expects transient RC is unclear (7 tagged PYQs suggest it appears).
