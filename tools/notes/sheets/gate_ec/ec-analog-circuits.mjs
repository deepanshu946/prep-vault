import { C, F, T, bento, box, h3, span } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, SPLIT, PTS, MAP, PATTERN, GALLERY, DIMCHK, CHK, MEM } from '../../blocks.mjs'
import {
  conceptMap,
  diodeIV,
  halfWaveRect,
  opampInverting,
  opampNonInverting,
  bodePlot,
  feedbackMap,
  bjtCE,
} from '../figs/gate_ec-ec-analog-circuits.mjs'

const r = String.raw
const ex = (n, title, stem, steps, trap) => `<div class="ex"><div class="eh">Example ${n} · ${title}</div><p>${stem}</p>${steps.map((s) => `<p>${s}</p>`).join('')}<p class="ans"><b>Shortcut / Trap:</b> ${trap}</p></div>`

export const meta = {
  lede: 'Complete high-yield GATE EC revision guide for Analog Circuits: diode wave-shaping & Zener regulation, BJT/MOSFET biasing and small-signal amplifiers, ideal & non-ideal op-amp circuits, negative feedback topologies, and sinusoidal oscillators.',
  refs: ['GATE EC Official Syllabus', 'Sedra & Smith · Microelectronic Circuits', 'Razavi · Fundamentals of Microelectronics'],
  scope: 'amplifiers (31) · opamp (18) · oscillators-feedback (11) · diode-circuits (2) · 62 tagged PYQs.',
}

