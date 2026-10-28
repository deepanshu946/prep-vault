// JEE Main Chemistry, Equilibrium (chemical + ionic): long concept sheet. Build: node tools/notes/build_sheet.mjs chem/chemical-equilibrium --dpi 70
// Sources: Opus brief chem/chemical-equilibrium.md; every number recomputed in Python; tools/notes/chemcheck.py for equations.
// Left off (brief marks `verify`): the general concentrated-electrolyte Ksp formula for A_xB_y (jee_main-20260406s2-q56, options unchecked); the A <=> B + C/2 Kp expression is derived, not quoted.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-chemical-equilibrium.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Why reactions stop short of completion and how to predict where: dynamic equilibrium, $K_c$ and $K_p$, Le Chatelier’s principle, then ionic equilibrium (acids and bases, pH, hydrolysis, buffers, titration curves) and solubility product. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XI · Equilibrium'],
  scope: r`dynamic equilibrium and physical equilibria · law of chemical equilibrium, $K_c$ and $K_p$ · $ΔG$, $ΔG^\circ$ and $K$ · Le Chatelier’s principle · acids and bases (Arrhenius, Brønsted–Lowry, Lewis) · ionisation of water, pH · weak acids and bases, multistage ionisation · common ion effect · salt hydrolysis · buffers · solubility product.`,
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Dynamic equilibrium and the equilibrium constant')}
${SPLIT(G.approach, [C(r`<ul class="cl">
<li>Many reactions do not go to completion. When forward and reverse rates become equal, the concentrations stop changing: this is <b>dynamic equilibrium</b>. Nothing visible happens, but both reactions continue.</li>
<li>Equilibrium can be approached from either side and is reached only in a <b>closed</b> system. At a given temperature the same ratio of concentrations (the constant $K$) is reached from reactants alone, products alone, or any mixture.</li>
<li>A <b>catalyst</b> speeds up both directions equally: equilibrium is reached sooner, but its position and $K$ do not change.</li>
</ul>`)].join(''), 96)}
${T('Physical equilibria', ['Equilibrium', 'Example and fact'], [
  [r`solid $\rightleftharpoons$ liquid`, r`ice $\rightleftharpoons$ water at $273$ K and $1$ atm; higher pressure lowers the melting point of ice (water is denser than ice)`],
  [r`liquid $\rightleftharpoons$ vapour`, r`water in a closed vessel: vapour pressure is constant at a given $T$, rises with $T$`],
  [r`solid $\rightleftharpoons$ vapour`, 'sublimation of iodine or camphor in a closed vessel'],
  [r`gas $\rightleftharpoons$ dissolved gas`, r`Henry's law: $p=K_Hx$ (see Solutions); solubility falls as temperature rises`]])}
${DEF('Law of chemical equilibrium', r`For $a\,\ce{A} + b\,\ce{B} \rightleftharpoons c\,\ce{C} + d\,\ce{D}$ at equilibrium and constant temperature, $K_c=[C]^c[D]^d\,/\,([A]^a[B]^b)$, using molar concentrations; $K_p$ is the same expression with partial pressures. Pure solids and pure liquids (and the solvent, water) are left out: their activity is $1$.`)}
${grid(3,
  F('$K_p$ and $K_c$', r`$K_p=K_c\,(RT)^{\Delta n_g}$`, r`$\Delta n_g$ = gaseous products $-$ gaseous reactants; $R=0.0821$ L atm K$^{-1}$ mol$^{-1}$ with $p$ in atm ($0.083$ with bar)`),
  F('Mole fractions', r`$K_p=K_x\,P^{\Delta n_g}$`, r`$K_x$ from mole fractions, $P$ the total pressure; $p_i=x_iP$`),
  F('Direction: reaction quotient', r`$Q\lt K$ forward, $Q\gt K$ backward`, r`$Q$ has the form of $K$ with the present concentrations; $Q=K$ at equilibrium`))}
${T('Manipulating K', ['Change to the equation', 'New constant'], [
  ['reverse the reaction', r`$1/K$`],
  [r`multiply the coefficients by $n$`, r`$K^n$`],
  ['add two equations', r`$K_1\times K_2$`],
  ['subtract (reverse and add)', r`$K_1/K_2$`],
  [r`change of temperature`, r`$K$ changes (the only thing that changes $K$)`]])}
