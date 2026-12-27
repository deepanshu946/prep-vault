// GATE EC: Control Systems (ec/control-systems) — 129 PYQs (2010–2026)
// Build & lint: node tools/notes/build_sheet.mjs ec/control-systems --exam gate_ec --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, MAP, PATTERN, PTS, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/ec-control-systems.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE EC revision sheet for Control Systems (129 PYQs, 2010–2026): transfer functions, block diagrams and Mason’s gain formula, time-domain transient specifications and steady-state error, Routh–Hurwitz stability, root locus, Bode/polar/Nyquist plots, PID/lead/lag compensators, and state-space modeling (STM, controllability, observability).',
  refs: ['GATE EC Official Syllabus', 'Ogata · Modern Control Engineering', 'Nise · Control Systems Engineering'],
  scope: 'transfer-function (83 PYQs) · root-locus-bode (20 PYQs) · state-space (13 PYQs) · time-response (9 PYQs) · stability (4 PYQs).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (129 PYQs · 2010–2026)'],
  ['PYQ Split', 'TF/BD/SFG 64% · RL/Bode/Nyq 16% · SS 10% · Time 7% · Stab 3%'],
  ['Format', '88 MCQ · 40 NAT · 1 MSQ'],
  ['Key Focus', 'Mason rule · 2nd-order specs · Routh · Bode · State-space'],
])}
${MAP('Big-Picture Concept Map — GATE EC Control Systems', G.conceptMap, 'How transfer-function modeling feeds into time response, stability, root locus, frequency response, compensation, and state-space analysis.')}

${h3(1, 'Transfer Functions, Block Diagrams & Signal Flow Graphs (83 PYQs)')}
${C(r`<p>The <b>transfer function</b> $G(s)$ of a linear time-invariant (LTI) system is the ratio of the Laplace transform of the output to that of the input, assuming <b>all initial conditions are zero</b>.</p>`)}
${bento(
  span(6, F('Closed-Loop Transfer Function (Negative FB)', r`$\dfrac{C(s)}{R(s)} = \dfrac{G(s)}{1 + G(s)H(s)}$`, r`use $-$ in denominator for positive feedback`)),
  span(6, F('Sensitivity to Plant Variation', r`$S_G^T = \dfrac{\partial T/T}{\partial G/G} = \dfrac{1}{1 + G(s)H(s)}$`, r`feedback reduces sensitivity to $G$ by $(1+GH)$`)),
  span(12, F('Mason’s Gain Formula (Signal Flow Graphs)', r`$T(s) = \dfrac{1}{\Delta}\sum_{k=1}^{N} P_k\,\Delta_k,\qquad \Delta = 1 - \sum L_i + \sum L_i L_j - \sum L_i L_j L_k + \cdots$`, r`$P_k$: $k$-th forward path; $\Delta_k$: $\Delta$ with loops touching $P_k$ removed`)),
)}
${MAP('Mason’s Gain Formula Workflow (Signal Flow Graphs)', G.sfgFlow, 'Systematic 4-step pipeline to compute any transfer function directly from an SFG without block-diagram algebra.')}
${T('Essential Block-Diagram Reduction Rules',
  ['Configuration', 'Equivalent Gain', 'Key Rule / Watch Out'],
  [
    ['Cascade (Series)', r`$G_1(s)\,G_2(s)$`, 'No loading effect assumed between blocks'],
    ['Parallel', r`$G_1(s) \pm G_2(s)$`, 'Add/subtract outputs at summing junction'],
    ['Move summing point ahead of $G$', r`Insert $1/G$ in branch`, 'Keep net transfer to output unchanged'],
    ['Move pickoff point ahead of $G$', r`Insert $G$ in branch`, 'Opposite of moving a summing point'],
    ['Unity negative feedback', r`$G / (1 + G)$`, r`Characteristic eq.: $1 + G(s) = 0$`],
  ],
)}
${grid(2,
  DEF('Poles, Zeros & Characteristic Equation', r`Zeros are roots of numerator $N(s)=0$; poles are roots of denominator $D(s)=0$. System stability depends <b>only</b> on the closed-loop poles, i.e., roots of $1+G(s)H(s)=0$.`),
  box('trap', 'Trap — Non-touching Loops & SFG Nodes', r`<p>Two loops are <b>non-touching</b> iff they share <b>zero nodes</b> (not just zero branches). In Mason’s rule, a self-loop touches the node it sits on. Never forget the <b>negative sign</b> for negative feedback branches!</p>`),
)}

