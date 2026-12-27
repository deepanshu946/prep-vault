import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC JE revision sheet covering DC machines, transformers, 3-phase induction motors, synchronous machines, and fractional-kW special motors with speed shortcuts and PYQ archetypes.',
  refs: ['B.L. Theraja — A Textbook of Electrical Technology Vol. II', 'SSC JE Electrical PYQs 2017–2026'],
  scope: 'DC machines, transformers (EMF/OC-SC/efficiency), 3-phase induction motors (slip/torque-slip), synchronous machines, fractional kW motors',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '767 tagged MCQs in SSC JE (2017–2024); highest weightage in Electrical Engineering'],
  ['Focus', 'EMF & torque equations, transformer losses/efficiency, slip & torque-slip, synchronous speed & regulation, 1-phase motors'],
  ['Traps', 'Lap vs Wave (A=P vs A=2), hysteresis vs eddy freq. dependence, zero-VR at leading PF, shaded-pole starting torque'],
])}

${MAP('Electrical Machines Concept Map', `<svg id="mach-map" viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="mach-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="32" rx="6" fill="#1e293b"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-weight="700" font-size="12">Electrical Machines</text>
  <line x1="340" y1="42" x2="340" y2="62" stroke="#475569" stroke-width="1.5"/>
  <line x1="70" y1="62" x2="610" y2="62" stroke="#475569" stroke-width="1.5"/>
  <line x1="70" y1="62" x2="70" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#mach-map-arr)"/>
  <line x1="205" y1="62" x2="205" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#mach-map-arr)"/>
  <line x1="340" y1="62" x2="340" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#mach-map-arr)"/>
  <line x1="475" y1="62" x2="475" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#mach-map-arr)"/>
  <line x1="610" y1="62" x2="610" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#mach-map-arr)"/>
  <rect x="10" y="80" width="120" height="72" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="70" y="99" text-anchor="middle" fill="#1d4ed8" font-weight="700">DC Machines</text>
  <text x="70" y="116" text-anchor="middle" fill="#334155" font-size="10">Shunt / Series / Comp.</text>
  <text x="70" y="131" text-anchor="middle" fill="#334155" font-size="10">EMF, Back EMF, Speed</text>
  <text x="70" y="145" text-anchor="middle" fill="#334155" font-size="10">Starters &amp; Testing</text>
  <rect x="145" y="80" width="120" height="72" rx="5" fill="#f0fdf4" stroke="#22c55e"/>
  <text x="205" y="99" text-anchor="middle" fill="#15803d" font-weight="700">Transformers</text>
  <text x="205" y="116" text-anchor="middle" fill="#334155" font-size="10">EMF &amp; Turns Ratio</text>
  <text x="205" y="131" text-anchor="middle" fill="#334155" font-size="10">OC / SC Tests</text>
  <text x="205" y="145" text-anchor="middle" fill="#334155" font-size="10">Losses &amp; Efficiency</text>
  <rect x="280" y="80" width="120" height="72" rx="5" fill="#fefce8" stroke="#eab308"/>
  <text x="340" y="99" text-anchor="middle" fill="#a16207" font-weight="700">3-Ph Induction</text>
  <text x="340" y="116" text-anchor="middle" fill="#334155" font-size="10">Synchronous Speed</text>
  <text x="340" y="131" text-anchor="middle" fill="#334155" font-size="10">Slip &amp; Rotor Freq.</text>
  <text x="340" y="145" text-anchor="middle" fill="#334155" font-size="10">Torque-Slip Curve</text>
  <rect x="415" y="80" width="120" height="72" rx="5" fill="#fdf2f8" stroke="#ec4899"/>
  <text x="475" y="99" text-anchor="middle" fill="#be185d" font-weight="700">Synchronous</text>
  <text x="475" y="116" text-anchor="middle" fill="#334155" font-size="10">Alternator Regulation</text>
  <text x="475" y="131" text-anchor="middle" fill="#334155" font-size="10">ZPF / EMF / MMF</text>
  <text x="475" y="145" text-anchor="middle" fill="#334155" font-size="10">V-Curves &amp; Condenser</text>
  <rect x="550" y="80" width="120" height="72" rx="5" fill="#f5f3ff" stroke="#8b5cf6"/>
  <text x="610" y="99" text-anchor="middle" fill="#6d28d9" font-weight="700">Fractional kW</text>
  <text x="610" y="116" text-anchor="middle" fill="#334155" font-size="10">Split-Phase &amp; Cap.</text>
  <text x="610" y="131" text-anchor="middle" fill="#334155" font-size="10">Shaded-Pole Motor</text>
  <text x="610" y="145" text-anchor="middle" fill="#334155" font-size="10">Universal / Stepper</text>
</svg>`, 'High-level taxonomy of SSC JE Electrical Machines syllabus.')}

