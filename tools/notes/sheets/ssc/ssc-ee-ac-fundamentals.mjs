import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC JE revision of AC Fundamentals: sinusoidal waveforms, RMS/average/form/peak factors, phasors, RLC series & parallel impedance/admittance, resonance & Q-factor, power triangle, and 3-phase star/delta circuits.',
  refs: ['B.L. Theraja — A Textbook of Electrical Technology (Vol. 1)', 'V.K. Mehta — Principles of Electrical Engineering', 'SSC JE Electrical PYQs 2017–2024 (216 Qs)'],
  scope: 'single-phase-ac (174), power-and-power-factor (16), resonance (14), three-phase-circuits (12)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '216 total (2017–2024) — 80% single-phase AC, 7% power & PF, 6.5% resonance, 5.5% 3-phase'],
  ['Focus', 'Form/peak factor values, Z & Y formulas, series vs parallel resonance, power triangle, V_L/I_L in star & delta'],
  ['Traps', 'Half-wave vs full-wave avg/RMS, capacitive vs inductive susceptance sign, BW = f_r/Q, star vs delta √3 factor'],
])}

${MAP('AC Fundamentals Concept Map', `<svg viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AC Fundamentals Concept Map">
  <defs>
    <marker id="ac-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="118" height="46" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="67" y="61" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#1e3a8a">Waveforms</text>
  <text x="67" y="77" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#334155">RMS, Avg, Kf, Kp</text>

  <line x1="126" y1="65" x2="146" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#ac-map-arr)"/>

  <rect x="148" y="42" width="120" height="46" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="208" y="61" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#14532d">RLC &amp; Phasors</text>
  <text x="208" y="77" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#334155">Z = R+jX, Y = G+jB</text>

  <line x1="268" y1="65" x2="288" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#ac-map-arr)"/>

  <rect x="290" y="42" width="118" height="46" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="349" y="61" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#713f12">Resonance</text>
  <text x="349" y="77" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#334155">f0, Q-factor, BW</text>

  <line x1="408" y1="65" x2="428" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#ac-map-arr)"/>

  <rect x="430" y="42" width="114" height="46" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="487" y="61" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#831843">AC Power</text>
  <text x="487" y="77" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#334155">P, Q, S &amp; PF</text>

  <line x1="544" y1="65" x2="564" y2="65" stroke="#475569" stroke-width="1.4" marker-end="url(#ac-map-arr)"/>

  <rect x="566" y="42" width="106" height="46" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="619" y="61" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#4c1d95">3-Phase</text>
  <text x="619" y="77" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#334155">Star (Y) &amp; Delta</text>
</svg>`, 'High-yield SSC JE progression from single-phase waveform metrics to balanced three-phase circuits.')}

<h3 data-sec="Sinusoidal Waveforms & Factors">1. Sinusoidal Waveforms &amp; Form/Peak Factors</h3>
${C('A sinusoidal voltage is $v(t) = V_m \\sin(\\omega t + \\phi)$, where $\\omega = 2\\pi f$ is angular frequency (rad/s), $f = 1/T$ is frequency (Hz), and $\\phi$ is the initial phase angle. A positive $\\phi$ means leading; a negative $\\phi$ means lagging.')}

