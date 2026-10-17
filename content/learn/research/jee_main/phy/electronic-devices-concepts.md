# Electronic Devices: concept research for the JEE Main cheat sheet

Chapter id: `electronic-devices`. Built from the existing syllabus note plus coaching-site syllabus lists and formula pages (sources at the end). Items marked **(verify)** are doubtful or conflicting across sources.

## Syllabus status (read first)

- **In the JEE Main list (confirmed on the NTA-mirroring syllabus pages):** semiconductors (intrinsic/extrinsic, n- and p-type), p-n junction diode and its I-V curve, diode as a rectifier, Zener diode, LED, photodiode, solar cell, logic gates (OR, AND, NOT, NAND, NOR).
- **Transistors: doubtful (verify).** Some coaching lists include transistor action, biasing, transistor as amplifier and as switch; the Allen mirror of the NTA list does not. Keep a short box on the sheet, not a full section. Last seen in 2019 PYQs.
- **Communication systems: likely not in JEE Main (verify).** Coaching pages that mention it say it appears about once per session, but the NTA-mirroring list does not carry it under this unit. The existing taxonomy already excludes the three 2019 items. Do not put it on the sheet.
- **Op-amps, feedback amplifiers, oscillators, digital electronics beyond gates (XOR, half adder): not in the NTA-mirroring list (verify).** Leave off the sheet.
- XOR and XNOR appear on some lists as "basic gates". Mention them only as a one-line aside (verify).

## 1 Concept map (teaching order)

1. **Energy bands in solids.** Valence band, conduction band, forbidden gap. Conductors overlap or are partly filled; insulators have a wide gap; semiconductors have a narrow gap that thermal energy or light can bridge.
2. **Intrinsic semiconductor.** Pure crystal: each thermal break creates one electron and one hole, so $n_e=n_h=n_i$. Conductivity rises steeply with temperature.
3. **Extrinsic semiconductor (doping).** Donors (pentavalent, e.g. P, As) add extra electrons, giving n-type with electrons as majority carriers. Acceptors (trivalent, e.g. B, Al, In) add holes, giving p-type. Each doped crystal is still electrically neutral.
4. **Mass-action law and carrier counting.** Even with doping, the product of electron and hole densities stays $n_i^2$, so the minority carrier density falls as the majority rises.
5. **Drift and conductivity.** Carriers drift in an applied field; both electrons and holes contribute, with their own mobilities. Resistivity is the inverse of conductivity.
6. **p-n junction.** Joining p and n regions makes carriers diffuse across the junction, leaving ions behind. The resulting depletion layer sets up a built-in potential that opposes further diffusion.
7. **Forward and reverse bias.** Forward bias shrinks the depletion layer and lets current flow above a knee voltage (about 0.7 V Si, 0.3 V Ge). Reverse bias widens the layer; only a small saturation current flows until breakdown.
8. **Diode I-V curve and dynamic resistance.** Exponential forward curve, flat reverse saturation, sharp breakdown. Dynamic (AC) resistance is the reciprocal slope at the operating point.
9. **Rectifiers.** Half-wave uses one diode and passes one half-cycle (output frequency equals input). Full-wave, with a centre-tap transformer or a four-diode bridge, passes both halves (output frequency is doubled). Smoothing with a capacitor is a concept item.
10. **Zener diode.** Designed to work in reverse breakdown, where its voltage stays near $V_Z$ over a current range. Used as a shunt voltage regulator with a series resistor.
11. **LED.** Forward-biased junction emitting a photon of energy about the band gap. Colour is set by the gap.
12. **Photodiode.** Reverse-biased; light creating electron-hole pairs raises the reverse current roughly in proportion to intensity.
13. **Solar cell.** No bias; works in the fourth quadrant of the I-V plane, delivering power. Key points are open-circuit voltage and short-circuit current.
14. **Logic gates.** Two-input (and one-input NOT) switching devices built from diodes and transistors. Each gate is defined by its truth table; combinations give Boolean expressions.
15. **Boolean algebra and universal gates.** De Morgan's theorems, basic identities, and NAND/NOR as universal gates.
16. **(Optional, verify) Transistor basics.** $I_E=I_C+I_B$, $\alpha$ and $\beta$, transistor as switch. Keep to a box.

