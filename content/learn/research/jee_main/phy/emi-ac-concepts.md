# Electromagnetic Induction and AC (emi-ac): JEE Main concept research

Companion to `emi-ac.md`. Facts marked **(verify)** were not confirmed against an NTA or NCERT primary text. Sources are listed at the end.

## 1 Concept map (teaching order)

1. **Magnetic flux.** Flux is the field times the area projected along the normal, $\Phi = BA\cos\theta$. It is the quantity whose change drives induction. Its unit is the weber.
2. **Faraday's law.** An emf appears whenever flux through a loop changes, with size $N\,|d\Phi/dt|$. Only the rate of change matters, not the flux value itself.
3. **Lenz's law.** The induced current opposes the change in flux. It is the reason for the minus sign and is the basis for energy conservation arguments.
4. **Motional emf.** A conductor moving in a field has emf $Bvl$. It is Faraday's law in disguise: the area swept per second changes the flux. Rotating rods and discs are the same idea with a variable $v$.
5. **Eddy currents.** Induced currents in a bulk conductor that circulate and oppose the change. They cause damping (magnetic braking) and heating. JEE tests them mainly as qualitative statements.
6. **Self inductance.** A changing current in a coil induces an emf in that same coil. Inductance $L$ depends only on geometry and core material, and it opposes changes in current.
7. **Mutual inductance.** A changing current in one coil induces emf in a neighbour. $M_{12}=M_{21}$, and $M\le\sqrt{L_1L_2}$.
8. **Energy in a magnetic field.** An inductor stores $\tfrac12 LI^2$. The same energy density $B^2/2\mu_0$ appears in the field of a solenoid.
9. **LR circuit.** Current cannot jump in an inductor, so it grows and decays exponentially with time constant $\tau = L/R$. This is the first circuit with a transient.
10. **AC basics.** A sinusoidal voltage or current is described by peak value, RMS value, frequency and phase. Mean value over a full cycle is zero, which is why RMS is used.
11. **Single elements in AC.** A resistor has no phase shift. An inductor's reactance $X_L=\omega L$ makes current lag by $90^\circ$. A capacitor's reactance $X_C=1/\omega C$ makes current lead by $90^\circ$.
12. **Series LCR and phasors.** Voltages add as vectors (phasors), not as scalars. The impedance $Z=\sqrt{R^2+(X_L-X_C)^2}$ and phase $\phi$ follow from that triangle.
13. **Power and power factor.** Only the resistive part dissipates power. $P = V_{rms}I_{rms}\cos\phi$ with $\cos\phi = R/Z$. The rest is wattless current.
14. **Resonance.** When $X_L=X_C$ the reactances cancel, impedance is minimal ($=R$), current is maximal and the circuit is purely resistive. Voltages across L and C can each exceed the source voltage.
15. **Quality factor and bandwidth.** $Q$ measures how sharp the resonance peak is. High $Q$ means narrow bandwidth $\Delta\omega = R/L$.
16. **LC oscillations.** With no resistance, charge oscillates between capacitor and inductor at $\omega_0 = 1/\sqrt{LC}$. Energy is conserved and shuttles between electric and magnetic forms.
17. **AC generator.** A coil rotating in a uniform field produces sinusoidal emf because the flux varies as $\cos\omega t$.
18. **Transformer.** An alternating flux links two coils, so voltage scales with turns ratio. An ideal transformer conserves power, so current scales inversely. Transformers do not work on DC.
19. **Power transmission.** Line loss is $I^2R$. Stepping voltage up reduces current for the same power and so reduces loss.

## 2 Formulas and key results

Symbols: $\Phi$ flux (Wb), $\varepsilon$ emf (V), $N$ turns, $\omega = 2\pi f$ (rad/s), $\tau$ time constant (s), $X$ reactance ($\Omega$), $Q$ quality factor (dimensionless).

**Faraday and Lenz**

