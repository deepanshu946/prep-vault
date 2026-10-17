# Current Electricity: JEE Main concept research

Chapter id: `current-electricity`. Built from the chapter brief, public JEE Main prep pages (listed at the end), and standard textbook results. Items marked **(verify)** could not be confirmed against an official NTA document.

## 1 Concept map (teaching order)

1. **Electric current and charge flow.** Current is charge crossing a cross-section per unit time. It is a scalar with a conventional direction opposite to electron motion.
2. **Current density.** $\vec J = I/A$ points along the current. It links the microscopic picture (carrier density and drift) to the circuit.
3. **Drift velocity and mobility.** Electrons drift slowly (about a millimetre per second) under a field and collide repeatedly. Mobility is drift velocity per unit field. This explains why the current is set by the field, not the electron speed.
4. **Ohm's law and V-I characteristics.** $V = IR$ holds for ohmic conductors at constant temperature. Non-ohmic devices (diodes, filament lamps) have a curved V-I graph, and their resistance depends on operating point.
5. **Resistance, resistivity and conductivity.** $R = \rho l/A$ separates geometry from material. Resistivity is a material property; resistance depends on shape as well.
6. **Temperature dependence.** Resistance changes linearly over small ranges, $R_T = R_0(1+\alpha\Delta T)$. The sign of $\alpha$ tells metals (positive) from semiconductors (negative). Alloys such as manganin and nichrome have nearly zero $\alpha$.
7. **Resistor colour code.** Four-band code: two digits, a multiplier and a tolerance. Used in questions mainly for reading values.
8. **Series and parallel combinations.** Series resistances add; parallel conductances add. Voltage and current divider rules follow directly.
9. **Electrical energy and power, heating.** $P = VI = I^2R = V^2/R$. In series the higher resistance dissipates more; in parallel the lower resistance dissipates more.
10. **EMF and internal resistance.** A real cell has EMF $\varepsilon$ and internal resistance $r$. Terminal voltage falls as current is drawn: $V = \varepsilon - Ir$ while discharging.
11. **Combinations of cells.** Series adds EMF and resistance. Identical parallel cells keep the EMF and divide the resistance. Unequal parallel cells need a weighted formula.
12. **Maximum power transfer.** Power to the external load is largest when the load equals the internal resistance, $R = r$. At that point efficiency is only 50%.
13. **Kirchhoff's laws.** Junction rule (charge conservation) and loop rule (energy conservation). These solve any network that series and parallel rules cannot.
14. **Wheatstone bridge.** A four-arm network with a galvanometer across the middle. At balance no current flows in the galvanometer, so the bridge reduces to two simple series paths.
15. **Meter bridge.** A Wheatstone bridge with a uniform one-metre wire. The balance point divides the wire in the same ratio as the resistances.
16. **Potentiometer.** A uniform wire carrying a steady current gives a constant potential gradient. Comparing balance lengths compares EMFs or finds internal resistance. Scope **(verify)**: listed in older NTA lists and in several current prep pages, but I could not confirm it in the current official PDF.
17. **Galvanometer conversions.** A shunt turns a galvanometer into an ammeter (low resistance in parallel). A high series resistance turns it into a voltmeter.
18. **RC transients.** Capacitor charging and discharging through a resistor, with time constant $\tau = RC$. Scope **(verify)**: NCERT covers capacitors and resistors separately; several prep sources treat transient RC as part of this chapter, and the PYQ tagging suggests it appears.

Stretched and bent wire problems are a recurring sub-family under item 5 and are covered in section 3.

## 2 Formulas and key results

Symbols are SI throughout unless noted.

**Current and drift**
- $I = \dfrac{dq}{dt}$. Unit: A (C/s). Valid for steady and time-varying current; for steady current $I = Q/t$.
- $I = n e A v_d$. $n$: free-electron density (m$^{-3}$); $e = 1.6\times10^{-19}$ C; $A$: cross-section (m$^2$); $v_d$: drift speed (m/s).
- $v_d = \dfrac{eE\tau}{m}$. $E$: field (V/m); $\tau$: mean free time (s); $m$: electron mass.
- $\mu = \dfrac{v_d}{E} = \dfrac{e\tau}{m}$. Unit: m$^2$/(V·s).
- $\vec J = n e \vec v_d = \sigma \vec E$. Ohm's law in microscopic form. Unit of $J$: A/m$^2$.

