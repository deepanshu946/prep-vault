import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE revision covering illumination laws and lamps, electric heating & welding, traction speed-time curves, electrolytic processes, domestic/industrial wiring, IE rules, and tendering/costing.',
  refs: ['J.B. Gupta – Utilization of Electric Power & Electric Traction', 'S.L. Uppal – Electrical Wiring, Estimating & Costing', 'IE Rules 1956 & IS 732', 'SSC JE PYQs 2017–2024'],
  scope: 'Illumination (114 PYQs), Estimation & Costing (39 PYQs), Electric Heating & Welding (27 PYQs), Electric Traction (1 PYQ), Electrolytic Processes, IE Rules & Wiring',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–24)', '181 MCQs — Illumination (114), Estimation & Costing (39), Heating & Welding (27), Traction (1)'],
  ['Core Focus', 'Lumen/lux formulas, lamp efficiency & colour, arc/induction/dielectric heating, DC/TIG welding, trapezoidal speed-time, tenders & IE rules'],
  ['Common Traps', 'Mixing candela vs lumen vs lux; cos³θ vs cos²θ; DC vs AC arc welding polarity; earnest money vs security deposit; IE rule clearance heights'],
])}

${MAP('Utilization & Estimation Concept Map', `<svg id="ue-map" viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:Inter,system-ui,sans-serif">
  <defs>
    <marker id="ue-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">Utilization &amp; Estimation (181)</text>
  <line x1="340" y1="42" x2="340" y2="60" stroke="#475569" stroke-width="1.3"/>
  <line x1="68" y1="60" x2="612" y2="60" stroke="#475569" stroke-width="1.3"/>
  <line x1="68" y1="60" x2="68" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#ue-arr)"/>
  <line x1="204" y1="60" x2="204" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#ue-arr)"/>
  <line x1="340" y1="60" x2="340" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#ue-arr)"/>
  <line x1="476" y1="60" x2="476" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#ue-arr)"/>
  <line x1="612" y1="60" x2="612" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#ue-arr)"/>
  <rect x="8" y="78" width="120" height="60" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="68" y="96" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Illumination</text>
  <text x="68" y="112" text-anchor="middle" fill="#334155" font-size="8.8">Lumen · Lux · Lamps</text>
  <text x="68" y="126" text-anchor="middle" fill="#334155" font-size="8.8">MF · UF · Street Light</text>
  <rect x="144" y="78" width="120" height="60" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
  <text x="204" y="96" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">Heating &amp; Welding</text>
  <text x="204" y="112" text-anchor="middle" fill="#334155" font-size="8.8">Resistance · Arc</text>
  <text x="204" y="126" text-anchor="middle" fill="#334155" font-size="8.8">Induction · Dielectric</text>
  <rect x="280" y="78" width="120" height="60" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="340" y="96" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">Electric Traction</text>
  <text x="340" y="112" text-anchor="middle" fill="#334155" font-size="8.8">Speed–Time Curve</text>
  <text x="340" y="126" text-anchor="middle" fill="#334155" font-size="8.8">Adhesion · Braking</text>
  <rect x="416" y="78" width="120" height="60" rx="6" fill="#faf5ff" stroke="#a855f7" stroke-width="1.2"/>
  <text x="476" y="96" text-anchor="middle" fill="#6b21a8" font-size="10.5" font-weight="700">Electrolysis</text>
  <text x="476" y="112" text-anchor="middle" fill="#334155" font-size="8.8">Faraday's Laws</text>
  <text x="476" y="126" text-anchor="middle" fill="#334155" font-size="8.8">Electroplating · Refining</text>
  <rect x="552" y="78" width="120" height="60" rx="6" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="612" y="96" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">Wiring &amp; Costing</text>
  <text x="612" y="112" text-anchor="middle" fill="#334155" font-size="8.8">IE Rules · IS 732</text>
  <text x="612" y="126" text-anchor="middle" fill="#334155" font-size="8.8">Tenders · EMD · Earthing</text>
</svg>`, 'High-weightage map: Illumination alone accounts for ~63% of PYQs, followed by Estimation & Costing (~22%) and Heating & Welding (~15%).')}

