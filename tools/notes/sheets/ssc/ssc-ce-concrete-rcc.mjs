import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC JE revision sheet for Concrete Technology & RCC Design per IS 456:2000 — mix design, WSM vs LSM, beams, shear/bond, slabs, columns, footings, and prestressed concrete.',
  refs: ['IS 456:2000 (Plain & Reinforced Concrete)', 'IS 10262:2019 (Mix Proportioning)', 'IS 1343:2012 (Prestressed Concrete)', 'SSC JE PYQs 2017–2024 (613 Qs)'],
  scope: 'Concrete properties, mix design, WSM vs LSM, singly/doubly reinforced beams, shear/bond/development length, slabs, columns, footings, prestressed concrete',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '613 total (concrete-properties 526, rcc-design 72, mix-design 12, prestressed 3)'],
  ['Focus', 'IS 456:2000 tables, LSM neutral axis & limiting strain, shear/bond, column ties & slenderness'],
  ['Traps', 'Nominal mix dry volume (1.54×), cantilever upward UDL tension face, partial safety factors γm'],
])}

${MAP('Concept Map: Concrete & RCC Design', `<svg viewBox="0 0 680 130" width="100%" height="130" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="crcc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="110" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="63" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">Concrete Mix</text>
  <text x="63" y="76" text-anchor="middle" font-size="9" fill="#0369a1">IS 456 · IS 10262</text>

  <line x1="118" y1="64" x2="146" y2="64" stroke="#475569" stroke-width="1.3" marker-end="url(#crcc-arr)"/>

  <rect x="148" y="42" width="112" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="204" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">WSM vs LSM</text>
  <text x="204" y="76" text-anchor="middle" font-size="9" fill="#92400e">Stress Block · γm</text>

  <line x1="260" y1="64" x2="288" y2="64" stroke="#475569" stroke-width="1.3" marker-end="url(#crcc-arr)"/>

  <rect x="290" y="10" width="118" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="349" y="32" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Beams (Singly/Doubly)</text>

  <rect x="290" y="52" width="118" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="349" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Shear · Bond · Ld</text>

  <rect x="290" y="90" width="118" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="349" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Slabs (1-Way / 2-Way)</text>

  <line x1="408" y1="28" x2="436" y2="54" stroke="#475569" stroke-width="1.2" marker-end="url(#crcc-arr)"/>
  <line x1="408" y1="68" x2="436" y2="68" stroke="#475569" stroke-width="1.2" marker-end="url(#crcc-arr)"/>
  <line x1="408" y1="106" x2="436" y2="82" stroke="#475569" stroke-width="1.2" marker-end="url(#crcc-arr)"/>

  <rect x="438" y="42" width="106" height="44" rx="6" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.5"/>
  <text x="491" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Columns</text>
  <text x="491" y="76" text-anchor="middle" font-size="9" fill="#6b21a8">Slenderness · Ties</text>

  <line x1="544" y1="64" x2="570" y2="64" stroke="#475569" stroke-width="1.3" marker-end="url(#crcc-arr)"/>

  <rect x="572" y="18" width="100" height="40" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
  <text x="622" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">Footings</text>

  <rect x="572" y="70" width="100" height="40" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="1.4"/>
  <text x="622" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Prestressed</text>
  <text x="622" y="102" text-anchor="middle" font-size="8.5" fill="#475569">IS 1343:2012</text>
</svg>`, 'High-weightage flow from concrete mix properties to IS 456 member design and prestressing.')}

