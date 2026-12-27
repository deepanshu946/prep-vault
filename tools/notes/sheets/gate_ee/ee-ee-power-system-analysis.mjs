// GATE EE: Power System Analysis (ee/ee-power-system-analysis)
// Build and lint: node tools/notes/build_sheet.mjs ee/ee-power-system-analysis --exam gate_ee --dpi 70
import { C, F, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/ee-ee-power-system-analysis.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete last-minute revision guide for GATE EE Power System Analysis: per-unit system & power stations, transmission line parameters & ABCD/Ferranti models, load flow studies (Ybus, Gauss–Seidel, Newton–Raphson, FDLF), economic load dispatch, Zbus & symmetrical/unsymmetrical faults, transient stability & equal area criterion, HVDC transmission, and switchgear/circuit breaker protection.',
  refs: ['GATE EE Official Syllabus (Power Systems)', 'Kothari & Nagrath — Modern Power System Analysis', 'Grainger & Stevenson — Power System Analysis', 'GATE EE PYQs 2010–2026 (131 tagged questions)'],
  scope: 'per-unit · transmission lines · load flow · economic dispatch · faults · stability · HVDC · switchgear & protection.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (131 PYQs, 2010–2026)'],
  ['Subtopic Split', 'Load Flow 41% · Per-Unit 15% · Tx Lines 14% · HVDC 8% · Protection 8% · Stability 5% · Cost 5% · Faults 4%'],
  ['Format', '63% MCQ (83) · 35% NAT (46) · 2% MSQ (2)'],
  ['Textbooks', 'Kothari & Nagrath · Grainger & Stevenson · C.L. Wadhwa'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every Power System Analysis problem begins with per-unit conversion and line modelling, feeding into Load Flow Studies (54 PYQs), Economic Dispatch, Fault Analysis via Zbus/sequence networks, Stability via the swing equation, and HVDC/Protection.')}

${h3(1, 'Per-Unit System & Generating Power Stations')}
${C(r`<p>The <b>per-unit (pu)</b> system normalizes voltages, currents, impedances, and powers to a common base so transformer turns ratios disappear from single-line diagrams. Always pick <b>one common $S_b$</b> for the entire network and let $V_b$ scale across each transformer by its nominal ratio.</p>`)}
${bento(
  span(4, F('Base Impedance (3-$\phi$)', r`$Z_b = \dfrac{V_{b,\text{LL}}^2}{S_{b,3\phi}}$`, r`same formula for 1-$\phi$ using $V_{\text{ph}}, S_{1\phi}$`)),
  span(4, F('Base Current (3-$\phi$)', r`$I_b = \dfrac{S_{b,3\phi}}{\sqrt{3}\,V_{b,\text{LL}}}$`, r`in kA when $S_b$ is MVA, $V_b$ is kV`)),
  span(4, F('Per-Unit Impedance', r`$Z_{\text{pu}} = \dfrac{Z_{\Omega}}{Z_b} = \dfrac{Z_{\Omega}\,S_b}{V_b^2}$`, r`dimensionless; invariant across Y/$\Delta$`)),
  span(12, F('Change of Base Formula (Old $\\to$ New)', r`$Z_{\text{pu,new}} = Z_{\text{pu,old}} \left(\dfrac{V_{b,\text{old}}}{V_{b,\text{new}}}\right)^2 \left(\dfrac{S_{b,\text{new}}}{S_{b,\text{old}}}\right)$`, r`most frequent GATE pu calculation — square the voltage ratio!`, 'trap')),
  span(12, F('Load Factor & Diversity Factor', r`$\text{LF} = \dfrac{\text{Avg Load}}{\text{Max Demand}} \le 1,\qquad \text{DF} = \dfrac{\sum \text{Ind. MD}}{\text{Coincident MD}} \ge 1$`, r`higher LF & DF reduce cost per kWh`)),
  span(6, F('Plant Capacity & Utilization Factor', r`$\text{PCF} = \dfrac{\text{Avg Load}}{\text{Installed Cap.}},\qquad \text{UF} = \dfrac{\text{Max Demand}}{\text{Installed Cap.}}$`, r`$\text{PCF} = \text{LF} \times \text{UF}$`)),
)}
${box('key', 'Key Idea — Per-Unit & Base Values', r`<p>Always choose <b>one common $S_b$</b> for the whole system and let $V_b$ change across each transformer by its nominal voltage ratio. Transformer $Z_{\text{pu}}$ is identical on HV and LV sides.</p>`)}
${DIMCHK('Per-Unit Sanity Check', [r`A 3-$\phi$ transformer has the <b>same</b> $Z_{\text{pu}}$ whether referred to the HV side or LV side. If $V_{b,\text{new}}$ doubles while $S_b$ stays constant, $Z_{\text{pu,new}}$ drops by a factor of <b>4</b>.`])}

${h3(2, 'Transmission Line Parameters & Performance')}
${C(r`<p>Overhead line modelling starts from conductor geometry (<b>GMD</b> and <b>GMR</b>) and progresses through short ($<80\text{ km}$), medium ($80\text{–}250\text{ km}$), and long ($>250\text{ km}$) ABCD two-port models. <b>Bundle conductors</b> increase GMR, which reduces $L$ and $X$, raises $C$, boosts SIL, and cuts corona loss.</p>`)}
${bento(
  span(6, F('Inductance per Phase (km)', r`$L = 0.2\,\ln\!\left(\dfrac{\text{GMD}}{\text{GMR}_L}\right)\ \text{mH/km}$`, r`solid round conductor: $r' = r e^{-1/4} = 0.7788\,r$`)),
  span(6, F('Capacitance to Neutral (km)', r`$C = \dfrac{2\pi\varepsilon_0}{\ln(\text{GMD}/\text{GMR}_C)}\ \text{F/m}$`, r`uses <b>actual radius $r$</b>, NOT $0.7788\,r$`, 'trap')),
  span(6, F('Surge Impedance & SIL', r`$Z_c = \sqrt{\dfrac{L}{C}},\qquad \text{SIL} = \dfrac{V_{\text{LL}}^2}{Z_c}$`, r`overhead: $Z_c \approx 300\text{–}400\ \Omega$; cable: $30\text{–}50\ \Omega$`)),
  span(6, F('Propagation Constant $\\gamma$', r`$\gamma = \sqrt{zy} = \alpha + j\beta,\qquad \beta = \omega\sqrt{LC}$`, r`lossless line: $\alpha = 0$, $v = 1/\sqrt{LC} \approx 3\times 10^5\text{ km/s}$`)),
  span(12, F('Long Line ABCD Parameters', r`$A = D = \cosh(\gamma l),\qquad B = Z_c\sinh(\gamma l),\qquad C = \dfrac{1}{Z_c}\sinh(\gamma l)$`, r`reciprocity holds: $AD - BC = 1$`)),
  span(6, F('Corona Disruptive Critical Voltage', r`$V_d = m_0\,g_0\,\delta\,r\,\ln(D/r)$`, r`$g_0 = 21.1\text{ kV}_{\text{rms}}\text{/cm}$; $\delta = 3.92\,b/(273+t)$`)),
)}
${SPLIT(G.piModel, [
  DEF('Nominal-$\\pi$ Model (Medium Line)', r`Total series impedance $Z = (R + j\omega L)l$ is lumped in the middle; shunt admittance $Y = j\omega Cl$ is split equally ($Y/2$) at sending and receiving ends.`),
  bento(
    span(12, F('Nominal-$\\pi$ ABCD', r`$A = D = 1 + \dfrac{YZ}{2},\quad B = Z,\quad C = Y\!\left(1 + \dfrac{YZ}{4}\right)$`, r`for short line: $A=D=1,\ B=Z,\ C=0$`)),
  ),
].join(''), 44)}
${SPLIT(G.ferrantiCurve, [
  DEF('Ferranti Effect (No-Load Voltage Rise)', r`On a lightly loaded or open-circuited long line, capacitive charging current leads $V_s$ by $90^\circ$ and creates a voltage rise along the line: $V_r = V_s / \cos(\beta l) > V_s$.`),
  PTS('Compensation & Line Control', [
    r`<b>Compensation:</b> Connect <b>shunt reactors</b> at the receiving end during light load to absorb reactive power $Q_c$.`,
    r`<b>Heavy load:</b> Use <b>shunt capacitors</b> to boost $V_r$ and improve PF.`,
    r`<b>Series capacitors</b> cancel part of $X_L$, increasing steady-state power transfer $P_{\max} = V_s V_r / X_{\text{net}}$.`,
  ]),
].join(''), 48)}
${bento(
  span(6, F('Approx. Voltage Drop (Feeder)', r`$\Delta V \approx I(R\cos\phi + X\sin\phi)$`, r`max drop occurs when $\tan\phi = X/R$ (lagging PF)`)),
  span(6, F('Zero Voltage Regulation Condition', r`$\tan\phi_{\text{lead}} = \dfrac{R}{X}$`, r`requires <b>leading</b> PF load`)),
)}

${h3(3, 'Load Flow Studies (Highest Weightage — 54 PYQs)')}
${C(r`<p>Load flow solves the nonlinear AC power-balance equations for steady-state bus voltages $|V_i|$ and angles $\delta_i$ given specified generation and load. This is the <b>#1 tested topic</b> in GATE EE (41% of all Power System PYQs).</p>`)}
${MATRIX('Bus Classification in Load Flow Studies',
  ['Bus Type', 'Known (Specified)', 'Unknown (Solved)', 'Count (out of $N$)'],
  [
    ['<b>Slack / Swing</b>', r`$|V|, \delta$ (usually $1.0\angle 0^\circ$)`, r`$P, Q$`, '1'],
    ['<b>PV (Generator / Voltage-Controlled)</b>', r`$P, |V|$`, r`$Q, \delta$`, '$m$ (or $P$)'],
    ['<b>PQ (Load)</b>', r`$P, Q$`, r`$|V|, \delta$`, '$N - m - 1$ (or $Q$)'],
  ],
)}
${bento(
  span(6, F('Bus Admittance Matrix $Y_{\\text{bus}}$', r`$Y_{ii} = \sum_{j\ne i} y_{ij} + y_{i,\text{sh}},\qquad Y_{ij} = -y_{ij}$`, r`sparse, symmetric (no phase-shifting xfmr)`)),
  span(6, F('Real & Reactive Power Injection', r`$P_i = \sum_{j=1}^{N} |V_i||V_j||Y_{ij}|\cos(\theta_{ij} - \delta_i + \delta_j)$`, r`$Q_i = -\sum |V_i||V_j||Y_{ij}|\sin(\theta_{ij} - \delta_i + \delta_j)$`)),
  span(6, F('NR Jacobian Size', r`$\text{Dim}(J) = (2N - m - 2) \times (2N - m - 2)$`, r`where $m$ = number of PV buses (excl. slack)`, 'trap')),
  span(12, F('NR Submatrix Sizes', r`$J_1: (N-1)\times(N-1),\quad J_4: (N-m-1)\times(N-m-1)$`, r`$J_1 = \partial P/\partial\delta,\ J_4 = \partial Q/\partial|V|$`)),
)}
${VS(
  { title: 'Gauss–Seidel (GS)', items: [
    'Linear convergence; slow for large $N$',
    'Low memory; simple per-iteration arithmetic',
    'Iterations increase strongly with network size',
    'Uses acceleration factor $\\alpha \\approx 1.4\\text{–}1.6$',
  ]},
  { title: 'Newton–Raphson (NR) & FDLF', items: [
    '<b>Quadratic</b> convergence (3–5 iterations, independent of $N$)',
    'Handles ill-conditioned networks & PV buses reliably',
    '<b>FDLF:</b> decouples $P\\text{–}\\delta$ and $Q\\text{–}V$; uses constant $B\', B\'\'$',
    'FDLF fails when $R/X$ ratio is high (distribution lines)',
  ]},
)}
${SPLIT(G.pvCurve, [
  DEF('$P\text{–}V$ Nose Curve & Voltage Stability', r`The upper branch is the normal operating region ($dV/dP < 0$). At the <b>nose point</b> (maximum loadability), the NR Jacobian becomes singular and voltage collapse occurs.`),
  PTS('Key Points', [
    r`<b>Lagging PF:</b> absorbs $Q$ $\implies$ voltage drops steeply, lower $P_{\max}$.`,
    r`<b>Leading PF:</b> supplies $Q$ $\implies$ flatter voltage profile, higher $P_{\max}$.`,
    r`<b>DC Load Flow:</b> assumes $|V_i|=1\text{ pu}$, $R=0$, $\sin(\delta_i-\delta_j)\approx \delta_i-\delta_j$ $\implies$ linear $P = B'\delta$.`,
  ]),
].join(''), 48)}

${h3(4, 'Economic Load Dispatch & Power Generation Cost')}
${C(r`<p>Economic dispatch allocates total demand $P_D$ among committed generating units to minimize total fuel cost $C_T = \sum C_i(P_i)$ while satisfying generation limits $P_{i,\min} \le P_i \le P_{i,\max}$.</p>`)}
${bento(
  span(6, F('Lossless Coordination Eq.', r`$\dfrac{dC_1}{dP_1} = \dfrac{dC_2}{dP_2} = \dots = \dfrac{dC_n}{dP_n} = \lambda$`, r`equal incremental cost (IC) criterion`)),
  span(6, F('With Transmission Losses', r`$L_i\,\dfrac{dC_i}{dP_i} = \lambda,\qquad L_i = \dfrac{1}{1 - \partial P_L / \partial P_i}$`, r`$L_i$ is the <b>penalty factor</b> of plant $i$`)),
  span(6, F('Kron\'s Loss Formula ($B$-Coeff.)', r`$P_L = \sum_i \sum_j P_i B_{ij} P_j = P^T B P$`, r`units: $B_{ij}$ in $\text{MW}^{-1}$`)),
  span(12, F('Unit Limit Violation Rule', r`$P_i < P_{i,\min} \Rightarrow P_i = P_{i,\min};\quad P_i > P_{i,\max} \Rightarrow P_i = P_{i,\max}$`, r`redispatch remaining units at new $\lambda$`)),
)}

${h3(5, 'Symmetrical Components & Fault Analysis')}
${C(r`<p>Unbalanced 3-$\phi$ phasors decompose into positive ($a_1$), negative ($a_2$), and zero ($a_0$) sequences via the Fortescue operator $\alpha = 1\angle 120^\circ$ ($1 + \alpha + \alpha^2 = 0$). For symmetrical 3-$\phi$ faults, only the positive-sequence network ($Z_{\text{bus}}$) is needed.</p>`)}
${bento(
  span(6, F('Symmetrical Fault at Bus $k$', r`$I_{fk} = \dfrac{V_{k}^{(0)}}{Z_{kk} + Z_f}$`, r`post-fault voltage: $V_i = V_i^{(0)} - Z_{ik} I_{fk}$`)),
  span(6, F('Sequence Operator $\\alpha$', r`$\alpha = e^{j120^\circ} = -0.5 + j0.866,\qquad \alpha^2 = e^{j240^\circ}$`, r`$\alpha^3 = 1$, $1 + \alpha + \alpha^2 = 0$`)),
  span(6, F('SLG Fault Current', r`$I_a = 3 I_{a1} = \dfrac{3 E_a}{Z_1 + Z_2 + Z_0 + 3Z_f}$`, r`all 3 sequence networks in <b>series</b>`)),
  span(6, F('LL Fault Current (b–c)', r`$I_{a1} = -I_{a2} = \dfrac{E_a}{Z_1 + Z_2 + Z_f},\quad I_b = -j\sqrt{3}\,I_{a1}$`, r`$Z_0$ absent (no ground path)`)),
)}
${box('key', 'Key Idea — Fault Severity Ranking', r`<p>For a solidly grounded generator, <b>SLG fault current can exceed 3-$\phi$ fault current</b> when $Z_0 < Z_1$. In typical transmission networks where $Z_0 > Z_1$, the 3-$\phi$ bolted fault is the most severe.</p>`)}
${SPLIT(G.seqSlg, [
  MATRIX('Fault Types & Sequence Network Connections',
    ['Fault', 'Connection', 'Ground?'],
    [
      ['<b>3-$\phi$ (LLL / LLLG)</b>', 'Only $Z_1$ active', 'Optional'],
      ['<b>SLG (L–G)</b>', '$Z_1, Z_2, Z_0$ in <b>series</b>', 'Yes ($+3Z_n$)'],
      ['<b>LL (L–L)</b>', '$Z_1, Z_2$ in <b>parallel</b>', 'No'],
      ['<b>DLG (LL–G)</b>', '$Z_1, Z_2, Z_0$ in <b>parallel</b>', 'Yes ($+3Z_n$)'],
    ],
  ),
].join(''), 40)}

${h3(6, 'Power System Stability & Swing Equation')}
${C(r`<p><b>Steady-state stability</b> concerns small disturbances ($dP_e/d\delta > 0$, i.e. $\delta < 90^\circ$ for round-rotor machines). <b>Transient stability</b> concerns large disturbances (faults, line trips) and is tested using the <b>Swing Equation</b> and the <b>Equal Area Criterion (EAC)</b>.</p>`)}
${bento(
  span(6, F('Swing Equation (Electrical rad)', r`$M\,\dfrac{d^2\delta}{dt^2} = \dfrac{H}{\pi f}\,\dfrac{d^2\delta}{dt^2} = P_m - P_e = P_a$`, r`in deg: $M = \dfrac{GH}{180 f}\ \text{MJ}\cdot\text{s/elec.deg}$`)),
  span(6, F('Critical Clearing Angle (Bolted 3-$\phi$)', r`$\cos\delta_c = \dfrac{P_m(\delta_{\max} - \delta_0) + P_{m3}\cos\delta_{\max} - P_{m2}\cos\delta_0}{P_{m3} - P_{m2}}$`, r`for $P_{m2}=0$: $\cos\delta_c = \cos\delta_{\max} + \frac{P_m}{P_{m3}}(\delta_{\max}-\delta_0)$`)),
)}
${SPLIT(G.swingCurve, [
  DEF('Equal Area Criterion (EAC)', r`For a single-machine infinite-bus (SMIB) system to stay transiently stable, the decelerating area $A_2$ must at least equal the accelerating area $A_1$: $\int_{\delta_0}^{\delta_c}(P_m - P_{e,\text{f}})\,d\delta \le \int_{\delta_c}^{\delta_{\max}}(P_{e,\text{post}} - P_m)\,d\delta$.`),
  PTS('Stability Takeaways', [
    r`<b>Higher $H$</b> (inertia) does <i>not</i> change $\delta_c$, but <b>increases</b> critical clearing time $t_c$.`,
    r`<b>Synchronizing power coeff.:</b> $P_s = dP_e/d\delta = P_{\max}\cos\delta_0$.`,
    r`<b>Natural oscillation freq.:</b> $\omega_n = \sqrt{\pi f P_s / H}\ \text{rad/s}$.`,
  ]),
].join(''), 52)}

${h3(7, 'HVDC Transmission (10 PYQs)')}
${C(r`<p><b>HVDC</b> is economical beyond the <b>break-even distance</b> ($\approx 500\text{–}800\text{ km}$ overhead, $\approx 30\text{–}50\text{ km}$ submarine cable) because it has no skin effect, no charging current, no Ferranti effect, and enables asynchronous grid interconnection.</p>`)}
${bento(
  span(6, F('Rectifier DC Output Voltage', r`$V_d = \dfrac{3\sqrt{2}}{\pi} V_{\text{LL}}\cos\alpha - \dfrac{3}{\pi}\omega L_c I_d$`, r`where $\alpha$ = firing angle, $L_c$ = commutating inductance`)),
  span(6, F('Inverter DC Voltage (Extinction Angle)', r`$V_d = \dfrac{3\sqrt{2}}{\pi} V_{\text{LL}}\cos\gamma - \dfrac{3}{\pi}\omega L_c I_d$`, r`$\gamma = 180^\circ - \alpha - \mu$ (typically $15^\circ\text{–}18^\circ$)`)),
)}
${VS(
  { title: 'Rectifier Control', items: [
    'Normal mode: <b>Constant Current (CC)</b> via $\\alpha$',
    'Typical firing angle: $\\alpha \\approx 15^\\circ\\text{–}20^\\circ$',
    'Requires lagging $Q$ ($\\approx 50\\text{–}60\\%$ of $P_d$)',
  ]},
  { title: 'Inverter Control', items: [
    'Normal mode: <b>Constant Extinction Angle (CEA)</b>',
    'Prevents commutation failure ($\\gamma > \\gamma_{\\min}$)',
    'Also absorbs lagging $Q$ in LCC-HVDC',
  ]},
)}

${h3(8, 'Switchgear, Protection & Circuit Breakers (10 PYQs)')}
${C(r`<p>A <b>circuit breaker (CB)</b> interrupts fault current at a natural current zero. Successful interruption requires the dielectric strength between contacts to rise faster than the <b>Transient Recovery Voltage (TRV)</b>. Fast, selective relays isolate only the faulted zone.</p>`)}
${SPLIT(G.trvCurve, [
  bento(
    span(12, F('Restriking Voltage (TRV)', r`$v_r(t) = V_m\bigl(1 - \cos(\omega_n t)\bigr),\qquad \omega_n = \dfrac{1}{\sqrt{LC}}$`, r`peak $= 2V_m$ at $t = \pi\sqrt{LC}$`)),
    span(12, F('Max & Average RRRV', r`$\text{RRRV}_{\max} = V_m \omega_n,\qquad \text{RRRV}_{\text{avg}} = \dfrac{2 V_m}{\pi \sqrt{LC}}$`, r`critical damping resistance: $R_c = \dfrac{1}{2}\sqrt{\dfrac{L}{C}}$`, 'trap')),
  ),
].join(''), 48)}
${MATRIX('Protective Relays & Primary Applications',
  ['Relay Type', 'Operating Principle', 'Protected Zone / Characteristic'],
  [
    ['<b>Impedance / Distance</b>', r`Measures $Z = V/I$`, r`Tx lines (circle centered at origin in $R\text{–}X$ plane)`],
    ['<b>Mho (Admittance)</b>', r`Voltage-restrained directional`, 'Long EHV lines (least affected by power swings)'],
    ['<b>Reactance</b>', r`Measures $X = Z\sin\theta$`, 'Short lines (unaffected by arc resistance)'],
    ['<b>Differential (Merz–Price)</b>', r`$|I_1 - I_2| > I_{\text{pickup}}$`, 'Generators, transformers, busbars'],
    ['<b>Buchholz</b>', 'Gas accumulation / oil surge', 'Oil-immersed transformers (internal faults only)'],
  ],
)}

${h3(9, 'Worked Examples (PYQ Archetypes)')}
${ex('Ex 1 · NR Jacobian Size (GATE EE 2026)', r`<p>A power system has $N$ buses, of which $P$ are generator (PV) buses and $Q$ are load (PQ) buses ($1 + P + Q = N$, no Q-limit violations). Find the Jacobian dimension.</p><p><b>Thought Process:</b> Each non-slack bus gives a $P$ equation ($N - 1 = P + Q$ rows); each PQ bus gives a $Q$ equation ($Q$ rows).</p>`, r`Total size = $(N - 1 + Q) \times (N - 1 + Q) = (P + 2Q) \times (P + 2Q) = (2N - P - 2) \times (2N - P - 2)$.`)}
${ex('Ex 2 · Symmetrical Fault via $Z_{\\text{bus}}$ (GATE EE 2025)', r`<p>Given $Z_{22} = j0.093\text{ pu}$ and fault impedance $Z_f = j0.007\text{ pu}$ at bus 2. Neglect pre-fault current ($V_2^{(0)} = 1.0\text{ pu}$). Find fault current $|I_f|$.</p><p><b>Shortcut:</b> For a bolted or impedance 3-$\phi$ fault at bus 2, only the diagonal entry $Z_{22}$ enters.</p>`, r`$I_f = \dfrac{1.0}{j(0.093 + 0.007)} = \dfrac{1.0}{j0.10} = -j10\text{ pu} \implies |I_f| = 10\text{ pu}$ (or $0.39\text{ pu}$ if $V_b$/base scaling applies).`)}
${ex('Ex 3 · Distribution Feeder Max Voltage Drop PF (GATE EE 2025)', r`<p>A distribution feeder has $R/X = 5$. At what load power factor does maximum voltage drop occur?</p><p><b>Formula:</b> $\Delta V = I(R\cos\phi + X\sin\phi)$ is maximized when $\tan\phi = X/R = 1/5 = 0.2$.</p>`, r`$\cos\phi = \dfrac{R}{\sqrt{R^2+X^2}} = \dfrac{5}{\sqrt{26}} = \mathbf{0.981}$ lagging.`)}
${ex('Ex 4 · Economic Load Dispatch (Linear IC)', r`<p>Two units have incremental costs: at $\lambda = 10{,}000\text{ Rs/MWh}$, $P_1=50, P_2=80\text{ MW}$; at $\lambda = 10{,}600$, $P_1=80, P_2=95\text{ MW}$. Find total demand when $\lambda = 11{,}200$ (linear IC).</p><p><b>Slope:</b> For $\Delta\lambda = 600$, $\Delta P_1 = 30\text{ MW}$ and $\Delta P_2 = 15\text{ MW}$ ($\Delta P_{\text{tot}} = 45\text{ MW}$).</p>`, r`At $\lambda = 11{,}200$ ($\Delta\lambda = +600$ more): $P_1 = 100\text{ MW}$ (capped!), $P_2 = 110\text{ MW}$ $\implies$ check unit rating limit first!`)}
${ex('Ex 5 · Per-Unit Base Change', r`<p>A generator has $X_{\text{pu,old}} = 0.20$ on $100\text{ MVA}, 11\text{ kV}$ base. Find $X_{\text{pu,new}}$ on $200\text{ MVA}, 22\text{ kV}$ base.</p><p><b>Plug into base change:</b> $X_{\text{new}} = 0.20 \times (11/22)^2 \times (200/100)$.</p>`, r`$X_{\text{pu,new}} = 0.20 \times 0.25 \times 2 = \mathbf{0.10\text{ pu}}$.`)}

${h3(10, 'Last-minute checklist')}
${box('check', 'Last-Minute Exam Checklist', PTS('Core Formulas & Traps', [
  r`<b>Per-unit:</b> Voltage ratio is <b>squared</b>; power ratio is linear. One common $S_b$ across the whole system.`,
  r`<b>Tx Lines:</b> $L$ uses $0.7788\,r$; $C$ uses actual $r$. Ferranti: $V_r = V_s/\cos(\beta l)$. Max drop at $\tan\phi = X/R$.`,
  r`<b>Load Flow:</b> NR Jacobian = $(2N - m - 2)\times(2N - m - 2)$. FDLF fails at high $R/X$. GS is linear, NR is quadratic.`,
  r`<b>Faults:</b> SLG = series ($3E_a/(Z_1+Z_2+Z_0+3Z_f)$); LL = parallel $Z_1, Z_2$ (no $Z_0$); DLG = parallel $Z_1, Z_2, Z_0$.`,
  r`<b>Stability:</b> Equal Area Criterion ($A_1 = A_2$). Higher $H$ raises $t_c$, not $\delta_c$.`,
  r`<b>CB / TRV:</b> Peak = $2V_m$, $\text{RRRV}_{\max} = V_m\omega_n$, critical $R_c = \frac{1}{2}\sqrt{L/C}$.`,
]))}
{{CTA}}
`
