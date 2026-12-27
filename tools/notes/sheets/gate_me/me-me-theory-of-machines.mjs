import { bento, span, F, C, T, box, h3 } from '../../base.mjs'
const ex = (title, stem, sol) => `<div class="f ex span-12" style="margin-bottom:2.2mm"><div class="ft">${title}</div><div class="fn" style="color:var(--ink);font-size:8.6pt;margin-top:.5mm"><b>Q.</b> ${stem}</div><div class="fn" style="color:var(--ink);font-size:8.6pt;margin-top:.8mm"><b>Sol.</b> ${sol}</div></div>`
const key = (body) => box('key', 'Key Insight', body)
const trap = (body) => box('trap', 'Common Trap', body)
const pyq = (body) => box('pyq', 'PYQ Pattern', body)
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, GALLERY, DIMCHK, MATRIX, NCERT, SOURCE } from '../../blocks.mjs'
import {
  conceptMap,
  fourBarGrashof,
  sliderCrank,
  instantCenters,
  flywheelDiagram,
  epicyclicGear,
  vibrationResponse,
} from './figs/me-me-theory-of-machines.mjs'

export const meta = {
  lede: 'Complete exam-ready reference for plane mechanisms, kinematics, flywheels, gears & epicyclic trains, and mechanical vibrations.',
  refs: ['Rattan — Theory of Machines', 'Bevan — The Theory of Machines', 'Rao — Mechanical Vibrations'],
  scope: 'Analysis of plane mechanisms (22 PYQs) • Gears & gear trains (10 PYQs) • Flywheel (3 PYQs) • Vibrations (3 PYQs)',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['Total PYQs (2010–26)', '38 tagged (29 MCQ, 9 NAT)'],
  ['Top Subtopic', 'Plane Mechanisms (22 PYQs, 58%)'],
  ['2nd Subtopic', 'Gears & Gear Trains (10 PYQs, 26%)'],
  ['Flywheel & Vib.', '3 + 3 PYQs (16% combined)'],
])}

${MAP('Theory of Machines — Concept Map', conceptMap, 'Exam weightage and structural links across the four GATE ME Theory of Machines subtopics.')}

${h3(1, 'Analysis of Plane Mechanisms', 'DOF &amp; Grashof’s Law')}
${C('Mobility (degrees of freedom) counts independent coordinates needed to specify a mechanism’s position. Grashof’s law predicts whether a four-bar linkage allows continuous full rotation of any link.')}
${key('For a quick GATE check, always count binary-equivalent joints first ($k$ links at one pin $= k-1$ pairs), then apply Kutzbach’s criterion.')}

${bento(
  span(6, F('Kutzbach Criterion (Planar DOF)', '$F = 3(n - 1) - 2j - h$', '$n$: links, $j$: binary/lower pairs, $h$: higher pairs')),
  span(6, F('Grashof’s Condition', '$s + l \\le p + q$', 'At least one link can rotate a full $360^\\circ$')),
  span(6, F('Binary Equivalent of Ternary Joint', '$j_{\\text{eq}} = k - 1$', 'A joint connecting $k$ links counts as $k-1$ binary pairs')),
  span(6, F('Grübler’s Criterion ($F=1, h=0$)', '$3n - 2j - 4 = 0$', 'Quick check for single-DOF constrained linkages')),
)}

${MAP('Four-Bar Linkage &amp; Grashof Inversions', fourBarGrashof, 'Fixing the shortest link gives a double-crank; fixing an adjacent link gives a crank-rocker; fixing the opposite link gives a double-rocker.')}

${DEF('Quick-Return Ratio (QRR)', 'For a crank-and-slotted-lever mechanism with angle $\\alpha$ between extreme positions (cutting vs return stroke): $\\text{QRR} = \\dfrac{\\beta}{\\alpha} = \\dfrac{360^\\circ - \\alpha}{\\alpha} > 1$, where $\\cos(\\alpha/2) = r / L$.')}

${trap('In a four-bar mechanism with $s+l \\le p+q$, if you fix the link <strong>opposite</strong> to the shortest link $s$, the mechanism is a <strong>double-rocker</strong> (the shortest link $s$ is the coupler and still makes a full revolution relative to the other links, though neither grounded link rotates fully).')}

