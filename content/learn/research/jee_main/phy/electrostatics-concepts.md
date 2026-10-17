# Electrostatics: JEE Main concept research

Scope: electric charge, Coulomb's law, field, Gauss's law, potential, dipoles, conductors, capacitors, dielectrics. Built from the chapter notes in `electrostatics.md`, two fetched JEE prep pages (Vedantu, ALLEN) and search snippets. The search tool hit a rate limit partway through, so coverage of Physics Wallah, Embibe, Toppr and Careers360 is thin. Items marked (verify) need a check against the NTA syllabus or a textbook before they go on a printed sheet.

## 1 Concept map

1. **Charge and conservation.** Charge is quantised ($e \approx 1.6\times10^{-19}$ C) and conserved in isolated systems. Sharing charge between conductors conserves total charge, not energy.
2. **Coulomb's law.** Force between point charges is along the joining line, proportional to the product of charges and inversely to the square of distance. Like charges repel, unlike attract.
3. **Superposition.** Forces and fields add as vectors. Potentials add as signed scalars. Most JEE errors come from mixing these two.
4. **Electric field of point and continuous charges.** Take a small element $dq$, use symmetry to cancel perpendicular components, integrate what is left (rings, rods, arcs).
5. **Field lines.** Start on positive charge, end on negative, never cross, perpendicular to conductor surfaces, denser where the field is stronger.
6. **Electric dipole.** Two equal and opposite charges a small distance apart. Its field falls off as $1/r^3$, and its potential as $1/r^2$. Its torque and energy depend on angle.
7. **Electric flux and Gauss's law.** Flux through a closed surface equals enclosed charge over $\varepsilon_0$. Useful only when symmetry lets you pull $E$ out of the integral.
8. **Standard Gauss results.** Infinite line, infinite sheet, thin shell, uniform solid sphere. Each comes from choosing a cylinder, pillbox or sphere as the Gaussian surface.
9. **Electric potential.** Work per unit charge brought from infinity (reference $V=0$). Potential at a point depends only on the sources, not the path. It is the scalar counterpart of the field, and $E = -dV/dr$.
10. **Potential energy and potential difference.** $W = q\Delta V$. Energy of a pair of charges is $kq_1q_2/r$. Energy of a system of charges is the sum over distinct pairs, counted once.
11. **Equipotential surfaces.** Always perpendicular to field lines. No work is done moving a charge along one.
12. **Conductors.** Inside a conductor in electrostatic equilibrium, $E = 0$ and $V$ is constant. Excess charge sits on the outer surface (for a solid conductor) and at the surface charge density $\sigma = \varepsilon_0 E$ just outside.
13. **Shielding and earthing.** A cavity with no charge inside is field-free regardless of outside charge. Earthing sets a conductor's potential to zero.
14. **Capacitance.** $C = Q/V$ depends only on geometry and the medium, never on $Q$ or $V$. Parallel plate: $C=\varepsilon_0 A/d$.
15. **Combinations.** Series: charge equal, voltages add, $1/C$ adds. Parallel: voltage equal, charge adds, $C$ adds. Redraw the circuit with equipotential nodes before combining.
16. **Dielectrics.** A dielectric of constant $K$ between plates multiplies $C$ by $K$ and reduces the field inside to $E_0/K$. A partial slab is a series combination of an air gap and the slab.
17. **Energy in capacitors and fields.** $U = \tfrac12 CV^2$ and energy density $\tfrac12\varepsilon_0 E^2$. Energy changes when plates move or a dielectric enters, and the battery's work is part of the bookkeeping.
18. **Force on capacitor plates.** Can be found from $F = -\partial U/\partial x$ at fixed $Q$ or fixed $V$. The two give different values, so the constraint must be stated.

## 2 Formulas and key results

Symbols: $k = \frac{1}{4\pi\varepsilon_0}$, $q$ charge (C), $r$ distance (m), $\lambda$ linear charge density (C/m), $\sigma$ surface density (C/m²), $\rho$ volume density (C/m³), $p = qd$ dipole moment (C·m), $K$ dielectric constant (dimensionless), $A$ plate area (m²), $d$ separation (m), $t$ slab thickness (m), $U$ energy (J), $V$ potential (V), $E$ field (V/m or N/C), $C$ capacitance (F).

