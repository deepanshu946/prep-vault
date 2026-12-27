import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet for Newtonian mechanics: polar, cylindrical, and spherical coordinates, Newton\'s laws, variable mass systems, pseudo-forces in rotating frames, conservative forces, potential wells, and the work-energy theorem.',
  refs: ['Kleppner & Kolenkow — An Introduction to Mechanics', 'David Morin — Introduction to Classical Mechanics', 'IIT JAM Physics PYQs (2016–2026)'],
  scope: 'Coordinate systems (polar, cylindrical, spherical) · Velocity & acceleration · Newton\'s laws & torque · Variable mass systems · Rotating frames (centrifugal, Coriolis, Euler) · Work-energy theorem · Conservative forces & potential wells',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs (2016–26)', '25 total (14 MCQ, 5 MSQ, 6 NAT)'], ['Weightage', 'High-yield core mechanics'], ['Focus', 'Coords (11) · Newton (11) · Rotating (3)'], ['Traps', 'Missing $2\\dot{r}\\dot{\\theta}$ or $v^2$ term']])}

${MAP('Big-Picture Concept Map — Newtonian Mechanics', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="nm-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="12" y="18" width="142" height="52" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="83" y="40" text-anchor="middle" font-weight="700" fill="#1e3a8a">Coordinate Systems</text>
  <text x="83" y="56" text-anchor="middle" font-size="9.5" fill="#334155">Polar, Cylindrical, Spherical</text>

  <rect x="184" y="18" width="142" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="255" y="40" text-anchor="middle" font-weight="700" fill="#92400e">Newton's Laws</text>
  <text x="255" y="56" text-anchor="middle" font-size="9.5" fill="#334155">F = dp/dt, Torque, Chain</text>

  <rect x="356" y="18" width="142" height="52" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="427" y="40" text-anchor="middle" font-weight="700" fill="#9d174d">Rotating Frames</text>
  <text x="427" y="56" text-anchor="middle" font-size="9.5" fill="#334155">Centrifugal, Coriolis, Euler</text>

  <rect x="528" y="18" width="140" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="598" y="40" text-anchor="middle" font-weight="700" fill="#166534">Energy &amp; Potentials</text>
  <text x="598" y="56" text-anchor="middle" font-size="9.5" fill="#334155">Work-Energy, U(x) Wells</text>

  <line x1="154" y1="44" x2="181" y2="44" stroke="#475569" stroke-width="1.4" marker-end="url(#nm-map-arr)"/>
  <line x1="326" y1="44" x2="353" y2="44" stroke="#475569" stroke-width="1.4" marker-end="url(#nm-map-arr)"/>
  <line x1="498" y1="44" x2="525" y2="44" stroke="#475569" stroke-width="1.4" marker-end="url(#nm-map-arr)"/>

  <rect x="110" y="96" width="460" height="38" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="340" y="113" text-anchor="middle" font-weight="600" fill="#0f172a">Core JAM PH Strategy</text>
  <text x="340" y="127" text-anchor="middle" font-size="9.5" fill="#475569">Pick symmetry-matched basis → write r, v, a → isolate real vs pseudo forces → apply F = ma or energy conservation</text>
  <line x1="83" y1="70" x2="160" y2="95" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="255" y1="70" x2="275" y2="95" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="427" y1="70" x2="405" y2="95" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="598" y1="70" x2="520" y2="95" stroke="#94a3b8" stroke-width="1.1"/>
</svg>`, 'Flow from kinematic coordinate choice to dynamical equations of motion, non-inertial corrections, and energy methods.')}

<h3 data-sec="Plane Polar Coordinates">1. Plane Polar Coordinates $(r, \theta)$</h3>
${C('Almost half of all JAM PH Newtonian mechanics PYQs (11 out of 25) test coordinate systems—especially plane polar coordinates $(r, \\theta)$. Unlike Cartesian unit vectors $(\\hat{i}, \\hat{j})$, the polar unit vectors $(\\hat{r}, \\hat{\\theta})$ rotate with the particle and therefore have non-zero time derivatives.')}

${bento(
  span(6, F('Radial Unit Vector', '$\\hat{r} = \\cos\\theta\\,\\hat{i} + \\sin\\theta\\,\\hat{j}$', 'Points radially outward from origin')),
  span(6, F('Transverse Unit Vector', '$\\hat{\\theta} = -\\sin\\theta\\,\\hat{i} + \\cos\\theta\\,\\hat{j}$', 'Points in direction of increasing $\\theta$')),
  span(6, F('Derivative of $\\hat{r}$', '$\\frac{d\\hat{r}}{dt} = \\dot{\\theta}\\,\\hat{\\theta}$', 'Also $\\frac{d\\hat{r}}{d\\theta} = \\hat{\\theta}$')),
  span(6, F('Derivative of $\\hat{\\theta}$', '$\\frac{d\\hat{\\theta}}{dt} = -\\dot{\\theta}\\,\\hat{r}$', 'Also $\\frac{d\\hat{\\theta}}{d\\theta} = -\\hat{r}$')),
  span(12, F('Polar Velocity', '$\\vec{v} = \\dot{r}\\,\\hat{r} + r\\dot{\\theta}\\,\\hat{\\theta}$', 'Speed squared: $v^2 = \\dot{r}^2 + r^2\\dot{\\theta}^2$')),
  span(12, F('Polar Acceleration', '$\\vec{a} = (\\ddot{r} - r\\dot{\\theta}^2)\\,\\hat{r} + (r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta})\\,\\hat{\\theta}$', 'Radial term + transverse (Coriolis + angular) term'))
)}

${DERIVE('Velocity & Acceleration in Plane Polar Coordinates', [
  ['Position vector', '$\\vec{r} = r\\hat{r}$'],
  ['Differentiate once', '$\\vec{v} = \\dot{\\vec{r}} = \\dot{r}\\hat{r} + r\\dot{\\hat{r}} = \\dot{r}\\hat{r} + r\\dot{\\theta}\\hat{\\theta}$'],
  ['Differentiate again', '$\\vec{a} = \\ddot{\\vec{r}} = \\ddot{r}\\hat{r} + \\dot{r}\\dot{\\theta}\\hat{\\theta} + \\dot{r}\\dot{\\theta}\\hat{\\theta} + r\\ddot{\\theta}\\hat{\\theta} + r\\dot{\\theta}(-\\dot{\\theta}\\hat{r})$'],
  ['Collect components', '$a_r = \\ddot{r} - r\\dot{\\theta}^2$, $\\quad a_\\theta = r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta} = \\frac{1}{r}\\frac{d}{dt}(r^2\\dot{\\theta})$']
])}

<div class="svg-wrap" style="margin:10px 0">
<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="nm-pol-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="nm-pol-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="nm-pol-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Left: Polar coordinates -->
  <text x="155" y="16" text-anchor="middle" font-weight="700" fill="#0f172a">Plane Polar Basis (r, θ)</text>
  <line x1="35" y1="160" x2="275" y2="160" stroke="#64748b" stroke-width="1.2" marker-end="url(#nm-pol-arr)"/>
  <line x1="55" y1="175" x2="55" y2="30" stroke="#64748b" stroke-width="1.2" marker-end="url(#nm-pol-arr)"/>
  <text x="278" y="164" fill="#475569">x</text>
  <text x="51" y="26" fill="#475569">y</text>
  <text x="43" y="173" fill="#475569">O</text>

  <line x1="55" y1="160" x2="185" y2="85" stroke="#1e293b" stroke-width="2"/>
  <circle cx="185" cy="85" r="4" fill="#0f172a"/>
  <text x="115" y="116" font-weight="600" fill="#0f172a">r</text>
  <path d="M 100 160 A 45 45 0 0 0 94 137" fill="none" stroke="#475569" stroke-width="1.2"/>
  <text x="108" y="149" fill="#334155">θ</text>

  <!-- Unit vectors at P -->
  <line x1="185" y1="85" x2="232" y2="58" stroke="#2563eb" stroke-width="2.2" marker-end="url(#nm-pol-b)"/>
  <text x="237" y="57" font-weight="700" fill="#2563eb">r̂</text>
  <line x1="185" y1="85" x2="158" y2="38" stroke="#dc2626" stroke-width="2.2" marker-end="url(#nm-pol-r)"/>
  <text x="148" y="34" font-weight="700" fill="#dc2626">θ̂</text>

  <text x="193" y="101" font-size="10" fill="#475569">P(r, θ)</text>
  <line x1="185" y1="85" x2="185" y2="160" stroke="#94a3b8" stroke-dasharray="3 3"/>
  <text x="180" y="174" font-size="9.5" fill="#64748b">r cos θ</text>

  <!-- Right: Velocity change triangle for circular motion -->
  <text x="480" y="16" text-anchor="middle" font-weight="700" fill="#0f172a">Uniform Circular Motion: |Δv| = 2v sin(θ/2)</text>
  <circle cx="430" cy="110" r="56" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="430" cy="110" r="2.5" fill="#0f172a"/>
  <line x1="430" y1="110" x2="486" y2="110" stroke="#64748b" stroke-width="1.2"/>
  <line x1="430" y1="110" x2="458" y2="61.5" stroke="#64748b" stroke-width="1.2"/>
  <text x="454" y="96" font-size="10" fill="#334155">θ</text>
  <circle cx="486" cy="110" r="3" fill="#2563eb"/>
  <text x="494" y="114" font-size="10" fill="#2563eb">P</text>
  <circle cx="458" cy="61.5" r="3" fill="#dc2626"/>
  <text x="462" y="54" font-size="10" fill="#dc2626">Q</text>
  <line x1="486" y1="110" x2="486" y2="64" stroke="#2563eb" stroke-width="2" marker-end="url(#nm-pol-b)"/>
  <text x="492" y="84" font-size="9.5" fill="#2563eb">vP</text>
  <line x1="458" y1="61.5" x2="418" y2="39" stroke="#dc2626" stroke-width="2" marker-end="url(#nm-pol-r)"/>
  <text x="410" y="34" font-size="9.5" fill="#dc2626">vQ</text>

  <!-- Vector triangle -->
  <line x1="540" y1="145" x2="540" y2="85" stroke="#2563eb" stroke-width="2" marker-end="url(#nm-pol-b)"/>
  <line x1="540" y1="145" x2="592" y2="115" stroke="#dc2626" stroke-width="2" marker-end="url(#nm-pol-r)"/>
  <line x1="540" y1="85" x2="590" y2="114" stroke="#059669" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#nm-pol-arr)"/>
  <text x="526" y="118" font-size="9.5" fill="#2563eb">vP</text>
  <text x="572" y="140" font-size="9.5" fill="#dc2626">vQ</text>
  <text x="568" y="92" font-size="9.5" font-weight="700" fill="#059669">Δv</text>
  <text x="550" y="130" font-size="9" fill="#475569">θ</text>
</svg>
</div>

${key('<strong>Central-force consequence:</strong> When force is purely radial ($F_\\theta = 0$), $a_\\theta = \\frac{1}{r}\\frac{d}{dt}(r^2\\dot{\\theta}) = 0 \\implies r^2\\dot{\\theta} = L/m = \\text{const}$ (conservation of angular momentum &amp; Kepler\'s 2nd law).')}
${trap('In <strong>constant radial speed and constant angular speed</strong> ($\ddot{r}=0, \\ddot{\\theta}=0$), acceleration is <em>not</em> zero! You still have both centripetal acceleration $-r\\dot{\\theta}^2\\hat{r}$ and Coriolis-like transverse acceleration $2\\dot{r}\\dot{\\theta}\\hat{\\theta}$ (JAM 2022 Q17).')}

<h3 data-sec="Cylindrical and Spherical Coordinates">2. Cylindrical &amp; Spherical Polar Coordinates</h3>
${C('For 3D problems with axial or spherical symmetry, choose cylindrical $(\\rho, \\phi, z)$ or spherical $(r, \\theta, \\phi)$ coordinates. Here $\\theta$ is the polar (colatitude) angle measured from the $+z$-axis ($0 \\le \\theta \\le \\pi$) and $\\phi$ is the azimuthal angle ($0 \\le \\phi < 2\\pi$).')}

${MATRIX('Coordinate Systems Quick-Reference', ['Quantity', 'Cartesian $(x,y,z)$', 'Cylindrical $(\\rho,\\phi,z)$', 'Spherical $(r,\\theta,\\phi)$'], [
  ['Relation to $(x,y,z)$', '$x, y, z$', '$x=\\rho\\cos\\phi,\\; y=\\rho\\sin\\phi,\\; z$', '$x=r\\sin\\theta\\cos\\phi,\\; y=r\\sin\\theta\\sin\\phi,\\; z=r\\cos\\theta$'],
  ['Scale factors $(h_1,h_2,h_3)$', '$(1, 1, 1)$', '$(1, \\rho, 1)$', '$(1, r, r\\sin\\theta)$'],
  ['Line element $d\\vec{l}$', '$dx\\,\\hat{i}+dy\\,\\hat{j}+dz\\,\\hat{k}$', '$d\\rho\\,\\hat{\\rho}+\\rho d\\phi\\,\\hat{\\phi}+dz\\,\\hat{k}$', '$dr\\,\\hat{r}+r d\\theta\\,\\hat{\\theta}+r\\sin\\theta\\,d\\phi\\,\\hat{\\phi}$'],
  ['Volume element $dV$', '$dx\\,dy\\,dz$', '$\\rho\\,d\\rho\\,d\\phi\\,dz$', '$r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$'],
  ['Velocity $\\vec{v}$', '$\\dot{x}\\hat{i}+\\dot{y}\\hat{j}+\\dot{z}\\hat{k}$', '$\\dot{\\rho}\\hat{\\rho}+\\rho\\dot{\\phi}\\hat{\\phi}+\\dot{z}\\hat{k}$', '$\\dot{r}\\hat{r}+r\\dot{\\theta}\\hat{\\theta}+r\\sin\\theta\\,\\dot{\\phi}\\hat{\\phi}$'],
  ['Radial accel. $a_1$', '$\\ddot{x}$', '$\\ddot{\\rho}-\\rho\\dot{\\phi}^2$', '$\\ddot{r}-r\\dot{\\theta}^2-r\\sin^2\\theta\\,\\dot{\\phi}^2$'],
  ['Polar accel. $a_2$', '$\\ddot{y}$', '$\\rho\\ddot{\\phi}+2\\dot{\\rho}\\dot{\\phi}$', '$r\\ddot{\\theta}+2\\dot{r}\\dot{\\theta}-r\\sin\\theta\\cos\\theta\\,\\dot{\\phi}^2$'],
  ['Azimuthal accel. $a_3$', '$\\ddot{z}$', '$\\ddot{z}$', '$r\\sin\\theta\\,\\ddot{\\phi}+2\\dot{r}\\sin\\theta\\,\\dot{\\phi}+2r\\cos\\theta\\,\\dot{\\theta}\\dot{\\phi}$']
])}

<div class="svg-wrap" style="margin:10px 0">
<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="nm-sph-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
    <marker id="nm-sph-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="nm-sph-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="nm-sph-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <!-- Left: Spherical coordinates -->
  <text x="170" y="16" text-anchor="middle" font-weight="700" fill="#0f172a">Spherical Polar Coordinates (r, θ, φ)</text>
  <line x1="150" y1="125" x2="150" y2="28" stroke="#475569" stroke-width="1.3" marker-end="url(#nm-sph-arr)"/>
  <line x1="150" y1="125" x2="265" y2="125" stroke="#475569" stroke-width="1.3" marker-end="url(#nm-sph-arr)"/>
  <line x1="150" y1="125" x2="88" y2="168" stroke="#475569" stroke-width="1.3" marker-end="url(#nm-sph-arr)"/>
  <text x="144" y="23" fill="#334155">z</text>
  <text x="270" y="129" fill="#334155">y</text>
  <text x="76" y="176" fill="#334155">x</text>

  <!-- Point P -->
  <line x1="150" y1="125" x2="215" y2="62" stroke="#0f172a" stroke-width="2"/>
  <line x1="215" y1="62" x2="215" y2="148" stroke="#94a3b8" stroke-dasharray="3 3"/>
  <line x1="150" y1="125" x2="215" y2="148" stroke="#94a3b8" stroke-dasharray="3 3"/>
  <circle cx="215" cy="62" r="4" fill="#0f172a"/>
  <text x="177" y="88" font-weight="600" fill="#0f172a">r</text>
  <text x="223" y="64" font-size="10" fill="#0f172a">P(r,θ,φ)</text>

  <!-- Angles -->
  <path d="M 150 93 A 32 32 0 0 1 173 102" fill="none" stroke="#dc2626" stroke-width="1.3"/>
  <text x="157" y="88" fill="#dc2626" font-weight="600">θ</text>
  <path d="M 134 136 A 26 16 0 0 0 176 135" fill="none" stroke="#16a34a" stroke-width="1.3"/>
  <text x="155" y="152" fill="#16a34a" font-weight="600">φ</text>

  <!-- Basis vectors at P -->
  <line x1="215" y1="62" x2="248" y2="32" stroke="#2563eb" stroke-width="2" marker-end="url(#nm-sph-b)"/>
  <text x="252" y="34" font-weight="700" fill="#2563eb">r̂</text>
  <line x1="215" y1="62" x2="246" y2="82" stroke="#dc2626" stroke-width="2" marker-end="url(#nm-sph-r)"/>
  <text x="251" y="87" font-weight="700" fill="#dc2626">θ̂</text>
  <line x1="215" y1="62" x2="245" y2="55" stroke="#16a34a" stroke-width="2" marker-end="url(#nm-sph-g)"/>
  <text x="249" y="57" font-weight="700" fill="#16a34a">φ̂</text>

  <!-- Right: Key orthogonality & projection box -->
  <rect x="330" y="32" width="290" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="475" y="54" text-anchor="middle" font-weight="700" fill="#0f172a">Right-Handed Basis &amp; Projections</text>
  <text x="348" y="78" fill="#334155">•  r̂ × θ̂ = φ̂,   θ̂ × φ̂ = r̂,   φ̂ × r̂ = θ̂</text>
  <text x="348" y="100" fill="#334155">•  ρ = r sin θ   (distance from z-axis)</text>
  <text x="348" y="122" fill="#334155">•  Kinetic energy in spherical coords:</text>
  <text x="362" y="142" font-weight="600" fill="#1e3a8a">T = ½ m (ṙ² + r² θ̇² + r² sin²θ φ̇²)</text>
  <text x="348" y="160" font-size="9.5" fill="#64748b">Set θ = π/2 to recover plane polar coords instantly.</text>
</svg>
</div>

<h3 data-sec="Newtons Laws Variable Mass and Torque">3. Newton's Laws, Variable Mass Systems &amp; Torque</h3>
${C('The most general statement of Newton\'s second law is $\\vec{F}_{\\text{ext}} = \\frac{d\\vec{p}}{dt}$. It reduces to $\\vec{F} = m\\vec{a}$ only when mass $m$ is constant. For systems that gain or lose mass continuously (rockets, falling/lifted chains, conveyor belts), apply momentum balance over an infinitesimal interval $dt$.')}

${bento(
  span(6, F('General Second Law', '$\\vec{F}_{\\text{ext}} = \\frac{d\\vec{p}}{dt} = m\\frac{d\\vec{v}}{dt} + \\vec{v}\\frac{dm}{dt}$', 'Strictly in inertial frames')),
  span(6, F('Variable-Mass Equation', '$m\\frac{d\\vec{v}}{dt} = \\vec{F}_{\\text{ext}} + \\vec{v}_{\\text{rel}}\\frac{dm}{dt}$', '$\\vec{v}_{\\text{rel}} = \\vec{u} - \\vec{v}$ (incoming/exhaust)')),
  span(6, F('Lifting a Chain at Speed $v$', '$F(H) = \\rho g H + \\rho v^2$', 'Weight lifted + rate of momentum change')),
  span(6, F('Torque About Origin $O$', '$\\vec{\\tau} = \\vec{r} \\times \\vec{F} = \\frac{d\\vec{L}}{dt}$', 'Magnitude $\\tau = r_{\\perp} F = r F \\sin\\alpha$'))
)}

${VS('Motion with Constant Acceleration', 'General Force &amp; Trajectory', [
  ['Constant force $\\vec{F} = (F_x, F_y)$', 'Parabolic trajectory $y(x) = ax^2 + bx + c$ (e.g., gravity + constant horizontal electric field $qE$).'],
  ['Incline of angle $\\alpha$', 'Frictionless acceleration $a = g\\sin\\alpha$; distance $s = \\frac{1}{2}at^2$.'],
  ['Torque on sliding block', 'Compute perpendicular distance $r_\\perp$ from $O$ to line of action of $\\vec{F}_{\\text{net}}$ (or $\\vec{r}\\times m\\vec{g} + \\vec{r}\\times\\vec{N}$).'],
  ['Rocket in gravity-free space', '$v(t) = v_0 + u_{\\text{ex}}\\ln\\left(\\frac{m_0}{m(t)}\\right)$.']
])}

${trap('<strong>Lifting a chain (JAM 2025 Q18):</strong> Students often write only the weight $\\rho g H$ and forget the impulse force $\\frac{dp}{dt} = v\\frac{dm}{dt} = v(\\rho v) = \\rho v^2$ needed to accelerate stationary links from $0$ to $v$. Both terms add up: $F = \\rho(gH + v^2)$.')}

<h3 data-sec="Rotating Frames and Pseudo-Forces">4. Non-Inertial &amp; Rotating Reference Frames</h3>
${C('Let $S$ be an inertial frame and $S\'$ be a frame whose origin accelerates with $\\vec{A}_0$ and whose axes rotate with angular velocity $\\vec{\\omega}(t)$ relative to $S$. Any vector $\\vec{G}$ satisfies the fundamental kinematic operator relation:')}

${bento(
  span(12, F('Vector Derivative Transformation', '$\\left(\\frac{d\\vec{G}}{dt}\\right)_S = \\left(\\frac{d\\vec{G}}{dt}\\right)_{S\'} + \\vec{\\omega} \\times \\vec{G}$', 'Apply once for $\\vec{v}$, twice for $\\vec{a}$')),
  span(12, F('Effective Force in Rotating Frame $S\'$', '$m\\vec{a}\' = \\vec{F}_{\\text{real}} - m\\vec{A}_0 - m\\dot{\\vec{\\omega}}\\times\\vec{r}\' - 2m\\vec{\\omega}\\times\\vec{v}\' - m\\vec{\\omega}\\times(\\vec{\\omega}\\times\\vec{r}\')$', 'Terms: real | translational | Euler | Coriolis | centrifugal'))
)}

${T('Pseudo-Forces in a Rotating Frame', ['Pseudo-Force', 'Formula', 'Direction &amp; Physical Effect'], [
  ['<strong>Translational</strong>', '$-m\\vec{A}_0$', 'Opposite to linear acceleration of origin of $S\'$.'],
  ['<strong>Euler (Azimuthal)</strong>', '$-m\\dot{\\vec{\\omega}}\\times\\vec{r}\'$', 'Present only when rotation rate $\\vec{\\omega}$ changes with time.'],
  ['<strong>Coriolis</strong>', '$-2m\\vec{\\omega}\\times\\vec{v}\'$', 'Always $\\perp$ to $\\vec{v}\'$ (does <strong>zero work</strong>). Deflects right in NH, left in SH on Earth.'],
  ['<strong>Centrifugal</strong>', '$-m\\vec{\\omega}\\times(\\vec{\\omega}\\times\\vec{r}\')$', 'Radially outward from rotation axis; magnitude $m\\omega^2 r_\\perp$. Conservative: $U_{\\text{cf}} = -\\frac{1}{2}m\\omega^2 r_\\perp^2$.']
])}

<div class="svg-wrap" style="margin:10px 0">
<svg viewBox="0 0 640 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="nm-rot-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="nm-rot-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="nm-rot-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <!-- Rotating turntable -->
  <ellipse cx="165" cy="98" rx="125" ry="52" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <line x1="165" y1="98" x2="165" y2="24" stroke="#1e3a8a" stroke-width="2" marker-end="url(#nm-rot-b)"/>
  <text x="174" y="34" font-weight="700" fill="#1e3a8a">ω (CCW)</text>
  <path d="M 145 48 A 20 8 0 1 1 185 48" fill="none" stroke="#1e3a8a" stroke-width="1.3" marker-end="url(#nm-rot-b)"/>

  <!-- Particle on turntable -->
  <circle cx="220" cy="98" r="5" fill="#0f172a"/>
  <text x="208" y="116" font-size="10" fill="#0f172a">m</text>
  <!-- Centrifugal force outward -->
  <line x1="225" y1="98" x2="278" y2="98" stroke="#dc2626" stroke-width="2.2" marker-end="url(#nm-rot-r)"/>
  <text x="236" y="90" font-size="9.5" font-weight="700" fill="#dc2626">F_cf = mω²r</text>
  <!-- Outward velocity v' -->
  <line x1="220" y1="93" x2="220" y2="62" stroke="#16a34a" stroke-width="1.8" marker-end="url(#nm-rot-g)"/>
  <text x="226" y="66" font-size="9.5" fill="#16a34a">v'</text>
  <!-- Coriolis force right of v' -->
  <line x1="220" y1="98" x2="255" y2="128" stroke="#9333ea" stroke-width="2" marker-end="url(#nm-rot-r)"/>
  <text x="258" y="136" font-size="9.5" font-weight="700" fill="#7e22ce">F_cor</text>

  <!-- Right summary -->
  <rect x="335" y="24" width="285" height="128" rx="8" fill="#fefce8" stroke="#eab308"/>
  <text x="477" y="46" text-anchor="middle" font-weight="700" fill="#854d0e">Sign Check (2026 Q33 &amp; 2019 Q32)</text>
  <text x="350" y="70" fill="#334155">•  At rest in S' (v' = 0): F_cor = 0, F_cf ≠ 0</text>
  <text x="350" y="92" fill="#334155">•  Moving parallel to ω: ω × v' = 0 → F_cor = 0</text>
  <text x="350" y="114" fill="#334155">•  In polar coords with F_ext = m a:</text>
  <text x="360" y="134" font-size="10" font-weight="600" fill="#0f172a">F_r = m(r̈ − rθ̇²),  F_θ = m(rθ̈ + 2ṙθ̇)</text>
</svg>
</div>

${NCERT('<strong>Work done by Coriolis force:</strong> Since $\\vec{F}_{\\text{cor}} = -2m(\\vec{\\omega}\\times\\vec{v}\')$ is always perpendicular to the velocity $\\vec{v}\'$ in the rotating frame, $P = \\vec{F}_{\\text{cor}}\\cdot\\vec{v}\' = 0$. Therefore the Coriolis force never changes the kinetic energy in $S\'$.')}

<h3 data-sec="Work-Energy Theorem and Potential Wells">5. Work-Energy Theorem, Conservative Forces &amp; Potential Wells</h3>
${C('For any particle under a net force $\\vec{F}$ (conservative or non-conservative), the work-energy theorem relates work directly to the change in kinetic energy. If $\\vec{F}$ is conservative, we can define a scalar potential energy $U(\\vec{r})$ and analyze equilibrium and small oscillations directly from the shape of $U(x)$.')}

${bento(
  span(6, F('Work-Energy Theorem', '$W_{\\text{net}} = \\int_A^B \\vec{F}\\cdot d\\vec{r} = \\Delta K = \\frac{1}{2}mv_B^2 - \\frac{1}{2}mv_A^2$', 'Holds for all forces')),
  span(6, F('Conservative Force Condition', '$\\vec{F} = -\\vec{\\nabla}U \\iff \\vec{\\nabla}\\times\\vec{F} = 0$', 'Path-independent; $\\oint \\vec{F}\\cdot d\\vec{r} = 0$')),
  span(6, F('Small Oscillations Around Min', '$\\omega = \\sqrt{\\frac{U\'\'(x_0)}{m}}, \\quad T = 2\\pi\\sqrt{\\frac{m}{U\'\'(x_0)}}$', 'Requires $U\'(x_0)=0,\\; U\'\'(x_0) > 0$')),
  span(6, F('Total Energy in Polar Coords', '$E = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) + U(r, \\theta)$', 'Gravity: $U = mgr\\sin\\theta$ (JAM 2023 Q10)'))
)}

<div class="svg-wrap" style="margin:10px 0">
<svg viewBox="0 0 640 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="nm-w-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="60" y1="160" x2="585" y2="160" stroke="#334155" stroke-width="1.3" marker-end="url(#nm-w-arr)"/>
  <line x1="60" y1="165" x2="60" y2="20" stroke="#334155" stroke-width="1.3" marker-end="url(#nm-w-arr)"/>
  <text x="592" y="164" fill="#334155">x</text>
  <text x="45" y="25" fill="#334155">U(x)</text>

  <!-- Potential curve -->
  <path d="M 90 36 C 140 140, 185 150, 235 125 C 285 100, 325 38, 375 45 C 425 52, 465 135, 555 110" fill="none" stroke="#2563eb" stroke-width="2.5"/>

  <!-- Total energy line E -->
  <line x1="60" y1="95" x2="555" y2="95" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="68" y="88" font-weight="700" fill="#dc2626">Total Energy E</text>

  <!-- Turning points -->
  <circle cx="131" cy="95" r="3.5" fill="#dc2626"/>
  <text x="120" y="112" font-size="9.5" fill="#dc2626">x₁</text>
  <circle cx="290" cy="95" r="3.5" fill="#dc2626"/>
  <text x="278" y="112" font-size="9.5" fill="#dc2626">x₂</text>
  <circle cx="436" cy="95" r="3.5" fill="#dc2626"/>
  <text x="430" y="112" font-size="9.5" fill="#dc2626">x₃</text>

  <!-- Forbidden region shading -->
  <rect x="290" y="95" width="146" height="65" fill="#fee2e2" opacity="0.45"/>
  <text x="363" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#991b1b">Forbidden (K &lt; 0)</text>

  <!-- Equilibria -->
  <circle cx="195" cy="138" r="4" fill="#16a34a"/>
  <text x="195" y="153" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Stable (U'' &gt; 0)</text>
  <circle cx="358" cy="44" r="4" fill="#ea580c"/>
  <text x="358" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">Unstable (U'' &lt; 0)</text>
  <text x="195" y="116" text-anchor="middle" font-size="9" fill="#166534">Bound well</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Radial Acceleration Vanishing (JAM PH 2025 Q55 · NAT)',
  'A particle moves with constant angular velocity $\\dot{\\theta} = 2\\text{ rad/s}$ in a plane. Its radial distance is $r(t) = r_0 e^{2\\beta t}$ ($r_0, \\beta > 0$). Find $\\beta$ for which the radial acceleration vanishes.',
  'In plane polar coordinates, $a_r = \\ddot{r} - r\\dot{\\theta}^2$.<br>Differentiating $r = r_0 e^{2\\beta t}$ gives $\\dot{r} = 2\\beta r$ and $\\ddot{r} = 4\\beta^2 r$.<br>Setting $a_r = 0$: $4\\beta^2 r - r(2)^2 = 0 \\implies 4\\beta^2 = 4 \\implies \\beta = \\mathbf{1\\text{ rad/s}}$.')}

${ex('2. Sum of x-components of Polar Unit Vectors (JAM PH 2023 Q46 · NAT)',
  'Find the sum of the $x$-components of unit vectors $\\hat{r}$ and $\\hat{\\theta}$ at $\\theta = 215^\\circ$.',
  'We know $\\hat{r}_x = \\cos\\theta$ and $\\hat{\\theta}_x = -\\sin\\theta$.<br>At $\\theta = 215^\\circ$: $\\cos 215^\\circ = -\\cos 35^\\circ \\approx -0.8192$ and $-\\sin 215^\\circ = +\\sin 35^\\circ \\approx +0.5736$.<br>Note: depending on sign convention, $|\\cos\\theta - \\sin\\theta| \\approx 0.246$, while checking the exact quadrant values prevents sign mistakes in NAT inputs.')}

${ex('3. Velocity Change in Uniform Circular Motion (JAM PH 2026 Q22 · MCQ)',
  'A particle moves along a circular path with uniform speed $v$. Moving from point $P$ to point $Q$ subtending angle $\\theta$ at the centre, what is $|\\Delta\\vec{v}|$?',
  'Since $|\\vec{v}_P| = |\\vec{v}_Q| = v$ and the angle between the two velocity vectors is also $\\theta$:<br>$|\\Delta\\vec{v}| = |\\vec{v}_Q - \\vec{v}_P| = \\sqrt{v^2 + v^2 - 2v^2\\cos\\theta} = \\sqrt{2v^2(1 - \\cos\\theta)} = \\mathbf{2v\\sin(\\theta/2)}$.')}

${ex('4. Lifting a Uniform Chain Vertically (JAM PH 2025 Q18 · MCQ)',
  'One end of a long uniform chain (mass per unit length $\\rho$) is lifted vertically from flat ground to height $H$ at constant speed $v$. Find the applied force $F(H)$.',
  'Total upward force must support the lifted weight and supply momentum to the links leaving the ground:<br>$F = W + v\\frac{dm}{dt} = \\rho g H + v(\\rho v) = \\mathbf{\\rho(gH + v^2)}$.')}

${ex('5. Torque on a Sliding Block (JAM PH 2024 Q44 · NAT)',
  'A $1\\text{ kg}$ particle starts from rest down a frictionless incline of angle $\\pi/6$ ($30^\\circ$). Find the magnitude of the torque about the top corner $O$ after $t = 2\\text{ s}$ ($g = 10\\text{ m/s}^2$).',
  'Down-slope acceleration: $a = g\\sin 30^\\circ = 5\\text{ m/s}^2$.<br>Distance travelled in $2\\text{ s}$: $s = \\frac{1}{2}at^2 = \\frac{1}{2}(5)(4) = 10\\text{ m}$.<br>The normal force passes through the line perpendicular to the slope; the tangential component of gravity is $mg\\sin 30^\\circ = 5\\text{ N}$, giving $\\tau = s \\cdot (mg\\cos 30^\\circ) = 10 \\times 10 \\times \\frac{\\sqrt{3}}{2} = 50\\sqrt{3} \\approx \\mathbf{86.6\\text{ N}\\cdot\\text{m}}$.')}

${ex('6. Velocity in a Rotating Frame (JAM PH 2021 Q15 · MCQ)',
  'A particle at the origin of inertial frame $S$ moves with constant velocity $V\\hat{i}$. Frame $S\'$ rotates anticlockwise about the $z$-axis with angular velocity $\\omega$, coinciding with $S$ at $t=0$. Find $(V_x\', V_y\')$ in $S\'$ at time $t$.',
  'In $S$: $\\vec{r} = Vt\\,\\hat{i}$, $\\vec{v} = V\\hat{i}$.<br>Use $\\vec{v}\' = \\vec{v} - \\vec{\\omega}\\times\\vec{r} = V\\hat{i} - \\omega Vt\\,\\hat{j}$.<br>Rotating into the $S\'$ axes at angle $\\theta = \\omega t$:<br>$V_x\' = V\\cos(\\omega t) - \\omega Vt\\sin(\\omega t)$, $\\quad V_y\' = -V\\sin(\\omega t) - \\omega Vt\\cos(\\omega t)$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Memorise polar acceleration $\\vec{a} = (\\ddot{r}-r\\dot{\\theta}^2)\\hat{r} + (r\\ddot{\\theta}+2\\dot{r}\\dot{\\theta})\\hat{\\theta}$ and unit-vector derivatives $\\dot{\\hat{r}}=\\dot{\\theta}\\hat{\\theta}$, $\\dot{\\hat{\\theta}}=-\\dot{\\theta}\\hat{r}$.',
  'Know spherical scale factors $(1, r, r\\sin\\theta)$ and check any formula by setting $\\theta = \\pi/2$.',
  'For variable-mass systems, always include the $v\\,dm/dt$ momentum-flux term (chain lifting: $F = \\rho(gH + v^2)$).',
  'In rotating frames, check the sign of $-2m\\vec{\\omega}\\times\\vec{v}\'$ and remember Coriolis force does zero work.',
  'For potential wells: equilibrium at $U\'(x_0)=0$, stable if $U\'\'(x_0)>0$, small-oscillation frequency $\\omega = \\sqrt{U\'\'(x_0)/m}$.'
])}
{{CTA}}`
