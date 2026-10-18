// JEE Main Physics, Magnetic Effects of Current and Magnetism: long concept sheet. Build with: node tools/notes/build_sheet.mjs phy/magnetic-effects --dpi 55
// Sources: Opus brief content/learn/research/jee_main/phy/magnetic-effects.md + Haiku notes magnetic-effects-concepts.md; every formula and example re-derived (numbers rechecked in Python).
// Left out on purpose: Earth's magnetism (marked verify in the brief). The concept notes' voltmeter example (9950 ohm) was wrong; meter conversions live in the Current Electricity sheet.
// Figures come from ./figs/phy-magnetic-effects.mjs. Pages are packed automatically (autopage.mjs).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/phy-magnetic-effects.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Moving charges make magnetic fields and feel magnetic forces. The sheet builds the field of wires, loops and solenoids, follows charges and currents in a field, explains the moving-coil galvanometer, and ends with bar magnets and the three kinds of magnetic material. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Moving Charges and Magnetism; Magnetism and Matter'],
  scope: 'Biot-Savart law · Ampere\'s law, solenoid, toroid · force on a moving charge · cyclotron · force on a current · parallel wires · torque on a loop · moving-coil galvanometer · bar magnet as a dipole · dia-, para- and ferromagnetism.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Magnetic field of a current: Biot-Savart law')}
${DEF('Biot-Savart law', r`Every small element $I\,d\vec l$ of a current makes a field $d\vec B=\dfrac{\mu_0}{4\pi}\dfrac{I\,d\vec l\times\hat r}{r^2}$ at a point a vector $\vec r$ away. The field of a whole wire is the sum (integral) over its elements. Here $\mu_0=4\pi\times10^{-7}$ T m/A, so $\dfrac{\mu_0}{4\pi}=10^{-7}$ T m/A.`)}
${SPLIT(G.wireField_s, C(r`<ul class="cl">
<li><b>Direction.</b> Right-hand thumb rule: thumb along the current in a straight wire, fingers curl the way $\vec B$ circulates. For a loop, curl the fingers along the current and the thumb gives $\vec B$ through the loop.</li>
<li>$dB$ is zero along the line of the element ($\sin\theta=0$): a straight lead that points at the observation point adds nothing.</li>
<li>Field strength falls as $1/r^2$ for an element, so a long straight wire gives only $1/r$ because many elements add up.</li>
</ul>`), 62)}
${grid(3,
  F('Finite straight wire', r`$B=\dfrac{\mu_0I}{4\pi d}(\sin\phi_1+\sin\phi_2)$`, r`$d$ = perpendicular distance; $\phi_1,\phi_2$ = angles from that perpendicular to the two ends`),
  F('Infinite wire', r`$B=\dfrac{\mu_0I}{2\pi d}$`, r`both angles $90^\circ$; a semi-infinite wire, at a point level with its end, gives half: $\dfrac{\mu_0I}{4\pi d}$`),
  F('Circular arc, at the centre', r`$B=\dfrac{\mu_0I\theta}{4\pi R}$`, r`$\theta$ in radians; full loop of $N$ turns $\dfrac{\mu_0NI}{2R}$, semicircle $\dfrac{\mu_0I}{4R}$`))}
${SPLIT(G.loopField_s, [F('Loop on its axis', r`$B=\dfrac{\mu_0NIR^2}{2(R^2+x^2)^{3/2}}$`, r`$x=0$ gives the centre value; $x\gg R$ gives $\dfrac{\mu_0}{2\pi}\dfrac{NI\pi R^2}{x^3}$, the dipole field with moment $NI\pi R^2$`),
  T('Centre of common shapes (current $I$)', ['Shape', 'Field'], [
    [r`Semicircle, radius $R$`, r`$\mu_0I/4R$`],
    [r`Quarter circle`, r`$\mu_0I/8R$`],
    [r`Square, side $a$`, r`$2\sqrt2\,\mu_0I/\pi a$`],
    [r`Equilateral triangle, side $a$`, r`$9\mu_0I/2\pi a$`]])].join(''), 62)}