**Ohm's law and resistance**
- $V = IR$. Valid for ohmic conductors at constant temperature.
- $R = \dfrac{\rho l}{A}$. Unit of $\rho$: $\Omega\cdot$m.
- $\rho = \dfrac{m}{n e^2 \tau}$, $\sigma = \dfrac{1}{\rho} = \dfrac{n e^2\tau}{m}$.
- Conductance $G = 1/R$ (siemens). Conductivity $\sigma = 1/\rho$ (S/m).

**Temperature**
- $R_T = R_0(1+\alpha\Delta T)$, $\rho_T = \rho_0(1+\alpha\Delta T)$. $\alpha$ in K$^{-1}$. Valid over moderate $\Delta T$.
- Metals: $\alpha > 0$. Semiconductors: $\alpha < 0$. Alloys: $\alpha \approx 0$.

**Combinations**
- Series: $R_{eq} = \sum R_i$.
- Parallel: $\dfrac{1}{R_{eq}} = \sum \dfrac{1}{R_i}$; two resistors: $R_{eq} = \dfrac{R_1R_2}{R_1+R_2}$.
- Voltage divider: $V_1 = V\dfrac{R_1}{R_1+R_2}$. Current divider: $I_1 = I\dfrac{R_2}{R_1+R_2}$.

**Power and heating**
- $P = VI = I^2R = \dfrac{V^2}{R}$. Unit: W.
- $H = I^2Rt = VIt = \dfrac{V^2 t}{R}$. Unit: J. 1 kWh $= 3.6\times10^6$ J.
- Series (same $I$): $P \propto R$. Parallel (same $V$): $P \propto 1/R$.

**Cells**
- Discharging: $V = \varepsilon - Ir$. Charging: $V = \varepsilon + Ir$. At $I = 0$, $V = \varepsilon$.
- Circuit with external $R$: $I = \dfrac{\varepsilon}{R + r}$.
- Maximum external power: $R = r$, $P_{max} = \dfrac{\varepsilon^2}{4r}$, efficiency 50%.
- $n$ identical cells in series: $\varepsilon_{eq} = n\varepsilon$, $r_{eq} = nr$. Best when $R \gg nr$.
- $m$ identical cells in parallel: $\varepsilon_{eq} = \varepsilon$, $r_{eq} = r/m$. Best when $R \ll r/m$.
- Two unequal cells in parallel: $\varepsilon_{eq} = \dfrac{\varepsilon_1 r_2 + \varepsilon_2 r_1}{r_1 + r_2}$, $r_{eq} = \dfrac{r_1 r_2}{r_1+r_2}$.
- Opposing cells in series: $\varepsilon_{eq} = |\varepsilon_1 - \varepsilon_2|$, $r_{eq} = r_1 + r_2$.

**Kirchhoff's laws**
- Junction: $\sum I = 0$ at a node (currents in = currents out).
- Loop: $\sum \Delta V = 0$ around any closed loop. Equivalently $\sum \varepsilon = \sum IR$ with consistent signs.
- Sign convention: crossing a resistor in the direction of assumed current gives $-IR$; crossing a cell from $-$ to $+$ gives $+\varepsilon$.
- Independent equations: $(n-1)$ junction equations for $n$ nodes, and $(b-n+1)$ loop equations for $b$ branches.