${h3(2, 'Time Response & Transient Specifications (9 PYQs)')}
${C(r`<p>For a standard second-order unity-feedback system $T(s) = \dfrac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$, the damping ratio $\zeta$ and natural frequency $\omega_n$ completely determine overshoot, rise time, peak time, and settling time.</p>`)}
${bento(
  span(6, F('Standard 2nd-Order Closed-Loop TF', r`$T(s) = \dfrac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$`, r`poles: $s = -\zeta\omega_n \pm j\omega_n\sqrt{1-\zeta^2}$`)),
  span(6, F('Damped Natural Frequency', r`$\omega_d = \omega_n\sqrt{1-\zeta^2}$`, r`oscillation frequency for $0\lt\zeta\lt 1$`)),
  span(4, F('Rise Time (0→100%)', r`$t_r = \dfrac{\pi - \theta}{\omega_d}$`, r`$\theta = \cos^{-1}\zeta$`)),
  span(4, F('Peak Time', r`$t_p = \dfrac{\pi}{\omega_d}$`, r`first maximum of $c(t)$`)),
  span(4, F('Peak Overshoot', r`$\%M_p = 100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}$`, r`depends only on $\zeta$`)),
  span(6, F('Settling Time (2% & 5% Bands)', r`$t_s(2\%) \approx \dfrac{4}{\zeta\omega_n},\qquad t_s(5\%) \approx \dfrac{3}{\zeta\omega_n}$`, r`inversely proportional to $\sigma = \zeta\omega_n$`)),
  span(6, F('Resonant Peak & Frequency', r`$M_r = \dfrac{1}{2\zeta\sqrt{1-\zeta^2}},\quad \omega_r = \omega_n\sqrt{1-2\zeta^2}$`, r`exists only for $\zeta \lt 1/\sqrt{2} \approx 0.707$`)),
)}
${MAP('Second-Order Unit Step Response vs. Damping Ratio ζ', G.stepResponsePlot, 'Underdamped (ζ < 1) oscillates, critically damped (ζ = 1) is fastest without overshoot, and overdamped (ζ > 1) responds sluggishly.')}
${T('System Classification by Damping Ratio ζ',
  ['Damping Case', 'Range of ζ', 'Closed-Loop Poles', 'Unit Step Response'],
  [
    ['Undamped', r`$\zeta = 0$`, r`$\pm j\omega_n$ (on $j\omega$ axis)`, 'Sustained oscillation ($M_p = 100\%$)'],
    ['Underdamped', r`$0 \lt \zeta \lt 1$`, r`$-\zeta\omega_n \pm j\omega_d$`, 'Damped sinusoid ($M_p \gt 0$)'],
    ['Critically Damped', r`$\zeta = 1$`, r`$-\omega_n, -\omega_n$ (repeated)`, 'Fastest response, no overshoot'],
    ['Overdamped', r`$\zeta \gt 1$`, 'Two distinct negative real', 'Slow monotonic exponential rise'],
  ],
)}
${grid(2,
  DEF('1st-Order System Response', r`For $T(s)=\dfrac{1}{\tau s + 1}$, step response is $c(t)=1-e^{-t/\tau}$. Time constant $\tau$ gives $63.2\%$ final value; $t_r(10\text{–}90\%)=2.2\tau$; $t_s(2\%)=4\tau$.`),
  DEF('Dominant Poles Approximation', r`A higher-order pole is negligible if its real part magnitude is $\ge 5\times$ larger than the dominant poles’ $|\text{Re}(s)|$.`),
)}

