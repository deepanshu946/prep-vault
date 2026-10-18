# Structure of the Atom: JEE Main concept checklist

Chapter id: `structure-of-atom`. Built from the existing brief (`structure-of-atom.md`) and standard NCERT Class XI chemistry content, re-derived by hand. The NTA list is the 2026 reduced list quoted in the brief (Careers360 summary, only partly confirmed). Items marked (verify) need a check against the current NTA list, NCERT, or a textbook before they go on the sheet.

Constants used throughout: $h=6.626\times10^{-34}$ J s, $c=3.0\times10^8$ m s$^{-1}$, $N_A=6.022\times10^{23}$ mol$^{-1}$, $m_e=9.109\times10^{-31}$ kg, $e=1.602\times10^{-19}$ C, $1$ eV $=1.602\times10^{-19}$ J, $hc\approx1240$ eV nm $=12400$ eV Å.

## 1 Concept map (teaching order)

1. **Wave nature of light.** Light is an electromagnetic wave with wavelength $\lambda$, frequency $\nu$ and speed $c=\lambda\nu$.
2. **Electromagnetic spectrum and units.** Relative order of $\gamma$, X, UV, visible, IR, microwave, radio; $\lambda$ in m, nm, Å, pm; wavenumber $\bar\nu=1/\lambda$ in cm$^{-1}$ or m$^{-1}$.
3. **Black body radiation and Planck's quantum hypothesis.** Energy is emitted or absorbed in whole units $E=nh\nu$ (verify whether black-body radiation is in the reduced list).
4. **Photon.** Energy $E=h\nu$; momentum $p=h/\lambda$; photon has no rest mass.
5. **Photoelectric effect.** Emission only above threshold frequency $\nu_0$; $KE_{max}$ depends on frequency, not intensity; emission is instantaneous.
6. **Einstein's photoelectric equation.** $h\nu=\phi_0+KE_{max}$; work function $\phi_0=h\nu_0$; stopping potential $eV_0=KE_{max}$.
7. **Dual nature of matter.** de Broglie: $\lambda=h/mv$; applies to electrons and other particles; visible only for very small $m$ and $v$.
8. **Hydrogen emission spectrum.** Line spectrum (not continuous); spectral series named by lower level (Lyman, Balmer, Paschen, Brackett, Pfund).
9. **Rutherford model (background).** Nucleus is small, dense and positive; electrons move around it; why it fails (electrons would radiate and fall in).
10. **Bohr postulates.** Stationary orbits with quantised angular momentum $mvr=nh/2\pi$; no radiation in a stationary orbit; $\Delta E=h\nu$ on a jump.
11. **Bohr results for H-like ions.** Radius, speed, energy, KE and PE; all scale with $Z$.
12. **Rydberg formula and series limits.** $\bar\nu=RZ^2(1/n_1^2-1/n_2^2)$; series limit and first line of each series.
13. **Ionisation and excitation.** Ionisation energy from $n=1$; energy to excite between levels; ionisation from an excited state.
14. **Limitations of Bohr model.** Works only for one-electron species; fails for fine structure, Zeeman and Stark effect; ignores wave nature and the uncertainty principle (verify depth needed).
15. **Heisenberg uncertainty principle.** $\Delta x\,\Delta p\ge h/4\pi$; electrons cannot have both exact position and momentum; replaces fixed orbits.
16. **Quantum mechanical model.** Wave function $\psi$ from the Schrödinger equation; $|\psi|^2$ is the probability density; orbital = region with a given $\psi$ (not a path).
17. **Quantum numbers.** $n$ (shell), $l$ (subshell/shape), $m_l$ (orientation), $m_s$ (spin); allowed values and counts.
18. **Orbital shapes and nodes.** s spherical; p dumbbell; d cloverleaf; radial and angular nodes.
19. **Electron spin.** Spin quantum number $s=1/2$ (fixed for electron), $m_s=\pm1/2$; spin is not derived from the Schrödinger equation.
20. **Energy order of orbitals.** $(n+l)$ rule; $n$ breaks ties; in H only $n$ matters.
21. **Electronic configuration rules.** Aufbau, Pauli exclusion principle, Hund's rule.
22. **Exceptions and extra stability.** Half-filled and fully filled subshells; Cr, Cu and the 4d and 5d exceptions.
23. **Configuration of ions.** Outer $ns$ electrons leave first for transition metals.
24. **Unpaired electrons and spin-only magnetic moment.** $\mu=\sqrt{n(n+2)}$ BM.

