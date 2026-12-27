import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Civil Environmental revision: water demand, IS 10500:2012 limits, treatment train, sewerage & BOD kinetics, air/noise pollution, and solid waste.',
  refs: ['IS 10500:2012 (Drinking Water)', 'IS 1172:1993 & IS 4954:1968', 'CPHEEO Manuals', 'SSC JE PYQs 2017–2024'],
  scope: 'Water demand & population forecasting, water quality & IS 10500 limits, water treatment units, sewerage & BOD kinetics, air & noise pollution, solid waste management',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '228 tagged MCQs (2017–2024); ~87% from water quality, IS 10500 limits, and treatment units'],
  ['Focus', 'IS 10500:2012 tables, hardness types, slow vs rapid sand filter, BOD kinetics, primary vs secondary air pollutants'],
  ['Traps', 'Acceptable vs permissible limits, temporary vs permanent hardness, primary vs secondary pollutants (O3, PAN), dB scale'],
])}
${MAP('Environmental Engineering Concept Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="env-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="8" width="190" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="28" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Environmental Engineering</text>
  <line x1="340" y1="40" x2="340" y2="58" stroke="#475569" stroke-width="1.5"/>
  <line x1="70" y1="58" x2="610" y2="58" stroke="#475569" stroke-width="1.5"/>
  <line x1="70" y1="58" x2="70" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#env-arr)"/>
  <line x1="205" y1="58" x2="205" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#env-arr)"/>
  <line x1="340" y1="58" x2="340" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#env-arr)"/>
  <line x1="475" y1="58" x2="475" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#env-arr)"/>
  <line x1="610" y1="58" x2="610" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#env-arr)"/>
  <rect x="10" y="76" width="120" height="62" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="70" y="96" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Water Supply</text>
  <text x="70" y="112" text-anchor="middle" fill="#334155" font-size="9">Demand, Forecast</text>
  <text x="70" y="126" text-anchor="middle" fill="#334155" font-size="9">IS 10500:2012</text>
  <rect x="145" y="76" width="120" height="62" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="205" y="96" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Water Treatment</text>
  <text x="205" y="112" text-anchor="middle" fill="#334155" font-size="9">Coag, Sed, Filter</text>
  <text x="205" y="126" text-anchor="middle" fill="#334155" font-size="9">Chlorination</text>
  <rect x="280" y="76" width="120" height="62" rx="6" fill="#fefce8" stroke="#eab308" stroke-width="1.2"/>
  <text x="340" y="96" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="700">Wastewater</text>
  <text x="340" y="112" text-anchor="middle" fill="#334155" font-size="9">Sewers, BOD, COD</text>
  <text x="340" y="126" text-anchor="middle" fill="#334155" font-size="9">ASP, TF, Septic</text>
  <rect x="415" y="76" width="120" height="62" rx="6" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.2"/>
  <text x="475" y="96" text-anchor="middle" fill="#831843" font-size="10.5" font-weight="700">Air and Noise</text>
  <text x="475" y="112" text-anchor="middle" fill="#334155" font-size="9">1° vs 2° Pollutants</text>
  <text x="475" y="126" text-anchor="middle" fill="#334155" font-size="9">IS 4954:1968 dB</text>
  <rect x="550" y="76" width="120" height="62" rx="6" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.2"/>
  <text x="610" y="96" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="700">Solid Waste</text>
  <text x="610" y="112" text-anchor="middle" fill="#334155" font-size="9">3R, Collection</text>
  <text x="610" y="126" text-anchor="middle" fill="#334155" font-size="9">Compost, Landfill</text>
</svg>`, 'High-level syllabus breakdown weighted toward water quality, IS 10500:2012, and treatment processes.')}

<h3 data-sec="Water Demand & Population Forecasting">1. Water Demand &amp; Population Forecasting</h3>
${C('Per capita water demand (<strong>IS 1172:1993</strong>) for domestic use is <strong>135 L/day</strong> (LIG/without full flushing) and <strong>200 L/day</strong> (HIG/with full flushing). Total design demand adds industrial, institutional, commercial, fire, and losses/thefts.')}
${bento(
  span(6, F('Arithmetic Increase (Old City)', '$P_n = P_0 + n \\bar{x}$', 'Constant rate of increase; used for saturated cities')),
  span(6, F('Geometric Increase (Young City)', '$P_n = P_0 (1 + r/100)^n$', 'Constant % growth; used for rapidly growing cities')),
  span(6, F('Incremental Increase', '$P_n = P_0 + n\\bar{x} + \\frac{n(n+1)}{2}\\bar{y}$', 'Intermediate between arithmetic & geometric')),
  span(6, F('Kuichling Fire Demand (L/min)', '$Q = 3182\\sqrt{P}$', 'P in thousands; Freeman: $1136(P/10 + 10)$')),
)}
${T(
  ['Variation / Factor', 'Peak Multiplier', 'Design Basis'],
  [
    ['Maximum Daily Demand (MDD)', '$1.8 \\times \\text{ADD}$', 'Filters, pumps, rising mains, service reservoirs'],
    ['Maximum Hourly Demand (MHD)', '$1.5 \\times \\text{MDD} = 2.7 \\times \\text{ADD}$', 'Distribution system pipes (with fire: MDD + fire or MHD, whichever is higher)'],
    ['Goodrich Formula (Peak factor)', '$p = 180\\,t^{-0.10}$', 't in days (t = 1 d → 180% i.e. 1.8)'],
    ['Coincident Draft', '$\\text{MDD} + \\text{Fire Demand}$', 'Compared with MHD for distribution design'],
  ]
)}
${key('For population forecasting, <strong>Arithmetic &lt; Incremental &lt; Geometric</strong> for growing cities. Always convert P to <strong>thousands</strong> in Kuichling ($3182\\sqrt{P}$) and Freeman formulas.')}

<h3 data-sec="Water Quality & IS 10500:2012">2. Water Quality Parameters &amp; IS 10500:2012</h3>
${C('SSC JE repeatedly asks exact <strong>IS 10500:2012</strong> acceptable limits (and cause-for-rejection limits where no alternate source exists), plus chemical species causing hardness and diseases.')}
${T(
  ['Parameter', 'Acceptable Limit', 'Permissible (No Alt Source)', 'Exam Note / Effect'],
  [
    ['pH', '6.5 – 8.5', 'No relaxation', 'Corrosion (&lt;6.5) or scaling (&gt;8.5)'],
    ['Turbidity (NTU)', '1', '5', 'Measured by Nephelometer (NTU) / Jackson (JTU)'],
    ['Total Hardness (as CaCO3)', '200 mg/L', '600 mg/L', 'Ca²⁺ & Mg²⁺ salts'],
    ['TDS', '500 mg/L', '2000 mg/L', 'Palatability & GI irritation'],
    ['Chloride (Cl⁻)', '250 mg/L', '1000 mg/L', 'Salty taste; corrosion'],
    ['Fluoride (F⁻)', '1.0 mg/L', '1.5 mg/L', '&lt;1: dental caries; &gt;1.5: mottling; &gt;5: skeletal fluorosis'],
    ['Nitrate (NO3⁻)', '45 mg/L', 'No relaxation', 'Blue baby disease (Methemoglobinemia)'],
    ['Calcium (Ca)', '75 mg/L', '200 mg/L', 'Frequently matched in SSC JE'],
    ['Free Residual Chlorine', '0.2 mg/L', '1.0 mg/L', 'Min at consumer tap (0.5 mg/L during viral outbreaks)'],
    ['Lead (Pb)', '0.01 mg/L', 'No relaxation', 'Toxic; neurotoxin (asked in 2024)'],
    ['Iron (Fe)', '0.3 mg/L', 'No relaxation', 'Stains clothes & red water'],
    ['Sulphate (SO4²⁻)', '200 mg/L', '400 mg/L', 'Laxative effect if &gt;250 mg/L'],
  ]
)}
${bento(
  span(6, DEF('Temporary (Carbonate) Hardness', 'Caused by <strong>bicarbonates &amp; carbonates</strong> of Ca and Mg. Removed simply by <strong>boiling</strong> or adding lime (Clark\'s process).')),
  span(6, DEF('Permanent (Non-Carbonate) Hardness', 'Caused by <strong>chlorides, sulphates &amp; nitrates</strong> of Ca and Mg. Removed by <strong>zeolite (base exchange)</strong> or lime-soda process.')),
)}
${trap('Do not confuse <strong>Acceptable Limit</strong> with <strong>Permissible Limit</strong> in IS 10500:2012. Lead is <strong>0.01 mg/L</strong> (no relaxation), Nitrate is <strong>45 mg/L</strong> (no relaxation), Fluoride acceptable is <strong>1.0 mg/L</strong> (permissible 1.5 mg/L).')}

<h3 data-sec="Water Treatment Units">3. Water Treatment Train &amp; Unit Operations</h3>
${MAP('Conventional Surface Water Treatment Flow', `<svg viewBox="0 0 680 105" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="env-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="6" y="28" width="76" height="44" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="44" y="48" text-anchor="middle" fill="#0c4a6e" font-size="9.5" font-weight="700">Intake &amp;</text>
  <text x="44" y="61" text-anchor="middle" fill="#0c4a6e" font-size="9.5" font-weight="700">Screening</text>
  <line x1="82" y1="50" x2="100" y2="50" stroke="#334155" stroke-width="1.4" marker-end="url(#env-arr2)"/>
  <rect x="102" y="28" width="74" height="44" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="139" y="54" text-anchor="middle" fill="#0c4a6e" font-size="9.5" font-weight="700">Aeration</text>
  <line x1="176" y1="50" x2="194" y2="50" stroke="#334155" stroke-width="1.4" marker-end="url(#env-arr2)"/>
  <rect x="196" y="28" width="90" height="44" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="241" y="48" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">Coagulation</text>
  <text x="241" y="61" text-anchor="middle" fill="#334155" font-size="8">Alum + Flash Mix</text>
  <line x1="286" y1="50" x2="304" y2="50" stroke="#334155" stroke-width="1.4" marker-end="url(#env-arr2)"/>
  <rect x="306" y="28" width="88" height="44" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="350" y="48" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">Flocculation</text>
  <text x="350" y="61" text-anchor="middle" fill="#334155" font-size="8">Slow Mix (30 min)</text>
  <line x1="394" y1="50" x2="412" y2="50" stroke="#334155" stroke-width="1.4" marker-end="url(#env-arr2)"/>
  <rect x="414" y="28" width="86" height="44" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="457" y="48" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700">Sedimentation</text>
  <text x="457" y="61" text-anchor="middle" fill="#334155" font-size="8">2–4 hr (Type II)</text>
  <line x1="500" y1="50" x2="518" y2="50" stroke="#334155" stroke-width="1.4" marker-end="url(#env-arr2)"/>
  <rect x="520" y="28" width="72" height="44" rx="5" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="556" y="48" text-anchor="middle" fill="#713f12" font-size="9.5" font-weight="700">Filtration</text>
  <text x="556" y="61" text-anchor="middle" fill="#334155" font-size="8">RSF / SSF</text>
  <line x1="592" y1="50" x2="610" y2="50" stroke="#334155" stroke-width="1.4" marker-end="url(#env-arr2)"/>
  <rect x="612" y="28" width="62" height="44" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="643" y="48" text-anchor="middle" fill="#7f1d1d" font-size="9" font-weight="700">Chlorine</text>
  <text x="643" y="61" text-anchor="middle" fill="#334155" font-size="8">Disinfect</text>
  <text x="340" y="92" text-anchor="middle" fill="#475569" font-size="9">Aeration removes Fe, Mn, H2S and CO2; Alum works best at pH 6.5–8.5 (optimum ~7.2)</text>
</svg>`, 'Standard sequence for turbid surface water; groundwater may need only aeration + disinfection.')}
${MAP('Rectangular Sedimentation Tank & Settling Zone', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="env-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="60" y="20" width="560" height="72" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
  <line x1="120" y1="20" x2="120" y2="92" stroke="#0284c7" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="560" y1="20" x2="560" y2="92" stroke="#0284c7" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="120" y1="74" x2="560" y2="74" stroke="#92400e" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="20" y1="42" x2="108" y2="42" stroke="#0369a1" stroke-width="2" marker-end="url(#env-arr3)"/>
  <text x="38" y="34" fill="#0c4a6e" font-size="9" font-weight="700">Inlet Q</text>
  <line x1="572" y1="42" x2="660" y2="42" stroke="#0369a1" stroke-width="2" marker-end="url(#env-arr3)"/>
  <text x="615" y="34" fill="#0c4a6e" font-size="9" font-weight="700">Outlet</text>
  <line x1="120" y1="22" x2="555" y2="73" stroke="#dc2626" stroke-width="1.8" marker-end="url(#env-arr3)"/>
  <text x="340" y="42" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="700">Critical trajectory (vs = Q / BL)</text>
  <text x="340" y="64" text-anchor="middle" fill="#0c4a6e" font-size="9">Settling Zone (L x B x H)</text>
  <text x="340" y="86" text-anchor="middle" fill="#78350f" font-size="8.5" font-weight="700">Sludge Zone</text>
  <text x="90" y="108" text-anchor="middle" fill="#475569" font-size="8.5">Inlet zone</text>
  <text x="590" y="108" text-anchor="middle" fill="#475569" font-size="8.5">Outlet zone</text>
  <text x="340" y="108" text-anchor="middle" fill="#334155" font-size="9">100% removal if particle settling velocity v &gt;= overflow rate SOR</text>
</svg>`, 'Removal efficiency depends on surface overflow rate (SOR = Q/BL), independent of tank depth for Type I settling.')}
${bento(
  span(6, F('Surface Overflow Rate (SOR)', '$v_s = \\frac{Q}{B \\cdot L}$', 'Units: m³/m²/d; also equals $H / t_d$')),
  span(6, F('Stokes\' Law (Laminar)', '$v_s = \\frac{g (G - 1) d^2}{18 \\nu}$', 'Valid for discrete particles ($Re < 1$)')),
)}
${VS(
  'Slow Sand Filter (SSF)',
  ['Rate: <strong>100–200 L/hr/m²</strong>', 'Effective size $D_{10}$: <strong>0.2–0.3 mm</strong>', 'Uniformity coeff $C_u$: <strong>3–5</strong>', 'Cleaning: <strong>Scraping</strong> top 1.5–3 cm', 'Bacterial removal: <strong>98–99%</strong> (Schmutzdecke)', 'No coagulation needed; large land area'],
  'Rapid Sand Filter (RSF)',
  ['Rate: <strong>3000–6000 L/hr/m²</strong> (~30× SSF)', 'Effective size $D_{10}$: <strong>0.35–0.55 mm</strong>', 'Uniformity coeff $C_u$: <strong>1.2–1.7</strong>', 'Cleaning: <strong>Backwashing</strong> (every 24–48 h)', 'Bacterial removal: <strong>80–90%</strong> (needs chlorination)', 'Coagulation mandatory; compact area'],
)}
${key('<strong>Disinfection:</strong> Hypochlorous acid ($\text{HOCl}$) is ~<strong>80× more effective</strong> than hypochlorite ion ($\text{OCl}^-$). Lower pH (6–7) favors HOCl. Breakpoint chlorination satisfies reducing demand + organic/NH3 demand before free residual chlorine rises linearly.')}

