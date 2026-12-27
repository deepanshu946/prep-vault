import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE revision sheet for Engineering Mechanics & Strength of Materials: statics, elastic constants, SFD/BMD, bending & shear stresses, Mohr’s circle, torsion, columns, and beam deflection.',
  refs: ['R.K. Bansal / S. Ramamrutham (SOM)', 'IS 456:2000 (Column Slenderness)', 'SSC JE CE PYQs 2017–2024'],
  scope: 'Statics (68), Stress & Strain (45), Bending & Shear (33), Torsion & Columns (32), Deflection (13)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '191 tagged MCQs (Statics 68 · Stress/Strain 45 · Bending/Shear 33 · Torsion/Columns 32 · Deflection 13)'],
  ['Focus', 'Elastic constant conversions (E, G, K, μ), SFD/BMD relations, max bending/shear stress, torsion T/J, Euler/Rankine buckling, standard deflections'],
  ['Traps', 'Units (GPa vs MPa vs N/mm²), I about centroid vs base, τmax = 1.5 τavg (rectangle) vs 4/3 (circle), effective length L_eff for end conditions'],
])}

${MAP('Mechanics & SOM Concept Map', `<svg viewBox="0 0 680 124" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="som-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="118" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="67" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. Statics</text>
  <text x="67" y="65" text-anchor="middle" font-size="9.5" fill="#334155">Equilibrium · Friction</text>
  <text x="67" y="79" text-anchor="middle" font-size="9.5" fill="#334155">Trusses · Centroid · I</text>

  <line x1="126" y1="60" x2="144" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#som-map-arr)"/>

  <rect x="148" y="24" width="118" height="72" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="207" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2. Stress-Strain</text>
  <text x="207" y="65" text-anchor="middle" font-size="9.5" fill="#334155">E, G, K, μ · Volumetric</text>
  <text x="207" y="79" text-anchor="middle" font-size="9.5" fill="#334155">Thermal · Mohr Circle</text>

  <line x1="266" y1="60" x2="284" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#som-map-arr)"/>

  <rect x="288" y="24" width="118" height="72" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="347" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">3. SFD &amp; BMD</text>
  <text x="347" y="65" text-anchor="middle" font-size="9.5" fill="#334155">Bending σ = My/I</text>
  <text x="347" y="79" text-anchor="middle" font-size="9.5" fill="#334155">Shear τ = VQ/Ib</text>

  <line x1="406" y1="60" x2="424" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#som-map-arr)"/>

  <rect x="428" y="24" width="118" height="72" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="487" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">4. Torsion &amp; Cols</text>
  <text x="487" y="65" text-anchor="middle" font-size="9.5" fill="#334155">T/J = τ/R = Gθ/L</text>
  <text x="487" y="79" text-anchor="middle" font-size="9.5" fill="#334155">Euler &amp; Rankine Pcr</text>

  <line x1="546" y1="60" x2="564" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#som-map-arr)"/>

  <rect x="568" y="24" width="104" height="72" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
  <text x="620" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">5. Deflection</text>
  <text x="620" y="65" text-anchor="middle" font-size="9.5" fill="#334155">Slope θ · Max δ</text>
  <text x="620" y="79" text-anchor="middle" font-size="9.5" fill="#334155">Macaulay Method</text>
</svg>`, 'High-weightage pipeline: Statics & Stress-Strain feed directly into SFD/BMD, Torsion/Columns, and Beam Deflection.')}

