import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete 10+2 electromagnetism revision for IIT JAM BT: electrostatics, current electricity, magnetism, EMI & AC circuits, and EM waves with 2016–2026 PYQ traps.',
  refs: ['NCERT Class 12 Physics (Part I, Ch. 1–8)', 'IIT JAM BT Official PYQs (2016–2026)'],
  scope: 'Electrostatics, Current Electricity, Magnetism, Electromagnetic Induction & AC, Electromagnetic Waves',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '22 tagged questions (6 MCQ · 6 MSQ · 10 NAT)'],
  ['Top Subtopics', 'Electrostatics (6), Current (6), Magnetism (6)'],
  ['High-Yield NAT', 'Superposition, parallel R, α(T), square loop, solenoid B'],
  ['Classic Traps', 'Sign of potential, V vs I fixed in P, solenoid edge vs axis, X_C ∝ 1/f'],
])}

${MAP('Big-Picture Concept Map: Electromagnetism', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electromagnetism concept map">
  <defs>
    <marker id="em-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="28" width="114" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="65" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Electrostatics</text>
  <text x="65" y="69" text-anchor="middle" font-size="9" fill="#334155">Static charges</text>
  <text x="65" y="83" text-anchor="middle" font-size="9" fill="#475569">E, V, Gauss, C</text>

  <line x1="122" y1="64" x2="144" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#em-arr)"/>

  <rect x="148" y="28" width="114" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="205" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Current</text>
  <text x="205" y="69" text-anchor="middle" font-size="9" fill="#334155">Moving charges</text>
  <text x="205" y="83" text-anchor="middle" font-size="9" fill="#475569">V=IR, KCL/KVL, P</text>

  <line x1="262" y1="64" x2="284" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#em-arr)"/>

  <rect x="288" y="28" width="114" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="345" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Magnetism</text>
  <text x="345" y="69" text-anchor="middle" font-size="9" fill="#334155">Steady currents</text>
  <text x="345" y="83" text-anchor="middle" font-size="9" fill="#475569">B, Lorentz, L</text>

  <line x1="402" y1="64" x2="424" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#em-arr)"/>

  <rect x="428" y="28" width="114" height="72" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="485" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">EMI &amp; AC</text>
  <text x="485" y="69" text-anchor="middle" font-size="9" fill="#334155">Changing flux</text>
  <text x="485" y="83" text-anchor="middle" font-size="9" fill="#475569">Faraday, RLC, f₀</text>

  <line x1="542" y1="64" x2="564" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#em-arr)"/>

  <rect x="568" y="28" width="104" height="72" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="620" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">EM Waves</text>
  <text x="620" y="69" text-anchor="middle" font-size="9" fill="#334155">Coupled E &amp; B</text>
  <text x="620" y="83" text-anchor="middle" font-size="9" fill="#475569">c = E₀/B₀, S</text>

  <path d="M 620 100 Q 340 142 65 100" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#em-arr)"/>
  <text x="340" y="138" text-anchor="middle" font-size="9" fill="#475569">Maxwell's Equations unify static E, steady B, induced E, and displacement current</text>
</svg>`, 'Flow from static charge (Electrostatics) through moving charge (Current/Magnetism) and changing flux (EMI/AC) to coupled propagating fields (EM Waves).')}

<h3 data-sec="Electrostatics & Gauss's Law">1. Electrostatics &amp; Gauss's Law</h3>
${C('Electrostatics governs charges at rest. Force and electric field are <b>vectors</b> (superpose component-wise), whereas electric potential and potential energy are <b>scalars</b> (add algebraically with signs).')}
${bento(
  span(6, F("Coulomb's Law", "$F = \\frac{1}{4\\pi\\varepsilon_0} \\frac{|q_1 q_2|}{r^2}$", "$k = \\frac{1}{4\\pi\\varepsilon_0} \\approx 9\\times 10^9\\,\\text{N m}^2\\text{C}^{-2}$")),
  span(6, F("Electric Field", "$\\vec{E} = \\frac{\\vec{F}}{q_0} = \\frac{kq}{r^2}\\hat{r}$", "Unit: N/C or V/m")),
  span(6, F("Electric Potential", "$V = \\frac{kq}{r}$", "Scalar; $V(\\infty)=0$. Can be zero even when $E \\neq 0$")),
  span(6, F("Potential Energy", "$U = \\frac{kq_1 q_2}{r} = qV$", "Work done by external agent: $W = q\\Delta V$")),
  span(6, F("Relation E & V", "$E_x = -\\frac{\\partial V}{\\partial x}$", "Points from higher $V$ to lower $V$")),
  span(6, F("Gauss's Law", "$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$", "Flux depends only on enclosed charge")),
)}
${MATRIX('Electric Field & Potential of Standard Charge Distributions',
  ['Distribution', 'Electric Field $E$', 'Potential $V$ / Key Note'],
  [
    ['Point charge $q$', '$kq/r^2$', '$kq/r$'],
    ['Infinite line charge ($\\lambda$)', '$\\frac{\\lambda}{2\\pi\\varepsilon_0 r}$', 'Cylindrical symmetry'],
    ['Infinite plane sheet ($\\sigma$)', '$\\frac{\\sigma}{2\\varepsilon_0}$', 'Independent of distance $r$'],
    ['Conductor surface ($\\sigma$)', '$\\frac{\\sigma}{\\varepsilon_0}$ (normal)', 'Inside: $E = 0$, $V = \\text{const}$'],
    ['Spherical shell ($R$, charge $q$)', 'In: $0$; Out: $kq/r^2$', 'In: $kq/R$; Out: $kq/r$'],
    ['Electric dipole ($p = q\\cdot 2a$)', 'Axial: $\\frac{2kp}{r^3}$; Eq: $\\frac{kp}{r^3}$', 'Axial $= 2\\times$ Equatorial (opposite dir.)'],
  ]
)}
${key('For two opposite charges $+q_1$ and $-q_2$ ($q_1 > q_2$) separated by $d$, there are <b>TWO</b> points on the line joining them where $V = 0$: one <b>between</b> the charges (closer to the smaller $|q_2|$) and one <b>outside</b> on the side of $-q_2$.')}
${trap('Do not confuse $V = 0$ with $E = 0$. For opposite charges, $V = 0$ at two points on the line, while $E$ is never zero between them (both fields point in the same direction).')}

<h3 data-sec="Capacitors & Dielectrics">2. Capacitors &amp; Dielectrics</h3>
${C('A capacitor stores electric energy in the uniform electric field between its plates. In JAM BT MSQ questions, the most common probe is how $C = \\frac{\\kappa\\varepsilon_0 A}{d}$ changes when $A$, $d$, or dielectric constant $\\kappa$ is altered.')}
${MAP('Parallel-Plate Capacitor & Dielectric Insertion', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parallel plate capacitor with dielectric">
  <defs>
    <marker id="em-farr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="65" y="25" width="12" height="105" rx="2" fill="#dc2626"/>
  <rect x="225" y="25" width="12" height="105" rx="2" fill="#2563eb"/>
  <text x="53" y="42" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">+Q</text>
  <text x="249" y="42" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">−Q</text>
  <line x1="80" y1="45" x2="221" y2="45" stroke="#2563eb" stroke-width="1.3" marker-end="url(#em-farr)"/>
  <line x1="80" y1="77" x2="221" y2="77" stroke="#2563eb" stroke-width="1.3" marker-end="url(#em-farr)"/>
  <line x1="80" y1="109" x2="221" y2="109" stroke="#2563eb" stroke-width="1.3" marker-end="url(#em-farr)"/>
  <text x="150" y="68" text-anchor="middle" font-size="10" fill="#1e3a8a">E₀ = σ/ε₀</text>
  <line x1="77" y1="142" x2="225" y2="142" stroke="#475569" stroke-width="1.2"/>
  <text x="151" y="153" text-anchor="middle" font-size="10" fill="#334155">d (air / vacuum)</text>

  <text x="310" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">→</text>
  <text x="310" y="98" text-anchor="middle" font-size="9" fill="#64748b">Insert κ</text>

  <rect x="375" y="25" width="12" height="105" rx="2" fill="#dc2626"/>
  <rect x="387" y="27" width="148" height="101" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <rect x="535" y="25" width="12" height="105" rx="2" fill="#2563eb"/>
  <text x="461" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Dielectric (κ &gt; 1)</text>
  <text x="461" y="83" text-anchor="middle" font-size="10" fill="#78350f">E = E₀ / κ</text>
  <text x="461" y="100" text-anchor="middle" font-size="10" fill="#78350f">C = κ C₀</text>
  <text x="461" y="142" text-anchor="middle" font-size="10" fill="#334155">Plate area A, spacing d</text>
  <text x="580" y="55" font-size="9.5" fill="#065f46">Battery disconnected:</text>
  <text x="580" y="70" font-size="9.5" fill="#334155">Q const, V↓, U↓</text>
  <text x="580" y="95" font-size="9.5" fill="#9f1239">Battery connected:</text>
  <text x="580" y="110" font-size="9.5" fill="#334155">V const, Q↑, U↑</text>
</svg>`, 'Inserting a dielectric slab of constant κ always increases capacitance C by κ, regardless of battery connection.')}
${bento(
  span(6, F("Parallel-Plate C", "$C = \\frac{\\kappa\\varepsilon_0 A}{d}$", "Double $C$: double $A$, halve $d$, or set $\\kappa=2$")),
  span(6, F("Energy Stored", "$U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV$", "Energy density: $u_E = \\frac{1}{2}\\varepsilon_0 E^2$")),
  span(6, F("Series Combination", "$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2}$", "Same charge $Q$ on every capacitor")),
  span(6, F("Parallel Combination", "$C_{\\text{eq}} = C_1 + C_2$", "Same voltage $V$ across every capacitor")),
)}