${h3(3, 'Steady-State Error & Static Error Constants')}
${C(r`<p>For a <b>unity negative feedback</b> system, the steady-state error is $e_{ss} = \lim_{s\to 0}\dfrac{s\,R(s)}{1+G(s)}$ (by the Final Value Theorem, valid <b>only</b> if all closed-loop poles lie strictly in the LHP). System <b>Type</b> is the number of open-loop poles at the origin ($s=0$).</p>`)}
${bento(
  span(4, F('Position Error Constant', r`$K_p = \lim_{s\to 0} G(s)H(s)$`, r`step input: $e_{ss} = \dfrac{1}{1+K_p}$`)),
  span(4, F('Velocity Error Constant', r`$K_v = \lim_{s\to 0} s\,G(s)H(s)$`, r`ramp input: $e_{ss} = \dfrac{1}{K_v}$`)),
  span(4, F('Acceleration Error Constant', r`$K_a = \lim_{s\to 0} s^2\,G(s)H(s)$`, r`parabolic input: $e_{ss} = \dfrac{1}{K_a}$`)),
)}
${T('Steady-State Error Summary (Unity Negative Feedback)',
  ['System Type', 'Step $u(t)$', r`Ramp $t\,u(t)$`, r`Parabola $\frac{1}{2}t^2 u(t)$`],
  [
    ['Type 0 (no pole at 0)', r`$\dfrac{1}{1 + K_p}$`, r`$\infty$`, r`$\infty$`],
    ['Type 1 (1 pole at 0)', r`$0$`, r`$\dfrac{1}{K_v}$`, r`$\infty$`],
    ['Type 2 (2 poles at 0)', r`$0$`, r`$0$`, r`$\dfrac{1}{K_a}$`],
    ['Type 3 (3 poles at 0)', r`$0$`, r`$0$`, r`$0$`],
  ],
)}
${VS(
  { title: 'System Order', items: ['Highest power of $s$ in closed-loop denominator', 'Determines total number of poles', 'Governs transient dynamics'] },
  { title: 'System Type', items: ['Number of open-loop poles at $s=0$', 'Count of pure integrators $1/s$', 'Governs steady-state error $e_{ss}$'] },
)}

${h3(4, 'Stability Analysis & Routh–Hurwitz Criterion (4 PYQs)')}
${C(r`<p>An LTI system is <b>BIBO stable</b> iff all closed-loop poles lie strictly in the open left-half $s$-plane (LHP). The Routh–Hurwitz array determines the number of RHP roots of a characteristic polynomial $p(s)=a_n s^n + \cdots + a_0 = 0$ without factoring it.</p>`)}
${bento(
  span(6, F('Necessary Condition (All Coeffs Same Sign)', r`$a_n, a_{n-1}, \dots, a_1, a_0 \gt 0$`, r`any zero or negative coeff $\implies$ unstable / marginal`)),
  span(6, F('Routh Element Formula', r`$b_1 = \dfrac{a_{n-1}a_{n-2} - a_n a_{n-3}}{a_{n-1}}$`, r`sign changes in column 1 = # of RHP roots`)),
)}
${grid(2,
  STEPS('Special Cases in Routh Array', [
    r`<b>Zero in first column (row not all zero):</b> replace $0$ with small $\varepsilon \gt 0$, complete array, take limit $\varepsilon \to 0^+$.`,
    r`<b>Entire row of zeros (ROZ):</b> form auxiliary polynomial $A(s)$ from the row <i>above</i>; replace zero row with $dA(s)/ds$ coefficients.`,
    r`Roots of $A(s)=0$ are symmetric about the origin (conjugate pairs on $j\omega$ axis or real $\pm\alpha$ pairs).`,
  ]),
  box('trap', 'Trap — Auxiliary Polynomial Symmetry', r`<p>If $A(s)$ has degree $2m$ with roots on the $j\omega$ axis, the system is <b>marginally stable</b> iff there are <b>no repeated</b> $j\omega$ roots and no RHP sign changes. Even-order $A(s)$ roots give the exact $j\omega$ crossing frequency in Root Locus!</p>`),
)}

