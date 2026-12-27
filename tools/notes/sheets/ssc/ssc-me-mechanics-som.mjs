import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Mechanical revision sheet for Engineering Mechanics & Strength of Materials — equilibrium, friction, trusses, stress-strain, SFD/BMD, torsion, columns & Mohr\'s circle.',
  refs: ['R.S. Khurmi / R.K. Bansal — Engineering Mechanics & SOM', 'SSC JE ME PYQs 2017–2024 (313 tagged MCQs)'],
  scope: 'Equilibrium, Friction & Trusses · Stress, Strain & Elastic Constants · SFD & BMD · Bending & Shear Stresses · Torsion of Shafts · Columns (Euler) & Springs · Mohr\'s Circle',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '313 tagged MCQs (statics & friction dominant at 288 PYQs; stress-strain 15, bending/torsion 9, columns/springs 1).'],
  ['Focus', 'Static vs limiting friction, equilibrium conditions, mild steel stress-strain points, hollow/solid shaft torsion, SFD/BMD peaks, Euler end conditions.'],
  ['Traps', 'Angle of twist in degrees vs radians, $I$ vs $J$ ($J = 2I$), effective length $L_e$ in Euler formula, sign conventions for SF/BM, $k = 1/4$ in uniform wear.'],
])}

${MAP('Concept Map — Engineering Mechanics & SOM', `<svg id="msom-map" viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="msom-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 2 L8 5 L2 8 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="260" y="10" width="160" height="32" rx="6" fill="#1e293b"/>
  <text x="340" y="30" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Mechanics &amp; SOM</text>
  <line x1="290" y1="42" x2="80" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#msom-arr)"/>
  <line x1="315" y1="42" x2="210" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#msom-arr)"/>
  <line x1="340" y1="42" x2="340" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#msom-arr)"/>
  <line x1="365" y1="42" x2="470" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#msom-arr)"/>
  <line x1="390" y1="42" x2="600" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#msom-arr)"/>
  <rect x="18" y="76" width="124" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="80" y="95" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">Statics &amp; Friction</text>
  <text x="80" y="111" text-anchor="middle" fill="#334155" font-size="9">Equilibrium, Lami</text>
  <text x="80" y="124" text-anchor="middle" fill="#334155" font-size="9">μ = tan φ, Trusses</text>
  <rect x="152" y="76" width="116" height="58" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="210" y="95" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">Stress &amp; Strain</text>
  <text x="210" y="111" text-anchor="middle" fill="#334155" font-size="9">Hooke, Mild Steel</text>
  <text x="210" y="124" text-anchor="middle" fill="#334155" font-size="9">E, G, K, ν Relations</text>
  <rect x="278" y="76" width="124" height="58" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="340" y="95" text-anchor="middle" fill="#a16207" font-size="10.5" font-weight="700">SFD &amp; BMD</text>
  <text x="340" y="111" text-anchor="middle" fill="#334155" font-size="9">Cantilever, SSB</text>
  <text x="340" y="124" text-anchor="middle" fill="#334155" font-size="9">Flexure M/I = σ/y</text>
  <rect x="412" y="76" width="116" height="58" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="470" y="95" text-anchor="middle" fill="#be185d" font-size="10.5" font-weight="700">Torsion</text>
  <text x="470" y="111" text-anchor="middle" fill="#334155" font-size="9">T/J = τ/R = Gθ/L</text>
  <text x="470" y="124" text-anchor="middle" fill="#334155" font-size="9">Solid &amp; Hollow GJ</text>
  <rect x="538" y="76" width="124" height="58" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="600" y="95" text-anchor="middle" fill="#6d28d9" font-size="10.5" font-weight="700">Columns &amp; Mohr</text>
  <text x="600" y="111" text-anchor="middle" fill="#334155" font-size="9">Euler P = π²EI/Le²</text>
  <text x="600" y="124" text-anchor="middle" fill="#334155" font-size="9">Principal Stresses</text>
</svg>`, 'Big-picture map of the 5 exam pillars in SSC JE Mechanical Engineering Mechanics & Strength of Materials.')}

