import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { C, F as _F, bento, h3, span } from '../../base.mjs'
const F = (t, eq, note) => _F(t, `$${eq}$`, note)
import { DEF, STEPS, DERIVE, SPLIT, PTS, MAP, PATTERN, CHK } from '../../blocks.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const figs = JSON.parse(readFileSync(join(__dirname, 'pe_figs.json'), 'utf8'))

const ex = (n, title, stem, steps, trap) =>
  `<div class="ex"><div class="eh">Example ${n} · ${title}</div><p>${stem}</p>${steps.map((s) => `<p>${s}</p>`).join('')}<p class="ans"><b>Shortcut / Trap:</b> ${trap}</p></div>`

const TABLE = (title, cols, rows) =>
  `<div class="vs-tbl" style="margin:6px 0"><div style="font-weight:700;font-size:8.5pt;margin-bottom:3px;color:var(--acc-2)">${title}</div><table style="width:100%;border-collapse:collapse;font-size:7.7pt"><thead><tr>${cols.map((c) => `<th style="text-align:left;padding:3px 6px;background:var(--acc-soft);border-bottom:1px solid var(--acc);color:var(--acc-2)">${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((cell, i) => `<td style="padding:3px 6px;border-bottom:1px solid #e5e7eb;${i === 0 ? 'font-weight:600' : ''}">${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

const figBox = (svg, cap) => `<div class="fig">${svg}<div class="cap">${cap}</div></div>`

export const meta = {
  lede: 'Complete high-yield GATE EE revision guide for Power Electronics: power semiconductor devices & protection, single- and three-phase controlled rectifiers, DC-DC choppers & commutation techniques, voltage-source inverters (180°/120° & SPWM), and AC voltage controllers for R and RL loads.',
  refs: ['GATE EE Official Syllabus', 'P. S. Bimbhra · Power Electronics', 'M. H. Rashid · Power Electronics'],
  scope: 'ac-voltage-controllers (42) · single-and-three-phase-rectifier (16) · power-semiconductor-devices (5) · inverters (3) · choppers-and-commutation-techniques (1) · 67 tagged PYQs.',
}

export const pages = [
  // Page 1 of content: Overview, Pattern, Concept Map, Power Devices
  [
    '{{HEADER}}',
    PATTERN([
      ['Weightage', 'High (67 PYQs, 2010–2026)'],
      ['Formats', '34 MCQ · 32 NAT · 1 MSQ'],
      ['Top Subtopics', 'AC Voltage Controllers (42) · Rectifiers (16) · Devices (5) · Inverters (3) · Choppers (1)'],
      ['Core Skills', 'Waveform sketching · Avg/RMS integration · α ≥ φ control · Volt-second balance'],
    ]),
    MAP(
      'Big-Picture Concept Map — Power Electronics',
      figs.map,
      'Energy-conversion roadmap: semiconductor switching & commutation determine converter topology, operating quadrant, and harmonic spectrum.'
    ),
    h3('1', 'Power Semiconductor Devices', '5 PYQs'),
    C('Power switches fall into three classes: <b>uncontrolled</b> (Power Diode), <b>semi-controlled</b> (SCR/TRIAC: gate turns ON only, commutation turns OFF), and <b>fully controlled</b> (BJT, MOSFET, IGBT, GTO: gate controls both ON and OFF).'),
    SPLIT(
      figBox(figs.scr_iv, 'SCR static V–I curve: forward blocking ($V_{AK} < V_{BO}$), snapback once $I_A > I_L$, conduction until $I_A < I_H$.'),
      [
        DEF('Latching vs Holding Current', 'Latching current ($I_L$) is the minimum anode current required during <b>turn-ON</b> to keep the SCR latched after gate pulse removal. Holding current ($I_H$) is the minimum current to stay ON during <b>turn-OFF</b> ($I_L > I_H$).'),
        DEF('Snubber Protection', 'Series inductor $L_s$ limits $di/dt$ (hot-spot prevention). Parallel $R_s C_s$ snubber limits $dv/dt$ (false triggering prevention).'),
      ],
    ),
    bento(
      span(12, F('Switching Speed Order', String.raw`\text{MOSFET} > \text{IGBT} > \text{BJT} > \text{GTO} > \text{SCR}`, 'Fastest (unipolar majority-carrier) to slowest')),
      span(12, F('Turn-Off Margin & Latching', String.raw`t_{\text{off,ckt}} > t_q, \quad I_L \approx 2\text{–}3\,I_H`, 'Circuit turn-off must exceed device t_q')),
    ),
    TABLE(
      'Power Device Comparison (GATE Quick Pick)',
      ['Parameter', 'MOSFET', 'IGBT', 'SCR (Thyristor)'],
      [
        ['Carrier Type', 'Unipolar (majority)', 'Bipolar + MOS gate', 'Bipolar (PNPN)'],
        ['Gate Drive', 'Voltage-controlled', 'Voltage-controlled', 'Current pulse (ON only)'],
        ['Switching Freq.', 'Highest (100s kHz)', 'Medium (20–50 kHz)', 'Lowest (<1 kHz)'],
        ['Power Rating', 'Low V, high f_s', 'High V, high I', 'Highest V & I'],
        ['Temp. Coeff.', 'Positive (R_DS(on))', 'Slightly positive', 'Negative'],
      ],
    ),
    PTS('Device Traps', [
      '<b>MOSFET</b> has a positive temperature coefficient of $R_{DS(\\text{on})}$, so paralleling shares current naturally without ballast resistors.',
      '<b>Reverse recovery time $t_{rr}$</b> causes switching loss and overshoot in fast diodes; Schottky diodes have zero minority-carrier storage.',
    ]),
  ],

  // Section 2: Single-Phase Rectifiers
  [
    h3('2', 'Single-Phase Phase-Controlled Rectifiers', '16 PYQs total'),
    C('Phase-controlled rectifiers convert AC to variable DC by delaying thyristor firing by angle $\\alpha$ from the natural commutation instant (zero crossing of $v_s$ for 1φ). Always sketch $v_o(\\omega t)$ first before computing average or RMS voltage.'),
    SPLIT(
      figBox(figs.rect_1p, '1φ controlled rectifier feeding an R+L load.'),
      figBox(figs.rect_wf, 'Output voltage $v_o(\\omega t)$ of a 1φ full converter in CCM at $\\alpha = 60°$.'),
    ),
    bento(
      span(6, F('1φ Half-Wave (R Load)', String.raw`V_o = \frac{V_m}{2\pi}(1 + \cos\alpha)`, '0 ≤ α ≤ π; discontinuous current')),
      span(6, F('1φ Full Bridge (CCM)', String.raw`V_o = \frac{2V_m}{\pi}\cos\alpha`, '2-quadrant: −90°..90° (inverter for α > 90°)')),
      span(6, F('1φ Semi-Converter (CCM)', String.raw`V_o = \frac{V_m}{\pi}(1 + \cos\alpha)`, '1-quadrant only (V_o ≥ 0); FWD path')),
      span(6, F('1φ Diode Bridge (α = 0)', String.raw`V_o = \frac{2V_m}{\pi}, \quad V_{\text{rms}} = V_s`, 'Ideal R load: P_o = V_s² / R')),
      span(6, F('Input Power Factor (CCM)', String.raw`\text{PF} = \frac{2\sqrt{2}}{\pi}\cos\alpha`, 'Displacement factor DF = cos α')),
      span(12, F('Source Inductance Drop', String.raw`V_o = \frac{2V_m}{\pi}\cos\alpha - \frac{2\omega L_s}{\pi}I_o`, 'Overlap angle μ reduces avg V_o')),
    ),
    STEPS('Asymmetric 1φ Rectifier Method (e.g., 3 SCR + 1 Diode)', [
      'Sketch $v_s(\\omega t)$ and mark the firing angle $\\alpha$ of every SCR over one full $360°$ cycle.',
      'Identify the conducting pair in each sub-interval (supply path vs freewheeling path where $v_o = 0$).',
      'Integrate $V_o = \\frac{1}{2\\pi}\\int_0^{2\\pi} v_o(\\omega t)\\,d(\\omega t)$ and verify polarity across the diode.',
    ]),
    ex(
      1,
      '1φ Full-Bridge Diode Rectifier Active Power (GATE EE 2022)',
      'A single-phase full-bridge diode rectifier feeds a $50\\,\\Omega$ resistive load from a $200\\text{ V}$ (rms), $50\\text{ Hz}$ AC supply. With ideal diodes, find the active power drawn by the load.',
      [
        'For an ideal full-bridge diode rectifier feeding a pure $R$ load, $v_o(t) = |v_s(t)|$.',
        'Therefore $V_{o,\\text{rms}} = V_{s,\\text{rms}} = 200\\text{ V}$.',
        'Active power: $P = V_{o,\\text{rms}}^2 / R = 200^2 / 50 = 800\\text{ W}$.',
      ],
      'Never use $V_{o,\\text{avg}}^2 / R$ for active power in a resistor—heating depends strictly on RMS voltage.',
    ),
    ex(
      2,
      'Asymmetric 1φ Rectifier — 3 SCR + 1 Diode (GATE EE 2023)',
      'A 1φ bridge with thyristors $T_1, T_2, T_3$ and diode $D_1$ feeds a $10\\text{ A}$ constant-current load from $v_s = V_m\\sin(\\omega t)$. $T_1, T_3$ fire at $\\alpha = 60°$ and $T_2$ fires at $\\alpha = 240°$. Find $V_o$ in terms of $V_m$.',
      [
        'From $60°$ to $180°$: $T_1$ and $D_1$ conduct, giving $v_o = +v_s$.',
        'From $180°$ to $240°$: $v_s$ reverses; $D_1$ freewheels with $T_3$, giving $v_o = 0$.',
        'From $240°$ to $360°$: $T_2$ and $T_3$ conduct, giving $v_o = -v_s$. Average: $V_o = \\frac{V_m}{\\pi}(1 + \\cos 60°) = \\frac{1.5 V_m}{\\pi}$.',
      ],
      'Freewheeling happens whenever the diode becomes forward-biased after zero crossing before the next SCR fires.',
    ),
  ],

  // Section 3: Three-Phase Rectifiers
  [
    h3('3', 'Three-Phase Controlled Rectifiers', 'High-pulse AC–DC'),
    C('Three-phase rectifiers raise pulse number ($p = 3$ for half-wave, $p = 6$ for full bridge), sharply reducing output ripple and input current THD. Firing angle $\\alpha$ is measured from the voltage crossover point ($30°$ after the phase zero crossing).'),
    bento(
      span(12, F('3φ Half-Wave (M3, CCM)', String.raw`V_o = \frac{3\sqrt{3}\,V_{m,\text{ph}}}{2\pi}\cos\alpha`, '3-pulse; 120° conduction per SCR')),
      span(6, F('3φ Full Bridge (B6, CCM)', String.raw`V_o = \frac{3V_{m,L}}{\pi}\cos\alpha`, '6-pulse; V_m,L = √3 V_m,ph')),
      span(6, F('3φ Semi-Converter (CCM)', String.raw`V_o = \frac{3V_{m,L}}{2\pi}(1 + \cos\alpha)`, '1-quadrant; continuous for α ≤ 60°')),
      span(12, F('3φ B6 Overlap Drop', String.raw`V_o = \frac{3V_{m,L}}{\pi}\cos\alpha - \frac{3\omega L_s}{\pi}I_o`, 'Commutation drop = (3ωL_s/π) I_o')),
    ),
    TABLE(
      '1φ vs 3φ Full-Bridge Controlled Rectifiers (CCM)',
      ['Parameter', '1φ Full Bridge', '3φ Full Bridge (B6)'],
      [
        ['Pulse Number (p)', '2 pulses/cycle (100 Hz)', '6 pulses/cycle (300 Hz)'],
        ['SCR Conduction', '180° each', '120° each (2 ON at once)'],
        ['Max Avg Output V_o', '2V_m / π = 0.90 V_s,rms', '3V_m,L / π = 1.35 V_L,rms'],
        ['Dominant Output Harm.', '2f_s (even)', '6f_s (input: 6k ± 1)'],
        ['Input Current THD', '48.34%', '31.08%'],
      ],
    ),
    PTS('Rectifier Harmonic Rule', [
      'For a $p$-pulse rectifier: input harmonics are $h = np \\pm 1$ and output harmonics are $h = np$ ($n = 1, 2, 3, \\dots$).',
      'For a 3φ B6 bridge: input harmonics are <b>5, 7, 11, 13…</b> with amplitude $I_h = I_1 / h$.',
    ]),
  ],

  // Section 4: DC-DC Choppers & Commutation
  [
    h3('4', 'DC-DC Choppers & Commutation Techniques', '1 PYQ + core NAT'),
    C('Choppers convert fixed DC input $V_s$ into regulated DC output $V_o$ via PWM switching at duty ratio $D = t_{\\text{on}} / T_s$. Use <b>volt-second balance</b> on $L$ for voltage gain and <b>amp-second balance</b> on $C$ for output voltage ripple.'),
    SPLIT(
      figBox(figs.buck, 'Buck (step-down) DC-DC converter: $V_o = D V_s$.'),
      figBox(figs.boost, 'Boost (step-up) DC-DC converter: $V_o = V_s / (1-D)$.'),
    ),
    figBox(figs.buck_il, 'Inductor current $i_L(t)$ in CCM (solid) vs boundary conduction mode BCM (dashed).'),
    bento(
      span(12, F('Buck Converter (CCM)', String.raw`V_o = D V_s, \quad \Delta I_L = \frac{V_s D(1-D)}{f_s L}`, 'Critical L_min = R(1−D) / (2f_s)')),
      span(12, F('Boost Converter (CCM)', String.raw`V_o = \frac{V_s}{1-D}, \quad \Delta I_L = \frac{V_s D}{f_s L}`, 'Critical L_min = RD(1−D)² / (2f_s)')),
      span(12, F('Buck-Boost / Flyback', String.raw`V_o = -\frac{D}{1-D}V_s`, 'Inverting; |V_o| > V_s when D > 0.5')),
      span(12, F('Buck Voltage Ripple', String.raw`\Delta V_o = \frac{\Delta I_L}{8 f_s C} = \frac{V_s D(1-D)}{8 f_s^2 LC}`, 'Charge balance over half-period')),
    ),
    DERIVE('Volt-Second Balance', [
      'In periodic steady state, average voltage across an ideal inductor is zero: $\\langle v_L \\rangle = D v_{L,\\text{on}} + (1-D) v_{L,\\text{off}} = 0$.',
      'Buck: $D(V_s - V_o) + (1-D)(-V_o) = 0 \\Rightarrow V_o = D V_s$.',
      'Boost: $D V_s + (1-D)(V_s - V_o) = 0 \\Rightarrow V_o = V_s / (1-D)$.',
    ]),
    ex(
      3,
      'Boost Converter in Boundary Conduction Mode (GATE EE 2026)',
      'In a steady-state boost converter, inductor current rises linearly from $0$ to $6\\text{ A}$ in $10\\,\\mu\\text{s}$ and falls from $6$ to $0\\text{ A}$ in the next $10\\,\\mu\\text{s}$. Find $D$, $I_L$, and average load current $I_o$.',
      [
        '$T_s = 10 + 10 = 20\\,\\mu\\text{s}$ ($f_s = 50\\text{ kHz}$), so duty ratio $D = t_{\\text{on}}/T_s = 10/20 = 0.5$.',
        'Triangular wave from $0$ to $6\\text{ A}$ has average $I_L = (0 + 6)/2 = 3\\text{ A}$.',
        'Average diode (load) current: $I_o = I_L(1 - D) = 3 \\times 0.5 = 1.5\\text{ A}$.',
      ],
      'In a boost converter, load current equals diode current—NOT inductor current ($I_o = I_L(1-D)$).',
    ),
    TABLE(
      'SCR Commutation Techniques',
      ['Class', 'Name', 'Mechanism'],
      [
        ['Class A', 'Load Commutation', 'Underdamped RLC load rings current to zero'],
        ['Class B', 'Self / Resonant', 'Parallel LC tank reverses SCR current'],
        ['Class C', 'Complementary', 'Firing main SCR turns OFF auxiliary SCR via C'],
        ['Class D', 'Auxiliary', 'Auxiliary SCR discharges C to reverse-bias main SCR'],
        ['Class E / F', 'External / Line', 'External pulse or AC line zero crossing'],
      ],
    ),
  ],

  // Section 5: Inverters
  [
    h3('5', 'Inverters (DC to AC Conversion)', '3 PYQs'),
    C('A Voltage Source Inverter (VSI) converts fixed DC $V_s$ into controllable AC voltage and frequency. In 180° square-wave mode, output voltage depends only on $V_s$ and switching pattern, while the load impedance shapes the current.'),
    figBox(figs.vsi_wf, '1φ full-bridge VSI square-wave output ($\\pm V_s$) and fundamental sine wave ($\\frac{4V_s}{\\pi}\\sin\\omega t$).'),
    bento(
      span(12, F('1φ Half-Bridge VSI', String.raw`V_{o,\text{rms}} = \frac{V_s}{2}, \quad V_{1,\text{rms}} = \frac{\sqrt{2}\,V_s}{\pi}`, 'Square wave ±V_s/2; odd harmonics')),
      span(12, F('1φ Full-Bridge VSI', String.raw`V_{o,\text{rms}} = V_s, \quad V_{1,\text{rms}} = \frac{2\sqrt{2}\,V_s}{\pi}`, '2× voltage of half-bridge')),
      span(12, F('Full-Bridge Fourier Series', String.raw`v_o = \sum_{n=1,3,5\dots} \frac{4V_s}{n\pi}\sin(n\omega t)`, 'Fundamental peak ≈ 1.273 V_s')),
      span(12, F('Selective Harmonic Elim.', String.raw`v_n = \frac{4V_s}{n\pi}\cos(n\alpha)`, 'Eliminate n-th harmonic: α = 90°/n')),
      span(12, F('3φ 180° Mode Line RMS', String.raw`V_{L,\text{rms}} = \sqrt{\frac{2}{3}}\,V_s \approx 0.816\,V_s`, '6-step quasi-square; no triplens')),
      span(12, F('3φ 120° Mode Line RMS', String.raw`V_{L,\text{rms}} = \frac{V_s}{\sqrt{2}} \approx 0.707\,V_s`, '2 switches ON simultaneously')),
    ),
    DEF('180° vs 120° Conduction', 'In 180° mode, 3 switches conduct at any instant (dead-time needed to avoid shoot-through). In 120° mode, only 2 switches conduct with a 60° gap between legs.'),
    ex(
      4,
      '1φ Full-Bridge VSI with Pure Inductive Load (GATE EE 2024)',
      'A 1φ full-bridge VSI feeds a pure inductor $L = 20\\text{ mH}$ from a $100\\text{ V}$ DC source at $50\\text{ Hz}$ (180° square wave). Find the peak-to-peak and peak load current.',
      [
        'Period $T = 1/50 = 20\\text{ ms}$, half-period $T/2 = 10\\text{ ms}$.',
        'While $v_o = +100\\text{ V}$, $di/dt = V_s / L = 100 / 0.02 = 5000\\text{ A/s}$.',
        'Peak-to-peak swing $\\Delta I_{pp} = 5000 \\times 0.01 = 50\\text{ A}$; symmetric peak $I_{\\text{pk}} = \\Delta I_{pp}/2 = 25\\text{ A}$.',
      ],
      'Check carefully whether a GATE NAT asks for peak current ($V_s / 4fL$) or peak-to-peak current ($V_s / 2fL$).',
    ),
    PTS('SPWM Quick Facts', [
      'Amplitude modulation index $m_a = V_r / V_c$ (linear region: $m_a \\le 1 \\Rightarrow V_{1,\\text{pk}} = m_a V_s$).',
      'Frequency modulation index $m_f = f_c / f_r$; dominant harmonics cluster around $m_f \\pm 2$ and $2m_f \\pm 1$.',
    ]),
  ],

  // Section 6: AC Voltage Controllers
  [
    h3('6', 'AC Voltage Controllers', '42 PYQs · Highest Volume'),
    C('AC voltage controllers convert fixed AC to variable RMS AC of the <b>same frequency</b> using two anti-parallel SCRs or a single TRIAC. Applications: fan regulators, lighting dimmers, induction heating, and AC motor soft starters.'),
    figBox(figs.acvc_wf, 'Output voltage waveform $v_o(\\omega t)$ of a 1φ AC voltage controller feeding a resistive load at $\\alpha = 60°$.'),
    bento(
      span(12, F('1φ R Load: Output RMS', String.raw`V_{o,\text{rms}} = V_s\sqrt{\frac{\pi - \alpha + \frac{1}{2}\sin 2\alpha}{\pi}}`, 'Valid for 0 ≤ α ≤ π')),
      span(12, F('1φ R Load: Input PF', String.raw`\text{PF} = \frac{V_{o,\text{rms}}}{V_s} = \sqrt{\frac{\pi - \alpha + \frac{1}{2}\sin 2\alpha}{\pi}}`, 'PF falls as α increases')),
      span(12, F('1φ RL Load: Control Limit', String.raw`\alpha_{\min} = \phi = \tan^{-1}\!\left(\frac{\omega L}{R}\right)`, 'For α < φ: no voltage control')),
      span(12, F('Integral Cycle Control', String.raw`V_{o,\text{rms}} = V_s\sqrt{\frac{n}{n + m}}`, 'n cycles ON, m cycles OFF')),
    ),
    TABLE(
      'Firing Angle α vs Load Phase Angle φ (RL Load)',
      ['Condition', 'Conduction Mode', 'Output Voltage'],
      [
        ['α < φ', 'Continuous (full wave, loss of control)', 'V_o,rms = V_s'],
        ['α = φ', 'Boundary of continuous conduction', 'V_o,rms = V_s (pure sine)'],
        ['α > φ', 'Discontinuous (normal phase control)', 'V_o,rms decreases smoothly'],
      ],
    ),
    ex(
      5,
      'TRIAC AC Voltage Controller with RL Load (GATE EE 2024)',
      'A 1φ TRIAC AC voltage controller feeds a series RL load ($R = 10\\,\\Omega$, $L = 18.37\\text{ mH}$) from a $230\\text{ V}$, $50\\text{ Hz}$ supply. Find the minimum triggering angle $\\alpha_{\\min}$ for controllable output voltage.',
      [
        'Inductive reactance: $\\omega L = 2\\pi(50)(18.37 \\times 10^{-3}) = 5.771\\,\\Omega$.',
        'Load phase angle: $\\phi = \\tan^{-1}(5.771 / 10) = \\tan^{-1}(0.5771) = 30°$.',
        'Controllable phase control requires $\\alpha \\ge \\phi$, so $\\alpha_{\\min} = 30°$.',
      ],
      'If gate pulses are narrow and $\\alpha < \\phi$, the previously conducting SCR keeps the circuit ON until $\\beta > \\pi + \\alpha$.',
    ),
    h3('7', 'Worked Examples Summary & Last-Minute Checklist', 'Verify before submitting'),
    CHK('Before submitting a GATE NAT, verify: (1) units (mA vs A, mH vs H, rad/s vs Hz), (2) peak vs RMS vs peak-to-peak, and (3) firing angle α ≥ φ for RL loads.'),
    PTS('Last-Minute Revision Checklist', [
      '<b>Rectifiers:</b> Check for a freewheeling diode (FWD)—it clamps negative voltage lobes to zero and restricts operation to 1-quadrant.',
      '<b>Active Power in R Load:</b> Always $P = V_{\\text{rms}}^2 / R$, never $V_{\\text{avg}}^2 / R$.',
      '<b>Buck / Boost:</b> Confirm CCM vs BCM before applying $V_o = DV_s$ or $V_s/(1-D)$. In BCM, $I_{L,\\min} = 0$ and $I_{L,\\text{avg}} = \\Delta I_L / 2$.',
      '<b>Inverters:</b> Pure L load with 1φ square-wave VSI gives triangular current with $I_{\\text{pk}} = V_s / (4fL)$ and $\\Delta I_{pp} = V_s / (2fL)$.',
      '<b>AC Voltage Controllers:</b> For RL loads, compute $\\phi = \\tan^{-1}(\\omega L / R)$ first; $\\alpha < \\phi$ yields zero voltage control.',
      '<b>Devices:</b> Fastest = MOSFET; highest rating = SCR; positive TC of $R_{DS(\\text{on})}$ = MOSFET; $I_L > I_H$.',
    ]),
    '{{CTA}}',
  ],
]

export const html = pages.flat().join('\n')

export default { meta, html }
