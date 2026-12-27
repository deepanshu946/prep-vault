import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Civil revision sheet covering precipitation, infiltration indices, unit hydrographs, flood routing, crop water (duty–delta–base period), Kennedy/Lacey canal design, and gravity dams/weirs (Bligh & Khosla).',
  refs: ['K. Subramanya — Engineering Hydrology', 'S. K. Garg — Irrigation Engineering & Hydraulic Structures', 'SSC JE CE PYQs 2017–2024 (266 Qs)'],
  scope: 'Precipitation · Infiltration (Φ/W index) · Runoff & Unit Hydrograph · Flood Routing · Duty, Delta & Base Period · Soil Moisture & Irrigation Methods · Canal Design (Kennedy/Lacey) · Gravity Dams & Weirs (Bligh/Khosla)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '266 MCQs (2017–2024): rainfall-and-runoff (227), canals-and-dams (28), irrigation-methods (10), crop water (1).'],
  ['Focus', 'Duty–Delta–Base period numericals, Thiessen/Isohyetal mean rainfall, Φ vs W index, Kennedy/Lacey formulas, canal alignment, Bligh/Khosla weir design.'],
  ['Traps', 'Units of Δ (m vs cm), Φ-index ≥ W-index always, ridge canal needs no cross-drainage, gravity dam middle-third rule (e ≤ B/6).'],
])}

${MAP('Hydrology & Irrigation Concept Map', `
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map connecting Hydrology and Irrigation Engineering">
  <defs>
    <marker id="hi-map-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="118" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="67" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Precipitation</text>
  <text x="67" y="86" text-anchor="middle" font-size="9.5" fill="#334155">Thiessen · Isohyetal</text>

  <line x1="126" y1="74" x2="152" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#hi-map-arr)"/>

  <rect x="156" y="14" width="120" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="216" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Infiltration</text>
  <text x="216" y="49" text-anchor="middle" font-size="9.5" fill="#334155">Phi &amp; W Index</text>

  <rect x="156" y="88" width="120" height="46" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="216" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Runoff &amp; UH</text>
  <text x="216" y="123" text-anchor="middle" font-size="9.5" fill="#334155">Hydrograph · Routing</text>

  <line x1="216" y1="60" x2="216" y2="85" stroke="#475569" stroke-width="1.2" marker-end="url(#hi-map-arr)"/>
  <line x1="276" y1="111" x2="310" y2="88" stroke="#475569" stroke-width="1.4" marker-end="url(#hi-map-arr)"/>
  <line x1="276" y1="37" x2="310" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#hi-map-arr)"/>

  <rect x="314" y="48" width="122" height="52" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="375" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Crop Water</text>
  <text x="375" y="86" text-anchor="middle" font-size="9.5" fill="#334155">Duty · Delta · Base</text>

  <line x1="436" y1="64" x2="472" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#hi-map-arr)"/>
  <line x1="436" y1="84" x2="472" y2="106" stroke="#475569" stroke-width="1.4" marker-end="url(#hi-map-arr)"/>

  <rect x="476" y="14" width="194" height="48" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="573" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">Canal Design</text>
  <text x="573" y="50" text-anchor="middle" font-size="9.5" fill="#334155">Kennedy · Lacey · Alignment</text>

  <rect x="476" y="86" width="194" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="573" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Dams &amp; Weirs</text>
  <text x="573" y="122" text-anchor="middle" font-size="9.5" fill="#334155">Gravity Dam · Bligh · Khosla</text>
</svg>`, 'End-to-end flow: atmospheric precipitation converts into runoff and soil moisture, driving irrigation demand, canal sizing, and hydraulic storage structures.')}

