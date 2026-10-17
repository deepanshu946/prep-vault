---
chapter: electrostatics
name: Electrostatics
nta_topics: ["Electrostatics: electric charges, conservation of charge, Coulomb's law, forces between two point charges, forces between multiple charges; superposition principle and continuous charge distribution; electric field, electric field due to a point charge, electric field lines, electric dipole, electric field due to a dipole, torque on a dipole in a uniform electric field; electric flux, Gauss's law and its applications to find field due to infinitely long uniformly charged straight wire, uniformly charged infinite plane sheet and uniformly charged thin spherical shell; electric potential and its calculation for a point charge, electric dipole and system of charges; potential difference, equipotential surfaces, electrical potential energy of a system of two point charges and of electric dipole in an electrostatic field; conductors and insulators, dielectrics and electric polarization, capacitors and capacitances, the combination of capacitors in series and parallel, capacitance of a parallel plate capacitor with and without dielectric medium between the plates, energy stored in a capacitor (verify)"]
ncert: ["XII: Electric Charges and Fields; Electrostatic Potential and Capacitance"]
reference_books: ["Vol 2: Coulomb's Law; Gauss's Law; Capacitors"]
tier: high
confidence: high
---
## Subtopics
- Coulomb's law, superposition, field of point and continuous charges.
- Gauss's law: wire, sheet, shell, sphere.
- Potential and potential energy, equipotentials.
- Electric dipole.
- Conductors (shielding, charge on surface).
- Capacitors: combinations, dielectrics, energy.

## Must-know formulas
**Coulomb** — $F=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r^2}$, $\frac1{4\pi\varepsilon_0}=9\times10^9$ SI
**Field/potential, point** — $E=\frac{kq}{r^2}$, $V=\frac{kq}{r}$
**Field-potential relation** — $\vec E=-\nabla V$; $V_B-V_A=-\int_A^B\vec E\cdot d\vec l$
**Gauss** — $\oint\vec E\cdot d\vec A=\frac{q_{enc}}{\varepsilon_0}$
**Infinite line** — $E=\frac{\lambda}{2\pi\varepsilon_0r}$
**Infinite sheet** — $E=\frac{\sigma}{2\varepsilon_0}$; near conductor surface $\frac\sigma{\varepsilon_0}$
**Shell** — $E=\frac{kQ}{r^2}$ outside, 0 inside; $V=\frac{kQ}{R}$ inside
**Solid sphere (uniform)** — $E=\frac{kQr}{R^3}$ inside
**Ring on axis** — $E=\frac{kQx}{(R^2+x^2)^{3/2}}$, max at $x=R/\sqrt2$
**Dipole** — $p=qd$; axial $E=\frac{2kp}{r^3}$, equatorial $\frac{kp}{r^3}$ (far field); $V=\frac{kp\cos\theta}{r^2}$
**Dipole in field** — $\vec\tau=\vec p\times\vec E$, $U=-\vec p\cdot\vec E$
**PE of pair** — $U=\frac{kq_1q_2}{r}$
**Parallel plate** — $C=\frac{\varepsilon_0A}{d}$; with dielectric filling $KC$
**Partial slab** — $C=\frac{\varepsilon_0A}{d-t+t/K}$
**Combinations** — series $\frac1C=\sum\frac1{C_i}$; parallel $C=\sum C_i$
**Energy** — $U=\tfrac12CV^2=\frac{Q^2}{2C}=\tfrac12QV$; density $u=\tfrac12\varepsilon_0E^2$
**Sharing charge** — loss $=\frac{C_1C_2(V_1-V_2)^2}{2(C_1+C_2)}$

## Standard results and shortcuts
- Plates with charges $Q_1,Q_2$: inner faces carry $\pm\frac{Q_1-Q_2}{2}$, $V=\frac{Q_1-Q_2}{2C}$ (PYQ jee_main-20190408s2-q17).
- Dielectric inserted, battery connected: V fixed, Q and U rise by K. Battery removed: Q fixed, V and U fall by K.
- Work to pull plates apart (isolated): $\Delta U=\frac{Q^2}{2}\left(\frac1{C_2}-\frac1{C_1}\right)$ (PYQ jee_main-20190409s1-q17).
- Dipole small oscillation in field: $\omega=\sqrt{pE/I}$.
- Flux through a cube face from charge at its centre: $\frac{q}{6\varepsilon_0}$; at a corner: $\frac{q}{8\varepsilon_0}$ through the whole cube, $\frac{q}{24\varepsilon_0}$ through each of the three faces not touching that corner (zero through the three that touch it).

## Method templates
- Continuous charge: pick element dq, use symmetry to cancel components, integrate.
- Gauss: choose surface where E is constant or perpendicular.
- Capacitor networks: find equipotential points, use symmetry or Wheatstone balance.
- Conductors connected by wire: equal potentials, $Q\propto R$ for spheres.

## Common traps
- Potential is scalar (add with sign), field is vector.
- Inside a conductor E = 0 but V is not zero.
- $\sigma/2\varepsilon_0$ (sheet) vs $\sigma/\varepsilon_0$ (conductor): different situations.
- Far-field dipole formulas need $r\gg d$.

## How JEE Main asks it
Very frequent, mix of MCQ and integer: E(x) given find V; capacitor with unequal plate charges; dielectric insertion; energy loss on connecting capacitors; Gauss flux; dipole oscillation.

## PYQ evidence
117 tagged: capacitors 35, coulomb-field 27, potential-energy 21, gauss 18, dipole 14, conductors 2.
- jee_main-20190408s2-q15: "An electric dipole is formed by two equal and opposite charges q with separation d. The charges have same mass m. It is kept in a uniform electric field E. If it is slightly rotated from its equi..."
- jee_main-20190408s2-q16: "The electric field in a region is given by $\vec{E} = Ax + B\hat{1}$, where E is in NC$^{-1}$ and x is in metres..."
- jee_main-20190408s2-q17: "A parallel plate capacitor has $1\mu F$ capacitance. One of its two plates is given $+2\mu C$ charge and the other plate, $+4\ \mu C$ charge. The potential difference developed across the cap..."
- jee_main-20190409s1-q17: "A capacitor with capacitance $5 \, \mu F$ is charged to $5 \, \mu C$. If the plates are pulled apart to reduce the capacitance to $2 \, \mu F$, how much work is done?"

## Figures worth drawing
- Field lines of dipole and like charges. E and V vs r for shell and solid sphere. Gaussian surfaces (cylinder for line/sheet). Capacitor with partial slab.

## Needs verification
- Dipole oscillation: for two point masses m at separation d about the centre, $I=md^2/2$, giving $\omega=\sqrt{2qE/(md)}$; check against the key of jee_main-20190408s2-q15 before printing.
