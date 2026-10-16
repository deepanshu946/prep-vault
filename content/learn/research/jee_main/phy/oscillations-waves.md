---
chapter: oscillations-waves
name: Oscillations & Waves
nta_topics: ["Oscillations and Waves: oscillations and periodic motion, time period, frequency, displacement as a function of time, periodic functions; simple harmonic motion (S.H.M.) and its equation; phase; oscillations of a spring, restoring force and force constant; energy in S.H.M., kinetic and potential energies; simple pendulum, derivation of expression for its time period; wave motion, longitudinal and transverse waves, speed of travelling wave; displacement relation for a progressive wave; principle of superposition of waves, reflection of waves; standing waves in strings and organ pipes, fundamental mode and harmonics; beats (verify; Doppler effect is not in the recalled current list)"]
ncert: ["XI: Oscillations; Waves"]
reference_books: ["Vol 1: Simple Harmonic Motion; Wave Motion and Waves on a String; Sound Waves"]
tier: medium
confidence: high
---
## Subtopics
- SHM kinematics: $x(t)$, phase, velocity, acceleration.
- Energy in SHM.
- Spring and pendulum systems (combinations, physical pendulum).
- Damped oscillations (as asked).
- Wave motion: progressive wave equation, speed.
- Superposition, standing waves in strings and pipes.
- Sound: speed, beats, Doppler (verify scope).

## Must-know formulas
**SHM** — $x=A\sin(\omega t+\phi)$, $a=-\omega^2x$
**Velocity** — $v=\omega\sqrt{A^2-x^2}$
**Energy** — $E=\tfrac12m\omega^2A^2=\tfrac12kA^2$; $K=\tfrac12k(A^2-x^2)$, $U=\tfrac12kx^2$
**Spring** — $T=2\pi\sqrt{m/k}$; series $\frac1k=\frac1{k_1}+\frac1{k_2}$; parallel $k=k_1+k_2$
**Simple pendulum** — $T=2\pi\sqrt{l/g_{eff}}$ (small amplitude)
**Physical pendulum** — $T=2\pi\sqrt{\frac{I}{mgd}}$
**Damped amplitude** — $A=A_0e^{-bt/2m}$
**Wave** — $y=A\sin(kx-\omega t)$, $v=\frac\omega k=f\lambda$, $k=\frac{2\pi}\lambda$
**String wave speed** — $v=\sqrt{T/\mu}$
**Sound speed** — $v=\sqrt{\gamma P/\rho}$ (Laplace); $v\propto\sqrt T$
**Intensity** — $I=2\pi^2f^2A^2\rho v$
**String fixed both ends** — $f_n=\frac{nv}{2L}$, $n=1,2,3\dots$
**Open pipe** — $f_n=\frac{nv}{2L}$, all harmonics
**Closed pipe** — $f_n=\frac{(2n-1)v}{4L}$, odd harmonics only
**End correction** — $e\approx0.6r$; closed $L+e$, open $L+2e$
**Beats** — $f_{beat}=|f_1-f_2|$
**Doppler (sound)** — $f'=f\frac{v\pm v_o}{v\mp v_s}$ — upper signs when approaching.

## Standard results and shortcuts
- Pendulum bob in liquid (density ratio $\rho_l/\rho_b$): $g_{eff}=g(1-\rho_l/\rho_b)$ (PYQ jee_main-20190409s1-q13).
- Lift accelerating up: $g_{eff}=g+a$; accelerating horizontally: $\sqrt{g^2+a^2}$.
- Spring cut into n equal parts: each $k'=nk$.
- Standing wave $y=2A\sin kx\cos\omega t$: node spacing $\lambda/2$.
- Resonance tube: $\lambda=2(l_2-l_1)$, removes end correction.

## Method templates
- SHM proof: write $F=-kx$ for small displacement, read $\omega=\sqrt{k/m}$.
- Phase from initial condition: $x(0)$ and sign of $v(0)$ fix $\phi$.
- Harmonic from standing wave equation: read $k$, $L=n\pi/k$ for string fixed both ends.
- Damping "falls to fraction" problems: take logs of $e^{-bt/2m}$.

## Common traps
- Energy is $\propto A^2$, frequency of KE/PE oscillation is $2f$.
- Pendulum $T$ independent of mass, only small angles.
- Closed pipe has no even harmonics.
- In Doppler, wind/medium speed changes $v$; observer speed in numerator.
- Time period counting: least count of watch adds to error (cross-link experimental-skills).

## How JEE Main asks it
MCQ/integer: SHM phase and energy, spring combinations, pendulum in liquid/lift, standing-wave equation to length, organ pipe harmonics, beats with tuning forks, Doppler.

## PYQ evidence
78 tagged: shm 26, pendulum-spring 17, wave-motion 13, sound-doppler-beats 12, string-organ-pipe 10.
- jee_main-20190408s2-q13: "A damped harmonic oscillator has a frequency of 5 oscillations per second. The amplitude drops to half its value for every 10 oscillations. The time it will take to drop to $\frac{1}{1000}$ of the o..."
- jee_main-20190409s1-q13: "A simple pendulum oscillating in air has period T. The bob of the pendulum is completely immersed in a non-viscous liquid. The density of the liquid is $\frac{1}{16}$ th of the material..."
- jee_main-20190409s1-q14: "A string is clamped at both the ends and it is vibrating in its $4^{th}$ harmonic. The equation of the stationary wave is $y = 0.3\sin(0.157x)\cos(200\pi t)$. The length of the string is..."

## Figures worth drawing
- x, v, a vs t for SHM (phase shifts). KE/PE vs x parabolas. Harmonics in string, open pipe, closed pipe.

## Needs verification
- Doppler effect: listed by eSaral for Unit 10; recalled NTA reduced text does not list it. Keep the formula but mark the syllabus status.
- Damped oscillations: same uncertainty (2019 PYQ exists, pre-2024 syllabus).
