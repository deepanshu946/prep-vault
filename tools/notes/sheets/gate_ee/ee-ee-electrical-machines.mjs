import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { F, C, T, bento, span, h3 } from '../../base.mjs';
import {
  DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, GALLERY, DIMCHK, fig,
} from '../../blocks.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const figs = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'figs/ee-ee-electrical-machines.json'), 'utf8')
);

const f = (html) => `<div class="figbox" style="margin:4px 0;text-align:center">${html}</div>`;
const ex = (title, prob, steps, tip = '') =>
  `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${prob}</div><ol class="ex-s">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>${tip ? `<div class="ex-t"><b>Shortcut / Trap:</b> ${tip}</div>` : ''}</div>`;

export const meta = {
  exam: 'gate_ee',
  examLabel: 'GATE EE',
  subject: 'ee',
  subjectLabel: 'Electrical Engineering',
  chapter: 'ee-electrical-machines',
  num: '03',
  chapterNum: '03',
  title: 'Electrical Machines',
  subtitle: 'Transformers · Induction Machines · Synchronous Machines',
  theme: 'saffron',
  refs: ['28 PYQs (2010–2026)', '19 MCQ · 9 NAT', 'Transformers 14 · Sync 9 · IM 5'],
  scope: 'Single- & three-phase transformers, autotransformers, vector groups, 3-φ induction motor power flow & torque-slip, cylindrical & salient-pole synchronous machines.',
  lede: 'Complete last-minute revision sheet covering single- and three-phase transformers, autotransformers, vector groups, three-phase induction motor power flow and torque-slip characteristics, and cylindrical/salient-pole synchronous machines.',
  toc: [
    ['01', 'Exam Pattern & Big-Picture Concept Map', 'p. 2'],
    ['02', 'Transformers: EMF, Equivalent Circuit & Scaling', 'p. 3'],
    ['03', 'Transformers: OC/SC Tests, Efficiency & VR', 'p. 4'],
    ['04', 'Autotransformers & Three-Phase Vector Groups', 'p. 5'],
    ['05', 'Induction Machines: Slip, Equiv. Circuit & Power Flow', 'p. 6'],
    ['06', 'Induction Machines: Torque-Slip & Starting', 'p. 7'],
    ['07', 'Synchronous Machines: EMF & Cylindrical Rotor', 'p. 8'],
    ['08', 'Synchronous Machines: Salient Pole & V-Curves', 'p. 9'],
    ['09', 'Worked Examples (6 PYQ Archetypes)', 'p. 10'],
    ['10', 'Last-Minute Checklist & Trap Reference', 'p. 12'],
  ],
};

