---
chapter: emi-ac
name: Electromagnetic Induction & AC
nta_topics: ["Electromagnetic induction: Faraday's law, induced emf and current, Lenz's law, eddy currents; self and mutual inductance; alternating currents, peak and RMS value of alternating current/voltage, reactance and impedance, LCR series circuit, resonance, power in AC circuits, wattless current; AC generator and transformer (first clause confirmed on Careers360 mirror; rest recalled, items confirmed present, verify wording)"]
ncert: ["XII: Electromagnetic Induction", "XII: Alternating Current"]
reference_books: ["HC Verma Vol 2: Electromagnetic Induction; Alternating Current", "DC Pandey Electricity and Magnetism: Electromagnetic Induction; Alternating Current"]
tier: high
confidence: high
---
## Subtopics (revision order)
- faraday-lenz: flux, Faraday's law, Lenz's law, motional emf (rod, rotating rod, falling wire), eddy currents.
- inductance: self inductance of a solenoid, mutual inductance, energy stored in an inductor.
- lr-circuits: growth and decay of current, time constant.
- ac-circuits: RMS and mean values, R/L/C alone, series LCR, phasors, resonance, Q factor, power and power factor, wattless current, LC oscillations.
- transformers-power: AC generator, transformer ratios, efficiency, transmission loss.

## Must-know formulas
### Faraday and Lenz
**Flux**: $\Phi=\vec B\cdot\vec A=BA\cos\theta$: $\theta$ is the angle between $\vec B$ and the area normal (not the plane). Unit Wb.
**Faraday's law**: $\varepsilon=-N\frac{d\Phi}{dt}$: the minus sign is Lenz's law.
**Average emf**: $\varepsilon_{avg}=N\frac{|\Delta\Phi|}{\Delta t}$
**Induced charge**: $q=\frac{N|\Delta\Phi|}{R}$: independent of how fast the flux changes.
**Motional emf (straight rod)**: $\varepsilon=Bvl$: $\vec B$, $\vec v$, $\vec l$ mutually perpendicular; in general $\varepsilon=(\vec v\times\vec B)\cdot\vec l$.
**Rotating rod about one end**: $\varepsilon=\frac12B\omega l^2$
**Rotating disc of radius r**: $\varepsilon=\frac12B\omega r^2$ (centre to rim).
**Rod on rails with resistance R**: $I=\frac{Bvl}{R}$, retarding force $F=\frac{B^2l^2v}{R}$, terminal speed under constant force $F$: $v_t=\frac{FR}{B^2l^2}$
### Inductance
**Self inductance**: $N\Phi=LI$, $\varepsilon=-L\frac{dI}{dt}$
**Long solenoid**: $L=\frac{\mu_0N^2A}{l}=\mu_0n^2Al$: $N$ total turns, $n=N/l$; with a core multiply by $\mu_r$.
**Mutual inductance**: $N_2\Phi_2=MI_1$, $\varepsilon_2=-M\frac{dI_1}{dt}$; coaxial solenoids $M=\mu_0n_1n_2\pi r_1^2l$ ($r_1$ inner).
**Coupling**: $M=k\sqrt{L_1L_2}$, $0\le k\le1$.
**Series inductors (no coupling)**: $L=L_1+L_2$; parallel $\frac1L=\frac1{L_1}+\frac1{L_2}$.
**Energy in inductor**: $U=\frac12LI^2$; energy density $u=\frac{B^2}{2\mu_0}$.
### LR circuit
**Growth**: $I=\frac{E}{R}\left(1-e^{-t/\tau}\right)$, $\tau=\frac LR$: R is the total resistance including the cell's internal resistance.
**Decay**: $I=I_0e^{-t/\tau}$
### AC
**RMS / peak**: $I_{rms}=\frac{I_0}{\sqrt2}$, $V_{rms}=\frac{V_0}{\sqrt2}$: sinusoidal only. Mean over half cycle $\frac{2I_0}{\pi}$; mean over full cycle 0.
**Reactances**: $X_L=\omega L$, $X_C=\frac1{\omega C}$: $\omega=2\pi f$.
**Series LCR impedance**: $Z=\sqrt{R^2+(X_L-X_C)^2}$, $\tan\phi=\frac{X_L-X_C}{R}$: $\phi>0$ means current lags (inductive).
**Average power**: $P=V_{rms}I_{rms}\cos\phi=I_{rms}^2R$; power factor $\cos\phi=\frac RZ$.
**Resonance**: $\omega_0=\frac1{\sqrt{LC}}$, $f_0=\frac1{2\pi\sqrt{LC}}$: $Z=R$, $\cos\phi=1$, current maximum.
**Quality factor**: $Q=\frac{\omega_0L}{R}=\frac1R\sqrt{\frac LC}=\frac{\omega_0}{\Delta\omega}$: bandwidth $\Delta\omega=\frac RL$.
**Voltage across L or C at resonance**: $V_L=V_C=QV$ (can exceed the source voltage).
**LC oscillations**: $\omega=\frac1{\sqrt{LC}}$, $I_{max}=\frac{Q_0}{\sqrt{LC}}=V_0\sqrt{\frac CL}$: from $\frac{Q_0^2}{2C}=\frac12LI_{max}^2$.
### Generator and transformer
**AC generator**: $\varepsilon=NBA\omega\sin\omega t$, $\varepsilon_0=NBA\omega$
**Transformer (ideal)**: $\frac{V_s}{V_p}=\frac{N_s}{N_p}=\frac{I_p}{I_s}$
**Efficiency**: $\eta=\frac{V_sI_s}{V_pI_p}$
**Line loss**: $P_{loss}=I^2R_{line}=\left(\frac{P}{V}\right)^2R_{line}$: why power is sent at high voltage.

