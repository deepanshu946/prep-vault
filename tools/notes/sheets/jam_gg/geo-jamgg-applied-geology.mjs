import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM GG Applied Geology revision: engineering geology (RQD, RMR, dams, tunnels, landslides), hydrogeology (aquifers, Darcy’s law, porosity, specific yield), remote sensing & GIS (EM spectrum, NDVI, resolution), and geophysical exploration.',
  refs: ['F. G. Bell — Engineering Geology', 'C. W. Fetter — Applied Hydrogeology', 'T. M. Lillesand & R. W. Kiefer — Remote Sensing and Image Interpretation', 'IIT JAM Geology (GG) PYQs 2016–2026'],
  scope: 'engineering-geology (15 PYQs), groundwater (17 PYQs), remote-sensing (2 PYQs), plus geophysical exploration essentials',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '34 total (22 NAT, 9 MCQ, 3 MSQ)'],
  ['Top Weightage', 'Groundwater (17) · Engg. Geology (15)'],
  ['Core Focus', 'Darcy’s law, porosity, specific yield, dams, tunnels'],
  ['Common Traps', 'Unit conversions (m/day ↔ mm/min ↔ cm/s), Darcy vs seepage velocity'],
])}

${MAP('Big-Picture Concept Map — Applied Geology', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="agg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="8" width="190" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">APPLIED GEOLOGY (JAM GG)</text>
  <line x1="270" y1="40" x2="88" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#agg-arr)"/>
  <line x1="315" y1="40" x2="256" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#agg-arr)"/>
  <line x1="365" y1="40" x2="424" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#agg-arr)"/>
  <line x1="410" y1="40" x2="592" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#agg-arr)"/>

  <rect x="10" y="68" width="156" height="76" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="88" y="88" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">Engineering Geology</text>
  <text x="88" y="105" text-anchor="middle" fill="#334155" font-size="9.5">RQD, RMR &amp; Q-system</text>
  <text x="88" y="119" text-anchor="middle" fill="#334155" font-size="9.5">Dams · Tunnels · Slopes</text>
  <text x="88" y="133" text-anchor="middle" fill="#64748b" font-size="9">15 PYQs (NAT + MCQ)</text>

  <rect x="178" y="68" width="156" height="76" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="256" y="88" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Hydrogeology</text>
  <text x="256" y="105" text-anchor="middle" fill="#334155" font-size="9.5">Aquifers · Porosity · S y</text>
  <text x="256" y="119" text-anchor="middle" fill="#334155" font-size="9.5">Darcy’s Law · K &amp; T</text>
  <text x="256" y="133" text-anchor="middle" fill="#64748b" font-size="9">17 PYQs (Heavy NAT)</text>

  <rect x="346" y="68" width="156" height="76" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="424" y="88" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">Remote Sensing &amp; GIS</text>
  <text x="424" y="105" text-anchor="middle" fill="#334155" font-size="9.5">EM Spectrum · Windows</text>
  <text x="424" y="119" text-anchor="middle" fill="#334155" font-size="9.5">NDVI · 4 Resolutions</text>
  <text x="424" y="133" text-anchor="middle" fill="#64748b" font-size="9">2 PYQs (MSQ + NAT)</text>

  <rect x="514" y="68" width="156" height="76" rx="6" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="592" y="88" text-anchor="middle" fill="#5b21b6" font-size="11.5" font-weight="700">Geophysical Explor.</text>
  <text x="592" y="105" text-anchor="middle" fill="#334155" font-size="9.5">Gravity · Magnetic</text>
  <text x="592" y="119" text-anchor="middle" fill="#334155" font-size="9.5">Seismic · Resistivity</text>
  <text x="592" y="133" text-anchor="middle" fill="#64748b" font-size="9">Subsurface mapping</text>
</svg>`, 'Applied Geology in IIT JAM GG is dominated by numerical NAT questions in groundwater flow and engineering rock/soil mechanics.')}

<h3 data-sec="Engineering Geology: Rock Mass Classification &amp; Soil Mechanics">1. Engineering Geology: Rock Mass Classification &amp; Soil Mechanics</h3>
${C('Engineering geology applies geological principles to safe design of dams, tunnels, foundations, and slopes. Two pillars are tested heavily in JAM GG: (1) <b>phase relationships</b> of soils/rocks (porosity, void ratio, bulk density, saturation) and (2) <b>rock mass quality indices</b> (RQD, RMR, and Barton’s Q-system).')}

${bento(
  span(6, F('Porosity &amp; Void Ratio', '$n = \\frac{V_v}{V_t} = \\frac{e}{1+e}, \\quad e = \\frac{V_v}{V_s} = \\frac{n}{1-n}$', '$V_t = V_s + V_v$; $n$ is fraction or %, $e$ can exceed 1')),
  span(6, F('Bulk &amp; Dry Density', '$\\rho_{\\text{dry}} = \\rho_s (1 - n), \\quad \\rho_{\\text{sat}} = \\rho_s(1-n) + n\\rho_w$', 'Dry quartz sand: $\\rho_s = 2.65$ g/cc')),
  span(6, F('Degree of Saturation', '$S_r = \\frac{V_w}{V_v} \\times 100\\%, \\quad S_r \\cdot e = w \\cdot G_s$', '$w$ = water content, $G_s$ = specific gravity')),
  span(6, F('Rock Quality Designation (RQD)', '$\\mathrm{RQD} = \\frac{\\sum L_{\\text{pieces} \\ge 10\\,\\text{cm}}}{L_{\\text{total run}}} \\times 100\\%$', 'Deere (1964); only core pieces $\\ge 10$ cm')),
)}

${T(['RQD (%)', 'Rock Mass Quality', 'RMR Class (Bieniawski)', 'RMR Score', 'Cohesion / Friction'], [
  ['&lt; 25', 'Very poor', 'V — Very poor rock', '&lt; 20', 'c &lt; 100 kPa · φ &lt; 15°'],
  ['25 – 50', 'Poor', 'IV — Poor rock', '21 – 40', 'c = 100–200 kPa · φ = 15–25°'],
  ['50 – 75', 'Fair', 'III — Fair rock', '41 – 60', 'c = 200–300 kPa · φ = 25–35°'],
  ['75 – 90', 'Good', 'II — Good rock', '61 – 80', 'c = 300–400 kPa · φ = 35–45°'],
  ['90 – 100', 'Excellent', 'I — Very good rock', '81 – 100', 'c &gt; 400 kPa · φ &gt; 45°'],
])}

${bento(
  span(12, F('Barton’s Q-System (Tunnelling)', '$Q = \\left(\\frac{\\mathrm{RQD}}{J_n}\\right) \\times \\left(\\frac{J_r}{J_a}\\right) \\times \\left(\\frac{J_w}{\\mathrm{SRF}}\\right)$', 'Block size × Inter-block shear strength × Active stress')),
)}
${PTS('Six RMR Parameters (Bieniawski, 1989)', [
  '<b>UCS</b> — Uniaxial compressive strength of intact rock (0–15)',
  '<b>RQD</b> — Rock Quality Designation (3–20)',
  '<b>Discontinuity spacing</b> — Average spacing of joints (5–20)',
  '<b>Condition of discontinuities</b> — Roughness, persistence, infilling, weathering (0–30)',
  '<b>Groundwater condition</b> — Dry to flowing (0–15)',
  '<b>Orientation adjustment</b> — Subtracted for unfavourable strike/dip in tunnels, dams, slopes',
])}
${key('In <b>Barton’s Q-system</b>, $Q$ ranges logarithmically from $0.001$ (exceptionally poor) to $1000$ (exceptionally good). The first ratio $\\mathrm{RQD}/J_n$ represents block size, $J_r/J_a$ represents joint roughness/alteration, and $J_w/\\mathrm{SRF}$ represents water/stress.')}

<h3 data-sec="Dams, Tunnels, Subsidence &amp; Landslides">2. Dams, Tunnels, Subsidence &amp; Landslides</h3>
${C('Dams must resist <b>horizontal hydrostatic thrust</b> ($F_w = \\tfrac{1}{2}\\rho g H^2$ per unit width), <b>uplift pressure</b> at the base, and <b>overturning/sliding</b>. Tunnels are governed by rock bed orientation relative to the tunnel axis and surface subsidence above shallow excavations.')}

${MAP('Dam Forces &amp; Tunnel Stability Geometry', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="agg-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9z" fill="#dc2626"/>
    </marker>
    <marker id="agg-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <!-- Left panel: Gravity Dam -->
  <rect x="8" y="8" width="324" height="169" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="170" y="25" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Gravity Dam: Stability Forces</text>
  <!-- Reservoir water -->
  <rect x="28" y="55" width="102" height="90" fill="#dbeafe"/>
  <text x="68" y="75" text-anchor="middle" fill="#1e40af" font-size="9.5">Reservoir</text>
  <line x1="28" y1="55" x2="130" y2="55" stroke="#2563eb" stroke-width="1.5"/>
  <!-- Dam body -->
  <polygon points="130,45 155,45 215,145 130,145" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
  <!-- Foundation -->
  <rect x="20" y="145" width="296" height="22" fill="#e2e8f0" stroke="#64748b"/>
  <text x="262" y="160" text-anchor="middle" fill="#334155" font-size="9">Bedrock Foundation</text>
  <!-- Hydrostatic thrust Fh -->
  <line x1="88" y1="115" x2="128" y2="115" stroke="#1d4ed8" stroke-width="2" marker-end="url(#agg-w)"/>
  <text x="80" y="110" text-anchor="end" fill="#1d4ed8" font-size="9.5" font-weight="700">F h (H/3)</text>
  <!-- Weight W -->
  <line x1="162" y1="90" x2="162" y2="136" stroke="#dc2626" stroke-width="2" marker-end="url(#agg-f)"/>
  <text x="172" y="102" fill="#dc2626" font-size="9.5" font-weight="700">W (CG)</text>
  <!-- Uplift U -->
  <line x1="145" y1="163" x2="145" y2="146" stroke="#dc2626" stroke-width="1.8" marker-end="url(#agg-f)"/>
  <text x="145" y="174" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="600">Uplift (U)</text>
  <!-- Resultant / middle third -->
  <text x="255" y="95" text-anchor="middle" fill="#334155" font-size="8.5">Stable: resultant</text>
  <text x="255" y="107" text-anchor="middle" fill="#334155" font-size="8.5">in middle third</text>
  <text x="255" y="119" text-anchor="middle" fill="#0f766e" font-size="8.5" font-weight="700">(no tension at heel)</text>

  <!-- Right panel: Tunnel & Subsidence -->
  <rect x="348" y="8" width="324" height="169" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="25" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Tunnel Subsidence Trough (Gaussian)</text>
  <!-- Original surface -->
  <line x1="368" y1="52" x2="652" y2="52" stroke="#64748b" stroke-dasharray="4,3"/>
  <!-- Subsidence curve -->
  <path d="M368,52 Q445,52 475,72 Q510,96 545,72 Q575,52 652,52" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="510" y1="52" x2="510" y2="85" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="2,2"/>
  <text x="548" y="64" fill="#dc2626" font-size="9" font-weight="700">S max</text>
  <text x="415" y="45" fill="#475569" font-size="8.5">X (distance from axis)</text>
  <!-- Depth H -->
  <line x1="510" y1="90" x2="510" y2="122" stroke="#334155" stroke-width="1.3"/>
  <text x="520" y="110" fill="#334155" font-size="9" font-weight="700">H</text>
  <!-- Tunnel circle -->
  <circle cx="510" cy="142" r="18" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
  <text x="510" y="145" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">Tunnel</text>
  <!-- Equation -->
  <text x="510" y="171" text-anchor="middle" fill="#334155" font-size="9">S(X) = S max · exp(-X² / 2i²),   i ≈ 0.5H</text>
</svg>`, 'For a gravity dam to be stable against overturning, the resultant force must pass within the middle third of the base (no tension at the heel).') }