export const html = `
{{HEADER}}

${h3('01', 'Exam Pattern & Big-Picture Concept Map')}

${PATTERN([
  ['Weightage', 'High (8–12 marks typical)'],
  ['Subtopics', 'Transformers (14 PYQs, 50%) · Synchronous (9 PYQs, 32%) · Induction (5 PYQs, 18%)'],
  ['Formats', '19 MCQ + 9 NAT (2010–2026)'],
])}

${MAP(
  'Electrical Machines Concept Map',
  f(figs.map),
  'Static transformers transfer power at constant frequency; rotating machines use slip s = 0 (synchronous) or s > 0 (induction motor) to produce continuous electromagnetic torque.'
)}

${T(
  'PYQ Weightage & High-Yield Traps (2010–2026)',
  ['Subtopic', 'PYQs', 'Core Equations to Cold-Recall', 'Favorite GATE Trap'],
  [
    ['Transformers', '14 (50%)', 'E = 4.44fNΦₘ, η_max at x = √(Pᵢ/P_cu), S_auto = S_2w·V_H/(V_H−V_L)', 'Vector group sign (ABC vs ACB) & V/f saturation'],
    ['Synchronous', '9 (32%)', 'P = (EV/X_s)sinδ, P_sal = (EV/X_d)sinδ + (V²/2)(1/X_q−1/X_d)sin2δ', 'Leading PF raises E_f above V; reluctance peaks at 45°'],
    ['Induction', '5 (18%)', 'P_g : P_cu,r : P_m = 1 : s : (1−s), s_m = R₂′/X₂′, T_max ∝ 1/X₂′', 'Subtract F&W after P_m = (1−s)P_g, not from P_g'],
  ]
)}

${DEF('Unified Reference Rule (Per-Unit & Phasors)',
  'In three-phase problems, always convert line quantities to <strong>per-phase star equivalents</strong> before applying KVL/phasor equations: $V_{ph} = V_L/\\sqrt{3}$, $I_{ph} = I_L$, and $Z_Y = Z_\\Delta / 3$. Convert back to line-to-line at the very end if requested.'
)}

${h3('02', 'Transformers: EMF Equation, Equivalent Circuit & Scaling')}

${C('A transformer transfers AC power inductively between windings without changing frequency. Core flux Φₘ is fixed solely by the applied voltage-to-frequency ratio (V₁/f). Keeping V₁/f constant keeps Bₘ constant and avoids core saturation.')}

${bento(
  span(6, F('RMS Induced EMF Equation', '$E = 4.44\\,f\\,N\\,\\Phi_m = 4.44\\,f\\,N\\,B_m\\,A_c$')),
  span(6, F('Turns &amp; Impedance Transformation', '$a = \\frac{N_1}{N_2} = \\frac{E_1}{E_2} = \\frac{I_2}{I_1},\\quad Z_2\' = a^2 Z_2$')),
  span(6, F('Hysteresis &amp; Eddy-Current Losses', '$P_h = k_h f B_m^{x},\\quad P_e = k_e f^2 B_m^2$')),
  span(6, F('Coupled-Coil Mutual Inductance', '$M = k\\sqrt{L_1 L_2},\\quad L_{\\text{ser}} = L_1 + L_2 \\pm 2M$')),
)}

${GALLERY(
  'Exact Equivalent Circuit (Referred to Primary)',
  fig(figs.xfmr_equiv, 'Shunt branch (Rc ∥ jXm) models core loss & magnetizing current; series branch models winding resistance & leakage reactance. Approximate circuit moves shunt branch to input terminals.')
)}

${STEPS('Voltage & Frequency Scaling Rules (e.g., 50 Hz India → 60 Hz USA)', [
  'Compute flux ratio: $\\Phi_{m2}/\\Phi_{m1} = (V_2/f_2)/(V_1/f_1)$. If $\\Phi_{m2} \\le \\Phi_{m1}$, the core does <em>not</em> saturate.',
  'Rated current $I_{\\text{rated}}$ is limited by winding copper heating ($I^2 R$), so $I_{\\text{rated}}$ stays constant.',
  'New kVA rating scales directly with voltage: $S_2 = S_1 \\times (V_2/V_1)$ (assuming same current rating).',
  'Hysteresis loss scales as $P_h \\propto f B_m^x$ ($x \\approx 1.6$–$2$); eddy-current loss scales as $P_e \\propto f^2 B_m^2 \\propto V^2$.',
])}

${DIMCHK('Core Loss Separation Check', [
  'At constant $V/f$, $P_h \\propto f$ and $P_e \\propto f^2$.',
  'Plot $P_i / f$ vs $f$ from two no-load tests at the same $V/f$: intercept = $k_h$, slope = $k_e$.',
])}

${h3('03', 'Transformers: OC/SC Tests, Efficiency & Voltage Regulation')}

${C('Open-circuit (OC) and short-circuit (SC) tests determine all equivalent-circuit parameters without loading the transformer. OC is performed on the LV side (rated V, low I); SC is performed on the HV side (low V, rated I) for convenient meter ranges.')}

${f(figs.oc_sc_flow)}

${bento(
  span(6, F('Efficiency at Load Fraction x', '$\\eta(x) = \\frac{x S \\cos\\phi}{x S \\cos\\phi + P_i + x^2 P_{cu,fl}}$')),
  span(6, F('Maximum Efficiency Condition', '$x_{\\max} = \\sqrt{\\frac{P_i}{P_{cu,fl}}},\\quad P_{cu} = P_i$')),
  span(6, F('Approx. Voltage Regulation (lag/lead)', '$\\text{VR} = \\frac{I_2(R_{eq2}\\cos\\phi \\pm X_{eq2}\\sin\\phi)}{E_2}$')),
  span(6, F('Per-Unit Voltage Regulation', '$\\text{VR}_{pu} = r_{pu}\\cos\\phi \\pm x_{pu}\\sin\\phi$')),
)}

${GALLERY(
  'Transformer Efficiency vs Load Fraction',
  fig(figs.xfmr_eff, 'Peak efficiency always occurs at x_max = √(P_i / P_cu,fl), independent of power factor; higher PF raises the peak value. All-day efficiency runs core loss P_i for all 24 hours.')
)}

${VS(
  {
    title: 'Lagging Power Factor (+ sign)',
    items: [
      'Secondary terminal voltage $V_2 < E_2$ (positive VR).',
      'Maximum VR occurs at $\\tan\\phi = X_{eq}/R_{eq}$ (load PF = $\\cos\\theta_{sc}$).',
      'Worst-case VR magnitude equals $z_{pu} = \\sqrt{r_{pu}^2 + x_{pu}^2}$.',
    ],
  },
  {
    title: 'Leading Power Factor (− sign)',
    items: [
      'Can give $V_2 > E_2$ (negative VR, voltage rise at load).',
      'Zero VR occurs when $\\tan\\phi = R_{eq}/X_{eq}$ (i.e., $r_{pu}\\cos\\phi = x_{pu}\\sin\\phi$).',
      'In VR formula, use <strong>+</strong> for lag and <strong>−</strong> for lead.',
    ],
  }
)}

${h3('04', 'Autotransformers & Three-Phase Vector Groups')}

${C('An autotransformer shares part of a single continuous winding between primary and secondary, transferring power both <strong>conductively</strong> and <strong>inductively</strong>. This dramatically raises the kVA rating and reduces copper weight compared with a two-winding unit of the same core.')}

${bento(
  span(6, F('Autotransformer kVA Rating', '$S_{\\text{auto}} = S_{2w}\\left(\\frac{V_H}{V_H - V_L}\\right)$')),
  span(6, F('Conductive vs Inductive Power', '$P_{\\text{ind}} = \\left(1 - \\frac{V_L}{V_H}\\right)S_{\\text{auto}},\\; P_{\\text{cond}} = \\frac{V_L}{V_H}S_{\\text{auto}}$')),
  span(6, F('Copper Saving vs Two-Winding', '$\\frac{W_{\\text{auto}}}{W_{2w}} = 1 - \\frac{V_L}{V_H}$')),
  span(6, F('Vector Group Clock Angle', '$\\theta_{\\text{LV lags HV}} = 30^\\circ \\times \\text{clock}$')),
)}

${DERIVE('Two-Winding → Autotransformer Reconnection', [
  ['$I_1 = S_{2w}/V_1,\\; I_2 = S_{2w}/V_2$', 'Find rated currents of the original two-winding unit.'],
  ['$V_H = V_1 + V_2$', 'Connect windings in series-aiding (additive polarity).'],
  ['$I_H = I_{se}$', 'Max HV current equals the series-winding current rating.'],
  ['$S_{\\text{auto}} = V_H \\cdot I_H$', 'Always verify additive vs subtractive polarity!'],
])}

${T(
  'Three-Phase Vector Groups & Parallel Operation',
  ['Clock #', 'Phase Shift (LV wrt HV)', 'Common Groups', 'Parallel Operation Rule'],
  [
    ['0', '0° (in phase)', 'Yy0, Dd0, Dz0', 'Same clock group (0 with 0; 6 with 6)'],
    ['1', '−30° (LV lags HV 30°)', 'Yd1, Dy1, Yz1', 'Group 1 & 11 can parallel by reversing'],
    ['6', '180° (anti-phase)', 'Yy6, Dd6', 'Two phases + checking phase sequence'],
    ['11', '+30° (LV leads HV 30°)', 'Yd11, Dy11, Yz11', 'Match V ratio, X/R, polarity, frequency'],
  ]
)}

${PTS('Three-Phase Transformer Key Notes', [
  '<strong>Clock Convention (ABC sequence):</strong> Draw HV line phasor $V_{AB}$ at 12 o\'clock (90°). The LV phasor $V_{ab}$ acts as the hour hand; its clockwise angle from $V_{AB}$ divided by 30° gives the clock number.',
  '<strong>Third-Harmonic Currents:</strong> Y-Y banks without a delta tertiary trap 3rd-harmonic magnetizing currents, causing oscillating neutral voltages. Adding a Δ tertiary circulates 3rd harmonics safely.',
  '<strong>Parallel Load Sharing:</strong> For equal turns ratio, transformers share load inversely as their per-unit impedance: $S_A / S_B = Z_B / Z_A$ (common kVA base).',
])}

${h3('05', 'Induction Machines: Slip, Equivalent Circuit & Power Flow')}

${C('A three-phase induction motor (IM) produces a rotating magnetic field (RMF) at synchronous speed $N_s$. Because torque requires relative motion between the RMF and rotor bars, the rotor always runs at $N_r < N_s$ in motoring mode with positive slip $s$.')}

${bento(
  span(6, F('Synchronous Speed &amp; Slip', '$N_s = \\frac{120f}{P},\\quad s = \\frac{N_s - N_r}{N_s}$')),
  span(6, F('Rotor Frequency &amp; Reactance', '$f_r = s f,\\quad E_{2s} = s E_2,\\quad X_{2s} = s X_2$')),
  span(6, F('Air-Gap Power Ratio (KEY)', '$P_g : P_{cu,r} : P_m = 1 : s : (1 - s)$')),
  span(6, F('Developed Electromagnetic Torque', '$T = \\frac{P_g}{\\omega_s} = \\frac{P_m}{\\omega_r},\\quad \\omega_s = \\frac{2\\pi N_s}{60}$')),
)}

${GALLERY(
  'Per-Phase Induction Motor Equivalent Circuit (Referred to Stator)',
  fig(figs.im_equiv, 'Effective rotor resistance R₂′/s splits into rotor copper loss R₂′ and mechanical power R₂′(1−s)/s. Power flow: P_in − P_stator = P_g → P_cu,r = sP_g → P_m = (1−s)P_g → P_out = P_m − P_fw.')
)}

${STEPS('Calculating IM Efficiency from Input Power & Losses', [
  'Find synchronous speed $N_s = 120f/P$ and slip $s = (N_s - N_r)/N_s$.',
  'Air-gap power: $P_g = P_{\\text{in}} - P_{\\text{stator}}$ (where $P_{\\text{stator}}$ includes stator Cu + core loss).',
  'Developed mechanical power: $P_m = (1 - s) P_g$. (Rotor Cu loss is $P_{cu,r} = s P_g$.)',
  'Shaft output power: $P_{\\text{out}} = P_m - P_{fw}$. Finally, $\\eta = P_{\\text{out}} / P_{\\text{in}}$.',
])}

${h3('06', 'Induction Machines: Torque-Slip, Starting & Speed Control')}

${C('Using the approximate equivalent circuit (or Thevenin equivalent seen from rotor), electromagnetic torque is a clean function of slip $s$. Adding rotor resistance shifts the peak torque to a higher slip without changing the peak magnitude $T_{\\max}$.')}

${GALLERY(
  'Induction Motor Torque-Slip Characteristic',
  fig(figs.im_ts, 'Generating (s < 0), motoring (0 < s < 1), and plugging/braking (s > 1) regions. Maximum torque T_max occurs at s_m = R₂′/X₂′. For s ≪ s_m, T ∝ s/R₂′ (linear).')
)}

${bento(
  span(6, F('Torque vs Max Torque Ratio', '$\\frac{T}{T_{\\max}} = \\frac{2}{s/s_m + s_m/s}$')),
  span(6, F('Slip at Max Torque &amp; T_max', '$s_m = \\frac{R_2\'}{X_2\'},\\quad T_{\\max} \\propto \\frac{V_1^2}{2\\omega_s X_2\'}$')),
  span(6, F('Starting-to-Full-Load Torque', '$\\frac{T_{st}}{T_{fl}} = \\left(\\frac{I_{st}}{I_{fl}}\\right)^2 s_{fl}$')),
  span(6, F('Auto-Transformer Starting', '$\\frac{T_{st,\\text{auto}}}{T_{st,\\text{DOL}}} = x^2,\\quad \\frac{I_{\\text{line}}}{I_{\\text{DOL}}} = x^2$')),
)}

${VS(
  {
    title: 'Star-Delta Starter (x = 1/√3)',
    items: [
      'Phase voltage reduced to $V_L/\\sqrt{3}$; line current reduced to <b>1/3</b> of DOL.',
      'Starting torque reduced to <b>1/3</b> of DOL.',
      'Only works for motors designed to run in $\\Delta$.',
    ],
  },
  {
    title: 'V/f Speed Control (Below Base Speed)',
    items: [
      'Maintain $V/f = \\text{const}$ to keep air-gap flux $\\Phi_m$ constant.',
      'Constant maximum torque capability down to low speeds.',
      'Above base speed: hold $V = V_{\\text{rated}}$, raise $f$ (field weakening).',
    ],
  }
)}

${h3('07', 'Synchronous Machines: EMF, Alternators & Cylindrical Rotor')}

${C('A synchronous machine operates strictly at synchronous speed $N_s = 120f/P$. For a motor-generator (M-G) frequency changer coupling $f_1$ and $f_2$ grids, both machines share the same mechanical shaft speed: $120f_1/P_1 = 120f_2/P_2 \\implies P_1/P_2 = f_1/f_2$.')}

${bento(
  span(6, F('EMF with Winding Factors', '$E_{ph} = 4.44\\,k_p\\,k_d\\,f\\,N_{ph}\\,\\Phi_m$')),
  span(6, F('Pitch &amp; Distribution Factors', '$k_p = \\cos\\frac{\\alpha}{2},\\quad k_d = \\frac{\\sin(m\\gamma/2)}{m\\sin(\\gamma/2)}$')),
  span(6, F('Internal EMF (Motor, per-phase)', '$\\vec{E}_f = \\vec{V}_t - \\vec{I}_a(R_a + jX_s)$')),
  span(6, F('Cylindrical-Rotor Real Power', '$P = \\frac{E_f V_t}{X_s}\\sin\\delta$')),
)}

${DIMCHK('Sign Convention & Excitation Sanity Check', [
  'Synchronous <strong>generator</strong>: $E_f = V_t + I_a Z_s$ ($E_f$ leads $V_t$ by $\\delta$).',
  'Synchronous <strong>motor</strong>: $E_f = V_t - I_a Z_s$ ($E_f$ lags $V_t$ by $\\delta$). At leading PF, often $|E_f| > |V_t|$.',
])}

${PTS('High-Yield Synchronous Machine Applications', [
  '<strong>Frequency Changer (M-G Set):</strong> Since both machines share the same shaft, $P_1/f_1 = P_2/f_2$ with even integers $P_1, P_2 \\ge 2$. Example: 50 Hz → 16.67 Hz needs $P_1 : P_2 = 3 : 1$, so $P_1 = 6, P_2 = 2$.',
  '<strong>Synchronous Condenser:</strong> Over-excited synchronous motor at no load ($\\delta \\approx 0$) draws purely leading current and supplies reactive power $Q = 3 V_{ph}(E_{f,ph} - V_{ph})/X_s$.',
  '<strong>Power Between Two Machines:</strong> Alternator $E_1\\angle\\delta_1$ feeding motor $E_2\\angle\\delta_2$ through $X_T = X_1 + X_{\\text{line}} + X_2$ gives $P = (E_1 E_2 / X_T)\\sin(\\delta_1 - \\delta_2)$.',
])}

${h3('08', 'Synchronous Machines: Salient Pole, V-Curves & Parallel Ops')}

${C('Salient-pole machines have a non-uniform air gap ($X_d > X_q$). This creates an extra <strong>reluctance torque</strong> term proportional to $\\sin 2\\delta$ even when field excitation $E_f = 0$. The total power peaks at $\\delta_{\\max} < 90^\\circ$.')}

${bento(
  span(8, F('Salient-Pole Power-Angle Equation', '$P = \\frac{E_f V_t}{X_d}\\sin\\delta + \\frac{V_t^2}{2}\\left(\\frac{1}{X_q} - \\frac{1}{X_d}\\right)\\sin 2\\delta$')),
  span(4, F('Reluctance Peak Angle', '$\\delta_{\\text{rel,max}} = 45^\\circ$')),
  span(6, F('Synchronizing Power Coeff.', '$P_{\\text{syn}} = \\frac{dP}{d\\delta} = \\frac{E_f V_t}{X_s}\\cos\\delta$')),
  span(6, F('Voltage Regulation (Alt.)', '$\\text{VR} = \\frac{|E_f| - |V_t|}{|V_t|} \\times 100\\%$')),
)}

${GALLERY(
  'Salient-Pole Power-Angle Curve & Synchronous Motor V-Curves',
  fig(figs.sync_power, 'Reluctance power (k·sin2δ) peaks at δ = 45°; total salient-pole power peaks below 90°.'),
  fig(figs.sync_vee, 'Under-excited motors lag; over-excited motors lead. Inverted V-curves peak at UPF.')
)}

${h3('09', 'Worked Examples (6 PYQ Archetypes)')}

${ex(
  '1 · Autotransformer kVA Rating (GATE EE 2026-Q18)',
  'A 15 kVA, 1100 V / 220 V single-phase two-winding transformer is reconnected as a 1.32 kV / 1.1 kV autotransformer. Find its kVA rating.',
  [
    'Rated currents: $I_1 = 15000/1100 = 13.64\\text{ A}$, $I_2 = 15000/220 = 68.18\\text{ A}$.',
    'Connect the 220 V winding in series-aiding with 1100 V to get HV = $1320\\text{ V}$.',
    'HV current equals series-winding rating: $I_H = I_2 = 68.18\\text{ A}$.',
    'Rating: $S_{\\text{auto}} = 1.32 \\times 68.18 = \\mathbf{90\\text{ kVA}}$.',
  ],
  '$S_{\\text{auto}} = S_{2w} \\cdot V_H / (V_H - V_L) = 15 \\times 1.32 / 0.22 = 90\\text{ kVA}$.'
)}

${ex(
  '2 · Transformer Voltage Regulation (GATE EE 2019-Q23)',
  'A 5 kVA, 50 V / 100 V single-phase transformer has a secondary terminal voltage of 95 V when loaded. Find its percentage voltage regulation.',
  [
    'No-load secondary voltage: $V_{2,nl} = E_2 = 100\\text{ V}$; loaded: $V_{2,fl} = 95\\text{ V}$.',
    '$\\text{VR} = \\frac{100 - 95}{100} \\times 100\\% = \\mathbf{5\\%}$.',
  ],
  'GATE standard defines VR with respect to no-load voltage $E_2$ unless stated otherwise.'
)}

${ex(
  '3 · Induction Motor Efficiency from Power Flow (GATE EE 2021-Q28)',
  'A 500 V, 50 Hz, 6-pole, 3-φ IM runs at 975 rpm with 40 kW input. Stator losses = 1 kW, friction &amp; windage = 2.025 kW. Find efficiency (%).',
  [
    '$N_s = 120 \\times 50 / 6 = 1000\\text{ rpm}$; slip $s = (1000 - 975)/1000 = 0.025$.',
    'Air-gap power: $P_g = 40 - 1 = 39\\text{ kW}$.',
    'Mechanical power: $P_m = (1 - 0.025) \\times 39 = 38.025\\text{ kW}$.',
    'Shaft output: $P_{\\text{out}} = 38.025 - 2.025 = 36\\text{ kW} \\implies \\eta = 36/40 = \\mathbf{90\\%}$.',
  ],
  'Never subtract friction & windage from $P_g$ before multiplying by $(1-s)$.'
)}

${ex(
  '4 · Synchronous Motor Internal Voltage at Leading PF (GATE EE 2019-Q24)',
  'A 220 V (line), 3-φ, Y-connected synchronous motor has $Z_s = 0.25 + j2.5\\,\\Omega$/ph and draws 10 A at 0.8 pf leading. Find line-to-line $|E_f|$.',
  [
    '$V_t = 220/\\sqrt{3} = 127.02\\angle 0^\\circ\\text{ V}$; $I_a = 10\\angle +36.87^\\circ = 8 + j6\\text{ A}$.',
    '$I_a Z_s = (8 + j6)(0.25 + j2.5) = -13 + j21.5\\text{ V}$.',
    '$E_{f,ph} = V_t - I_a Z_s = 140.02 - j21.5 \\implies |E_{f,ph}| = 141.66\\text{ V}$.',
    'Line-to-line: $|E_{fL}| = \\sqrt{3} \\times 141.66 = \\mathbf{245.36\\text{ V}}$.',
  ],
  'Leading PF gives $|E_{fL}| > V_L$ (245.36 V > 220 V).'
)}

${ex(
  '5 · Cylindrical-Rotor Synchronous Motor Power (GATE EE 2017s1-Q27)',
  'A 3-φ, 50 Hz, Y-connected cylindrical-rotor motor runs from a 6.6 kV grid at UPF with $X_s = 30\\,\\Omega$/ph and load angle $\\delta = 30^\\circ$. Find power delivered (kW).',
  [
    'At UPF, $I_a$ is in phase with $V_t$, so $E_f \\cos\\delta = V_t$.',
    '$P = 3\\frac{E_f V_t}{X_s}\\sin\\delta = \\frac{V_L^2}{X_s}\\tan\\delta = \\frac{6600^2}{30}\\tan 30^\\circ = \\mathbf{838.31\\text{ kW}}$.',
  ],
  'UPF shortcut: $P = (V_L^2 / X_s)\\tan\\delta$.'
)}

${ex(
  '6 · Power Transfer Between Two Synchronous Machines (GATE EE 2021-Q30)',
  'An alternator ($E_1 = 1\\angle\\delta_1$ pu, $X_1 = 0.4$ pu) feeds a synchronous motor ($E_2 = 0.85\\angle\\delta_2$ pu, $X_2 = 0.35$ pu) via a line ($X_L = 0.1$ pu). Find $\\delta_1 - \\delta_2$ if $P = 0.866$ pu.',
  [
    'Total series reactance: $X_T = 0.4 + 0.1 + 0.35 = 0.85\\text{ pu}$.',
    '$P = \\frac{1 \\times 0.85}{0.85}\\sin(\\delta_1 - \\delta_2) = 0.866 \\implies \\delta_1 - \\delta_2 = \\mathbf{60^\\circ}$.',
  ],
  'Always sum ALL series reactances (alternator + line + motor) into $X_T$.'
)}

${h3('10', 'Last-Minute Exam Checklist & Trap Reference')}

<div class="check">
${PTS('10-Point Pre-Exam Sanity Check', [
  '<strong>Units &amp; connection:</strong> Convert Δ ↔ Y and line ↔ phase before plugging into per-phase formulas.',
  '<strong>Transformer OC/SC:</strong> OC test is on LV side ($P_i$); SC test is on HV side ($P_{cu,fl}$).',
  '<strong>Efficiency peak:</strong> $\\eta_{\\max}$ occurs at $x = \\sqrt{P_i/P_{cu,fl}}$ ($P_{cu} = P_i$), independent of PF.',
  '<strong>V/f scaling:</strong> If $V_2/f_2 > V_1/f_1$, flux rises and core may saturate; $P_e \\propto V^2$.',
  '<strong>Vector groups:</strong> HV $V_{AB}$ at 12 o\'clock; LV $V_{ab}$ clockwise angle / 30° = clock number.',
  '<strong>IM power stages:</strong> $P_g : P_{cu,r} : P_m = 1 : s : (1 - s)$; subtract $P_{fw}$ only from $P_m$.',
  '<strong>Torque-slip:</strong> Adding rotor resistance shifts $s_m = R_2\'/X_2\'$ higher; $T_{\\max}$ stays unchanged.',
  '<strong>Sync motor vs gen:</strong> Motor uses $E_f = V_t - I_a Z_s$; generator uses $E_f = V_t + I_a Z_s$.',
  '<strong>Salient pole:</strong> Reluctance torque $\\propto \\sin 2\\delta$ peaks at $\\delta = 45^\\circ$; total peaks at $\\delta < 90^\\circ$.',
  '<strong>V-curves:</strong> Over-excited synchronous motor = leading PF (synchronous condenser).',
])}
</div>

{{CTA}}
`;