<h3 data-sec="Current Electricity & Kirchhoff's Rules">3. Current Electricity &amp; Kirchhoff's Rules</h3>
${C('Current is the rate of flow of charge ($I = dQ/dt$). Resistivity $\\rho$ is a material property that increases with temperature for metals (positive $\\alpha$) and decreases for semiconductors (negative $\\alpha$).')}
${bento(
  span(6, F("Ohm's Law & R", "$V = IR,\\quad R = \\rho\\frac{L}{A}$", "If wire stretched $n\\times$, $R' = n^2 R$")),
  span(6, F("Temp. Dependence", "$R(T) = R_0\\bigl[1 + \\alpha(T - T_0)\\bigr]$", "$\\frac{\\Delta R}{R_0} = \\alpha\\Delta T$")),
  span(6, F("Electric Power", "$P = VI = I^2 R = \\frac{V^2}{R}$", "Use $I^2 R$ (series), $V^2/R$ (parallel)")),
  span(6, F("Cell Terminal Voltage", "$V = \\mathcal{E} - Ir$", "Short-circuit max current: $I_{\\max} = \\mathcal{E}/r$")),
)}
${VS('Series vs Parallel Resistors',
  ['<b>Series:</b> $R_{\\text{eq}} = R_1 + R_2 + \\cdots$', 'Same current $I$; voltage divides $\\propto R$.', 'Power $P \\propto R$ (largest $R$ dissipates most).'],
  ['<b>Parallel:</b> $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots$', 'Same voltage $V$; current divides $\\propto 1/R$.', 'Power $P \\propto 1/R$ (smallest $R$ dissipates most).']
)}
${DEF("Kirchhoff's Laws", "<b>KCL (Junction):</b> $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ (conservation of charge). <b>KVL (Loop):</b> $\\sum \\Delta V = 0$ (conservation of energy).")}
${MAP('Wire Bent into Square Loop & RC Circuit Response', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Square loop resistance and RC charging curve">
  <rect x="60" y="30" width="105" height="90" fill="none" stroke="#059669" stroke-width="2.5"/>
  <circle cx="60" cy="30" r="5" fill="#dc2626"/>
  <circle cx="165" cy="120" r="5" fill="#2563eb"/>
  <text x="48" y="25" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">A</text>
  <text x="177" y="132" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">C</text>
  <text x="112" y="22" text-anchor="middle" font-size="10" fill="#065f46">R/4</text>
  <text x="176" y="78" text-anchor="start" font-size="10" fill="#065f46">R/4</text>
  <text x="112" y="136" text-anchor="middle" font-size="10" fill="#065f46">R/4</text>
  <text x="48" y="78" text-anchor="end" font-size="10" fill="#065f46">R/4</text>
  <text x="112" y="74" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Two paths of R/2</text>
  <text x="112" y="88" text-anchor="middle" font-size="9.5" font-weight="600" fill="#059669">R_AC = R / 4</text>

  <line x1="330" y1="125" x2="620" y2="125" stroke="#475569" stroke-width="1.3"/>
  <line x1="330" y1="125" x2="330" y2="20" stroke="#475569" stroke-width="1.3"/>
  <line x1="330" y1="35" x2="605" y2="35" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
  <path d="M 330 125 Q 370 50 605 37" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 330 35 Q 370 110 605 123" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="410" y1="125" x2="410" y2="35" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="410" y="140" text-anchor="middle" font-size="10" fill="#334155">τ = RC</text>
  <text x="322" y="38" text-anchor="end" font-size="9.5" fill="#334155">Q₀</text>
  <text x="530" y="52" font-size="9.5" fill="#2563eb">Charging: Q₀(1−e⁻ᵗ/τ)</text>
  <text x="515" y="112" font-size="9.5" fill="#dc2626">Discharging: Q₀e⁻ᵗ/τ</text>
  <text x="475" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">RC Circuit (τ = RC)</text>
</svg>`, 'Left: Total wire resistance R bent into a square gives R_AC = R/4 across diagonals (and 3R/16 across adjacent corners). Right: RC charging reaches 63.2% of Q₀ in one time constant τ = RC.')}
${trap('In JAM BT 2025 Q10: for a resistor of constant $R$, $P = I^2 R$. If $I$ is doubled (whether by doubling $V$ or otherwise), $P$ becomes <b>4 times</b> ($P \\propto I^2$).')}

<h3 data-sec="Magnetism & Charged Particle Motion">4. Magnetism &amp; Charged Particle Motion</h3>
${C('Moving charges and steady currents produce magnetic fields. A uniform magnetic field $\\vec{B}$ exerts a force perpendicular to $\\vec{v}$, so it <b>never does work</b> on a charged particle (speed $v$ and kinetic energy $K$ stay constant).')}
${bento(
  span(6, F("Lorentz Force", "$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$", "Magnetic part: $F_B = qvB\\sin\\theta$")),
  span(6, F("Circular Path in B", "$r = \\frac{mv}{qB} = \\frac{\\sqrt{2mqV}}{qB}$", "Accelerated from rest by potential $V$")),
  span(6, F("Biot-Savart Law", "$d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec{l}\\times\\hat{r}}{r^2}$", "$\\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{T m/A}$")),
  span(6, F("Ampere's Law", "$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$", "Best for high-symmetry wires/solenoids")),
  span(6, F("Long Solenoid", "$B = \\mu_0 n I$", "Uniform inside; $n = N/l$ turns/m")),
  span(6, F("Force on Current", "$F = ILB\\sin\\theta$", "Parallel wires: $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$")),
)}
${MAP('Long Solenoid Field & Circular Orbit of Accelerated Charge', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solenoid magnetic field and circular path in uniform B">
  <defs>
    <marker id="em-marr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="45" y="40" width="210" height="72" rx="6" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>
  <path d="M 60 36 C 68 36 68 116 76 116 M 88 36 C 96 36 96 116 104 116 M 116 36 C 124 36 124 116 132 116 M 144 36 C 152 36 152 116 160 116 M 172 36 C 180 36 180 116 188 116 M 200 36 C 208 36 208 116 216 116 M 228 36 C 236 36 236 116 244 116" fill="none" stroke="#92400e" stroke-width="2"/>
  <line x1="35" y1="62" x2="265" y2="62" stroke="#d97706" stroke-width="1.5" marker-end="url(#em-marr)"/>
  <line x1="35" y1="76" x2="265" y2="76" stroke="#d97706" stroke-width="1.5" marker-end="url(#em-marr)"/>
  <line x1="35" y1="90" x2="265" y2="90" stroke="#d97706" stroke-width="1.5" marker-end="url(#em-marr)"/>
  <text x="150" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Infinite Solenoid: B = μ₀nI (uniform)</text>
  <text x="150" y="135" text-anchor="middle" font-size="9.5" fill="#475569">B(axis) / B(r/2) = 1.0 · Ends: B/2</text>

  <rect x="370" y="25" width="270" height="110" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="392" y="45" font-size="10" fill="#2563eb">×   ×   ×   ×   ×   ×   ×</text>
  <text x="392" y="75" font-size="10" fill="#2563eb">×   ×   ×   ×   ×   ×   ×</text>
  <text x="392" y="105" font-size="10" fill="#2563eb">×   ×   ×   ×   ×   ×   ×</text>
  <circle cx="505" cy="80" r="36" fill="none" stroke="#dc2626" stroke-width="2"/>
  <line x1="505" y1="80" x2="541" y2="80" stroke="#334155" stroke-width="1.2"/>
  <text x="523" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">r</text>
  <circle cx="505" cy="44" r="4" fill="#dc2626"/>
  <line x1="505" y1="44" x2="538" y2="44" stroke="#dc2626" stroke-width="1.5" marker-end="url(#em-marr)"/>
  <text x="545" y="47" font-size="9.5" font-weight="700" fill="#dc2626">v</text>
  <text x="505" y="148" text-anchor="middle" font-size="9.5" fill="#475569">Increasing V → v↑, r↑, Period T = 2πm/(qB) unchanged!</text>
</svg>`, 'Left: Inside an ideal infinite solenoid, B is uniform everywhere (independent of radial distance). Right: In a perpendicular B-field, radius r ∝ √V while cyclotron period T is independent of v and V.')}
${MATRIX('Magnetic Field Formulas (Quick Lookup)',
  ['Source', 'Magnetic Field $B$', 'Direction / Note'],
  [
    ['Infinite straight wire', '$\\frac{\\mu_0 I}{2\\pi r}$', 'Right-hand thumb rule (concentric circles)'],
    ['Center of circular loop ($R$)', '$\\frac{\\mu_0 I}{2R}$', 'Multiply by $N$ for $N$-turn coil'],
    ['Axis of ideal solenoid', '$\\mu_0 n I$', 'Independent of radius $r$ and position inside'],
    ['Edge of long solenoid', '$\\frac{1}{2}\\mu_0 n I$', 'Half of the interior value'],
    ['Inside a toroid ($N$ turns)', '$\\frac{\\mu_0 N I}{2\\pi r}$', 'Zero outside the toroid'],
  ]
)}
${NCERT('The time period $T = \\frac{2\\pi m}{qB}$ and frequency $\\nu = \\frac{qB}{2\\pi m}$ of a charged particle in a uniform magnetic field are completely independent of its speed $v$, radius $r$, and accelerating potential $V$.')}

