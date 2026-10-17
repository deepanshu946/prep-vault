---
chapter: structure-of-atom
name: Atomic Structure
nta_topics: ["Atomic Structure: nature of electromagnetic radiation, photoelectric effect; spectrum of the hydrogen atom; Bohr model of hydrogen atom, its postulates, derivation of energy and radius relations, limitations; dual nature of matter, de Broglie's relationship; Heisenberg uncertainty principle; elementary quantum mechanical model, significance of psi and psi^2; quantum numbers; shapes of s, p and d orbitals, electron spin and spin quantum number; rules for filling electrons (Aufbau, Pauli exclusion, Hund's rule); electronic configuration, extra stability of half-filled and completely filled orbitals (Careers360 summary; only 'shapes of s, p and d - orbitals, electron spin and spin quantum number' confirmed verbatim; rest verify)"]
ncert: ["XI: Structure of Atom"]
reference_books: ["P. Bahadur, Numerical Chemistry: Atomic Structure", "O.P. Tandon, Physical Chemistry: Atomic Structure"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- dual-nature-uncertainty: EM radiation, photon energy, photoelectric effect, de Broglie wavelength, Heisenberg principle.
- bohr-spectra: Bohr model for H-like species (radius, velocity, energy), hydrogen spectral series, number of lines, ionisation energy.
- quantum-numbers: n, l, m_l, m_s; allowed sets; nodes; orbital shapes; energy order (n + l).
- electronic-configuration: Aufbau, Pauli, Hund; exceptions; unpaired electrons and magnetic moment.

## Must-know formulas
### Radiation and dual nature
**Photon energy**: $E=h\nu=\dfrac{hc}{\lambda}$: $h=6.626\times10^{-34}$ J s, $c=3\times10^8$ m s$^{-1}$.
**Handy constant**: $E(\text{eV})=\dfrac{1240}{\lambda(\text{nm})}$.
**Energy of N photons**: $E=N\dfrac{hc}{\lambda}$; per mole multiply by $N_A$.
**Photoelectric equation**: $h\nu=\phi+KE_{max}$, $\phi=h\nu_0$; $KE_{max}=eV_0$ (stopping potential).
**de Broglie**: $\lambda=\dfrac{h}{mv}=\dfrac{h}{p}=\dfrac{h}{\sqrt{2m\,KE}}$.
**Electron through potential V**: $\lambda=\dfrac{h}{\sqrt{2meV}}\approx\dfrac{12.27}{\sqrt{V}}$ Å.
**Heisenberg**: $\Delta x\cdot\Delta p\ge\dfrac{h}{4\pi}$, equivalently $\Delta x\cdot\Delta v\ge\dfrac{h}{4\pi m}$.
### Bohr model (H-like species, nuclear charge Z)
**Angular momentum**: $mvr=\dfrac{nh}{2\pi}$; equivalently $2\pi r_n=n\lambda$.
**Radius**: $r_n=0.529\dfrac{n^2}{Z}$ Å $=52.9\dfrac{n^2}{Z}$ pm.
**Velocity**: $v_n=2.18\times10^6\dfrac{Z}{n}$ m s$^{-1}$.
**Energy**: $E_n=-13.6\dfrac{Z^2}{n^2}$ eV $=-2.18\times10^{-18}\dfrac{Z^2}{n^2}$ J per atom $=-1312\dfrac{Z^2}{n^2}$ kJ mol$^{-1}$.
**Energy relations**: $KE=-E_n$, $PE=2E_n$, $KE:PE:E=1:-2:-1$.
**Rydberg formula**: $\bar\nu=\dfrac1\lambda=R_HZ^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$, $R_H=1.097\times10^7$ m$^{-1}$ $=109677$ cm$^{-1}$.
**Transition energy**: $\Delta E=2.18\times10^{-18}Z^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$ J.
**Number of spectral lines** (from level n to ground): $\dfrac{n(n-1)}{2}$; between $n_2$ and $n_1$: $\dfrac{(n_2-n_1)(n_2-n_1+1)}{2}$.
**Ionisation energy of H-like**: $IE=13.6Z^2$ eV (from ground state).
### Quantum numbers
**Allowed values**: $n=1,2,\dots$; $l=0\dots n-1$; $m_l=-l\dots+l$; $m_s=\pm\tfrac12$.
**Counts**: orbitals in shell $n^2$; electrons in shell $2n^2$; orbitals in subshell $2l+1$; electrons in subshell $2(2l+1)$.
**Nodes**: radial $=n-l-1$, angular $=l$, total $=n-1$.
**Orbital angular momentum**: $L=\sqrt{l(l+1)}\,\dfrac{h}{2\pi}$.
**Spin-only magnetic moment**: $\mu=\sqrt{n(n+2)}$ BM, n = unpaired electrons.

## Facts, trends and reactions
**Hydrogen spectral series**
| Series | n1 (lower) | n2 | Region |
|---|---|---|---|
| Lyman | 1 | 2, 3, ... | UV |
| Balmer | 2 | 3, 4, ... | Visible |
| Paschen | 3 | 4, 5, ... | IR |
| Brackett | 4 | 5, 6, ... | IR |
| Pfund | 5 | 6, 7, ... | IR |

**Energy-order rules (multi-electron atoms)**: lower (n + l) fills first; equal (n + l): lower n first. Order: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p. In H (one electron) energy depends on n only (3s = 3p = 3d).

**Configuration exceptions (memorise)**
| Element | Expected | Actual |
|---|---|---|
| Cr (24) | 3d4 4s2 | 3d5 4s1 |
| Cu (29) | 3d9 4s2 | 3d10 4s1 |
| Nb (41) | 4d3 5s2 | 4d4 5s1 |
| Mo (42) | 4d4 5s2 | 4d5 5s1 |
| Ru (44) | 4d6 5s2 | 4d7 5s1 |
| Rh (45) | 4d7 5s2 | 4d8 5s1 |
| Pd (46) | 4d8 5s2 | 4d10 5s0 |
| Ag (47) | 4d9 5s2 | 4d10 5s1 |
| Pt (78) | 5d8 6s2 | 5d9 6s1 |
| Au (79) | 5d9 6s2 | 5d10 6s1 |

- Rules: Aufbau (fill lowest energy first), Pauli (no two electrons with all four quantum numbers equal; max 2 per orbital, opposite spins), Hund (singly occupy degenerate orbitals with parallel spins before pairing).
- Half-filled and filled subshells are extra stable (exchange energy + symmetry).
- Ions of d-block lose ns electrons before (n-1)d: Fe2+ is [Ar]3d6, not 3d4 4s2.
- Orbital shapes: s spherical; p dumbbell (nodal plane through nucleus); d cloverleaf, d_z2 two lobes + torus. d_xy lobes between axes; d_x2-y2 lobes on axes.
- Photoelectric effect: number of electrons depends on intensity; KE_max depends on frequency only; no emission below threshold frequency whatever the intensity.

## Standard results and shortcuts
- $r\propto n^2/Z$, $v\propto Z/n$, $E\propto Z^2/n^2$; time period $\propto n^3/Z^2$; frequency of revolution $\propto Z^2/n^3$.
- Species with same radius: equal $n^2/Z$ (H n=1 and Be3+ n=2).
- Balmer line of He+ for $n_2\to n_1$ equals H line for $n_2/2\to n_1/2$ (Z^2 = 4).
- Longest wavelength in a series: transition from $n_1+1$; shortest (series limit): from $\infty$.
- de Broglie wavelength of electron in n-th Bohr orbit: $\lambda=\dfrac{2\pi r_n}{n}$ (n = 2 in H: $\lambda=2\pi a_0$, asked in jee_main-20250129s1-q62).
- Unpaired electrons: Cr 6, Mn 5, Fe 4, Fe3+ 5, Cu2+ 1.

## Method templates
1. **Identify H-like species and state**: use $r=52.9\,n^2/Z$ pm and an energy/velocity clue; solve for integer n, Z.
2. **Spectral line problems**: write Rydberg with Z^2; for "same wavelength as H" match $Z^2(1/n_1^2-1/n_2^2)$.
3. **Photoelectric ratios**: write $KE=E-\phi$ for each metal, divide; solve for φ.
4. **Quantum number validity / energy order**: check l < n and |m| <= l; rank by (n + l), tie by n.
5. **Count electrons with a property** (e.g. m_l = 0, l = 1): write the configuration, tally orbital by orbital.
6. **Uncertainty**: put Δx, find Δv = h/(4π m Δx), keep SI units (kg, m).

## Common traps and misconceptions
- Energy per atom vs per mole (×N_A); erg vs J ($1\text{ erg}=10^{-7}$ J; $R_H=2.18\times10^{-11}$ erg = $2.18\times10^{-18}$ J).
- A transition between degenerate orbitals (2p_x to 2p_y) gives no spectral line.
- $He^-$, $H^-$ are not hydrogen-like; Bohr formulas apply only to one-electron species.
- 4s fills before 3d but empties first on ionisation.
- Spin quantum number is not derived from Schrödinger equation solutions (n, l, m are); spin multiplicity $2S+1$.
- Uncertainty uses $h/4\pi$, not $h/2\pi$, in the NCERT form.

## How JEE Main asks it
Numerical value: energy to excite 1 to 2 per mole, velocity in Bohr orbit, wavelength ratio, sum of d-electrons in two exception elements (Nb + Ru = 11). MCQ: identify species from Bohr radius, sets of quantum numbers, energy order of (n, l) sets, statement pairs on degenerate orbitals, de Broglie plots (λ vs p hyperbola), photoelectric graphs.

## PYQ evidence
74 tagged: bohr-spectra 30, quantum-numbers 23, electronic-configuration 11, dual-nature-uncertainty 10 (a photoelectric and an ionisation-enthalpy question are mis-tagged as bohr-spectra).
- jee_main-20260406s2-q52: "The Bohr radius of a hydrogen like species is 70.53 pm. The species and the stationary state (n) are respectively (Given : Hydrogen atom Bohr radius is 52.9 pm)" (n^2/Z = 4/3: Li2+, n = 2)
- jee_main-20240131s2-q32: "The four quantum numbers for the electron in the outer most orbital of potassium (atomic no. 19) are"
- jee_main-20250122s2-q74: "Niobium (Nb) and ruthenium (Ru) have \"x\" and \"y\" number of electrons in their respective 4 d orbitals. The value of $x + y$ is ___." (answer 11)
- jee_main-20250122s2-q62: "Statement (I): A spectral line will be observed for a $2p_{x} \rightarrow 2p_{y}$ transition. Statement (II): $2P_{x}$ and $2p_{y}$ are degenerate orbitals."
- jee_main-20260122s1-q54: "The energy required by electrons, present in the first Bohr orbit of hydrogen atom to be excited to second Bohr orbit is ___ J mol$^{-1}$. Given: $R_H = 2.18 \times 10^{-11}$ ergs." (2.18e-18 × 3/4 × 6.022e23 ≈ 9.84 × 10^5)

## Figures worth drawing
- Energy-level ladder for H with Lyman/Balmer/Paschen arrows.
- Aufbau diagonal (n + l) diagram.
- Shapes: s, three p, five d orbitals with nodal planes.
- Radial probability curves for 1s, 2s, 2p, 3s showing radial nodes.

## Needs verification
- Whether NTA still lists "derivation of the relations for energy of the electron and radii" and "significance of psi and psi^2" word for word (recalled).
- Exceptions table beyond Cr, Cu (Nb, Ru, Rh, Pd, Pt, Au) is standard data; JEE has asked Nb + Ru. Keep but rarely needed beyond those.