<h3 data-sec="Concrete Properties & IS 456 Grades">1. Concrete Properties &amp; IS 456:2000 Grades</h3>
${C('<strong>Abram\'s Law:</strong> For a fully compacted, workable concrete mix, compressive strength depends solely on the <strong>water-to-cement (w/c) ratio</strong> — strength increases inversely with w/c. Characteristic strength $f_{ck}$ is defined as the strength below which not more than <strong>5%</strong> of test results fall.')}
${bento(
  span(4, F('Modulus of Elasticity', '$E_c = 5000\\sqrt{f_{ck}}\\text{ MPa}$', 'IS 456:2000 Cl. 6.2.3.1')),
  span(4, F('Flexural Strength', '$f_{cr} = 0.7\\sqrt{f_{ck}}\\text{ MPa}$', 'Modulus of rupture')),
  span(4, F('Target Mean Strength', '$f_m = f_{ck} + 1.65\\,S$', 'IS 10262 mix design')),
)}
${T(
  ['Grade', 'Nominal Mix', 'Category (IS 456)', 'Min Use / Note'],
  [
    ['M5 / M7.5', '1:5:10 / 1:4:8', 'Lean concrete', 'PCC levelling course'],
    ['M10', '1:3:6', 'Ordinary', 'PCC only (not RCC)'],
    ['M15', '1:2:4', 'Ordinary', 'PCC; old RCC'],
    ['M20', '1:1.5:3', 'Ordinary', 'Min grade for RCC (mild exp.)'],
    ['M25', '1:1:2', 'Standard', 'Min grade for moderate exp.'],
    ['M30 – M60', 'Design mix', 'Standard (M25–M60)', 'Severe / very severe / extreme'],
    ['M65 – M100', 'Design mix', 'High strength', 'Special structures'],
  ]
)}
${bento(
  span(6, F('Dry Volume Factor', '$V_{dry} = 1.54 \\times V_{wet}$', 'Accounts for voids & bulking')),
  span(6, F('Nominal Mix Vol.', '$V_i = \\frac{p_i}{\\sum p} \\times 1.54 V_{wet}$', 'Cement / sand / CA')),
)}
${key('<strong>IS 7861 Concreting Temps:</strong> Hot weather concreting &gt; <strong>40°C</strong> (Part 1, excluding steam curing). Cold weather concreting ≤ <strong>5°C</strong> (Part 2).')}
${trap('Minimum grade for <strong>RCC</strong> in mild exposure is <strong>M20</strong> (not M15). For <strong>prestressed concrete</strong>: M30 (post-tensioned) and M40 (pre-tensioned).')}

<h3 data-sec="WSM vs LSM">2. Working Stress Method (WSM) vs Limit State Method (LSM)</h3>
${VS(
  'WSM (Elastic Method)',
  ['Based on working/service loads', 'Permissible stresses: $\\sigma_{cbc} = f_{ck}/3$, $\\sigma_{st}$ reduced by FOS', 'Linear stress-strain assumed', 'Higher section sizes (uneconomical)', 'Modular ratio $m = 280 / (3\\sigma_{cbc})$'],
  'LSM (IS 456:2000 Default)',
  ['Based on factored (ultimate) loads', 'Partial safety factors: $\\gamma_c = 1.5$, $\\gamma_s = 1.15$', 'Parabolic-rectangular concrete stress block', 'Economical, ductile warning before failure', 'Load factor: $1.5(DL+LL)$ or $1.2(DL+LL+WL/EL)$']
)}
${C('<strong>LSM Partial Safety Factors:</strong> Concrete $\\gamma_c = 1.5$ (design strength = $0.67 f_{ck}/1.5 = 0.446 f_{ck}$). Steel $\\gamma_s = 1.15$ (design strength = $f_y/1.15 = 0.87 f_y$).')}