${bento(
  span(6, F('Dam Factor of Safety (Sliding)', '$\\mathrm{FoS}_s = \\frac{\\mu (W - U) + c B}{F_h}$', '$\\mu$ = friction coeff., $U$ = uplift, $B$ = base width')),
  span(6, F('Dam Factor of Safety (Overturning)', '$\\mathrm{FoS}_o = \\frac{\\sum M_{\\text{stabilizing}}}{\\sum M_{\\text{overturning}}} \\ge 1.5$', 'Taken about the downstream toe')),
  span(6, F('Tunnel Subsidence (Gaussian)', '$S(X) = S_{\\max} \\exp\\!\\left(-\\frac{X^2}{0.5 H^2}\\right)$', '$H$ = depth to tunnel centerline (JAM 2026)')),
  span(6, F('Flood / Hazard Probability', '$P = \\frac{m}{n + 1}, \\quad T = \\frac{1}{P}$', 'Weibull plotting position; $m$ = rank, $n$ = record length')),
)}

${T(['Dam / Geological Condition', 'Preferred Site / Orientation', 'Critical Hazard / Unstable Case'], [
  ['<b>Beds dipping upstream</b>', 'Most favourable for gravity dams', 'Minimizes seepage &amp; uplift under foundation'],
  ['<b>Beds dipping downstream</b>', 'Least favourable for dams', 'High uplift, sliding along bedding planes'],
  ['<b>Tunnel axis ⟂ strike</b>', 'Favourable (arch action)', 'Horizontal beds: flat roof may slab off'],
  ['<b>Tunnel axis ∥ strike (steep dip)</b>', 'Moderate — asymmetric load', 'One wall becomes unstable when beds dip into opening'],
  ['<b>Infinite slope (cohesionless)</b>', '$\\mathrm{FoS} = \\frac{\\tan\\phi}{\\tan\\beta}$', 'Dry slope fails when slope angle $\\beta \\ge \\phi$'],
])}

