---
chapter: electronic-devices
name: Electronic Devices
nta_topics: ["Semiconductors, semiconductor diode: I-V characteristics in forward and reverse bias, diode as a rectifier (confirmed opening, Careers360 mirror); I-V characteristics of LED, the photodiode, solar cell and Zener diode; Zener diode as a voltage regulator; logic gates (OR, AND, NOT, NAND and NOR) (items confirmed present; wording recalled, verify). Transistors NOT listed (mirror check)."]
ncert: ["XII: Semiconductor Electronics: Materials, Devices and Simple Circuits"]
reference_books: ["HC Verma Vol 2: Semiconductors and Semiconductor Devices", "DC Pandey Optics and Modern Physics: Semiconductors"]
tier: low
confidence: high
---
## Subtopics (revision order)
- semiconductors: band picture, intrinsic and extrinsic (n- and p-type) semiconductors, carrier concentrations, conductivity.
- diodes: p-n junction, depletion layer, forward and reverse bias, I-V curve, dynamic resistance, half- and full-wave rectifiers, Zener regulator, LED, photodiode, solar cell.
- logic-gates: OR, AND, NOT, NAND, NOR truth tables, combinations of gates, Boolean expressions.
- transistors: our taxonomy slot; 4 PYQs, all 2019; not in the current NTA list. Leave it off the sheet.

## Must-know formulas
### Semiconductors
**Mass-action law**: $n_en_h=n_i^2$ (in equilibrium)
**Conductivity**: $\sigma=e(n_e\mu_e+n_h\mu_h)$, $\rho=\frac1\sigma$
**Doped (n-type, donor density $N_D\gg n_i$)**: $n_e\approx N_D$, $n_h=\frac{n_i^2}{N_D}$
**Photon to cross a gap**: $\lambda_{max}=\frac{hc}{E_g}$, $\lambda(\text{nm})=\frac{1240}{E_g(\text{eV})}$
### Diodes and rectifiers
**Dynamic resistance**: $r_d=\frac{\Delta V}{\Delta I}$ (slope inverse of the I-V curve at the operating point)
**Half-wave rectifier**: output frequency $f$ (same as input); conducts for half the cycle
**Full-wave rectifier**: output frequency $2f$
**Rectified averages (ideal diode)**: half-wave $V_{dc}=\frac{V_0}{\pi}$, full-wave $V_{dc}=\frac{2V_0}{\pi}$
**Zener regulator**: $I_s=\frac{V_{in}-V_Z}{R_s}$, $I_Z=I_s-I_L$, $I_L=\frac{V_Z}{R_L}$
**Zener safe series resistor**: $I_{Z,max}=\frac{P_{max}}{V_Z}$, $R_{s,min}=\frac{V_{in}-V_Z}{I_{Z,max}}$
### Gates (Boolean)
**OR**: $Y=A+B$; **AND**: $Y=A\cdot B$; **NOT**: $Y=\bar A$; **NAND**: $Y=\overline{A\cdot B}$; **NOR**: $Y=\overline{A+B}$
**De Morgan**: $\overline{A+B}=\bar A\cdot\bar B$, $\overline{A\cdot B}=\bar A+\bar B$
**Useful identities**: $A+\bar A=1$, $A\cdot\bar A=0$, $A+AB=A$, $\bar{\bar A}=A$

## Standard results and shortcuts
- Barrier potential: about 0.7 V (Si), 0.3 V (Ge). An ideal diode is a short in forward bias, open in reverse.
- In reverse bias a small, nearly constant saturation current flows until breakdown (Zener or avalanche).
- Depletion region extends further into the more lightly doped side (jee_main-20260405s2-q45 style).
- LED: forward bias; emitted photon energy about $E_g$ (GaAs 1.42 eV gives about 875 nm, jee_main-20240409s1-q19).
- Photodiode: reverse bias; current rises with light intensity (minority carriers).
- Solar cell: no external bias; I-V curve drawn in the fourth quadrant; open-circuit voltage and short-circuit current.
- Zener: used in reverse bias above breakdown as a voltage regulator; 10 V, 0.4 W at 15 V gives 125 Ω; 10 V, 0.5 W at 25 V gives 300 Ω.
- NAND and NOR are universal gates: NAND with both inputs tied is NOT; NAND followed by NOT is AND; NOT on each input then NAND is OR.
- Two NOT gates in series give back the input; NOR with tied inputs is NOT.
- Diode in a resistive circuit: first decide which diodes are forward biased, then replace them by wires (or 0.7 V drops).

