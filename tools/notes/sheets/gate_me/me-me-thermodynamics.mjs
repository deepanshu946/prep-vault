// GATE ME: Thermodynamics (me/me-thermodynamics) — 67 PYQs (2010–2026)
// Build & lint: node tools/notes/build_sheet.mjs me/me-thermodynamics --exam gate_me --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, MAP, PATTERN, PTS, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/me-me-thermodynamics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE ME revision sheet for Thermodynamics (67 PYQs, 2010–2026): basic concepts and zeroth law, work and heat calculations, first law (closed and SFEE), pure substances and dryness fraction, second law and Carnot engines, entropy and irreversibility, and power/refrigeration cycles (Rankine, Otto, Diesel, Brayton, VCRS).',
  refs: ['GATE ME Official Syllabus', 'P. K. Nag · Engineering Thermodynamics', 'Çengel & Boles · Thermodynamics'],
  scope: 'rankine-cycle (29 PYQs) · calculation-of-work-and-heat (20 PYQs) · entropy-and-irreversibility (9 PYQs) · second-law (5 PYQs) · first-law (2 PYQs) · basic-concepts (1 PYQ) · pure-substances (1 PYQ).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (67 PYQs · 2010–2026)'],
  ['PYQ Split', 'Cycles 43% · Work/Heat 30% · Entropy 13% · 2nd Law 7% · Rest 7%'],
  ['Format', '41 MCQ · 26 NAT'],
  ['Key Focus', 'Rankine · VCRS · Otto/Diesel · Polytropic W · Sgen'],
])}
${MAP('Big-Picture Concept Map — GATE ME Thermodynamics', G.conceptMap, 'How basic concepts and laws connect to pure-substance property charts, entropy generation, and power/refrigeration cycles.')}

${h3(1, 'Basic Concepts & Zeroth Law (1 PYQ)')}
${C(r`<p>Thermodynamics studies energy interactions across a defined <b>system boundary</b>. A system is in <b>thermodynamic equilibrium</b> only when it simultaneously satisfies thermal, mechanical, chemical, and phase equilibrium.</p>`)}
${T('Classification of Thermodynamic Systems',
  ['System Type', 'Mass Transfer', 'Energy (Q, W) Transfer', 'Typical Example'],
  [
    ['Closed (Control Mass)', 'No', 'Yes', 'Piston–cylinder without valves, rigid tank'],
    ['Open (Control Volume)', 'Yes', 'Yes', 'Turbine, compressor, nozzle, boiler'],
    ['Isolated', 'No', 'No', 'Perfectly insulated rigid vessel (universe)'],
  ],
)}
${grid(2,
  DEF('Intensive vs. Extensive Properties', r`<b>Intensive</b> properties are independent of mass ($P, T, \rho, v, u, h, s, c_p, c_v$). <b>Extensive</b> properties scale with mass ($m, V, U, H, S, KE, PE$). Ratio of two extensive properties is intensive.`),
  DEF('Zeroth Law of Thermodynamics', r`If body $A$ is in thermal equilibrium with $B$, and $B$ is in thermal equilibrium with $C$, then $A$ and $C$ are in thermal equilibrium. This establishes <b>temperature ($T$)</b> and enables thermometry.`),
)}
${bento(
  span(6, F('Ideal Gas Equation of State', r`$P V = m R T = n \bar{R} T$`, r`$\bar{R} = 8.314\ \text{kJ/(kmol}\cdot\text{K)},\ R = \bar{R}/M$`)),
  span(6, F('Mayer’s Relation & Specific Heat Ratio', r`$c_p - c_v = R, \qquad \gamma = \dfrac{c_p}{c_v}$`, r`$c_v = \dfrac{R}{\gamma - 1},\quad c_p = \dfrac{\gamma R}{\gamma - 1}$`)),
)}
${box('trap', 'Trap — Point Function vs. Path Function', r`<p><b>Properties</b> ($P, V, T, U, H, S$) are point functions (exact differentials, $\oint d\phi = 0$). <b>Heat ($Q$)</b> and <b>Work ($W$)</b> are path functions (inexact differentials, $\oint \delta Q \ne 0$). Never write $\Delta Q$ or $\Delta W$.</p>`)}

