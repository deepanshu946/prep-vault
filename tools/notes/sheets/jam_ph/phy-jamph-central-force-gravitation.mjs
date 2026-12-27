import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet on conservative & central forces, two-body reduction, effective potential, Binet orbit equation, Kepler’s three laws, Virial theorem, and gravitation.',
  refs: ['Kleppner & Kolenkow — An Introduction to Mechanics', 'Goldstein — Classical Mechanics (Ch. 3)', 'IIT JAM Physics PYQs (2016–2026)'],
  scope: 'Conservative forces, central force motion, reduced mass, effective potential Veff, circular orbit stability, Binet equation & conic sections, Kepler’s 3 laws, Virial theorem, gravitational field & potential (shell/sphere), orbital & escape velocities',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '23 total · 10 MCQ · 5 MSQ · 8 NAT'],
  ['Top Subtopic', 'Kepler’s laws (13/23 = 56%)'],
  ['Core Skills', 'Veff analysis, L & E conservation, r_p/r_a ratios'],
  ['Common Traps', 'Height vs radius from center; total E = −K (bound)'],
])}

${MAP('Big-Picture Concept Map: Central Force & Gravitation', `<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="cfg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="112" height="48" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="64" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">2-Body System</text>
  <text x="64" y="56" text-anchor="middle" font-size="9.5" fill="#475569">m1, m2, V(|r1−r2|)</text>

  <line x1="120" y1="44" x2="146" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#cfg-arr)"/>

  <rect x="148" y="20" width="116" height="48" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="206" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">1-Body Reduction</text>
  <text x="206" y="56" text-anchor="middle" font-size="9.5" fill="#475569">μ = m1m2/(m1+m2)</text>

  <line x1="264" y1="44" x2="290" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#cfg-arr)"/>

  <rect x="292" y="20" width="122" height="48" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="353" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Effective Potential</text>
  <text x="353" y="56" text-anchor="middle" font-size="9.5" fill="#475569">Veff = V(r) + L²/2μr²</text>

  <line x1="414" y1="44" x2="440" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#cfg-arr)"/>

  <rect x="442" y="20" width="112" height="48" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="498" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Conic Sections</text>
  <text x="498" y="56" text-anchor="middle" font-size="9.5" fill="#475569">1/r = (1+e cos θ)/ℓ</text>

  <line x1="554" y1="44" x2="576" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#cfg-arr)"/>

  <rect x="578" y="20" width="94" height="48" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="625" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Kepler Laws</text>
  <text x="625" y="56" text-anchor="middle" font-size="9.5" fill="#475569">e, dA/dt, T² ∝ a³</text>

  <line x1="206" y1="68" x2="206" y2="92" stroke="#475569" stroke-width="1.4" marker-end="url(#cfg-arr)"/>
  <line x1="353" y1="68" x2="353" y2="92" stroke="#475569" stroke-width="1.4" marker-end="url(#cfg-arr)"/>
  <line x1="498" y1="68" x2="498" y2="92" stroke="#475569" stroke-width="1.4" marker-end="url(#cfg-arr)"/>

  <rect x="132" y="94" width="148" height="38" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="206" y="111" text-anchor="middle" font-size="10" font-weight="600" fill="#1e293b">Conservative Force</text>
  <text x="206" y="124" text-anchor="middle" font-size="9" fill="#475569">∇ × F = 0, E = T + V const</text>

  <rect x="292" y="94" width="122" height="38" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="353" y="111" text-anchor="middle" font-size="10" font-weight="600" fill="#1e293b">L = const → Planar</text>
  <text x="353" y="124" text-anchor="middle" font-size="9" fill="#475569">τ = r × F = 0 always</text>

  <rect x="426" y="94" width="144" height="38" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="498" y="111" text-anchor="middle" font-size="10" font-weight="600" fill="#1e293b">Virial &amp; Gravitation</text>
  <text x="498" y="124" text-anchor="middle" font-size="9" fill="#475569">2⟨T⟩ = n⟨V⟩, v_esc = √2 v_orb</text>
</svg>`, 'Flow of analysis from any isolated two-body central-force interaction to Keplerian orbits, Virial theorem, and gravitational escape.')}