## Standard results and shortcuts
- Pure R: $\phi=0$. Pure L: current lags by $\pi/2$. Pure C: current leads by $\pi/2$. Pure L or C: average power 0 (wattless).
- Wattless current component: $I_{rms}\sin\phi$.
- Below resonance a series LCR circuit is capacitive, above it inductive.
- Series RL: $Z=\sqrt{R^2+\omega^2L^2}$; series RC: $Z=\sqrt{R^2+\frac1{\omega^2C^2}}$. Phase $\pi/4$ needs $X=R$.
- Half-power frequencies: $\omega_0\pm\frac{R}{2L}$ (for high Q).
- LR: at $t=\tau$ current is 63% of final; time to reach a fraction $f$ is $\tau\ln\frac1{1-f}$ (80% gives $\tau\ln5$).
- Just after closing, an inductor acts as an open circuit; long after, as a plain wire (its own resistance only). A capacitor is the opposite.
- Solenoid with fixed N and A: $L\propto\frac1l$ (PYQ jee_main-20190409s1-q23).
- Mutual inductance of a small loop (area $a$) at the centre of a large circular loop of radius R: $M=\frac{\mu_0a}{2R}$; for a large square loop of side $L$ use the field at its centre, $B=\frac{2\sqrt2\mu_0I}{\pi L}$.
- Falling horizontal wire, east-west, in the earth's horizontal field: $\varepsilon=B_Hvl$ with $v=gt$.
- Fan blade or rod in the earth's field, rotating in a horizontal plane: use the vertical component $B_V=B\sin\delta$ ($\delta$ = dip). The emf between the tips of identical blades is zero; each blade gives $\frac12B_V\omega l^2$ from hub to tip.
- If $\Phi(t)$ is given, differentiate and divide by R to get the current (jee_main-20240131s2-q28).

## Method templates
- **Flux-change problems**: write $\Phi(t)$, differentiate. For a loop removed from the field or rotated, take $\Delta\Phi=BA(\cos\theta_1-\cos\theta_2)$ and use $\varepsilon_{avg}=\Delta\Phi/\Delta t$.
- **Rod on rails**: emf $Bvl$, then current, then force $BIl$ opposing the motion; then Newton's law, or energy (power $Fv=I^2R$).
- **Series LCR numerics**: find $X_L$ and $X_C$ first (watch $\pi$ in the L or C values, which usually cancels with $\omega=100\pi$), then Z, $I=V/Z$, $\cos\phi=R/Z$, P.
- **Given $V(t)$ and $I(t)$**: read the phase difference; $P=\frac12V_0I_0\cos\phi$ (jee_main-20240129s2-q14: $\frac12\cdot100\cdot0.1\cdot\cos60^\circ=2.5$ W).
- **Transformer**: turns ratio, then voltage, then current; for a non-ideal transformer apply the efficiency to power, not to voltage.
- **LC oscillation**: energy conservation between $\frac{q^2}{2C}$ and $\frac12LI^2$.