${DERIVE('Finite wire from Biot-Savart', [
  [r`$dB=\dfrac{\mu_0I}{4\pi}\dfrac{dl\,\sin\theta}{r^2}$`, r`element at distance $r$, angle $\theta$ to the line from the element to the point`],
  [r`$l=d\tan\phi,\ r=\dfrac{d}{\cos\phi},\ \sin\theta=\cos\phi\ \Rightarrow\ dB=\dfrac{\mu_0I}{4\pi d}\cos\phi\,d\phi$`, r`change the variable to the angle $\phi$ from the perpendicular`],
  [r`$B=\dfrac{\mu_0I}{4\pi d}\displaystyle\int_{-\phi_1}^{\phi_2}\cos\phi\,d\phi=\dfrac{\mu_0I}{4\pi d}(\sin\phi_1+\sin\phi_2)$`, r`infinite wire: $\phi_1=\phi_2=90^\circ$`]], true)}
${STEPS('Composite wire shapes', [
  r`Split the wire into straight pieces and arcs. A piece whose line passes through the point gives zero.`,
  r`Use $\dfrac{\mu_0I}{4\pi d}(\sin\phi_1+\sin\phi_2)$ for a straight piece and $\dfrac{\mu_0I\theta}{4\pi R}$ for an arc.`,
  r`Give each piece its direction (into or out of the page, by the thumb rule) and add with signs.`])}