${h3(2, 'Kinematics', 'Slider-Crank, I-Centers &amp; Coriolis')}
${C('Use exact or approximate obliquity-ratio formulas for slider-crank mechanisms, and Kennedy’s theorem to locate virtual instantaneous centers in seconds.')}

${MAP('Slider-Crank Geometry &amp; Kinematics', sliderCrank, 'Piston velocity and acceleration in terms of crank radius r, connecting-rod length l, and obliquity ratio n = l/r.')}

${bento(
  span(6, F('Exact Piston Velocity', '$v_p = r\\omega\\left(\\sin\\theta + \\dfrac{\\sin 2\\theta}{2\\sqrt{n^2 - \\sin^2\\theta}}\\right)$', 'Approx: $r\\omega\\left(\\sin\\theta + \\frac{\\sin 2\\theta}{2n}\\right)$')),
  span(6, F('Exact Piston Acceleration', '$a_p \\approx r\\omega^2\\left(\\cos\\theta + \\dfrac{\\cos 2\\theta}{n}\\right)$', 'IDC ($\\theta=0^\\circ$): $r\\omega^2(1 + 1/n)$')),
  span(6, F('Angular Velocity of Con. Rod', '$\\omega_c \\approx \\dfrac{\\omega}{n}\\cos\\theta$', 'Zero at $\\theta = 90^\\circ$ and $270^\\circ$')),
  span(6, F('Coriolis Acceleration', '$a_c = 2\\,v_{\\text{rel}}\\,\\omega$', 'Rotate $v_{\\text{rel}}$ by $90^\\circ$ in the direction of $\\omega$')),
  span(6, F('Number of I-Centers', '$N = \\dfrac{n(n - 1)}{2}$', '4-bar: 6 centers; 6-link: 15 centers')),
  span(6, F('I-Center Velocity Relation', '$v_P = \\omega_i \\cdot (I_{1i}P) = \\omega_j \\cdot (I_{1j}P)$', 'Valid at the common instantaneous center $I_{ij}$')),
)}

${MAP('Instantaneous Centers &amp; Kennedy’s Theorem', instantCenters, 'To find the virtual center I₁₃, intersect lines passing through (I₁₂, I₂₃) and (I₁₄, I₃₄).')}

${key('For a rolling disc on stationary ground without slip, the contact point is the instantaneous center of zero velocity ($I_{12}$), so $v_C = \\omega R$ and the top point moves at $2\\omega R$.')}

${h3(3, 'Flywheel &amp; Turning Moment Diagram')}
${C('A flywheel stores excess energy when engine torque exceeds mean load torque and releases it when load torque exceeds engine torque, limiting cyclic speed fluctuation without changing average speed.')}

${MAP('Turning Moment Diagram (T vs θ)', flywheelDiagram, 'The shaded area above T_mean represents the maximum fluctuation of energy ΔE_max that the flywheel must absorb.')}

${bento(
  span(6, F('Coeff. of Fluctuation of Speed', '$C_s = \\dfrac{\\omega_{\\max} - \\omega_{\\min}}{\\omega_{\\text{mean}}} = \\dfrac{N_{\\max} - N_{\\min}}{N_{\\text{mean}}}$', 'Often given as a % (e.g., $\\pm 2\\% \\Rightarrow C_s = 0.04$)')),
  span(6, F('Max Fluctuation of Energy', '$\\Delta E_{\\max} = I\\,\\omega^2\\,C_s = m k^2 \\omega^2 C_s$', '$I$: mass moment of inertia, $k$: radius of gyration')),
  span(6, F('Mean Torque &amp; Power', '$T_{\\text{mean}} = \\dfrac{\\text{Work/cycle}}{\\theta_{\\text{cycle}}} = \\dfrac{P}{\\omega_{\\text{mean}}}$', '2-stroke: $2\\pi$; 4-stroke: $4\\pi$')),
  span(6, F('Coeff. of Fluctuation of Energy', '$C_e = \\dfrac{\\Delta E_{\\max}}{\\text{Work per cycle}}$', 'Dimensionless ratio of peak ripple to cycle work')),
)}

