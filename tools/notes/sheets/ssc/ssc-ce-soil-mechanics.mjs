import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Civil revision sheet for Soil Mechanics: phase relations, Atterberg limits, permeability, effective stress, consolidation, shear strength, Rankine earth pressure, Terzaghi bearing capacity, and Proctor compaction.',
  refs: ['IS 1498 (Soil Classification)', 'IS 2720 (Lab Tests)', 'B.C. Punmia / K.R. Arora', 'SSC JE PYQs 2017–2024 (273 Qs)'],
  scope: 'soil-properties (245 PYQs), bearing-capacity (16), earth-pressure (5), compaction-and-consolidation (4), shear-strength (3)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '273 total — soil-properties dominates (245 Qs, 90%), followed by bearing capacity (16), earth pressure (5), compaction & consolidation (4), shear strength (3).'],
  ['Focus', 'Phase relations (Se = wG, γd, γsat), plasticity chart & A-line, Darcy law & critical gradient, Proctor OMC/MDD, Mohr-Coulomb envelope, Rankine Ka/Kp, Terzaghi qu.'],
  ['Traps', 'Confusing porosity (n) vs void ratio (e); viscosity proportionality in permeability; plate load test is a field test (not lab); fine soils have LOWER MDD and HIGHER OMC.'],
])}
${MAP('Soil Mechanics Concept Map', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soil Mechanics Concept Map">
  <defs>
    <marker id="sm-map-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="112" height="52" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="64" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. Phase &amp; Index</text>
  <text x="64" y="72" text-anchor="middle" font-size="9.5" fill="#334155">e, n, S, w, G, γ, PI</text>

  <line x1="120" y1="60" x2="144" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#sm-map-arr)"/>

  <rect x="148" y="34" width="112" height="52" rx="6" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5"/>
  <text x="204" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2. Flow &amp; Stress</text>
  <text x="204" y="72" text-anchor="middle" font-size="9.5" fill="#334155">k, i, σ' = σ − u</text>

  <line x1="260" y1="60" x2="284" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#sm-map-arr)"/>

  <rect x="288" y="34" width="118" height="52" rx="6" fill="#fefce8" stroke="#a16207" stroke-width="1.5"/>
  <text x="347" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">3. Compaction &amp;</text>
  <text x="347" y="72" text-anchor="middle" font-size="9.5" fill="#334155">Consolidation (Cc, Cv)</text>

  <line x1="406" y1="60" x2="430" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#sm-map-arr)"/>

  <rect x="434" y="34" width="108" height="52" rx="6" fill="#fdf2f8" stroke="#be185d" stroke-width="1.5"/>
  <text x="488" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">4. Shear Strength</text>
  <text x="488" y="72" text-anchor="middle" font-size="9.5" fill="#334155">τ = c + σ' tan φ</text>

  <line x1="542" y1="60" x2="566" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#sm-map-arr)"/>

  <rect x="570" y="34" width="102" height="52" rx="6" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.5"/>
  <text x="621" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">5. Design</text>
  <text x="621" y="72" text-anchor="middle" font-size="9.5" fill="#334155">Rankine, Terzaghi</text>
</svg>`, 'End-to-end SSC JE Civil Soil Mechanics flow from basic phase properties to foundation design.')}

<h3 data-sec="Phase Relationships">1. Phase Relationships</h3>
${C('Soil is a three-phase system consisting of solids, water, and air. Weight of air is negligible ($W_a = 0$). Use the master identity $Se = wG$ to solve almost every SSC numerical in under 20 seconds.')}
${MAP('Three-Phase Soil Diagram', `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-Phase Soil Diagram">
  <rect x="190" y="20" width="220" height="40" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.5"/>
  <text x="300" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">AIR (Va, Wa = 0)</text>

  <rect x="190" y="60" width="220" height="48" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5"/>
  <text x="300" y="89" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">WATER (Vw, Ww)</text>

  <rect x="190" y="108" width="220" height="52" fill="#d6d3d1" stroke="#44403c" stroke-width="1.5"/>
  <text x="300" y="139" text-anchor="middle" font-size="12" font-weight="700" fill="#1c1917">SOIL SOLIDS (Vs, Ws)</text>

  <line x1="178" y1="20" x2="178" y2="108" stroke="#0369a1" stroke-width="1.5"/>
  <line x1="172" y1="20" x2="184" y2="20" stroke="#0369a1" stroke-width="1.5"/>
  <line x1="172" y1="108" x2="184" y2="108" stroke="#0369a1" stroke-width="1.5"/>
  <text x="165" y="68" text-anchor="end" font-size="11" font-weight="600" fill="#0369a1">Vv = Va + Vw</text>

  <line x1="120" y1="20" x2="120" y2="160" stroke="#334155" stroke-width="1.5"/>
  <line x1="114" y1="20" x2="126" y2="20" stroke="#334155" stroke-width="1.5"/>
  <line x1="114" y1="160" x2="126" y2="160" stroke="#334155" stroke-width="1.5"/>
  <text x="108" y="94" text-anchor="end" font-size="11" font-weight="700" fill="#1e293b">V (Total Vol.)</text>

  <line x1="422" y1="60" x2="422" y2="160" stroke="#334155" stroke-width="1.5"/>
  <line x1="416" y1="60" x2="428" y2="60" stroke="#334155" stroke-width="1.5"/>
  <line x1="416" y1="160" x2="428" y2="160" stroke="#334155" stroke-width="1.5"/>
  <text x="436" y="114" text-anchor="start" font-size="11" font-weight="700" fill="#1e293b">W = Ww + Ws (Total Wt.)</text>
</svg>`, 'Volume side (left) and Weight side (right). For dry soil Va = Vv; for saturated soil Vw = Vv (S = 1).')}

${bento(
  span(4, F('Master Relation', '$S \\cdot e = w \\cdot G$', 'S = degree of saturation')),
  span(4, F('Void Ratio & Porosity', '$n = \\frac{e}{1+e}, \\quad e = \\frac{n}{1-n}$', 'e can exceed 1; 0 < n < 1')),
  span(4, F('Bulk Unit Weight', '$\\gamma = \\frac{(G + Se)\\gamma_w}{1+e}$', 'kN/m³')),
  span(4, F('Dry Unit Weight', '$\\gamma_d = \\frac{G\\gamma_w}{1+e} = \\frac{\\gamma}{1+w}$', 'S = 0')),
  span(4, F('Saturated Unit Wt.', '$\\gamma_{\\text{sat}} = \\frac{(G+e)\\gamma_w}{1+e}$', 'S = 1')),
  span(4, F('Submerged Unit Wt.', '$\\gamma\' = \\gamma_{\\text{sat}} - \\gamma_w = \\frac{(G-1)\\gamma_w}{1+e}$', 'Buoyant weight'))
)}
${T(['Parameter', 'Formula / Range', 'Key Exam Note'], [
  ['Water content ($w$)', '$W_w / W_s$', 'Can exceed 100% (e.g., bentonite, organic clay). Measured by oven drying at 105–110°C.'],
  ['Specific gravity ($G$)', '$\\gamma_s / \\gamma_w$', 'Typically 2.65–2.70 for sand/silt, 2.70–2.80 for clay. Measured by Pycnometer.'],
  ['Air content ($a_c$)', '$V_a / V_v = 1 - S$', 'Ratio of air volume to void volume.'],
  ['Percentage air voids ($n_a$)', '$V_a / V = n \\cdot a_c$', 'Used in compaction zero-air-void line.'],
  ['In-situ density methods', 'Core cutter, Sand replacement, Water displacement', 'Core cutter is best for cohesive soil; sand replacement for gravelly/cohesionless soil.'],
])}
${key('Relative density (Density Index): $I_D = \\frac{e_{\\max} - e}{e_{\\max} - e_{\\min}} \\times 100\\%$. Used for cohesionless soils. Loose: 15–35%, Medium: 35–65%, Dense: 65–85%.')}

<h3 data-sec="Atterberg Limits & Classification">2. Atterberg Limits &amp; IS/USCS Classification</h3>
${C('Fine-grained soils pass through solid, semi-solid, plastic, and liquid states as water content increases. The boundary water contents are Atterberg limits (Liquid limit $w_L$, Plastic limit $w_P$, Shrinkage limit $w_S$).')}
${bento(
  span(4, F('Plasticity Index', '$I_P = w_L - w_P$', 'PI = 0 for sand/non-plastic')),
  span(4, F('Liquidity Index', '$I_L = \\frac{w - w_P}{I_P}$', 'IC + IL = 1')),
  span(4, F('Consistency Index', '$I_C = \\frac{w_L - w}{I_P}$', 'Soft if IC < 0.25')),
  span(4, F('Flow & Toughness', '$I_T = \\frac{I_P}{I_F}$', 'Toughness index')),
  span(4, F('Activity of Clay', '$A = \\frac{I_P}{\\% \\text{ clay } (<2\\,\\mu\\text{m})}$', 'High if A > 1.25')),
  span(4, F('A-Line Equation', '$I_P = 0.73(w_L - 20)$', 'Separates Clay (C) & Silt (M)'))
)}
${MAP('IS / USCS Plasticity Chart (A-Line)', `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plasticity Chart">
  <line x1="80" y1="160" x2="620" y2="160" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="80" y1="160" x2="80" y2="20" stroke="#1e293b" stroke-width="1.6"/>
  <text x="350" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Liquid Limit, wL (%)</text>
  <text x="30" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" transform="rotate(-90 30 90)">Plasticity Index, Ip (%)</text>

  <!-- Vertical dividers at wL = 35 and wL = 50 -->
  <line x1="255" y1="160" x2="255" y2="20" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="330" y1="160" x2="330" y2="20" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="180" y="173" text-anchor="middle" font-size="9.5" fill="#475569">20</text>
  <text x="255" y="173" text-anchor="middle" font-size="9.5" fill="#475569">35</text>
  <text x="330" y="173" text-anchor="middle" font-size="9.5" fill="#475569">50</text>
  <text x="580" y="173" text-anchor="middle" font-size="9.5" fill="#475569">100</text>

  <!-- A-line: starts at wL=20 (x=180, y=160) to wL=100, Ip=58.4 (x=580, y=30) -->
  <line x1="180" y1="160" x2="580" y2="30" stroke="#dc2626" stroke-width="2"/>
  <text x="450" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">A-Line: Ip = 0.73(wL − 20)</text>

  <!-- Regions -->
  <rect x="80" y="138" width="100" height="14" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <text x="130" y="149" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">CL-ML (4–7)</text>
  <text x="215" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">CL</text>
  <text x="292" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">CI</text>
  <text x="430" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">CH</text>
  <text x="215" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">ML / OL</text>
  <text x="292" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">MI / OI</text>
  <text x="460" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">MH / OH</text>
</svg>`, 'IS 1498 splits fine soils into Low (L: wL < 35%), Intermediate (I: 35–50%), and High (H: wL > 50%) compressibility. Above A-line = Clay (C); below = Silt/Organic (M/O).')}
${T(['Grain-Size Parameter', 'Formula', 'Well-Graded Condition (IS 1498)'], [
  ['Uniformity coefficient ($C_u$)', '$D_{60} / D_{10}$', 'Gravel (GW): $C_u > 4$; Sand (SW): $C_u > 6$'],
  ['Coefficient of curvature ($C_c$)', '$D_{30}^2 / (D_{60} \\times D_{10})$', 'Both GW &amp; SW: $1 \\le C_c \\le 3$'],
  ['Gravel / Sand boundary', '4.75 mm sieve', 'Fine-grained soil if &gt;50% passes 75 μm sieve'],
])}

<h3 data-sec="Permeability">3. Permeability (Darcy's Law &amp; Lab Tests)</h3>
${C('For laminar flow through saturated soil, discharge velocity is directly proportional to hydraulic gradient ($i = h/L$). Note: seepage velocity $v_s = v/n$ is always greater than discharge velocity $v$.')}
${bento(
  span(4, F("Darcy's Law", '$q = k \\cdot i \\cdot A$', 'v = k i (laminar flow)')),
  span(4, F('Constant-Head Test', '$k = \\frac{Q \\cdot L}{A \\cdot h \\cdot t}$', 'Coarse-grained soils (sand/gravel)')),
  span(4, F('Falling-Head Test', '$k = \\frac{2.303\\,aL}{A(t_2 - t_1)} \\log_{10}\\frac{h_1}{h_2}$', 'Fine-grained soils (silt/clay)')),
  span(6, F('Kozeny-Carman Factor', '$k \\propto D_{10}^2 \\cdot \\frac{e^3}{1+e} \\cdot \\frac{\\gamma_w}{\\mu}$', 'Directly prop. to γw, inversely prop. to μ')),
  span(6, F("Allen Hazen's Formula", '$k = C \\cdot D_{10}^2$', 'k in cm/s, D10 in cm, C ≈ 100'))
)}
${trap('Permeability ($k$) is <strong>directly proportional to unit weight of water ($\gamma_w$)</strong> and <strong>inversely proportional to dynamic viscosity ($\mu$)</strong>. SSC JE 2024 specifically tested the reversed statement as a trap!')}

<h3 data-sec="Effective Stress & Seepage">4. Effective Stress &amp; Quick Sand Condition</h3>
${C('Terzaghi’s effective stress principle governs strength and compression of saturated soils: total stress is shared between pore water pressure and soil skeleton.')}
${bento(
  span(4, F('Effective Stress', "$\\sigma' = \\sigma - u$", 'Total − pore pressure')),
  span(4, F('Critical Gradient', "$i_c = \\frac{G - 1}{1 + e} = \\frac{\\gamma'}{\\gamma_w}$", '≈ 1.0 for most sands')),
  span(4, F('Seepage Force / vol.', '$j = i \\cdot \\gamma_w$', 'Acts in direction of flow'))
)}
${key('<strong>Quick sand condition</strong> is NOT a type of sand; it is a flow condition in cohesionless soils when upward seepage pressure equals submerged weight ($\sigma\' = 0$, $i = i_c$). For layered soils: $k_{H,\\text{eq}} = \\frac{\\sum k_i H_i}{\\sum H_i}$ (parallel) and $k_{V,\\text{eq}} = \\frac{\\sum H_i}{\\sum (H_i/k_i)}$ (perpendicular). Always $k_H > k_V$.')}

<h3 data-sec="Compaction & Consolidation">5. Compaction &amp; Consolidation</h3>
${VS('Compaction (Proctor Test)', 'Instantaneous expulsion of AIR by mechanical energy (rammer/roller). Applies to unsaturated soils. Increases dry density, shear strength; decreases permeability & compressibility.', 'Consolidation (Terzaghi)', 'Gradual expulsion of WATER under sustained static load over time. Applies to saturated clays. Governs long-term foundation settlement.')}
${bento(
  span(4, F('Zero Air Void Line', '$\\gamma_{d,\\text{zav}} = \\frac{G\\gamma_w}{1 + wG}$', '100% saturation (S = 1)')),
  span(4, F('Compression Index', "$C_c = 0.009(w_L - 10)$", 'Skempton (remoulded: 0.007)')),
  span(4, F('Time Factor', '$T_v = \\frac{C_v \\cdot t}{d^2}$', 'd = H/2 (double), H (single)')),
  span(6, F('Primary Settlement', "$\\Delta H = \\frac{C_c H_0}{1+e_0} \\log_{10}\\frac{\\sigma_0' + \\Delta\\sigma'}{\\sigma_0'}$", 'Normally consolidated clay')),
  span(6, F('Time Factor Approx.', '$T_v = \\frac{\\pi}{4} U^2 \\quad (U \\le 60\\%)$', 'Tv = 0.197 at U = 50%'))
)}
${trap('Coarse-grained well-graded soils attain <strong>higher MDD and lower OMC</strong> than fine-grained soils (clays have high specific surface area and adsorb more water). Increasing compactive effort increases MDD and decreases OMC.')}

<h3 data-sec="Shear Strength">6. Shear Strength (Mohr-Coulomb Theory)</h3>
${C('Soil fails primarily in shear, not tension or direct compression. According to Mohr-Coulomb theory, shear strength along any plane is a linear function of effective normal stress.')}
${MAP('Mohr-Coulomb Failure Envelope', `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mohr-Coulomb Failure Envelope">
  <line x1="90" y1="150" x2="600" y2="150" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="90" y1="150" x2="90" y2="18" stroke="#1e293b" stroke-width="1.6"/>
  <text x="345" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Effective Normal Stress, σ'</text>
  <text x="35" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" transform="rotate(-90 35 84)">Shear Stress, τ</text>

  <!-- Failure envelope: tau = c + sigma'*tan(phi) -->
  <line x1="90" y1="108" x2="540" y2="26" stroke="#be185d" stroke-width="2.2"/>
  <text x="410" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">τf = c' + σ' tan φ'</text>

  <!-- Cohesion intercept -->
  <text x="80" y="112" text-anchor="end" font-size="10.5" font-weight="700" fill="#be185d">c'</text>
  <!-- Horizontal ref for angle phi -->
  <line x1="90" y1="108" x2="210" y2="108" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <path d="M 145 108 A 55 55 0 0 0 142 98" fill="none" stroke="#be185d" stroke-width="1.4"/>
  <text x="155" y="102" font-size="10.5" font-weight="700" fill="#be185d">φ'</text>

  <!-- Mohr circle tangent to envelope -->
  <circle cx="290" cy="150" r="78" fill="#fdf2f8" fill-opacity="0.45" stroke="#1d4ed8" stroke-width="1.8"/>
  <circle cx="290" cy="150" r="2.5" fill="#1d4ed8"/>
  <text x="210" y="144" text-anchor="end" font-size="9.5" fill="#1d4ed8">σ3'</text>
  <text x="372" y="144" text-anchor="start" font-size="9.5" fill="#1d4ed8">σ1'</text>
  <line x1="290" y1="150" x2="276" y2="74" stroke="#1d4ed8" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="260" y="64" text-anchor="end" font-size="9.5" font-weight="600" fill="#1d4ed8">Failure point</text>
  <text x="318" y="128" font-size="9.5" fill="#1d4ed8">θf = 45° + φ'/2</text>
</svg>`, 'At failure, the Mohr circle is tangent to the failure envelope. Principal failure plane angle is 45° + φ/2.')}

${bento(
  span(4, F('Mohr-Coulomb', "$\\tau_f = c' + \\sigma' \\tan\\phi'$", 'Pure sand: c = 0; Pure clay: φ = 0')),
  span(4, F('Failure Plane Angle', '$\\theta_f = 45^\\circ + \\frac{\\phi}{2}$', 'With major principal plane')),
  span(4, F('Unconfined (UCS)', '$c_u = \\frac{q_u}{2}$', 'For saturated clay (σ3 = 0)'))
)}
${T(['Shear Test', 'Drainage / Speed', 'Best For / Key Feature'], [
  ['Direct Shear Test', 'No drainage control', 'Sand/gravel; failure plane is predetermined (horizontal).'],
  ['Triaxial (UU / CU / CD)', 'Full drainage control', 'Most versatile; measures pore pressure; failure plane is free to form.'],
  ['Vane Shear Test', 'Undrained (field/lab)', 'Soft sensitive clays where sampling is difficult.'],
])}

<h3 data-sec="Earth Pressure & Bearing Capacity">7. Rankine Earth Pressure &amp; Terzaghi Bearing Capacity</h3>
${C('Rankine theory assumes a smooth vertical wall back and no wall friction. Terzaghi’s bearing capacity equation gives the ultimate load intensity a shallow foundation can carry without shear failure.')}
${MAP('Rankine Active & Passive Earth Pressure Distribution', `<svg viewBox="0 0 680 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rankine Earth Pressure Diagram">
  <!-- Wall -->
  <rect x="320" y="25" width="24" height="115" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
  <text x="332" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Wall (H)</text>

  <!-- Active triangle (left) -->
  <polygon points="320,25 320,140 205,140" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="250" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">Active: pa = Ka γ H</text>
  <line x1="255" y1="102" x2="314" y2="102" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="248" y="105" text-anchor="end" font-size="9.5" font-weight="700" fill="#1d4ed8">Pa at H/3</text>

  <!-- Passive triangle (right) -->
  <polygon points="344,25 344,140 535,140" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="445" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Passive: pp = Kp γ H</text>
  <line x1="420" y1="102" x2="350" y2="102" stroke="#dc2626" stroke-width="1.6"/>
  <text x="428" y="105" text-anchor="start" font-size="9.5" font-weight="700" fill="#dc2626">Pp at H/3</text>
</svg>`, 'For cohesionless soil (c = 0), lateral pressure is triangular with resultant acting at H/3 from the base. Kp = 1/Ka, always Kp > K0 > Ka.')}

${bento(
  span(4, F('Active Coefficient', '$K_a = \\frac{1 - \\sin\\phi}{1 + \\sin\\phi} = \\tan^2(45^\\circ - \\frac{\\phi}{2})$', 'Wall moves AWAY from soil')),
  span(4, F('Passive Coefficient', '$K_p = \\frac{1 + \\sin\\phi}{1 - \\sin\\phi} = \\tan^2(45^\\circ + \\frac{\\phi}{2})$', 'Wall moves TOWARDS soil')),
  span(4, F('At-Rest Coefficient', '$K_0 = \\frac{\\mu}{1 - \\mu} \\approx 1 - \\sin\\phi$', 'Jaky formula; zero movement')),
  span(6, F('Terzaghi (Strip Footing)', '$q_u = c N_c + q N_q + 0.5\\,\\gamma B N_\\gamma$', 'Square: 1.3cNc + qNq + 0.4γBNγ')),
  span(6, F('Pure Clay (φ = 0)', '$N_c = 5.7, \\; N_q = 1, \\; N_\\gamma = 0$', 'Circle: 1.3cNc + qNq + 0.3γBNγ'))
)}
${key('<strong>Plate load test</strong> is a <strong>field test</strong> (not laboratory!) to determine ultimate bearing capacity and settlement. In <strong>CBR test</strong>, standard loads are <strong>1370 kg at 2.5 mm</strong> and <strong>2055 kg at 5.0 mm</strong> penetration.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Porosity from Bulk Unit Weight (SSC JE 2024)',
  'A sand deposit has bulk unit weight $\\gamma = 19.5\\text{ kN/m}^3$, $\\gamma_s = 25\\text{ kN/m}^3$, and $w = 15\\%$. Find porosity $n$.',
  '$\\gamma_d = \\frac{\\gamma}{1+w} = \\frac{19.5}{1.15} = 16.96\\text{ kN/m}^3$. Now $1 + e = \\frac{\\gamma_s}{\\gamma_d} = \\frac{25}{16.96} = 1.474 \\Rightarrow e = 0.474$. Therefore $n = \\frac{e}{1+e} = \\frac{0.474}{1.474} = \\mathbf{32.2\\%}$.'
)}
${ex('2. Critical Hydraulic Gradient (SSC JE 2024)',
  'A coarse-grained soil has $e = 0.7$ and $G = 2.7$. Calculate critical gradient $i_c$ for quick sand condition.',
  '$i_c = \\frac{G - 1}{1 + e} = \\frac{2.7 - 1}{1 + 0.7} = \\frac{1.7}{1.7} = \\mathbf{1.0}$.'
)}
${ex('3. Optimum Moisture Content from MDD (SSC JE 2024)',
  'A soil with $G = 2.65$ has MDD $= 1.8\\text{ g/cc}$ and $S = 96\\%$ ($\\rho_w = 1\\text{ g/cc}$). Find OMC ($w$).',
  '$e = \\frac{G\\rho_w}{\\rho_d} - 1 = \\frac{2.65}{1.8} - 1 = 0.472$. Using $Se = wG$: $w = \\frac{0.96 \\times 0.472}{2.65} = 0.171 = \\mathbf{17.1\\%}$.'
)}
${ex('4. Active Earth Pressure Coefficient',
  'For a dry cohesionless backfill with $\\phi = 30^\\circ$ and $\\gamma = 18\\text{ kN/m}^3$, find active pressure at depth $H = 4\\text{ m}$.',
  '$K_a = \\frac{1 - \\sin 30^\\circ}{1 + \\sin 30^\\circ} = \\frac{0.5}{1.5} = \\frac{1}{3}$. So $p_a = K_a \\gamma H = \\frac{1}{3} \\times 18 \\times 4 = \\mathbf{24\\text{ kN/m}^2}$ acting at $H/3 = 1.33\\text{ m}$ from base.'
)}
${ex('5. Terzaghi Bearing Capacity (Pure Clay)',
  'Find ultimate bearing capacity of a strip footing of width $B = 2\\text{ m}$ at depth $D_f = 1\\text{ m}$ in pure clay ($c = 40\\text{ kN/m}^2$, $\\phi = 0^\\circ$, $\\gamma = 18\\text{ kN/m}^3$).',
  'For $\\phi = 0^\\circ$: $N_c = 5.7, N_q = 1, N_\\gamma = 0$. Overburden $q = \\gamma D_f = 18 \\times 1 = 18\\text{ kN/m}^2$. Thus $q_u = 40(5.7) + 18(1) + 0 = 228 + 18 = \\mathbf{246\\text{ kN/m}^2}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('SSC JE Soil Mechanics — Final 60-second check', [
  'Memorize $Se = wG$, $n = e/(1+e)$, $\\gamma_d = \\gamma/(1+w)$, and $\\gamma\' = (G-1)\\gamma_w/(1+e)$.',
  'A-line: $I_P = 0.73(w_L - 20)$; $w_L < 35$ (L), $35$–$50$ (I), $>50$ (H).',
  'Permeability: $k \\propto D_{10}^2 \\cdot \\gamma_w / \\mu$; constant-head for sand, falling-head for clay.',
  'Critical gradient $i_c = (G-1)/(1+e) \\approx 1.0$; quick sand is a flow condition, not a soil type.',
  'Compaction expels air; consolidation expels water. Fine soils have higher OMC and lower MDD.',
  'Mohr-Coulomb: $\\tau_f = c\' + \\sigma\'\\tan\\phi\'$; UCS gives $c_u = q_u/2$.',
  'Rankine: $K_a = (1-\\sin\\phi)/(1+\\sin\\phi)$, $K_p = 1/K_a$, resultant at $H/3$ from base.',
  'Terzaghi pure clay ($\\phi=0$): $N_c = 5.7, N_q = 1, N_\\gamma = 0$.',
  'Plate load test is a field test. CBR standard loads: 1370 kg (2.5 mm), 2055 kg (5.0 mm).',
])}
{{CTA}}`
