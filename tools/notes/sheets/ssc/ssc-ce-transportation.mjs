import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Civil revision for Highway Geometrics, Traffic Engineering, Pavements, Bitumen/Aggregate Tests, and Railways with IRC formulas and speed traps.',
  refs: ['IRC:37, IRC:58, IRC:73, IRC:SP:23', 'SSC JE CE PYQs 2017–2024 (228 tagged)'],
  scope: 'Highway geometric design (SSD/OSD, superelevation, extra widening, transition curves, gradients), traffic engineering (q-k-v, PCU, signs, Webster signals), pavements (CBR, flexible vs rigid, Westergaard), bitumen & aggregate tests, railway engineering (gauge, cant, sleeper density, turnouts)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '228 tagged (192 Geometrics · 25 Pavements · 7 Traffic · 4 Railways)'],
  ['Focus', 'IRC values, camber/gradient/superelevation numericals, bitumen & aggregate tests, traffic signs'],
  ['Traps', 'Units (kmph vs m/s), f = 0.15 lateral vs 0.35–0.40 longitudinal, grade compensation cap, cutback vs emulsion'],
])}

${MAP(
  'Transportation Engineering Concept Map',
  `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
    <defs>
      <marker id="tr-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0,1 L7,4 L0,7 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="260" y="6" width="160" height="28" rx="6" fill="#0f172a"/>
    <text x="340" y="24" text-anchor="middle" fill="#fff" font-weight="700" font-size="11">TRANSPORTATION (228 PYQs)</text>
    <line x1="340" y1="34" x2="340" y2="48" stroke="#475569" stroke-width="1.3"/>
    <line x1="68" y1="48" x2="612" y2="48" stroke="#475569" stroke-width="1.3"/>
    <line x1="68" y1="48" x2="68" y2="62" stroke="#475569" stroke-width="1.3" marker-end="url(#tr-arr)"/>
    <line x1="204" y1="48" x2="204" y2="62" stroke="#475569" stroke-width="1.3" marker-end="url(#tr-arr)"/>
    <line x1="340" y1="48" x2="340" y2="62" stroke="#475569" stroke-width="1.3" marker-end="url(#tr-arr)"/>
    <line x1="476" y1="48" x2="476" y2="62" stroke="#475569" stroke-width="1.3" marker-end="url(#tr-arr)"/>
    <line x1="612" y1="48" x2="612" y2="62" stroke="#475569" stroke-width="1.3" marker-end="url(#tr-arr)"/>
    <rect x="8" y="64" width="120" height="54" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
    <text x="68" y="81" text-anchor="middle" fill="#1e3a8a" font-weight="700">1. Geometrics</text>
    <text x="68" y="95" text-anchor="middle" fill="#334155" font-size="9">Camber · SSD / OSD</text>
    <text x="68" y="108" text-anchor="middle" fill="#334155" font-size="9">e · Widening · Curves</text>
    <rect x="144" y="64" width="120" height="54" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
    <text x="204" y="81" text-anchor="middle" fill="#14532d" font-weight="700">2. Traffic Engg</text>
    <text x="204" y="95" text-anchor="middle" fill="#334155" font-size="9">q = k·v · PCU · Signs</text>
    <text x="204" y="108" text-anchor="middle" fill="#334155" font-size="9">Webster Signal Timing</text>
    <rect x="280" y="64" width="120" height="54" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <text x="340" y="81" text-anchor="middle" fill="#78350f" font-weight="700">3. Pavements</text>
    <text x="340" y="95" text-anchor="middle" fill="#334155" font-size="9">Flexible (CBR) vs</text>
    <text x="340" y="108" text-anchor="middle" fill="#334155" font-size="9">Rigid (Westergaard)</text>
    <rect x="416" y="64" width="120" height="54" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
    <text x="476" y="81" text-anchor="middle" fill="#831843" font-weight="700">4. Materials Tests</text>
    <text x="476" y="95" text-anchor="middle" fill="#334155" font-size="9">Bitumen (Pen/Duct)</text>
    <text x="476" y="108" text-anchor="middle" fill="#334155" font-size="9">Aggregate (LA/Imp)</text>
    <rect x="552" y="64" width="120" height="54" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.2"/>
    <text x="612" y="81" text-anchor="middle" fill="#4c1d95" font-weight="700">5. Railways</text>
    <text x="612" y="95" text-anchor="middle" fill="#334155" font-size="9">Gauge · Cant (e)</text>
    <text x="612" y="108" text-anchor="middle" fill="#334155" font-size="9">Sleepers · Turnouts</text>
  </svg>`,
  'Weightage map: Highway Geometrics dominates SSC JE Civil (84% of Transportation PYQs), followed by Pavements (11%).'
)}