${MAP('Sinusoidal Waveform Key Values', `<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sinusoidal Waveform Diagram">
  <defs>
    <marker id="ac-wav-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <line x1="50" y1="88" x2="600" y2="88" stroke="#334155" stroke-width="1.2" marker-end="url(#ac-wav-arr)"/>
  <line x1="65" y1="152" x2="65" y2="18" stroke="#334155" stroke-width="1.2" marker-end="url(#ac-wav-arr)"/>
  <text x="608" y="92" font-family="system-ui,sans-serif" font-size="11" fill="#334155">ωt</text>
  <text x="58" y="13" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#334155">v(t)</text>

  <path d="M 65 88 Q 127.5 -22 190 88 T 315 88 T 440 88 T 565 88" fill="none" stroke="#2563eb" stroke-width="2.4"/>

  <line x1="65" y1="33" x2="565" y2="33" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="58" y="36" text-anchor="end" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="#1e3a8a">Vm</text>

  <line x1="65" y1="49" x2="565" y2="49" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="5 3"/>
  <text x="58" y="52" text-anchor="end" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#15803d">0.707Vm</text>
  <text x="485" y="45" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#15803d">RMS value</text>

  <line x1="65" y1="53" x2="565" y2="53" stroke="#d97706" stroke-width="1.1" stroke-dasharray="2 3"/>
  <text x="58" y="64" text-anchor="end" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#b45309">0.637Vm</text>
  <text x="485" y="65" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#b45309">Avg (half-cycle)</text>

  <text x="190" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">π</text>
  <text x="315" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">2π (T)</text>
  <text x="440" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">3π</text>
  <text x="565" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">4π</text>

  <line x1="65" y1="142" x2="315" y2="142" stroke="#475569" stroke-width="1.2"/>
  <line x1="65" y1="137" x2="65" y2="147" stroke="#475569" stroke-width="1.2"/>
  <line x1="315" y1="137" x2="315" y2="147" stroke="#475569" stroke-width="1.2"/>
  <text x="190" y="156" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="#334155">One full cycle (T = 1/f)</text>
</svg>`, 'For a pure sine wave, RMS = 0.707 Vm and half-cycle average = 0.637 Vm; full-cycle average is always zero.')}

${bento(
  span(6, F('RMS Value (Sine Wave)', '$V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707\\,V_m$', 'Effective / heating value')),
  span(6, F('Average Value (Half-Cycle)', '$V_{\\text{avg}} = \\frac{2V_m}{\\pi} \\approx 0.637\\,V_m$', 'Full-cycle avg = 0')),
  span(6, F('Form Factor ($K_f$)', '$K_f = \\frac{V_{\\text{rms}}}{V_{\\text{avg}}} = \\frac{\\pi}{2\\sqrt{2}} \\approx 1.11$', 'Sine wave standard')),
  span(6, F('Peak / Crest Factor ($K_p$)', '$K_p = \\frac{V_m}{V_{\\text{rms}}} = \\sqrt{2} \\approx 1.414$', 'Insulation stress check')),
)}

${T(['Waveform', 'RMS Value', 'Avg Value (half/full)', 'Form Factor (Kf)', 'Peak Factor (Kp)'], [
  ['Pure Sine Wave', '$V_m/\\sqrt{2} = 0.707\\,V_m$', '$2V_m/\\pi = 0.637\\,V_m$', '$1.11$', '$1.414$'],
  ['Half-Wave Rectified', '$V_m/2 = 0.5\\,V_m$', '$V_m/\\pi = 0.318\\,V_m$', '$1.57$', '$2.0$'],
  ['Full-Wave Rectified', '$V_m/\\sqrt{2} = 0.707\\,V_m$', '$2V_m/\\pi = 0.637\\,V_m$', '$1.11$', '$1.414$'],
  ['Square / Rectangular', '$V_m$', '$V_m$', '$1.0$', '$1.0$'],
  ['Triangular / Sawtooth', '$V_m/\\sqrt{3} = 0.577\\,V_m$', '$V_m/2 = 0.5\\,V_m$', '$1.155$', '$1.732$'],
])}

${trap('AC meters (moving-iron, dynamometer) always read <b>RMS</b> values unless stated otherwise. For a half-wave rectified sine wave, $K_f = \\pi/2 \\approx 1.57$ and $K_p = 2$, NOT $1.11$ and $1.414$.')}

<h3 data-sec="Phasors, Impedance & Admittance">2. Phasors, RLC Circuits, Impedance &amp; Admittance</h3>
${C('Phasors represent sinusoidal quantities of the same frequency as rotating vectors using RMS magnitude and phase angle. Pure $R$ has $V$ and $I$ in phase; pure $L$ has $I$ <b>lagging</b> $V$ by $90^\\circ$ (CIVIL: C → I before V; I after V in L); pure $C$ has $I$ <b>leading</b> $V$ by $90^\\circ$.')}