${h3(2, 'Calculation of Work & Heat (20 PYQs)')}
${C(r`<p>For a <b>quasi-static (reversible)</b> closed-system process, displacement (boundary) work is $W = \int P\,dV$. By standard sign convention: <b>heat IN ($+Q$)</b>, <b>work OUT ($+W$)</b>, heat OUT ($-Q$), work IN ($-W$).</p>`)}
${bento(
  span(6, F('Closed-System Boundary Work', r`$W_{1-2} = \int_1^2 P\,dV$`, r`area projected on the $V$-axis of a $P-v$ diagram`)),
  span(6, F('Open-System (Flow) Reversible Work', r`$W_{\text{rev,open}} = -\int_1^2 v\,dP$`, r`ignoring $\Delta KE, \Delta PE$; area on $P$-axis`)),
  span(4, F('Isochoric ($v = C,\ n=\infty$)', r`$W_{1-2} = 0$`, r`$Q = m c_v (T_2 - T_1)$`)),
  span(4, F('Isobaric ($P = C,\ n=0$)', r`$W_{1-2} = P(V_2 - V_1)$`, r`$Q = m c_p (T_2 - T_1)$`)),
  span(4, F('Isothermal ($T = C,\ n=1$)', r`$W = P_1 V_1 \ln\!\left(\dfrac{V_2}{V_1}\right)$`, r`$Q = W,\ \Delta U = 0$ (ideal gas)`)),
  span(6, F(r`Adiabatic / Isentropic ($P v^\gamma = C$)`, r`$W_{1-2} = \dfrac{P_1 V_1 - P_2 V_2}{\gamma - 1}$`, r`$T_2/T_1 = (P_2/P_1)^{(\gamma-1)/\gamma} = (V_1/V_2)^{\gamma-1}$`)),
  span(6, F('Polytropic Process ($P v^n = C$)', r`$W_{1-2} = \dfrac{P_1 V_1 - P_2 V_2}{n - 1}$`, r`$Q_{1-2} = \dfrac{\gamma - n}{\gamma - 1}\,W_{1-2}$`)),
)}
${MAP('P-v Diagram Comparing Polytropic Processes (n = 0, 1, γ, ∞)', G.pvProcessesPlot, 'Slope magnitude increases with n: |dP/dv| = n·P/v. For expansion from the same state, isobaric gives the largest work area and isochoric gives zero.')}
${grid(2,
  DEF('Free Expansion (Unrestrained)', r`Against vacuum ($P_{\text{ext}}=0$): $W = 0$, $Q = 0 \implies \Delta U = 0$. For an ideal gas, $T_2 = T_1$ even though the process is <b>irreversible</b>.`),
  DEF('Paddle-Wheel / Stirrer Work', r`Non-quasi-static work <b>into</b> the system ($W < 0$). In an insulated rigid tank ($Q = 0$), $\Delta U = -W = W_{\text{in}} = m c_v (T_2 - T_1) > 0$.`),
)}