${trap('In <b>Weibull flood probability</b>, do not confuse the number of years $n$ with the number of events. Read the table carefully: if the event has rank $m=1$ over a period of $T_{\\text{rec}}$ years, $P = m/(n+1)$ where $n$ is the relevant record count/interval specified in the stem.')}

<h3 data-sec="Hydrogeology: Aquifers, Porosity &amp; Specific Yield">3. Hydrogeology: Aquifers, Porosity &amp; Specific Yield</h3>
${C('Hydrogeology studies the distribution, storage, and movement of groundwater. A formation’s ability to store and transmit water defines whether it is an aquifer, aquitard, aquiclude, or aquifuge.')}

${MAP('Unconfined vs Confined Aquifer Cross-Section', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Ground surface -->
  <path d="M20,38 Q200,32 380,44 T660,50" fill="none" stroke="#15803d" stroke-width="2.5"/>
  <text x="580" y="34" fill="#15803d" font-size="9.5" font-weight="700">Ground Surface</text>
  <!-- Unconfined aquifer -->
  <rect x="20" y="45" width="640" height="42" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>
  <line x1="20" y1="62" x2="660" y2="62" stroke="#0369a1" stroke-width="1.8" stroke-dasharray="6,3"/>
  <text x="115" y="57" fill="#0369a1" font-size="9.5" font-weight="700">Water Table (P = P atm)</text>
  <text x="115" y="79" fill="#0c4a6e" font-size="10" font-weight="600">Unconfined Aquifer (b = saturated thickness)</text>
  <!-- Confining layer -->
  <rect x="20" y="87" width="640" height="24" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
  <text x="340" y="103" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="700">Confining Layer (Aquitard / Aquiclude — Clay / Shale)</text>
  <!-- Confined aquifer -->
  <rect x="20" y="111" width="640" height="40" fill="#bae6fd" stroke="#0284c7" stroke-width="1"/>
  <text x="180" y="135" fill="#0c4a6e" font-size="10" font-weight="600">Confined Aquifer (Artesian)</text>
  <!-- Bedrock -->
  <rect x="20" y="151" width="640" height="16" fill="#64748b"/>
  <text x="340" y="162" text-anchor="middle" fill="#f8fafc" font-size="8.5">Impermeable Bedrock (Aquifuge)</text>
  <!-- Potentiometric surface -->
  <line x1="400" y1="42" x2="660" y2="42" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="530" y="21" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="700">Potentiometric Surface</text>
  <!-- Wells -->
  <rect x="345" y="34" width="10" height="45" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
  <text x="350" y="28" text-anchor="middle" fill="#0f172a" font-size="8">Unconf. Well</text>
  <rect x="520" y="42" width="10" height="92" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
  <text x="525" y="38" text-anchor="middle" fill="#dc2626" font-size="8">Artesian Well</text>
</svg>`, 'Saturated thickness of an unconfined aquifer is the vertical distance from the water table down to the impermeable base.')}

${VS('Unconfined Aquifer', 'Confined (Artesian) Aquifer', [
  ['Upper boundary', 'Water table (atmospheric pressure)', 'Confining bed (pressure &gt; atmospheric)'],
  ['Storage mechanism', 'Gravity drainage of pores', 'Water expansion + aquifer skeleton compression'],
  ['Storativity $S$', '$S = S_y + S_s b \\approx S_y$ ($0.01$–$0.30$)', '$S = S_s b$ ($10^{-5}$–$10^{-3}$)'],
  ['Piezometric level', 'Coincides with water table', 'Potentiometric surface (may lie above ground)'],
])}

${bento(
  span(6, F('Porosity Split', '$n = S_y + S_r$', '$S_y$ = specific yield (drainable), $S_r$ = specific retention')),
  span(6, F('Volume Pumped (Unconfined)', '$V = S_y \\cdot A \\cdot \\Delta h$', '$A$ = area, $\\Delta h$ = uniform water-table drop')),
  span(6, F('Specific Storage &amp; Storativity', '$S_s = \\rho_w g (\\alpha + n\\beta), \\quad S = S_s b$', '$\\alpha$ = matrix compressibility, $\\beta$ = water compressibility')),
  span(6, F('Transmissivity', '$T = K \\cdot b$', 'Units: $\\mathrm{m^2/day}$; $b$ = saturated thickness')),
)}

${T(['Unit Type', 'Stores Water?', 'Transmits Water?', 'Typical Example'], [
  ['<b>Aquifer</b>', 'Yes', 'Yes (readily)', 'Sand, gravel, fractured limestone'],
  ['<b>Aquitard</b>', 'Yes', 'Slowly (leaky)', 'Sandy clay, silt'],
  ['<b>Aquiclude</b>', 'Yes (high $n$)', 'Negligibly', 'Clay, shale'],
  ['<b>Aquifuge</b>', 'No', 'No', 'Massive unfractured granite, basalt'],
])}

<h3 data-sec="Darcy’s Law &amp; Groundwater Hydraulics">4. Darcy’s Law &amp; Groundwater Hydraulics</h3>
${C('<b>Darcy’s law</b> (1856) describes laminar flow of groundwater through a saturated porous medium. It states that the volumetric discharge $Q$ is directly proportional to the cross-sectional area $A$, the hydraulic conductivity $K$, and the hydraulic gradient $i = \\Delta h / L$.')}

${bento(
  span(6, F('Darcy’s Law (Discharge)', '$Q = -K A \\frac{dh}{dl} = K A i$', '$i = \\Delta h / L$ (dimensionless hydraulic gradient)')),
  span(6, F('Darcy Flux vs Seepage Velocity', '$q = \\frac{Q}{A} = K i, \\quad v = \\frac{q}{n_e} = \\frac{K i}{n_e}$', '$v$ = average interstitial (linear) velocity; $n_e$ = effective porosity')),
  span(6, F('Intrinsic Permeability $k$', '$K = \\frac{k \\rho g}{\\mu} = \\frac{k g}{\\nu}$', '$k$ has units $\\mathrm{m^2}$ or Darcy ($1\\text{ D} \\approx 0.987 \\times 10^{-12}\\,\\mathrm{m^2}$)')),
  span(6, F('Reynolds Number (Validity)', '$\\mathrm{Re} = \\frac{\\rho q d}{\\mu} < 1 \\text{ to } 10$', 'Darcy’s law is valid only for laminar flow')),
)}

${key('<b>Unit conversion cheat code:</b> $1\\,\\mathrm{m/day} = \\frac{1000\\,\\mathrm{mm}}{1440\\,\\mathrm{min}} = 0.6944\\,\\mathrm{mm/min}$. Also $1\\,\\mathrm{m^2} = 10^4\\,\\mathrm{cm^2}$, and $1\\,\\mathrm{m/s} = 86{,}400\\,\\mathrm{m/day}$.')}
${trap('Always check whether the question asks for <b>Darcy flux ($q = Ki$)</b> or <b>average interstitial / seepage velocity ($v = Ki/n_e$)</b>. Since $n_e &lt; 1$, the actual pore velocity $v$ is always <b>greater</b> than $q$.')}

<h3 data-sec="Remote Sensing &amp; GIS">5. Remote Sensing &amp; GIS</h3>
${C('Remote sensing acquires information about Earth’s surface using electromagnetic (EM) radiation without physical contact. <b>Atmospheric windows</b> (visible, NIR, SWIR, thermal IR, microwave) allow radiation to pass through with minimal absorption by $\\mathrm{H_2O}$, $\\mathrm{CO_2}$, and $\\mathrm{O_3}$.')}

${MAP('EM Spectrum &amp; Spectral Reflectance Curves', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Axes -->
  <line x1="60" y1="125" x2="640" y2="125" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="60" y1="20" x2="60" y2="125" stroke="#0f172a" stroke-width="1.5"/>
  <text x="20" y="75" text-anchor="middle" fill="#334155" font-size="9.5" transform="rotate(-90 20 75)">Reflectance (%)</text>
  <text x="350" y="148" text-anchor="middle" fill="#334155" font-size="9.5">Wavelength λ (μm)</text>
  <!-- Bands -->
  <rect x="60" y="20" width="120" height="105" fill="#fef9c3" opacity="0.45"/>
  <text x="120" y="34" text-anchor="middle" fill="#854d0e" font-size="9" font-weight="700">Visible (0.4–0.7)</text>
  <rect x="180" y="20" width="180" height="105" fill="#fee2e2" opacity="0.35"/>
  <text x="270" y="34" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="700">NIR (0.7–1.3 μm)</text>
  <rect x="360" y="20" width="280" height="105" fill="#f1f5f9" opacity="0.5"/>
  <text x="500" y="34" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">SWIR (1.3–2.5 μm)</text>
  <!-- Vegetation curve -->
  <path d="M65,112 Q105,98 125,95 Q150,115 180,105 L210,50 Q290,48 360,72 Q420,95 450,80 Q500,112 560,92 Q600,105 630,98" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <text x="275" y="45" fill="#16a34a" font-size="9" font-weight="700">Healthy Vegetation (high NIR)</text>
  <!-- Soil curve -->
  <path d="M65,104 Q160,88 260,78 Q380,68 480,64 Q560,60 630,58" fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="530" y="55" fill="#b45309" font-size="9" font-weight="700">Dry Soil</text>
  <!-- Water curve -->
  <path d="M65,112 Q115,114 175,120 L630,122" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="150" y="116" fill="#2563eb" font-size="9" font-weight="700">Water (absorbs NIR)</text>
</svg>`, 'Healthy vegetation strongly absorbs red light (chlorophyll) and reflects NIR (leaf cellular structure), giving a high positive NDVI.')}