${MAP('LSM Concrete Stress-Strain Block (IS 456 Cl. 38.1)', `<svg viewBox="0 0 680 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="lsm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Beam Cross Section -->
  <rect x="30" y="20" width="80" height="140" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="20" y1="82" x2="540" y2="82" stroke="#64748b" stroke-width="1" stroke-dasharray="5,4"/>
  <text x="16" y="79" text-anchor="end" font-size="9" fill="#475569">NA</text>
  <circle cx="52" cy="144" r="5" fill="#dc2626"/>
  <circle cx="70" cy="144" r="5" fill="#dc2626"/>
  <circle cx="88" cy="144" r="5" fill="#dc2626"/>
  <text x="70" y="172" text-anchor="middle" font-size="9.5" fill="#0f172a">Section (b x d)</text>
  <text x="70" y="13" text-anchor="middle" font-size="9.5" fill="#0f172a">b</text>

  <!-- Strain Diagram -->
  <line x1="210" y1="20" x2="210" y2="160" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="210" y1="20" x2="275" y2="20" stroke="#0284c7" stroke-width="1.6"/>
  <line x1="275" y1="20" x2="170" y2="144" stroke="#0284c7" stroke-width="1.8"/>
  <line x1="170" y1="144" x2="210" y2="144" stroke="#dc2626" stroke-width="1.6"/>
  <text x="278" y="18" font-size="9.5" font-weight="700" fill="#0369a1">0.0035</text>
  <text x="215" y="54" font-size="8.5" fill="#0369a1">0.002</text>
  <text x="165" y="140" text-anchor="end" font-size="9" font-weight="700" fill="#b91c1c">0.002 + 0.87fy/Es</text>
  <text x="210" y="172" text-anchor="middle" font-size="9.5" fill="#0f172a">Strain Diagram</text>

  <!-- Stress Block -->
  <line x1="390" y1="20" x2="390" y2="160" stroke="#0f172a" stroke-width="1.4"/>
  <path d="M 390 20 L 490 20 L 490 46 Q 490 76 390 82 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <line x1="390" y1="20" x2="505" y2="20" stroke="#1d4ed8" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="510" y="24" font-size="9.5" font-weight="700" fill="#1e40af">0.446 fck</text>
  <text x="440" y="36" text-anchor="middle" font-size="8.5" fill="#1e3a8a">Rect: 3/7 xu</text>
  <text x="435" y="62" text-anchor="middle" font-size="8.5" fill="#1e3a8a">Parab: 4/7 xu</text>

  <!-- Resultant Forces C and T -->
  <line x1="490" y1="45" x2="545" y2="45" stroke="#1d4ed8" stroke-width="2" marker-end="url(#lsm-arr)"/>
  <text x="552" y="49" font-size="9.5" font-weight="700" fill="#1e40af">C = 0.36 fck b xu</text>
  <line x1="390" y1="144" x2="335" y2="144" stroke="#dc2626" stroke-width="2" marker-end="url(#lsm-arr)"/>
  <text x="330" y="158" text-anchor="end" font-size="9" font-weight="700" fill="#b91c1c">T = 0.87 fy Ast</text>

  <!-- Lever Arm z -->
  <line x1="590" y1="45" x2="590" y2="144" stroke="#059669" stroke-width="1.3"/>
  <line x1="585" y1="45" x2="595" y2="45" stroke="#059669" stroke-width="1.3"/>
  <line x1="585" y1="144" x2="595" y2="144" stroke="#059669" stroke-width="1.3"/>
  <text x="598" y="96" font-size="9.5" font-weight="700" fill="#047857">z = d - 0.42 xu</text>
  <text x="440" y="172" text-anchor="middle" font-size="9.5" fill="#0f172a">Stress Block (Centroid at 0.42 xu)</text>
</svg>`, 'Compression force C = 0.36 fck·b·xu acts at 0.42 xu from extreme compression fibre.')}

<h3 data-sec="Singly & Doubly Reinforced Beams">3. Singly &amp; Doubly Reinforced Beams</h3>
${bento(
  span(4, F('Actual NA Depth', '$x_u = \\frac{0.87 f_y A_{st}}{0.36 f_{ck} b}$', 'From C = T')),
  span(4, F('Moment of Resistance', '$M_u = 0.87 f_y A_{st}(d - 0.42 x_u)$', 'Under-reinforced')),
  span(4, F('Min Steel Strain', '$\\varepsilon_{st} \\ge 0.002 + \\frac{0.87 f_y}{E_s}$', 'IS 456 Cl. 38.1')),
)}
${T(
  ['Steel Grade', 'Limiting $x_{u,\\max}/d$', '$M_{u,\\lim} / (f_{ck} b d^2)$', 'Min Tension Strain ($E_s=2\\times10^5$)'],
  [
    ['Fe 250 (Mild)', '0.53', '0.148', '0.00309'],
    ['Fe 415 (HYSD)', '0.48', '0.138', '0.00381'],
    ['Fe 500 (HYSD)', '0.46', '0.133', '0.00418'],
  ]
)}
${C('<strong>Reinforcement Limits (IS 456 Cl. 26.5.1):</strong> Minimum tension steel $A_{st,\\min} = \\frac{0.85 b d}{f_y}$. Maximum tension (or compression) steel = <strong>4%</strong> of gross cross-sectional area ($0.04 b D$).<br/><strong>Doubly Reinforced Beam:</strong> Used when $M_u > M_{u,\\lim}$ and depth is restricted. Total $M_u = M_{u,\\lim} + f_{sc} A_{sc} (d - d\')$, where $A_{st} = A_{st1} + A_{st2}$.')}

