// GATE XL0 Chemistry Ch 06: Chemical Kinetics
// Build and lint: node tools/notes/build_sheet.mjs chem/kinetics --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/chem-kinetics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A high-yield physical chemistry chapter in GATE XL0: rate laws and reaction orders, integrated equations and half-lives, complex parallel/consecutive/reversible kinetics, steady-state approximation, Arrhenius and Eyring transition-state theories, and catalysis with the Langmuir adsorption isotherm.',
  refs: ['Atkins’ Physical Chemistry · Ch 17–18', 'GATE XL Official Syllabus · XL0 Chemistry'],
  scope: 'rate laws · molecularity vs order · 0th/1st/2nd/nth order · half-life · parallel/consecutive/reversible · steady-state approximation · Arrhenius, collision & Eyring TST · catalysis & Langmuir isotherm.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (1–2 Qs / paper)'],
  ['PYQ Split', 'Rate Laws 82% · Arrhenius 18%'],
  ['Format', '64% MCQ · 36% NAT'],
  ['Syllabus', 'XL0 Chemistry · Chemical Kinetics'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Experimentally measured rate laws integrate to concentration–time curves; temperature dependence yields activation energy Ea, which catalysts lower.')}

${h3(1, 'Rate of Reaction, Rate Law & Molecularity vs Order')}
${C(r`<p>For a general balanced reaction $aA + bB \to cC + dD$, the <b>rate of reaction</b> $r$ is positive and normalized by stoichiometric coefficients so that it is unique regardless of the species monitored.</p>`)}
${bento(
  span(6, F('Stoichiometric Rate Definition', r`$r = -\dfrac{1}{a}\dfrac{d[A]}{dt} = -\dfrac{1}{b}\dfrac{d[B]}{dt} = +\dfrac{1}{c}\dfrac{d[C]}{dt}$`, r`rate of disappearance of $A$ is $-d[A]/dt = a\,r$`)),
  span(6, F('Empirical Rate Law & Overall Order', r`$r = k[A]^m[B]^n, \qquad \text{order } N = m + n$`, r`$m, n$ are determined experimentally (may be integer, zero, or fractional)`)),
)}
${DEF('Units of Rate Constant k', r`Since $r$ has units $\text{mol L}^{-1}\text{ s}^{-1}$, an $n$-th order rate constant has units $\mathbf{(\text{mol L}^{-1})^{1-n}\text{ s}^{-1}}$. Common values: 0th order $\to \text{mol L}^{-1}\text{ s}^{-1}$; 1st order $\to \text{s}^{-1}$; 2nd order $\to \text{L mol}^{-1}\text{ s}^{-1}$.`)}
${MATRIX('Order of Reaction vs Molecularity',
  ['Property', 'Order of Reaction', 'Molecularity'],
  [
    ['<b>Definition</b>', r`Sum of concentration exponents in the experimental rate law`, r`Number of reactant entities colliding in an elementary step`],
    ['<b>Determination</b>', r`Always experimental (cannot be read from stoichiometry)`, r`Theoretical; determined from the elementary reaction mechanism`],
    ['<b>Allowed values</b>', r`Positive, zero, negative, or fractional (e.g., $1.5$, $0.5$)`, r`Strictly positive integer ($1, 2, \text{or rarely } 3$)`],
    ['<b>Applicability</b>', r`Applies to both elementary and complex multi-step reactions`, r`Defined <b>only</b> for a single elementary step`],
    ['<b>Temperature / Pressure</b>', r`Can change with reaction conditions or concentration regime`, r`Invariant property of the elementary step`],
  ],
)}

${h3(2, 'Integrated Rate Laws, Half-Life & Graphical Analysis')}
${C(r`<p>Integrating the differential rate law for a single reactant $A \to \text{products}$ yields linear diagnostic plots. Half-life $t_{1/2}$ is the time required for $[A]$ to fall to $[A]_0/2$, and its dependence on $[A]_0$ is a favorite GATE XL shortcut.</p>`)}
${MAP('Diagnostic Linear Plots (0th, 1st & 2nd Order)', G.orderPlots, 'Match the straight-line axis to the reaction order immediately: [A] vs t (0th), ln[A] vs t (1st), 1/[A] vs t (2nd).')}
${T('Complete Summary of Integrated Rate Laws ($A \\to \\text{Products}$)',
  ['Order', 'Differential Law', 'Integrated Form', 'Linear Plot (Slope)', 'Half-Life $t_{1/2}$', 'Units of $k$'],
  [
    ['<b>0th</b>', r`$-\frac{d[A]}{dt}=k$`, r`$[A]=[A]_0-kt$`, r`$[A]$ vs $t$ ($-k$)`, r`$\dfrac{[A]_0}{2k}$`, r`$\text{M s}^{-1}$`],
    ['<b>1st</b>', r`$-\frac{d[A]}{dt}=k[A]$`, r`$\ln[A]=\ln[A]_0-kt$`, r`$\ln[A]$ vs $t$ ($-k$)`, r`$\dfrac{\ln 2}{k}=\dfrac{0.693}{k}$`, r`$\text{s}^{-1}$`],
    ['<b>2nd</b>', r`$-\frac{d[A]}{dt}=k[A]^2$`, r`$\frac{1}{[A]}=\frac{1}{[A]_0}+kt$`, r`$\frac{1}{[A]}$ vs $t$ ($+k$)`, r`$\dfrac{1}{k[A]_0}$`, r`$\text{M}^{-1}\text{ s}^{-1}$`],
    ['<b>$n$-th ($n\\neq 1$)</b>', r`$-\frac{d[A]}{dt}=k[A]^n$`, r`$\frac{1}{[A]^{n-1}}-\frac{1}{[A]_0^{n-1}}=(n-1)kt$`, r`$[A]^{1-n}$ vs $t$ ($(n-1)k$)`, r`$\dfrac{2^{n-1}-1}{(n-1)k[A]_0^{n-1}}$`, r`$\text{M}^{1-n}\text{ s}^{-1}$`],
  ],
)}
${bento(
  span(6, F('General Half-Life Scaling', r`$t_{1/2} \propto [A]_0^{\,1-n}$`, r`0th: $\propto [A]_0$; 1st: independent of $[A]_0$; 2nd: $\propto [A]_0^{-1}$`)),
  span(6, F('1st-Order Fractional Completion Ratios', r`$t_{90\%} = 3.32\,t_{1/2}, \quad t_{99\%} = 6.64\,t_{1/2}, \quad t_{99.9\%} = 10\,t_{1/2}$`, r`because $t_x = \frac{1}{k}\ln\frac{100}{100-x}$ and $\log_{10} 2 \approx 0.301$`)),
  span(6, F('Method of Initial Rates', r`$\dfrac{r_2}{r_1} = \left(\dfrac{[A]_2}{[A]_1}\right)^{\!n} \implies n = \dfrac{\ln(r_2/r_1)}{\ln([A]_2/[A]_1)}$`, r`keep all other reactant concentrations constant`)),
  span(6, F('Pseudo-First-Order Kinetics', r`If $[B]_0 \gg [A]_0$: $r = k[A][B]_0 = k_{\text{obs}}[A]$`, r`example: acid-catalyzed ester hydrolysis in excess $\text{H}_2\text{O}$`)),
)}
${grid(2,
  box('key', 'Key Idea — Stoichiometry Factor in $2A \\to P$', r`<p>If the rate law is defined as $-\frac{1}{2}\frac{d[A]}{dt} = k[A]^2$, then $\frac{1}{[A]}-\frac{1}{[A]_0} = 2kt$ and $t_{1/2} = \frac{1}{2k[A]_0}$. Always check whether $k$ is defined for $r$ or $-d[A]/dt$.</p>`),
  box('trap', 'Trap — 1st-Order Life Never Reaches 100%', r`<p>An exponential decay $[A]=[A]_0 e^{-kt}$ approaches zero asymptotically. Therefore, a first-order reaction takes infinite time for $100\%$ completion.</p>`),
)}

<!--pb-->
${h3(3, 'Complex Reactions — Parallel, Consecutive & Reversible')}
${C(r`<p>Most real chemical and biochemical reactions occur through competing, sequential, or opposing elementary steps. All three archetypes below assume first-order kinetics in each step.</p>`)}
${SPLIT(G.consecutivePlot, [
  F('Consecutive ($A \\xrightarrow{k_1} B \\xrightarrow{k_2} C$)', r`$[A] = [A]_0 e^{-k_1 t}$<br>$B(t) = \dfrac{k_1[A]_0}{k_2-k_1}\big(e^{-k_1 t}-e^{-k_2 t}\big)$`, r`$[C] = [A]_0 - [A] - [B]$`),
  F('Peak Time & Maximum Intermediate', r`$t_{\max} = \dfrac{\ln(k_1/k_2)}{k_1-k_2}$<br>$[B]_{\max} = [A]_0\left(\dfrac{k_2}{k_1}\right)^{\!k_2/(k_1-k_2)}$`, r`at $t=t_{\max}$, $d[B]/dt=0$`),
  F('Limiting Cases', r`$k_1 \ll k_2 \implies [B]$ stays tiny (steady state)<br>$k_1 \gg k_2 \implies [C]$ limited by slow $k_2$`, r`rate-determining step (RDS) controls overall yield`),
].join(''), 95)}
${bento(
  span(6, F('Parallel / Competing ($A \\xrightarrow{k_1} B,\ A \\xrightarrow{k_2} C$)', r`$-\dfrac{d[A]}{dt}=(k_1+k_2)[A], \quad k_{\text{eff}} = k_1 + k_2$<br>$\dfrac{[B]}{[C]} = \dfrac{k_1}{k_2}, \quad t_{1/2} = \dfrac{\ln 2}{k_1+k_2}$`, r`fraction going to $B$ is $k_1/(k_1+k_2)$`)),
  span(6, F('Reversible / Opposing ($A \\underset{k_r}{\\overset{k_f}{\\rightleftharpoons}} B$)', r`$\ln\!\dfrac{[A]_0-[A]_{\text{eq}}}{[A]-[A]_{\text{eq}}} = (k_f+k_r)t$<br>$K_{\text{eq}} = \dfrac{[B]_{\text{eq}}}{[A]_{\text{eq}}} = \dfrac{k_f}{k_r}$`, r`relaxation time $\tau = \frac{1}{k_f+k_r}$`)),
)}
${box('key', 'Key Idea — Effective Activation Energy for Parallel Reactions', r`<p>For parallel first-order paths with $k_{\text{eff}} = k_1 + k_2$, the apparent activation energy is the rate-weighted average: $E_{a,\text{eff}} = \dfrac{k_1 E_{a,1} + k_2 E_{a,2}}{k_1 + k_2}$.</p>`)}

${h3(4, 'Reaction Mechanisms & Steady-State Approximation (SSA)')}
${C(r`<p>A <b>reaction mechanism</b> is a sequence of elementary steps summing to the overall balanced equation. Unobserved reactive <b>intermediates</b> ($I$) must be eliminated from the final rate law using either the <b>pre-equilibrium</b> or <b>steady-state approximation</b>.</p>`)}
${grid(2,
  STEPS('4-Step Steady-State Approximation (SSA) Recipe', [
    r`Identify the slow/product-forming step and write the rate of product formation $d[P]/dt$.`,
    r`Identify reactive intermediate(s) $I$ and set $\dfrac{d[I]}{dt} = \text{rate}_{\text{form}} - \text{rate}_{\text{consume}} \approx 0$.`,
    r`Solve algebraically for $[I]$ in terms of stable reactants and rate constants.`,
    r`Substitute $[I]$ back into $d[P]/dt$ to get the observable rate law.`,
  ]),
  box('key', 'Lindemann–Hinshelwood Unimolecular Mechanism', r`<p>$A + A \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} A^* + A, \quad A^* \xrightarrow{k_2} P$. Applying SSA to $A^*$ gives:</p><p style="text-align:center">$r = \dfrac{k_1 k_2 [A]^2}{k_{-1}[A] + k_2}$</p><p><b>High $P$</b> ($k_{-1}[A] \gg k_2$): $r \approx \frac{k_1 k_2}{k_{-1}}[A]$ (<b>1st order</b>).<br><b>Low $P$</b> ($k_{-1}[A] \ll k_2$): $r \approx k_1[A]^2$ (<b>2nd order</b>).</p>`),
)}
${bento(
  span(12, F('Pre-Equilibrium Approximation ($2X \\underset{k_{-1}}{\\overset{k_1}{\\rightleftharpoons}} Y \\xrightarrow{k_2} P$)', r`$K_{\text{eq}} = \dfrac{[Y]}{[X]^2} \implies [Y] = K_{\text{eq}}[X]^2 \implies r = k_2[Y] = k_2 K_{\text{eq}}[X]^2$`, r`valid when $k_{-1} \gg k_2$ (rapid equilibrium before the slow step)`)),
)}

${h3(5, 'Temperature Dependence — Arrhenius, Collision & Eyring TST')}
${C(r`<p>Most reactions accelerate with temperature because a larger fraction of colliding molecules possess kinetic energy exceeding the <b>activation energy</b> $E_a$. Both Arrhenius and Eyring theories quantify this exponential sensitivity.</p>`)}
${MAP('Arrhenius Linearity & Catalytic Barrier Lowering', G.arrheniusPlot, 'A plot of ln k vs 1/T has slope −Ea/R and y-intercept ln A. Adding a catalyst lowers Ea (flatter slope) without altering ΔH or Keq.')}
${bento(
  span(6, F('Arrhenius Equation (Standard & Log Form)', r`$k = A\,e^{-E_a/(RT)}$<br>$\ln k = \ln A - \dfrac{E_a}{RT}$`, r`$A$ = pre-exponential (frequency) factor, same units as $k$`)),
  span(6, F('Two-Temperature Arrhenius Form', r`$\ln\!\dfrac{k_2}{k_1} = -\dfrac{E_a}{R}\left(\dfrac{1}{T_2}-\dfrac{1}{T_1}\right) = \dfrac{E_a}{R}\dfrac{T_2-T_1}{T_1 T_2}$`, r`always use $T$ in <b>Kelvin</b> and $R=8.314\text{ J K}^{-1}\text{ mol}^{-1}$`)),
  span(6, F('Same $A$, Different $E_a$ (Same $T$)', r`$\dfrac{k_1}{k_2} = \exp\!\left(\dfrac{E_{a,2}-E_{a,1}}{RT}\right)$`, r`reaction with lower $E_a$ is exponentially faster`)),
  span(6, F('Collision Theory (Bimolecular Gas)', r`$k = P\,Z_{AB}\,e^{-E_a/(RT)}$`, r`$P$ = steric factor ($0\lt P\le 1$), $Z_{AB}$ = collision frequency`)),
  span(12, F('Eyring / Transition State Theory (TST)', r`$k = \dfrac{k_B T}{h}\,\exp\!\left(-\dfrac{\Delta G^\ddagger}{RT}\right) = \dfrac{k_B T}{h}\,\exp\!\left(\dfrac{\Delta S^\ddagger}{R}\right)\exp\!\left(-\dfrac{\Delta H^\ddagger}{RT}\right)$`, r`links to Arrhenius via $E_a = \Delta H^\ddagger + RT$ (gas: $\Delta H^\ddagger + (1-\Delta n^\ddagger)RT$) and $A \propto e^{\Delta S^\ddagger/R}$`)),
)}
${grid(2,
  DIMCHK('Unit Consistency in Arrhenius & Eyring', [
    r`Convert $E_a$ from $\text{kJ mol}^{-1}$ to $\text{J mol}^{-1}$ ($\times 10^3$) when using $R=8.314\text{ J K}^{-1}\text{ mol}^{-1}$.`,
    r`For $\log_{10}$ form, the slope is $-E_a/(2.303\,R)$.`,
    r`At $298\text{ K}$, $RT = 2.478\text{ kJ mol}^{-1}$.`,
  ]),
  box('trap', 'Trap — Sign of Slope & Intercept', r`<p>If $x = 1/T$ and $y = \ln k$, the slope is <b>negative</b> ($-E_a/R$) and the $y$-intercept is $\ln A$. In $\ln k$ vs $T$, the curve is non-linear!</p>`),
)}

${h3(6, 'Catalysis, Enzyme Kinetics & Langmuir Adsorption Isotherm')}
${C(r`<p>A <b>catalyst</b> provides an alternative reaction pathway with a lower activation energy $E_a' \lt E_a$ and is regenerated unchanged at the end of the cycle. It speeds up <i>both</i> forward and reverse rates equally, so $\Delta H$, $\Delta G$, and $K_{\text{eq}}$ remain unchanged.</p>`)}
${SPLIT(G.langmuirIsotherm, [
  F('Langmuir Isotherm', r`$\theta = \dfrac{V}{V_m} = \dfrac{KP}{1+KP}$`, r`$K = k_a/k_d$; linear form: $P/\theta = 1/K + P$`),
  F('Pressure Limits', r`<b>Low $P$:</b> $\theta \approx KP$ (1st order)<br><b>High $P$:</b> $\theta \approx 1$ (0th order)`, r`rate saturates at high pressure`),
  F('Key Assumptions', r`Monolayer coverage · Uniform sites<br>No lateral interactions`, r`dynamic ads. = des. equilibrium`),
].join(''), 95)}
${bento(
  span(6, F('Homogeneous vs Heterogeneous', r`<b>Homog.:</b> same phase (acid/enzyme)<br><b>Heterog.:</b> solid + gas/liquid`, r`surface area &amp; $\theta$ govern heterog. rate`)),
  span(6, F('Enzyme Kinetics (Michaelis–Menten)', r`$v = \dfrac{V_{\max}[S]}{K_m + [S]}, \quad K_m = \dfrac{k_{-1}+k_2}{k_1}$`, r`at $[S]=K_m$, $v = V_{\max}/2$; bell-shaped $v(T)$`)),
)}
${box('trap', 'Trap — Catalysts Never Shift Equilibrium', r`<p>A catalyst lowers $E_a$ for <i>both</i> forward and reverse steps equally. It accelerates the approach to equilibrium but leaves $\Delta H$, $\Delta G$, and $K_{\text{eq}}$ unchanged.</p>`)}

${h3(7, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · 1st-Order $t_{90\\%}$ to $t_{50\\%}$ (GATE XL 2021)', r`<p>A first-order reaction takes $20\text{ s}$ to reach $90\%$ completion. Find the time taken for $50\%$ completion ($t_{1/2}$).</p><p><b>Solution:</b> $k = \dfrac{\ln(100/10)}{20} = \dfrac{\ln 10}{20} = \dfrac{2.3026}{20} = 0.1151\text{ s}^{-1}$.<br>Then $t_{50\%} = \dfrac{\ln 2}{k} = 20 \times \dfrac{0.6931}{2.3026} = 6.02\text{ s}$.</p>`, r`Answer: $\mathbf{6.0\text{ s}}$ (closest integer: <b>6</b>)`),
  ex('Example 2 · 1st-Order $t_{99\\%} / t_{50\\%}$ Ratio', r`<p>For any first-order reaction, compute the exact ratio $t_{99\%} / t_{50\%}$.</p><p><b>Solution:</b> $t_{99\%} = \dfrac{1}{k}\ln\left(\dfrac{100}{1}\right) = \dfrac{\ln 100}{k} = \dfrac{2\ln 10}{k}$.<br>Dividing by $t_{50\%} = \dfrac{\ln 2}{k}$ gives $\dfrac{2\ln 10}{\ln 2} = \dfrac{2\times 2.3026}{0.6931} = 6.644$.</p>`, r`Answer: $\mathbf{6.64}$`),
)}
${grid(2,
  ex('Example 3 · Initial Rates Table (GATE XL 2024)', r`<p>The initial rate of a reaction triples when the concentration of reactant $A$ is doubled. Find the order $n$ with respect to $A$.</p><p><b>Solution:</b> $\dfrac{r_2}{r_1} = \left(\dfrac{[A]_2}{[A]_1}\right)^n \implies 3 = 2^n$.<br>Taking logarithms: $n = \dfrac{\ln 3}{\ln 2} = \dfrac{1.0986}{0.6931} = 1.585$.</p>`, r`Answer: $\mathbf{1.58}$ (or $1.59$)`),
  ex('Example 4 · Arrhenius $k_1/k_2$ Ratio (GATE XL 2018)', r`<p>The $E_a$ values for two reactions at $25^\circ\text{C}$ ($298\text{ K}$) differ by $5.0\text{ kJ mol}^{-1}$. With equal pre-exponential factors ($A_1=A_2$), find $k_1/k_2$ (taking $E_{a,2}-E_{a,1}=5000\text{ J mol}^{-1}$).</p><p><b>Solution:</b> $\ln\dfrac{k_1}{k_2} = \dfrac{\Delta E_a}{RT} = \dfrac{5000}{8.314\times 298} = 2.018$.<br>Thus $k_1/k_2 = e^{2.018} = 7.52$.</p>`, r`Answer: $\mathbf{7.52}$ (note: $298.15\text{ K}$ gives $7.51$)`),
)}
${grid(2,
  ex('Example 5 · Consecutive Reaction $t_{\\max}$ & $[B]_{\\max}$', r`<p>For $A \xrightarrow{k_1} B \xrightarrow{k_2} C$ with $k_1 = 0.2\text{ min}^{-1}$ and $k_2 = 0.1\text{ min}^{-1}$, find $t_{\max}$ and $[B]_{\max}/[A]_0$.</p><p><b>Solution:</b> $t_{\max} = \dfrac{\ln(k_1/k_2)}{k_1-k_2} = \dfrac{\ln 2}{0.1} = 6.93\text{ min}$.<br>$B_{\max}/[A]_0 = (k_2/k_1)^{k_2/(k_1-k_2)} = (0.5)^{0.1/0.1} = 0.50$.</p>`, r`Answer: $t_{\max}=\mathbf{6.93\text{ min}},\ [B]_{\max}=\mathbf{0.50\,[A]_0}$`),
  ex('Example 6 · Pre-Equilibrium Rate Law (GATE XL 2019)', r`<p>For the mechanism $2X \rightleftharpoons Y$ ($K_{\text{eq}}=[Y]/[X]^2$) followed by the slow step $Y \xrightarrow{k} P$, derive the rate law.</p><p><b>Solution:</b> From the fast equilibrium, $[Y] = K_{\text{eq}}[X]^2$. Substituting into the slow product-forming step $r = k[Y]$ gives $r = k K_{\text{eq}}[X]^2$ (overall 2nd order in $X$).</p>`, r`Answer: $\mathbf{r = k\,K_{\text{eq}}[X]^2}$`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Half-life shortcuts: 0th order $t_{1/2}=[A]_0/2k$; 1st order $t_{1/2}=\ln 2/k$ (independent of $[A]_0$); 2nd order $t_{1/2}=1/(k[A]_0)$.`,
  r`Linear plots: $[A]$ vs $t$ (0th, slope $-k$); $\ln[A]$ vs $t$ (1st, slope $-k$); $1/[A]$ vs $t$ (2nd, slope $+k$).`,
  r`Arrhenius $\ln k$ vs $1/T$ has slope $-E_a/R$ and intercept $\ln A$; convert $E_a$ to $\text{J mol}^{-1}$ and $T$ to Kelvin.`,
  r`Catalysts lower $E_a$ and speed up both forward & reverse rates equally, leaving $\Delta H$, $\Delta G$, and $K_{\text{eq}}$ unchanged.`,
  r`Langmuir $\theta = KP/(1+KP)$: 1st order at low $P$, 0th order (saturated) at high $P$; enzyme rate vs $T$ is bell-shaped.`,
])}
{{CTA}}`