export const pages = [
  // ---------------------------------------------------------------------------
  // Section 1: Overview, Pattern & Diode Circuits
  // ---------------------------------------------------------------------------
  [
    '{{HEADER}}',
    PATTERN([
      ['Weightage', 'High (62 PYQs, 2010–2026)'],
      ['Formats', '41 MCQ · 19 NAT · 2 MSQ'],
      ['Top Subtopics', 'Amplifiers (31) · Op-Amp (18) · Oscillators/Feedback (11) · Diode (2)'],
      ['Core Skills', 'Small-signal KCL/KVL · Virtual short · Loop gain Aβ'],
    ]),
    MAP(
      'Big-Picture Concept Map — How Analog Circuits Connect',
      conceptMap,
      'Mastery order: diode piecewise models → BJT/MOSFET small-signal stages → op-amp linear/nonlinear blocks → feedback & Barkhausen stability.'
    ),
    h3('1', 'Diode Circuits & Wave-Shaping', '2 PYQs'),
    C('A junction diode acts as a voltage-controlled switch in piecewise-linear analysis: <b>ON</b> (short or $V_\\gamma \\approx 0.7\\text{ V}$ + $r_f$) when forward-biased with $I_D > 0$; <b>OFF</b> (open circuit) when reverse-biased with $V_D < V_\\gamma$. Always verify the assumed diode state after solving.'),
    SPLIT(
      `<div class="fig">${diodeIV}<div class="cap">Piecewise-linear diode I–V curve: ideal vs practical ($V_\\gamma=0.7\\text{ V}$) with Zener breakdown at $-V_Z$.</div></div>`,
      [
        DEF('Shockley Equation', String.raw`$I_D = I_S\left(e^{V_D/(\eta V_T)} - 1\right)$, where $V_T = kT/q \approx 26\text{ mV}$ at $300\text{ K}$ ($\eta = 1$ for Ge, $1$–$2$ for Si).`),
        bento(
          span(6, F('Dynamic Resistance', String.raw`$r_d = \frac{\eta V_T}{I_D}$`, 'Small-signal slope at Q-point')),
          span(6, F('Zener Regulation', String.raw`$I_Z = I_S - I_L$`, r`Keep $I_{Z,\min} \le I_Z \le I_{Z,\max}$`))
        ),
        box('trap', 'Diode State Check', 'Never assume a diode is ON just because the source is positive. Check that $I_D > 0$ (ON) or $V_D < V_\\gamma$ (OFF). For Zener diodes, confirm $V_{\\text{open-ckt}} \\ge V_Z$ before replacing it with a $V_Z$ battery.'),
      ].join(''),
      78
    ),
    SPLIT(
      `<div class="fig">${halfWaveRect}<div class="cap">Half-wave rectifier (HWR) feeding resistive load $R_L$.</div></div>`,
      T(
        'Rectifier Performance Comparison (Ideal Diodes)',
        ['Metric', 'Half-Wave', 'Center-Tap FWR', 'Bridge FWR'],
        [
          ['$V_{\\text{dc}}$', '$V_m/\\pi$', '$2V_m/\\pi$', '$2V_m/\\pi$'],
          ['$V_{\\text{rms}}$', '$V_m/2$', '$V_m/\\sqrt{2}$', '$V_m/\\sqrt{2}$'],
          ['Ripple factor $\\gamma$', '$1.21$', '$0.482$', '$0.482$'],
          ['Max efficiency $\\eta$', '$40.6\\%$', '$81.2\\%$', '$81.2\\%$'],
          ['PIV rating', '$V_m$', '$2V_m$', '$V_m$'],
          ['Ripple freq $f_r$', '$f_{\\text{in}}$', '$2f_{\\text{in}}$', '$2f_{\\text{in}}$'],
        ],
        'With a capacitor filter $C$, peak-to-peak ripple is $V_{r(\\text{pp})} \\approx \\dfrac{I_L}{f_r C}$.'
      ),
      66
    ),
    VS(
      {
        title: 'Clippers (Limiters)',
        items: [
          'Slice off a portion of the input waveform above or below a reference threshold.',
          'Series clipper: diode in series with load; parallel (shunt) clipper: diode across load.',
          'Transfer curve $v_o$ vs $v_i$ has slope $1$ (or divider ratio) when diode is OFF, flat $V_{\\text{ref}} \\pm V_\\gamma$ when ON.',
        ],
      },
      {
        title: 'Clampers (DC Restorers)',
        items: [
          'Shift the entire waveform vertically by charging a series capacitor to peak $V_C$ without distorting shape.',
          'Requires $\\tau = R_L C \\gg T$ (period of input) so the capacitor holds charge between peaks.',
          'Diode pointing <b>up</b> → positive clamper (shifts up); pointing <b>down</b> → negative clamper.',
        ],
      }
    ),
  ],

  // ---------------------------------------------------------------------------
  // Section 2: BJT & MOSFET Amplifiers
  // ---------------------------------------------------------------------------
  [
    h3('2', 'BJT & MOSFET DC Biasing and Small-Signal Models', '31 PYQs'),
    C('Amplifiers account for <b>50% of all GATE EC Analog Circuits PYQs</b>. Split every problem into two independent steps: <b>(1) DC analysis</b> (capacitors open) to find Q-point currents $(I_C, I_D)$ and region of operation, then <b>(2) AC small-signal analysis</b> (DC voltage sources shorted, DC current sources opened, coupling/bypass capacitors shorted at midband).'),
    bento(
      span(12, F('MOSFET Saturation Current', String.raw`$I_D = \frac{1}{2}\mu_n C_{ox}\frac{W}{L}(V_{GS}-V_T)^2(1+\lambda V_{DS})$`, r`Requires $V_{DS} \ge V_{GS}-V_T$`)),
      span(6, F('MOSFET Transconductance', String.raw`$g_m = \frac{2I_D}{V_{OV}} = \sqrt{2k_n I_D}$`, r`$V_{OV} = V_{GS}-V_T$`)),
      span(6, F('BJT Transconductance', String.raw`$g_m = \frac{I_C}{V_T}$`, r`$V_T \approx 26\text{ mV}$ at 300 K`)),
      span(6, F('BJT Input Resistance', String.raw`$r_\pi = \frac{\beta}{g_m} = \frac{\beta V_T}{I_C}$`, 'Hybrid-π base–emitter')),
      span(6, F('Early / CLM Output', String.raw`$r_o = \frac{V_A}{I_C},\; \frac{1}{\lambda I_D}$`, 'Parallel at collector/drain'))
    ),
    T(
      'Single-Stage Amplifier Comparison (Midband, Neglecting $r_o$)',
      ['Configuration', 'Voltage Gain $A_v$', 'Input Impedance $R_{\\text{in}}$', 'Output Impedance $R_{\\text{out}}$', 'Phase'],
      [
        ['<b>CE</b> (bypassed $R_E$)', '$-g_m R_C$', '$r_\\pi$', '$R_C$', '$180^\\circ$'],
        ['<b>CE</b> (unbypassed $R_E$)', '$\\dfrac{-g_m R_C}{1+g_m R_E} \\approx -\\dfrac{R_C}{R_E}$', '$r_\\pi + (\\beta+1)R_E$', '$R_C$', '$180^\\circ$'],
        ['<b>CB</b> (Common Base)', '$+g_m R_C$', '$r_e = 1/g_m$ (low)', '$R_C$', '$0^\\circ$'],
        ['<b>CC</b> (Emitter Follower)', '$\\dfrac{g_m R_E}{1+g_m R_E} \\approx +1$', '$r_\\pi + (\\beta+1)R_E$ (high)', '$r_e \\parallel R_E$ (low)', '$0^\\circ$'],
        ['<b>CS</b> (Common Source)', '$-g_m R_D$', '$\\infty$ (gate insulated)', '$R_D$', '$180^\\circ$'],
        ['<b>CG</b> (Common Gate)', '$+g_m R_D$', '$1/g_m$ (low)', '$R_D$', '$0^\\circ$'],
        ['<b>CD</b> (Source Follower)', '$\\dfrac{g_m R_S}{1+g_m R_S} \\approx +1$', '$\\infty$ (very high)', '$(1/g_m) \\parallel R_S$', '$0^\\circ$'],
      ],
      'With $r_o$ included in CS/CE, replace $R_D$ with $R_D \\parallel r_o$. With unbypassed source resistor $R_S$ and $r_o$: $R_{\\text{out}} = R_D \\parallel [r_o + R_S + g_m r_o R_S]$.'
    ),
    SPLIT(
      `<div class="fig">${bjtCE}<div class="cap">Common-emitter (CE) BJT amplifier with AC coupling capacitors $C_{C1}, C_{C2}$.</div></div>`,
      [
        STEPS('5-Step Small-Signal AC Analysis Template', [
          'Verify DC operating point: BJT in forward-active ($V_{CE} > V_{CE,\\text{sat}}$) or MOSFET in saturation ($V_{DS} \\ge V_{GS}-V_T$).',
          'Null all independent DC sources: voltage sources → short to GND; current sources → open circuit.',
          'Replace each transistor with its hybrid-π model ($g_m, r_\\pi, r_o$).',
          'Write KCL at input and output nodes to express $v_o$ directly in terms of $v_i$.',
          'Check polarity (CE/CS invert → negative gain; CB/CG/CC/CD non-inverting → positive gain) and units.',
        ]),
        MEM('<b>Degeneration Rule:</b> Adding unbypassed $R_E$ (or $R_S$) trades gain for linearity, bandwidth, and higher $R_{\\text{in}}$. Gain becomes $A_v \\approx -R_C/R_E$, independent of $\\beta$ and $g_m$.'),
      ].join(''),
      66
    ),
    bento(
      span(6, F('Unity-Gain Frequency', String.raw`$f_T = \frac{g_m}{2\pi(C_\pi + C_\mu)}$`, 'Short-circuit current gain $=1$')),
      span(6, F('Miller Capacitance', String.raw`$C_{M,\text{in}} = C_\mu(1 - A_v) = C_\mu(1 + |A_v|)$`, 'Dominates upper cutoff $f_H$'))
    ),
    VS(
      {
        title: 'Differential Amplifier (Ideal Tail $I_{SS}$)',
        items: [
          'Differential gain: $v_{o1}-v_{o2} = -g_m R_D v_{id}$ ($A_{d,\\text{diff}} = g_m R_D$, single-ended $A_{d,\\text{se}} = \\frac{1}{2}g_m R_D$).',
          'Common-mode gain: $A_{cm} = \\dfrac{-g_m R_D}{1 + 2g_m R_{SS}} \\approx \\dfrac{-R_D}{2R_{SS}}$ ($=0$ if $R_{SS}\\to\\infty$).',
          '$\\text{CMRR} = \\left|\\dfrac{A_d}{A_{cm}}\\right| = 1 + 2g_m R_{SS}$ (in dB: $20\\log_{10}\\text{CMRR}$).',
        ],
      },
      {
        title: 'Current Mirrors & Cascode Stages',
        items: [
          'Basic mirror (matched): $I_{\\text{out}} = I_{\\text{ref}}\\dfrac{(W/L)_2}{(W/L)_1}$ (neglecting $\\lambda$).',
          'BJT base-current error: $I_{\\text{out}} = \\dfrac{I_{\\text{ref}}}{1 + 2/\\beta}$.',
          'Cascode boosts output resistance to $R_{\\text{out}} \\approx g_m r_o^2$ and eliminates Miller effect on the input transistor.',
        ],
      }
    ),
    box('key', 'GATE 2025 MSQ Insight (MOSFET Single-Stage)', 'For an ideal MOSFET with finite load resistor: CS provides high voltage gain and high $R_{\\text{in}}$ (inverting); CD (source follower) provides voltage gain $<1$ and low $R_{\\text{out}}$ (ideal voltage buffer); CG provides low $R_{\\text{in}}$ and non-inverting gain (ideal current buffer).'),
  ],

  // ---------------------------------------------------------------------------
  // Section 3: Op-Amp Circuits (Ideal & Non-Ideal)
  // ---------------------------------------------------------------------------
  [
    h3('3', 'Operational Amplifier Circuits', '18 PYQs'),
    C('An ideal op-amp has $A_{OL}\\to\\infty$, $R_{\\text{in}}\\to\\infty$ (zero input currents $I_+ = I_- = 0$), $R_{\\text{out}} = 0$, and infinite bandwidth. Under <b>negative feedback</b>, the <b>virtual short</b> applies: $V_+ = V_-$.'),
    GALLERY(
      'Core Op-Amp Configurations',
      `<div class="fig">${opampInverting}<div class="cap">Inverting amplifier: virtual ground at $V_- = 0$, $A_v = -R_f/R_1$, $R_{\\text{in}} = R_1$.</div></div>`,
      `<div class="fig">${opampNonInverting}<div class="cap">Non-inverting amplifier: $A_v = 1 + R_f/R_1$, $R_{\\text{in}} \\to \\infty$.</div></div>`
    ),
    bento(
      span(6, F('Inverting Gain', String.raw`$\frac{v_o}{v_i} = -\frac{R_f}{R_1}$`, '$R_{\\text{in}} = R_1$')),
      span(6, F('Non-Inverting Gain', String.raw`$\frac{v_o}{v_i} = 1 + \frac{R_f}{R_1}$`, 'Buffer when $R_f=0, R_1=\\infty$')),
      span(12, F('Difference Amplifier', String.raw`$v_o = \frac{R_2}{R_1}(v_2 - v_1)$`, 'When $R_4/R_3 = R_2/R_1$')),
      span(6, F('Ideal Integrator', String.raw`$v_o(t) = -\frac{1}{RC}\int_0^t v_i(\tau)\,d\tau$`, r`$H(s) = -\frac{1}{sRC}$`)),
      span(6, F('Ideal Differentiator', String.raw`$v_o(t) = -RC\frac{dv_i}{dt}$`, '$H(s) = -sRC$'))
    ),
    T(
      'Non-Ideal Op-Amp Parameters & Exam Formulas',
      ['Parameter', 'Formula / Definition', 'Effect on Output / Limit'],
      [
        ['Gain-Bandwidth Product (GBW)', '$f_T = |A_{CL}| \\cdot f_{3\\text{dB}} = A_0 f_1$', 'Higher closed-loop gain reduces bandwidth proportionally.'],
        ['Slew Rate (SR)', '$\\text{SR} = \\left|\\dfrac{dv_o}{dt}\\right|_{\\max}$ (V/µs)', 'Full-power BW: $f_{\\max} = \\dfrac{\\text{SR}}{2\\pi V_p}$ (avoid distortion).'],
        ['Input Offset Voltage $V_{IO}$', '$V_o = V_{IO}\\left(1 + \\dfrac{R_f}{R_1}\\right)$', 'Amplified by non-inverting noise gain even if $R_1$ is input.'],
        ['Input Bias Current $I_B$', 'Compensate with $R_c = R_1 \\parallel R_f$', 'Placed at non-inverting input to cancel $I_B$ drop.'],
        ['CMRR', '$20\\log_{10}|A_d / A_{cm}|$', 'Rejects common-mode noise; critical in instrumentation amps.'],
      ]
    ),
    SPLIT(
      `<div class="fig">${bodePlot}<div class="cap">Single-pole op-amp open-loop Bode magnitude ($-20\\text{ dB/dec}$ roll-off) intersecting closed-loop gain at $f_{3\\text{dB}}$.</div></div>`,
      [
        DEF('Schmitt Trigger (Positive Feedback)', String.raw`Comparator with hysteresis. Upper threshold $V_{UT}$ and lower threshold $V_{LT}$ are set by the feedback divider $\beta = \dfrac{R_1}{R_1+R_f}$: $V_{UT} = +\beta V_{\text{sat}},\; V_{LT} = -\beta V_{\text{sat}}$ (non-inverting/inverting variants).`),
        DEF('1st-Order Active Low-Pass Filter', String.raw`$H(s) = \dfrac{A_0}{1 + s/\omega_c}$ with cutoff $f_c = \dfrac{1}{2\pi RC}$ and passband gain $A_0 = 1 + \dfrac{R_f}{R_1}$. Swap $R$ and $C$ for a high-pass filter.`),
        box('trap', 'Virtual Short Only in Negative Feedback!', 'When the op-amp has <b>positive feedback</b> (Schmitt trigger, astable multivibrator) or open-loop operation, $V_+ \\ne V_-$! Output rails to $+V_{\\text{sat}}$ or $-V_{\\text{sat}}$ depending on the sign of $(V_+ - V_-)$.'),
      ].join(''),
      78
    ),
  ],

  // ---------------------------------------------------------------------------
  // Section 4: Negative Feedback & Oscillators
  // ---------------------------------------------------------------------------
  [
    h3('4', 'Negative Feedback Topologies & Oscillators', '11 PYQs'),
    C('Negative feedback returns a fraction $\\beta$ of the output out-of-phase to the input, reducing gain by desensitivity factor $D = 1 + A\\beta$ while improving bandwidth, distortion, and impedance matching. Positive feedback with $A\\beta = 1\\angle 0^\\circ$ produces sustained sinusoidal oscillations.'),
    MAP(
      'Four Negative Feedback Topologies — Impedance Rule',
      feedbackMap,
      'Series mixing → Rin multiplies by (1+Aβ); Shunt mixing → Rin divides by (1+Aβ). Voltage sampling → Rout divides by (1+Aβ); Current sampling → Rout multiplies by (1+Aβ).'
    ),
    bento(
      span(6, F('Closed-Loop Gain', String.raw`$A_f = \frac{A}{1 + A\beta}$`, r`Ideal $A_f \approx 1/\beta$ if $A\beta \gg 1$`)),
      span(6, F('Bandwidth Extension', String.raw`$f_{Hf} = f_H(1 + A\beta)$`, 'Lower cutoff $f_{Lf} = f_L/(1+A\\beta)$')),
      span(12, F('Barkhausen Criterion', String.raw`$|A(j\omega_0)\beta(j\omega_0)| = 1,\; \angle A\beta = 0^\circ$`, 'Sustained oscillation condition'))
    ),
    T(
      'Sinusoidal Oscillators — Frequency & Minimum Gain Condition',
      ['Oscillator', 'Frequency $\\omega_0$ or $f_0$', 'Gain Requirement', 'Typical Range / Notes'],
      [
        ['<b>RC Phase-Shift</b> (3-stage)', '$f_0 = \\dfrac{1}{2\\pi RC\\sqrt{6}}$', '$|A_v| \\ge 29$', 'Audio freq; 3 × $60^\\circ$ lag + $180^\\circ$ inverting amp.'],
        ['<b>Wien-Bridge</b>', '$f_0 = \\dfrac{1}{2\\pi RC}$', '$A_v = 1 + \\dfrac{R_f}{R_1} \\ge 3$', 'Audio; low distortion, $\\beta_{\\max} = 1/3$ at $f_0$.'],
        ['<b>Hartley</b> (tapped $L$)', '$f_0 = \\dfrac{1}{2\\pi\\sqrt{(L_1+L_2+2M)C}}$', '$|A_v| \\ge L_1/L_2$', 'RF ($100\\text{ kHz}$–$30\\text{ MHz}$); inductive feedback.'],
        ['<b>Colpitts</b> (tapped $C$)', '$f_0 = \\dfrac{1}{2\\pi\\sqrt{L C_{\\text{eq}}}}$, $C_{\\text{eq}}=\\dfrac{C_1 C_2}{C_1+C_2}$', '$|A_v| \\ge C_2/C_1$', 'RF; capacitive voltage divider feedback.'],
        ['<b>Crystal</b> (Quartz)', '$f_s < f_0 < f_p$', 'Very high $Q$ ($10^4$–$10^6$)', 'Inductive between series $f_s$ and parallel $f_p$.'],
      ]
    ),
    DERIVE(
      'Marginal Stability via Routh–Hurwitz (2024 / 2026 GATE EC Archetype)',
      [
        ['$1 + G(s)H(s) = 0$', 'Characteristic equation for unity negative feedback ($H(s)=1$).'],
        ['$(s+1)(s+2)(s+3) + K = 0$', 'Expand to $s^3 + 6s^2 + 11s + (6+K) = 0$.'],
        ['$s^1\\text{ row}: \\dfrac{6\\cdot 11 - 1\\cdot(6+K)}{6} = 0$', 'Set Routh array first-column entry to zero for $j\\omega$-axis poles.'],
        ['$K_{\\max} = 60,\\quad \\omega_0 = \\sqrt{11}\\text{ rad/s}$', 'Auxiliary equation $6s^2 + (6+60) = 0 \\Rightarrow s = \\pm j\\sqrt{11}$.'],
      ]
    ),
  ],

  // ---------------------------------------------------------------------------
  // Section 5: Worked Examples (6 GATE EC Archetypes)
  // ---------------------------------------------------------------------------
  [
    h3('5', 'Worked Examples — GATE EC PYQ Archetypes', '6 Solved'),
    ex(
      '1',
      'Zener Diode Regulator — Load Range',
      String.raw`A $10\text{ V}$ Zener diode ($I_{Z,\min}=5\text{ mA}$, $I_{Z,\max}=50\text{ mA}$) is fed from $V_S = 20\text{ V}$ through $R_S = 200\,\Omega$. Find the allowable range of load current $I_L$.`,
      [
        String.raw`Source current is fixed: $I_S = \frac{V_S - V_Z}{R_S} = \frac{20 - 10}{200} = 50\text{ mA}$.`,
        String.raw`Since $I_L = I_S - I_Z$: $I_{L,\min} = 50 - 50 = 0\text{ mA}$ and $I_{L,\max} = 50 - 5 = 45\text{ mA}$.`,
      ],
      'Check $V_{\\text{open}} = 20\\text{ V} > 10\\text{ V}$ first. If $I_L$ exceeds $45\\text{ mA}$, Zener drops out of breakdown.'
    ),
    ex(
      '2',
      'MOSFET Small-Signal Gain with $r_o$',
      String.raw`An nMOS CS amplifier is biased at $I_D = 1\text{ mA}$ with $g_m = 2\text{ mS}$, $r_o = 20\text{ k}\Omega$, and $R_D = 5\text{ k}\Omega$. Find the midband voltage gain $A_v$.`,
      [
        String.raw`Effective load resistance: $R_{\text{eff}} = R_D \parallel r_o = \frac{5 \times 20}{5 + 20} = 4\text{ k}\Omega$.`,
        String.raw`$A_v = -g_m R_{\text{eff}} = -(2\text{ mS})(4\text{ k}\Omega) = -8\text{ V/V}$.`,
      ],
      'Do not forget the minus sign (180° phase inversion in Common Source).'
    ),
    ex(
      '3',
      'Op-Amp with Non-Zero Feedback & Virtual Short',
      String.raw`An ideal op-amp has $R_1 = 2\text{ k}\Omega$ from $v_i = 1\text{ V}$ to $V_-$, $R_f = 10\text{ k}\Omega$ from $v_o$ to $V_-$, and $V_+$ connected to $+0.5\text{ V}$. Find $v_o$.`,
      [
        String.raw`Negative feedback enforces virtual short: $V_- = V_+ = 0.5\text{ V}$.`,
        String.raw`KCL at $V_-$: $\frac{1 - 0.5}{2\text{ k}} + \frac{v_o - 0.5}{10\text{ k}} = 0 \implies 0.25 + \frac{v_o - 0.5}{10} = 0 \implies v_o = -2.0\text{ V}$.`,
      ],
      'Superposition check: $v_o = -(10/2)(1) + (1+10/2)(0.5) = -5 + 3 = -2.0\\text{ V}$.'
    ),
    ex(
      '4',
      'Op-Amp Slew Rate & Maximum Undistorted Frequency',
      String.raw`An op-amp has slew rate $\text{SR} = 0.5\text{ V/}\mu\text{s}$ and amplifies a sinusoid to peak output $V_p = 5\text{ V}$. Find the maximum undistorted frequency $f_{\max}$.`,
      [
        String.raw`For $v_o(t) = V_p \sin(2\pi f t)$, max slope is $2\pi f V_p \le \text{SR}$.`,
        String.raw`$f_{\max} = \frac{0.5 \times 10^6}{2\pi \times 5} = \frac{10^5}{2\pi} \approx 15.92\text{ kHz}$.`,
      ],
      'Convert V/µs to V/s ($\\times 10^6$) and use <b>peak</b> amplitude $V_p$, not peak-to-peak.'
    ),
    ex(
      '5',
      'Negative Feedback Bandwidth Extension',
      String.raw`An amplifier has open-loop gain $A_0 = 1000$, bandwidth $f_H = 10\text{ kHz}$, and feedback factor $\beta = 0.009$. Find closed-loop gain $A_f$ and bandwidth $f_{Hf}$.`,
      [
        String.raw`Desensitivity factor: $D = 1 + A_0\beta = 1 + 1000(0.009) = 10$.`,
        String.raw`$A_f = \frac{1000}{10} = 100\text{ V/V}$ and $f_{Hf} = 10\text{ kHz} \times 10 = 100\text{ kHz}$.`,
      ],
      'Verify GBW conservation: $A_0 f_H = 10\\text{ MHz} = A_f f_{Hf}$.'
    ),
    ex(
      '6',
      'Wien-Bridge Oscillator Design',
      String.raw`A Wien-bridge oscillator uses $R = 10\text{ k}\Omega$ and $C = 15.9\text{ nF}$ in its RC network. Find the oscillation frequency $f_0$ and minimum $R_f$ if $R_1 = 5\text{ k}\Omega$.`,
      [
        String.raw`$f_0 = \frac{1}{2\pi RC} = \frac{1}{2\pi (10^4)(15.9 \times 10^{-9})} \approx 1.0\text{ kHz}$.`,
        String.raw`Required gain: $1 + R_f/R_1 \ge 3 \implies R_f \ge 2R_1 = 10\text{ k}\Omega$.`,
      ],
      'If $A_v < 3$ oscillations die out; if $A_v > 3$ the output clips unless AGC/diode limiting is used.'
    ),
  ],

  // ---------------------------------------------------------------------------
  // Section 6: Checks & Last-Minute Checklist
  // ---------------------------------------------------------------------------
  [
    h3('6', 'Sanity Checks & Last-Minute Exam Checklist', 'Quick Review'),
    DIMCHK('Fast Sign & Limiting-Case Sanity Checks', [
      '<b>CE / CS Gain</b>: Always negative (inverting). If $R_E$ or $R_S \\to \\infty$, gain $\\to 0$; if $R_E = 0$, gain $= -g_m(R_C\\parallel r_o)$.',
      '<b>CC / CD Follower</b>: Gain is strictly between $0$ and $+1$. Never $>1$.',
      '<b>Op-Amp Input Current</b>: $I_+ = I_- = 0$ always for ideal op-amp, even when output is saturated.',
      '<b>GBW Product</b>: Closed-loop gain $\\times$ closed-loop BW = open-loop GBW for dominant-pole op-amps.',
      '<b>Oscillator Poles</b>: Must lie on the $j\\omega$-axis ($\\text{Re}(s)=0$). Use Routh–Hurwitz auxiliary equation.',
    ]),
    CHK('Before clicking Submit on a NAT question, verify: (1) units (mA vs A, kHz vs rad/s, dB vs linear), (2) peak vs RMS vs peak-to-peak voltage, and (3) sign of inverting amplifier gains.'),
    PTS('Last-Minute Revision Checklist', [
      'Diode state verified after solving ($I_D > 0$ for ON, $V_D < V_\\gamma$ for OFF).',
      'Rectifier ripple factor ($1.21$ HWR, $0.482$ FWR) and PIV ($V_m$ bridge, $2V_m$ center-tap) memorized.',
      'BJT $g_m = I_C/V_T$, $r_\\pi = \\beta/g_m$; MOSFET $g_m = 2I_D/V_{OV} = \\sqrt{2k_n I_D}$.',
      'All 4 feedback topologies mapped: series/shunt mixing ($R_{\\text{in}}$) and voltage/current sampling ($R_{\\text{out}}$).',
      'Oscillator formulas recalled: RC phase-shift $\\sqrt{6}$ & gain $29$; Wien-bridge gain $3$; Colpitts $C_{\\text{eq}}$.',
      'Op-amp non-ideal limits: slew rate $f_{\\max} = \\text{SR}/(2\\pi V_p)$ and offset gain $1 + R_f/R_1$.',
    ]),
    '{{CTA}}',
  ],
]

export const html = pages.flat().join('\n')

export default { meta, html }