${MAP('Singly Reinforced Beam Section & Reinforcement', `<svg viewBox="0 0 680 150" width="100%" height="150" xmlns="http://www.w3.org/2000/svg">
  <rect x="60" y="20" width="130" height="110" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.8"/>
  <line x1="50" y1="68" x2="200" y2="68" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="45" y="72" text-anchor="end" font-size="9.5" fill="#475569">NA</text>
  <!-- Compression zone tint -->
  <rect x="61" y="21" width="128" height="47" fill="#bae6fd" opacity="0.55"/>
  <text x="125" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Compression</text>
  <!-- Tension bars -->
  <circle cx="88" cy="112" r="6" fill="#dc2626"/>
  <circle cx="125" cy="112" r="6" fill="#dc2626"/>
  <circle cx="162" cy="112" r="6" fill="#dc2626"/>
  <!-- Stirrup -->
  <rect x="74" y="32" width="102" height="90" rx="5" fill="none" stroke="#475569" stroke-width="1.4"/>
  <!-- Dimensions -->
  <text x="125" y="14" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">b</text>
  <line x1="210" y1="20" x2="210" y2="112" stroke="#059669" stroke-width="1.3"/>
  <line x1="205" y1="20" x2="215" y2="20" stroke="#059669" stroke-width="1.3"/>
  <line x1="205" y1="112" x2="215" y2="112" stroke="#059669" stroke-width="1.3"/>
  <text x="220" y="69" font-size="9.5" font-weight="700" fill="#047857">d (eff.)</text>
  <line x1="268" y1="20" x2="268" y2="130" stroke="#334155" stroke-width="1.2"/>
  <line x1="263" y1="20" x2="273" y2="20" stroke="#334155" stroke-width="1.2"/>
  <line x1="263" y1="130" x2="273" y2="130" stroke="#334155" stroke-width="1.2"/>
  <text x="276" y="79" font-size="9.5" fill="#334155">D (overall)</text>

  <!-- Cantilever Trap Box -->
  <rect x="360" y="20" width="290" height="110" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="505" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">Cantilever Main Steel Position</text>
  <line x1="380" y1="68" x2="630" y2="68" stroke="#cbd5e1" stroke-width="1"/>
  <text x="380" y="88" font-size="9.5" fill="#7c2d12">• Downward UDL (gravity) → Tension at TOP</text>
  <text x="380" y="108" font-size="9.5" fill="#7c2d12">• Upward UDL (ignore self-wt) → Tension at BOTTOM</text>
</svg>`, 'Under-reinforced design (xu < xu,max) ensures steel yields before concrete crushes.')}

<h3 data-sec="Shear, Bond & Development Length">4. Shear, Bond &amp; Development Length</h3>
${bento(
  span(4, F('Nominal Shear Stress', '$\\tau_v = \\frac{V_u}{b d}$', 'Max $\\tau_v \\le \\tau_{c,\\max}$')),
  span(4, F('Development Length', '$L_d = \\frac{0.87 f_y \\phi}{4 \\tau_{bd}}$', 'Plain bars in tension')),
  span(4, F('Min Shear Steel', '$\\frac{A_{sv}}{b s_v} \\ge \\frac{0.4}{0.87 f_y}$', 'Vertical stirrups')),
)}
${T(
  ['Concrete Grade', 'Design Bond Stress $\\tau_{bd}$ (MPa)', 'Max Shear $\\tau_{c,\\max}$ (MPa)', 'Notes on $\\tau_{bd}$'],
  [
    ['M20', '1.2', '2.8', 'Plain bars in tension'],
    ['M25', '1.4', '3.1', 'Increase by <strong>60%</strong> for HYSD bars'],
    ['M30', '1.5', '3.5', 'Increase by <strong>25%</strong> in compression'],
    ['M35', '1.7', '3.7', 'Both HYSD + comp.: $\\times 1.6 \\times 1.25 = \\times 2.0$'],
    ['M40+', '1.9', '4.0', 'Max stirrup spacing: $0.75d$ or 300 mm'],
  ]
)}
${trap('For <strong>inclined stirrups</strong>, maximum spacing is $d$ or 300 mm (not $0.75d$). In <strong>flexural bond</strong>, check anchorage at point of inflection and simply supported ends.')}