<h3 data-sec="Equilibrium, Friction, Trusses & Moment of Inertia">1. Equilibrium, Friction, Trusses &amp; Moment of Inertia</h3>
${C('For a coplanar force system in static equilibrium: $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M = 0$. Lami’s theorem applies to three concurrent, coplanar equilibrium forces. Limiting static friction obeys $f_s = \\mu_s N$ with angle of friction $\\tan \\phi = \\mu_s$.')}
${bento(
  span(6, F('Lami’s Theorem', '$\\dfrac{F_1}{\\sin\\alpha} = \\dfrac{F_2}{\\sin\\beta} = \\dfrac{F_3}{\\sin\\gamma}$', '3 concurrent forces in equilibrium')),
  span(6, F('Truss Determinacy', '$m = 2j - 3$', 'plane truss: < under, = perfect, > redundant')),
  span(6, F('Parallel Axis Theorem', '$I_{AB} = I_G + A d^2$', 'shift from centroidal axis by distance d')),
  span(6, F('Perpendicular Axis Theorem', '$I_z = I_x + I_y$', 'polar MI for planar lamina')),
)}
${T(['Section Shape', 'Area $A$', 'Centroid $\\bar{y}$ (from base)', 'Centroidal $I_{xx}$', 'Base $I_{\\text{base}}$'], [
  ['Rectangle ($b \\times d$)', '$bd$', '$d/2$', '$\\dfrac{bd^3}{12}$', '$\\dfrac{bd^3}{3}$'],
  ['Triangle ($b \\times h$)', '$\\dfrac{bh}{2}$', '$h/3$', '$\\dfrac{bh^3}{36}$', '$\\dfrac{bh^3}{12}$'],
  ['Circle (diameter $D$)', '$\\dfrac{\\pi D^2}{4}$', '$D/2$', '$\\dfrac{\\pi D^4}{64}$', '$I_z = \\dfrac{\\pi D^4}{32}$'],
  ['Semicircle (radius $R$)', '$\\dfrac{\\pi R^2}{2}$', '$\\dfrac{4R}{3\\pi}$', '$0.11 R^4$ (about centroid)', '$\\dfrac{\\pi R^4}{8}$ (about diameter)'],
])}
${key('For a semicircular plate of radius $R$ with diameter along x-axis and vertical axis y passing through the diameter, $I_y = \\dfrac{\\pi R^4}{8} = \\dfrac{\\pi D^4}{128}$ (half of a full circle).')}
${trap('A force cannot be resolved along parallel axes. In truss analysis (method of joints), start at a joint with at most <strong>2 unknown member forces</strong>.')}

<h3 data-sec="Stress, Strain & Elastic Constants">2. Stress, Strain &amp; Elastic Constants</h3>
${C('For a linearly elastic, homogeneous, isotropic material, Hooke’s law gives $\\sigma = E\\varepsilon$. Poisson’s ratio $\\mu$ lies theoretically in $[-1, 0.5]$ and practically in $[0, 0.5]$ for engineering metals (cork $\\approx 0$, rubber $\\approx 0.5$, steel $\\approx 0.25$–$0.30$, concrete $\\approx 0.15$–$0.20$).')}
${bento(
  span(4, F('Relation: E, G, μ', '$E = 2G(1 + \\mu)$', 'range of G: E/3 ≤ G ≤ E/2')),
  span(4, F('Relation: E, K, μ', '$E = 3K(1 - 2\\mu)$', 'K = ∞ when μ = 0.5')),
  span(4, F('Relation: E, G, K', '$E = \\dfrac{9KG}{3K + G}$', 'eliminates μ directly')),
  span(6, F('Volumetric Strain', '$\\varepsilon_v = \\varepsilon_x + \\varepsilon_y + \\varepsilon_z = \\dfrac{\\sigma_h}{K}$', '3D triaxial / hydrostatic state')),
  span(6, F('Axial &amp; Thermal Stress', '$\\Delta L = \\dfrac{PL}{AE}, \\quad \\sigma_T = E\\alpha \\Delta T$', 'fully restrained bar')),
)}
${key('Since $0 \\le \\mu \\le 0.5$, $E = 2G(1+\\mu)$ forces $2G \\le E \\le 3G$, so the practical range of shear modulus is $\\dfrac{E}{3} \\le G \\le \\dfrac{E}{2}$.')}
${trap('1 GPa = $10^3$ MPa = $10^3$ N/mm². Always keep $\\sigma$, $E$, $G$, $K$ in consistent units (MPa = N/mm²).')}

