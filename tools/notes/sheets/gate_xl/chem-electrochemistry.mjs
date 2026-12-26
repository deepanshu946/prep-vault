// GATE XL0 Chemistry Ch 07: Electrochemistry
// Build and lint: node tools/notes/build_sheet.mjs chem/electrochemistry --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/chem-electrochemistry.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A high-yield physical chemistry chapter for GATE XL0: electrolytic conductance and Kohlrausch’s law, ionic transport, galvanic and concentration cells, the Nernst equation and cell thermodynamics, Faraday’s laws of electrolysis, and Latimer/Frost redox diagrams.',
  refs: ['GATE XL0 · Electrochemistry', 'Atkins & de Paula · Physical Chemistry', 'Puri, Sharma & Pathania'],
  scope: 'conductance · Kohlrausch & DHO · Ostwald dilution · transport number · galvanic & concentration cells · Nernst · ΔG°=−nFE° · dE/dT · Faraday · Latimer & Frost.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['PYQ Weight', '8 PYQs (2016–2026)'],
  ['Subtopic Split', 'Cells & Nernst 75% · Conductance 25% · Redox 0%'],
  ['Format', '5 NAT (62.5%) · 3 MCQ (37.5%)'],
  ['Exam Section', 'XL0 · Chemistry (Compulsory)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Ionic conductance in solution connects directly to electrode potentials, thermodynamic spontaneity, and quantitative electrolysis.')}

${h3(1, 'Conductance, Kohlrausch’s Law & Ostwald Dilution')}
${C(r`<p>Electrolytic solutions obey Ohm’s law. The cell constant $G^* = l/A$ converts measured resistance $R$ into <b>specific conductance (conductivity)</b> $\kappa$, which is normalized by concentration to obtain <b>molar</b> ($\Lambda_m$) and <b>equivalent</b> ($\Lambda_{\mathrm{eq}}$) conductivities.</p>`)}
${bento(
  span(6, F('Conductance & Cell Constant', r`$G=\dfrac{1}{R},\quad \kappa = G\cdot\dfrac{l}{A} = \dfrac{G^*}{R}$`, r`SI units: $G$ in S, $\kappa$ in S m⁻¹, $G^*$ in m⁻¹`)),
  span(6, F('Molar & Equivalent Conductivity', r`$\Lambda_m = \dfrac{\kappa}{c}\ (\mathrm{S\,m^2\,mol^{-1}})$<br>$\Lambda_m = \dfrac{1000\,\kappa}{M}\ (\mathrm{S\,cm^2\,mol^{-1}})$`, r`$\Lambda_{\mathrm{eq}} = \Lambda_m / z$ (where $z$ = total $+$ or $-$ charge)`)),
  span(6, F('Kohlrausch’s Law (Infinite Dilution)', r`$\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$`, r`ions migrate independently at $c\to 0$; enables $\Lambda_m^\circ$ of weak electrolytes`)),
  span(6, F('Degree of Dissociation & Ostwald Law', r`$\alpha = \dfrac{\Lambda_m}{\Lambda_m^\circ},\quad K_a = \dfrac{c\alpha^2}{1-\alpha} = \dfrac{c\Lambda_m^2}{\Lambda_m^\circ(\Lambda_m^\circ-\Lambda_m)}$`, r`for weak electrolytes ($\alpha \ll 1$), $\alpha \approx \sqrt{K_a/c}$`)),
)}
${GALLERY('Limiting Molar Conductivity & Conductometric Titrations', G.kohlrauschPlot, G.conductometricTitration)}
${grid(2,
  DEF('Debye–Hückel–Onsager (DHO) Equation', r`For dilute strong electrolytes, $\Lambda_m = \Lambda_m^\circ - (A + B\Lambda_m^\circ)\sqrt{c}$. As concentration increases, <b>asymmetry (relaxation)</b> and <b>electrophoretic</b> drag retard ions, causing $\Lambda_m$ to decrease linearly with $\sqrt{c}$.`),
  box('trap', 'Trap — Unit Factor of 1000', r`<p>If $\kappa$ is in S cm⁻¹ and $M$ is in mol L⁻¹, multiply by $1000$ to get $\Lambda_m$ in S cm² mol⁻¹. If $\kappa$ is in S m⁻¹ and $c$ is in mol m⁻³, do <b>not</b> multiply by $1000$.</p>`),
)}