## 2 Formulas with conditions and units

**Electromagnetic radiation and photons**

- $c=\lambda\nu$. Units: $\lambda$ m, $\nu$ s$^{-1}$ (Hz), $c$ m s$^{-1}$.
- $E=h\nu=\dfrac{hc}{\lambda}$. Energy per photon in J. Per mole: $E_m=N_A\dfrac{hc}{\lambda}$.
- Shortcut: $E\,(\text{eV})=\dfrac{1240}{\lambda\,(\text{nm})}$; $E_m\,(\text{kJ mol}^{-1})=\dfrac{1.196\times10^{5}}{\lambda\,(\text{nm})}$.
- $p=\dfrac{h}{\lambda}$ for a photon (momentum in kg m s$^{-1}$).
- Energy of $N$ photons: $E=N\dfrac{hc}{\lambda}$.

**Photoelectric effect** (valid when $\nu\ge\nu_0$)

- $h\nu=\phi_0+\tfrac12 mv_{max}^2=\phi_0+KE_{max}$.
- Threshold: $\phi_0=h\nu_0=\dfrac{hc}{\lambda_0}$. Units: $\phi_0$ in J or eV.
- Stopping potential (volts): $eV_0=KE_{max}$, so $V_0=\dfrac{h}{e}(\nu-\nu_0)$. A plot of $V_0$ against $\nu$ is a straight line with slope $h/e$ (independent of metal).
- Work function in eV: $\phi_0\,(\text{eV})=\dfrac{1240}{\lambda_0\,(\text{nm})}$.

**de Broglie wavelength** (valid for any particle, non-relativistic speeds)

- $\lambda=\dfrac{h}{mv}=\dfrac{h}{p}=\dfrac{h}{\sqrt{2m\,KE}}$. Units: $h$ J s, $m$ kg, $\lambda$ m.
- Electron accelerated through potential $V$ (volts): $\lambda=\dfrac{h}{\sqrt{2meV}}\approx\dfrac{12.27}{\sqrt V}$ Å (verify rounding the question uses; $12.26$ also appears).
- Electron in $n$th Bohr orbit: $2\pi r_n=n\lambda$, so $\lambda_n=\dfrac{2\pi r_n}{n}$.

**Heisenberg uncertainty principle**

- $\Delta x\,\Delta p\ge\dfrac{h}{4\pi}$, equivalently $\Delta x\,\Delta v\ge\dfrac{h}{4\pi m}$.
- Minimum velocity uncertainty for given confinement: $\Delta v_{min}=\dfrac{h}{4\pi m\Delta x}$. For $\Delta x=1$ Å: about $5.8\times10^5$ m s$^{-1}$.

**Bohr model** (one electron, nuclear charge $Ze$; $n=1,2,\dots$)