<h3 data-sec="Illumination Fundamentals & Laws">1. Illumination Fundamentals &amp; Laws</h3>
${C('Illumination is the luminous flux incident per unit surface area. Visible spectrum spans roughly 380–780 nm; peak human eye sensitivity occurs at 555 nm (greenish-yellow), giving a theoretical maximum luminous efficacy of 683 lm/W.')}
${bento(
  span(4, F('Luminous Flux', '$\\Phi = 4\\pi I$', 'I = luminous intensity (cd); 1 cd = 1 lm/sr')),
  span(4, F('Illumination (Lux)', '$E = \\frac{\\Phi}{A} = \\frac{I}{d^2}$', '1 lux = 1 lm/m² (normal incidence)')),
  span(4, F('Lambert’s Cosine Law', '$E = \\frac{I}{d^2}\\cos\\theta = \\frac{I}{h^2}\\cos^3\\theta$', 'h = vertical mounting height')),
)}
${bento(
  span(6, F('Space-to-Height Ratio', '$\\text{SHR} = \\frac{\\text{Horizontal spacing}}{\\text{Mounting height } h}$', 'Typical 1–1.5 for uniform lighting')),
  span(6, F('Gross Lumens Needed', '$\\Phi_T = \\frac{E \\times A}{\\text{UF} \\times \\text{MF}}$', 'MF = 1/DF (Depreciation Factor > 1)')),
)}
${MAP('Inverse-Square & Lambert’s Cosine Law', `<svg id="ue-illum" viewBox="0 0 680 145" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:Inter,system-ui,sans-serif">
  <defs>
    <marker id="ue-iarr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#d97706"/>
    </marker>
  </defs>
  <line x1="60" y1="122" x2="360" y2="122" stroke="#334155" stroke-width="2"/>
  <circle cx="110" cy="28" r="9" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
  <text x="110" y="14" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="700">Lamp (I cd)</text>
  <line x1="110" y1="37" x2="110" y2="119" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#ue-iarr)"/>
  <text x="96" y="80" text-anchor="end" fill="#475569" font-size="9.5" font-weight="600">h</text>
  <line x1="117" y1="34" x2="268" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#ue-iarr)"/>
  <text x="206" y="68" fill="#b45309" font-size="9.5" font-weight="600">d = h / cos θ</text>
  <path d="M110,60 A26,26 0 0,0 132,48" fill="none" stroke="#dc2626" stroke-width="1.3"/>
  <text x="136" y="64" fill="#dc2626" font-size="9.5" font-weight="700">θ</text>
  <text x="110" y="138" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="600">A (Directly below: E = I/h²)</text>
  <text x="275" y="138" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="600">B (E = I cos³θ / h²)</text>
  <rect x="405" y="20" width="255" height="106" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="532" y="40" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Key Photometric Relations</text>
  <text x="420" y="60" fill="#334155" font-size="9.2">Solid angle ω = A / r² (max 4π sr)</text>
  <text x="420" y="77" fill="#334155" font-size="9.2">MSCP = Total lumens / 4π</text>
  <text x="420" y="94" fill="#334155" font-size="9.2">MHCP = Avg. candle power (horiz.)</text>
  <text x="420" y="111" fill="#334155" font-size="9.2">Reduction factor = MSCP / MHCP</text>
</svg>`, 'Directly beneath the lamp, cos θ = 1; at any horizontal offset x, cos³θ = h³ / (h² + x²)³ᐟ².')}