${bento(
  span(6, F('Inductive Reactance', '$X_L = \\omega L = 2\\pi f L$', 'Increases linearly with f')),
  span(6, F('Capacitive Reactance', '$X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}$', 'Inversely proportional to f')),
  span(6, F('Series RLC Impedance', '$Z = R + j(X_L - X_C)$', '$|Z| = \\sqrt{R^2 + (X_L - X_C)^2}$')),
  span(6, F('Phase Angle ($\\phi$)', '$\\tan\\phi = \\frac{X_L - X_C}{R}$', 'Positive = lagging I')),
  span(6, F('Admittance ($Y = 1/Z$)', '$Y = G + jB = \\frac{R}{Z^2} - j\\frac{X}{Z^2}$', 'Unit: Siemens (S) or mho')),
  span(6, F('Inductive Susceptance ($B_L$)', '$B_L = \\frac{-X_L}{R^2 + X_L^2}$', 'Negative for RL parallel')),
)}

${T(['Circuit Type', 'Impedance / Admittance', 'Phase Relationship', 'Power Factor'], [
  ['Pure $R$', '$Z = R$', '$I$ in phase with $V$ ($\\phi = 0^\\circ$)', '$\\cos\\phi = 1$ (unity)'],
  ['Pure $L$', '$Z = jX_L$', '$I$ lags $V$ by $90^\\circ$', '$0$ lagging'],
  ['Pure $C$', '$Z = -jX_C$', '$I$ leads $V$ by $90^\\circ$', '$0$ leading'],
  ['Series RL', '$Z = R + jX_L$', '$I$ lags $V$ by $\\tan^{-1}(X_L/R)$', '$R/Z$ lagging'],
  ['Series RC', '$Z = R - jX_C$', '$I$ leads $V$ by $\\tan^{-1}(X_C/R)$', '$R/Z$ leading'],
  ['Parallel RL', '$Y = \\frac{1}{R} - j\\frac{1}{X_L}$', '$I$ lags $V$ by $\\tan^{-1}(R/X_L)$', '$G/Y$ lagging'],
])}

${key('In rectangular impedance $Z = R - jX_C$, the negative imaginary part immediately tells you the circuit is <b>capacitive</b>, so current leads voltage by $\\phi = \\tan^{-1}(X_C/R)$.')}

<h3 data-sec="Resonance & Q-Factor">3. Resonance, Quality Factor (Q) &amp; Bandwidth</h3>
${C('Resonance occurs when the reactive parts cancel out ($X_L = X_C$ in series, or $B_L = B_C$ in parallel), making the circuit purely resistive with <b>unity power factor</b>. Series resonance is a <b>voltage acceptor</b> (minimum $Z$, maximum $I$); parallel resonance is a <b>current rejector</b> (maximum $Z$, minimum line $I$).')}

${MAP('Series RLC Resonance Curve (Current vs Frequency)', `<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Series RLC Resonance Curve">
  <defs>
    <marker id="ac-res-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <line x1="65" y1="140" x2="590" y2="140" stroke="#334155" stroke-width="1.3" marker-end="url(#ac-res-arr)"/>
  <line x1="65" y1="140" x2="65" y2="16" stroke="#334155" stroke-width="1.3" marker-end="url(#ac-res-arr)"/>
  <text x="600" y="144" font-family="system-ui,sans-serif" font-size="11" fill="#334155">f</text>
  <text x="60" y="12" text-anchor="end" font-family="system-ui,sans-serif" font-size="11" fill="#334155">I</text>

  <path d="M 75 136 C 170 132, 240 120, 275 68 C 295 38, 305 25, 315 25 C 325 25, 335 38, 355 68 C 390 120, 460 132, 560 136" fill="none" stroke="#2563eb" stroke-width="2.4"/>

  <line x1="315" y1="25" x2="315" y2="140" stroke="#1e40af" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="315" y="155" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#1e3a8a">f0 (fr)</text>
  <text x="323" y="29" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#1e3a8a">Imax = V/R</text>

  <line x1="65" y1="60" x2="560" y2="60" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="5 3"/>
  <text x="59" y="63" text-anchor="end" font-family="system-ui,sans-serif" font-size="9" font-weight="600" fill="#b91c1c">0.707 Imax</text>

  <line x1="270" y1="60" x2="270" y2="140" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="360" y1="60" x2="360" y2="140" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="266" y="155" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#b91c1c">f1</text>
  <text x="364" y="155" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#b91c1c">f2</text>

  <line x1="270" y1="88" x2="360" y2="88" stroke="#16a34a" stroke-width="1.6"/>
  <text x="315" y="83" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#15803d">BW = f2 - f1</text>

  <text x="155" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">Capacitive (XC &gt; XL)</text>
  <text x="475" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">Inductive (XL &gt; XC)</text>
</svg>`, 'At half-power frequencies f1 and f2, current drops to Imax/√2 (power halves) and the phase angle is ±45°.')}