<h3 data-sec="1. Conservative & Central Forces">1. Conservative & Central Forces</h3>
${C('A force field $\\vec{F}(\\vec{r})$ is <b>conservative</b> if work done between any two points is path-independent (equivalently, $\\oint \\vec{F}\\cdot d\\vec{r} = 0$, $\\nabla\\times\\vec{F}=0$, or $\\vec{F} = -\\nabla V$). A force is <b>central</b> if it is always directed along the line joining the particle to a fixed origin and its magnitude depends only on the radial distance $r$:')}

${bento(
  span(6, F('Central Force Form', '$\\vec{F}(\\vec{r}) = f(r)\\,\\hat{r} = -\\frac{dV(r)}{dr}\\,\\hat{r}$', 'Always conservative (spherically symmetric)')),
  span(6, F('Torque & Angular Momentum', '$\\vec{\\tau} = \\vec{r}\\times\\vec{F} = 0 \\implies \\vec{L} = \\text{const}$', 'Direction fixed $\\implies$ motion lies in a plane')),
  span(6, F('Areal Velocity (General)', '$\\frac{dA}{dt} = \\frac{1}{2}r^2\\dot{\\theta} = \\frac{L}{2\\mu} = \\text{const}$', 'Holds for ANY central force, not just $1/r^2$')),
  span(6, F('Curl Test (Conservative)', '$\\nabla \\times \\vec{F} = 0 \\iff \\frac{\\partial F_z}{\\partial y}=\\frac{\\partial F_y}{\\partial z},\\text{ cyc.}$', 'Always check in JAM MSQs!'))
)}

${T(
  ['Quantity / Property', 'General Central Force $f(r)\\hat{r}$', 'Inverse-Square Force $-k/r^2\\,\\hat{r}$'],
  [
    ['Total Energy $E = T + V$', 'Conserved', 'Conserved'],
    ['Angular Momentum $\\vec{L}$', 'Conserved (magnitude & direction)', 'Conserved'],
    ['Plane of Motion', 'Fixed (perpendicular to $\\vec{L}$)', 'Fixed'],
    ['Areal Velocity $dA/dt = L/(2\\mu)$', 'Constant', 'Constant'],
    ['Closed Orbits for all bound $E$', 'Only for $1/r$ & $r^2$ (Bertrand’s thm.)', 'Yes (ellipses / circles)'],
    ['Laplace–Runge–Lenz vector $\\vec{A}$', 'Not conserved', 'Conserved (no precession)'],
  ]
)}

${key('Every spherically symmetric central force $f(r)\\hat{r}$ is <b>automatically conservative</b>. Conversely, a force like $V(x,y,z) = -ky/(x^2+y^2+z^2)$ (JAM 2026 Q12) is conservative because it derives from a scalar potential, but it is <b>not central</b> because $\\vec{F}$ does not point purely along $\\hat{r}$.')}
${trap('In a non-central force, $L$ is generally <b>not</b> conserved, though a specific component (like $L_y$ if $V$ is symmetric about the $y$-axis) can still be conserved!')}