<h3 data-sec="Electric Lamps & Street Lighting">2. Electric Lamps &amp; Street Lighting</h3>
${T(['Lamp Type', 'Efficacy (lm/W)', 'Colour / Light', 'Start / Key Feature'], [
  ['Incandescent (Tungsten)', '10–18', 'Warm white (2700 K)', 'Instant; gas-filled (Ar/N₂) cuts evaporation'],
  ['Fluorescent (Tube Light)', '50–70', 'Cool white (4000–6500 K)', 'Choke + starter; low-pressure Hg + phosphor'],
  ['High-Pressure Hg Vapour', '40–55', 'Bluish-green / white', '4–6 min warm-up; poor CRI'],
  ['Low-Pressure Na Vapour', '120–180', 'Monochromatic yellow', 'Highest efficacy; worst CRI (monochromatic)'],
  ['High-Pressure Na Vapour', '80–120', 'Golden-white', 'Good efficacy + better colour than LPSV'],
  ['Metal Halide', '70–100', 'Crisp white', 'Stadiums & floodlights; high CRI'],
  ['LED', '90–150+', 'Tunable (2700–6500 K)', 'Longest life (~50,000 h); instant on; DC driven'],
])}
${T(['Street Light Class', 'Average Lux', 'Typical Application (IS 1944)'], [
  ['Class A1', '30 lux', 'Important shopping centres & major road junctions'],
  ['Class A2', '15 lux', 'Main arterial roads with heavy traffic'],
  ['Class B1', '8 lux', 'Secondary roads with moderate traffic'],
  ['Class B2', '4 lux', 'Minor residential roads with light traffic'],
])}
${key('Quality of public lighting depends on <b>luminance level</b>, <b>uniformity</b>, <b>glare control</b>, and <b>visual guidance</b>. Utilization Factor (UF) is usually 0.4–0.6; Maintenance Factor (MF) is 0.6–0.8.')}

<h3 data-sec="Electric Heating">3. Electric Heating</h3>
${C('Electric heating offers clean, stepless temperature control, high efficiency (75–100%), and uniform heat distribution. Heating methods divide by physical mechanism:')}
${T(['Heating Method', 'Principle / Mechanism', 'Frequency / Supply', 'Typical Application & PF'], [
  ['Direct Resistance', 'I²R heat in charge itself', 'AC / DC (low V, high I)', 'Electrode boiler, salt-bath furnace (PF ≈ 1)'],
  ['Indirect Resistance', 'Heating element radiates/convects', 'AC / DC', 'Room heaters, ovens, heat treatment (PF ≈ 1)'],
  ['Direct Arc Furnace', 'Arc strikes charge to electrode', 'Low-V, high-I AC', 'Steel melting; PF ≈ 0.8–0.9 lag'],
  ['Indirect Arc Furnace', 'Arc above charge; heat by radiation', 'Single-phase AC', 'Non-ferrous metals (brass); PF ≈ 0.7 lag'],
  ['Core-type Induction', 'Charge = short-circuited secondary', '50 Hz AC (low freq.)', 'Melting; suffers pinch effect; poor PF'],
  ['Coreless Induction', 'Eddy currents induced directly in charge', 'High freq. (500 Hz–100 kHz)', 'Alloy steels; no core; PF ≈ 0.1–0.3 lag'],
  ['Dielectric Heating', 'Dipole hysteresis in non-metals', 'Very high (10–40 MHz)', 'Plywood gluing, plastic welding, baking'],
])}
${bento(
  span(6, F('Dielectric Loss Power', '$P = 2\\pi f C V^2 \\tan\\delta$', 'Proportional to f and V²')),
  span(6, F('Skin Depth (Induction)', '$\\delta = \\sqrt{\\frac{2\\rho}{\\omega\\mu}}$', 'Higher f → surface hardening')),
)}
${trap('<b>Indirect arc furnace</b> transfers heat to the top layer of the charge by <b>radiation</b> (NOT conduction) and operates at a lagging PF of about <b>0.7</b>. <b>Pinch effect</b> occurs in core-type induction furnaces when high current breaks the molten metal ring.')}

<h3 data-sec="Electric Welding">4. Electric Welding</h3>
${T(['Welding Process', 'Heat Source / Polarity', 'Key Features & Applications'], [
  ['DC Arc Welding', 'DCEN (straight) / DCEP (reverse)', 'DCEN: 67% heat at workpiece (deep penetration); DCEP: 67% at electrode'],
  ['AC Arc Welding', 'Step-down welding transformer', 'No arc blow; cheaper & higher efficiency than DC; coated electrodes'],
  ['TIG (GTAW)', 'Non-consumable W electrode + Ar/He', 'High-precision welds on Al, Mg, stainless steel; no slag'],
  ['MIG (GMAW)', 'Consumable wire + Ar/CO₂ shield', 'Continuous, fast, semi/fully automatic industrial welding'],
  ['Submerged Arc', 'Arc buried under granular flux', 'Very high deposition rate; thick plates; zero spatter/glare'],
  ['Resistance Spot/Seam', 'H = I²Rt under pressure', 'Thin sheet metals (auto bodies, drums); AC low V, high I'],
])}
${bento(
  span(6, F('Welding Heat Generated', '$H = I^2 R t$', 'I in kA, t in cycles for spot welding')),
  span(6, F('Arc Blow', 'Magnetic deflection of DC arc', 'Eliminated by using AC or moving ground clamp')),
)}