${grid(2,
  box('trap', 'Trap', r`<p>Do not count a segment that lies along the line through the point: its field there is zero. Also, $\mu_0/4\pi$ is $10^{-7}$, not $4\pi\times10^{-7}$.</p>`),
  QC(r`A wire carries $2$ A along a semicircle of radius $0.1$ m, with straight leads that pass through the centre. Field at the centre?`, r`the leads give zero; the arc gives $\dfrac{\mu_0I}{4R}=\dfrac{4\pi\times10^{-7}\times2}{0.4}\approx6.3\times10^{-6}$ T.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, "Ampere's law: wire, solenoid and toroid")}
${DEF("Ampere's circuital law", r`The line integral of $\vec B$ round any closed loop equals $\mu_0$ times the current passing through the loop, $\oint\vec B\cdot d\vec l=\mu_0I_{enc}$. It is always true; it <b>finds</b> $B$ only when symmetry makes $B$ constant (or zero) along the chosen loop.`)}
${SPLIT(G.solenoid, [PTS('Solenoid and toroid', [
  r`A long solenoid has a uniform field along its axis inside and almost none outside. At the centre of one end the field is half the interior value.`,
  r`A toroid is a solenoid bent into a ring: the field is confined to the ring (zero in the hole and outside) and falls as $1/r$ across the turns.`
])].join(''), 96)}
${T("Standard results from Ampere's law", ['Source', 'Field'], [
  [r`Long straight wire, distance $r$`, r`$B=\dfrac{\mu_0I}{2\pi r}$`],
  [r`Inside a thick wire of radius $a$ (uniform current), $r<a$`, r`$B=\dfrac{\mu_0Ir}{2\pi a^2}$, rising linearly; equals the outside value at $r=a$`],
  [r`Long solenoid, $n$ turns per metre`, r`$B=\mu_0nI$ inside; $\tfrac12\mu_0nI$ at an end; $\approx0$ outside`],
  [r`Toroid, $N$ turns in all, at radius $r$`, r`$B=\dfrac{\mu_0NI}{2\pi r}$ inside the ring; $0$ outside and in the hole`]])}
${DERIVE('Solenoid from a rectangular Amperian loop', [
  [r`$\oint\vec B\cdot d\vec l=Bl$`, r`the loop has a side of length $l$ inside, along the axis; the outside side has $B\approx0$ and the two ends are perpendicular to $\vec B$`],
  [r`$I_{enc}=nlI$`, '$nl$ turns cross the loop'],
  [r`$Bl=\mu_0nlI\ \Rightarrow\ B=\mu_0nI$`, 'independent of the position inside and of the radius']], true)}
${grid(2,
  WHY(r`<p>Inside a long solenoid every turn adds to the field along the axis, while outside the fields of the two sides of each turn nearly cancel. The longer the solenoid compared with its radius, the better the uniform-field result holds.</p>`),
  box('trap', 'Trap', r`<p>Toroid: $B=\mu_0nI$ with $n=N/2\pi r$ holds <b>inside the ring only</b>; outside it, and in the hole, $B=0$. Solenoid: use $n$ (turns per metre), not the total turns $N$.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'A charge in electric and magnetic fields')}
${DEF('Lorentz force', r`A charge $q$ moving with velocity $\vec v$ in fields $\vec E$ and $\vec B$ feels $\vec F=q(\vec E+\vec v\times\vec B)$. The magnetic part $qvB\sin\theta$ is perpendicular to both $\vec v$ and $\vec B$, so it bends the path but does <b>no work</b>: the speed and the kinetic energy do not change.`)}
${SPLIT(G.chargeCircle, [PTS('Paths in a uniform field', [
  r`$\vec v\perp\vec B$: a circle. The magnetic force is the centripetal force, $qvB=\dfrac{mv^2}{r}$.`,
  r`$\vec v$ at an angle $\theta$ to $\vec B$: a helix. $v\sin\theta$ turns the circle, $v\cos\theta$ carries the charge along the field at constant speed.`,
  r`$\vec v\parallel\vec B$: no force, straight line.`,
  r`The period does not depend on the speed or the radius: faster charges go round a bigger circle in the same time.`
])].join(''), 96)}
${grid(3,
  F('Radius of the circle', r`$r=\dfrac{mv}{qB}=\dfrac{p}{qB}=\dfrac{\sqrt{2mK}}{qB}$`, r`accelerated through $V$ from rest: $r=\dfrac1B\sqrt{\dfrac{2mV}{q}}$`),
  F('Period and frequency', r`$T=\dfrac{2\pi m}{qB},\ \ f=\dfrac{qB}{2\pi m}$`, r`$\omega=\dfrac{qB}{m}$, independent of $v$ and $r$`),
  F('Helix', r`pitch $=\dfrac{2\pi mv\cos\theta}{qB}$<br>radius $=\dfrac{mv\sin\theta}{qB}$`, r`$\theta$ between $\vec v$ and $\vec B$`))}
${grid(3,
  F('Velocity selector', r`$qE=qvB\ \Rightarrow\ v=\dfrac EB$`, r`only the speed matters: charge and mass drop out; $\vec E$, $\vec B$, $\vec v$ mutually perpendicular`),
  F('Field region of width $d$', r`$\sin\theta=\dfrac dr$`, r`deflection angle on leaving, for $d<r$; time in the field $t=\dfrac{\theta m}{qB}$`),
  F('Same speed, same $V$ or same $K$', r`same $V$: $r\propto\sqrt{m/q}$<br>same $K$: $r\propto\sqrt m/q$`, r`proton : deuteron : $\alpha$ at the same $V$ is $1:\sqrt2:\sqrt2$; at the same $K$ it is $1:\sqrt2:1$`))}
${SPLIT(G.cyclotron_s, [PTS('Cyclotron', [
  r`Two D-shaped dees in a field $B$ with an alternating voltage across the gap. The particle crosses the gap twice a turn and is accelerated each time. Since the orbit time is fixed, a fixed voltage frequency $f=\dfrac{qB}{2\pi m}$ stays in step as the radius grows.`,
  r`Final energy $K_{max}=\dfrac{q^2B^2R^2}{2m}$ for outer radius $R$. It depends on $B$ and $R$, not on the accelerating voltage; the voltage only sets how many turns it takes.`
])].join(''), 62)}
${grid(2,
  box('trap', 'Trap', r`<p>A magnetic field cannot speed a charge up. If a question asks for the work done or the change of kinetic energy in a pure magnetic field, the answer is zero. The force on an electron is opposite to that on a proton for the same $\vec v$ and $\vec B$.</p>`),
  MEM(r`<p>Left-hand (Fleming) rule: first finger $\vec B$, second finger current (or the motion of a positive charge), thumb the force $\vec F$.</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Force on a current, parallel wires and torque on a loop')}
${DEF('Force on a conductor', r`A straight wire of length $l$ carrying $I$ in a uniform field feels $\vec F=I\,\vec l\times\vec B$, with magnitude $BIl\sin\theta$. It is the sum of the Lorentz forces on the moving charges inside the wire.`)}
${SPLIT(G.forceWire, [PTS('Using it', [
  r`For a wire of any shape in a <b>uniform</b> field, use the straight line joining its two ends: $\vec F=I\,\vec L_{eff}\times\vec B$. A semicircle of radius $R$ therefore feels $2IRB$ (perpendicular to the diameter).`,
  r`A closed loop in a uniform field has <b>zero</b> net force, but it can have a torque.`,
  r`Two parallel wires: each sits in the field of the other. Currents in the same direction attract; opposite directions repel.`
])].join(''), 96)}
${grid(3,
  F('Force on a wire', r`$F=BIl\sin\theta$`, r`$\theta$ between the wire and $\vec B$`),
  F('Two parallel wires', r`$\dfrac Fl=\dfrac{\mu_0I_1I_2}{2\pi d}$`, r`the ampere: $2\times10^{-7}$ N/m for $1$ A in each of two wires $1$ m apart`),
  F('Loop as a dipole', r`$\vec m=NI\vec A$`, r`A m$^2$; direction along the normal by the right-hand rule (curl fingers along $I$)`))}
${grid(3,
  F('Torque on a loop', r`$\vec\tau=\vec m\times\vec B$<br>$\tau=NIAB\sin\theta$`, r`$\theta$ between the <b>normal</b> and $\vec B$, not between the plane and $\vec B$`),
  F('Potential energy', r`$U=-\vec m\cdot\vec B=-mB\cos\theta$`, r`$\theta=0$ stable ($-mB$), $\theta=\pi$ unstable ($+mB$); work to turn it $W=mB(\cos\theta_1-\cos\theta_2)$`),
  F('Rotating charge', r`$m=\dfrac{q\omega R^2}{2}=\dfrac{q}{2M}L$`, r`charge $q$ of mass $M$ circling at angular speed $\omega$ gives $I=\dfrac{q\omega}{2\pi}$; for an electron orbit $\mu=\dfrac{e}{2m_e}L$`))}
${C(r`<p><b>Moving-coil galvanometer.</b> A coil of $N$ turns, area $A$, hangs in the radial field of curved pole pieces. The field is always in the plane of the coil, so the torque is the maximum $NIAB$ at every deflection; a spring gives a restoring torque $k\phi$. At rest $NIAB=k\phi$, so the deflection is proportional to the current and the scale is uniform.</p>`)}
${grid(3,
  F('Current sensitivity', r`$\dfrac{\phi}{I}=\dfrac{NAB}{k}$`, r`more turns, stronger field, weaker spring`),
  F('Voltage sensitivity', r`$\dfrac{\phi}{V}=\dfrac{NAB}{kR}$`, r`$R$ = coil resistance; doubling $N$ doubles $R$ too, so voltage sensitivity does not rise`),
  F('Meters', r`ammeter: shunt $S=\dfrac{I_gG}{I-I_g}$<br>voltmeter: $R=\dfrac{V}{I_g}-G$`, r`shunt small and in parallel, series resistance large; worked out in the Current Electricity sheet`))}
${grid(2,
  box('trap', 'Trap', r`<p>Torque on a coil: the angle is between the area vector (normal) and $\vec B$. When the field lies in the plane of the coil the normal is at $90^\circ$, so the torque is the maximum. Convert areas to m$^2$ first (cm$^2\times10^{-4}$).</p>`),
  LINK(r`<p>A current loop is the magnetic twin of the electric dipole: $\tau=mB\sin\theta$ and $U=-mB\cos\theta$ have the same form as $\tau=pE\sin\theta$ and $U=-pE\cos\theta$ in <b>Electrostatics</b>.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Bar magnet and the magnetic dipole')}
${DEF('Magnetic dipole', r`A bar magnet behaves like a current loop or a short solenoid: it has a magnetic moment $\vec M$ pointing from its S pole to its N pole (inside the magnet). Isolated poles do not exist; the field lines are closed loops, so the net flux through any closed surface is zero, $\oint\vec B\cdot d\vec A=0$.`)}
${SPLIT(G.barMagnet_s, C(r`<ul class="cl">
<li>Field lines leave at N, enter at S, and continue through the magnet from S to N.</li>
<li>For a magnet of pole strength $m_p$ and length $2l$, $M=m_p\cdot2l$. Cut it <b>across</b>: each half has the same $m_p$ but half the length. Cut it <b>along</b>: half the pole strength, same length. Either way each piece has $M/2$.</li>
<li>As a solenoid: $M=NIA$ (turns times current times area).</li>
</ul>`), 62)}
${grid(3,
  F('On the axis (far field)', r`$B=\dfrac{\mu_0}{4\pi}\dfrac{2M}{r^3}$`, r`along $\vec M$; $r\gg$ length of the magnet`),
  F('On the equatorial line', r`$B=\dfrac{\mu_0}{4\pi}\dfrac{M}{r^3}$`, r`opposite to $\vec M$; half the axial value at the same $r$`),
  F('In a uniform field', r`$\tau=MB\sin\theta,\ \ U=-MB\cos\theta$`, r`small oscillations: $T=2\pi\sqrt{\dfrac{I}{MB}}$ ($I$ = moment of inertia)`))}
${grid(2,
  box('key', 'Key idea', r`<p>The magnetic dipole field has the same shape as the electric dipole field: axial $2\times$ equatorial, both falling as $1/r^3$. Only the constants change, $\dfrac{1}{4\pi\varepsilon_0}p\to\dfrac{\mu_0}{4\pi}M$.</p>`),
  QC(r`Which is stronger at the same distance, the field on the axis or on the equator of a short bar magnet?`, r`the axial field, by a factor of $2$.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Magnetic materials')}
${DEF('Magnetisation and susceptibility', r`A material in a field $\vec H$ gets a magnetisation $\vec M=\chi\vec H$ and the total field is $\vec B=\mu_0(\vec H+\vec M)=\mu_0\mu_r\vec H$, with $\mu_r=1+\chi$. $\chi$ (susceptibility) is a pure number and sorts the materials into three classes.`)}
${T('Dia-, para- and ferromagnetism', ['Property', 'Diamagnetic', 'Paramagnetic', 'Ferromagnetic'], [
  [r`Susceptibility $\chi$`, 'small, negative', 'small, positive', r`large and positive ($\gg1$)`],
  [r`Relative permeability $\mu_r$`, r`slightly below $1$`, r`slightly above $1$`, r`much greater than $1$`],
  ['In a field', 'weakly repelled; moves to the weaker field', 'weakly attracted; moves to the stronger field', 'strongly attracted'],
  ['Effect of temperature', 'almost none', r`falls with $T$: $\chi=C/T$ (Curie law)`, r`becomes paramagnetic above the Curie temperature`],
  ['Examples', 'bismuth, copper, gold, silver, lead, water', 'aluminium, sodium, calcium, oxygen, platinum', 'iron, cobalt, nickel, gadolinium, alnico']])}
${SPLIT(G.hysteresis, [PTS('Hysteresis in a ferromagnet', [
  r`Carry the field $H$ up and down and $B$ lags behind: after $H$ returns to zero some $B$ remains, the <b>retentivity</b> $B_r$; a reverse field, the <b>coercivity</b> $H_c$, is needed to bring $B$ to zero.`,
  r`The area of the loop is the energy lost per unit volume per cycle, as heat.`,
  r`<b>Soft iron</b>: narrow loop, low retentivity and low coercivity, little loss; used for electromagnet and transformer cores. <b>Steel</b>, alnico: wide loop, high retentivity and coercivity; used for permanent magnets.`
])].join(''), 96)}
${grid(2,
  box('trap', 'Trap', r`<p>Diamagnetic $\chi$ is negative, paramagnetic positive. A paramagnet's susceptibility halves when its absolute temperature doubles. Above the Curie temperature a ferromagnet is only paramagnetic. A superconductor is a perfect diamagnet, $\chi=-1$.</p>`),
  WHY(r`<p>In a ferromagnet, groups of atoms (domains) have their moments lined up. A field makes domains aligned with it grow and the others rotate, so $B$ is enormously larger than in vacuum; heating beyond the Curie point destroys the alignment.</p>`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex('Square loop', r`<p>A single-turn square loop of side $0.2$ m carries $5$ A. Field at its centre?</p>`, r`each side gives $\mu_0I\sqrt2/2\pi a$; four sides: $\dfrac{2\sqrt2\,\mu_0I}{\pi a}\approx2.8\times10^{-5}$ T`),
  ex('Proton in a field', r`<p>A proton moves at $10^6$ m/s perpendicular to $0.5$ T. Radius and period?</p>`, r`$r=\dfrac{mv}{qB}\approx2.1\times10^{-2}$ m; $T=\dfrac{2\pi m}{qB}\approx1.3\times10^{-7}$ s`))}
${grid(2,
  ex('Helical path', r`<p>An electron enters a $0.01$ T field at $3\times10^6$ m/s, $60^\circ$ to the field. Pitch?</p>`, r`$\dfrac{2\pi mv\cos60^\circ}{qB}\approx5.4\times10^{-3}$ m`),
  ex('Accelerated proton', r`<p>A proton accelerated from rest through $1$ kV enters a $0.1$ T field perpendicularly. Radius?</p>`, r`$r=\dfrac1B\sqrt{\dfrac{2mV}{q}}\approx4.6\times10^{-2}$ m`))}
${grid(2,
  ex('Deflection angle', r`<p>A particle with orbit radius $2$ cm enters a $1$ cm wide field region perpendicular to its velocity. By what angle is it deflected?</p>`, r`$\sin\theta=\dfrac dr=\dfrac12$, so $\theta=30^\circ$`),
  ex('Parallel wires', r`<p>Two long wires $10$ cm apart carry $5$ A and $3$ A in opposite directions. Force per metre?</p>`, r`$2\times10^{-7}\times15/0.1=3\times10^{-5}$ N/m, repulsive`))}
${grid(2,
  ex('Torque on a coil', r`<p>A $100$-turn coil of area $0.01\ \text{m}^2$ carries $2$ A in a $0.5$ T field; its normal makes $60^\circ$ with the field. Torque?</p>`, r`$\tau=NIAB\sin60^\circ=100\times2\times0.01\times0.5\times0.866\approx0.87$ N m`),
  ex('Galvanometer', r`<p>$N=100$, $A=1\ \text{cm}^2$, $B=0.2$ T, $k=10^{-6}$ N m/rad. Current sensitivity?</p>`, r`$NAB/k=100\times10^{-4}\times0.2/10^{-6}=2000$ rad/A`))}
${grid(2,
  ex('Bar magnet fields', r`<p>$M=2\ \text{A m}^2$. Fields on the axis and on the equator at $0.2$ m?</p>`, r`$\dfrac{\mu_0}{4\pi}\dfrac{2M}{r^3}=5\times10^{-5}$ T; $\dfrac{\mu_0}{4\pi}\dfrac{M}{r^3}=2.5\times10^{-5}$ T`),
  ex('Dipole energy', r`<p>A dipole of $0.5\ \text{A m}^2$ lies at $30^\circ$ to a $0.2$ T field. Torque and potential energy?</p>`, r`$\tau=mB\sin30^\circ=0.05$ N m; $U=-mB\cos30^\circ\approx-0.087$ J`))}
${grid(2,
  ex('Cyclotron', r`<p>A proton cyclotron has $B=1$ T and dee radius $0.5$ m. Resonance frequency and final energy?</p>`, r`$f=\dfrac{qB}{2\pi m}\approx15$ MHz; $K=\dfrac{q^2B^2R^2}{2m}\approx1.9\times10^{-12}$ J $\approx12$ MeV`),
  ex('Velocity selector', r`<p>Crossed fields $E=2000$ V/m and $B=0.5$ T. Which speed passes undeflected?</p>`, r`$v=\dfrac EB=4\times10^3$ m/s, whatever the charge`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Which way does each piece's field point (thumb rule)? Is the angle measured from the normal or the plane? Is the charge positive or an electron? Are areas in m$^2$?</p>`)}
<ul class="check">
  <li>Wire $\mu_0I/2\pi d$; arc $\mu_0I\theta/4\pi R$; loop centre $\mu_0NI/2R$; solenoid $\mu_0nI$; toroid $\mu_0NI/2\pi r$ inside only.</li>
  <li>$F=q\vec v\times\vec B$ does no work; $r=mv/qB$, $T=2\pi m/qB$; helix pitch uses $v\cos\theta$; velocity selector $v=E/B$.</li>
  <li>$F=BIl\sin\theta$; closed loop in a uniform field: zero force; parallel currents attract, $F/l=\mu_0I_1I_2/2\pi d$.</li>
  <li>$m=NIA$, $\tau=mB\sin\theta$ ($\theta$ from the normal), $U=-mB\cos\theta$; galvanometer $\phi/I=NAB/k$.</li>
  <li>Bar magnet: axial $2M\cdot10^{-7}/r^3$, equatorial $M\cdot10^{-7}/r^3$ (SI; opposite direction, half the size).</li>
  <li>Dia $\chi<0$ small; para $\chi>0$ small, $\chi\propto1/T$; ferro $\chi\gg1$, paramagnetic above the Curie temperature; soft iron for cores, steel for magnets.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Magnetic Effects of Current & Magnetism', meta })