<h3 data-sec="Shear Force & Bending Moment Diagrams (SFD/BMD)">3. Shear Force &amp; Bending Moment Diagrams (SFD/BMD)</h3>
${C('Differential equilibrium relations along a beam of load intensity $w$ (downward positive): $\\dfrac{dV}{dx} = -w$ and $\\dfrac{dM}{dx} = V$. A point of contraflexure (inflection) occurs where BM changes sign ($M = 0$).')}
${MAP('Cantilever & Simply Supported SFD / BMD Profiles', `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Cantilever with point load P at free end -->
  <text x="165" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Cantilever: Point Load P at Free End</text>
  <line x1="40" y1="30" x2="40" y2="68" stroke="#334155" stroke-width="3"/>
  <line x1="40" y1="48" x2="280" y2="48" stroke="#0f172a" stroke-width="3"/>
  <line x1="280" y1="26" x2="280" y2="46" stroke="#dc2626" stroke-width="2"/>
  <polygon points="280,48 275,39 285,39" fill="#dc2626"/>
  <text x="292" y="38" font-size="10.5" font-weight="700" fill="#dc2626">P</text>
  <text x="160" y="61" text-anchor="middle" font-size="9" fill="#64748b">Span L</text>

  <!-- SFD -->
  <rect x="40" y="80" width="240" height="32" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <line x1="40" y1="112" x2="280" y2="112" stroke="#475569" stroke-width="1"/>
  <text x="16" y="100" font-size="9.5" font-weight="700" fill="#2563eb">SFD</text>
  <text x="160" y="100" text-anchor="middle" font-size="9.5" fill="#1e3a8a">Constant +P</text>

  <!-- BMD -->
  <line x1="40" y1="128" x2="280" y2="128" stroke="#475569" stroke-width="1"/>
  <polygon points="40,128 40,172 280,128" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="16" y="152" font-size="9.5" font-weight="700" fill="#dc2626">BMD</text>
  <text x="92" y="156" font-size="9.5" font-weight="700" fill="#991b1b">-PL (max at fixed end)</text>

  <!-- Divider -->
  <line x1="335" y1="14" x2="335" y2="176" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: SSB with mid-span point load P -->
  <text x="505" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Simply Supported: Point Load P at Mid-Span</text>
  <line x1="370" y1="48" x2="640" y2="48" stroke="#0f172a" stroke-width="3"/>
  <polygon points="370,48 362,62 378,62" fill="#475569"/>
  <polygon points="640,48 632,62 648,62" fill="#475569"/>
  <line x1="505" y1="24" x2="505" y2="46" stroke="#dc2626" stroke-width="2"/>
  <polygon points="505,48 500,39 510,39" fill="#dc2626"/>
  <text x="517" y="36" font-size="10.5" font-weight="700" fill="#dc2626">P</text>
  <text x="437" y="61" text-anchor="middle" font-size="9" fill="#64748b">L/2</text>
  <text x="572" y="61" text-anchor="middle" font-size="9" fill="#64748b">L/2</text>

  <!-- SFD -->
  <line x1="370" y1="96" x2="640" y2="96" stroke="#475569" stroke-width="1"/>
  <rect x="370" y="76" width="135" height="20" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <rect x="505" y="96" width="135" height="20" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="348" y="100" font-size="9.5" font-weight="700" fill="#2563eb">SFD</text>
  <text x="437" y="90" text-anchor="middle" font-size="9" fill="#1e3a8a">+P/2</text>
  <text x="572" y="110" text-anchor="middle" font-size="9" fill="#92400e">-P/2</text>

  <!-- BMD -->
  <line x1="370" y1="168" x2="640" y2="168" stroke="#475569" stroke-width="1"/>
  <polygon points="370,168 505,128 640,168" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="348" y="152" font-size="9.5" font-weight="700" fill="#16a34a">BMD</text>
  <text x="505" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">PL/4 (max)</text>
</svg>`, 'Compare SFD/BMD shapes: point loads create rectangular SFD steps and linear BMD triangles.')}
${T(['Beam &amp; Loading', 'Max SF ($V_{\\max}$)', 'Max BM ($M_{\\max}$)', 'SFD / BMD Shape'], [
  ['Cantilever + point load $P$ at end', '$P$', '$PL$ (fixed end)', 'Rectangle / Triangle'],
  ['Cantilever + UDL $w$ over $L$', '$wL$', '$\\dfrac{wL^2}{2}$ (fixed end)', 'Triangle / Parabola (deg 2)'],
  ['SSB + point load $P$ at mid-span', '$P/2$', '$\\dfrac{PL}{4}$ (centre)', 'Step rect / Triangle'],
  ['SSB + UDL $w$ over $L$', '$wL/2$', '$\\dfrac{wL^2}{8}$ (centre)', 'Linear / Parabola (deg 2)'],
  ['SSB + central couple $M_0$', '$M_0/L$', '$M_0/2$ (jump at centre)', 'Rectangle / Double triangle'],
])}

