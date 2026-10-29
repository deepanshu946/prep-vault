// JEE Main Chemistry, Solutions: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/solutions --dpi 70
// Sources: Opus brief chem/solutions.md + Haiku notes solutions-concepts.md; every number recomputed in Python.
// Left off: azeotrope percentages are quoted only as approximate (95 % ethanol, 68 % HNO3); Henry's law is cross-referenced to Chemical Equilibrium, where the NTA list may place it.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-solutions.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'How concentration is expressed, how a dissolved solute changes the vapour pressure of a solvent (Raoult’s law), and the four colligative properties that follow, with the van’t Hoff factor for electrolytes and association, and Henry’s law for gases. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Solutions'],
  scope: 'concentration terms · vapour pressure and Raoult’s law · ideal and non-ideal solutions, azeotropes · relative lowering of vapour pressure · elevation of boiling point · depression of freezing point · osmotic pressure · molar mass from colligative properties · van’t Hoff factor, dissociation and association · Henry’s law.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Ways of expressing concentration')}
${C(r`<ul class="cl">
<li>A <b>solution</b> is a homogeneous mixture; the component present in the larger amount is the <b>solvent</b>, the other the <b>solute</b>. For a binary solution of solute 2 in solvent 1 we write $n_2,w_2,M_2$ and $n_1,w_1,M_1$.</li>
<li>Terms that use <b>volume</b> (molarity, % w/v) change with temperature because the volume expands; terms that use only <b>mass</b> or <b>moles</b> (molality, mole fraction, % w/w) do not. That is why molality appears in $\Delta T_b$ and $\Delta T_f$ formulas, and molarity in $\pi$.</li>
</ul>`)}
${T('Concentration terms', ['Term', 'Definition', 'Formula', 'Unit'], [
  ['mole fraction $x$', r`moles of one component per total moles`, r`$x_2=\dfrac{n_2}{n_1+n_2},\ x_1+x_2=1$`, 'none'],
  ['molality $m$', r`moles of solute per kg of solvent`, r`$m=\dfrac{1000\,w_2}{M_2\,w_1}$`, r`mol kg$^{-1}$`],
  ['molarity $M$', r`moles of solute per litre of solution`, r`$M=\dfrac{n_2}{V(\text{L})}$`, r`mol L$^{-1}$`],
  ['mass percent', r`g of solute per $100$ g of solution`, r`$\dfrac{w_2}{w_1+w_2}\times100$`, '%'],
  ['volume percent', r`mL of solute per $100$ mL of solution`, r`$\dfrac{V_2}{V}\times100$`, '%'],
  ['ppm', r`parts of solute per $10^6$ parts of solution`, r`$\dfrac{\text{mass of solute}}{\text{mass of solution}}\times10^6$`, 'ppm']])}
${grid(2,
  F('Molarity from mass percent', r`$M=\dfrac{10\,d\,x\%}{M_2}$`, r`$d$ in g mL$^{-1}$, $x\%$ = mass percent; $10$ converts per $100$ g to per $1000$ mL`),
  F('Molality from molarity', r`$m=\dfrac{1000\,M}{1000\,d-M\,M_2}$`, r`$d$ in g mL$^{-1}$, so $1000d$ is grams of solution per litre; molality and molarity are nearly equal only for dilute aqueous solutions`))}
