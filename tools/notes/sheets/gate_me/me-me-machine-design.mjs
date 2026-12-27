import { bento, span, F, C, T, box } from '../../base.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`
import { DEF, VS, PTS, MAP, PATTERN } from '../../blocks.mjs'
import {
  conceptMap,
  failureEnvelopes,
  snCurve,
  fatigueLines,
  filletWeld,
  clutchCompare,
  bearingLife,
} from './figs/me-me-machine-design.mjs'

export const meta = {
  lede: 'Complete GATE ME reference for Machine Design: static failure theories, fatigue & S-N curves, bolted/riveted/welded joints, spur gears, bearings, and brakes & clutches.',
  refs: [
    'V. B. Bhandari — Design of Machine Elements',
    'R. G. Budynas & J. K. Nisbett — Shigley\'s Mechanical Engineering Design',
  ],
  scope: 'Design for Static Loading · Fatigue Strength · Bolted, Riveted & Welded Joints · Design of Spur Gears · Design of Bearings · Design of Brakes & Clutches',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['Total PYQs (2010–2026)', '62 (35 MCQ · 25 NAT · 2 MSQ)'],
  ['Highest Weightage', 'Joints (18) · Static Loading (17)'],
  ['Formula-Heavy Core', 'Failure theories · Goodman · Lewis · L₁₀'],
  ['Common Traps', 'Throat 0.707h vs h · Ball p=3 vs Roller p=10/3'],
])}
${MAP('Machine Design Concept Map', conceptMap, 'Six GATE ME syllabus subtopics weighted by 2010–2026 PYQ count.')}

<h3 data-sec="Design for Static Loading (17 PYQs)">1. Design for Static Loading (17 PYQs)</h3>
${C('Compare the <strong>equivalent stress</strong> from combined loading against the allowable stress $S_y / N$ (ductile) or $S_{ut} / N$ (brittle). In 2D plane stress ($\\sigma_3 = 0$), Tresca is the most conservative ductile theory and Rankine is standard for brittle materials.')}
${bento(
  span(6, F('Rankine (Max Principal Stress)', '$\\max(|\\sigma_1|, |\\sigma_2|) \\le \\dfrac{S_{ut}}{N}$', 'Brittle materials; square envelope')),
  span(6, F('Tresca (Max Shear Stress)', '$\\max(|\\sigma_1-\\sigma_2|, |\\sigma_1|, |\\sigma_2|) \\le \\dfrac{S_y}{N}$', 'Ductile, most conservative; $S_{sy} = 0.5 S_y$')),
  span(6, F('von Mises (Distortion Energy)', '$\\sqrt{\\sigma_1^2 - \\sigma_1\\sigma_2 + \\sigma_2^2} \\le \\dfrac{S_y}{N}$', 'Best ductile match; $S_{sy} = 0.577 S_y$')),
  span(6, F('2D Principal Stresses', '$\\sigma_{1,2} = \\dfrac{\\sigma_x+\\sigma_y}{2} \\pm \\sqrt{\\left(\\dfrac{\\sigma_x-\\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}$', 'Combined bending + torsion input'))
)}
${MAP('2D Principal Stress Failure Envelopes', failureEnvelopes, 'Tresca hexagon lies inside the von Mises ellipse, so Tresca always predicts yielding first (more conservative).')}
${VS(
  { title: 'Ductile Materials (e.g. Mild Steel)', items: ['Failure = yielding ($S_y$)', 'Use Tresca (conservative) or von Mises (accurate)', 'Pure shear: $\\tau_{\\max} = S_y/2$ (Tresca) or $0.577 S_y$ (von Mises)'] },
  { title: 'Brittle Materials (e.g. Cast Iron)', items: ['Failure = fracture ($S_{ut}, S_{uc}$)', 'Use Rankine or Coulomb-Mohr theory', 'Much stronger in compression than tension'] }
)}
${trap('In 2D with opposite signs ($\\sigma_1 > 0, \\sigma_2 < 0$), $\\tau_{\\max} = (\\sigma_1 - \\sigma_2)/2$. Do not forget the negative sign of $\\sigma_2$.')}