<h3 data-sec="Slabs (One-Way & Two-Way)">5. Slabs: One-Way vs Two-Way (IS 456)</h3>
${VS(
  'One-Way Slab ($L_y / L_x \\ge 2$)',
  ['Bends predominantly in <strong>one direction</strong> (shorter span $L_x$)', 'Main steel along shorter span; distribution steel along longer span', 'Min steel: <strong>0.15%</strong> (Fe250) or <strong>0.12%</strong> (Fe415/500) of gross area', 'Max bar spacing: main $\\le 3d$ or 300 mm; dist. $\\le 5d$ or 450 mm'],
  'Two-Way Slab ($L_y / L_x < 2$)',
  ['Bends in <strong>both directions</strong>', 'Main steel provided along both $L_x$ and $L_y$', 'Torsion reinforcement at corners (IS 456 Cl. 24.4) if corners held down', 'Area of corner mesh per layer = $0.75 \\times A_{st}$ (for max BM in shorter span)']
)}
${C('<strong>Basic Span-to-Effective-Depth Ratios (IS 456 Cl. 23.2.1):</strong> Cantilever = <strong>7</strong>, Simply Supported = <strong>20</strong>, Continuous = <strong>26</strong> (valid for spans up to 10 m).')}

<h3 data-sec="Columns (Slenderness & Ties)">6. Columns: Slenderness, Load &amp; Ties</h3>
${bento(
  span(6, F('Short Axially Loaded Column', '$P_u = 0.4 f_{ck} A_c + 0.67 f_y A_{sc}$', 'Min ecc. $e \\le 0.05 D$')),
  span(6, F('Slenderness Ratio', '$\\lambda = L_{eff} / D$', 'Short if $\\lambda < 12$; Long if $\\lambda \\ge 12$')),
)}
${C('<strong>IS 456 Column Reinforcement Rules:</strong> Longitudinal steel: min <strong>0.8%</strong>, max <strong>6%</strong> (4% practical at laps). Min bar diameter: <strong>12 mm</strong>. Min bars: <strong>4</strong> (rectangular), <strong>6</strong> (circular).<br/><strong>Lateral Ties:</strong> Diameter $\\ge \\max(\\phi_{\\max}/4,\\; 6\\text{ mm})$. Pitch $\\le \\min(D_{\\min},\\; 16\\phi_{\\min},\\; 300\\text{ mm})$.<br/><strong>Helical Reinforcement:</strong> Increases axial load capacity by <strong>5%</strong> ($1.05\\,P_u$).')}

${MAP('Column P–M Interaction Diagram (Axial Load vs Moment)', `<svg viewBox="0 0 680 155" width="100%" height="155" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="col-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="90" y1="130" x2="360" y2="130" stroke="#334155" stroke-width="1.5" marker-end="url(#col-arr)"/>
  <line x1="90" y1="130" x2="90" y2="16" stroke="#334155" stroke-width="1.5" marker-end="url(#col-arr)"/>
  <text x="366" y="134" font-size="10" font-weight="700" fill="#0f172a">Moment (Mu)</text>
  <text x="86" y="14" text-anchor="end" font-size="10" font-weight="700" fill="#0f172a">Load (Pu)</text>

  <!-- Interaction Curve -->
  <path d="M 90 26 Q 190 40 245 78 Q 200 112 90 124" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
  <circle cx="90" cy="26" r="4" fill="#7c3aed"/>
  <circle cx="245" cy="78" r="4.5" fill="#dc2626"/>
  <circle cx="90" cy="124" r="4" fill="#059669"/>

  <!-- Labels -->
  <text x="98" y="29" font-size="9" font-weight="700" fill="#5b21b6">Puz (Pure Compression)</text>
  <text x="254" y="81" font-size="9" font-weight="700" fill="#b91c1c">Balanced Point (Pb, Mb)</text>
  <text x="98" y="120" font-size="9" font-weight="700" fill="#047857">Pure Bending (Mo)</text>
  <line x1="90" y1="78" x2="245" y2="78" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>

  <!-- Zone Notes -->
  <rect x="410" y="24" width="240" height="102" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="530" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Failure Regions</text>
  <text x="424" y="66" font-size="9.5" fill="#5b21b6">• Above Pb: Compression failure</text>
  <text x="424" y="86" font-size="9.5" fill="#b91c1c">• At Pb: Balanced (simultaneous)</text>
  <text x="424" y="106" font-size="9.5" fill="#047857">• Below Pb: Tension failure (ductile)</text>
</svg>`, 'Every (Pu, Mu) pair inside the curve is safe; outside means failure.')}