<h3 data-sec="EMI, Self-Inductance & AC Circuits">5. EMI, Self-Inductance &amp; AC Circuits</h3>
${C('A changing magnetic flux $\\Phi_B$ through a loop induces an EMF that opposes the change (Lenz\'s law = conservation of energy). For a long solenoid of cross-section $A$, length $l$, and $n$ turns per unit length filled with relative permeability $\\mu_r$, self-inductance is $L = \\mu_r \\mu_0 n^2 A l$.')}
${bento(
  span(6, F("Faraday & Lenz Law", "$\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$", "Motional EMF: $\\mathcal{E} = Blv$")),
  span(6, F("Solenoid Inductance", "$L = \\mu_r \\mu_0 n^2 A l$", "$L \\propto n^2,\\; A,\\; l,\\; \\mu_r$ (independent of $I$)")),
  span(6, F("Inductor Energy", "$U = \\frac{1}{2}LI^2$", "Energy density: $u_B = \\frac{B^2}{2\\mu_0}$")),
  span(6, F("RMS Values (AC)", "$V_{\\text{rms}} = \\frac{V_0}{\\sqrt{2}},\\; I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}$", "For sinusoidal AC only")),
  span(6, F("Reactances", "$X_L = \\omega L = 2\\pi f L,\\quad X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}$", "$X_C \\propto 1/f$; $X_L \\propto f$")),
  span(6, F("Series RLC Impedance", "$Z = \\sqrt{R^2 + (X_L - X_C)^2}$", "Avg power: $P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$")),
)}
${MAP('Series RLC Phasor Diagram & Resonance Curve', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RLC phasor diagram and resonance curve">
  <defs>
    <marker id="em-parr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <line x1="65" y1="120" x2="215" y2="120" stroke="#059669" stroke-width="2" marker-end="url(#em-parr)"/>
  <line x1="65" y1="120" x2="65" y2="30" stroke="#2563eb" stroke-width="2" marker-end="url(#em-parr)"/>
  <line x1="65" y1="120" x2="185" y2="48" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#em-parr)"/>
  <line x1="185" y1="48" x2="185" y2="120" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="140" y="137" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">R</text>
  <text x="58" y="75" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563eb">X_L − X_C</text>
  <text x="122" y="72" text-anchor="end" font-size="11" font-weight="700" fill="#5b21b6">Z</text>
  <text x="98" y="113" font-size="10" fill="#5b21b6">φ</text>
  <text x="140" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Impedance Phasor</text>

  <line x1="340" y1="125" x2="630" y2="125" stroke="#475569" stroke-width="1.3"/>
  <line x1="340" y1="125" x2="340" y2="25" stroke="#475569" stroke-width="1.3"/>
  <path d="M 350 120 Q 430 118 465 55 Q 485 22 505 55 Q 540 118 620 120" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
  <line x1="485" y1="125" x2="485" y2="30" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="485" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">f₀ = 1 / (2π√LC)</text>
  <text x="332" y="42" text-anchor="end" font-size="9.5" fill="#334155">I₀</text>
  <text x="485" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Resonance: X_L = X_C, Z = R (min)</text>
  <text x="565" y="65" font-size="9" fill="#475569">cos φ = R/Z = 1</text>
  <text x="565" y="79" font-size="9" fill="#475569">I_max = V₀ / R</text>
</svg>`, 'At resonance frequency f₀, inductive and capacitive reactances cancel exactly, impedance drops to its minimum value R, and current is in phase with voltage.')}
${key('At resonance in a series RLC circuit: $X_L = X_C$, $Z = R$, $\\phi = 0$, power factor $\\cos\\phi = 1$, and $I_{\\text{rms}}$ is maximum. For a capacitor alone, current <b>leads</b> voltage by $\\pi/2$; for an inductor alone, current <b>lags</b> voltage by $\\pi/2$.')}

<h3 data-sec="Electromagnetic Waves">6. Electromagnetic Waves</h3>
${C('Accelerating charges radiate electromagnetic waves. They are <b>transverse</b>, require no medium, carry both energy and momentum ($p = U/c$), and propagate in vacuum at $c = 3\\times 10^8\\,\\text{m/s}$.')}
${MAP('Transverse Electromagnetic Wave (E ⊥ B ⊥ k)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electromagnetic wave showing perpendicular E, B, and propagation">
  <defs>
    <marker id="em-warr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <line x1="60" y1="80" x2="620" y2="80" stroke="#334155" stroke-width="1.4" marker-end="url(#em-warr)"/>
  <line x1="60" y1="138" x2="60" y2="18" stroke="#dc2626" stroke-width="1.4" marker-end="url(#em-warr)"/>
  <line x1="60" y1="80" x2="22" y2="122" stroke="#2563eb" stroke-width="1.4" marker-end="url(#em-warr)"/>
  <text x="626" y="84" font-size="11" font-weight="700" fill="#334155">x (c)</text>
  <text x="60" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">E (y)</text>
  <text x="16" y="135" font-size="11" font-weight="700" fill="#2563eb">B (z)</text>
  <path d="M 60 80 Q 125 12 190 80 T 320 80 T 450 80 T 580 80" fill="none" stroke="#dc2626" stroke-width="2.3"/>
  <path d="M 60 80 Q 125 118 190 80 T 320 80 T 450 80 T 580 80" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="125" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">E₀</text>
  <text x="125" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">B₀</text>
  <text x="340" y="148" text-anchor="middle" font-size="10" fill="#475569">E and B oscillate in phase · Direction of propagation: E × B · Speed c = E₀ / B₀</text>
</svg>`, 'E and B are mutually perpendicular, in phase, and perpendicular to the direction of wave propagation (given by E × B).')}
${bento(
  span(6, F("Speed of EM Wave", "$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0} = f\\lambda$", "In medium: $v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}}$")),
  span(6, F("Intensity & Energy", "$I = \\frac{1}{2}c\\varepsilon_0 E_0^2 = \\frac{E_0 B_0}{2\\mu_0}$", "Equal energy split: $u_E = u_B$")),
)}
${NCERT('EM spectrum in <b>increasing frequency</b> (decreasing wavelength): Radio → Microwaves → Infrared → Visible → Ultraviolet → X-rays → Gamma rays.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Superposition of Coulomb Forces (JAM BT 2020 Q57 · NAT)',
  'One point charge $q$ each is placed along a line at $x = 0$, $x = 2\\text{ nm}$, and $x = 6\\text{ nm}$. The force between two charges separated by $2\\text{ nm}$ is $2\\text{ pN}$. Find the magnitude of net force (in pN) on the middle charge.',
  'Distance from $x=0$ to $x=2$ is $r_1 = 2\\text{ nm}$, so $F_1 = 2\\text{ pN}$ (to the right). Distance from $x=2$ to $x=6$ is $r_2 = 4\\text{ nm} = 2r_1$, so $F_2 = \\frac{F_1}{2^2} = \\frac{2}{4} = 0.5\\text{ pN}$ (to the left). Net force $= |2 - 0.5| = \\mathbf{1.5\\text{ pN}}$.')}