<h3 data-sec="Precipitation & Areal Rainfall">1. Precipitation &amp; Areal Rainfall</h3>
${C('Mean precipitation over a catchment is computed by three standard methods. For SSC JE, know when each method is best and the exact rain-gauge network adequacy formula.')}
${bento(
  span(4, F('Arithmetic Mean', '$\\bar{P} = \\frac{1}{n}\\sum_{i=1}^{n} P_i$', 'Flat area, uniform gauge distribution')),
  span(4, F('Thiessen Polygon', '$\\bar{P} = \\frac{\\sum A_i P_i}{\\sum A_i}$', 'Weight = polygon area; non-uniform network')),
  span(4, F('Isohyetal Method', '$\\bar{P} = \\frac{\\sum A_i \\left(\\frac{P_i + P_{i+1}}{2}\\right)}{\\sum A_i}$', 'Most accurate; accounts for orography')),
)}
${bento(
  span(6, F('Optimal Rain Gauges', '$N = \\left(\\frac{C_v}{\\varepsilon}\\right)^2$', 'C_v = coeff. of variation (%), ε = allowable error (%)')),
  span(6, F('Normal Ratio (Missing Data)', '$P_x = \\frac{N_x}{m}\\sum_{i=1}^{m}\\frac{P_i}{N_i}$', 'Use when normal annual rainfall differs by > 10%')),
)}
${T(
  ['Rain Gauge Type', 'Category', 'Key SSC Fact'],
  [
    ['Symons gauge', 'Non-recording', 'Standard Indian manual gauge; reads daily depth at 8:30 AM IST.'],
    ['Tipping bucket', 'Recording', 'Best for remote/hilly areas; gives intensity directly.'],
    ['Weighing bucket', 'Recording', 'Records cumulative rainfall &amp; snow (mass curve).'],
    ['Natural syphon (Float)', 'Recording', 'Standard recording gauge in India (IMD).'],
  ]
)}
${key('If a missing-data station has normal annual rainfall within <strong>10%</strong> of surrounding stations, use simple arithmetic mean; otherwise use the <strong>Normal Ratio Method</strong>.')}
${trap('In the rain-gauge adequacy formula, <strong>N</strong> is the <em>total</em> optimal number of gauges. Additional gauges required = <strong>N − existing gauges</strong> (never forget to subtract).')}

<h3 data-sec="Infiltration Indices">2. Infiltration Indices</h3>
${C('Infiltration capacity (<em>f</em>) decreases exponentially with time during a storm until it reaches a constant rate (<em>f<sub>c</sub></em>). SSC JE frequently tests what infiltration capacity depends on and the difference between Φ-index and W-index.')}
${bento(
  span(6, F('Horton’s Equation', '$f_t = f_c + (f_0 - f_c)e^{-kt}$', 'f_0 = initial, f_c = ultimate constant rate')),
  span(6, F('Φ-Index & W-Index', '$\\phi = \\frac{P_e - R}{t_e}, \\quad W = \\frac{P - R - S}{t}$', 'Always: Φ ≥ W (S = initial losses/depression storage)')),
)}
${PTS('Factors affecting infiltration capacity', [
  '<strong>Depends on:</strong> soil texture &amp; structure, initial moisture content, vegetation cover, compaction, surface crusting, temperature (viscosity), and rainfall intensity/duration.',
  '<strong>Does NOT depend on:</strong> latitude/longitude directly or the <em>name</em> of the river basin; in SSC JE PYQs, check for options unrelated to soil surface/moisture.',
  '<strong>Φ-index rule:</strong> only storms with rainfall intensity <em>i &gt; Φ</em> contribute to runoff. Drop any period where <em>i ≤ Φ</em> and recompute <em>Φ</em>.',
])}
${trap('If a storm has an initial dry spell or light drizzle with intensity less than Φ, <strong>W-index includes it</strong> whereas <strong>Φ-index excludes it</strong>. Therefore, Φ-index is always greater than or equal to W-index.')}