## Method templates
- **Gate circuit**: build the truth table column by column (label each internal wire), or simplify with De Morgan; match to a single named gate.
- **LED-glow / output questions**: find the input combination that makes the final output 1.
- **Zener circuit**: assume the Zener conducts, set $V_L=V_Z$, find $I_s$, $I_L$, $I_Z$; check $I_Z\ge0$ and $I_ZV_Z\le P_{max}$.
- **Diode network**: test each diode's bias with the cell polarity; reverse-biased diodes are removed.
- **Band-gap or acceptor-level photon**: $\lambda=1240/E$ (nm, eV).

## Common traps and misconceptions
- An n-type semiconductor is electrically neutral; "n" refers to the majority carriers, not net charge.
- Increasing temperature raises intrinsic carrier density and lowers a semiconductor's resistance (opposite of metals).
- A Zener works in reverse bias; in forward bias it is an ordinary diode.
- A photodiode is operated in reverse bias, not forward.
- Full-wave output frequency is twice the input; half-wave keeps the input frequency.
- Bubble on a gate symbol means inversion: check every bubble when reading a circuit picture.
- The current "dynamic resistance" measurement circuit needs the diode forward biased with a series resistor and a voltmeter across the diode (jee_main-20240404s2-q20 asks which circuit is correct).

## How JEE Main asks it
Logic-gate circuits are the commonest (identify the equivalent gate, fill a truth table, find inputs for output 1; mostly images). Then Zener protective resistor (integer), LED or band-gap wavelength, diode biasing in circuits, rectifier output frequency and statement questions on photodiode, solar cell and LED biasing, doping and depletion width.

## PYQ evidence
52 tagged on-syllabus (2019/2024/2025/2026): logic-gates 26, diodes 20, transistors 4 (2019 only, off-syllabus now), semiconductors 2. Plus 3 off-syllabus Communication Systems questions from 2019, tagged here under `semiconductors` (jee_main-20190409s1-q30, jee_main-20190409s2-q30, jee_main-20190410s1-q29), excluded. Many gate questions are image-only. Small sample.
- jee_main-20260124s1-q47: "A voltage regulating circuit consisting of Zener diode, having break-down voltage of 10 V and maximum power dissipation of 0.4 W, is operated at 15 V. The approximate value of protective resistance in this circuit is ___"
- jee_main-20260405s2-q45: "In a semiconductor p-n diode, the doping concentrations on p-side and n-side are $10^{15}$ atoms/cm$^3$ and $10^{18}$ atoms/cm$^3$, respectively. Which one of the following statements is true?"
- jee_main-20240409s1-q19: "A light emitting diode (LED) is fabricated using GaAs semiconducting material whose band gap is 1.42eV. The wavelength of light emitted from the LED is :"
- jee_main-20240406s2-q19: "The acceptor level of a p-type semiconductor is 6eV. The maximum wavelength of light which can create a hole would be: Given $hc = 1242eVnm$."
- jee_main-20260402s2-q30: "If X and Y are the inputs, the given circuit works as ________."

## Figures worth drawing
- Gate symbols with truth tables (OR, AND, NOT, NAND, NOR) in one strip, plus NAND-only realisations of NOT, AND, OR.
- Diode I-V curve (forward knee, reverse saturation, Zener breakdown).
- Half-wave and full-wave (centre-tap) rectifier circuits with input and output waveforms.
- Zener regulator circuit with $R_s$, $R_L$ and the current split.
- I-V curves of LED, photodiode (curves for increasing intensity, third quadrant) and solar cell (fourth quadrant).
- Energy bands of conductor, semiconductor, insulator; donor and acceptor levels.

## Needs verification
- jee_main-20240406s2-q19's "acceptor level is 6 eV" is likely a paper typo (acceptor levels are ~0.01 to 0.05 eV above the valence band); do not quote it as a physics fact.
- The 2026 question jee_main-20260404s2-q45 was hit by the Communication keyword scan but is a diode question; it is counted in diodes.
- NTA wording ("the photodiode", gate list) partly recalled; items confirmed present.
