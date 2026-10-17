# Oscillations and Waves: JEE Main research (chapter id `oscillations-waves`)

Source base: the chapter notes in this folder, plus coaching and exam-prep pages listed at the end. Items marked **(verify)** could not be confirmed against the NTA document or a primary text. Syllabus status: the 2026 syllabus lists this unit as Oscillations and Waves; the exact sub-topic wording should be checked at jeemain.nta.nic.in.

## 1. Concept map (teaching order)

1. **Periodic motion and definitions.** Period $T$ is the time for one full cycle, frequency $f=1/T$, and angular frequency $\omega=2\pi f$. Why it matters: every later formula is a function of these three.
2. **Simple harmonic motion (SHM) and its equation.** A body whose restoring force is proportional to displacement and opposite to it moves as a sine or cosine in time. Why it works: the force law $F=-kx$ turns into $\ddot x=-\omega^2 x$, and sinusoids are the only solutions of that equation.
3. **Phase and initial conditions.** The phase constant $\phi$ fixes where the motion starts. Why it matters: $x(0)$ and the sign of $v(0)$ together determine $\phi$.
4. **Kinematics: velocity and acceleration.** $v$ is maximum at the mean position, $a$ is maximum at the extremes. Why: $a=-\omega^2x$ is zero where $x=0$, and $v=\omega\sqrt{A^2-x^2}$ vanishes at $x=\pm A$.
5. **Energy in SHM.** Total energy is constant, $E=\tfrac12 kA^2$. Kinetic and potential energy trade places and each oscillates at twice the SHM frequency. Why: squaring a sine gives a cosine at double the angle.
6. **Springs.** Mass-spring period depends on $m$ and $k$ only. Combinations in series and parallel change $k$. Vertical springs shift the equilibrium point but not the period.
7. **Simple pendulum.** For small angles the restoring torque is proportional to the angle, so it acts as SHM. The period depends on length and effective gravity, not on mass.
8. **Physical (compound) pendulum.** Any rigid body pivoted about an axis. The moment of inertia about the pivot replaces $ml^2$.
9. **Damped oscillations.** A drag term reduces amplitude exponentially. Why: a linear drag adds a decay factor $e^{-bt/2m}$ to the solution. **(verify whether damped oscillations are tested in the 2026 wording; they appear in coaching syllabi and in a 2019 PYQ.)**
10. **Forced oscillations and resonance.** A periodic driving force gives steady-state amplitude that peaks near the natural frequency. Why: the driven response is largest when driving and natural frequencies match. **(verify: appears in coaching lists; check NTA wording.)**
11. **Wave motion basics.** Transverse and longitudinal waves; wave speed $v=f\lambda$. Why: a wave moves one wavelength in one period.
12. **Progressive wave equation.** $y=A\sin(kx-\omega t)$ describes a wave travelling in $+x$. Why: the phase $kx-\omega t$ is constant along a moving crest.
13. **Speed of waves.** On a string $v=\sqrt{T/\mu}$; in gases $v=\sqrt{\gamma P/\rho}$ (Laplace) or $\sqrt{\gamma RT/M}$. Why: restoring tension or elasticity over inertia.
14. **Superposition and interference.** Waves add algebraically. Why: linear wave equations allow sums of solutions.
15. **Beats.** Two close frequencies produce a slow loudness variation at the difference frequency. Why: the sum of two cosines with nearby frequencies has an envelope that varies at half the difference.
16. **Reflection and standing waves on strings.** Fixed ends give nodes; superposing incident and reflected waves gives standing patterns. Why: the displacement at a fixed end must stay zero.
17. **Organ pipes (air columns).** Open pipe has antinodes at both ends; closed pipe has a node at the closed end. Why: the air boundary conditions set which harmonics fit.
18. **End correction.** A pipe behaves as slightly longer than its physical length. Why: the antinode forms outside the open end. **(verify exact wording for resonance-tube problems.)**
19. **Doppler effect (sound).** The observed frequency changes with relative motion of source, observer, and medium. Why: the number of crests reaching the observer per second changes. **(verify: listed by some coaching sites; not in the recalled NTA text in the notes.)**

## 2. Formulas and key results

Symbols: $x$ displacement, $A$ amplitude, $\omega$ angular frequency, $\phi$ phase, $k$ spring constant (or wave number, stated where used), $m$ mass, $T$ tension, $\mu$ linear mass density, $l$ length, $g$ gravitational acceleration, $\lambda$ wavelength, $v$ wave speed, $f$ frequency, $L$ pipe or string length.