## 2 Formulas and key results

Symbols: $n_e$, $n_h$ electron and hole densities (m$^{-3}$ or cm$^{-3}$); $n_i$ intrinsic density; $N_D$, $N_A$ donor and acceptor densities; $\mu$ mobility (m$^2$V$^{-1}$s$^{-1}$); $\sigma$ conductivity (S m$^{-1}$); $\rho$ resistivity ($\Omega$ m); $e=1.6\times10^{-19}$ C.

**Semiconductors**
- Mass-action law (equilibrium, any doping): $n_e n_h = n_i^2$.
- Conductivity: $\sigma = e(n_e\mu_e + n_h\mu_h)$; $\rho = 1/\sigma$.
- Drift velocity and mobility: $v_d = \mu E$, so $\mu = v_d/E$.
- n-type, $N_D \gg n_i$: $n_e \approx N_D$, $n_h = n_i^2/N_D$.
- p-type, $N_A \gg n_i$: $n_h \approx N_A$, $n_e = n_i^2/N_A$.
- Validity: the approximations need doping much larger than $n_i$; at very high temperature intrinsic behaviour takes over.

**Diodes and the junction**
- Shockley equation: $I = I_0\left(e^{eV/kT}-1\right)$ (ideal diode; some texts add an ideality factor $n$, verify which form the exam uses). $I_0$ is reverse saturation current. At 300 K, $kT/e \approx 26$ mV.
- Dynamic resistance: $r_d = \dfrac{\Delta V}{\Delta I}$ (slope inverse at the operating point).
- Knee/barrier voltage: about 0.7 V (Si), 0.3 V (Ge).
- Limiting cases: ideal forward diode = short; ideal reverse diode = open (until breakdown).

**Rectifiers (ideal diode, peak input $V_m$)**
- Half-wave: $V_{dc} = V_m/\pi$; output frequency $f$; ripple factor 1.21; efficiency 40.6%.
- Full-wave: $V_{dc} = 2V_m/\pi$; output frequency $2f$; ripple factor 0.48; efficiency 81.2%.
- Rectifier efficiency: $\eta = P_{dc}/P_{ac}\times100\%$. Ripple factor: $r = V_{rms,ac}/V_{dc}$.
- Form factors (half-wave $\pi/2$, full-wave $\pi/(2\sqrt2)$) appear in some notes; treat as low priority (verify).

**Zener regulator**
- Series supply $V_{in}$, series resistor $R_s$, load $R_L$, Zener at $V_Z$ (conducting):
  $I_s = \dfrac{V_{in}-V_Z}{R_s}$, $I_L = \dfrac{V_Z}{R_L}$, $I_Z = I_s - I_L \ge 0$.
- Maximum Zener current: $I_{Z,max} = P_{max}/V_Z$.
- Safe resistor: $R_{s,min} = \dfrac{V_{in}-V_Z}{I_{Z,max}}$ (worst case: load removed).

