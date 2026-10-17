# Atoms and Nuclei: JEE Main concept research

Chapter id: `atoms-nuclei`. Built from the existing notes file plus a light web check. Coaching notes agree on the core formulas; the NTA list was not re-confirmed here. Items marked (verify) are from memory or from a single source that looked wrong on one point.

## 1 Concept map (teaching order)

1. **Alpha scattering and Rutherford's nuclear model.** Most alpha particles pass a thin foil almost undeflected; a few bounce back. This shows the atom has a tiny, dense, positive centre. Scattering depends on impact parameter, and head-on hits give the largest deflection.
2. **Distance of closest approach and impact parameter.** Energy conservation between the alpha particle's kinetic energy and the Coulomb energy gives the closest approach. Impact parameter links the deflection angle to how far the incoming line misses the nucleus.
3. **Bohr postulates for hydrogen-like ions.** Electrons sit in orbits where angular momentum is quantised, and they emit or absorb a photon only when they jump between orbits. The model applies to one-electron species only (H, He$^+$, Li$^{2+}$).
4. **Orbit radius, speed and energy.** Radius grows as $n^2$, speed falls as $1/n$, and energy is negative and rises towards zero as $n$ grows. The factor $Z$ enters each formula in a fixed way.
5. **Spectral series.** Transitions to a fixed lower level form a series: Lyman (UV), Balmer (visible), Paschen, Brackett, Pfund (infrared). The series limit is the shortest wavelength; the first line is the longest.
6. **Counting lines and photons.** One atom dropping from level $n$ can emit up to $n(n-1)/2$ lines across all paths. Photons in a cascade have energies that add up to the total drop in energy.
7. **Ionisation and excitation.** Ionisation takes an electron from its level to $n=\infty$. Excitation moves it to a higher bound level. Both are energy differences from the level energy.
8. **Nucleus: composition and size.** The nucleus has $Z$ protons and $A-Z$ neutrons. Its radius scales as $A^{1/3}$, so its volume scales as $A$.
9. **Nuclear density.** Density is roughly the same for every nucleus, because radius and volume scale together with mass.
10. **Atomic and nuclear masses, mass defect.** The total mass of a nucleus is less than the sum of its separate nucleons. The missing mass is the mass defect, and it appears as binding energy.
11. **Binding energy and BE per nucleon.** Binding energy is $\Delta m\,c^2$. BE per nucleon rises fast for light nuclei, peaks near mass 56 to 62, and falls slowly for heavy nuclei. The peak is why both fusion of light nuclei and fission of heavy nuclei release energy.
12. **Q value and separation energy.** For any nuclear reaction, $Q$ is the mass lost times $c^2$. A positive Q means energy is released. Separation energy is the energy to remove one nucleon.
13. **Fission.** A heavy nucleus splits into two medium nuclei and releases energy because the products have higher BE per nucleon.
14. **Fusion.** Light nuclei join into a heavier nucleus and release energy in the same way.
15. **Radioactivity types.** Alpha lowers $A$ by 4 and $Z$ by 2; beta-minus raises $Z$ by 1 with $A$ unchanged; beta-plus lowers $Z$ by 1; gamma changes neither. (Whether the NTA list covers this is unclear; see section 5.)
16. **Decay law, half-life, mean life, activity.** The count of undecayed nuclei falls exponentially. Half-life and mean life are both set by the decay constant. Activity is the rate of decay.

## 2 Formulas and key results

Symbols: $m$ mass, $v$ speed, $r$ radius, $K$ kinetic energy, $E$ total energy, $Z$ atomic number, $A$ mass number, $\varepsilon_0$ permittivity of free space, $h$ Planck constant, $c$ speed of light.

**Rutherford (alpha particle of charge $2e$ on nucleus of charge $Ze$)**

- Head-on closest approach: $r_0=\dfrac{1}{4\pi\varepsilon_0}\dfrac{2Ze^2}{K}$, with $K$ the alpha's initial kinetic energy. Valid for a head-on hit ($b=0$).
- Impact parameter: $b=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Ze^2}{K}\cot\dfrac{\theta}{2}$, with $\theta$ the scattering angle. Small $b$ gives large $\theta$; $b=0$ gives $\theta=180^\circ$.