<h3 data-sec="2. Two-Body Reduction & Reduced Mass">2. Two-Body Reduction & Reduced Mass</h3>
${C('For two isolated particles of masses $m_1, m_2$ interacting via a mutual central potential $V(|\\vec{r}_1 - \\vec{r}_2|)$, we transform to center-of-mass coordinate $\\vec{R}$ and relative coordinate $\\vec{r} = \\vec{r}_1 - \\vec{r}_2$. Since no external force acts, $\\vec{R}$ moves with constant velocity and the relative motion reduces to an equivalent one-body problem of <b>reduced mass</b> $\\mu$.')}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:640px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
  <defs>
    <marker id="cfg-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="cfg-vr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Left: Lab frame -->
  <text x="155" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Two-Body (CM Frame)</text>
  <line x1="65" y1="100" x2="250" y2="62" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
  <!-- CM -->
  <circle cx="145" cy="83.5" r="4" fill="#16a34a"/>
  <text x="145" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">CM</text>
  <!-- m1 -->
  <circle cx="65" cy="100" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="65" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">m1</text>
  <!-- m2 -->
  <circle cx="250" cy="62" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="250" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">m2</text>
  <!-- r1 and r2 arrows -->
  <line x1="145" y1="83.5" x2="81" y2="96.8" stroke="#2563eb" stroke-width="1.6" marker-end="url(#cfg-v)"/>
  <text x="108" y="82" text-anchor="middle" font-size="10" fill="#1d4ed8">r1</text>
  <line x1="145" y1="83.5" x2="238" y2="64.5" stroke="#dc2626" stroke-width="1.6" marker-end="url(#cfg-vr)"/>
  <text x="195" y="66" text-anchor="middle" font-size="10" fill="#b91c1c">r2</text>
  <text x="155" y="132" text-anchor="middle" font-size="9.5" fill="#475569">m1 r1 = m2 r2,  r = r1 + r2</text>
  <text x="155" y="148" text-anchor="middle" font-size="9.5" fill="#475569">Same ω about CM: L1/L2 = m2/m1</text>

  <!-- Equivalence arrow -->
  <text x="320" y="88" text-anchor="middle" font-size="20" font-weight="700" fill="#475569">⇒</text>

  <!-- Right: Reduced 1-body -->
  <text x="485" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Equivalent 1-Body Problem</text>
  <circle cx="400" cy="90" r="6" fill="#334155"/>
  <text x="400" y="110" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Fixed Origin</text>
  <line x1="406" y1="90" x2="555" y2="66" stroke="#2563eb" stroke-width="1.8" marker-end="url(#cfg-v)"/>
  <text x="480" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">r = r1 − r2</text>
  <circle cx="570" cy="64" r="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/>
  <text x="570" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">μ</text>
  <text x="485" y="132" text-anchor="middle" font-size="9.5" fill="#475569">μ = m1m2 / (m1 + m2)</text>
  <text x="485" y="148" text-anchor="middle" font-size="9.5" fill="#475569">μ r̈ = f(r) r̂ = −dV/dr r̂</text>
</svg>
</div>

${bento(
  span(6, F('Reduced Mass', '$\\mu = \\frac{m_1 m_2}{m_1 + m_2} < \\min(m_1,m_2)$', 'If $m_1 \\gg m_2$, then $\\mu \\approx m_2$')),
  span(6, F('CM Distances', '$r_1 = \\frac{m_2}{m_1+m_2}r, \\quad r_2 = \\frac{m_1}{m_1+m_2}r$', 'Heavier mass orbits closer to CM')),
  span(6, F('Total KE (CM Frame)', '$T_{\\text{CM}} = \\frac{1}{2}\\mu \\dot{r}^2 + \\frac{L^2}{2\\mu r^2}$', 'Same angular momentum $L = L_1 + L_2$')),
  span(6, F('Binary Orbital Period', '$T^2 = \\frac{4\\pi^2}{G(m_1+m_2)}\\,a^3$', 'Uses $m_1+m_2$, NOT just $m_1$!'))
)}

${key('For two masses orbiting their common CM with equal angular velocity $\\omega$: $L_1 = m_1 r_1^2 \\omega$, $L_2 = m_2 r_2^2 \\omega$. Since $m_1 r_1 = m_2 r_2$, we immediately get $L_1/L_2 = r_1/r_2 = m_2/m_1$ and $K_1/K_2 = m_2/m_1$ — the <b>lighter mass</b> carries more angular momentum and kinetic energy! (Directly tested in JAM 2025 Q32.)')}

<h3 data-sec="3. Effective Potential & Orbit Stability">3. Effective Potential & Orbit Stability</h3>
${C('Using conservation of angular momentum $L = \\mu r^2 \\dot{\\theta}$, we eliminate $\\dot{\\theta}$ from the total energy to reduce the radial motion to a 1D problem in the <b>effective potential</b> $V_{\\text{eff}}(r)$:')}