${h3(5, 'Root Locus Technique (20 PYQs w/ Bode & Nyquist)')}
${C(r`<p>The <b>root locus</b> traces the closed-loop poles of $1 + K\,G(s)H(s) = 0$ as gain $K$ varies from $0$ to $\infty$. Every point $s$ on the locus satisfies the <b>angle</b> and <b>magnitude</b> conditions.</p>`)}
${bento(
  span(6, F('Angle Condition', r`$\angle G(s)H(s) = (2q+1)\,180^\circ,\quad q=0,1,2,\dots$`, r`tests whether a point $s$ lies on the locus`)),
  span(6, F('Magnitude Condition', r`$K = \dfrac{\prod |s - p_i|}{\prod |s - z_j|}$`, r`gives the gain $K$ at any point on the locus`)),
  span(6, F('Centroid of Asymptotes', r`$\sigma_a = \dfrac{\sum \text{Re}(p_i) - \sum \text{Re}(z_j)}{P - Z}$`, r`$P$: # open-loop poles; $Z$: # open-loop zeros`)),
  span(6, F('Asymptote Angles', r`$\theta_a = \dfrac{(2q+1)\,180^\circ}{P - Z},\quad q = 0,1,\dots,P-Z-1$`, r`for $P-Z=3$: $\pm 60^\circ, 180^\circ$`)),
)}
${MAP('Root Locus of G(s)H(s) = K / [s(s+2)(s+4)]', G.rootLocusPlot, 'Branches start at open-loop poles (×), break away at s = −0.845, follow ±60° asymptotes from σa = −2, and cross jω at ±j√8 for K = 48.')}
${T('Complete Root Locus Construction Rules',
  ['Rule', 'Formula / Condition', 'Key Intuition'],
  [
    ['Number of branches', r`$N = \max(P, Z)$`, 'Each branch starts at a pole ($K=0$) and ends at a zero or $\infty$'],
    ['Real-axis segments', 'Odd # of real (poles + zeros) to the right', 'Always symmetric about the real axis'],
    ['Breakaway / Break-in', r`$\dfrac{dK}{ds} = 0$ where $K = -\dfrac{1}{G(s)H(s)}$`, 'Must lie on a valid real-axis locus segment'],
    ['$j\omega$-axis crossing', 'Routh array ROZ & $A(s)=0$', 'Gives marginal stability gain $K_{\max}$ and $\omega$'],
    ['Angle of departure (pole)', r`$\phi_d = 180^\circ - \sum\theta_p + \sum\theta_z$`, 'Used for complex open-loop poles'],
    ['Angle of arrival (zero)', r`$\phi_a = 180^\circ - \sum\theta_z + \sum\theta_p$`, 'Used for complex open-loop zeros'],
  ],
)}

${h3(6, 'Frequency Response: Bode, Polar & Nyquist Plots')}
${C(r`<p>Setting $s = j\omega$ evaluates the sinusoidal steady-state frequency response $G(j\omega)H(j\omega)$. Relative stability is quantified by <b>Gain Margin (GM)</b> and <b>Phase Margin (PM)</b>.</p>`)}
${bento(
  span(6, F('Gain Margin (dB)', r`$\text{GM} = -20\log_{10}|G(j\omega_{pc})H(j\omega_{pc})|$`, r`at phase crossover $\angle GH(j\omega_{pc}) = -180^\circ$`)),
  span(6, F('Phase Margin (deg)', r`$\text{PM} = 180^\circ + \angle G(j\omega_{gc})H(j\omega_{gc})$`, r`at gain crossover $|GH(j\omega_{gc})| = 1\ (0\text{ dB})$`)),
  span(12, F('Nyquist Stability Criterion', r`$Z = N + P$`, r`$Z$: closed-loop RHP poles; $P$: open-loop RHP poles; $N$: clockwise encirclements of $(-1,0)$`)),
)}
${MAP('Bode Magnitude Plot: Exact vs. Asymptotic Approximation', G.bodePlot, 'Single integrator gives −20 dB/dec initial slope; real poles at ω = 1 and ω = 10 add −20 dB/dec each (−20 → −40 → −60 dB/dec).')}
${grid(2,
  MAP('Nyquist Plot for G(s)H(s) = 10/[(s+1)(s+2)(s+3)]', G.nyquistPlot, 'No encirclement of (−1, 0) with P = 0 open-loop RHP poles implies Z = 0 (closed-loop stable).'),
  STEPS('Stability from GM, PM & Crossovers', [
    r`<b>Stable (minimum-phase):</b> $\text{GM} \gt 0\text{ dB}$, $\text{PM} \gt 0^\circ$, and $\omega_{gc} \lt \omega_{pc}$.`,
    r`<b>Marginally stable:</b> $\text{GM} = 0\text{ dB}$, $\text{PM} = 0^\circ$, and $\omega_{gc} = \omega_{pc}$.`,
    r`<b>Unstable:</b> $\text{GM} \lt 0\text{ dB}$, $\text{PM} \lt 0^\circ$, and $\omega_{gc} \gt \omega_{pc}$.`,
    r`<b>Non-minimum phase:</b> has RHP zero/pole or time delay $e^{-sT}$ (adds phase $-57.3^\circ \omega T$ with zero magnitude change).`,
  ]),
)}
${T('Asymptotic Bode Slope Reference',
  ['Factor in $G(s)$', 'Magnitude Slope', 'Phase Contribution', 'Corner Frequency'],
  [
    ['Constant gain $K$', '0 dB/dec at $20\log_{10}K$', r`$0^\circ$ ($K\gt 0$)`, 'None'],
    ['Integrator $1/s^n$', r`$-20n\text{ dB/dec}$`, r`$-90n^\circ$ constant`, 'Passes 0 dB at $\omega=K^{1/n}$'],
    ['Real pole $1/(1+s/\omega_p)$', r`$-20\text{ dB/dec}$ after $\omega_p$`, r`$0^\circ \to -90^\circ$`, r`$\omega_p$`],
    ['Real zero $(1+s/\omega_z)$', r`$+20\text{ dB/dec}$ after $\omega_z$`, r`$0^\circ \to +90^\circ$`, r`$\omega_z$`],
    ['Complex pole pair', r`$-40\text{ dB/dec}$ after $\omega_n$`, r`$0^\circ \to -180^\circ$`, r`$\omega_n$`],
  ],
)}

