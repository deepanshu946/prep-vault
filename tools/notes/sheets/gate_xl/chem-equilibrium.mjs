// GATE XL0 Chemistry Ch 04: Equilibria & Solutions
// Build and lint: node tools/notes/build_sheet.mjs chem/equilibrium --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/chem-equilibrium.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A quantitative revision sheet covering solution concentration units, chemical equilibrium ($K_p, K_c, K_x$, Le Chatelier, van ’t Hoff), aqueous acid–base equilibria (weak acids, polyprotic speciation, hydrolysis, buffers, titrations), solubility product ($K_{sp}$ & common ion), and colligative properties (Raoult’s law, $\\Delta T_b, \\Delta T_f, \\pi$, van ’t Hoff factor $i$).',
  refs: ['GATE XL0 Official Syllabus · Equilibria & Solutions', 'Atkins & de Paula · Physical Chemistry', 'Puri, Sharma & Pathania · Physical Chemistry'],
  scope: 'concentration · Kp/Kc/Kx & van ’t Hoff · acids–bases, buffers & titrations · Ksp & selective precipitation · colligative properties.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Exam Weight', '15 PYQs (2016–2026) · Compulsory XL0'],
  ['PYQ Split', 'Acids–Bases 53% · Colligative 27% · Solubility 20%'],
  ['Question Format', '11 NAT · 3 MCQ · 1 MSQ'],
  ['High-Yield Focus', 'pH & Buffers · Ksp · ΔTb/ΔTf/π'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every equilibrium constant ($K_p, K_c, K_a, K_b, K_{sp}$) is governed by $\\Delta G^\\circ = -RT\\ln K$; colligative properties depend on solute particle count ($i \\cdot m$).')}

${h3(1, 'Concentration Units & Stoichiometry in Solutions')}
${C(r`<p>Solution equilibria and colligative laws rely on choosing the right concentration scale. Volume-based scales (<b>M</b>, <b>N</b>) change with temperature due to thermal expansion, whereas mass-based scales (<b>m</b>, <b>X</b>, % w/w) are <b>temperature-independent</b>.</p>`)}
${bento(
  span(6, F('Molarity (M) & Normality (N)', r`$M = \dfrac{n_{\text{solute}}}{V_{\text{soln (L)}}} = \dfrac{10\,d\,(\%\text{w/w})}{M_B},\quad N = n_f \cdot M$`, r`temperature-dependent; $d$ in $\text{g mL}^{-1}$`)),
  span(6, F('Molality (m) & Mole Fraction (X)', r`$m = \dfrac{n_{\text{solute}}}{w_{\text{solvent (kg)}}},\quad X_B = \dfrac{n_B}{n_A + n_B}$`, r`temperature-independent; used in $\Delta T_b, \Delta T_f$, Raoult`)),
  span(6, F('Molarity ↔ Molality Conversion', r`$m = \dfrac{1000\,M}{1000\,d - M \cdot M_B}$`, r`$d$ = solution density ($\text{g mL}^{-1}$), $M_B$ = molar mass ($\text{g mol}^{-1}$)`)),
  span(6, F('Dilution & Mixing Laws', r`$M_1 V_1 = M_2 V_2,\quad M_{\text{mix}} = \dfrac{M_1 V_1 + M_2 V_2}{V_1 + V_2}$`, r`moles are conserved upon adding pure solvent`)),
)}
${MATRIX('Quick Comparison of Concentration Units',
  ['Unit', 'Symbol & Definition', 'SI / Common Unit', 'Temp. Dependent?'],
  [
    ['<b>Molarity</b>', r`$n_B / V_{\text{soln}}$`, r`$\text{mol L}^{-1}$ ($\text{M}$)`, 'Yes'],
    ['<b>Molality</b>', r`$n_B / w_{\text{solvent}}$`, r`$\text{mol kg}^{-1}$ ($\text{m}$)`, 'No'],
    ['<b>Mole fraction</b>', r`$n_B / (n_A + n_B)$`, 'Dimensionless', 'No'],
    ['<b>Normality</b>', r`$\text{eq. of solute} / V_{\text{soln}}$`, r`$\text{eq L}^{-1}$ ($\text{N}$)`, 'Yes'],
  ],
)}
${box('trap', 'Trap — Dilute Aqueous Solutions', r`<p>Only for very dilute aqueous solutions ($d \approx 1.0\text{ g mL}^{-1}$) is $M \approx m$. For concentrated solutions or organic solvents (like benzene, $d \approx 0.876\text{ g mL}^{-1}$), always use exact density $d$.</p>`)}

${h3(2, 'Chemical Equilibrium, Le Chatelier & van ’t Hoff Equation')}
${C(r`<p>For a reversible gas-phase reaction $aA + bB \rightleftharpoons cC + dD$ with $\Delta n_g = (c+d) - (a+b)$, equilibrium is reached when the Gibbs free energy reaches a minimum ($\Delta_r G = 0$) and the reaction quotient $Q$ equals the equilibrium constant $K$.</p>`)}
${bento(
  span(6, F('Kp, Kc & Kx Relations', r`$K_p = K_c\,(RT)^{\Delta n_g},\quad K_p = K_x\,P^{\Delta n_g}$`, r`use $R = 0.08206\text{ L atm mol}^{-1}\text{ K}^{-1}$ when $P$ is in atm`)),
  span(6, F('Thermodynamics of Equilibrium', r`$\Delta_r G = \Delta_r G^\circ + RT\ln Q,\quad \Delta_r G^\circ = -RT\ln K$`, r`$Q \lt K$: forward · $Q = K$: eq. · $Q \gt K$: reverse`)),
  span(12, F('Integrated van ’t Hoff Equation (Constant $\\Delta H^\\circ$)', r`$\ln\!\left(\dfrac{K_2}{K_1}\right) = -\dfrac{\Delta H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right) = \dfrac{\Delta H^\circ}{R}\left(\dfrac{T_2 - T_1}{T_1 T_2}\right)$`, r`slope of $\ln K$ vs $1/T$ is $-\Delta H^\circ/R$ (use $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$)`)),
)}
${SPLIT(G.vantHoffPlot, [
  STEPS('Le Chatelier Response Matrix', [
    r`<b>Add reactant / remove product:</b> shifts forward ($Q \lt K$).`,
    r`<b>Increase $P$ (lower $V$):</b> shifts toward fewer moles of gas ($\Delta n_g \lt 0$).`,
    r`<b>Increase $T$:</b> endothermic ($\Delta H^\circ \gt 0$) shifts forward ($K\uparrow$); exothermic shifts reverse ($K\downarrow$).`,
    r`<b>Inert gas at constant $V$:</b> no shift. At constant $P$: shifts toward more gas moles ($\Delta n_g \gt 0$).`,
    r`<b>Catalyst:</b> speeds both directions equally; <b>does not change $K$</b>.`,
  ]),
].join(''), 58)}
${box('key', 'Manipulating Equilibrium Constants', r`<p>Reversing a reaction inverts $K \to 1/K$. Multiplying stoichiometry by $n$ raises $K \to K^n$. Adding two equations multiplies their constants: $K_{\text{net}} = K_1 K_2$. Pure solids and pure liquids have activity $= 1$ and are omitted from $K$.</p>`)}

${h3(3, 'Acids, Bases, Polyprotic Speciation & Salt Hydrolysis')}
${C(r`<p>In water, autoionization gives $K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}$ at $25\,^\circ\text{C}$, so $\text{pH} + \text{pOH} = \text{p}K_w$. Because autoionization is endothermic, $K_w$ <b>increases with temperature</b>, lowering neutral pH (e.g., at $40\,^\circ\text{C}$, $K_w = 2.92\times 10^{-14} \implies \text{pH}_{\text{neutral}} = 6.77$).</p>`)}
${bento(
  span(6, F('Weak Acid / Base & Ostwald Dilution', r`$K_a = \dfrac{C\alpha^2}{1-\alpha} \approx C\alpha^2,\quad [\text{H}^+] = \sqrt{K_a C}$`, r`valid when $\alpha \le 0.05$; from conductivity $\alpha = \Lambda_m / \Lambda_m^\circ$`)),
  span(6, F('Conjugate Pair & Strong-Acid Mixing', r`$K_a \cdot K_b = K_w,\quad \text{p}K_a + \text{p}K_b = \text{p}K_w$`, r`mixing pH 4 & pH 10 (equal vol) gives exact neutrality: pH $= 7.0$`)),
  span(12, F('Exact pH of Ultra-Dilute Strong Acid ($C \\le 10^{-6}\\text{ M}$)', r`$[\text{H}^+]^2 - C[\text{H}^+] - K_w = 0 \implies [\text{H}^+] = \dfrac{C + \sqrt{C^2 + 4K_w}}{2}$`, r`for $10^{-8}\text{ M HCl}$: $[\text{H}^+] = 1.05\times 10^{-7}\text{ M} \implies \mathbf{\text{pH} = 6.98}$ (never pH 8!)`)),
)}
${MATRIX('Salt Hydrolysis Summary (25 °C, Concentration C)',
  ['Salt Type (Example)', 'Hydrolysis Constant $K_h$', 'Degree $h$', 'pH Formula'],
  [
    ['SA + SB (NaCl)', 'None', '0', r`$7.0$ (neutral)`],
    ['WA + SB (CH₃COONa)', r`$K_w / K_a$`, r`$\sqrt{K_w/(K_a C)}$`, r`$7 + \tfrac{1}{2}(\text{p}K_a + \log C)$`],
    ['SA + WB (NH₄Cl)', r`$K_w / K_b$`, r`$\sqrt{K_w/(K_b C)}$`, r`$7 - \tfrac{1}{2}(\text{p}K_b + \log C)$`],
    ['WA + WB (CH₃COONH₄)', r`$K_w / (K_a K_b)$`, r`$\sqrt{K_w/(K_a K_b)}$`, r`$7 + \tfrac{1}{2}(\text{p}K_a - \text{p}K_b)$`],
  ],
)}
${SPLIT(G.bjerrumSpeciation, [
  DEF('Diprotic Acid $\\text{H}_2\\text{A}$ Fractional Species', r`Let $D = [\text{H}^+]^2 + K_{a1}[\text{H}^+] + K_{a1}K_{a2}$. Then $\alpha_0 = \dfrac{[\text{H}^+]^2}{D}$, $\alpha_1 = \dfrac{K_{a1}[\text{H}^+]}{D}$, $\alpha_2 = \dfrac{K_{a1}K_{a2}}{D}$ with $\alpha_0+\alpha_1+\alpha_2 = 1$.`),
  F('Amphiprotic Salt (e.g. NaHCO₃, NaH₂PO₄)', r`$\text{pH} \approx \dfrac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$`, r`independent of concentration in the intermediate region`),
  box('key', 'Physiological Phosphate Buffer', r`<p>At blood pH $7.4$, the dominant equilibrium is $\text{H}_2\text{PO}_4^- \rightleftharpoons \text{H}^+ + \text{HPO}_4^{2-}$ ($\text{p}K_{a2} = 7.20$), so the major species are $\text{H}_2\text{PO}_4^-$ and $\text{HPO}_4^{2-}$.</p>`),
].join(''), 58)}

${h3(4, 'Buffers, Henderson–Hasselbalch & Acid–Base Titrations')}
${C(r`<p>A <b>buffer</b> resists pH change upon addition of small amounts of strong acid or base. It consists of a weak acid and its conjugate base (or a weak base and its conjugate acid). Maximum buffer capacity occurs when $[\text{A}^-] = [\text{HA}]$, i.e., at $\text{pH} = \text{p}K_a$.</p>`)}
${bento(
  span(6, F('Henderson–Hasselbalch (Acidic Buffer)', r`$\text{pH} = \text{p}K_a + \log_{10}\!\dfrac{[\text{A}^-]}{[\text{HA}]}$`, r`effective buffer range: $\text{p}K_a \pm 1$ (ratio $0.1$ to $10$)`)),
  span(6, F('Basic Buffer & Buffer Capacity', r`$\text{pOH} = \text{p}K_b + \log_{10}\!\dfrac{[\text{BH}^+]}{[\text{B}]},\quad \beta = \dfrac{dn_{\text{base}}}{d(\text{pH})}$`, r`$\beta$ is maximized at $\text{pH}=\text{p}K_a$ and higher total concentration`)),
)}
${SPLIT(G.titrationCurves, [
  DEF('Indicator Selection Rule', r`An acid–base indicator ($\text{HIn} \rightleftharpoons \text{H}^+ + \text{In}^-$) changes color over $\text{pH} = \text{p}K_{\text{In}} \pm 1$. Choose an indicator whose transition range lies on the <b>steep vertical jump</b> at equivalence.`),
  MATRIX('Common Indicators',
    ['Indicator', 'pH Range', 'Best For'],
    [
      ['Methyl orange', '3.1 – 4.4', 'SA vs WB'],
      ['Bromothymol blue', '6.0 – 7.6', 'SA vs SB'],
      ['Phenolphthalein', '8.2 – 10.0', 'WA vs SB, SA vs SB'],
    ],
  ),
].join(''), 59)}

${h3(5, 'Solubility Product (Ksp), Common Ion & Selective Precipitation')}
${C(r`<p>For a sparingly soluble salt $A_x B_y(s) \rightleftharpoons x A^{y+}(aq) + y B^{x-}(aq)$ with molar solubility $S$ ($\text{mol L}^{-1}$), the solubility product is $K_{sp} = [A^{y+}]^x [B^{x-}]^y = x^x y^y S^{x+y}$. To convert to $\text{g L}^{-1}$, multiply $S$ by the molar mass.</p>`)}
${MATRIX('Stoichiometry Table: Relating Solubility S and Ksp',
  ['Salt Type', 'Example', '$K_{sp}$ in terms of $S$', 'Solve for $S$'],
  [
    ['AB (1:1)', 'AgCl, BaSO₄', r`$S^2$`, r`$\sqrt{K_{sp}}$`],
    ['AB₂ / A₂B (1:2)', 'Mg(OH)₂, Ag₂CrO₄', r`$4S^3$`, r`$(K_{sp}/4)^{1/3}$`],
    ['AB₃ (1:3)', 'Fe(OH)₃, Al(OH)₃', r`$27S^4$`, r`$(K_{sp}/27)^{1/4}$`],
    ['A₃B₂ (3:2)', 'Ca₃(PO₄)₂', r`$108S^5$`, r`$(K_{sp}/108)^{1/5}$`],
  ],
)}
${bento(
  span(6, F('Precipitation Criterion (Qsp vs Ksp)', r`$Q_{sp}\lt K_{sp}$: unsat. · $Q_{sp}\gt K_{sp}$: ppt.`, r`use <b>diluted</b> post-mixing concentrations`)),
  span(6, F('Common Ion Effect', r`In $c\text{ M}$ common ion: $K_{sp} = [A](c + [B]) \approx [A]\cdot c$`, r`common ion always <b>suppresses</b> solubility $S$ (e.g., $\text{OH}^-$ suppresses $\text{Mg(OH)}_2$)`)),
)}
${grid(2,
  STEPS('Selective Precipitation Workflow', [
    r`Write $K_{sp}$ for each competing salt (e.g. AgCl vs AgI).`,
    r`Find minimum $[\text{Ag}^+]$ needed to start precipitating each anion: $[\text{Ag}^+] = K_{sp}/[\text{X}^-]$.`,
    r`The salt requiring the <b>lower</b> $[\text{Ag}^+]$ precipitates first.`,
  ]),
  box('trap', 'Trap — pH Effect on Solubility', r`<p>Salts of weak-acid anions ($\text{CO}_3^{2-}, \text{S}^{2-}, \text{PO}_4^{3-}$) and hydroxides ($\text{Mg(OH)}_2$) become <b>more soluble in acid</b> because $\text{H}^+$ removes the anion via protonation.</p>`),
)}

${h3(6, 'Raoult’s Law & Colligative Properties')}
${C(r`<p><b>Colligative properties</b> depend solely on the <i>number</i> of solute particles, not their chemical identity. For electrolytes that dissociate into $\nu$ ions with degree of dissociation $\alpha$, multiply the ideal formula by the <b>van ’t Hoff factor</b> $i = 1 + (\nu - 1)\alpha$ (for association of $n$ molecules, $i = 1 - \alpha + \alpha/n$).</p>`)}
${bento(
  span(6, F('Raoult’s Law & RLVP', r`$P_A = X_A P_A^\circ,\quad \dfrac{P_A^\circ - P_A}{P_A^\circ} = i\,X_B \approx \dfrac{i\,n_B}{n_A}$`, r`ideal binary solution obeys $P_{\text{total}} = X_A P_A^\circ + X_B P_B^\circ$`)),
  span(6, F('Boiling-Point Elevation & Freezing-Point Depression', r`$\Delta T_b = i\,K_b\,m,\quad \Delta T_f = i\,K_f\,m$`, r`$K_b = \dfrac{R T_b^2 M_A}{1000\,\Delta H_{\text{vap}}},\quad K_f = \dfrac{R T_f^2 M_A}{1000\,\Delta H_{\text{fus}}}$`)),
  span(6, F('Osmotic Pressure ($\\pi$) — Best for Macromolecules', r`$\pi = i\,C\,R\,T = i\,\dfrac{w_B}{M_B V}\,R\,T$`, r`use $R = 0.08206\text{ L atm mol}^{-1}\text{ K}^{-1}$, $V$ in L, $T$ in K`)),
  span(6, F('van ’t Hoff Factor & Abnormal Molar Mass', r`$i = \dfrac{M_{\text{normal}}}{M_{\text{observed}}} = \dfrac{\Delta T_{\text{obs}}}{\Delta T_{\text{ideal}}}$`, r`ideal values: NaCl ($i=2$), $\text{Na}_2\text{SO}_4$ ($i=3$), $\text{AlCl}_3$ ($i=4$)`)),
)}
${SPLIT(G.phaseColligative, [
  DEF('Why $\\pi$ Measures Protein Molar Mass', r`A $1\text{ g L}^{-1}$ protein ($M\approx 50\text{ kDa}$) gives a tiny $\Delta T_f \approx 4\times 10^{-5}\text{ K}$ (unmeasurable), but an easily measurable osmotic pressure $\pi \approx 0.37\text{ mmHg}$.`),
  DIMCHK('Unit Checks in Colligative Formulas', [
    r`In $K_b = R T_b^2 M_A / \Delta H_{\text{vap}}$: if $M_A$ is in $\text{kg mol}^{-1}$, no factor of $1000$ is needed.`,
    r`In $\Delta T_b = i K_b m$: $K_b$ is in $\text{K kg mol}^{-1}$ (for water, $K_b = 0.51$, $K_f = 1.86$).`,
    r`In $\pi = iCRT$: $1\text{ atm} = 1.01325\text{ bar} = 760\text{ torr}$.`,
  ]),
].join(''), 58)}

${h3(7, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Buffer pH & Ka (GATE XL 2019)', r`<p>A $1.0\text{ L}$ buffer contains $0.2\text{ mol CH}_3\text{COOH}$ and $0.3\text{ mol CH}_3\text{COONa}$ at $\text{pH} = 5.0$. Find $K_a$.</p><p><b>Solution:</b> Using Henderson–Hasselbalch: $5.0 = \text{p}K_a + \log_{10}(0.3/0.2) = \text{p}K_a + 0.1761 \implies \text{p}K_a = 4.8239$. Thus $K_a = 10^{-4.8239}$.</p>`, r`Answer: $K_a = \mathbf{1.50 \times 10^{-5}}$`),
  ex('Example 2 · Salt Hydrolysis pH', r`<p>Calculate the pH of $0.10\text{ M CH}_3\text{COONa}$ at $25\,^\circ\text{C}$, given $K_a(\text{CH}_3\text{COOH}) = 1.8 \times 10^{-5}$ ($\text{p}K_a = 4.745$).</p><p><b>Solution:</b> WA + SB salt: $\text{pH} = 7 + \tfrac{1}{2}(\text{p}K_a + \log_{10} C) = 7 + \tfrac{1}{2}(4.745 + \log_{10} 0.10) = 7 + \tfrac{1}{2}(3.745)$.</p>`, r`Answer: $\text{pH} = \mathbf{8.87}$`),
)}
${grid(2,
  ex('Example 3 · Ksp with Common Ion (GATE XL 2018 Ext.)', r`<p>Given $K_{sp}[\text{Mg(OH)}_2] = 5.6 \times 10^{-11}$ ($M = 58.3\text{ g mol}^{-1}$). Find its molar solubility $S$ in (a) pure water and (b) $0.01\text{ M NaOH}$.</p><p><b>Solution:</b> (a) $4S^3 = 5.6\times 10^{-11} \implies S = (1.4\times 10^{-11})^{1/3} = 2.41\times 10^{-4}\text{ M}$ ($1.41\times 10^{-2}\text{ g L}^{-1}$). (b) In $0.01\text{ M OH}^-$: $S(0.01)^2 = 5.6\times 10^{-11}$.</p>`, r`Answer: (a) $\mathbf{2.41\times 10^{-4}\text{ M}}$, (b) $\mathbf{5.60\times 10^{-7}\text{ M}}$`),
  ex('Example 4 · Osmotic Pressure Molar Mass of Protein', r`<p>A $1.0\text{ g}$ sample of a protein in $100\text{ mL}$ water exerts $\pi = 2.46 \times 10^{-3}\text{ atm}$ at $300\text{ K}$. Find its molar mass ($R = 0.08206\text{ L atm mol}^{-1}\text{ K}^{-1}$).</p><p><b>Solution:</b> $M = \dfrac{wRT}{\pi V} = \dfrac{1.0 \times 0.08206 \times 300}{2.46\times 10^{-3} \times 0.100} = \dfrac{24.618}{2.46\times 10^{-4}}$.</p>`, r`Answer: $M \approx \mathbf{1.00 \times 10^5\text{ g mol}^{-1}}$`),
)}
${grid(2,
  ex('Example 5 · Kp–Kc Relation', r`<p>For $\text{N}_2\text{O}_4(g) \rightleftharpoons 2\,\text{NO}_2(g)$, $K_c = 4.63 \times 10^{-3}\text{ mol L}^{-1}$ at $298\text{ K}$. Calculate $K_p$ (in atm).</p><p><b>Solution:</b> $\Delta n_g = 2 - 1 = +1$. $K_p = K_c(RT)^{\Delta n_g} = 4.63\times 10^{-3} \times (0.08206 \times 298)^1 = 4.63\times 10^{-3} \times 24.454$.</p>`, r`Answer: $K_p = \mathbf{0.113\text{ atm}}$`),
  ex('Example 6 · Ultra-Dilute Acid & ΔTf Ratio (GATE XL 2023/2026)', r`<p>(a) Find pH of $10^{-8}\text{ M HCl}$. (b) Find ratio $\Delta T_1/\Delta T_2$ of $\Delta T_f$ for ideal $0.1\text{ m NaCl}$ and $0.1\text{ m Na}_2\text{SO}_4$.</p><p><b>Solution:</b> (a) $[\text{H}^+] = \frac{10^{-8}+\sqrt{10^{-16}+4\times 10^{-14}}}{2} = 1.051\times 10^{-7}\text{ M} \implies -\log_{10}[\text{H}^+]$. (b) $\Delta T_1/\Delta T_2 = i_1/i_2 = 2/3$.</p>`, r`Answer: (a) $\mathbf{6.98}$, (b) $\mathbf{0.67}$`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Check units: $K_p = K_c(RT)^{\Delta n_g}$ uses $R = 0.08206$; van ’t Hoff $\ln(K_2/K_1) = -\frac{\Delta H^\circ}{R}(\frac{1}{T_2}-\frac{1}{T_1})$ uses $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$.`,
  r`Neutral pH is $7.0$ <b>only at $25\,^\circ\text{C}$</b>. For any $T$, $\text{pH}_{\text{neutral}} = \tfrac{1}{2}\text{p}K_w(T)$.`,
  r`Never report $\text{pH} \gt 7$ for a dilute acid! Solve the quadratic including $K_w$ when $C \le 10^{-6}\text{ M}$.`,
  r`For $K_{sp}$: always check whether the question asks for molar solubility ($\text{mol L}^{-1}$) or mass solubility ($\text{g L}^{-1}$).`,
  r`For colligative NATs: never forget the van ’t Hoff factor $i$ for electrolytes ($\text{NaCl}\to 2$, $\text{Na}_2\text{SO}_4\to 3$).`,
])}
{{CTA}}`
