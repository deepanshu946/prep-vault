---
chapter: em-waves
name: Electromagnetic Waves
nta_topics: ["Displacement current, electromagnetic waves and their characteristics, transverse nature of electromagnetic waves (confirmed opening, Careers360 mirror); electromagnetic spectrum (radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays), applications of e.m. waves (recalled, verify)"]
ncert: ["XII: Electromagnetic Waves"]
reference_books: ["HC Verma Vol 2: Electromagnetic Waves", "DC Pandey Optics and Modern Physics: Electromagnetic Waves"]
tier: low
confidence: high
---
## Subtopics (revision order)
- displacement-current: Maxwell's correction to Ampere's law, current between capacitor plates.
- em-wave-properties: the E and B relation, direction of travel, speed, energy density, intensity, momentum and radiation pressure.
- em-spectrum: order by wavelength and frequency, sources, detectors and uses.

## Must-know formulas
### Displacement current
**Displacement current**: $I_d=\varepsilon_0\frac{d\Phi_E}{dt}$
**Capacitor form**: $I_d=C\frac{dV}{dt}$: equals the conduction current in the wires.
**Ampere-Maxwell law**: $\oint\vec B\cdot d\vec l=\mu_0\left(I_c+\varepsilon_0\frac{d\Phi_E}{dt}\right)$
**AC across a capacitor**: $I_{d,max}=V_0\omega C$
### Wave properties
**Speed in vacuum**: $c=\frac1{\sqrt{\mu_0\varepsilon_0}}=3\times10^8$ m/s
**Speed in a medium**: $v=\frac1{\sqrt{\mu\varepsilon}}=\frac{c}{n}$, $n=\sqrt{\mu_r\varepsilon_r}$
**Field ratio**: $\frac{E_0}{B_0}=c$ (also for instantaneous values); in a medium $E/B=v$.
**Wave form**: $E=E_0\sin(kz-\omega t)$, $B=B_0\sin(kz-\omega t)$: in phase; $c=\frac{\omega}{k}=f\lambda$.
**Direction**: travel is along $\vec E\times\vec B$; $\vec E\perp\vec B\perp$ direction of travel.
**Energy density (average)**: $u_{avg}=\frac12\varepsilon_0E_0^2=\frac{B_0^2}{2\mu_0}$: shared equally between E and B.
**Intensity**: $I=u_{avg}c=\frac12\varepsilon_0cE_0^2=\varepsilon_0cE_{rms}^2$
**Point source**: $I=\frac{P}{4\pi r^2}$
**Momentum delivered**: $p=\frac{U}{c}$ (total absorption), $\frac{2U}{c}$ (total reflection).
**Radiation pressure / force**: $P_{rad}=\frac Ic$ (absorbing), $\frac{2I}{c}$ (reflecting), $(1+r)\frac Ic$ with reflected fraction r; force $=P_{rad}A$ at normal incidence.

## Standard results and shortcuts
- If $\vec E=E_0\hat i\cos(kz-\omega t)$, then $\vec B=\frac{E_0}{c}\hat j\cos(kz-\omega t)$ (travel $+\hat k$). For $(kz+\omega t)$ the wave travels along $-\hat k$, and B must be chosen so that $\vec E\times\vec B$ points along $-\hat k$.
- Speed from the phase: $v=\omega/k$; read $\omega$ and $k$ straight off the argument (jee_main-20190408s2-q24: $6\times10^{15}/2\times10^7=3\times10^8$).
- B and E have the same frequency and wavelength, and these do not change on reflection.
- On entering a medium, frequency stays the same; speed and wavelength drop by n.
- EM waves carry no charge and are not deflected by E or B fields; they need no medium.
- Spectrum, increasing wavelength (decreasing frequency): gamma < X-rays < UV < visible < IR < microwaves < radio.

