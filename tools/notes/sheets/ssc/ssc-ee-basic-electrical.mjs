import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC JE Basic Electrical revision sheet covering Ohm’s law, KCL/KVL, star–delta, network theorems, magnetic circuits, EM induction, and R–L–C energy storage.',
  refs: ['B.L. Theraja, Basic Electrical Engineering', 'V.K. Mehta, Principles of Electrical Engineering', 'SSC JE Electrical PYQs 2017–2024 (935 Qs)'],
  scope: 'Ohm’s law & networks, KCL/KVL, star–delta transformation, Thevenin/Norton/MPT/Superposition, magnetic circuits & B–H loop, electromagnetic induction, capacitors & inductors',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '935 tagged PYQs (2017–2024) — Ohm’s law & networks: 877, Network theorems: 31, Magnetic circuits: 17, C & L: 10.'],
  ['Focus', 'Series/parallel equivalents, voltage/current dividers, star–delta conversion, Thevenin/Norton/MPT, magnetic reluctance & B–H loop, energy in C & L.'],
  ['Traps', 'Forgetting 1/3 or 3× ratio in symmetric star–delta, confusing open-circuit Vth with short-circuit In, diamagnetic vs paramagnetic vs ferromagnetic, and unit prefixes (cm to m).'],
])}

${MAP(
  'Basic Electrical Concept Map',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Basic Electrical Concept Map">
    <defs>
      <marker id="be-map-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="240" y="10" width="200" height="36" rx="8" fill="#1e293b"/>
    <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Basic Electrical Engineering</text>

    <line x1="270" y1="46" x2="88" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#be-map-arr)"/>
    <line x1="315" y1="46" x2="255" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#be-map-arr)"/>
    <line x1="365" y1="46" x2="425" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#be-map-arr)"/>
    <line x1="410" y1="46" x2="592" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#be-map-arr)"/>

    <rect x="12" y="82" width="152" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="88" y="104" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">DC Networks</text>
    <text x="88" y="121" text-anchor="middle" fill="#334155" font-size="10">Ohm, KCL, KVL, Power</text>
    <text x="88" y="134" text-anchor="middle" fill="#475569" font-size="9.5">877 PYQs</text>

    <rect x="179" y="82" width="152" height="58" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
    <text x="255" y="104" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Network Theorems</text>
    <text x="255" y="121" text-anchor="middle" fill="#334155" font-size="10">Thevenin, Norton, MPT</text>
    <text x="255" y="134" text-anchor="middle" fill="#475569" font-size="9.5">31 PYQs</text>

    <rect x="349" y="82" width="152" height="58" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
    <text x="425" y="104" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">Magnetic Circuits</text>
    <text x="425" y="121" text-anchor="middle" fill="#334155" font-size="10">Flux, MMF, B-H Loop</text>
    <text x="425" y="134" text-anchor="middle" fill="#475569" font-size="9.5">17 PYQs</text>

    <rect x="516" y="82" width="152" height="58" rx="6" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="592" y="104" text-anchor="middle" fill="#5b21b6" font-size="11.5" font-weight="700">C &amp; L Elements</text>
    <text x="592" y="121" text-anchor="middle" fill="#334155" font-size="10">Energy, EM Induction</text>
    <text x="592" y="134" text-anchor="middle" fill="#475569" font-size="9.5">10 PYQs</text>
  </svg>`,
  'SSC JE Basic Electrical weightage map showing the four official syllabus subtopics.'
)}

<h3 data-sec="Ohm’s Law, Charge, Power & KCL/KVL">1. Ohm’s Law, Charge, Power &amp; KCL/KVL</h3>
${C('Current is the rate of flow of charge; voltage is work done per unit charge. Ohm’s law holds only for linear, bilateral elements at constant temperature.')}
${bento(
  span(4, F('Ohm’s Law', '$V = IR$', 'Linear, constant T')),
  span(4, F('Charge &amp; Current', '$q = \\int i(t)\\,dt$', '1 C = 1 A·s')),
  span(4, F('Resistance', '$R = \\rho\\frac{l}{A}$', 'Unit: Ω; ρ in Ω·m'))
)}
${bento(
  span(4, F('Electrical Power', '$P = VI = I^2 R = \\frac{V^2}{R}$', 'Unit: W')),
  span(4, F('Electrical Energy', '$E = Pt = VIt$', '1 kWh = 3.6×10⁶ J')),
  span(4, F('Temp. Coefficient', '$R_t = R_0(1 + \\alpha_0 t)$', 'Metals: +α; Semicond.: −α'))
)}
${VS('Kirchhoff’s Laws', [
  ['KCL (Current Law)', 'Algebraic sum of currents at a node is zero: $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$. Based on <b>conservation of charge</b>.'],
  ['KVL (Voltage Law)', 'Algebraic sum of voltages in any closed loop is zero: $\\sum V = 0$. Based on <b>conservation of energy</b>.'],
])}
${key('For a wire stretched to $n$ times its original length (volume constant), new resistance becomes $R\' = n^2 R$.')}
${trap('Ohm’s law does NOT apply to diodes, transistors, thermistors, arc lamps, or vacuum tubes (non-linear elements).')}

<h3 data-sec="Series & Parallel Circuits & Dividers">2. Series &amp; Parallel Circuits &amp; Dividers</h3>
${C('In series, current is identical and voltage divides directly with resistance. In parallel, voltage is identical and current divides inversely with resistance.')}
<div class="diagram">
  <svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Series and Parallel Circuits">
    <rect x="10" y="10" width="320" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="170" y="30" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">Series (same I, voltage divides)</text>
    <line x1="40" y1="80" x2="80" y2="80" stroke="#1e293b" stroke-width="2"/>
    <rect x="80" y="66" width="60" height="28" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="110" y="84" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">R1</text>
    <line x1="140" y1="80" x2="180" y2="80" stroke="#1e293b" stroke-width="2"/>
    <rect x="180" y="66" width="60" height="28" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="210" y="84" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">R2</text>
    <line x1="240" y1="80" x2="290" y2="80" stroke="#1e293b" stroke-width="2"/>
    <circle cx="40" cy="80" r="3.5" fill="#1e293b"/>
    <circle cx="290" cy="80" r="3.5" fill="#1e293b"/>
    <text x="170" y="120" text-anchor="middle" fill="#334155" font-size="11">Req = R1 + R2   |   V1 = V × R1/(R1+R2)</text>

    <rect x="350" y="10" width="320" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="510" y="30" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">Parallel (same V, current divides)</text>
    <line x1="395" y1="80" x2="435" y2="80" stroke="#1e293b" stroke-width="2"/>
    <line x1="435" y1="54" x2="435" y2="106" stroke="#1e293b" stroke-width="2"/>
    <line x1="435" y1="54" x2="480" y2="54" stroke="#1e293b" stroke-width="2"/>
    <rect x="480" y="42" width="60" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="510" y="58" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">R1</text>
    <line x1="540" y1="54" x2="585" y2="54" stroke="#1e293b" stroke-width="2"/>
    <line x1="435" y1="106" x2="480" y2="106" stroke="#1e293b" stroke-width="2"/>
    <rect x="480" y="94" width="60" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="510" y="110" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">R2</text>
    <line x1="540" y1="106" x2="585" y2="106" stroke="#1e293b" stroke-width="2"/>
    <line x1="585" y1="54" x2="585" y2="106" stroke="#1e293b" stroke-width="2"/>
    <line x1="585" y1="80" x2="625" y2="80" stroke="#1e293b" stroke-width="2"/>
    <circle cx="395" cy="80" r="3.5" fill="#1e293b"/>
    <circle cx="625" cy="80" r="3.5" fill="#1e293b"/>
    <text x="510" y="133" text-anchor="middle" fill="#334155" font-size="10.5">Req = (R1×R2)/(R1+R2)  |  I1 = I × R2/(R1+R2)</text>
  </svg>
</div>
${bento(
  span(6, F('Voltage Divider (Series)', '$V_1 = V\\frac{R_1}{R_1+R_2}$', 'Same branch ratio')),
  span(6, F('Current Divider (Parallel)', '$I_1 = I\\frac{R_2}{R_1+R_2}$', 'Opposite branch ratio'))
)}
${trap('In a parallel circuit, the equivalent resistance is always SMALLER than the smallest individual branch resistor.')}

<h3 data-sec="Star–Delta Transformation">3. Star–Delta (Y–Δ) Transformation</h3>
${C('Used to simplify bridge networks (Wheatstone bridge) and three-phase circuits without writing loop equations.')}
<div class="diagram">
  <svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Star Delta Transformation">
    <defs>
      <marker id="be-sd-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <!-- Star (Y) -->
    <text x="155" y="24" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="700">Star (Y) Network</text>
    <line x1="155" y1="42" x2="155" y2="105" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="155" y1="105" x2="90" y2="148" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="155" y1="105" x2="220" y2="148" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="155" cy="42" r="4" fill="#2563eb"/>
    <circle cx="90" cy="148" r="4" fill="#2563eb"/>
    <circle cx="220" cy="148" r="4" fill="#2563eb"/>
    <circle cx="155" cy="105" r="4" fill="#ef4444"/>
    <text x="166" y="45" fill="#1e40af" font-size="11" font-weight="700">1</text>
    <text x="76" y="152" fill="#1e40af" font-size="11" font-weight="700">2</text>
    <text x="230" y="152" fill="#1e40af" font-size="11" font-weight="700">3</text>
    <text x="166" y="78" fill="#334155" font-size="11" font-weight="600">RA</text>
    <text x="108" y="122" fill="#334155" font-size="11" font-weight="600">RB</text>
    <text x="188" y="122" fill="#334155" font-size="11" font-weight="600">RC</text>

    <!-- Arrows -->
    <line x1="275" y1="88" x2="395" y2="88" stroke="#2563eb" stroke-width="2" marker-end="url(#be-sd-arr)"/>
    <text x="335" y="78" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Y → Δ (×3 if equal)</text>
    <line x1="395" y1="112" x2="275" y2="112" stroke="#2563eb" stroke-width="2" marker-end="url(#be-sd-arr)"/>
    <text x="335" y="128" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Δ → Y (÷3 if equal)</text>

    <!-- Delta -->
    <text x="520" y="24" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="700">Delta (Δ) Network</text>
    <polygon points="520,42 455,148 585,148" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="520" cy="42" r="4" fill="#2563eb"/>
    <circle cx="455" cy="148" r="4" fill="#2563eb"/>
    <circle cx="585" cy="148" r="4" fill="#2563eb"/>
    <text x="531" y="45" fill="#1e40af" font-size="11" font-weight="700">1</text>
    <text x="441" y="152" fill="#1e40af" font-size="11" font-weight="700">2</text>
    <text x="595" y="152" fill="#1e40af" font-size="11" font-weight="700">3</text>
    <text x="470" y="92" fill="#334155" font-size="11" font-weight="600">R12</text>
    <text x="556" y="92" fill="#334155" font-size="11" font-weight="600">R31</text>
    <text x="520" y="164" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">R23</text>
  </svg>
</div>
${bento(
  span(6, F('Delta to Star (Δ → Y)', '$R_A = \\frac{R_{12}R_{31}}{R_{12}+R_{23}+R_{31}}$', 'Product of adjacent / sum')),
  span(6, F('Star to Delta (Y → Δ)', '$R_{12} = R_A + R_B + \\frac{R_A R_B}{R_C}$', 'Sum + product / opposite'))
)}
${key('For <b>identical resistors</b>: $R_\\Delta = 3 R_Y$ and $R_Y = R_\\Delta / 3$. For a balanced Wheatstone bridge ($R_1 R_4 = R_2 R_3$), the middle branch carries zero current and can be removed.')}

<h3 data-sec="Network Theorems">4. Network Theorems (Thevenin, Norton, MPT, Superposition)</h3>
${C('Network theorems reduce any linear, bilateral network to a simple source and resistance seen from load terminals A–B. Remember: deactivate independent sources by <b>shorting voltage sources</b> and <b>opening current sources</b>.')}
<div class="diagram">
  <svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thevenin and Norton Equivalents">
    <rect x="10" y="10" width="310" height="120" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
    <text x="165" y="29" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">Thevenin Equivalent</text>
    <line x1="65" y1="52" x2="65" y2="108" stroke="#1e293b" stroke-width="2"/>
    <circle cx="65" cy="80" r="16" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
    <text x="65" y="77" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">+</text>
    <text x="65" y="91" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">−</text>
    <text x="38" y="84" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">Vth</text>
    <line x1="65" y1="52" x2="120" y2="52" stroke="#1e293b" stroke-width="2"/>
    <rect x="120" y="40" width="54" height="24" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="147" y="56" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Rth</text>
    <line x1="174" y1="52" x2="230" y2="52" stroke="#1e293b" stroke-width="2"/>
    <line x1="65" y1="108" x2="230" y2="108" stroke="#1e293b" stroke-width="2"/>
    <circle cx="230" cy="52" r="3.5" fill="#1e293b"/>
    <circle cx="230" cy="108" r="3.5" fill="#1e293b"/>
    <text x="242" y="56" fill="#0f172a" font-size="11" font-weight="700">A</text>
    <text x="242" y="112" fill="#0f172a" font-size="11" font-weight="700">B</text>
    <text x="280" y="84" text-anchor="middle" fill="#334155" font-size="10.5">Load RL</text>
    <line x1="230" y1="52" x2="230" y2="62" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/>
    <line x1="230" y1="98" x2="230" y2="108" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/>

    <text x="340" y="75" text-anchor="middle" fill="#1e293b" font-size="16" font-weight="700">⇔</text>

    <rect x="360" y="10" width="310" height="120" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
    <text x="515" y="29" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">Norton Equivalent</text>
    <line x1="425" y1="52" x2="425" y2="108" stroke="#1e293b" stroke-width="2"/>
    <circle cx="425" cy="80" r="16" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
    <text x="425" y="84" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">↑</text>
    <text x="396" y="84" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600">IN</text>
    <line x1="425" y1="52" x2="580" y2="52" stroke="#1e293b" stroke-width="2"/>
    <line x1="425" y1="108" x2="580" y2="108" stroke="#1e293b" stroke-width="2"/>
    <line x1="505" y1="52" x2="505" y2="62" stroke="#1e293b" stroke-width="2"/>
    <rect x="488" y="62" width="34" height="36" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="505" y="84" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">RN</text>
    <line x1="505" y1="98" x2="505" y2="108" stroke="#1e293b" stroke-width="2"/>
    <circle cx="580" cy="52" r="3.5" fill="#1e293b"/>
    <circle cx="580" cy="108" r="3.5" fill="#1e293b"/>
    <text x="592" y="56" fill="#0f172a" font-size="11" font-weight="700">A</text>
    <text x="592" y="112" fill="#0f172a" font-size="11" font-weight="700">B</text>
    <text x="630" y="84" text-anchor="middle" fill="#334155" font-size="10.5">IN = Vth/Rth</text>
  </svg>
</div>
${T(
  ['Theorem', 'Key Condition / Formula', 'SSC JE Tip'],
  [
    ['<b>Thevenin’s</b>', '$I_L = \\frac{V_{th}}{R_{th}+R_L}$', '$V_{th}$ = open-circuit voltage across A–B'],
    ['<b>Norton’s</b>', '$I_N = I_{sc} = \\frac{V_{th}}{R_{th}},\\; R_N = R_{th}$', 'Dual of Thevenin; current source in parallel'],
    ['<b>Max Power Transfer</b>', '$R_L = R_{th},\\; P_{\\max} = \\frac{V_{th}^2}{4R_{th}}$', 'Efficiency at MPT is exactly <b>50%</b>'],
    ['<b>Superposition</b>', '$I = I_1 + I_2 + \\dots$', 'Valid for V &amp; I only; <b>NOT</b> for Power ($P \\propto I^2$)'],
  ]
)}

<h3 data-sec="Magnetic Circuits & B–H Loop">5. Magnetic Circuits &amp; B–H Hysteresis Loop</h3>
${C('Magnetic circuits are directly analogous to electric circuits: MMF drives magnetic flux through reluctance.')}
${T(
  ['Electric Quantity', 'Magnetic Analog', 'Formula &amp; Unit'],
  [
    ['EMF ($E$, V)', 'MMF ($\\mathcal{F}$)', '$\\mathcal{F} = NI$ (AT)'],
    ['Current ($I$, A)', 'Flux ($\\Phi$)', '$\\Phi = \\frac{\\text{MMF}}{\\mathcal{S}}$ (Wb)'],
    ['Resistance ($R = \\rho l/A$)', 'Reluctance ($\\mathcal{S}$)', '$\\mathcal{S} = \\frac{l}{\\mu_0 \\mu_r A}$ (AT/Wb)'],
    ['Current Density ($J$)', 'Flux Density ($B$)', '$B = \\frac{\\Phi}{A}$ (Tesla, Wb/m²)'],
  ]
)}
<div class="diagram">
  <svg viewBox="0 0 680 180" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Magnetic B-H Hysteresis Loop">
    <!-- Axes -->
    <line x1="120" y1="92" x2="360" y2="92" stroke="#475569" stroke-width="1.5"/>
    <line x1="240" y1="18" x2="240" y2="166" stroke="#475569" stroke-width="1.5"/>
    <text x="368" y="96" fill="#0f172a" font-size="11.5" font-weight="700">H</text>
    <text x="240" y="13" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">B</text>
    <!-- Loop -->
    <path d="M 328 32 C 300 32, 265 36, 240 48 C 195 68, 172 98, 152 150 C 180 150, 215 146, 240 134 C 285 114, 308 84, 328 32 Z" fill="#fef3c7" fill-opacity="0.65" stroke="#d97706" stroke-width="2.2"/>
    <circle cx="240" cy="48" r="3.5" fill="#dc2626"/>
    <text x="228" y="45" text-anchor="end" fill="#dc2626" font-size="10" font-weight="700">Br (Retentivity)</text>
    <circle cx="195" cy="92" r="3.5" fill="#2563eb"/>
    <text x="190" y="106" text-anchor="end" fill="#2563eb" font-size="10" font-weight="700">−Hc (Coercivity)</text>
    <text x="334" y="34" fill="#92400e" font-size="10" font-weight="700">Saturation</text>

    <!-- Notes box -->
    <rect x="405" y="24" width="260" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="420" y="48" fill="#0f172a" font-size="11.5" font-weight="700">Magnetic Materials (PYQ Favorite)</text>
    <text x="420" y="70" fill="#334155" font-size="10.5">• Diamagnetic (μr &lt; 1): Cu, Ag, Au, Bi, Water</text>
    <text x="420" y="92" fill="#334155" font-size="10.5">• Paramagnetic (μr &gt; 1): Al, Pt, O2, Air</text>
    <text x="420" y="114" fill="#334155" font-size="10.5">• Ferromagnetic (μr ≫ 1): Fe, Co, Ni, Steel</text>
    <text x="420" y="138" fill="#92400e" font-size="10" font-weight="700">Area of B-H loop = Hysteresis loss / cycle</text>
  </svg>
</div>
${bento(
  span(6, F('Force on Parallel Conductors', '$F/l = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$', 'Same dir.: attract; opp.: repel')),
  span(6, F('Faraday’s Law &amp; Force', '$e = -N\\frac{d\\Phi}{dt},\\; F = BIl\\sin\\theta$', 'Lenz’s law gives minus sign'))
)}

<h3 data-sec="Capacitors, Inductors & AC Impedance">6. Capacitors, Inductors &amp; Series RL/RC</h3>
${C('Capacitors store energy in an <b>electric field</b> and oppose sudden change in voltage. Inductors store energy in a <b>magnetic field</b> and oppose sudden change in current.')}
${bento(
  span(4, F('Capacitor Energy', '$E_C = \\frac{1}{2}CV^2$', 'Unit: J; C = ε₀εrA/d')),
  span(4, F('Inductor Energy', '$E_L = \\frac{1}{2}LI^2$', 'Unit: J; L = N²/S')),
  span(4, F('Series RL Impedance', '$Z = \\sqrt{R^2 + X_L^2}$', 'XL = 2πfL'))
)}
${key('Combination rules for <b>Capacitors</b> are opposite to resistors: parallel $C_{\\text{eq}} = C_1 + C_2$, series $C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2}$. Inductors follow the same rules as resistors (no mutual coupling).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Charge from time-varying current (SSC JE 2024)',
  'Determine the total charge transferred over $0 \\le t \\le 10$ s when $i(t) = 0.5t$ A.',
  '$q = \\int_0^{10} 0.5t\\,dt = 0.5 \\left[\\frac{t^2}{2}\\right]_0^{10} = 0.25 \\times 100 = \\mathbf{25\\text{ C}}$.'
)}
${ex(
  '2. Norton equivalent resistance (SSC JE 2024)',
  'Find the Norton equivalent resistance $R_N$ for a network with $R_1 = 8\\,\\Omega$ and $R_2 = 12\\,\\Omega$ in parallel.',
  '$R_N = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{8 \\times 12}{8 + 12} = \\frac{96}{20} = \\mathbf{4.8\\,\\Omega}$.'
)}
${ex(
  '3. Series RL circuit resistance (SSC JE 2024)',
  'The impedance of a series RL circuit is $130\\,\\Omega$ and inductive reactance $X_L = 50\\,\\Omega$. Find resistance $R$.',
  '$R = \\sqrt{Z^2 - X_L^2} = \\sqrt{130^2 - 50^2} = \\sqrt{14400} = \\mathbf{120\\,\\Omega}$ (5–12–13 triple!).'
)}
${ex(
  '4. Force between parallel conductors (SSC JE 2024)',
  'Two long parallel conductors each carry $100$ A in the same direction, separated by $1$ cm in air. Find the force per metre.',
  '$\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2\\times 10^{-7} \\times 100 \\times 100}{0.01} = \\mathbf{0.2\\text{ N/m}}$ (attractive).'
)}
${ex(
  '5. Symmetric Star–Delta shortcut (SSC JE Archetype)',
  'Three identical resistors of $18\\,\\Omega$ each are connected in Delta. Find the equivalent Star resistance per branch.',
  'For identical branches: $R_Y = \\frac{R_\\Delta}{3} = \\frac{18}{3} = \\mathbf{6\\,\\Omega}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  'KCL = conservation of charge; KVL = conservation of energy.',
  'Wire stretched $n$ times $\\Rightarrow R\' = n^2 R$.',
  'Identical Star–Delta: $R_\\Delta = 3R_Y$ and $R_Y = R_\\Delta/3$.',
  'Maximum power transfer: $R_L = R_{th}$, $P_{\\max} = V_{th}^2/(4R_{th})$, efficiency = 50%.',
  'Superposition applies to linear V and I only, never directly to Power.',
  'Diamagnetic ($\\mu_r < 1$): Cu, Ag, Au, Bi; Paramagnetic: Al, Pt, O₂; Ferromagnetic: Fe, Co, Ni.',
  'Energy: $E_C = \\frac{1}{2}CV^2$ (electric field), $E_L = \\frac{1}{2}LI^2$ (magnetic field).',
])}
{{CTA}}`