## Common traps and misconceptions
- An angle "between plane and field" turns $\cos$ into $\sin$.
- Average power uses $\frac12V_0I_0$ or $V_{rms}I_{rms}$, never $V_0I_0$.
- Meters read RMS values; "220 V mains" is RMS (peak about 311 V).
- At resonance $V_L$ and $V_C$ cancel each other but each can be larger than the supply voltage.
- Do not add $V_R,V_L,V_C$ arithmetically: $V=\sqrt{V_R^2+(V_L-V_C)^2}$.
- In LR problems include the battery's internal resistance in $\tau$ and in $I_{max}$ (jee_main-20190410s2-q23).
- Transformers do not work on DC; an ideal transformer conserves power, not voltage.
- Lenz: the induced current opposes the **change** in flux, not the flux itself.
- Units in stems: mH, $\mu$F; 1 G = $10^{-4}$ T.

## How JEE Main asks it
Mostly single-step numericals (MCQ and integer): series LCR power factor or impedance, average power from $V(t)$ and $I(t)$, average emf when a loop is removed or rotated, motional emf of a falling wire or rotating fan blade, transformer currents, mutual inductance of coaxial loops, LC maximum current. Statement and assertion questions on Lenz's law, eddy currents and wattless current. Graphs: current vs time in LR, Z or I vs frequency.

## PYQ evidence
87 tagged (2019/2024/2025/2026): ac-circuits 34, faraday-lenz 30, inductance 15, transformers-power 5, lr-circuits 3. Strong sample for ac-circuits and faraday-lenz; lr-circuits and transformers are small.
- jee_main-20240127s2-q28: "A series LCR circuit with $L = \frac{100}{\pi}$ mH, $C = \frac{10^{-3}}{\pi}$ F and R = 10 $\Omega$, is connected across an AC source of 220 V, 50 Hz supply. The power factor of the circuit would be ___."
- jee_main-20240129s1-q12: "A capacitor of capacitance $100 \, \mu F$ is charged to a potential of $12 \, V$ and connected to a $6.4 \, mH$ inductor to produce oscillations. The maximum current in the circuit would be:"
- jee_main-20240130s1-q27: "A ceiling fan having 3 blades of length 80 cm each is rotating with an angular velocity of 1200 rpm. The magnetic field of earth in that region is 0.5 G and angle of dip is $30^{\circ}$. The emf induced across the blades..."
- jee_main-20240131s2-q28: "The magnetic flux $\phi$ (in weber) linked with a closed circuit of resistance 8 $\Omega$ varies with time (in seconds) as $\phi = 5t^{2} - 36t + 1$. The induced current in the circuit at $t = 2 \, s$ is ___ A."
- jee_main-20240127s2-q14: "The primary side of a transformer is connected to 230 V, 50 Hz supply. The turn ratio of primary to secondary winding is 10:1. Load resistance connected to the secondary side is 46 $\Omega$. The power consumed in it is:"

## Figures worth drawing
- Phasor diagram for series LCR ($V_R$ along I, $V_L$ up, $V_C$ down, resultant V at angle $\phi$).
- Current amplitude vs $\omega$ for two values of R (sharper peak for smaller R), with $\omega_0$ and the bandwidth marked.
- LR growth and decay curves with $\tau$ and the 63% / 37% points.
- Rod sliding on rails in a field, with the directions of v, B, the induced current and the force.
- Table: R, L, C alone: impedance, phase of I relative to V, average power.

## Needs verification
- Exact NTA wording of Unit 14 (only the opening clause was seen on the mirror).
- The fan-blade PYQ (jee_main-20240130s1-q27) hinges on whether "emf across the blades" means tip to tip (0) or hub to tip; check the paper's key before using it as a worked example.
- The "small loop at the centre of a large square loop" result (jee_main-20240131s1-q28) uses the field at the centre of a square, $\frac{2\sqrt2\mu_0 I}{\pi L}$; recheck it against the PYQ's answer ($\sqrt x$ form) before printing.