- $\Phi = BA\cos\theta$, with $\theta$ the angle between $\vec B$ and the area normal. If the question gives the angle with the plane, use $\cos\theta=\sin(\text{angle with plane})$. Unit: Wb.
- $\varepsilon = -N\dfrac{d\Phi}{dt}$. The minus sign is Lenz's law. For JEE magnitudes, drop it.
- Average emf: $\varepsilon_{avg} = N\dfrac{|\Delta\Phi|}{\Delta t}$.
- Induced charge: $q = \dfrac{N|\Delta\Phi|}{R}$. Independent of how fast the flux changed.

**Motional emf**

- Straight rod: $\varepsilon = Blv$, valid when $\vec B$, $\vec v$, $\vec l$ are mutually perpendicular. General form: $\varepsilon = (\vec v\times\vec B)\cdot\vec l$.
- Rod on rails with resistance $R$: $I = Blv/R$, magnetic drag $F = B^2l^2v/R$. Terminal speed under constant applied force $F$: $v_t = FR/(B^2l^2)$.
- Rod of length $l$ pivoted at one end, angular speed $\omega$: $\varepsilon = \tfrac12 B\omega l^2$.
- Disc of radius $r$ (centre to rim): $\varepsilon = \tfrac12 B\omega r^2$.

**Inductance**

- Self: $N\Phi = LI$, $\varepsilon = -L\dfrac{dI}{dt}$. Unit: henry.
- Long solenoid: $L = \mu_0 n^2 A\ell = \dfrac{\mu_0 N^2 A}{\ell}$, with $n = N/\ell$. Multiply by $\mu_r$ if there is a core. Condition: long solenoid, ignoring end effects.
- Mutual: $N_2\Phi_2 = MI_1$, $\varepsilon_2 = -M\dfrac{dI_1}{dt}$. Coaxial solenoids: $M = \mu_0 N_1 N_2 A/\ell$.
- Coupling: $M = k\sqrt{L_1L_2}$ with $0\le k\le 1$.
- Series, no mutual coupling: $L = L_1+L_2$. Parallel: $1/L = 1/L_1 + 1/L_2$.
- Energy: $U = \tfrac12 LI^2$; energy density $u = B^2/2\mu_0$.

**LR circuit** (EMF $E$, total resistance $R$ including the source's internal resistance)

- Growth: $I = \dfrac{E}{R}\left(1-e^{-t/\tau}\right)$, $\tau = L/R$.
- Decay: $I = I_0 e^{-t/\tau}$.
- At $t=\tau$: 63.2 % of final (growth) or 36.8 % (decay).
- Time to reach fraction $f$ of final value: $t = \tau\ln\dfrac{1}{1-f}$.
- Inductor voltage during growth: $V_L = E e^{-t/\tau}$.

**AC fundamentals**

- $V_{rms} = V_0/\sqrt2$, $I_{rms} = I_0/\sqrt2$. Condition: sinusoidal waveform only.
- Mean over half cycle: $2I_0/\pi$. Over full cycle: 0.
- Peak factor $\sqrt2$; form factor $\pi/(2\sqrt2)$ (these appear on some sheets; treat as low-yield, verify if used).

**Reactances**

- $X_L = \omega L$, $X_C = \dfrac{1}{\omega C}$.

**Series LCR**

- $Z = \sqrt{R^2+(X_L-X_C)^2}$, $\tan\phi = \dfrac{X_L-X_C}{R}$. Positive $\phi$ means current lags (inductive).
- $I_{rms} = V_{rms}/Z$.
- Power: $P = V_{rms}I_{rms}\cos\phi = I_{rms}^2 R$, $\cos\phi = R/Z$.
- Apparent power $S = V_{rms}I_{rms}$. Wattless (reactive) component $I_{rms}\sin\phi$.
- Only R and L in series: $Z = \sqrt{R^2+\omega^2L^2}$. Only R and C: $Z = \sqrt{R^2+1/(\omega C)^2}$.

**Resonance and Q**

- $\omega_0 = \dfrac{1}{\sqrt{LC}}$, $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$. At resonance $Z=R$, $\phi = 0$, $I=V/R$.
- $Q = \dfrac{\omega_0L}{R} = \dfrac{1}{R}\sqrt{\dfrac LC} = \dfrac{\omega_0}{\Delta\omega}$.
- Bandwidth $\Delta\omega = R/L$. Half-power points $\omega_0 \pm R/2L$ (exact form is $\omega_{1,2} = \pm R/2L + \sqrt{(R/2L)^2+\omega_0^2}$; the simple form is accurate for high Q, verify the condition if a problem is not high Q).
- $V_L = V_C = QV$ at resonance.

**LC oscillations**

- $\omega = 1/\sqrt{LC}$. Charge $q = Q_0\cos\omega t$.
- $I_{max} = \dfrac{Q_0}{\sqrt{LC}} = V_0\sqrt{\dfrac CL}$, from $\dfrac{Q_0^2}{2C} = \dfrac12 LI_{max}^2$.

**Generator and transformer**

- AC generator: $\varepsilon = NBA\omega\sin\omega t$, $\varepsilon_0 = NBA\omega$.
- Ideal transformer: $\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p} = \dfrac{I_p}{I_s}$.
- Efficiency: $\eta = \dfrac{V_sI_s}{V_pI_p}$. For a non-ideal transformer apply $\eta$ to power.
- Line loss: $P_{loss} = I^2R_{line} = \left(\dfrac{P}{V}\right)^2R_{line}$.

