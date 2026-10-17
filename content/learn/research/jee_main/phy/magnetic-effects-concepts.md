# Magnetic Effects of Current and Magnetism: concept research for JEE Main

Chapter id: `magnetic-effects`. Built from the existing syllabus note plus the sources listed at the end. Items marked **(verify)** could not be confirmed against NTA or NCERT text.

## 1 Concept map (teaching order)

1. **Oersted's effect and field of a current.** A current produces a magnetic field around its wire. Field lines form closed circles around a straight wire. The right-hand thumb rule gives the direction.
2. **Biot-Savart law.** A small current element produces a field that falls off as the inverse square of distance and depends on the sine of the angle between the element and the displacement vector. Use it for wires, arcs and loops of any shape, by integrating over the conductor.
3. **Standard results from Biot-Savart.** Finite and infinite straight wires, the centre of a circular loop, a point on the axis of a loop, and arcs. These are the building blocks for composite shapes, so memorise them as a set.
4. **Ampere's circuital law.** The line integral of B around a closed path equals mu-0 times the enclosed current. It is fast only when symmetry lets you take B constant along the chosen path. Use it for infinite wires, long solenoids and toroids.
5. **Solenoid and toroid.** Inside a long solenoid the field is uniform and parallel to the axis. Outside it is negligible. A toroid confines its field inside the ring, with field lines as circles centred on the axis.
6. **Lorentz force on a moving charge.** Magnetic force acts perpendicular to velocity, so it changes direction but not speed. Its size depends on the angle between v and B.
7. **Motion of a charge in a uniform field.** Perpendicular entry gives circular motion with radius and period. Oblique entry gives a helix, with the perpendicular velocity making the circle and the parallel velocity causing drift.
8. **Crossed fields and the velocity selector.** When electric and magnetic forces balance, the particle moves straight, so only speed matters. This is the basis of the velocity selector and mass spectrometry.
9. **Cyclotron.** A charge in a fixed B field completes a circle at a constant frequency independent of speed (for non-relativistic speeds). An oscillating electric field at this frequency accelerates it each half-turn.
10. **Force on a current-carrying conductor.** A wire in a field feels a force from the current, and the force direction follows Fleming's left-hand rule. A closed loop in a uniform field feels zero net force.
11. **Force between parallel wires and the ampere.** Each wire lies in the field of the other, so parallel currents attract and antiparallel currents repel. The ampere is defined from this force.
12. **Current loop as a magnetic dipole.** A loop has a magnetic moment set by its turns, current and area, directed along the normal. It feels torque in a uniform field and has potential energy that depends on orientation.
13. **Moving coil galvanometer.** A coil in a radial field gives a torque proportional to current, balanced by a spring. Conversion to an ammeter (shunt) or a voltmeter (series resistance) builds on this.
14. **Bar magnet and magnetic field of a dipole.** A bar magnet is an equivalent solenoid or dipole. Its field along the axis and along the equator have different strengths and directions at the same distance.
15. **Earth's field (verify).** Horizontal and vertical components, dip and declination. Some lists mark this as removed from JEE Main; check the current NTA brochure before spending time on it.
16. **Magnetic materials.** Diamagnetic, paramagnetic and ferromagnetic behaviour is set by susceptibility, which is small and negative for diamagnets, small and positive for paramagnets (Curie law applies) and large for ferromagnets. Ferromagnets lose their behaviour above the Curie temperature. Hysteresis explains retentivity and coercivity.

## 2 Formulas and key results

Symbols: $I$ current (A), $d$ perpendicular distance (m), $R$ radius (m), $n$ turns per unit length (m$^{-1}$), $q$ charge (C), $m$ mass (kg), $v$ speed (m/s), $B$ field (T), $\theta$ angle, $N$ number of turns, $A$ area (m$^2$), $k$ torsion constant (N m/rad), $\phi$ deflection (rad), $\mu_0=4\pi\times10^{-7}$ T m/A.

**Biot-Savart**
$$d\vec B=\frac{\mu_0}{4\pi}\frac{I\,d\vec l\times\hat r}{r^2},\qquad |dB|=\frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^2}$$
Valid for steady currents in vacuum or air. The field of a closed loop is the integral over the whole loop.