<h3 data-sec="Bending & Shear Stress in Beams">4. Bending &amp; Shear Stress in Beams</h3>
${C('Pure bending equation assumes plane sections remain plane (Navier’s hypothesis), homogeneous isotropic material, and linear elasticity. Section modulus $Z = I/y_{\\max}$ governs bending strength: $\\sigma_{\\max} = M/Z$.')}
${bento(
  span(6, F('Flexure Formula', '$\\dfrac{M}{I} = \\dfrac{\\sigma}{y} = \\dfrac{E}{R}$', 'zero at Neutral Axis, max at extreme fibre')),
  span(6, F('Shear Stress Formula', '$\\tau = \\dfrac{V Q}{I b} = \\dfrac{V A \\bar{y}}{I b}$', 'max at NA for rect/circle')),
  span(4, F('Rectangle $\\tau_{\\max}$', '$\\tau_{\\max} = 1.5 \\,\\tau_{\\text{avg}}$', '$\\tau_{\\text{avg}} = V/(bd)$')),
  span(4, F('Circle $\\tau_{\\max}$', '$\\tau_{\\max} = \\dfrac{4}{3} \\,\\tau_{\\text{avg}}$', '$\\tau_{\\text{avg}} = V/(\\pi D^2/4)$')),
  span(4, F('Triangle $\\tau_{\\max}$', '$\\tau_{\\max} = 1.5 \\,\\tau_{\\text{avg}}$', 'at $h/2$ from apex (not NA)')),
)}
${MAP('Bending Stress (σ) & Shear Stress (τ) Distribution — Rectangular Section', `<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg">
  <!-- Cross section -->
  <text x="90" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Cross Section</text>
  <rect x="52" y="30" width="76" height="106" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
  <line x1="36" y1="83" x2="144" y2="83" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.2"/>
  <text x="148" y="86" font-size="9" font-weight="700" fill="#475569">NA</text>
  <text x="90" y="148" text-anchor="middle" font-size="9.5" fill="#475569">b × d</text>

  <!-- Bending stress diagram -->
  <text x="315" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Bending Stress σ (Linear)</text>
  <line x1="315" y1="28" x2="315" y2="138" stroke="#334155" stroke-width="1.2"/>
  <line x1="250" y1="83" x2="380" y2="83" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1"/>
  <polygon points="315,83 315,30 258,30" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <polygon points="315,83 315,136 372,136" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="248" y="45" text-anchor="end" font-size="9" font-weight="700" fill="#991b1b">Compression</text>
  <text x="382" y="128" font-size="9" font-weight="700" fill="#1e3a8a">Tension</text>
  <text x="315" y="149" text-anchor="middle" font-size="9" fill="#475569">Zero at NA · Max at top/bottom</text>

  <!-- Shear stress diagram -->
  <text x="555" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Shear Stress τ (Parabolic)</text>
  <line x1="510" y1="28" x2="510" y2="138" stroke="#334155" stroke-width="1.2"/>
  <line x1="502" y1="83" x2="625" y2="83" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1"/>
  <path d="M 510 30 Q 655 83 510 136 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="598" y="77" font-size="9" font-weight="700" fill="#14532d">τ max = 1.5 τ avg</text>
  <text x="555" y="149" text-anchor="middle" font-size="9" fill="#475569">Zero at edges · Max at NA</text>
</svg>`, 'For a rectangle, bending stress peaks at top/bottom fibres while shear stress peaks at the neutral axis (NA).')}

<h3 data-sec="Principal Stresses & Mohr’s Circle">5. Principal Stresses &amp; Mohr’s Circle</h3>
${C('On principal planes, shear stress is zero ($\\tau = 0$). Maximum in-plane shear stress occurs on planes inclined at $45^\\circ$ to the principal planes.')}
${bento(
  span(6, F('Principal Stresses', '$\\sigma_{1,2} = \\dfrac{\\sigma_x + \\sigma_y}{2} \\pm \\sqrt{\\left(\\dfrac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}$', 'centre ± radius')),
  span(6, F('Max In-Plane Shear', '$\\tau_{\\max} = \\dfrac{\\sigma_1 - \\sigma_2}{2} = R$', 'radius of Mohr’s circle')),
)}
${MAP('Mohr’s Circle for 2D Plane Stress', `<svg viewBox="0 0 680 162" xmlns="http://www.w3.org/2000/svg">
  <!-- Axes -->
  <line x1="160" y1="84" x2="540" y2="84" stroke="#334155" stroke-width="1.4"/>
  <line x1="200" y1="16" x2="200" y2="150" stroke="#334155" stroke-width="1.4"/>
  <text x="546" y="88" font-size="10.5" font-weight="700" fill="#1e293b">σ</text>
  <text x="200" y="12" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">τ</text>

  <!-- Circle: center (350, 84), radius 56 -->
  <circle cx="350" cy="84" r="56" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <circle cx="350" cy="84" r="3" fill="#1e3a8a"/>
  <line x1="350" y1="84" x2="350" y2="28" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="350" y1="84" x2="395" y2="51" stroke="#16a34a" stroke-width="1.5"/>
  <circle cx="395" cy="51" r="3" fill="#16a34a"/>

  <!-- Labels -->
  <text x="288" y="99" text-anchor="end" font-size="9.5" font-weight="700" fill="#1e3a8a">σ2</text>
  <text x="412" y="99" font-size="9.5" font-weight="700" fill="#1e3a8a">σ1</text>
  <text x="350" y="100" text-anchor="middle" font-size="9" fill="#334155">C (σavg, 0)</text>
  <text x="356" y="25" font-size="9.5" font-weight="700" fill="#dc2626">τ max = R</text>
  <text x="403" y="50" font-size="9" font-weight="700" fill="#14532d">A (σx, τxy)</text>
  <text x="372" y="75" font-size="8.5" fill="#14532d">2θ</text>
  <text x="350" y="154" text-anchor="middle" font-size="9.5" fill="#475569">Pure shear: centre at origin (0, 0), σ1 = +τ, σ2 = -τ</text>
</svg>`, 'Centre = (σx + σy)/2, Radius R = τmax. Angles in Mohr’s circle are double (2θ) the physical plane angles (θ).')}

