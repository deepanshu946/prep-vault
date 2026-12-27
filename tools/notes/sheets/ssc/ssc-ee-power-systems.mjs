import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE revision covering power generation, transmission line parameters, cables, insulators, switchgear, relays, circuit breakers, and faults.',
  refs: ['C.L. Wadhwa — Electrical Power Systems', 'V.K. Mehta — Principles of Power System', 'SSC JE Electrical PYQs 2017–2024'],
  scope: 'Generation (412 PYQs), Transmission (10 PYQs), Distribution (8 PYQs), Protection & Switchgear (5 PYQs)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–24)', '435 MCQs — heavily focused on thermal/hydro/nuclear generation, tariffs, transmission, and distribution.'],
  ['Core Focus', 'Plant efficiencies & auxiliaries, load/diversity factors, ABCD parameters, Ferranti/corona/skin effect, string efficiency, CBs & relays.'],
  ['Common Traps', 'Confusing economiser vs air preheater, mixing up skin effect vs proximity effect, forgetting surge impedance is independent of line length.'],
])}
${MAP('Power Systems Concept Map', `<svg viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ps-cmap-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="38" width="112" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="64" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Generation</text>
  <text x="64" y="77" text-anchor="middle" font-size="9" fill="#78350f">Thermal · Hydro · Nuclear</text>
  <line x1="120" y1="65" x2="146" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-cmap-arr)"/>

  <rect x="148" y="38" width="116" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="206" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Transmission</text>
  <text x="206" y="77" text-anchor="middle" font-size="9" fill="#1e3a8a">ABCD · Corona · Ferranti</text>
  <line x1="264" y1="65" x2="290" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-cmap-arr)"/>

  <rect x="292" y="38" width="118" height="54" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="351" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">Cables &amp; Insulators</text>
  <text x="351" y="77" text-anchor="middle" font-size="9" fill="#312e81">Grading · String Eff.</text>
  <line x1="410" y1="65" x2="436" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-cmap-arr)"/>

  <rect x="438" y="38" width="108" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="492" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Distribution</text>
  <text x="492" y="77" text-anchor="middle" font-size="9" fill="#14532d">Radial · Ring · Bus-Bar</text>
  <line x1="546" y1="65" x2="572" y2="65" stroke="#475569" stroke-width="1.5" marker-end="url(#ps-cmap-arr)"/>

  <rect x="574" y="38" width="98" height="54" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="623" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Protection</text>
  <text x="623" y="77" text-anchor="middle" font-size="9" fill="#7f1d1d">Faults · Relays · CBs</text>

  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#64748b">Economics (Load Factor, Diversity Factor, Tariffs) links Generation to Distribution</text>
</svg>`, 'End-to-end SSC JE Power Systems syllabus flow.')}

<h3 data-sec="Power Generation">1. Power Generation (Thermal, Hydro, Nuclear, Renewables)</h3>
${C('Generation accounts for the bulk of SSC JE Power Systems PYQs. Focus on energy conversions, thermodynamic/hydraulic components, overall efficiencies, and base-load vs peak-load suitability.')}
${T(
  ['Plant Type', 'Typical Efficiency', 'Load Role', 'Key Components / Fuel', 'Major Advantage / Limitation'],
  [
    ['<b>Thermal (Coal)</b>', '29–35% (modern ~40%)', 'Base load', 'Boiler, economiser, air preheater, superheater, turbine, condenser', 'Fuel easily stored; low capital cost per kW; high pollution &amp; running cost'],
    ['<b>Hydroelectric</b>', '80–90% (highest)', 'Base &amp; peak', 'Reservoir, dam, surge tank, penstock, Pelton/Francis/Kaplan turbine', 'Zero fuel cost, quick start; high capital cost, site-dependent'],
    ['<b>Nuclear</b>', '30–35%', 'Base load', 'Reactor (U-235/Pu-239), moderator (D2O/graphite), control rods (Cd/B), coolant', 'Tiny fuel mass needed; lowest running cost; radioactive waste disposal'],
    ['<b>Solar PV</b>', '15–22%', 'Peak (daytime)', 'PV cells (Si), inverter, MPPT controller, battery bank', 'Renewable, zero emissions; intermittent, high land requirement'],
    ['<b>Diesel / Gas</b>', '30–40%', 'Peak / standby', 'IC engine / gas turbine, alternator', 'Very fast starting; very high fuel cost per unit'],
  ]
)}
${bento(
  span(6, F('Thermal Auxiliaries', '$\\text{Economiser} \\to \\text{heats feed water}$', 'Uses waste flue gas heat before chimney to raise boiler efficiency.')),
  span(6, F('Hydro Power Equation', '$P = 9.81\\,\\eta\\,Q\\,H \\text{ kW}$', '$Q$: discharge ($\text{m}^3/\text{s}$), $H$: net head (m), $\\eta$: overall efficiency.'))
)}
${key('<b>Boiler auxiliaries order (flue gas path):</b> Furnace → Superheater → Economiser → Air Preheater → Electrostatic Precipitator (ESP) → ID Fan → Chimney. <b>Mechanical draught</b> is independent of atmospheric temperature, whereas <b>natural draught</b> depends on chimney height and temperature difference.')}
${trap('<b>Turbine selection by head:</b> <b>Pelton</b> = high head (&gt;200 m, impulse). <b>Francis</b> = medium head (30–200 m, reaction). <b>Kaplan</b> = low head (&lt;30 m, axial flow). Also, <b>surge tank</b> absorbs water hammer in the penstock when load suddenly drops.')}