<h3 data-sec="1. Highway Geometric Design">1. Highway Geometric Design</h3>
${C('Cross-sectional elements (camber, carriageway width) and alignment elements (sight distance, superelevation, widening, transition curves, gradients) are IRC-governed. Remember <b>kmph to m/s</b> conversion: divide by <code>3.6</code> (or multiply by <code>0.278</code>).')}

${T(['Surface Type (IRC Camber)', 'Heavy Rainfall', 'Light Rainfall'], [
  ['CC / High-type bituminous', '2.0% (1 in 50)', '1.7% (1 in 60)'],
  ['Thin bituminous surface', '2.5% (1 in 40)', '2.0% (1 in 50)'],
  ['WBM / Gravel pavement', '3.0% (1 in 33)', '2.5% (1 in 40)'],
  ['Earthen road', '4.0% (1 in 25)', '3.0% (1 in 33)'],
])}

${bento(
  span(6, F('SSD (in m, V in kmph)', '$\\text{SSD} = 0.278Vt + \\dfrac{V^2}{254(f \\pm 0.01n)}$', 't = 2.5 s; f = 0.35 (high V) to 0.40 (low V)')),
  span(6, F('OSD (2-lane, V in kmph)', '$\\text{OSD} = d_1 + d_2 + d_3$', 't = 2 s for d₁; a in m/s² or kmph/s')),
  span(6, F('Superelevation (IRC)', '$e + f = \\dfrac{V^2}{127R}$', 'e_max = 7% (plain), 10% (hill), 4% (urban)')),
  span(6, F('Design e (75% speed)', '$e_{\\text{design}} = \\dfrac{V^2}{225R}$', 'Lateral f_max = 0.15')),
)}

<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10" style="display:block;margin:8px auto;max-width:100%;">
  <defs>
    <marker id="ssd-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L7,4 L0,7 z" fill="#1e293b"/>
    </marker>
    <marker id="ssd-ar" viewBox="0 0 8 8" refX="1" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M8,1 L1,4 L8,7 z" fill="#1e293b"/>
    </marker>
  </defs>
  <line x1="25" y1="78" x2="655" y2="78" stroke="#334155" stroke-width="2"/>
  <rect x="45" y="54" width="64" height="24" rx="5" fill="#2563eb"/>
  <circle cx="60" cy="78" r="6" fill="#0f172a"/>
  <circle cx="94" cy="78" r="6" fill="#0f172a"/>
  <text x="77" y="47" text-anchor="middle" fill="#1e3a8a" font-weight="700">Perception</text>
  <rect x="275" y="54" width="64" height="24" rx="5" fill="#d97706"/>
  <circle cx="290" cy="78" r="6" fill="#0f172a"/>
  <circle cx="324" cy="78" r="6" fill="#0f172a"/>
  <text x="307" y="47" text-anchor="middle" fill="#92400e" font-weight="700">Brakes Applied</text>
  <rect x="590" y="42" width="22" height="36" rx="2" fill="#dc2626"/>
  <text x="601" y="34" text-anchor="middle" fill="#991b1b" font-weight="700">Obstacle</text>
  <line x1="109" y1="94" x2="275" y2="94" stroke="#1e293b" stroke-width="1.2" marker-start="url(#ssd-ar)" marker-end="url(#ssd-a)"/>
  <text x="192" y="109" text-anchor="middle" fill="#0f172a" font-weight="600">Lag dist = 0.278 V t</text>
  <line x1="339" y1="94" x2="588" y2="94" stroke="#1e293b" stroke-width="1.2" marker-start="url(#ssd-ar)" marker-end="url(#ssd-a)"/>
  <text x="464" y="109" text-anchor="middle" fill="#0f172a" font-weight="600">Braking dist = V2 / 254(f +/- 0.01n)</text>
  <line x1="109" y1="22" x2="588" y2="22" stroke="#2563eb" stroke-width="1.4" marker-start="url(#ssd-ar)" marker-end="url(#ssd-a)"/>
  <rect x="295" y="11" width="110" height="18" rx="4" fill="#eff6ff"/>
  <text x="350" y="24" text-anchor="middle" fill="#1e3a8a" font-weight="700">Total SSD (m)</text>