- Angular momentum: $mvr=\dfrac{nh}{2\pi}$ (units J s or kg m$^2$ s$^{-1}$).
- Radius: $r_n=\dfrac{n^2a_0}{Z}$, with $a_0=0.529$ Å $=52.9$ pm $=5.29\times10^{-11}$ m (Bohr radius of H, $n=1$).
- Speed: $v_n=\dfrac{Z}{n}\,v_0$, with $v_0=2.18\times10^6$ m s$^{-1}$ $=c/137$ (speed of electron in H, $n=1$).
- Energy: $E_n=-\dfrac{13.6\,Z^2}{n^2}$ eV $=-2.18\times10^{-18}\dfrac{Z^2}{n^2}$ J per atom $=-1312\dfrac{Z^2}{n^2}$ kJ mol$^{-1}$ (per mole form for the 1312 value).
- Kinetic energy $KE=-E_n=+13.6\,Z^2/n^2$ eV; potential energy $PE=2E_n$; $KE:PE:E=1:-2:-1$.
- Orbital frequency of revolution: $f=\dfrac{v}{2\pi r}\propto\dfrac{Z^2}{n^3}$; period $\propto\dfrac{n^3}{Z^2}$.
- Orbital current (electron charge $e$): $I=ef\propto Z^2/n^3$.
- Orbital magnetic moment of electron in $n$th orbit: $\mu_n=n\mu_B$, with $\mu_B=9.27\times10^{-24}$ J T$^{-1}$ (verify if asked).

**Spectra**

- Rydberg (wavenumber): $\bar\nu=\dfrac1\lambda=R_HZ^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$, $n_2>n_1$. $R_H=1.097\times10^7$ m$^{-1}$ $=1.097\times10^5$ cm$^{-1}$ (verify the 109677 cm$^{-1}$ form).
- Energy of transition: $\Delta E=13.6\,Z^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$ eV; $\Delta E=2.18\times10^{-18}Z^2(\ldots)$ J.
- Series limit (shortest $\lambda$): $n_2\to\infty$, so $\bar\nu=R_HZ^2/n_1^2$, $\lambda_{limit}=\dfrac{n_1^2}{R_HZ^2}$.
- Longest wavelength in a series: $n_2=n_1+1$.
- Number of lines from one excited atom to ground (all paths): $\dfrac{n(n-1)}{2}$. Number of lines between two levels $n_2$ and $n_1$ with all paths: $\dfrac{(n_2-n_1)(n_2-n_1+1)}{2}$.
- Ionisation energy from level $n$: $IE=13.6\,Z^2/n^2$ eV; from ground state of H: 13.6 eV $=1312$ kJ mol$^{-1}$.
- Excitation energy from level $n_1$ to $n_2$: same as $\Delta E$ above.

**Quantum numbers and orbitals**

- Allowed values: $n=1,2,3,\dots$; $l=0,1,\dots,n-1$; $m_l=-l,\dots,0,\dots,+l$; $m_s=\pm\tfrac12$.
- Orbitals in subshell: $2l+1$. Electrons in subshell: $2(2l+1)$.
- Orbitals in shell: $n^2$. Electrons in shell: $2n^2$.
- Subshell letter: $l=0,1,2,3\to s,p,d,f$. Electrons: s 2, p 6, d 10, f 14.
- Radial nodes: $n-l-1$. Angular nodes: $l$. Total nodes: $n-1$.
- Orbital angular momentum magnitude: $L=\sqrt{l(l+1)}\,\dfrac{h}{2\pi}$.
- Spin angular momentum magnitude: $S=\sqrt{s(s+1)}\,\dfrac{h}{2\pi}$ with $s=\tfrac12$, so $S=\dfrac{\sqrt3}{2}\dfrac{h}{2\pi}$.
- Probability of finding an electron in a shell of radius $r$: radial distribution $4\pi r^2R^2$ (units: per unit $r$).

**Magnetic moment** (spin-only)

- $\mu=\sqrt{n(n+2)}$ BM, $n$ = number of unpaired electrons. Units: Bohr magneton (BM). Values: $n=1$ 1.73; $n=2$ 2.83; $n=3$ 3.87; $n=4$ 4.90; $n=5$ 5.92; $n=6$ 6.93.

## 3 Facts, exceptions, trends and standard values

**Hydrogen series** (lower level $n_1$; region)