<h3 data-sec="Runoff, Unit Hydrograph & Flood Routing">3. Runoff, Unit Hydrograph &amp; Flood Routing</h3>
${C('A <strong>Unit Hydrograph (UH)</strong> is the direct runoff hydrograph (DRH) resulting from <strong>1 cm</strong> of effective rainfall occurring uniformly over a catchment in a specified duration <em>D</em> hours.')}
${MAP('Storm Hydrograph Components', `
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Storm hydrograph showing rising limb, crest, recession limb, peak discharge, baseflow, and time base">
  <defs>
    <marker id="hi-h-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0f172a"/>
    </marker>
    <marker id="hi-h-larr" viewBox="0 0 8 8" refX="1" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M8,1 L1,4 L8,7 Z" fill="#0f172a"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="60" y1="150" x2="640" y2="150" stroke="#0f172a" stroke-width="1.6" marker-end="url(#hi-h-arr)"/>
  <line x1="60" y1="150" x2="60" y2="18" stroke="#0f172a" stroke-width="1.6" marker-end="url(#hi-h-arr)"/>
  <text x="646" y="154" font-size="10.5" font-weight="700" fill="#0f172a">Time (t)</text>
  <text x="16" y="28" font-size="10.5" font-weight="700" fill="#0f172a">Q (m3/s)</text>

  <!-- Baseflow shaded -->
  <path d="M60,132 Q220,130 340,126 T590,128 L590,150 L60,150 Z" fill="#e2e8f0" opacity="0.85"/>
  <!-- Direct runoff shaded -->
  <path d="M120,131 C160,126 195,46 250,36 C305,28 345,100 500,124 L590,128 Q340,126 220,130 Z" fill="#dbeafe" opacity="0.8"/>

  <!-- Hydrograph curve -->
  <path d="M60,132 L120,131 C160,126 195,46 250,36 C305,28 345,100 500,124 L590,128" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
  <!-- Baseflow separation line -->
  <line x1="120" y1="131" x2="500" y2="124" stroke="#475569" stroke-width="1.4" stroke-dasharray="5,4"/>

  <!-- Peak marker -->
  <circle cx="252" cy="36" r="4" fill="#dc2626"/>
  <line x1="252" y1="36" x2="252" y2="150" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="252" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">Peak Discharge (Qp)</text>

  <!-- Labels -->
  <text x="155" y="76" font-size="10" font-weight="600" fill="#1e3a8a">Rising Limb</text>
  <text x="348" y="68" font-size="10" font-weight="600" fill="#1e3a8a">Recession Limb</text>
  <text x="310" y="142" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">Baseflow</text>
  <text x="210" y="110" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1d4ed8">DRH</text>

  <!-- Time base arrow -->
  <line x1="120" y1="168" x2="500" y2="168" stroke="#0f172a" stroke-width="1.2" marker-start="url(#hi-h-larr)" marker-end="url(#hi-h-arr)"/>
  <text x="310" y="180" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">Time Base (TB) of DRH</text>
</svg>`, 'Total hydrograph = Direct Runoff Hydrograph (DRH) + Baseflow. Area under DRH equals total effective rainfall volume over the catchment.')}

${bento(
  span(4, F('Rational Formula', '$Q_p = \\frac{C \\cdot i \\cdot A}{3.6}$', 'Q in m³/s, i in mm/h, A in km²')),
  span(4, F('UH Volume Check', '$V = A \\times 0.01\\text{ m}$', 'Area under UH = 1 cm depth over catchment A')),
  span(4, F('S-Curve Equilibrium', '$Q_e = 2.778\\,\\frac{A}{D}$', 'A in km², D in hours, Q_e in m³/s')),
)}
${bento(
  span(6, F('Continuity (Flood Routing)', '$\\frac{I_1 + I_2}{2}\\Delta t - \\frac{O_1 + O_2}{2}\\Delta t = S_2 - S_1$', 'Basis of reservoir &amp; channel routing')),
  span(6, F('Muskingum Storage', '$S = K\\,[xI + (1 - x)O]$', 'K = travel time; x = weighting factor (0 ≤ x ≤ 0.5)')),
)}
${key('In <strong>reservoir routing</strong> (Modified Puls method), storage depends only on outflow (<em>x = 0</em>). In <strong>channel routing</strong> (Muskingum), storage depends on both inflow and outflow (typically <em>x = 0.2 to 0.3</em>).')}

<h3 data-sec="Crop Water Requirements (Duty, Delta & Base Period)">4. Crop Water Requirements (Duty, Delta &amp; Base Period)</h3>
${C('This is one of the highest-frequency numerical topics in SSC JE Civil. Memorize the single relation linking Duty (<em>D</em>), Delta (<em>Δ</em>), and Base period (<em>B</em>), plus soil moisture constants.')}