</svg>

${bento(
  span(6, F('Extra Widening', '$W_e = \\dfrac{nl^2}{2R} + \\dfrac{V}{9.5\\sqrt{R}}$', 'Mechanical + Psychological; n = lanes, l ≈ 6 m')),
  span(6, F('Transition Curve L_s', '$L_s = \\dfrac{0.0215 V^3}{CR}$', 'IRC ideal shape: Spiral (clothoid)')),
  span(6, F('Grade Compensation', '$GC = \\min\\left(\\dfrac{30+R}{R},\\; \\dfrac{75}{R}\\right)\\%$', 'Not applied if gradient ≤ 4%')),
  span(6, F('Shift of Curve', '$S = \\dfrac{L_s^2}{24R}$', 'Offset from circular curve to tangent')),
)}

${key('For <b>two-way traffic on a single lane</b>, SSD = <code>2 × SSD₁</code>. For <b>two-way traffic on a two-lane road</b>, design sight distance = <code>SSD₁</code>. For Intermediate Sight Distance (ISD) = <code>2 × SSD</code>.')}
${trap('<b>Camber is NOT meant to increase skid resistance or reduce centrifugal force</b>—its functions are surface drainage, protecting subgrade from moisture, and preventing waterlogging. Also check <code>f</code>: lateral friction = <code>0.15</code>, longitudinal friction = <code>0.35–0.40</code>.')}

<h3 data-sec="2. Traffic Engineering">2. Traffic Engineering</h3>
${C('Traffic flow follows the fundamental identity <b>q = k · v</b>. Under Greenshields linear speed-density model, capacity (maximum flow) occurs at half the jam density and half the free-flow speed.')}

${bento(
  span(4, F('Fundamental Flow', '$q = k \\cdot v$', 'veh/hr = veh/km × kmph')),
  span(4, F('Max Flow (Capacity)', '$q_{\\max} = \\dfrac{v_f \\cdot k_j}{4}$', 'At v = v_f/2, k = k_j/2')),
  span(4, F('Webster Optimum Cycle', '$C_0 = \\dfrac{1.5L + 5}{1 - Y}$', 'L = lost time; Y = Σ(q/s)')),
)}