**Finite straight wire** (distance $d$ from the wire, angles $\phi_1,\phi_2$ measured from the perpendicular foot to each end)
$$B=\frac{\mu_0 I}{4\pi d}(\sin\phi_1+\sin\phi_2)$$
Infinite wire: $\phi_1=\phi_2=90^\circ$, so $B=\dfrac{\mu_0 I}{2\pi d}$. Semi-infinite wire seen from its end: $B=\dfrac{\mu_0 I}{4\pi d}$ (half the infinite value).

**Circular loop of $N$ turns, radius $R$**
- Axis at distance $x$: $B=\dfrac{\mu_0 N I R^2}{2(R^2+x^2)^{3/2}}$.
- Centre: $B=\dfrac{\mu_0 N I}{2R}$.
- Arc of angle $\theta$ (radians) at the centre: $B=\dfrac{\mu_0 I\theta}{4\pi R}$. A semicircle gives $\dfrac{\mu_0 I}{4R}$.

**Ampere's law**
$$\oint \vec B\cdot d\vec l=\mu_0 I_{\text{enc}}$$
- Long straight wire: $B=\dfrac{\mu_0 I}{2\pi r}$.
- Long solenoid, inside: $B=\mu_0 n I$. At an open end: half this. Outside: approximately zero.
- Toroid, $N$ total turns, mean radius $r$: $B=\dfrac{\mu_0 N I}{2\pi r}$ inside. Zero outside and in the hole. The common shortcut $\mu_0 n I$ is only an approximation for a toroid (verify wording for the exam).

**Lorentz force**
$$\vec F=q(\vec E+\vec v\times\vec B),\qquad F_{\text{mag}}=qvB\sin\theta$$
Magnetic force does no work, so kinetic energy is unchanged.

**Charge in a uniform B field**
- Perpendicular entry: $r=\dfrac{mv}{qB}=\dfrac{p}{qB}=\dfrac{\sqrt{2mK}}{qB}$, $T=\dfrac{2\pi m}{qB}$, $\omega=\dfrac{qB}{m}$.
- Oblique entry: helix with pitch $p=v\cos\theta\cdot T=\dfrac{2\pi m v\cos\theta}{qB}$ and radius $r=\dfrac{mv\sin\theta}{qB}$.
- Period does not depend on speed or radius.
- Accelerated through potential $V$ before entering: $r=\dfrac{1}{B}\sqrt{\dfrac{2mV}{q}}$.

**Velocity selector (crossed fields)**
$$v=\frac{E}{B}$$

**Cyclotron**
- Resonance: $f=\dfrac{qB}{2\pi m}$.
- Maximum kinetic energy when the particle reaches the outer radius $R_{\max}$: $K_{\max}=\dfrac{q^2B^2R_{\max}^2}{2m}$.

**Force on a current-carrying conductor**
$$\vec F=I\,\vec l\times\vec B,\qquad F=BIl\sin\theta$$
Here $\vec l$ points along the current, and the magnitude is maximum at $\theta=90^\circ$.

**Parallel wires**
$$\frac{F}{l}=\frac{\mu_0 I_1 I_2}{2\pi d}$$
Attractive for currents in the same direction, repulsive otherwise. Definition of the ampere: this force equals $2\times10^{-7}$ N/m for 1 A in each of two wires 1 m apart.

**Current loop as dipole**
- Moment: $\vec m=NI\vec A$ (A m$^2$), direction along the normal by the right-hand rule.
- Torque: $\vec\tau=\vec m\times\vec B$, magnitude $\tau=NIAB\sin\theta$, with $\theta$ between the normal and $B$.
- Potential energy: $U=-\vec m\cdot\vec B=-mB\cos\theta$.
- Stable equilibrium at $\theta=0$ (normal along $B$), unstable at $\theta=180^\circ$.

**Moving coil galvanometer**
- Radial field keeps $\sin\theta=1$, so torque $\tau=NIAB$.
- Balance with spring: $NIAB=k\phi$.
- Current sensitivity: $\dfrac{\phi}{I}=\dfrac{NAB}{k}$. Voltage sensitivity: $\dfrac{\phi}{V}=\dfrac{NAB}{kR_{\text{coil}}}$.
- Ammeter (shunt $S$ in parallel, full-scale current $I_g$, coil resistance $G$, target range $I$): $S=\dfrac{I_g G}{I-I_g}$.
- Voltmeter (series $R$, target range $V$): $R=\dfrac{V}{I_g}-G$.
- Increasing current sensitivity does not always increase voltage sensitivity, since the coil resistance also enters.