**SHM**
- $x=A\sin(\omega t+\phi)$ (or $\cos$; only the phase changes). Units: m.
- $v=\omega\sqrt{A^2-x^2}$; $v_{\max}=A\omega$. Units: m/s.
- $a=-\omega^2 x$; $a_{\max}=A\omega^2$. Units: m/s². Valid for SHM only.
- $T=\dfrac{2\pi}{\omega}$, $f=\dfrac{\omega}{2\pi}$. Units: s, Hz.

**Energy in SHM** (ideal, no damping)
- $E=\tfrac12 kA^2=\tfrac12 m\omega^2A^2$ (constant).
- $KE=\tfrac12 k(A^2-x^2)$, $PE=\tfrac12 kx^2$. Units: J.
- $KE=PE$ at $x=A/\sqrt2$.
- $KE=n\cdot PE$ at $x=A/\sqrt{n+1}$.
- Kinetic and potential energy oscillate at $2f$.

**Springs**
- $\omega=\sqrt{k/m}$, $T=2\pi\sqrt{m/k}$.
- Parallel: $k_{\text{eff}}=k_1+k_2$. Series: $\dfrac1{k_{\text{eff}}}=\dfrac1{k_1}+\dfrac1{k_2}$.
- Cutting a spring into $n$ equal parts gives $k'=nk$ for each part.
- Vertical spring: equilibrium stretch $x_0=mg/k$; period unchanged.

**Simple pendulum** (small amplitude, typically $\theta\lesssim 10^\circ$)
- $T=2\pi\sqrt{l/g_{\text{eff}}}$; the period is independent of the bob's mass.
- Lift accelerating up: $g_{\text{eff}}=g+a$. Down: $g-a$. Free fall: $g_{\text{eff}}=0$ (no restoring force; the period is undefined).
- Horizontal acceleration $a$: $g_{\text{eff}}=\sqrt{g^2+a^2}$.
- Bob fully immersed in liquid of density $\rho_l$ (bob density $\rho_b$): $g_{\text{eff}}=g\left(1-\dfrac{\rho_l}{\rho_b}\right)$.

**Physical pendulum**
- $T=2\pi\sqrt{\dfrac{I}{mgd}}$, where $I$ is about the pivot and $d$ is pivot-to-centre-of-mass distance.
- Uniform rod pivoted at one end: $I=\tfrac13 mL^2$, $d=L/2$, so $T=2\pi\sqrt{\dfrac{2L}{3g}}$.
- The equivalent simple pendulum length is $I/(md)$.

**Damped oscillations** (linear drag $-bv$)
- $\omega_0=\sqrt{k/m}$; $x=A_0e^{-bt/2m}\sin(\omega' t+\phi)$.
- $\omega'=\sqrt{\omega_0^2-(b/2m)^2}$ for underdamping.
- Energy $E(t)=\tfrac12 kA_0^2e^{-bt/m}$.
- Regimes: under $b<2m\omega_0$; critical $b=2m\omega_0$; over $b>2m\omega_0$.
- Quality factor for light damping: $Q=\dfrac{m\omega_0}{b}$ **(verify the constant against the course text before use)**.

**Forced oscillations**
- Steady-state amplitude $A=\dfrac{F_0/m}{\sqrt{(\omega_0^2-\omega_d^2)^2+(b\omega_d/m)^2}}$.
- Peak near $\omega_d\approx\omega_0$. Only for steady state.

**Superposition of two SHMs**
- Same direction, same frequency: $A=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\Delta\phi}$.
- Path difference $\Delta x$ gives phase difference $\Delta\phi=2\pi\Delta x/\lambda$.

**Beats**
- $f_{\text{beat}}=|f_1-f_2|$. Number of beats in time $t$ is $|f_1-f_2|\,t$.

**Travelling wave**
- $y=A\sin(kx-\omega t+\phi)$; $k=2\pi/\lambda$; $\omega=2\pi f$.
- $v=\dfrac{\omega}{k}=f\lambda$. Units: m/s.
- Particle velocity $\partial y/\partial t$ is not the wave speed.

**String**
- $v=\sqrt{T/\mu}$; $\mu$ in kg/m.
- Fixed at both ends: $f_n=\dfrac{nv}{2L}$, $n=1,2,3,\dots$; $\lambda_n=\dfrac{2L}{n}$.
- Standing wave form $y=2A\sin kx\cos\omega t$; node spacing $\lambda/2$; antinodes at odd multiples of $\lambda/4$ from a node.

