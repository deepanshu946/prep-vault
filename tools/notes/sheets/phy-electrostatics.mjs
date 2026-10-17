// JEE Main Physics, Electrostatics: long concept sheet. Build and check with: node tools/notes/build_sheet.mjs phy/electrostatics
// Sources: Opus brief content/learn/research/jee_main/phy/electrostatics.md + Haiku notes electrostatics-concepts.md; every formula and example re-derived here.
// Figures come from ./figs/phy-electrostatics.mjs (drawn with tools/notes/figlib.mjs). Pages are packed automatically (autopage.mjs).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, FIGROW, SPLIT, PTS, WHY, QC } from '../blocks.mjs'
import * as G from './figs/phy-electrostatics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Charges at rest: the force between them, the field and potential they make, how Gauss\'s law gives the field of symmetric bodies, how conductors behave, and how capacitors store energy. Each idea is explained first, then the formulas, standard results and traps.',
  refs: ['NCERT XII · Electric Charges and Fields; Electrostatic Potential and Capacitance'],
  scope: 'charge and Coulomb\'s law · superposition · electric field and field lines · dipole · flux and Gauss\'s law · potential and potential energy · conductors · capacitors, dielectrics and energy.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, "Charge and Coulomb's law")}
${DEF("Coulomb's law", r`The force between two stationary point charges acts along the line joining them. It is proportional to the product of the charges and inversely proportional to the square of their separation.`)}
${C(r`<ul class="cl">
<li>Charge is <b>quantised</b> ($q=ne$, $e=1.6\times10^{-19}$ C) and <b>conserved</b>: the total charge of an isolated system never changes. Sharing charge between conductors moves it around; it does not destroy it.</li>
<li>Like charges repel, unlike charges attract. The two forces are equal and opposite (Newton's third law), whatever the charge sizes.</li>
<li>Forces from several charges add as <b>vectors</b> (superposition); a third charge never changes the force between the first two.</li>
<li>In a medium of dielectric constant $K$ the force is divided by $K$.</li>
</ul>`)}
${grid(3,
  F("Coulomb's law", r`$F=\dfrac{kq_1q_2}{r^2}$`, r`$k=\dfrac1{4\pi\varepsilon_0}=9\times10^9$ N m$^2$/C$^2$; $\varepsilon_0=8.85\times10^{-12}$ F/m; repulsive if $q_1q_2>0$`),
  F('In a medium', r`$F=\dfrac{kq_1q_2}{K\,r^2}$`, r`$K=1$ for air or vacuum; water has a large $K$ (about 80), which is why salt dissolves`),
  F('Superposition', r`$\vec F=\vec F_{12}+\vec F_{13}+\dots$`, r`resolve into components first; on a line add with signs`))}
${grid(2,
  F('Third charge in equilibrium', r`like charges: $x=\dfrac{d\sqrt{q_1}}{\sqrt{q_1}+\sqrt{q_2}}$ from $q_1$, between them<br>unlike, $|q_1|<|q_2|$: $x=\dfrac{d\sqrt{|q_1|}}{\sqrt{|q_2|}-\sqrt{|q_1|}}$ from $q_1$, outside, away from $q_2$`, r`from $\dfrac{kq_1}{x^2}=\dfrac{kq_2}{(d\mp x)^2}$; the sign of the third charge does not matter for its own equilibrium`),
  F('Two suspended charged balls', r`$\tan\theta=\dfrac{kq^2}{mg\,r^2},\ \ r=2l\sin\theta$`, r`small $\theta$: $r^3=\dfrac{2kq^2l}{mg}$; each ball: $T\cos\theta=mg$, $T\sin\theta=F$`))}