**Bridges and potentiometer**
- Wheatstone balance: $\dfrac{P}{Q} = \dfrac{R}{S}$, equivalently $PS = QR$. Galvanometer current is zero.
- Meter bridge: $\dfrac{X}{R} = \dfrac{l}{100-l}$, so $X = \dfrac{Rl}{100-l}$. $l$ in cm, measured from the end where $X$ is connected.
- Potentiometer: potential gradient $\phi = V/L$ (V/m). EMF comparison: $\dfrac{\varepsilon_1}{\varepsilon_2} = \dfrac{l_1}{l_2}$.
- Internal resistance by potentiometer: $r = R\left(\dfrac{l_1}{l_2} - 1\right)$, where $l_1$ is the open-circuit balancing length and $l_2$ the length with external $R$ in circuit **(verify the form against your textbook)**.

**Instruments**
- Shunt (ammeter of range $I$): $S = \dfrac{I_g G}{I - I_g}$, in parallel with galvanometer resistance $G$.
- Series resistance (voltmeter of range $V$): $R = \dfrac{V}{I_g} - G$.
- Ideal ammeter $R = 0$; ideal voltmeter $R = \infty$.

**RC transients (verify scope)**
- Charging: $q = Q_0(1 - e^{-t/RC})$, $Q_0 = C\varepsilon$, $\tau = RC$.
- Discharging: $q = Q_0 e^{-t/RC}$.
- Current on charging: $I = \dfrac{\varepsilon}{R}e^{-t/RC}$.

**Stretched and bent wires**
- Wire stretched to $n$ times its length at constant volume: $R \to n^2 R$ (area falls by $n$).
- Wire bent into a circle, ends at diametrically opposite points: $R/4$ between them (two halves of $R_{circle}$ in parallel with $R_{circle}$ equal to the full wire resistance). For points subtending angle $\theta$: $R_{eff} = \dfrac{R\theta(2\pi-\theta)}{4\pi^2}$.

## 3 Shortcuts and tricks used in JEE Main

- **Balanced bridge: delete the galvanometer.** When $P/Q = R/S$, the middle branch carries no current, so you can remove it and reduce the network to two parallel series paths.
- **Symmetry and equipotential points.** In a symmetric network, points at equal potential can be joined or removed. Look for this before writing Kirchhoff equations.
- **Series vs parallel power.** In series use $P = I^2R$ (bigger R, more power). In parallel use $P = V^2/R$ (smaller R, more power).
- **Bulbs.** In series the lower-wattage bulb (higher R) glows brighter. In parallel the higher-wattage bulb glows brighter.
- **Cell grouping limits.** For mixed grouping ($n$ cells per row, $m$ rows), $I = \dfrac{n\varepsilon}{R + nr/m}$. Maximum current occurs at $R = nr/m$.
- **Metre bridge with swapped resistors.** Take two balance lengths $l_1$ and $l_2$ with the two resistors interchanged. The end error cancels in the product or average of the two readings.
- **Galvanometer conversion in one line.** Write $I_g G = (I - I_g) S$ for an ammeter, or $V = I_g(G + R)$ for a voltmeter, then solve.
- **Potential gradient.** $\phi = V/L$ with $V = IR_{wire} = I\rho L/A$, so $\phi = I\rho/A$, independent of the length of wire used.
- **Infinite ladder.** For an infinite ladder of equal series and shunt resistors $R$, the equivalent resistance is $R_{eff} = R\dfrac{1+\sqrt5}{2}$ **(verify: a standard result from prep pages, check the derivation once)**.
- **Star-delta for symmetric cases.** Equal star resistors $R_Y$ give delta resistors $R_\Delta = 3R_Y$. Use this to replace a symmetric star before simplifying.
- **Voltage and current dividers.** Use the divider formulas directly instead of writing loop equations.

## 4 Common mistakes