**Sound and pipes**
- Speed of sound (ideal gas): $v=\sqrt{\gamma RT/M}$ (Laplace form $\sqrt{\gamma P/\rho}$).
- Open pipe (both ends open): $f_n=\dfrac{nv}{2L}$, all harmonics.
- Closed pipe (one closed end): $f_n=\dfrac{(2n-1)v}{4L}$, odd harmonics only.
- With end correction $e\approx0.6r$ (r = pipe radius): effective lengths $L+2e$ for open, $L+e$ for closed. **(verify: the formula is standard; check whether the test uses it.)**
- Resonance tube (one end closed, water column varied): consecutive resonance lengths $l_1,l_2$ give $\lambda=2(l_2-l_1)$; this difference cancels the end correction.

**Doppler effect (sound)** **(verify wording per exam year)**
- $f'=f\,\dfrac{v\pm v_o}{v\mp v_s}$. Upper signs for approach (observer moving toward source, or source toward observer).
- $v$ is the speed of sound in the medium; $v_o$, $v_s$ are observer and source speeds, taken positive in the stated direction.
- If the medium (wind) moves, replace $v$ by the appropriate relative speed.

**Intensity of a wave**
- $I=2\pi^2 f^2 A^2\rho v$ for a sound wave (average power per area). Units: W/m².

## 3. Shortcuts and tricks used in JEE Main

- **Period ratio, no full solve.** If only ratios matter, use $T\propto\sqrt{m/k}$ and $T\propto\sqrt{l/g_{\text{eff}}}$. For two identical springs in series vs parallel, $k$ ratio is $1:4$, so $T_{\text{series}}/T_{\text{parallel}}=\sqrt{4}=2$.
- **Time to a given displacement.** Use $x=A\sin\omega t$ with $\omega t=\theta$. From mean position to $A/2$ takes $T/12$ (since $\sin\theta=1/2$ gives $\theta=\pi/6$).
- **KE and PE equal points.** $x=A/\sqrt2$ without deriving anything.
- **Energy problems: square the amplitude.** Doubling $A$ quadruples $E$.
- **Pendulum in a lift or with horizontal acceleration.** Compute $g_{\text{eff}}$ first, then $T'=T\sqrt{g/g_{\text{eff}}}$.
- **Liquid pendulum.** $T'/T=\sqrt{g/g_{\text{eff}}}$, with $g_{\text{eff}}=g(1-\rho_l/\rho_b)$.
- **Damped amplitude decay.** Amplitude halving every $\tau$ seconds gives $e^{-\gamma t}=2^{-t/\tau}$; to reach $1/N$ use $t=\tau\log_2 N$. Avoid computing $\gamma$ if the question gives a half-life pattern.
- **Standing wave from equation.** Read $k$ from $\cos$/$\sin$ coefficient: $L=n\lambda/2=n\pi/k$ for a string fixed at both ends.
- **Harmonic counting for pipes.** Open pipe: $n$-th harmonic frequency $=n\,v/2L$. Closed pipe: $n$-th overtone index is $2n-1$.
- **Resonance tube speed.** $v=2f(l_2-l_1)$ with $l_2-l_1=\lambda/2$.
- **Beat problems.** Only the difference matters: a 256 Hz and 260 Hz pair gives 4 beats per second.
- **Doppler quick sign.** If the observed frequency should go up, the numerator grows (observer toward source) or the denominator shrinks (source toward observer).

## 4. Common mistakes