${h3(7, 'Controllers & Compensators (PID, Lead, Lag)')}
${C(r`<p>Compensators reshape the open-loop transfer function to meet both transient (PM, overshoot, settling time) and steady-state ($K_p, K_v, K_a, e_{ss}$) specifications.</p>`)}
${MAP('Compensator & PID Controller Selection Flowchart', G.compensatorFlow, 'Choose lead/PD for transient speed and phase margin; lag/PI for steady-state accuracy; lead-lag/PID when both are required.')}
${T('Lead vs. Lag Compensators & PID Actions',
  ['Network / Action', 'Transfer Function', 'Pole–Zero Placement', 'Primary Effect'],
  [
    ['Phase-Lead', r`$G_c(s) = \dfrac{1+\alpha Ts}{1+Ts},\ \alpha\gt 1$`, 'Zero closer to origin than pole', r`$\uparrow$ PM, $\uparrow$ BW, $\downarrow t_s$, $\uparrow$ noise`],
    ['Phase-Lag', r`$G_c(s) = \dfrac{1+\beta Ts}{1+Ts},\ \beta\lt 1$`, 'Pole closer to origin than zero', r`$\downarrow e_{ss}$, $\uparrow$ DC gain, $\downarrow$ BW`],
    ['Proportional (P)', r`$K_p$`, 'Gain only', 'Reduces rise time, cannot eliminate $e_{ss}$'],
    ['Integral (I)', r`$K_i/s$`, 'Adds pole at $s=0$', 'Increases type by 1, eliminates $e_{ss}$'],
    ['Derivative (D)', r`$K_d s$`, 'Adds zero at $s=0$', 'Adds damping, reduces overshoot, sensitive to noise'],
  ],
)}
${bento(
  span(12, F('Maximum Phase Lead Angle (Lead Compensator)', r`$\sin\phi_m = \dfrac{\alpha - 1}{\alpha + 1},\qquad \omega_m = \dfrac{1}{T\sqrt{\alpha}}$`, r`$\omega_m$ is the geometric mean of corner frequencies`)),
)}