<h3 data-sec="DC Machines">1. DC Machines</h3>
${C('DC machines convert mechanical energy to DC (generator) or vice versa (motor) via commutator + brushes. Winding type sets parallel paths $A$: <strong>Lap</strong> ($A = P$, high current/low voltage) and <strong>Wave</strong> ($A = 2$, low current/high voltage).')}
${bento(
  span(6, F('Generated / Back EMF', '$E = \\frac{\\Phi Z N P}{60 A}$', 'volts; $\\Phi$ = flux/pole (Wb), $Z$ = conductors')),
  span(6, F('Armature Torque', '$T_a = 0.159\\,\\Phi Z I_a \\frac{P}{A}$', 'N·m; $T_a \\propto \\Phi I_a$')),
  span(6, F('DC Generator (Terminal)', '$V = E_g - I_a R_a$', 'Shunt: $I_a = I_L + I_{sh}$')),
  span(6, F('DC Motor Speed', '$N \\propto \\frac{E_b}{\\Phi} = \\frac{V - I_a R_a}{\\Phi}$', 'basis for all speed-control PYQs')),
)}
${T(
  ['Motor Type', 'Torque ($T_a$ vs $I_a$)', 'Speed ($N$ vs $I_a$)', 'Key Application'],
  [
    ['DC Shunt', 'Linear ($T_a \\propto I_a$)', 'Nearly constant (slight droop)', 'Lathes, centrifugal pumps, fans'],
    ['DC Series', 'Parabolic ($T_a \\propto I_a^2$) before sat.', 'Very high at no-load (dangerous)', 'Electric traction, cranes, hoists'],
    ['Cumulative Comp.', 'Higher than shunt', 'Drops more than shunt', 'Shears, punches, rolling mills'],
    ['Differential Comp.', 'Lower than shunt', 'Nearly constant / rising', 'Rarely used (unstable at high load)'],
  ]
)}
${MAP('DC Motor Characteristics (Torque and Speed vs Armature Current)', `<svg id="mach-dc-curves" viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <!-- Left plot: Ta vs Ia -->
  <line x1="55" y1="150" x2="310" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="55" y1="150" x2="55" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="182" y="172" text-anchor="middle" fill="#334155" font-weight="600">Armature Current (Ia)</text>
  <text x="20" y="85" text-anchor="middle" fill="#334155" font-weight="600" transform="rotate(-90 20 85)">Torque (Ta)</text>
  <text x="182" y="18" text-anchor="middle" fill="#1e293b" font-weight="700">Torque vs Armature Current</text>
  <!-- Series: parabolic then linear -->
  <path d="M 55 150 Q 115 142 165 92 L 265 32" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="255" y="28" fill="#dc2626" font-weight="600" font-size="10">Series (Ia sq -> lin)</text>
  <!-- Shunt: linear -->
  <line x1="55" y1="150" x2="290" y2="75" stroke="#2563eb" stroke-width="2.2"/>
  <text x="242" y="96" fill="#2563eb" font-weight="600" font-size="10">Shunt (linear)</text>
  <!-- Cumulative compound -->
  <path d="M 55 150 Q 140 120 285 48" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="220" y="64" fill="#16a34a" font-weight="600" font-size="10">Cum. Comp.</text>
  <!-- Right plot: N vs Ia -->
  <line x1="395" y1="150" x2="650" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="395" y1="150" x2="395" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="522" y="172" text-anchor="middle" fill="#334155" font-weight="600">Armature Current (Ia)</text>
  <text x="360" y="85" text-anchor="middle" fill="#334155" font-weight="600" transform="rotate(-90 360 85)">Speed (N)</text>
  <text x="522" y="18" text-anchor="middle" fill="#1e293b" font-weight="700">Speed vs Armature Current</text>
  <!-- Shunt: nearly constant -->
  <line x1="395" y1="55" x2="635" y2="72" stroke="#2563eb" stroke-width="2.2"/>
  <text x="580" y="64" fill="#2563eb" font-weight="600" font-size="10">Shunt</text>
  <!-- Series: hyperbolic -->
  <path d="M 412 28 Q 425 105 630 132" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="440" y="45" fill="#dc2626" font-weight="600" font-size="10">Series (danger at no-load)</text>
  <!-- Cumulative compound -->
  <path d="M 395 55 Q 510 78 635 108" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="545" y="102" fill="#16a34a" font-weight="600" font-size="10">Cum. Comp.</text>
</svg>`, 'For DC series motor, Ta is proportional to Ia squared before magnetic saturation, then becomes linear after saturation.')}
${key('Maximum mechanical power in a DC motor occurs when $E_b = V / 2$. Armature reaction causes cross-magnetization (shift of MNA) and demagnetization; fixed by <strong>interpoles</strong> and <strong>compensating windings</strong>.')}
${trap('Never start a DC series motor on no-load: $\\Phi \\to 0$ drives $N \\to \\infty$. Also, a 3-point starter cannot be used when wide field-control speed variation is needed (use a 4-point starter).')}