<h3 data-sec="Equilibrium, Friction & Trusses">1. Equilibrium, Friction & Trusses</h3>
${C('A stationary rigid body under coplanar forces is in equilibrium when the algebraic sum of all horizontal forces, vertical forces, and moments about any point in the plane are all zero.')}
${bento(
  span(4, F('Equilibrium (2D)', '$\\Sigma F_x = 0,\\; \\Sigma F_y = 0,\\; \\Sigma M = 0$', '3 independent equations')),
  span(4, F('Lami\'s Theorem', '$\\frac{P}{\\sin\\alpha} = \\frac{Q}{\\sin\\beta} = \\frac{R}{\\sin\\gamma}$', '3 concurrent coplanar forces')),
  span(4, F('Coefficient of Friction', '$\\mu = \\tan\\phi = \\frac{F_{\\max}}{N}$', 'φ = angle of friction / repose')),
)}
${T(['Type / Term', 'Key Rule / Value', 'SSC Exam Note'], [
  ['Static friction $f_s$', '$0 \\le f_s \\le \\mu_s N$', 'Self-adjusting between 0 and limiting friction'],
  ['Limiting friction $F_{\\max}$', '$F_{\\max} = \\mu_s N$', 'Max friction just as body begins to slide'],
  ['Kinetic (dynamic) friction', '$f_k = \\mu_k N < F_{\\max}$', 'Always slightly less than limiting friction'],
  ['Angle of repose ($\\theta_r$)', '$\\tan\\theta_r = \\mu_s \\Rightarrow \\theta_r = \\phi$', 'Inclination at which body just slides down'],
  ['Statical determinacy (truss)', '$m = 2j - 3$', 'm = members, j = joints (perfect truss)'],
  ['Plate clutch (uniform wear)', '$p_{\\text{avg}} = \\frac{W}{\\pi(r_1^2 - r_2^2)}$', '$p \\cdot r = c$ (constant); $r_1$ outer, $r_2$ inner'],
])}
${key('In a perfect pin-jointed truss, use <b>Method of Joints</b> when finding forces in all members (2 equations per joint: $\\Sigma F_x = 0, \\Sigma F_y = 0$) and <b>Method of Sections</b> when finding force in 1–2 specific members.')}
${trap('<b>Zero-force member shortcut:</b> If two non-collinear members meet at an unloaded joint, both carry zero force. If three members meet at an unloaded joint and two are collinear, the third carries zero force.')}

<h3 data-sec="Stress, Strain & Elastic Constants">2. Stress, Strain & Elastic Constants</h3>
${C('Stress $\\sigma = P/A$ is internal resisting force per unit area; engineering strain $\\varepsilon = \\Delta L / L$. Within the proportional limit, Hooke\'s law gives $\\sigma = E\\varepsilon$.')}
${MAP('Stress–Strain Curve for Mild Steel (Ductile Material)', `<svg id="msom-ss" viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="msom-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M2 2 L8 5 L2 8 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="60" y1="185" x2="640" y2="185" stroke="#1e293b" stroke-width="1.6" marker-end="url(#msom-ax)"/>
  <line x1="60" y1="185" x2="60" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#msom-ax)"/>
  <text x="646" y="189" fill="#1e293b" font-size="11" font-weight="700">ε</text>
  <text x="52" y="15" text-anchor="end" fill="#1e293b" font-size="11" font-weight="700">σ</text>
  <text x="52" y="196" text-anchor="end" fill="#475569" font-size="9.5">O</text>
  <!-- Curve -->
  <path d="M60 185 L125 90 Q135 76 146 72 Q158 68 168 62 L180 78 L255 78 Q330 68 415 34 Q490 42 545 86" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Dashed drop lines -->
  <line x1="125" y1="90" x2="125" y2="185" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1"/>
  <line x1="415" y1="34" x2="415" y2="185" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1"/>
  <line x1="545" y1="86" x2="545" y2="185" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1"/>
  <!-- Key points -->
  <circle cx="125" cy="90" r="3.5" fill="#1d4ed8"/>
  <circle cx="146" cy="72" r="3.5" fill="#1d4ed8"/>
  <circle cx="168" cy="62" r="3.5" fill="#dc2626"/>
  <circle cx="180" cy="78" r="3.5" fill="#16a34a"/>
  <circle cx="415" cy="34" r="3.5" fill="#d97706"/>
  <circle cx="545" cy="86" r="3.5" fill="#7c3aed"/>
  <!-- Labels -->
  <text x="116" y="88" text-anchor="end" fill="#1e293b" font-size="9.5" font-weight="700">A: Prop.</text>
  <text x="142" y="62" text-anchor="end" fill="#1e293b" font-size="9.5" font-weight="700">B: Elastic</text>
  <text x="170" y="51" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">C: UYP</text>
  <text x="216" y="92" text-anchor="middle" fill="#16a34a" font-size="9.5" font-weight="700">D: LYP</text>
  <text x="415" y="24" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="700">E: UTS (Ultimate)</text>
  <text x="556" y="83" fill="#7c3aed" font-size="9.5" font-weight="700">F: Fracture</text>
  <!-- Region annotations -->
  <text x="92" y="199" text-anchor="middle" fill="#475569" font-size="8.8">Elastic</text>
  <text x="218" y="199" text-anchor="middle" fill="#475569" font-size="8.8">Yielding</text>
  <text x="335" y="199" text-anchor="middle" fill="#475569" font-size="8.8">Strain Hardening</text>
  <text x="480" y="199" text-anchor="middle" fill="#475569" font-size="8.8">Necking</text>
</svg>`, 'Exact sequence asked in SSC JE: Proportional limit (A) → Elastic limit (B) → Upper yield point (C) → Lower yield point (D) → Ultimate tensile strength (E) → Rupture/Fracture (F).')}