${MAP('Duty – Delta – Base Period Relation', `
<svg viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visual link between Duty, Delta, and Base Period">
  <rect x="18" y="18" width="176" height="88" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="106" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Duty (D)</text>
  <text x="106" y="61" text-anchor="middle" font-size="10" fill="#334155">Hectares irrigated by</text>
  <text x="106" y="76" text-anchor="middle" font-size="10" font-weight="600" fill="#1e40af">1 cumec continuous flow</text>
  <text x="106" y="94" text-anchor="middle" font-size="9" fill="#64748b">Unit: ha/cumec</text>

  <text x="220" y="67" text-anchor="middle" font-size="16" font-weight="700" fill="#475569">×</text>

  <rect x="246" y="18" width="188" height="88" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="340" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Delta (Δ)</text>
  <text x="340" y="61" text-anchor="middle" font-size="10" fill="#334155">Total depth of water</text>
  <text x="340" y="76" text-anchor="middle" font-size="10" font-weight="600" fill="#047857">over entire base period</text>
  <text x="340" y="94" text-anchor="middle" font-size="9" fill="#64748b">Δ = 8.64 B / D  (in metres)</text>

  <text x="460" y="67" text-anchor="middle" font-size="16" font-weight="700" fill="#475569">=</text>

  <rect x="486" y="18" width="176" height="88" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="574" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">8.64 × Base (B)</text>
  <text x="574" y="61" text-anchor="middle" font-size="10" fill="#334155">Days from 1st watering</text>
  <text x="574" y="76" text-anchor="middle" font-size="10" font-weight="600" fill="#b45309">to last before harvest</text>
  <text x="574" y="94" text-anchor="middle" font-size="9" fill="#64748b">Unit: days (86400 s/day)</text>
</svg>`, 'Duty × Delta = 8.64 × Base Period (when Δ is in metres). If Δ is in cm, use 864 instead of 8.64.')}

${bento(
  span(4, F('Duty–Delta (m)', '$\\Delta = \\frac{8.64\\,B}{D}$', 'Δ in m, B in days, D in ha/cumec')),
  span(4, F('Duty–Delta (cm)', '$\\Delta = \\frac{864\\,B}{D}$', 'Multiply by 100 for cm')),
  span(4, F('Available Moisture', '$d = \\frac{\\gamma_d}{\\gamma_w}\\,D_{root}\\,(FC - PWP)$', 'Net depth stored in root zone')),
)}
${T(
  ['Term', 'Definition', 'Key SSC Note'],
  [
    ['Field Capacity (FC)', 'Water retained against gravity after free drainage.', 'Upper limit of available soil moisture.'],
    ['Permanent Wilting Point (PWP)', 'Moisture content where plants can no longer extract water.', 'Lower limit; plant wilts permanently.'],
    ['Kor Watering', 'First watering given when crop is a few cm high.', 'Max water requirement; gives Kor depth &amp; Kor period.'],
    ['Leaching', 'Flooding land (~20–30 cm) to dissolve &amp; drain excess salts.', 'Standard reclamation method for saline soil.'],
    ['Overall Pump Efficiency', 'η = (Output Power) / (Input Power) = (γ Q H) / P_in', 'γ = 9.81 kN/m³, Q in m³/s, H in m, P in kW.'],
  ]
)}
${trap('<strong>Duty increases</strong> as you move downstream from headworks → main canal → distributary → field (because conveyance losses decrease). Duty is <strong>minimum at headworks</strong> and <strong>maximum at the field</strong>.')}