<h3 data-sec="Transformers">2. Transformers</h3>
${C('A static device that transfers AC power at constant frequency via mutual induction. Core losses ($P_i = P_h + P_e$) are constant; copper losses ($P_{cu} = I^2 R$) vary as load squared.')}
${bento(
  span(6, F('EMF Equation', '$E = 4.44\\,f\\,N\\,\\Phi_m$', 'volts; $\\Phi_m = B_m A_c$')),
  span(6, F('Turns / Voltage Ratio', '$K = \\frac{N_2}{N_1} = \\frac{E_2}{E_1} = \\frac{I_1}{I_2}$', 'ideal transformer')),
  span(6, F('Core Losses (Const. Bm)', '$P_h = k_h f, \\quad P_e = k_e f^2$', 'total $P_i = A f + B f^2$')),
  span(6, F('Max Efficiency Load', '$x = \\sqrt{\\frac{P_i}{P_{cu,fl}}}$', 'condition: $P_{cu} = P_i$')),
)}
${MAP('Transformer Exact Equivalent Circuit (Referred to Primary)', `<svg id="mach-xfmr-eq" viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <!-- Input terminals -->
  <circle cx="30" cy="40" r="3.5" fill="#1e293b"/>
  <circle cx="30" cy="125" r="3.5" fill="#1e293b"/>
  <text x="16" y="86" text-anchor="middle" fill="#1e293b" font-weight="700">V1</text>
  <!-- Top rail -->
  <line x1="33" y1="40" x2="90" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <!-- R1 box -->
  <rect x="90" y="31" width="52" height="18" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
  <text x="116" y="24" text-anchor="middle" fill="#1d4ed8" font-weight="600">R1</text>
  <line x1="142" y1="40" x2="175" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <!-- X1 coil -->
  <path d="M 175 40 Q 183 24 191 40 Q 199 24 207 40 Q 215 24 223 40" fill="none" stroke="#1e293b" stroke-width="1.8"/>
  <text x="199" y="22" text-anchor="middle" fill="#1d4ed8" font-weight="600">jX1</text>
  <line x1="223" y1="40" x2="430" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <!-- Shunt branch -->
  <circle cx="300" cy="40" r="3" fill="#1e293b"/>
  <circle cx="300" cy="125" r="3" fill="#1e293b"/>
  <line x1="300" y1="40" x2="300" y2="55" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="265" y1="55" x2="335" y2="55" stroke="#1e293b" stroke-width="1.5"/>
  <!-- Rc -->
  <line x1="265" y1="55" x2="265" y2="66" stroke="#1e293b" stroke-width="1.5"/>
  <rect x="255" y="66" width="20" height="36" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="242" y="88" text-anchor="end" fill="#dc2626" font-weight="600">Rc</text>
  <line x1="265" y1="102" x2="265" y2="112" stroke="#1e293b" stroke-width="1.5"/>
  <!-- Xm -->
  <line x1="335" y1="55" x2="335" y2="66" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 335 66 Q 348 72 335 78 Q 348 84 335 90 Q 348 96 335 102" fill="none" stroke="#16a34a" stroke-width="1.8"/>
  <text x="352" y="88" text-anchor="start" fill="#16a34a" font-weight="600">jXm</text>
  <line x1="335" y1="102" x2="335" y2="112" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="265" y1="112" x2="335" y2="112" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="300" y1="112" x2="300" y2="125" stroke="#1e293b" stroke-width="1.5"/>
  <!-- Secondary referred R2' and X2' -->
  <rect x="430" y="31" width="52" height="18" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
  <text x="456" y="24" text-anchor="middle" fill="#6d28d9" font-weight="600">R2'</text>
  <line x1="482" y1="40" x2="515" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <path d="M 515 40 Q 523 24 531 40 Q 539 24 547 40 Q 555 24 563 40" fill="none" stroke="#1e293b" stroke-width="1.8"/>
  <text x="539" y="22" text-anchor="middle" fill="#6d28d9" font-weight="600">jX2'</text>
  <line x1="563" y1="40" x2="625" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <!-- Output load -->
  <rect x="615" y="60" width="20" height="45" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5"/>
  <text x="642" y="86" text-anchor="start" fill="#15803d" font-weight="700">ZL'</text>
  <line x1="625" y1="40" x2="625" y2="60" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="625" y1="105" x2="625" y2="125" stroke="#1e293b" stroke-width="1.8"/>
  <!-- Bottom rail -->
  <line x1="33" y1="125" x2="625" y2="125" stroke="#1e293b" stroke-width="1.8"/>
  <text x="300" y="144" text-anchor="middle" fill="#475569" font-size="10">Shunt branch: found by OC Test (LV side) | Series branch (R01, X01): found by SC Test (HV side)</text>
</svg>`, 'OC test uses rated voltage at no-load (core loss); SC test uses reduced voltage at rated current (full-load copper loss).')}
${T(
  ['Test', 'Side Energized', 'Open/Short', 'Measures'],
  [
    ['Open-Circuit (OC)', 'LV side at rated $V, f$', 'HV side open', 'Core loss $P_i$, $R_c$, $X_m$'],
    ['Short-Circuit (SC)', 'HV side at reduced $V$', 'LV side shorted', 'Full-load $P_{cu}$, $R_{01}$, $X_{01}$'],
    ['Sumpner (Back-to-Back)', 'Two identical xfmr', 'Full load test', 'Temp. rise & full-load efficiency'],
  ]
)}
${trap('If supply frequency decreases while keeping $\\Phi_m$ constant, induced EMF $E = 4.44 f N \\Phi_m$ <strong>decreases</strong>. If $V/f$ is constant, $\\Phi_m$ stays constant.')}

