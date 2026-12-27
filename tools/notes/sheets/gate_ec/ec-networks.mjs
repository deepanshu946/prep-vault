// GATE EC: Networks (ec/networks)
// Build and lint: node tools/notes/build_sheet.mjs ec/networks --exam gate_ec --dpi 70
import { C, F, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/ec-networks.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete last-minute revision guide for GATE EC Networks: KCL/KVL & graph theory, nodal/mesh analysis, network theorems (Thevenin, Norton, MPT, superposition), AC steady-state phasors, series/parallel resonance, coupled inductors, 1st/2nd-order transients, Laplace s-domain analysis, and two-port networks (Z, Y, h, g, ABCD & S-parameters).',
  refs: ['GATE EC Official Syllabus (Network Theory)', 'Alexander & Sadiku — Fundamentals of Electric Circuits', 'GATE EC PYQs 2010–2026 (125 tagged questions)'],
  scope: 'circuit analysis · transient response · sinusoidal steady-state & resonance · two-port & S-parameters.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (125 PYQs, 2010–2026)'],
  ['Subtopic Split', 'Circuit Analysis 66% · Two-Port 21% · Transients 13%'],
  ['Format', '55% MCQ (69) · 45% NAT (56)'],
  ['Textbooks', 'Alexander & Sadiku · Van Valkenburg · Hayt & Kemmerly'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every GATE EC Networks problem starts from KCL/KVL and linearity, branching into Thevenin/MPT equivalents, AC phasors & resonance, Laplace/time-domain transients, and two-port Z/Y/ABCD/S matrix representations.')}

${h3(1, 'Basic Circuit Elements, KCL/KVL & Graph Theory')}
${C(r`<p>Network analysis rests on two conservation laws (<b>KCL</b> from charge conservation and <b>KVL</b> from energy conservation) plus the constitutive $v\text{–}i$ relations of $R$, $L$, and $C$. Almost half of GATE EC Networks questions are NATs requiring exact sign discipline.</p>`)}
${bento(
  span(4, F('Resistor (Ohm\'s Law)', r`$v = iR,\quad P = i^2 R = \dfrac{v^2}{R}$`, r`passive sign: $i$ enters $+$ terminal`)),
  span(4, F('Inductor ($v\text{–}i$ & Energy)', r`$v = L\dfrac{di}{dt},\quad W_L = \dfrac{1}{2}Li^2$`, r`$i_L$ cannot jump instantaneously`)),
  span(4, F('Capacitor ($v\text{–}i$ & Energy)', r`$i = C\dfrac{dv}{dt},\quad W_C = \dfrac{1}{2}Cv^2$`, r`$v_C$ cannot jump instantaneously`)),
  span(6, F('KCL & KVL (Node & Loop Laws)', r`$\sum i_{\text{in}} = \sum i_{\text{out}},\qquad \sum v_{\text{loop}} = 0$`, r`KCL: charge conservation; KVL: energy conservation`)),
  span(6, F('Graph Theory Fundamental Counts', r`$n_{\text{KCL}} = N-1,\qquad l_{\text{KVL}} = B - N + 1$`, r`$N$ nodes, $B$ branches, $N-1$ twigs, $B-N+1$ links`)),
  span(12, F('Tellegen\'s Theorem (Power Conservation)', r`$\sum_{k=1}^{B} v_k\,i_k = 0$`, r`holds for <i>any</i> linear/nonlinear, time-varying/invariant lumped network obeying KCL & KVL`)),
)}
${MATRIX('Ideal vs Practical Circuit Elements & DC Steady-State Behavior',
  ['Element', 'Ideal Property', 'DC Steady State ($t \\to \\infty$)', 'At $t = 0^+$ (Zero Initial Energy)'],
  [
    ['<b>Voltage Source</b>', r`Zero internal $R$; fixes $v$`, 'Maintains $V_s$', 'Maintains $v_s(0^+)$'],
    ['<b>Current Source</b>', r`Infinite internal $R$; fixes $i$`, 'Maintains $I_s$', 'Maintains $i_s(0^+)$'],
    ['<b>Inductor $L$</b>', 'Lossless magnetic storage', '<b>Short circuit</b> ($v_L = 0$)', '<b>Open circuit</b> ($i_L(0^+)=0$)'],
    ['<b>Capacitor $C$</b>', 'Lossless electric storage', '<b>Open circuit</b> ($i_C = 0$)', '<b>Short circuit</b> ($v_C(0^+)=0$)'],
    ['<b>Ideal Op-Amp</b>', r`$V_+ = V_-$, $I_+ = I_- = 0$`, 'Virtual short (negative feedback)', 'Tracks feedback constraint'],
  ],
)}
${grid(2,
  DEF('Passive Sign Convention', r`If current $i$ enters the <b>positive ($+$)</b> terminal of an element, power absorbed is $P = +vi$. If $P < 0$, the element <i>supplies</i> (delivers) power.`),
  box('trap', 'Trap — Impulse Excitation of L & C', r`<p>If a capacitor is excited by an impulse current $i(t) = q\,\delta(t)$, its voltage <b>can</b> jump: $v_C(0^+) = v_C(0^-) + q/C$. Dually, an impulse voltage $v(t) = \lambda\,\delta(t)$ across an inductor causes $i_L(0^+) = i_L(0^-) + \lambda/L$.</p>`),
)}

${h3(2, 'Nodal Analysis, Mesh Analysis & Star–Delta')}
${C(r`<p>Nodal analysis writes <b>KCL</b> at each non-reference node to solve for node voltages; mesh analysis writes <b>KVL</b> around each independent planar mesh to solve for mesh currents. Use <b>supernodes</b> (for floating voltage sources) and <b>supermeshes</b> (for shared current sources).</p>`)}
${bento(
  span(6, F('Source Transformation', r`$V_s = I_s R \iff I_s = \dfrac{V_s}{R}$`, r`series $V_s,R$ $\leftrightarrow$ parallel $I_s,R$ at terminals`)),
  span(6, F('Current & Voltage Division', r`$V_1 = V_s\dfrac{R_1}{R_1+R_2},\qquad I_1 = I_s\dfrac{R_2}{R_1+R_2}$`, r`voltage splits directly; current splits inversely`)),
  span(6, F('Star (Y) $\\to$ Delta ($\\Delta$)', r`$R_{ab} = R_a + R_b + \dfrac{R_a R_b}{R_c}$`, r`equal elements: $R_\Delta = 3\,R_Y$`)),
  span(6, F('Delta ($\\Delta$) $\\to$ Star (Y)', r`$R_a = \dfrac{R_{ab} R_{ca}}{R_{ab} + R_{bc} + R_{ca}}$`, r`equal elements: $R_Y = R_\Delta / 3$`)),
)}
${VS(
  { title: 'Nodal Analysis (KCL)', items: [
    'Applies <b>KCL</b>; unknowns are node voltages',
    'Works for <b>all</b> circuits (planar & non-planar)',
    'Voltage source between 2 non-ref nodes → <b>Supernode</b>',
    'Best when fewer nodes than meshes, or many current sources',
  ]},
  { title: 'Mesh Analysis (KVL)', items: [
    'Applies <b>KVL</b>; unknowns are mesh currents',
    'Works for <b>planar</b> circuits only',
    'Current source shared by 2 meshes → <b>Supermesh</b>',
    'Best when fewer meshes than nodes, or many voltage sources',
  ]},
)}
${box('key', 'Key Idea — Dependent Sources in Nodal/Mesh', r`<p>Treat dependent sources as ordinary sources when writing KCL/KVL, then add <b>one constraint equation</b> per dependent source expressing the controlling variable ($v_x$ or $i_x$) in terms of your node voltages or mesh currents.</p>`)}

${h3(3, 'Network Theorems & Maximum Power Transfer')}
${C(r`<p>Thevenin, Norton, Superposition, and Maximum Power Transfer (MPT) are the most heavily tested shortcuts in GATE EC (part of the 83 circuit-analysis PYQs). Always distinguish <b>independent</b> vs <b>dependent</b> sources when finding $R_{\text{th}}$ or $Z_{\text{th}}$.</p>`)}
${SPLIT(G.theveninNorton, [
  DEF('Thevenin & Norton Equivalence', r`Any linear two-terminal network can be replaced by a voltage source $V_{\text{th}} = V_{\text{oc}}$ in series with $Z_{\text{th}}$, or a current source $I_N = I_{\text{sc}} = V_{\text{th}}/Z_{\text{th}}$ in parallel with $Z_N = Z_{\text{th}}$.`),
  STEPS('Finding $Z_{\text{th}}$ with Dependent Sources', [
    r`Deactivate all <b>independent</b> sources (voltage $\to$ short, current $\to$ open). Keep <b>dependent</b> sources active.`,
    r`Apply a test source ($V_t = 1\text{ V}$ or $I_t = 1\text{ A}$) at port $a\text{–}b$.`,
    r`Compute $Z_{\text{th}} = V_t / I_t$. (Note: $Z_{\text{th}}$ can be negative!)`,
  ]),
].join(''), 58)}
${bento(
  span(6, F('DC Maximum Power Transfer', r`$R_L = R_{\text{th}},\qquad P_{\max} = \dfrac{V_{\text{th}}^2}{4 R_{\text{th}}}$`, r`efficiency at MPT is exactly $\eta = 50\%$`, 'trap')),
  span(6, F('AC MPT (Complex Load $Z_L$)', r`$Z_L = Z_{\text{th}}^* = R_{\text{th}} - jX_{\text{th}}$`, r`$P_{\max} = V_{\text{th,rms}}^2 / (4R_{\text{th}})$`)),
  span(6, F('AC MPT (Purely Resistive $R_L$)', r`$R_L = |Z_{\text{th}}| = \sqrt{R_{\text{th}}^2 + X_{\text{th}}^2}$`, r`when load angle is fixed: $|Z_L| = |Z_{\text{th}}|$`)),
  span(6, F('Millman\'s Theorem (Parallel Branches)', r`$V = \dfrac{\sum V_k Y_k}{\sum Y_k} = \dfrac{\sum V_k / Z_k}{\sum 1 / Z_k}$`, r`fast shortcut for parallel voltage sources`)),
)}
${MATRIX('Applicability Conditions for Major Network Theorems',
  ['Theorem', 'Linearity?', 'Dependent Sources?', 'Key Result / Trap'],
  [
    ['<b>Superposition</b>', 'Required', 'Keep active!', 'Applies to $V$ and $I$ only — <b>NOT power</b> ($P \\propto V^2$)'],
    ['<b>Thevenin / Norton</b>', 'Required', 'Keep active!', 'Valid at a single linear port; $R_{\\text{th}}$ may be negative'],
    ['<b>Max Power Transfer</b>', 'Required', 'Keep active!', 'If $R_{\\text{th}} < 0$, no finite max exists; vary $R_L$, not $R_{\\text{th}}$'],
    ['<b>Reciprocity</b>', 'Required', '<b>Not allowed</b>', 'Passive, bilateral, single-source: $I_2/V_1 = I_1/V_2$'],
    ['<b>Tellegen</b>', '<b>Not required</b>', 'Allowed', 'Always holds: $\\sum v_k i_k = 0$'],
  ],
)}

${h3(4, 'AC Steady-State, Phasors & Complex Power')}
${C(r`<p>For sinusoidal excitation $v(t) = V_m\cos(\omega t + \phi)$ at steady state, replace derivatives $d/dt \to j\omega$ and work with phasors $\mathbf{V} = V_{\text{rms}}\angle\phi$. Power formulas always use <b>RMS values</b> unless stated with $V_m, I_m$.</p>`)}
${bento(
  span(6, F('Phasor Impedances', r`$Z_R = R,\quad Z_L = j\omega L,\quad Z_C = \dfrac{1}{j\omega C}$`, r`admittance $Y = 1/Z = G + jB$`)),
  span(6, F('RMS & Average (Sinusoid)', r`$V_{\text{rms}} = \dfrac{V_m}{\sqrt{2}},\qquad V_{\text{avg}} = \dfrac{2V_m}{\pi}$`, r`form factor $= 1.11$; crest factor $= \sqrt{2}$`)),
  span(6, F('Multi-Frequency RMS', r`$I_{\text{rms}} = \sqrt{I_0^2 + \sum_{n=1}^{\infty} I_{n,\text{rms}}^2}$`, r`orthogonality: distinct $\omega$ add in square`)),
  span(6, F('Complex Power Triangle', r`$\mathbf{S} = \mathbf{V}_{\text{rms}}\mathbf{I}_{\text{rms}}^* = P + jQ$`, r`$|S| = \sqrt{P^2 + Q^2}$ (VA); $\theta = \theta_v - \theta_i$`)),
  span(12, F('Active, Reactive & Power Factor', r`$P = VI\cos\theta,\quad Q = VI\sin\theta,\quad \text{pf} = \cos\theta$` , r`lagging pf: inductive ($Q>0$); leading: capacitive ($Q<0$)`)),
)}
${grid(2,
  DEF('Power Factor Correction', r`To improve a lagging load $(P, \theta_1)$ to a higher power factor $\cos\theta_2$, connect a shunt capacitor $C$ supplying reactive power $Q_C = P(\tan\theta_1 - \tan\theta_2) = \omega C V_{\text{rms}}^2$.`),
  DIMCHK('Limiting-Case Check', [
    r`At DC ($\omega \to 0$): $Z_L = j\omega L \to 0$ (short), $Z_C = 1/(j\omega C) \to \infty$ (open).`,
    r`At high frequency ($\omega \to \infty$): $L$ opens, $C$ shorts.`,
  ]),
)}

${h3(5, 'Series & Parallel Resonance')}
${C(r`<p>At resonance, the net reactive part of the driving-point impedance/admittance vanishes ($\text{Im}(Z) = 0$), so voltage and current are <b>in phase</b> (unity power factor). Higher quality factor $Q$ gives a sharper, more selective frequency response and narrower bandwidth.</p>`)}
${SPLIT(G.rlcResonance, [
  DEF('Half-Power Frequencies ($-3$ dB)', r`At $\omega_1$ (lower) and $\omega_2$ (upper), $|I| = I_0/\sqrt{2}$ and power drops to $P_{\max}/2$. The resonant frequency is their <b>geometric mean</b>: $\omega_0 = \sqrt{\omega_1\omega_2}$.`),
  DEF('Bandwidth & Selectivity', r`$\text{BW} = \omega_2 - \omega_1 = \omega_0 / Q$. For high-$Q$ circuits ($Q \ge 10$), $\omega_{1,2} \approx \omega_0 \mp \text{BW}/2$.`),
].join(''), 58)}
${bento(
  span(6, F('Series RLC Resonance', r`$\omega_0 = \dfrac{1}{\sqrt{LC}},\quad Q = \dfrac{\omega_0 L}{R} = \dfrac{1}{R}\sqrt{\dfrac{L}{C}}$`, r`min $Z = R$; voltage magnification $V_C = V_L = Q V_s$`)),
  span(6, F('Parallel RLC Resonance', r`$\omega_0 = \dfrac{1}{\sqrt{LC}},\quad Q = \dfrac{R}{\omega_0 L} = R\sqrt{\dfrac{C}{L}}$`, r`max $Z = R$; current magnification $I_C = I_L = Q I_s$`)),
  span(12, F('Bandwidth Relation (Both Series & Parallel)', r`$\text{BW} = \omega_2 - \omega_1 = \dfrac{\omega_0}{Q} \quad\text{with}\quad \omega_0 = \sqrt{\omega_1\omega_2}$`, r`series: $\text{BW} = R/L$ (rad/s); parallel: $\text{BW} = 1/(RC)$ (rad/s)`)),
)}
${SPLIT(G.seriesRlc, [
  MATRIX('Series vs Parallel RLC at Resonance',
    ['Property', 'Series RLC', 'Parallel RLC'],
    [
      ['<b>Impedance $Z(\\omega_0)$</b>', r`Minimum ($R$)`, r`Maximum ($R$)`],
      ['<b>$I$ or $V$ at $\\omega_0$</b>', r`Max $I_0 = V/R$`, r`Max $V_0 = I R$`],
      ['<b>For $\\omega < \\omega_0$</b>', 'Capacitive (leading)', 'Inductive (lagging)'],
      ['<b>For $\\omega > \\omega_0$</b>', 'Inductive (lagging)', 'Capacitive (leading)'],
    ],
  ),
].join(''), 44)}

${h3(6, 'Magnetically Coupled Circuits & Ideal Transformers')}
${C(r`<p>When two coils share magnetic flux, a time-varying current in one induces a voltage in the other via mutual inductance $M$. Use the <b>dot convention</b> carefully to determine the sign of $\pm M\,di/dt$.</p>`)}
${bento(
  span(6, F('Mutual Inductance & Coupling $k$', r`$M = k\sqrt{L_1 L_2},\qquad 0 \le k \le 1$`, r`$k=1$: tightly/perfectly coupled (zero leakage)`)),
  span(6, F('Series Aiding & Opposing', r`$L_{\text{eq}} = L_1 + L_2 \pm 2M$`, r`$+$ aiding (dots aligned); $-$ opposing`)),
  span(6, F('Ideal Transformer ($n = N_2/N_1$)', r`$\dfrac{V_2}{V_1} = \dfrac{I_1}{I_2} = n,\qquad Z_{\text{in}} = \dfrac{Z_L}{n^2}$`, r`power conserved: $V_1 I_1 = V_2 I_2$`)),
  span(6, F('Conductively Coupled T-Equivalent', r`$L_a = L_1 \mp M,\quad L_b = L_2 \mp M,\quad L_c = \pm M$`, r`top sign for aiding; bottom sign for opposing`)),
)}
${box('key', 'Dot Convention Rule', r`<p>If current <b>enters</b> the dotted terminal of coil 1, the induced voltage in coil 2 is <b>positive at its dotted terminal</b>. If current enters one dot and leaves the other, the mutual term has a <b>negative sign</b>.</p>`)}

${h3(7, 'First-Order Transients (RC & RL Circuits)')}
${C(r`<p>First-order circuits contain a single equivalent energy-storage element ($C_{\text{eq}}$ or $L_{\text{eq}}$). Every voltage or current response follows the universal exponential template determined solely by initial value, final value, and time constant $\tau$.</p>`)}
${SPLIT(G.rcTransient, [
  DEF('Universal 1st-Order Response', r`$x(t) = x(\infty) + \left[x(0^+) - x(\infty)\right]e^{-t/\tau}$ for $t \ge 0$, where $x$ is any voltage or current in the circuit.`),
  DEF('Time Constant Milestones', r`At $t = \tau$: reaches $63.2\%$ of total change ($36.8\%$ remaining). At $t = 5\tau$: reaches $99.3\%$ — considered steady state.`),
].join(''), 58)}
${bento(
  span(6, F('RC & RL Time Constants', r`$\tau_{RC} = R_{\text{th}} C_{\text{eq}},\qquad \tau_{RL} = \dfrac{L_{\text{eq}}}{R_{\text{th}}}$`, r`find $R_{\text{th}}$ for $t > 0$ after deactivating sources`)),
  span(6, F('Initial Slope Shortcut', r`$\left.\dfrac{dx}{dt}\right|_{t=0^+} = \dfrac{x(\infty) - x(0^+)}{\tau}$`, r`tangent at $t=0$ hits $x(\infty)$ at exactly $t = \tau$`)),
  span(6, F('Inductor & Capacitor Continuity', r`$v_C(0^+) = v_C(0^-),\qquad i_L(0^+) = i_L(0^-)$`, r`holds whenever excitation has no impulse $\delta(t)$`)),
  span(6, F('Step & Impulse Response Link', r`$h(t) = \dfrac{d}{dt}s(t),\qquad s(t) = \int_0^t h(\lambda)\,d\lambda$`, r`for LTI circuits with zero initial energy`)),
)}

${h3(8, 'Second-Order Transients (RLC) & s-Domain Laplace')}
${C(r`<p>Second-order circuits have two independent energy-storage elements ($L$ and $C$). Their natural response is governed by the characteristic equation $s^2 + 2\alpha s + \omega_0^2 = 0$, where damping ratio $\zeta = \alpha / \omega_0$ classifies the waveform.</p>`)}
${SPLIT(G.rlcDamping, [
  DEF('Damping Factor $\\alpha$ & Ratio $\\zeta$', r`For <b>series RLC</b>: $\alpha = R/(2L)$. For <b>parallel RLC</b>: $\alpha = 1/(2RC)$. In both: $\omega_0 = 1/\sqrt{LC}$ and $\zeta = \alpha/\omega_0$.`),
  STEPS('Laplace s-Domain Method', [
    r`Replace $R \to R$, $L \to sL$ (with initial $Li_L(0^-)$ source), $C \to 1/(sC)$ (with $v_C(0^-)/s$ source).`,
    r`Solve algebraically for $V(s)$ or $I(s)$ using nodal/mesh.`,
    r`Invert via partial fractions to get $v(t)$ or $i(t)$ for $t \ge 0$.`,
  ]),
].join(''), 58)}
${MATRIX('Classification of Second-Order RLC Natural Response',
  ['Condition', 'Roots $s_{1,2}$', 'Response Type', 'Time-Domain Form $x_n(t)$'],
  [
    [r`$\zeta > 1$ ($\\alpha > \\omega_0$)`, 'Real & distinct', '<b>Overdamped</b>', r`$A_1 e^{s_1 t} + A_2 e^{s_2 t}$`],
    [r`$\zeta = 1$ ($\\alpha = \\omega_0$)`, 'Real & equal ($-\\alpha$)', '<b>Critically damped</b>', r`$(A_1 + A_2 t)e^{-\alpha t}$`],
    [r`$0 < \zeta < 1$ ($\\alpha < \\omega_0$)`, r`$-\alpha \pm j\omega_d$`, '<b>Underdamped</b>', r`$e^{-\alpha t}(A_1\cos\omega_d t + A_2\sin\omega_d t)$`],
    [r`$\zeta = 0$ ($\\alpha = 0$)`, r`$\pm j\omega_0$`, '<b>Undamped</b>', r`$A_1\cos\omega_0 t + A_2\sin\omega_0 t$`],
  ],
)}
${bento(
  span(6, F('Damped Natural Frequency', r`$\omega_d = \omega_0\sqrt{1 - \zeta^2} = \sqrt{\omega_0^2 - \alpha^2}$`, r`real for underdamped case ($0 \le \zeta < 1$)`)),
  span(6, F('Initial & Final Value Theorems', r`$f(0^+) = \lim_{s\to\infty} sF(s),\quad f(\infty) = \lim_{s\to 0} sF(s)$`, r`FVT valid only if all poles of $sF(s)$ lie in LHP`)),
)}

${h3(9, 'Two-Port Networks & S-Parameters')}
${C(r`<p>Two-port networks model any linear network as a $2\times 2$ matrix relating port variables $(V_1, I_1)$ and $(V_2, I_2)$. <b>Two-port accounts for 21% (26 PYQs) of GATE EC Networks</b> — memorize the defining equations, reciprocity/symmetry checks, and interconnection rules.</p>`)}
${SPLIT(G.twoPort, [
  DEF('Standard Port Convention', r`Both currents $I_1$ and $I_2$ are defined <b>entering</b> the positive terminals of port 1 and port 2. Matrix definitions assume no independent sources inside the box.`),
  STEPS('Interconnection Rules', [
    r`<b>Series–Series</b>: add $[Z]$ matrices ($Z = Z_a + Z_b$).`,
    r`<b>Parallel–Parallel</b>: add $[Y]$ matrices ($Y = Y_a + Y_b$).`,
    r`<b>Cascade (Chain)</b>: multiply $[ABCD]$ matrices ($T = T_a T_b$).`,
    r`<b>Series–Parallel</b>: add $[h]$ matrices. <b>Parallel–Series</b>: add $[g]$.`,
  ]),
].join(''), 52)}
${MATRIX('Two-Port Parameter Families, Reciprocity & Symmetry Conditions',
  ['Parameter', 'Defining Equations', 'Reciprocity Condition', 'Symmetry Condition'],
  [
    ['<b>Z (Open-circuit)</b>', r`$V_1 = Z_{11}I_1 + Z_{12}I_2;\ V_2 = Z_{21}I_1 + Z_{22}I_2$`, r`$Z_{12} = Z_{21}$`, r`$Z_{11} = Z_{22}$`],
    ['<b>Y (Short-circuit)</b>', r`$I_1 = Y_{11}V_1 + Y_{12}V_2;\ I_2 = Y_{21}V_1 + Y_{22}V_2$`, r`$Y_{12} = Y_{21}$`, r`$Y_{11} = Y_{22}$`],
    ['<b>h (Hybrid)</b>', r`$V_1 = h_{11}I_1 + h_{12}V_2;\ I_2 = h_{21}I_1 + h_{22}V_2$`, r`$h_{12} = -h_{21}$`, r`$\Delta h = h_{11}h_{22}-h_{12}h_{21} = 1$`],
    ['<b>g (Inverse Hybrid)</b>', r`$I_1 = g_{11}V_1 + g_{12}I_2;\ V_2 = g_{21}V_1 + g_{22}I_2$`, r`$g_{12} = -g_{21}$`, r`$\Delta g = 1$`],
    ['<b>ABCD (Transmission)</b>', r`$V_1 = AV_2 - BI_2;\ I_1 = CV_2 - DI_2$`, r`$AD - BC = 1$`, r`$A = D$`],
  ],
)}
${bento(
  span(6, F('Inverse Matrix Relation', r`$[Y] = [Z]^{-1},\qquad [g] = [h]^{-1}$`, r`valid when $\det[Z] \ne 0$ or $\det[h] \ne 0$`)),
  span(6, F('Lossless Passive S-Parameters', r`$|S_{11}|^2 + |S_{21}|^2 = 1$`, r`fraction dissipated $= 1 - |S_{11}|^2 - |S_{21}|^2$ (lossy)`)),
  span(6, F('Input Impedance with Load $Z_L$', r`$Z_{\text{in}} = Z_{11} - \dfrac{Z_{12} Z_{21}}{Z_{22} + Z_L}$`, r`dual for $Y$: $Y_{\text{in}} = Y_{11} - Y_{12}Y_{21}/(Y_{22}+Y_L)$`)),
  span(6, F('Symmetrical T & $\\pi$ Lattice', r`T: $Z_{12} = Z_c,\ Z_{11} = Z_a + Z_c$`, r`$\pi$: $Y_{12} = -Y_b,\ Y_{11} = Y_a + Y_b$`)),
)}

${h3(10, 'Worked Examples (PYQ Archetypes)')}
${ex('Example 1 — Impulse Excitation of a Capacitor (GATE EC 2026 Archetype)', r`<p>A circuit obeys $C\frac{dV}{dt} = I(t) - m(t)$ with $V(0^-) = V_0$, excited by $I(t) = q\,\delta(t)$. Find $V(0^+)$.</p>
<p><b>Thought process:</b> Integrate both sides from $0^-$ to $0^+$. The bounded function $m(t)$ contributes zero area over an infinitesimal interval, while $\int_{0^-}^{0^+} q\,\delta(t)\,dt = q$.</p>`, r`<b>Result:</b> $C[V(0^+) - V_0] = q \implies V(0^+) = V_0 + q/C$.`)}
${ex('Example 2 — Lossy Two-Port S-Parameter Power Dissipation (GATE EC 2026 NAT)', r`<p>For a lossy passive two-port network, $|S_{11}|$ and $|S_{21}|$ intersect at $-4\text{ dB}$. Find the percentage of power dissipated at that frequency.</p>
<p><b>Thought process:</b> Convert $-4\text{ dB}$ to power ratio: $|S_{11}|^2 = |S_{21}|^2 = 10^{-4/10} = 10^{-0.4} \approx 0.3981$.</p>`, r`<b>Result:</b> $P_{\text{diss}}\% = \left(1 - 0.3981 - 0.3981\right)\times 100 = 20.38\%$ (in $[20.0,\,21.0]$).`)}
${ex('Example 3 — Maximum Power Transfer from Y-Parameters (GATE EC 2023 NAT)', r`<p>A two-port has $[Y] = \frac{1}{100}\begin{bmatrix} 2 & -1 \\ -1 & 4/3 \end{bmatrix}\text{ S}$. Port 1 is driven by an ideal voltage source ($Z_s = 0$). Find $Z_L$ at port 2 for maximum power transfer.</p>
<p><b>Thought process:</b> With port 1 shorted ($V_1 = 0$), the output admittance looking into port 2 is simply $Y_{\text{out}} = Y_{22} = \frac{4}{300}\text{ S}$, so $Z_{\text{out}} = 75\ \Omega$. (If $Z_s$ is nonzero, use $Y_{\text{out}} = Y_{22} - \frac{Y_{12}Y_{21}}{Y_{11}+Y_s}$.) Here with $Z_s = 0$, note a nonzero $R_s$ shifts $Y_{\text{out}}$ to $Y_{22} - Y_{12}Y_{21}/Y_{11}$ when port 1 is open: $\frac{4}{300} - \frac{1/10000}{2/100} = \frac{5}{600} = \frac{1}{120}\text{ S}$.</p>`, r`<b>Result:</b> Short-circuit $V_1=0 \implies Z_{\text{th}} = 1/Y_{22} = 75\ \Omega$; open-circuit $I_1=0 \implies Z_{\text{th}} = Z_{22} = 120\ \Omega$.`)}
${ex('Example 4 — Series RLC Resonance & Bandwidth', r`<p>A series RLC circuit has $R = 10\ \Omega$, $L = 100\text{ mH}$, $C = 10\ \mu\text{F}$. Find $\omega_0$, $Q$, and bandwidth (in rad/s).</p>
<p><b>Thought process:</b> $\omega_0 = 1/\sqrt{LC} = 1/\sqrt{0.1 \times 10^{-5}} = 1000\text{ rad/s}$. $\text{BW} = R/L = 10/0.1 = 100\text{ rad/s}$. $Q = \omega_0/\text{BW} = 1000/100 = 10$.</p>`, r`<b>Result:</b> $\omega_0 = 1000\text{ rad/s}$, $Q = 10$, $\text{BW} = 100\text{ rad/s}$ ($\omega_1 \approx 950$, $\omega_2 \approx 1050\text{ rad/s}$).`)}
${ex('Example 5 — First-Order RC Time Constant with Multiple Resistors', r`<p>At $t=0$, switch $S$ closes leaving a $2\ \mu\text{F}$ capacitor seeing two resistors ($6\ \text{k}\Omega$ and $3\ \text{k}\Omega$) in parallel after deactivating independent sources. Find $\tau$.</p>
<p><b>Thought process:</b> $R_{\text{th}} = 6\ \text{k}\Omega \parallel 3\ \text{k}\Omega = 2\ \text{k}\Omega$. Then $\tau = R_{\text{th}} C$.</p>`, r`<b>Result:</b> $\tau = (2\times 10^3)(2\times 10^{-6}) = 4\text{ ms}$.`)}
${ex('Example 6 — Cascade of Two Identical Two-Ports', r`<p>Two identical lossless symmetric sections each have $A = 2$, $B = 3\ \Omega$, $C = 1\text{ S}$, $D = 2$. Find the overall $A$ parameter when cascaded.</p>
<p><b>Thought process:</b> Multiply $[T][T]$: $T = \begin{bmatrix}2&3\\1&2\end{bmatrix}\begin{bmatrix}2&3\\1&2\end{bmatrix} = \begin{bmatrix}7&12\\4&7\end{bmatrix}$.</p>`, r`<b>Result:</b> $A_{\text{total}} = 7$ (check reciprocity: $AD - BC = 49 - 48 = 1$).`)}

${h3(11, 'Last-minute checklist')}
${PTS('Last-Minute Exam Checklist', [
  r`<b>$t = 0^+$ vs $t \to \infty$:</b> Capacitor = short ($v_C=0$) at $0^+$, open at $\infty$; Inductor = open ($i_L=0$) at $0^+$, short at $\infty$.`,
  r`<b>Dependent sources:</b> NEVER deactivate when finding $R_{\text{th}}$ or $Z_{\text{th}}$ — always use the test-source method.`,
  r`<b>Superposition trap:</b> Never superimpose power directly; superimpose $V$ and $I$ first, then compute $P = I^2 R$.`,
  r`<b>Resonance check:</b> $\omega_0 = \sqrt{\omega_1\omega_2}$ (exact always); $\text{BW} = \omega_0/Q$ (exact always).`,
  r`<b>Two-port signs:</b> Both $I_1, I_2$ enter the port; in ABCD, $V_1 = AV_2 - BI_2$ uses a minus sign on $I_2$.`,
  r`<b>S-parameters:</b> Convert dB to linear <i>power</i> ratio via $10^{\text{dB}/10}$ (not $10^{\text{dB}/20}$!) before subtracting from $1$.`,
])}
{{CTA}}`