${bento(
  span(6, F('Resonant Frequency', '$f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$', 'Series &amp; ideal parallel')),
  span(6, F('Quality Factor (Series)', '$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{\\omega_0 L}{R}$', 'Voltage magnification: $V_L = V_C = Q\\,V$')),
  span(6, F('Bandwidth (BW)', '$BW = f_2 - f_1 = \\frac{f_0}{Q} = \\frac{R}{2\\pi L}$', 'Half-power ($-3\\text{ dB}$) points')),
  span(6, F('Geometric Mean', '$f_0 = \\sqrt{f_1\\,f_2}$', 'Always exact for series RLC')),
)}

${T(['Property', 'Series RLC Resonance', 'Parallel RLC Resonance (Tank)'], [
  ['Impedance ($Z$)', 'Minimum ($Z = R$)', 'Maximum ($Z = L/(CR)$ dynamic)'],
  ['Current ($I$)', 'Maximum ($I = V/R$)', 'Minimum ($I = V/Z_d$)'],
  ['Power Factor', 'Unity ($\\cos\\phi = 1$)', 'Unity ($\\cos\\phi = 1$)'],
  ['Magnification', 'Voltage ($V_L = V_C = Q V$)', 'Current ($I_L = I_C = Q I$)'],
  ['Common Name', 'Acceptor circuit', 'Rejector / tank circuit'],
])}

<h3 data-sec="AC Power Triangle & Power Factor">4. AC Power Triangle &amp; Power Factor</h3>
${C('In any AC circuit, power has three components forming a right-angled power triangle: <b>active (real) power $P$</b> consumed by resistance, <b>reactive power $Q$</b> exchanged with $L$ and $C$, and <b>apparent power $S$</b> supplied by the source.')}

${MAP('AC Power Triangle (Lagging Load)', `<svg viewBox="0 0 620 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AC Power Triangle Diagram">
  <polygon points="150,128 450,128 450,28" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2"/>
  <rect x="436" y="114" width="14" height="14" fill="none" stroke="#1e3a8a" stroke-width="1.4"/>
  <path d="M 200 128 A 50 50 0 0 0 197 112" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <text x="210" y="119" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#b91c1c">φ</text>

  <text x="300" y="147" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#15803d">Active Power P = V I cosφ (Watts, kW)</text>
  <text x="462" y="75" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#b45309">Reactive Power</text>
  <text x="462" y="91" font-family="system-ui,sans-serif" font-size="10.5" fill="#92400e">Q = V I sinφ (VAR)</text>
  <text x="275" y="65" text-anchor="middle" transform="rotate(-18.4 275 65)" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">Apparent Power S = V I (VA, kVA)</text>
</svg>`, 'For lagging (inductive) loads Q > 0; for leading (capacitive) loads Q < 0. Improving PF reduces line current and I²R losses.')}

${bento(
  span(6, F('Active Power ($P$)', '$P = VI\\cos\\phi = I^2 R$', 'Unit: W or kW')),
  span(6, F('Reactive Power ($Q$)', '$Q = VI\\sin\\phi = I^2 X$', 'Unit: VAR or kVAR')),
  span(6, F('Apparent Power ($S$)', '$S = VI = \\sqrt{P^2 + Q^2}$', 'Unit: VA or kVA')),
  span(6, F('Power Factor ($\\cos\\phi$)', '$\\cos\\phi = \\frac{P}{S} = \\frac{R}{Z}$', 'Range: $0$ to $1$')),
)}