**Bar magnet** (pole strength $m_p$, length $2l$, moment $M=m_p\cdot 2l$, distance $r\gg l$)
- Axial: $B=\dfrac{\mu_0}{4\pi}\dfrac{2M}{r^3}$.
- Equatorial: $B=\dfrac{\mu_0}{4\pi}\dfrac{M}{r^3}$, opposite in direction to the axial field.
- Axial field is twice the equatorial at the same distance.

**Earth's field (verify)**
$B_H=B\cos\delta$, $B_V=B\sin\delta$, $\tan\delta=B_V/B_H$, $\delta$ the dip angle. Dip is $0^\circ$ at the magnetic equator and $90^\circ$ at the magnetic poles.

**Magnetic materials**
- $\vec M=\chi_m\vec H$, $\vec B=\mu_0(\vec H+\vec M)$, $\mu_r=1+\chi_m$.
- Curie law for paramagnets: $\chi_m=\dfrac{C}{T}$, so susceptibility falls as temperature rises.
- Ferromagnets above the Curie temperature behave as paramagnets.
- Hysteresis loop area equals energy dissipated per cycle. Soft materials have small coercivity (transformer cores, electromagnets). Hard materials have large retentivity (permanent magnets).

**Orbital magnetic moment (for context)**
$\mu=\dfrac{e}{2m}L$. Bohr magneton: $\mu_B=\dfrac{eh}{4\pi m}$.

## 3 Shortcuts and tricks used in JEE Main

- **Symmetry-first.** For a loop or a symmetric wire, check whether the field from opposite segments cancels before computing. Two equal segments on opposite sides of the point with opposite current direction often cancel.
- **Reuse the standard results.** Composite shapes (a square, a semicircle with straight leads, a loop with two long wires) are sums of wire and arc pieces. Only segments that are not collinear with the point contribute.
- **Radial leads give nothing.** A straight lead pointing toward or away from the point of interest has $\sin\theta=0$ and contributes zero field.
- **Semi-infinite is half of infinite**, and a semicircle gives $\mu_0 I/4R$ versus $\mu_0 I/2R$ for a full loop.
- **Axis versus centre.** Setting $x=0$ in the loop-axis formula gives the centre field. Setting $x\gg R$ gives the dipole field $\dfrac{\mu_0 N I A}{2\pi x^3}$.
- **Period is speed independent.** If a question asks for the time to complete one orbit, use $T=2\pi m/qB$ and skip the speed entirely.
- **Angle in the helix.** Take the parallel component $v\cos\theta$ for pitch and $v\sin\theta$ for radius.
- **Direction by rules.** Right-hand thumb for the field of a current. Fleming's left-hand for force on a positive charge or current (field, current, force as fingers). For an electron, the force reverses.
- **Dipole shortcut.** Axial field equals $2\times$ equatorial at the same distance. Use this to check answers quickly.
- **Galvanometer conversions.** Ammeter needs a small shunt; voltmeter needs a large series resistor. Check: $I_g(G+S)=$ a fraction of the target current.
- **Velocity selector.** When the particle passes straight through, its speed is $E/B$ regardless of charge or mass.
- **Magnetic force does no work.** If a question asks for work or change in kinetic energy in a pure magnetic field, the answer is zero.

## 4 Common mistakes