${ex('2. Zero Electric Potential Points (JAM BT 2025 Q21 · MCQ)',
  'Two charges $q_1 = 10\\times 10^{-8}\\text{ C}$ and $q_2 = -6\\times 10^{-8}\\text{ C}$ are $16\\text{ cm}$ apart. Find the points on the line joining them where net electric potential is zero.',
  '<b>Between the charges</b> at distance $x$ from $q_1$: $\\frac{10}{x} - \\frac{6}{16-x} = 0 \\Rightarrow 160 - 10x = 6x \\Rightarrow x = \\mathbf{10\\text{ cm}}$ from $q_1$.<br><b>Outside (near $-6\\times 10^{-8}\\text{ C}$)</b> at distance $x > 16\\text{ cm}$ from $q_1$: $\\frac{10}{x} - \\frac{6}{x-16} = 0 \\Rightarrow 10x - 160 = 6x \\Rightarrow x = \\mathbf{40\\text{ cm}}$ from $q_1$.')}

${ex('3. Parallel Resistors Max Current (JAM BT 2024 Q54 · NAT)',
  'Two resistors $2\\,\\Omega$ and $4\\,\\Omega$ are connected in parallel to a $16\\text{ V}$ battery. Find the maximum current drawn (nearest integer).',
  '$R_{\\text{eq}} = \\frac{2\\times 4}{2+4} = \\frac{8}{6} = \\frac{4}{3}\\,\\Omega$. By Ohm\'s law, $I = \\frac{V}{R_{\\text{eq}}} = \\frac{16}{4/3} = \\mathbf{12\\text{ A}}$.')}