${bento(
  span(6, F('NDVI (Vegetation Index)', '$\\mathrm{NDVI} = \\frac{\\mathrm{NIR} - \\mathrm{Red}}{\\mathrm{NIR} + \\mathrm{Red}}$', 'Range $-1$ to $+1$; dense vegetation $\\approx 0.6$–$0.9$')),
  span(6, F('Resolution Trade-off (IFOV)', '$\\mathrm{GSD} = H \\times \\mathrm{IFOV}$', 'Ground sample distance scales with orbit height $H$')),
)}

${T(['Resolution Type', 'Definition', 'Typical Example / Control'], [
  ['<b>Spatial</b>', 'Smallest object distinguishable on ground (pixel size)', 'Depends on IFOV, detector size, altitude, focal length'],
  ['<b>Spectral</b>', 'Width and number of EM wavelength bands', 'Panchromatic (1) vs Multispectral vs Hyperspectral (100+)'],
  ['<b>Radiometric</b>', 'Sensitivity to brightness differences (bit depth)', '8-bit = 256 levels; 12-bit = 4096 levels'],
  ['<b>Temporal</b>', 'Revisit time of satellite over same point', 'Landsat: 16 days; Sentinel-2: 5 days'],
])}

${PTS('GIS Data Models (Quick Recall)', [
  '<b>Raster:</b> Regular grid of pixels/cells; best for continuous fields (DEM, NDVI, rainfall).',
  '<b>Vector:</b> Points, lines, polygons with topology; best for discrete features (wells, roads, geological contacts).',
  '<b>Spatial resolution</b> (intrinsic) is governed by sensor IFOV/pixel pitch, focal length, and altitude — <i>not</i> by atmospheric scattering alone or revisit time.',
])}