<h3 data-sec="3-Phase Induction Motors">3. 3-Phase Induction Motors</h3>
${C('Stator produces a rotating magnetic field (RMF) at synchronous speed $N_s$. Rotor always runs at $N < N_s$ to induce rotor EMF and torque. Slip $s$ governs rotor frequency, current, and torque.')}
${bento(
  span(6, F('Synchronous Speed', '$N_s = \\frac{120 f}{P}$', 'RPM; 50 Hz, 4-pole = 1500 RPM')),
  span(6, F('Slip &amp; Rotor Freq.', '$s = \\frac{N_s - N}{N_s}, \\quad f_r = s\\,f$', 'at standstill $s = 1$; at $N_s$, $s = 0$')),
  span(6, F('Max Torque Slip', '$s_m = \\frac{R_2}{X_2}$', 'does NOT change $T_{max}$')),
  span(6, F('Power Stages', '$P_g : P_{rcu} : P_{md} = 1 : s : (1 - s)$', 'golden ratio for all PYQs')),
)}
${MAP('3-Phase Induction Motor Torque-Slip Characteristic', `<svg id="mach-im-ts" viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <!-- Axes -->
  <line x1="60" y1="138" x2="620" y2="138" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="138" x2="60" y2="20" stroke="#334155" stroke-width="1.5"/>
  <!-- Regions -->
  <rect x="60" y="25" width="160" height="113" fill="#f0fdf4" opacity="0.55"/>
  <rect x="220" y="25" width="400" height="113" fill="#fef2f2" opacity="0.45"/>
  <text x="140" y="40" text-anchor="middle" fill="#15803d" font-weight="600" font-size="10">Stable Region (s &lt; sm)</text>
  <text x="420" y="40" text-anchor="middle" fill="#b91c1c" font-weight="600" font-size="10">Unstable Region (s &gt; sm)</text>
  <!-- Curve: s=0 at x=60, s=1 at x=600 -->
  <path d="M 60 138 Q 130 120 180 58 Q 200 32 220 32 Q 260 32 340 78 Q 470 105 600 112" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
  <!-- Tmax dashed line -->
  <line x1="220" y1="32" x2="220" y2="138" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
  <circle cx="220" cy="32" r="4" fill="#dc2626"/>
  <text x="228" y="28" fill="#dc2626" font-weight="700" font-size="10">Tmax (sm = R2/X2)</text>
  <!-- Tst -->
  <circle cx="600" cy="112" r="4" fill="#1e293b"/>
  <text x="585" y="102" text-anchor="end" fill="#1e293b" font-weight="600" font-size="10">Tst (s = 1)</text>
  <!-- Labels -->
  <text x="60" y="155" text-anchor="middle" fill="#334155">s = 0</text>
  <text x="220" y="155" text-anchor="middle" fill="#334155">sm</text>
  <text x="600" y="155" text-anchor="middle" fill="#334155">s = 1</text>
  <text x="340" y="169" text-anchor="middle" fill="#334155" font-weight="600">Slip (s) — Speed increases leftwards</text>
  <text x="25" y="80" text-anchor="middle" fill="#334155" font-weight="600" transform="rotate(-90 25 80)">Torque (T)</text>
</svg>`, 'Increasing rotor resistance R2 shifts sm rightward (increases starting torque Tst) while keeping Tmax constant.')}
${key('$T_{max} \\propto \\frac{V^2}{2 X_2}$ is independent of rotor resistance $R_2$. For a slip-ring IM, adding external $R_2$ increases starting torque and lowers starting current.')}