${key('Shunt capacitor rating required to improve PF from $\\cos\\phi_1$ to $\\cos\\phi_2$ at constant load $P$: $Q_C = P(\\tan\\phi_1 - \\tan\\phi_2)$ kVAR.')}

<h3 data-sec="Three-Phase Star & Delta Circuits">5. Three-Phase Balanced Star (Y) &amp; Delta (Δ) Circuits</h3>
${C('A balanced three-phase system has three equal sinusoidal voltages displaced by $120^\\circ$ from each other ($V_R + V_Y + V_B = 0$). Line quantities ($V_L, I_L$) are measured between lines; phase quantities ($V_{ph}, I_{ph}$) are measured across one winding.')}

${MAP('Balanced 3-Phase Star Phasor Diagram', `<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-Phase Phasor Diagram">
  <defs>
    <marker id="ac-3ph-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="ac-3ph-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ca8a04"/>
    </marker>
    <marker id="ac-3ph-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="ac-3ph-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <circle cx="240" cy="86" r="56" fill="none" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="240" y1="86" x2="296" y2="86" stroke="#dc2626" stroke-width="2.2" marker-end="url(#ac-3ph-r)"/>
  <line x1="240" y1="86" x2="212" y2="134" stroke="#ca8a04" stroke-width="2.2" marker-end="url(#ac-3ph-y)"/>
  <line x1="240" y1="86" x2="212" y2="38" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ac-3ph-b)"/>

  <line x1="240" y1="86" x2="322" y2="38" stroke="#15803d" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#ac-3ph-g)"/>
  <text x="303" y="90" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">VR (0°)</text>
  <text x="198" y="146" text-anchor="end" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#a16207">VY (-120°)</text>
  <text x="198" y="34" text-anchor="end" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">VB (+120°)</text>
  <text x="328" y="36" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#15803d">VRY = √3 Vph (+30°)</text>

  <rect x="415" y="28" width="195" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="430" y="52" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Phase Displacement</text>
  <text x="430" y="72" font-family="system-ui,sans-serif" font-size="10" fill="#334155">• VR, VY, VB: 120° apart</text>
  <text x="430" y="90" font-family="system-ui,sans-serif" font-size="10" fill="#334155">• Star: VRY leads VR by 30°</text>
  <text x="430" y="108" font-family="system-ui,sans-serif" font-size="10" fill="#334155">• Delta: IR lags IRY by 30°</text>
  <text x="430" y="124" font-family="system-ui,sans-serif" font-size="10" fill="#334155">• Balanced sum = 0</text>
</svg>`, 'In Star (Y), line voltage is √3 times phase voltage and leads it by 30°. In Delta (Δ), line current is √3 times phase current.')}

${T(['Parameter', 'Star (Y) Connection', 'Delta (Δ) Connection'], [
  ['Voltage Relation', '$V_L = \\sqrt{3}\\,V_{ph}$ ($V_L$ leads by $30^\\circ$)', '$V_L = V_{ph}$'],
  ['Current Relation', '$I_L = I_{ph}$', '$I_L = \\sqrt{3}\\,I_{ph}$ ($I_L$ lags by $30^\\circ$)'],
  ['Active Power ($P$)', '$\\sqrt{3}\\,V_L I_L \\cos\\phi = 3\\,V_{ph} I_{ph} \\cos\\phi$', '$\\sqrt{3}\\,V_L I_L \\cos\\phi = 3\\,V_{ph} I_{ph} \\cos\\phi$'],
  ['Neutral Point', 'Available (supports 3-phase 4-wire)', 'Not available (3-wire only)'],
  ['Power Ratio', '$P_{\\Delta} = 3\\,P_Y$ (for same impedance &amp; $V_L$)', 'Used for high starting torque'],
])}

