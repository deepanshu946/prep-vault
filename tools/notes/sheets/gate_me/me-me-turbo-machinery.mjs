import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, GALLERY, DIMCHK, MATRIX, NCERT, SOURCE } from '../../blocks.mjs'
const key = (label, body) => box('key', label, body)
const trap = (label, body) => box('trap', label, body)
const ex = (label, stem, sol) => box('ex', label, `<p><b>Q.</b> ${stem}</p><p><b>Sol.</b> ${sol}</p>`)
import {
  conceptMap,
  jetImpactFig,
  velTriangleFig,
  peltonFig,
  francisFig,
  centrifugalPumpFig,
  pumpCurveFig,
} from './figs/me-me-turbo-machinery.mjs'

export const meta = {
  lede: 'Complete GATE ME cheatsheet for Turbomachinery: impact of jets, Euler velocity triangles, Pelton/Francis/Kaplan turbines, centrifugal & reciprocating pumps, cavitation, and specific speed similarity laws.',
  refs: ['R. K. Bansal — Fluid Mechanics & Hydraulic Machines', 'K. Subramanya — Hydraulic Machines', 'S. K. Som, G. Biswas & S. Chakraborty — Fluid Mechanics'],
  scope: 'Impact of jets, Euler turbomachinery equation, degree of reaction, impulse (Pelton) and reaction (Francis, Kaplan) turbines, draft tube, centrifugal & reciprocating pumps, NPSH & cavitation, affinity laws, unit quantities, specific speed.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['Exam', 'GATE ME · Turbomachinery'],
  ['Core Focus', 'Euler eq., velocity triangles, Pelton/Francis/Kaplan, pumps, specific speed'],
  ['High-Yield', 'NAT on η_max, head, power, NPSH, affinity laws'],
  ['Common Traps', 'Absolute vs relative velocity, sign of Vw2, turbine vs pump Ns units'],
])}
${MAP('Turbomachinery Concept Map', conceptMap, 'Overview linking momentum/jet impact, Euler velocity triangles, impulse/reaction turbines, pumps, cavitation, and similarity laws.')}

<h3 data-sec="Impact of Jets &amp; Momentum Principle">1. Impact of Jets &amp; Momentum Principle</h3>
${C('Force exerted by a fluid jet equals the rate of change of momentum in the direction of motion. For a moving vane of speed $u$, replace $V$ by the relative velocity $(V - u)$ in both mass flow rate hitting the single vane and velocity change.')}
${bento(
  span(6, F('Flat Stationary Plate (Normal)', '$F_x = \\rho a V^2$', 'Jet splits tangentially; no exit x-momentum')),
  span(6, F('Inclined Stationary Plate (θ)', '$F_n = \\rho a V^2 \\sin\\theta$', '$F_x = F_n\\sin\\theta,\\; F_y = F_n\\cos\\theta$')),
  span(6, F('Moving Flat Plate (Normal)', '$F_x = \\rho a (V - u)^2$', '$\\eta_{\\max} = 50\\%$ at $u = V/3$')),
  span(6, F('Series of Flat Vanes', '$F_x = \\rho a V (V - u)$', '$\\eta_{\\max} = 50\\%$ at $u = V/2$')),
  span(12, F('Symmetric Moving Curved Vane (Exit Angle φ)', '$F_x = \\rho a (V - u)^2 (1 + \\cos\\phi)$', 'Series of curved vanes: $\\rho a V (V - u)(1 + \\cos\\phi)$; $\\eta_{\\max} = 100\\%$ for $\\phi = 0^\\circ, u = V/2$')),
)}
${bento(
  span(6, box('fig', 'Jet Impact Diagram', jetImpactFig)),
  span(6, trap('Single Moving Vane vs Series of Vanes', 'For a single moving vane, mass flow striking it is $\\rho a (V-u)$ because the vane moves away from the nozzle. For a wheel carrying a series of vanes, the entire jet $\\rho a V$ is intercepted every second.')),
)}