${h3(3, 'First Law of Thermodynamics (2 PYQs)')}
${C(r`<p>The First Law states conservation of energy. For a <b>cyclic process</b>, $\oint \delta Q = \oint \delta W$. For a <b>non-cyclic closed process</b>, heat supplied equals the increase in total stored energy plus boundary work done.</p>`)}
${bento(
  span(6, F('First Law (Closed System)', r`$Q_{1-2} = \Delta U + W_{1-2}$`, r`differential form: $\delta Q = dU + \delta W$`)),
  span(6, F('Enthalpy Definition', r`$H = U + P V, \qquad h = u + P v$`, r`ideal gas: $\Delta h = c_p \Delta T,\ \Delta u = c_v \Delta T$`)),
  span(12, F('Steady-Flow Energy Equation (SFEE)', r`$\dot{m}\!\left(h_1 + \dfrac{V_1^2}{2} + g z_1\right) + \dot{Q} = \dot{m}\!\left(h_2 + \dfrac{V_2^2}{2} + g z_2\right) + \dot{W}_{cv}$`, r`consistent units: kJ/kg, $\text{m}^2/\text{s}^2 \div 1000$`)),
)}
${T('SFEE Simplified for Common Steady-Flow Devices',
  ['Device', 'Key Assumption', 'Reduced SFEE Relation'],
  [
    ['Nozzle / Diffuser', r`$\dot{Q} = 0,\ \dot{W} = 0,\ \Delta z = 0$`, r`$V_2 = \sqrt{V_1^2 + 2(h_1 - h_2)}$`],
    ['Turbine / Compressor', r`$\dot{Q} \approx 0,\ \Delta KE = \Delta PE = 0$`, r`$\dot{W} = \dot{m}(h_1 - h_2)$`],
    ['Throttling Valve', r`$\dot{Q} = 0,\ \dot{W} = 0,\ \Delta KE = 0$`, r`$h_1 = h_2$ (isenthalpic)`],
    ['Boiler / Condenser', r`$\dot{W} = 0,\ \Delta KE = \Delta PE = 0$`, r`$\dot{Q} = \dot{m}(h_2 - h_1)$`],
  ],
)}

${h3(4, 'Properties of Pure Substances (1 PYQ)')}
${C(r`<p>A <b>pure substance</b> has a fixed chemical composition throughout (e.g., $\text{H}_2\text{O}$, R-134a). Inside the saturation dome, phase change occurs at <b>constant $T$ and $P$</b>, so a single extra property — <b>dryness fraction $x$</b> — is required to fix the state.</p>`)}
${bento(
  span(4, F('Dryness Fraction (Quality)', r`$x = \dfrac{m_g}{m_f + m_g}$`, r`$x = 0$ (sat. liq.), $x = 1$ (sat. vap.)`)),
  span(4, F('Mixture Specific Properties', r`$y = y_f + x\,y_{fg}$`, r`$y \in \{v, u, h, s\},\ y_{fg} = y_g - y_f$`)),
  span(4, F('Subcooled Liquid Approx.', r`$h \approx h_f(T),\quad v \approx v_f(T)$`, r`compressed liquid at $P \gg P_{\text{sat}}(T)$`)),
)}
${MAP('P-v Saturation Dome for a Pure Substance', G.pvDomePlot, 'The critical point is the apex where saturated liquid and vapour lines merge (x is not defined). Wet-mixture properties vary linearly with x.')}
${box('tip', 'Key Idea — Steam Table Shortcut', r`<p>Always check saturation pressure/temperature first: if $T > T_{\text{sat}}(P)$ it is <b>superheated</b>; if $T < T_{\text{sat}}(P)$ it is <b>subcooled liquid</b>; only when $T = T_{\text{sat}}(P)$ use $x$.</p>`)}
${grid(2,
  DEF('Degrees of Freedom (Gibbs Phase Rule)', r`$P + F = C + 2$. For a single pure substance ($C=1$): single phase $\Rightarrow F=2$; two-phase mixture $\Rightarrow F=1$; triple point ($P=3$) $\Rightarrow F=0$.`),
  DEF('Critical Point of Water', r`$P_c = 22.06\ \text{MPa}$, $T_c = 373.95^\circ\text{C}$ ($647.1\ \text{K}$). Above $P_c$, there is no distinct phase boundary between liquid and vapour.`),
)}

