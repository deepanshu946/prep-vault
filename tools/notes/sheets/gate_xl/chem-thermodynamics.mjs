// GATE XL0 Chemistry Ch 05: Chemical Thermodynamics
// Build and lint: node tools/notes/build_sheet.mjs chem/thermodynamics --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/chem-thermodynamics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete revision sheet for GATE XL0 Chemical Thermodynamics: zeroth and first laws, enthalpy and thermochemistry, Hess and Kirchhoff equations, second and third laws, entropy, Carnot engines, Gibbs and Helmholtz free energies, Maxwell relations, chemical potential, and Clausius–Clapeyron phase equilibria.',
  refs: ['Atkins & de Paula · Physical Chemistry', 'GATE XL0 · Compulsory Chemistry Syllabus (2016–2026)'],
  scope: '0th/1st law · U, H, Cp−Cv=R · isothermal/adiabatic/polytropic work · Hess & Kirchhoff · 2nd/3rd law · ΔS · Carnot · A, G & Maxwell square · μ, ΔG°=−RT ln K · Clausius–Clapeyron.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '13 PYQs (2016–2026)'],
  ['Subtopic Split', '1st Law 85% · 2nd Law 15%'],
  ['Format', '7 MCQ · 6 NAT'],
  ['Section', 'GATE XL0 · Compulsory Chemistry'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Conservation of energy (1st law) sets the heat–work balance; entropy and free energy (2nd/3rd laws) set direction and equilibrium.')}

${h3(1, 'Systems, Zeroth Law & First Law of Thermodynamics')}
${C(r`<p>Thermodynamics separates the <b>system</b> from its <b>surroundings</b> across a boundary. An <b>open</b> system exchanges both matter and energy; a <b>closed</b> system exchanges only energy; an <b>isolated</b> system exchanges neither. The <b>Zeroth Law</b> states that if $A$ is in thermal equilibrium with $C$ and $B$ is in thermal equilibrium with $C$, then $A$ and $B$ are in thermal equilibrium with each other—defining temperature $T$.</p>`)}
${grid(2,
  DEF('State Functions vs Path Functions', r`<b>State functions</b> ($U, H, S, A, G, P, V, T$) depend only on initial and final states: $\oint dX = 0$. <b>Path functions</b> ($q, w$) depend on the route taken between states.`),
  DEF('Extensive vs Intensive Properties', r`<b>Extensive</b> properties scale with mass/moles ($U, H, S, V, C_p, G$). <b>Intensive</b> properties are independent of size ($T, P, \rho, \mu, C_{p,m}, G_m$). Ratio of two extensive properties is intensive.`),
)}
${bento(
  span(6, F('First Law of Thermodynamics (IUPAC)', r`$\Delta U = q + w,\qquad dU = \delta q + \delta w$`, r`heat absorbed by system: $q > 0$; work done ON system: $w > 0$`)),
  span(6, F('Expansion Work ($P$–$V$ Work)', r`$\delta w = -P_{\text{ext}}\,dV \implies w = -\int_{V_1}^{V_2} P_{\text{ext}}\,dV$`, r`expansion ($dV > 0$) gives $w < 0$; compression gives $w > 0$`)),
  span(6, F('Internal Energy & Enthalpy', r`$H = U + PV,\qquad \Delta H = \Delta U + \Delta(PV)$`, r`for reactions with ideal gases: $\Delta H = \Delta U + \Delta n_g RT$`)),
  span(6, F('Heat Capacities & Mayer’s Relation', r`$C_V = (\partial U/\partial T)_V,\ C_P = (\partial H/\partial T)_P$<br>$C_P - C_V = nR$`, r`molar ideal gas: $C_{P,m}-C_{V,m}=R=8.314\ \text{J K}^{-1}\text{mol}^{-1}$`)),
)}
${box('trap', 'IUPAC Sign Convention Trap (GATE XL Favorite)', r`<p>In chemistry (IUPAC), work done <b>by</b> the system during expansion is <b>negative</b> ($w = -P_{\text{ext}}\Delta V$). Read carefully whether a GATE question asks for “work done <i>on</i> the system” ($+$) or “work done <i>by</i> the system” ($-$).</p>`)}

${h3(2, 'Ideal-Gas Processes & Work Comparison')}
${C(r`<p>For an ideal gas ($PV = nRT$), $U$ and $H$ depend <b>only on temperature</b>: $\Delta U = nC_{V,m}\Delta T$ and $\Delta H = nC_{P,m}\Delta T$ for <i>every</i> process (reversible or irreversible).</p>`)}
${SPLIT(G.pvWorkCompare, [
  F('Isothermal Reversible ($\\Delta T=0$)', r`$\Delta U=\Delta H=0,\quad q = -w = nRT\ln\!\dfrac{V_2}{V_1} = nRT\ln\!\dfrac{P_1}{P_2}$`, r`for doubling volume: $w_{\text{rev}} = -nRT\ln 2 \approx -0.693\,nRT$`),
  F('Isothermal Irreversible (Const $P_{\\text{ext}}$)', r`$w_{\text{irrev}} = -P_{\text{ext}}(V_2 - V_1)$`, r`if $P_{\text{ext}}=P_2$ and $V_2=2V_1$: $w_{\text{irrev}}=-0.5\,nRT\implies w_{\text{rev}}/w_{\text{irrev}}=2\ln 2\approx 1.386$`),
  F('Free Expansion (Vacuum, $P_{\\text{ext}}=0$)', r`$w = 0;\quad \text{if isothermal: } q=0,\ \Delta U=0$`, r`if adiabatic ($q=0$): $\Delta U = 0 \implies \Delta T = 0$ (ideal gas)`),
].join(''), 58)}
${MATRIX('Summary of Reversible Ideal-Gas Processes (Adiabatic Index $\\gamma = C_P/C_V$)',
  ['Process', 'Path Law', 'Work $w$ (on system)', 'Heat $q$ & $\\Delta U$'],
  [
    ['<b>Isochoric</b>', r`$V = \text{const}$`, r`$w = 0$`, r`$q_V = \Delta U = nC_{V,m}\Delta T$`],
    ['<b>Isobaric</b>', r`$P = \text{const}$`, r`$w = -P\Delta V = -nR\Delta T$`, r`$q_P = \Delta H = nC_{P,m}\Delta T$`],
    ['<b>Isothermal</b>', r`$PV = \text{const}$`, r`$w = -nRT\ln(V_2/V_1)$`, r`$q = -w,\quad \Delta U = 0$`],
    ['<b>Adiabatic</b>', r`$PV^\gamma = \text{const},\ TV^{\gamma-1}=\text{const}$`, r`$w = \Delta U = nC_{V,m}(T_2-T_1) = \dfrac{P_2V_2-P_1V_1}{\gamma-1}$`, r`$q = 0,\quad \Delta H = nC_{P,m}\Delta T$`],
    ['<b>Polytropic</b>', r`$PV^n = \text{const}\ (n\neq 1)$`, r`$w = \dfrac{P_2V_2-P_1V_1}{n-1}$`, r`$\Delta U = nC_{V,m}\Delta T,\quad q=\Delta U-w$`],
  ],
)}
${bento(
  span(4, F('Monatomic Gas', r`$C_{V,m}=\tfrac{3}{2}R,\ C_{P,m}=\tfrac{5}{2}R$<br>$\gamma = \tfrac{5}{3}\approx 1.67$`)),
  span(4, F('Diatomic (Rigid)', r`$C_{V,m}=\tfrac{5}{2}R,\ C_{P,m}=\tfrac{7}{2}R$<br>$\gamma = \tfrac{7}{5}=1.40$`)),
  span(4, F('Polyatomic (Non-linear)', r`$C_{V,m}=3R,\ C_{P,m}=4R$<br>$\gamma = \tfrac{4}{3}\approx 1.33$`)),
)}

${h3(3, 'Thermochemistry, Hess’s Law & Kirchhoff’s Equation')}
${C(r`<p>Standard state ($\circ$) means pure substance at $1\ \text{bar}$ (usually reported at $298.15\ \text{K}$). Elements in their most stable reference state (e.g., $\text{C(graphite)}$, $\text{O}_2(g)$, $\text{H}_2(g)$, $\text{P(white)}$) have $\Delta_f H^\circ = 0$.</p>`)}
${bento(
  span(6, F('Hess’s Law (Standard Reaction Enthalpy)', r`$\Delta_r H^\circ = \sum \nu_i \Delta_f H^\circ(\text{prod})$<br>$\qquad\quad - \sum \nu_j \Delta_f H^\circ(\text{react})$`, r`combustion data: $\Delta_r H^\circ = \sum \Delta_c H^\circ(\text{react}) - \sum \Delta_c H^\circ(\text{prod})$`)),
  span(6, F('Bond Enthalpy Approximation', r`$\Delta_r H^\circ \approx \sum BE(\text{broken})$<br>$\qquad\quad - \sum BE(\text{formed})$`, r`valid strictly for gas-phase species using average bond energies`)),
  span(12, F('Kirchhoff’s Equation (Temperature Dependence of $\\Delta H$)', r`$\Delta_r H^\circ(T_2) = \Delta_r H^\circ(T_1) + \int_{T_1}^{T_2} \Delta_r C_P^\circ\,dT \;\xrightarrow{\text{const }\Delta C_P}\; \Delta_r H^\circ(T_1) + \Delta_r C_P^\circ\,(T_2-T_1)$`, r`where $\Delta_r C_P^\circ = \sum \nu_i C_{P,m}^\circ(\text{prod}) - \sum \nu_j C_{P,m}^\circ(\text{react})$`)),
)}
${grid(2,
  STEPS('Fast Hess’s Law Strategy (GATE XL 2016, 2018, 2021, 2025)', [
    r`Write target reaction and list known $\Delta_f H^\circ$ or $\Delta_c H^\circ$ values.`,
    r`Reverse an equation $\implies$ flip sign of $\Delta H^\circ$.`,
    r`Multiply an equation by $k$ $\implies$ multiply $\Delta H^\circ$ by $k$.`,
    r`Check stoichiometric coefficients (e.g. $1\ \text{mol}$ vs $1\ \text{g}$ of $\text{P}_4\text{O}_{10}$).`,
  ]),
  box('key', 'Common Sign Traps in Thermochemistry', r`<p>Enthalpy of <b>combustion</b> ($\Delta_c H^\circ$) and <b>hydrogenation</b> ($\Delta_{\text{hyd}}H^\circ$) are always negative (exothermic). Enthalpy of <b>atomization</b> and <b>ionization</b> are always positive.</p>`),
)}

${h3(4, 'Second Law, Entropy (ΔS) & Third Law')}
${C(r`<p>The First Law forbids creating energy, but cannot tell which direction a process proceeds spontaneously. The <b>Second Law</b> introduces entropy $S$ as a state function: $\Delta S_{\text{univ}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} \ge 0$ (equality for reversible processes, strictly $>0$ for spontaneous/irreversible processes).</p>`)}
${bento(
  span(6, F('Entropy Change & Clausius Inequality', r`$dS = \dfrac{\delta q_{\text{rev}}}{T},\qquad \oint \dfrac{\delta q}{T} \le 0$`, r`for reversible heat transfer at const $T$: $\Delta S = q_{\text{rev}}/T$`)),
  span(6, F('General Ideal-Gas $\\Delta S$', r`$\Delta S = nC_{V,m}\ln(T_2/T_1) + nR\ln(V_2/V_1)$<br>$\quad\ = nC_{P,m}\ln(T_2/T_1) - nR\ln(P_2/P_1)$`, r`isothermal rev.: $\Delta S_{\text{sys}} = -\Delta S_{\text{surr}} = nR\ln(V_2/V_1)$`)),
  span(4, F('Phase Transition at Equil.', r`$\Delta_{\text{trs}} S = \dfrac{\Delta_{\text{trs}} H}{T_{\text{trs}}}$`, r`Trouton’s rule: $\Delta_{\text{vap}}S\approx 85\ \text{J K}^{-1}\text{mol}^{-1}$`)),
  span(4, F('Entropy of Mixing (Ideal Gases)', r`$\Delta_{\text{mix}}S = -nR\sum_i x_i\ln x_i > 0$`, r`independent of $T$ and $P$`)),
  span(4, F('Third Law of Thermodynamics', r`$S = 0\text{ at } T = 0\ \text{K}$`, r`for a perfectly ordered crystalline substance`)),
)}
${box('trap', 'Isolated vs Reversible Isothermal Entropy Trap (GATE XL 2018 Q25)', r`<p>If a reversible isothermal expansion occurs in contact with a thermal reservoir at $T$, then $\Delta S_{\text{sys}} = +nR\ln(V_2/V_1)$ and $\Delta S_{\text{surr}} = -nR\ln(V_2/V_1)$, so $\Delta S_{\text{univ}} = 0$. In contrast, for an <b>adiabatic free expansion</b> ($q=0$), $\Delta S_{\text{surr}}=0$ and $\Delta S_{\text{univ}}=\Delta S_{\text{sys}}=+nR\ln(V_2/V_1) > 0$.</p>`)}

${h3(5, 'Carnot Cycle & Thermodynamic Efficiency')}
${SPLIT(G.carnotCycle, [
  F('Carnot Efficiency (Max Possible)', r`$\eta = \dfrac{-W_{\text{net}}}{q_h} = \dfrac{q_h + q_c}{q_h} = 1 - \dfrac{T_c}{T_h}$`, r`$T_h, T_c$ <b>must be in Kelvin</b>! $\eta < 1$ always since $T_c > 0$`),
  F('Entropy Balance Over Cycle', r`$\dfrac{q_h}{T_h} + \dfrac{q_c}{T_c} = 0 \implies \dfrac{|q_c|}{|q_h|} = \dfrac{T_c}{T_h}$`, r`net work output: $|W_{\text{net}}| = \eta\,q_h$`),
  F('Refrigerator / Heat Pump COP', r`$\text{COP}_{\text{ref}} = \dfrac{T_c}{T_h - T_c},\qquad \text{COP}_{\text{HP}} = \dfrac{T_h}{T_h - T_c}$`, r`notice $\text{COP}_{\text{HP}} = \text{COP}_{\text{ref}} + 1$`),
].join(''), 58)}

${h3(6, 'Gibbs (G) & Helmholtz (A) Free Energies')}
${C(r`<p>To judge spontaneity using <b>system properties alone</b>, define the Helmholtz energy $A = U - TS$ (constant $T, V$) and the Gibbs energy $G = H - TS$ (constant $T, P$). Both decrease in spontaneous processes and reach a minimum at equilibrium.</p>`)}
${MAP('Spontaneity Matrix & Temperature Variation of $\\Delta G$', G.gibbsSpontaneity, 'In the GATE XL 2024 Q12-style plot of $G$ vs $T$ at constant $P$, the curve has negative slope ($-S$) and is concave down because $(\\partial^2 G/\\partial T^2)_P = -C_P/T < 0$.')}
${bento(
  span(6, F('Spontaneity Criteria', r`$\text{Const } T,V:\ \Delta A \le 0 \quad|\quad \text{Const } T,P:\ \Delta G \le 0$`, r`$-(\Delta A)_{T,V} = |w_{\text{max}}|$; $-(\Delta G)_{T,P} = |w_{\text{non-PV,max}}|$`)),
  span(6, F('Pressure & Temperature Dependence of $G$', r`$\left(\dfrac{\partial G}{\partial T}\right)_P = -S,\qquad \left(\dfrac{\partial G}{\partial P}\right)_T = V$`, r`for ideal gas at const $T$: $\Delta G = nRT\ln(P_2/P_1)$`)),
  span(12, F('Gibbs–Helmholtz Equation', r`$\left(\dfrac{\partial (\Delta G/T)}{\partial T}\right)_P = -\dfrac{\Delta H}{T^2} \implies \dfrac{\Delta G_2}{T_2} - \dfrac{\Delta G_1}{T_1} = -\Delta H\left(\dfrac{1}{T_1}-\dfrac{1}{T_2}\right)$`, r`useful for finding $\Delta G$ at a new temperature assuming constant $\Delta H$`)),
)}

${h3(7, 'Maxwell Relations & Guggenheim–Born Square')}
${C(r`<p>Because $U(S,V)$, $H(S,P)$, $A(T,V)$, and $G(T,P)$ are exact state functions, their mixed second partial derivatives are equal (Euler’s reciprocity theorem). The thermodynamic square encodes all four fundamental equations and all four Maxwell relations without memorization.</p>`)}
${MAP('Thermodynamic Square, Fundamental Differentials & Maxwell Relations', G.thermoSquare, 'Mnemonic around corners: <b>S</b>pecial <b>P</b>eople <b>T</b>ake <b>V</b>acations. Edges clockwise from top: <b>H</b>, <b>G</b>, <b>A</b>, <b>U</b>.')}
${grid(2,
  box('key', 'How to Read a Differential from the Square', r`<p>To write $dU$: stand on edge $U$, take the differentials of the two adjacent corners ($dS, dV$), and pair each with the corner across the diagonal ($T, P$). If the arrow points <b>away</b> from the corner, use $+$; if <b>toward</b>, use $-$.</p>`),
  box('key', 'How to Read a Maxwell Relation', r`<p>Pick any two adjacent corners as numerator and held-constant variable, then go opposite. E.g. $(\partial S/\partial V)_T = (\partial P/\partial T)_V$. Both sides have the same sign if the diagonal arrows are symmetric; otherwise flip sign.</p>`),
)}

${h3(8, 'Chemical Potential (μ), Equilibrium & Clausius–Clapeyron')}
${C(r`<p>For a multi-component system, the <b>chemical potential</b> of species $i$ is its partial molar Gibbs energy: $\mu_i = \left(\dfrac{\partial G}{\partial n_i}\right)_{T,P,n_{j\neq i}}$. Matter flows spontaneously from high $\mu$ to low $\mu$ until $\mu_i$ is uniform across all phases.</p>`)}
${bento(
  span(6, F('Chemical Potential of Ideal Gas / Solution', r`$\mu_i = \mu_i^\circ + RT\ln\left(\dfrac{P_i}{P^\circ}\right) = \mu_i^\circ + RT\ln a_i$`, r`Gibbs–Duhem equation at const $T,P$: $\sum_i n_i\,d\mu_i = 0$`)),
  span(6, F('Reaction Equilibrium & $\\Delta_r G^\\circ$', r`$\Delta_r G = \Delta_r G^\circ + RT\ln Q;\quad \Delta_r G^\circ = -RT\ln K_{\text{eq}}$`, r`at equilibrium: $\Delta_r G = 0$ and $Q = K_{\text{eq}}$`)),
  span(6, F('van ’t Hoff Equation ($K$ vs $T$)', r`$\ln\!\dfrac{K_2}{K_1} = -\dfrac{\Delta_r H^\circ}{R}\left(\dfrac{1}{T_2}-\dfrac{1}{T_1}\right)$`, r`exothermic ($\Delta H<0$): $K$ decreases as $T$ increases`)),
  span(6, F('Clapeyron Equation (Exact, Any Phase)', r`$\dfrac{dP}{dT} = \dfrac{\Delta_{\text{trs}} S}{\Delta_{\text{trs}} V} = \dfrac{\Delta_{\text{trs}} H}{T\,\Delta_{\text{trs}} V}$`, r`for water melting, $\Delta_{\text{fus}}V<0 \implies dP/dT<0$`)),
  span(12, F('Clausius–Clapeyron Equation (Liquid/Solid $\\leftrightarrow$ Vapor)', r`$\ln\!\dfrac{P_2}{P_1} = -\dfrac{\Delta_{\text{vap}} H}{R}\left(\dfrac{1}{T_2}-\dfrac{1}{T_1}\right) = \dfrac{\Delta_{\text{vap}} H}{R}\left(\dfrac{T_2-T_1}{T_1 T_2}\right)$`, r`assumes vapor behaves ideally, $V_g \gg V_l$, and $\Delta_{\text{vap}}H$ is constant over $[T_1, T_2]$`)),
)}

${h3(9, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Isothermal Reversible Work (GATE XL 2024 Q18)', r`<p>One mole of an ideal gas expands isothermally and reversibly to double its volume. If the expansion work done <i>by</i> the system is $1728.85\ \text{J}$, find the temperature $T$ ($R=8.314\ \text{J K}^{-1}\text{mol}^{-1}$).</p><p><b>Solution:</b> $|w_{\text{rev}}| = nRT\ln(V_2/V_1) = 1\times 8.314\times T\times\ln 2$. Thus $T = \dfrac{1728.85}{8.314\times 0.693147}$.<br><b>Bonus ratio:</b> If expanded irreversibly against $P_{\text{ext}}=P_2$, $w_{\text{rev}}/w_{\text{irrev}} = 2\ln 2 \approx 1.386$.</p>`, r`Answer: $T \approx \mathbf{300.0\ \text{K}}$`),
  ex('Example 2 · Entropy of Surroundings (GATE XL 2018 Q25)', r`<p>One mole of He gas undergoes a reversible isothermal expansion at $25\,^\circ\text{C}$ from $2.0\ \text{L}$ to $10.0\ \text{L}$. Find $\Delta S_{\text{surr}}$ ($R=8.314\ \text{J K}^{-1}\text{mol}^{-1}$).</p><p><b>Solution:</b> For a reversible isothermal process, $\Delta S_{\text{univ}}=0$, so $\Delta S_{\text{surr}}=-\Delta S_{\text{sys}}=-nR\ln(V_2/V_1)=-1\times 8.314\times\ln(10/2)=-8.314\times 1.60944$.</p>`, r`Answer: $\Delta S_{\text{surr}} \approx \mathbf{-13.38\ \text{J K}^{-1}}$`),
)}
${grid(2,
  ex('Example 3 · Kirchhoff’s Equation $\\Delta H^\\circ(T_2)$', r`<p>For a reaction at $298\ \text{K}$, $\Delta_r H^\circ = -92.2\ \text{kJ mol}^{-1}$ and constant $\Delta_r C_P^\circ = -50.0\ \text{J K}^{-1}\text{mol}^{-1}$. Estimate $\Delta_r H^\circ$ at $498\ \text{K}$.</p><p><b>Solution:</b> $\Delta T = 498-298 = 200\ \text{K}$. Convert $\Delta_r C_P^\circ = -0.050\ \text{kJ K}^{-1}\text{mol}^{-1}$.<br>$\Delta_r H^\circ(498) = -92.2 + (-0.050)(200) = -92.2 - 10.0$.</p>`, r`Answer: $\Delta_r H^\circ(498\ \text{K}) = \mathbf{-102.2\ \text{kJ mol}^{-1}}$`),
  ex('Example 4 · Equilibrium Constant from $\\Delta G^\\circ$ (GATE XL 2022 Q26)', r`<p>For 1-butene $\rightleftharpoons$ trans-2-butene at $27\,^\circ\text{C}$ ($300\ \text{K}$), $\Delta_f G^\circ$ values are $+71.39$ and $+63.06\ \text{kJ mol}^{-1}$. Find $K_{\text{eq}}$ ($R=8.314\ \text{J K}^{-1}\text{mol}^{-1}$).</p><p><b>Solution:</b> $\Delta_r G^\circ = 63.06 - 71.39 = -8.33\ \text{kJ mol}^{-1} = -8330\ \text{J mol}^{-1}$.<br>$\ln K = -\Delta_r G^\circ/(RT) = 8330 / (8.314\times 300) = 3.33975 \implies K = e^{3.33975}$.</p>`, r`Answer: $K_{\text{eq}} \approx \mathbf{28.2}$`),
)}
${grid(2,
  ex('Example 5 · Clausius–Clapeyron Vapor Pressure', r`<p>Water boils at $P_1 = 1.0\ \text{atm}$ at $T_1 = 373\ \text{K}$. Given $\Delta_{\text{vap}}H = 40.7\ \text{kJ mol}^{-1}$, find the vapor pressure $P_2$ at $T_2 = 353\ \text{K}$ ($80\,^\circ\text{C}$).</p><p><b>Solution:</b> $\ln(P_2/P_1) = -\dfrac{40700}{8.314}\left(\dfrac{1}{353}-\dfrac{1}{373}\right) = -4895.36\times(0.000151897) = -0.74359$.<br>$P_2 = 1.0\times e^{-0.74359}$.</p>`, r`Answer: $P_2 \approx \mathbf{0.475\ \text{atm}}$`),
  ex('Example 6 · Carnot Engine Efficiency & Work', r`<p>A reversible Carnot engine operates between $T_h = 600\ \text{K}$ and $T_c = 300\ \text{K}$, absorbing $q_h = 1200\ \text{J}$ per cycle. Find its efficiency $\eta$ and net work output $|W_{\text{net}}|$.</p><p><b>Solution:</b> $\eta = 1 - T_c/T_h = 1 - 300/600 = 0.50\ (50\%)$.<br>Net work output: $|W_{\text{net}}| = \eta\,q_h = 0.50\times 1200\ \text{J} = 600\ \text{J}$; heat rejected $|q_c| = 600\ \text{J}$.</p>`, r`Answer: $\eta = \mathbf{50\%},\ |W_{\text{net}}| = \mathbf{600\ \text{J}}$`),
)}

${h3(10, 'Last-Minute Exam Checklist & Dimensional Sanity')}
${grid(2,
  DIMCHK('Unit Checks Before Boxing NAT Answers', [
    r`Always convert $\Delta H$ and $\Delta G$ from <b>kJ</b> to <b>J</b> when pairing with $R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$.`,
    r`Always convert temperature from $^\circ\text{C}$ to <b>Kelvin</b> ($T = t + 273.15$ or $273$ as given).`,
    r`In $\Delta_r G^\circ = -RT\ln K$, a negative $\Delta_r G^\circ$ must yield $K > 1$.`,
  ]),
  PTS('Quick Recall Formulas', [
    r`First law: $\Delta U = q + w$; $w = -\int P_{\text{ext}}\,dV$; $\Delta H = \Delta U + \Delta n_g RT$.`,
    r`Isothermal doubling: $w_{\text{rev}} = -nRT\ln 2$; $w_{\text{rev}}/w_{\text{irrev}} = 2\ln 2 \approx 1.386$.`,
    r`Second law: $\Delta S_{\text{univ}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} \ge 0$; $\eta_{\text{Carnot}} = 1 - T_c/T_h$.`,
    r`Equilibrium: $\Delta_r G^\circ = -RT\ln K$; $\ln(P_2/P_1) = -\frac{\Delta_{\text{vap}}H}{R}(\frac{1}{T_2}-\frac{1}{T_1})$.`,
  ]),
)}
{{CTA}}`