${key('For the same line voltage $V_L$ and same three equal impedances, connecting them in <b>Delta</b> draws <b>3 times</b> the power of a Star connection: $P_{\\Delta} = 3 P_Y$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Frequency from Sinusoidal Equation (SSC JE PYQ)', 'The sinusoidal voltage is $v(t) = 50\\sin(80\\pi t)$ V. Find its frequency and RMS value.', 'Comparing with $v(t) = V_m\\sin(2\\pi f t)$: $2\\pi f = 80\\pi \\Rightarrow f = \\mathbf{40\\text{ Hz}}$. RMS value: $V_{\\text{rms}} = 50/\\sqrt{2} \\approx \\mathbf{35.36\\text{ V}}$.')}
${ex('2. Capacitive Circuit Phase Angle (SSC JE PYQ)', 'A 15 V source is applied to an impedance $Z = (6 - j8)\\,\\Omega$. Find the angle by which current leads voltage.', 'Here $R = 6\\,\\Omega$ and $X_C = 8\\,\\Omega$. $\\phi = \\tan^{-1}(X_C/R) = \\tan^{-1}(8/6) = \\tan^{-1}(4/3) \\approx \\mathbf{53.13^\\circ}$ (current leads voltage because of $-j$).')}
${ex('3. Parallel RL Susceptance (SSC JE PYQ)', 'In a parallel RL circuit with resistance $R$ and inductive reactance $X_L$, find the inductive susceptance.', 'Admittance of the inductive branch is $Y_L = \\frac{1}{jX_L} = -j\\frac{1}{X_L}$. For a series RL converted to parallel, $B_L = \\frac{-X_L}{R^2 + X_L^2}$. Always remember the <b>negative sign</b> for inductive susceptance.')}
${ex('4. Series RLC Resonance Parameters', 'A series RLC circuit has $R = 10\\,\\Omega$, $L = 0.1\\text{ H}$, and $C = 10\\,\\mu\\text{F}$. Find resonant frequency $f_0$, Q-factor, and bandwidth.', '$f_0 = \\frac{1}{2\\pi\\sqrt{0.1 \\times 10^{-5}}} = \\frac{1}{2\\pi \\times 10^{-3}} \\approx \\mathbf{159.15\\text{ Hz}}$. $Q = \\frac{1}{10}\\sqrt{\\frac{0.1}{10^{-5}}} = \\frac{100}{10} = \\mathbf{10}$. $BW = \\frac{f_0}{Q} = \\frac{159.15}{10} \\approx \\mathbf{15.9\\text{ Hz}}$.')}
${ex('5. Delta 3-Phase Line vs Phase Voltage (SSC JE PYQ)', 'The line voltage of a balanced delta-connected 3-phase circuit is $415\\text{ V}$. What is the phase voltage?', 'In a delta connection, $V_{ph} = V_L$ always. Therefore, $V_{ph} = \\mathbf{415\\text{ V}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  'Pure sine wave: $V_{\\text{rms}} = 0.707 V_m$, $V_{\\text{avg}} = 0.637 V_m$, $K_f = 1.11$, $K_p = 1.414$.',
  'Half-wave rectified sine: $V_{\\text{rms}} = 0.5 V_m$, $V_{\\text{avg}} = 0.318 V_m$, $K_f = 1.57$, $K_p = 2.0$.',
  'Inductive circuit: $I$ lags $V$, $Q > 0$, $B_L < 0$. Capacitive circuit: $I$ leads $V$, $Q < 0$, $B_C > 0$.',
  'Series resonance: $Z_{\\min} = R$, $I_{\\max} = V/R$, $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$, $BW = f_0/Q$.',
  'Parallel resonance: $Z_{\\max} = L/(CR)$, $I_{\\min}$, unity PF (rejector/tank circuit).',
  'Power triangle: $S^2 = P^2 + Q^2$, $\\cos\\phi = P/S = R/Z$, $Q_C = P(\\tan\\phi_1 - \\tan\\phi_2)$.',
  'Star: $V_L = \\sqrt{3} V_{ph}$, $I_L = I_{ph}$. Delta: $V_L = V_{ph}$, $I_L = \\sqrt{3} I_{ph}$. Both: $P = \\sqrt{3} V_L I_L \\cos\\phi$.',
])}
{{CTA}}`
