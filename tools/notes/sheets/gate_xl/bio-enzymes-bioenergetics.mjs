// GATE XL Biochemistry Ch 02: Enzymes & Bioenergetics
// Build and lint: node tools/notes/build_sheet.mjs bio/enzymes-bioenergetics --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SOURCE, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-enzymes-bioenergetics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The highest-yield quantitative chapter in GATE XL Biochemistry: EC classification and catalytic mechanisms, Michaelis–Menten and linearized kinetics, inhibition signatures (Lineweaver–Burk and Eadie–Hofstee), allosteric and covalent regulation, thermodynamic coupling, redox potentials, and ATP bioenergetics.',
  refs: ['Lehninger Principles of Biochemistry · Ch. 6 & Ch. 13', 'Voet & Voet · Biochemistry'],
  scope: 'EC classes · catalysis & ΔG‡ · MM & LB/EH kinetics · kcat/Km · inhibition · MWC/KNF & regulation · ΔG°′ & Keq · ΔE°′ & redox · ATP.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (34 PYQs, 2016–26)'],
  ['PYQ Split', 'Kinetics 41% · Bioenerg. 24% · Inhib. 21% · Cat. 9% · Reg./ATP 6%'],
  ['Format', '19 MCQ · 11 NAT · 4 MSQ'],
  ['Syllabus', 'GATE XL1 · Enzymes & Bioenergetics'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Enzymes accelerate reactions by lowering ΔG‡ without altering ΔG°′; kinetic constants diagnose mechanism and inhibition, while ATP and redox potentials drive metabolic flux.')}

${h3(1, 'Enzyme Basics, Cofactors & EC Classification')}
${C(r`<p><b>Enzymes</b> are biological catalysts (mostly proteins; exceptions: <b>ribozymes</b> like peptidyl transferase and RNase P). They increase forward and reverse rates equally by lowering the activation free energy ($\Delta G^\ddagger$), leaving equilibrium ($K'_{\text{eq}}$) and overall $\Delta G^{\circ\prime}$ completely unchanged.</p>`)}
${grid(2,
  DEF('Apoenzyme, Holoenzyme & Cofactors', r`<b>Apoenzyme</b> (inactive protein) + <b>Cofactor</b> $\longrightarrow$ <b>Holoenzyme</b> (active). Cofactors are either inorganic <b>metal ions</b> ($\text{Mg}^{2+},\,\text{Zn}^{2+},\,\text{Fe}^{2+}$) or organic <b>coenzymes</b> (loosely bound cosubstrates like $\text{NAD}^+$, or tightly/covalently bound <b>prosthetic groups</b> like FAD, heme).`),
  SOURCE('Lehninger Ch. 6 — Naming Rule', r`<p>The <b>Enzyme Commission (EC)</b> assigns a 4-digit code <b>EC a.b.c.d</b>: <i>a</i> = class (1–6), <i>b</i> = subclass (bond/group acted on), <i>c</i> = sub-subclass (acceptor/type), <i>d</i> = serial number. <i>Note:</i> Translocases (EC 7) were added in 2018; GATE syllabi still emphasize EC 1–6.</p>`),
)}
${MATRIX('The Six Major Enzyme Commission (EC) Classes',
  ['EC Class', 'Reaction Catalyzed', 'Key Examples', 'Typical Coenzyme'],
  [
    ['<b>EC 1</b> Oxidoreductases', r`Electron/hydride transfer ($\text{A}_{\text{red}}+\text{B}_{\text{ox}}\rightleftharpoons \text{A}_{\text{ox}}+\text{B}_{\text{red}}$)`, 'Dehydrogenases, oxidases, peroxidases, oxygenases', r`$\text{NAD}^+$, FAD, FMN, heme`],
    ['<b>EC 2</b> Transferases', r`Group transfer ($\text{A–X}+\text{B}\rightleftharpoons \text{A}+\text{B–X}$)`, 'Kinases (phosphate), transaminases, methyltransferases', r`ATP, PLP, SAM, CoA`],
    ['<b>EC 3</b> Hydrolases', r`Cleavage by $\text{H}_2\text{O}$ ($\text{A–B}+\text{H}_2\text{O}\rightleftharpoons \text{A–H}+\text{B–OH}$)`, 'Proteases, lipases, phosphatases, glycosidases, ATPases', 'Usually none (some metal)'],
    ['<b>EC 4</b> Lyases', r`Non-hydrolytic cleavage/addition forming double bond`, 'Decarboxylases, aldolases, dehydratases, synthases', r`TPP, PLP, $\text{Mg}^{2+}$`],
    ['<b>EC 5</b> Isomerases', r`Intramolecular rearrangement (same formula)`, 'Racemases, epimerases, mutases, cis–trans isomerases', r`PLP, $\text{B}_{12}$ (mutases)`],
    ['<b>EC 6</b> Ligases', r`Bond formation coupled to ATP/NTP cleavage`, 'Pyruvate carboxylase, DNA ligase, aminoacyl-tRNA synthetase', r`ATP, biotin, $\text{Mg}^{2+}$`],
  ],
)}
${box('trap', 'Trap — Synthase vs Synthetase & Kinase vs Phosphorylase', r`<p><b>Synthase</b> (usually EC 4 lyase) does <i>not</i> require ATP/NTP directly (e.g. citrate synthase). <b>Synthetase</b> (EC 6 ligase) <i>requires</i> ATP/NTP hydrolysis. A <b>kinase</b> transfers $\text{P}_i$ from ATP (EC 2); a <b>phosphorylase</b> cleaves a bond using inorganic $\text{P}_i$ (EC 2); a <b>phosphatase</b> removes $\text{P}_i$ using $\text{H}_2\text{O}$ (EC 3).</p>`)}

${h3(2, 'Catalytic Mechanisms, Transition State & Environment')}
${C(r`<p>Most catalytic power arises from <b>binding energy ($\Delta G_B$)</b>: weak non-covalent interactions between enzyme and substrate maximize at the <b>transition state ($\ddagger$)</b>, not the ground state. This is the core insight of the <b>induced-fit model</b> (Koshland) over the rigid lock-and-key model (Fischer).</p>`)}
${SPLIT(G.reactionCoord, [
  F('Rate Enhancement vs $\\Delta\\Delta G^\\ddagger$', r`$k=\dfrac{k_B T}{h}e^{-\Delta G^\ddagger/RT},\quad \dfrac{k_{\text{cat}}}{k_{\text{uncat}}}=e^{\Delta\Delta G^\ddagger/RT}$`, r`lowering $\Delta G^\ddagger$ by only $5.7\text{ kJ mol}^{-1}$ gives $\approx 10\times$ speedup at $298\text{ K}$`),
  F('Binding Energy Principle', r`$\Delta G^\ddagger_{\text{cat}}=\Delta G^\ddagger_{\text{uncat}}-\Delta G_B$`, r`tighter binding to $\text{TS}^\ddagger$ than to $\text{S}$ prevents thermodynamic traps`),
  box('key', 'Why ES Cannot Be Too Stable', r`<p>If the ES well drops too deep, $\Delta G^\ddagger$ for converting $\text{ES}\to\text{TS}^\ddagger$ becomes larger—the enzyme holds substrate tightly and stops turning over.</p>`),
].join(''), 58)}
${MATRIX('Major Modes of Enzymatic Catalysis',
  ['Mechanism', r`How It Lowers $\Delta G^\ddagger$`, 'Classic Lehninger Example'],
  [
    ['<b>Acid–Base</b>', r`Transfers $\text{H}^+$ via His, Asp, Glu, Cys, Tyr, Lys side chains`, r`RNase A (His12 base, His119 acid); lysozyme (Glu35/Asp52)`],
    ['<b>Covalent</b>', r`Forms transient covalent enzyme–substrate intermediate`, r`Chymotrypsin (<b>Ser195</b> nucleophile attacks carbonyl C)`],
    ['<b>Metal-Ion</b>', r`Orients substrate, mediates redox, stabilizes $\text{–ve}$ charge`, r`Carbonic anhydrase ($\text{Zn}^{2+}$ generates $\text{OH}^-$); DNA pol ($\text{Mg}^{2+}$)`],
    ['<b>Proximity &amp; Orientation</b>', r`Brings reactants together and freezes rotational entropy`, r`Accounts for up to $10^5\times$ rate gain in bimolecular reactions`],
    ['<b>TS Stabilization</b>', r`H-bonds/electrostatics selectively cradle the $\text{TS}^\ddagger$`, r`Chymotrypsin <b>oxyanion hole</b> (Gly193/Ser195 backbone NH)`],
  ],
)}
${SPLIT(G.phTempCurve, [
  F('pH Optimum (Bell Curve)', r`$\text{pH}_{\text{opt}}\approx \tfrac{1}{2}(\text{p}K_{a1}+\text{p}K_{a2})$`, r`Pepsin $\approx 2$ · Lysozyme $\approx 5.2$ · Trypsin $\approx 7.8$ · Alk. phosphatase $\approx 9.5$`),
  F('Temperature &amp; $Q_{10}$ Rule', r`$Q_{10}=\dfrac{\text{Rate}(T+10^\circ\text{C})}{\text{Rate}(T)}\approx 2$`, r`below $T_{\text{opt}}$ rate doubles per $+10^\circ\text{C}$; above $T_{\text{opt}}$ unfolding drops activity steeply`),
  box('note', 'Chymotrypsin Catalytic Triad', r`<p><b>Asp102</b> polarizes <b>His57</b>, which deprotonates <b>Ser195</b> to create a potent alkoxide nucleophile. Mechanism proceeds via a covalent <b>acyl-enzyme intermediate</b> (burst kinetics).</p>`),
].join(''), 58)}

<!--pb-->
${h3(3, 'Michaelis–Menten Kinetics & Catalytic Efficiency')}
${C(r`<p>Under the <b>Briggs–Haldane steady-state approximation</b> ($d[ES]/dt \approx 0$), enzyme–substrate reaction $\text{E}+\text{S} \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} \text{ES} \xrightarrow{k_2} \text{E}+\text{P}$ yields a hyperbolic velocity law. Initial velocity $v_0$ is measured when $[P]\approx 0$ so the reverse reaction is negligible.</p>`)}
${SPLIT(G.mmCurve, [
  F('Michaelis–Menten Equation', r`$v_0=\dfrac{V_{\max}[S]}{K_m+[S]},\quad V_{\max}=k_{\text{cat}}[E]_T$`, r`at $[S]=K_m$, $v_0=V_{\max}/2$; at $[S]=15K_m$, $v_0/V_{\max}=15/16=0.9375$`),
  F('Michaelis Constant $K_m$ (Steady-State)', r`$K_m=\dfrac{k_{-1}+k_2}{k_1}\quad (\approx K_d\text{ only if }k_2\ll k_{-1})$`, r`units: M (concentration). <i>Not</i> always equal to dissociation constant $K_d = k_{-1}/k_1$!`),
  F('Turnover &amp; Specificity Constant', r`$k_{\text{cat}}=\dfrac{V_{\max}}{[E]_T}\ (\text{s}^{-1}),\quad \text{Efficiency}=\dfrac{k_{\text{cat}}}{K_m}\ (\text{M}^{-1}\text{s}^{-1})$`, r`catalytic perfection (diffusion limit): $10^8\text{–}10^9\ \text{M}^{-1}\text{s}^{-1}$ (e.g. carbonic anhydrase, catalase)`),
].join(''), 58)}
${bento(
  span(4, F('First-Order Regime ($[S]\\ll K_m$)', r`$v_0\approx \dfrac{V_{\max}}{K_m}[S]=\dfrac{k_{\text{cat}}}{K_m}[E]_T[S]$`, r`rate is proportional to $[S]$; linear initial rise`)),
  span(4, F('Zero-Order Regime ($[S]\\gg K_m$)', r`$v_0\approx V_{\max}=k_{\text{cat}}[E]_T$`, r`enzyme is saturated; rate independent of $[S]$`)),
  span(4, F('At Half-Max Velocity', r`$[S]=K_m \implies v_0=\dfrac{V_{\max}}{2}$`, r`for $90\%$ $V_{\max}$ need $[S]=9K_m$; for $99\%$ need $99K_m$`)),
  span(12, F('Enzyme Activity Units &amp; Purification Metrics', r`$1\text{ IU}=1\ \mu\text{mol min}^{-1}\quad|\quad 1\text{ katal}=1\ \text{mol s}^{-1}=6\times 10^7\text{ IU}\quad|\quad \text{Specific Activity}=\dfrac{\text{Total IU}}{\text{mg protein}}$`, r`fold purification $= \text{SA}_{\text{step}}/\text{SA}_{\text{crude}}$; % yield $= 100\times(\text{Total IU}_{\text{step}}/\text{Total IU}_{\text{crude}})$`)),
)}
${MATRIX('Linearized Plots of Michaelis–Menten Kinetics',
  ['Plot Name', 'Linear Equation', 'y-axis vs x-axis', 'Slope', 'y-intercept', 'x-intercept'],
  [
    ['<b>Lineweaver–Burk</b>', r`$\dfrac{1}{v_0}=\dfrac{K_m}{V_{\max}}\dfrac{1}{[S]}+\dfrac{1}{V_{\max}}$`, r`$1/v_0$ vs $1/[S]$`, r`$\dfrac{K_m}{V_{\max}}$`, r`$\dfrac{1}{V_{\max}}$`, r`$-\dfrac{1}{K_m}$`],
    ['<b>Eadie–Hofstee</b>', r`$v_0=-K_m\dfrac{v_0}{[S]}+V_{\max}$`, r`$v_0$ vs $v_0/[S]$`, r`$-K_m$`, r`$V_{\max}$`, r`$\dfrac{V_{\max}}{K_m}$`],
    ['<b>Hanes–Woolf</b>', r`$\dfrac{[S]}{v_0}=\dfrac{1}{V_{\max}}[S]+\dfrac{K_m}{V_{\max}}$`, r`$[S]/v_0$ vs $[S]$`, r`$\dfrac{1}{V_{\max}}$`, r`$\dfrac{K_m}{V_{\max}}$`, r`$-K_m$`],
  ],
)}
${grid(2,
  DEF('Why Eadie–Hofstee & Hanes–Woolf Are Better', r`Lineweaver–Burk heavily magnifies errors at low $[S]$ (large $1/[S]$). Hanes–Woolf and Eadie–Hofstee distribute experimental error more evenly across $[S]$.`),
  box('key', 'Bisubstrate Reaction Patterns (LB Plot)', r`<p><b>Sequential</b> (ordered or random, ternary complex $\text{EAB}$): lines at varying $[B]$ <b>intersect</b> left of $y$-axis.<br><b>Ping-Pong</b> (double displacement, modified $\text{E}'$): lines are <b>parallel</b> (e.g. transaminases).</p>`),
)}

<!--pb-->
${h3(4, 'Enzyme Inhibition — Reversible & Irreversible')}
${C(r`<p>Reversible inhibitors obey the general modified Michaelis–Menten equation using two dimensionless factors: $\alpha = 1+\dfrac{[I]}{K_I}$ (inhibitor binds free $\text{E}$) and $\alpha' = 1+\dfrac{[I]}{K'_I}$ (inhibitor binds $\text{ES}$ complex):</p>`)}
${F('General Reversible Inhibition Law', r`$v_0=\dfrac{V_{\max}[S]}{\alpha K_m+\alpha'[S]} \implies V^{\text{app}}_{\max}=\dfrac{V_{\max}}{\alpha'},\quad K^{\text{app}}_m=\dfrac{\alpha}{\alpha'}K_m$`, r`double-reciprocal form: $\dfrac{1}{v_0}=\dfrac{\alpha K_m}{V_{\max}}\dfrac{1}{[S]}+\dfrac{\alpha'}{V_{\max}}$`)}
${SPLIT(G.lbInhibition, [
  box('key', 'Diagnostic Intersection Rules (LB Plot)', r`<p>• <b>Competitive</b> ($\alpha\gt 1,\,\alpha'=1$): intersects on <b>$y$-axis</b>.<br>• <b>Uncompetitive</b> ($\alpha=1,\,\alpha'\gt 1$): <b>parallel</b> lines (same slope!).<br>• <b>Pure Non-comp</b> ($\alpha=\alpha'\gt 1$): intersects on <b>$x$-axis</b>.<br>• <b>Mixed</b> ($\alpha\neq\alpha'$): intersects <b>left of $y$-axis</b> (above $x$-axis if $\alpha\gt\alpha'$; below if $\alpha'\gt\alpha$).</p>`),
  box('trap', 'Competitive Inhibition at High [S]', r`<p>Because $I$ and $S$ compete for the <b>same active site</b>, saturating $[S]\to\infty$ outcompetes $I$, so $V_{\max}$ is <i>unchanged</i>—only apparent $K_m$ rises by factor $\alpha$.</p>`),
].join(''), 58)}
${MATRIX('Complete Comparison of Reversible Inhibition Types',
  ['Type', 'Binds To', r`Apparent $V_{\max}$`, r`Apparent $K_m$`, r`Slope ($K_m/V_{\max}$)`, r`Ratio $V_{\max}/K_m$`, 'Example'],
  [
    ['<b>Competitive</b>', r`Free $\text{E}$ only`, 'Unchanged', r`$\uparrow$ ($\alpha K_m$)`, r`$\uparrow$ ($\times\alpha$)`, r`$\downarrow$ ($\div\alpha$)`, 'Statins (HMG-CoA), methotrexate'],
    ['<b>Uncompetitive</b>', r`$\text{ES}$ only`, r`$\downarrow$ ($V_{\max}/\alpha'$)`, r`$\downarrow$ ($K_m/\alpha'$)`, '<b>Unchanged</b>', '<b>Unchanged</b>', 'Lithium on inositol monophosphatase'],
    ['<b>Pure Non-comp</b>', r`$\text{E}$ &amp; $\text{ES}$ ($K_I=K'_I$)`, r`$\downarrow$ ($V_{\max}/\alpha$)`, '<b>Unchanged</b>', r`$\uparrow$ ($\times\alpha$)`, r`$\downarrow$ ($\div\alpha$)`, r`Some heavy metals ($\text{Ag}^+$)`],
    ['<b>Mixed</b>', r`$\text{E}$ &amp; $\text{ES}$ ($K_I\neq K'_I$)`, r`$\downarrow$ ($V_{\max}/\alpha'$)`, r`$\uparrow$ or $\downarrow$ ($\frac{\alpha}{\alpha'}K_m$)`, r`$\uparrow$ ($\times\alpha$)`, r`$\downarrow$ ($\div\alpha$)`, 'Allosteric/multisite drugs'],
  ],
)}
${SPLIT(G.ehUncomp, [
  F('Eadie–Hofstee Signature of Uncompetitive Inhibition', r`$v_0 = -\dfrac{K_m}{\alpha'}\dfrac{v_0}{[S]} + \dfrac{V_{\max}}{\alpha'}$`, r`both intercepts shrink by $\alpha'$, except the <b>$x$-intercept $V_{\max}/K_m$ stays constant</b>!`),
  DEF('Irreversible &amp; Suicide Inhibitors', r`Form stable <b>covalent bonds</b> with active-site residues, reducing effective $[E]_T$ (lowers $V_{\max}$, not removable by dialysis). <b>Suicide (mechanism-based)</b> inhibitors become reactive via the enzyme's own catalysis: <b>allopurinol</b> $\to$ oxypurinol (xanthine oxidase); <b>penicillin</b> (glycopeptide transpeptidase); <b>aspirin</b> (acetylates COX Ser); <b>DIPF</b> (Ser proteases).`),
].join(''), 58)}

<!--pb-->
${h3(5, 'Enzyme Regulation — Allostery, Feedback & Zymogens')}
${C(r`<p>Metabolic flux is controlled at <b>rate-limiting, committed steps</b>—typically highly exergonic, irreversible reactions far from equilibrium. Allosteric enzymes deviate from Michaelis–Menten hyperbolas and display <b>sigmoidal ($S$-shaped) kinetics</b> caused by subunit cooperativity.</p>`)}
${SPLIT(G.allostericPlot, [
  F('Hill Equation &amp; Cooperativity', r`$\dfrac{v_0}{V_{\max}}=\dfrac{[S]^{n_H}}{K_{0.5}^{n_H}+[S]^{n_H}}$`, r`$n_H\gt 1$: positive · $n_H=1$: hyperbolic (none) · $n_H\lt 1$: negative cooperativity`),
  F('K-System vs V-System Allostery', r`$\text{K-sys: }\Delta K_{0.5}\ (V_{\max}\text{ fixed})\quad|\quad \text{V-sys: }\Delta V_{\max}\ (K_{0.5}\text{ fixed})$`, r`<b>Homotropic:</b> substrate = effector &nbsp;·&nbsp; <b>Heterotropic:</b> modulator $\neq$ substrate`),
  box('note', 'Feedback Inhibition Time Profiles', r`<p>• <b>No feedback:</b> smooth rise to steady plateau.<br>• <b>Short-delay negative:</b> fast damped dip to lower steady state.<br>• <b>Long-delay negative:</b> sustained <b>oscillations</b> around setpoint.<br>• <b>Positive feedback:</b> sharp autocatalytic spike / switch.</p>`),
].join(''), 58)}
${MATRIX('Comparing Allosteric Models: MWC (Concerted) vs KNF (Sequential)',
  ['Feature', 'MWC (Monod–Wyman–Changeux, Symmetry)', 'KNF (Koshland–Némethy–Filmer, Sequential)'],
  [
    ['<b>Subunit States</b>', 'All subunits in <b>same</b> state: all T (tense) or all R (relaxed)', 'Hybrid states allowed (e.g. T-R-T-T); induced fit per subunit'],
    ['<b>Ligand Effect</b>', 'Stabilizes pre-existing R (activator) or T (inhibitor) equilibrium', 'Binding shifts adjacent subunit affinity sequentially'],
    ['<b>Negative Cooperativity</b>', r`<b>Cannot explain</b> negative cooperativity ($n_H\lt 1$)`, '<b>Explains both</b> positive and negative cooperativity'],
    ['<b>Allosteric Constant</b>', r`$L = [T_0]/[R_0]\gg 1$; exclusivity $c=K_R/K_T\ll 1$`, 'Stepwise interaction factors between neighboring subunits'],
  ],
)}
${MATRIX('Other Major Mechanisms of Enzyme Regulation',
  ['Mechanism', 'Reversibility / Speed', 'Key Mechanism &amp; Classic GATE Examples'],
  [
    ['<b>Covalent Modification</b>', 'Reversible · Fast (sec–min)', r`<b>Phosphorylation</b> of Ser/Thr/Tyr (kinases add $\text{P}_i$, phosphatases remove). Example: glycogen phosphorylase <i>a</i> (active) vs <i>b</i>. Others: acetylation, methylation, adenylation, ADP-ribosylation.`],
    ['<b>Zymogen Activation</b>', 'Irreversible · One-time', r`<b>Proteolytic cleavage</b> removes inhibitory peptide to expose active site: <b>pepsinogen</b> $\to$ pepsin (HCl), <b>trypsinogen</b> $\to$ trypsin (enteropeptidase), chymotrypsinogen, blood clotting cascade.`],
    ['<b>Isozymes (Isoenzymes)</b>', 'Genetic · Tissue-specific', r`Distinct subunits/genes catalyzing the <b>same reaction</b> with different $K_m$/$V_{\max}$: <b>LDH</b> ($\text{LDH}_1=\text{H}_4$ heart, $\text{LDH}_5=\text{M}_4$ muscle); <b>Hexokinase</b> (low $K_m$) vs <b>Glucokinase</b> (high $K_m$, liver).`],
    ['<b>Compartmentalization &amp; Transcriptional Control</b>', 'Slow (min–hr)', r`Controls enzyme amount $[E]_T$ (operons, induction/repression) and separates opposing pathways (e.g. fatty acid $\beta$-oxidation in mitochondria vs synthesis in cytosol).`],
  ],
)}
${box('key', 'Allosteric Shortcut — Hexokinase vs Glucokinase', r`<p><b>Hexokinase</b> (muscle/brain) has low $K_m$ ($\approx 0.1\text{ mM}$) and is feedback-inhibited by G6P. <b>Glucokinase</b> (liver) has high $K_m$ ($\approx 10\text{ mM}$), is <i>not</i> inhibited by G6P, and acts as a blood-glucose buffer after meals.</p>`)}

<!--pb-->
${h3(6, 'Bioenergetics, Free Energy & Redox Potentials')}
${C(r`<p>Living cells are <b>open thermodynamic systems</b> at constant $T$ and $P$ obeying the first and second laws. Biochemistry defines the <b>biochemical standard state</b> ($\circ\prime$): $T=298\text{ K}$, $P=1\text{ atm}$, all solutes at $1\text{ M}$ <i>except</i> <b>pH $=7.0$</b> ($[\text{H}^+]=10^{-7}\text{ M}$) and $[\text{H}_2\text{O}]=55.5\text{ M}$ (treated as activity $=1$).</p>`)}
${bento(
  span(6, F('Gibbs Free Energy &amp; Spontaneity', r`$\Delta G = \Delta H - T\Delta S$`, r`$\Delta G\lt 0$: exergonic (spontaneous) · $\Delta G=0$: equilibrium · $\Delta G\gt 0$: endergonic`)),
  span(6, F(r`Actual $\Delta G$ vs Standard $\Delta G^{\circ\prime}$`, r`$\Delta G = \Delta G^{\circ\prime} + RT\ln Q,\quad Q=\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$`, r`at $298\text{ K}$: $RT=2.478\text{ kJ mol}^{-1}$ · $2.303\,RT=5.706\text{ kJ mol}^{-1}$`)),
  span(6, F('Equilibrium Constant Relation', r`$\Delta G^{\circ\prime} = -RT\ln K'_{\text{eq}} = -2.303\,RT\log_{10} K'_{\text{eq}}$`, r`each factor of $10$ in $K'_{\text{eq}}$ shifts $\Delta G^{\circ\prime}$ by $-5.71\text{ kJ mol}^{-1}$ ($-1.36\text{ kcal mol}^{-1}$)`)),
  span(6, F('Redox Free Energy &amp; Nernst Equation', r`$\Delta G^{\circ\prime} = -nF\Delta E^{\circ\prime},\quad \Delta E^{\circ\prime}=E^{\circ\prime}_{\text{acc}}-E^{\circ\prime}_{\text{donor}}$`, r`$F=96.485\text{ kJ mol}^{-1}\text{ V}^{-1}$; Nernst: $E=E^{\circ\prime}+\dfrac{RT}{nF}\ln\dfrac{[\text{ox}]}{[\text{red}]}$`)),
)}
${MATRIX('Key Biological Redox Couples (Ordered Donor → Acceptor)',
  ['Redox Half-Reaction (Oxidant / Reductant)', r`$E^{\circ\prime}$ (V)`, 'Tendency / Biochemical Role'],
  [
    [r`$\text{Succinate}+\text{CO}_2 / \alpha\text{-KG}$`, r`$-0.670$`, 'Strongest common donor; decarboxylation'],
    [r`$\text{Ferredoxin}_{\text{ox}}/\text{Ferredoxin}_{\text{red}}$`, r`$-0.432$`, 'Photosystem I iron–sulfur carrier'],
    [r`$2\text{H}^+/\text{H}_2$ (at pH 7)`, r`$-0.414$`, 'Biochemical hydrogen reference electrode'],
    [r`$\text{NAD}^+/\text{NADH}+\text{H}^+$ &nbsp;($\text{NADP}^+/\text{NADPH}$)`, r`$-0.320$`, 'Primary catabolic/anabolic hydride carrier'],
    [r`$\text{Pyruvate}/\text{Lactate}$`, r`$-0.185$`, 'Terminal acceptor in lactic fermentation'],
    [r`$\text{Fumarate}/\text{Succinate}$ &nbsp;(FAD/$\text{FADH}_2$)`, r`$+0.031$`, 'Complex II / TCA cycle oxidation'],
    [r`$\text{Ubiquinone (Q)}/\text{QH}_2$`, r`$+0.045$`, 'Mobile lipid-soluble ETC electron shuttle'],
    [r`$\text{Cytochrome }c\ (\text{Fe}^{3+}/\text{Fe}^{2+})$`, r`$+0.254$`, 'Transfers 1 $e^-$ from Complex III to IV'],
    [r`$\tfrac{1}{2}\text{O}_2+2\text{H}^+/\text{H}_2\text{O}$`, r`$+0.816$`, '<b>Strongest acceptor</b>; terminal ETC sink'],
  ],
)}
${grid(2,
  box('key', 'Redox Sign Quick-Check', r`<p>Electrons flow spontaneously from <b>more negative $E^{\circ\prime}$</b> (better <b>electron donor</b>, stronger reducing agent) to <b>more positive $E^{\circ\prime}$</b> (better <b>electron acceptor</b>, stronger oxidizing agent) $\implies \Delta E^{\circ\prime}\gt 0 \implies \Delta G^{\circ\prime}\lt 0$.</p>`),
  box('trap', 'Trap — 1 cal vs 1 J Conversions', r`<p>$1\text{ cal} = 4.184\text{ J}$. Check whether a GATE NAT asks in $\text{kJ mol}^{-1}$, $\text{kcal mol}^{-1}$, or $\text{W}$ ($\text{J s}^{-1}$). Remember $R = 8.314\text{ J mol}^{-1}\text{K}^{-1} = 1.987\text{ cal mol}^{-1}\text{K}^{-1}$.</p>`),
)}
${MATRIX(r`Quick Lookup: $K'_{\text{eq}}$ vs $\Delta G^{\circ\prime}$ at $298\text{ K}$`,
  [r`$K'_{\text{eq}}$`, r`$10^{-6}$`, r`$10^{-3}$`, r`$10^{-1}$`, r`$1$`, r`$10^{1}$`, r`$10^{3}$`, r`$10^{6}$`],
  [
    [r`$\Delta G^{\circ\prime}$ (kJ/mol)`, r`$+34.2$`, r`$+17.1$`, r`$+5.7$`, r`$0.0$`, r`$-5.7$`, r`$-17.1$`, r`$-34.2$`],
    [r`Direction`, 'Rev.', 'Rev.', 'Rev.', 'Eq.', 'Fwd.', 'Fwd.', 'Fwd.'],
  ],
)}
${F('Additivity Rule for Coupled Pathways (Hess’s Law)', r`$\Delta G^{\circ\prime}_{\text{net}}=\sum \Delta G^{\circ\prime}_i,\quad K'_{\text{net}}=\prod K'_i$`, r`free energies <b>add</b>; equilibrium constants <b>multiply</b>. Enzymes couple reactions via shared intermediates.`)}

<!--pb-->
${h3(7, 'ATP & High-Energy Phosphoryl-Transfer Compounds')}
${C(r`<p><b>ATP</b> acts as the universal energy currency because its phosphoanhydride bonds have an intermediate phosphoryl-group transfer potential—high enough to donate $\text{P}_i$ to make glucose-6-phosphate, yet low enough to be recharged by PEP, 1,3-BPG, or phosphocreatine.</p>`)}
${MAP('ATP Hydrolysis Mechanism & Reaction Coupling', G.atpHydrolysis, 'Inside cells, high [ATP]/([ADP][Pi]) makes actual phosphorylation potential ΔGp ≈ −50 to −65 kJ/mol, far more exergonic than ΔG°′ = −30.5 kJ/mol.')}
${MATRIX(r`Standard Free Energies of Hydrolysis ($\Delta G^{\circ\prime}$, pH 7, 298 K)`,
  ['Compound', r`$\Delta G^{\circ\prime}$ (kJ/mol)`, r`$\Delta G^{\circ\prime}$ (kcal/mol)`, 'Primary Reason for High/Low Potential'],
  [
    ['<b>Phosphoenolpyruvate (PEP)</b>', r`$-61.9$`, r`$-14.8$`, r`Enol $\to$ keto tautomerization stabilizes product`],
    ['<b>1,3-Bisphosphoglycerate</b>', r`$-49.3$`, r`$-11.8$`, 'Acyl phosphate; resonance + ionization of 3-PG'],
    ['<b>Phosphocreatine</b>', r`$-43.0$`, r`$-10.3$`, 'Rapid muscle ATP buffer; creatine resonance'],
    [r`<b>ATP $\to$ AMP + PP$_i$</b>`, r`$-45.6$`, r`$-10.9$`, r`Pulled further by pyrophosphatase ($-19.2\text{ kJ/mol}$)`],
    [r`<b>ATP $\to$ ADP + P$_i$</b>`, r`$-30.5$`, r`$-7.3$`, r`Electrostatic relief + $\text{P}_i$ resonance + hydration`],
    ['<b>Acetyl-CoA</b> (thioester)', r`$-31.4$`, r`$-7.5$`, 'Thioester lacks resonance stabilization vs O-ester'],
    ['<b>Glucose-6-phosphate</b>', r`$-13.8$`, r`$-3.3$`, 'Low-energy phosphomonoester (substrate trap)'],
    ['<b>Glycerol-3-phosphate</b>', r`$-9.2$`, r`$-2.2$`, 'Low-energy phosphomonoester'],
  ],
)}
${grid(2,
  F(r`Intracellular Phosphorylation Potential $\Delta G_p$`, r`$\Delta G_p = \Delta G^{\circ\prime} + RT\ln\dfrac{[\text{ADP}][\text{P}_i]}{[\text{ATP}]}$`, r`typically $\approx -50\text{ to }-65\text{ kJ mol}^{-1}$ (nearly $2\times$ standard value!)`),
  box('trap', 'Trap — "High-Energy" Does Not Mean Bond Strength', r`<p>A high-energy phosphate bond is <i>not</i> uniquely hard to break; it simply has a large negative $\Delta G^{\circ\prime}$ of hydrolysis because the <b>products</b> are much more stable than the reactant.</p>`),
)}
${DEF('Substrate-Level vs Oxidative Phosphorylation', r`<b>SLP</b> transfers $\text{P}_i$ directly from a high-energy intermediate (PEP, 1,3-BPG, succinyl-CoA) to ADP/GDP. <b>OxPhos</b> uses the proton-motive force ($\Delta p$) across the inner mitochondrial membrane via ATP synthase. <b>Adenylate kinase</b> maintains balance: $2\text{ADP}\rightleftharpoons\text{ATP}+\text{AMP}$ ($\Delta G^{\circ\prime}\approx 0$).`)}

<!--pb-->
${h3(8, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex(r`Example 1 · Finding $K_m$ from $k_{\text{cat}}$ &amp; $v_0$ (2026)`, r`<p>$v_0=2\ \mu\text{M s}^{-1}$, $[S]=10\ \mu\text{M}$, $k_{\text{cat}}=500\text{ s}^{-1}$, $[E]_T=0.01\ \mu\text{M}$.<br><b>Step 1:</b> $V_{\max}=500(0.01)=5\ \mu\text{M s}^{-1}$. <b>Step 2:</b> $2=\frac{50}{K_m+10}\Rightarrow K_m=15\ \mu\text{M}$.</p>`, r`Answer: $K_m = \mathbf{15\times 10^{-6}\text{ M}}$`),
  ex(r`Example 2 · Catalytic Efficiency $k_{\text{cat}}/K_m$ (2025)`, r`<p>$[E]_T=15\text{ nM}$, $[S]=10\ \mu\text{M}$, $v_0=5\ \mu\text{M s}^{-1}$, $K_m=5\ \mu\text{M}$.<br><b>Step 1:</b> $V_{\max}=5\frac{15}{10}=7.5\ \mu\text{M s}^{-1}$. <b>Step 2:</b> $k_{\text{cat}}=\frac{7.5}{0.015}=500\text{ s}^{-1}$.</p>`, r`Answer: $\frac{k_{\text{cat}}}{K_m}=\mathbf{100\times 10^{6}\text{ M}^{-1}\text{s}^{-1}}$`),
)}
${grid(2,
  ex(r`Example 3 · Competitive Inhibition $K_I$`, r`<p>$K_m=2\text{ mM}$, $[I]=4\text{ mM}$, $K_m^{\text{app}}=6\text{ mM}$, $V_{\max}$ fixed.<br><b>Step 1:</b> $\alpha=\frac{6}{2}=3$. <b>Step 2:</b> $3=1+\frac{4}{K_I}\Rightarrow K_I=2\text{ mM}$.</p>`, r`Answer: $\alpha=\mathbf{3},\quad K_I=\mathbf{2\text{ mM}}$`),
  ex(r`Example 4 · Lineweaver–Burk Plot (2024)`, r`<p>$y$-int $=0.357\text{ mM}^{-1}\text{ s}$, slope $=2.10\text{ s}$.<br><b>Step 1:</b> $V_{\max}=\frac{1}{0.357}=2.80\text{ mM s}^{-1}$. <b>Step 2:</b> $K_m=\frac{2.10}{0.357}=5.88\text{ mM}$.</p>`, r`Answer: $V_{\max}=\mathbf{2.80\text{ mM s}^{-1}},\ K_m=\mathbf{5.88\text{ mM}}$`),
)}
${grid(2,
  ex(r`Example 5 · $\Delta G^{\circ\prime}$ from $K'_{\text{eq}}$`, r`<p>At $298\text{ K}$, $K'_{\text{eq}}=0.01$, $R=8.314\text{ J mol}^{-1}\text{K}^{-1}$.<br><b>Step 1:</b> $\Delta G^{\circ\prime}=-RT\ln(0.01)=-(8.314)(298)(-4.605)=+11.41\text{ kJ mol}^{-1}$.<br><b>Step 2:</b> Couple to ATP ($-30.5$): net $\Delta G^{\circ\prime}=-19.09\text{ kJ mol}^{-1}$ (spontaneous).</p>`, r`Answer: $\Delta G^{\circ\prime}=\mathbf{+11.41\text{ kJ mol}^{-1}}$`),
  ex(r`Example 6 · Redox $\Delta G^{\circ\prime}$ &amp; ATP Power (2026)`, r`<p><b>(a)</b> Pyr/Lac ($-0.185$) vs $\text{NAD}^+$/NADH ($-0.320$): $\Delta E^{\circ\prime}=+0.135\text{ V}$, $n=2$. $\Delta G^{\circ\prime}=-2(96.485)(0.135)=-26.05\text{ kJ mol}^{-1}$.<br><b>(b)</b> $5\times 10^{13}$ cells, $10^9\text{ ATP cell}^{-1}\text{min}^{-1}$, $12\text{ kcal mol}^{-1}$:<br>$P=\frac{5\times 10^{22}}{60\times 6.023\times 10^{23}}\times 12{,}000\times 4.18 = 69.40\text{ W}$.</p>`, r`Answer: (a) $\mathbf{-26.05\text{ kJ mol}^{-1}}$ · (b) $\mathbf{69.40\text{ W}}$`),
)}
${h3(9, 'Last-Minute Checklist')}
${grid(2,
  DIMCHK('Unit & Sign Sanity Checks', [
    r`<b>Units:</b> $K_m$: M · $k_{\text{cat}}$: $\text{s}^{-1}$ · $k_{\text{cat}}/K_m$: $\text{M}^{-1}\text{s}^{-1}$.`,
    r`<b>Ratio:</b> If $[S]=nK_m$, then $v_0/V_{\max}=n/(n+1)\in(0,1)$.`,
    r`<b>Signs:</b> $K'_{\text{eq}}\gt 1 \iff \Delta G^{\circ\prime}\lt 0 \iff \Delta E^{\circ\prime}\gt 0$.`,
    r`<b>LB plot:</b> $K_m=\text{slope}/y\text{-int}$ (never the reciprocal).`,
  ]),
  PTS('Before You Enter the Exam Hall', [
    r`Enzymes lower $\Delta G^\ddagger$, never $\Delta G^{\circ\prime}$ or $K'_{\text{eq}}$. EC 1–6: Ox-Red, Trans, Hydro, Lyase, Isom, Ligase.`,
    r`Comp: same $V_{\max}$, $\uparrow K_m$. Uncomp: $\downarrow V_{\max}$, $\downarrow K_m$ (LB parallel; EH $x$-int fixed). Non-comp: $\downarrow V_{\max}$, same $K_m$.`,
    r`MWC = concerted (no neg. coop.); KNF = sequential (handles $n_H\lt 1$).`,
    r`$RT_{298}=2.478$, $2.303RT_{298}=5.706\text{ kJ mol}^{-1}$, $F=96.485\text{ kJ mol}^{-1}\text{V}^{-1}$.`,
    r`PEP ($-61.9$), 1,3-BPG ($-49.3$), PCr ($-43.0$) phosphorylate ADP; ATP $= -30.5\text{ kJ mol}^{-1}$.`,
  ]),
)}
{{CTA}}`