<h3 data-sec="Geophysical Exploration: Gravity, Magnetic, Seismic &amp; Resistivity">6. Geophysical Exploration: Gravity, Magnetic, Seismic &amp; Resistivity</h3>
${C('Geophysical surveys map subsurface density, magnetization, elastic velocity, and electrical resistivity contrasts to locate ore bodies, aquifers, faults, and petroleum traps.')}

${MAP('Seismic Refraction Travel-Time Curve (2-Layer)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Axes -->
  <line x1="65" y1="125" x2="635" y2="125" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="65" y1="18" x2="65" y2="125" stroke="#0f172a" stroke-width="1.5"/>
  <text x="26" y="72" text-anchor="middle" fill="#334155" font-size="9.5" transform="rotate(-90 26 72)">Travel Time t</text>
  <text x="350" y="147" text-anchor="middle" fill="#334155" font-size="9.5">Offset Distance x</text>
  <!-- Direct wave -->
  <line x1="65" y1="125" x2="465" y2="28" stroke="#2563eb" stroke-width="2.2"/>
  <text x="165" y="88" fill="#2563eb" font-size="9.5" font-weight="700" transform="rotate(-14 165 88)">Direct wave (slope = 1/V 1)</text>
  <!-- Head wave -->
  <line x1="65" y1="90" x2="600" y2="40" stroke="#dc2626" stroke-width="2.2"/>
  <text x="450" y="45" fill="#dc2626" font-size="9.5" font-weight="700">Refracted wave (slope = 1/V 2)</text>
  <!-- Intercept time ti -->
  <circle cx="65" cy="90" r="3.5" fill="#dc2626"/>
  <text x="76" y="87" fill="#dc2626" font-size="9" font-weight="700">t i</text>
  <!-- Crossover distance xc -->
  <line x1="298" y1="68" x2="298" y2="125" stroke="#475569" stroke-dasharray="4,3"/>
  <circle cx="298" cy="68" r="3.5" fill="#0f172a"/>
  <text x="298" y="138" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">x c</text>
</svg>`, 'For a horizontal interface with V2 > V1, the crossover distance xc separates where direct and refracted arrivals arrive first.')}

${bento(
  span(6, F('Bouguer Gravity Anomaly', '$\\Delta g_B = g_{\\text{obs}} - g_\\phi + 0.3086 h - 0.0419\\rho h$', 'Units: mGal; $h$ in m, $\\rho$ in g/cc')),
  span(6, F('Seismic Refraction Depth', '$h = \\frac{t_i}{2} \\frac{V_1 V_2}{\\sqrt{V_2^2 - V_1^2}} = \\frac{x_c}{2} \\sqrt{\\frac{V_2 - V_1}{V_2 + V_1}}$', 'Snell’s law: $\\sin i_c = V_1 / V_2$')),
  span(6, F('Wenner Apparent Resistivity', '$\\rho_a = 2\\pi a \\frac{\\Delta V}{I}$', 'Equal spacing $a$ between C1–P1–P2–C2')),
  span(6, F('Archie’s Law (Formation Factor)', '$F = \\frac{R_0}{R_w} = \\frac{a}{\\phi^m}$', 'Clean sandstone: $a \\approx 1$, $m \\approx 2$')),
)}

${T(['Method', 'Measured Property', 'Physical Parameter', 'Classic Application'], [
  ['<b>Gravity</b>', 'Vertical acceleration $g$', 'Density contrast $\\Delta\\rho$', 'Salt domes, basement depth, ore bodies'],
  ['<b>Magnetic</b>', 'Total field $F$ / inclination', 'Magnetic susceptibility $\\kappa$', 'Iron ore, dykes, basement mapping'],
  ['<b>Seismic</b>', 'Travel time $t$ of P/S waves', 'Velocity $V$ &amp; impedance $\\rho V$', 'Crustal structure, oil &amp; gas traps'],
  ['<b>Resistivity</b>', 'Potential $\\Delta V / I$', 'Resistivity $\\rho$ (Ω·m)', 'Groundwater table, saltwater intrusion'],
])}

${MAP('Wenner vs Schlumberger Electrode Arrays', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Wenner -->
  <rect x="10" y="8" width="320" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="170" y="25" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Wenner Array (ρ a = 2πa ΔV/I)</text>
  <line x1="40" y1="54" x2="300" y2="54" stroke="#475569" stroke-width="2"/>
  <circle cx="65" cy="54" r="5" fill="#dc2626"/><text x="65" y="72" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">C1</text>
  <circle cx="135" cy="54" r="5" fill="#2563eb"/><text x="135" y="72" text-anchor="middle" fill="#2563eb" font-size="9" font-weight="700">P1</text>
  <circle cx="205" cy="54" r="5" fill="#2563eb"/><text x="205" y="72" text-anchor="middle" fill="#2563eb" font-size="9" font-weight="700">P2</text>
  <circle cx="275" cy="54" r="5" fill="#dc2626"/><text x="275" y="72" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">C2</text>
  <text x="100" y="47" text-anchor="middle" fill="#334155" font-size="9">a</text>
  <text x="170" y="47" text-anchor="middle" fill="#334155" font-size="9">a</text>
  <text x="240" y="47" text-anchor="middle" fill="#334155" font-size="9">a</text>

  <!-- Schlumberger -->
  <rect x="350" y="8" width="320" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="25" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Schlumberger Array (AB &gt;&gt; MN)</text>
  <line x1="380" y1="54" x2="640" y2="54" stroke="#475569" stroke-width="2"/>
  <circle cx="400" cy="54" r="5" fill="#dc2626"/><text x="400" y="72" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">A (C1)</text>
  <circle cx="485" cy="54" r="5" fill="#2563eb"/><text x="485" y="72" text-anchor="middle" fill="#2563eb" font-size="9" font-weight="700">M (P1)</text>
  <circle cx="535" cy="54" r="5" fill="#2563eb"/><text x="535" y="72" text-anchor="middle" fill="#2563eb" font-size="9" font-weight="700">N (P2)</text>
  <circle cx="620" cy="54" r="5" fill="#dc2626"/><text x="620" y="72" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">B (C2)</text>
  <text x="510" y="47" text-anchor="middle" fill="#334155" font-size="9">MN = 2b &lt;&lt; AB = 2L</text>
</svg>`, 'In Wenner all 4 electrodes move equally; in Schlumberger potential electrodes stay near the center while current electrodes expand.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Bulk Density of Dry Sandstone (JAM GG 2026, Q52)',
  'A sandstone sample with 100% quartz has a porosity of 30%. The sample is dry and the density of quartz is $2.65\\text{ g/cc}$. Find the bulk density of the sandstone sample (g/cc).',
  'For a dry sample, pore air has negligible mass, so:<br>$\\rho_{\\text{bulk}} = \\rho_s (1 - n) = 2.65 \\times (1 - 0.30) = 2.65 \\times 0.70 = \\mathbf{1.855\\text{ g/cc}} \\approx \\mathbf{1.9\\text{ g/cc}}$.')}