<h3 data-sec="Footings & Prestressed Concrete">7. Footings &amp; Prestressed Concrete</h3>
${C('<strong>Isolated Footing (IS 456 Cl. 34):</strong> Critical section for <strong>bending moment</strong> is at the <strong>face of the column</strong>. Critical section for <strong>one-way shear</strong> is at distance $d$ from the column face. Critical section for <strong>two-way (punching) shear</strong> is at distance $d/2$ from the column face. Minimum edge thickness = <strong>150 mm</strong> on soil (300 mm on piles).<br/><strong>Prestressed Concrete (IS 1343:2012):</strong> Pre-tensioning uses high-strength concrete (min <strong>M40</strong>) for precast units; post-tensioning uses min <strong>M30</strong>. Prestress losses include elastic shortening, shrinkage, creep, relaxation of steel, anchorage slip, and friction.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Depth of Neutral Axis (SSC JE 2024)', 'Find $x_u$ for a singly reinforced beam ($b=200$ mm, $d=450$ mm) with 2 bars of 16 mm $\\phi$, M20 concrete, Fe415 steel.', '$A_{st} = 2 \\times \\frac{\\pi}{4}(16)^2 = 402.1\\text{ mm}^2$.<br/>$x_u = \\frac{0.87 f_y A_{st}}{0.36 f_{ck} b} = \\frac{0.87 \\times 415 \\times 402.1}{0.36 \\times 20 \\times 200} = \\mathbf{100.8\\text{ mm}}$ (since $x_u < x_{u,\\max} = 0.48 \\times 450 = 216$ mm, under-reinforced).')}
${ex('2. Volume of Sand in Nominal Mix (SSC JE 2024)', 'Calculate volume of sand for $3\\text{ m}^3$ of 1:2:4 nominal mix concrete.', 'Dry volume $= 1.54 \\times 3 = 4.62\\text{ m}^3$. Sum of ratios $= 1+2+4 = 7$.<br/>Sand volume $= \\frac{2}{7} \\times 4.62 = \\mathbf{1.32\\text{ m}^3}$.')}
${ex('3. Steel Quantity in RCC Columns (SSC JE 2024)', '9 columns of size $0.2\\text{ m} \\times 0.2\\text{ m} \\times 4\\text{ m}$ have 1.5% steel by gross volume. Find steel volume.', 'Total concrete volume $= 9 \\times 0.2 \\times 0.2 \\times 4 = 1.44\\text{ m}^3$.<br/>Steel volume $= 0.015 \\times 1.44 = \\mathbf{0.0216\\text{ m}^3}$ (mass $\\approx 0.0216 \\times 7850 = 169.6\\text{ kg}$).')}
${ex('4. Minimum Tension Strain (SSC JE 2024)', 'For Fe415 ($E_s = 2\\times 10^5$ MPa), find minimum tension reinforcement strain at failure in LSM.', '$\\varepsilon_{st} = 0.002 + \\frac{0.87 \\times 415}{2 \\times 10^5} = 0.002 + 0.001805 = \\mathbf{0.00381}$.')}
${ex('5. Cantilever Main Steel Location (SSC JE 2024)', 'A cantilever RCC beam carries a vertically upward UDL $w$ kN/m (ignore self-weight). Where is main longitudinal steel placed?', 'Upward load bends the cantilever concave upwards (sagging), producing tension at the <strong>bottom face</strong>. Hence main steel is placed at the <strong>bottom</strong>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('IS 456 & PYQ Quick Check', [
  'Abram\'s law: strength depends only on w/c ratio for a workable, compacted mix.',
  'Characteristic strength $f_{ck}$: max 5% results below it; $E_c = 5000\\sqrt{f_{ck}}$, $f_{cr} = 0.7\\sqrt{f_{ck}}$.',
  'Min RCC grade: M20 (mild); Prestressed: M30 (post) / M40 (pre).',
  'Dry volume = $1.54 \\times$ wet volume; Hot weather &gt; 40°C, Cold weather ≤ 5°C (IS 7861).',
  '$x_{u,\\max}/d$: 0.53 (Fe250), 0.48 (Fe415), 0.46 (Fe500); $\\gamma_c=1.5$, $\\gamma_s=1.15$.',
  'Development length: increase $\\tau_{bd}$ by +60% for HYSD, +25% in compression.',
  'Column ties: $\\phi \\ge \\max(\\phi_{\\max}/4, 6\\text{ mm})$; min long. steel = 0.8%, max = 6%.',
  'Footing critical sections: BM at column face, 1-way shear at $d$, punching shear at $d/2$.',
])}
{{CTA}}`