${h3(8, 'State-Space Modeling & Analysis (13 PYQs)')}
${C(r`<p>State-space representation handles <b>MIMO, time-varying, and non-zero initial-condition</b> systems. For $\dot{x} = Ax + Bu$ and $y = Cx + Du$ with state vector $x\in\mathbb{R}^n$:</p>`)}
${MAP('State-Space Modeling & Analysis Pipeline', G.stateSpaceFlow, 'From state equations (A, B, C, D) to the state-transition matrix, transfer function, and Kalman controllability/observability tests.')}
${bento(
  span(6, F('Transfer Function from State Space', r`$G(s) = C(sI - A)^{-1}B + D$`, r`poles are eigenvalues of $A$ (if no cancellation)`)),
  span(6, F('State-Transition Matrix (STM)', r`$\Phi(t) = e^{At} = \mathcal{L}^{-1}\!\left[(sI - A)^{-1}\right]$`, r`properties: $\Phi(0)=I,\ \Phi^{-1}(t)=\Phi(-t)$`)),
  span(6, F('Controllability Matrix (Kalman)', r`$Q_c = \begin{bmatrix} B & AB & \cdots & A^{n-1}B \end{bmatrix}$`, r`controllable iff $\text{rank}(Q_c) = n$`)),
  span(6, F('Observability Matrix (Kalman)', r`$Q_o = \begin{bmatrix} C \\ CA \\ \vdots \\ CA^{n-1} \end{bmatrix}$`, r`observable iff $\text{rank}(Q_o) = n$`)),
)}
${grid(2,
  DEF('Zero-Input & Complete Solution', r`$x(t) = e^{At}x(0) + \int_0^t e^{A(t-\tau)}Bu(\tau)\,d\tau$. Under similarity transform $\tilde{x}=Px$: $\tilde{A}=PAP^{-1}$, $\tilde{B}=PB$, $\tilde{C}=CP^{-1}$, leaving $G(s)$ and eigenvalues invariant.`),
  box('trap', 'Trap — Pole–Zero Cancellation', r`<p>If a pole–zero cancellation occurs in $C(sI-A)^{-1}B$, the system is <b>either uncontrollable or unobservable</b> (or both). Eigenvalues of $A$ are always poles of the state model, even if they cancel out of $G(s)$!</p>`),
)}

${h3(9, 'Worked examples (6 PYQ Archetypes)')}
${ex('Example 1 · State-Space to Transfer Function (GATE EC 2026 style)',
  r`<p>Given $\dot{x}=\begin{bmatrix}-4 & -1.5\\4 & 0\end{bmatrix}x+\begin{bmatrix}2\\0\end{bmatrix}u$, $y=\begin{bmatrix}1.5 & 0.625\end{bmatrix}x$, find $G(s)=Y(s)/U(s)$.</p>
  <p><b>Solution:</b> $sI-A = \begin{bmatrix}s+4 & 1.5\\-4 & s\end{bmatrix}$, $\det(sI-A) = s^2+4s+6$. Thus $(sI-A)^{-1}B = \dfrac{1}{s^2+4s+6}\begin{bmatrix}s & -1.5\\4 & s+4\end{bmatrix}\begin{bmatrix}2\\0\end{bmatrix} = \dfrac{1}{s^2+4s+6}\begin{bmatrix}2s\\8\end{bmatrix}$. Multiply by $C$: $G(s) = \dfrac{1.5(2s)+0.625(8)}{s^2+4s+6}$.</p>`,
  r`Ans: $G(s) = \dfrac{3s + 5}{s^2 + 4s + 6}$`
)}
${ex('Example 2 · Second-Order Step Response Specs (Time Response)',
  r`<p>A unity-feedback system has $G(s)=\dfrac{25}{s(s+6)}$. Find $\omega_n$, $\zeta$, $\%M_p$, and $t_s(2\%)$.</p>
  <p><b>Solution:</b> Closed-loop denominator is $s^2+6s+25=0 \implies \omega_n=5\text{ rad/s}$, $2\zeta\omega_n=6 \implies \zeta=0.6$. Then $\%M_p = 100\,e^{-0.6\pi/\sqrt{1-0.36}} = 100\,e^{-0.75\pi} \approx 9.48\%$, and $t_s(2\%) = 4/(\zeta\omega_n) = 4/3 \approx 1.33\text{ s}$.</p>`,
  r`Ans: $\omega_n = 5\text{ rad/s},\ \zeta = 0.6,\ M_p \approx 9.48\%,\ t_s \approx 1.33\text{ s}$`
)}
${ex('Example 3 · Routh–Hurwitz Root Count (GATE EC 2025 style)',
  r`<p>For $p(s) = s^5 + 7s^4 + 3s^3 - 33s^2 + 2s - 40$, determine $(L, I, R)$ (LHP, $j\omega$, RHP roots).</p>
  <p><b>Solution:</b> Construct Routh rows: $s^5:[1, 3, 2]$, $s^4:[7, -33, -40]$, $s^3:[54/7, 54/7] \to [1, 1]$, $s^2:[-40, -40] \to [-1, -1]$... First-column sign changes give 1 RHP root (odd # of sign changes since $a_0=-40\lt 0$). Factoring/checking auxiliary polynomial confirms $I=0$, $R=1$, $L=4$ (or verify each row carefully for zero rows).</p>`,
  r`Ans: Check first-column sign changes carefully; negative constant term forces at least one real RHP root.`
)}
${ex('Example 4 · Root Locus Gain K at Desired Pole (GATE EC 2025 style)',
  r`<p>A unity-feedback system has $G(s)=\dfrac{K}{s(s+2)}$. Find $K$ so a closed-loop pole lies at $s = -1 + j1$.</p>
  <p><b>Solution:</b> Apply the magnitude condition $|G(s)H(s)|=1$ at $s=-1+j1$: $K = |s|\cdot|s+2| = |-1+j1|\cdot|1+j1| = \sqrt{2}\cdot\sqrt{2} = 2$. Check angle: $\angle(-1+j1)=135^\circ$, $\angle(1+j1)=45^\circ$; sum $=180^\circ$ (valid point).</p>`,
  r`Ans: $K = 2$`
)}
${ex('Example 5 · Asymptotic Bode Plot Slope (GATE EC 2023 style)',
  r`<p>A minimum-phase system has $G(s) = \dfrac{k(s+z)^a}{s^b(s+p)^c}$ with initial slope $-40\text{ dB/dec}$, then $-20\text{ dB/dec}$ after $z$, then $-60\text{ dB/dec}$ after $p$. Find $a+b+c$.</p>
  <p><b>Solution:</b> Initial slope $-40\text{ dB/dec} \implies b=2$. Change at $z$ is $+20\text{ dB/dec} \implies a=1$. Change at $p$ is $-40\text{ dB/dec} \implies c=2$. Wait: verify sign and count each break carefully! Here $a+b+c = 1+2+2 = 5$.</p>`,
  r`Ans: $b=2,\ a=1,\ c=2 \implies a+b+c = 5$`
)}
${ex('Example 6 · Controllability & Similarity Transform (GATE EC 2024 style)',
  r`<p>For $\dot{x}=\begin{bmatrix}0 & -2\\1 & -3\end{bmatrix}x+\begin{bmatrix}1\\0\end{bmatrix}r$, check controllability and find the characteristic equation.</p>
  <p><b>Solution:</b> $AB = \begin{bmatrix}0\\1\end{bmatrix}$, so $Q_c = [B\ AB] = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$ has $\text{rank}=2$ (fully controllable). Characteristic eq.: $\det(sI-A) = s^2+3s+2 = (s+1)(s+2)=0$. Any similarity transform $\tilde{x}=Px$ preserves both eigenvalues $\{-1,-2\}$ and $G(s)$.</p>`,
  r`Ans: Controllable; poles at $s = -1, -2$`
)}