<svg viewBox="0 0 680 142" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10" style="display:block;margin:8px auto;max-width:100%;">
  <g transform="translate(30,14)">
    <line x1="25" y1="100" x2="185" y2="100" stroke="#334155" stroke-width="1.4"/>
    <line x1="25" y1="100" x2="25" y2="12" stroke="#334155" stroke-width="1.4"/>
    <line x1="25" y1="22" x2="170" y2="100" stroke="#2563eb" stroke-width="2.2"/>
    <text x="18" y="25" text-anchor="end" fill="#1e3a8a" font-weight="700">vf</text>
    <text x="170" y="114" text-anchor="middle" fill="#334155">kj</text>
    <text x="105" y="125" text-anchor="middle" fill="#0f172a" font-weight="600">Density k</text>
    <text x="12" y="55" text-anchor="middle" fill="#0f172a" font-weight="600" transform="rotate(-90,12,55)">Speed v</text>
    <text x="105" y="10" text-anchor="middle" fill="#1e3a8a" font-weight="700">v vs k (Linear)</text>
  </g>
  <g transform="translate(245,14)">
    <line x1="25" y1="100" x2="185" y2="100" stroke="#334155" stroke-width="1.4"/>
    <line x1="25" y1="100" x2="25" y2="12" stroke="#334155" stroke-width="1.4"/>
    <path d="M25,100 Q100,-22 175,100" fill="none" stroke="#16a34a" stroke-width="2.2"/>
    <line x1="100" y1="39" x2="100" y2="100" stroke="#64748b" stroke-dasharray="3,3" stroke-width="1"/>
    <circle cx="100" cy="39" r="3.5" fill="#dc2626"/>
    <text x="100" y="31" text-anchor="middle" fill="#991b1b" font-weight="700">qmax = vf·kj/4</text>
    <text x="100" y="114" text-anchor="middle" fill="#334155">kj/2</text>
    <text x="105" y="125" text-anchor="middle" fill="#0f172a" font-weight="600">Density k</text>
    <text x="105" y="10" text-anchor="middle" fill="#14532d" font-weight="700">q vs k (Parabolic)</text>
  </g>
  <g transform="translate(460,14)">
    <line x1="25" y1="100" x2="185" y2="100" stroke="#334155" stroke-width="1.4"/>
    <line x1="25" y1="100" x2="25" y2="12" stroke="#334155" stroke-width="1.4"/>
    <path d="M25,100 Q135,58 25,22" fill="none" stroke="#d97706" stroke-width="2.2"/>
    <circle cx="80" cy="60" r="3.5" fill="#dc2626"/>
    <text x="90" y="63" text-anchor="start" fill="#991b1b" font-weight="700">qmax</text>
    <text x="18" y="25" text-anchor="end" fill="#334155">vf</text>
    <text x="18" y="63" text-anchor="end" fill="#334155">vf/2</text>
    <text x="105" y="125" text-anchor="middle" fill="#0f172a" font-weight="600">Flow q</text>
    <text x="105" y="10" text-anchor="middle" fill="#78350f" font-weight="700">v vs q (Parabolic)</text>
  </g>
</svg>

${T(['IRC Traffic Sign Category', 'Shape & Colour', 'Examples (SSC JE PYQs)'], [
  ['Regulatory / Mandatory', 'Circular · Red border (STOP: Octagon, Give Way: Inverted Triangle)', 'Speed limit, No entry, Restriction end, Stop, Give way'],
  ['Warning / Cautionary', 'Equilateral Triangle · Red border, white background', 'Cross road, Side road right, Narrow bridge, Steep hill'],
  ['Informatory / Guide', 'Rectangular · Blue/Green background', 'Hospital, Fuel pump, Direction, Distance'],
])}

${T(['Vehicle Class (IRC Rural PCU)', 'PCU Value', 'Vehicle Class', 'PCU Value'], [
  ['Car / Jeep / Van', '1.0', 'Truck / Bus / Tractor-trailer', '3.0–4.5'],
  ['Motorcycle / Scooter', '0.5', 'Agricultural tractor (rural)', '1.5'],
  ['Auto-rickshaw', '1.0', 'Bullock cart (large/small)', '6.0 / 8.0'],
])}

<h3 data-sec="3. Pavement Design">3. Pavement Design</h3>
${C('Pavements are classified into <b>flexible</b> (bituminous, grain-to-grain load transfer) and <b>rigid</b> (cement concrete, slab/flexural action). SSC JE frequently asks layer names, CBR formula, and Westergaard critical stress locations.')}