| Series | $n_1$ | Region | Series limit (approx.) |
|---|---|---|---|
| Lyman | 1 | UV | 91.2 nm |
| Balmer | 2 | visible (and near UV) | 364.6 nm |
| Paschen | 3 | IR | 820 nm |
| Brackett | 4 | IR | 1458 nm (verify) |
| Pfund | 5 | IR | 2279 nm (verify) |

- Balmer H$_\alpha$ ($3\to2$) about 656 nm (red); the first Balmer line is the longest of that series.
- Hydrogen $1\to2$ absorption: 121.6 nm (Lyman-$\alpha$), energy 10.2 eV.

**Standard values**

- $a_0=52.9$ pm; $R_H=1.097\times10^7$ m$^{-1}$; ground-state energy $-13.6$ eV; He$^+$ ground state $-54.4$ eV, IE $54.4$ eV.
- Speed of electron in H ground state $=2.18\times10^6$ m s$^{-1}$.
- $1$ eV per atom $=96.485$ kJ mol$^{-1}$.
- Ionisation energy of H: 1312 kJ mol$^{-1}$.

**Photoelectric effect facts**

- Number of photoelectrons (photocurrent) depends on intensity; $KE_{max}$ does not.
- Below threshold frequency: no emission at any intensity.
- Above threshold: emission is instantaneous (no time lag).
- $V_0$ depends on frequency and metal (work function), not intensity.
- Graph of $KE_{max}$ against $\nu$: straight line, slope $h$, intercept $-\phi_0$ on the energy axis, $\nu_0$ on the frequency axis.

**Quantum numbers and orbitals**

- Subshell energy order (multi-electron atoms): $(n+l)$ smaller first; equal $(n+l)$: smaller $n$ first. Order: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s, 5f, 6d, 7p.
- In H (and H-like ions), energy depends only on $n$: 3s = 3p = 3d.
- Orbitals of the same subshell are degenerate: $2p_x$, $2p_y$, $2p_z$ have equal energy. A transition between them gives no spectral line.
- Orbital shapes: s spherical (no angular node); p dumbbell with one nodal plane through the nucleus; d has two angular nodes (four lobes for $d_{xy}$, $d_{x^2-y^2}$ with lobes on axes; $d_{z^2}$ two lobes plus a torus); f has three angular nodes.
- $d_{xy}$ lobes lie between the axes; $d_{x^2-y^2}$ lobes lie along the axes.

**Configuration exceptions (memorise)**

| Element | Expected | Actual | Unpaired electrons (actual) |
|---|---|---|---|
| Cr (24) | $3d^4\,4s^2$ | $3d^5\,4s^1$ | 6 |
| Cu (29) | $3d^9\,4s^2$ | $3d^{10}\,4s^1$ | 1 |
| Nb (41) | $4d^3\,5s^2$ | $4d^4\,5s^1$ | 5 |
| Mo (42) | $4d^4\,5s^2$ | $4d^5\,5s^1$ | 6 |
| Ru (44) | $4d^6\,5s^2$ | $4d^7\,5s^1$ | 4 |
| Rh (45) | $4d^7\,5s^2$ | $4d^8\,5s^1$ | 3 |
| Pd (46) | $4d^8\,5s^2$ | $4d^{10}\,5s^0$ | 0 |
| Ag (47) | $4d^9\,5s^2$ | $4d^{10}\,5s^1$ | 1 |
| Pt (78) | $5d^8\,6s^2$ | $5d^9\,6s^1$ | 2 |
| Au (79) | $5d^9\,6s^2$ | $5d^{10}\,6s^1$ | 1 |

