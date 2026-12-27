import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC JE Civil revision sheet for Fluid Hydraulics: fluid properties, hydrostatics & manometry, Bernoulli/orifices/weirs, pipe flow, open channel flow, and hydraulic machines.',
  refs: ['Modi & Seth – Hydraulics & Fluid Mechanics', 'K. Subramanya – Flow in Open Channels', 'SSC JE Civil PYQs 2017–2024 (334 Qs)'],
  scope: 'Fluid properties, fluid statics, flow through pipes, open channel flow, hydraulic machines',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '334 MCQs (2017–2024) — fluid properties & classification (265), hydraulic machines (29), open channel flow (26), pipe flow (9), fluid statics (5).'],
  ['Focus', 'Rheology & viscosity, manometry, Re/Fr thresholds, Darcy-Weisbach & f=64/Re, hydraulic jump loss, economical channel sections, pumps & cavitation.'],
  ['Traps', 'Darcy f vs Fanning f (factor of 4), open-channel Re thresholds (500/2000) vs pipe (2000/4000), vacuum pressure sign, specific speed units.'],
])}

${MAP('Fluid Hydraulics Concept Map', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="fh-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="20" y="55" width="108" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="74" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Fluid Properties</text>
  <text x="74" y="86" text-anchor="middle" font-size="9.5" fill="#0c4a6e">μ, ν, γ, σ, K</text>

  <line x1="128" y1="75" x2="152" y2="75" stroke="#475569" stroke-width="1.4" marker-end="url(#fh-map-arr)"/>

  <rect x="154" y="55" width="106" height="40" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="207" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Fluid Statics</text>
  <text x="207" y="86" text-anchor="middle" font-size="9.5" fill="#78350f">Manometry, Buoyancy</text>

  <line x1="260" y1="75" x2="284" y2="75" stroke="#475569" stroke-width="1.4" marker-end="url(#fh-map-arr)"/>

  <rect x="286" y="55" width="110" height="40" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="341" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">Dynamics</text>
  <text x="341" y="86" text-anchor="middle" font-size="9.5" fill="#14532d">Bernoulli, Orifice</text>

  <line x1="396" y1="68" x2="424" y2="38" stroke="#475569" stroke-width="1.4" marker-end="url(#fh-map-arr)"/>
  <line x1="396" y1="82" x2="424" y2="112" stroke="#475569" stroke-width="1.4" marker-end="url(#fh-map-arr)"/>

  <rect x="426" y="16" width="112" height="40" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="482" y="33" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">Pipe Flow</text>
  <text x="482" y="47" text-anchor="middle" font-size="9.5" fill="#4c1d95">Darcy, HGL, TEL</text>

  <rect x="426" y="94" width="112" height="40" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="482" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">Open Channel</text>
  <text x="482" y="125" text-anchor="middle" font-size="9.5" fill="#831843">Manning, Jump, E</text>

  <line x1="538" y1="36" x2="562" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#fh-map-arr)"/>
  <line x1="538" y1="114" x2="562" y2="88" stroke="#475569" stroke-width="1.4" marker-end="url(#fh-map-arr)"/>

  <rect x="564" y="55" width="96" height="40" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="612" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">Machines</text>
  <text x="612" y="86" text-anchor="middle" font-size="9.5" fill="#7c2d12">Pumps, Turbines</text>
</svg>`, 'Flow of concepts from fundamental fluid properties to hydraulic machines in SSC JE Civil.')}

<h3 data-sec="Fluid Properties & Rheology">1. Fluid Properties &amp; Rheology</h3>
${C('Fluid properties carry the bulk of SSC JE questions. Memorise exact SI units, dimensions, and the shear stress vs. velocity gradient classification of Newtonian and non-Newtonian fluids.')}

${bento(
  span(4, F('Dynamic Viscosity', '$\\tau = \\mu\\,\\frac{du}{dy}$', 'SI: Pa·s (N·s/m²); 1 Poise = 0.1 Pa·s')),
  span(4, F('Kinematic Viscosity', '$\\nu = \\frac{\\mu}{\\rho}$', 'SI: m²/s; 1 Stoke = 10⁻⁴ m²/s')),
  span(4, F('Bulk Modulus', '$K = -V\\,\\frac{dP}{dV} = \\frac{1}{\\beta}$', 'β = compressibility (Pa⁻¹)'))
)}

${bento(
  span(6, F('Capillary Rise / Fall', '$h = \\frac{4\\sigma\\cos\\theta}{\\rho g d}$', 'Water–glass θ ≈ 0° (rise); Hg–glass θ ≈ 130° (fall)')),
  span(6, F('Excess Pressure', '$\\Delta P_{\\text{drop}} = \\frac{4\\sigma}{d},\\quad \\Delta P_{\\text{bubble}} = \\frac{8\\sigma}{d}$', 'Soap bubble has 2 free surfaces; jet = 2σ/d'))
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="0" y="0" width="680" height="185" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Axes -->
  <line x1="70" y1="150" x2="360" y2="150" stroke="#334155" stroke-width="1.8"/>
  <line x1="70" y1="150" x2="70" y2="20" stroke="#334155" stroke-width="1.8"/>
  <text x="215" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">Velocity Gradient (du/dy)</text>
  <text x="28" y="85" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" transform="rotate(-90 28 85)">Shear Stress (τ)</text>
  <!-- Ideal fluid -->
  <line x1="70" y1="150" x2="350" y2="150" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
  <!-- Newtonian -->
  <line x1="70" y1="150" x2="310" y2="35" stroke="#0284c7" stroke-width="2.2"/>
  <text x="315" y="39" font-size="10" font-weight="700" fill="#0284c7">Newtonian (n=1)</text>
  <!-- Bingham plastic -->
  <line x1="70" y1="112" x2="275" y2="26" stroke="#7c3aed" stroke-width="2.2"/>
  <text x="279" y="29" font-size="10" font-weight="700" fill="#7c3aed">Bingham Plastic</text>
  <text x="64" y="115" text-anchor="end" font-size="9.5" fill="#7c3aed">τy</text>
  <!-- Pseudoplastic (shear thinning) -->
  <path d="M 70 150 Q 125 65 320 68" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <text x="324" y="72" font-size="10" font-weight="700" fill="#16a34a">Pseudoplastic (n&lt;1)</text>
  <!-- Dilatant (shear thickening) -->
  <path d="M 70 150 Q 210 135 280 50" fill="none" stroke="#ea580c" stroke-width="2.2"/>
  <text x="284" y="54" font-size="10" font-weight="700" fill="#ea580c">Dilatant (n&gt;1)</text>
  <!-- Legend / Examples box -->
  <rect x="440" y="24" width="218" height="132" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="454" y="44" font-size="11" font-weight="700" fill="#0f172a">Common Exam Examples</text>
  <text x="454" y="64" font-size="10" fill="#0284c7">• Newtonian: Water, air, kerosene</text>
  <text x="454" y="82" font-size="10" fill="#16a34a">• Pseudoplastic: Blood, milk, paint</text>
  <text x="454" y="100" font-size="10" fill="#ea580c">• Dilatant: Quicksand, starch paste</text>
  <text x="454" y="118" font-size="10" fill="#7c3aed">• Bingham: Toothpaste, sewage sludge</text>
  <text x="454" y="138" font-size="9.5" fill="#475569">General: τ = τy + A (du/dy)ⁿ</text>
</svg>
</div>

${T(
  ['Fluid Type', 'Equation / Condition', 'Examples'],
  [
    ['Ideal fluid', '$\\mu = 0$, incompressible, inviscid', 'Theoretical only'],
    ['Newtonian', '$\\tau = \\mu(du/dy)$, $n = 1$', 'Water, air, petrol, glycerol'],
    ['Non-Newtonian', '$\\tau \\not\\propto du/dy$', 'Pseudoplastic, dilatant, Bingham'],
    ['Thixotropic', 'Apparent $\\mu$ decreases with time', 'Printer ink, enamel paints'],
    ['Rheopectic', 'Apparent $\\mu$ increases with time', 'Gypsum suspension, bentonite'],
  ]
)}

${key('Temperature effect: for <strong>liquids</strong>, viscosity <em>decreases</em> with temperature (cohesion drops). For <strong>gases</strong>, viscosity <em>increases</em> with temperature (molecular momentum exchange rises).')}

<h3 data-sec="Hydrostatics, Manometry & Buoyancy">2. Hydrostatics, Manometry &amp; Buoyancy</h3>
${C('Hydrostatic pressure increases linearly with depth. Manometers balance pressure columns; buoyancy and metacentric height govern floating body stability.')}

${bento(
  span(4, F('Hydrostatic Law', '$P = \\rho g h = \\gamma h$', 'Absolute = Atmospheric + Gauge')),
  span(4, F('Vacuum Pressure', '$P_{\\text{vac}} = P_{\\text{atm}} - P_{\\text{abs}}$', 'Negative gauge pressure')),
  span(4, F('Metacentric Height', '$GM = BM - BG = \\frac{I}{V} - BG$', 'Stable if M lies above G (GM &gt; 0)'))
)}

${T(
  ['Device / Concept', 'Key Formula / Rule', 'Primary Use'],
  [
    ['Piezometer', '$P = \\rho g h$', 'Low/moderate gauge pressure only (no vacuum/gas)'],
    ['Simple U-tube manometer', 'Equate pressure at datum line', 'Gauge or vacuum pressure in a single pipe'],
    ['Differential manometer', '$h_1 - h_2 = x\\left(\\frac{S_m}{S} - 1\\right)$', 'Pressure difference between two points/pipes'],
    ['Total pressure on plane', '$F = \\rho g A \\bar{x}$', '$\\bar{x}$ = depth of centroid'],
    ['Centre of pressure', '$h^* = \\bar{x} + \\frac{I_G \\sin^2\\theta}{A\\bar{x}}$', 'Always below centroid ($h^* > \\bar{x}$)']
  ]
)}

${trap('For a <strong>submerged</strong> body, stability requires <strong>B above G</strong>. For a <strong>floating</strong> body, stability requires <strong>M (metacentre) above G</strong> even if B is below G.')}

<h3 data-sec="Bernoulli, Venturimeter, Orifice & Weirs">3. Bernoulli, Venturimeter, Orifice &amp; Weirs</h3>
${C('Bernoulli’s equation expresses conservation of energy per unit weight along a streamline for steady, incompressible, inviscid, irrotational flow.')}

${bento(
  span(6, F('Bernoulli Equation', '$\\frac{P}{\\rho g} + \\frac{v^2}{2g} + z = \\text{constant}$', 'Pressure head + Velocity head + Datum head')),
  span(6, F('Venturimeter Discharge', '$Q = C_d\\,\\frac{a_1 a_2 \\sqrt{2gh}}{\\sqrt{a_1^2 - a_2^2}}$', '$C_d = 0.95\\text{–}0.98$; Orifice meter $C_d = 0.60\\text{–}0.65$'))
)}

${T(
  ['Hydraulic Device', 'Discharge / Coefficient Formula', 'Typical Values / Notes'],
  [
    ['Orifice (small)', '$Q = C_d\\,a\\,\\sqrt{2gH}$', '$C_d = C_c \\times C_v \\approx 0.62$'],
    ['Hydraulic coefficients', '$C_c = \\frac{a_c}{a},\\quad C_v = \\frac{v_c}{\\sqrt{2gH}}$', '$C_c \\approx 0.64$, $C_v \\approx 0.97$'],
    ['Rectangular weir', '$Q = \\frac{2}{3} C_d L \\sqrt{2g}\\,H^{3/2}$', 'Francis formula: $Q = 1.84(L - 0.1nH)H^{3/2}$'],
    ['Triangular (V) notch', '$Q = \\frac{8}{15} C_d \\tan\\!\\left(\\frac{\\theta}{2}\\right) \\sqrt{2g}\\,H^{5/2}$', 'For $\\theta=90^\\circ$, $Q \\approx 1.417 H^{5/2}$'],
    ['Pitot tube', '$v = C_v \\sqrt{2gh}$', 'Measures local stagnation velocity']
  ]
)}

<h3 data-sec="Pipe Flow: Darcy-Weisbach, HGL & TEL">4. Pipe Flow: Darcy-Weisbach, HGL &amp; TEL</h3>
${C('Head loss in pipes is dominated by friction (major loss). The Total Energy Line (TEL) always slopes downward in the direction of flow and sits $v^2/2g$ above the Hydraulic Grade Line (HGL).')}

${bento(
  span(4, F('Darcy-Weisbach Loss', '$h_f = \\frac{f L v^2}{2 g d}$', 'Darcy $f = 4 f\'$ (Fanning $f\'$)')),
  span(4, F('Laminar Friction Factor', '$f = \\frac{64}{\\mathrm{Re}}$', 'Pipe laminar: $\\mathrm{Re} < 2000$')),
  span(4, F('Sudden Enlargement', '$h_e = \\frac{(v_1 - v_2)^2}{2g}$', 'Borda–Carnot loss; sudden contraction ≈ $0.5 v_2^2/2g$'))
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="0" y="0" width="680" height="175" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Tank -->
  <rect x="30" y="30" width="75" height="110" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <line x1="30" y1="45" x2="105" y2="45" stroke="#0284c7" stroke-width="2"/>
  <text x="67" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Water Level</text>
  <!-- Pipe -->
  <rect x="105" y="108" width="490" height="18" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
  <text x="350" y="121" text-anchor="middle" font-size="10" font-weight="600" fill="#1e293b">Pipe Flow (v, d, L)</text>
  <!-- TEL -->
  <line x1="105" y1="45" x2="595" y2="75" stroke="#dc2626" stroke-width="2.2"/>
  <text x="530" y="59" font-size="10.5" font-weight="700" fill="#dc2626">TEL (Total Energy Line)</text>
  <!-- HGL -->
  <line x1="105" y1="58" x2="595" y2="88" stroke="#0284c7" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="530" y="100" font-size="10.5" font-weight="700" fill="#0284c7">HGL (Hydraulic Grade Line)</text>
  <!-- Head loss hf -->
  <line x1="595" y1="45" x2="625" y2="45" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
  <line x1="615" y1="45" x2="615" y2="75" stroke="#475569" stroke-width="1.4"/>
  <text x="625" y="64" font-size="10" font-weight="700" fill="#334155">hf</text>
  <!-- Vertical difference v^2/2g -->
  <line x1="280" y1="55.7" x2="280" y2="68.7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="288" y="66" font-size="9.5" font-weight="700" fill="#15803d">v²/2g</text>
  <!-- Datum -->
  <line x1="25" y1="154" x2="650" y2="154" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="35" y="166" font-size="9.5" fill="#475569">Datum Line (z = 0)</text>
  <text x="200" y="96" font-size="9.5" fill="#0369a1">P/γ (pressure head)</text>
  <text x="200" y="146" font-size="9.5" fill="#475569">z (datum head)</text>
</svg>
</div>

${T(
  ['Flow Regime', 'Pipe Flow ($\\mathrm{Re} = \\rho v d / \\mu$)', 'Open Channel Flow ($\\mathrm{Re} = \\rho v R / \\mu$)'],
  [
    ['Laminar', '$\\mathrm{Re} < 2000$', '$\\mathrm{Re} < 500$'],
    ['Transitional', '$2000 \\le \\mathrm{Re} \\le 4000$', '$500 \\le \\mathrm{Re} \\le 2000$'],
    ['Turbulent', '$\\mathrm{Re} > 4000$', '$\\mathrm{Re} > 2000$']
  ]
)}

${key('For laminar pipe flow (Hagen–Poiseuille): $v_{\\max} = 2 v_{\\text{avg}}$, velocity profile is parabolic, and $h_f = 32\\mu v L / (\\rho g d^2)$. Maximum power transmission occurs when $h_f = H/3$.')}

<h3 data-sec="Open Channel Flow: Manning, Jump & Specific Energy">5. Open Channel Flow: Manning, Jump &amp; Specific Energy</h3>
${C('Open channel flow is driven by gravity with a free surface. Classify flow by Froude number ($\\mathrm{Fr} = v/\\sqrt{gy_h}$): subcritical ($\\mathrm{Fr} < 1$), critical ($\\mathrm{Fr} = 1$), supercritical ($\\mathrm{Fr} > 1$).')}

${bento(
  span(4, F('Manning’s Formula', '$v = \\frac{1}{n} R^{2/3} S^{1/2}$', '$R = A/P$ = hydraulic radius')),
  span(4, F('Chezy’s Formula', '$v = C\\sqrt{RS}$', '$C = \\frac{1}{n} R^{1/6}$')),
  span(4, F('Hydraulic Jump Loss', '$\\Delta E = \\frac{(y_2 - y_1)^3}{4 y_1 y_2}$', 'Horizontal rectangular channel'))
)}

<div style="margin:10px 0">
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Left panel: Specific Energy Curve -->
  <rect x="10" y="8" width="320" height="158" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="170" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Specific Energy Curve (E vs y)</text>
  <line x1="55" y1="142" x2="295" y2="142" stroke="#334155" stroke-width="1.6"/>
  <line x1="55" y1="142" x2="55" y2="34" stroke="#334155" stroke-width="1.6"/>
  <text x="175" y="158" text-anchor="middle" font-size="9.5" fill="#334155">Specific Energy (E)</text>
  <text x="38" y="90" text-anchor="middle" font-size="9.5" fill="#334155" transform="rotate(-90 38 90)">Depth (y)</text>
  <!-- Asymptote E = y -->
  <line x1="55" y1="142" x2="165" y2="32" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <!-- Curve -->
  <path d="M 270 132 Q 110 128 118 98 Q 124 72 195 36" fill="none" stroke="#0284c7" stroke-width="2.4"/>
  <!-- Critical point -->
  <circle cx="118" cy="98" r="4" fill="#dc2626"/>
  <line x1="55" y1="98" x2="118" y2="98" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="118" y1="98" x2="118" y2="142" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
  <text x="50" y="101" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">yc</text>
  <text x="118" y="152" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">Emin</text>
  <text x="198" y="56" font-size="9.5" fill="#0369a1" font-weight="600">Subcritical (Fr&lt;1)</text>
  <text x="200" y="124" font-size="9.5" fill="#ea580c" font-weight="600">Supercritical (Fr&gt;1)</text>

  <!-- Right panel: Hydraulic Jump -->
  <rect x="350" y="8" width="320" height="158" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="510" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Hydraulic Jump (Horizontal Channel)</text>
  <!-- Channel bed -->
  <line x1="370" y1="138" x2="650" y2="138" stroke="#334155" stroke-width="2.5"/>
  <!-- Water profile -->
  <path d="M 370 118 L 460 118 Q 490 118 505 88 Q 520 58 555 58 L 650 58 L 650 138 L 370 138 Z" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.8"/>
  <!-- Roller swirls -->
  <path d="M 488 94 C 498 84 510 92 504 102" fill="none" stroke="#0369a1" stroke-width="1.3"/>
  <path d="M 508 76 C 518 68 530 76 522 86" fill="none" stroke="#0369a1" stroke-width="1.3"/>
  <!-- Depth labels -->
  <line x1="415" y1="118" x2="415" y2="138" stroke="#ea580c" stroke-width="1.5"/>
  <text x="415" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ea580c">y1 (Fr1&gt;1)</text>
  <line x1="600" y1="58" x2="600" y2="138" stroke="#15803d" stroke-width="1.5"/>
  <text x="600" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">y2 (Fr2&lt;1)</text>
  <text x="510" y="155" text-anchor="middle" font-size="9.5" fill="#475569">Energy dissipated: (y2−y1)³ / (4y1y2)</text>
</svg>
</div>

${T(
  ['Economical Section', 'Geometric Condition', 'Hydraulic Radius ($R$)'],
  [
    ['Rectangular', '$b = 2y$', '$R = y / 2$'],
    ['Trapezoidal', 'Sloping side $= \\text{top width}/2$', '$R = y / 2$ (best side slope $\\theta = 60^\\circ$)'],
    ['Triangular (V)', 'Vertex angle $= 90^\\circ$ ($1:1$ side slope)', '$R = y / (2\\sqrt{2})$'],
    ['Circular (max $v$)', 'Depth $y = 0.81 D$', 'Max discharge at $y = 0.95 D$']
  ]
)}

${key('In a rectangular channel at critical flow: $y_c = (q^2/g)^{1/3}$, $E_{\\min} = 1.5 y_c$, and the sequent depth ratio is $y_2/y_1 = \\frac{1}{2}(\\sqrt{1 + 8\\mathrm{Fr}_1^2} - 1)$.')}

<h3 data-sec="Hydraulic Machines: Pumps & Turbines">6. Hydraulic Machines: Pumps &amp; Turbines</h3>
${C('SSC JE repeatedly tests turbine selection by head/specific speed, centrifugal pump cavitation/NPSH, and air vessels in reciprocating pumps.')}

${bento(
  span(6, F('Specific Speed (Turbine)', '$N_s = \\frac{N\\sqrt{P}}{H^{5/4}}$', 'P in kW, H in m, N in rpm')),
  span(6, F('Specific Speed (Pump)', '$N_s = \\frac{N\\sqrt{Q}}{H^{3/4}}$', 'Q in m³/s, H in m, N in rpm'))
)}

${T(
  ['Turbine / Pump', 'Type / Head Range', 'Specific Speed ($N_s$) &amp; Key Fact'],
  [
    ['Pelton wheel', 'Impulse, High head ($> 250$ m)', '$N_s = 10\\text{–}35$ (single jet); low discharge'],
    ['Francis turbine', 'Reaction (mixed), Medium ($60\\text{–}250$ m)', '$N_s = 60\\text{–}300$; uses draft tube'],
    ['Kaplan turbine', 'Reaction (axial), Low head ($< 30$ m)', '$N_s = 300\\text{–}1000$; adjustable blades'],
    ['Centrifugal pump', 'Dynamic, steady flow', 'Cavitation reduced by ↑ NPSH, ↓ suction lift, ↓ speed'],
    ['Reciprocating pump', 'Positive displacement, high head', 'Air vessels eliminate acceleration head &amp; save work']
  ]
)}

${trap('<strong>Air vessel</strong> on a reciprocating pump does <em>not</em> change the average discharge, but it makes flow uniform, eliminates separation/cavitation, and saves <strong>84.8%</strong> (single-acting) or <strong>39.2%</strong> (double-acting) of work against friction.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Darcy Friction Factor &amp; Reynolds Number (SSC JE 2024)',
  'In a circular tube of diameter 100 mm and length 15 m with laminar flow, the Darcy friction factor is estimated to be 0.05. Calculate the Reynolds number.',
  'For laminar flow in a circular pipe, $f = 64/\\mathrm{Re}$.<br>$\\mathrm{Re} = 64 / f = 64 / 0.05 = \\mathbf{1280}$.'
)}
${ex(
  '2. Hydraulic Jump Energy Loss (SSC JE 2024)',
  'In a hydraulic jump occurring in a horizontal rectangular channel, the sequent depths are 0.25 m and 1.25 m. Find the energy loss in this jump.',
  '$\\Delta E = \\frac{(y_2 - y_1)^3}{4 y_1 y_2} = \\frac{(1.25 - 0.25)^3}{4 \\times 0.25 \\times 1.25} = \\frac{1^3}{1.25} = \\mathbf{0.80\\text{ m}}$.'
)}
${ex(
  '3. Most Economical Trapezoidal Channel (SSC JE 2024)',
  'For the most economical trapezoidal channel section, one of the sloping sides shall be equal to what?',
  'Condition: <strong>Half of the top width</strong>, i.e., $y\\sqrt{1 + m^2} = \\frac{b + 2my}{2}$. Hydraulic radius $R = y/2$ and best side slope is $60^\\circ$ to the horizontal.'
)}
${ex(
  '4. U-Tube Manometer Vacuum Pressure (SSC JE 2024)',
  'A simple U-tube manometer containing mercury ($S_m = 13.6$) is connected to a pipe with fluid of $S = 0.5$ under vacuum. If the fluid column in the left limb is 0.2 m and mercury rise in the left limb is 0.1 m (open limb lower), find vacuum pressure head in water terms.',
  'Equate at the bottom datum of the left Hg meniscus: $h_A + 0.5(0.2) + 13.6(0.1) = 0 \\Rightarrow h_A = -1.46$ m of water.<br>Vacuum pressure $= \\rho g |h_A| = 1000 \\times 9.81 \\times 1.46 \\approx \\mathbf{14.32\\text{ kPa}}$ (vacuum).'
)}
${ex(
  '5. Cavitation in Centrifugal Pumps (SSC JE 2024)',
  'In centrifugal pumps, how is cavitation reduced?',
  'By <strong>increasing NPSH</strong> (available), which is achieved by reducing suction lift ($h_s$), reducing suction pipe friction losses, lowering pump speed, or lowering liquid temperature (reduces vapour pressure).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('SSC JE Civil — Fluid Hydraulics Quick Check', [
  '1 Poise = 0.1 Pa·s; 1 Stoke = 10⁻⁴ m²/s.',
  'Capillary rise $h = 4\\sigma\\cos\\theta/(\\rho g d)$; soap bubble excess pressure = $8\\sigma/d$.',
  'Pipe flow laminar: $\\mathrm{Re} < 2000$; Open channel laminar: $\\mathrm{Re} < 500$, turbulent: $\\mathrm{Re} > 2000$.',
  'Darcy $f = 4 \\times$ Fanning $f\'$; laminar $f = 64/\\mathrm{Re}$.',
  'Hydraulic jump loss: $(y_2 - y_1)^3 / (4 y_1 y_2)$.',
  'Critical flow (rectangular): $E_{\\min} = 1.5 y_c$, $\\mathrm{Fr} = 1$.',
  'Most economical sections: Rect $b=2y$, Trap side = top width/2, Circle max $Q$ at $y=0.95D$.',
  'Turbines (low → high $N_s$): Pelton (10–35) → Francis (60–300) → Kaplan (300–1000).',
  'Floating stability: M above G; Submerged stability: B above G.',
  'Air vessel in reciprocating pump reduces friction work and prevents separation/cavitation.',
])}
{{CTA}}`