## 3 Shortcuts and tricks used in JEE Main

- **Check resonance first.** Compute $X_L$ and $X_C$. If equal, $Z=R$, $\cos\phi=1$ and $P=V_{rms}^2/R$. Many PYQs hide this behind large numbers (see example 1).
- **Use $\omega = 100\pi$ for 50 Hz mains.** Factors of $\pi$ in $L$ or $C$ usually cancel. Watch for $L=\tfrac{k}{\pi}$ or $C=\tfrac{k}{\pi}$ forms.
- **Power factor from the impedance triangle.** Sides $R$, $X$, $Z$; $\cos\phi = R/Z$. A 3-4-5 triangle gives $0.6$ at once.
- **Pure L or pure C gives zero average power.** Any statement "average power is zero for an inductor" is true; "current is zero" is not.
- **Charge from flux.** When only flux change matters, skip the emf and use $q=N\Delta\Phi/R$.
- **Motional emf in the earth's field.** Only the component perpendicular to the motion matters. For a horizontal wire moving horizontally, use the vertical component $B\sin\delta$ (dip $\delta$). For a vertical wire moving horizontally, use the horizontal component.
- **LC maximum current in one line.** $I_{max} = V_0\sqrt{C/L}$.
- **Average power given $V(t)$ and $I(t)$.** $P = \tfrac12 V_0 I_0\cos\phi$. Never use $V_0I_0$.
- **Quick Q.** For a given $L$ and $R$, $Q$ is $\omega_0 L/R$; bandwidth is just $R/L$ (no $\omega_0$ needed).
- **LR with a battery of internal resistance $r$.** Replace $R$ by $R+r$ in $\tau$ and in $I_\infty$.
- **Transformer chain.** Turns ratio gives voltage; power conservation (ideal) gives current; efficiency multiplies output power only.

## 4 Common mistakes