- Ground-state unpaired electrons for common atoms: Fe 4, Mn 5, Co 3, Ni 2, Zn 0, Cr 6, Cu 1.
- Ions of d-block elements lose $ns$ electrons first: Fe$^{2+}$ is $[\text{Ar}]\,3d^6$, not $3d^4\,4s^2$. Cu$^+$ is $[\text{Ar}]\,3d^{10}$.
- Unpaired electrons in ions: Fe$^{2+}$ ($3d^6$) 4; Fe$^{3+}$ ($3d^5$) 5; Mn$^{2+}$ ($3d^5$) 5; Co$^{2+}$ ($3d^7$) 3; Ni$^{2+}$ ($3d^8$) 2; Cu$^{2+}$ ($3d^9$) 1; Cr$^{3+}$ ($3d^3$) 3; Ti$^{3+}$ ($3d^1$) 1; Zn$^{2+}$ 0.
- Half-filled ($d^5$, $f^7$) and fully filled ($d^{10}$, $f^{14}$) subshells are extra stable (exchange energy and symmetry).

**Other facts**

- Electrons are described by four quantum numbers; no two electrons in an atom have all four equal (Pauli).
- Spin quantum number is not derived from the Schrödinger equation; $n$, $l$, $m_l$ are.
- Spin multiplicity $2S+1$ (verify use in this chapter).
- Heisenberg uncertainty applies to electrons, not to macroscopic bodies (de Broglie wavelength of a 1 kg ball is negligible).
- Bohr theory works for H, He$^+$, Li$^{2+}$, Be$^{3+}$ (one-electron species). It does not work for He, H$^-$ or any multi-electron atom.

## 4 Reactions and processes used in the chapter

The chapter has no chemical reaction with a catalyst or yield. The processes below are the ones that appear; they need no special conditions unless noted.

- **Hydrogen emission (one of the series):** H$^*$ ($n_2$) $\rightarrow$ H ($n_1$) + $h\nu$. Example: H ($n=3$) $\rightarrow$ H ($n=2$) + $h\nu$ (Balmer H$_\alpha$, 656 nm).
- **Hydrogen excitation:** H ($n=1$) + $h\nu$ (10.2 eV) $\rightarrow$ H ($n=2$). Per mole: $\Delta H=+984$ kJ mol$^{-1}$.
- **Ionisation of H:** H(g) $\rightarrow$ H$^+$(g) + e$^-$, $\Delta H=+1312$ kJ mol$^{-1}$ (13.6 eV per atom).
- **Ionisation of H-like ions:** He$^+$(g) $\rightarrow$ He$^{2+}$(g) + e$^-$ (54.4 eV); Be$^{3+}$(g) $\rightarrow$ Be$^{4+}$(g) + e$^-$ (217.6 eV).
- **Photoelectric effect:** M(s) + $h\nu$ ($\nu\ge\nu_0$) $\rightarrow$ M(s) + e$^-$ (ejected). In the photoelectric equation the ejected electron has $KE_{max}$.
- **Electron configuration change on ionisation:** Fe(s) $\rightarrow$ Fe$^{2+}$(aq) + 2e$^-$ with configuration $[\text{Ar}]\,3d^6\,4s^2\rightarrow[\text{Ar}]\,3d^6$.
- **Electron removal from Fe$^{2+}$:** $[\text{Ar}]\,3d^6 \rightarrow [\text{Ar}]\,3d^5 + e^-$ (Fe$^{3+}$, half-filled $3d^5$ with 5 unpaired).
- **Cu $\rightarrow$ Cu$^+$:** $[\text{Ar}]\,3d^{10}\,4s^1\rightarrow[\text{Ar}]\,3d^{10}+e^-$ (loss of the $4s$ electron).
- **Cr$^{3+}$ formation:** $[\text{Ar}]\,3d^5\,4s^1\rightarrow[\text{Ar}]\,3d^3+3e^-$ (loss of $4s^1$ then two $3d$ electrons).

## 5 Shortcuts and method templates for numericals