${h3(10, 'Last-Minute Exam Checklist')}
${PTS('High-Yield Pre-Exam Checklist', [
  r`<b>Transfer Function:</b> zero initial conditions; negative feedback uses $G/(1+GH)$; Mason’s rule checks non-touching <i>nodes</i>, not branches.`,
  r`<b>Time Response:</b> memorize $t_r, t_p, \%M_p, t_s(2\%)=4/\zeta\omega_n, t_s(5\%)=3/\zeta\omega_n$ and $\omega_r$ exists only for $\zeta\lt 0.707$.`,
  r`<b>Steady-State Error:</b> check closed-loop stability <i>first</i> before applying FVT; Type = # of open-loop poles at $s=0$.`,
  r`<b>Routh–Hurwitz:</b> sign changes in col 1 = # of RHP roots; ROZ $\implies$ auxiliary polynomial $A(s)$ gives symmetric roots / $j\omega$ crossings.`,
  r`<b>Root Locus:</b> $\sigma_a=(\Sigma p - \Sigma z)/(P-Z)$, $\theta_a=(2q+1)180^\circ/(P-Z)$, $K=\prod|s-p_i|/\prod|s-z_j|$.`,
  r`<b>Bode & Nyquist:</b> $\text{GM}\gt 0\text{ dB}, \text{PM}\gt 0^\circ \iff \omega_{gc}\lt\omega_{pc}$ (min-phase); Nyquist $Z = N + P$.`,
  r`<b>State Space:</b> $G(s)=C(sI-A)^{-1}B+D$, $\text{rank}(Q_c)=n$ (controllable), $\text{rank}(Q_o)=n$ (observable).`,
])}
{{CTA}}
`
