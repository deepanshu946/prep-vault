---
chapter: magnetic-effects
name: Magnetic Effects of Current & Magnetism
nta_topics: ["Magnetic Effects of Current and Magnetism: Biot-Savart law and its application to current carrying circular loop; Ampere's law and its applications to infinitely long current carrying straight wire and solenoid; force on a moving charge in uniform magnetic and electric fields; force on a current-carrying conductor in a uniform magnetic field; force between two parallel current-carrying conductors, definition of ampere; torque experienced by a current loop in uniform magnetic field; moving coil galvanometer, its sensitivity and conversion to ammeter and voltmeter; current loop as a magnetic dipole and its magnetic dipole moment; bar magnet as an equivalent solenoid, magnetic field lines; magnetic field due to a magnetic dipole (bar magnet) along its axis and perpendicular to its axis; torque on a magnetic dipole in a uniform magnetic field; para-, dia- and ferromagnetic substances with examples, effect of temperature on magnetic properties (verify)"]
ncert: ["XII: Moving Charges and Magnetism; Magnetism and Matter"]
reference_books: ["Vol 2: Magnetic Field; Magnetic Field due to a Current; Permanent Magnets; Magnetic Properties of Matter"]
tier: high
confidence: high
---
## Subtopics
- Biot–Savart and Ampère: wire, arc, loop, solenoid, toroid.
- Force on a moving charge: circular/helical motion, crossed fields.
- Force on conductors, parallel wires, torque on loop.
- Moving coil galvanometer.
- Magnetism and matter: bar magnet, dipole fields, dia/para/ferro.

## Must-know formulas
**Biot–Savart** — $d\vec B=\frac{\mu_0}{4\pi}\frac{I\,d\vec l\times\hat r}{r^2}$, $\mu_0=4\pi\times10^{-7}$ T m/A
**Finite wire** — $B=\frac{\mu_0I}{4\pi d}(\sin\phi_1+\sin\phi_2)$ — angles from the perpendicular foot.
**Infinite wire** — $B=\frac{\mu_0I}{2\pi d}$
**Loop centre / arc** — $B=\frac{\mu_0I}{2R}$; arc of angle $\theta$: $\frac{\mu_0I\theta}{4\pi R}$
**Loop axis** — $B=\frac{\mu_0IR^2}{2(R^2+x^2)^{3/2}}$
**Solenoid / toroid** — $B=\mu_0nI$; toroid $\frac{\mu_0NI}{2\pi r}$
**Lorentz force** — $\vec F=q(\vec E+\vec v\times\vec B)$
**Circular motion** — $r=\frac{mv}{qB}=\frac{p}{qB}=\frac{\sqrt{2mK}}{qB}$, $T=\frac{2\pi m}{qB}$
**Helix pitch** — $p=v\cos\theta\cdot\frac{2\pi m}{qB}$
**Velocity selector** — $v=E/B$
**Force on wire** — $\vec F=I\vec l\times\vec B$
**Parallel wires** — $\frac Fl=\frac{\mu_0I_1I_2}{2\pi d}$ (attract if same direction)
**Magnetic moment** — $\vec m=NI\vec A$; torque $\vec\tau=\vec m\times\vec B$; $U=-\vec m\cdot\vec B$
**Galvanometer** — $NIAB=k\phi$; current sensitivity $\frac\phi I=\frac{NAB}{k}$
**Bar magnet fields** — axial $\frac{\mu_0}{4\pi}\frac{2m}{r^3}$, equatorial $\frac{\mu_0}{4\pi}\frac{m}{r^3}$
**Magnetisation** — $B=\mu_0(H+M)$, $\chi=M/H$, $\mu_r=1+\chi$
**Curie law** — $\chi=\frac{C}{T}$ (paramagnets)

## Standard results and shortcuts
- Orbital electron magnetic moment: $\mu=\frac{e}{2m}L$; Bohr magneton $\frac{eh}{4\pi m}$.
- Magnetic force does no work; speed constant.
- Closed loop in uniform B: net force zero, torque $mB\sin\theta$.
- Signs: diamagnetic $\chi<0$ small; paramagnetic $\chi>0$ small; ferromagnetic $\chi\gg1$, becomes paramagnetic above Curie temperature.
- Ammeter/voltmeter conversion formulas: see current-electricity.

## Method templates
- Composite wire shapes: add straight-segment and arc contributions with directions (into/out of page).
- Charged particle entering field region: find r, compare with region width for deflection angle.
- Coil in field: torque = $NIAB\sin\theta$, $\theta$ between normal and B.

## Common traps
- Angle in torque is between the area vector (normal) and B, not the plane.
- Point on the line of a straight wire gets B = 0 from that segment.
- Period of circular motion is independent of speed.
- Current sensitivity increase does not always increase voltage sensitivity (depends on R).

## How JEE Main asks it
Very frequent: B at centre of composite loops, charged particle radius/period, force between wires, torque on rectangular coil with given orientation, galvanometer conversion, magnetic material statements.

## PYQ evidence
90 tagged: biot-savart-ampere 27, force-on-conductor 25, force-on-charge 18, galvanometer 11, magnetism-matter 9.
- jee_main-20190409s1-q22: "A rectangular coil (Dimension 5 cm × 2.5 cm) with 100 turns, carrying a current of 3 A in the clock-wise direction, is kept centered at the origin and in the X – Z plane. A magnetic f..."
- jee_main-20190409s2-q21: "A moving coil galvanometer has a coil with 175 turns and area $1 \, cm^2$. It uses a torsion band of torsion constant $10^{-6} \, N \, m/rad$ The coil is placed in a magnetic field B parall..."
- jee_main-20190410s1-q17: "A moving coil galvanometer allows a full scale current of $10^{-4}$ A. A series resistance of $2 \times 10^{4}$ Ω is required to convert the galvanometer into a voltmeter of range 0 – 5 V..."
- Note: jee_main-20190409s2-q20 (mutual flux between coils) is tagged biot-savart-ampere but is really mutual inductance (emi-ac): tag looks wrong.

## Figures worth drawing
- Field around wire (right-hand rule). Loop and solenoid field lines. Charged particle helix. Hysteresis loop (soft vs hard iron). Moving coil galvanometer with radial field.

## Needs verification
- NTA wording on "effect of temperature on magnetic properties" and whether hysteresis is still listed (recalled).
- Earth's magnetism (dip, declination) likely removed from the 2024+ list; not included above.
