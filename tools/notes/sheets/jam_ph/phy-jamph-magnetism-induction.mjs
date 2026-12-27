import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision on magnetostatics, vector potential, Lorentz force, Faraday induction, inductance, and magnetic materials with boundary conditions.',
  refs: ['Griffiths, Introduction to Electrodynamics (Ch. 5–7)', 'IIT JAM PH PYQs (2016–2026)'],
  scope: 'Biot-Savart law, current densities (line/surface/volume), Ampere law, vector potential A, Lorentz force, cyclotron & Hall effect, Faraday/Lenz law, induced E field, self & mutual inductance, magnetic energy, dia/para/ferromagnetism, bound currents, boundary conditions',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '25 tagged (2016–2026): 17 MCQ · 3 MSQ · 5 NAT'],
  ['Weightage', 'High-yield E&M core (~2–3 Qs / year)'],
  ['Focus', 'Biot–Savart/Ampère (10), Faraday (6), Lorentz (5), Inductance (4)'],
  ['Traps', 'Inside vs outside R, B vs H boundary jumps, non-uniform J(r) & B(ρ,t)'],
])}

${MAP('Big-Picture Concept Map: Magnetostatics & Induction', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map connecting current sources, vector potential, magnetic field, flux, induced emf, and inductance">
  <defs>
    <marker id="mi-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="102" height="46" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="59" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Sources</text>
  <text x="59" y="55" text-anchor="middle" font-size="10" fill="#334155">I, K, J (steady)</text>

  <line x1="110" y1="43" x2="140" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#mi-arr)"/>

  <rect x="142" y="20" width="108" height="46" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="196" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Potential A</text>
  <text x="196" y="55" text-anchor="middle" font-size="10" fill="#334155">B = ∇ × A</text>

  <line x1="250" y1="43" x2="280" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#mi-arr)"/>

  <rect x="282" y="20" width="108" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="336" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Field B, H</text>
  <text x="336" y="55" text-anchor="middle" font-size="10" fill="#334155">∇·B = 0, ∇×B = μ₀J</text>

  <line x1="390" y1="43" x2="420" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#mi-arr)"/>

  <rect x="422" y="20" width="110" height="46" rx="8" fill="#fae8ff" stroke="#a21caf" stroke-width="1.5"/>
  <text x="477" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#701a75">Flux &amp; EMF</text>
  <text x="477" y="55" text-anchor="middle" font-size="10" fill="#334155">ε = −dΦ/dt</text>

  <line x1="532" y1="43" x2="562" y2="43" stroke="#475569" stroke-width="1.5" marker-end="url(#mi-arr)"/>

  <rect x="564" y="20" width="108" height="46" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="618" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Inductance</text>
  <text x="618" y="55" text-anchor="middle" font-size="10" fill="#334155">L, M, U = ½LI²</text>

  <line x1="336" y1="66" x2="336" y2="92" stroke="#475569" stroke-width="1.5" marker-end="url(#mi-arr)"/>
  <rect x="216" y="94" width="240" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <text x="336" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Lorentz Force &amp; Matter</text>
  <text x="336" y="127" text-anchor="middle" font-size="10" fill="#334155">F = q(E + v × B)  |  B = μ₀(H + M)</text>

  <path d="M 59 66 L 59 115 L 214 115" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3" marker-end="url(#mi-arr)"/>
  <path d="M 618 66 L 618 115 L 458 115" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3" marker-end="url(#mi-arr)"/>
</svg>`, 'Steady currents generate B via Biot–Savart/Ampère or vector potential A; changing flux induces E and emf (Faraday/Lenz), defining L, M, and magnetic energy U.')}

<h3 data-sec="1. Biot–Savart Law & Current Distributions">1. Biot–Savart Law &amp; Current Distributions</h3>
${C('Steady currents are described in three dimensions by line current $I$, surface current density $\\vec{K}$ (current per unit perpendicular width, A/m), and volume current density $\\vec{J}$ (current per unit perpendicular area, A/m²). The total current crossing a strip or cross-section is always found by integrating the density over the perpendicular dimension.')}

${bento(
  span(6, F('Line, Surface & Volume Current', '$I = \\int K\\,dl_\\perp = \\iint \\vec{J}\\cdot d\\vec{a}$', 'K in A/m, J in A/m²')),
  span(6, F('Rotating Charge Sheet', '$\\vec{K} = \\sigma\\vec{v} = \\sigma(\\vec{\\omega}\\times\\vec{r})$', 'For disk/annulus: $I = \\int_{R_1}^{R_2} \\sigma\\omega r\\,dr$')),
  span(6, F('Biot–Savart Law (Line)', '$d\\vec{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{d\\vec{l}\\times\\hat{r}}{r^2}$', '$\\mu_0 = 4\\pi\\times 10^{-7}\\text{ T}\\cdot\\text{m/A}$')),
  span(6, F('Magnetic Dipole Moment', '$\\vec{m} = I\\vec{A} = \\dfrac{q}{2m}\\vec{L}$', 'Rotating ring: $m = \\frac{1}{2}Q\\omega R^2$')),
)}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biot-Savart geometry for a circular current loop on its z-axis">
  <defs>
    <marker id="mi-bs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="mi-bs-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- z-axis -->
  <line x1="120" y1="86" x2="540" y2="86" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5,3"/>
  <text x="548" y="90" font-size="11" fill="#334155">z-axis</text>
  <!-- Loop ellipse -->
  <ellipse cx="180" cy="86" rx="28" ry="58" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <text x="150" y="154" font-size="10.5" fill="#1e293b">Loop radius R, current I</text>
  <!-- Radius R -->
  <line x1="180" y1="86" x2="180" y2="28" stroke="#0f172a" stroke-width="1.4"/>
  <text x="186" y="59" font-size="11" font-weight="600" fill="#0f172a">R</text>
  <!-- dl element -->
  <circle cx="180" cy="28" r="4" fill="#dc2626"/>
  <text x="172" y="19" text-anchor="middle" font-size="10.5" fill="#dc2626">dl (into page)</text>
  <!-- Separation vector to P -->
  <line x1="180" y1="28" x2="380" y2="86" stroke="#2563eb" stroke-width="1.6" marker-end="url(#mi-bs-arr)"/>
  <text x="290" y="49" font-size="10.5" fill="#2563eb">r′ = √(R² + z²)</text>
  <!-- Field point P -->
  <circle cx="380" cy="86" r="3.5" fill="#0f172a"/>
  <text x="380" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">P(0,0,z)</text>
  <!-- dB vector -->
  <line x1="380" y1="86" x2="412" y2="24" stroke="#dc2626" stroke-width="1.6" marker-end="url(#mi-bs-red)"/>
  <text x="418" y="28" font-size="10.5" font-weight="600" fill="#dc2626">dB</text>
  <!-- dB components -->
  <line x1="380" y1="86" x2="412" y2="86" stroke="#16a34a" stroke-width="2" marker-end="url(#mi-bs-arr)"/>
  <text x="418" y="81" font-size="10.5" font-weight="600" fill="#15803d">dB sinθ (adds)</text>
  <line x1="380" y1="86" x2="380" y2="24" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="373" y="28" text-anchor="end" font-size="10" fill="#64748b">dB cosθ (cancels)</text>
  <!-- Distance z -->
  <text x="280" y="101" text-anchor="middle" font-size="10.5" fill="#475569">z</text>
  <!-- Angle theta -->
  <text x="355" y="81" font-size="10" fill="#334155">θ</text>
</svg>
</div>

${T(['Geometry', 'Magnetic Field Magnitude $B$', 'Direction / Special Case'], [
  ['Infinite straight wire', '$\\dfrac{\\mu_0 I}{2\\pi r}$', 'Azimuthal $\\hat{\\phi}$ (right-hand thumb rule)'],
  ['Finite wire (angles $\\theta_1,\\theta_2$)', '$\\dfrac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$', '$d$ = perpendicular distance from wire'],
  ['Circular arc (angle $\\alpha$ rad)', '$\\dfrac{\\mu_0 I \\alpha}{4\\pi R}$', 'Full loop ($\\alpha = 2\\pi$): $\\mu_0 I / (2R)$'],
  ['Circular loop on axis ($z$)', '$\\dfrac{\\mu_0 I R^2}{2(R^2 + z^2)^{3/2}}$', 'Far field ($z\\gg R$): $\\dfrac{\\mu_0 m}{2\\pi z^3}$'],
  ['Long ideal solenoid ($n = N/l$)', '$\\mu_0 n I$ (inside), $0$ (outside)', 'At one end on axis: $\\frac{1}{2}\\mu_0 n I$'],
  ['Toroid (mean radius $r$)', '$\\dfrac{\\mu_0 N I}{2\\pi r}$ (inside core)', 'Zero both inside hole and outside'],
])}

${key('For a uniformly charged thin ring of mass $m$, charge $Q$, radius $R$ rotating at $\\omega$: equivalent current $I = \\dfrac{Q\\omega}{2\\pi}$, magnetic moment $\\mu = I\\pi R^2 = \\dfrac{Q\\omega R^2}{2}$, and gyromagnetic ratio $\\dfrac{\\mu}{L} = \\dfrac{Q}{2m}$ (independent of $R$ and $\\omega$).')}
${trap('For a spinning annular sheet ($R_1 \\le r \\le R_2$) with surface charge $\\sigma$, the total current is $I = \\int_{R_1}^{R_2} \\sigma(\\omega r)\\,dr = \\dfrac{1}{2}\\sigma\\omega(R_2^2 - R_1^2)$. Do NOT multiply by $2\\pi$ — the width of the strip perpendicular to $\\vec{v}$ is $dr$, not $2\\pi r$.')}

<h3 data-sec="2. Ampère's Law & Magnetic Vector Potential">2. Ampère's Law &amp; Magnetic Vector Potential</h3>
${C('Ampère’s circuital law is the magnetic analogue of Gauss’s law and is fastest whenever the current distribution possesses cylindrical, planar, or toroidal symmetry. Meanwhile, $\\nabla\\cdot\\vec{B} = 0$ guarantees that magnetic field lines have no monopoles and the total magnetic flux through ANY closed surface is identically zero.')}

${bento(
  span(6, F('Ampère’s Law (Integral)', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$', 'For steady currents')),
  span(6, F('Ampère’s Law (Differential)', '$\\nabla\\times\\vec{B} = \\mu_0\\vec{J}$', 'Divergence: $\\nabla\\cdot\\vec{B} = 0$')),
  span(6, F('Vector Potential Definition', '$\\vec{B} = \\nabla\\times\\vec{A}$', 'Gauge invariance: $\\vec{A}\' = \\vec{A} + \\nabla\\lambda$')),
  span(6, F('Poisson Equation (Coulomb Gauge)', '$\\nabla^2\\vec{A} = -\\mu_0\\vec{J}$', 'When $\\nabla\\cdot\\vec{A} = 0$')),
)}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Magnetic field B(r) versus radial distance r for a solid cylindrical wire of radius a">
  <defs>
    <marker id="mi-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="80" y1="138" x2="540" y2="138" stroke="#334155" stroke-width="1.5" marker-end="url(#mi-ax)"/>
  <line x1="80" y1="138" x2="80" y2="18" stroke="#334155" stroke-width="1.5" marker-end="url(#mi-ax)"/>
  <text x="548" y="142" font-size="11" font-weight="600" fill="#0f172a">r</text>
  <text x="72" y="20" text-anchor="end" font-size="11" font-weight="600" fill="#0f172a">B(r)</text>
  <!-- Peak guide line at r = a -->
  <line x1="220" y1="36" x2="220" y2="138" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="80" y1="36" x2="220" y2="36" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="220" y="153" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">r = a</text>
  <text x="72" y="40" text-anchor="end" font-size="10.5" fill="#0f172a">μ₀I / 2πa</text>
  <!-- Curve: linear inside, 1/r outside -->
  <line x1="80" y1="138" x2="220" y2="36" stroke="#2563eb" stroke-width="2.5"/>
  <path d="M 220 36 Q 275 88, 360 108 T 520 124" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <circle cx="220" cy="36" r="4" fill="#0f172a"/>
  <!-- Labels -->
  <text x="148" y="70" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1d4ed8" transform="rotate(-36 148 70)">B ∝ r (inside)</text>
  <text x="370" y="96" font-size="10.5" font-weight="600" fill="#b91c1c">B = μ₀I / (2πr) (outside)</text>
  <!-- Reference dots -->
  <text x="125" y="153" text-anchor="middle" font-size="9.5" fill="#64748b">a/3</text>
  <text x="450" y="153" text-anchor="middle" font-size="9.5" fill="#64748b">r ≫ a</text>
</svg>
</div>

${T(['Symmetric System', 'Inside / Region 1', 'Outside / Region 2'], [
  ['Solid cylinder (radius $a$, uniform $J$)', '$B = \\dfrac{\\mu_0 I r}{2\\pi a^2}$ ($r < a$)', '$B = \\dfrac{\\mu_0 I}{2\\pi r}$ ($r \\ge a$)'],
  ['Hollow cylindrical shell (radius $a$)', '$B = 0$ ($r < a$)', '$B = \\dfrac{\\mu_0 I}{2\\pi r}$ ($r \\ge a$)'],
  ['Infinite current sheet ($\\vec{K} = K\\hat{x}$)', '$\\vec{B} = -\\dfrac{\\mu_0 K}{2}\\hat{y}$ ($z > 0$)', '$\\vec{B} = +\\dfrac{\\mu_0 K}{2}\\hat{y}$ ($z < 0$)'],
  ['Thick slab ($|z| \\le d$, uniform $\\vec{J}$)', '$B = \\mu_0 J |z|$', '$B = \\mu_0 J d$ (uniform)'],
])}

${key('Flux through a closed surface (like a cone in uniform $\\vec{B} = B_0\\hat{z}$): since $\\Phi_{\\text{base}} + \\Phi_{\\text{curved}} = 0$, knowing the flat-base flux immediately gives $\\Phi_{\\text{curved}} = -\\Phi_{\\text{base}}$.')}
${trap('Given $\\vec{A}$, to find $\\vec{J}$ you MUST take the curl twice: $\\vec{B} = \\nabla\\times\\vec{A}$, then $\\vec{J} = \\dfrac{1}{\\mu_0}(\\nabla\\times\\vec{B})$. Only use $\\nabla^2\\vec{A} = -\\mu_0\\vec{J}$ if you first verify that $\\nabla\\cdot\\vec{A} = 0$ (Coulomb gauge)!')}

<h3 data-sec="3. Lorentz Force, Cyclotron & Hall Effect">3. Lorentz Force, Cyclotron &amp; Hall Effect</h3>
${C('The Lorentz force combines electric and magnetic forces on a moving charge $q$. Because the magnetic force $q(\\vec{v}\\times\\vec{B})$ is always perpendicular to $\\vec{v}$, magnetic fields perform <strong>zero work</strong> and never change a particle’s speed or kinetic energy — they only curve its trajectory.')}

${bento(
  span(6, F('Lorentz Force', '$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$', 'Power $P = \\vec{F}\\cdot\\vec{v} = q\\vec{E}\\cdot\\vec{v}$')),
  span(6, F('Cyclotron Radius & Frequency', '$r = \\dfrac{mv_\\perp}{qB},\\quad \\omega_c = \\dfrac{qB}{m}$', 'Period $T = \\dfrac{2\\pi m}{qB}$ (independent of $v$)')),
  span(6, F('Helical Pitch ($\\theta$ with $\\vec{B}$)', '$p = v_\\parallel T = \\dfrac{2\\pi mv\\cos\\theta}{qB}$', '$v_\\perp = v\\sin\\theta,\\; v_\\parallel = v\\cos\\theta$')),
  span(6, F('Hall Voltage & Coefficient', '$V_H = \\dfrac{IB}{net},\\quad R_H = \\dfrac{E_y}{J_x B_z} = \\dfrac{1}{q n}$', '$t$ = thickness along $\\vec{B}$; $R_H < 0$ for $e^-$')),
)}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 640 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Helical motion of a charged particle in a uniform magnetic field along the z-axis">
  <defs>
    <marker id="mi-hx-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="mi-hx-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- B field lines -->
  <line x1="60" y1="75" x2="570" y2="75" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="5,4"/>
  <line x1="480" y1="26" x2="565" y2="26" stroke="#2563eb" stroke-width="1.8" marker-end="url(#mi-hx-b)"/>
  <text x="572" y="30" font-size="11" font-weight="700" fill="#2563eb">B = B₀ẑ</text>
  <!-- Helical path -->
  <path d="M 90 75 C 90 25, 165 25, 165 75 C 165 125, 240 125, 240 75 C 240 25, 315 25, 315 75 C 315 125, 390 125, 390 75 C 390 25, 465 25, 465 75" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <!-- Origin & initial velocity -->
  <circle cx="90" cy="75" r="4" fill="#0f172a"/>
  <line x1="90" y1="75" x2="128" y2="42" stroke="#16a34a" stroke-width="2" marker-end="url(#mi-hx-arr)"/>
  <text x="132" y="42" font-size="10.5" font-weight="600" fill="#15803d">v (angle θ)</text>
  <!-- Radius r -->
  <line x1="278" y1="75" x2="278" y2="38" stroke="#0f172a" stroke-width="1.3"/>
  <text x="284" y="61" font-size="10.5" fill="#0f172a">r = mv sinθ / qB</text>
  <!-- Pitch p -->
  <line x1="165" y1="132" x2="315" y2="132" stroke="#0f172a" stroke-width="1.4" marker-start="url(#mi-hx-arr)" marker-end="url(#mi-hx-arr)"/>
  <text x="240" y="146" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Pitch p = (2πmv cosθ) / qB</text>
</svg>
</div>

${VS('EM Wave Force & Crossed Fields',
  'Velocity Selector (E ⊥ B)',
  'Force vanishes when $\\vec{E} + \\vec{v}\\times\\vec{B} = 0$, giving $v = E/B$ independent of $q$ and $m$. General $\\vec{E}\\times\\vec{B}$ drift velocity: $\\vec{v}_d = \\dfrac{\\vec{E}\\times\\vec{B}}{B^2}$.',
  'Charge in Plane EM Wave',
  'For $\\vec{E} = E_0\\cos(\\omega t - kz)\\hat{i}$, Faraday gives $\\vec{B} = \\dfrac{E_0}{c}\\cos(\\omega t - kz)\\hat{j}$. A charge with $\\vec{v} = \\beta c\\hat{k}$ feels $\\vec{F} = qE_0(1 - \\beta)\\cos(\\omega t - kz)\\hat{i}$ (magnetic term reduces electric force!).'
)}

${key('For a charge $q > 0$ launched in the $yz$-plane in $\\vec{B} = B_0\\hat{z}$ at $\\theta = 45^\\circ$, the initial force $\\vec{v}\\times\\vec{B}$ points along $+\\hat{x}$, so the helix starts in the $+x$ half-space.')}

<h3 data-sec="4. Faraday's Law, Lenz's Law & Induced Electric Field">4. Faraday's Law, Lenz's Law &amp; Induced Electric Field</h3>
${C('A changing magnetic flux through a loop induces an emf that opposes the change in flux (Lenz’s law). Fundamentally, a time-varying magnetic field creates a <strong>non-conservative</strong> electric field whose closed-line integral is non-zero.')}

${bento(
  span(6, F('Faraday–Lenz Law', '$\\mathcal{E} = -\\dfrac{d\\Phi_B}{dt} = -\\dfrac{d}{dt}\\iint \\vec{B}\\cdot d\\vec{a}$', 'Flux in Webers (Wb) = T·m²')),
  span(6, F('Differential Faraday Law', '$\\nabla\\times\\vec{E} = -\\dfrac{\\partial\\vec{B}}{\\partial t}$', 'Induced $\\vec{E}$ is non-conservative')),
  span(6, F('Motional EMF (Conductor)', '$\\mathcal{E} = \\oint (\\vec{v}\\times\\vec{B})\\cdot d\\vec{l}$', 'Rod of length $l$: $\\mathcal{E} = Bvl$')),
  span(6, F('Solenoid Induced E-Field', '$E(r) = \\begin{cases} \\frac{r}{2}\\dot{B}, & r < R \\\\ \\frac{R^2}{2r}\\dot{B}, & r > R \\end{cases}$', 'Continuous & peaked at $r = R$')),
)}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 640 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Induced electric field amplitude E(r) versus radial distance r for a long solenoid of radius R">
  <defs>
    <marker id="mi-fr-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <line x1="80" y1="128" x2="540" y2="128" stroke="#334155" stroke-width="1.5" marker-end="url(#mi-fr-ax)"/>
  <line x1="80" y1="128" x2="80" y2="16" stroke="#334155" stroke-width="1.5" marker-end="url(#mi-fr-ax)"/>
  <text x="548" y="132" font-size="11" font-weight="600" fill="#0f172a">r</text>
  <text x="72" y="20" text-anchor="end" font-size="11" font-weight="600" fill="#0f172a">E(r)</text>
  <line x1="220" y1="32" x2="220" y2="128" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="80" y1="32" x2="220" y2="32" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="220" y="144" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">r = R</text>
  <text x="72" y="36" text-anchor="end" font-size="10.5" fill="#0f172a">(R/2)|dB/dt|</text>
  <line x1="80" y1="128" x2="220" y2="32" stroke="#7c3aed" stroke-width="2.5"/>
  <path d="M 220 32 Q 280 82, 360 100 T 520 116" fill="none" stroke="#d97706" stroke-width="2.5"/>
  <circle cx="220" cy="32" r="4" fill="#0f172a"/>
  <text x="150" y="66" text-anchor="middle" font-size="10.5" font-weight="600" fill="#6d28d9" transform="rotate(-34 150 66)">E ∝ r (inside)</text>
  <text x="360" y="88" font-size="10.5" font-weight="600" fill="#b45309">E = (R²/2r)|dB/dt| (outside)</text>
</svg>
</div>

${NCERT('Eddy-current braking in a hollow copper tube of wall thickness $d$: induced emf depends on the magnet’s fall speed $v$, while electrical resistance $R \\propto 1/d$. At terminal velocity, magnetic drag balances gravity ($F_d \\propto v d = mg$), so fall time $t \\propto d$ (linearly proportional to wall thickness).')}

<h3 data-sec="5. Inductance, Magnetic Energy & RL Circuits">5. Inductance, Magnetic Energy &amp; RL Circuits</h3>
${C('Self-inductance $L$ measures the magnetic flux linkage per unit current in a single coil; mutual inductance $M$ measures the flux linked through coil 2 per unit current in coil 1 and satisfies reciprocity ($M_{12} = M_{21}$).')}

${bento(
  span(6, F('Self & Mutual Inductance', '$\\Phi = LI,\\quad \\Phi_2 = M I_1,\\quad \\mathcal{E}_2 = -M\\dfrac{dI_1}{dt}$', 'Reciprocity: $M_{12} = M_{21} = k\\sqrt{L_1 L_2}$')),
  span(6, F('Solenoid & Coaxial Cable $L$', '$L_{\\text{sol}} = \\mu_0 n^2 A l,\\quad \\frac{L}{l}_{\\text{coax}} = \\frac{\\mu_0}{2\\pi}\\ln\\left(\\frac{b}{a}\\right)$', 'Inductors: $L_s = L_1+L_2\\pm 2M$')),
  span(6, F('Magnetic Energy & Density', '$U = \\dfrac{1}{2}LI^2,\\quad u_B = \\dfrac{B^2}{2\\mu_0} = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H}$', 'Total $U = \\iiint u_B\\,d\\tau$')),
  span(6, F('RL Transient Circuits', '$I(t) = \\dfrac{\\mathcal{E}}{R}(1 - e^{-t/\\tau}),\\quad \\tau = \\dfrac{L}{R}$', 'Decay: $I(t) = I_0 e^{-t/\\tau}$')),
)}

${T(['Inductor System', 'Expression', 'Key Assumption'], [
  ['Two coaxial solenoids (length $l$)', '$M = \\mu_0 n_1 n_2 A_{\\text{inner}} l$', 'Long solenoids ($l \\gg R$)'],
  ['Concentric square loops ($l \\ll L$)', '$M = \\dfrac{2\\sqrt{2}\\mu_0 l^2}{\\pi L}$', 'Use $B$ of large square at center'],
  ['Concentric circular loops ($r \\ll R$)', '$M = \\dfrac{\\mu_0 \\pi r^2}{2R}$', '$B_{\\text{center}} = \\mu_0 I / (2R)$'],
  ['Series aiding / opposing', '$L_{\\text{eq}} = L_1 + L_2 \\pm 2M$', '$+$ aiding, $-$ opposing'],
])}

<h3 data-sec="6. Magnetic Materials & Boundary Conditions">6. Magnetic Materials &amp; Boundary Conditions</h3>
${C('Inside matter, atomic dipoles produce magnetization $\\vec{M}$ (dipole moment per unit volume). To separate free currents from bound atomic currents, we introduce the auxiliary field $\\vec{H} = \\dfrac{\\vec{B}}{\\mu_0} - \\vec{M}$, which obeys $\\nabla\\times\\vec{H} = \\vec{J}_f$.')}

${bento(
  span(6, F('Constitutive Relations', '$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_0\\mu_r\\vec{H}$', '$\\vec{M} = \\chi_m\\vec{H},\\quad \\mu_r = 1 + \\chi_m$')),
  span(6, F('Bound Currents', '$\\vec{J}_b = \\nabla\\times\\vec{M},\\quad \\vec{K}_b = \\vec{M}\\times\\hat{n}$', 'Total $\\vec{J} = \\vec{J}_f + \\vec{J}_b$')),
)}

${T(['Material', 'Susceptibility $\\chi_m$', '$\\mu_r$', 'Temp. Dependence', 'Examples'], [
  ['Diamagnetic', 'Small, negative ($\\sim -10^{-5}$)', '$< 1$', 'Independent of $T$', 'Bi, Cu, H₂O, superconductors ($\\chi_m = -1$)'],
  ['Paramagnetic', 'Small, positive ($\\sim +10^{-4}$)', '$> 1$', 'Curie: $\\chi_m = C/T$', 'Al, O₂, Pt, Cr'],
  ['Ferromagnetic', 'Very large, positive', '$\\gg 1$', 'Curie–Weiss: $C/(T-T_c)$', 'Fe, Co, Ni (hysteresis)'],
])}

<div style="text-align:center;margin:8px 0;">
<svg viewBox="0 0 640 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Magnetic field boundary conditions across an interface with surface current K">
  <defs>
    <marker id="mi-bc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="mi-bc-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Interface -->
  <rect x="60" y="64" width="520" height="4" fill="#dc2626"/>
  <text x="70" y="54" font-size="11" font-weight="700" fill="#1e293b">Medium 2 (μ₂) — B₂, H₂</text>
  <text x="70" y="86" font-size="11" font-weight="700" fill="#1e293b">Medium 1 (μ₁) — B₁, H₁</text>
  <!-- Normal vector n -->
  <line x1="320" y1="64" x2="320" y2="20" stroke="#0f172a" stroke-width="1.8" marker-end="url(#mi-bc-arr)"/>
  <text x="328" y="28" font-size="11" font-weight="700" fill="#0f172a">n̂ (1 → 2)</text>
  <!-- Surface current K_f -->
  <circle cx="320" cy="66" r="6" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <circle cx="320" cy="66" r="2" fill="#dc2626"/>
  <text x="334" y="58" font-size="10.5" font-weight="600" fill="#b91c1c">K_f (out of page)</text>
  <!-- Continuous normal component -->
  <line x1="450" y1="112" x2="450" y2="24" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#mi-bc-b)"/>
  <text x="458" y="42" font-size="10.5" font-weight="600" fill="#1d4ed8">B₂⊥ = B₁⊥</text>
  <text x="458" y="96" font-size="10.5" font-weight="600" fill="#15803d">B₂∥ − B₁∥ = μ₀(K_f × n̂)</text>
  <text x="458" y="112" font-size="10.5" fill="#334155">H₂∥ − H₁∥ = K_f × n̂</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Current Density from Vector Potential (JAM PH 2025 Q30)',
  'Given $\\vec{A} = (ax^2 + by^2)\\hat{i}$, find the corresponding current density $\\vec{J}$.',
  '$\\vec{B} = \\nabla\\times\\vec{A} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ \\partial_x & \\partial_y & \\partial_z \\\\ ax^2+by^2 & 0 & 0 \\end{vmatrix} = -2by\\hat{k}$.<br>Then $\\nabla\\times\\vec{B} = \\dfrac{\\partial B_z}{\\partial y}\\hat{i} = -2b\\hat{i}$. Hence $\\vec{J} = \\dfrac{1}{\\mu_0}(\\nabla\\times\\vec{B}) = -\\dfrac{2b}{\\mu_0}\\hat{i}$.'
)}

${ex('2. Induced Electric Field Outside a Solenoid (JAM PH 2024 Q60, NAT)',
  'A long solenoid of radius $R = 0.05\\text{ m}$ has $B(t) = B_0\\sin\\omega t\\hat{z}$ with $\\omega = 100\\text{ rad/s}$ and $B_0 = 0.98\\text{ Wb/m}^2$. Find the amplitude of the induced electric field at $r = 0.07\\text{ m}$.',
  'Since $r = 0.07\\text{ m} > R = 0.05\\text{ m}$:<br>$E(r,t) = \\dfrac{R^2}{2r}\\dfrac{dB}{dt} = \\dfrac{R^2 B_0 \\omega}{2r}\\cos\\omega t$.<br>Amplitude: $E_0 = \\dfrac{(0.05)^2 \\times 0.98 \\times 100}{2 \\times 0.07} = \\dfrac{0.245}{0.14} = \\mathbf{1.75\\text{ V/m}}$.'
)}

${ex('3. Magnetic Field Inside vs Outside a Wire (JAM PH 2021 Q56, NAT)',
  'Current $I$ is uniformly distributed across a long straight wire of radius $a$ ($\\mu_r = 1$). Find $B(P)/B(Q)$ for $r_P = a/3$ and $r_Q = 9a$.',
  'Inside ($r_P = a/3$): $B_P = \\dfrac{\\mu_0 I (a/3)}{2\\pi a^2} = \\dfrac{\\mu_0 I}{6\\pi a}$.<br>Outside ($r_Q = 9a$): $B_Q = \\dfrac{\\mu_0 I}{2\\pi (9a)} = \\dfrac{\\mu_0 I}{18\\pi a}$.<br>Ratio: $B_P/B_Q = 18/6 = \\mathbf{3.0}$.'
)}

${ex('4. Mutual Inductance of Concentric Square Loops (JAM PH 2021 Q43, NAT)',
  'A small square loop of side $l$ lies concentrically inside a large square loop of side $L$ ($L \\gg l$). If $M = \\dfrac{n\\mu_0 l^2}{\\pi L}$, find $n$.',
  'Each side of the large square is at distance $d = L/2$ from the center and subtends $\\theta_1 = \\theta_2 = 45^\\circ$.<br>Field at center from all 4 sides: $B = 4 \\cdot \\dfrac{\\mu_0 I}{4\\pi (L/2)}(2\\sin 45^\\circ) = \\dfrac{2\\sqrt{2}\\mu_0 I}{\\pi L}$.<br>Flux through small loop: $\\Phi = B l^2 = \\dfrac{2\\sqrt{2}\\mu_0 l^2}{\\pi L}I \\implies n = 2\\sqrt{2} \\approx \\mathbf{2.83}$.'
)}

${ex('5. Surface Current from Boundary Conditions (JAM PH 2020 Q56, NAT)',
  'Across $z = 0$, $\\vec{B}_1 = 3\\hat{x} + 5\\hat{z}$ T ($z < 0$) and $\\vec{B}_2 = \\hat{x} + 3\\hat{y} + 5\\hat{z}$ T ($z > 0$). Find $|\\vec{K}|$ in $10^6$ A/m.',
  'Normal $\\hat{n} = \\hat{z}$. Check $B_{1z} = B_{2z} = 5$ T (continuous).<br>Jump: $\\vec{B}_2 - \\vec{B}_1 = -2\\hat{x} + 3\\hat{y}$, magnitude $\\sqrt{(-2)^2 + 3^2} = \\sqrt{13}\\text{ T}$.<br>Since $|\\vec{B}_2 - \\vec{B}_1| = \\mu_0 |\\vec{K}|$: $|\\vec{K}| = \\dfrac{\\sqrt{13}}{4\\pi\\times 10^{-7}} \\approx \\mathbf{2.87 \\times 10^6\\text{ A/m}}$.'
)}

${ex('6. Induced EMF from Non-Uniform B(ρ, t) (JAM PH 2022 Q24, MCQ)',
  'A circular loop of radius $R$ lies in the $xy$-plane with $\\vec{B}(\\rho,t) = k\\rho^3 t^3\\hat{z}$. Find the magnitude of induced emf at time $t$.',
  '$\\Phi_B(t) = \\int_0^R (k\\rho^3 t^3)(2\\pi\\rho\\,d\\rho) = 2\\pi k t^3 \\int_0^R \\rho^4\\,d\\rho = \\dfrac{2\\pi k R^5 t^3}{5}$.<br>Induced emf: $|\\mathcal{E}| = \\left|\\dfrac{d\\Phi_B}{dt}\\right| = \\mathbf{\\dfrac{6\\pi k R^5 t^2}{5}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check whether the field point is <strong>inside or outside</strong> the wire/solenoid ($r < R$ vs $r > R$).',
  'For vector potential $\\vec{A}$, compute $\\vec{B} = \\nabla\\times\\vec{A}$ first; never blindly assume $\\nabla\\cdot\\vec{A} = 0$.',
  'In boundary-condition problems, verify $B_{2n} = B_{1n}$ before taking $|\\vec{B}_2 - \\vec{B}_1| = \\mu_0 K$ (in vacuum).',
  'Magnetic force $q(\\vec{v}\\times\\vec{B})$ does zero work; speed $|\\vec{v}|$ is always conserved in a pure $\\vec{B}$ field.',
  'For non-uniform $B(\\rho, t)$, integrate flux with $dA = 2\\pi\\rho\\,d\\rho$ before differentiating with respect to $t$.',
  'For rotating charge sheets ($\\sigma, \\omega$), use $I = \\int \\sigma\\omega r\\,dr$, not $\\int 2\\pi r\\,dr$.',
])}

{{CTA}}`