${bento(
  span(12, F('Effective Potential & Radial Energy', '$E = \\frac{1}{2}\\mu \\dot{r}^2 + V_{\\text{eff}}(r), \\qquad V_{\\text{eff}}(r) = V(r) + \\frac{L^2}{2\\mu r^2}$', '$\\frac{L^2}{2\\mu r^2}$ is the repulsive centrifugal barrier')),
  span(6, F('Circular Orbit Condition', '$\\left.\\frac{dV_{\\text{eff}}}{dr}\\right|_{r_0} = 0 \\iff \\frac{L^2}{\\mu r_0^3} = \\left.\\frac{dV}{dr}\\right|_{r_0}$', 'Centripetal force balances radial force')),
  span(6, F('Stability Condition', '$\\left.\\frac{d^2 V_{\\text{eff}}}{dr^2}\\right|_{r_0} > 0 \\iff V\'\'(r_0) + \\frac{3}{r_0}V\'(r_0) > 0$', 'Minimum of $V_{\\text{eff}}(r)$ is stable'))
)}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 620 215" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:620px;width:100%;height:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;">
  <!-- Axes -->
  <line x1="60" y1="110" x2="585" y2="110" stroke="#334155" stroke-width="1.4"/>
  <line x1="60" y1="20" x2="60" y2="195" stroke="#334155" stroke-width="1.4"/>
  <text x="595" y="114" font-size="11" font-weight="700" fill="#1e293b">r</text>
  <text x="48" y="25" font-size="11" font-weight="700" fill="#1e293b" text-anchor="end">Veff</text>
  <text x="48" y="114" font-size="10" fill="#64748b" text-anchor="end">0</text>

  <!-- Centrifugal barrier dashed -->
  <path d="M 88 22 Q 112 78, 220 98 T 560 107" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="155" y="34" font-size="9.5" fill="#64748b">+L² / (2μr²)</text>

  <!-- Gravitational -k/r dashed -->
  <path d="M 88 194 Q 130 142, 240 124 T 560 113" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="148" y="188" font-size="9.5" fill="#64748b">−k / r</text>

  <!-- Veff curve -->
  <path d="M 96 22 C 110 85, 138 166, 185 166 C 245 166, 330 126, 560 115" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <text x="315" y="150" font-size="10.5" font-weight="700" fill="#1d4ed8">Veff(r) = −k/r + L²/2μr²</text>

  <!-- E > 0 hyperbola -->
  <line x1="60" y1="72" x2="555" y2="72" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5 3"/>
  <text x="558" y="75" font-size="9.5" font-weight="600" fill="#dc2626">E &gt; 0 (Hyperbola)</text>

  <!-- E = 0 parabola -->
  <text x="558" y="102" font-size="9.5" font-weight="600" fill="#475569">E = 0 (Parabola)</text>

  <!-- E < 0 ellipse -->
  <line x1="60" y1="138" x2="555" y2="138" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="5 3"/>
  <text x="558" y="141" font-size="9.5" font-weight="600" fill="#15803d">E &lt; 0 (Ellipse)</text>
  <circle cx="132" cy="138" r="3.5" fill="#16a34a"/>
  <circle cx="298" cy="138" r="3.5" fill="#16a34a"/>
  <line x1="132" y1="138" x2="132" y2="110" stroke="#16a34a" stroke-width="1" stroke-dasharray="2 2"/>
  <line x1="298" y1="138" x2="298" y2="110" stroke="#16a34a" stroke-width="1" stroke-dasharray="2 2"/>
  <text x="132" y="104" text-anchor="middle" font-size="9" font-weight="600" fill="#15803d">r_min</text>
  <text x="298" y="104" text-anchor="middle" font-size="9" font-weight="600" fill="#15803d">r_max</text>

  <!-- E_min circle -->
  <circle cx="185" cy="166" r="4" fill="#ea580c"/>
  <line x1="185" y1="166" x2="185" y2="110" stroke="#ea580c" stroke-width="1" stroke-dasharray="2 2"/>
  <text x="185" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">r0 (E = Emin, Circle)</text>
</svg>
</div>

${T(
  ['Force Law $f(r)$', 'Potential $V(r)$', 'Stability Test $V\'\'+3V\'/r$', 'Circular Orbit Stable?'],
  [
    ['$-k/r^n$ (attractive)', '$\\propto -r^{1-n}$ ($n\\ne 1$)', '$(3-n)k/r_0^{n+1} > 0$', 'Stable iff $n < 3$'],
    ['$-k/r^2$ (gravity / Coulomb)', '$-k/r$', '$k/r_0^3 > 0$', '<b>Yes</b> (closed ellipses)'],
    ['$-kr$ (3D isotropic SHO)', '$+\\frac{1}{2}kr^2$', '$4k > 0$', '<b>Yes</b> (closed ellipses)'],
    ['$-k/r^3$', '$-k/(2r^2)$', '$0$ (neutral)', 'Marginally unstable'],
    ['$-k/r^4$', '$-k/(3r^3)$', '$-k/r_0^5 < 0$', '<b>No</b> (unstable)'],
  ]
)}