- **Unit slips.** Converting $\text{cm}^2$ to $\text{m}^2$ wrongly. Example: area $10^{-4}\,\text{m}^2$ versus $100$ cm$^2$ (one of the sources here miscalculated $N I A$ by a factor of 10 for a coil of 5 cm $\times$ 2.5 cm; check each dimension in metres first).
- **Using $\mu_0/4\pi$ incorrectly.** The factor is $10^{-7}$ (not $4\pi\times10^{-7}$) when writing $\mu_0/4\pi$.
- **Forgetting the angle.** Torque on a coil uses the angle between the normal and $B$, not between the plane and $B$.
- **Including the wrong segment.** Counting a segment that lies along the line through the point. Its field at that point is zero.
- **Confusing period with radius-based speed.** Period does not depend on speed, but radius does.
- **Sign of force between wires.** Parallel currents attract; the equal-direction case is the one people reverse.
- **Mixing the axis and the equator.** The axial field is stronger by a factor of 2; many students swap the formulas.
- **Ammeter vs voltmeter.** Putting a shunt in series or a series resistor in parallel. Ammeter goes in parallel with a shunt; voltmeter goes in series with a resistor.
- **Solenoid end versus interior.** The end field is half the interior field.
- **Toroid shortcut.** Using $\mu_0 n I$ outside the toroid, which should be zero. Inside, the exact form uses the mean radius.
- **Magnetic materials.** Calling a paramagnet's susceptibility negative, or assuming ferromagnetism persists above the Curie temperature.
- **Helix pitch** taken as $v\sin\theta$ instead of the parallel component.
- **Velocity selector reversed.** Using $B/E$ instead of $E/B$.
- **Assuming energy changes in a magnetic field.** Magnetic force does no work on a free charge.

## 5 How JEE Main frames questions

These are constructed to match the style of JEE Main questions on this chapter. The method line gives the route; each answer was computed by hand. (Not copied from any paper.)

**Q1. Centre of a square loop.** A single-turn square loop of side $0.2$ m carries $5$ A. Find the field at its centre.
- *Answer:* $B\approx2.8\times10^{-5}$ T.
- *Method:* each side gives $\dfrac{\mu_0 I\sqrt2}{2\pi a}$ at the centre; four sides give $\dfrac{2\sqrt2\mu_0 I}{\pi a}$.

**Q2. Semicircular arc with radial leads.** A wire carries $2$ A along a semicircle of radius $0.1$ m, with its straight leads passing through the centre. Find the field at the centre.
- *Answer:* $B\approx6.3\times10^{-6}$ T.
- *Method:* the leads contribute zero; the arc gives $\mu_0 I/4R$.

**Q3. Proton in a field.** A proton ($m=1.67\times10^{-27}$ kg, $q=1.6\times10^{-19}$ C) moves at $10^6$ m/s perpendicular to $0.5$ T. Find radius and period.
- *Answer:* $r\approx2.1\times10^{-2}$ m, $T\approx1.3\times10^{-7}$ s.
- *Method:* $r=mv/qB$ and $T=2\pi m/qB$.

**Q4. Helical path.** An electron ($m=9.1\times10^{-31}$ kg) enters a $0.01$ T field at $3\times10^6$ m/s, $60^\circ$ to the field. Find the pitch.
- *Answer:* $p\approx5.4\times10^{-3}$ m.
- *Method:* $p=\dfrac{2\pi m v\cos\theta}{qB}$ with $\cos60^\circ=\tfrac12$.

**Q5. Parallel wires.** Two long parallel wires $10$ cm apart carry $5$ A and $3$ A in opposite directions. Find force per unit length.
- *Answer:* $3\times10^{-5}$ N/m, repulsive.
- *Method:* $\dfrac{\mu_0 I_1 I_2}{2\pi d}=2\times10^{-7}\cdot\dfrac{15}{0.1}$.

**Q6. Galvanometer current sensitivity.** $N=100$, area $1\text{ cm}^2$, $B=0.2$ T, $k=10^{-6}$ N m/rad. Find current sensitivity.
- *Answer:* $2000$ rad/A.
- *Method:* $\dfrac{NAB}{k}$ with $A=10^{-4}$ m$^2$.

**Q7. Ammeter shunt.** A galvanometer with $G=50\ \Omega$ and full-scale $I_g=10$ mA is to read $1$ A. Find the shunt.
- *Answer:* $S\approx0.505\ \Omega$.
- *Method:* $S=\dfrac{I_g G}{I-I_g}=\dfrac{0.01\cdot50}{0.99}$.

**Q8. Voltmeter series resistance.** Same galvanometer, to read $10$ V.
- *Answer:* $R=9950\ \Omega$.
- *Method:* $R=\dfrac{V}{I_g}-G$.