${h3(2, 'Conductometric Titrations & Transport Number')}
${C(r`<p>Conductometric titrations track conductivity $\kappa$ as titrant is added. Because $\mathrm{H^+}$ ($\lambda^\circ\approx 350$) and $\mathrm{OH^-}$ ($\lambda^\circ\approx 198\ \mathrm{S\,cm^2\,mol^{-1}}$) are vastly more mobile than other ions (e.g. $\mathrm{Na^+}\approx 50,\ \mathrm{Cl^-}\approx 76$), equivalence points appear as sharp slope changes.</p>`)}
${MATRIX('Conductometric Titration Profiles (Titrant Added from Burette)',
  ['Titration Type', 'Before Equivalence Point (EP)', 'After Equivalence Point (EP)'],
  [
    ['<b>Strong Acid vs Strong Base</b><br>(HCl + NaOH)', r`Sharp <b>decrease</b>: fast $\mathrm{H^+}$ replaced by slow $\mathrm{Na^+}$`, r`Sharp <b>increase</b>: excess fast $\mathrm{OH^-}$ added`],
    ['<b>Weak Acid vs Strong Base</b><br>(CH₃COOH + NaOH)', r`Slight initial dip, then gentle <b>rise</b> (salt $\mathrm{CH_3COONa}$ forms)`, r`Sharp <b>increase</b>: excess $\mathrm{OH^-}$ added`],
    ['<b>Strong Acid vs Weak Base</b><br>(HCl + NH₄OH)', r`Sharp <b>decrease</b>: $\mathrm{H^+}$ replaced by $\mathrm{NH_4^+}$`, r`Nearly <b>flat</b>: weakly dissociated $\mathrm{NH_4OH}$`],
    ['<b>Precipitation</b><br>(AgNO₃ + KCl)', r`Nearly <b>constant</b> ($\mathrm{Ag^+}$ replaced by $\mathrm{K^+}$)`, r`<b>Increase</b>: excess $\mathrm{K^+}$ and $\mathrm{Cl^-}$`],
  ],
)}
${bento(
  span(6, F('Ionic Mobility & Drift Speed', r`$u_\pm = \dfrac{v_\pm}{E} = \dfrac{\lambda_\pm^\circ}{F}$`, r`SI unit of mobility: $\mathrm{m^2\,V^{-1}\,s^{-1}}$; $F=96485\ \mathrm{C\,mol^{-1}}$`)),
  span(6, F('Transport (Transference) Number', r`$t_+ = \dfrac{\nu_+ u_+}{\nu_+ u_+ + \nu_- u_-} = \dfrac{\nu_+\lambda_+^\circ}{\Lambda_m^\circ},\quad t_+ + t_- = 1$`, r`fraction of total current carried by cation or anion`)),
)}
${box('key', 'Key Idea — Why Conductivity Drops When HCl Is Added to NaOH (GATE XL 2026)', r`<p>Adding $\mathrm{HCl}$ to $\mathrm{NaOH}$ replaces highly mobile $\mathrm{OH^-}$ ions with slower $\mathrm{Cl^-}$ ions while forming water. Therefore, conductance <b>decreases</b> until neutralization, then <b>increases sharply</b> as excess $\mathrm{H^+}$ and $\mathrm{Cl^-}$ accumulate — producing a V-shaped curve.</p>`)}