<h3 data-sec="4. Orbit Equation & Conic Sections">4. Orbit Equation & Conic Sections</h3>
${C('Substituting $u = 1/r$ into the radial equation of motion gives <b>Binet’s differential equation</b> of the orbit $r(\\theta)$. For the attractive inverse-square force $f(r) = -k/r^2$ (with $k = GMm$ for gravity), the exact solution is a conic section with one focus at the origin.')}

${bento(
  span(6, F('Binet’s Equation', '$\\frac{d^2 u}{d\\theta^2} + u = -\\frac{\\mu}{L^2 u^2}\\,f\\!\\left(\\frac{1}{u}\\right)$', 'Where $u = 1/r$')),
  span(6, F('Kepler Orbit (Conic)', '$\\frac{1}{r} = \\frac{1 + e\\cos(\\theta - \\theta_0)}{\\ell}$', 'Semi-latus rectum $\\ell = \\frac{L^2}{\\mu k}$')),
  span(6, F('Eccentricity', '$e = \\sqrt{1 + \\frac{2EL^2}{\\mu k^2}}$', 'For gravity: $k = GM\\mu$')),
  span(6, F('Ellipse Semi-Axes', '$a = \\frac{k}{2|E|}, \\quad b = \\frac{L}{\\sqrt{2\\mu|E|}}$', '$\\ell = b^2/a = a(1-e^2)$'))
)}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:600px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
  <!-- Common focus -->
  <circle cx="150" cy="92" r="5" fill="#ea580c"/>
  <text x="150" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#c2410c">Focus (Sun)</text>

  <!-- Circle e = 0 -->
  <circle cx="150" cy="92" r="46" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <text x="150" y="38" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1d4ed8">Circle (e = 0, E = Emin)</text>

  <!-- Ellipse 0 < e < 1 -->
  <ellipse cx="220" cy="92" rx="116" ry="70" fill="none" stroke="#16a34a" stroke-width="1.9"/>
  <text x="278" y="32" text-anchor="middle" font-size="9.5" font-weight="600" fill="#15803d">Ellipse (0 &lt; e &lt; 1, E &lt; 0)</text>

  <!-- Parabola e = 1 -->
  <path d="M 104 92 Q 104 20, 415 12" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <path d="M 104 92 Q 104 164, 415 172" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="485" y="32" text-anchor="middle" font-size="9.5" font-weight="600" fill="#6d28d9">Parabola (e = 1, E = 0)</text>

  <!-- Hyperbola e > 1 -->
  <path d="M 118 92 Q 126 30, 520 4" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <path d="M 118 92 Q 126 154, 520 180" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <text x="495" y="152" text-anchor="middle" font-size="9.5" font-weight="600" fill="#dc2626">Hyperbola (e &gt; 1, E &gt; 0)</text>
</svg>
</div>

${T(
  ['Energy $E$', 'Eccentricity $e$', 'Orbit Shape', 'Turning Points'],
  [
    ['$E = E_{\\min} = -\\frac{\\mu k^2}{2L^2}$', '$e = 0$', 'Circle (bound)', '$r_p = r_a = \\ell$'],
    ['$E_{\\min} < E < 0$', '$0 < e < 1$', 'Ellipse (bound)', '$r_p = a(1-e),\\; r_a = a(1+e)$'],
    ['$E = 0$', '$e = 1$', 'Parabola (unbound)', '$r_{\\min} = \\frac{\\ell}{2} = \\frac{L^2}{2GMm^2}$'],
    ['$E > 0$', '$e > 1$', 'Hyperbola (unbound)', '$r_{\\min} = \\frac{\\ell}{1+e},\\; r_{\\max} = \\infty$'],
  ]
)}