<h3 data-sec="Canal Design & Alignment">5. Canal Design &amp; Alignment</h3>
${C('Canals are classified by alignment (which decides cross-drainage cost) and designed by <strong>Kennedy’s</strong> or <strong>Lacey’s</strong> silt theory for unlined alluvial channels.')}
${VS(
  'Kennedy’s Theory (1895)',
  [
    'Assumes silt is kept in suspension by eddies from the <strong>bed only</strong>.',
    'Critical velocity: <strong>V₀ = 0.55 m y<sup>0.64</sup></strong> (m = critical velocity ratio).',
    'Does <strong>not</strong> give bed slope directly; uses Kutter’s / Manning’s equation by trial.',
    'Assumes fixed channel geometry; best for given bed slope.',
  ],
  'Lacey’s Regime Theory (1930)',
  [
    'Assumes silt is supported by eddies from the <strong>entire wetted perimeter</strong>.',
    'Silt factor: <strong>f = 1.76 √d</strong> (d = mean particle size in mm).',
    'Gives direct formulas for <strong>V</strong>, <strong>R</strong>, <strong>P</strong>, and bed slope <strong>S</strong>.',
    '<strong>P = 4.75 √Q</strong>, <strong>V = (Qf²/140)<sup>1/6</sup></strong>, <strong>R = 2.5 V²/f</strong>, <strong>S = f<sup>5/3</sup>/(3340 Q<sup>1/6</sup>)</strong>.',
  ]
)}
${T(
  ['Canal Type (Alignment)', 'Alignment', 'Cross-Drainage Works'],
  [
    ['Ridge / Watershed Canal', 'Along the ridge line (highest elevation).', 'None needed; irrigates both sides by gravity. Most economical.'],
    ['Contour Canal', 'Roughly parallel to contour lines (hilly area).', 'Required (drains cross from higher side). Irrigates only one side.'],
    ['Side-Slope Canal', 'Roughly at right angles to contours.', 'None needed (runs parallel to natural drains).'],
  ]
)}

<h3 data-sec="Gravity Dams & Weirs (Bligh & Khosla)">6. Gravity Dams &amp; Weirs (Bligh &amp; Khosla)</h3>
${C('Gravity dams resist water pressure solely by their self-weight. For permeable foundations beneath weirs/barrages, seepage is checked by <strong>Bligh’s creep theory</strong> and <strong>Khosla’s method of independent variables</strong>.')}

${MAP('Forces Acting on a Gravity Dam', `
<svg viewBox="0 0 680 176" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Free body diagram of forces on a concrete gravity dam">
  <defs>
    <marker id="hi-d-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
    <marker id="hi-d-barr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#1d4ed8"/>
    </marker>
    <marker id="hi-d-garr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
    </marker>
  </defs>
  <!-- Water reservoir -->
  <rect x="65" y="42" width="175" height="96" fill="#bae6fd" opacity="0.7"/>
  <line x1="65" y1="42" x2="240" y2="42" stroke="#0284c7" stroke-width="1.6"/>
  <text x="150" y="34" text-anchor="middle" font-size="10" font-weight="600" fill="#0369a1">Reservoir (H)</text>

  <!-- Ground line -->
  <line x1="40" y1="138" x2="540" y2="138" stroke="#334155" stroke-width="2"/>

  <!-- Dam cross-section -->
  <polygon points="240,138 240,26 278,26 420,138" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
  <text x="315" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Gravity Dam</text>

  <!-- Self weight W -->
  <line x1="305" y1="46" x2="305" y2="122" stroke="#059669" stroke-width="2.2" marker-end="url(#hi-d-garr)"/>
  <text x="314" y="62" font-size="10.5" font-weight="700" fill="#065f46">W (Weight)</text>

  <!-- Hydrostatic pressure P -->
  <polygon points="182,138 240,138 240,42" fill="#60a5fa" opacity="0.35" stroke="#1d4ed8" stroke-width="1"/>
  <line x1="168" y1="106" x2="236" y2="106" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#hi-d-barr)"/>
  <text x="156" y="102" text-anchor="end" font-size="10" font-weight="700" fill="#1e40af">P = 0.5 γw H2</text>
  <text x="156" y="116" text-anchor="end" font-size="9" fill="#334155">acts at H/3 from base</text>

  <!-- Uplift force U -->
  <line x1="330" y1="162" x2="330" y2="140" stroke="#dc2626" stroke-width="2.2" marker-end="url(#hi-d-arr)"/>
  <text x="340" y="162" font-size="10" font-weight="700" fill="#b91c1c">U (Uplift pressure)</text>

  <!-- Base width B -->
  <text x="330" y="133" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">Heel ←  Base B  → Toe</text>

  <!-- Resultant rule box -->
  <rect x="458" y="34" width="206" height="92" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="561" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Stability Checks</text>
  <text x="470" y="72" font-size="9.5" fill="#1e293b">• No tension: e ≤ B / 6</text>
  <text x="470" y="88" font-size="9.5" fill="#1e293b">• Overturning FS: ΣMr / ΣMo ≥ 1.5</text>
  <text x="470" y="104" font-size="9.5" fill="#1e293b">• Sliding FS: μΣV / ΣH ≥ 1.0</text>
  <text x="470" y="119" font-size="9.5" fill="#1e293b">• Crushing: pmax ≤ safe σc</text>
</svg>`, 'For no tension at the heel, the resultant force R must fall within the middle third of the base width B (eccentricity e ≤ B/6).')}