${ex('2. Darcy Flux Unit Conversion (JAM GG 2026, Q45)',
  'An aquifer with hydraulic conductivity $K = 60\\text{ m/day}$ experiences a head loss of $20\\text{ m}$ over a length of $1000\\text{ m}$. Find the flow of water per unit area in $\\text{mm/min}$.',
  'Hydraulic gradient $i = \\Delta h / L = 20 / 1000 = 0.02$.<br>Darcy flux $q = K i = 60 \\times 0.02 = 1.2\\text{ m/day}$.<br>Convert to mm/min: $q = 1.2 \\times \\frac{1000\\text{ mm}}{1440\\text{ min}} = \\frac{1200}{1440} = \\mathbf{0.83\\text{ mm/min}}$.')}

${ex('3. Tunnel Surface Subsidence Ratio (JAM GG 2026, Q44)',
  'Surface subsidence is $S(X) = S_{\\max} \\exp\\!\\left(\\frac{-X^2}{0.5 H^2}\\right)$ with tunnel centerline depth $H = 50\\text{ m}$. Find the ratio of subsidence at $X = 10\\text{ m}$ to that at $X = 20\\text{ m}$.',
  'Here $0.5 H^2 = 0.5 \\times 2500 = 1250\\text{ m}^2$.<br>$\\frac{S(10)}{S(20)} = \\exp\\!\\left(\\frac{-10^2 + 20^2}{1250}\\right) = \\exp\\!\\left(\\frac{300}{1250}\\right) = e^{0.24} \\approx \\mathbf{1.27}$.')}