<h3 data-sec="Synchronous Machines">4. Synchronous Machines</h3>
${C('Alternators generate AC at fixed frequency $f = P N_s / 120$. Synchronous motors run at exact $N_s$ at all loads, are <strong>not self-starting</strong>, and can operate at lagging, unity, or leading power factor by varying field excitation.')}
${bento(
  span(6, F('Voltage Regulation', '$\%\\text{VR} = \\frac{E_0 - V}{V} \\times 100$', 'zero VR occurs only at leading PF')),
  span(6, F('Pitch / Breadth Factor', '$k_p = \\cos(\\alpha/2), \\quad k_d = \\frac{\\sin(m\\beta/2)}{m\\sin(\\beta/2)}$', 'reduces harmonics in EMF')),
)}
${T(
  ['Regulation Method', 'Alternate Name', 'Accuracy', 'SSC JE Note'],
  [
    ['Synchronous Impedance', 'EMF Method', 'Pessimistic (high VR)', 'Uses OCC + SCC'],
    ['Ampere-Turn', 'MMF Method', 'Optimistic (low VR)', 'Uses OCC + SCC'],
    ['Zero Power Factor', 'Potier Method', 'Most accurate', 'Uses OCC + ZPF curve'],
  ]
)}
${key('Over-excited synchronous motor running on no-load acts as a <strong>synchronous condenser</strong> (draws leading current), improving power factor and voltage regulation of transmission lines.')}