<!--pb-->
${h3(3, 'Galvanic Cells, Notation & Concentration Cells')}
${C(r`<p>A <b>galvanic (voltaic) cell</b> converts spontaneous chemical free energy into electrical work. By IUPAC convention, the <b>anode (oxidation)</b> is written on the left and the <b>cathode (reduction)</b> on the right, separated by a double vertical bar ($\parallel$) representing the salt bridge.</p>`)}
${SPLIT(G.galvanicCell, [
  F('Standard Cell Potential', r`$E^\circ_{\mathrm{cell}} = E^\circ_{\mathrm{cathode}} - E^\circ_{\mathrm{anode}}$`, r`both written as <b>standard reduction potentials</b>`),
  F('IUPAC Cell Notation', r`$\mathrm{Zn(s)\mid Zn^{2+}(aq, a_1)\parallel Cu^{2+}(aq, a_2)\mid Cu(s)}$`, r`single bar = phase boundary; comma = same phase`),
  F('Salt Bridge Role', r`Completes circuit & preserves <b>electroneutrality</b>`, r`uses inert electrolyte ($\mathrm{KCl,\ KNO_3}$) with $t_+\approx t_-$`),
].join(''), 74)}
${grid(2,
  DEF('Electrolyte Concentration Cell (without Transference)', r`Two identical electrodes in solutions of different activities $a_1, a_2$ ($E^\circ_{\mathrm{cell}}=0$): $E_{\mathrm{cell}} = \dfrac{RT}{nF}\ln\dfrac{a_2}{a_1}$ (spontaneous when $a_2 > a_1$, i.e., cathode is more concentrated).`),
  box('trap', 'Trap — Sign Conventions', r`<p>In a <b>galvanic</b> cell: Anode is <b>(−)</b>, Cathode is <b>(+)</b>. In an <b>electrolytic</b> cell: Anode is <b>(+)</b>, Cathode is <b>(−)</b>. Oxidation <i>always</i> occurs at the anode; reduction <i>always</i> occurs at the cathode.</p>`),
)}

${h3(4, 'Nernst Equation, Thermodynamics & Temperature Coefficient')}
${C(r`<p>The Nernst equation quantifies how cell potential depends on temperature $T$ and the reaction quotient $Q$ (products over reactants raised to stoichiometric powers; pure solids and liquids have activity $1$).</p>`)}
${bento(
  span(6, F('Nernst Equation (General & 298 K)', r`$E_{\mathrm{cell}} = E^\circ_{\mathrm{cell}} - \dfrac{RT}{nF}\ln Q$<br>$= E^\circ_{\mathrm{cell}} - \dfrac{0.05916}{n}\log_{10} Q$`, r`at $298\ \mathrm{K}$: $RT/F = 0.02569\ \mathrm{V}$, $2.303\,RT/F = 0.05916\ \mathrm{V}$`)),
  span(6, F('Gibbs Energy & Equilibrium', r`$\Delta G = -nFE_{\mathrm{cell}}$<br>$\Delta G^\circ = -nFE^\circ_{\mathrm{cell}} = -RT\ln K_{\mathrm{eq}}$`, r`spontaneous iff $\Delta G \lt 0 \iff E_{\mathrm{cell}} \gt 0$`)),
  span(6, F('Temperature Coefficient (Gibbs–Helmholtz)', r`$\Delta S^\circ = nF\left(\dfrac{\partial E^\circ}{\partial T}\right)_P$`, r`if $\partial E^\circ/\partial T \gt 0$, cell reaction has $\Delta S^\circ \gt 0$`)),
  span(6, F('Standard Reaction Enthalpy', r`$\Delta H^\circ = \Delta G^\circ + T\Delta S^\circ = -nF\left[E^\circ - T\left(\dfrac{\partial E^\circ}{\partial T}\right)_P\right]$`, r`use $F=96485$ or $96500\ \mathrm{C\,mol^{-1}}$ as specified`)),
)}
${grid(2,
  DEF('pH Dependence & Half-Cell Equilibria', r`For a half-cell involving $m\,\mathrm{H^+}$ and $n\,e^-$, $E = E^\circ - \dfrac{0.05916}{n}\log_{10}\dfrac{[\mathrm{red}]}{[\mathrm{ox}]} - \dfrac{0.05916\,m}{n}\,\mathrm{pH}$. Each unit increase in pH drops $E$ by $\frac{m}{n}(59.2\ \mathrm{mV})$.`),
  box('key', 'Key Idea — Solubility Product $K_{\\mathrm{sp}}$ from Cells', r`<p>To find $\Delta G^\circ_{\mathrm{diss}}$ or $K_{\mathrm{sp}}$ of $\mathrm{AgCl(s)\rightleftharpoons Ag^+(aq)+Cl^-(aq)}$, pair $\mathrm{AgCl+e^-\to Ag+Cl^-}$ ($E^\circ_1$) with $\mathrm{Ag\to Ag^++e^-}$ ($-E^\circ_2$). Then $E^\circ_{\mathrm{cell}} = E^\circ_1 - E^\circ_2$ and $\ln K_{\mathrm{sp}} = nFE^\circ_{\mathrm{cell}}/(RT)$.</p>`),
)}