- Using the angle between $\vec B$ and the **plane** of the loop in $\Phi=BA\cos\theta$. It turns $\cos$ into $\sin$.
- Using $V_0I_0$ instead of $\tfrac12 V_0I_0\cos\phi$ for average power.
- Treating meter readings as peak values. Mains "220 V" is RMS; peak is about 311 V.
- Adding $V_R$, $V_L$, $V_C$ as scalars. Correct: $V=\sqrt{V_R^2+(V_L-V_C)^2}$.
- Thinking that at resonance the voltages across L and C are zero. They cancel in the loop sum but each can be $QV$.
- Forgetting the battery's internal resistance in LR questions.
- Misreading Lenz's law as "opposes the flux" instead of "opposes the change in flux".
- Taking $\varepsilon = Bvl$ when $\vec v$ is not perpendicular to $\vec l$ or $\vec B$; the general vector form is needed.
- Forgetting the $\tfrac12$ in rotating rod and disc results (the average of $v$ along the rod gives $\tfrac12$).
- Saying a transformer works on DC; it does not, since $d\Phi/dt=0$.
- Assuming an ideal transformer conserves voltage; it conserves power.
- Units: mH and $\mu$F must be converted to SI. 1 G $=10^{-4}$ T.
- Taking "emf between the blade tips" of a symmetric fan as nonzero. Identical blades opposite each other give equal and opposite emfs (verify the PYQ wording before using).

## 5 How JEE Main frames questions

Example 1 (PYQ-style, resonance hidden in the numbers). Series LCR with $L = \tfrac{100}{\pi}$ mH, $C = \tfrac{10^{-3}}{\pi}$ F, $R=10\ \Omega$, supply 220 V, 50 Hz. **Answer: power factor 1.** Method: $X_L = 100\pi\times\tfrac{0.1}{\pi} = 10\ \Omega$ and $X_C = \tfrac{1}{100\pi\times10^{-3}/\pi} = 10\ \Omega$, so $Z=R$.

Example 2 (LC maximum current). $C = 100\ \mu$F charged to 12 V, connected to $L = 6.4$ mH. **Answer: $I_{max}=1.5$ A.** Method: $I_{max}=V_0\sqrt{C/L}=12\sqrt{100\times10^{-6}/6.4\times10^{-3}} = 12\times0.125$.

Example 3 (induced current from flux). Flux $\Phi = 5t^2 - 36t + 1$ (Wb), resistance $8\ \Omega$. **Answer: current magnitude 2 A at $t=2$ s.** Method: $\varepsilon = d\Phi/dt = 10t-36 = -16$ V; $I = 16/8 = 2$ A.

Example 4 (transformer power). Primary 230 V, 50 Hz; turns ratio 10:1; load $46\ \Omega$ on secondary. **Answer: 11.5 W.** Method: $V_s = 23$ V; $P = V_s^2/R = 529/46$.

Example 5 (rod sliding on rails). Rod $l=1$ m, $B=0.2$ T, $v=5$ m/s, $R=2\ \Omega$. **Answer: $\varepsilon = 1$ V, $I=0.5$ A, drag $F=0.1$ N.** Method: $\varepsilon=Blv$, $I=\varepsilon/R$, $F=BIl$.

Example 6 (rotating disc). Disc radius 0.5 m, $\omega = 10$ rad/s, $B=0.4$ T. **Answer: 0.5 V.** Method: $\tfrac12 B\omega r^2 = \tfrac12(0.4)(10)(0.25)$.

Example 7 (LR current). $L=2$ H, $R=10\ \Omega$, $E=20$ V, internal resistance zero. **Answer: $\tau = 0.2$ s; $I(\tau) = 1.26$ A.** Method: $I_\infty = E/R=2$ A, $I(\tau)=2(1-e^{-1})$.

Example 8 (Q and bandwidth). $L=0.5$ H, $C=2\ \mu$F, $R=10\ \Omega$. **Answer: $Q=50$, bandwidth $\Delta\omega=20$ rad/s.** Method: $\omega_0 = 1/\sqrt{LC}=1000$ rad/s; $Q=\omega_0L/R$; $\Delta\omega = R/L$.