- **Energy frequency.** Kinetic and potential energy oscillate at $2\omega$ (period $T/2$), not at $\omega$.
- **Using length in cm.** $T=2\pi\sqrt{l/g}$ needs $l$ in metres with $g=9.8$ or $10$ m/s².
- **Mass dependence of pendulum.** The bob's mass does not change $T$. A pendulum in a lift with a heavier bob still has the same period.
- **Spring in series vs parallel.** Parallel adds $k$ (stiffer, shorter period); series adds compliance $1/k$ (softer, longer period).
- **Cut-spring rule.** Cutting a spring into $n$ equal parts makes each part $n$ times stiffer, not $n$ times softer.
- **Vertical spring.** The period does not change when the spring is hung vertically; only the equilibrium position moves.
- **Closed pipe harmonics.** Even harmonics do not exist in a closed pipe.
- **End correction at closed end.** The correction is applied at the open end only; a closed end does not get one.
- **Doppler signs.** Mixing up whether the observer or source is moving toward the other; forgetting that wind changes the speed of sound relative to the ground.
- **Wave speed vs particle speed.** $v_{\text{wave}}=f\lambda$; particle velocity is $\partial y/\partial t$.
- **Frequency vs angular frequency.** $f=\omega/2\pi$; using $\omega$ where $f$ is needed is a common factor-of-$2\pi$ slip.
- **Phase angle in degrees vs radians.** Sine arguments must be in radians in SHM equations.
- **Free fall pendulum.** $g_{\text{eff}}=0$ means no restoring force; the pendulum does not oscillate.
- **Time counting.** Two passes through equilibrium make one period, not one.
- **Beat frequency.** The beat frequency is $|f_1-f_2|$ (beats per second), not $f_1+f_2$.

## 5. How JEE Main frames questions

Question types seen in coaching lists and the notes (MCQ and integer format). Each example is a constructed illustration with a checked answer, not a copy of a paper. Final answers are computed from the stated formulas.

**Example 1 (SHM speed).** A block of mass 2 kg on a spring of constant 50 N/m oscillates with amplitude 0.1 m. Find the maximum speed.
- Answer: 0.5 m/s.
- Method: $v_{\max}=A\sqrt{k/m}=0.1\times 5$.

**Example 2 (energy split).** In SHM with amplitude $A$, at what displacement is kinetic energy equal to potential energy?
- Answer: $x=A/\sqrt2$.
- Method: $\tfrac12k(A^2-x^2)=\tfrac12kx^2$.

**Example 3 (time to a displacement).** A particle in SHM starts at the mean position. How long does it take to reach $x=A/2$?
- Answer: $T/12$.
- Method: $\omega t=\pi/6$ from $\sin\omega t=1/2$.

**Example 4 (spring combinations).** Two identical springs of constant $k$ and a mass $m$ are used in series, then in parallel. Find the ratio $T_{\text{series}}/T_{\text{parallel}}$.
- Answer: 2.
- Method: $k_s=k/2$ and $k_p=2k$, so $T\propto 1/\sqrt{k}$ gives $\sqrt{4}=2$.

**Example 5 (lift).** A simple pendulum has period $T$ at rest. The lift accelerates upward at $g/3$. Find the new period.
- Answer: $T\sqrt3/2\approx0.866\,T$.
- Method: $g_{\text{eff}}=4g/3$, so $T'=T\sqrt{g/(4g/3)}=T\sqrt{3}/2$.

**Example 6 (horizontal acceleration).** A pendulum in a car accelerating horizontally at $a=g$ has period $T$ at rest. Find the new period.
- Answer: $T/2^{1/4}\approx0.841\,T$.
- Method: $g_{\text{eff}}=\sqrt{2}\,g$, so $T'=T\,\sqrt{g/g_{\text{eff}}}=T/2^{1/4}$.

**Example 7 (liquid pendulum, PYQ-style).** A pendulum has period $T$ in air. The bob (density $\rho_b$) is fully immersed in a non-viscous liquid of density $\rho_b/16$. Find the new period.
- Answer: $\dfrac{4}{\sqrt{15}}\,T\approx1.033\,T$.
- Method: $g_{\text{eff}}=g(1-1/16)=15g/16$, so $T'=T\sqrt{16/15}$. This matches the coaching solution for the 2019 paper item.

**Example 8 (damped amplitude, PYQ 2019 Apr 8).** A damped oscillator has frequency 5 Hz. Its amplitude halves every 10 oscillations. Find the time for the amplitude to drop to $1/1000$ of its initial value.
- Answer: about 20 s (exact $2\log_2 1000\approx19.9$ s).
- Method: 10 oscillations take 2 s, so the amplitude halves every 2 s: $2^{-t/2}=10^{-3}$ gives $t\approx 19.9$ s. Option (a) of the paper gives 20 s. Source: coaching solutions (Competishun, Vedantu search results).

