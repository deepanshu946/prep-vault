import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE Electrical Electronics revision: PN/Zener diodes, rectifiers, BJT/MOSFET/op-amp, oscillators, thyristors, and digital logic basics.',
  refs: ['Boylestad & Nashelsky', 'R.K. Rajput Basic Electronics', 'SSC JE EE PYQs 2017–2024'],
  scope: 'diodes-and-transistors (187 PYQs), digital-basics (6 PYQs), thyristors-and-converters (3 PYQs)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '196 tagged (2017–2024): 187 diodes & transistors, 6 digital basics, 3 thyristors & converters.'],
  ['Focus', 'Barrier voltage, depletion E-field, rectifier factors, BJT CB/CE/CC matching, Zener vs Avalanche, op-amp gain, oscillators, gates & flip-flops.'],
  ['Traps', 'Ge (0.3 V) vs Si (0.7 V) knee; Zener (heavily doped, low V) vs Avalanche (lightly doped, high V); CE phase shift 180°; NAND/NOR universal gates.'],
])}
${MAP('SSC JE Electronics — Concept Map', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" id="ee-el-map">
  <defs>
    <marker id="ee-el-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="38" width="120" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="68" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">PN Diode</text>
  <text x="68" y="76" text-anchor="middle" font-size="9.5" fill="#0369a1">Zener · Rectifiers</text>

  <line x1="128" y1="63" x2="152" y2="63" stroke="#475569" stroke-width="1.4" marker-end="url(#ee-el-arr)"/>

  <rect x="155" y="38" width="122" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="216" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">BJT &amp; MOSFET</text>
  <text x="216" y="76" text-anchor="middle" font-size="9.5" fill="#92400e">CB · CE · CC · Bias</text>

  <line x1="277" y1="63" x2="301" y2="63" stroke="#475569" stroke-width="1.4" marker-end="url(#ee-el-arr)"/>

  <rect x="304" y="38" width="118" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="363" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Op-Amp &amp; Osc.</text>
  <text x="363" y="76" text-anchor="middle" font-size="9.5" fill="#166534">Gain · LC · Crystal</text>

  <line x1="422" y1="63" x2="446" y2="63" stroke="#475569" stroke-width="1.4" marker-end="url(#ee-el-arr)"/>

  <rect x="449" y="38" width="102" height="50" rx="8" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="500" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">SCR &amp; Power</text>
  <text x="500" y="76" text-anchor="middle" font-size="9.5" fill="#6b21a8">TRIAC · DIAC</text>

  <line x1="551" y1="63" x2="572" y2="63" stroke="#475569" stroke-width="1.4" marker-end="url(#ee-el-arr)"/>

  <rect x="575" y="38" width="97" height="50" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="623" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Digital Logic</text>
  <text x="623" y="76" text-anchor="middle" font-size="9.5" fill="#991b1b">Gates · FF · Cntr</text>

  <text x="340" y="18" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">Active vs Passive: Active (BJT, Op-Amp, SCR) deliver/amplify power; Passive (R, L, C) only dissipate or store.</text>
  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#64748b">Weightage: diodes-and-transistors (95%) · digital-basics (3%) · thyristors-and-converters (2%)</text>
</svg>`, 'High-yield roadmap across all three SSC JE EE Electronics subtopics.')}

<h3 data-sec="PN Junction Diode & Zener Breakdown">1. PN Junction Diode &amp; Zener Breakdown</h3>
${C('A PN junction forms a <b>depletion region</b> with fixed donor/acceptor ions creating a built-in <b>potential barrier</b> ($V_B$). Forward bias narrows the depletion width; reverse bias widens it and leaves only minority-carrier leakage current ($I_S$).')}
${bento(
  span(4, F('Depletion Electric Field', '$E = \\dfrac{V_B}{W}$', 'V/m; W = depletion width')),
  span(4, F('Diode Equation', '$I = I_S\\left(e^{V/(\\eta V_T)} - 1\\right)$', 'V_T ≈ 26 mV at 300 K')),
  span(4, F('Dynamic Resistance', '$r_d = \\dfrac{\\eta V_T}{I_D}$', 'η = 1 (Ge), 2 (Si)')),
)}
${T(
  ['Diode Type', 'Knee / Cut-in Voltage', 'Reverse Recovery / Key Use'],
  [
    ['Silicon (Si) PN', '0.7 V', 'General rectification, high temp tolerance'],
    ['Germanium (Ge) PN', '0.3 V', 'Low-voltage detection, higher leakage'],
    ['Schottky Diode', '0.2 – 0.3 V', 'Metal–semiconductor; fastest switching'],
    ['GaAs LED', '1.8 – 2.2 V', 'Visible red/yellow light emission'],
    ['Zener Diode', 'V_Z (reverse)', 'Voltage regulation (heavily doped)'],
  ]
)}
${MAP('PN Junction & Zener Diode I–V Characteristic', `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" id="ee-el-diode-iv">
  <rect x="0" y="0" width="680" height="185" fill="#f8fafc" rx="6"/>
  <!-- Axes -->
  <line x1="60" y1="108" x2="620" y2="108" stroke="#334155" stroke-width="1.5"/>
  <line x1="340" y1="18" x2="340" y2="170" stroke="#334155" stroke-width="1.5"/>
  <!-- Forward curves -->
  <path d="M 340 108 L 385 107 Q 402 106 410 82 L 424 28" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <path d="M 340 108 L 428 107 Q 448 106 458 78 L 474 26" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <!-- Reverse & breakdown -->
  <path d="M 340 108 L 190 112 L 182 162" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <path d="M 190 112 L 135 113 L 122 162" fill="none" stroke="#9333ea" stroke-width="1.8" stroke-dasharray="5,3"/>
  <!-- Labels -->
  <text x="615" y="100" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e293b">+V (Forward)</text>
  <text x="65" y="100" text-anchor="start" font-size="10.5" font-weight="700" fill="#1e293b">-V (Reverse)</text>
  <text x="348" y="25" font-size="10.5" font-weight="700" fill="#1e293b">+I (mA)</text>
  <text x="348" y="168" font-size="10.5" font-weight="700" fill="#1e293b">-I (mA)</text>
  <text x="415" y="122" text-anchor="middle" font-size="9.5" fill="#15803d" font-weight="700">Ge 0.3 V</text>
  <text x="466" y="122" text-anchor="middle" font-size="9.5" fill="#1d4ed8" font-weight="700">Si 0.7 V</text>
  <text x="424" y="42" text-anchor="end" font-size="9.5" fill="#15803d">Ge</text>
  <text x="480" y="40" text-anchor="start" font-size="9.5" fill="#1d4ed8">Si</text>
  <text x="260" y="126" text-anchor="middle" font-size="9" fill="#475569">Reverse leakage Is</text>
  <text x="195" y="156" text-anchor="start" font-size="9.5" fill="#dc2626" font-weight="700">Zener (low V)</text>
  <text x="118" y="156" text-anchor="end" font-size="9.5" fill="#7e22ce" font-weight="700">Avalanche</text>
  <text x="545" y="64" text-anchor="middle" font-size="9.5" fill="#0f172a" font-weight="600">Forward: exponential rise</text>
  <text x="545" y="78" text-anchor="middle" font-size="9" fill="#475569">after knee voltage</text>
</svg>`, 'Compare Ge (0.3 V) vs Si (0.7 V) knee voltages and Zener vs Avalanche reverse breakdown.')}
${VS('Zener Breakdown', 'Avalanche Breakdown', [
  'Occurs in <b>heavily doped</b> junctions (narrow depletion width).',
  'Occurs in <b>lightly doped</b> junctions (wide depletion width).',
  'Mechanism: <b>strong electric field</b> breaks covalent bonds directly.',
  'Mechanism: <b>impact ionization</b> (carrier collision multiplication).',
  'Low breakdown voltage: <b>below ~6 V</b>; negative temp coefficient.',
  'High breakdown voltage: <b>above ~6 V</b>; positive temp coefficient.',
])}
${trap('In reverse bias, if the question says "voltage regulator", always pick <b>Zener diode</b> operating in the breakdown region with a series current-limiting resistor.')}

<h3 data-sec="Rectifiers & Ripple Factor">2. Rectifiers &amp; Ripple Factor</h3>
${C('Rectifiers convert AC to pulsating DC using diodes. Filters (capacitor shunt / LC choke) smooth the output by reducing the <b>ripple factor</b> ($\\gamma$).')}
${T(
  ['Parameter', 'Half-Wave (HWR)', 'Center-Tap FWR', 'Bridge FWR'],
  [
    ['Number of Diodes', '1', '2', '4'],
    ['Average DC Output (V_dc)', 'V_m / π', '2 V_m / π', '2 V_m / π'],
    ['RMS Output (V_rms)', 'V_m / 2', 'V_m / √2', 'V_m / √2'],
    ['Max Efficiency (η_max)', '40.6%', '81.2%', '81.2%'],
    ['Ripple Factor (γ)', '1.21', '0.482', '0.482'],
    ['PIV per Diode', 'V_m', '2 V_m', 'V_m'],
    ['Output Ripple Freq.', 'f_in', '2 f_in', '2 f_in'],
  ]
)}
${MAP('Half-Wave vs Full-Wave Rectifier Waveforms', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" id="ee-el-rect">
  <rect x="0" y="0" width="680" height="120" fill="#f8fafc" rx="6"/>
  <!-- Left: HWR -->
  <text x="165" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Half-Wave (γ = 1.21, f_out = f)</text>
  <line x1="30" y1="78" x2="300" y2="78" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 35 78 Q 62 24 90 78 L 145 78 Q 172 24 200 78 L 255 78 Q 282 24 298 62" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="35" y1="61" x2="298" y2="61" stroke="#dc2626" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="165" y="102" text-anchor="middle" font-size="9.5" fill="#475569">Vdc = Vm / π  ·  ηmax = 40.6%</text>
  <!-- Divider -->
  <line x1="340" y1="14" x2="340" y2="108" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Right: FWR -->
  <text x="510" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Full-Wave / Bridge (γ = 0.482, f_out = 2f)</text>
  <line x1="375" y1="78" x2="645" y2="78" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 380 78 Q 407 24 435 78 Q 462 24 490 78 Q 517 24 545 78 Q 572 24 600 78 Q 627 24 643 62" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <line x1="380" y1="45" x2="643" y2="45" stroke="#16a34a" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="510" y="102" text-anchor="middle" font-size="9.5" fill="#475569">Vdc = 2Vm / π  ·  ηmax = 81.2%</text>
</svg>`, 'Dashed lines show average DC level; FWR doubles both DC output and ripple frequency.')}
${bento(
  span(6, F('Form Factor &amp; Ripple', '$\\gamma = \\sqrt{\\left(\\dfrac{V_{rms}}{V_{dc}}\\right)^2 - 1}$', 'Measures AC content in DC')),
  span(6, F('Transformer Util. Factor', 'Bridge: $0.812$, CT-FWR: $0.693$, HWR: $0.287$', 'Bridge uses transformer best')),
)}