<h3 data-sec="Power Grid Flow & Economics">2. Power Grid Flow &amp; Power Plant Economics</h3>
${MAP('Typical AC Power System Single-Line Flow', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ps-grid-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <circle cx="52" cy="54" r="26" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="52" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Gen</text>
  <text x="52" y="64" text-anchor="middle" font-size="8.5" fill="#78350f">11–33 kV</text>
  <line x1="78" y1="54" x2="112" y2="54" stroke="#334155" stroke-width="1.5" marker-end="url(#ps-grid-arr)"/>

  <rect x="114" y="34" width="84" height="40" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="156" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Step-Up TX</text>
  <text x="156" y="64" text-anchor="middle" font-size="8.5" fill="#1e3a8a">Primary TX</text>
  <line x1="198" y1="54" x2="262" y2="54" stroke="#334155" stroke-width="2" marker-end="url(#ps-grid-arr)"/>
  <text x="230" y="45" text-anchor="middle" font-size="8.5" fill="#475569">220/400 kV</text>

  <rect x="264" y="34" width="90" height="40" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="309" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3730a3">Step-Down TX</text>
  <text x="309" y="64" text-anchor="middle" font-size="8.5" fill="#312e81">Sub-TX</text>
  <line x1="354" y1="54" x2="412" y2="54" stroke="#334155" stroke-width="1.5" marker-end="url(#ps-grid-arr)"/>
  <text x="383" y="45" text-anchor="middle" font-size="8.5" fill="#475569">33/66 kV</text>

  <rect x="414" y="34" width="90" height="40" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="459" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Dist. Sub</text>
  <text x="459" y="64" text-anchor="middle" font-size="8.5" fill="#14532d">11 kV Feeder</text>
  <line x1="504" y1="54" x2="554" y2="54" stroke="#334155" stroke-width="1.5" marker-end="url(#ps-grid-arr)"/>
  <text x="529" y="45" text-anchor="middle" font-size="8.5" fill="#475569">11 kV</text>

  <rect x="556" y="34" width="112" height="40" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="612" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">415/230 V</text>
  <text x="612" y="64" text-anchor="middle" font-size="8.5" fill="#334155">3-ph 4-wire Load</text>

  <text x="340" y="102" text-anchor="middle" font-size="9" fill="#64748b">Higher transmission voltage reduces current I and I2R line losses proportionally to 1/V2</text>
</svg>`, 'Standard Indian power system voltage hierarchy from generation to consumer terminals.')}
${bento(
  span(4, F('Load Factor (LF)', '$\\text{LF} = \\dfrac{\\text{Average Load}}{\\text{Maximum Demand}} \\le 1$', 'Higher LF lowers cost per kWh.')),
  span(4, F('Diversity Factor (DF)', '$\\text{DF} = \\dfrac{\\sum \\text{Indiv. Max Demands}}{\\text{Station Max Demand}} > 1$', 'Always greater than 1.')),
  span(4, F('Demand Factor', '$\\text{Dem. F} = \\dfrac{\\text{Max Demand}}{\\text{Connected Load}} \\le 1$', 'Always less than or equal to 1.'))
)}
${bento(
  span(6, F('Plant Capacity Factor (PCF)', '$\\text{PCF} = \\dfrac{\\text{Average Load}}{\\text{Plant Capacity}}$', 'Reserve capacity = Plant Cap. − Max Demand.')),
  span(6, F('Copper Weight vs Voltage', '$W \\propto \\dfrac{1}{V^2 \\cos^2\\phi}$', 'Doubling transmission voltage cuts conductor weight to 1/4.'))
)}

<h3 data-sec="Transmission Lines">3. Transmission Lines (ABCD, Ferranti, Skin, Proximity, Corona)</h3>
${C('Line parameters $R, L, C, G$ determine voltage regulation and power transfer capability. SSC JE classifies lines by length: <b>Short</b> (&lt;80 km, $C$ neglected), <b>Medium</b> (80–240 km, nominal $T$/$\pi$), <b>Long</b> (&gt;240 km, distributed parameters).')}
${bento(
  span(6, F('Two-Port ABCD Relation', '$V_S = A V_R + B I_R,\\quad I_S = C V_R + D I_R$', 'Reciprocity condition: $AD - BC = 1$. Symmetrical: $A = D$.')),
  span(6, F('Surge Impedance &amp; SIL', '$Z_c = \\sqrt{\\dfrac{L}{C}},\\quad \\text{SIL} = \\dfrac{V_L^2}{Z_c}$', 'Overhead lines: $Z_c \\approx 400\\,\\Omega$; cables: $40\\,\\Omega$.'))
)}
${T(
  ['Line Type', 'A = D', 'B (Ω)', 'C (S)', 'Key Note'],
  [
    ['<b>Short (&lt;80 km)</b>', '$1$', '$Z$', '$0$', 'Shunt capacitance neglected'],
    ['<b>Medium (Nominal $\\pi$)</b>', '$1 + YZ/2$', '$Z$', '$Y(1 + YZ/4)$', 'Shunt $Y/2$ at each end'],
    ['<b>Medium (Nominal $T$)</b>', '$1 + YZ/2$', '$Z(1 + YZ/4)$', '$Y$', 'Series $Z/2$ on each side'],
    ['<b>Long (&gt;240 km)</b>', '$\\cosh(\\gamma l)$', '$Z_c\\sinh(\\gamma l)$', '$\\frac{1}{Z_c}\\sinh(\\gamma l)$', '$\\gamma = \\sqrt{zy}$, exact model'],
  ]
)}
${bento(
  span(6, F('Ferranti Effect', '$V_R > V_S$ (no-load/light load)', 'Due to charging current through line inductance; compensated by <b>shunt reactors</b>.')),
  span(6, F('Corona Power Loss', '$P_c \\propto (f+25)(V - V_d)^2 \\sqrt{r/d}$', 'Reduced by larger radius, <b>bundled conductors</b>, and wider spacing.'))
)}
${key('<b>Skin effect:</b> AC current crowds toward conductor surface ($\\delta = 1/\\sqrt{\\pi f \\mu \\sigma}$), raising $R_{ac} > R_{dc}$. Zero at DC. <b>Proximity effect:</b> Alternating magnetic fields of nearby conductors distort current density further. <b>Sag:</b> $S = \\frac{w l^2}{8T}$ (increases with temperature and ice/wind load).')}

<h3 data-sec="Cables, Insulators & Distribution">4. Underground Cables, Insulators &amp; Distribution</h3>
${C('Overhead line insulators are made of porcelain or toughened glass. For suspension insulators, stray capacitance between metal pins and the tower causes <b>unequal voltage distribution</b>, with the unit nearest the conductor carrying the maximum voltage.')}
${MAP('Suspension Insulator String & Stray Capacitance', `<svg viewBox="0 0 680 125" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="30" y="14" width="140" height="10" rx="2" fill="#64748b"/>
  <text x="100" y="10" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">Tower Cross-Arm (Earth)</text>
  <line x1="100" y1="24" x2="100" y2="38" stroke="#334155" stroke-width="2"/>
  <ellipse cx="100" cy="44" rx="28" ry="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="100" y="47" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">C (V1 min)</text>
  <line x1="100" y1="52" x2="100" y2="64" stroke="#334155" stroke-width="2"/>
  <ellipse cx="100" cy="70" rx="28" ry="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="100" y="73" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">C (V2)</text>
  <line x1="100" y1="78" x2="100" y2="90" stroke="#334155" stroke-width="2"/>
  <ellipse cx="100" cy="96" rx="28" ry="8" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <text x="100" y="99" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">C (V3 max)</text>
  <line x1="40" y1="112" x2="165" y2="112" stroke="#dc2626" stroke-width="2.5"/>
  <text x="180" y="115" font-size="9" font-weight="700" fill="#991b1b">HV Line Conductor (V = V1 + V2 + V3)</text>

  <rect x="275" y="22" width="380" height="78" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="465" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">How to Improve String Efficiency</text>
  <text x="295" y="61" font-size="9.5" fill="#334155">1. Use longer cross-arm (reduces stray shunt capacitance C1)</text>
  <text x="295" y="77" font-size="9.5" fill="#334155">2. Capacitance grading (largest C disc placed nearest conductor)</text>
  <text x="295" y="93" font-size="9.5" fill="#334155">3. Guard ring (cancels charging current to tower via equalizing Ic)</text>
</svg>`, 'Voltage stress is highest across the bottom disc nearest the HV line conductor.')}
${bento(
  span(6, F('String Efficiency', '$\\eta_s = \\dfrac{V}{n \\cdot V_n}$', '$n$: number of discs, $V_n$: voltage across bottom disc.')),
  span(6, F('Cable Max Stress &amp; Grading', '$E_{\\max} = \\dfrac{V}{r \\ln(R/r)}$', 'Optimal sheath ratio: $R/r = e \\approx 2.718$.'))
)}
${T(
  ['Distribution System', 'Reliability', 'Cost', 'Key Feature / Use'],
  [
    ['<b>Radial</b>', 'Low (single path)', 'Lowest', 'Simple; any feeder fault blacks out all downstream loads'],
    ['<b>Ring Main</b>', 'High (dual path)', 'Moderate', 'Each consumer fed from two directions; easy fault isolation'],
    ['<b>Interconnected</b>', 'Highest', 'Highest', 'Fed by multiple substations; used in dense metro grids'],
    ['<b>Single Bus-Bar</b>', 'Low', 'Lowest', 'Disadvantage: bus fault shuts down entire substation'],
  ]
)}

<h3 data-sec="Faults, Relays & Circuit Breakers">5. Faults, Relays &amp; Circuit Breakers</h3>
${C('Power system faults are dominated by <b>unsymmetrical</b> faults: <b>Single Line-to-Ground (LG)</b> is the most common (~70–80%), while <b>Three-Phase Symmetrical (LLL)</b> is the rarest (~5%) yet most severe.')}
${MAP('Overlapping Protection Zones in a Substation', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="20" width="150" height="72" rx="14" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="95" y="37" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Zone 1: Generator</text>
  <rect x="140" y="26" width="155" height="60" rx="14" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="217" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Zone 2: Transformer</text>
  <rect x="265" y="20" width="150" height="72" rx="14" fill="#e0e7ff" fill-opacity="0.55" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="340" y="37" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3730a3">Zone 3: Bus-Bar</text>
  <rect x="385" y="26" width="270" height="60" rx="14" fill="#dcfce7" fill-opacity="0.55" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="520" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Zone 4: Transmission Line</text>

  <line x1="40" y1="62" x2="635" y2="62" stroke="#0f172a" stroke-width="2"/>
  <rect x="148" y="54" width="16" height="16" fill="#dc2626" rx="2"/>
  <text x="156" y="84" text-anchor="middle" font-size="8" font-weight="700" fill="#991b1b">CB1</text>
  <rect x="272" y="54" width="16" height="16" fill="#dc2626" rx="2"/>
  <text x="280" y="84" text-anchor="middle" font-size="8" font-weight="700" fill="#991b1b">CB2</text>
  <rect x="392" y="54" width="16" height="16" fill="#dc2626" rx="2"/>
  <text x="400" y="84" text-anchor="middle" font-size="8" font-weight="700" fill="#991b1b">CB3</text>
  <text x="340" y="109" text-anchor="middle" font-size="9" fill="#64748b">Zones overlap around Circuit Breakers (CBs) so no blind spot exists anywhere in the grid</text>
</svg>`, 'Adjacent protection zones overlap at the circuit breaker location for zero unprotected dead zones.')}
${T(
  ['Circuit Breaker Type', 'Arc Quenching Medium', 'Voltage Rating', 'Typical Application'],
  [
    ['<b>Air Break (ACB)</b>', 'Air at atm. pressure', 'Up to 1 kV (LV)', 'LT distribution panels, industrial starters'],
    ['<b>Vacuum (VCB)</b>', 'High vacuum ($10^{-6}$ torr)', '3.3–33 kV (MV)', 'Most popular MV feeder &amp; motor breaker'],
    ['<b>SF6 CB</b>', 'Sulphur hexafluoride gas', '33 kV – 800 kV (EHV)', 'Substations, high dielectric strength (2.5× air)'],
    ['<b>Air Blast (ABCB)</b>', 'High-pressure air blast', '132–400 kV', 'Fast EHV switching (now largely replaced by SF6)'],
  ]
)}
${trap('<b>Relay matching:</b> <b>Buchholz relay</b> = gas-actuated internal fault protection for oil-immersed transformers ONLY. <b>Mho relay</b> = long transmission lines (least affected by power swings). <b>Reactance relay</b> = short lines. <b>Impedance relay</b> = medium lines. <b>Differential (Merz-Price)</b> = generators &amp; transformers.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Load Factor &amp; Average Demand (SSC JE PYQ Archetype)', 'A generating station has a maximum demand of 50 MW and a load factor of 0.6. Find the energy generated in a 24-hour day.', 'Average load $= \\text{LF} \\times \\text{MD} = 0.6 \\times 50 = 30\\text{ MW}$. Energy $= 30\\text{ MW} \\times 24\\text{ h} = \\mathbf{720\\text{ MWh}}$.')}
${ex('2. Hydro Power Plant Output', 'A hydro station operates at a net head of 100 m with a discharge of 10 m³/s and overall efficiency 80%. Find the electrical power output.', '$P = 9.81 \\times \\eta \\times Q \\times H = 9.81 \\times 0.80 \\times 10 \\times 100 = \\mathbf{7848\\text{ kW} \\approx 7.85\\text{ MW}}$.')}
${ex('3. Surge Impedance of a Lossless Line', 'A lossless overhead line has $L = 1.6\\text{ mH/km}$ and $C = 0.01\\,\\mu\\text{F/km}$. Find its surge impedance $Z_c$.', '$Z_c = \\sqrt{L/C} = \\sqrt{(1.6\\times 10^{-3}) / (0.01\\times 10^{-6})} = \\sqrt{1.6\\times 10^5} = \\mathbf{400\\,\\Omega}$. (Independent of line length!)')}
${ex('4. String Efficiency of 3-Disc Suspension Insulator', 'In a 3-disc string rated at 33 kV (phase voltage = $33/\\sqrt{3} = 19.05\\text{ kV}$), the voltage across the bottom disc nearest the conductor is 8 kV. Find the string efficiency.', '$\\eta_s = \\dfrac{V}{n \\cdot V_n} = \\dfrac{19.05}{3 \\times 8} = \\dfrac{19.05}{24} = \\mathbf{79.4\\%}$.')}
${ex('5. Optimal Underground Cable Radius', 'A single-core cable has a sheath inner radius of 2.718 cm. What conductor radius minimizes maximum dielectric stress?', 'For minimum $E_{\\max}$, $R/r = e \\approx 2.718 \\implies r = 2.718 / 2.718 = \\mathbf{1\\text{ cm}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam-day check', [
  'Thermal plant: <b>Economiser</b> heats feedwater; <b>Air preheater</b> heats combustion air; <b>Superheater</b> dries &amp; superheats steam.',
  '<b>Hydro</b> has the highest efficiency (80–90%) and zero fuel cost; <b>Nuclear</b> uses Cd/B control rods and D2O/graphite moderators.',
  '<b>DF &gt; 1</b>, <b>LF ≤ 1</b>, <b>Demand Factor ≤ 1</b>. Doubling transmission voltage cuts copper weight to <b>1/4</b>.',
  '<b>Ferranti effect</b> ($V_R > V_S$ at light load) is corrected by <b>shunt reactors</b>; <b>corona</b> is reduced by <b>bundled conductors</b>.',
  'Bottom insulator disc nearest the conductor carries the <b>maximum voltage</b>; guard ring &amp; capacitance grading improve string efficiency.',
  '<b>LG fault</b> is most common; <b>3-phase symmetrical fault</b> is most severe. <b>SF6</b> is standard for EHV; <b>VCB</b> for MV (3.3–33 kV).',
  '<b>IE Rule 29</b> (Electricity Rules) requires electrical installations to be constructed, installed, protected, worked, and maintained to ensure safety.',
])}
{{CTA}}`