<h3 data-sec="Electric Traction">5. Electric Traction</h3>
${C('Urban/suburban railways use frequent stops with high acceleration and braking rates; main-line services have long free-running stretches. DC series motors (or VVVF 3-phase induction motors) are preferred for high starting torque.')}
${MAP('Simplified Trapezoidal Speed–Time Curve', `<svg id="ue-trac" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:Inter,system-ui,sans-serif">
  <defs>
    <marker id="ue-tarr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/>
    </marker>
  </defs>
  <line x1="60" y1="125" x2="620" y2="125" stroke="#0f172a" stroke-width="1.6" marker-end="url(#ue-tarr)"/>
  <line x1="60" y1="125" x2="60" y2="18" stroke="#0f172a" stroke-width="1.6" marker-end="url(#ue-tarr)"/>
  <text x="628" y="129" fill="#0f172a" font-size="10" font-weight="700">t</text>
  <text x="52" y="14" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">v</text>
  <polygon points="60,125 180,38 450,38 560,125" fill="#dbeafe" stroke="none" opacity="0.65"/>
  <polyline points="60,125 180,38 450,38 560,125" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
  <line x1="180" y1="38" x2="180" y2="125" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="450" y1="38" x2="450" y2="125" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="60" y1="38" x2="180" y2="38" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="54" y="42" text-anchor="end" fill="#1e3a8a" font-size="9.5" font-weight="700">Vm</text>
  <text x="120" y="140" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">t1 (Accel. α)</text>
  <text x="315" y="140" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">t2 (Free-running)</text>
  <text x="505" y="140" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">t3 (Braking β)</text>
  <text x="115" y="70" fill="#1e4a8c" font-size="9.2" font-weight="700" transform="rotate(-36 115,70)">α = Vm / t1</text>
  <text x="315" y="78" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Area = Total Distance D</text>
  <text x="515" y="72" fill="#1e4a8c" font-size="9.2" font-weight="700" transform="rotate(38 515,72)">β = Vm / t3</text>
</svg>`, 'For a quadrilateral curve, the flat top slopes down slightly (coasting retardation βc) before final braking β.')}
${bento(
  span(6, F('Distance (Trapezoidal)', '$D = \\frac{V_m}{2}(t_1 + t_3) + V_m t_2$', 'With t1 = Vm/α, t3 = Vm/β')),
  span(6, F('Schedule Speed', '$V_{\\text{sch}} = \\frac{D}{T + T_{\\text{stop}}}$', 'Always less than avg. speed Va = D/T')),
)}
${key('Indian Railways standard traction: <b>25 kV, 50 Hz single-phase AC</b> overhead catenary. Coefficient of adhesion typically μ ≈ 0.25 (dry rail).')}

<h3 data-sec="Electrolytic Processes">6. Electrolytic Processes</h3>
${bento(
  span(6, F('Faraday’s First Law', '$m = Z \\cdot I \\cdot t = Z \\cdot Q$', 'm = mass deposited (g); Z = ECE (g/C)')),
  span(6, F('Faraday’s Second Law', '$\\frac{m_1}{m_2} = \\frac{E_1}{E_2} = \\frac{Z_1}{Z_2}$', 'E = chemical equivalent weight')),
)}
${key('<b>Current efficiency</b> = (actual mass deposited) / (theoretical mass from Faraday’s law) × 100%. <b>Energy efficiency</b> = (theoretical voltage) / (actual voltage) × current efficiency. Power supply is always low-voltage, high-current <b>DC</b>.')}

