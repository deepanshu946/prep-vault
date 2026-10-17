---
chapter: dual-nature
name: Dual Nature of Matter & Radiation
nta_topics: ["Dual nature of radiation, Photoelectric effect, Hertz and Lenard's observations, Einstein's photoelectric equation (confirmed opening, Careers360 mirror); particle nature of light; matter waves, wave nature of particles, de Broglie relation (matter waves and de Broglie confirmed present; wording recalled, verify). Davisson-Germer experiment NOT listed (mirror check)."]
ncert: ["XII: Dual Nature of Radiation and Matter"]
reference_books: ["HC Verma Vol 2: Photoelectric Effect and Wave-Particle Duality", "DC Pandey Optics and Modern Physics: Modern Physics I"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- photoelectric: photon energy and momentum, photon flux, work function, threshold, Einstein's equation, stopping potential, the experimental graphs.
- de-broglie: matter-wave wavelength for electrons, protons, alpha particles, accelerated charges and thermal particles.
- x-rays: our taxonomy slot; not in the current NTA list and 0 tagged PYQs. Leave it off the sheet.

## Must-know formulas
### Photons
**Photon energy**: $E=hf=\frac{hc}{\lambda}$; handy $E(\text{eV})=\frac{1240}{\lambda(\text{nm})}$ (papers give 1237 to 1242; use the value given)
**Photon momentum**: $p=\frac{h}{\lambda}=\frac{E}{c}$
**Photon rate from a source of power P**: $n=\frac{P}{E}=\frac{P\lambda}{hc}$
**Photon flux on a surface**: $\frac{IA}{hf}$ photons per second
### Photoelectric effect
**Einstein's equation**: $K_{max}=hf-\phi_0=eV_0$
**Threshold**: $f_0=\frac{\phi_0}{h}$, $\lambda_0=\frac{hc}{\phi_0}$; no emission if $f<f_0$ whatever the intensity
**Stopping potential**: $V_0=\frac{h}{e}f-\frac{\phi_0}{e}$: slope of $V_0$ vs $f$ is $h/e$ (same for every metal), x-intercept $f_0$
**In terms of wavelengths**: $K_{max}=hc\left(\frac1\lambda-\frac1{\lambda_0}\right)$
**Maximum electron speed**: $v_{max}=\sqrt{\frac{2K_{max}}{m_e}}$
### Matter waves
**de Broglie**: $\lambda=\frac hp=\frac{h}{mv}=\frac{h}{\sqrt{2mK}}$
**Charge q through potential V**: $\lambda=\frac{h}{\sqrt{2mqV}}$; electron $\lambda\approx\frac{1.227}{\sqrt V}$ nm (V in volts)
**Thermal particle at temperature T**: $\lambda=\frac{h}{\sqrt{3mk_BT}}$
**Kinetic energy for a given wavelength**: $K=\frac{h^2}{2m\lambda^2}$

## Standard results and shortcuts
- Intensity (at fixed frequency) sets the photocurrent, not $K_{max}$ or $V_0$.
- Frequency sets $K_{max}$ and $V_0$, not the saturation current (for the same intensity a higher frequency gives fewer photons and slightly less current).
- Same de Broglie wavelength means same momentum: $K\propto\frac1m$, so $\frac{K_p}{K_e}=\frac{m_e}{m_p}$ (jee_main-20240408s1-q16).
- Electron with speed v and photon of the same wavelength: $\frac{K_e}{E_{ph}}=\frac{p^2/2m}{pc}=\frac{v}{2c}$ (non-relativistic; 25% of c gives 1/8, jee_main-20240129s1-q18).
- $\lambda=\frac{h}{mv}$: for given $\lambda$ ratio, $\frac{v_1}{v_2}=\frac{m_2\lambda_2}{m_1\lambda_1}$ (proton $\lambda$, alpha $2\lambda$: $v_p/v_\alpha=8$, jee_main-20240201s1-q17).
- Same accelerating voltage: $\lambda\propto\frac1{\sqrt{mq}}$; for proton vs alpha $\lambda_p/\lambda_\alpha=\sqrt8$.
- Two particles combining in a perfectly inelastic collision: momenta add as vectors, so head-on $\lambda=\frac{\lambda_x\lambda_y}{|\lambda_x-\lambda_y|}$.
- Equal power sources: photon count $\propto\lambda$ (300 nm vs 500 nm gives 3:5).
- Work function 6.63 eV gives $f_0=\frac{6.63\times1.6\times10^{-19}}{6.63\times10^{-34}}=1.6\times10^{15}$ Hz.

## Method templates
- **Photoelectric numeric**: convert $\lambda$ to eV with 1240/$\lambda$(nm), subtract $\phi_0$ in eV, and that is $K_{max}$ in eV and $V_0$ in volts.
- **Two wavelengths, two stopping potentials**: subtract the two Einstein equations to eliminate $\phi_0$ and get h or the ratio.
- **Graph questions**: $V_0$ vs f (straight lines, same slope, different intercepts for different metals); I vs V (saturation current scales with intensity, stopping voltage depends on f only).
- **de Broglie ratios**: write $\lambda=h/\sqrt{2mK}$ or $h/\sqrt{2mqV}$ and cancel common factors.
- **Photon count**: $n=P\lambda/(hc)$; with efficiency, multiply by it for emitted electrons.

## Common traps and misconceptions
- $K_{max}$ is the maximum; most electrons come out slower.
- Doubling intensity does not change $V_0$; doubling frequency does not double $K_{max}$ (the work function is subtracted).
- Do not use $\lambda=\frac{h}{\sqrt{2mK}}$ for photons; for a photon $E=pc$.
- The electron formula $1.227/\sqrt V$ nm is non-relativistic and electron-only.
- Units: $\phi_0$ in eV vs J; $1\text{ eV}=1.6\times10^{-19}$ J.
- Photoelectric emission is instantaneous (no time lag), even at low intensity.

## How JEE Main asks it
Short numerics (MCQ and integer): $K_{max}$ or stopping potential from $\lambda$ and $\lambda_0$, threshold frequency from the work function, photons per second from a laser, de Broglie ratios for particles with the same K, V, p or $\lambda$; plus graph-reading ($V_0$ vs f, I vs V) and statement questions on the observations (intensity vs frequency).

## PYQ evidence
57 tagged (2019/2024/2025/2026): photoelectric 38, de-broglie 19, x-rays 0. Moderate sample.
- jee_main-20190410s1-q26: "In a photoelectric effect experiment, the threshold wavelength of light is 380 nm. If the wavelength of incident light is 260 nm, the maximum kinetic energy of emitted electrons will be  Given E (in eV) = $\frac{1237}{\l..."
- jee_main-20240127s2-q17: "The threshold frequency of a metal with work function 6.63 eV is:"
- jee_main-20240129s2-q18: "Two sources of light emit with a power of 200 W. The ratio of number of photons of visible light emitted by each source having wavelengths 300 nm and 500 nm respectively, will be:"
- jee_main-20240129s1-q18: "The de-Broglie wavelength of an electron is the same as that of a photon. If velocity of electron is 25% of the velocity of light, then the ratio of K.E. of electron and K.E. of photon will be:"
- jee_main-20240201s1-q17: "The de Broglie wavelengths of a proton and an $\alpha$ particle are $\lambda$ and $2\lambda$ respectively. The ratio of the velocities of proton and $\alpha$ particle will be:"

## Figures worth drawing
- Photocurrent vs anode potential: curves for two intensities (same $-V_0$, different saturation) and for two frequencies (same saturation, different $-V_0$).
- $V_0$ vs f straight lines for two metals (parallel, slope h/e, intercepts $f_0$).
- A small table: $\lambda$ for a particle given K, given V, given T, and for a photon.

## Needs verification
- "Hertz and Lenard's observations" confirmed on the mirror; "particle nature of light" recalled.
- Whether NTA still lists any X-ray content anywhere in physics (believed not; none in the mirror text for this unit).