${VS(
  { title: 'Flywheel', items: ['Controls cyclic speed fluctuation within one cycle', 'Does NOT control mean speed over long load changes', 'Works purely by kinetic energy storage ($\\frac{1}{2}I\\omega^2$)'] },
  { title: 'Governor', items: ['Controls mean speed when external load changes', 'Regulates fuel/steam supply automatically', 'No effect on intra-cycle torque ripple'] },
)}

${h3(4, 'Gears &amp; Gear Trains')}
${C('Involute teeth guarantee a constant velocity ratio regardless of slight center-distance variations. Epicyclic trains achieve very high speed reductions in compact coaxial packages.')}

${bento(
  span(6, F('Module &amp; Pitch Diameter', '$m = \\dfrac{d}{Z} = \\dfrac{p_c}{\\pi}$', '$d$: pitch dia., $Z$: teeth, $p_c$: circular pitch')),
  span(6, F('Center Distance (External Mesh)', '$C = \\dfrac{d_1 + d_2}{2} = \\dfrac{m(Z_1 + Z_2)}{2}$', 'Internal mesh: $C = m(Z_2 - Z_1)/2$')),
  span(6, F('Law of Gearing (Velocity Ratio)', '$\\dfrac{\\omega_1}{\\omega_2} = \\dfrac{Z_2}{Z_1} = \\dfrac{d_2}{d_1} = \\dfrac{T_2}{T_1}$', 'Torque scales inversely with speed (ideal, frictionless)')),
  span(6, F('Min. Teeth (No Interference)', '$Z_{\\min} = \\dfrac{2A_w}{G\\left[\\sqrt{1 + \\frac{1}{G}(\\frac{1}{G}+2)\\sin^2\\phi} - 1\\right]}$', 'For rack &amp; pinion ($G\\to\\infty$): $Z_{\\min} = \\dfrac{2A_w}{\\sin^2\\phi}$')),
  span(6, F('Contact Ratio', '$\\text{CR} = \\dfrac{\\text{Length of path of contact}}{p_c \\cos\\phi}$', 'Always $> 1$ (typically $1.2$ to $1.6$)')),
  span(6, F('Simple Train (Idler Gear)', '$\\text{VR} = (-1)^{k-1}\\dfrac{Z_{\\text{driven}}}{Z_{\\text{driver}}}$', 'Idler affects direction only, NOT speed ratio')),
)}

${MAP('Epicyclic (Planetary) Gear Train &amp; Tabular Method', epicyclicGear, 'Fix the arm first, give the sun +x rotations, compute relative rotations, then add +y to every row.')}

${key('For any reverted gear train with the same module $m$, the center distance constraint requires $Z_1 + Z_2 = Z_3 + Z_4$.')}
${MATRIX(
  'Comparison of Gear Train Types',
  ['Gear Train Type', 'Velocity Ratio Rule', 'Key Feature'],
  [
    ['Simple', '$\\omega_{\\text{in}}/\\omega_{\\text{out}} = \\pm Z_{\\text{out}}/Z_{\\text{in}}$', 'Intermediate gears act as idlers'],
    ['Compound', '$\\prod Z_{\\text{driven}} / \\prod Z_{\\text{driver}}$', 'Multiple gears share a single shaft'],
    ['Reverted', '$Z_1 + Z_2 = Z_3 + Z_4$ (same $m$)', 'Input and output shafts are coaxial'],
    ['Epicyclic', 'Use tabular method (fix arm, $+x$, then $+y$)', 'Very high ratio, 2 DOF unless 1 gear fixed'],
  ],
)}

${h3(5, 'Mechanical Vibrations (SDOF)')}
${C('Single-degree-of-freedom (SDOF) vibration governs natural frequency, damping decay, resonance, and vibration isolation of rotating machinery.')}

