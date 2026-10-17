// JEE Main Physics, Gravitation: cover + 4 content pages. Build and check: node tools/notes/build_sheet.mjs phy/gravitation
import { C, F, T, box, grid, h3 } from '../base.mjs'

export const meta = {
  lede: "Newton's law of gravitation, how gravity varies, satellites, escape speed and Kepler's laws. Each idea is explained in plain words, then the formulas, then how it is used and asked.",
  refs: ['NCERT XI · Gravitation'],
  scope: "law of gravitation · field and potential · variation of g · gravitational potential energy · satellites · escape speed · Kepler's laws.",
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

const figG = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Gravitational field of a solid sphere against distance from its centre">
    <g class="ax"><path d="M30 125H235M30 125V12"/><path d="M228 121l7 4-7 4M26 20l4-7 4 7" class="ah"/></g>
    <path d="M30 125L100 40" class="ln"/><path d="M100 40Q122 96 170 104T232 117" class="ln" fill="none"/><path d="M100 40V125" class="dash"/>
    <text x="95" y="139" class="tx">R</text><text x="236" y="140" class="tx">r</text><text x="36" y="14" class="tx">g</text>
    <text x="38" y="86" class="tx" transform="rotate(-40 38 86)">inside: g ∝ r</text><text x="134" y="84" class="tx">outside: g ∝ 1/r²</text>
  </svg>
  <div class="cap">The field of a uniform solid sphere is largest at the surface.</div>
</div>`

const figOrbit = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Elliptical orbit with the Sun at one focus; equal areas swept in equal times">
    <ellipse cx="125" cy="75" rx="90" ry="50" class="ln" fill="none"/>
    <path d="M50 75L35 75L38 62Z" class="area"/><path d="M50 75L215 75L205 52Z" class="area"/>
    <circle cx="50" cy="75" r="5" fill="currentColor"/>
    <text x="56" y="92" class="tx">Sun</text><text x="4" y="104" class="tx">perihelion</text><text x="160" y="68" class="tx">aphelion</text>
    <text x="78" y="22" class="tx">equal areas in equal times</text>
  </svg>
  <div class="cap">Fastest at perihelion, slowest at aphelion: $v_pr_p=v_ar_a$.</div>
</div>`

export const content = [
  // ---------- page 2 ----------
  `{{HEADER}}
  ${h3(1, 'Law of gravitation, field and potential')}
  ${C('<p>Every two masses attract along the line joining them, with a force proportional to the product of the masses and to $1/r^2$. The <b>field</b> is the force per unit mass; the <b>potential</b> is the work per unit mass to bring it from infinity, so it is negative.</p>')}
  ${grid(3,
    F('Newton\'s law', '$F=\\dfrac{Gm_1m_2}{r^2}$', '$G=6.67\\times10^{-11}\\ \\mathrm{N\\,m^2\\,kg^{-2}}$; always attractive'),
    F('Field and potential (point mass)', '$g=\\dfrac{GM}{r^2},\\quad V=-\\dfrac{GM}{r}$<br>$\\vec g=-\\dfrac{dV}{dr}$', 'field is the slope of potential, pointing towards the mass'),
    F('Potential energy', '$U=-\\dfrac{Gm_1m_2}{r}$<br>$W=\\Delta U$', 'for several masses add over every pair; zero at infinity'))}
  <div class="two">
    ${figG}
    ${T('Field and potential of a sphere (mass $M$, radius $R$)', ['Position', 'Field', 'Potential'], [['Point mass, or outside any sphere', '$\\dfrac{GM}{r^2}$', '$-\\dfrac{GM}{r}$'], ['Thin shell, inside', '$0$', '$-\\dfrac{GM}{R}$'], ['Solid sphere, inside', '$\\dfrac{GMr}{R^3}$', '$-\\dfrac{GM(3R^2-r^2)}{2R^3}$'], ['Solid sphere, centre', '$0$', '$-\\dfrac{3GM}{2R}$']])}
  </div>
  ${grid(2,
    F('Ring on its axis', '$g=\\dfrac{GMx}{(R^2+x^2)^{3/2}}$', 'zero at the centre of the ring; largest at $x=R/\\sqrt2$'),
    F('Cavity in a uniform sphere', '$g=\\tfrac43\\pi G\\rho\\,d$', 'uniform inside the cavity, directed along the line from the sphere\'s centre to the cavity\'s centre; $d$ their separation'))}
  ${box('pyq', 'How it is asked', '<p>Field at a point from a sphere with a shell around it (add the contributions that apply at that distance), force or energy between masses, potential energy of a system of particles, and field in a cavity.</p>')}

  ${h3(2, 'Acceleration due to gravity')}
  ${C('<p>At the surface $g=GM/R^2$. It falls going up (like $1/r^2$) and going down (linearly, to zero at the centre), and it varies with latitude because the Earth spins.</p>')}
  ${grid(3,
    F('At the surface', '$g=\\dfrac{GM}{R^2}=\\tfrac43\\pi G\\rho R$', '$\\approx9.8\\ \\mathrm{m\\,s^{-2}}$'),
    F('At a height', '$g_h=\\dfrac{g}{(1+h/R)^2}$<br>$\\approx g\\left(1-\\dfrac{2h}{R}\\right)$', 'the approximation needs $h\\ll R$'),
    F('At a depth', '$g_d=g\\left(1-\\dfrac{d}{R}\\right)$', 'uniform-density Earth; zero at the centre'))}`,

  // ---------- page 3 ----------
  `${grid(3,
    F('With latitude', '$g_\\lambda=g-\\omega^2R\\cos^2\\lambda$', 'smallest at the equator, equal to $g$ at the poles'),
    F('Weightless at the equator', '$\\omega=\\sqrt{g/R}$', 'a day of about $1.4$ hours'),
    F('Tunnel through the Earth', '$T=2\\pi\\sqrt{\\dfrac{R}{g}}\\approx84.6\\ \\mathrm{min}$', 'simple harmonic motion, since $g\\propto r$ inside'))}
  ${box('key', 'Useful values', '<p>$g$ halves at $h=(\\sqrt2-1)R$ and falls to a quarter at $h=R$: for heights comparable to $R$ use the exact form, not $g(1-2h/R)$.</p>')}

  ${h3(3, 'Satellites and escape speed')}
  ${C('<p>A satellite is in free fall around a planet and keeps missing it. Gravity supplies the centripetal force, which fixes the speed for a given radius: higher orbits are <b>slower</b>. The total energy of a bound orbit is negative.</p>')}
  ${grid(3,
    F('Orbital speed', '$v_o=\\sqrt{\\dfrac{GM}{r}}$', '$\\sqrt{gR}\\approx7.9\\ \\mathrm{km\\,s^{-1}}$ near the surface; no mass dependence'),
    F('Time period', '$T=2\\pi\\sqrt{\\dfrac{r^3}{GM}}$', 'near the surface $2\\pi\\sqrt{R/g}\\approx85\\ \\mathrm{min}$; $T^2\\propto r^3$'),
    F('Energies in orbit', '$K=\\dfrac{GMm}{2r},\\ U=-\\dfrac{GMm}{r}$<br>$E=-\\dfrac{GMm}{2r}$', '$|E|=K$: the binding energy'))}
  ${grid(3,
    F('Escape speed', '$v_e=\\sqrt{\\dfrac{2GM}{R}}=\\sqrt{2gR}$', '$11.2\\ \\mathrm{km\\,s^{-1}}$ for Earth; $v_e=\\sqrt2\\,v_o$'),
    F('Escape speed from density', '$v_e=R\\sqrt{\\dfrac{8\\pi G\\rho}{3}}$', 'for planets of equal density, $v_e\\propto R$'),
    F('Geostationary satellite', '$T=24\\ \\mathrm{h}$, $r\\approx42\\,400\\ \\mathrm{km}$', 'about $36\\,000$ km up, over the equator'))}
  ${grid(3,
    F('Changing the orbit', '$\\Delta E=\\dfrac{GMm}{2}\\left(\\dfrac{1}{r_1}-\\dfrac{1}{r_2}\\right)$', 'energy needed to move from radius $r_1$ to $r_2$'),
    F('Highest point of a projectile', '$h=\\dfrac{R}{\\dfrac{2gR}{v^2}-1}$', 'launched upward at speed $v<v_e$ from the surface'),
    F('Binary stars', '$T=2\\pi\\sqrt{\\dfrac{d^3}{G(M_1+M_2)}}$', 'separation $d$; each moves about the centre of mass'))}
  ${grid(2,
    box('trap', 'Trap', '<p>Weightlessness in orbit is free fall, not zero gravity. With air drag a satellite <b>speeds up</b> as its orbit shrinks, though its total energy falls.</p>'),
    box('pyq', 'How it is asked', '<p>Ratios of speed, period or energy for two orbits, the minimum energy to escape or reach orbit, orbits around a given mass distribution, statements on weightlessness.</p>'))}

  ${h3(4, "Kepler's laws")}
  ${C('<p>Kepler described planetary motion before Newton explained it. Law 1: planets move in ellipses with the Sun at one focus. Law 2: the line from the Sun to a planet sweeps equal areas in equal times. Law 3: the square of the period is proportional to the cube of the semi-major axis.</p>')}
  ${grid(3,
    F('Law of areas', '$\\dfrac{dA}{dt}=\\dfrac{L}{2m}=\\text{constant}$<br>$v_pr_p=v_ar_a$', 'angular momentum is conserved; fastest at perihelion'),
    F('Law of periods', '$T^2\\propto a^3$<br>$T=2\\pi\\sqrt{\\dfrac{a^3}{GM}}$', 'for a circle $a$ is the radius'),
    F('Energy and speed on an ellipse', '$E=-\\dfrac{GMm}{2a}$<br>$v^2=GM\\left(\\dfrac{2}{r}-\\dfrac{1}{a}\\right)$', '$a$ semi-major axis, $r$ distance from the Sun'))}`,

  // ---------- page 4 ----------
  `<div class="two">
    ${figOrbit}
    ${box('key', 'How it is used', '<p>Compare two planets with $T_1^2/T_2^2=a_1^3/a_2^3$: a planet four times farther takes eight times longer. Use $v_pr_p=v_ar_a$ to relate the speeds at the two ends of an orbit. Questions also give the area swept in a time, or ask the ratio of speeds at perihelion and aphelion.</p>')}
  </div>

  ${h3(5, 'Worked examples')}
  ${grid(2,
    ex('g at a height', '<p>At what height above the Earth\'s surface does $g$ fall to $g/9$?</p>', '$\\dfrac{g}{(1+h/R)^2}=\\dfrac g9\\Rightarrow1+\\dfrac hR=3$, so $h=2R$'),
    ex('Escape speed on another planet', '<p>A planet has $\\tfrac18$ of the Earth\'s mass and $\\tfrac12$ of its radius. Escape speed, if Earth\'s is $11.2\\ \\mathrm{km\\,s^{-1}}$?</p>', '$v_e\\propto\\sqrt{M/R}=\\sqrt{\\tfrac18\\times2}=\\tfrac12$, so $5.6\\ \\mathrm{km\\,s^{-1}}$'),
    ex('Orbit at $4R$', '<p>A satellite orbits at radius $4R$ from the Earth\'s centre. Speed and period (Earth\'s surface orbit: $7.9\\ \\mathrm{km\\,s^{-1}}$, $84.6\\ \\mathrm{min}$)?</p>', '$v=\\dfrac{7.9}{\\sqrt4}\\approx3.95\\ \\mathrm{km\\,s^{-1}}$; $T=84.6\\times4^{3/2}\\approx677\\ \\mathrm{min}$'),
    ex('Binding energy', '<p>Energy needed to free a $100\\ \\mathrm{kg}$ satellite orbiting at $2R$ ($g=9.8$, $R=6.4\\times10^6\\ \\mathrm{m}$)?</p>', '$\\dfrac{GMm}{2r}=\\dfrac{gRm}{4}\\approx1.57\\times10^9\\ \\mathrm{J}$'),
    ex('Depth', '<p>At what depth does $g$ fall to half its surface value?</p>', '$g(1-d/R)=g/2$, so $d=R/2$'),
    ex('Kepler\'s third law', '<p>A planet orbits at four times the Earth\'s distance from the Sun. Its year?</p>', '$T\\propto a^{3/2}$, so $T=4^{3/2}=8$ Earth years'),
    ex('Zero of the field', '<p>Masses $M$ and $4M$ are a distance $d$ apart. Where on the line between them is the net field zero?</p>', '$\\dfrac{GM}{x^2}=\\dfrac{4GM}{(d-x)^2}\\Rightarrow d-x=2x$, so $x=\\dfrac d3$ from $M$'),
    ex('Energy of three masses', '<p>Three equal masses $m$ sit at the corners of an equilateral triangle of side $a$. Potential energy of the system?</p>', 'three pairs: $U=-\\dfrac{3Gm^2}{a}$'))}

  ${h3(6, 'Last-minute checklist')}
  <ul class="check">
    <li>Gravitational potential and potential energy are negative; the total energy of a bound orbit is $-K$.</li>
    <li>Inside a thin shell the field is zero but the potential is constant, not zero.</li>
    <li>Orbital speed does not depend on the satellite's mass; higher orbits are slower and have longer periods.</li>
    <li>Escape speed is independent of mass and direction; $v_e=\\sqrt2\\,v_o$ at the same radius.</li>
    <li>Use the exact $g_h$ unless $h\\ll R$.</li>
  </ul>
  {{CTA}}`,
]