${grid(2,
  box('key', 'Key idea', r`<p>$K\gg1$: mostly products at equilibrium; $K\ll1$: mostly reactants; $K$ says how far, not how fast. $K$ depends only on the equation as written and on $T$, never on concentrations, pressure, volume or catalyst.</p>`),
  box('trap', 'Trap', r`<p>$K_p=K_c$ only if $\Delta n_g=0$ ($\ce{H2 + I2 <=> 2HI}$). For $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$, $K_p=p_{\ce{CO2}}$ and $K_c=[\ce{CO2}]$: the solids are left out. Keep the unit of $p$ consistent with $R$.</p>`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Degree of dissociation and equilibrium calculations')}
${STEPS('The ICE table', [
  r`Write the balanced equation and the initial moles (or concentrations) of every species.`,
  r`Let the change be $-x$ (or $-\alpha\times$ initial) for the reactant; products change by their coefficients times $x$.`,
  r`Equilibrium = initial + change. For gases, find the total moles $n_t$ and use $p_i=\dfrac{n_i}{n_t}P$ (or divide moles by $V$ for $K_c$).`,
  r`Substitute into $K_p$ or $K_c$, solve, and check that the result is physical (moles $\gt0$).`])}
${T(r`Standard dissociation results (start with $1$ mol, degree of dissociation $\alpha$, total pressure $P$)`, ['Equilibrium', 'Total moles', 'Expression'], [
  [r`$\ce{PCl5 <=> PCl3 + Cl2}$`, r`$1+\alpha$`, r`$K_p=\dfrac{\alpha^2P}{1-\alpha^2}$`],
  [r`$\ce{N2O4 <=> 2NO2}$`, r`$1+\alpha$`, r`$K_p=\dfrac{4\alpha^2P}{1-\alpha^2}$`],
  [r`$\ce{2NH3 <=> N2 + 3H2}$`, r`$1+\alpha$`, r`$K_p=\dfrac{27\alpha^4P^2}{16(1-\alpha^2)^2}$`],
  [r`$\ce{A <=> B + 1/2 C}$`, r`$1+\alpha/2$`, r`$K_p=\dfrac{\alpha\,(\alpha/2)^{1/2}P^{1/2}}{(1-\alpha)(1+\alpha/2)^{1/2}}$ (derive; small $\alpha$: $\dfrac{\alpha^{3/2}P^{1/2}}{\sqrt2}$)`]])}
${grid(2,
  F('Degree of dissociation from vapour density', r`$\alpha=\dfrac{D-d}{(n-1)\,d}$`, r`$D$ = initial (undissociated) vapour density, $d$ = vapour density at equilibrium, $n$ = moles of gas from $1$ mol of reactant; $d\propto1/n_t$`),
  F('Link to Gibbs energy', r`$\Delta G^\circ=-2.303\,RT\log K$`, r`$\Delta G=\Delta G^\circ+2.303\,RT\log Q$; $K=10^{-\Delta G^\circ/2.303RT}$ (see Thermodynamics)`))}
${grid(2,
  F('Temperature dependence (van’t Hoff)', r`$\log\dfrac{K_2}{K_1}=\dfrac{\Delta H^\circ}{2.303R}\left(\dfrac1{T_1}-\dfrac1{T_2}\right)$`, r`$\Delta H^\circ$ in J mol$^{-1}$; endothermic: $K$ rises with $T$; exothermic: $K$ falls`),
  box('trap', 'Trap', r`<p>Raising the temperature speeds up <b>both</b> directions. $K$ rises only if the forward reaction is endothermic. Do not use $\alpha\ll1$ shortcuts when $\alpha$ is not small (above about $5\%$): solve the quadratic.</p>`))}
${grid(2,
  QC(r`$\ce{PCl5}$ is $50\%$ dissociated at $2$ atm total pressure. $K_p$?`, r`$K_p=\dfrac{\alpha^2P}{1-\alpha^2}=\dfrac{0.25\times2}{0.75}=0.667$ atm.`),
  QC(r`$K_c=0.5$ for $\ce{N2 + 3H2 <=> 2NH3}$ at $500$ K. $K_p$ (atm)?`, r`$\Delta n_g=-2$: $K_p=\dfrac{0.5}{(0.0821\times500)^2}=3.0\times10^{-4}$.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, "Le Chatelier's principle")}
${DEF("Le Chatelier's principle", r`If a system at equilibrium is disturbed by a change of concentration, pressure, volume or temperature, it shifts in the direction that partly opposes the change. It tells the direction of the shift, not its size.`)}
${T(r`Effect of a change on $\ce{A + B <=> C + D}$-type equilibria`, ['Change', 'Shift', 'Does $K$ change?'], [
  [r`add reactant or remove product`, 'forward', 'no'],
  [r`add product or remove reactant`, 'backward', 'no'],
  [r`increase pressure (decrease volume)`, r`towards fewer gas moles`, 'no'],
  [r`no change in gas moles ($\Delta n_g=0$)`, 'no shift with pressure', 'no'],
  [r`inert gas, constant volume`, 'none (partial pressures unchanged)', 'no'],
  [r`inert gas, constant pressure`, r`towards more gas moles (volume grows, like a pressure drop)`, 'no'],
  [r`raise $T$: forward endothermic`, r`forward`, r`$K$ increases`],
  [r`raise $T$: forward exothermic`, r`backward`, r`$K$ decreases`],
  [r`catalyst`, 'no shift; equilibrium reached faster', 'no']])}
${grid(2,
  PTS('Industrial examples', [
    r`Haber: $\ce{N2 + 3H2 <=> 2NH3}$, $\Delta H\approx-92$ kJ: high pressure favours $\ce{NH3}$; low $T$ favours yield, but about $700$ K and iron catalyst is the compromise for rate.`,
    r`Contact: $\ce{2SO2 + O2 <=> 2SO3}$, exothermic: high pressure, about $720$ K, $\ce{V2O5}$.`,
    r`$\ce{CaCO3 <=> CaO + CO2}$: endothermic, gas formed; heated in an open kiln so $\ce{CO2}$ escapes and the reaction goes on.`]),
  box('why', 'Why it works', r`<p>The system re-balances $Q$ against $K$. Adding a reactant makes $Q\lt K$, so the forward reaction runs until $Q=K$ again. A temperature rise is different: it changes $K$ itself, in the direction that absorbs heat.</p>`))}
${grid(2,
  box('trap', 'Trap', r`<p>Adding an inert gas at <b>constant volume</b> does nothing. A catalyst never shifts equilibrium or changes $K$. Increasing pressure by adding more of a reactant is a concentration change, not a volume change. Heating always raises both rates.</p>`),
  QC(r`Effect of raising $T$ and of compressing on $\ce{N2O4 <=> 2NO2}$ ($\Delta H=+57$ kJ)?`, r`Endothermic: higher $T$ shifts forward (more brown $\ce{NO2}$). Compression shifts to fewer moles: backward (paler).`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Acids, bases, pH and the ionisation of water')}
${VS({ title: 'Acid-base definitions', items: [
    r`<b>Arrhenius</b>: acid gives $\ce{H+}$, base gives $\ce{OH-}$ in water.`,
    r`<b>Brønsted-Lowry</b>: acid is a proton donor, base a proton acceptor; an acid and its <b>conjugate base</b> differ by one $\ce{H+}$. A stronger acid has a weaker conjugate base.`,
    r`<b>Lewis</b>: acid is an electron-pair acceptor ($\ce{BF3}$, $\ce{AlCl3}$, $\ce{Fe^{3+}}$, $\ce{H+}$, carbocations), base an electron-pair donor ($\ce{NH3}$, $\ce{H2O}$, $\ce{OH-}$, amines).`] },
  { title: 'Examples and amphoteric species', items: [
    r`$\ce{HCl + H2O -> H3O+ + Cl-}$: $\ce{HCl}$ acid, $\ce{Cl-}$ its conjugate base.`,
    r`$\ce{NH3 + H2O <=> NH4+ + OH-}$: $\ce{NH3}$ base, $\ce{NH4+}$ its conjugate acid.`,
    r`Amphoteric (both): $\ce{H2O}$, $\ce{HCO3-}$, $\ce{HSO4-}$, $\ce{H2PO4-}$.`,
    r`Conjugate pair constants: $K_aK_b=K_w$, $pK_a+pK_b=14$.`] })}
${SPLIT(G.phScale, [grid(1, F('Ionic product of water', r`$K_w=[\ce{H+}][\ce{OH-}]=10^{-14}$ (at $298$ K)`, r`$pH+pOH=14$; $K_w$ rises with $T$, so hot pure water is neutral at pH below $7$ (about $6.1$ at $373$ K, $K_w\approx5.5\times10^{-13}$)`)),
  grid(1, F('pH', r`$pH=-\log[\ce{H+}]$`, r`pH $\lt7$ acidic, $=7$ neutral, $\gt7$ basic (at $298$ K); a change of one pH unit is a factor $10$`))].join(''), 96)}
${T('Strength of acids and bases', ['Idea', 'Rule'], [
  ['strong acids', r`$\ce{HCl}$, $\ce{HBr}$, $\ce{HI}$, $\ce{HNO3}$, $\ce{H2SO4}$ (first step), $\ce{HClO4}$: fully ionised, $[\ce{H+}]=C$`],
  ['strong bases', r`$\ce{NaOH}$, $\ce{KOH}$, $\ce{Ba(OH)2}$, $\ce{Ca(OH)2}$: $[\ce{OH-}]=C\times$ number of $\ce{OH}$`],
  ['very dilute strong acid', r`for $C\lt10^{-6}$ M, include water: $[\ce{H+}]=C+[\ce{OH-}]$; $10^{-8}$ M $\ce{HCl}$ gives pH $6.98$, not $8$`],
  ['acid strength and $K_a$', r`larger $K_a$ (smaller $pK_a$) is stronger; oxo-acids: more oxygens on the central atom, stronger ($\ce{HClO4}\gt\ce{HClO3}\gt\ce{HClO2}\gt\ce{HClO}$)`]])}
${grid(2,
  F('Weak acid (Ostwald)', r`$K_a=\dfrac{C\alpha^2}{1-\alpha}\approx C\alpha^2$`, r`$\alpha=\sqrt{K_a/C}$, $[\ce{H+}]=\sqrt{K_aC}$, $pH=\tfrac12(pK_a-\log C)$; valid for $\alpha\lt5\%$; $\alpha$ rises on dilution`),
  F('Weak base', r`$[\ce{OH-}]=\sqrt{K_bC}$`, r`$pOH=\tfrac12(pK_b-\log C)$, $pH=14-pOH$`))}
${grid(2,
  box('why', 'Why it works', r`<p>Dilution favours ionisation (Le Chatelier on $\ce{HA <=> H+ + A-}$): $\alpha$ rises as $C$ falls, but $[\ce{H+}]=C\alpha=\sqrt{K_aC}$ still falls. $K_a$ itself does not change with dilution, only with temperature.</p>`),
  PTS('Polyprotic acids and common ion effect', [
    r`$\ce{H3PO4}$ and $\ce{H2CO3}$ ionise in steps with $K_{a1}\gg K_{a2}\gg K_{a3}$; nearly all $\ce{H+}$ comes from the first step, $[\ce{A^{2-}}]\approx K_{a2}$ for a pure $\ce{H2A}$ solution.`,
    r`<b>Common ion effect</b>: adding a salt with an ion common to a weak electrolyte pushes the equilibrium back and lowers its ionisation ($\ce{CH3COONa}$ added to $\ce{CH3COOH}$ lowers $[\ce{H+}]$).`]))}
${grid(2,
  QC(r`pH and $\alpha$ of $0.1$ M $\ce{CH3COOH}$ ($K_a=1.8\times10^{-5}$)?`, r`$[\ce{H+}]=\sqrt{1.8\times10^{-6}}=1.34\times10^{-3}$; pH $=2.87$; $\alpha=1.34\%$.`),
  QC(r`pH of $0.1$ M $\ce{NH3}$ ($K_b=1.8\times10^{-5}$)?`, r`$[\ce{OH-}]=1.34\times10^{-3}$, pOH $2.87$, pH $=11.13$.`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Salt hydrolysis, buffers and titration')}
${C(r`<p>A <b>salt</b> dissolved in water can react with it (<b>hydrolysis</b>) if it contains the conjugate of a weak acid or weak base. The ion of a strong acid or strong base does not react. So the pH of a salt solution depends on which parent is weak.</p>`)}
${T('pH of salt solutions', ['Salt of', 'Example', 'Hydrolysis', 'pH formula'], [
  [r`strong acid + strong base`, r`$\ce{NaCl}$, $\ce{KNO3}$`, 'none', r`$7$`],
  [r`weak acid + strong base`, r`$\ce{CH3COONa}$, $\ce{Na2CO3}$`, r`$\ce{A- + H2O <=> HA + OH-}$ (basic)`, r`$pH=7+\tfrac12pK_a+\tfrac12\log C$`],
  [r`strong acid + weak base`, r`$\ce{NH4Cl}$, $\ce{CuSO4}$`, r`$\ce{BH+ + H2O <=> B + H3O+}$ (acidic)`, r`$pH=7-\tfrac12pK_b-\tfrac12\log C$`],
  [r`weak acid + weak base`, r`$\ce{CH3COONH4}$`, 'both ions hydrolyse', r`$pH=7+\tfrac12(pK_a-pK_b)$, independent of $C$`]])}
${grid(3,
  F('Hydrolysis constant', r`$K_h=\dfrac{K_w}{K_a}\ \text{(anion)},\ \dfrac{K_w}{K_b}\ \text{(cation)}$`, r`$h=\sqrt{K_h/C}$ degree of hydrolysis (weak acid + weak base: $h=\sqrt{K_w/K_aK_b}$)`),
  F('Acidic buffer', r`$pH=pK_a+\log\dfrac{[\text{salt}]}{[\text{acid}]}$`, r`Henderson; $\ce{CH3COOH}$ + $\ce{CH3COONa}$, $pK_a=4.74$`),
  F('Basic buffer', r`$pOH=pK_b+\log\dfrac{[\text{salt}]}{[\text{base}]}$`, r`$\ce{NH3}$ + $\ce{NH4Cl}$, $pK_b=4.74$`))}
${DEF('Buffer', r`A solution that resists a change in pH on adding small amounts of acid or base: a weak acid with its conjugate base (or a weak base with its conjugate acid) in comparable amounts. The acid component takes up added $\ce{OH-}$, the base component takes up added $\ce{H+}$. Buffer capacity is greatest when $[\text{salt}]=[\text{acid}]$, where $pH=pK_a$ (effective range $pK_a\pm1$).`)}
${FIGROW(G.titrationSA, G.titrationWA)}
${T('Titration and indicators', ['Titration', 'Equivalence-point pH', 'Suitable indicator'], [
  [r`strong acid + strong base`, r`$7$`, r`methyl orange ($3.1$ to $4.4$) or phenolphthalein ($8.3$ to $10$); the jump spans pH $4$ to $10$`],
  [r`weak acid + strong base`, r`$\gt7$ (hydrolysis of $\ce{A-}$)`, r`phenolphthalein; at half-equivalence $pH=pK_a$`],
  [r`strong acid + weak base`, r`$\lt7$`, r`methyl orange`],
  [r`weak acid + weak base`, r`near $7$ but no sharp jump`, 'no indicator works well']])}
${grid(2,
  T('Common indicators', ['Indicator', 'pH range', 'Colour change'], [
    ['methyl orange', '3.1 to 4.4', 'red to yellow'],
    ['methyl red', '4.4 to 6.2', 'red to yellow'],
    ['litmus', '5 to 8', 'red to blue'],
    ['phenol red', '6.8 to 8.4', 'yellow to red'],
    ['phenolphthalein', '8.3 to 10', 'colourless to pink']]),
  PTS('Buffer facts', [
    r`A buffer is good only within $pK_a\pm1$ (ratio $[\text{salt}]/[\text{acid}]$ between $0.1$ and $10$).`,
    r`Adding $x$ mol $\ce{OH-}$ turns $x$ mol acid into salt: $pH=pK_a+\log\dfrac{s+x}{a-x}$; adding acid does the reverse.`,
    r`Dilution does not change the pH of a buffer (the ratio is unchanged) but lowers its capacity.`,
    r`Blood is buffered by $\ce{H2CO3}/\ce{HCO3-}$ near pH $7.4$; $\ce{CH3COOH}/\ce{CH3COO-}$ ($4.74$) and $\ce{NH3}/\ce{NH4+}$ ($9.26$) are the textbook pairs.`]))}
${grid(2,
  box('trap', 'Trap', r`<p>Do not use Henderson once the weak acid is fully neutralised: that is a salt solution (hydrolysis). After mixing an acid and a base, first do the stoichiometry in mmol, then classify what is left: excess strong acid or base, a buffer, or a salt only. $10^{-8}$ M $\ce{HCl}$ is pH $6.98$, never $8$.</p>`),
  QC(r`$100$ mL of $0.1$ M $\ce{CH3COOH}$ is mixed with $50$ mL of $0.1$ M $\ce{NaOH}$ ($pK_a=4.74$). pH?`, r`$5$ mmol acid left and $5$ mmol $\ce{CH3COO-}$ formed: half-neutralised, $pH=pK_a=4.74$.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Solubility product')}
${DEF('Solubility product', r`For a sparingly soluble salt $\ce{A_xB_y(s) <=> xA^{y+}(aq) + yB^{x-}(aq)}$ in a saturated solution, $K_{sp}=[\ce{A^{y+}}]^x[\ce{B^{x-}}]^y$ (at fixed $T$). If the molar solubility is $s$: $K_{sp}=x^xy^y\,s^{x+y}$. A solid forms (precipitation) when the ionic product $Q_{sp}\gt K_{sp}$; the solid dissolves when $Q_{sp}\lt K_{sp}$.`)}
${T('$K_{sp}$ in terms of the molar solubility $s$', ['Type', 'Examples', '$K_{sp}$', '$s$'], [
  ['AB', r`$\ce{AgCl}$, $\ce{BaSO4}$`, r`$s^2$`, r`$\sqrt{K_{sp}}$`],
  [r`$\ce{AB2}$ or $\ce{A2B}$`, r`$\ce{CaF2}$, $\ce{Ag2CrO4}$, $\ce{Ca(OH)2}$`, r`$4s^3$`, r`$(K_{sp}/4)^{1/3}$`],
  [r`$\ce{AB3}$ or $\ce{A3B}$`, r`$\ce{Al(OH)3}$, $\ce{Fe(OH)3}$`, r`$27s^4$`, r`$(K_{sp}/27)^{1/4}$`],
  [r`$\ce{A3B2}$ or $\ce{A2B3}$`, r`$\ce{Ca3(PO4)2}$`, r`$108s^5$`, r`$(K_{sp}/108)^{1/5}$`],
  [r`$\ce{A3B4}$ (JEE favourite)`, r`$\ce{Zr3(PO4)4}$`, r`$6912\,s^7$`, r`$(K_{sp}/6912)^{1/7}$`]])}
${grid(3,
  F('Common ion', r`$s\approx\dfrac{K_{sp}}{C}\ \text{(AB)},\ \dfrac{K_{sp}}{C^2}\ \text{(}\ce{AB2}\text{ in }C\text{ of B)}$`, r`neglect $s$ beside $C$; solubility falls`),
  F('Precipitation test', r`$Q_{sp}\gt K_{sp}$`, r`mix, dilute (volumes add), then compute ionic product; the first to cross $K_{sp}$ precipitates first`),
  F('pH and solubility', r`$\ce{M(OH)_n}$: $[\ce{OH-}]=ns$`, r`buffering the pH fixes $[\ce{OH-}]$ and then $s=K_{sp}/[\ce{OH-}]^n$; salts of weak acids dissolve more in acid`))}
${grid(2,
  box('trap', 'Trap', r`<p>Compare solubilities from $K_{sp}$ only for salts of the <b>same type</b>. $\ce{AgCl}$ ($K_{sp}=1.8\times10^{-10}$, $s=1.3\times10^{-5}$ M) and $\ce{Ag2CrO4}$ ($K_{sp}=1.1\times10^{-12}$, $s=6.5\times10^{-5}$ M): the smaller $K_{sp}$ is the <b>more</b> soluble salt because the powers differ. Never forget $x^xy^y$, and that volumes add on mixing.</p>`),
  QC(r`$K_{sp}$ of $\ce{AgCl}$ is $1.8\times10^{-10}$. Solubility in water and in $0.1$ M $\ce{NaCl}$?`, r`Water: $\sqrt{1.8\times10^{-10}}=1.34\times10^{-5}$ M. In NaCl: $s\approx\dfrac{1.8\times10^{-10}}{0.1}=1.8\times10^{-9}$ M.`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex('Dissociation from pressure', r`<p>$1$ mol of $\ce{N2O4}$ is $75\%$ dissociated at total pressure $P$. $K_p$?</p>`, r`$\ce{N2O4 <=> 2NO2}$: $K_p=\dfrac{4\alpha^2P}{1-\alpha^2}=\dfrac{4(0.5625)P}{0.4375}=5.14\,P$`),
  ex('Vapour density', r`<p>$\ce{PCl5}$ (vapour density $104.25$ undissociated) has $d=69.5$ at equilibrium. $\alpha$?</p>`, r`$\alpha=\dfrac{D-d}{(n-1)d}=\dfrac{104.25-69.5}{69.5}=0.50$`))}
${grid(2,
  ex('Combining constants', r`<p>$\ce{A <=> B}$ has $K_1=4$ and $\ce{B <=> C}$ has $K_2=0.5$. $K$ for $\ce{C <=> A}$?</p>`, r`$\ce{A<=>C}$: $K=K_1K_2=2$; reverse: $K=1/2=0.5$`),
  ex('Direction of reaction', r`<p>For $\ce{H2 + I2 <=> 2HI}$, $K_c=50$. A mixture has $[\ce{H2}]=[\ce{I2}]=0.1$, $[\ce{HI}]=0.8$ M. Which way?</p>`, r`$Q=\dfrac{0.8^2}{0.1\times0.1}=64\gt50$: backward`))}
${grid(2,
  ex('pH of a salt', r`<p>pH of $0.1$ M $\ce{CH3COONa}$ ($pK_a=4.74$) and of $0.02$ M $\ce{NH4Cl}$ ($K_b=10^{-5}$)?</p>`, r`$7+\tfrac12(4.74)+\tfrac12\log0.1=8.87$; $7-\tfrac12(5)-\tfrac12\log0.02=5.35$`),
  ex('Ammonium acetate', r`<p>pH of $\ce{CH3COONH4}$ with $K_a=K_b=1.8\times10^{-5}$?</p>`, r`$7+\tfrac12(pK_a-pK_b)=7$ (neutral, but the ions are hydrolysed)`))}
${grid(2,
  ex('Buffer', r`<p>pH of $0.1$ M $\ce{CH3COOH}$ and $0.2$ M $\ce{CH3COONa}$ ($pK_a=4.74$)?</p>`, r`$pH=4.74+\log2=5.04$`),
  ex('Mixing acid and base', r`<p>$50$ mL of $0.1$ M $\ce{HCl}$ and $50$ mL of $0.2$ M $\ce{NaOH}$. pH?</p>`, r`excess $\ce{OH-}$: $10-5=5$ mmol in $100$ mL $=0.05$ M; pOH $1.30$, pH $12.70$`))}
${grid(2,
  ex('Solubility product', r`<p>$\ce{Ca(OH)2}$ has $K_{sp}=5.5\times10^{-6}$. Solubility and pH of the saturated solution?</p>`, r`$s=(K_{sp}/4)^{1/3}=0.0111$ M; $[\ce{OH-}]=0.0222$, pOH $1.65$, pH $12.35$`),
  ex('Precipitation', r`<p>Equal volumes of $2\times10^{-5}$ M $\ce{Ag+}$ and $2\times10^{-5}$ M $\ce{Cl-}$ are mixed. Does $\ce{AgCl}$ ($K_{sp}=1.8\times10^{-10}$) precipitate?</p>`, r`volumes double, so each is $10^{-5}$ M: $Q=10^{-10}\lt1.8\times10^{-10}$: no precipitate`))}
${grid(2,
  ex('Equilibrium moles', r`<p>$2$ mol $\ce{A}$ and $2$ mol $\ce{B}$ react in a $1$ L flask: $\ce{A + B <=> C + D}$, $K_c=4$. Equilibrium amounts?</p>`, r`$K_c=\dfrac{x^2}{(2-x)^2}=4\Rightarrow\dfrac{x}{2-x}=2$, $x=\dfrac43$: $\ce{C}=\ce{D}=1.33$ mol, $\ce{A}=\ce{B}=0.67$ mol`),
  ex('Common ion effect', r`<p>$\alpha$ of $0.1$ M $\ce{CH3COOH}$ ($K_a=1.8\times10^{-5}$) after adding $0.1$ M $\ce{CH3COONa}$?</p>`, r`$[\ce{H+}]=K_a\dfrac{[\text{acid}]}{[\text{salt}]}=1.8\times10^{-5}$ M, so $\alpha=\dfrac{1.8\times10^{-5}}{0.1}=0.018\%$ (down from $1.34\%$); pH $=4.74$`))}
${grid(2,
  ex('Mixing strong acids', r`<p>$10$ mL of $0.1$ M $\ce{HCl}$ is mixed with $30$ mL of $0.05$ M $\ce{HNO3}$. pH?</p>`, r`$[\ce{H+}]=\dfrac{1.0+1.5}{40}=0.0625$ M; pH $=1.20$`),
  ex('Hydrolysis', r`<p>$K_h$ and degree of hydrolysis of $0.1$ M $\ce{CH3COONa}$ ($K_a=1.8\times10^{-5}$)?</p>`, r`$K_h=\dfrac{10^{-14}}{1.8\times10^{-5}}=5.6\times10^{-10}$; $h=\sqrt{K_h/C}=7.5\times10^{-5}$`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Which constant ($K_c$, $K_p$, $K_a$, $K_{sp}$)? Is the species a solid (leave it out)? Strong or weak? Do the stoichiometry of any mixing before you use a formula. Did the volumes add?</p>`)}
<ul class="check">
  <li>$K=\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$; $K_p=K_c(RT)^{\Delta n_g}$; reverse $1/K$; $\times n$: $K^n$; add: multiply; $Q\lt K$ forward; only $T$ changes $K$.</li>
  <li>$\ce{PCl5}$: $K_p=\alpha^2P/(1-\alpha^2)$; $\ce{N2O4}$: $4\alpha^2P/(1-\alpha^2)$; $\alpha=(D-d)/((n-1)d)$; $\Delta G^\circ=-2.303RT\log K$.</li>
  <li>Le Chatelier: more reactant forward; pressure up towards fewer moles; inert gas at constant $V$ no effect; heating favours the endothermic direction; catalyst no shift.</li>
  <li>$K_w=10^{-14}$; $pH+pOH=14$; $K_aK_b=K_w$; $[\ce{H+}]=\sqrt{K_aC}$; $pH=\tfrac12(pK_a-\log C)$; very dilute acid: add $10^{-7}$.</li>
  <li>Salts: WA+SB $pH=7+\tfrac12pK_a+\tfrac12\log C$; SA+WB $pH=7-\tfrac12pK_b-\tfrac12\log C$; WA+WB $pH=7+\tfrac12(pK_a-pK_b)$; buffer $pH=pK_a+\log(\text{salt}/\text{acid})$.</li>
  <li>$K_{sp}=x^xy^ys^{x+y}$: AB $s^2$, $\ce{AB2}$ $4s^3$, $\ce{AB3}$ $27s^4$, $\ce{A3B4}$ $6912s^7$; precipitate if $Q_{sp}\gt K_{sp}$; common ion cuts solubility.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Equilibrium', meta })