${grid(2,
  box('trap', 'Trap', r`<p>Force is a vector. For charges at the corners of a square or triangle, resolve and add components. Adding magnitudes, or using $q$ with its sign inside $F=kq_1q_2/r^2$ to get a direction, are the usual errors.</p>`),
  box('key', 'Shortcut', r`<p>Balls hang at the same angle in air and in a liquid when $K=\dfrac{\rho_s}{\rho_s-\rho_l}$: the liquid cuts the force by $K$ and the weight by buoyancy, $mg\to mg(1-\rho_l/\rho_s)$.</p>`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Electric field and field lines')}
${DEF('Electric field', r`The force per unit positive test charge at a point, $\vec E=\vec F/q_0$ (N/C or V/m). It exists whether or not a test charge is there.`)}
${FIGROW(G.fieldPoint_s, G.fieldDipole_s, G.fieldLike_s)}
${C(r`<ul class="cl">
<li>Field lines start on positive charge and end on negative charge (or run to infinity), never cross, and the tangent at a point is the direction of $\vec E$. Where lines are closer, the field is stronger.</li>
<li>Lines leave a conductor's surface at right angles. In electrostatics they never form closed loops.</li>
<li>For many charges the fields add as vectors. For a continuous charge, take a small element $dq$, write its $d\vec E$, let symmetry cancel the components that cancel, and integrate the rest.</li>
</ul>`)}
${grid(3,
  F('Point charge', r`$E=\dfrac{kq}{r^2}$`, r`radial: away from $+q$, towards $-q$`),
  F('Force on a charge', r`$\vec F=q\vec E$`, r`along $\vec E$ for $q>0$, opposite for $q<0$`),
  F('Charge in a uniform field', r`$a=\dfrac{qE}m$`, r`motion like a projectile: across plates $y=\dfrac{qEx^2}{2mv^2}$`))}
${grid(3,
  F('Ring, on its axis', r`$E=\dfrac{kQx}{(R^2+x^2)^{3/2}}$`, r`zero at the centre; maximum $\dfrac{2kQ}{3\sqrt3R^2}$ at $x=\dfrac R{\sqrt2}$`),
  F('Disc, on its axis', r`$E=\dfrac{\sigma}{2\varepsilon_0}\left(1-\dfrac{x}{\sqrt{x^2+R^2}}\right)$`, r`$R\to\infty$ gives the sheet, $\dfrac\sigma{2\varepsilon_0}$`),
  F('Semicircular arc, at the centre', r`$E=\dfrac{2k\lambda}{R}=\dfrac{2kQ}{\pi R^2}$`, r`$\lambda=\dfrac Q{\pi R}$; components along the axis of symmetry add, the others cancel`))}
${DERIVE('Field of a ring on its axis (the pattern for every continuous charge)', [
  [r`$dE=\dfrac{k\,dq}{R^2+x^2}$`, 'each element of the ring is the same distance from the point'],
  [r`$dE_x=dE\cos\alpha=\dfrac{k\,dq}{R^2+x^2}\cdot\dfrac{x}{\sqrt{R^2+x^2}}$`, r`components perpendicular to the axis cancel in pairs`],
  [r`$E=\dfrac{kx}{(R^2+x^2)^{3/2}}\displaystyle\int dq=\dfrac{kQx}{(R^2+x^2)^{3/2}}$`, 'the integral of dq is the total charge']])}
${grid(2,
  WHY(r`<p>Lines cannot cross because $\vec E$ has one direction at each point. They are closer where $E$ is larger because the number of lines through a small area is chosen to be proportional to $E$.</p>`),
  box('trap', 'Trap', r`<p>A field line is not the path of a charge. A released charge follows a line only if the line is straight, because it has inertia and accelerates along the tangent, not along the curve.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Electric dipole')}
${DEF('Electric dipole', r`Two equal and opposite charges $\pm q$ a small distance $d$ apart. Its dipole moment $\vec p=q\vec d$ points from $-q$ to $+q$ (unit C m). Its field falls off as $1/r^3$, faster than a single charge's $1/r^2$, because the two fields almost cancel.`)}
${FIGROW(G.dipoleGeometry, G.dipoleTorque)}
${grid(3,
  F('Field on the axis', r`$E=\dfrac{2kp}{r^3}$`, r`along $\vec p$; far field, $r\gg d$`),
  F('Field on the equatorial line', r`$E=\dfrac{kp}{r^3}$`, r`opposite to $\vec p$; far field`),
  F('Potential', r`$V=\dfrac{kp\cos\theta}{r^2}$`, r`$\theta$ from the axis; $V=0$ on the whole equatorial line`))}
${grid(3,
  F('Torque in a uniform field', r`$\vec\tau=\vec p\times\vec E$<br>$\tau=pE\sin\theta$`, r`turns $\vec p$ towards $\vec E$; the net force is zero`),
  F('Potential energy', r`$U=-\vec p\cdot\vec E=-pE\cos\theta$`, r`$\theta=0$ stable ($-pE$); $\theta=\pi$ unstable ($+pE$)`),
  F('Small oscillations', r`$T=2\pi\sqrt{\dfrac{I}{pE}}$`, r`work to turn from $\theta_1$ to $\theta_2$: $W=pE(\cos\theta_1-\cos\theta_2)$`))}
${grid(2,
  box('trap', 'Trap', r`<p>The $2kp/r^3$ and $kp/r^3$ results hold only for $r\gg d$. The equatorial field points <b>opposite</b> to $\vec p$. In a non-uniform field a dipole also feels a net force, $F=p\,dE/dx$.</p>`),
  QC(r`A dipole lies along a uniform field $E$. How much work turns it through $180^\circ$?`, r`$W=pE(\cos0-\cos\pi)=2pE$.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, "Flux and Gauss's law")}
${DEF("Gauss's law", r`The net electric flux through any closed surface equals the net charge enclosed divided by $\varepsilon_0$: $\oint\vec E\cdot d\vec A=\dfrac{q_{enc}}{\varepsilon_0}$. Flux through a small area is $\Phi=EA\cos\theta$ ($\theta$ between $\vec E$ and the normal).`)}
${C(r`<ul class="cl">
<li>Gauss's law is always true, but it <b>finds</b> $E$ only when symmetry makes $E$ constant (or zero) over the chosen surface.</li>
<li>The flux counts only the <b>enclosed</b> charge, but $\vec E$ on the surface comes from <b>all</b> charges, inside and outside.</li>
<li>Choose the Gaussian surface to match the symmetry: a coaxial cylinder for a line, a pillbox for a sheet, a concentric sphere for a sphere.</li>
</ul>`)}
${FIGROW(G.gaussLine_s, G.gaussSheet_s, G.gaussSphere_s)}
${T('Standard results from Gauss\'s law', ['Charge distribution', 'Field', 'Notes'], [
  ['Infinite line, $\\lambda$ per length', r`$E=\frac{\lambda}{2\pi\varepsilon_0r}=\frac{2k\lambda}r$`, 'radial; falls as $1/r$'],
  ['Infinite sheet, $\\sigma$', r`$E=\frac{\sigma}{2\varepsilon_0}$`, 'same on both sides, independent of distance'],
  ['Two sheets, $+\\sigma$ and $-\\sigma$', r`$E=\frac\sigma{\varepsilon_0}$ between, $0$ outside`, 'a parallel-plate capacitor'],
  ['Surface of a conductor', r`$E=\frac\sigma{\varepsilon_0}$ just outside, $0$ inside`, r`twice the sheet value (the field of the whole body adds)`],
  ['Thin shell or conducting sphere, $Q$, $R$', r`$E=\frac{kQ}{r^2}$ for $r\ge R$; $0$ inside`, 'outside it acts like a point charge at the centre'],
  ['Uniform solid sphere, $Q$, $R$', r`$E=\frac{kQ}{r^2}$ outside; $\frac{kQr}{R^3}$ inside`, 'insulating sphere with charge spread through the volume']])}
${SPLIT(G.gaussGraphs, [
  DERIVE('Inside a uniform solid sphere', [
    [r`$q_{enc}=Q\dfrac{r^3}{R^3}$`, 'charge in the sphere of radius $r$'],
    [r`$E\cdot4\pi r^2=\dfrac{q_{enc}}{\varepsilon_0}$`, 'Gauss, $E$ constant on the sphere'],
    [r`$E=\dfrac{kQr}{R^3}$`, 'linear in $r$']], true)].join(''), 96)}
${grid(3,
  F('Cube, charge at the centre', r`$\Phi_{face}=\dfrac{q}{6\varepsilon_0}$`, r`all six faces equal; total $\dfrac q{\varepsilon_0}$`),
  F('Cube, charge at a corner', r`through the cube: $\dfrac q{8\varepsilon_0}$<br>each far face: $\dfrac q{24\varepsilon_0}$`, r`the three faces that touch the corner get zero flux`),
  F('Disc, charge $q$ on its axis at height $h$', r`$\Phi=\dfrac{q}{2\varepsilon_0}\left(1-\dfrac{h}{\sqrt{h^2+R^2}}\right)$`, r`hemisphere: $\dfrac{q}{2\varepsilon_0}$ ($h\to0$)`))}
${grid(2,
  box('key', 'Key idea', r`<p>Charge outside a closed surface adds no net flux: every line that enters also leaves. That is how a charge at a cube's corner can be split by symmetry into 8 equal cubes.</p>`),
  box('trap', 'Trap', r`<p>$\sigma/2\varepsilon_0$ is for a thin sheet (field on each side). $\sigma/\varepsilon_0$ is just outside a conductor. They differ because the conductor's inside field is zero while a sheet's is not.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Electric potential and potential energy')}
${DEF('Potential', r`The work done per unit charge by an external agent in bringing a positive test charge slowly from infinity to the point: $V=W/q_0$ (volt, J/C). It is a <b>scalar</b>.`)}
${C(r`<ul class="cl">
<li>Potential <b>difference</b> is what matters physically: $V_B-V_A=-\int_A^B\vec E\cdot d\vec l$. The zero of potential is a choice.</li>
<li>$E=-dV/dx$: the field points from high to low potential, and is larger where the potential changes fastest.</li>
<li>Work done by the field moving $q$ from A to B is $q(V_A-V_B)$ and does not depend on the path. <b>Equipotential surfaces</b> are always perpendicular to field lines; no work is done along one.</li>
</ul>`)}
${T('Potential of common bodies (zero at infinity)', ['Body', 'Potential'], [
  ['Point charge', r`$V=\frac{kq}{r}$`],
  ['Ring, on its axis', r`$V=\frac{kQ}{\sqrt{R^2+x^2}}$`],
  ['Thin shell or conducting sphere, $Q$, $R$', r`$V=\frac{kQ}{r}$ for $r\ge R$; $V=\frac{kQ}{R}$ everywhere inside`],
  ['Uniform solid sphere, $Q$, $R$', r`$V=\frac{kQ}{r}$ outside; $V=\frac{kQ(3R^2-r^2)}{2R^3}$ inside; at the centre $\tfrac32\frac{kQ}{R}$`],
  ['Dipole', r`$V=\frac{kp\cos\theta}{r^2}$`],
  ['Infinite line', r`$V=-\frac{\lambda}{2\pi\varepsilon_0}\ln r+\text{const}$ (no zero at infinity)`]])}
${grid(3,
  F('Field and potential', r`$E=-\dfrac{dV}{dx}$<br>$\Delta V=-\displaystyle\int E\,dx$`, r`given $E(x)$ integrate; given $V(x)$ differentiate; check the sign at the end`),
  F('Energy of a pair', r`$U=\dfrac{kq_1q_2}{r}$`, r`positive for like charges, negative for unlike (zero at infinity)`),
  F('Energy of a system', r`$U=k\left(\dfrac{q_1q_2}{r_{12}}+\dfrac{q_2q_3}{r_{23}}+\dfrac{q_1q_3}{r_{13}}\right)$`, r`each pair counted once; $n$ charges give $\frac{n(n-1)}2$ pairs`))}
${grid(3,
  F('Work and speed', r`$W=q\,\Delta V,\ \ \tfrac12mv^2=q\,\Delta V$`, r`an electron accelerated through $V$ volts gains $eV$ joules`),
  F('Closest approach', r`$\tfrac12mv^2=\dfrac{kQq}{r_{min}}$`, r`an $\alpha$ particle fired at a nucleus: speed zero at $r_{min}$`),
  F('Self-energy of a sphere', r`solid: $\dfrac{3kQ^2}{5R}$ · shell or conductor: $\dfrac{kQ^2}{2R}$`, r`work to assemble the charge from infinity; $\tfrac12\varepsilon_0E^2$ integrated over space`))}
${grid(2,
  box('trap', 'Trap', r`<p>Potentials add as <b>scalars with sign</b>; fields add as vectors. $E=0$ does not mean $V=0$ (inside a charged shell $E=0$ but $V=kQ/R$), and $V=0$ does not mean $E=0$ (the midpoint of $+q$ and $-q$).</p>`),
  QC(r`Two charges $+q$ sit at $x=\pm a$. Field and potential at the origin?`, r`$E=0$ (cancels), $V=\dfrac{2kq}{a}$ (adds).`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Conductors in electrostatics')}
${SPLIT(G.shellInduced, [PTS('In equilibrium a conductor has', [
  r`$\vec E=0$ everywhere inside, and the whole body (and its surface) is at <b>one potential</b>`,
  r`any excess charge only on the <b>outer</b> surface; charge crowds at sharp points (large $\sigma$ where the radius is small)`,
  r`field at the surface perpendicular to it, with $E=\sigma/\varepsilon_0$`,
  r`a hollow conductor <b>shields</b> its cavity from outside fields; a charge $q$ placed in the cavity induces $-q$ on the cavity wall and $+q$ on the outer surface`
]), WHY(r`<p>Free charges move until the field they make cancels the applied field inside; any leftover field would keep pushing them. Hence $E=0$ inside and $V$ constant.</p>`)].join(''), 96)}
${grid(3,
  F('Spheres joined by a wire', r`$V_1=V_2$<br>$Q\propto R,\ \ \sigma\propto\dfrac1R$`, r`the smaller sphere has the larger surface charge density and field`),
  F('Concentric shells', r`$V_{inner}=k\left(\dfrac qa-\dfrac qb+\dfrac{q+Q}{c}\right)$`, r`inner sphere $q$, radius $a$; shell radii $b,c$, charge $Q$. Shell earthed: $V_{inner}=kq\left(\dfrac1a-\dfrac1b\right)$`),
  F('Pressure on a charged surface', r`$P=\dfrac{\sigma^2}{2\varepsilon_0}=\tfrac12\varepsilon_0E^2$`, r`outward on a charged conductor (the average of the field just inside and outside)`))}
${box('trap', 'Trap', r`<p>Earthing sets the <b>potential</b> to zero, not the charge. An earthed shell around a charged sphere carries only the induced $-q$ on its inner surface; its outer surface carries nothing.</p>`)}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Capacitors, dielectrics and energy')}
${DEF('Capacitance', r`$C=Q/V$: charge stored per volt. It depends only on the <b>geometry</b> and the medium, never on $Q$ or $V$. Unit farad (F).`)}
${SPLIT(G.slabCapacitor, [
  DERIVE('Parallel plates', [
    [r`$E=\dfrac{\sigma}{\varepsilon_0}=\dfrac{Q}{\varepsilon_0A}$`, 'field between the plates'],
    [r`$V=Ed=\dfrac{Qd}{\varepsilon_0A}$`, 'uniform field'],
    [r`$C=\dfrac QV=\dfrac{\varepsilon_0A}{d}$`, r`with a dielectric filling the gap: $\dfrac{K\varepsilon_0A}{d}$`]], true)].join(''), 96)}
${T('Capacitance of common shapes', ['Shape', 'Capacitance'], [
  ['Parallel plates, area $A$, gap $d$', r`$\frac{\varepsilon_0A}{d}$; with a dielectric filling the gap $\frac{K\varepsilon_0A}{d}$`],
  ['Isolated sphere, radius $R$', r`$4\pi\varepsilon_0R$`],
  [r`Concentric spheres, radii $a\lt b$`, r`$\frac{4\pi\varepsilon_0\,ab}{b-a}$`],
  ['Coaxial cylinders, length $l$', r`$\frac{2\pi\varepsilon_0\,l}{\ln(b/a)}$`]])}
${grid(3,
  F('Slab of thickness $t$ in the gap $d$', r`$C=\dfrac{\varepsilon_0A}{d-t+t/K}$`, r`metal slab ($K\to\infty$): $\dfrac{\varepsilon_0A}{d-t}$; the position of the slab does not matter`),
  F('Layers in series (stacked)', r`$C=\dfrac{\varepsilon_0A}{\sum t_i/K_i}$`, r`each layer is a capacitor in series with the same $Q$`),
  F('Side by side (parallel)', r`$C=\dfrac{\varepsilon_0}{d}\sum K_iA_i$`, r`each part has the same $V$`))}
${grid(3,
  F('Combinations', r`series: $\dfrac1C=\sum\dfrac1{C_i}$, same $Q$<br>parallel: $C=\sum C_i$, same $V$`, r`opposite to resistors`),
  F('Energy', r`$U=\tfrac12CV^2=\dfrac{Q^2}{2C}=\tfrac12QV$`, r`density $u=\tfrac12\varepsilon_0E^2$ (times $K$ with a dielectric)`),
  F('Force between plates', r`$F=\dfrac{Q^2}{2\varepsilon_0A}=\dfrac{\varepsilon_0AV^2}{2d^2}$`, r`attractive; the same value at fixed $Q$ or fixed $V$`))}
${C(r`<p><b>What a dielectric does.</b> Its molecules polarise in the field, leaving layers of induced (bound) charge on its faces that oppose the applied field. Inside, the field falls to $E_0/K$ while the charge on the plates is unchanged, so for the same $Q$ the potential difference falls and $C=Q/V$ rises by the factor $K$.</p>`)}
${grid(2,
  F('Field and induced charge in a dielectric', r`$E=\dfrac{E_0}{K}$<br>$\sigma_i=\sigma\left(1-\dfrac1K\right)$`, r`$\sigma$ = free charge density on the plate; a metal ($K\to\infty$) gives $E=0$ and $\sigma_i=\sigma$`),
  F('Charging from a battery', r`work by battery $=QV$, stored $=\tfrac12QV$`, r`half of the battery's work is always lost as heat in the circuit, whatever the resistance`))}
${T('What changes? (the two cases to separate every time)', ['Operation', r`$C$`, r`$Q$`, r`$V$`, r`$E$`, r`$U$`], [
  ['Dielectric $K$ inserted, battery on', r`$\times K$`, r`$\times K$`, 'same', 'same', r`$\times K$`],
  ['Dielectric $K$ inserted, battery off', r`$\times K$`, 'same', r`$\div K$`, r`$\div K$`, r`$\div K$`],
  ['Gap doubled, battery on', r`$\div2$`, r`$\div2$`, 'same', r`$\div2$`, r`$\div2$`],
  ['Gap doubled, battery off', r`$\div2$`, 'same', r`$\times2$`, 'same', r`$\times2$`]], r`Battery connected: $V$ fixed. Battery removed: $Q$ fixed. The extra energy in the first row came from the battery; in the last row it is the work you did pulling the plates apart.`)}
${grid(2,
  F('Joining two charged capacitors', r`same polarity: $V=\dfrac{C_1V_1+C_2V_2}{C_1+C_2}$<br>loss $=\dfrac{C_1C_2(V_1-V_2)^2}{2(C_1+C_2)}$`, r`opposite polarity: $V=\dfrac{C_1V_1-C_2V_2}{C_1+C_2}$, loss $=\dfrac{C_1C_2(V_1+V_2)^2}{2(C_1+C_2)}$; the energy lost is heat and radiation`),
  F('Plates with unequal charges', r`$Q_1$ and $Q_2$ on the two plates`, r`facing surfaces carry $\pm\dfrac{Q_1-Q_2}{2}$, outer surfaces $\dfrac{Q_1+Q_2}{2}$ each; $V=\dfrac{Q_1-Q_2}{2C}$`))}
${STEPS('Capacitor networks', [
  r`Label the nodes. Wires join nodes: merge them into one.`,
  r`Series and parallel groups first; redraw after each step.`,
  r`If $\dfrac{C_1}{C_2}=\dfrac{C_3}{C_4}$ the bridge is balanced: the middle capacitor carries no charge.`,
  r`For isolated plates use conservation of charge, $\sum Q=$ constant, plus equal potentials on joined plates.`])}
${box('trap', 'Trap', r`<p>$C$ does not depend on the charge or the potential. Series reduces the total capacitance; parallel adds. $\mu$F means $10^{-6}$ F: convert before computing energy.</p>`)}`

// ------------------------------------------------------------ 8
const s8 = r`${h3(8, 'Worked examples')}
${grid(2,
  ex('Field to potential', r`<p>The field is $E_x=2x$ (SI) along $+x$. Find $V(2)-V(0)$.</p>`, r`$V(2)-V(0)=-\displaystyle\int_0^22x\,dx=-4$ V`),
  ex('Equilibrium position', r`<p>Charges $4q$ and $q$ are $d$ apart. Where can a third charge rest in equilibrium?</p>`, r`between them, $x=\dfrac{d\sqrt{4q}}{\sqrt{4q}+\sqrt q}=\dfrac{2d}3$ from the $4q$ charge`))}
${grid(2,
  ex('Dipole oscillation', r`<p>Two particles of mass $m$ carrying $\pm q$, joined by a light rod of length $d$, rest in a field $E$. Small-angle period?</p>`, r`$I=2m\left(\dfrac d2\right)^2=\dfrac{md^2}2$, $\tau\approx qdE\,\theta$: $T=2\pi\sqrt{\dfrac{md}{2qE}}$`),
  ex('Cube corner', r`<p>A charge $q$ sits at one corner of a cube. Flux through each far face, and through the cube?</p>`, r`the cube is one eighth of a closed surface around $q$: $\dfrac q{8\varepsilon_0}$ in all, $\dfrac q{24\varepsilon_0}$ per far face`))}
${grid(2,
  ex('Unequal plate charges', r`<p>Plates of a $1\ \mu$F capacitor carry $+2\ \mu$C and $+4\ \mu$C. Potential difference?</p>`, r`$|V|=\dfrac{|Q_1-Q_2|}{2C}=\dfrac{2\times10^{-6}}{2\times10^{-6}}=1$ V`),
  ex('Plates pulled apart', r`<p>An isolated $5\ \mu$F capacitor holds $5\ \mu$C. Plates are pulled apart until $C=2\ \mu$F. Work done?</p>`, r`$W=\dfrac{Q^2}{2}\left(\dfrac1{C_2}-\dfrac1{C_1}\right)=12.5\left(\tfrac12-\tfrac15\right)=3.75\ \mu$J`))}
${grid(2,
  ex('Partial slab', r`<p>Gap $2$ mm, a $1$ mm slab with $K=4$ inside. Ratio of $C$ with and without the slab?</p>`, r`$\dfrac{C'}{C}=\dfrac{d}{d-t+t/K}=\dfrac{2}{1.25}=1.6$`),
  ex('Joining capacitors', r`<p>A $2\ \mu$F capacitor at $100$ V is joined to an uncharged $3\ \mu$F one. Final voltage and energy lost?</p>`, r`$V=\dfrac{200}{5}=40$ V; loss $=10-4=6$ mJ ($\tfrac12\cdot2\mu\cdot100^2$ to $\tfrac12\cdot5\mu\cdot40^2$)`))}
${grid(2,
  ex('Joined spheres', r`<p>Spheres of radius $1$ cm and $2$ cm share $3\ \mu$C and are joined by a wire. Charges and potential?</p>`, r`$Q\propto R$: $1\ \mu$C and $2\ \mu$C; $V=\dfrac{9\times10^9\times10^{-6}}{0.01}=9\times10^5$ V`),
  ex('Battery on, dielectric in', r`<p>A $10\ \mu$F capacitor on $100$ V has a $K=5$ dielectric inserted with the battery connected. New energy?</p>`, r`$V$ fixed, $C\to50\ \mu$F: $U=\tfrac12(50\mu)(100)^2=0.25$ J (was $0.05$ J)`))}

${h3(9, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Vector or scalar? Which charges are enclosed, and which produce the field? Is the battery connected or removed? Are the units in SI ($\mu$F, cm)?</p>`)}
<ul class="check">
  <li>Field and force are vectors; potential and energy are scalars with sign. $E=-dV/dx$.</li>
  <li>Gauss: point charge $kq/r^2$; line $2k\lambda/r$; sheet $\sigma/2\varepsilon_0$; conductor surface $\sigma/\varepsilon_0$; shell: $0$ inside, $V=kQ/R$ inside.</li>
  <li>Dipole: $E_{axis}=2kp/r^3$, $E_{eq}=kp/r^3$ (opposite $\vec p$); $\tau=pE\sin\theta$; $U=-pE\cos\theta$.</li>
  <li>$C=\varepsilon_0A/d$; slab: $d\to d-t+t/K$; series adds $1/C$, parallel adds $C$; $U=\tfrac12CV^2$.</li>
  <li>Battery on: $V$ fixed ($Q$, $U$ rise by $K$). Battery off: $Q$ fixed ($V$, $U$ fall by $K$).</li>
  <li>Joined conductors share potential ($Q\propto R$); joined capacitors share charge and lose energy.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}`, { title: 'Electrostatics', meta })