**Bohr model (hydrogen-like ion, nuclear charge $Ze$, one electron)**

- Quantisation: $mvr=\dfrac{nh}{2\pi}$.
- Radius: $r_n=\dfrac{n^2 a_0}{Z}$, with $a_0=0.529$ Å.
- Speed: $v_n=\dfrac{Z}{n}\,v_0$, with $v_0=\dfrac{e^2}{4\pi\varepsilon_0\hbar}\approx 2.19\times10^6$ m/s (= $c/137$).
- Energy: $E_n=-13.6\,\dfrac{Z^2}{n^2}$ eV. Kinetic energy is $-E_n$; potential energy is $2E_n$.
- Frequency of revolution: $f_n\propto \dfrac{Z^3}{n^3}$.
- Transition (wavelength): $\dfrac{1}{\lambda}=R\,Z^2\left(\dfrac{1}{n_1^2}-\dfrac{1}{n_2^2}\right)$, $R=1.097\times10^7\ \text{m}^{-1}$, $n_2>n_1$.
- Photon energy: $\Delta E=13.6\,Z^2\left(\dfrac{1}{n_1^2}-\dfrac{1}{n_2^2}\right)$ eV, and $\lambda(\text{nm})=\dfrac{1240}{\Delta E(\text{eV})}$.
- Series limit: $n_2\to\infty$ gives the shortest wavelength of the series. The first line uses $n_2=n_1+1$.
- Lines from level $n$ (all paths): $\dfrac{n(n-1)}{2}$.
- Ionisation energy from level $n$: $13.6\,\dfrac{Z^2}{n^2}$ eV.

**Nucleus**

- Radius: $R=R_0A^{1/3}$, $R_0\approx1.2$ fm $=1.2\times10^{-15}$ m.
- Density: $\rho=\dfrac{m_{\text{nucleon}}}{\tfrac{4}{3}\pi R_0^3}\approx 2.3\times10^{17}$ kg/m$^3$, independent of $A$ (value depends on $R_0$, verify).
- Mass defect (nucleus): $\Delta m=Zm_p+(A-Z)m_n-M_{\text{nucleus}}$.
- Mass defect (atomic masses): $\Delta m=Z\,m_H+(A-Z)\,m_n-M_{\text{atom}}$. Hydrogen-atom mass replaces $m_p$, since electron masses cancel.
- Binding energy: $BE=\Delta m\,c^2$, with $1\ \text{u}=931.5$ MeV/$c^2$.
- BE per nucleon: $\dfrac{BE}{A}$. Total BE of $A$ nucleons is $A\cdot\dfrac{BE}{A}$.
- Neutron separation energy: $S_n=\left[M(A-1)+m_n-M(A)\right]c^2$.
- Q value of any reaction: $Q=\left(\sum m_{\text{initial}}-\sum m_{\text{final}}\right)c^2=\sum BE_{\text{final}}-\sum BE_{\text{initial}}$.
- Fission or fusion from per-nucleon values: $Q=\sum A_iB_i(\text{products})-AB(\text{parent})$.

**Two-body decay at rest**

- Momentum is shared equally and oppositely: $p_1=p_2$.
- Kinetic energies in the non-relativistic limit: $K_1/K_2=m_2/m_1$, so the lighter fragment takes more kinetic energy.
- Alpha decay of a parent at rest: $K_\alpha\approx Q\dfrac{A-4}{A}$ (non-relativistic approximation).

**Radioactivity**

- Decay law: $N=N_0e^{-\lambda t}$.
- Half-life: $T_{1/2}=\dfrac{\ln2}{\lambda}\approx\dfrac{0.693}{\lambda}$.
- Mean life: $\tau=\dfrac{1}{\lambda}$, so $T_{1/2}=0.693\,\tau$.
- Activity: $\mathcal{A}=\lambda N$, SI unit becquerel (1 Bq = 1 decay/s). 1 Ci $=3.7\times10^{10}$ Bq.
- After $n$ half-lives: $N=N_0\,2^{-n}$, with $n=t/T_{1/2}$.
- Two samples: $\dfrac{N_A}{N_B}=e^{-(\lambda_A-\lambda_B)t}$ when both start with $N_0$.