<h3 data-sec="Euler’s Turbomachinery Equation &amp; Velocity Triangles">2. Euler’s Turbomachinery Equation &amp; Velocity Triangles</h3>
${C('Euler’s equation relates torque and work transfer to the change in whirl (tangential) velocity $V_w$ between rotor inlet (1) and outlet (2). Use $+V_{w2}$ when outlet whirl is opposite to blade motion $u$ (standard turbine convention for maximum work).')}
${bento(
  span(6, F('Euler Work (Turbine)', '$W = \\dot{m}(u_1 V_{w1} \\pm u_2 V_{w2})$', 'Use $+$ if $V_{w2}$ opposes $u_2$; $0$ for radial discharge')),
  span(6, F('Euler Head (Turbine)', '$H_e = \\dfrac{u_1 V_{w1} \\pm u_2 V_{w2}}{g}$', 'Maximum when $\\alpha_2 = 90^\\circ \\implies V_{w2} = 0$')),
  span(6, F('Euler Head (Pump)', '$H_e = \\dfrac{u_2 V_{w2} - u_1 V_{w1}}{g}$', 'Axial inlet $\\implies V_{w1} = 0 \\implies H_e = u_2 V_{w2}/g$')),
  span(6, F('Degree of Reaction', '$R = \\dfrac{\\Delta p_{\\text{rotor}}}{\\Delta p_{\\text{stage}}} = \\dfrac{H_e - \\Delta(\\text{KE})}{H_e}$', '$R = 0$ impulse · $R = 0.5$ symmetric · $0 < R < 1$ reaction')),
)}
${bento(
  span(6, box('fig', 'Velocity Triangle Components', velTriangleFig)),
  span(6, DEF('Velocity Triangle Identities', 'Absolute velocity $\\vec{V} = \\vec{u} + \\vec{V}_r$. Components: flow velocity $V_f = V\\sin\\alpha = V_r\\sin\\beta$, whirl velocity $V_w = V\\cos\\alpha = u + V_r\\cos\\beta$ (acute $\\beta$) or $u - V_r\\cos\\beta$ (obtuse $\\beta$).')),
)}

<h3 data-sec="Impulse Turbines — Pelton Wheel">3. Impulse Turbines — Pelton Wheel</h3>
${C('A Pelton wheel converts the entire available head $H$ into kinetic energy in the nozzle before hitting double-hemispherical splitter buckets. The rotor operates at atmospheric pressure ($R = 0$).')}
${bento(
  span(6, F('Nozzle Jet Velocity', '$V_1 = C_v \\sqrt{2gH}$', '$C_v \\approx 0.97\\text{–}0.99$')),
  span(6, F('Tangential Bucket Speed', '$u = \\dfrac{\\pi D N}{60} = K_u \\sqrt{2gH}$', 'Speed ratio $K_u \\approx 0.43\\text{–}0.48$')),
  span(6, F('Hydraulic Efficiency', '$\\eta_h = \\dfrac{2u(V_1 - u)(1 + k\\cos\\phi)}{V_1^2}$', '$k = V_{r2}/V_{r1} \\le 1$ (blade friction factor)')),
  span(6, F('Maximum Efficiency Condition', '$\\eta_{h,\\max} = \\dfrac{1 + k\\cos\\phi}{2}$', 'Occurs at $u = V_1 / 2$ (ideal: $k=1,\\phi=0 \\Rightarrow 100\\%$)')),
  span(6, F('Jet Ratio (m)', '$m = \\dfrac{D}{d}$', 'Typically $11\\text{–}16$ for optimum performance')),
  span(6, F('Number of Buckets (Z)', '$Z = 15 + \\dfrac{D}{2d} = 15 + 0.5m$', 'Ensures no jet escapes unintercepted')),
)}
${bento(
  span(6, box('fig', 'Pelton Bucket &amp; Deflection', peltonFig)),
  span(6, key('Multiple Jets &amp; Power', 'With $n$ nozzles, total discharge is $Q = n \\cdot \\frac{\\pi}{4} d^2 V_1$ and shaft power is $P_s = \\eta_o \\rho g Q H$, where overall efficiency $\\eta_o = \\eta_h \\cdot \\eta_m \\cdot \\eta_v$.')),
)}