${bento(
  span(4, F('Young\'s vs Shear', '$E = 2G(1 + \\nu)$', 'Isotropic linear elastic')),
  span(4, F('Young\'s vs Bulk', '$E = 3K(1 - 2\\nu)$', 'Volumetric strain')),
  span(4, F('Combined Relation', '$E = \\frac{9KG}{3K + G}$', 'Most asked in SSC JE')),
)}
${bento(
  span(6, F('Axial Elongation', '$\\Delta L = \\frac{PL}{AE}$', 'Self-weight: $\\frac{\\gamma L^2}{2E}$')),
  span(6, F('Thermal Stress', '$\\sigma_t = E\\alpha\\Delta T$', 'Only when expansion is restrained')),
)}
${T(['Material', 'Poisson\'s Ratio ($\\nu$)', 'Elastic Behavior'], [
  ['Cork', '$0$', 'No lateral strain on axial compression'],
  ['Steel / Cast Iron', '$0.25$ to $0.30$', 'Standard structural metals'],
  ['Rubber / Incompressible', '$0.50$', '$K \\to \\infty$, zero volume change'],
  ['Theoretical Limits', '$-1$ to $+0.5$', 'Real engineering materials: $0$ to $0.5$'],
])}

<h3 data-sec="SFD & BMD">3. Shear Force & Bending Moment Diagrams (SFD & BMD)</h3>
${C('Key differential relations: $\\frac{dV}{dx} = -w$ (slope of SFD = load intensity) and $\\frac{dM}{dx} = V$ (slope of BMD = shear force). Maximum bending moment occurs where SF changes sign (or passes through zero).')}
${bento(
  span(6, MAP('Cantilever — Point Load W at Free End', `<svg id="msom-cant" viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
    <!-- Wall -->
    <rect x="28" y="14" width="10" height="40" fill="#475569"/>
    <line x1="38" y1="30" x2="275" y2="30" stroke="#1e293b" stroke-width="3"/>
    <line x1="275" y1="6" x2="275" y2="26" stroke="#dc2626" stroke-width="2"/>
    <polygon points="275,28 270,20 280,20" fill="#dc2626"/>
    <text x="283" y="18" fill="#dc2626" font-size="10" font-weight="700">W</text>
    <text x="156" y="45" text-anchor="middle" fill="#475569" font-size="9">L</text>
    <!-- SFD -->
    <text x="14" y="84" fill="#1d4ed8" font-size="9" font-weight="700">SFD</text>
    <line x1="38" y1="90" x2="275" y2="90" stroke="#64748b" stroke-width="1"/>
    <rect x="38" y="66" width="237" height="24" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
    <text x="156" y="82" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700">+W (constant)</text>
    <!-- BMD -->
    <text x="14" y="138" fill="#be185d" font-size="9" font-weight="700">BMD</text>
    <line x1="38" y1="118" x2="275" y2="118" stroke="#64748b" stroke-width="1"/>
    <polygon points="38,118 38,162 275,118" fill="#fce7f3" stroke="#db2777" stroke-width="1.3"/>
    <text x="44" y="157" fill="#be185d" font-size="9.5" font-weight="700">-WL</text>
    <text x="156" y="136" text-anchor="middle" fill="#be185d" font-size="9">Linear</text>
  </svg>`, 'Max BM = -WL at fixed end.')),
  span(6, MAP('Simply Supported Beam — UDL w over L', `<svg id="msom-ssb" viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
    <!-- Beam + UDL -->
    <line x1="38" y1="30" x2="275" y2="30" stroke="#1e293b" stroke-width="3"/>
    <polygon points="38,31 32,42 44,42" fill="#475569"/>
    <polygon points="275,31 269,42 281,42" fill="#475569"/>
    <rect x="38" y="14" width="237" height="14" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
    <text x="156" y="25" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">UDL: w / m</text>
    <!-- SFD -->
    <text x="14" y="84" fill="#1d4ed8" font-size="9" font-weight="700">SFD</text>
    <line x1="38" y1="84" x2="275" y2="84" stroke="#64748b" stroke-width="1"/>
    <polygon points="38,60 38,84 156,84" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
    <polygon points="156,84 275,84 275,108" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
    <text x="43" y="71" fill="#1d4ed8" font-size="8.5" font-weight="700">+wL/2</text>
    <text x="270" y="103" text-anchor="end" fill="#1d4ed8" font-size="8.5" font-weight="700">-wL/2</text>
    <!-- BMD -->
    <text x="14" y="138" fill="#15803d" font-size="9" font-weight="700">BMD</text>
    <line x1="38" y1="160" x2="275" y2="160" stroke="#64748b" stroke-width="1"/>
    <path d="M38 160 Q156 92 275 160 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
    <text x="156" y="146" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">+wL²/8 (parabola)</text>
  </svg>`, 'Max BM = wL²/8 at mid-span where SF = 0.')),
)}