Limiting cases: $t\ll T_{1/2}$ gives almost no change in $N$; $t\to\infty$ gives $N\to0$.

## 3 Shortcuts and tricks used in JEE Main

- **Scale from hydrogen.** For any one-electron ion, write $r\propto n^2/Z$, $v\propto Z/n$, $E\propto Z^2/n^2$ and take ratios. This removes all constants.
- **Series limit by $Z^2$.** Any series limit for a $Z$ ion equals the hydrogen value divided by $Z^2$ (for example, Lyman limit 91.2 nm for H, so about 22.8 nm for He$^+$).
- **Balmer line ratio without $R$.** $\dfrac{\lambda_{4\to2}}{\lambda_{3\to2}}=\dfrac{5/36}{3/16}=\dfrac{20}{27}$. The same trick works for any two lines of the same series.
- **Equivalent transitions.** Match by $1/n_1^2-1/n_2^2$ scaled by $Z^2$: He$^+$ $4\to2$ has the same wavelength as hydrogen $2\to1$ (both are $3R/4$ in $1/\lambda$ units, so they match). Check each candidate with the $1/\lambda$ formula rather than trusting a rule of thumb.
- **First line of Lyman for He$^+$.** $\dfrac{1}{\lambda}=3R$, so $\lambda\approx30.4$ nm. Memorise the 1240 eV nm shortcut and do not switch to Å.
- **Half-life counting.** Count half-lives $n=t/T$, then the fraction is $2^{-n}$. Use $e^{-\lambda t}$ only when no half-life is given.
- **Mean life to half-life.** Multiply by 0.693 or divide by 1.443 (verify exact rounding the question wants).
- **BE per nucleon to Q.** Multiply each per-nucleon value by its mass number, then subtract parent from products. Avoid computing masses when per-nucleon energies are given.
- **Mass defect in u, convert once.** Sum in u to six decimals, then multiply by 931.5 at the end.
- **Two-body split.** Use $K_1=Q\dfrac{m_2}{m_1+m_2}$ for a parent at rest; this avoids a quadratic.
- **Decay type from $A$ and $Z$.** Compute the change in $A$ and $Z$ first; then match alpha, beta or gamma.

## 4 Common mistakes

- **Forgetting $Z^2$ in $1/\lambda$.** This is the most common slip for He$^+$ and Li$^{2+}$.
- **Using $n/Z$ for radius.** Radius is $n^2/Z$. Speed is $Z/n$, not $Z/n^2$.
- **Calling $n=2$ the second excited state.** $n=2$ is the first excited state of hydrogen.
- **Dropping the minus sign.** Energy levels are negative. For "energy needed" questions, take the magnitude; for "energy of the level", keep the sign.
- **Confusing ionisation with excitation.** Hydrogen excitation from $n=1$ to $n=2$ is 10.2 eV; ionisation from $n=1$ is 13.6 eV.
- **Counting photons versus lines.** $n(n-1)/2$ counts lines for all paths. A single cascade gives a set of photons whose number depends on the path.
- **Using $m_p$ with atomic masses.** For atomic-mass defects, use $m_H$; using $m_p$ with atomic masses leaves an error of about $0.00055$ u per proton (one electron mass).
- **Using 1 u = 931 MeV.** Use 931.5 MeV unless the options show otherwise.
- **Treating $\ln2$ as $e$.** Half-life uses $\ln2$; mean life uses $1$; do not write $e^{-1}$ for half-life.
- **Assuming a fixed $A$ after beta decay.** Beta decay changes $Z$ but not $A$; alpha changes $A$ by 4.
- **Misreading BE curve statements.** Higher BE per nucleon means more stable, not higher total binding energy.
- **Using wrong $Z$ for He$^+$.** He$^+$ has $Z=2$ (charge $+2e$, one electron), so $Z^2=4$.

## 5 How JEE Main frames questions

Ten or more concrete examples, each with a one-line method. Numbers checked by hand.