<h3 data-sec="Sewerage & BOD Kinetics">4. Sewerage, Appurtenances &amp; BOD Kinetics</h3>
${C('Sewers are designed to maintain <strong>self-cleansing velocity</strong> (min <strong>0.45 m/s</strong> for sanitary, <strong>0.6–0.75 m/s</strong> for combined) and avoid <strong>scouring velocity</strong> (&gt;2.5–3.0 m/s).')}
${T(
  ['Sewer Appurtenance', 'Function (Frequent Match-the-Column in SSC JE)'],
  [
    ['Storm water inlets', 'Provided at street gutters to admit surface runoff to sewers'],
    ['Catch basins', 'Like inlets, but with a grit sump to stop silt/debris from entering sewers'],
    ['Flushing manholes', 'Provided at the head of sewers with flat gradients to flush deposits'],
    ['Drop manholes', 'Connect high-level branch sewer to low-level main sewer (&gt;0.6 m drop)'],
    ['Inverted siphon', 'Carries sewage under gravity beneath a river, railway, or road obstruction'],
  ]
)}
${MAP('BOD Curve: First-Order Oxygen Demand vs Time', `<svg viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="65" y1="108" x2="620" y2="108" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="108" x2="65" y2="14" stroke="#334155" stroke-width="1.5"/>
  <line x1="65" y1="26" x2="600" y2="26" stroke="#94a3b8" stroke-width="1" stroke-dasharray="5 3"/>
  <path d="M 65 108 Q 160 44, 290 32 T 600 27" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="210" y1="108" x2="210" y2="48" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <circle cx="210" cy="48" r="4" fill="#dc2626"/>
  <text x="218" y="64" fill="#b91c1c" font-size="9.5" font-weight="700">BOD5 ~ 68% of Lo</text>
  <text x="510" y="20" fill="#475569" font-size="9.5" font-weight="700">Ultimate BOD (Lo)</text>
  <text x="340" y="126" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">Time t (days)</text>
  <text x="210" y="120" text-anchor="middle" fill="#b91c1c" font-size="9">5 d</text>
  <text x="480" y="120" text-anchor="middle" fill="#475569" font-size="9">20 d (~99%)</text>
  <text x="22" y="62" text-anchor="middle" fill="#334155" font-size="10" font-weight="700" transform="rotate(-90 22 62)">BOD (mg/L)</text>
</svg>`, 'At 20°C and kD = 0.1/day (base 10), BOD5 is about 68% of ultimate BOD (Lo).')}
${bento(
  span(6, F('BOD at Time t', '$\\text{BOD}_t = L_0 (1 - e^{-k t})$', 'Standard test: <strong>5 days at 20°C</strong>')),
  span(6, F('Rate Constant vs Temp', '$k_T = k_{20} \\cdot (1.047)^{T - 20}$', 'Higher temperature → faster exertion')),
)}
${trap('<strong>COD ≥ BOD₅</strong> always, because COD (using $\\text{K}_2\\text{Cr}_2\\text{O}_7$) oxidizes both biodegradable and non-biodegradable organic matter. Minimum DO required for fish survival is <strong>4 mg/L</strong>.')}