${bento(
  span(6, F('Undamped Natural Frequency', '$\\omega_n = \\sqrt{\\dfrac{k}{m}} = \\sqrt{\\dfrac{g}{\\delta_{\\text{st}}}}$', 'Series: $1/k_{\\text{eq}} = \\sum 1/k_i$; Parallel: $\\sum k_i$')),
  span(6, F('Critical Damping &amp; Ratio', '$c_c = 2\\sqrt{km} = 2m\\omega_n,\\quad \\zeta = \\dfrac{c}{c_c}$', '$\\zeta<1$: underdamped, $\\zeta=1$: critical, $\\zeta>1$: overdamped')),
  span(6, F('Damped Natural Frequency', '$\\omega_d = \\omega_n\\sqrt{1 - \\zeta^2}$', 'Period $T_d = 2\\pi / \\omega_d$')),
  span(6, F('Logarithmic Decrement', '$\\delta = \\ln\\dfrac{x_1}{x_2} = \\dfrac{2\\pi\\zeta}{\\sqrt{1 - \\zeta^2}} \\approx 2\\pi\\zeta$', 'For $n$ cycles: $\\delta = \\frac{1}{n}\\ln(x_0/x_n)$')),
  span(6, F('Magnification Factor (Forced)', '$M = \\dfrac{X}{X_{\\text{st}}} = \\dfrac{1}{\\sqrt{(1 - r^2)^2 + (2\\zeta r)^2}}$', '$r = \\omega / \\omega_n$; peak at $r = \\sqrt{1 - 2\\zeta^2}$')),
  span(6, F('Transmissibility Ratio (TR)', '$TR = \\dfrac{F_T}{F_0} = \\dfrac{\\sqrt{1 + (2\\zeta r)^2}}{\\sqrt{(1 - r^2)^2 + (2\\zeta r)^2}}$', 'Isolation ($TR < 1$) ONLY when $r > \\sqrt{2}$')),
)}

${MAP('Transmissibility Ratio vs Frequency Ratio', vibrationResponse, 'All damping curves cross at (r = √2, TR = 1). In the isolation zone (r > √2), lower damping gives better isolation.')}

${trap('In the isolation zone ($r > \\sqrt{2}$), <strong>increasing damping actually worsens isolation</strong> (raises $TR$). Keep damping low once the machine operates well above resonance, using only enough damping to survive start-up through $r = 1$.')}

${h3(6, 'Worked examples', 'GATE PYQ Archetypes')}

${ex(
  'Grashof Four-Bar Mechanism [GATE ME 2018 Archetype]',
  'A four-bar mechanism has link lengths $100,\\ 200,\\ 300,\\text{ and } 350\\text{ mm}$. If the $350\\text{ mm}$ link is fixed, how many links can rotate fully?',
  'Check Grashof: $s + l = 100 + 350 = 450\\text{ mm}$ and $p + q = 200 + 300 = 500\\text{ mm}$. Since $s + l < p + q$, it is Grashof. Here the fixed link ($350\\text{ mm}$) is <strong>adjacent</strong> to the shortest link ($100\\text{ mm}$), forming a <strong>crank-rocker</strong>. Therefore, exactly <strong>1 link</strong> (the $100\\text{ mm}$ crank) can rotate fully.'
)}

${ex(
  'Flywheel Speed Fluctuation [NAT Archetype]',
  'An engine delivers $\\Delta E_{\\max} = 4000\\text{ J}$ per cycle at a mean speed of $N = 300\\text{ rpm}$. If the speed is allowed to fluctuate by $\\pm 2\\%$, find the required moment of inertia $I$ of the flywheel.',
  'Mean angular speed: $\\omega = 2\\pi(300)/60 = 10\\pi \\approx 31.42\\text{ rad/s}$. Total fluctuation: $C_s = 2\\% + 2\\% = 0.04$. Using $\\Delta E_{\\max} = I\\omega^2 C_s$: $I = \\dfrac{4000}{(31.42)^2 (0.04)} = \\dfrac{4000}{39.48} \\approx \\mathbf{101.3\\text{ kg}\\cdot\\text{m}^2}$.'
)}