${ex('4. Groundwater Volume Pumped from Unconfined Aquifer (JAM GG 2025, Q57)',
  'Pumping drops the water table uniformly by $40\\text{ m}$ over $1\\text{ km}^2$. If porosity $n = 35\\%$ and specific retention $S_r = 15\\%$, find the volume of water pumped out (in $\\times 10^6\\text{ m}^3$).',
  'Specific yield $S_y = n - S_r = 35\\% - 15\\% = 20\\% = 0.20$.<br>Area $A = 1\\text{ km}^2 = 10^6\\text{ m}^2$.<br>$V = S_y \\cdot A \\cdot \\Delta h = 0.20 \\times 10^6 \\times 40 = \\mathbf{8 \\times 10^6\\text{ m}^3}$.')}

${ex('5. Soil Porosity from Solid Mass &amp; Density (JAM GG 2024, Q56)',
  'A partially saturated soil has total volume $V_t = 1200\\text{ cc}$, water volume $300\\text{ cc}$, solid mass $1908\\text{ g}$, and particle density $2.65\\text{ g/cc}$. Find porosity $n$ (%).',
  'Solid volume $V_s = \\frac{m_s}{\\rho_s} = \\frac{1908}{2.65} = 720\\text{ cc}$.<br>Void volume $V_v = V_t - V_s = 1200 - 720 = 480\\text{ cc}$.<br>Porosity $n = \\frac{V_v}{V_t} \\times 100 = \\frac{480}{1200} \\times 100 = \\mathbf{40\\%}$.')}

