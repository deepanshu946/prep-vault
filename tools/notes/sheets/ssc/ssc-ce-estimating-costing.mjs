import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE revision sheet for Estimating, Costing & Valuation — covering estimate types, IS 1200 units, earthwork formulas, bar bending schedule, rate analysis, and depreciation/valuation.',
  refs: ['IS 1200 (Parts 1–28): Method of Measurement of Building & Civil Works', 'B.N. Dutta — Estimating and Costing in Civil Engineering', 'SSC JE Civil PYQs 2017–2026'],
  scope: 'quantity-estimation, rate-analysis, specifications, valuation',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '337 tagged MCQs (2017–2024): quantity-estimation (312), valuation (14), rate-analysis (7), specifications (4)'],
  ['Focus', 'IS 1200 measurement units, modular brick count, earthwork formulas, estimate revision triggers, depreciation & sinking fund'],
  ['Traps', 'Revised (>5%) vs supplementary estimate, 500 bricks/m³ without wastage vs 5% extra, prismoidal needs even intervals'],
])}

${MAP('Estimating, Costing & Valuation Concept Map', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" id="ec-map">
  <defs>
    <marker id="ec-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="32" rx="6" fill="#1e293b"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Estimating &amp; Costing</text>

  <line x1="340" y1="42" x2="85" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ec-arr)"/>
  <line x1="340" y1="42" x2="255" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ec-arr)"/>
  <line x1="340" y1="42" x2="425" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ec-arr)"/>
  <line x1="340" y1="42" x2="595" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ec-arr)"/>

  <rect x="15" y="76" width="140" height="60" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="85" y="97" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Estimates &amp; Area</text>
  <text x="85" y="113" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Preliminary, Detailed</text>
  <text x="85" y="126" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Plinth, Carpet, FAR</text>

  <rect x="185" y="76" width="140" height="60" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="255" y="97" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Quantities &amp; Units</text>
  <text x="255" y="113" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">IS 1200, Bricks, Plaster</text>
  <text x="255" y="126" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">BBS &amp; Earthwork</text>

  <rect x="355" y="76" width="140" height="60" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="425" y="97" text-anchor="middle" fill="#713f12" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Rate Analysis</text>
  <text x="425" y="113" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Material, Labour, SOR</text>
  <text x="425" y="126" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">10% Profit, 1.5% Water</text>

  <rect x="525" y="76" width="140" height="60" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="595" y="97" text-anchor="middle" fill="#831843" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Valuation</text>
  <text x="595" y="113" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Depreciation Methods</text>
  <text x="595" y="126" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Sinking Fund, YP</text>