<h3 data-sec="BJT, MOSFET & Configurations">3. BJT, MOSFET &amp; Configurations</h3>
${C('A <b>BJT</b> (NPN/PNP) is a <b>current-controlled</b> bipolar device; a <b>MOSFET</b> is a <b>voltage-controlled</b> unipolar device with ultra-high input impedance ($10^{10}\\text{–}10^{15}\\,\\Omega$). In active mode, emitter–base is forward biased and collector–base is reverse biased.')}
${bento(
  span(4, F('Current Gain α (CB)', '$\\alpha = \\dfrac{I_C}{I_E} < 1$', 'Typical 0.95 – 0.99')),
  span(4, F('Current Gain β (CE)', '$\\beta = \\dfrac{I_C}{I_B} = \\dfrac{\\alpha}{1-\\alpha}$', 'Typical 20 – 200')),
  span(4, F('Total Collector Current', '$I_C = \\beta I_B + (\\beta + 1) I_{CBO}$', 'I_CEO = (β+1) I_CBO')),
)}
${T(
  ['Property', 'Common Base (CB)', 'Common Emitter (CE)', 'Common Collector (CC)'],
  [
    ['Input Resistance', 'Low (~50 Ω)', 'Medium (~1 kΩ)', 'High (~100 kΩ)'],
    ['Output Resistance', 'Very High (~1 MΩ)', 'High (~50 kΩ)', 'Low (~50 Ω)'],
    ['Current Gain', '< 1 (α)', 'High (β)', 'Highest (β + 1)'],
    ['Voltage Gain', 'High', 'High', '≈ 1 (Unity)'],
    ['Phase Shift', '0°', '180°', '0°'],
    ['Main Application', 'High-freq / impedance match', 'Audio / voltage amplifier', 'Buffer / emitter follower'],
  ]
)}
${key('For BJT configuration matching PYQs: <b>Output resistance</b> order is <b>CC (Low) &lt; CE (High) &lt; CB (Very High)</b>. Input resistance is the exact reverse!')}