**Example 9 (standing wave, PYQ 2019 Apr 9 shift 1).** A string fixed at both ends vibrates in its 4th harmonic. The standing wave is $y=0.3\sin(0.157x)\cos(200\pi t)$. Find the string length.
- Answer: about 80 m.
- Method: $k=0.157\approx\pi/20$, so $\lambda=2\pi/k\approx40$ m. The 4th harmonic has $L=4\lambda/2=80$ m. (The paper's own key is the reference; check the option list when using it.)

**Example 10 (organ pipe).** An open pipe of length 0.5 m contains air with $v=340$ m/s. Find the frequency of the third harmonic.
- Answer: 1020 Hz.
- Method: $f_3=3v/2L=3\times340/1=1020$ Hz.

**Example 11 (closed pipe).** The same 0.5 m pipe is closed at one end. Find the second overtone frequency.
- Answer: 850 Hz.
- Method: closed pipe gives $f=(2n-1)v/4L=(2n-1)\times170$ Hz. Fundamental 170 Hz; first overtone (3rd harmonic) 510 Hz; second overtone (5th harmonic) 850 Hz.

**Example 12 (resonance tube).** In a resonance tube, successive resonances occur at lengths 0.30 m and 0.50 m. Find the wavelength.
- Answer: 0.40 m.
- Method: $\lambda=2(l_2-l_1)=2(0.20)$, so the end correction does not affect the answer.

**Example 13 (progressive wave).** A wave $y=0.02\sin(10\pi x-200\pi t)$ (SI units) travels along a string. Find the wave speed.
- Answer: 20 m/s.
- Method: $k=10\pi$ gives $\lambda=0.2$ m; $\omega=200\pi$ gives $f=100$ Hz; $v=f\lambda=20$ m/s.

**Example 14 (Doppler, observer moving).** A stationary source emits 680 Hz in air ($v=340$ m/s). The observer moves toward the source at 34 m/s. Find the observed frequency.
- Answer: 748 Hz.
- Method: $f'=f(v+v_o)/v=680\times374/340=748$ Hz.

**Example 15 (Doppler, source moving).** The same source (680 Hz) moves toward a stationary observer at 34 m/s. Find the observed frequency.
- Answer: about 755.6 Hz.
- Method: $f'=f\,v/(v-v_s)=680\times340/306$.

## 6. Constants and values often needed

- $g=9.8$ m/s² (or $10$ m/s² in many questions; use what the question states).
- $\pi\approx3.14$ (or $22/7$ if the paper's wording suggests it; check the question).
- $\pi^2\approx9.87$.
- $\sqrt2\approx1.414$, $\sqrt3\approx1.732$, $2^{1/4}\approx1.189$, $\sqrt{15}\approx3.873$.
- Speed of sound in air at 0 °C: about 331 m/s; at 20 °C: about 343 m/s; the approximation $v\approx331+0.6\,T_C$ m/s is standard.
- $\gamma$ for air $=1.4$ (diatomic); monatomic gas $=5/3$.
- End correction $e\approx0.6\,r$.
- $\log_{10}2\approx0.301$, $\ln2\approx0.693$ (needed for decay-time problems).
- Density of water $10^3$ kg/m³ (use the value in the question).

## Needs verification before the sheet is published

- Whether damped oscillations, forced oscillations and resonance are tested in the 2026 wording. Coaching lists include them; the NTA text in the notes does not.
- Whether the Doppler effect is in the 2026 wording (same issue).
- Exact $Q$-factor convention used in the course text.
- End-correction formula use (open $L+2e$, closed $L+e$) in NTA-style questions.
- Example 7 and Example 9 final options: confirm against the paper key, not the search snippets.

## Source URLs

- https://learn.careers360.com/physics/oscillations-and-waves-chapter
- https://vedantu.com/jee-main/physics-oscillations-and-waves-revision-notes
- https://www.pw.live/iit-jee/exams/oscillations-and-waves-jee-mains-questions
- https://sathee.iitk.ac.in/crash-course-notes/physics/day-16-waves-part-2-study_notes
- https://cracku.in/oscillations-formulas-for-jee
- https://www.aakash.ac.in/jee-main-physics-formulas/oscillations-and-waves-formulas (search result)
- https://collegedunia.com/articles/e-301-oscillations-weightage-in-jee-main-2026 (search result; weightage claims, not verified)
- https://cracku.in/jee-mains-physics-syllabus-2026 (search result)
- https://competishun.com/a-damped-harmonic-oscillator-has-a-frequency-of-5-oscillations-per-second-the-amplitude-drops-to-half-its-value-for-every-10-oscillations-the-time-it-will-take-to-drop-to-frac11000-of-the-original-amp/ (search result, PYQ solution)
- https://en.wikipedia.org/wiki/End_correction (search result)
- https://jeemain.nta.nic.in (official; check syllabus wording here)