1. **Scale from hydrogen.** For any H-like ion take ratios: $r\propto n^2/Z$, $v\propto Z/n$, $E\propto Z^2/n^2$. Constants cancel.
2. **Series limit by $Z^2$.** Limit of any ion series $=$ hydrogen limit divided by $Z^2$ (Lyman limit 91.2 nm for H, so 22.8 nm for He$^+$).
3. **Equal radii.** Same radius for two H-like species: $n_1^2/Z_1=n_2^2/Z_2$.
4. **Equivalent transitions.** He$^+$ $4\to2$ has the same wavelength as H $2\to1$, because $Z^2(1/n_1^2-1/n_2^2)$ is equal ($4\times3/16=3/4$ and $1\times3/4$). Check with the Rydberg formula before trusting this.
5. **Ratio of lines without $R_H$.** $\dfrac{\lambda_a}{\lambda_b}=\dfrac{(1/n_{1}^2-1/n_{2b}^2)}{(1/n_{1}^2-1/n_{2a}^2)}$ for the same $n_1$ and $Z$.
6. **Energy in eV to nm.** Use $\lambda(\text{nm})=1240/E(\text{eV})$; do not switch to Å unless the options use Å.
7. **Energy per mole.** eV per atom $\times 96.485=$ kJ mol$^{-1}$.
8. **Unpaired electrons.** Write the configuration (ions: remove highest-$n$ electrons first), draw boxes, count singly occupied boxes, then $\sqrt{n(n+2)}$.
9. **Quantum number validity check.** $l<n$; $|m_l|\le l$; $m_s=\pm\tfrac12$. Rank orbitals by $(n+l)$, ties by $n$.
10. **Count electrons with a property.** Write the full configuration and tally by subshell and by $m_l$ (for $m_l=0$ in a $p$ subshell, one orbital holds up to 2 electrons).
11. **Photoelectric ratios.** Write $KE=E_{photon}-\phi$ for each case and divide; solve for $\phi$ with two equations.
12. **Uncertainty.** Put $\Delta x$ in metres; compute $\Delta v=h/(4\pi m\Delta x)$; SI units throughout.
13. **de Broglie via $V$.** For electrons, $\lambda=12.27/\sqrt V$ Å; for another particle use $\lambda=h/\sqrt{2m\,KE}$.
14. **Lines count.** Excited atom to ground: $n(n-1)/2$. Lines landing on $n_1$ from above: count the upper levels $n_2=n_1+1,\dots,n$ (for example, 3 Balmer lines from $n=5$).

## 6 Common mistakes and traps

- **Forgetting $Z^2$ in $1/\lambda$.** Most common slip for He$^+$ and Li$^{2+}$.
- **Using $n/Z$ for radius.** Radius is $n^2/Z$; speed is $Z/n$ (not $Z/n^2$).
- **Confusing $n=2$ with the second excited state.** $n=2$ is the first excited state of H.
- **Dropping the minus sign.** Level energies are negative. "Energy required" is the magnitude; "energy of the level" keeps the sign.
- **Ionisation vs excitation.** H excitation $1\to2$ is 10.2 eV; ionisation from $n=1$ is 13.6 eV; ionisation from $n=2$ is 3.4 eV.
- **Per atom vs per mole.** Multiply eV or J per atom by $N_A$ (or 96.485 for eV to kJ mol$^{-1}$).
- **erg vs J.** $1$ erg $=10^{-7}$ J. $R_H=2.18\times10^{-11}$ erg $=2.18\times10^{-18}$ J.
- **Photons vs lines.** $n(n-1)/2$ counts lines for all paths; a single cascade gives a sequence of photons.
- **Degenerate orbitals.** $2p_x\to2p_y$ gives no spectral line (no energy difference).
- **Non-hydrogenic atoms.** Bohr energy formulas do not apply to He, H$^-$ or multi-electron ions.
- **Intensity and $KE$.** More intensity gives more photoelectrons, not more $KE_{max}$. Below threshold, no emission at any intensity.
- **Stopping potential.** $V_0$ is the magnitude of the retarding potential; $KE_{max}$ in eV and $V_0$ in volts have the same number.
- **Uncertainty constant.** NCERT form uses $h/4\pi$, not $h/2\pi$.
- **Wrong $m$ in de Broglie.** Use the electron mass for electrons, not the proton mass.
- **Counting unpaired electrons in ions.** Remove $ns$ electrons first (Fe$^{2+}$ has $3d^6$, not $3d^4\,4s^2$).
- **$4s$ fills before $3d$ but empties first on ionisation.**
- **Pd exception.** Pd is $4d^{10}$ with no $5s$ electron, and it has 0 unpaired electrons.
- **Magnetic moment.** The spin-only formula is used unless the question asks for the full moment (verify wording).
- **$(n+l)$ rule applies to multi-electron atoms.** In H, $3s=3p=3d$.