<h3 data-sec="5. Kepler’s Three Laws & Orbital Ratios">5. Kepler’s Three Laws & Orbital Ratios</h3>
${PTS('Kepler’s Three Laws of Planetary Motion', [
  '<b>1st Law (Law of Orbits):</b> Every planet moves in an elliptical orbit with the Sun at one focus.',
  '<b>2nd Law (Law of Areas):</b> The radius vector from the Sun to a planet sweeps out equal areas in equal intervals of time: $\\frac{dA}{dt} = \\frac{L}{2\\mu} = \\text{const}$.',
  '<b>3rd Law (Law of Periods):</b> The square of the orbital period is proportional to the cube of the semi-major axis: $T^2 = \\frac{4\\pi^2}{GM}\\,a^3$.',
])}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:600px;width:100%;height:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;">
  <ellipse cx="300" cy="95" rx="220" ry="74" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/>
  <!-- Major axis -->
  <line x1="80" y1="95" x2="520" y2="95" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <!-- Minor axis -->
  <line x1="300" y1="21" x2="300" y2="169" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <!-- Center -->
  <circle cx="300" cy="95" r="3" fill="#475569"/>
  <text x="300" y="110" text-anchor="middle" font-size="9" fill="#475569">O</text>
  <!-- Sun at left focus -->
  <circle cx="170" cy="95" r="9" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
  <text x="170" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Sun (Focus)</text>
  <!-- Equal area wedge at perihelion -->
  <path d="M 170 95 L 86 73 A 220 74 0 0 0 86 117 Z" fill="#bfdbfe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1"/>
  <text x="108" y="99" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e3a8a">dA</text>
  <!-- Perihelion & Aphelion labels -->
  <circle cx="80" cy="95" r="4" fill="#dc2626"/>
  <text x="58" y="99" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">r_p</text>
  <circle cx="520" cy="95" r="4" fill="#16a34a"/>
  <text x="542" y="99" text-anchor="start" font-size="9.5" font-weight="700" fill="#15803d">r_a</text>
  <!-- a, b, ae labels -->
  <text x="235" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">c = ae</text>
  <text x="410" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">a (semi-major)</text>
  <text x="316" y="54" text-anchor="start" font-size="9.5" font-weight="700" fill="#334155">b = a√(1−e²)</text>
</svg>
</div>

${bento(
  span(6, F('Eccentricity from $r_p, r_a$', '$e = \\frac{r_a - r_p}{r_a + r_p}, \\quad a = \\frac{r_a + r_p}{2}$', 'Use distances from <b>center</b> of Earth/Sun')),
  span(6, F('Speed Ratio (Perihelion/Aphelion)', '$\\frac{v_p}{v_a} = \\frac{r_a}{r_p} = \\frac{1 + e}{1 - e}$', 'From $L = m v_p r_p = m v_a r_a$')),
  span(6, F('Angular Momentum in Terms of $r_p, r_a$', '$L = m\\sqrt{\\frac{2GM\\,r_p r_a}{r_p + r_a}}$', 'Directly solves JAM 2022 Q18!')),
  span(6, F('Total Energy of Elliptical Orbit', '$E = -\\frac{GMm}{2a} = -\\frac{GMm}{r_p + r_a}$', 'Depends <b>only</b> on semi-major axis $a$'))
)}

<h3 data-sec="6. Virial Theorem & Bound-State Energies">6. Virial Theorem & Bound-State Energies</h3>
${C('For any bound, periodic motion in a power-law potential $V(r) = k r^n$, the time-averaged kinetic energy $\\langle T \\rangle$ and potential energy $\\langle V \\rangle$ obey the <b>Virial theorem</b>:')}

${bento(
  span(6, F('General Virial Theorem', '$2\\langle T \\rangle = n\\langle V \\rangle$', 'For $V(r) \\propto r^n$')),
  span(6, F('Inverse-Square ($n = -1$)', '$\\langle T \\rangle = -\\frac{1}{2}\\langle V \\rangle = -E$', 'Circular orbit: $T = -E = \\frac{1}{2}|V|$')),
  span(6, F('Harmonic Oscillator ($n = +2$)', '$\\langle T \\rangle = \\langle V \\rangle = \\frac{E}{2}$', 'Equipartition of KE and PE')),
  span(6, F('Orbital vs Total Energy', '$E_{\\text{total}} = -\\frac{1}{2}mv^2 = -K$', 'Circular orbit only! (JAM 2024 Q55)'))
)}

<h3 data-sec="7. Gravitational Field, Potential & Velocities">7. Gravitational Field, Potential & Velocities</h3>
${C('Newton’s law of gravitation is mathematically identical to Coulomb’s law with $\\frac{1}{4\\pi\\varepsilon_0} \\to G$ and $q_1 q_2 \\to -m_1 m_2$. By Gauss’s law for gravity, $\\oint \\vec{g}\\cdot d\\vec{A} = -4\\pi G M_{\\text{enc}}$.')}