${T(['Beam & Loading', 'Max SF', 'Max BM', 'Max Deflection ($\\delta_{\\max}$)'], [
  ['Cantilever, point load $W$ at end', '$W$', '$WL$', '$\\frac{WL^3}{3EI}$'],
  ['Cantilever, UDL $w$ over $L$', '$wL$', '$\\frac{wL^2}{2}$', '$\\frac{wL^4}{8EI}$'],
  ['SSB, central point load $W$', '$\\frac{W}{2}$', '$\\frac{WL}{4}$', '$\\frac{WL^3}{48EI}$'],
  ['SSB, UDL $w$ over $L$', '$\\frac{wL}{2}$', '$\\frac{wL^2}{8}$', '$\\frac{5wL^4}{384EI}$'],
])}

${bento(
  span(6, F('Flexure Equation', '$\\frac{M}{I} = \\frac{\\sigma}{y} = \\frac{E}{R}$', 'Section modulus $Z = I / y_{\\max}$')),
  span(6, F('Max Shear Stress (Rect.)', '$\\tau_{\\max} = 1.5\\,\\tau_{\\text{avg}}$', 'Circular: $\\tau_{\\max} = \\frac{4}{3}\\tau_{\\text{avg}}$')),
)}

<h3 data-sec="Torsion of Shafts">4. Torsion of Circular Shafts</h3>
${C('Torsion formula applies to homogeneous, isotropic, linearly elastic circular shafts where plane sections remain plane after twisting.')}
${bento(
  span(6, F('Torsion Equation', '$\\frac{T}{J} = \\frac{\\tau}{R} = \\frac{G\\theta}{L}$', 'θ in radians; $GJ$ = torsional rigidity')),
  span(6, F('Power Transmitted', '$P = \\frac{2\\pi N T}{60}$', '$N$ in rpm, $T$ in N·m, $P$ in W')),
)}
${bento(
  span(6, F('Polar Moment (Solid)', '$J = \\frac{\\pi}{32} D^4$', 'Torque: $T = \\frac{\\pi}{16}\\tau D^3$')),
  span(6, F('Polar Moment (Hollow)', '$J = \\frac{\\pi}{32}(D_o^4 - D_i^4)$', 'Torsional stiffness = $GJ/L$')),
)}
${trap('Always convert angle of twist $\\theta$ from <b>degrees to radians</b>: $\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}$. Remember $J = 2I$ for any circular section.')}