<h3 data-sec="Op-Amp & Oscillators">4. Op-Amp &amp; Oscillators</h3>
${C('An ideal <b>Op-Amp</b> has infinite open-loop gain ($A_{OL} = \\infty$), infinite input impedance ($R_{in} = \\infty$), zero output impedance ($R_{out} = 0$), and infinite bandwidth &amp; CMRR. Negative feedback stabilizes gain using the <b>virtual short</b> rule ($V_+ = V_-$).')}
${bento(
  span(4, F('Inverting Gain', '$A_v = -\\dfrac{R_f}{R_{in}}$', '180° phase shift')),
  span(4, F('Non-Inverting Gain', '$A_v = 1 + \\dfrac{R_f}{R_{in}}$', '0° phase shift')),
  span(4, F('Barkhausen Criterion', '$|A\\beta| = 1,\\; \\angle A\\beta = 0^\\circ / 360^\\circ$', 'Sustained oscillations')),
)}
${MAP('BJT CE Amplifier & Inverting Op-Amp Schematics', `<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" id="ee-el-bjt-opamp">
  <rect x="0" y="0" width="680" height="148" fill="#f8fafc" rx="6"/>
  <!-- Left: NPN BJT CE -->
  <text x="165" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">NPN BJT (Common Emitter)</text>
  <line x1="80" y1="80" x2="140" y2="80" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="140" y1="52" x2="140" y2="108" stroke="#1e293b" stroke-width="2.5"/>
  <line x1="140" y1="68" x2="182" y2="42" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="182" y1="42" x2="182" y2="28" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="140" y1="92" x2="182" y2="118" stroke="#1e293b" stroke-width="1.8"/>
  <polygon points="175,114 166,113 171,106" fill="#1e293b"/>
  <line x1="182" y1="118" x2="182" y2="132" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="155" cy="80" r="32" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="72" y="84" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563eb">B (Vin)</text>
  <text x="190" y="40" font-size="9.5" font-weight="700" fill="#dc2626">C (Vout, 180°)</text>
  <text x="190" y="128" font-size="9.5" font-weight="700" fill="#16a34a">E (GND)</text>
  <text x="165" y="142" text-anchor="middle" font-size="9" fill="#475569">Arrow points outward on NPN emitter</text>

  <!-- Divider -->
  <line x1="340" y1="14" x2="340" y2="138" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/>

  <!-- Right: Inverting Op-Amp -->
  <text x="510" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Inverting Op-Amp</text>
  <polygon points="480,48 480,112 560,80" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="488" y="69" font-size="11" font-weight="700" fill="#0369a1">−</text>
  <text x="488" y="99" font-size="11" font-weight="700" fill="#0369a1">+</text>
  <!-- Rin & Vin -->
  <line x1="385" y1="65" x2="415" y2="65" stroke="#1e293b" stroke-width="1.6"/>
  <rect x="415" y="57" width="36" height="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="433" y="69" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350f">Rin</text>
  <line x1="451" y1="65" x2="480" y2="65" stroke="#1e293b" stroke-width="1.6"/>
  <text x="380" y="69" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563eb">Vin</text>
  <!-- Rf feedback -->
  <line x1="464" y1="65" x2="464" y2="34" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="464" y1="34" x2="498" y2="34" stroke="#1e293b" stroke-width="1.5"/>
  <rect x="498" y="26" width="38" height="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="517" y="38" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">Rf</text>
  <line x1="536" y1="34" x2="585" y2="34" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="585" y1="34" x2="585" y2="80" stroke="#1e293b" stroke-width="1.5"/>
  <!-- Output & GND -->
  <line x1="560" y1="80" x2="625" y2="80" stroke="#1e293b" stroke-width="1.6"/>
  <text x="630" y="84" font-size="9.5" font-weight="700" fill="#dc2626">Vout</text>
  <line x1="480" y1="95" x2="452" y2="95" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="452" y1="95" x2="452" y2="112" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="442" y1="112" x2="462" y2="112" stroke="#1e293b" stroke-width="1.6"/>
  <text x="510" y="138" text-anchor="middle" font-size="9.5" fill="#475569">Av = −Rf / Rin  ·  Virtual short: V− = V+ = 0</text>
</svg>`, 'NPN BJT common-emitter amplifier and inverting op-amp configuration.')}
${T(
  ['Oscillator', 'Category', 'Frequency Range / Key Fact'],
  [
    ['Hartley Oscillator', 'LC (Tapped Inductor)', 'RF; L_eq = L_1 + L_2 + 2M'],
    ['Colpitts Oscillator', 'LC (Tapped Capacitor)', 'RF; C_eq = C_1 C_2 / (C_1 + C_2)'],
    ['Clapp Oscillator', 'LC (Series C)', 'High-stability RF oscillator'],
    ['Wien Bridge', 'RC (Op-Amp)', 'Audio; f = 1 / (2πRC), gain ≥ 3'],
    ['RC Phase Shift', 'RC (3-stage)', 'Audio; f = 1 / (2πRC√6), gain ≥ 29'],
    ['Crystal Oscillator', 'Piezoelectric', 'Fixed, ultra-stable frequency'],
  ]
)}