<h3 data-sec="Fatigue Strength (9 PYQs)">2. Fatigue Strength (9 PYQs)</h3>
${C('Most machine failures occur below the yield strength under <strong>cyclic (fluctuating) stress</strong>. Steel exhibits a distinct <strong>endurance limit</strong> $S_e$ at $N = 10^6$ cycles (knee of S-N curve), whereas non-ferrous metals (like Al) have no endurance limit.')}
${bento(
  span(6, F('Mean & Alternating Stress', '$\\sigma_m = \\dfrac{\\sigma_{\\max}+\\sigma_{\\min}}{2}, \\quad \\sigma_a = \\dfrac{\\sigma_{\\max}-\\sigma_{\\min}}{2}$', 'Completely reversed: $\\sigma_m = 0$')),
  span(6, F('Soderberg Line (Most Safe)', '$\\dfrac{\\sigma_m}{S_y} + \\dfrac{\\sigma_a}{S_e} = \\dfrac{1}{N}$', 'Uses $S_y$ — prevents yielding automatically')),
  span(6, F('Goodman Line', '$\\dfrac{\\sigma_m}{S_{ut}} + \\dfrac{\\sigma_a}{S_e} = \\dfrac{1}{N}$', 'Most widely used in GATE problems')),
  span(6, F('Gerber Parabola', '$\\dfrac{\\sigma_a}{S_e} + \\left(\\dfrac{\\sigma_m}{S_{ut}}\\right)^2 = 1$', 'Least conservative; fits ductile test data')),
  span(12, F('Fatigue Stress Concentration Factor', '$K_f = 1 + q(K_t - 1), \\qquad K_t = \\text{theoretical SCF}, \\quad q = \\text{notch sensitivity } (0 \\le q \\le 1)$', 'Apply $K_f$ to $\\sigma_a$ (always) and optionally to $\\sigma_m$ for brittle materials.'))
)}
${MAP('S-N Curve: Steel vs Non-Ferrous', snCurve, 'High-cycle fatigue regime spans $10^3$ to $10^6$ cycles; below $10^3$ is low-cycle fatigue.')}
${MAP('Fluctuating Stress Design Lines', fatigueLines, 'Conservatism order: Soderberg (most conservative) → Goodman → Gerber (least conservative). Check Langer yield line with Goodman.')}
${key('For completely reversed stress ($\\sigma_m = 0$), Soderberg, Goodman, and Gerber all collapse to $\\sigma_a = S_e / N$.')}

<h3 data-sec="Bolted, Riveted & Welded Joints (18 PYQs)">3. Bolted, Riveted & Welded Joints (18 PYQs)</h3>
${C('Highest-weightage unit in GATE ME. For <strong>welded joints</strong>, the critical failure plane is always the <strong>throat</strong> at $45^\\circ$ with thickness $t = 0.707 h$. For <strong>riveted/bolted joints</strong> under eccentric shear, superpose primary direct shear and secondary torsional shear.')}
${bento(
  span(6, F('Fillet Weld Strength (Parallel/Transverse)', '$P = \\tau_{\\text{all}} \\cdot (0.707 h \\cdot l)$', '$h$ = leg size, $l$ = total weld length')),
  span(6, F('Riveted Joint Efficiency', '$\\eta = \\dfrac{\\min(P_t, P_s, P_c)}{P_{\\text{solid}}}$', '$P_t$: tearing, $P_s$: shearing, $P_c$: crushing')),
  span(6, F('Eccentric Shear (Direct + Torsional)', '$F_1 = \\dfrac{P}{n}, \\qquad F_2 = \\dfrac{P e r_i}{\\sum r_j^2}$', 'Resultant $F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\theta}$')),
  span(6, F('Bolted Joint Stiffness Constant', '$F_b = F_i + C P, \\qquad C = \\dfrac{k_b}{k_b + k_m}$', '$k_b$ = bolt stiffness, $k_m$ = member stiffness'))
)}
${MAP('Fillet Weld Throat Cross-Section', filletWeld, 'For equal-leg fillet welds, throat thickness $t = h \\cos 45^\\circ = 0.707 h$. Always use throat area, never leg area.')}
${DEF('Solid-State Joining (MSQ Favorite)', 'Joining operations with <strong>no melting</strong> of parent surfaces include friction welding, brazing, soldering, diffusion bonding, and explosive welding.')}