**Q9. Coil torque.** A $100$-turn coil of area $0.01$ m$^2$ carries $2$ A in a $0.5$ T field, its normal at $60^\circ$ to $B$. Find torque.
- *Answer:* $\tau\approx0.87$ N m.
- *Method:* $\tau=NIAB\sin60^\circ=100\cdot2\cdot0.01\cdot0.5\cdot0.866$.

**Q10. Dipole on the axis.** A bar magnet of moment $M=2$ A m$^2$. Find the field on its axis at $0.2$ m, and on the equator at the same distance.
- *Answer:* axial $5\times10^{-5}$ T; equatorial $2.5\times10^{-5}$ T.
- *Method:* $\dfrac{\mu_0}{4\pi}\dfrac{2M}{r^3}$ and $\dfrac{\mu_0}{4\pi}\dfrac{M}{r^3}$ with $\mu_0/4\pi=10^{-7}$.

**Q11. Velocity selector.** Crossed fields $E=2000$ V/m and $B=0.5$ T. Speed of undeflected particles?
- *Answer:* $4\times10^3$ m/s.
- *Method:* $v=E/B$.

**Q12. Accelerated proton.** A proton accelerated through $1$ kV enters a $0.1$ T field perpendicular to it. Find its radius.
- *Answer:* $r\approx4.6\times10^{-2}$ m.
- *Method:* $r=\dfrac{1}{B}\sqrt{\dfrac{2mV}{q}}$.

**Q13. Solenoid.** A long solenoid with $1000$ turns per metre carries $2$ A. Find the field inside.
- *Answer:* $B\approx2.5\times10^{-3}$ T.
- *Method:* $\mu_0 n I$.

**Q14. Dipole energy.** A dipole with $m=0.5$ A m$^2$ in a $0.2$ T field at $30^\circ$. Find the torque and potential energy.
- *Answer:* $\tau=0.05$ N m, $U\approx-0.087$ J.
- *Method:* $\tau=mB\sin\theta$, $U=-mB\cos\theta$.

**Q15. Statement check (materials).** A paramagnetic sample's susceptibility at $300$ K is $\chi$. At $600$ K, the susceptibility is about $\chi/2$.
- *Answer:* True (Curie law).
- *Method:* $\chi\propto 1/T$.

## 6 Constants and values often needed

- $\mu_0=4\pi\times10^{-7}$ T m/A; $\mu_0/4\pi=10^{-7}$ T m/A.
- $e=1.6\times10^{-19}$ C; $m_e=9.1\times10^{-31}$ kg; $m_p\approx1.67\times10^{-27}$ kg.
- Ampere definition: $2\times10^{-7}$ N/m.
- $1\ \text{G}=10^{-4}$ T.
- Bohr magneton $\mu_B\approx9.27\times10^{-24}$ J/T.
- Earth's surface field: typically tens of microtesla (about $25$–$65\ \mu$T) (verify).
- Curie temperature of iron about $1043$ K (verify if needed; not usually required).
- Useful combinations: $\mu_0 I/2\pi=2\times10^{-7}I$ (per metre), $\mu_0/4\pi\cdot 2=2\times10^{-7}$.

## Source URLs

- https://www.vedantu.com/jee-main/physics-magnetic-effects-of-current-and-magnetism
- https://www.cracku.in/magnetic-effects-and-magnetism-formulas-for-jee
- https://www.aakash.ac.in/jee-main-physics-formulas/magnetic-effects-of-current-formulas
- https://www.esaral.com/moving-charges-and-magnetism-class-12-notes
- https://learn.careers360.com/physics/magnetic-effects-of-current-and-magnetism-chapter
- https://www.careers360.com/physics/magnetism-and-matter-chapter-pge
- https://www.pw.live/iit-jee/exams/magnetism-and-matter-diagram-jee-main-and-advanced
- https://edu-physics.com/pyqs/magnetism-and-matter/
- https://allen.in/jee/physics/class-12-chapter-4-moving-charges-and-magnetism
- https://allen.in/jee/physics/class-12-chapter-5-magnetism-and-matter
- https://www.pw.live/iit-jee/exams/jee-mains-deleted-syllabus
- https://motion.ac.in/examinfo/jee-main-reduced-or-deleted-syllabus-topics/
- https://engineering.careers360.com/articles/jee-main-reduced-syllabus