${grid(2,
  box('trap', 'Trap', r`<p>The solvent mass in molality is the <b>solvent only</b>, not the solution. $1$ m means $1$ mol in $1$ kg of solvent, which is more than $1$ L of solution. Use $x_2=\dfrac{m\,M_1}{1000+m\,M_1}$ to go from molality to mole fraction ($M_1=18$ for water).</p>`),
  QC(r`Conc. $\ce{HNO3}$ is $68\%$ w/w, $d=1.41$ g mL$^{-1}$. Molarity and molality?`, r`$M=\dfrac{10\times1.41\times68}{63}=15.2$ M; $m=\dfrac{68/63}{0.032}=33.7$ m ($68$ g solute with $32$ g solvent).`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, "Vapour pressure and Raoult's law")}
${C(r`<ul class="cl">
<li>At a given temperature a liquid is in equilibrium with its vapour at a fixed <b>vapour pressure</b> $p^\circ$, which rises with temperature; the liquid boils when it equals the external pressure. A solution of volatile liquids has a vapour pressure that depends on its composition.</li>
<li>In a liquid mixture the molecules of each component are partly replaced at the surface by the other, so each component's partial pressure falls in proportion to its mole fraction. This is Raoult's law, and it holds exactly for an <b>ideal</b> solution.</li>
</ul>`)}
${DEF("Raoult's law", r`The partial vapour pressure of each volatile component is its mole fraction in the liquid times the vapour pressure of the pure component: $p_A=x_Ap_A^\circ$. For a mixture the total is $p_{total}=p_A+p_B=p_B^\circ+(p_A^\circ-p_B^\circ)x_A$, a straight line in $x_A$.`)}
${grid(3,
  F('Total pressure', r`$p=x_Ap_A^\circ+x_Bp_B^\circ$`, r`the liquid line on a $p$-$x$ graph`),
  F('Vapour composition', r`$y_A=\dfrac{p_A}{p_{total}}$`, r`Dalton; the vapour is richer in the more volatile component ($p^\circ$ larger)`),
  F('Non-volatile solute', r`$p=x_1p_1^\circ,\quad \dfrac{p^\circ-p}{p^\circ}=x_2$`, r`relative lowering of vapour pressure equals the mole fraction of the solute`))}
${SPLIT(G.raoultPlots, [PTS('Reading the three plots', [
  r`Each plot is $p$ against $x_B$: the dashed lines are the partial pressures, the full line the total.`,
  r`Ideal: the total is a straight line from $p_A^\circ$ to $p_B^\circ$.`,
  r`Positive deviation: the curve bulges above the line (weaker A$-$B attraction, $\Delta_{mix}H\gt0$).`,
  r`Negative deviation: the curve sags below it (stronger A$-$B attraction, $\Delta_{mix}H\lt0$).`])].join(''), 96)}
${T('Ideal and non-ideal solutions', ['', 'Ideal', 'Positive deviation', 'Negative deviation'], [
  ['A$-$B forces', 'same as A$-$A and B$-$B', 'weaker than A$-$A, B$-$B', 'stronger'],
  [r`$\Delta_{mix}H$, $\Delta_{mix}V$`, '$0$, $0$', r`$\gt0$, $\gt0$`, r`$\lt0$, $\lt0$`],
  ['vapour pressure', 'on the Raoult line', 'above the line', 'below the line'],
  ['azeotrope', 'none', 'minimum boiling', 'maximum boiling'],
  ['examples', 'benzene + toluene; n-hexane + n-heptane; bromoethane + chloroethane', r`ethanol + water; ethanol + acetone; acetone + $\ce{CS2}$`, r`chloroform + acetone (H bond); $\ce{HNO3}$ + water; $\ce{HCl}$ + water; phenol + aniline`]])}
${SPLIT(G.azeotropes, [DEF('Azeotrope', r`A liquid mixture that boils at a constant temperature and has the same composition in liquid and vapour, so it cannot be separated by fractional distillation. Positive deviation gives a <b>minimum</b>-boiling azeotrope (ethanol + water, about $95\%$ ethanol); negative deviation gives a <b>maximum</b>-boiling one ($\ce{HNO3}$ + water, about $68\%$ $\ce{HNO3}$). The percentages are approximate.`)].join(''), 96)}
${grid(2,
  box('why', 'Why it works', r`<p>Weaker A$-$B attraction lets molecules escape more easily, so the pressure is higher than Raoult predicts and mixing absorbs heat and expands the volume. Stronger A$-$B attraction (hydrogen bonds between chloroform and acetone) holds molecules in, so the pressure is lower and mixing releases heat.</p>`),
  QC(r`Benzene ($75$ torr) and toluene ($22$ torr) are mixed in equal moles. Total pressure and mole fraction of benzene in the vapour?`, r`$p=0.5(75)+0.5(22)=48.5$ torr; $y_{benzene}=\dfrac{37.5}{48.5}=0.77$.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Colligative properties: vapour pressure, boiling and freezing points')}
${DEF('Colligative properties', r`Properties of a dilute solution that depend only on the <b>number</b> of dissolved particles, not on what they are: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure. They apply to a <b>non-volatile</b> solute in a dilute solution.`)}
${SPLIT(G.colligativeDiagram, [PTS('What the p-T graph shows', [
    r`The solute lowers the vapour pressure, so the solution curve lies below the solvent curve.`,
    r`The solution must be heated further to reach $1$ atm: the boiling point rises by $\Delta T_b$.`,
    r`The solution's vapour-pressure curve meets the solid's curve at a lower temperature: the freezing point falls by $\Delta T_f$.`,
    r`The depression is larger than the elevation for the same solution because $K_f\gt K_b$ for water.`])].join(''), 96)}
${grid(3,
  F('Relative lowering', r`$\dfrac{p^\circ-p}{p^\circ}=i\,x_2\approx i\dfrac{w_2M_1}{M_2w_1}$`, r`dilute: $n_2\ll n_1$; exact form $(p^\circ-p)/p=i\,n_2/n_1$`),
  F('Elevation of boiling point', r`$\Delta T_b=i\,K_b\,m$`, r`$K_b$ in K kg mol$^{-1}$, molality $m$; new $T_b=T_b^\circ+\Delta T_b$`),
  F('Depression of freezing point', r`$\Delta T_f=i\,K_f\,m$`, r`new $T_f=T_f^\circ-\Delta T_f$ (the freezing point is <b>lowered</b>)`))}
${grid(2,
  F(r`Molar mass from $\Delta T$`, r`$M_2=\dfrac{1000\,K\,w_2}{\Delta T\,w_1}$`, r`$w_2$ solute and $w_1$ solvent in g; for a non-electrolyte ($i=1$)`),
  F('Constants from solvent data', r`$K_b=\dfrac{R\,T_b^2\,M_1}{1000\,\Delta_{vap}H},\quad K_f=\dfrac{R\,T_f^2\,M_1}{1000\,\Delta_{fus}H}$`, r`$T$ in K, $\Delta H$ in J mol$^{-1}$, $M_1$ in g mol$^{-1}$; water gives $0.512$ and $1.86$ K kg mol$^{-1}$`))}
${T('Cryoscopic and ebullioscopic constants (K kg mol$^{-1}$)', ['Solvent', '$K_b$', '$K_f$', 'Solvent', '$K_b$', '$K_f$'], [
  ['water', '0.52', '1.86', 'benzene', '2.53', '5.12'],
  ['ethanol', '1.20', '1.99', 'acetic acid', '3.07', '3.90'],
  [r`$\ce{CCl4}$`, '5.03', '31.8', 'cyclohexane', '2.79', '20.0']])}
${grid(2,
  box('trap', 'Trap', r`<p>$K_b$ and $K_f$ belong to the <b>solvent</b>, are per molal (not molar), and are independent of the solute. A positive $\Delta T_f$ means the freezing point went <b>down</b>. Use the constants the question gives: textbooks print $0.52$ and $0.512$ for water.</p>`),
  QC(r`Which freezes first on cooling: $0.1$ m glucose or $0.1$ m $\ce{NaCl}$ (assume $i=2$)?`, r`Glucose: $\Delta T_f=0.186$ K; NaCl: $0.372$ K. The glucose solution has the smaller depression, so it starts to freeze at the higher temperature.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Osmosis and osmotic pressure')}
${SPLIT(G.osmosisTube_s, [DEF('Osmosis', r`The net flow of solvent through a <b>semipermeable membrane</b> from the dilute side to the concentrated side (it lets solvent through, not solute). The flow stops when the extra pressure on the concentrated side, the <b>osmotic pressure</b> $\pi$, balances it.`),
  F('Osmotic pressure', r`$\pi=i\,C\,R\,T=i\dfrac{n_2}{V}RT$`, r`$C$ molarity; $R=0.0821$ L atm K$^{-1}$ mol$^{-1}$ (atm) or $0.083$ L bar K$^{-1}$ mol$^{-1}$ (bar); $T$ in K`)].join(''), 62)}
${grid(3,
  F(r`Molar mass from $\pi$`, r`$M_2=\dfrac{w_2RT}{\pi V}$`, r`best for macromolecules (proteins, polymers): a measurable $\pi$ at room temperature, no heating needed`),
  F('Across a membrane', r`$\Delta\pi=\left(\sum iC_1-\sum iC_2\right)RT$`, r`solvent flows toward the side with the larger $\sum iC$; count every ion`),
  F('Isotonic solutions', r`$\pi_1=\pi_2$`, r`$0.9\%$ NaCl (saline) matches blood; hypertonic outside shrinks a cell (plasmolysis), hypotonic swells it`))}
${SPLIT(G.reverseOsmosis_s, [PTS('Reverse osmosis', [
    r`Apply a pressure <b>greater than $\pi$</b> on the solution side and the solvent flows the other way, out of the solution.`,
    r`Used to desalinate sea water. The membrane is a polymer film (cellulose acetate).`,
    r`Osmotic pressure is the colligative property of choice for polymers and proteins: even a very dilute solution gives a $\pi$ that can be read as a column height $h$ ($\pi=h\rho g$).`])].join(''), 62)}
${grid(2,
  box('why', 'Why it works', r`<p>Solvent molecules cross the membrane in both directions, but more cross from the pure solvent (higher solvent "concentration", higher vapour pressure) into the solution. The pressure $\pi$ needed to stop it is the same as the pressure $\pi=iCRT$ of an ideal gas of the solute at the same $C$ and $T$.</p>`),
  QC(r`$0.2$ M glucose is separated by a membrane from $0.05$ M $\ce{NaCl}$ at $300$ K. Net osmotic pressure?`, r`NaCl gives $0.05\times2=0.10$ M of particles; net $=(0.20-0.10)\times0.0821\times300=2.46$ atm, solvent flows into the glucose side.`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, "van't Hoff factor: dissociation and association")}
${DEF("van't Hoff factor $i$", r`The ratio of the observed colligative property to the value calculated assuming no dissociation or association. It corrects the formulas for solutes that split into ions ($i\gt1$) or clump into larger units ($i\lt1$). $i=1$ for non-electrolytes in water.`)}
${grid(3,
  F('Definition', r`$i=\dfrac{\text{observed}}{\text{calculated}}=\dfrac{M_{normal}}{M_{obs}}$`, r`more particles raise every colligative effect; the molar mass found from them goes down`),
  F('Dissociation into $n$ ions', r`$i=1+(n-1)\alpha,\quad \alpha=\dfrac{i-1}{n-1}$`, r`$\alpha$ = degree of dissociation; complete dissociation $\alpha=1$ gives $i=n$`),
  F('Association of $n$ molecules', r`$i=1-\alpha\left(1-\dfrac1n\right)$`, r`dimer: $i=1-\dfrac\alpha2$; complete dimerisation $i=0.5$`))}
${T('Particle count and i', ['Solute (complete ionisation)', 'Particles', '$i$'], [
  ['glucose, urea, sucrose', 'molecules', '1'],
  [r`$\ce{NaCl}$, $\ce{KCl}$, $\ce{HCl}$`, r`$\ce{M+} + \ce{X-}$`, '2'],
  [r`$\ce{CaCl2}$, $\ce{Na2SO4}$, $\ce{K2SO4}$`, '3 ions', '3'],
  [r`$\ce{K3[Fe(CN)6]}$, $\ce{FeCl3}$, $\ce{AlCl3}$`, '4 ions', '4'],
  [r`$\ce{K4[Fe(CN)6]}$, $\ce{Al2(SO4)3}$`, '5 ions', '5'],
  [r`acetic or benzoic acid in benzene`, 'dimers (hydrogen bonded)', r`$\approx0.5$`]])}
${grid(2,
  box('key', 'Key idea', r`<p>For equal molality the order of every colligative property follows $i$: $\ce{Al2(SO4)3}\gt\ce{K3[Fe(CN)6]}\gt\ce{CaCl2}\approx\ce{Na2SO4}\gt\ce{NaCl}\gt$ glucose. Highest boiling point, lowest freezing point, lowest vapour pressure, highest $\pi$: the largest $i\,m$. A real electrolyte has $i$ below the ideal integer because of ion pairing, closer to it on dilution.</p>`),
  box('trap', 'Trap', r`<p>Do not apply $i$ to the molality of the solvent. For a weak electrolyte $i$ comes from $\alpha$; for a strong one use the integer unless the question gives $\alpha$. Association makes the observed molar mass <b>larger</b> and $i\lt1$.</p>`))}
${grid(2,
  QC(r`$\ce{A2B}$ is $30\%$ ionised in water. Find $i$.`, r`$\ce{A2B -> 2A+ + B^{2-}}$, $n=3$: $i=1+2(0.3)=1.6$.`),
  QC(r`Normal and observed molar masses of $\ce{MX2}$ are $164$ and $65.6$. Percent ionisation?`, r`$i=\dfrac{164}{65.6}=2.5$; $\alpha=\dfrac{2.5-1}{3-1}=0.75$, i.e. $75\%$.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, "Henry's law: solubility of gases")}
${SPLIT(G.henryPlot_s, [DEF("Henry's law", r`At a given temperature the partial pressure of a gas above a solution is proportional to the mole fraction of the gas dissolved in it: $p=K_H\,x_{gas}$. A larger $K_H$ means a <b>less</b> soluble gas at a given pressure.`),
  F('Solubility', r`$x_{gas}=\dfrac{p}{K_H}$`, r`$K_H$ in bar or kbar; $\ce{O2}$ in water at $298$ K: $K_H\approx35$ kbar, so air at $0.2$ bar of $\ce{O2}$ gives $x\approx5.7\times10^{-6}$`)].join(''), 62)}
${grid(2,
  PTS('Facts and uses', [
    r`$K_H$ <b>rises</b> with temperature, so a gas is less soluble in hot water (warm soda goes flat, aquatic life suffers in warm water).`,
    r`Soda is bottled under high $\ce{CO2}$ pressure; opening it lowers $p$ and the gas escapes as bubbles.`,
    r`Scuba divers use helium-oxygen mixtures because $\ce{N2}$ dissolves at depth and bubbles out as the bends on rising.`,
    r`At high altitude the partial pressure of $\ce{O2}$ falls, so less dissolves in blood: anoxia, with weakness and poor thinking.`]),
  box('trap', 'Trap', r`<p>$K_H=p/x$, so $K_H$ and solubility move in <b>opposite</b> directions. On a $p$ against $x$ plot, the line with the larger slope is the less soluble gas. On a $\log p$ against $\log x$ plot the slope is $1$ and the intercept $\log K_H$. Henry's law is reached from the Equilibrium unit in some syllabus lists: both sheets keep it.</p>`))}
${grid(2,
  QC(r`At $298$ K the Henry constants of gases w, x, y, z in water are $0.5,2,35,40$ kbar. Which is most soluble, and what is the order?`, r`$x=p/K_H$: smallest $K_H$ dissolves most. Solubility: w $\gt$ x $\gt$ y $\gt$ z.`),
  QC(r`A gas with $K_H=40$ kbar is at $2$ bar over water. Mole fraction dissolved?`, r`$x=\dfrac{2}{40000}=5\times10^{-5}$.`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex('Raoult with two liquids', r`<p>At $300$ K a solution of A and B ($x_A=0.5$) has $p_{total}=80$ torr; at $x_A=0.25$ it is $70$ torr. Find $p_A^\circ$ and $p_B^\circ$.</p>`, r`$p=p_B^\circ+(p_A^\circ-p_B^\circ)x_A$: $0.5(p_A^\circ-p_B^\circ)+p_B^\circ=80$ and $0.25(p_A^\circ-p_B^\circ)+p_B^\circ=70$; subtract: $0.25(p_A^\circ-p_B^\circ)=10$, so $p_A^\circ-p_B^\circ=40$, $p_B^\circ=60$, $p_A^\circ=100$ torr`),
  ex('Relative lowering', r`<p>$18$ g of glucose ($M=180$) in $178.2$ g of water. Relative lowering of vapour pressure?</p>`, r`$n_2=0.1$, $n_1=9.9$: $x_2=\dfrac{0.1}{10}=0.01$, so $p^\circ-p=0.01\,p^\circ$ (a $1\%$ fall)`))}
${grid(2,
  ex('Boiling and freezing', r`<p>$\Delta T_b$ and $\Delta T_f$ for $18$ g of glucose in $1$ kg of water ($K_b=0.52$, $K_f=1.86$)?</p>`, r`$m=0.1$: $\Delta T_b=0.052$ K, $\Delta T_f=0.186$ K; freezes at $-0.186^\circ$C, boils at $100.052^\circ$C`),
  ex('Molar mass', r`<p>$1.5$ g of a non-electrolyte in $50$ g of benzene ($K_f=5.12$) lowers the freezing point by $0.85$ K. $M$?</p>`, r`$M=\dfrac{1000\times5.12\times1.5}{0.85\times50}=181$ g mol$^{-1}$`))}
${grid(2,
  ex('Osmotic molar mass', r`<p>$0.5$ g of a polymer in $200$ mL gives $\pi=2.0\times10^{-3}$ atm at $300$ K. $M$?</p>`, r`$M=\dfrac{wRT}{\pi V}=\dfrac{0.5\times0.0821\times300}{0.002\times0.2}=3.08\times10^4$ g/mol`),
  ex('Electrolyte', r`<p>$\Delta T_f$ of $0.1$ m $\ce{NaCl}$ if it is completely ionised?</p>`, r`$i=2$: $\Delta T_f=2\times1.86\times0.1=0.372$ K; a real value of $i\approx1.9$ would give $0.35$ K`))}
${grid(2,
  ex('Constant from enthalpy', r`<p>$K_b$ of water from $\Delta_{vap}H=40.66$ kJ mol$^{-1}$ at $373.15$ K?</p>`, r`$K_b=\dfrac{8.314\times373.15^2\times18}{1000\times40660}=0.512$ K kg mol$^{-1}$`),
  ex('Order of boiling points', r`<p>Arrange $0.1$ m $\ce{NaCl}$, $\ce{Na2SO4}$, glucose, $\ce{K3[Fe(CN)6]}$ by boiling point.</p>`, r`$i$: $2,3,1,4$; $\Delta T_b\propto i$: glucose $\lt$ NaCl $\lt$ $\ce{Na2SO4}$ $\lt$ $\ce{K3[Fe(CN)6]}$`))}
${grid(2,
  ex('Weak electrolyte', r`<p>A $0.1$ m solution of a weak monobasic acid HA is $2\%$ ionised. $\Delta T_f$ ($K_f=1.86$)?</p>`, r`$n=2$: $i=1+(2-1)(0.02)=1.02$; $\Delta T_f=1.02\times1.86\times0.1=0.19$ K`),
  ex('Association', r`<p>Acetic acid ($M=60$) dimerises completely in benzene. Observed molar mass from freezing-point data?</p>`, r`$i=1-\tfrac12(1)=0.5$; $M_{obs}=\dfrac{M_{normal}}{i}=\dfrac{60}{0.5}=120$ g mol$^{-1}$`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Molality for $\Delta T$, molarity for $\pi$? Is the solute volatile? Is it an electrolyte (find $i$)? Does the freezing point go down? Which units of $R$ and $K$?</p>`)}
<ul class="check">
  <li>$p_A=x_Ap_A^\circ$; $p=x_Ap_A^\circ+x_Bp_B^\circ$; $y_A=p_A/p$; non-volatile solute: $\dfrac{p^\circ-p}{p^\circ}=x_2$.</li>
  <li>$\Delta T_b=iK_bm$; $\Delta T_f=iK_fm$ (new $T_f=T_f^\circ-\Delta T_f$); $M_2=\dfrac{1000Kw_2}{\Delta Tw_1}$; $K=\dfrac{RT^2M_1}{1000\Delta H}$.</li>
  <li>$\pi=iCRT$; $M_2=\dfrac{w_2RT}{\pi V}$; net $\pi=(\sum iC_1-\sum iC_2)RT$; reverse osmosis needs $p\gt\pi$.</li>
  <li>$i=1+(n-1)\alpha$ (dissociation); $i=1-\alpha(1-1/n)$ (association); $i=M_{normal}/M_{obs}$; order of every colligative effect follows $i$.</li>
  <li>Positive deviation: weaker A$-$B, $\Delta H,\Delta V\gt0$, minimum-boiling azeotrope (ethanol + water); negative: stronger A$-$B, maximum-boiling azeotrope (chloroform + acetone, $\ce{HNO3}$ + water).</li>
  <li>$p=K_Hx$: larger $K_H$, less soluble; $K_H$ rises with $T$; vapour is richer in the more volatile component.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Solutions', meta })