<h3 data-sec="Air & Noise Pollution">5. Air &amp; Noise Pollution</h3>
${VS(
  'Primary Air Pollutants',
  ['Emitted directly from source into atmosphere', 'Examples: <strong>CO, CO₂, SO₂, NO, NO₂</strong>', 'Also: <strong>Particulate Matter (PM2.5, PM10), Hydrocarbons</strong>'],
  'Secondary Air Pollutants',
  ['Formed by chemical reaction in the atmosphere', 'Examples: <strong>Ozone (O₃), PAN (Peroxyacetyl nitrate)</strong>', 'Also: <strong>Smog, H₂SO₄, HNO₃ (acid rain)</strong>'],
)}
${T(
  ['Location (IS 4954:1968)', 'Acceptable Noise Level (dB)'],
  [
    ['Indoor noise level in hospital buildings / studios', '25 – 30 dB'],
    ['Outdoor noise level in rural residential areas', '25 – 35 dB'],
    ['Indoor noise level in residential bedrooms', '25 – 35 dB'],
    ['Outdoor noise level in urban residential areas', '35 – 45 dB'],
    ['Outdoor noise level in industrial / commercial areas', '50 – 60 dB'],
  ]
)}
${key('Noise adds <strong>logarithmically</strong>: two equal sources of $L$ dB produce $L + 3$ dB (not $2L$). For 10 equal sources, add <strong>+10 dB</strong>.')}

