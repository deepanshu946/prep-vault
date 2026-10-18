// JEE Main Chemistry, Some Basic Concepts of Chemistry: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/basic-concepts --dpi 55
// Sources: Opus brief content/learn/research/jee_main/chem/basic-concepts.md + Haiku notes basic-concepts-concepts.md; every number and equation re-derived (tools/notes/chemcheck.py balances every \ce equation).
// Left off (brief "Needs verification"): nothing is stated as "NTA says"; the 11.2 factor is shown with its 22.4 L assumption (and 11.35 for 22.7 L).
// Corrected: the notes' CaCO3/MgCO3 heating example is sensitive to atomic-mass rounding (1.19 g with 100 and 84, 1.16 g with 100.09 and 84.31), so a clean 18.4 g / 8.8 g CO2 example (10 g + 8.4 g) is used instead.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-basic-concepts.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The language and arithmetic of chemistry: matter, units and significant figures, the laws of chemical combination, the mole, empirical and molecular formulae, balanced equations with limiting reagent and yield, and every way of stating the concentration of a solution. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XI · Some Basic Concepts of Chemistry'],
  scope: 'matter and its nature · Dalton\'s atomic theory · atoms, molecules, elements, compounds · laws of chemical combination · atomic and molecular masses · the mole and molar mass · percentage composition, empirical and molecular formulae · chemical equations and stoichiometry · limiting reagent and yield · molarity, molality, mole fraction, normality, ppm, volume strength.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Matter, units and measurement')}
${SPLIT(G.matterTree, [DEF('Matter', r`Anything that has mass and occupies space. A <b>physical change</b> (melting, dissolving, boiling) leaves the substance the same; a <b>chemical change</b> makes new substances, and only that is written as an equation.`),
  PTS('Atoms, molecules, compounds', [
    r`An <b>atom</b> is the smallest particle of an element that takes part in a reaction; a <b>molecule</b> is the smallest particle that can exist on its own (H$_2$, O$_3$, P$_4$, S$_8$ are molecules of elements, with atomicity 2, 3, 4, 8).`,
    r`A <b>compound</b> has two or more elements combined in a fixed ratio by mass; its properties differ from those of its elements. Ionic solids such as NaCl have <b>formula units</b>, not molecules.`,
    r`A <b>mixture</b> keeps the properties of its parts and is separated by physical methods.`
  ])].join(''), 96)}
${grid(2,
  T('SI base units', ['Quantity', 'Unit', 'Symbol'], [
    ['length', 'metre', 'm'], ['mass', 'kilogram', 'kg'], ['time', 'second', 's'], ['amount of substance', 'mole', 'mol'], ['temperature', 'kelvin', 'K'], ['electric current', 'ampere', 'A'], ['luminous intensity', 'candela', 'cd']]),
  T('Prefixes and conversions', ['Prefix', 'Factor', 'Prefix', 'Factor'], [
    ['tera T', r`$10^{12}$`, 'centi c', r`$10^{-2}$`], ['giga G', r`$10^{9}$`, 'milli m', r`$10^{-3}$`], ['mega M', r`$10^{6}$`, 'micro μ', r`$10^{-6}$`], ['kilo k', r`$10^{3}$`, 'nano n', r`$10^{-9}$`], ['deci d', r`$10^{-1}$`, 'pico p', r`$10^{-12}$`]],
    r`$1$ L $=1$ dm$^3=10^3$ cm$^3$; $1$ atm $=101325$ Pa $=760$ mm Hg $=1.013$ bar; $K={}^\circ$C$+273.15$; $1$ cal $=4.184$ J; $1$ Å $=10^{-10}$ m`))}
${grid(2,
  F('Density', r`$d=\dfrac{m}{V}$`, r`g mL$^{-1}$ (= g cm$^{-3}$) or kg m$^{-3}$; water is $1$ g mL$^{-1}$; specific gravity is the same number without a unit`),
  F('Mass and weight', r`$W=mg$`, r`mass is the amount of matter and never changes; weight is the pull of gravity and varies with place. Temperatures below $0$ K do not exist`))}
