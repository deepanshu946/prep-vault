// JEE Main Physics, Rotational Motion: cover + 4 content pages. Build and check: node tools/notes/build_sheet.mjs phy/rotational-motion
import { C, F, T, box, grid, h3 } from '../base.mjs'

export const meta = {
  lede: 'Centre of mass, moment of inertia, torque, angular momentum and rolling. Each idea is explained in plain words, then the formulas and tables, then how it is used and asked.',
  refs: ['NCERT XI · System of Particles and Rotational Motion'],
  scope: 'centre of mass · moment of inertia and theorems · torque · angular momentum and its conservation · rolling · rigid-body equilibrium.',
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

const figRoll = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Rolling wheel: top moves at 2v, centre at v, contact point at rest">
    <path d="M15 118H235" class="dim"/><circle cx="95" cy="78" r="40" class="area" stroke="currentColor" fill-opacity=".5"/>
    <path d="M95 78H150" class="arrow"/><path d="M95 38H170" class="arrow"/><circle cx="95" cy="118" r="3.5" fill="currentColor"/>
    <text x="154" y="82" class="tx">v (centre)</text><text x="174" y="42" class="tx">2v (top)</text><text x="106" y="134" class="tx">0 (contact point)</text>
  </svg>
  <div class="cap">Pure rolling: $v=\\omega R$; the contact point is instantaneously at rest.</div>
</div>`

export const content = [
  // ---------- page 2 ----------
  `{{HEADER}}
  ${h3(1, 'Centre of mass')}
  ${C('<p>The <b>centre of mass</b> is the mass-weighted average position. It moves as if all the mass sat there and all the external forces acted there; internal forces (an explosion, a collision) cannot change its motion.</p>')}
  ${grid(3,
    F('Position', '$\\vec r_{cm}=\\dfrac{\\sum m_i\\vec r_i}{\\sum m_i}$<br>$x_{cm}=\\dfrac{1}{M}\\displaystyle\\int x\\,dm$', 'for a continuous body integrate over the mass'),
    F('Two particles', '$r_1=\\dfrac{m_2d}{m_1+m_2}$ from $m_1$', 'the centre lies nearer the heavier mass'),
    F('Motion of the centre', '$\\vec v_{cm}=\\dfrac{\\sum m_i\\vec v_i}{M}$<br>$\\vec F_{ext}=M\\vec a_{cm}$', 'no external force: $v_{cm}$ stays constant'))}
  ${grid(2,
    T('Centre of mass of standard shapes', ['Body', 'Distance'], [['Semicircular ring', '$2R/\\pi$ from the centre'], ['Semicircular disc', '$4R/3\\pi$ from the centre'], ['Solid hemisphere', '$3R/8$ from the centre'], ['Hollow hemisphere', '$R/2$ from the centre'], ['Solid cone', '$h/4$ from the base'], ['Hollow cone, triangle lamina', '$h/3$ from the base']]),
    `<div class="col">${box('key', 'How it is used', '<p>A body with a cut-out: treat the hole as a body of <b>negative mass</b> and use the formula. An explosion in flight: the centre of mass keeps following the original path.</p>')}${box('pyq', 'How it is asked', '<p>Centre of mass of a composite or cut body, the position of a boat or person after walking along it, and the shift of the centre in a collision.</p>')}</div>`)}

  ${h3(2, 'Moment of inertia')}
  ${C('<p>The <b>moment of inertia</b> $I=\\sum mr^2$ is the rotational counterpart of mass: it measures how hard it is to change a body\'s rotation, and it depends on the axis chosen. Mass far from the axis counts more.</p>')}
  ${grid(2,
    T('Circular bodies (mass $M$, radius $R$)', ['Body and axis', 'I'], [['Ring, through centre, perpendicular to plane', '$MR^2$'], ['Ring, about a diameter', '$\\tfrac12MR^2$'], ['Disc or solid cylinder, its axis', '$\\tfrac12MR^2$'], ['Disc, about a diameter', '$\\tfrac14MR^2$'], ['Hollow cylinder, its axis', '$MR^2$'], ['Solid sphere, diameter', '$\\tfrac25MR^2$'], ['Hollow sphere, diameter', '$\\tfrac23MR^2$']]),
    T('Rod, plate, and via the theorems', ['Body and axis', 'I'], [['Thin rod, perpendicular, through centre', '$\\tfrac1{12}ML^2$'], ['Thin rod, perpendicular, through an end', '$\\tfrac13ML^2$'], ['Rectangular plate $a\\times b$, perpendicular, centre', '$\\tfrac1{12}M(a^2+b^2)$'], ['Ring or disc, tangent perpendicular to plane', '$2MR^2$ ring, $\\tfrac32MR^2$ disc'], ['Ring, tangent in its plane', '$\\tfrac32MR^2$'], ['Solid sphere, tangent', '$\\tfrac75MR^2$']]))}`,

  // ---------- page 3 ----------
  `${grid(3,
    F('Parallel axis theorem', '$I=I_{cm}+Md^2$', 'the axes must be parallel, and one must pass through the centre of mass'),
    F('Perpendicular axis theorem', '$I_z=I_x+I_y$', 'only for flat (planar) bodies; $x$ and $y$ lie in the plane'),
    F('Radius of gyration', '$I=MK^2,\\quad K=\\sqrt{I/M}$', 'the distance at which all the mass would give the same $I$'))}
  ${box('trap', 'Trap', '<p>The perpendicular-axis theorem fails for 3-D bodies, and the parallel-axis theorem must start from the axis through the <b>centre of mass</b>. For a body with a cut-out, subtract the removed part\'s moment of inertia about the same axis (using the parallel-axis theorem for it).</p>')}

  ${h3(3, 'Torque and angular momentum')}
  ${C('<p><b>Torque</b> is the turning effect of a force: force times its perpendicular distance from the axis. Net torque produces angular acceleration, just as net force produces linear acceleration. <b>Angular momentum</b> is conserved when no external torque acts: the skater who pulls her arms in spins faster.</p>')}
  ${grid(3,
    F('Torque', '$\\vec\\tau=\\vec r\\times\\vec F$, $\\ \\tau=rF\\sin\\theta$<br>$\\tau=I\\alpha$', '$\\theta$ between $\\vec r$ and $\\vec F$; fixed axis'),
    F('Angular momentum', '$\\vec L=\\vec r\\times\\vec p$, $\\ L=I\\omega$<br>$\\vec\\tau=\\dfrac{d\\vec L}{dt}$', 'conserved if $\\tau_{ext}=0$'),
    F('Rotational energy and power', '$K=\\tfrac12I\\omega^2=\\dfrac{L^2}{2I}$<br>$W=\\tau\\theta,\\ P=\\tau\\omega$', 'work done by a torque through angle $\\theta$'))}
  ${grid(2,
    F('Conservation of angular momentum', '$I_1\\omega_1=I_2\\omega_2$', 'beads sliding on a rod, a person on a turntable; kinetic energy is <b>not</b> conserved, it changes as $L^2/2I$'),
    T('Linear and rotational analogues', ['Linear', 'Rotational'], [['$s,\\ v,\\ a$', '$\\theta,\\ \\omega,\\ \\alpha$'], ['$m$', '$I$'], ['$F=ma$', '$\\tau=I\\alpha$'], ['$p=mv$', '$L=I\\omega$'], ['$\\tfrac12mv^2$', '$\\tfrac12I\\omega^2$'], ['$P=Fv$', '$P=\\tau\\omega$']]))}
  ${box('pyq', 'How it is asked', '<p>Moment of inertia of a composite or cut body, the new angular speed when beads move outwards or a person walks to the rim, torque from a given $K(\\theta)$ or $\\omega(t)$, and the angular acceleration for a given rotational energy.</p>')}
  ${grid(3,
    F('Particle in circular motion', '$L=mvr$', 'about another point use the perpendicular distance $d$: $L=mvd$'),
    F('Angular impulse', '$\\displaystyle\\int\\tau\\,dt=\\Delta L$', 'the rotational form of impulse equals change of momentum'),
    F('Particle strikes a pivoted rod', '$mvd=I\\omega$', 'angular momentum about the pivot is conserved; linear momentum is not (the pivot gives an impulse)'))}`,

  // ---------- page 4 ----------
  `${h3(4, 'Rolling')}
  ${C('<p>In <b>pure rolling</b> the contact point does not slip, so $v=\\omega R$. The kinetic energy is shared between moving the centre and spinning about it, which is why rolling bodies reach the bottom of a slope more slowly than sliding ones.</p>')}
  <div class="two">
    ${figRoll}
    <div class="col">
      ${F('Rolling kinetic energy', '$K=\\tfrac12Mv^2\\left(1+\\dfrac{K_g^2}{R^2}\\right)$', '$K_g$ is the radius of gyration; the rotational share is $\\dfrac{K_g^2/R^2}{1+K_g^2/R^2}$')}
      ${F('Rolling down an incline', '$a=\\dfrac{g\\sin\\theta}{1+K_g^2/R^2}$<br>$\\mu_{min}=\\dfrac{\\tan\\theta}{1+R^2/K_g^2}$', 'static friction acts up the slope and does no work')}
    </div>
  </div>
  ${grid(2,
    T('Rolling down a slope', ['Body', '$K_g^2/R^2$', 'a'], [['Solid sphere', '$\\tfrac25$', '$\\tfrac57\\,g\\sin\\theta$'], ['Disc or solid cylinder', '$\\tfrac12$', '$\\tfrac23\\,g\\sin\\theta$'], ['Hollow sphere', '$\\tfrac23$', '$\\tfrac35\\,g\\sin\\theta$'], ['Ring or hollow cylinder', '$1$', '$\\tfrac12\\,g\\sin\\theta$']], 'order of arrival: solid sphere, disc, hollow sphere, ring, whatever the masses and radii'),
    `<div class="col">${F('Speed and height', '$v^2=\\dfrac{2gh}{1+K_g^2/R^2}$', 'at the bottom of a slope of height $h$')}${F('Rolling up a slope', '$h=\\dfrac{v^2}{2g}\\left(1+\\dfrac{K_g^2}{R^2}\\right)$', 'height reached from speed $v$ on the level')}</div>`)}
  ${box('trap', 'Trap', '<p>Friction on a rolling body does <b>no work</b> in pure rolling (the contact point is at rest), so mechanical energy is conserved. If the body slips, friction is kinetic and energy is lost.</p>')}

  ${h3(5, 'Fixed-axis rotation and equilibrium')}
  ${C('<p>For a rigid body rotating about a fixed axis, write $\\tau=I\\alpha$ about that axis. For a body in <b>equilibrium</b> both the net force and the net torque (about any point) are zero.</p>')}
  ${grid(3,
    F('Rod released from horizontal', '$\\alpha=\\dfrac{3g}{2L}$<br>$\\omega_{vertical}=\\sqrt{\\dfrac{3g}{L}}$', 'rod of length $L$ pivoted at one end, from rest'),
    F('Pulley with mass', '$a=\\dfrac{(m_1-m_2)g}{m_1+m_2+I/R^2}$', 'string does not slip; $I/R^2=M/2$ for a disc'),
    F('Equilibrium', '$\\sum\\vec F=0,\\quad\\sum\\vec\\tau=0$', 'take torques about the point that removes the most unknown forces'))}`,

  // ---------- page 5 ----------
  `${grid(2,
    F('Ladder on a smooth wall', '$\\tan\\theta\\ge\\dfrac{1}{2\\mu}$', 'uniform ladder at angle $\\theta$ with the floor, friction $\\mu$ at the floor only'),
    F('Toppling', 'topples if the weight line leaves the base<br>$\\tan\\theta=\\dfrac{b}{h}$ for a block on a tilting plane', '$b$ half base width, $h$ height of the centre of mass'))}
  ${box('key', 'How it is used', '<p>Choose the axis through the unknown force so its torque vanishes. For a rod on a hinge, use $I$ about the hinge ($\\tfrac13ML^2$), not about the centre.</p>')}

  ${h3(6, 'Worked examples')}
  ${grid(2,
    ex('Parallel axis', '<p>A disc of mass $2\\ \\mathrm{kg}$, radius $0.5\\ \\mathrm{m}$. Moment of inertia about a tangent perpendicular to its plane?</p>', '$I=\\tfrac12MR^2+MR^2=\\tfrac32\\times2\\times0.25=0.75\\ \\mathrm{kg\\,m^2}$'),
    ex('Conservation of angular momentum', '<p>A skater with $I=4\\ \\mathrm{kg\\,m^2}$ spins at $2\\ \\mathrm{rad\\,s^{-1}}$ and pulls in her arms to $I=1\\ \\mathrm{kg\\,m^2}$. New speed and energy change?</p>', '$\\omega=\\dfrac{4\\times2}{1}=8\\ \\mathrm{rad\\,s^{-1}}$; $K$: $8\\ \\mathrm{J}\\to32\\ \\mathrm{J}$'),
    ex('Rolling sphere', '<p>A solid sphere rolls down a $30^\\circ$ incline ($g=10$). Acceleration, and for a ring?</p>', 'sphere $\\tfrac57\\times10\\times0.5\\approx3.57$; ring $\\tfrac12\\times10\\times0.5=2.5\\ \\mathrm{m\\,s^{-2}}$'),
    ex('Rod released', '<p>A uniform rod of length $1.2\\ \\mathrm{m}$ is pivoted at one end and released from horizontal ($g=10$). $\\alpha$ at release and $\\omega$ at the vertical?</p>', '$\\alpha=\\dfrac{3\\times10}{2\\times1.2}=12.5\\ \\mathrm{rad\\,s^{-2}}$; $\\omega=\\sqrt{\\dfrac{30}{1.2}}=5\\ \\mathrm{rad\\,s^{-1}}$'),
    ex('Rotational energy', '<p>$I=1.5\\ \\mathrm{kg\\,m^2}$ must reach $K=1200\\ \\mathrm{J}$. Angular speed?</p>', '$\\omega=\\sqrt{\\dfrac{2K}{I}}=\\sqrt{1600}=40\\ \\mathrm{rad\\,s^{-1}}$'),
    ex('Pulley with mass', '<p>$3\\ \\mathrm{kg}$ and $1\\ \\mathrm{kg}$ over a disc pulley of mass $2\\ \\mathrm{kg}$ ($g=10$). Acceleration?</p>', '$a=\\dfrac{(3-1)10}{3+1+1}=4\\ \\mathrm{m\\,s^{-2}}$'),
    ex('Rolling cylinder', '<p>A solid cylinder of mass $3\\ \\mathrm{kg}$ rolls without slipping at $4\\ \\mathrm{m\\,s^{-1}}$. Total kinetic energy?</p>', '$K=\\tfrac12Mv^2\\left(1+\\tfrac12\\right)=\\tfrac12\\times3\\times16\\times1.5=36\\ \\mathrm{J}$'),
    ex('Clay hits a rod', '<p>A $0.1\\ \\mathrm{kg}$ clay ball at $10\\ \\mathrm{m\\,s^{-1}}$ sticks to the free end of a $1\\ \\mathrm{kg}$, $1\\ \\mathrm{m}$ rod pivoted at the other end. Angular speed just after?</p>', '$0.1\\times10\\times1=\\left(\\tfrac13+0.1\\right)\\omega$, so $\\omega\\approx2.31\\ \\mathrm{rad\\,s^{-1}}$'))}

  ${h3(7, 'Last-minute checklist')}
  <ul class="check">
    <li>Name the axis before you write $I$, $\\tau$ or $L$: every one of them depends on it.</li>
    <li>Parallel-axis theorem starts from the centre-of-mass axis; perpendicular-axis only for flat bodies.</li>
    <li>No external torque: $L$ is conserved, kinetic energy is not.</li>
    <li>Rolling without slipping: $v=\\omega R$ and static friction does no work.</li>
    <li>On a slope, the body with the smaller $K_g^2/R^2$ gets down first, whatever its mass or size.</li>
    <li>Equilibrium: forces and torques both sum to zero; take torques about the unknown force.</li>
  </ul>
  {{CTA}}`,
]