1. **Li$^{2+}$ transition $n=3\to1$.** Find the wavelength of the emitted photon. Answer: about 11.4 nm. Method: $\Delta E=13.6\cdot9\cdot(1-\tfrac19)=108.8$ eV, then $\lambda=1240/108.8$.
2. **Ionisation energy of He$^+$ in its ground state.** Answer: 54.4 eV. Method: $13.6\cdot Z^2$ with $Z=2$.
3. **He$^+$ $n=2$ level ionisation energy.** Answer: 13.6 eV. Method: $13.6\cdot4/4$.
4. **Ratio of radii of He$^+$ ($n=2$) to H ($n=1$).** Answer: 2. Method: $r\propto n^2/Z$ gives $(4/2)/(1/1)$.
5. **Ratio of electron speed in H ($n=1$) to He$^+$ ($n=2$).** Answer: 1:1. Method: $v\propto Z/n$ gives $1/1$ vs $2/2$.
6. **Series limit of Balmer series for H.** Answer: about 364.6 nm. Method: $\lambda=4/R$.
7. **Lines emitted by a hydrogen atom dropped from $n=4$ to ground (all paths).** Answer: 6. Method: $n(n-1)/2=4\cdot3/2$.
8. **Balmer line ratio, $\lambda_{4\to2}$ to $\lambda_{3\to2}$, given $\lambda_{3\to2}=660$ nm.** Answer: about 489 nm. Method: $660\cdot20/27$.
9. **Binding energy of $^4$He (atomic masses: $^4$He 4.002603 u, $^1$H 1.007825 u, neutron 1.008665 u).** Answer: about 28.3 MeV (about 7.07 MeV per nucleon). Method: $\Delta m=2(1.007825)+2(1.008665)-4.002603=0.030377$ u, times 931.5.
10. **Fission: nucleus of $A=220$, BE per nucleon 5.6 MeV splits into two fragments of $A=105$ and $A=115$, each at 6.4 MeV per nucleon.** Answer: 176 MeV. Method: $220(6.4)-220(5.6)=1408-1232$. (Competishun-style problem; its option list included 176.)
11. **Fusion of two deuterons (BE 1.1 MeV each) into one helium nucleus (BE 7 MeV).** Answer: about 23.6 MeV. Method: $4(7)-4(1.1)$ (the four nucleons are counted for each side).
12. **Alpha particle, 5 MeV, head-on on gold ($Z=79$).** Answer: about $45$ fm. Method: $r_0=\dfrac{2Ze^2}{4\pi\varepsilon_0K}$, with $ke^2\approx1.44$ MeV fm, so $r_0=2\cdot79\cdot1.44/5$.
13. **Half-life 10 h: fraction left after 30 h.** Answer: $1/8$. Method: $n=3$, $2^{-3}$.
14. **Half-life 2 h: time for 75% decay.** Answer: 4 h. Method: 75% decayed means two half-lives.
15. **Mean life 10 h: half-life.** Answer: about 6.93 h. Method: $T=0.693\tau$.
16. **Alpha decay of $^{238}$U with $Q=4.27$ MeV, parent at rest.** Answer: alpha kinetic energy about 4.20 MeV. Method: $K_\alpha=Q(A-4)/A=4.27\cdot234/238$.
17. **Radiocarbon: sample with activity 25% of living wood, half-life 5730 y.** Answer: 11,460 years. Method: $n=2$ half-lives, $2\cdot5730$.

Frequent frames (from the existing notes and the search results): Bohr numerics (series lines, ratios, ionisation of He$^+$), mass defect and BE from given masses, Q value from per-nucleon BE, identifying emitted particles by balancing $A$ and $Z$, decay constant ratios, and statement questions on the BE curve.

Do not copy solved answers from the sources below into the sheet; these examples are re-derived.

## 6 Constants and values often needed