Example 9 (power factor from R and X). Series circuit with $R=3\ \Omega$ and net reactance $4\ \Omega$. **Answer: $\cos\phi = 0.6$.** Method: $Z=5$, $\cos\phi = R/Z$.

Example 10 (transmission loss). 1 MW sent at 11 kV on a line of $10\ \Omega$. **Answer: about 83 kW lost.** At 110 kV the loss is about 826 W. Method: $P_{loss} = (P/V)^2R$.

Example 11 (induced charge). $N=100$ turns, flux changes by 0.02 Wb, total resistance $10\ \Omega$. **Answer: $q = 0.2$ C.** Method: $q = N\Delta\Phi/R$; the time taken does not matter.

Example 12 (fan blades in earth's field, PYQ jee_main-20240130s1-q27). Three blades of 80 cm, 1200 rpm, $B=0.5$ G, dip $30^\circ$. **Working answer: about 1 mV, hub to tip (verify against the paper's key).** Method: $\omega = 40\pi$ rad/s, $B_V = B\sin30^\circ = 2.5\times10^{-5}$ T, $\varepsilon=\tfrac12 B_V\omega l^2\approx 1.0$ mV.

Example 13 (LCR with phase). Given $V(t)$ and $I(t)$ with a $60^\circ$ phase difference, $V_0=100$ V, $I_0=0.1$ A. **Answer: average power 2.5 W.** Method: $P=\tfrac12 V_0I_0\cos60^\circ$.

Frequent question types beyond numericals: statements on Lenz's law, eddy currents, wattless current, and whether impedance equals R at resonance; graphs of current vs time (LR) and current vs frequency (resonance); transformer and generator conceptual MCQs.

## 6 Constants and values often needed

- $\mu_0 = 4\pi\times10^{-7}$ H/m.
- Mains in India: 220 V RMS, 50 Hz, so $\omega = 100\pi \approx 314$ rad/s. Peak about 311 V.
- $\sqrt2\approx1.414$, $\pi\approx3.14$ ($\pi^2\approx10$), $\ln5\approx1.609$, $e^{-1}\approx0.368$, $\sqrt{2}/\pi\approx0.45$.
- $1\text{ G}=10^{-4}\text{ T}$. Earth's horizontal field around 0.3 to 0.4 G in India, dip angle varies with latitude (verify exact values per question).
- $\tfrac{2}{\pi}\approx 0.637$ (ratio of mean to peak over a half cycle).
- $\tfrac{1}{\sqrt{2}}\approx0.707$ (RMS to peak).

## Source URLs

- https://sathee.iitk.ac.in/crash-course-notes/physics/day-30-alternating-current-study_notes (its statement $\tan\phi = X_L/R$ is incomplete and omits $X_C$; do not copy)
- https://www.satheejee.iitk.ac.in/crash-course-notes/physics/day-30-alternating-current-study_notes
- https://edu-physics.com/pyqs/alternating-current/
- https://www.aakash.ac.in/jee-main-physics-formulas/alternating-current-and-electromagnetic-waves
- https://www.aakash.ac.in/jee-main-physics-formulas/electromagnetic-induction-formulas (its mutual inductance worked example gives $k\approx4$, which is impossible; do not use it)
- https://cracku.in/alternating-currents-formulas-for-jee
- https://allen.in/jee/physics/class-12-chapter-7-alternating-current
- https://allen.in/jee/physics/class-12-chapter-6-electromagnetic-induction
- https://www.vedantu.com/jee-main/physics-growth-and-decay-of-current-in-lr-circuits
- https://www.satheejee.iitk.ac.in/ncert-books/jee-ncert-solutions/jee-physics-12-excercises/phy-12-chapter-6-electromagnetic-induction-exercise
- https://www.canvasclasses.in/the-crucible/q/5b620080-a85d-4db1-9f15-109314ec4248 (search snippet only)
- https://www.allen.ac.in/jee-main/2020/physics/eng/EMI-&-AC.pdf (search snippet only; not opened)