${ex('6. Average Interstitial Velocity in a Core (JAM GG 2023, Q60)',
  'A $100\\text{ cm}$ core has $K = 1.2\\text{ cm/min}$, head difference $\\Delta h = 20\\text{ cm}$, and effective porosity $n_e = 20\\%$. Find the average interstitial velocity in $\\text{m/day}$.',
  'Hydraulic gradient $i = 20 / 100 = 0.20$.<br>Darcy flux $q = K i = 1.2 \\times 0.20 = 0.24\\text{ cm/min}$.<br>Interstitial velocity $v = q / n_e = 0.24 / 0.20 = 1.2\\text{ cm/min}$.<br>Convert: $1.2\\text{ cm/min} = 0.012\\text{ m/min} \\times 1440\\text{ min/day} = \\mathbf{17.28\\text{ m/day}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM GG Exam', [
  '<b>Porosity vs void ratio:</b> $n = e/(1+e)$ and $e = n/(1-n)$; dry bulk density $= \\rho_s(1-n)$.',
  '<b>Specific yield:</b> Always subtract specific retention: $S_y = n - S_r$. Never use total porosity $n$ for unconfined pumping volume.',
  '<b>Darcy’s law:</b> $q = Ki$ is flux; $v = Ki/n_e$ is interstitial velocity. Double-check $\\text{m/day} \\leftrightarrow \\text{mm/min}$ ($\\times 1000/1440$).',
  '<b>RQD &amp; RMR:</b> Only count core pieces $\\ge 10\\text{ cm}$ for RQD; RMR max is 100 across 5 parameters minus orientation adjustment.',
  '<b>Dams &amp; tunnels:</b> Upstream-dipping beds are stable for dams; resultant must stay in the middle third of the base.',
  '<b>Remote sensing:</b> $\\mathrm{NDVI} = (\\mathrm{NIR} - \\mathrm{Red})/(\\mathrm{NIR} + \\mathrm{Red})$; memorize the 4 resolutions.',
])}

{{CTA}}`