<h3 data-sec="Thyristors (SCR) & Power Devices">5. Thyristors (SCR) &amp; Power Devices</h3>
${C('An <b>SCR</b> is a 4-layer (PNPN), 3-junction, 3-terminal (Anode, Cathode, Gate) <b>unidirectional</b> latching switch. Once triggered ON by a gate pulse, it remains ON until anode current drops below the <b>holding current</b> ($I_H$).')}
${bento(
  span(4, F('Latching vs Holding', '$I_L > I_H$', 'I_L: turn-ON; I_H: turn-OFF')),
  span(4, F('Single-Phase Half-Wave', '$V_o = \\dfrac{V_m}{2\\pi}(1 + \\cos\\alpha)$', 'α = firing angle')),
  span(4, F('1-φ Fully Controlled', '$V_o = \\dfrac{2V_m}{\\pi}\\cos\\alpha$', 'Inversion for α &gt; 90°')),
)}
${MAP('SCR (Thyristor) V–I Characteristic', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" id="ee-el-scr-vi">
  <rect x="0" y="0" width="680" height="155" fill="#f8fafc" rx="6"/>
  <line x1="70" y1="88" x2="610" y2="88" stroke="#334155" stroke-width="1.5"/>
  <line x1="340" y1="16" x2="340" y2="142" stroke="#334155" stroke-width="1.5"/>
  <!-- Reverse blocking -->
  <path d="M 340 88 L 155 92 L 145 138" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <!-- Forward blocking + snapback + conduction -->
  <path d="M 340 88 L 525 84 Q 538 82 528 70 Q 495 56 368 62 L 385 20" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <!-- Gate pulse trigger line -->
  <path d="M 455 86 Q 462 76 410 62" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="605" y="80" text-anchor="end" font-size="10" font-weight="700" fill="#1e293b">+V (Forward)</text>
  <text x="75" y="80" text-anchor="start" font-size="10" font-weight="700" fill="#1e293b">−V (Reverse)</text>
  <text x="348" y="24" font-size="10" font-weight="700" fill="#1e293b">+I</text>
  <text x="530" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#15803d">VBO</text>
  <text x="455" y="102" text-anchor="middle" font-size="9" fill="#2563eb" font-weight="700">With Gate I_G</text>
  <text x="378" y="54" text-anchor="start" font-size="9" fill="#15803d" font-weight="700">I_L &gt; I_H</text>
  <text x="150" y="135" text-anchor="end" font-size="9" font-weight="700" fill="#dc2626">Reverse Breakdown</text>
  <text x="235" y="105" text-anchor="middle" font-size="9" fill="#475569">Reverse Blocking</text>
  <text x="445" y="34" text-anchor="start" font-size="9" fill="#15803d">Forward Conduction</text>
</svg>`, 'Increasing gate current IG reduces the forward breakover voltage needed to latch the SCR ON.')}
${key('<b>DIAC</b> is bidirectional with no gate (used to trigger TRIAC). <b>TRIAC</b> is a bidirectional SCR (equivalent to two anti-parallel SCRs).')}

<h3 data-sec="Digital Basics: Gates, Flip-Flops & Counters">6. Digital Basics: Gates, Flip-Flops &amp; Counters</h3>
${C('SSC JE asks quick recall on <b>universal gates</b>, De Morgan’s laws, flip-flop excitation/truth tables, and ripple counter modulus.')}
${T(
  ['Gate / Element', 'Boolean Expression / Rule', 'SSC JE Fast Fact'],
  [
    ['NAND / NOR', 'Y = (AB)\'  /  Y = (A+B)\'', 'Universal gates (build any logic)'],
    ['XOR', 'Y = A ⊕ B = A\'B + AB\'', 'Odd-1s detector; half-adder sum'],
    ['De Morgan’s Laws', '(AB)\' = A\'+B\'  ;  (A+B)\' = A\'B\'', 'Break the bar, change the sign'],
    ['SR Flip-Flop', 'S=1, R=1 → Invalid/Forbidden', 'JK solves this by toggling'],
    ['JK Flip-Flop', 'J=1, K=1 → Q_next = Q\' (Toggle)', 'Most versatile flip-flop'],
    ['T / D Flip-Flop', 'D: Q_next = D  ;  T: Q_next = Q ⊕ T', 'D = delay/data; T = frequency divider'],
    ['n-bit Ripple Counter', 'MOD = 2^n states', 'Max count = 2^n − 1; f_out = f_clk / 2^n'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Depletion Region Electric Field (SSC JE 2024)',
  'A potential barrier of 0.7 V exists across a PN junction. Calculate the electric field intensity if the depletion width is $3.5 \\times 10^{-7}\\text{ m}$.',
  '$E = \\dfrac{V_B}{W} = \\dfrac{0.7}{3.5 \\times 10^{-7}} = 0.2 \\times 10^7 = \\mathbf{2 \\times 10^6\\text{ V/m}}$.')}
${ex('2. BJT Configuration Matching (SSC JE 2024)',
  'Match output resistance: (i) Common Emitter, (ii) Common Collector, (iii) Common Base with (a) Low, (b) Very High, (c) High.',
  'Output resistance order: CC &lt; CE &lt; CB. So <b>(i)–(c) High, (ii)–(a) Low, (iii)–(b) Very High</b>.')}
${ex('3. Full-Wave Bridge Rectifier',
  'A bridge rectifier has peak secondary voltage $V_m = 31.4\\text{ V}$ at $50\\text{ Hz}$. Find $V_{dc}$, PIV, and ripple frequency.',
  '$V_{dc} = \\dfrac{2V_m}{\\pi} = \\dfrac{62.8}{3.14} = \\mathbf{20\\text{ V}}$; $\\text{PIV} = V_m = \\mathbf{31.4\\text{ V}}$; $f_{out} = 2f = \\mathbf{100\\text{ Hz}}$.')}
${ex('4. Inverting Op-Amp Output',
  'An inverting op-amp has $R_{in} = 2\\text{ k}\\Omega$, $R_f = 20\\text{ k}\\Omega$, and $V_{in} = 0.5\\text{ V}$. Find $V_{out}$.',
  '$A_v = -\\dfrac{R_f}{R_{in}} = -\\dfrac{20}{2} = -10 \\implies V_{out} = -10 \\times 0.5 = \\mathbf{-5\\text{ V}}$.')}
${ex('5. Ripple Counter Modulus',
  'How many flip-flops are required to design a MOD-16 ripple counter, and what is its output frequency for a 64 kHz clock?',
  '$2^n = 16 \\implies n = \\mathbf{4\\text{ flip-flops}}$; $f_{out} = \\dfrac{64\\text{ kHz}}{16} = \\mathbf{4\\text{ kHz}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  '<b>Si = 0.7 V, Ge = 0.3 V, Schottky = 0.2–0.3 V</b>; active components deliver/amplify power.',
  '<b>Zener</b> = heavily doped, low V, field emission; <b>Avalanche</b> = lightly doped, high V, impact ionization.',
  '<b>HWR vs FWR:</b> γ = 1.21 vs 0.482; η = 40.6% vs 81.2%; PIV (CT-FWR) = 2V_m, Bridge = V_m.',
  '<b>BJT:</b> CE gives 180° phase shift; R_out order CC &lt; CE &lt; CB; β = α / (1 − α).',
  '<b>Oscillators:</b> Hartley &amp; Colpitts = LC; Wien Bridge &amp; Phase Shift = RC; Crystal = fixed frequency.',
  '<b>Digital:</b> NAND &amp; NOR are universal; JK (1,1) toggles; n-bit counter has 2^n states.',
])}
{{CTA}}`