<h3 data-sec="Torsion of Circular Shafts">6. Torsion of Circular Shafts</h3>
${C('For a circular shaft in pure torsion, shear stress varies linearly from zero at the centre to maximum at the outer surface. Hollow shafts have higher strength-to-weight ratio than solid shafts of the same cross-sectional area.')}
${bento(
  span(6, F('Torsion Equation', '$\\dfrac{T}{J} = \\dfrac{\\tau}{R} = \\dfrac{G\\theta}{L}$', 'J = polar moment of inertia')),
  span(6, F('Solid Shaft Torque', '$T = \\dfrac{\\pi}{16} \\tau_{\\max} D^3$', '$J = \\dfrac{\\pi D^4}{32}$, $Z_p = \\dfrac{\\pi D^3}{16}$')),
  span(6, F('Hollow Shaft Torque', '$T = \\dfrac{\\pi}{16} \\tau_{\\max} \\dfrac{D^4 - d^4}{D}$', 'k = d/D')),
  span(6, F('Power Transmitted', '$P = \\dfrac{2\\pi N T}{60}$', 'P in W, N in rpm, T in N·m')),
)}

<h3 data-sec="Columns & Buckling (Euler / Rankine)">7. Columns &amp; Buckling (Euler / Rankine)</h3>
${C('Euler’s formula applies only to <strong>long columns</strong> failing by elastic buckling. Rankine’s formula covers intermediate columns by combining crushing load ($P_c = \\sigma_c A$) and Euler load ($P_E$). Slenderness ratio $\\lambda = L_{\\text{eff}}/r_{\\min}$.')}
${bento(
  span(6, F('Euler Critical Load', '$P_E = \\dfrac{\\pi^2 E I_{\\min}}{L_{\\text{eff}}^2}$', 'for circular: $r_{\\min} = D/4$')),
  span(6, F('Rankine Load', '$\\dfrac{1}{P_R} = \\dfrac{1}{P_c} + \\dfrac{1}{P_E}$', 'valid for short to long')),
)}
${T(['End Conditions of Column', 'Effective Length $L_{\\text{eff}}$', 'Euler Buckling Load $P_E$'], [
  ['Both ends hinged (pinned)', '$L$', '$\\pi^2 EI / L^2$'],
  ['Both ends fixed', '$L/2$', '$4\\pi^2 EI / L^2$'],
  ['One end fixed, other hinged', '$L/\\sqrt{2}$', '$2\\pi^2 EI / L^2$'],
  ['One end fixed, other free', '$2L$', '$\\pi^2 EI / 4L^2$'],
])}
${key('<strong>IS 456:2000 Column Classification:</strong> Short column if $L_{\\text{eff}}/D < 12$ (or $L_{\\text{eff}}/b < 12$); Long (slender) column if $L_{\\text{eff}}/D \\ge 12$.')}