<div style="margin:10px 0;text-align:center;">
<svg viewBox="0 0 620 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" style="max-width:620px;width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
  <!-- Left plot: |g(r)| for solid sphere -->
  <text x="155" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Field |g(r)| — Solid Sphere</text>
  <line x1="40" y1="145" x2="275" y2="145" stroke="#334155" stroke-width="1.3"/>
  <line x1="40" y1="30" x2="40" y2="145" stroke="#334155" stroke-width="1.3"/>
  <line x1="125" y1="45" x2="125" y2="145" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="125" y="159" text-anchor="middle" font-size="9.5" fill="#475569">R</text>
  <text x="272" y="159" text-anchor="middle" font-size="9.5" fill="#475569">r</text>
  <polyline points="40,145 125,48" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 125 48 Q 160 112, 270 135" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="72" y="88" font-size="9" fill="#1d4ed8">∝ r</text>
  <text x="195" y="96" font-size="9" fill="#1d4ed8">∝ 1/r²</text>
  <text x="118" y="42" text-anchor="end" font-size="8.5" font-weight="600" fill="#1e3a8a">GM/R²</text>

  <!-- Right plot: V(r) for solid sphere -->
  <text x="465" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Potential V(r) — Solid Sphere</text>
  <line x1="345" y1="42" x2="585" y2="42" stroke="#334155" stroke-width="1.3"/>
  <line x1="345" y1="30" x2="345" y2="155" stroke="#334155" stroke-width="1.3"/>
  <line x1="430" y1="42" x2="430" y2="112" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="430" y="36" text-anchor="middle" font-size="9.5" fill="#475569">R</text>
  <text x="582" y="36" text-anchor="middle" font-size="9.5" fill="#475569">r</text>
  <path d="M 345 144 Q 395 142, 430 112" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <path d="M 430 112 Q 480 65, 580 50" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="342" y="148" text-anchor="end" font-size="8" font-weight="600" fill="#991b1b">−1.5GM/R</text>
  <text x="424" y="122" text-anchor="end" font-size="8" font-weight="600" fill="#991b1b">−GM/R</text>
</svg>
</div>

${T(
  ['Object / Region', 'Gravitational Field $g(r)$', 'Gravitational Potential $V(r)$'],
  [
    ['Spherical Shell ($r < R$)', '$0$', '$-\\frac{GM}{R}$ (constant)'],
    ['Spherical Shell ($r > R$)', '$-\\frac{GM}{r^2}$', '$-\\frac{GM}{r}$'],
    ['Solid Uniform Sphere ($r < R$)', '$-\\frac{GM}{R^3}\\,r$', '$-\\frac{GM}{2R^3}(3R^2 - r^2)$'],
    ['Solid Uniform Sphere ($r > R$)', '$-\\frac{GM}{r^2}$', '$-\\frac{GM}{r}$'],
  ]
)}