</svg>`, 'Four core pillars tested in SSC JE Civil Estimating, Costing & Valuation.')}

<h3 data-sec="Types of Estimates">1. Types of Estimates</h3>
${C('An estimate is the probable cost of a construction project calculated before execution. SSC JE frequently tests the exact trigger condition for revised and supplementary estimates.')}

<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" id="ec-flow" style="width:100%;max-width:680px;display:block;margin:8px auto;">
  <defs>
    <marker id="ec-farr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="10" y="20" width="135" height="64" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <text x="77" y="42" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Preliminary</text>
  <text x="77" y="57" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="9">Plinth / Cubical / Unit</text>
  <text x="77" y="71" text-anchor="middle" fill="#2563eb" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Admin Approval</text>

  <line x1="145" y1="52" x2="177" y2="52" stroke="#2563eb" stroke-width="1.6" marker-end="url(#ec-farr)"/>

  <rect x="180" y="20" width="145" height="64" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="252" y="42" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Detailed Estimate</text>
  <text x="252" y="57" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9">Most accurate; BOQ</text>
  <text x="252" y="71" text-anchor="middle" fill="#2563eb" font-family="system-ui,sans-serif" font-size="9" font-weight="600">Technical Sanction</text>

  <line x1="325" y1="36" x2="365" y2="26" stroke="#2563eb" stroke-width="1.4" marker-end="url(#ec-farr)"/>
  <line x1="325" y1="68" x2="365" y2="78" stroke="#2563eb" stroke-width="1.4" marker-end="url(#ec-farr)"/>

  <rect x="368" y="4" width="148" height="42" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="442" y="22" text-anchor="middle" fill="#991b1b" font-family="system-ui,sans-serif" font-size="10" font-weight="700">Revised Estimate</text>
  <text x="442" y="36" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="8.8">Cost exceeds &gt; 5%</text>

  <rect x="368" y="58" width="148" height="42" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="442" y="76" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10" font-weight="700">Supplementary</text>
  <text x="442" y="90" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="8.8">Additional work needed</text>

  <line x1="516" y1="52" x2="544" y2="52" stroke="#2563eb" stroke-width="1.4" marker-end="url(#ec-farr)"/>

  <rect x="547" y="20" width="123" height="64" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="608" y="42" text-anchor="middle" fill="#713f12" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">Annual Repair</text>
  <text x="608" y="57" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="9">Maintenance</text>
  <text x="608" y="71" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="9" font-weight="600">1.5%–2% of cap. cost</text>
</svg>

${T(
  ['Type of Estimate', 'Basis / Purpose', 'Key Trigger / Accuracy'],
  [
    ['Preliminary / Approximate', 'Rough cost for administrative approval', 'Plinth area, cube rate, or per-unit rate'],
    ['Plinth Area Estimate', 'Plinth area × plinth area rate of similar building', 'Fast; excludes open courtyards'],
    ['Cube Rate Estimate', 'Volume (Plinth area × height) × cube rate', 'More accurate than plinth area; height = floor to roof top'],
    ['Detailed / Item Rate', 'Exact quantities × SOR rates + 3–5% contingencies + 1.5–2% WC est.', 'Most accurate; required for technical sanction'],
    ['Revised Estimate', 'Fresh detailed estimate when sanctioned cost is exceeded', 'Sanctioned cost exceeds by > 5% or expenditure exceeds > 10%'],
    ['Supplementary Estimate', 'Additional work found necessary during execution', 'Prepared in addition to original estimate'],
    ['Revised + Supplementary', 'Both cost overrun and extra/modified scope occur', 'Combined single estimate'],
    ['Annual Repair / Maintenance', 'Regular upkeep (whitewashing, minor repairs, painting)', 'Usually 1.5% to 2% of capital cost of building'],
  ]
)}

${key('<strong>Contingencies:</strong> 3% to 5% of total estimated cost for unforeseen items. <strong>Work-charged establishment:</strong> 1.5% to 2% of estimated cost for temporary supervisory staff.')}

<h3 data-sec="Plinth, Carpet & FAR Area">2. Plinth, Carpet &amp; FAR Area</h3>
${C('Standard building area definitions are frequently confused in MCQs. Know exactly what is included and excluded.')}

${bento(
  span(6, F('Floor Area Ratio (FAR)', '$\\text{FAR} = \\frac{\\text{Total Covered Area (All Floors)}}{\\text{Plot Area}}$', 'Dimensionless ratio; higher FAR = denser development')),
  span(6, F('Carpet Area (IS 3861)', '$\\text{Carpet} = \\text{Floor Area} - \\text{Wall Area}$', 'Usually 50%–65% of plinth area (usable space)'))
)}

${T(
  ['Area Term', 'Included', 'Excluded'],
  [
    ['Plinth Area', 'External wall thickness, internal rooms, covered veranda, stairs', 'Open courtyard, uncovered balcony, cantilever projections, cornice'],
    ['Carpet Area', 'Actual usable floor area inside rooms (bedroom, hall, kitchen)', 'Walls, veranda, corridors, bathrooms, staircase, lift shaft'],
    ['Floor Area', 'Usable area + veranda/corridor/passages (all internal floor space)', 'Area occupied by external & internal walls'],
    ['Circulation Area', 'Vertical (stairs, lifts) + Horizontal (corridors, passages, veranda)', '10%–15% of plinth area (horizontal); 4%–5% (vertical)'],
  ]
)}

<h3 data-sec="Measurement Units (IS 1200)">3. Measurement Units &amp; Accuracy (IS 1200)</h3>
${C('IS 1200 governs the method of measurement for all civil works. Every SSC JE paper asks 2–4 direct MCQs on units and precision.')}

${T(
  ['Item of Work', 'Unit', 'Deduction / Precision Rule'],
  [
    ['Earthwork in excavation, concrete (PCC/RCC), brickwork (>10 cm thick)', '$\\text{m}^3$', 'Length/breadth to 0.01 m; volume to 0.01 $\\text{m}^3$'],
    ['Surface dressing, turfing, plastering, painting, damp-proof course (DPC)', '$\\text{m}^2$', 'No deduction for openings $\\le 0.5\\,\\text{m}^2$ in plastering'],
    ['Half-brick wall (10 cm thick), partition wall, honey-comb brickwork', '$\\text{m}^2$', 'Measured in square metres, not cubic metres'],
    ['Woodwork in doors/windows (frames vs shutters)', '$\\text{m}^3$ / $\\text{m}^2$', 'Frames/chowkats in $\\text{m}^3$; shutters & glazing in $\\text{m}^2$'],
    ['Steel reinforcement (RCC bars), structural steel, binding wire', 'quintal / kg', 'Weight to nearest 1 kg (0.01 quintal); 1 q = 100 kg'],
    ['Skirting, cornice, expansion joints, fencing, pipes, electrical wiring', 'm (RM)', 'Linear metre to nearest 0.01 m'],
    ['Formwork / shuttering & centering', '$\\text{m}^2$', 'Measured as contact surface area only'],
    ['Well sinking, pile driving, drilling bore holes', 'm (depth)', 'Measured per linear metre of depth'],
  ]
)}

${bento(
  span(4, F('Modular Brick (with mortar)', '$20 \\times 10 \\times 10\\text{ cm}$', 'Nominal size: 500 bricks / m³')),
  span(4, F('Bricks per m³ (no wastage)', '$\\frac{1}{0.20 \\times 0.10 \\times 0.10} = 500$', 'Standard brick size: 19 × 9 × 9 cm')),
  span(4, F('Unit Weight of Steel', '$w = \\frac{d^2}{162}\\text{ kg/m}$', 'd = bar diameter in mm'))
)}

${trap('<strong>Opening Deductions (Plastering):</strong> Area $\\le 0.5\\,\\text{m}^2$ → no deduction. $0.5$ to $3\\,\\text{m}^2$ → deduct ONE face only. $> 3\\,\\text{m}^2$ → deduct BOTH faces (add jambs/soffits/sills).')}

<h3 data-sec="Bar Bending Schedule & Quantities">4. Bar Bending Schedule (BBS) &amp; Dry Volume</h3>
${C('Quick thumb rules for cutting length of reinforcement bars and dry volume conversion factors used in concrete/mortar estimating.')}

${bento(
  span(6, F('Crank / Bent-up Bar (45°)', '$L = \\text{Clear span} + 2L_d + 0.42d$', 'For 30° crank add 0.27d; where d = crank depth')),
  span(6, F('Hook Length Allowance', '180°: $+9d$ | 90°: $+2d$', 'Both ends of 180° hook = $+18d$ total'))
)}

${T(
  ['Material / Mix', 'Dry Volume Factor', 'Key Rule / Thumb Value'],
  [
    ['Cement Concrete (PCC / RCC)', '1.54 × Wet Volume', '1 bag cement = 50 kg = 0.035 $\\text{m}^3$ (35 L)'],
    ['Brick Masonry Mortar', '1.33 × Wet Mortar Volume', 'Mortar ≈ 25%–30% of total brickwork volume'],
    ['Plastering (12 mm / 15 mm thick)', '1.30 to 1.35 × Wet Volume', 'Add ~20% extra for uneven joints & wastage'],
    ['Brickwork Wastage', 'Add 5% extra bricks', '500 × 1.05 = 525 bricks per m³'],
  ]
)}

<h3 data-sec="Earthwork Calculations">5. Earthwork Calculations</h3>
${C('For road/canal embankments and cuttings of length $D$ between consecutive cross-sections with areas $A_0, A_1, \\dots, A_n$, three standard formulas are used.')}

<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" id="ec-earth" style="width:100%;max-width:680px;display:block;margin:8px auto;">
  <!-- Back face (A2) -->
  <polygon points="360,22 500,22 545,86 315,86" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,3"/>
  <!-- Mid section (Am) -->
  <polygon points="240,36 390,36 440,98 190,98" fill="#fef9c3" fill-opacity="0.7" stroke="#ca8a04" stroke-width="1.6"/>
  <!-- Front face (A1) -->
  <polygon points="120,50 280,50 335,110 65,110" fill="#bfdbfe" fill-opacity="0.8" stroke="#1d4ed8" stroke-width="1.8"/>
  <!-- Connecting edges -->
  <line x1="120" y1="50" x2="360" y2="22" stroke="#1e293b" stroke-width="1.2"/>
  <line x1="280" y1="50" x2="500" y2="22" stroke="#1e293b" stroke-width="1.2"/>
  <line x1="65" y1="110" x2="315" y2="86" stroke="#1e293b" stroke-width="1.2"/>
  <line x1="335" y1="110" x2="545" y2="86" stroke="#1e293b" stroke-width="1.2"/>
  <!-- Labels -->
  <text x="200" y="84" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="12" font-weight="700">A1 (d1)</text>
  <text x="315" y="70" text-anchor="middle" fill="#854d0e" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Am (dm)</text>
  <text x="430" y="56" text-anchor="middle" fill="#1d4ed8" font-family="system-ui,sans-serif" font-size="12" font-weight="700">A2 (d2)</text>
  <!-- Length bracket -->
  <line x1="335" y1="118" x2="545" y2="94" stroke="#dc2626" stroke-width="1.5"/>
  <text x="460" y="118" text-anchor="middle" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Interval L = 2D</text>
  <!-- Side note -->
  <text x="580" y="54" fill="#334155" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Side slope</text>
  <text x="580" y="68" fill="#334155" font-family="system-ui,sans-serif" font-size="10">s : 1 (H : V)</text>
</svg>

${bento(
  span(4, F('Mid-Section Formula', '$V = (B d_m + s d_m^2) \\times L$', '$d_m = (d_1 + d_2)/2$')),
  span(4, F('Trapezoidal (Average End Area)', '$V = \\frac{D}{2}[A_0 + A_n + 2(A_1 + \\dots)]$', 'Works for odd or even intervals')),
  span(4, F('Prismoidal (Simpson’s Rule)', '$V = \\frac{D}{3}[A_0 + A_n + 4\\sum A_{\\text{odd}} + 2\\sum A_{\\text{even}}]$', 'Requires even number of intervals'))
)}

${key('<strong>Prismoidal Correction:</strong> Trapezoidal formula slightly <em>overestimates</em> the volume. $\\text{Prismoidal Correction } C_p = \\frac{D}{6} s (d_1 - d_2)^2$ (always subtracted from trapezoidal volume).')}

<h3 data-sec="Rate Analysis & Specifications">6. Rate Analysis &amp; Specifications</h3>
${C('<strong>Schedule of Rates (SOR)</strong> is a published list of standard rates for civil engineering items (materials + labour + T&P) maintained by CPWD/State PWDs to prepare estimates and evaluate tenders.')}

${T(
  ['Component of Rate Analysis', 'Standard Percentage / Value', 'Notes'],
  [
    ['Materials (at site)', 'Actual cost incl. carriage/lead', 'Standard free lead = 30 m, lift = 1.5 m'],
    ['Labour Charges', 'Based on daily task work (out-turn)', 'e.g., Mason bricklaying: 1.25 m³/day'],
    ['Water Charges', '1.5% of total cost of materials + labour', 'Added before contractor profit'],
    ['Contractor’s Profit & Overheads', '10% (standard) to 15%', 'Calculated on (Material + Labour + Water)'],
    ['Tools & Plants (T&P)', '1% to 2% (lump sum)', 'For ordinary building works'],
  ]
)}

<h3 data-sec="Valuation & Depreciation">7. Valuation, Depreciation &amp; Sinking Fund</h3>
${C('Valuation determines the fair market value of a property based on its present condition, remaining useful life, and net annual income (Gross Rent − Outgoings).')}

<svg viewBox="0 0 680 142" xmlns="http://www.w3.org/2000/svg" id="ec-dep" style="width:100%;max-width:680px;display:block;margin:8px auto;">
  <!-- Axes -->
  <line x1="70" y1="115" x2="540" y2="115" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="70" y1="115" x2="70" y2="15" stroke="#0f172a" stroke-width="1.6"/>
  <!-- Scrap value dashed line -->
  <line x1="70" y1="92" x2="500" y2="92" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5,4"/>
  <text x="64" y="96" text-anchor="end" fill="#475569" font-family="system-ui,sans-serif" font-size="10" font-weight="600">S (Scrap)</text>
  <text x="64" y="28" text-anchor="end" fill="#0f172a" font-family="system-ui,sans-serif" font-size="10" font-weight="600">C (Cost)</text>
  <!-- Straight line method -->
  <line x1="70" y1="24" x2="480" y2="92" stroke="#2563eb" stroke-width="2.2"/>
  <!-- Constant percentage / WDV curve -->
  <path d="M 70 24 Q 180 78 480 92" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <!-- Sinking fund curve -->
  <path d="M 70 24 Q 360 32 480 92" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <!-- Life marker -->
  <line x1="480" y1="92" x2="480" y2="115" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="480" y="130" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="10" font-weight="600">n (Life in yrs)</text>
  <text x="275" y="132" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="10">Time (years)</text>
  <!-- Legend -->
  <line x1="515" y1="30" x2="540" y2="30" stroke="#16a34a" stroke-width="2.2"/>
  <text x="546" y="34" fill="#166534" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Sinking Fund</text>
  <line x1="515" y1="50" x2="540" y2="50" stroke="#2563eb" stroke-width="2.2"/>
  <text x="546" y="54" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Straight Line</text>
  <line x1="515" y1="70" x2="540" y2="70" stroke="#dc2626" stroke-width="2.2"/>
  <text x="546" y="74" fill="#991b1b" font-family="system-ui,sans-serif" font-size="10" font-weight="600">Constant %</text>
</svg>

${bento(
  span(4, F('Straight Line Depreciation', '$D = \\frac{C - S}{n}$', 'Constant annual depreciation')),
  span(4, F('Constant Percentage (WDV)', '$p = 1 - \\left(\\frac{S}{C}\\right)^{1/n}$', 'C = original cost, S = scrap value')),
  span(4, F('Annual Sinking Fund (I)', '$I = \\frac{S \\cdot i}{(1 + i)^n - 1}$', 'i = interest rate (decimal)'))
)}

${bento(
  span(6, F('Year’s Purchase (YP)', '$\\text{YP} = \\frac{100}{r} = \\frac{1}{i}$', 'For perpetuity; Capitalized Value = Net Rent × YP')),
  span(6, F('YP with Sinking Fund', '$\\text{YP} = \\frac{1}{i + I_c}$', '$I_c = \\frac{i_s}{(1 + i_s)^n - 1}$ (sinking fund factor)'))
)}

${VS(
  'Scrap Value',
  'Value of dismantled materials after useful life ends (typically ~10% of construction cost).',
  'Salvage Value',
  'Value of property/machine at end of useful life WITHOUT dismantling.'
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Modular Bricks with Wastage [SSC JE 2024 PYQ]',
  'Calculate the number of standard modular bricks ($19 \\times 9 \\times 9\\text{ cm}$) required for $5\\,\\text{m}^3$ of masonry work (consider 5% breakage wastage).',
  'Nominal size with mortar = $0.20 \\times 0.10 \\times 0.10 = 0.002\\,\\text{m}^3$.<br/>Bricks per $\\text{m}^3$ = $1 / 0.002 = 500$.<br/>For $5\\,\\text{m}^3$ = $5 \\times 500 = 2500$.<br/>With 5% wastage = $2500 \\times 1.05 = \\mathbf{2625\\text{ bricks}}$.'
)}

${ex(
  '2. Earthwork by Trapezoidal Formula [SSC JE 2024 PYQ]',
  'Find earthwork volume for a road with interval $D = 30\\,\\text{m}$ and areas $A_0 = 5.5$, $A_1 = 11.5$, $A_2 = 17$, $A_3 = 24\\,\\text{m}^2$.',
  '$$V = \\frac{D}{2}[A_0 + A_3 + 2(A_1 + A_2)] = \\frac{30}{2}[5.5 + 24 + 2(11.5 + 17)]$$<br/>$$V = 15[29.5 + 57] = 15 \\times 86.5 = \\mathbf{1297.5\\,\\text{m}^3}$$'
)}

${ex(
  '3. Plastering Area Both Faces [SSC JE 2024 PYQ]',
  'Estimate plastering required for both faces of a wall $5\\,\\text{m}$ long, $4\\,\\text{m}$ high, and $30\\,\\text{cm}$ thick (ignore thickness faces).',
  'Area of one face = $5 \\times 4 = 20\\,\\text{m}^2$.<br/>Both faces = $2 \\times 20 = \\mathbf{40\\,\\text{m}^2}$. (Wall thickness is ignored as stated.)'
)}

${ex(
  '4. Constant Percentage Depreciation [SSC JE 2024 PYQ]',
  'Original cost $C = \\text{₹}15,00,000$, scrap value $S = \\text{₹}65,000$, life $n = 12$ years. Find annual rate of depreciation $p$.',
  '$$p = 1 - \\left(\\frac{S}{C}\\right)^{1/n} = 1 - \\left(\\frac{65000}{1500000}\\right)^{1/12} = 1 - (0.0433)^{0.0833}$$<br/>$$p = 1 - 0.7698 = 0.2302 \\approx \\mathbf{23.0\\%}$$'
)}

${ex(
  '5. Revised Estimate Trigger [SSC JE 2024 PYQ]',
  'A road project’s original sanctioned estimate is likely to be exceeded by more than 30% due to raw material price rise. Which estimate is prepared?',
  'Whenever the sanctioned estimate is likely to be exceeded by <strong>more than 5%</strong> (here 30%), a <strong>Revised Estimate</strong> must be prepared.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-hall quick checks', [
  'Revised estimate trigger: > 5% over sanctioned estimate (or > 10% excess expenditure).',
  'Modular brick: 19 × 9 × 9 cm actual; 20 × 10 × 10 cm nominal → 500 bricks/m³ (525 with 5% wastage).',
  'Dry volume factors: Concrete = 1.54, Brick mortar = 1.33, Plastering ≈ 1.30–1.35.',
  'Steel unit weight: $d^2/162$ kg/m; measured in kg or quintals (1 q = 100 kg).',
  'Plastering openings: ≤ 0.5 m² no deduction; 0.5–3 m² one face; > 3 m² both faces.',
  'Trapezoidal works for any number of intervals; Prismoidal requires EVEN number of intervals.',
  'Sinking fund: $I = S \\cdot i / [(1+i)^n - 1]$; Straight line: $D = (C-S)/n$; Constant %: $1 - (S/C)^{1/n}$.',
])}
{{CTA}}`