- **Using $\varepsilon$ with the wrong sign in loop equations.** Battery direction relative to the assumed current decides the sign; many errors come from assuming all cells push current the same way.
- **Forgetting internal resistance** in cell circuits, or in the potentiometer and max-power problems where it is the target quantity.
- **Confusing terminal voltage with EMF.** $V = \varepsilon$ only at zero current.
- **Mixing up which end of the metre bridge is the reference.** The formula uses $l$ measured from the end where the unknown is connected. Check the diagram before substituting.
- **Using $R$ instead of $R_{eq}$** in cell or divider formulas when the circuit is not a single resistor.
- **Applying the max power result to efficiency.** At $R = r$ the output power is maximum, but the efficiency is only 50%.
- **Stretched wire.** Students write $R \to 2R$ for doubling length. The correct answer is $4R$ when volume is constant.
- **Shunt and series formulas inverted.** A shunt is small and in parallel; a series resistance is large. Check the answer's magnitude against $G$.
- **Taking drift velocity as the signal speed.** Drift speed is very small; the field, which carries the signal, travels near light speed.
- **Ohm's law outside its range.** For non-ohmic devices, or when temperature changes significantly, $R$ is not constant.
- **Temperature coefficient sign.** Semiconductors have $\alpha < 0$. A question giving a semiconductor's resistance falling with temperature is consistent with this sign.
- **Kirchhoff's loop rule with EMFs omitted.** The loop rule must include EMF sources. Some prep pages state it without the EMF term; do not reproduce that version.
- **Unit slips.** Keep $l$ in cm for the metre bridge formula $R/S = l/(100-l)$, but in metres for $\rho l/A$.

## 5 How JEE Main frames questions

Based on the chapter brief's PYQ tags (about 116 tagged questions, with circuits and Kirchhoff the largest group, then instruments, resistivity and cells) and on the question styles in those PYQ notes. The eight problems below are **my own practice-style problems, not copies of PYQs**. Answers were checked by calculation.

1. **Drift speed.** Copper-like wire, $n = 8.5\times10^{28}$ m$^{-3}$, $A = 1\,$mm$^2$, $I = 1$ A. Find $v_d$.
   - Answer: about $7.4\times10^{-5}$ m/s.
   - Method: $v_d = I/(neA)$.

2. **Stretched then bent wire.** A $3\,\Omega$ wire is stretched to double its length (volume constant) and bent into a circle, ends joined at diametrically opposite points. Find the resistance between those points.
   - Answer: $3\,\Omega$.
   - Method: stretching gives $R \to 4R = 12\,\Omega$; the two halves (6 Ω each) are in parallel.

3. **Wheatstone bridge.** Arms $P = 2\,\Omega$, $Q = 3\,\Omega$, $R = 6\,\Omega$ with $S$ unknown; the bridge is balanced. Find $S$.
   - Answer: $9\,\Omega$.
   - Method: $S = RQ/P$.

4. **Metre bridge.** Known $R = 10\,\Omega$ in the left gap; balance at $l = 40$ cm. Find the unknown $X$.
   - Answer: $\dfrac{20}{3}\approx 6.67\,\Omega$.
   - Method: $X = \dfrac{Rl}{100-l} = \dfrac{10\times40}{60}$.

5. **Cells in series and parallel.** Four identical cells, each $\varepsilon = 1.5$ V, $r = 0.5\,\Omega$, with external $R = 2\,\Omega$. Compare the current for series and parallel grouping.
   - Answer: series $I = 1.5$ A; parallel $I \approx 0.71$ A.
   - Method: series $I = \dfrac{n\varepsilon}{R+nr}$; parallel uses $\varepsilon$ and $r/4$.

6. **Maximum power.** A cell with $\varepsilon = 12$ V, $r = 3\,\Omega$. Find the load for maximum power and the power delivered.
   - Answer: $R = 3\,\Omega$, $P = 12$ W.
   - Method: $R = r$, $P = \varepsilon^2/(4r)$.

7. **Two opposing cells.** Cells $\varepsilon_1 = 10$ V ($r_1 = 1\,\Omega$) and $\varepsilon_2 = 4$ V ($r_2 = 2\,\Omega$) in one loop with $R = 7\,\Omega$. Find the current if they aid each other, and if they oppose.
   - Answer: aiding $I = 1.4$ A; opposing $I = 0.6$ A.
   - Method: $I = \dfrac{\varepsilon_1 \pm \varepsilon_2}{R + r_1 + r_2}$.