${h3(5, 'Second Law of Thermodynamics (5 PYQs)')}
${C(r`<p>The First Law governs <b>quantity</b> of energy; the Second Law governs <b>quality</b> and <b>direction</b>. No heat engine can convert 100% of heat into work, and heat cannot flow spontaneously from a cold body to a hot body.</p>`)}
${VS(
  {
    title: 'Kelvin–Planck Statement (Heat Engine)',
    items: [
      'Impossible to construct a cyclic device producing net work while exchanging heat with a <b>single thermal reservoir</b>.',
      r`Rules out PMM-II (100% thermal efficiency).`,
      r`Requires at least two reservoirs: $T_H$ and $T_L$.`,
    ],
  },
  {
    title: 'Clausius Statement (Refrigerator / HP)',
    items: [
      'Impossible to construct a cyclic device that transfers heat from a colder body to a hotter body with <b>no external work input</b>.',
      r`Heat naturally flows from high $T$ to low $T$.`,
      r`Equivalent to Kelvin–Planck statement.`,
    ],
  },
)}
${bento(
  span(4, F('Heat Engine Efficiency', r`$\eta = \dfrac{W_{\text{net}}}{Q_H} = 1 - \dfrac{Q_L}{Q_H}$`, r`Carnot: $\eta_{\max} = 1 - \dfrac{T_L}{T_H}$`)),
  span(4, F('Refrigerator COP', r`$\text{COP}_R = \dfrac{Q_L}{W_{\text{in}}} = \dfrac{Q_L}{Q_H - Q_L}$`, r`Carnot: $\dfrac{T_L}{T_H - T_L}$`)),
  span(4, F('Heat Pump COP', r`$\text{COP}_{HP} = \dfrac{Q_H}{W_{\text{in}}} = \text{COP}_R + 1$`, r`Carnot: $\dfrac{T_H}{T_H - T_L}$`)),
)}
${MAP('T-s Diagram of a Reversible Carnot Cycle', G.tsCarnotPlot, 'The area enclosed by the rectangle is net work Wnet; total area below 1–2 is heat supplied QH = TH·Δs; area below 3–4 is heat rejected QL = TL·Δs.')}
${box('trap', 'Trap — Always Use Absolute Temperature (Kelvin)', r`<p>In every Carnot $\eta$ and COP formula, $T_H$ and $T_L$ <b>must be in Kelvin</b> ($\text{K} = ^\circ\text{C} + 273.15$). Using Celsius is the single most common Second Law blunder in GATE.</p>`)}

${h3(6, 'Entropy & Irreversibility (9 PYQs)')}
${C(r`<p>Entropy $S$ is an extensive <b>property</b> defined by $dS = (\delta Q / T)_{\text{rev}}$. By the <b>Clausius Inequality</b>, $\oint \delta Q / T \le 0$ for any cycle ($=$ reversible, $<$ irreversible, $>$ impossible).</p>`)}
${bento(
  span(6, F('Entropy Change & Generation', r`$dS = \dfrac{\delta Q}{T_b} + \delta S_{\text{gen}}, \qquad S_{\text{gen}} \ge 0$`, r`isolated system: $\Delta S_{\text{univ}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} \ge 0$`)),
  span(6, F('Gouy–Stodola Irreversibility', r`$I = T_0\,S_{\text{gen}} = W_{\text{rev}} - W_{\text{act}}$`, r`$T_0$: dead-state (ambient) temperature in K`)),
  span(6, F('Ideal Gas Entropy Change ($T\text{–}v$)', r`$\Delta s = c_v \ln\!\left(\dfrac{T_2}{T_1}\right) + R \ln\!\left(\dfrac{v_2}{v_1}\right)$`, r`constant specific heats assumed`)),
  span(6, F('Ideal Gas Entropy Change ($T\text{–}P$)', r`$\Delta s = c_p \ln\!\left(\dfrac{T_2}{T_1}\right) - R \ln\!\left(\dfrac{P_2}{P_1}\right)$`, r`reservoir at const $T$: $\Delta S = Q/T$`)),
)}
${DERIVE('Entropy Change for a Closed-System Process', [
  [r`$T\,ds = du + P\,dv$`, r`Substitute $du = c_v\,dT$ and $P = RT/v$`],
  [r`$\Delta s = c_v \ln\!\left(\dfrac{T_2}{T_1}\right) + R \ln\!\left(\dfrac{v_2}{v_1}\right)$`, r`Divide by $T$ and integrate $1 \to 2$`],
  [r`$\Delta s_{\text{sys}} = c_v \ln(T_2/T_1) > 0$`, r`Rigid insulated tank + stirrer ($v=C, Q=0$): <b>irreversible</b>`],
])}
${T('First & Second T-ds Equations (Valid for ANY Substance & Process)',
  ['Relation', 'Exact Differential Form', 'Common Application'],
  [
    [r`First $T\,ds$ Eq.`, r`$T\,ds = du + P\,dv$`, 'Closed-system & ideal-gas derivations'],
    [r`Second $T\,ds$ Eq.`, r`$T\,ds = dh - v\,dP$`, r`Pumps, turbines, compressors ($s=C \Rightarrow dh=v\,dP$)`],
  ],
)}