<h3 data-sec="Columns (Euler) & Springs">5. Columns (Euler\'s Theory) & Springs</h3>
${C('Long columns fail by <b>buckling</b>, short columns by <b>crushing</b>. Slenderness ratio $\\lambda = L_e / k_{\\min}$ decides whether Euler\'s formula is valid.')}
${bento(
  span(6, F('Euler Critical Load', '$P_{\\text{cr}} = \\frac{\\pi^2 E I_{\\min}}{L_e^2}$', 'Valid for long columns')),
  span(6, F('Helical Spring Deflection', '$\\delta = \\frac{64 W R^3 n}{G d^4}$', 'Stiffness $k = W/\\delta$')),
)}
${T(['End Conditions of Column', 'Effective Length ($L_e$)', 'Euler Load Multiplier'], [
  ['Both ends hinged (pinned)', '$L$', '$1\\times$'],
  ['Both ends fixed', '$L/2$', '$4\\times$'],
  ['One end fixed, one hinged', '$L/\\sqrt{2}$', '$2\\times$'],
  ['One end fixed, one free (cantilever)', '$2L$', '$\\frac{1}{4}\\times$'],
])}

<h3 data-sec="Mohr's Circle & Principal Stresses">6. Mohr\'s Circle & Principal Stresses</h3>
${C('For a 2D stress state $(\\sigma_x, \\sigma_y, \\tau_{xy})$, Mohr\'s circle plots normal stress $\\sigma$ on the horizontal axis and shear stress $\\tau$ on the vertical axis.')}
${MAP('Mohr\'s Circle of Stress (2D Plane Stress)', `<svg id="msom-mohr" viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="msom-marr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M2 2 L8 5 L2 8 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="120" y1="95" x2="540" y2="95" stroke="#334155" stroke-width="1.4" marker-end="url(#msom-marr)"/>
  <line x1="170" y1="172" x2="170" y2="16" stroke="#334155" stroke-width="1.4" marker-end="url(#msom-marr)"/>
  <text x="548" y="99" fill="#1e293b" font-size="11" font-weight="700">σ</text>
  <text x="160" y="16" text-anchor="end" fill="#1e293b" font-size="11" font-weight="700">τ</text>
  <!-- Circle -->
  <circle cx="330" cy="95" r="68" fill="#eff6ff" fill-opacity="0.55" stroke="#2563eb" stroke-width="2.2"/>
  <!-- Center & Radius -->
  <circle cx="330" cy="95" r="3.5" fill="#1e293b"/>
  <text x="330" y="111" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="700">C (σ_avg, 0)</text>
  <line x1="330" y1="95" x2="378" y2="47" stroke="#dc2626" stroke-width="1.8"/>
  <circle cx="378" cy="47" r="3.5" fill="#dc2626"/>
  <text x="386" y="46" fill="#dc2626" font-size="9.5" font-weight="700">A (σx, τxy)</text>
  <text x="348" y="69" fill="#dc2626" font-size="9.5" font-weight="700">R = τmax</text>
  <!-- Principal stresses -->
  <circle cx="398" cy="95" r="3.5" fill="#16a34a"/>
  <text x="406" y="109" fill="#15803d" font-size="9.5" font-weight="700">σ1 (max)</text>
  <circle cx="262" cy="95" r="3.5" fill="#16a34a"/>
  <text x="254" y="109" text-anchor="end" fill="#15803d" font-size="9.5" font-weight="700">σ2 (min)</text>
  <!-- Top point -->
  <circle cx="330" cy="27" r="3" fill="#7c3aed"/>
  <text x="330" y="19" text-anchor="middle" fill="#6d28d9" font-size="9.5" font-weight="700">τmax = R</text>
  <!-- Summary box -->
  <rect x="445" y="20" width="215" height="62" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="456" y="39" fill="#1e293b" font-size="9.5" font-weight="700">Center: (σx + σy) / 2</text>
  <text x="456" y="55" fill="#1e293b" font-size="9.5">Radius R = √[((σx-σy)/2)² + τxy²]</text>
  <text x="456" y="71" fill="#1e293b" font-size="9.5">In-plane angle 2θ on circle</text>
</svg>`, 'Note: An angle θ in the physical element corresponds to 2θ on Mohr\'s circle.')}
${bento(
  span(6, F('Principal Stresses', '$\\sigma_{1,2} = \\frac{\\sigma_x + \\sigma_y}{2} \\pm R$', 'Zero shear stress on principal planes')),
  span(6, F('Max In-Plane Shear', '$\\tau_{\\max} = R = \\frac{\\sigma_1 - \\sigma_2}{2}$', 'Occurs at $45^\\circ$ to principal planes')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Torsional Rigidity of Hollow Shaft (SSC JE PYQ)', 'Find torsional rigidity $GJ$ of a hollow shaft with $D_o = 200\\text{ mm}$, $D_i = 150\\text{ mm}$, $G = 90\\text{ GPa}$.', '$J = \\frac{\\pi}{32}(0.2^4 - 0.15^4) = \\frac{\\pi}{32}(0.0016 - 0.00050625) = 1.074\\times 10^{-4}\\text{ m}^4$.<br>$GJ = 90\\times 10^9 \\times 1.074\\times 10^{-4} \\approx \\mathbf{9.66\\text{ MN}\\cdot\\text{m}^2}$.')}
${ex('2. Solid Shaft Polar Moment & Torque (SSC JE PYQ)', 'A solid shaft has $D = 100\\text{ mm}$, $L = 1\\text{ m}$, $\\theta = 2^\\circ$, $G = 80\\text{ GPa}$. Find $J$ and torque $T$.', '$J = \\frac{\\pi}{32}(0.1)^4 = 9.817\\times 10^{-6}\\text{ m}^4$. Convert $\\theta = 2 \\times \\frac{\\pi}{180} = 0.0349\\text{ rad}$.<br>$T = \\frac{GJ\\theta}{L} = \\frac{80\\times 10^9 \\times 9.817\\times 10^{-6} \\times 0.0349}{1} \\approx \\mathbf{27.4\\text{ kN}\\cdot\\text{m}}$.')}
${ex('3. Plate Clutch Average Pressure (SSC JE PYQ)', 'Axial force $W = 4\\text{ kN}$, $r_1 = 100\\text{ mm}$, $r_2 = 50\\text{ mm}$. Find average pressure (uniform wear).', 'Contact area $A = \\pi(r_1^2 - r_2^2) = \\pi(100^2 - 50^2) = 7500\\pi \\approx 23562\\text{ mm}^2$.<br>$p_{\\text{avg}} = \\frac{4000}{23562} \\approx \\mathbf{0.17\\text{ N/mm}^2}$ (0.17 MPa).')}
${ex('4. Angle of Friction & Limiting Friction (SSC JE PYQ)', 'A block rests on a horizontal plane with $\\mu = 0.577$. Find the angle of friction $\\phi$.', '$\\tan\\phi = \\mu = 0.577 \\approx \\frac{1}{\\sqrt{3}} \\Rightarrow \\phi = \\mathbf{30^\\circ}$. (Static friction varies from $0$ to $\\mu N$.)')}
${ex('5. Euler Critical Load Comparison', 'A column hinged at both ends has buckling load $P$. What is the buckling load if both ends are fixed?', '$L_e$ changes from $L$ to $L/2$. Since $P_{\\text{cr}} \\propto 1/L_e^2$, the new buckling load is $\\mathbf{4P}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before the exam', [
  'Static friction range: $0 \\le f_s \\le \\mu_s N$; $\\mu = \\tan\\phi$ (angle of friction = angle of repose).',
  'Mild steel curve order: Proportional → Elastic → UYP → LYP → UTS → Fracture.',
  'Elastic constants: $E = 2G(1+\\nu) = 3K(1-2\\nu) = \\frac{9KG}{3K+G}$.',
  'SFD/BMD: Cantilever point load ($WL$, $WL^3/3EI$); SSB UDL ($wL^2/8$, $5wL^4/384EI$).',
  'Torsion: Always convert $\\theta$ to radians; $J_{\\text{solid}} = \\pi D^4/32$, $J_{\\text{hollow}} = \\pi(D_o^4 - D_i^4)/32$.',
  'Euler end conditions: Hinged–hinged ($L$), Fixed–fixed ($L/2$), Fixed–hinged ($L/\\sqrt{2}$), Fixed–free ($2L$).',
  'Mohr\'s circle: Center $= (\\sigma_x+\\sigma_y)/2$, Radius $= \\tau_{\\max}$, angle doubles ($2\\theta$).',
])}
{{CTA}}`