${grid(2,
  STEPS('Significant figures', [
    r`Every non-zero digit counts; zeros between digits count; <b>leading</b> zeros never count ($0.0035$ has 2); trailing zeros count only after a decimal point ($2.50$ has 3, $250$ has 2 or 3).`,
    r`Exact numbers (a count of $2$ mol, a definition like $100$ cm $=1$ m) have unlimited figures.`,
    r`Multiply or divide: keep as many figures as the least precise factor. Add or subtract: keep as many <b>decimal places</b> as the least precise term.`,
    r`Round only at the end of a calculation; round $5$ upwards.`]),
  STEPS('Factor-label (dimensional analysis)', [
    r`Write what is given with its unit.`,
    r`Multiply by ratios equal to $1$, such as $\dfrac{1000\ \text{mL}}{1\ \text{L}}$ or $\dfrac{M\ \text{g}}{1\ \text{mol}}$, each chosen so the unwanted unit cancels.`,
    r`Check the unit that is left is the one asked for. This catches $\times$ versus $\div$ mistakes before any arithmetic.`]))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Atoms and the laws of chemical combination')}
${T('The laws', ['Law', 'Statement', 'Example'], [
  ['Conservation of mass (Lavoisier)', r`total mass of reactants $=$ total mass of products in a closed system`, r`$2$ g $\ce{H2}$ $+\,16$ g $\ce{O2}$ gives $18$ g $\ce{H2O}$`],
  ['Definite proportions (Proust)', r`a pure compound has the same elements in the same mass ratio, whatever its source`, r`$\ce{H2O}$: H : O $=1:8$ by mass, always`],
  ['Multiple proportions (Dalton)', r`if two elements form more than one compound, the masses of one that combine with a fixed mass of the other are in small whole-number ratio`, r`$\ce{CO}$ and $\ce{CO2}$: $16$ g and $32$ g of O per $12$ g of C, ratio $1:2$`],
  ['Gaseous volumes (Gay-Lussac)', r`gases react in simple whole-number volume ratios, at the same $T$ and $p$`, r`$2$ vol $\ce{H2}$ $+\,1$ vol $\ce{O2}$ $\to2$ vol steam`],
  ['Avogadro', r`equal volumes of gases at the same $T$ and $p$ hold equal numbers of molecules, so volume ratio $=$ mole ratio`, r`explains Gay-Lussac; $V\propto n$`]])}
${VS({ title: 'Dalton\'s postulates that still hold', items: [
    r`Matter is built of atoms; atoms of one element are alike in kind and differ from other elements.`,
    r`Compounds form when atoms of different elements combine in small whole-number ratios.`,
    r`Atoms are neither created nor destroyed in a chemical reaction; they only rearrange.`] },
  { title: 'What is now known to be wrong', items: [
    r`Atoms are indivisible: they hold electrons, protons and neutrons.`,
    r`All atoms of an element have the same mass: <b>isotopes</b> differ (Cl-35, Cl-37).`,
    r`Atoms of different elements always differ in mass: <b>isobars</b> (Ar-40, Ca-40) can match.`] })}
${grid(3,
  F('Atomic mass unit', r`$1\ \text{u}=\dfrac{1}{12}\,m(^{12}\text{C})$`, r`$=1.66\times10^{-24}$ g $=\dfrac{1}{N_A}$ g; relative atomic mass has no unit`),
  F('Average atomic mass', r`$\bar M=\sum x_iM_i$`, r`$x_i$ = fractional abundance of isotope $i$; Cl: $0.7577\times35+0.2423\times37=35.48$`),
  F('Avogadro\'s law', r`$\dfrac{V_1}{n_1}=\dfrac{V_2}{n_2}$`, r`at fixed $T$ and $p$; so $V\propto n$ for ideal gases`))}
${T('Charges to know for writing formulae (criss-cross the charges)', ['Charge', 'Cations', 'Anions'], [
  [r`$+1$ / $-1$`, r`$\ce{H+}$, $\ce{Na+}$, $\ce{K+}$, $\ce{Ag+}$, $\ce{NH4+}$, $\ce{Cu+}$`, r`$\ce{Cl-}$, $\ce{Br-}$, $\ce{I-}$, $\ce{OH-}$, $\ce{NO3-}$, $\ce{HCO3-}$, $\ce{MnO4-}$`],
  [r`$+2$ / $-2$`, r`$\ce{Mg^{2+}}$, $\ce{Ca^{2+}}$, $\ce{Ba^{2+}}$, $\ce{Zn^{2+}}$, $\ce{Fe^{2+}}$, $\ce{Cu^{2+}}$`, r`$\ce{O^{2-}}$, $\ce{S^{2-}}$, $\ce{SO4^{2-}}$, $\ce{CO3^{2-}}$, $\ce{Cr2O7^{2-}}$`],
  [r`$+3$ / $-3$`, r`$\ce{Al^{3+}}$, $\ce{Fe^{3+}}$, $\ce{Cr^{3+}}$`, r`$\ce{PO4^{3-}}$, $\ce{N^{3-}}$`]],
  r`Criss-cross: $\ce{Al^{3+}}$ with $\ce{SO4^{2-}}$ gives $\ce{Al2(SO4)3}$; $\ce{Ca^{2+}}$ with $\ce{PO4^{3-}}$ gives $\ce{Ca3(PO4)2}$. Total positive charge $=$ total negative charge.`)}
${grid(2,
  box('key', 'Key idea', r`<p>A statement question usually pins one law to one example: "the ratio of masses of oxygen in CO and CO$_2$ is $1:2$" is multiple proportions; "water from any source is $1:8$" is definite proportions; "$2$ L of H$_2$ gives $2$ L of steam" is Gay-Lussac. Dalton's postulate that atoms are conserved is still the basis of balancing; isotopes break only the equal-mass claim.</p>`),
  QC(r`Copper forms two oxides with $88.9\%$ and $79.9\%$ Cu. Do they obey multiple proportions?`, r`Cu per g of O: $\dfrac{88.9}{11.1}=8.01$ and $\dfrac{79.9}{20.1}=3.98$; ratio $2:1$, so yes ($\ce{Cu2O}$ and $\ce{CuO}$).`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'The mole and molar mass')}
${DEF('Mole', r`The amount of substance containing as many particles as there are atoms in $12$ g of C-12: $N_A=6.022\times10^{23}$ mol$^{-1}$ (Avogadro's number). The molar mass in g mol$^{-1}$ equals the relative atomic or molecular mass in u.`)}
${SPLIT(G.moleMap, [F('One relation, four forms', r`$n=\dfrac{m}{M}=\dfrac{N}{N_A}=\dfrac{V_{gas}}{V_m}=C\,V_{soln}$`, r`$m$ in g, $M$ in g mol$^{-1}$, $V_{gas}$ at STP, $C$ in mol L$^{-1}$ and $V_{soln}$ in L; convert everything to moles first, then to what is asked`)].join('') + PTS('Counting atoms', [
    r`atoms $=n\times(\text{atoms per formula})\times N_A$: $18$ g water is $1$ mol, $N_A$ molecules and $3N_A$ atoms`,
    r`compare samples in units of $N_A$ to avoid large numbers`]), 96)}
${grid(3,
  F('Vapour density', r`$M=2\times\text{VD}$`, r`VD is relative to H$_2$ ($M=2$); relative to air ($29$) use $M=29\times$ density ratio`),
  F('Ideal gas (as a tool)', r`$pV=nRT$`, r`$R=0.0821$ L atm K$^{-1}$ mol$^{-1}=8.314$ J K$^{-1}$ mol$^{-1}$; use when $p$ and $T$ are not STP`),
  F('Mean molar mass', r`$\bar M=\sum x_iM_i$`, r`$x_i$ = mole fraction (equal to volume fraction for gases at the same $T$, $p$)`))}
${T('Molar volume of an ideal gas: which convention?', ['Convention', 'Conditions', r`$V_m$ (L mol$^{-1}$)`], [
  ['old STP (most JEE papers)', r`$273.15$ K, $1$ atm`, '22.4'],
  ['IUPAC STP', r`$273.15$ K, $1$ bar`, '22.7'],
  ['SATP', r`$298.15$ K, $1$ bar`, '24.8']], r`Use the value the question states and keep it throughout one problem. The two STP values differ by about $1.3\%$ (it changes the $11.2$ volume-strength factor to $11.35$).`)}
${grid(2,
  T('Counting particles in one molecule', ['Species', 'Atoms', 'Electrons'], [
    [r`$\ce{H2O}$, $\ce{NH3}$, $\ce{CH4}$`, '3, 4, 5', '10 each'],
    [r`$\ce{CO2}$`, '3', '22'],
    [r`$\ce{H2SO4}$`, '7', '50'],
    [r`$\ce{C6H12O6}$ (glucose)`, '24', '96'],
    [r`$\ce{C12H22O11}$ (sucrose)`, '45', '182']], r`electrons per molecule $=$ sum of atomic numbers; per mole multiply by $N_A$`),
  T('Numbers worth carrying', ['Quantity', 'Value'], [
    [r`mass of one molecule of $\ce{H2O}$`, r`$\dfrac{18}{N_A}=2.99\times10^{-23}$ g`],
    [r`molecules in $1$ mL of gas at STP`, r`$2.69\times10^{19}$`],
    [r`charge on $1$ mol of electrons`, r`$96500$ C (Faraday)`],
    [r`atoms in $1$ g of $\ce{H2O}$`, r`$1.0\times10^{23}$`],
    [r`$1$ mol of $\ce{O2}$ at STP`, r`$32$ g, $22.4$ L, $6.022\times10^{23}$ molecules`]]))}
${grid(2,
  MEM(r`<p>One mole: $6.022\times10^{23}$ particles, $M$ grams, $22.4$ L if it is a gas at STP. $18$ g of water is one mole; $1$ mol of any gas has the same volume, not the same mass.</p>`),
  QC(r`Which has more atoms: $4$ g of He or $4$ g of H$_2$?`, r`He: $1$ mol, $N_A$ atoms; H$_2$: $2$ mol, $4N_A$ atoms. H$_2$ has $4$ times as many.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Composition and formulae')}
${C(r`<ul class="cl">
<li>The <b>empirical formula</b> is the simplest whole-number ratio of atoms; the <b>molecular formula</b> is the actual number of atoms and is a whole-number multiple of it: $(\text{EF})_n$ with $n=M/M_{EF}$.</li>
<li>Percentage composition fixes the empirical formula; the molar mass (from vapour density, osmotic data, mass spectrum) then fixes the molecular formula.</li>
</ul>`)}
${grid(3,
  F('Mass percentage', r`$\%X=\dfrac{(\text{atoms of }X)\,M_X}{M_{compound}}\times100$`, r`for a hydrate use the full molar mass including the water`),
  F('Molecular formula', r`$n=\dfrac{M_{molecular}}{M_{empirical}}$`, r`$n$ must come out whole: if it does not, check the rounding`),
  F('Water of crystallisation', r`$\%\,\text{H}_2\text{O}=\dfrac{18x}{M_{hydrate}}\times100$`, r`CuSO$_4\cdot5$H$_2$O: $M=249.5$, water $\dfrac{90}{249.5}=36.1\%$`))}
${grid(2,
  STEPS('Empirical formula from percentages', [
    r`Take $100$ g, so each percentage becomes grams.`,
    r`Divide each mass by the atomic mass to get moles.`,
    r`Divide all by the smallest to get a ratio.`,
    r`If a value is not whole, multiply: $1.5\to\times2$, $1.33$ or $1.67\to\times3$, $1.25$ or $1.75\to\times4$.`,
    r`Divide $M$ by the empirical mass to get $n$, then scale.`]),
  T('Worked layout: C 40%, H 6.7%, O 53.3%, M = 180', ['Element', 'mass (g)', r`$\div$ atomic mass`, r`$\div$ smallest`], [
    ['C', '40', '3.33', '1'], ['H', '6.7', '6.7', '2'], ['O', '53.3', '3.33', '1']],
    r`EF CH$_2$O (mass $30$); $n=180/30=6$, so C$_6$H$_{12}$O$_6$ (glucose).`))}
${grid(3,
  F('Carbon from CO$_2$', r`$\%\,\text{C}=\dfrac{12}{44}\times\dfrac{m_{\text{CO}_2}}{m_{sample}}\times100$`, r`all the carbon of the sample ends up in the $\ce{CO2}$ collected in KOH`),
  F('Hydrogen from H$_2$O', r`$\%\,\text{H}=\dfrac{2}{18}\times\dfrac{m_{\text{H}_2\text{O}}}{m_{sample}}\times100$`, r`water is absorbed in $\ce{CaCl2}$ or $\ce{Mg(ClO4)2}$ first`),
  F('Oxygen by difference', r`$\%\,\text{O}=100-(\%\text{C}+\%\text{H}+\%\text{N}+\dots)$`, r`oxygen is not estimated directly; nitrogen by Dumas or Kjeldahl (see <b>Purification and Characterisation</b>)`))}
${grid(2,
  box('key', 'Key idea', r`<p>If a compound's mass percentages are given for an element and the molar mass is known, you can skip the empirical step: atoms per molecule $=\dfrac{\%\times M}{100\times A_{element}}$. For $N$ in urea, $\dfrac{46.7\times60}{100\times14}=2$.</p>`),
  box('trap', 'Trap', r`<p>Mass percent of an element in a hydrate includes the water. An empirical ratio of $1.5$ means multiply the whole ratio by $2$, never write a half atom. Do not round $1.33$ to $1$.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Chemical equations and stoichiometry')}
<div>${C(r`<ul class="cl">
<li>A balanced equation has the same number of each kind of atom, and the same charge, on both sides. Its coefficients are <b>mole ratios</b> (and, for gases at the same $T$ and $p$, volume ratios), never mass ratios.</li>
<li>Every stoichiometry problem is the same chain: <b>grams $\to$ moles $\to$ (coefficient ratio) $\to$ moles $\to$ grams, litres or particles</b>.</li>
</ul>`)}
${grid(2,
  STEPS('Balance by inspection', [
    r`Balance the element that appears in the fewest species first (usually a metal), then non-metals.`,
    r`Leave H and O for last; treat a polyatomic ion that stays intact ($\text{SO}_4^{2-}$) as one unit.`,
    r`If a fraction appears, clear it by doubling. Recount every element at the end.`]),
  STEPS('Limiting reagent and yield', [
    r`Convert every reactant to moles.`,
    r`Divide each by its coefficient: the <b>smallest</b> $n/\nu$ is the limiting reagent; the excess left $=n-\nu\times(n/\nu)_{min}$.`,
    r`Product moles $=(n/\nu)_{min}\times\nu_{product}$; this is the <b>theoretical</b> yield.`,
    r`$\%$ yield $=\dfrac{\text{actual}}{\text{theoretical}}\times100$. For an impure sample use $m\times\dfrac{\%\text{purity}}{100}$ first.`]))}</div>
${SPLIT(G.limitingLadder_s, [F('Percentage yield and purity', r`$\%\,\text{yield}=\dfrac{\text{actual}}{\text{theoretical}}\times100,\quad n_{pure}=\dfrac{m\,(\%\text{purity})}{100\,M}$`, r`in a multi-step synthesis the overall yield is the <b>product</b> of the step yields: $80\%$ then $50\%$ gives $40\%$`)].join('') + C(r`<p>For a limiting-reagent problem with a gas, convert volumes to moles first; if all gases are at the same $T$ and $p$ you may use volumes directly in place of moles.</p>`), 62)}
${T('Reactions the chapter uses (all balanced)', ['Reaction', 'Mole fact worth knowing'], [
  [r`$\ce{CaCO3 ->[\Delta] CaO + CO2}$`, r`$100$ g gives $56$ g residue and $22.4$ L CO$_2$ (STP)`],
  [r`$\ce{2KClO3 ->[\Delta][MnO2] 2KCl + 3O2}$`, r`$245$ g gives $96$ g O$_2$ ($67.2$ L)`],
  [r`$\ce{2H2O2 -> 2H2O + O2}$`, r`$68$ g H$_2$O$_2$ gives $22.4$ L O$_2$ (volume strength)`],
  [r`$\ce{Zn + 2HCl -> ZnCl2 + H2}$`, r`$65$ g Zn gives $22.4$ L H$_2$`],
  [r`$\ce{4Al + 3O2 -> 2Al2O3}$`, r`$54$ g Al needs $48$ g O$_2$`],
  [r`$\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$`, r`$160$ g Fe$_2$O$_3$ gives $112$ g Fe`],
  [r`$\ce{CH4 + 2O2 -> CO2 + 2H2O}$`, r`$1$ vol CH$_4$ needs $2$ vol O$_2$`],
  [r`$\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$`, r`$1$ vol gives $3$ vol CO$_2$`],
  [r`$\ce{CuSO4.5H2O ->[\Delta] CuSO4 + 5H2O}$`, r`blue to white; $36.1\%$ mass lost`],
  [r`$\ce{NaOH + HCl -> NaCl + H2O}$`, r`$1:1$; $\ce{Ca(OH)2 + 2HCl -> CaCl2 + 2H2O}$ is $1:2$`]])}
${DERIVE('Eudiometry: burning a gaseous hydrocarbon', [
  [r`$\text{C}_x\text{H}_y+\left(x+\dfrac y4\right)\text{O}_2\to x\,\text{CO}_2+\dfrac y2\,\text{H}_2\text{O}$`, r`balanced by atoms: $x$ C, $y$ H, then O $=2x+\dfrac y2$`],
  [r`$\text{contraction on cooling}=\left(1+\dfrac y4\right)V$`, r`gas before: $1+(x+\frac y4)$; gas after (water now liquid): $x$`],
  [r`$\text{decrease on KOH}=xV$`, r`KOH absorbs the CO$_2$; what remains is excess O$_2$`]], true)}
${grid(2,
  box('key', 'Key idea', r`<p>Mixture problems (heating carbonates, gas mixtures) are two equations in two unknowns: one for the total mass and one for the product (moles of gas, mass of residue). Write the unknowns as $x$ and $y$ in <b>grams</b> and divide by each molar mass.</p>`),
  box('trap', 'Trap', r`<p>Compare moles, never grams, to find the limiting reagent; compare $n/\nu$, not $n$. Heating a carbonate: mass lost is only CO$_2$, and the residue is the oxide, not the metal.</p>`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Concentration of solutions')}
${C(r`<p>A solution is a homogeneous mixture; the substance in smaller amount is the <b>solute</b> and the other is the <b>solvent</b>. Concentration terms differ in what they divide by: <b>volume</b> of solution (changes with temperature) or <b>mass</b> (does not).</p>`)}
${grid(3,
  F('Molarity', r`$M=\dfrac{n_{solute}}{V_{soln}(\text{L})}$`, r`mol L$^{-1}$; depends on temperature`),
  F('Molality', r`$m=\dfrac{n_{solute}}{w_{solvent}(\text{kg})}$`, r`mol kg$^{-1}$; independent of temperature`),
  F('Mole fraction', r`$x_A=\dfrac{n_A}{\sum n},\ \ \sum x=1$`, r`no unit; independent of temperature`))}
${grid(3,
  F('Mass percent', r`$\%\,w/w=\dfrac{\text{g solute}}{\text{g solution}}\times100$`, r`$\%\,w/v$ divides by mL of solution; $\%\,v/v$ by volumes`),
  F('ppm', r`$\dfrac{\text{mass of solute}}{\text{mass of solution}}\times10^6$`, r`for dilute aqueous solutions ppm $=$ mg L$^{-1}$`),
  F('Normality', r`$N=M\times n_f$`, r`$n_f$ is equivalents per mole; $\text{equivalent mass}=\dfrac{M}{n_f}$`))}
${T('Converting between terms', ['From', 'To', 'Formula'], [
  [r`%$\,w/w$ ($w$) and $d$`, 'molarity', r`$M=\dfrac{10\,w\,d}{M_{solute}}$ ($d$ in g mL$^{-1}$)`],
  ['molarity and $d$', 'molality', r`$m=\dfrac{1000\,M}{1000\,d-M\,M_{solute}}$`],
  [r`mole fraction $x_{solute}$`, 'molality', r`$m=\dfrac{1000\,x_{solute}}{x_{solvent}\,M_{solvent}}$`],
  ['molality and $d$', 'molarity', r`$M=\dfrac{1000\,m\,d}{1000+m\,M_{solute}}$`]],
  r`Without a formula: assume $1$ L of solution (if $M$ is given) or $100$ g of solution (if $\%$ is given) or $1000$ g of solvent (if $m$ is given), find solute, solvent and solution masses with $d$, then compute what is asked.`)}
${VS({ title: 'Depend on temperature (volume in the denominator)', items: [
    r`Molarity $M$ and normality $N$: the volume of a solution expands on heating, so the value falls.`,
    r`$\%\,w/v$ and $\%\,v/v$ change for the same reason.`] },
  { title: 'Independent of temperature (masses or moles only)', items: [
    r`Molality $m$, mole fraction $x$, $\%\,w/w$ and ppm: they compare masses or numbers of moles, which do not change.`,
    r`So colligative-property formulas use $m$ and $x$, not $M$ (see <b>Solutions</b>).`] })}
${grid(2,
  F('Dilution', r`$M_1V_1=M_2V_2$`, r`the moles of solute do not change when solvent is added`),
  F('Mixing the same solute', r`$M_{mix}=\dfrac{M_1V_1+M_2V_2}{V_1+V_2}$`, r`volumes taken additive; different solutes that do not react keep their own moles`))}
${grid(2,
  DERIVE('Volume strength of hydrogen peroxide', [
    [r`$\ce{2H2O2 -> 2H2O + O2}$`, r`$68$ g of H$_2$O$_2$ gives $22.4$ L of O$_2$ at STP`],
    [r`$1$ L of $1$ M ($34$ g) $\to$ $11.2$ L O$_2$`, r`half of $22.4$ L`],
    [r`$\text{vol. strength}=11.2\,M=5.6\,N$`, r`$n_f=2$ for H$_2$O$_2$; $11.35\,M$ if $22.7$ L is used`]], true),
  T('n-factor (equivalents per mole)', ['Species', r`$n_f$`], [
    ['acid (basicity), e.g. H$_2$SO$_4$, H$_3$PO$_4$ (as used)', 'H⁺ replaced: 2, 3'],
    ['base (acidity), e.g. Ca(OH)$_2$', '2'],
    ['salt', 'total positive charge'],
    ['KMnO$_4$ acidic / neutral / basic', '5 / 3 / 1'],
    [r`K$_2$Cr$_2$O$_7$ (acidic), $\text{Fe}^{2+}\to\text{Fe}^{3+}$, $\text{C}_2\text{O}_4^{2-}\to2\text{CO}_2$`, '6, 1, 2']],
    r`Law of equivalence: $N_1V_1=N_2V_2$ at the end point; $\text{gram equivalents}=\dfrac{m}{\text{equivalent mass}}$.`))}
${grid(2,
  box('key', 'Key idea', r`<p>Molarity of a dilute aqueous solution is a little <b>smaller</b> than molality, since $1$ L of solution weighs about $1000$ g but contains less than $1000$ g of water; for concentrated solutions the order can reverse.</p>`),
  box('trap', 'Trap', r`<p>Molarity divides by the volume of <b>solution</b>; molality divides by the mass of <b>solvent</b> in kg: subtract the solute from the solution mass. Dilution does not change the moles of solute but changes every concentration.</p>`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex('Counting atoms', r`<p>Number of oxygen atoms in $4.4$ g of CO$_2$ ($M=44$)?</p>`, r`$n=\dfrac{4.4}{44}=0.1$ mol; O atoms $=0.1\times2\times N_A=0.2N_A=1.2\times10^{23}$`),
  ex('Limiting reagent', r`<p>$2$ g H$_2$ and $32$ g O$_2$ react to form water. Mass of water and of the excess reagent?</p>`, r`$n_{\text{H}_2}=1,\ n_{\text{O}_2}=1$; $\dfrac{n}{\nu}$: $0.5$ and $1$, so H$_2$ limits. Water $=1$ mol $=18$ g; O$_2$ left $=1-0.5=0.5$ mol $=16$ g`))}
${grid(2,
  ex('Empirical to molecular formula', r`<p>An organic compound has $40\%$ C, $6.7\%$ H, $53.3\%$ O and molar mass $180$ g mol$^{-1}$. Molecular formula?</p>`, r`ratio C : H : O $=3.33:6.7:3.33=1:2:1$; EF $\ce{CH2O}$ ($30$); $n=\dfrac{180}{30}=6$; $\ce{C6H12O6}$`),
  ex('Molarity from percent', r`<p>Orthophosphoric acid is $70\%$ H$_3$PO$_4$ by mass with density $1.54$ g mL$^{-1}$ ($M=98$). Molarity?</p>`, r`$M=\dfrac{10\times70\times1.54}{98}=11.0$ M`))}
${grid(2,
  ex('Molality from molarity', r`<p>A $0.2$ M CuSO$_4$ solution has density $1.25$ g mL$^{-1}$ ($M=159.5$). Molality?</p>`, r`$m=\dfrac{1000\times0.2}{1000\times1.25-0.2\times159.5}=\dfrac{200}{1218.1}=0.164$ mol kg$^{-1}$`),
  ex('Mixing', r`<p>$20$ mL of $2$ M NaOH is added to $400$ mL of $0.5$ M NaOH. Final molarity?</p>`, r`moles $=0.040+0.200=0.240$; volume $0.420$ L; $M=\dfrac{0.240}{0.420}=0.571$ M`))}
${grid(2,
  ex('Volume strength', r`<p>$30\%$ w/v H$_2$O$_2$ ($M=34$): volume strength at the $22.4$ L convention?</p>`, r`$30$ g per $100$ mL is $300$ g L$^{-1}$, $M=\dfrac{300}{34}=8.82$; $11.2\times8.82=98.8\approx99$ volume`),
  ex('Concentrated acid', r`<p>$98\%$ H$_2$SO$_4$ by mass, density $1.84$ g mL$^{-1}$ ($M=98$): molarity and molality?</p>`, r`$M=\dfrac{10\times98\times1.84}{98}=18.4$ M; $100$ g has $1$ mol acid in $2$ g water, so $m=\dfrac{1}{0.002}=500$ mol kg$^{-1}$`))}
${grid(2,
  ex('Heating a mixture', r`<p>$18.4$ g of CaCO$_3$ and MgCO$_3$ lose $8.8$ g on strong heating. Mass of each? ($M=100$ and $84$)</p>`, r`$n_{\text{CO}_2}=\dfrac{8.8}{44}=0.2$; $\dfrac x{100}+\dfrac{18.4-x}{84}=0.2\Rightarrow x=10$ g CaCO$_3$, $8.4$ g MgCO$_3$`),
  ex('Gas from impure sample', r`<p>Mass of $90\%$ pure KClO$_3$ ($M=122.5$) needed for $11.2$ L O$_2$ at STP?</p>`, r`$n_{\text{O}_2}=0.5$; $n_{\text{KClO}_3}=0.5\times\dfrac23=0.333$; pure $40.8$ g; sample $\dfrac{40.8}{0.90}=45.4$ g`))}
${grid(2,
  ex('Eudiometry', r`<p>$10$ mL of a gaseous hydrocarbon burnt in excess O$_2$ contracts by $30$ mL on cooling and by a further $30$ mL on KOH. Formula?</p>`, r`$xV=30\Rightarrow x=3$; $\left(1+\dfrac y4\right)10=30\Rightarrow y=8$; C$_3$H$_8$`),
  ex('Normality', r`<p>$25$ mL of Fe$^{2+}$ solution needs $20$ mL of $0.02$ M KMnO$_4$ (acidic). Molarity of Fe$^{2+}$?</p>`, r`equivalents of KMnO$_4$ $=0.02\times5\times20=2$ meq $=N_{\text{Fe}}\times25$; $N=0.08$, and as $n_f=1$, $M=0.08$ M`))}
${box('trap', 'Where numericals go wrong', r`<p>Using grams where moles are needed; forgetting to subtract solute mass when finding solvent mass; mixing $22.4$ and $22.7$ in one problem; a missing $n$-factor or coefficient; rounding $1.33$ to $1$ in an empirical formula.</p>`)}
${grid(2,
  ex('Average atomic mass', r`<p>Boron is $19\%$ $^{10}$B and $81\%$ $^{11}$B. Atomic mass?</p>`, r`$\bar M=0.19\times10+0.81\times11=10.81$ u`),
  ex('Percentage yield', r`<p>$6$ g of carbon burns to give $17.6$ g of $\ce{CO2}$. Percentage yield?</p>`, r`$n_{\text{C}}=0.5$ gives $0.5\times44=22$ g (theoretical); $\dfrac{17.6}{22}\times100=80\%$`))}
${grid(2,
  ex('Mole fraction to molality', r`<p>An aqueous solution has solute mole fraction $0.1$. Molality?</p>`, r`$m=\dfrac{1000\,x_{solute}}{x_{water}\times18}=\dfrac{1000\times0.1}{0.9\times18}=6.17$ mol kg$^{-1}$`),
  ex('Hydrate', r`<p>Residue and water lost on heating $2.5$ g of $\ce{CuSO4.5H2O}$ ($M=249.5$; $\ce{CuSO4}=159.5$)?</p>`, r`residue $=2.5\times\dfrac{159.5}{249.5}=1.60$ g; water lost $=2.5-1.60=0.90$ g`))}
${grid(2,
  ex('Limiting gas', r`<p>$10$ g of $\ce{N2}$ and $3$ g of $\ce{H2}$ react to make $\ce{NH3}$. Mass of $\ce{NH3}$?</p>`, r`$\ce{N2 + 3H2 -> 2NH3}$; $\dfrac{n}{\nu}$: $\dfrac{0.357}{1}$ and $\dfrac{1.5}{3}=0.5$, so N$_2$ limits; $\ce{NH3}=0.714$ mol $=12.1$ g`),
  ex('Dilution', r`<p>To what volume must $10$ mL of $12$ M HCl be diluted to get $0.6$ M?</p>`, r`$V_2=\dfrac{12\times10}{0.6}=200$ mL (add $190$ mL of water)`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Moles first. Balanced? Which reagent limits? Volume of solution or mass of solvent? Which molar volume (22.4 or 22.7) does the question use?</p>`)}
<ul class="check">
  <li>$n=m/M=N/N_A=V/22.4$ (STP); $N_A=6.022\times10^{23}$; $1$ u $=1.66\times10^{-24}$ g; $M=2\times$ VD.</li>
  <li>Laws: Lavoisier (mass), Proust (fixed ratio), Dalton (multiple), Gay-Lussac (volumes), Avogadro ($V\propto n$).</li>
  <li>Empirical: $\%\to$ grams $\to\div A\to\div$ smallest $\to$ whole numbers; $n=M/M_{EF}$.</li>
  <li>Limiting reagent: smallest $n/\nu$. Yield $=\dfrac{\text{actual}}{\text{theoretical}}\times100$; use purity before moles.</li>
  <li>$M=\dfrac{10wd}{M_{solute}}$; $m=\dfrac{1000M}{1000d-MM_{solute}}$; $M_1V_1=M_2V_2$; $N=Mn_f$.</li>
  <li>H$_2$O$_2$: volume strength $=11.2M=5.6N$; eudiometry contraction $=(1+y/4)V$, KOH removes $xV$.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Some Basic Concepts of Chemistry', meta })