<svg viewBox="0 0 680 124" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10" style="display:block;margin:8px auto;max-width:100%;">
  <g transform="translate(24,8)">
    <text x="145" y="12" text-anchor="middle" fill="#1e3a8a" font-weight="700" font-size="11">Flexible Pavement (Bituminous)</text>
    <rect x="10" y="20" width="270" height="20" fill="#1e293b" stroke="#0f172a"/>
    <text x="145" y="34" text-anchor="middle" fill="#fff" font-weight="600">Surface / Wearing Course (Bitumen)</text>
    <rect x="10" y="40" width="270" height="22" fill="#475569" stroke="#0f172a"/>
    <text x="145" y="55" text-anchor="middle" fill="#fff">Base Course (WBM / WMM)</text>
    <rect x="10" y="62" width="270" height="22" fill="#94a3b8" stroke="#0f172a"/>
    <text x="145" y="77" text-anchor="middle" fill="#0f172a">Sub-base Course (GSB)</text>
    <rect x="10" y="84" width="270" height="22" fill="#d97706" fill-opacity="0.35" stroke="#b45309"/>
    <text x="145" y="99" text-anchor="middle" fill="#78350f">Compacted Soil Subgrade</text>
  </g>
  <g transform="translate(376,8)">
    <text x="145" y="12" text-anchor="middle" fill="#14532d" font-weight="700" font-size="11">Rigid Pavement (Cement Concrete)</text>
    <rect x="10" y="20" width="270" height="34" fill="#cbd5e1" stroke="#334155" stroke-width="1.3"/>
    <text x="145" y="41" text-anchor="middle" fill="#0f172a" font-weight="700">CC Slab (M30–M40, Flexural Action)</text>
    <rect x="10" y="54" width="270" height="22" fill="#94a3b8" stroke="#0f172a"/>
    <text x="145" y="69" text-anchor="middle" fill="#0f172a">Sub-base / DLC (150 mm typical)</text>
    <rect x="10" y="76" width="270" height="30" fill="#d97706" fill-opacity="0.35" stroke="#b45309"/>
    <text x="145" y="95" text-anchor="middle" fill="#78350f">Compacted Soil Subgrade (k-value)</text>
  </g>
</svg>

${bento(
  span(6, F('CBR Design Thickness (cm)', '$T = \\sqrt{P}\\sqrt{\\dfrac{1.75}{\\text{CBR}} - \\dfrac{1}{\\pi p}}$', 'Standard load at 2.5 mm = 1370 kg; 5 mm = 2055 kg')),
  span(6, F('Westergaard Critical Combo', 'Summer Mid-day: Edge', 'Night: Corner (load + warping)')),
)}

${VS(
  'Flexible Pavement',
  ['Grain-to-grain load transfer', 'Low initial cost, high maintenance', 'Designed by <b>CBR</b> / IRC:37', 'No temperature/warping joints needed'],
  'Rigid Pavement',
  ['Slab / flexural beam action', 'High initial cost, low maintenance', 'Designed by <b>Westergaard / IRC:58</b>', 'Dowel bars (load transfer) & tie bars (hold slabs)']
)}

<h3 data-sec="4. Bitumen & Aggregate Tests">4. Bitumen & Aggregate Tests</h3>
${C('Tests on bitumen measure consistency, temperature susceptibility, safety, and purity. <b>Cutback bitumen</b> = bitumen + volatile petroleum solvent (e.g., kerosene/naphtha) to reduce viscosity. <b>Bitumen emulsion</b> = bitumen dispersed in water with an emulsifier.')}

${T(['Bitumen Test', 'Apparatus / Property Measured', 'Key Value / Grade'], [
  ['Penetration test', 'Standard needle (100 g, 5 s, 25 °C)', 'Units in 1/10 mm (e.g., 80/100)'],
  ['Ductility test', 'Briquette pulled at 5 cm/min, 27 °C', 'Min 75 cm (cohesion / binding)'],
  ['Softening point', 'Ring & Ball apparatus', '35–70 °C (temperature sensitivity)'],
  ['Flash & Fire point', 'Pensky-Martens closed/open cup', 'Safety; min flash point = 175 °C'],
  ['Viscosity test', 'Orifice viscometer (tar/cutback)', 'Time in sec for 50 mL to flow'],
])}

${T(['Aggregate Test', 'Property Measured', 'IRC Max Limit (Surface)'], [
  ['Los Angeles Abrasion', 'Hardness / wear resistance', '30% (BC), 35% (BM)'],
  ['Aggregate Impact Test', 'Toughness (sudden shock)', '30% (surface course)'],
  ['Crushing Test', 'Strength (gradual compression)', '30% (surface course)'],
  ['Soundness Test (Na₂SO₄)', 'Weathering / durability', '12% loss (5 cycles)'],
  ['Flakiness + Elongation', 'Shape (combined index)', '30% max'],
])}

${trap('Heating <b>asphalt with sand and mineral fillers</b> produces <b>sheet asphalt</b> (or mastic asphalt when rich in bitumen). <b>Kerosene in cutback</b> decreases viscosity and increases workability—ideal for cold-mix/prime coat.')}

<h3 data-sec="5. Railway Engineering">5. Railway Engineering</h3>
${C('Railway track geometry uses exact standard gauges and cant (superelevation) to balance centrifugal force on curves.')}