**Force and field**
- $F = \dfrac{kq_1q_2}{r^2}$, unit N, $k \approx 9\times10^9\ \mathrm{N\,m^2\,C^{-2}}$.
- $\vec E = \dfrac{kq}{r^2}\hat r$, unit N/C = V/m.
- Valid for point charges, or spheres seen from outside.

**Potential and energy**
- $V = \dfrac{kq}{r}$, unit V. Scalar, sums with sign.
- $\vec E = -\nabla V$. In one dimension: $E = -\dfrac{dV}{dx}$.
- $\Delta V = -\int \vec E\cdot d\vec l$.
- Work $W = q\,\Delta V$. Pair energy $U = kq_1q_2/r$ (zero at infinity).
- Energy of a uniform sphere of charge $Q$, radius $R$: $U = \tfrac35 kQ^2/R$ (verify against the problem's wording before using).

**Gauss's law**
- $\oint \vec E\cdot d\vec A = \dfrac{q_{enc}}{\varepsilon_0}$.
- Infinite line: $E = \dfrac{\lambda}{2\pi\varepsilon_0 r} = \dfrac{2k\lambda}{r}$ (radial).
- Infinite sheet: $E = \dfrac{\sigma}{2\varepsilon_0}$ each side, pointing away for $\sigma>0$. Two sheets with $\sigma$ and $-\sigma$ give $E=\sigma/\varepsilon_0$ between them and zero outside.
- Conductor surface: $E = \dfrac{\sigma}{\varepsilon_0}$ just outside, not $\sigma/2\varepsilon_0$.
- Thin shell radius $R$, charge $Q$: $E = \dfrac{kQ}{r^2}$ for $r>R$, $E = 0$ for $r<R$. $V = \dfrac{kQ}{R}$ for $r\le R$.
- Solid sphere, uniform: $E = \dfrac{kQr}{R^3}$ for $r<R$, $E = \dfrac{kQ}{r^2}$ outside.
- Ring of charge $Q$, radius $R$, on axis at distance $x$: $E = \dfrac{kQx}{(R^2+x^2)^{3/2}}$. Maximum at $x = R/\sqrt2$.

**Dipole**
- $p = qd$, direction from $-q$ to $+q$.
- Axial far field: $E = \dfrac{2kp}{r^3}$. Equatorial far field: $E = \dfrac{kp}{r^3}$. Axial field points along $\vec p$; equatorial field points opposite to $\vec p$ (verify sign convention in the problem).
- Potential: $V = \dfrac{kp\cos\theta}{r^2}$, where $\theta$ is measured from the axis.
- In a uniform field: $\vec\tau = \vec p\times\vec E$, $|\tau| = pE\sin\theta$. $U = -\vec p\cdot\vec E = -pE\cos\theta$.
- Small oscillation about equilibrium: $\omega = \sqrt{pE/I}$, period $T = 2\pi\sqrt{I/(pE)}$. Valid only for small angles.

**Capacitors**
- $C = \dfrac{\varepsilon_0 A}{d}$, unit F. With dielectric $C = \dfrac{K\varepsilon_0 A}{d}$.
- Dielectric slab of thickness $t$ in a gap $d$: $C = \dfrac{\varepsilon_0 A}{d - t + t/K}$. For a conductor slab ($K\to\infty$): $C = \dfrac{\varepsilon_0 A}{d-t}$.
- Series: $\dfrac1C = \sum\dfrac{1}{C_i}$. Parallel: $C = \sum C_i$.
- Energy: $U = \tfrac12 CV^2 = \dfrac{Q^2}{2C} = \tfrac12 QV$, unit J.
- Energy density between plates: $u = \tfrac12\varepsilon_0 E^2$ (times $K$ if a dielectric fills the space).
- Charge sharing between two capacitors connected with the same polarity: final $V = \dfrac{Q_1+Q_2}{C_1+C_2}$. Energy lost: $\dfrac{C_1C_2(V_1-V_2)^2}{2(C_1+C_2)}$.
- Two plates with charges $Q_1$ and $Q_2$ (one capacitor): inner faces carry $\pm\dfrac{Q_1-Q_2}{2}$ and outer faces $\dfrac{Q_1+Q_2}{2}$ each, per unit area after dividing by $A$. Potential difference $V = \dfrac{Q_1-Q_2}{2C}$ (from the notes, PYQ 2019).

**Dielectric and battery (key table)**

| Situation | Constant | $Q$ | $V$ | $U$ |
|---|---|---|---|---|
| Battery stays connected, dielectric inserted | $V$ | $\times K$ | same | $\times K$ |
| Battery removed first, then dielectric inserted | $Q$ | same | $\div K$ | $\div K$ |

Battery supplies $\Delta W = Q_{\text{final}}V - Q_{\text{initial}}V$ in the first row, which is more than the energy gain. The difference is dissipated or goes into mechanical work.

**Forces on plates (verify sign)**
- Constant $Q$: $F = \dfrac{Q^2}{2\varepsilon_0 A}$, attractive.
- Constant $V$: $F = \dfrac{\varepsilon_0 A V^2}{2d^2}$, attractive.

## 3 Shortcuts and tricks used in JEE Main

- **Symmetry first.** If the field is zero at a point by symmetry (equal charges on a line, equidistant from centre), skip the integral. The ring result above also gives the answer to many "find the point of maximum field" questions instantly.
- **Potential, not field, when the question asks for work or speed.** Sum $\pm kq/r$ and multiply by the test charge. Avoid vector addition unless a direction is asked.
- **Field from potential.** If $V(x)$ is given, differentiate. If $E(x)$ is given, integrate with $V(\infty)=0$ or the stated reference. Check the sign at the end: the field points toward lower potential.
- **Gauss in one line.** For a shell, sphere or line, state: "outside it looks like a point charge at the centre; inside, enclosed charge is zero (shell) or a fraction of total (solid sphere)." That covers most MCQs.
- **Conductor connection.** Two spheres joined by a wire: equal potential, so $Q \propto R$ and $\sigma \propto 1/R$. Solve with charge conservation plus $V_1 = V_2$.
- **Capacitor combinations.** Mark equipotential points on the diagram. Points joined by an ideal wire merge into one node. Symmetric networks often collapse to one capacitor.
- **Partial slab in one step.** Use $C = \varepsilon_0 A/(d-t+t/K)$ rather than building two series capacitors each time.
- **Isolated-capacitor energy change.** When plates move with $Q$ fixed, $\Delta U = \tfrac{Q^2}{2}\left(\tfrac1{C_2}-\tfrac1{C_1}\right)$. This gave the work in the notes' PYQ example.
- **Dimensional check.** $\varepsilon_0$ has unit F/m. A correct $C$ result must come out in farads. This catches many missing-$A$ or missing-$d$ errors in seconds.
- **Flux through a cube.** Charge at the centre: $\dfrac{q}{6\varepsilon_0}$ per face. Charge at a corner of the cube: $\dfrac{q}{8\varepsilon_0}$ through the whole cube, and $\dfrac{q}{24\varepsilon_0}$ through each of the three faces not touching that corner (from the notes; verify before printing).

## 4 Common mistakes

- **Adding potentials as vectors.** Potential is a scalar. Sum signs, not directions.
- **Thinking $E = 0$ means $V = 0$.** Inside a charged conductor $V$ is constant but not zero. Only the reference point sets zero.
- **Sheet vs conductor field.** $\sigma/2\varepsilon_0$ for a sheet, $\sigma/\varepsilon_0$ for a conductor surface. Students often swap them.
- **Wrong dipole far-field.** Axial is $2kp/r^3$, equatorial is $kp/r^3$. The factor 2 is the most frequently dropped.
- **Using far-field formulas close in.** Dipole and point-charge formulas need $r \gg d$.
- **Forgetting $\varepsilon_0$ vs $4\pi\varepsilon_0$.** Coulomb uses $k=1/(4\pi\varepsilon_0)$; Gauss and capacitor formulas use $\varepsilon_0$.
- **Charge conservation ignored when connecting conductors.** Charge redistributes; total charge is conserved, but each capacitor's charge changes.
- **Capacitance depends on charge.** It does not. $C$ depends only on geometry and $K$.
- **Series vs parallel swapped.** Series reduces $C$ (harder to store charge at a given $V$), parallel adds.
- **Dielectric battery confusion.** Constant $V$ gives $Q \times K$; constant $Q$ gives $V \div K$. The energy ratio follows the same pattern.
- **Units.** $\mu$C, nC, cm and mm all appear. Convert to SI before substituting, and keep $\mu$F as $10^{-6}$ F.
- **Dipole torque direction.** $\vec\tau = \vec p\times\vec E$ tends to align $\vec p$ with $\vec E$. The sign of $\cos\theta$ in $U$ is negative.
- **Sign of potential energy for like charges.** Positive for like charges, negative for unlike, when defined with $U=0$ at infinity.

## 5 How JEE Main frames questions

Typical question styles, each with a concrete example. Answers are computed from the stated data; they are not copied from a paper. Check against the official key where one is cited.

**Q1. Two charges $+Q$ are placed at $x = \pm a$. Find the potential and field at the origin.**
Answer: $V = \dfrac{2kQ}{a}$, $E = 0$.
Method: fields cancel by symmetry; potentials add as scalars.

**Q2. A capacitor of $1\,\mu\text{F}$ has plates with charges $+2\,\mu\text{C}$ and $+4\,\mu\text{C}$. Find the potential difference.**
Answer: magnitude $1\ \text{V}$ (verify sign convention against the official key of jee_main-20190408s2-q17).
Method: $V = \dfrac{Q_1-Q_2}{2C}$.

**Q3. A $10\,\mu\text{F}$ capacitor is charged by a $100\ \text{V}$ battery. A dielectric with $K = 5$ fills the space while the battery stays connected. Find the new energy.**
Answer: $U = 0.25\ \text{J}$ (was $0.05\ \text{J}$).
Method: $V$ fixed, $C \to 5C$, $U = \tfrac12 CV^2$.

**Q4. The same capacitor is disconnected from the battery before the dielectric goes in.**
Answer: $U = 0.01\ \text{J}$ (was $0.05\ \text{J}$), since $Q = 1\ \text{mC}$ stays fixed and $U = Q^2/2C$ falls by $5$: $0.05/5 = 0.01$.
Method: constant $Q$, $U \div K$.

**Q5. An isolated capacitor $5\,\mu\text{F}$ with charge $5\,\mu\text{C}$ has its plates pulled apart until $C = 2\,\mu\text{F}$. Find the work done.**
Answer: $3.75\ \mu\text{J}$ (energy goes from $2.5$ to $6.25\ \mu\text{J}$). Notes list this as PYQ jee_main-20190409s1-q17; confirm the key.
Method: $\Delta U = Q^2/(2C_2) - Q^2/(2C_1)$.

**Q6. A solid conducting sphere of radius $R$ carries $Q$. Find the field at $r = R/2$ and $r = 2R$.**
Answer: $E = 0$ at $R/2$; $E = kQ/(4R^2)$ at $2R$.
Method: conductor interior is field-free; outside behaves as a point charge.

**Q7. A line charge of $\lambda = 2\,\mu\text{C/m}$ is infinite. Find $E$ at $0.5\ \text{m}$.**
Answer: $E = 7.2\times10^{4}\ \text{N/C}$ radial.
Method: $E = 2k\lambda/r$.

**Q8. Two conducting spheres of radii $1\ \text{cm}$ and $2\ \text{cm}$ carry total charge $3\,\mu\text{C}$ and are joined by a thin wire. Find the potential.**
Answer: $Q_1 = 1\,\mu\text{C}$, $Q_2 = 2\,\mu\text{C}$, $V = 9\times10^{5}\ \text{V}$.
Method: equal potentials give $Q\propto R$; then $V = kQ_1/R_1$.

**Q9. A uniformly charged solid sphere ($Q = 10\ \text{nC}$, $R = 0.1\ \text{m}$). Find $E$ at $r = 0.05\ \text{m}$.**
Answer: $E \approx 4.5\times10^{3}\ \text{N/C}$.
Method: $E = kQr/R^3$.

**Q10. A dipole of moment $10^{-8}\ \text{C·m}$ lies along the axis. Field at $0.3\ \text{m}$ on axis?**
Answer: $E \approx 6.7\times10^{3}\ \text{N/C}$.
Method: $E = 2kp/r^3$.

**Q11. A $2\ \text{mm}$ gap capacitor has a $1\ \text{mm}$ thick slab with $K = 4$. Compare with the empty capacitor.**
Answer: the ratio is $1.6$ (empty $\varepsilon_0A/2\ \text{mm}$, filled $\varepsilon_0A/1.25\ \text{mm}$).
Method: $C = \varepsilon_0A/(d-t+t/K)$.

**Q12. Potential along $x$ is $V = -x^2$ (SI). Find the field at $x = 2$ and the work to move $1\ \mu\text{C}$ from $x=0$ to $x=2$.**
Answer: $E = 4\ \text{V/m}$ in the $+x$ direction ($E = -dV/dx = 2x$). $\Delta V = V(2)-V(0) = -4\ \text{V}$, so $\Delta U = q\,\Delta V = -4\ \mu\text{J}$. The field does $+4\ \mu\text{J}$ of work on the charge, and the external work is $-4\ \mu\text{J}$.
Method: derivative for field, difference for work.

Frequency: the Vedantu and ALLEN lists agree that capacitors and potential are the heaviest areas, with about 1 to 2 JEE Main questions on the chapter per paper, typically MCQ and integer type (ALLEN page; approximate counts, verify).

## 6 Constants and values often needed

- $k = \dfrac{1}{4\pi\varepsilon_0} \approx 9\times10^{9}\ \mathrm{N\,m^2\,C^{-2}}$
- $\varepsilon_0 \approx 8.85\times10^{-12}\ \mathrm{F/m}$ (use $8.854$ if the problem gives it)
- $e \approx 1.6\times10^{-19}$ C; $1\ \mathrm{eV} = 1.6\times10^{-19}$ J
- $m_e \approx 9.1\times10^{-31}$ kg
- Prefixes: $1\,\mu\text{C} = 10^{-6}$ C, $1\,\text{nC} = 10^{-9}$ C, $1\,\mu\text{F} = 10^{-6}$ F, $1\ \text{cm} = 10^{-2}$ m, $1\ \text{mm} = 10^{-3}$ m
- Dielectric constants: take the value from the problem. Air or vacuum $K=1$; water about $80$ (verify); general glass and mica are a few units to about ten (verify against the source before quoting)
- $\pi \approx 3.14$ or $22/7$ if the problem asks for numerical estimates
- $\sqrt2 \approx 1.41$ for the ring-maximum location $R/\sqrt2$

## Source list

- Vedantu, JEE Main electrostatics important questions: https://www.vedantu.com/iit-jee/jee-main-electrostatics-important-questions
- Vedantu, electrostatics (JEE overview): https://vedantu.com/iit-jee/electrostatics
- ALLEN, Class 12 Chapter 2 electrostatic potential and capacitance: https://allen.in/jee/physics/class-12-chapter-2-electrostatic-potential-and-capacitance
- Cracku, JEE electrostatics PYQ with solutions: https://cracku.in/jee-electrostatics-pyq
- Physics Wallah, NCERT solutions Class 12 Physics chapter 2: https://www.pw.live/ncert-solutions-class-12-physics-chapter-2
- Edzy, CBSE Class 12 electrostatic potential and capacitance: https://www.edzy.ai/cbse-class-12-physics-physics-part-i-electrostatic-potential-and-capacitance
- Collegedunia, NCERT Class 12 chapter 2 formula sheet (title seen in search only, not fetched): https://collegedunia.com/articles/e-1731-ncert-class-12-physics-chapter-2-electrostatic-potential-and-capacitance-formula-sheet