<h3 data-sec="Deflection of Beams">8. Deflection of Beams</h3>
${C('Governing differential equation of the elastic curve: $EI \\dfrac{d^2y}{dx^2} = M$. In <strong>Macaulay’s method</strong>, integration constants $C_1$ (from 1st integral = slope) and $C_2$ (from 2nd integral = deflection) are found by applying <strong>boundary conditions</strong>.')}
${T(['Beam &amp; Loading', 'Max Slope $\\theta_{\\max}$', 'Max Deflection $\\delta_{\\max}$'], [
  ['Cantilever + point load $P$ at end', '$\\dfrac{PL^2}{2EI}$', '$\\dfrac{PL^3}{3EI}$'],
  ['Cantilever + UDL $w$ over $L$', '$\\dfrac{wL^3}{6EI}$', '$\\dfrac{wL^4}{8EI}$'],
  ['SSB + point load $P$ at mid-span', '$\\dfrac{PL^2}{16EI}$', '$\\dfrac{PL^3}{48EI}$'],
  ['SSB + UDL $w$ over $L$', '$\\dfrac{wL^3}{24EI}$', '$\\dfrac{5wL^4}{384EI}$'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Bulk Modulus from E and μ (SSC JE 2024)',
  'An alloy has $E = 180$ GPa and Poisson’s ratio $\\mu = 0.25$. Calculate its bulk modulus $K$.',
  'Use $E = 3K(1 - 2\\mu) \\implies 180 = 3K(1 - 0.5) = 1.5K \\implies K = \\mathbf{120\\text{ GPa}}$.')}
${ex('2. Safe Torque in Circular Shaft (SSC JE 2024)',
  'A solid circular shaft of diameter $D = 20$ mm has allowable shear stress $\\tau_{\\max} = 30$ MPa. Find the safe torque $T$.',
  '$T = \\dfrac{\\pi}{16}\\tau_{\\max}D^3 = \\dfrac{\\pi}{16} \\times 30 \\times (20)^3 = \\dfrac{240000\\pi}{16} = 15000\\pi \\approx \\mathbf{47.12\\text{ N}\\cdot\\text{m}}$.')}
${ex('3. Maximum Shear Stress in Rectangular SSB (SSC JE 2024)',
  'A rectangular SSB ($b = 100$ mm, $d = 200$ mm) carries a mid-span point load $P$. If $\\tau_{\\max} = 1.5$ MPa, find $P$.',
  'For mid-span load, max SF is $V = P/2$. $\\tau_{\\max} = 1.5 \\dfrac{V}{bd} = 1.5 \\dfrac{P/2}{100\\times 200} = 1.5 \\implies P = \\mathbf{40\\text{ kN}}$.')}
${ex('4. Column Slenderness Ratio — IS 456 (SSC JE 2024)',
  'A circular column has diameter $D = 300$ mm and effective length $L_{\\text{eff}} = 3$ m. Find $L_{\\text{eff}}/D$ and classify it.',
  '$L_{\\text{eff}}/D = \\dfrac{3000}{300} = \\mathbf{10 < 12} \\implies$ <strong>Short column</strong> (note: Euler slenderness $L_{\\text{eff}}/r = 3000/(300/4) = 40$).')}
${ex('5. Bulk Modulus from 3D Linear Strains (SSC JE 2024)',
  'Linear strains along X, Y, Z are $0.05, 0.10, 0.10$ under hydrostatic stress $\\sigma_h = 25$ N/mm². Calculate $K$.',
  'Volumetric strain $\\varepsilon_v = 0.05 + 0.10 + 0.10 = 0.25$. $K = \\dfrac{\\sigma_h}{\\varepsilon_v} = \\dfrac{25}{0.25} = \\mathbf{100\\text{ N/mm}^2}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('SSC JE Quick Verification', [
  'Elastic constants: $E = 2G(1+\\mu) = 3K(1-2\\mu) = \\dfrac{9KG}{3K+G}$; range $E/3 \\le G \\le E/2$.',
  'Moment of inertia: rect $bd^3/12$, tri $bh^3/36$, circle $\\pi D^4/64$, semicircle diameter $\\pi R^4/8$.',
  'Shear stress ratio: rectangle $\\tau_{\\max} = 1.5\\tau_{\\text{avg}}$, circle $\\tau_{\\max} = (4/3)\\tau_{\\text{avg}}$.',
  'Mohr’s circle: $\\tau_{\\max} = R = (\\sigma_1 - \\sigma_2)/2$; pure shear has centre $(0,0)$.',
  'Euler effective length: H-H ($L$), F-F ($L/2$), F-H ($L/\\sqrt{2}$), F-Free ($2L$).',
  'IS 456 column: Short if $L_{\\text{eff}}/D < 12$, Long/Slender if $\\ge 12$.',
  'Max deflection ratios: cantilever $PL^3/3EI$ & $wL^4/8EI$; SSB $PL^3/48EI$ & $5wL^4/384EI$.',
])}
{{CTA}}`