<!--pb-->
${h3(5, 'Faraday’s Laws of Electrolysis')}
${C(r`<p>Electrolysis drives a non-spontaneous redox reaction using an external current $I$ for time $t$. Charge passed is $Q = It$, equivalent to $Q/F$ moles of electrons.</p>`)}
${bento(
  span(6, F('Faraday’s First Law', r`$m = ZIt = \dfrac{M}{nF}\,It = \dfrac{M}{nF}\,Q$`, r`$M$ = molar mass, $n$ = electrons transferred per formula unit`)),
  span(6, F('Faraday’s Second Law (Cells in Series)', r`$\dfrac{m_1}{E_1} = \dfrac{m_2}{E_2} = \dfrac{Q}{F}$`, r`$E_i = M_i/n_i$ is the equivalent weight of species $i$`)),
)}
${T('Common Industrial & Exam Electrolysis Stoichiometries',
  ['Product at Electrode', 'Half-Reaction', 'Moles $e^-$ ($n$)', 'Charge per mol'],
  [
    [r`$\mathrm{Cu(s)}$ (cathode)`, r`$\mathrm{Cu^{2+} + 2e^- \to Cu}$`, r`$2$`, r`$2F$`],
    [r`$\mathrm{Al(s)}$ (cathode)`, r`$\mathrm{Al^{3+} + 3e^- \to Al}$`, r`$3$`, r`$3F$`],
    [r`$\mathrm{H_2(g)}$ (cathode)`, r`$\mathrm{2H^+ + 2e^- \to H_2}$`, r`$2$`, r`$2F$`],
    [r`$\mathrm{O_2(g)}$ (anode)`, r`$\mathrm{2H_2O \to O_2 + 4H^+ + 4e^-}$`, r`$4$`, r`$4F$`],
  ],
)}

${h3(6, 'Latimer Diagrams, Frost Diagrams & Redox Balancing')}
${C(r`<p>Because electrode potentials $E^\circ$ are <b>intensive</b>, you <b>cannot</b> add them directly when combining half-reactions. Always add the <b>extensive</b> quantity $\Delta G^\circ = -nFE^\circ$, which reduces to adding $nE^\circ$.</p>`)}
${SPLIT(G.latimerFrost, [
  F('Combining Half-Reactions (Latimer)', r`$E^\circ_{1\to 3} = \dfrac{n_1 E^\circ_{1\to 2} + n_2 E^\circ_{2\to 3}}{n_1 + n_2}$`, r`always conserve electron count $n = n_1 + n_2$`),
  F('Disproportionation Criterion', r`Occurs spontaneously if $E^\circ_{\mathrm{right}} > E^\circ_{\mathrm{left}}$`, r`on a Frost plot: species lies <b>above</b> the tie-line joining neighbors`),
  F('Comproportionation Criterion', r`Occurs spontaneously if $E^\circ_{\mathrm{left}} > E^\circ_{\mathrm{right}}$`, r`on a Frost plot: species lies <b>below</b> the tie-line joining neighbors`),
].join(''), 74)}
${grid(2,
  STEPS('Ion-Electron Redox Balancing (Acidic Medium)', [
    r`Split into oxidation and reduction half-reactions; balance atoms other than O and H.`,
    r`Balance O using $\mathrm{H_2O}$, then H using $\mathrm{H^+}$, then charge using $e^-$.`,
    r`Equalize $e^-$ in both halves, add, and cancel common terms. (In <b>basic</b> medium, add $\mathrm{OH^-}$ to neutralize every $\mathrm{H^+}$.)`,
  ]),
  DIMCHK('Frost Diagram Reading Rules', [
    r`Steeper upward slope to the right $\implies$ stronger <b>oxidizing agent</b>.`,
    r`Lowest point on the diagram $\implies$ most <b>thermodynamically stable</b> oxidation state.`,
    r`Vertical axis is $nE^\circ = -\Delta G^\circ/F$ relative to the element ($N=0$).`,
  ]),
)}