<h3 data-sec="Wiring, Estimation, IE Rules & Costing">7. Wiring, Estimation, IE Rules &amp; Costing</h3>
${C('Internal wiring follows <b>IS 732</b> and the <b>IE Rules 1956</b>. Lighting & fan sub-circuits are limited to <b>10 points or 800 W</b>; power sub-circuits to <b>2 points or 3000 W</b>.')}
${MAP('Domestic Internal Wiring Layout (Single-Line)', `<svg id="ue-wire" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:Inter,system-ui,sans-serif">
  <defs>
    <marker id="ue-warr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="12" y="34" width="76" height="44" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="1.3"/>
  <text x="50" y="53" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Energy</text>
  <text x="50" y="66" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Meter</text>
  <line x1="88" y1="56" x2="118" y2="56" stroke="#475569" stroke-width="1.5" marker-end="url(#ue-warr)"/>
  <rect x="120" y="34" width="84" height="44" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="162" y="53" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="700">Main Switch</text>
  <text x="162" y="66" text-anchor="middle" fill="#92400e" font-size="8.8">(DPIC + Fuse)</text>
  <line x1="204" y1="56" x2="234" y2="56" stroke="#475569" stroke-width="1.5" marker-end="url(#ue-warr)"/>
  <rect x="236" y="34" width="90" height="44" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="281" y="53" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">Distribution</text>
  <text x="281" y="66" text-anchor="middle" fill="#1e3a8a" font-size="8.8">Board (MCB)</text>
  <line x1="326" y1="45" x2="368" y2="30" stroke="#475569" stroke-width="1.3" marker-end="url(#ue-warr)"/>
  <line x1="326" y1="67" x2="368" y2="82" stroke="#475569" stroke-width="1.3" marker-end="url(#ue-warr)"/>
  <rect x="370" y="10" width="145" height="36" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="442" y="26" text-anchor="middle" fill="#166534" font-size="9.2" font-weight="700">Light / Fan Sub-circuit</text>
  <text x="442" y="39" text-anchor="middle" fill="#334155" font-size="8.4">Max 10 pts / 800 W · 1.5 mm²</text>
  <rect x="370" y="66" width="145" height="36" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="442" y="82" text-anchor="middle" fill="#991b1b" font-size="9.2" font-weight="700">Power Sub-circuit</text>
  <text x="442" y="95" text-anchor="middle" fill="#334155" font-size="8.4">Max 2 pts / 3000 W · 4 mm²</text>
  <line x1="515" y1="28" x2="552" y2="28" stroke="#16a34a" stroke-width="1.3" marker-end="url(#ue-warr)"/>
  <line x1="515" y1="84" x2="552" y2="84" stroke="#dc2626" stroke-width="1.3" marker-end="url(#ue-warr)"/>
  <rect x="554" y="12" width="114" height="32" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1"/>
  <text x="611" y="32" text-anchor="middle" fill="#0f172a" font-size="9">Lamps · Fans · 5 A</text>
  <rect x="554" y="68" width="114" height="32" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1"/>
  <text x="611" y="88" text-anchor="middle" fill="#0f172a" font-size="9">15 A Socket / AC</text>
</svg>`, 'Always mount switches on the phase (live) wire, never neutral. Energy meter is installed before the main switch.')}

${T(['IE Rule / Standard', 'Key Requirement (SSC High-Yield)'], [
  ['Rule 32', 'Neutral must NOT be cut by single-pole switch/fuse'],
  ['Rule 48', 'Leakage current ≤ 1/5000 of full-load current'],
  ['Rule 54', 'Voltage variation: ±6% (LV/MV), +6% / −9% (HV), +10% / −12.5% (EHV)'],
  ['Rule 77', 'Minimum ground clearance (across road): LV/MV 5.8 m, HV (11 kV) 6.1 m'],
  ['Rule 85', 'Max span between overhead supports ≤ 67 m (unless specially permitted)'],
  ['Switchboard height', '1.3–1.5 m above floor; ceiling fan height 2.5–3.0 m above floor'],
  ['Earth resistance', '≤ 1 Ω (substations), ≤ 5 Ω (domestic/small installations)'],
])}