${bento(
  span(6, F('Circular Orbital Velocity', '$v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}$', 'At radius $r = R_E + h$')),
  span(6, F('Escape (Parabolic) Velocity', '$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}} = \\sqrt{2}\\,v_{\\text{orb}}$', '$\\Delta v = (\\sqrt{2}-1)v_{\\text{orb}} \\approx 0.414\\,v_{\\text{orb}}$'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. [JAM PH 2026 Q52 · NAT] Parabolic Orbit Boost',
  'A spacecraft orbits 200 km above Earth in a circular orbit. Find the minimum speed increase $\\Delta v$ (in km/s) to put it on a parabolic orbit. ($G = 6.67\\times10^{-11}$, $M_E = 6\\times10^{24}$ kg, $R_E = 6400$ km)',
  'Orbital radius: $r = 6400 + 200 = 6600\\text{ km} = 6.6\\times10^6\\text{ m}$.<br>' +
  '$v_{\\text{orb}} = \\sqrt{\\frac{GM_E}{r}} = \\sqrt{\\frac{6.67\\times10^{-11}\\times 6\\times10^{24}}{6.6\\times10^6}} = \\sqrt{6.064\\times10^7} \\approx 7.79\\text{ km/s}$.<br>' +
  'For a parabolic orbit ($E = 0$), $v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{orb}}$.<br>' +
  '$\\Delta v = (\\sqrt{2}-1)(7.79) = 0.4142\\times 7.79 \\approx \\mathbf{3.2\\text{ km/s}}$.'
)}

${ex('2. [JAM PH 2025 Q56 · NAT] Perihelion-to-Aphelion Speed Ratio',
  'A planet moves in an elliptical orbit with focus distance from center $c = a/2$. Find $v_p/v_a$.',
  'Eccentricity $e = c/a = 1/2 = 0.5$. By conservation of angular momentum:<br>' +
  '$\\frac{v_p}{v_a} = \\frac{r_a}{r_p} = \\frac{a(1+e)}{a(1-e)} = \\frac{1 + 0.5}{1 - 0.5} = \\frac{1.5}{0.5} = \\mathbf{3}$.'
)}

${ex('3. [JAM PH 2025 Q16 · MCQ] Rotating Equilateral Triangle of 3 Masses',
  'Three equal masses $M$ at the vertices of an equilateral triangle of side $d$ rotate with angular speed $\\omega$ about the CM maintaining fixed side $d$. Find $\\omega$.',
  'Distance of each mass from CM: $R = \\frac{d}{\\sqrt{3}}$.<br>' +
  'Net gravitational force on one mass toward CM: $F = 2\\cdot\\frac{GM^2}{d^2}\\cos 30^\\circ = \\frac{\\sqrt{3}\\,GM^2}{d^2}$.<br>' +
  'Equating to centripetal force $M\\omega^2 R = M\\omega^2\\frac{d}{\\sqrt{3}}$: $\\omega^2 = \\frac{3GM}{d^3} \\implies \\omega = \\mathbf{\\sqrt{\\frac{3GM}{d^3}}}$.'
)}

${ex('4. [JAM PH 2024 Q55 · NAT] Total Energy of Circular Satellite',
  'A 10 kg satellite moves in a circular orbit with speed $v = 200\\text{ m/s}$. Find its total energy in kJ.',
  'By the Virial theorem for $1/r$ potential, $E = -K = -\\frac{1}{2}mv^2 = -\\frac{1}{2}(10)(200)^2 = -200\\,000\\text{ J} = \\mathbf{-200\\text{ kJ}}$.'
)}

${ex('5. [JAM PH 2022 Q44 · NAT] Satellite Orbit Eccentricity',
  'Perigee and apogee heights above Earth are 2500 km and 4500 km ($R_E = 6500$ km). Find eccentricity $e$.',
  '<b>Always measure from Earth’s center:</b> $r_p = 6500 + 2500 = 9000\\text{ km}$, $r_a = 6500 + 4500 = 11000\\text{ km}$.<br>' +
  '$e = \\frac{r_a - r_p}{r_a + r_p} = \\frac{11000 - 9000}{11000 + 9000} = \\frac{2000}{20000} = \\mathbf{0.1}$.'
)}

${ex('6. [JAM PH 2022 Q07 · MCQ] Circular Orbit in $U(r) = kr^2$',
  'A particle of mass $m$ and angular momentum $L$ moves in $U(r) = kr^2$ ($k>0$). Find the radius $r_0$ of a circular orbit.',
  '$V_{\\text{eff}}(r) = kr^2 + \\frac{L^2}{2mr^2}$. Setting $V_{\\text{eff}}^\'(r_0) = 0$:<br>' +
  '$2kr_0 - \\frac{L^2}{mr_0^3} = 0 \\implies r_0^4 = \\frac{L^2}{2mk} \\implies r_0 = \\mathbf{\\left(\\frac{L^2}{2mk}\\right)^{1/4}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the JAM PH exam hall', [
  'Check whether $r_p, r_a$ are given as <b>heights above surface</b> — add $R_E$ before computing $e$, $a$, or $v_{\\text{orb}}$.',
  'In a <b>binary system</b> ($m_1, m_2$ comparable), use reduced mass $\\mu$ and total mass $(m_1+m_2)$ in Kepler’s 3rd law.',
  'Circular orbit total energy is always $E = -K = \\frac{1}{2}V$; parabolic escape needs $E = 0 \\implies v = \\sqrt{2}\\,v_{\\text{orb}}$.',
  'For circular orbit stability in $f(r) = -k/r^n$, remember the sharp cutoff: <b>stable iff $n < 3$</b>.',
  'Central force $\\implies \\vec{L}$ conserved $\\implies$ planar motion & constant areal velocity $L/(2\\mu)$ for <b>any</b> $f(r)$.',
])}
{{CTA}}`