- $a_0=0.529$ Å $=5.29\times10^{-11}$ m.
- $R=1.097\times10^{7}\ \text{m}^{-1}$ (Rydberg).
- $hc\approx1240$ eV nm (so $\lambda(\text{nm})=1240/E(\text{eV})$).
- Hydrogen ground energy $13.6$ eV; He$^+$ ground $54.4$ eV.
- $v_0\approx2.19\times10^6$ m/s (= $c/137$).
- $1\ \text{u}=931.5$ MeV/$c^2$.
- $m_p=1.007276$ u; $m_n=1.008665$ u; $m_H=1.007825$ u; $m_e=0.000549$ u.
- $R_0\approx1.2$ fm.
- $ke^2\approx1.44$ MeV fm, so $\dfrac{e^2}{4\pi\varepsilon_0}\approx1.44$ MeV fm.
- $\ln2\approx0.693$.
- 1 Ci $=3.7\times10^{10}$ Bq.
- BE per nucleon peak about 8.8 MeV near $A\approx56$–62 (verify exact peak nuclide wanted).
- Fission of $^{235}$U releases about 200 MeV; D–T fusion releases about 17.6 MeV (verify if asked).

## Doubtful items (verify)

- Whether the NTA list still includes radioactivity. The notes say it is not listed; 2025 and 2026 papers asked decay questions per the existing notes.
- Nuclear density value depends on $R_0$ (1.1 to 1.2 fm).
- The BE-per-nucleon peak is quoted as Fe-56 by many sources; Ni-62 has slightly higher BE per nucleon (verify).
- Shortest-wavelength shortcut ($\times1/Z^2$) and the "equivalent transitions" trick in section 3 are standard but were not checked against a textbook.
- One search source (getmarks) gave a final answer that did not match its own intermediate ratio; do not reuse it.
- One PYQ-practice page listed $^4$He BE as 6.82 MeV per nucleon (total 27.27 MeV); correct value is about 7.07 MeV per nucleon (about 28.3 MeV). Use the correct value.
- One page wrote the deuterium–tritium fusion with the wrong isotope symbol; the reaction is $^2_1$H + $^3_1$H $\to$ $^4_2$He + $^1_0$n.

## Source URLs

- https://vedantu.com/jee-main/physics-atoms-and-nuclei-revision-notes
- https://www.vedantu.com/iit-jee/jee-main-atoms-and-nuclei-revision-notes
- https://learn.careers360.com/physics/atoms-and-nuclei-chapter
- https://allen.in/jee/physics/class-12-chapter-13-nuclei
- https://allen.in/jee/physics/class-12-chapter-12-atoms
- https://sathee.iitk.ac.in/pyqs/jee/chapterwise/physics/optics-modern-physics/atoms-nuclei
- https://cracku.in/atoms-and-nuclei-jee-notes
- https://crackneetphysics.substack.com/p/mastering-the-atomic-nucleus-rutherford
- https://www.aakash.ac.in/important-concepts/physics/rutherford-model
- https://hyperphysics.gsu.edu/hbase/nuclear/rutsca2.html
- https://learn.careers360.com/engineering/question-nucleus-is-having-mass-number-220-and-its-binding-energy-per-nucleon-is-img-altmathrm56-math
- https://competishun.com/nucleus-a-is-having-mass-number-220-and-its-binding-energy-per-nucleon-is-5-6-mev-it-splits-in-two-fragments-b-and-c-of-mass-numbers-105-and-115-the-binding-energy-of-nucleons-in-b-and-c-is-6-4-mev-pe/
- https://www.careers360.com/physics/law-of-radioactivity-decay-topic-pge
- https://ftp.vedantu.com/jee-main/physics-law-of-radioactive-decay
- https://cracku.in/19-the-half-life-period-of-a-radioactive-element-x-is-x-nta-jee-main-1-sep-2021-shift-2-physics
- https://getmarks.app/questions/the-ratio-of-the-wavelengths-for-2-1-transition-in-l-i-2-he-and-h-is
- https://cracku.in/20-considering-the-bohr-model-of-hydrogen-like-atoms--x-nta-jee-main-2025-april-4-shift-1-physics
- https://competishun.com/considering-the-bohr-model-of-hydrogen-like-atoms-the-ratio-of-the-radius-of-5th-orbit-of-the-electron/
- https://www.canvasclasses.in/the-crucible/q/33f855d3-f28e-4709-b568-a039d408fcab
- https://www.canvasclasses.in/jee-main-pyqs/chemistry/structure-of-atom/which-transition-in-the-hydrogen-spectrum-would-have-the-same-wavelength-as-the-atom-063
- https://edu-physics.com/pyqs/nuclei/