<h3 data-sec="Reaction Turbines — Francis &amp; Kaplan">4. Reaction Turbines — Francis &amp; Kaplan</h3>
${C('Reaction turbines operate completely submerged in a closed casing. Water enters with both pressure and kinetic energy, and pressure drops across both guide vanes and runner blades ($0 < R < 1$).')}
${VS(
  {
    title: 'Francis Turbine (Radial / Mixed)',
    items: [
      'Head: Medium (30–400 m), Medium $N_s$ (60–300 rpm)',
      'Flow enters radially inward, exits axially',
      'Fixed runner vanes; flow regulated by guide vanes',
      'Draft tube recovers exit KE into pressure head',
    ],
  },
  {
    title: 'Kaplan Turbine (Axial Flow)',
    items: [
      'Head: Low (< 30 m), High $N_s$ (300–1000 rpm)',
      'Flow is purely axial ($u_1 = u_2 = u$)',
      'Adjustable runner blades + guide vanes (double regulation)',
      'High part-load efficiency; large discharge',
    ],
  },
)}
${bento(
  span(6, F('Francis Discharge', '$Q = \\pi D_1 B_1 V_{f1} = \\pi D_2 B_2 V_{f2}$', 'Multiply by $(1 - t\\cdot Z/\\pi D)$ if vane thickness $t$ is given')),
  span(6, F('Kaplan Discharge', '$Q = \\dfrac{\\pi}{4}(D_o^2 - D_h^2) V_f$', '$D_o$: outer runner dia., $D_h$: hub dia.')),
  span(6, F('Draft Tube Pressure Head', '$\\dfrac{p_2}{\\rho g} = \\dfrac{p_a}{\\rho g} - H_s - \\dfrac{V_2^2 - V_3^2}{2g} + h_f$', '$H_s$: height above tailrace; below atm. at runner exit')),
  span(6, F('Draft Tube Efficiency', '$\\eta_{dt} = \\dfrac{(V_2^2 - V_3^2)/(2g) - h_f}{(V_2^2 - V_3^2)/(2g)}$', 'Diverging angle $\\le 8^\\circ$ to avoid separation')),
)}
${bento(
  span(6, box('fig', 'Francis Runner &amp; Draft Tube', francisFig)),
  span(6, trap('Cavitation Limit in Reaction Turbines', 'Cavitation occurs at the runner exit / draft tube inlet where pressure is lowest. Define Thoma’s cavitation factor $\\sigma = \\dfrac{H_a - H_v - H_s}{H}$. For safe operation, $\\sigma \\ge \\sigma_c$.')),
)}

<h3 data-sec="Centrifugal Pumps">5. Centrifugal Pumps</h3>
${C('Centrifugal pumps add energy to fluid by rotating an impeller inside a volute casing. Backward-curved vanes ($\\beta_2 < 90^\\circ$) are universally preferred because power is self-limiting and efficiency is highest.')}
${bento(
  span(6, F('Manometric Head ($H_m$)', '$H_m = H_s + H_d + h_{fs} + h_{fd} + \\dfrac{V_d^2}{2g}$', 'Also $H_m = \\dfrac{p_d - p_s}{\\rho g} + \\dfrac{V_d^2 - V_s^2}{2g} + (z_d - z_s)$')),
  span(6, F('Manometric Efficiency', '$\\eta_{\\text{man}} = \\dfrac{g H_m}{u_2 V_{w2}}$', 'Ratio of manometric head to Euler head')),
  span(6, F('Minimum Starting Speed', '$N_{\\min} = \\dfrac{120 \\eta_{\\text{man}} V_{w2} D_2}{\\pi (D_2^2 - D_1^2)}$', 'From centrifugal head $\\dfrac{u_2^2 - u_1^2}{2g} \\ge H_m$')),
  span(6, F('NPSH Available', '$\\text{NPSH}_a = \\dfrac{p_a - p_v}{\\rho g} - h_s - h_{fs}$', 'Safe operation requires $\\text{NPSH}_a > \\text{NPSH}_r$')),
  span(6, F('Pumps in Series', '$H = n H_1,\\quad Q = Q_1$', 'Used to increase delivery head')),
  span(6, F('Pumps in Parallel', '$Q = n Q_1,\\quad H = H_1$', 'Used to increase discharge')),
)}
${bento(
  span(6, box('fig', 'Impeller Vane Types &amp; H–Q Curves', centrifugalPumpFig)),
  span(6, box('fig', 'System Curve &amp; Operating Point', pumpCurveFig)),
)}