${VS(
  ['Earnest Money Deposit (EMD)', ['Guarantee submitted WITH the tender', 'Typically 1–2% of estimated cost', 'Forfeited if bidder withdraws/refuses work', 'Refunded to unsuccessful bidders']],
  ['Security Deposit (SD)', ['Deposited AFTER tender acceptance', 'Typically 5–10% of contract value', 'Covers workmanship/defect liability period', 'Released after completion & warranty']],
)}
${trap('<b>Open tender</b> is invited by public advertisement so any qualified contractor with finance and experience can bid. <b>Limited/selective tender</b> is sent only to pre-qualified contractors. <b>Overhead/contingencies</b> add ~3–5% to material + labour cost.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Internal Wiring Load Current (SSC JE 2024)',
  'If the connected load in an internal wiring estimate is 2 kW and the supply voltage is 240 V (unity PF), what is the maximum load current?',
  'Using $I = \\frac{P}{V \\cos\\phi} = \\frac{2000}{240 \\times 1} = 8.33\\text{ A}$. Hence a 15 A / 16 A MCB or main switch rating is selected.'
)}
${ex('2. Illumination at a Point (Inverse-Square & Cosine Law)',
  'A 400 cd lamp is suspended 4 m above a flat table. Find the illumination directly below it and 3 m horizontally away.',
  'Directly below: $E_A = \\frac{I}{h^2} = \\frac{400}{16} = 25\\text{ lux}$. At $x = 3\\text{ m}$: $d = \\sqrt{4^2 + 3^2} = 5\\text{ m}$, $\\cos\\theta = 4/5$, so $E_B = \\frac{400}{25} \\times \\frac{4}{5} = 12.8\\text{ lux}$.'
)}
${ex('3. Room Lighting Design (Gross Lumens)',
  'A hall of $20\\text{ m} \\times 10\\text{ m}$ needs 150 lux. If UF = 0.5 and MF = 0.75, how many 4000 lm LED fixtures are required?',
  '$\\Phi_T = \\frac{E \\cdot A}{\\text{UF} \\cdot \\text{MF}} = \\frac{150 \\times 200}{0.5 \\times 0.75} = 80{,}000\\text{ lm}$. Number of lamps $= \\frac{80{,}000}{4000} = 20$ fixtures.'
)}
${ex('4. Indirect Arc Furnace & Tender Terms (SSC JE 2024)',
  'In an indirect arc furnace, how is heat transferred to the charge and what is its typical power factor? Also identify the guarantee submitted with a tender.',
  'Heat transfers by <b>radiation</b>; power factor is about <b>0.7 lagging</b>. The guarantee submitted with a tender to enter into an agreement upon acceptance is <b>Earnest Money Deposit (EMD)</b>.'
)}
${ex('5. Faraday’s Law of Electrolysis',
  'A current of 10 A flows for 30 minutes through a copper sulphate bath ($Z = 0.000329\\text{ g/C}$). Find the mass of copper deposited.',
  '$Q = I t = 10 \\times (30 \\times 60) = 18{,}000\\text{ C}$. Mass $m = Z Q = 0.000329 \\times 18{,}000 = 5.92\\text{ g}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Rapid SSC JE Revision Check', [
  'Peak eye sensitivity at 555 nm (683 lm/W max); 1 lux = 1 lm/m²; Lambert’s cosine law uses cos³θ when expressed with vertical height h.',
  'LPSV = highest efficacy (monochromatic yellow, worst CRI); Class A1 street lighting = 30 lux, A2 = 15 lux.',
  'Indirect arc furnace: radiation heat transfer, PF ≈ 0.7 lag. Dielectric heating: 10–40 MHz, P ∝ f V². Coreless induction: no pinch effect.',
  'DCEN (straight polarity) = 67% heat at workpiece; AC arc welding eliminates arc blow; TIG uses non-consumable W + Ar/He.',
  'Trapezoidal speed-time: Area = D = ½ Vm (t1 + t3) + Vm t2; schedule speed always < average speed.',
  'Faraday’s law: m = ZIt. Domestic light sub-circuit ≤ 10 pts / 800 W; power sub-circuit ≤ 2 pts / 3000 W.',
  'IE Rule 32 (never switch neutral), Rule 48 (leakage ≤ I_FL/5000), Rule 54 (LV ±6%), Rule 77 (5.8 m LV across road).',
  'EMD (1–2%, with tender) vs Security Deposit (5–10%, after acceptance). Open tender = public advertisement.',
])}
{{CTA}}`