## 7 Worked numericals (JEE style)

**Example 1.** An electron in He$^+$ falls from $n=2$ to $n=1$. Find the wavelength of the photon emitted.
- Solution: $\Delta E=13.6\,Z^2\left(\dfrac1{1^2}-\dfrac1{2^2}\right)=13.6\times4\times\dfrac34=40.8$ eV. $\lambda=\dfrac{1240}{40.8}=30.4$ nm.
- **Final answer:** about 30.4 nm.

**Example 2.** Find the wavelength of the photon emitted when Li$^{2+}$ falls from $n=3$ to $n=1$.
- Solution: $\Delta E=13.6\times9\times\left(1-\tfrac19\right)=13.6\times8=108.8$ eV. $\lambda=\dfrac{1240}{108.8}=11.4$ nm.
- **Final answer:** about 11.4 nm.

**Example 3.** Ratio of the radius of H ($n=2$) to the radius of Li$^{2+}$ ($n=3$).
- Solution: $r\propto\dfrac{n^2}{Z}$. H: $\dfrac{4}{1}=4$. Li$^{2+}$: $\dfrac{9}{3}=3$. Ratio $=4:3$.
- **Final answer:** $r_H:r_{Li^{2+}}=4:3$.

**Example 4.** Ionisation energy of Be$^{3+}$ from its ground state, in kJ mol$^{-1}$.
- Solution: $Z=4$, $n=1$. $IE=13.6\times16=217.6$ eV per atom. Per mole: $217.6\times96.485=2.10\times10^4$ kJ mol$^{-1}$.
- **Final answer:** about $2.10\times10^4$ kJ mol$^{-1}$.

**Example 5.** Energy in kJ mol$^{-1}$ needed to excite a H atom from $n=1$ to $n=2$.
- Solution: $\Delta E=13.6\left(1-\tfrac14\right)=10.2$ eV per atom. Per mole: $10.2\times96.485=984$ kJ mol$^{-1}$.
- **Final answer:** about $9.84\times10^2$ kJ mol$^{-1}$ (in J mol$^{-1}$: $9.84\times10^5$).

**Example 6.** Find the wavelength of the series limit of the Balmer series of H, given $R_H=1.097\times10^7$ m$^{-1}$.
- Solution: Limit corresponds to $n_2\to\infty$, $n_1=2$: $\bar\nu=\dfrac{R_H}{4}$, so $\lambda=\dfrac{4}{R_H}=\dfrac{4}{1.097\times10^7}=3.646\times10^{-7}$ m.
- **Final answer:** $\lambda\approx364.6$ nm.

**Example 7.** Find the de Broglie wavelength of an electron accelerated through 100 V.
- Solution: $\lambda=\dfrac{h}{\sqrt{2meV}}\approx\dfrac{12.27}{\sqrt{100}}$ Å $=1.23$ Å $=0.123$ nm.
- **Final answer:** about 1.23 Å (0.123 nm).