${T(['Indian Railway Gauge', 'Exact Width (mm)', 'Notes'], [
  ['Broad Gauge (BG)', '1676 mm', '5 ft 6 in (dominant in India)'],
  ['Meter Gauge (MG)', '1000 mm', 'Being converted under Uni-Gauge'],
  ['Narrow Gauge (NG)', '762 mm / 610 mm', 'Hill railways'],
])}

${bento(
  span(4, F('Equilibrium Cant (mm)', '$e = \\dfrac{GV^2}{127R}$', 'G = dynamic gauge (m), V in kmph')),
  span(4, F('Cant Deficiency (D)', '$D = e_{\\text{eq}} - e_{\\text{actual}}$', 'BG max D = 76 mm (normal)')),
  span(4, F('Sleeper Density', '$M + 4 \\text{ to } M + 7$', 'M = rail length in m (13 m BG)')),
)}

${PTS('Rail Selection & Turnouts (Quick Check)', [
  '<b>Factors for rail selection</b>: traffic density, axle load, train speed, gauge, ballast & sleeper spacing (NOT soil colour/aesthetic).',
  '<b>Coning of wheels</b>: 1 in 20 slope prevents lateral slipping and centres the axle.',
  '<b>Turnout</b> = points (switches) + crossing + lead rails. Crossing number <code>N = cot α</code>.',
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Grade Compensation (SSC JE 2024)', 'A hill road has a ruling gradient of 5% and a horizontal curve of radius 70 m. Find the grade compensation.', '<code>GC = (30 + R)/R = (30 + 70)/70 = 1.43%</code>. Check cap: <code>75/R = 75/70 = 1.07%</code>. Take minimum → <b>1.07%</b>. Compensated gradient = <code>5 - 1.07 = 3.93%</code>.')}
${ex('2. Equilibrium Superelevation', 'For a highway curve of R = 200 m and design speed V = 60 kmph, find design superelevation (IRC 75% speed rule).', '<code>e = V² / (225R) = 3600 / (225 × 200) = 0.08 (8%)</code>. Since <code>e &gt; 0.07</code> (plain terrain max), restrict <code>e = 7%</code> and check lateral friction: <code>f = V²/(127R) - 0.07 = 0.142 - 0.07 = 0.072 &lt; 0.15</code> (safe).')}
${ex('3. Greenshields Maximum Flow', 'Free-flow speed is 80 kmph and jam density is 120 veh/km. Find theoretical capacity of the lane.', '<code>q_max = (v_f × k_j) / 4 = (80 × 120) / 4 = 2400 veh/hr</code>.')}
${ex('4. Stopping Sight Distance', 'Find SSD on a level road for V = 65 kmph, reaction time t = 2.5 s, and longitudinal friction f = 0.36.', '<code>SSD = 0.278(65)(2.5) + 65² / (254 × 0.36) = 45.18 + 46.22 = 91.4 m</code>.')}
${ex('5. Bitumen Cutback Statement', 'Statement A: Adding kerosene to bitumen decreases viscosity. Statement B: It makes bitumen harder at room temperature.', '<b>Statement A is true, Statement B is false</b>. Kerosene is a volatile solvent that thins (softens) bitumen for cold application; hardness increases only after the solvent evaporates.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-day rapid scan', [
  '<b>SSD formula</b>: <code>0.278Vt + V² / 254(f ± 0.01n)</code> — uphill is <code>+</code>, downhill is <code>-</code>.',
  '<b>Grade compensation</b>: <code>min((30+R)/R, 75/R)</code> — skip if gradient ≤ 4%.',
  '<b>Superelevation limits</b>: 7% plain, 10% hill, 4% urban; max lateral <code>f = 0.15</code>.',
  '<b>Traffic signs</b>: Mandatory = circle (STOP = octagon, Give Way = inverted triangle); Warning = triangle; Informatory = rectangle.',
  '<b>CBR standard loads</b>: 1370 kg at 2.5 mm, 2055 kg at 5.0 mm.',
  '<b>BG railway gauge</b>: 1676 mm; wheel coning slope = 1 in 20.',
])}
{{CTA}}`