**Photon energy (LED, photodiode edge, acceptor-level photon)**
- $\lambda = \dfrac{hc}{E}$, and with $hc \approx 1240$ eV nm: $\lambda(\text{nm}) = \dfrac{1240}{E(\text{eV})}$. (Some JEE papers use $hc = 1242$ eV nm; check the question's given value.)

**Logic gates (Boolean)**
- AND $Y=AB$; OR $Y=A+B$; NOT $Y=\bar A$; NAND $Y=\overline{AB}$; NOR $Y=\overline{A+B}$.
- De Morgan: $\overline{A+B}=\bar A\bar B$, $\overline{AB}=\bar A+\bar B$.
- Identities: $A+\bar A=1$, $A\bar A=0$, $A+A=A$, $AA=A$, $A+AB=A$, $\bar{\bar A}=A$.
- XOR (verify if needed): $Y = A\bar B+\bar A B$.

**Transistor (only if the box is kept)**
- $I_E = I_C + I_B$; $\alpha = I_C/I_E$; $\beta = I_C/I_B$; $\beta = \alpha/(1-\alpha)$. Typical $\beta$ is large (tens to hundreds).

**Band gap and carrier data (section 6 repeats these).** Si 1.1 eV, Ge 0.72 eV, GaAs 1.42 eV.

## 3 Shortcuts and tricks (JEE Main style)

- **Universal-gate conversions.** Tie NAND inputs together to get NOT. NAND followed by NOT gives AND. Invert each input of a NAND to get OR. The NOR analogues work the same way.
- **Fast truth table.** Label every internal wire. Fill the table column by column, not row by row. For a two-input circuit there are only four rows; for three inputs, eight.
- **Identify a circuit in one line.** Feed the all-zero input first. If the output is 1 for all zeros, the circuit is NAND/NOR-like; if 0, it is AND/OR-like. Then check one mixed input to choose between them.
- **Simplify with De Morgan before the table.** Push bars inward, then cancel: $\overline{A+B}+AB'$ type expressions often collapse to one literal.
- **Output 1 search.** For "find inputs giving output 1", write the expression and test only the rows where the simplified form is 1.
- **Diode networks.** Assume each diode is off, check whether its anode is more positive than its cathode by the knee voltage; if yes, make it a wire (or a 0.7 V drop) and recompute. Reverse-biased diodes are open.
- **Zener check.** Assume conduction, compute $I_s$ and $I_L$, check $I_Z \ge 0$ and $I_Z V_Z \le P_{max}$. If either fails, the Zener is not regulating.
- **Rectifier frequency in one step.** Half-wave: same $f$. Full-wave: $2f$. Mains 50 Hz gives 100 Hz after full-wave.
- **Photon wavelength.** Divide 1240 by the energy in eV, then state nm. Convert to metres only if the option asks.
- **Photodiode and solar cell quadrants.** Photodiode: reverse-bias quadrant, curve shifts down with more light. Solar cell: fourth quadrant (power delivered).
- **Doping questions.** Compare the two doping levels: the side with the lower doping has the wider depletion region. The junction is asymmetric, so the depletion region reaches further into the lightly doped side.

## 4 Common mistakes

- Thinking an n-type crystal is charged. It is neutral; "n" names the majority carrier.
- Treating a Zener as a diode that works only in forward bias. It regulates in reverse breakdown.
- Using forward bias for a photodiode or LED confusion: LED is forward biased and emits; photodiode is reverse biased and detects.
- Saying full-wave output frequency equals input. It is doubled.
- Forgetting that reverse-biased diodes are removed from a network before computing currents.
- Forgetting the knee voltage when a question asks for a precise current (use 0.7 V for Si unless told otherwise).
- Reading a bubble on a gate symbol as decoration. It inverts the output (NAND vs AND, NOR vs OR).
- Misreading gate outputs for input-combination questions: one wrong column propagates to the answer.
- Using the wrong $hc$ constant: many JEE papers give $hc = 1242$ eV nm, not 1240.
- Taking a semiconductor's resistance to rise with temperature, as for metals. It falls.
- Treating $V_{dc}$ of a rectifier as the RMS value. $V_{dc}$ is the average; RMS is $V_m/\sqrt2$ for the sine input.
- Forgetting the Zener safe-current check when the load can be removed.

## 5 How JEE Main frames questions

Typical question shapes from the PYQ list in the existing note, plus the frames the coaching pages describe. Answers are the expected results; verify against the paper before use.

1. **Zener protective resistor (integer).** 10 V Zener, 0.4 W, supply 15 V. Answer: $R_{min} = 125\ \Omega$. Method: $I_{Z,max}=0.04$ A; $R=(15-10)/0.04$.
2. **Zener with 25 V supply, 0.5 W, $V_Z=10$ V.** Answer: 300 $\Omega$. Method: $I_{Z,max}=0.05$ A; $R=(25-10)/0.05$.
3. **Half-wave rectifier, peak 10 V.** Average output voltage: $10/\pi \approx 3.18$ V. Method: $V_{dc}=V_m/\pi$.
4. **Full-wave rectifier from 50 Hz mains.** Output frequency: 100 Hz. Method: full-wave doubles $f$.
5. **LED band gap 2.0 eV.** Emitted wavelength: 620 nm. Method: $1240/2.0$. (The 2024 PYQ on GaAs 1.42 eV gives about 873 nm with 1240, or about 875 nm with 1242.)
6. **Acceptor level question (2024 PYQ).** The option set is built around the given $hc$; the stated 6 eV acceptor level is physically implausible (verify before quoting it as a fact). Method: $\lambda = hc/E$.
7. **Diode with 10 V source, 1 kΩ series, Si diode forward.** Current: $(10-0.7)/1000 = 9.3$ mA. Method: forward diode as 0.7 V drop.
8. **Silicon doping ratio, $n_i = 1.5\times10^{10}$ cm$^{-3}$, $N_D=10^{15}$ cm$^{-3}$.** Minority hole density: $n_h = n_i^2/N_D = 2.25\times10^5$ cm$^{-3}$. Method: mass-action law.
9. **Dynamic resistance from an I-V graph (the 2024 circuit question).** If the curve shows $\Delta V = 0.1$ V for $\Delta I = 2$ mA, then $r_d = 50\ \Omega$. Method: slope inverse. The question asks which measurement circuit is correct: the diode forward biased with a series resistor, voltmeter across the diode.
10. **Gate circuit: two inputs A and B, $Y=\overline{A+B}\,+\,AB'$.** With $A=0$, $B=1$: first term 0, second term 0, so $Y=0$. Method: substitute and check each term.
11. **Gate identification (pair of circuits).** Typical options: AND/OR, NAND/NOR, AND/NOT, OR/NOT. Method: all-zero input output tells whether the circuit is inverting; one mixed input picks the function.
12. **Photodiode and solar cell statements.** Which statement is true about biasing or the I-V curve. Method: reverse bias for photodiode; fourth quadrant for solar cell.

## 6 Constants and values often needed

- **Band gaps (room temperature):** Si 1.1 eV; Ge 0.72 eV; GaAs 1.42 eV (quoted in JEE PYQ).
- **Knee/barrier voltage:** Si about 0.7 V; Ge about 0.3 V.
- **Thermal voltage:** $kT/e \approx 26$ mV at 300 K.
- **Intrinsic density:** Si $n_i \approx 1.5\times10^{10}$ cm$^{-3}$ at 300 K (standard value). Ge is about $2\times10^{13}$ cm$^{-3}$ (verify).
- **Typical doping in exam numbers:** about $10^{15}$ to $10^{18}$ cm$^{-3}$ per side (JEE PYQ uses $10^{15}$ and $10^{18}$).
- **Constants:** $hc = 1240$ eV nm (or 1242 as in some papers); $e = 1.6\times10^{-19}$ C; $k = 1.38\times10^{-23}$ J K$^{-1}$.
- **Rectifier numbers:** half-wave $1/\pi$ = 0.318; full-wave $2/\pi$ = 0.637; ripple 1.21 and 0.48; efficiency 40.6% and 81.2%.
- **Mobility orders of magnitude:** electrons in Si about $0.14$ m$^2$V$^{-1}$s$^{-1}$; holes lower (verify before using).

## Sources

- https://www.vedantu.com/jee-main/physics-electronic-devices-revision-notes
- https://www.aakash.ac.in/jee-main-physics-formulas/electronic-devices-and-communication-systems
- https://www.pw.live/iit-jee/exams/jee-2026-semiconductor-in-one-shot
- https://www.vedantu.com/iit-jee/electronic-devices
- https://www.aakash.ac.in/jee-main-physics-syllabus
- https://allen.in/jee/physics/class-12-chapter-14-semiconductor-electronics-materials-devices-and-simple-circuits
- https://www.careers360.com/question-what-are-the-chapters-for-jee-main-and-advance
- https://store.pw.live/blogs/jee-exams/jee-mains-2026-syllabus
- https://motion.ac.in/blog/jee-main-reduced-or-deleted-syllabus-topics/
- https://www.resonance.ac.in/jee-main/syllabus.aspx
- https://ftp.vedantu.com/jee-main/physics-basic-logic-gates