<h3 data-sec="Reciprocating Pumps">6. Reciprocating Pumps</h3>
${C('Positive-displacement pumps deliver nearly constant discharge per stroke regardless of head. Air vessels are fitted near the cylinder on suction and delivery sides to smooth flow fluctuations and reduce acceleration head.')}
${bento(
  span(6, F('Theoretical Discharge (Single)', '$Q_{\\text{th}} = \\dfrac{A L N}{60}$', 'Double-acting: $2ALN/60$ (neglecting rod area)')),
  span(6, F('Slip &amp; Percentage Slip', '$\\text{Slip} = Q_{\\text{th}} - Q_{\\text{act}}$', '$\\text{\\% Slip} = (1 - C_d)\\times 100\\%$')),
  span(6, F('Acceleration Head', '$h_a = \\dfrac{l}{g}\\dfrac{A}{a}\\omega^2 r \\cos\\theta$', 'Max at $\\theta = 0^\\circ, 180^\\circ$; zero at $\\theta = 90^\\circ$')),
  span(6, F('Friction Head (No Air Vessel)', '$h_f = \\dfrac{4 f l}{2 g d}\\left(\\dfrac{A}{a}\\omega r \\sin\\theta\\right)^2$', 'Max at mid-stroke ($\\theta = 90^\\circ$)')),
)}
${trap('Negative Slip', 'Occurs when $Q_{\\text{act}} > Q_{\\text{th}}$ due to a long suction pipe, low delivery head, and high pump speed causing inertia to open the delivery valve before the suction stroke completes.')}