<h3 data-sec="Fractional kW &amp; Special Motors">5. Fractional kW &amp; Special Motors</h3>
${C('Single-phase induction motors are <strong>not self-starting</strong> because a pulsating field splits into two equal counter-rotating fields. Auxiliary starting methods create a phase shift to produce starting torque.')}
${T(
  ['Motor Type', 'Starting Torque', 'Key Trait', 'Typical Application'],
  [
    ['Split-Phase', 'Low–Moderate', 'Centrifugal switch opens aux. winding', 'Fans, blowers, washing machines'],
    ['Capacitor-Start', 'High', 'Capacitor disconnected after start', 'Compressors, pumps, conveyors'],
    ['Shaded-Pole', 'Very low', 'Shading ring on pole; no switch; cheap', 'Small fans, toys, hair dryers, clocks'],
    ['Universal Motor', 'High', 'Runs on both AC &amp; DC; high speed', 'Mixers, drills, vacuum cleaners'],
    ['Reluctance / Stepper', 'Low / Precise', 'Steps by fixed angle per pulse', 'Clocks, CNC, printers, robotics'],
  ]
)}
${trap('Power conversion shortcut: $1\\,\\text{HP (metric)} = 735.5\\,\\text{W}$, $1\\,\\text{HP (electrical/imperial)} = 746\\,\\text{W}$. So a $\\frac{1}{4}$ HP motor consumes $746/4 = 186.5\\,\\text{W}$ (check options for 186.5 W vs 184 W).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Transformer Core Loss Separation (SSC JE 2024)', 'Core loss of a transformer is 52 W at 40 Hz and 90 W at 60 Hz at the same peak flux density. Find the eddy current loss at 50 Hz.', 'Since $P_i = A f + B f^2$: $52 = 40A + 1600B \\implies 1.3 = A + 40B$. And $90 = 60A + 3600B \\implies 1.5 = A + 60B$. Subtracting: $20B = 0.2 \\implies B = 0.01$. At 50 Hz: $P_e = B f^2 = 0.01 \\times 50^2 = \\mathbf{25\\,W}$.')}
${ex('2. Alternator Synchronous Speed (SSC JE 2024)', 'A 36-pole alternator running at what speed (RPM) produces a frequency of 60 Hz?', '$N_s = \\frac{120 f}{P} = \\frac{120 \\times 60}{36} = \\mathbf{200\\,RPM}$.')}
${ex('3. DC Shunt Motor Speed Control (SSC JE 2024)', 'A 240 V DC shunt motor ($R_a = 0.25\\,\\Omega$) runs at 1000 RPM taking $I_a = 40\\,A$. Find extra resistance in series with armature to reduce speed to 800 RPM at the same $I_a$.', 'Initial $E_{b1} = 240 - 40(0.25) = 230\\,V$. Constant flux &amp; $I_a \\implies E_{b2} = E_{b1} \\times \\frac{800}{1000} = 184\\,V$. Total $R = \\frac{240 - 184}{40} = 1.4\\,\\Omega$. Extra $R_{ext} = 1.4 - 0.25 = \\mathbf{1.15\\,\\Omega}$.')}
${ex('4. 3-Phase IM Rotor Frequency', 'A 4-pole, 50 Hz induction motor runs at 1440 RPM. Find its slip and rotor current frequency.', '$N_s = \\frac{120 \\times 50}{4} = 1500\\,RPM$. Slip $s = \\frac{1500 - 1440}{1500} = 0.04\\,(4\\%)$. Rotor freq. $f_r = s\\,f = 0.04 \\times 50 = \\mathbf{2\\,Hz}$.')}
${ex('5. Quarter-HP Motor Power (SSC JE 2024)', 'What is the power consumption in watts of a $\\frac{1}{4}$ HP motor (electrical)?', 'Using $1\\,\\text{HP} = 746\\,\\text{W}$: $P = \\frac{1}{4} \\times 746 = \\mathbf{186.5\\,W}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before the exam', [
  'DC winding: Lap ($A = P$, high current) vs Wave ($A = 2$, high voltage).',
  'DC series motor: $T_a \\propto I_a^2$ before saturation; never run at no-load.',
  'Transformer: $P_i = A f + B f^2$; max efficiency when $P_{cu} = P_i$.',
  'IM power ratio: $P_g : P_{rcu} : P_{md} = 1 : s : (1 - s)$; $T_{max}$ independent of $R_2$.',
  'Synchronous machine: zero VR only at leading PF; Potier (ZPF) is most accurate method.',
  'Shaded-pole motor: very low starting torque, no centrifugal switch, irreversible rotation.',
])}
{{CTA}}`