<h3 data-sec="Design of Spur Gears (9 PYQs)">4. Design of Spur Gears (9 PYQs)</h3>
${C('Spur gears transmit power between parallel shafts with involute tooth profiles. Key checks are <strong>no interference</strong> (minimum teeth on pinion), <strong>beam strength</strong> (Lewis equation), and <strong>wear strength</strong> (Buckingham).')}
${bento(
  span(6, F('Basic Gear Geometry', '$d = m Z, \\qquad a = \\dfrac{d_1 + d_2}{2} = \\dfrac{m(Z_1 + Z_2)}{2}$', 'Module $m = 1 / P_d$ (diametral pitch)')),
  span(6, F('Minimum Teeth (No Interference)', '$Z_{p,\\min} = \\dfrac{2 a_w}{\\sqrt{1 + G(G + 2)\\sin^2\\phi} - 1}$', '$G = Z_g/Z_p$, $a_w = a/m$ (=1 full depth)')),
  span(6, F('Lewis Bending Equation', '$F_b = \\sigma_b \\cdot b \\cdot m \\cdot Y$', '$Y = \\pi y$ (Lewis form factor); $b$ = face width')),
  span(6, F('Torque & Tangential Force', '$F_t = \\dfrac{2T}{d}, \\qquad F_r = F_t \\tan\\phi$', 'Pinion is weaker when same material is used'))
)}
${box('key', 'Special Case: Rack & Pinion', 'For a rack ($G \\to \\infty$), $Z_{p,\\min} = \\dfrac{2 a_w}{\\sin^2\\phi}$. With full-depth teeth ($a_w = 1$): $Z_{p,\\min} = 18$ for $\\phi = 20^\\circ$ and $32$ for $\\phi = 14.5^\\circ$.')}

<h3 data-sec="Design of Bearings (5 PYQs)">5. Design of Bearings (5 PYQs)</h3>
${C('<strong>Rolling contact bearings</strong> are sized by fatigue life $L_{10}$ (90% survival). <strong>Helical gears</strong> generate axial thrust, so cylindrical roller bearings (radial only) <em>cannot</em> support them — use tapered roller or angular contact ball bearings.')}
${bento(
  span(6, F('Bearing Life Equation', '$L_{10} = \\left(\\dfrac{C}{P}\\right)^p \\text{ (million rev)}$', '$p = 3$ for ball · $p = 10/3$ for roller')),
  span(6, F('Equivalent Dynamic Load', '$P = X V F_r + Y F_a$', '$V = 1$ inner race rotating, $1.2$ outer')),
  span(6, F('Life in Hours', '$L_{10h} = \\dfrac{10^6}{60 N} L_{10}$', '$N$ = shaft speed in rpm')),
  span(6, F('Sommerfeld Number (Journal)', '$S = \\left(\\dfrac{r}{c}\\right)^2 \\dfrac{\\mu n_s}{p}$', 'Dimensionless; governs film thickness'))
)}
${MAP('Bearing Life vs Load Ratio C/P', bearingLife, 'Roller bearings ($p=10/3$) have steeper life growth than ball bearings ($p=3$). Doubling load $P$ cuts ball bearing life to $1/8$.')}

<h3 data-sec="Design of Brakes & Clutches (4 PYQs)">6. Design of Brakes & Clutches (4 PYQs)</h3>
${C('Friction clutches use <strong>uniform pressure</strong> theory when new (higher torque capacity) and <strong>uniform wear</strong> theory once run-in (conservative, standard design basis). Both give torque $T = n \\mu W R_m$.')}
${bento(
  span(6, F('Uniform Pressure (New Clutch)', '$R_m = \\dfrac{2}{3} \\left(\\dfrac{r_o^3 - r_i^3}{r_o^2 - r_i^2}\\right)$', '$p = \\text{const}$; gives slightly higher $T$')),
  span(6, F('Uniform Wear (Old/Design)', '$R_m = \\dfrac{r_o + r_i}{2}$', '$p \\cdot r = \\text{const}$; conservative & standard')),
  span(6, F('Band Brake Tension Ratio', '$\\dfrac{T_1}{T_2} = e^{\\mu \\theta}$', '$\\theta$ in radians; $T = (T_1 - T_2) R$')),
  span(6, F('Multi-Plate Clutch Pairs', '$n = n_1 + n_2 - 1$', '$n_1$ driving, $n_2$ driven plates'))
)}
${MAP('Contact Pressure Distribution in Friction Discs', clutchCompare, 'Under uniform wear, pressure peaks at the inner radius $r_i$, shifting the mean friction radius inward.')}

