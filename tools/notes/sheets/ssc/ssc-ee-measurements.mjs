import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE revision sheet for Electrical Measurements: analog meters, wattmeters & 2-wattmeter method, energy meters, DC/AC bridges, CRO, instrument transformers, and error analysis.',
  refs: ['A. K. Sawhney — Electrical & Electronic Measurements', 'SSC JE EE PYQs 2017–2024 (170 questions)'],
  scope: 'Ammeters & voltmeters (125 PYQs), wattmeters & energy meters (31 PYQs), bridges (11 PYQs), instrument transformers (3 PYQs), errors & CRO',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '170 tagged SSC JE EE questions (2017–2024) — all MCQ; ~74% from Ammeters/Voltmeters & CRO.'],
  ['Focus', 'Meter scale/supply/damping, shunt & multiplier extension, 2-wattmeter PF cases, creeping in energy meters, bridge applications.'],
  ['Traps', 'PMMC on AC reads zero (average); MI reads RMS on AC/DC; CT secondary must NEVER be open-circuited; Hay bridge is for high Q (>10).'],
])}

${MAP('Measurements Concept Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electrical Measurements Concept Map">
  <defs>
    <marker id="meas-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">Electrical Measurements</text>
  <line x1="340" y1="42" x2="340" y2="62" stroke="#475569" stroke-width="1.5"/>
  <line x1="70" y1="62" x2="610" y2="62" stroke="#475569" stroke-width="1.5"/>
  <line x1="70" y1="62" x2="70" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#meas-map-arr)"/>
  <line x1="205" y1="62" x2="205" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#meas-map-arr)"/>
  <line x1="340" y1="62" x2="340" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#meas-map-arr)"/>
  <line x1="475" y1="62" x2="475" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#meas-map-arr)"/>
  <line x1="610" y1="62" x2="610" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#meas-map-arr)"/>
  <rect x="10" y="80" width="120" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="70" y="99" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Errors &amp; Range</text>
  <text x="70" y="114" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Limiting, Gaussian</text>
  <text x="70" y="127" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Shunt &amp; Multiplier</text>
  <rect x="145" y="80" width="120" height="58" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="205" y="99" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Analog Meters</text>
  <text x="205" y="114" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">PMMC, MI, Dynamo</text>
  <text x="205" y="127" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Induction, Electro</text>
  <rect x="280" y="80" width="120" height="58" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="340" y="99" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Power &amp; Energy</text>
  <text x="340" y="114" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">2-Wattmeter Method</text>
  <text x="340" y="127" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Creeping &amp; Braking</text>
  <rect x="415" y="80" width="120" height="58" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="475" y="99" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">DC &amp; AC Bridges</text>
  <text x="475" y="114" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Wheatstone, Kelvin</text>
  <text x="475" y="127" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Maxwell, Schering, Wien</text>
  <rect x="550" y="80" width="120" height="58" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="610" y="99" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">CRO &amp; CT/PT</text>
  <text x="610" y="114" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Lissajous Figures</text>
  <text x="610" y="127" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Ratio &amp; Phase Error</text>
</svg>`, 'Exam blueprint covering all 170 SSC JE EE Measurements PYQs (2017–2024).')}

<h3 data-sec="1. Errors & Range Extension">1. Errors &amp; Range Extension</h3>
${C('Measurement accuracy is closeness to the true value; precision is repeatability of readings. Systematic errors (instrumental, environmental, observational) can be minimized by calibration, while random errors are analyzed statistically.')}
${bento(
  span(4, F('Relative Static Error', '$\\varepsilon_r = \\frac{A_m - A_t}{A_t} \\times 100\\%$', 'Measured minus true')),
  span(4, F('Limiting Error (Product)', '$\\frac{\\Delta y}{y} = \\frac{\\Delta x_1}{x_1} + \\frac{\\Delta x_2}{x_2}$', 'Worst-case sum')),
  span(4, F('Standard Deviation', '$\\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n-1}}$', 'Random spread')),
)}
${bento(
  span(6, F('Ammeter Shunt Resistance', '$R_{sh} = \\frac{R_m}{m - 1}, \\quad m = \\frac{I}{I_m}$', 'Swamping resistor cuts temp. error')),
  span(6, F('Voltmeter Series Multiplier', '$R_{se} = R_m(m - 1), \\quad m = \\frac{V}{V_m}$', 'Sensitivity $S = 1/I_{fs}$ ($\Omega$/V)')),
)}
${key('For frequency-independent range extension of an <b>MI ammeter</b>, match the time constant of the shunt to the meter coil: $\\frac{L_{sh}}{R_{sh}} = \\frac{L_m}{R_m}$.')}
${trap('A meter with high precision need NOT be accurate (e.g., consistent zero-offset error). Also, sensitivity of a voltmeter is constant only for linear (PMMC) scales.')}

<h3 data-sec="2. Analog Indicating Instruments">2. Analog Indicating Instruments</h3>
${C('Every deflecting instrument needs three torques: <b>deflecting torque</b> ($T_d$), <b>controlling torque</b> ($T_c$, spring or gravity), and <b>damping torque</b> ($T_D$, air friction, fluid friction, or eddy current). Spring control gives a uniform scale when $T_d \\propto I$; gravity control gives $T_c \\propto \\sin\\theta$ (non-uniform scale, vertical mounting only).')}

${T(
  ['Instrument', 'Supply', 'Scale', 'Torque $T_d$', 'Damping', 'Key Feature'],
  [
    ['<b>PMMC</b>', 'DC only', 'Uniform', '$T_d \\propto I$', 'Eddy current', 'Most accurate, low power loss'],
    ['<b>Moving Iron (MI)</b>', 'AC &amp; DC', 'Non-uniform ($\\theta \\propto I^2$)', '$T_d \\propto I^2 \\frac{dL}{d\\theta}$', 'Air friction', 'Reads RMS; cheap, rugged'],
    ['<b>Electrodynamometer</b>', 'AC &amp; DC', 'Non-uniform (ammeter/voltmeter); Uniform (wattmeter)', '$T_d \\propto I_1 I_2 \\frac{dM}{d\\theta}$', 'Air friction', 'Standard transfer instrument'],
    ['<b>Induction Type</b>', 'AC only', 'Non-uniform / Linear', '$T_d \\propto \\Phi_1 \\Phi_2 \\sin\\alpha$', 'Eddy current', 'Mainly energy &amp; wattmeters'],
    ['<b>Electrostatic</b>', 'AC &amp; DC', 'Non-uniform ($\\theta \\propto V^2$)', '$T_d \\propto V^2 \\frac{dC}{d\\theta}$', 'Air friction', 'Voltmeter only; high impedance'],
  ]
)}

<div style="margin:12px 0;text-align:center;">
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Meter Scale Comparison">
  <rect x="8" y="8" width="212" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="114" y="28" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">PMMC (Uniform Scale)</text>
  <line x1="28" y1="82" x2="200" y2="82" stroke="#1e40af" stroke-width="2.5"/>
  <line x1="28" y1="72" x2="28" y2="88" stroke="#1e40af" stroke-width="2"/>
  <line x1="71" y1="72" x2="71" y2="88" stroke="#1e40af" stroke-width="2"/>
  <line x1="114" y1="72" x2="114" y2="88" stroke="#1e40af" stroke-width="2"/>
  <line x1="157" y1="72" x2="157" y2="88" stroke="#1e40af" stroke-width="2"/>
  <line x1="200" y1="72" x2="200" y2="88" stroke="#1e40af" stroke-width="2"/>
  <text x="28" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">0</text>
  <text x="71" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">25</text>
  <text x="114" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">50</text>
  <text x="157" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">75</text>
  <text x="200" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">100</text>
  <text x="114" y="121" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">DC only • Avg value • Eddy damping</text>

  <rect x="234" y="8" width="212" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="28" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">MI / Dynamo (Square-Law)</text>
  <line x1="254" y1="82" x2="426" y2="82" stroke="#047857" stroke-width="2.5"/>
  <line x1="254" y1="72" x2="254" y2="88" stroke="#047857" stroke-width="2"/>
  <line x1="265" y1="72" x2="265" y2="88" stroke="#047857" stroke-width="2"/>
  <line x1="297" y1="72" x2="297" y2="88" stroke="#047857" stroke-width="2"/>
  <line x1="351" y1="72" x2="351" y2="88" stroke="#047857" stroke-width="2"/>
  <line x1="426" y1="72" x2="426" y2="88" stroke="#047857" stroke-width="2"/>
  <text x="254" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">0</text>
  <text x="268" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">25</text>
  <text x="297" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">50</text>
  <text x="351" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">75</text>
  <text x="426" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">100</text>
  <text x="340" y="121" text-anchor="middle" fill="#047857" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">AC/DC • Cramped at start • Air damping</text>

  <rect x="460" y="8" width="212" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="566" y="28" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Electrodynamometer Wattmeter</text>
  <line x1="480" y1="82" x2="652" y2="82" stroke="#b45309" stroke-width="2.5"/>
  <line x1="480" y1="72" x2="480" y2="88" stroke="#b45309" stroke-width="2"/>
  <line x1="523" y1="72" x2="523" y2="88" stroke="#b45309" stroke-width="2"/>
  <line x1="566" y1="72" x2="566" y2="88" stroke="#b45309" stroke-width="2"/>
  <line x1="609" y1="72" x2="609" y2="88" stroke="#b45309" stroke-width="2"/>
  <line x1="652" y1="72" x2="652" y2="88" stroke="#b45309" stroke-width="2"/>
  <text x="480" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">0</text>
  <text x="523" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">25</text>
  <text x="566" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">50</text>
  <text x="609" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">75</text>
  <text x="652" y="102" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">100</text>
  <text x="566" y="121" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">AC/DC • Linear (cos phi) • Air damping</text>
</svg>
</div>

<h3 data-sec="3. Wattmeter & Two-Wattmeter Method">3. Wattmeter &amp; Two-Wattmeter Method</h3>
${C('For a balanced 3-phase load (star or delta) using the <b>two-wattmeter method</b>, total active power is always $P = W_1 + W_2$. Reactive power is $Q = \\sqrt{3}(W_1 - W_2)$. For low power-factor loads, use an <b>LPF wattmeter</b> with compensating coil.')}
${bento(
  span(4, F('Wattmeter Readings', '$W_{1,2} = V_L I_L \\cos(30^\\circ \\mp \\phi)$', 'Balanced 3-phase load')),
  span(4, F('Total Power &amp; Reactive', '$P = W_1+W_2,\\; Q = \\sqrt{3}(W_1-W_2)$', 'Valid for balanced load')),
  span(4, F('Power Factor Formula', '$\\tan\\phi = \\sqrt{3}\\,\\frac{W_1 - W_2}{W_1 + W_2}$', '$\\cos\\phi = \\cos(\\tan^{-1}\\tan\\phi)$')),
)}

<div style="margin:12px 0;text-align:center;">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two Wattmeter Reading vs Power Factor">
  <rect x="65" y="18" width="560" height="128" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="65" y1="82" x2="625" y2="82" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="58" y="86" text-anchor="end" fill="#475569" font-size="10" font-family="system-ui,sans-serif">0</text>
  <text x="58" y="28" text-anchor="end" fill="#475569" font-size="10" font-family="system-ui,sans-serif">+1</text>
  <text x="58" y="142" text-anchor="end" fill="#475569" font-size="10" font-family="system-ui,sans-serif">-0.5</text>
  <!-- W1 curve: cos(30-phi) from phi=0 (0.866) to phi=90 (0.5) -->
  <path d="M 65 34 Q 250 18 345 24 Q 485 34 625 56" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <!-- W2 curve: cos(30+phi) from phi=0 (0.866) to phi=60 (0) to phi=90 (-0.5) -->
  <path d="M 65 34 Q 230 56 390 82 Q 510 104 625 128" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <!-- Key vertical markers -->
  <line x1="65" y1="18" x2="65" y2="146" stroke="#94a3b8" stroke-width="1"/>
  <line x1="252" y1="18" x2="252" y2="146" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="390" y1="18" x2="390" y2="146" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="625" y1="18" x2="625" y2="146" stroke="#94a3b8" stroke-width="1"/>
  <circle cx="65" cy="34" r="3.5" fill="#0f172a"/>
  <circle cx="390" cy="82" r="3.5" fill="#dc2626"/>
  <text x="65" y="162" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">PF=1 (0 deg)</text>
  <text x="252" y="162" text-anchor="middle" fill="#0f172a" font-size="9.5" font-family="system-ui,sans-serif">PF=0.866 (30 deg)</text>
  <text x="390" y="162" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">PF=0.5 (60 deg)</text>
  <text x="625" y="162" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">PF=0 (90 deg)</text>
  <text x="150" y="29" fill="#2563eb" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">W1 (positive)</text>
  <text x="485" y="118" fill="#dc2626" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">W2 (negative for PF &lt; 0.5)</text>
  <text x="345" y="179" text-anchor="middle" fill="#475569" font-size="9.5" font-family="system-ui,sans-serif">At PF = 1: W1 = W2 | At PF = 0.5: W2 = 0 | At PF = 0: W1 = -W2 (total P = 0)</text>
</svg>
</div>

<h3 data-sec="4. Energy Meter (Induction Type)">4. Energy Meter (Induction Type)</h3>
${C('The single-phase induction energy meter integrates power over time ($E = \\int P\\,dt$). A <b>permanent braking magnet</b> creates eddy currents in the aluminum disc so that braking torque $T_b \\propto N$ balances driving torque $T_d \\propto P$, making disc speed proportional to power.')}
${bento(
  span(6, F('Meter Constant', '$K = \\frac{\\text{Revolutions}}{\\text{kWh}}$', 'Actual revolutions = $K \\times E_{\\text{kWh}}$')),
  span(6, F('Error at No-Load (Creeping)', 'Slow disc rotation with pressure coil only', 'Prevented by <b>2 opposite holes</b> in disc')),
)}
${key('<b>Lag adjustment</b> (shading band / copper ring on shunt magnet) keeps the shunt magnet flux exactly $90^\\circ$ behind supply voltage so the meter reads accurately at low lagging power factors.')}
${trap('Do NOT confuse <b>creeping prevention</b> (2 diametrically opposite holes drilled in the aluminum disc) with <b>friction compensation</b> (shading loop on the central limb of the shunt magnet).')}

<h3 data-sec="5. DC & AC Bridges">5. DC &amp; AC Bridges</h3>
${C('Bridges compare an unknown impedance against known standards at null deflection (detector current = 0), making the measurement independent of supply voltage variations.')}
${T(
  ['Bridge', 'Measures', 'Best Range / Condition', 'Key Formula / Feature'],
  [
    ['<b>Wheatstone</b>', 'Medium resistance', '$1\\,\\Omega$ to $100\\,\\text{k}\\Omega$', '$R_x = R_3 (R_2 / R_1)$'],
    ['<b>Kelvin Double</b>', 'Low resistance', '$< 1\\,\\Omega$ (contact/lead errors)', 'Eliminates lead &amp; contact resistance'],
    ['<b>Megohm / Megger</b>', 'High resistance', '$> 100\\,\\text{k}\\Omega$ (insulation)', 'Uses guard terminal for leakage'],
    ['<b>Maxwell Ind.-Cap.</b>', 'Inductance $L$', 'Medium $Q$ ($1 < Q < 10$)', '$L_x = R_2 R_3 C_4$ (freq. independent)'],
    ['<b>Hay</b>', 'Inductance $L$', 'High $Q$ ($Q > 10$)', 'Series $R_4 C_4$ branch'],
    ['<b>Anderson</b>', 'Inductance $L$', 'Low $Q$ ($Q < 1$)', 'Most accurate for low $Q$ coils'],
    ['<b>Schering</b>', 'Capacitance &amp; $\\tan\\delta$', 'Dielectric loss, HV cables', 'Measures dissipation factor $D = \\tan\\delta$'],
    ['<b>Wien</b>', 'Frequency $f$', 'Audio frequency (kHz)', '$f = \\frac{1}{2\\pi R C}$'],
  ]
)}

<div style="margin:12px 0;text-align:center;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="General Four-Arm AC Bridge Schematic">
  <defs>
    <marker id="meas-br-dot" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="5" markerHeight="5">
      <circle cx="4" cy="4" r="3" fill="#0f172a"/>
    </marker>
  </defs>
  <!-- Diamond arms -->
  <line x1="190" y1="75" x2="340" y2="20" stroke="#1e293b" stroke-width="2"/>
  <line x1="340" y1="20" x2="490" y2="75" stroke="#1e293b" stroke-width="2"/>
  <line x1="190" y1="75" x2="340" y2="130" stroke="#1e293b" stroke-width="2"/>
  <line x1="340" y1="130" x2="490" y2="75" stroke="#1e293b" stroke-width="2"/>
  <!-- Detector branch -->
  <line x1="340" y1="20" x2="340" y2="57" stroke="#7c3aed" stroke-width="2"/>
  <line x1="340" y1="93" x2="340" y2="130" stroke="#7c3aed" stroke-width="2"/>
  <circle cx="340" cy="75" r="18" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
  <text x="340" y="79" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="700" font-family="system-ui,sans-serif">D</text>
  <!-- Impedance boxes -->
  <rect x="237" y="34" width="52" height="24" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="263" y="50" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Z1</text>
  <rect x="391" y="34" width="52" height="24" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="417" y="50" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Z2</text>
  <rect x="237" y="92" width="52" height="24" rx="4" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="263" y="108" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Z3</text>
  <rect x="391" y="92" width="52" height="24" rx="4" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="417" y="108" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Z4</text>
  <!-- Supply leads -->
  <line x1="120" y1="75" x2="190" y2="75" stroke="#0f172a" stroke-width="2"/>
  <line x1="490" y1="75" x2="560" y2="75" stroke="#0f172a" stroke-width="2"/>
  <text x="112" y="79" text-anchor="end" fill="#0f172a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">AC/DC</text>
  <text x="568" y="79" text-anchor="start" fill="#0f172a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Supply</text>
  <text x="340" y="149" text-anchor="middle" fill="#334155" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Balance condition: Z1 Z4 = Z2 Z3  (Magnitude &amp; Phase: theta1 + theta4 = theta2 + theta3)</text>
</svg>
</div>

<h3 data-sec="6. CRO & Instrument Transformers (CT/PT)">6. CRO &amp; Instrument Transformers (CT/PT)</h3>
${C('A <b>Cathode Ray Oscilloscope (CRO)</b> uses an electron gun (cathode, control grid, focusing &amp; accelerating anodes), vertical/horizontal electrostatic deflection plates, and a phosphor fluorescent screen. Using <b>Lissajous figures</b>, frequency ratio is $\\frac{f_y}{f_x} = \\frac{\\text{Horizontal tangencies}}{\\text{Vertical tangencies}}$ and phase angle is $\\sin\\phi = \\frac{y_1}{y_2}$.')}

<div style="margin:12px 0;text-align:center;">
<svg viewBox="0 0 680 110" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CRO Cathode Ray Tube Block Diagram">
  <defs>
    <marker id="meas-cro-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="18" y="24" width="110" height="52" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="73" y="46" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Electron Gun</text>
  <text x="73" y="62" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Produces beam</text>
  <line x1="128" y1="50" x2="156" y2="50" stroke="#475569" stroke-width="1.8" marker-end="url(#meas-cro-arr)"/>

  <rect x="158" y="24" width="110" height="52" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="213" y="46" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Y-Plates (Vert)</text>
  <text x="213" y="62" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Input signal V(t)</text>
  <line x1="268" y1="50" x2="296" y2="50" stroke="#475569" stroke-width="1.8" marker-end="url(#meas-cro-arr)"/>

  <rect x="298" y="24" width="110" height="52" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="353" y="46" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">X-Plates (Horiz)</text>
  <text x="353" y="62" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Sawtooth sweep</text>
  <line x1="408" y1="50" x2="436" y2="50" stroke="#475569" stroke-width="1.8" marker-end="url(#meas-cro-arr)"/>

  <rect x="438" y="24" width="110" height="52" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="493" y="46" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Trigger Circuit</text>
  <text x="493" y="62" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Syncs sweep</text>
  <line x1="548" y1="50" x2="574" y2="50" stroke="#475569" stroke-width="1.8" marker-end="url(#meas-cro-arr)"/>

  <rect x="576" y="24" width="88" height="52" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="620" y="46" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">CRT Screen</text>
  <text x="620" y="62" text-anchor="middle" fill="#334155" font-size="9" font-family="system-ui,sans-serif">Phosphor glow</text>
  <text x="340" y="96" text-anchor="middle" fill="#475569" font-size="9.5" font-family="system-ui,sans-serif">CRO cannot directly measure DC power or resistance without external transducer/shunt.</text>
</svg>
</div>

${bento(
  span(6, F('CT Nominal Ratio', '$K_n = \\frac{I_p}{I_s}$ (std $I_s = 5\\,\\text{A}$ or $1\\,\\text{A}$)', 'Primary = 1–few turns; secondary = many')),
  span(6, F('PT Nominal Ratio', '$K_n = \\frac{V_p}{V_s}$ (std $V_s = 110\\,\\text{V}$)', 'Steps down HV for voltmeters/relays')),
)}
${trap('<b>NEVER open-circuit the secondary of a CT</b> while primary carries current: without secondary opposing flux, core flux saturates, causing dangerously high induced secondary voltage and severe core heating/insulation failure.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. MI Ammeter Shunt (SSC JE 2024)',
  'A moving iron ammeter (0–1 A) has $R_m = 50\\,\\text{m}\\Omega$ and $L_m = 0.1\\,\\text{mH}$. Find shunt resistance $R_{sh}$ and inductance $L_{sh}$ to extend its range to 0–10 A for all frequencies.',
  'Multiplier $m = 10/1 = 10$. $R_{sh} = \\frac{R_m}{m-1} = \\frac{50}{9} \\approx 5.56\\,\\text{m}\\Omega$. For frequency independence: $\\frac{L_{sh}}{R_{sh}} = \\frac{L_m}{R_m} \\Rightarrow L_{sh} = \\frac{0.1}{9} \\approx 0.011\\,\\text{mH}$.')}

${ex('2. Two-Wattmeter Method (SSC JE 2023)',
  'Two wattmeters connected to a balanced 3-phase inductive load read $W_1 = 2000\\,\\text{W}$ and $W_2 = 1000\\,\\text{W}$. Find the total power and power factor.',
  '$P = W_1 + W_2 = 3000\\,\\text{W}$. $\\tan\\phi = \\sqrt{3}\\frac{2000-1000}{2000+1000} = \\frac{\\sqrt{3}}{3} = \\frac{1}{\\sqrt{3}} \\Rightarrow \\phi = 30^\\circ$. Hence $\\text{PF} = \\cos 30^\\circ = 0.866$ lagging.')}

${ex('3. Energy Meter Creeping (SSC JE 2024)',
  'In a single-phase induction energy meter, the aluminum disc rotates slowly even when the load is zero. What is this defect and how is it prevented?',
  'This defect is <b>creeping</b> (due to over-compensation of friction or stray voltage). It is prevented by drilling <b>two diametrically opposite holes</b> in the aluminum disc.')}

${ex('4. AC Bridge Selection (SSC JE 2024)',
  'Which bridge is best suited to measure (a) inductance of a high-Q coil ($Q > 10$), (b) dielectric loss of a capacitor, and (c) low resistance ($< 1\\,\\Omega$)?',
  '(a) <b>Hay bridge</b> (high $Q$), (b) <b>Schering bridge</b> (capacitance &amp; $\\tan\\delta$), (c) <b>Kelvin Double Bridge</b> (eliminates lead/contact resistance).')}

${ex('5. CRO Lissajous Frequency Ratio (SSC JE 2023)',
  'A Lissajous pattern on a CRO has 3 horizontal tangencies and 2 vertical tangencies. If the horizontal input frequency $f_x = 100\\,\\text{Hz}$, find the vertical input frequency $f_y$.',
  '$\\frac{f_y}{f_x} = \\frac{\\text{Horizontal tangencies}}{\\text{Vertical tangencies}} = \\frac{3}{2} \\Rightarrow f_y = 1.5 \\times 100 = 150\\,\\text{Hz}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick pre-exam check', [
  '<b>PMMC</b>: DC only, uniform scale, eddy-current damping, average value. <b>MI</b>: AC/DC, non-uniform scale ($\\theta\\propto I^2$), air-friction damping, RMS value.',
  '<b>2-Wattmeter PF table</b>: PF=1 $\\Rightarrow W_1=W_2$; PF=0.866 $\\Rightarrow W_1=2W_2$; PF=0.5 $\\Rightarrow W_2=0$; PF=0 $\\Rightarrow W_1=-W_2$.',
  '<b>Energy meter</b>: Creeping $\\to$ 2 opposite holes; Lag adjustment $\\to$ shading ring on shunt magnet ($90^\\circ$ lag).',
  '<b>Bridges</b>: Low $R$ (Kelvin), Medium $R$ (Wheatstone), High $Q$ $L$ (Hay), Medium $Q$ $L$ (Maxwell), Low $Q$ $L$ (Anderson), $C/\\tan\\delta$ (Schering), Freq (Wien).',
  '<b>CT secondary</b>: NEVER leave open-circuited; standard secondary current is 5 A (or 1 A).',
  '<b>CRO</b>: Electrostatic deflection, fluorescent screen shows trace, trigger circuit syncs horizontal sawtooth sweep.',
])}
{{CTA}}`