${bento(
  span(6, F('Bligh’s Creep Length', '$L = C \\cdot H = 2d + b$', 'Safe hydraulic gradient = 1/C (C = Bligh coeff.)')),
  span(6, F('Khosla’s Exit Gradient', '$G_E = \\frac{H}{d}\\cdot\\frac{1}{\\pi\\sqrt{\\lambda}}$', 'Must be ≤ safe exit gradient (prevents piping)')),
)}
${key('<strong>Khosla’s theory</strong> is superior to Bligh’s because it accounts for the <em>actual 2D flow-net</em> under the apron and shows that <strong>vertical cut-off (sheet pile)</strong> is more effective than equal horizontal length in reducing exit gradient.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Duty–Delta–Base Period (SSC JE 2024)',
  'Calculate the delta (Δ) for a crop if its duty is <strong>2000 hectares/cumec</strong> on the field and its base period is <strong>100 days</strong>.',
  '$\\Delta = \\frac{8.64 \\times B}{D} = \\frac{8.64 \\times 100}{2000} = 0.432\\text{ m} = \\mathbf{43.2\\text{ cm}}$.'
)}
${ex(
  '2. Optimal Number of Rain Gauges',
  'A catchment has 4 rain gauges with coefficient of variation <em>C<sub>v</sub> = 30%</em>. How many <em>additional</em> gauges are needed for an allowable error of <strong>10%</strong>?',
  'Total optimal gauges $N = (C_v / \\varepsilon)^2 = (30 / 10)^2 = 9$. Additional gauges needed $= 9 - 4 = \\mathbf{5}$.'
)}
${ex(
  '3. Φ-Index from Storm Data',
  'A 4-hour storm produces total rainfall of <strong>10 cm</strong> and direct runoff of <strong>6 cm</strong>. Find the average infiltration index (Φ) assuming uniform intensity.',
  '$\\phi = \\frac{P - R}{t} = \\frac{10 - 6}{4} = \\mathbf{1.0\\text{ cm/hr}}$.'
)}
${ex(
  '4. Lacey’s Wetted Perimeter',
  'Find the regime wetted perimeter of an alluvial canal carrying a discharge of <strong>Q = 64 m³/s</strong> using Lacey’s theory.',
  '$P = 4.75\\sqrt{Q} = 4.75\\sqrt{64} = 4.75 \\times 8 = \\mathbf{38\\text{ m}}$.'
)}
${ex(
  '5. Hydrostatic Force on Gravity Dam',
  'A vertical upstream face gravity dam retains water to a depth of <strong>H = 10 m</strong>. Find the total hydrostatic force per metre length (take γ<sub>w</sub> = 9.81 kN/m³).',
  '$P = \\frac{1}{2}\\gamma_w H^2 = 0.5 \\times 9.81 \\times 10^2 = \\mathbf{490.5\\text{ kN/m}}$, acting at $H/3 = 3.33\\text{ m}$ above the base.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-hall quick check', [
  '<strong>Δ = 8.64 B / D</strong> (metres) or <strong>864 B / D</strong> (cm). Always check the unit in options!',
  '<strong>Duty:</strong> minimum at headworks, maximum at field. Base period &gt; Crop period? No — crop period ≥ base period.',
  '<strong>Infiltration:</strong> Φ-index ≥ W-index always. Only intensities &gt; Φ contribute to runoff.',
  '<strong>Rain gauge adequacy:</strong> N = (C<sub>v</sub>/ε)². Subtract existing gauges if asked for <em>additional</em> gauges.',
  '<strong>Canal alignment:</strong> Ridge canal = no cross-drainage, irrigates both sides. Contour canal = cross-drainage needed, irrigates one side.',
  '<strong>Gravity dam:</strong> Middle-third rule (e ≤ B/6) ensures no tension at the heel.',
  '<strong>Khosla vs Bligh:</strong> Exit gradient check prevents piping failure at the downstream toe of a weir.',
])}
{{CTA}}`