${ex('4. Temperature Coefficient of Resistance (JAM BT 2022 Q48 · NAT)',
  'Find the temperature (in K) at which the resistance of a metal becomes $20\\%$ more than its resistance at $300\\text{ K}$. Given $\\alpha = 2.0\\times 10^{-4}\\text{ K}^{-1}$.',
  '$R(T) = 1.2 R_0 \\Rightarrow \\frac{\\Delta R}{R_0} = 0.2 = \\alpha(T - 300)$.<br>$T - 300 = \\frac{0.2}{2.0\\times 10^{-4}} = 1000\\text{ K} \\Rightarrow T = \\mathbf{1300\\text{ K}}$.')}

${ex('5. Wire Bent into a Square Loop (JAM BT 2019 Q48 · NAT)',
  'A metallic wire of resistance $40\\,\\Omega$ is bent into a square loop. Find the resistance between two diagonally opposite corners.',
  'Each side has resistance $40/4 = 10\\,\\Omega$. Across a diagonal, two branches of $10 + 10 = 20\\,\\Omega$ each are in parallel: $R_{\\text{eq}} = \\frac{20}{2} = \\mathbf{10\\,\\Omega}$.')}

${ex('6. Capacitive Reactance & Frequency (JAM BT 2018 Q25 · MCQ)',
  'A $30\\,\\mu\\text{F}$ capacitor is connected to a $240\\text{ V}, 50\\text{ Hz}$ source. If frequency is raised from $50\\text{ Hz}$ to $200\\text{ Hz}$, how does $X_C$ change?',
  '$X_C = \\frac{1}{2\\pi f C} \\propto \\frac{1}{f}$. Since frequency increases by a factor of $200/50 = 4$, the capacitive reactance <b>decreases by a factor of 4</b> (becomes one-fourth).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Electrostatics:</b> Vectors ($\\vec{F}, \\vec{E}$) add with direction; scalars ($V, U$) add with signs. Check both interior and exterior points for $V = 0$.',
  '<b>Capacitors:</b> $C = \\kappa\\varepsilon_0 A/d$. Battery disconnected keeps $Q$ fixed; connected keeps $V$ fixed.',
  '<b>Current:</b> Always check $R_{\\text{eq}}$ symmetry (square diagonal $= R/4$). For power, check whether $I$ or $V$ is fixed.',
  '<b>Magnetism:</b> Ideal solenoid $B = \\mu_0 n I$ is uniform inside (ratio $= 1.0$). Cyclotron $T$ does not depend on $v$ or $V$.',
  '<b>EMI/AC:</b> Solenoid $L = \\mu_r \\mu_0 n^2 A l$. Remember $X_L \\propto f$, $X_C \\propto 1/f$, resonance at $f_0 = 1/(2\\pi\\sqrt{LC})$.',
  '<b>EM Waves:</b> Transverse, no medium needed, $E \\perp B \\perp k$, $c = E_0/B_0 = 1/\\sqrt{\\mu_0\\varepsilon_0}$.',
])}
{{CTA}}`