**Example 8.** Light of wavelength 200 nm falls on a metal of threshold wavelength 300 nm. Find the stopping potential.
- Solution: Photon energy $=\dfrac{1240}{200}=6.20$ eV. Work function $=\dfrac{1240}{300}=4.13$ eV. $KE_{max}=6.20-4.13=2.07$ eV, so $V_0=2.07$ V.
- **Final answer:** $V_0\approx2.07$ V.

**Example 9.** Find the minimum uncertainty in the velocity of an electron confined to a region of width $1\times10^{-10}$ m.
- Solution: $\Delta v_{min}=\dfrac{h}{4\pi m\Delta x}=\dfrac{6.626\times10^{-34}}{4\pi\times9.109\times10^{-31}\times10^{-10}}=\dfrac{6.626\times10^{-34}}{1.1447\times10^{-39}}=5.79\times10^5$ m s$^{-1}$.
- **Final answer:** about $5.8\times10^5$ m s$^{-1}$.

**Example 10.** Which ion has the larger spin-only magnetic moment, Fe$^{2+}$ or Mn$^{2+}$? Give its value in BM.
- Solution: Fe$^{2+}$ is $[\text{Ar}]\,3d^6$: 4 unpaired electrons, $\mu=\sqrt{4\times6}=4.90$ BM. Mn$^{2+}$ is $[\text{Ar}]\,3d^5$: 5 unpaired electrons, $\mu=\sqrt{5\times7}=5.92$ BM.
- **Final answer:** Mn$^{2+}$, 5.92 BM (Fe$^{2+}$ is 4.90 BM).

## 8 Diagrams and tables worth drawing

- **Energy-level ladder for H.** Vertical axis energy in eV from $0$ at top to $-13.6$ at bottom; levels $n=1$ to $n=5$ with $E_n=-13.6/n^2$; arrows for Lyman (to $n=1$), Balmer (to $n=2$), Paschen (to $n=3$), each labelled with its region (UV, visible, IR). Label the ionisation limit at $0$ eV.
- **Aufbau diagonal diagram.** Write $1s,2s,2p,3s,\dots$ as rows of orbital labels with diagonal arrows from top-right to bottom-left (the classic diagonal rule); the arrows show the filling sequence of $1s\to2s\to2p\to3s\to3p\to4s\to3d\to\dots$ (verify wording used in class).
- **Orbital shapes.** Five $d$ orbitals in one row with nodal planes marked (dashed lines); three $p$ orbitals along $x$, $y$, $z$; one $s$ sphere. Mark the nodal plane of a $p$ orbital through the nucleus.
- **Radial probability curves.** Plot $4\pi r^2R^2$ against $r$ for 1s, 2s, 2p, 3s: each curve shows $n-l$ maxima, with radial nodes marked (2s has one radial node; 3s has two).
- **Photoelectric graphs.** (a) $KE_{max}$ against $\nu$: straight line with intercept $\nu_0$ on the frequency axis and slope $h$. (b) Photocurrent against voltage at two intensities: same stopping voltage, different saturation current. (c) $V_0$ against $\nu$ for two metals: parallel lines with the same slope $h/e$.
- **Box diagrams for ions.** Draw orbital boxes for $3d$ with 5 boxes and arrows: Fe$^{2+}$ ($3d^6$: 4 arrows up, 1 pair), Fe$^{3+}$ ($3d^5$: all 5 singly occupied), Mn$^{2+}$ ($3d^5$: same as Fe$^{3+}$). Mark unpaired electrons.
- **Quantum-number table.** Columns: $n$, $l$, subshell, $m_l$ values, number of orbitals, electrons. Rows: $n=1$ to $n=4$, with $l$ values and $2n^2$ totals (2, 8, 18, 32).
- **Bohr orbit sketch.** Concentric circles of radii $r_1:r_2:r_3=1:4:9$ for H (or scaled by $n^2/Z$), with the electron on each circle and the de Broglie condition $2\pi r_n=n\lambda$ noted on the $n=2$ orbit (verify whether the examiner accepts standing-wave diagrams).