## Spectrum table (approximate ranges, overlapping)
| Type | Wavelength | Produced by | Use / detection |
|---|---|---|---|
| Radio | > 0.1 m | accelerated charges in antennas | radio, TV, mobile |
| Microwave | 0.1 m to 1 mm | klystron, magnetron, Gunn diode | radar, microwave ovens |
| Infrared | 1 mm to 700 nm | hot bodies, molecular vibrations | remote controls, greenhouse effect, physiotherapy |
| Visible | 700 to 400 nm | electron transitions in atoms | eye, photocells |
| Ultraviolet | 400 nm to 1 nm | Sun, arcs | sterilising water, LASIK; ozone absorbs it |
| X-rays | 1 nm to $10^{-3}$ nm | high-energy electrons hitting a metal | medical imaging |
| Gamma | < $10^{-3}$ nm | nuclear decay | cancer therapy |

## Method templates
- **Find B from E (or E from B)**: magnitude $B_0=E_0/c$, same phase; get the direction from $\hat E\times\hat B=\hat v$; check with a cyclic triple ($\hat i\times\hat j=\hat k$).
- **Radiation force**: $F=\frac{IA}{c}(1+r)$ at normal incidence; momentum over time t is $F\cdot t$ (convert W/cm$^2$ and cm$^2$ to SI).
- **Displacement current**: $I_d=C\,dV/dt$, or $\varepsilon_0A\,dE/dt$ for a field given between plates.
- **Intensity to field**: $E_0=\sqrt{\frac{2I}{\varepsilon_0c}}$, then $B_0=E_0/c$.

## Common traps and misconceptions
- $\frac12\varepsilon_0E_0^2$ is the time average of the total density; the instantaneous total density is $\varepsilon_0E^2$.
- Energy is split equally between E and B even though $B_0=E_0/c$ looks tiny.
- Do not mix peak and RMS values: $I=\varepsilon_0cE_{rms}^2=\frac12\varepsilon_0cE_0^2$.
- The sign in $(kz\pm\omega t)$ sets the direction of travel; a wrong sign picks the wrong B option.
- The wave vector and the amplitude may carry a common factor like $(2\hat i+\hat j)$: the magnitude is $\sqrt5$ times the coefficient.
- Displacement current exists only while the field is changing; it is zero for a steady DC field.

## How JEE Main asks it
Mostly one-step: find B from a given E (direction options), wave speed or frequency from the expression, amplitude from intensity, radiation force on an absorbing or partly reflecting surface, maximum displacement current for an AC voltage across a capacitor, and ordering of the spectrum by wavelength (list-type MCQ). Matching sources and uses.

## PYQ evidence
52 tagged on-syllabus (2019/2024/2025/2026): em-wave-properties 41, displacement-current 7, em-spectrum 4. Plus 2 off-syllabus Communication Systems questions from 2019 (jee_main-20190408s2-q30, jee_main-20190410s1-q22), excluded. Small sample for spectrum and displacement current.
- jee_main-20190408s2-q24: "The magnetic field of an electromagnetic wave is given by:  $\vec{B} = 1.6 \times 10^{-6} \cos\left(2 \times 10^{7}z + 6 \times 10^{15}t\right)\left(2\hat{i} + \hat{j}\right) \, \frac{Wb}{m^2}$  The associated electric f..."
- jee_main-20190409s2-q23: "Sunlight of intensity 50 W m$^{-2}$ is incident normally on the surface of a solar panel. Some part of incident energy (25%) is reflected from the surface and the rest is absorbed. The force exerted on 1 m$^{2}$ surface..."
- jee_main-20240405s1-q16: "An alternating voltage of amplitude 40 V and frequency 4kHz is applied directly across the capacitor of $12\mu F$.  The maximum displacement current between the plates of the capacitor is nearly :"
- jee_main-20250124s2-q39: "Arrange the following in the ascending order of wavelength ($\lambda$): (A) Microwaves ($\lambda_{1}$) (B) Ultraviolet rays ($\lambda_{2}$) (C) Infrared rays ($\lambda_{3}$) (D) X-rays ($\lambda_{4}$) Choose the most app..."

## Figures worth drawing
- A 3D plane wave: E along x, B along y, travel along z, sinusoids in phase.
- A charging capacitor with an Amperian loop through the gap (conduction current in the wire, displacement current between the plates).
- A spectrum bar from gamma to radio with wavelength and frequency scales.

## Needs verification
- Spectrum boundaries are approximate and overlap (NCERT gives ranges); do not print them as sharp limits.
- NTA wording after "transverse nature of electromagnetic waves" was recalled, not read.