8. **Shunt for an ammeter.** Galvanometer $G = 50\,\Omega$, full scale $I_g = 2$ mA. Convert it to a 1 A ammeter.
   - Answer: $S \approx 0.1\,\Omega$ (more precisely $0.1002\,\Omega$).
   - Method: $S = \dfrac{I_gG}{I-I_g}$.

9. **Voltmeter.** Same galvanometer ($G = 50\,\Omega$, $I_g = 2$ mA). Convert it to a 10 V voltmeter.
   - Answer: $R = 4950\,\Omega$.
   - Method: $R = V/I_g - G$.

10. **Potentiometer internal resistance.** Balance length $l_1 = 60$ cm on open circuit; with $R = 2\,\Omega$ in the external circuit, balance length $l_2 = 50$ cm. Find $r$.
    - Answer: $r = 0.4\,\Omega$.
    - Method: $r = R(l_1/l_2 - 1)$ **(verify form)**.

11. **Bulbs in series.** A 100 W, 220 V bulb and a 60 W, 220 V bulb in series across 220 V. Which glows brighter, and what power does the 60 W bulb dissipate?
    - Answer: the 60 W bulb glows brighter (higher resistance); its dissipation is about 23 W.
    - Method: $R = V^2/P$ for each; $I = V/(R_1+R_2)$; $P = I^2R$.

12. **RC charging.** $R = 1\,$k$\Omega$, $C = 1\,\mu$F, charging from a steady source. At what time does the capacitor hold 63.2% of its final charge? **(verify scope)**
    - Answer: $t = \tau = RC = 1$ ms.
    - Method: $q = Q_0(1-e^{-t/RC})$.

## 6 Constants and values often needed

Standard textbook values; check against your NCERT tables.

- Electron charge $e = 1.6\times10^{-19}$ C.
- Electron mass $m = 9.1\times10^{-31}$ kg.
- Copper free-electron density $n \approx 8.5\times10^{28}$ m$^{-3}$.
- Copper resistivity at room temperature $\rho \approx 1.7\times10^{-8}\,\Omega\cdot$m; temperature coefficient $\alpha \approx 3.9\times10^{-3}$ K$^{-1}$.
- Typical drift speed in a copper wire at ordinary currents: $\sim10^{-4}$ m/s.
- Nichrome resistivity $\approx 10^{-6}\,\Omega\cdot$m, with very small $\alpha$.
- 1 kWh $= 3.6\times10^6$ J; 1 cal $= 4.186$ J.
- Standard resistor colour code: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9; gold tolerance 5%, silver 10%.

## Source notes and cautions

- The Cracku formula page contains an error in its Kirchhoff loop rule (it omits the EMF term) and a mislabelled galvanometer relation. Use the corrected forms in section 2.
- The Allen chapter page gave PYQ-trend counts per subtopic from a snippet; treat them as estimates.
- The Aakash page gave a 15-20% weightage estimate for the chapter; this is a third-party estimate, not an NTA figure.
- Syllabus status of the potentiometer and transient RC circuits is unconfirmed against the official NTA PDF. Check that PDF before final publication.

## Source URLs

- https://sathee.iitk.ac.in/crash-course-notes/physics/day-26-current-electricity-part-2-study_notes
- https://cracku.in/current-electricity-formulas-for-jee
- https://www.vedantu.com/formula/important-current-and-electricity-formulas-for-jee
- https://allen.in/jee/physics/class-12-chapter-3-current-electricity
- https://www.aakash.ac.in/jee-main-physics-formulas/current-electricity-formulas
- https://vedantu.com/physics/electric-current
- https://cracku.in/jee-mains-physics-syllabus-2026
- https://www.pw.live/jee/jee-main-physics-syllabus
- https://www.esaral.com/jee/jee-main-physics-syllabus/
- https://collegedunia.com/news/e-301-jee-main-physics-syllabus-breakdown
- https://dial4college.com/news/deleted-syllabus-of-jee-mains-2026--complete-guide-for-aspirants