${h3(7, 'Rankine, Air-Standard & Refrigeration Cycles (29 PYQs)')}
${C(r`<p>Power and refrigeration cycles account for <b>43% of all GATE ME Thermodynamics PYQs</b>. Master the four ideal processes, state-point enthalpy relations, and the effects of reheat, regeneration, and pressure ratio.</p>`)}
${MAP('Ideal Rankine Cycle — Component Flow Schematic', G.rankineFlow, 'Working fluid circulates continuously through four steady-flow devices: Boiler → Turbine → Condenser → Pump.')}
${grid(2,
  MAP('Ideal Rankine Cycle (T-s Diagram)', G.rankineTsPlot, 'Pump (1→2) raises pressure in liquid region; Boiler (2→3) adds heat at const P; Turbine (3→4) expands isentropically; Condenser (4→1) rejects heat.'),
  MAP('Ideal VCRS Cycle (P-h Diagram)', G.vcrsPhPlot, 'Compressor (1→2) raises P & h; Condenser (2→3) rejects heat QH; Throttle (3→4) drops P isenthalpically (h3=h4); Evaporator (4→1) absorbs QL.'),
)}
${bento(
  span(6, F('Rankine Cycle Net Work & Efficiency', r`$W_{\text{net}} = W_T - W_P, \qquad \eta_{\text{Rankine}} = \dfrac{W_T - W_P}{Q_{\text{in}}}$`, r`$W_P = v_1(P_2 - P_1),\ W_T = h_3 - h_4$`)),
  span(6, F('VCRS COP & Condenser Heat', r`$\text{COP} = \dfrac{h_1 - h_4}{h_2 - h_1}, \qquad Q_H = Q_L + W_C$`, r`$Q_L = h_1 - h_4,\ W_C = h_2 - h_1$`)),
  span(4, F('Otto Cycle (Air-Standard)', r`$\eta_{\text{Otto}} = 1 - \dfrac{1}{r^{\gamma - 1}}$`, r`compression ratio $r = V_1 / V_2$`)),
  span(4, F('Diesel Cycle (Air-Standard)', r`$\eta_{\text{Diesel}} = 1 - \dfrac{1}{r^{\gamma-1}}\!\left[\dfrac{\rho^\gamma - 1}{\gamma(\rho - 1)}\right]$`, r`cutoff ratio $\rho = V_3 / V_2$`)),
  span(4, F('Brayton Cycle (Gas Turbine)', r`$\eta_{\text{Brayton}} = 1 - \dfrac{1}{r_p^{(\gamma-1)/\gamma}}$`, r`pressure ratio $r_p = P_2 / P_1$`)),
)}
${MAP('P-v Diagram: Otto vs. Diesel Cycle Comparison', G.ottoDieselPvPlot, 'For the same compression ratio r and heat input, ηOtto > ηDiesel. For the same peak pressure and peak temperature, ηDiesel > ηOtto.')}
${T('Rankine Cycle Modifications — Effect on Performance',
  ['Modification', 'Mean Temp. of Heat Addition ($T_m$)', 'Thermal Efficiency', 'Turbine Exit Quality ($x_4$)'],
  [
    ['Superheating', 'Increases', 'Increases', 'Increases (less erosion)'],
    ['Lowering Condenser $P$', 'Heat rejection $T$ drops', 'Increases', 'Decreases (more moisture)'],
    ['Increasing Boiler $P$', 'Increases', 'Increases (up to limit)', 'Decreases'],
    ['Reheating', 'Increases (usually)', 'May ↑ or ↓', 'Increases significantly'],
    ['Regeneration (FWH)', 'Increases sharply', 'Increases (closer to Carnot)', 'No change in $x_4$'],
  ],
)}