${ex(
  'Compound Gear Train Speed [GATE ME 2017 Archetype]',
  'Gears P, Q, R, S have teeth $24, 45, 30, 80$. Q and R share a shaft. If P rotates at $400\\text{ rpm}$, find the speed of S.',
  'Since Q and R are compound (same shaft): $\\dfrac{N_S}{N_P} = \\dfrac{Z_P \\cdot Z_R}{Z_Q \\cdot Z_S} = \\dfrac{24 \\times 30}{45 \\times 80} = \\dfrac{720}{3600} = 0.2$. Thus $N_S = 0.2 \\times 400 = \\mathbf{80\\text{ rpm}}$ (in the same direction as P since there are two external meshes).'
)}

${ex(
  'Epicyclic Gear Train [Tabular Method Archetype]',
  'In a sun-planet-ring epicyclic train, $Z_S = 20$ and $Z_R = 80$. The ring gear is fixed and the sun rotates at $+500\\text{ rpm}$. Find the speed of the arm.',
  'Tabular rows: (1) Fix arm, $+x$ to sun $\\Rightarrow$ Sun $= x$, Ring $= -x(Z_S/Z_R) = -x/4$. (2) Add $+y$ to all $\\Rightarrow$ Arm $= y$, Sun $= y+x = 500$, Ring $= y - x/4 = 0$. From ring: $x = 4y$. Substitute into sun: $y + 4y = 500 \\Rightarrow y = \\mathbf{+100\\text{ rpm}}$ (same sense as sun).'
)}

${ex(
  'Logarithmic Decrement [SDOF Vibration]',
  'In a free-decay test, the amplitude drops from $10\\text{ mm}$ to $2\\text{ mm}$ in $4$ complete cycles. Estimate the damping ratio $\\zeta$.',
  'Logarithmic decrement: $\\delta = \\dfrac{1}{n}\\ln\\dfrac{x_0}{x_n} = \\dfrac{1}{4}\\ln\\dfrac{10}{2} = \\dfrac{1.6094}{4} = 0.4024$. Since $\\delta \\approx 2\\pi\\zeta$: $\\zeta \\approx \\dfrac{0.4024}{2\\pi} \\approx \\mathbf{0.064}$ (exact: $0.0639$).'
)}

${ex(
  'Idler Gear &amp; Torque Ratio [GATE ME 2018/2026 Archetype]',
  'A frictionless gear train has a $12$-tooth input gear receiving $100\\text{ N}\\cdot\\text{m}$, driving an idler gear, which drives a $60$-tooth output gear. Find the output torque.',
  'The idler gear does not change the magnitude of the velocity ratio. Ideal torque ratio: $\\dfrac{T_{\\text{out}}}{T_{\\text{in}}} = \\dfrac{Z_{\\text{out}}}{Z_{\\text{in}}} = \\dfrac{60}{12} = 5$. Thus $T_{\\text{out}} = 5 \\times 100 = \\mathbf{500\\text{ N}\\cdot\\text{m}}$.'
)}

${h3(7, 'Last-minute checklist')}
${PTS('Before entering the exam hall, verify:', [
  'Count binary-equivalent joints carefully ($k$ links at one joint $= k-1$ binary pairs) before applying Kutzbach’s $F = 3(n-1)-2j-h$.',
  'Always sort link lengths $s \\le p \\le q \\le l$ before checking Grashof’s $s + l \\le p + q$.',
  'Remember $\\pm x\\%$ speed fluctuation means total $C_s = 2x\\%$ (e.g., $\\pm 1\\% \\Rightarrow C_s = 0.02$).',
  'For epicyclic gear trains, always build the 2-row table (fix arm, $+x$; then add $+y$ to every column).',
  'Convert speed $N$ (rpm) to $\\omega = 2\\pi N/60$ (rad/s) before substituting into $\\Delta E = I\\omega^2 C_s$ or $P = T\\omega$.',
  'In vibrations, check whether the problem asks for Magnification Factor $M$ or Transmissibility $TR$ — their numerators differ!',
  'Remember the crossover point $r = \\omega/\\omega_n = \\sqrt{2}$ where $TR = 1$ for all damping ratios.',
])}

{{CTA}}
`
