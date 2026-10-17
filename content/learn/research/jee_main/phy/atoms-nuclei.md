---
chapter: atoms-nuclei
name: Atoms & Nuclei
nta_topics: ["Alpha-particle scattering experiment, Rutherford's model of atom, Bohr model, energy levels, hydrogen spectrum (confirmed, Careers360 mirror); composition and size of nucleus, atomic masses, mass-energy relation, mass defect, binding energy per nucleon and its variation with mass number, nuclear fission and fusion (mass defect, binding energy per nucleon, fission and fusion confirmed present; rest recalled, verify). Radioactivity / half-life / decay law NOT listed (mirror check)."]
ncert: ["XII: Atoms", "XII: Nuclei"]
reference_books: ["HC Verma Vol 2: Bohr's Model and Physics of the Atom; The Nucleus", "DC Pandey Optics and Modern Physics: Modern Physics II"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- bohr-model: Rutherford scattering, Bohr postulates, radius, speed and energy of the n-th orbit for hydrogen-like ions, spectral series, number of lines, ionisation and excitation energies.
- nucleus-binding: nuclear size and density, mass defect, binding energy, BE per nucleon curve, separation energy.
- fission-fusion: Q value from binding energies, balancing A and Z, momentum sharing between products.
- radioactivity: decay law. Not in the current NTA list but still asked (see PYQ evidence); keep one short box.

## Must-know formulas
### Rutherford
**Distance of closest approach (head-on, alpha)**: $r_0=\frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{K}$: K = alpha's initial kinetic energy.
**Impact parameter**: $b=\frac{1}{4\pi\varepsilon_0}\frac{Ze^2}{K}\cot\frac\theta2$ (alpha, charge 2e)
### Bohr model (hydrogen-like ion, nuclear charge Ze)
**Angular momentum**: $mvr=\frac{nh}{2\pi}$
**Radius**: $r_n=0.529\frac{n^2}{Z}$ Å
**Speed**: $v_n=2.18\times10^6\frac{Z}{n}$ m/s $=\frac{c}{137}\frac Zn$
**Energy**: $E_n=-13.6\frac{Z^2}{n^2}$ eV
**Energy split**: $K=-E$, $U=2E$
**Transition**: $\frac1\lambda=RZ^2\left(\frac1{n_1^2}-\frac1{n_2^2}\right)$, $R=1.097\times10^7\ \text{m}^{-1}$; $\Delta E(\text{eV})=\frac{1240}{\lambda(\text{nm})}$
**Lines from level n down to ground**: $\frac{n(n-1)}{2}$
**Orbital period and frequency**: $T\propto\frac{n^3}{Z^2}$
### Nucleus
**Radius**: $R=R_0A^{1/3}$, $R_0\approx1.2$ fm: density is the same for all nuclei (about $2.3\times10^{17}$ kg/m$^3$).
**Mass defect**: $\Delta m=Zm_p+(A-Z)m_n-M_{nucleus}$ (with atomic masses use $m_H$ in place of $m_p$)
**Binding energy**: $BE=\Delta m\,c^2$, $1\ \text{u}=931.5$ MeV/$c^2$
**Q value**: $Q=(\sum m_{initial}-\sum m_{final})c^2=\sum BE_{final}-\sum BE_{initial}$: $Q>0$ releases energy.
**Neutron separation energy**: $S_n=[M(A-1)+m_n-M(A)]c^2$
### Decay (off the NTA list, still asked)
**Decay law**: $N=N_0e^{-\lambda t}$, $T_{1/2}=\frac{\ln2}{\lambda}$, mean life $\tau=\frac1\lambda$, activity $A=\lambda N$
**Two samples, same $N_0$**: $\frac{N_A}{N_B}=e^{-(\lambda_A-\lambda_B)t}$

## Standard results and shortcuts
- Series: Lyman ($n_1=1$, UV), Balmer ($n_1=2$, visible), Paschen (3), Brackett (4), Pfund (5) (the last three IR).
- Ratio of Balmer lines: $\lambda_{4\to2}/\lambda_{3\to2}=\frac{5/36}{3/16}=\frac{20}{27}$ (660 nm gives about 489 nm, jee_main-20190409s1-q28).
- Ionisation energy from level n: $13.6Z^2/n^2$ eV; He$^+$ first excited state ($n=2$): 13.6 eV.
- Hydrogen: ionisation energy 13.6 eV, first excitation energy 10.2 eV, ionisation potential 13.6 V.
- Shortest wavelength of a series: put $n_2=\infty$; longest: $n_2=n_1+1$.
- Bohr model works only for one-electron species (H, He$^+$, Li$^{2+}$).
- Nuclear density ratio of any two nuclei is 1 (jee_main-20190408s2-q28).
- BE per nucleon peaks near A = 56 (about 8.8 MeV); fission of heavy and fusion of light nuclei both release energy.
- Fission energy from per-nucleon BE: $Q=\sum A_iB_i(\text{products})-AB(\text{parent})$ (236 at 7.6 to two 118 at 8.6 gives 236 MeV, jee_main-20240127s1-q30).
- A nucleus at rest splitting in two: equal and opposite momenta, $K\propto\frac1m$; fragments move in opposite directions.
- Alpha decay of a nucleus at rest: $K_\alpha=Q\frac{A-4}{A}$.

## Method templates
- **Hydrogen-like ion quantity**: write the $Z$ and $n$ scaling ($r\propto n^2/Z$, $v\propto Z/n$, $E\propto Z^2/n^2$) and take ratios.
- **Photon emission chain**: total energy = sum of photon energies; $\Delta E=1240/\lambda$ in eV, then match $13.6Z^2(1-1/n^2)$.
- **Binding and separation energy**: compute $\Delta m$ in u to six decimals, multiply by 931.5 MeV.
- **Fission or fusion Q**: balance A and Z first to identify the missing particle, then use BE per nucleon or masses.
- **Recoil and fragment speeds**: momentum conservation plus $Q$ shared as kinetic energy ($\Delta Mc^2=\sum\frac12mv^2$).

## Common traps and misconceptions
- Energy levels are negative; "energy needed" questions take the magnitude.
- $n=2$ is the first excited state, not the second.
- Use $Z^2$ in $1/\lambda$ for He$^+$, Li$^{2+}$; forgetting it is the most common slip.
- In mass-defect sums with atomic masses, electron masses cancel only if you use hydrogen-atom mass for protons.
- Do not take 1 u = 931 MeV when the answer needs 931.5 (check options).
- Binding energy is energy released on forming the nucleus (or needed to break it); higher BE per nucleon = more stable.
- "Half-life" questions may appear even though radioactivity is not in the current NTA list.

## How JEE Main asks it
Bohr-model numerics dominate: wavelengths of a series line, ratio of lines, ionisation energy of He$^+$ or Li$^{2+}$, number of spectral lines, orbit radius or speed ratios, photons emitted in succession. Nuclear part: density ratio, mass defect and BE from given masses, fission energy from BE per nucleon, identifying emitted particles by balancing, fragment speeds from mass defect. Statement questions on the BE curve and on Rutherford's experiment.

## PYQ evidence
82 tagged (2019/2024/2025/2026): bohr-model 40, nucleus-binding 30, radioactivity 6, fission-fusion 6. Radioactivity by year: 2019 3, 2024 1 (a disintegration-momentum question), 2025 1 (decay constants, jee_main-20250123s1-q40), 2026 1 (alpha decay Q, jee_main-20260408s2-q44). So decay questions persisted after the 2024 syllabus cut.
- jee_main-20190409s1-q28: "Taking the wavelength of first Balmer line in hydrogen spectrum (n = 3 to n = 2) as 660 nm, the wavelength of the $2^{\mathrm{nd}}$ Balmer line (n = 4 to n = 2) will be:"
- jee_main-20190412s1-q28: "An excited He⁺ ion emits two photons in succession, with wavelengths 108.5 nm and 30.4 nm in making a transition to the ground state. The quantum number n, corresponding to its initial excited state is (for a photon of w..."
- jee_main-20240127s1-q30: "In a nuclear fission process, a high mass nuclide ($A \approx 236$) with binding energy 7.6 MeV /Nucleon dissociated into two middle mass nuclides ($A \approx 118$), having binding energy of 8.6 MeV /Nucleon. The energy..."
- jee_main-20240127s2-q18: "The atomic mass of $_{6}C^{12}$ is 12.000000 u and that of $_{6}C^{13}$ is 13.003354 u. The required energy to remove a neutron from $_{6}C^{13}$, if mass of neutron is 1.008665 u, will be:"
- jee_main-20240408s2-q18: "In a hypothetical fission reaction $_{92}X^{236} \rightarrow _{56}Y^{141} + _{36}Z^{92} + 3R$ The identity of emitted particles (R) is :"

## Figures worth drawing
- Hydrogen energy-level diagram (n = 1 to 5, $\infty$) with Lyman, Balmer and Paschen arrows.
- Binding energy per nucleon vs mass number, peak near Fe-56, fission and fusion arrows.
- Alpha scattering geometry: impact parameter b, scattering angle $\theta$, closest approach $r_0$.

## Needs verification
- Whether to include the decay-law box at all: the NTA list (per mirror) has no radioactivity, but 2025 and 2026 papers asked decay questions. Owner's call; marked "beyond the list" if kept.
- Nuclear density value $2.3\times10^{17}$ kg/m$^3$ depends on $R_0$ (1.1 to 1.2 fm); print as "about $10^{17}$".
- NTA wording after "hydrogen spectrum" was recalled.