<h3 data-sec="Solid Waste Management">6. Solid Waste Management</h3>
${C('The <strong>3R Principle</strong> stands for <strong>Reduce, Reuse, Recycle</strong> — the core hierarchy of municipal solid waste (MSW) management. In hilly areas, waste collection should ideally start at the <strong>highest point</strong> and proceed downhill so loaded vehicles roll downward (lower fuel &amp; safer braking).')}
${T(
  ['Treatment / Disposal Method', 'Key Feature / Output'],
  [
    ['Sanitary Landfill', 'Cheapest; compacting & daily soil cover; produces methane (CH₄) & leachate'],
    ['Composting (Indore / Bangalore)', 'Biological; Indore is <strong>aerobic</strong> (turning), Bangalore is <strong>anaerobic</strong> (trenching)'],
    ['Incineration', 'Thermal combustion (800–1000°C); max volume reduction (~90%); high cost'],
    ['Pyrolysis', 'Thermal decomposition in the <strong>absence of oxygen</strong>; yields bio-oil, char, gas'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Permanent Hardness Compound (SSC JE 2024)', 'Which compound causes permanent (non-carbonate) hardness in water?', '<strong>CaSO₄ / MgSO₄ / CaCl₂ / MgCl₂</strong> (chlorides, sulphates, and nitrates of Ca²⁺ and Mg²⁺). Bicarbonates cause temporary hardness.')}
${ex('2. IS 10500:2012 Lead Limit (SSC JE 2024)', 'What is the acceptable limit of lead (Pb) in drinking water as per IS 10500:2012?', '<strong>0.01 mg/L</strong> (with <em>no relaxation</em> in the permissible limit).')}
${ex('3. Primary vs Secondary Pollutant (SSC JE 2024)', 'Identify the secondary air pollutant among: CO, CO₂, NO₂, PAN.', '<strong>PAN (Peroxyacetyl nitrate)</strong> — formed photochemically from NOx and hydrocarbons. The others are primary pollutants.')}
${ex('4. BOD₅ Calculation', 'If ultimate BOD ($L_0$) of a wastewater sample is 300 mg/L and base-$e$ rate constant $k = 0.23\\text{ day}^{-1}$, find $\\text{BOD}_5$ at 20°C.', '$\\text{BOD}_5 = 300(1 - e^{-0.23 \\times 5}) = 300(1 - e^{-1.15}) \\approx 300(1 - 0.317) = \\mathbf{205\\text{ mg/L}}$.')}
${ex('5. Noise Level Addition', 'Two identical pumps each produce 60 dB at a point. What is the combined sound pressure level?', 'For two equal sources: $L_{\\text{total}} = L + 10\\log_{10}(2) = 60 + 3 = \\mathbf{63\\text{ dB}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam recall', [
  'IS 1172:1993 domestic demand: <strong>135 L/d</strong> (LIG) and <strong>200 L/d</strong> (HIG); MDD = 1.8 ADD, MHD = 2.7 ADD.',
  'IS 10500:2012 limits: pH 6.5–8.5, Hardness 200/600, Chloride 250/1000, Fluoride 1.0/1.5, Nitrate 45 (no relax), Lead 0.01 (no relax), Free Cl₂ 0.2/1.0 mg/L.',
  'Rapid sand filter is ~<strong>30× faster</strong> than slow sand filter and is cleaned by <strong>backwashing</strong> (SSF by scraping).',
  'Sewers: flushing manhole at head of sewer, drop manhole for large elevation drop, catch basin traps grit.',
  'Secondary air pollutants: <strong>O₃, PAN, smog, acid rain</strong>; 3R = Reduce, Reuse, Recycle; Indore = aerobic, Bangalore = anaerobic.',
])}
{{CTA}}`