${h3(7, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Kohlrausch’s Law (GATE XL 2022)', r`<p>Calculate $\Lambda_m^\circ$ of monobromoacetic acid ($\mathrm{CH_2BrCOOH}$) at $25\,^\circ\mathrm{C}$ from $\Lambda_m^\circ$ (in $10^{-4}\ \mathrm{S\,m^2\,mol^{-1}}$): $\mathrm{HBr}=427.95$, $\mathrm{KBr}=151.64$, $\mathrm{CH_2BrCOOK}=112.72$.</p><p><b>Solution:</b> By Kohlrausch’s law,<br>$\Lambda_m^\circ(\mathrm{CH_2BrCOOH}) = \Lambda_m^\circ(\mathrm{HBr}) + \Lambda_m^\circ(\mathrm{CH_2BrCOOK}) - \Lambda_m^\circ(\mathrm{KBr})$<br>$= 427.95 + 112.72 - 151.64 = 389.03$.</p>`, r`Answer: $\mathbf{389.03 \times 10^{-4}\ S\,m^2\,mol^{-1}}$`),
  ex('Example 2 · Cell Potential & ΔG° (GATE XL 2019)', r`<p>For $\mathrm{Cu(s) + 2Ag^+(aq) \to Cu^{2+}(aq) + 2Ag(s)}$, given $E^\circ_{\mathrm{Cu^{2+}/Cu}}=+0.34\ \mathrm{V}$, $E^\circ_{\mathrm{Ag^+/Ag}}=+0.80\ \mathrm{V}$, $F=96500\ \mathrm{C\,mol^{-1}}$. Find $\Delta G^\circ$ in kJ mol⁻¹.</p><p><b>Solution:</b> $E^\circ_{\mathrm{cell}} = 0.80 - 0.34 = 0.46\ \mathrm{V}$. Here $n=2$.<br>$\Delta G^\circ = -nFE^\circ = -2(96500)(0.46) = -88780\ \mathrm{J\,mol^{-1}}$.</p>`, r`Answer: $\mathbf{-88.8\ kJ\,mol^{-1}}$`),
)}
${grid(2,
  ex('Example 3 · Equilibrium Constant $K_{\\mathrm{eq}}$ (GATE XL 2023)', r`<p>For $\mathrm{Zn(s)+Cu^{2+}(aq)\rightleftharpoons Zn^{2+}(aq)+Cu(s)}$, $E^\circ=1.10\ \mathrm{V}$ at $298\ \mathrm{K}$ ($F=96485\ \mathrm{C\,mol^{-1}}$, $R=8.314\ \mathrm{J\,K^{-1}\,mol^{-1}}$). Find $K_{\mathrm{eq}} = y\times 10^{37}$.</p><p><b>Solution:</b> $\log_{10} K_{\mathrm{eq}} = \dfrac{nFE^\circ}{2.303\,RT} = \dfrac{2(96485)(1.10)}{2.303(8.314)(298)} = \dfrac{212267}{5705.84} = 37.202$.<br>Thus $K_{\mathrm{eq}} = 10^{0.202}\times 10^{37} = 1.59\times 10^{37}$.</p>`, r`Answer: $y = \mathbf{1.59}$ (approx. $1.6\times 10^{37}$)`),
  ex('Example 4 · Nernst Equation with pH (GATE XL 2018)', r`<p>For $\mathrm{Cr_2O_7^{2-} + 14H^+ + 6e^- \to 2Cr^{3+} + 7H_2O}$ at $298\ \mathrm{K}$, $E^\circ=1.33\ \mathrm{V}$, $\mathrm{pH}=3.0$, $[\mathrm{Cr_2O_7^{2-}}]=10^{-4}\ \mathrm{M}$, $[\mathrm{Cr^{3+}}]=10^{-3}\ \mathrm{M}$. Find $E$.</p><p><b>Solution:</b> $[\mathrm{H^+}]=10^{-3}\ \mathrm{M}$, $n=6$.<br>$Q = \dfrac{(10^{-3})^2}{(10^{-4})(10^{-3})^{14}} = 10^{40}$.<br>$E = 1.33 - \dfrac{0.05916}{6}\log_{10}(10^{40}) = 1.33 - 0.3944 = 0.936\ \mathrm{V}$.</p>`, r`Answer: $\mathbf{0.94\ V}$`),
)}
${grid(2,
  ex('Example 5 · Latimer Combination (GATE XL 2025)', r`<p>Given $E^\circ(\mathrm{Fe^{3+}/Fe})=-0.04\ \mathrm{V}$ and $E^\circ(\mathrm{Fe^{3+}/Fe^{2+}})=+0.76\ \mathrm{V}$, find $E^\circ(\mathrm{Fe^{2+}/Fe})$.</p><p><b>Solution:</b> Write $\mathrm{Fe^{3+}\xrightarrow{1e^-,\,+0.76} Fe^{2+}\xrightarrow{2e^-,\,E^\circ} Fe}$ (total $3e^-,\,-0.04\ \mathrm{V}$).<br>$3(-0.04) = 1(0.76) + 2E^\circ \implies 2E^\circ = -0.12 - 0.76 = -0.88$.</p>`, r`Answer: $E^\circ(\mathrm{Fe^{2+}/Fe}) = \mathbf{-0.44\ V}$`),
  ex('Example 6 · Dissolution ΔG° from Half-Cells (GATE XL 2024)', r`<p>Given $\mathrm{AgCl+e^-\to Ag+Cl^-}$ ($E^\circ=0.22\ \mathrm{V}$) and $\mathrm{Ag^++e^-\to Ag}$ ($E^\circ=0.80\ \mathrm{V}$), find $\Delta G^\circ$ for $\mathrm{AgCl(s)\to Ag^+(aq)+Cl^-(aq)}$ ($F=96500\ \mathrm{C\,mol^{-1}}$).</p><p><b>Solution:</b> Reverse the second half-cell and add: $E^\circ_{\mathrm{cell}} = 0.22 - 0.80 = -0.58\ \mathrm{V}$, $n=1$.<br>$\Delta G^\circ = -nFE^\circ = -1(96500)(-0.58) = +55970\ \mathrm{J\,mol^{-1}}$.</p>`, r`Answer: $\mathbf{+55970\ J\,mol^{-1}}$`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Never add $E^\circ$ values directly — always conserve electrons via $n_3 E^\circ_3 = n_1 E^\circ_1 + n_2 E^\circ_2$.`,
  r`Check whether $F$ is given as $96500$ or $96485\ \mathrm{C\,mol^{-1}}$, and watch the factor of $1000$ in $\Lambda_m = 1000\,\kappa/M$.`,
  r`At $298\ \mathrm{K}$: $2.303\,RT/F = 0.05916\ \mathrm{V}$; spontaneous reaction has $E_{\mathrm{cell}} \gt 0$ and $\Delta G \lt 0$.`,
  r`In conductometric titrations, $\mathrm{H^+}$ and $\mathrm{OH^-}$ dominate the slope; look for the sharp inflection at equivalence.`,
  r`On a Frost diagram ($nE^\circ$ vs $N$), species lying <b>above</b> the tie-line disproportionate spontaneously.`,
])}
{{CTA}}`