${h3(8, 'Worked Examples (PYQ-Style)')}
${box('tip', 'Shortcut — Problem-Solving Strategy', r`<p>Identify the system type (closed vs. open SFEE), list the known state properties, convert all temperatures to K, and apply unit-consistent kJ/kg balances.</p>`)}
${ex('Example 1 · Polytropic / Stirrer Work in Rigid Insulated Tank (NAT)',
  r`<p>1 kg of an ideal gas ($c_v = 750\ \text{J/(kg}\cdot\text{K)}$) at 1 bar and 300 K is inside a rigid, perfectly insulated tank. A stirrer performs 225 kJ of work on the gas. Find the final temperature $T_2$.</p>
  <p><b>Thought Process:</b> Rigid $\Rightarrow$ boundary work $= 0$; insulated $\Rightarrow Q = 0$. Stirrer work is work <i>in</i> ($W = -225\ \text{kJ}$). From First Law: $\Delta U = -W = m c_v (T_2 - T_1)$.</p>
  <p>$225\,000 = 1 \times 750 \times (T_2 - 300) \implies T_2 - 300 = 300$.</p>`,
  r`Final Temperature $T_2 = 600\ \text{K}$ ($326.85^\circ\text{C}$)`
)}
${ex('Example 2 · Second Law Feasibility Check (MCQ)',
  r`<p>A heat engine operates between $T_H = 1000\ \text{K}$ and $T_L = 100\ \text{K}$. Check if extracting $Q_H = 100\ \text{kJ}$ and producing $W = 92\ \text{kJ}$ is possible.</p>
  <p><b>Thought Process:</b> Compute the Carnot maximum efficiency: $\eta_{\text{Carnot}} = 1 - T_L / T_H = 1 - 100/1000 = 0.90$ ($90\%$).</p>
  <p>Proposed efficiency: $\eta = W / Q_H = 92 / 100 = 0.92$ ($92\% > 90\%$).</p>`,
  r`<b>Impossible</b> — violates the Second Law (Clausius inequality $> 0$).`
)}
${ex('Example 3 · Reversible Turbine Heat Loss & Work (NAT)',
  r`<p>Steam flows at $\dot{m} = 500\ \text{kg/s}$ with $h_1 = 3500\ \text{kJ/kg}$, $s_1 = 6.5\ \text{kJ/(kg}\cdot\text{K)}$ and exits at $h_2 = 2500\ \text{kJ/kg}$, $s_2 = 6.3\ \text{kJ/(kg}\cdot\text{K)}$. Reversible heat loss occurs at $T = 500\ \text{K}$. Find turbine power $\dot{W}$ in MW.</p>
  <p><b>Thought Process:</b> For a reversible process, $q = T(s_2 - s_1) = 500(6.3 - 6.5) = -100\ \text{kJ/kg}$ (heat lost).</p>
  <p>From SFEE: $w = (h_1 - h_2) + q = (3500 - 2500) - 100 = 900\ \text{kJ/kg}$.</p>`,
  r`$\dot{W} = 500 \times 900\ \text{kW} = 450\,000\ \text{kW} = \mathbf{450\ \text{MW}}$`
)}
${ex('Example 4 · Ideal VCRS Condenser Heat Rejection (NAT)',
  r`<p>An ideal VCRS using R-134a has $\text{COP} = 10$ and refrigeration capacity $Q_L = 150\ \text{kJ/kg}$. Find condenser heat rejection $Q_H$.</p>
  <p><b>Thought Process:</b> $\text{COP} = Q_L / W_C \implies W_C = 150 / 10 = 15\ \text{kJ/kg}$.</p>
  <p>Energy balance on the cycle: $Q_H = Q_L + W_C = 150 + 15$.</p>`,
  r`Condenser heat rejected $Q_H = \mathbf{165\ \text{kJ/kg}}$`
)}
${ex('Example 5 · Reheat Rankine Cycle Efficiency (NAT)',
  r`<p>In a reheat Rankine cycle, HP turbine work is $400\ \text{kJ/kg}$, LP turbine work is $850\ \text{kJ/kg}$, pump work is $10\ \text{kJ/kg}$, and thermal efficiency is $40\%$. Find total heat input $Q_{\text{in}}$.</p>
  <p><b>Thought Process:</b> $W_{\text{net}} = W_{T1} + W_{T2} - W_P = 400 + 850 - 10 = 1240\ \text{kJ/kg}$.</p>
  <p>$Q_{\text{in}} = W_{\text{net}} / \eta = 1240 / 0.40$.</p>`,
  r`Total heat supplied $Q_{\text{in}} = \mathbf{3100\ \text{kJ/kg}}$`
)}
${ex('Example 6 · Air-Standard Otto Cycle Efficiency (NAT)',
  r`<p>An Otto cycle has swept volume $V_s = 250\ \text{cm}^3$ and clearance volume $V_c = 35.7\ \text{cm}^3$ ($\gamma = 1.4$). Find thermal efficiency.</p>
  <p><b>Thought Process:</b> Compression ratio $r = (V_s + V_c)/V_c = (250 + 35.7)/35.7 \approx 8.0$.</p>
  <p>$\eta = 1 - 1 / r^{\gamma - 1} = 1 - 1 / 8^{0.4} = 1 - 1 / 2.297$.</p>`,
  r`$\eta_{\text{Otto}} \approx \mathbf{56.5\%}$`
)}

${h3(9, 'Last-Minute Checklist')}
${PTS('Exam-Day Checklist — GATE ME Thermodynamics', [
  r`Convert <b>every temperature to Kelvin</b> before using Carnot $\eta$, COP, ideal gas law, or entropy change.`,
  r`Check sign convention: $Q_{\text{in}} > 0$, $W_{\text{out}} > 0$; stirrer work is $W < 0$ (adds internal energy).`,
  r`In SFEE, convert velocity term $V^2/2$ from $\text{m}^2/\text{s}^2$ to $\text{kJ/kg}$ by dividing by <b>1000</b>.`,
  r`For wet steam/refrigerant: $y = y_f + x\,y_{fg}$; throttling is always <b>isenthalpic</b> ($h_1 = h_2$), never isentropic.`,
  r`Remember: $\text{COP}_{HP} = \text{COP}_R + 1$; for Rankine, $W_P = v_1(P_2 - P_1)$ (use $v_1$ in $\text{m}^3/\text{kg}$ and $\Delta P$ in $\text{kPa}$ for $\text{kJ/kg}$).`,
  r`For isolated system: $\Delta S_{\text{univ}} \ge 0$; reversible heat transfer $q = T\,\Delta s$.`,
])}
{{CTA}}
`