<h3 data-sec="Worked examples">Worked examples (GATE PYQ archetypes)</h3>
${ex(
  '1. Parallel Fillet Weld (GATE ME 2026 style)',
  'Two parallel fillet welds of length $l = 100\\text{ mm}$ each and leg size $h = 10\\text{ mm}$ carry an axial tensile load $P$. Allowable shear stress $\\tau_{\\text{all}} = 80\\text{ MPa}$. Find max $P$.',
  'Total weld length $l_{\\text{tot}} = 2 \\times 100 = 200\\text{ mm}$. Throat $t = 0.707 \\times 10 = 7.07\\text{ mm}$.<br>$P = \\tau_{\\text{all}} \\cdot t \\cdot l_{\\text{tot}} = 80 \\times 7.07 \\times 200 = \\mathbf{113.12\\text{ kN}}$.'
)}
${ex(
  '2. Minimum Pinion Teeth for No Interference (GATE ME 2025 style)',
  'A spur gear pair has velocity ratio $1:2$ ($G=2$), module $m = 10\\text{ mm}$, addendum $a = 10\\text{ mm}$ ($a_w = 1$), pressure angle $\\phi = 15^\\circ$. Find $Z_{p,\\min}$ (using gear-interference formula).',
  '$\\sin 15^\\circ = 0.2588$, $\\sin^2 15^\\circ = 0.0670$, $G(G+2) = 8$.<br>$Z_{p,\\min} = \\dfrac{2(1)}{\\sqrt{1 + 8(0.0670)} - 1} = \\dfrac{2}{\\sqrt{1.536} - 1} = \\dfrac{2}{0.2394} = 8.36 \\implies \\mathbf{9\\text{ teeth}}$. (For a rack $G \\to \\infty$: $2/\\sin^2 15^\\circ = 29.8 \\implies 30$ teeth.)'
)}
${ex(
  '3. Bearing Life Scaling (GATE ME 2024 style)',
  'A ball bearing has $L_{10} = 8000\\text{ hr}$ under a radial load $P$. If the load is doubled to $2P$ at the same speed, what is the new life?',
  'For ball bearings, $p = 3$, so $L_{10} \\propto (1/P)^3$. Doubling $P$ divides life by $2^3 = 8$.<br>$L\'_{10} = 8000 / 8 = \\mathbf{1000\\text{ hr}}$.'
)}
${ex(
  '4. Soderberg Fatigue Safety Factor',
  'A steel rod ($S_y = 400\\text{ MPa}, S_e = 200\\text{ MPa}$) is subjected to $\\sigma_{\\max} = 200\\text{ MPa}$ and $\\sigma_{\\min} = 0\\text{ MPa}$. Find $N$ using Soderberg.',
  '$\\sigma_m = 100\\text{ MPa}$, $\\sigma_a = 100\\text{ MPa}$.<br>$\\frac{1}{N} = \\frac{\\sigma_m}{S_y} + \\frac{\\sigma_a}{S_e} = \\frac{100}{400} + \\frac{100}{200} = 0.25 + 0.50 = 0.75 \\implies N = \\mathbf{1.33}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before submitting any Machine Design numerical', [
  'Static loading: verify ductile (Tresca / von Mises) vs brittle (Rankine). Check opposite signs for $\\sigma_1, \\sigma_2$.',
  'Fatigue: Soderberg ($S_y$) is most conservative; Goodman ($S_{ut}$) is standard; Gerber is parabolic.',
  'Welds: always use throat $t = 0.707 h$ and include <em>both</em> weld lengths for double parallel/transverse fillets.',
  'Spur gears: remember $d = mZ$ and center distance $a = m(Z_1 + Z_2)/2$. Pinion governs when materials match.',
  'Bearings: ball $p = 3$, roller $p = 10/3$. Helical gears need axial thrust capacity (no cylindrical roller).',
  'Clutches: uniform wear $R_m = (r_o + r_i)/2$ is always less than uniform pressure $R_m$.',
])}
{{CTA}}`