<h3 data-sec="Specific Speed, Unit Quantities &amp; Similarity Laws">7. Specific Speed, Unit Quantities &amp; Similarity Laws</h3>
${C('Specific speed $N_s$ classifies machines by shape independent of size. Always check whether the problem uses dimensional $N_s$ (SI/metric units) or dimensionless $N_s$.')}
${bento(
  span(6, F('Turbine Specific Speed', '$N_s = \\dfrac{N\\sqrt{P}}{H^{5/4}}$', '$P$ in kW, $H$ in m, $N$ in rpm')),
  span(6, F('Pump Specific Speed', '$N_s = \\dfrac{N\\sqrt{Q}}{H^{3/4}}$', '$Q$ in m³/s, $H$ in m, $N$ in rpm')),
  span(6, F('Unit Quantities (Turbine)', '$N_u = \\dfrac{N}{\\sqrt{H}},\\; Q_u = \\dfrac{Q}{\\sqrt{H}},\\; P_u = \\dfrac{P}{H^{3/2}}$', 'For same machine under different heads')),
  span(6, F('Affinity Laws (Pump)', '$\\dfrac{Q}{N D^3},\\; \\dfrac{H}{N^2 D^2},\\; \\dfrac{P}{N^3 D^5} = \\text{const.}$', 'Geometrically similar machines')),
)}
${MATRIX(
  'Turbine Selection by Specific Speed',
  ['Turbine Type', 'Specific Speed $N_s$ (SI)', 'Head Range', 'Flow Direction'],
  [
    ['Pelton (single jet)', '10 – 35', 'High (&gt; 300 m)', 'Tangential (impulse)'],
    ['Pelton (multi-jet)', '35 – 60', 'High (200 – 400 m)', 'Tangential (impulse)'],
    ['Francis', '60 – 300', 'Medium (30 – 400 m)', 'Radial / mixed'],
    ['Kaplan / Propeller', '300 – 1000', 'Low (&lt; 30 m)', 'Axial'],
  ],
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  'Ex 1 — Pelton Wheel Maximum Efficiency',
  'A Pelton wheel develops maximum hydraulic efficiency under a net head of $H = 180\\text{ m}$ with $C_v = 0.98$, bucket friction factor $k = 0.9$, and exit angle $\\phi = 15^\\circ$. Find the optimum bucket speed $u$ and $\\eta_{h,\\max}$.',
  'Jet velocity: $V_1 = C_v\\sqrt{2gH} = 0.98\\sqrt{2(9.81)(180)} = 58.24\\text{ m/s}$.<br/>Optimum bucket speed: $u = V_1/2 = \\mathbf{29.12\\text{ m/s}}$.<br/>Max hydraulic efficiency: $\\eta_{h,\\max} = \\dfrac{1 + 0.9\\cos 15^\\circ}{2} = \\dfrac{1 + 0.8693}{2} = \\mathbf{93.5\\%}$.'
)}
${ex(
  'Ex 2 — Francis Turbine Power (Radial Discharge)',
  'In a Francis turbine, $u_1 = 22\\text{ m/s}$, $V_{w1} = 20\\text{ m/s}$, discharge is radial ($V_{w2} = 0$), and $Q = 4.5\\text{ m}^3/\\text{s}$. Find the Euler power developed.',
  'Euler head: $H_e = \\dfrac{u_1 V_{w1}}{g} = \\dfrac{22 \\times 20}{9.81} = 44.85\\text{ m}$.<br/>Power: $P = \\rho g Q H_e = \\rho Q u_1 V_{w1} = 1000 \\times 4.5 \\times 22 \\times 20 = 1.98\\times 10^6\\text{ W} = \\mathbf{1.98\\text{ MW}}$.'
)}
${ex(
  'Ex 3 — Centrifugal Pump Affinity Law',
  'A centrifugal pump delivers $Q_1 = 0.08\\text{ m}^3/\\text{s}$ against $H_1 = 25\\text{ m}$ at $N_1 = 1200\\text{ rpm}$ consuming $P_1 = 28\\text{ kW}$. If speed increases to $N_2 = 1500\\text{ rpm}$, find $Q_2, H_2, P_2$.',
  'Speed ratio $r = N_2/N_1 = 1500/1200 = 1.25$.<br/>$Q_2 = Q_1 r = 0.08(1.25) = \\mathbf{0.10\\text{ m}^3/\\text{s}}$.<br/>$H_2 = H_1 r^2 = 25(1.5625) = \\mathbf{39.06\\text{ m}}$.<br/>$P_2 = P_1 r^3 = 28(1.9531) = \\mathbf{54.69\\text{ kW}}$.'
)}
${ex(
  'Ex 4 — Reciprocating Pump Slip',
  'A single-acting reciprocating pump has bore $d = 150\\text{ mm}$, stroke $L = 300\\text{ mm}$, and runs at $N = 60\\text{ rpm}$. If actual discharge is $0.0050\\text{ m}^3/\\text{s}$, find the percentage slip.',
  'Area $A = \\dfrac{\\pi}{4}(0.15)^2 = 0.01767\\text{ m}^2$.<br/>$Q_{\\text{th}} = \\dfrac{ALN}{60} = \\dfrac{0.01767 \\times 0.30 \\times 60}{60} = 0.005301\\text{ m}^3/\\text{s}$.<br/>$\\%\\text{ Slip} = \\dfrac{0.005301 - 0.0050}{0.005301}\\times 100 = \\mathbf{5.68\\%}$.'
)}
${ex(
  'Ex 5 — NPSH &amp; Cavitation Check',
  'At a pump site, $p_a = 101.3\\text{ kPa}$, $p_v = 3.2\\text{ kPa}$, static suction lift $h_s = 4.0\\text{ m}$, and suction friction loss $h_{fs} = 1.2\\text{ m}$. If $\\text{NPSH}_r = 4.2\\text{ m}$, will cavitation occur?',
  '$\\text{NPSH}_a = \\dfrac{101.3 - 3.2}{9.81} - 4.0 - 1.2 = 10.00 - 5.2 = \\mathbf{4.80\\text{ m}}$.<br/>Since $\\text{NPSH}_a (4.80\\text{ m}) > \\text{NPSH}_r (4.20\\text{ m})$, <strong>no cavitation</strong> occurs.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('GATE ME Turbomachinery Checklist', [
  'Single moving vane uses $\\rho a(V-u)$ for mass flow; series of vanes uses $\\rho a V$.',
  'Pelton max efficiency occurs at $u = V_1/2$ with $\\eta_{h,\\max} = (1 + k\\cos\\phi)/2$.',
  'Reaction turbines require a draft tube to recover exit KE and prevent tailrace loss.',
  'Centrifugal pumps use backward-curved vanes ($\\beta_2 < 90^\\circ$) for stable, non-overloading power.',
  'Always verify $\\text{NPSH}_a > \\text{NPSH}_r$ (pump) and $\\sigma \\ge \\sigma_c$ (turbine) against cavitation.',
  'Affinity laws: $Q \\propto N D^3$, $H \\propto N^2 D^2$, $P \\propto N^3 D^5$.',
  'Turbine $N_s = N\\sqrt{P}/H^{5/4}$ (uses power $P$); Pump $N_s = N\\sqrt{Q}/H^{3/4}$ (uses discharge $Q$).',
])}
{{CTA}}`
