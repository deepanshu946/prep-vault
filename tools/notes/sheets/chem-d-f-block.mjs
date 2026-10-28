// JEE Main Chemistry, d- and f-block elements: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/d-f-block --dpi 70
// Sources: Opus brief chem/d-f-block.md; equations balanced with tools/notes/chemcheck.py, numbers recomputed in Python.
// Left off (brief marks `verify`): the Tb4+/Ce4+ strongest-oxidant PYQ (key not checked), whether La counts among the lanthanoids (shown as "Ce to Lu, La often included"), the mixed-oxide count PYQ; metallic radii and IE values are NCERT values as recalled.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-d-f-block.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The d-block and f-block elements: configurations and their exceptions, trends in size, ionisation and oxidation states, why transition metals are coloured, magnetic and catalytic, then potassium dichromate and potassium permanganate (preparation, structures, reactions), and the lanthanoids and actinoids with the lanthanoid contraction. Each idea is explained first, then the tables, reactions and traps.',
  refs: ['NCERT XII · The d- and f-Block Elements'],
  scope: r`electronic configuration of transition elements · atomic and ionic size, ionisation enthalpy, oxidation states, electrode potentials · colour, magnetic moment, catalysis, interstitial compounds, alloys · $\ce{K2Cr2O7}$ and $\ce{KMnO4}$ · lanthanoids and actinoids, lanthanoid contraction.`,
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Transition elements: configuration and general trends')}
${C(r`<ul class="cl">
<li>The <b>d-block</b> is groups $3$ to $12$. A <b>transition element</b> has a partly filled $d$ subshell in the atom or in a common ion; $\ce{Zn}$, $\ce{Cd}$, $\ce{Hg}$ ($d^{10}$ in both) are d-block elements but not strictly transition elements.</li>
<li>General configuration $(n-1)d^{1\text{ to }10}ns^{1\text{ or }2}$. Exceptions: $\ce{Cr}$ $3d^54s^1$ and $\ce{Cu}$ $3d^{10}4s^1$ (half-filled and filled $d$ are extra stable). When ions form the $4s$ electrons leave <b>before</b> $3d$: $\ce{Fe}$ $[\ce{Ar}]3d^64s^2\to\ce{Fe^{2+}}$ $3d^6\to\ce{Fe^{3+}}$ $3d^5$.</li>
<li>Because $(n-1)d$ and $ns$ are close in energy, several electrons can be used and several oxidation states appear. The maximum oxidation state up to $\ce{Mn}$ equals the number of $ns+(n-1)d$ electrons: Sc $+3$, Ti $+4$, V $+5$, Cr $+6$, Mn $+7$; after that it falls.</li>
</ul>`)}
${SPLIT(G.trendsSeries, [PTS('Size and ionisation enthalpy across 3d', [
    r`Radius falls from Sc to Cr, stays nearly constant for Mn to Ni (the added $3d$ electrons shield each other poorly, so the pull and the repulsion nearly cancel), and rises for Cu and Zn.`,
    r`$IE_1$ rises slowly and irregularly, with the jump at $\ce{Zn}$ ($3d^{10}4s^2$).`,
    r`$IE_2$ peaks at $\ce{Cr}$ and $\ce{Cu}$ (the $d^5$ and $d^{10}$ ion is hard to ionise; $\ce{Cu}$ is the largest, and $\ce{Cr}$ the highest from Sc to Fe); $IE_3$ peaks at $\ce{Mn}$ and $\ce{Zn}$ ($\ce{Zn}$ the largest).`,
    r`Cr: $IE_1=653\lt\ce{Mn}$ $717$; $IE_3$: Cr $2987\lt$ Mn $3248$ kJ mol$^{-1}$.`])].join(''), 96)}
${T('Properties of the first transition series', ['Property', 'Fact'], [
  ['melting points', r`high (strong metallic bonding by unpaired $d$ electrons), peaking near the middle (V, Cr); $\ce{Mn}$ and $\ce{Zn}$ are anomalously low`],
  ['enthalpy of atomisation', r`high; 4d and 5d higher than 3d`],
  [r`$E^\circ(\ce{M^{2+}/M})$`, r`negative for all except $\ce{Cu}$ ($+0.34$ V): Cu does not liberate $\ce{H2}$ from acids`],
  [r`$E^\circ(\ce{M^{3+}/M^{2+}})$`, r`$\ce{Mn}$ $+1.57$ and $\ce{Co}$ $+1.97$ V (strong oxidants); $\ce{Cr}$ $-0.41$ V ($\ce{Cr^{2+}}$ a strong reductant); $\ce{Fe}$ $+0.77$ V`],
  ['stable ions', r`$\ce{Mn^{2+}}$ ($d^5$), $\ce{Fe^{3+}}$ ($d^5$), $\ce{Zn^{2+}}$ ($d^{10}$); $\ce{Cu^{2+}(aq)}$ more stable than $\ce{Cu^+(aq)}$ (high hydration enthalpy): $\ce{2Cu+ -> Cu^{2+} + Cu}$`],
  ['single states', r`$\ce{Sc}$ only $+3$, $\ce{Zn}$ only $+2$; $\ce{Mn}$ shows the most states ($+2$ to $+7$)`],
  ['oxides', r`low oxidation state basic, high acidic: $\ce{MnO}$ basic, $\ce{Mn2O7}$ acidic; $\ce{CrO}$ basic, $\ce{Cr2O3}$ amphoteric, $\ce{CrO3}$ acidic; $\ce{V2O5}$ amphoteric; mixed oxides $\ce{Fe3O4}$, $\ce{Mn3O4}$, $\ce{Co3O4}$`]])}
${grid(2,
  box('key', 'Key idea', r`<p>The pattern is set by the $d^0$, $d^5$ and $d^{10}$ configurations: a species that moves towards one is stable. $\ce{Mn^{3+}}\to\ce{Mn^{2+}}$ ($d^5$) makes $\ce{Mn^{3+}}$ oxidising; $\ce{Cr^{2+}}\to\ce{Cr^{3+}}$ ($t_{2g}^3$) makes $\ce{Cr^{2+}}$ reducing; $\ce{Fe^{3+}}$ ($d^5$) is more stable than $\ce{Fe^{2+}}$.</p>`),
  QC(r`Which 3d metal has the highest $IE_2$ among Sc to Fe, and the spin-only moment of its $\ce{M+}$?`, r`$\ce{Cr}$: $\ce{Cr+}$ is $3d^5$, $n=5$: $\mu=\sqrt{35}=5.92\approx6$ BM.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Colour, magnetism, catalysis and special properties')}
${C(r`<ul class="cl">
<li><b>Colour</b> comes from $d$-$d$ transitions: a partly filled $d$ subshell absorbs a visible colour and the ion shows the complement. $d^0$ ($\ce{Sc^{3+}}$, $\ce{Ti^{4+}}$) and $d^{10}$ ($\ce{Zn^{2+}}$, $\ce{Cu+}$) ions are colourless. $\ce{MnO4-}$, $\ce{Cr2O7^{2-}}$, $\ce{CrO4^{2-}}$ are $d^0$ yet strongly coloured, by <b>ligand-to-metal charge transfer</b>, not $d$-$d$.</li>
<li><b>Magnetism</b>: unpaired electrons make an ion paramagnetic; the spin-only moment is $\mu=\sqrt{n(n+2)}$ BM, with $n$ unpaired electrons.</li>
</ul>`)}
${grid(2,
  F('Spin-only moment', r`$\mu=\sqrt{n(n+2)}\ \text{BM}$`, r`$n=0,1,2,3,4,5,6,7$ gives $0,\,1.73,\,2.83,\,3.87,\,4.90,\,5.92,\,6.93,\,7.94$ BM; inverse $n=-1+\sqrt{1+\mu^2}$`),
  F('Ion configuration', r`remove $4s$ first, then $3d$`, r`$\ce{Fe}$ $3d^64s^2$; $\ce{Fe^{2+}}$ $3d^6$; $\ce{Fe^{3+}}$ $3d^5$; $\ce{Cr^{3+}}$ $3d^3$; $\ce{Cu^{2+}}$ $3d^9$`))}
${T('Aquated ions of the first series (high spin in water)', ['Ion', 'Config.', 'Unpaired', r`$\mu$ (BM)`, 'Colour'], [
  [r`$\ce{Sc^{3+}}$, $\ce{Ti^{4+}}$`, '$d^0$', '0', '0', 'colourless'],
  [r`$\ce{Ti^{3+}}$`, '$d^1$', '1', '1.73', 'purple'],
  [r`$\ce{V^{3+}}$`, '$d^2$', '2', '2.83', 'green'],
  [r`$\ce{V^{2+}}$, $\ce{Cr^{3+}}$`, '$d^3$', '3', '3.87', 'violet'],
  [r`$\ce{Cr^{2+}}$, $\ce{Mn^{3+}}$`, '$d^4$', '4', '4.90', r`blue, violet`],
  [r`$\ce{Mn^{2+}}$, $\ce{Fe^{3+}}$`, '$d^5$', '5', '5.92', r`pale pink, yellow`],
  [r`$\ce{Fe^{2+}}$`, '$d^6$', '4', '4.90', 'green'],
  [r`$\ce{Co^{2+}}$`, '$d^7$', '3', '3.87', 'pink'],
  [r`$\ce{Ni^{2+}}$`, '$d^8$', '2', '2.83', 'green'],
  [r`$\ce{Cu^{2+}}$`, '$d^9$', '1', '1.73', 'blue'],
  [r`$\ce{Zn^{2+}}$, $\ce{Cu+}$`, '$d^{10}$', '0', '0', 'colourless']])}
${grid(2,
  PTS('Catalysts and why transition metals catalyse', [
    r`$\ce{V2O5}$ (contact process), $\ce{Fe}$ (Haber), $\ce{Ni}$ (hydrogenation), $\ce{Pt}$-$\ce{Rh}$ (Ostwald), $\ce{TiCl4}$ + $\ce{Al(CH3)3}$ (Ziegler-Natta), $\ce{PdCl2}$ (Wacker), $\ce{MnO2}$ ($\ce{KClO3}$ decomposition).`,
    r`Reasons: variable oxidation states (intermediate compounds), a surface that adsorbs reactants, and the ability to form complexes.`]),
  PTS('Interstitial compounds, alloys, complexes', [
    r`<b>Interstitial</b> compounds (TiC, $\ce{Mn4N}$, $\ce{Fe3H}$): small atoms in the lattice holes; hard, high melting, conducting, inert, non-stoichiometric.`,
    r`<b>Alloys</b> form when radii differ by less than about $15\%$: brass (Cu-Zn), bronze (Cu-Sn), stainless steel (Fe-Cr-Ni).`,
    r`Transition metals form many complexes (small ions, high charge, empty $d$ orbitals).`]))}
${grid(2,
  box('trap', 'Trap', r`<p>$\ce{KMnO4}$ is purple although $\ce{Mn}$ is $+7$, $d^0$: the colour is charge transfer. $\ce{Cu+}$ is $d^{10}$ but unstable in water (disproportionates); $\ce{Cu^{2+}}$ ($d^9$) is stable because of its large hydration enthalpy. $\ce{Zn}$, $\ce{Cd}$, $\ce{Hg}$ are not strict transition elements. $\ce{Zn}$ and $\ce{Al}$ both give $\ce{H2}$ with acid and with alkali: $\ce{Zn + 2NaOH -> Na2ZnO2 + H2}$.</p>`),
  QC(r`Number of unpaired electrons and $\mu$ for $\ce{Fe^{2+}}$ and $\ce{Mn^{2+}}$?`, r`$\ce{Fe^{2+}}$ $3d^6$: $4$, $4.90$ BM. $\ce{Mn^{2+}}$ $3d^5$: $5$, $5.92$ BM.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Potassium dichromate')}
${G.preparations_w}
${DEF('From chromite', r`$\ce{4FeCr2O4 + 8Na2CO3 + 7O2 -> 8Na2CrO4 + 2Fe2O3 + 8CO2}$: the insoluble product is $\ce{Fe2O3}$ ($160$ g mol$^{-1}$); the yellow $\ce{Na2CrO4}$ is extracted, acidified to orange $\ce{Na2Cr2O7}$, and converted with $\ce{KCl}$ (less soluble $\ce{K2Cr2O7}$ crystallises).`)}
${T('Chromate and dichromate', ['Reaction', 'Equation'], [
  ['acidify', r`$\ce{2Na2CrO4 + 2H+ -> Na2Cr2O7 + 2Na+ + H2O}$`],
  [r`with $\ce{KCl}$`, r`$\ce{Na2Cr2O7 + 2KCl -> K2Cr2O7 + 2NaCl}$`],
  ['pH equilibrium', r`$\ce{Cr2O7^{2-} + 2OH- <=> 2CrO4^{2-} + H2O}$: base gives yellow chromate, acid orange dichromate; Cr is $+6$ in both`],
  ['oxidant in acid', r`$\ce{Cr2O7^{2-} + 14H+ + 6e- -> 2Cr^{3+} + 7H2O}$ (orange to green); $n_f=6$`],
  [r`with $\ce{Fe^{2+}}$`, r`$\ce{Cr2O7^{2-} + 14H+ + 6Fe^{2+} -> 2Cr^{3+} + 6Fe^{3+} + 7H2O}$`],
  [r`with $\ce{I-}$`, r`$\ce{Cr2O7^{2-} + 14H+ + 6I- -> 2Cr^{3+} + 3I2 + 7H2O}$`],
  [r`with $\ce{H2S}$`, r`$\ce{Cr2O7^{2-} + 8H+ + 3H2S -> 2Cr^{3+} + 3S + 7H2O}$`],
  [r`chromyl chloride test for $\ce{Cl-}$`, r`$\ce{K2Cr2O7 + 4NaCl + 6H2SO4 -> 2CrO2Cl2 + 2KHSO4 + 4NaHSO4 + 3H2O}$; red-brown vapour of $\ce{CrO2Cl2}$ ($\ce{Cr}$ $+6$); with $\ce{NaOH}$: $\ce{CrO2Cl2 + 4NaOH -> Na2CrO4 + 2NaCl + 2H2O}$ (yellow solution), then yellow $\ce{PbCrO4}$ with lead acetate`]])}
${G.chromateMn_w}
${grid(2,
  box('why', 'Why it works', r`<p>In acid the equilibrium $2\ce{CrO4^{2-}} + 2\ce{H+} \rightleftharpoons \ce{Cr2O7^{2-}} + \ce{H2O}$ moves right (two chromate tetrahedra join through a shared O). Both anions are tetrahedral at each Cr; in dichromate the Cr$-$O$-$Cr bridge angle is about $126^\circ$.</p>`),
  QC(r`Molar mass of the water-insoluble product from fusing chromite with $\ce{Na2CO3}$ in air?`, r`$\ce{Fe2O3}$: $2\times56+3\times16=160$ g mol$^{-1}$.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Potassium permanganate')}
${T('Preparation and structure', ['Item', 'Fact or equation'], [
  ['manganate from pyrolusite', r`$\ce{2MnO2 + 4KOH + O2 -> 2K2MnO4 + 2H2O}$ (green $\ce{K2MnO4}$)`],
  ['to permanganate', r`electrolytic oxidation in alkali, or acid disproportionation: $\ce{3MnO4^{2-} + 4H+ -> 2MnO4- + MnO2 + 2H2O}$ (works in acid or neutral, not in strong alkali)`],
  ['structure', r`$\ce{MnO4-}$ tetrahedral, Mn $+7$ ($d^0$, diamagnetic, purple by charge transfer); $\ce{MnO4^{2-}}$ green, $d^1$, paramagnetic ($1.73$ BM)`],
  ['heating', r`$\ce{2KMnO4 -> K2MnO4 + MnO2 + O2}$ (about $513$ K)`]])}
${T(r`Oxidising action of $\ce{MnO4-}$ by medium`, ['Medium', 'Half-reaction', '$n_f$', 'Product'], [
  ['acid', r`$\ce{MnO4- + 8H+ + 5e- -> Mn^{2+} + 4H2O}$`, '5', r`$\ce{Mn^{2+}}$ (pale pink)`],
  ['neutral or weakly alkaline', r`$\ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-}$`, '3', r`$\ce{MnO2}$ (brown)`],
  ['strongly alkaline', r`$\ce{MnO4- + e- -> MnO4^{2-}}$`, '1', r`$\ce{MnO4^{2-}}$ (green)`]])}
${T('Reactions in acid and in neutral solution', ['Reductant', 'Equation'], [
  [r`oxalate (warm, $60$ to $70^\circ$C; $\ce{Mn^{2+}}$ autocatalyses)`, r`$\ce{2MnO4- + 5C2O4^{2-} + 16H+ -> 2Mn^{2+} + 10CO2 + 8H2O}$`],
  [r`$\ce{Fe^{2+}}$`, r`$\ce{MnO4- + 5Fe^{2+} + 8H+ -> Mn^{2+} + 5Fe^{3+} + 4H2O}$`],
  [r`$\ce{I-}$ in acid`, r`$\ce{2MnO4- + 10I- + 16H+ -> 2Mn^{2+} + 5I2 + 8H2O}$`],
  [r`$\ce{I-}$ in neutral/faintly alkaline`, r`$\ce{2MnO4- + H2O + I- -> 2MnO2 + 2OH- + IO3-}$`],
  [r`$\ce{S2O3^{2-}}$ in neutral`, r`$\ce{8MnO4- + 3S2O3^{2-} + H2O -> 8MnO2 + 6SO4^{2-} + 2OH-}$`],
  [r`$\ce{SO2}$, $\ce{H2S}$, $\ce{H2O2}$, $\ce{Sn^{2+}}$`, r`oxidised in acid; $\ce{KMnO4}$ is decolourised`]])}
${grid(2,
  box('trap', 'Trap', r`<p>Acidify with dilute $\ce{H2SO4}$ only: $\ce{HCl}$ is oxidised to $\ce{Cl2}$ and $\ce{HNO3}$ is itself an oxidant. $\ce{KMnO4}$ is purple although $d^0$. The disproportionation of manganate needs acid or neutral solution. In titrations the $n_f$ depends on the medium ($5,3,1$).</p>`),
  QC(r`Moles of $\ce{H+}$ needed by $1$ mol $\ce{MnO4-}$ to oxidise oxalate?`, r`$16/2=8$.`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'f-block: lanthanoids and actinoids')}
${SPLIT(G.lanthanoid_s, [C(r`<ul class="cl">
<li><b>Lanthanoids</b> (Ce $58$ to Lu $71$, La often included) fill the $4f$ subshell: $[\ce{Xe}]4f^{1\text{ to }14}5d^{0\text{ or }1}6s^2$. The common state is $+3$ ($\ce{Ln^{3+}}$ has $4f^{n}$, $n=Z-57$); $\ce{Ce^{4+}}$ ($4f^0$) and $\ce{Tb^{4+}}$ ($4f^7$) are oxidants, $\ce{Eu^{2+}}$ ($4f^7$) and $\ce{Yb^{2+}}$ ($4f^{14}$) reductants.</li>
<li><b>Lanthanoid contraction</b>: a steady fall in size from La to Lu, because the $4f$ electrons shield poorly while nuclear charge grows.</li>
</ul>`)].join(''), 62)}
${grid(2,
  PTS('Consequences of the contraction', [
    r`$\ce{Zr}$ ($160$ pm) $\approx\ce{Hf}$ ($159$ pm), $\ce{Nb}\approx\ce{Ta}$, $\ce{Mo}\approx\ce{W}$: the second and third transition series are alike, so these pairs are hard to separate.`,
    r`Separation of the lanthanoids themselves is difficult; basicity falls: $\ce{La(OH)3}\gt\dots\gt\ce{Lu(OH)3}$.`,
    r`$5d$ elements have higher ionisation enthalpy and density than the $4d$ ones.`]),
  PTS('Properties of lanthanoids', [
    r`Silvery, reactive metals (react with water giving $\ce{H2}$); $\ce{Ln^{3+}}$ colours arise from $f$-$f$ transitions.`,
    r`Diamagnetic ions: $\ce{La^{3+}}$ ($4f^0$), $\ce{Ce^{4+}}$ ($4f^0$), $\ce{Yb^{2+}}$ ($4f^{14}$), $\ce{Lu^{3+}}$ ($4f^{14}$); colourless: $\ce{La^{3+}}$, $\ce{Lu^{3+}}$.`,
    r`Uses: mischmetal (Fe + about $95\%$ lanthanoids) in lighter flints and alloys.`]))}
${T('Lanthanoids and actinoids compared', ['Property', 'Lanthanoids ($4f$)', 'Actinoids ($5f$)'], [
  ['configuration', r`$[\ce{Xe}]4f^{1\text{ to }14}5d^{0,1}6s^2$`, r`$[\ce{Rn}]5f^{1\text{ to }14}6d^{0,1}7s^2$`],
  ['oxidation states', r`mainly $+3$ ($+2$, $+4$ in a few)`, r`a wide range ($+3$ to $+7$): $5f$, $6d$, $7s$ are close in energy; Th $+4$, U up to $+6$, Np and Pu up to $+7$`],
  ['contraction', r`lanthanoid contraction`, r`actinoid contraction, larger (5f shields even worse)`],
  ['radioactivity', 'only Pm is radioactive', 'all radioactive; Np and heavier are synthetic (Th, Pa, U occur naturally)'],
  ['compounds', r`less complex-forming`, 'more complexing and basic character varies with state']])}
${grid(2,
  box('trap', 'Trap', r`<p>Count carefully: $\ce{Cm}$ is an actinoid; $\ce{Eu}$, $\ce{Er}$, $\ce{Tb}$, $\ce{Yb}$, $\ce{Lu}$ are lanthanoids. The lanthanoid contraction is a decrease in <b>ionic radius</b> ($\ce{Ln^{3+}}$), with a gradual atomic-radius fall also. It explains why the $4d$ and $5d$ elements of a group are similar, not why $\ce{La}$ is the biggest.</p>`),
  QC(r`Which of $\ce{La^{3+}}$, $\ce{Ce^{4+}}$, $\ce{Eu^{3+}}$, $\ce{Yb^{2+}}$, $\ce{Lu^{3+}}$ are diamagnetic?`, r`$\ce{La^{3+}}$ ($f^0$), $\ce{Ce^{4+}}$ ($f^0$), $\ce{Yb^{2+}}$ ($f^{14}$), $\ce{Lu^{3+}}$ ($f^{14}$); $\ce{Eu^{3+}}$ is $f^6$, paramagnetic.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Worked examples')}
${grid(2,
  ex('Magnetic moment', r`<p>$\mu$ of $\ce{Cr^{3+}}$, $\ce{Co^{2+}}$ (high spin) and $\ce{Ni^{2+}}$?</p>`, r`$\ce{Cr^{3+}}$ $3d^3$: $\sqrt{15}=3.87$; $\ce{Co^{2+}}$ $3d^7$: $3$ unpaired, $3.87$; $\ce{Ni^{2+}}$ $3d^8$: $2$, $\sqrt8=2.83$ BM`),
  ex(r`Unpaired from $\mu$`, r`<p>A complex ion has $\mu=4.90$ BM. Unpaired electrons?</p>`, r`$n=-1+\sqrt{1+24.0}=-1+5=4$`))}
${grid(2,
  ex(r`Order of $\mu$`, r`<p>Order the spin-only moments of $\ce{Ti^{2+}}$, $\ce{V^{2+}}$, $\ce{Ti^{3+}}$, $\ce{Sc^{3+}}$.</p>`, r`$\ce{Ti^{2+}}$ $d^2$: $2.83$; $\ce{V^{2+}}$ $d^3$: $3.87$; $\ce{Ti^{3+}}$ $d^1$: $1.73$; $\ce{Sc^{3+}}$: $0$; so $\ce{V^{2+}}\gt\ce{Ti^{2+}}\gt\ce{Ti^{3+}}\gt\ce{Sc^{3+}}$`),
  ex('Chromyl chloride', r`<p>$\ce{NaCl}$ with conc. $\ce{H2SO4}$ and $\ce{K2Cr2O7}$ gives red fumes B, which on $\ce{NaOH}$ give a yellow solution C. Identify B and C.</p>`, r`B: $\ce{CrO2Cl2}$ (chromyl chloride); C: $\ce{Na2CrO4}$`))}
${grid(2,
  ex('Redox titration', r`<p>$20$ mL of $0.05$ M $\ce{K2Cr2O7}$ (acid) oxidises $\ce{Fe^{2+}}$. Volume of $0.1$ M $\ce{Fe^{2+}}$ consumed?</p>`, r`$\ce{Cr2O7^{2-}}$ takes $6$ $\ce{Fe^{2+}}$: $0.02\times0.05\times6=6\times10^{-3}$ mol; $V=\dfrac{6\times10^{-3}}{0.1}=60$ mL`),
  ex('Colourless ions', r`<p>Which are colourless: $\ce{Ti^{4+}}$, $\ce{Cu+}$, $\ce{Zn^{2+}}$, $\ce{Cu^{2+}}$, $\ce{Sc^{3+}}$?</p>`, r`$d^0$ or $d^{10}$: $\ce{Ti^{4+}}$, $\ce{Cu+}$, $\ce{Zn^{2+}}$, $\ce{Sc^{3+}}$; $\ce{Cu^{2+}}$ ($d^9$) is blue`))}

${h3(7, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Write the ion's configuration with $4s$ out first, count unpaired electrons, then use $\sqrt{n(n+2)}$. Is the colour $d$-$d$ or charge transfer? Which medium does the oxidant act in?</p>`)}
<ul class="check">
  <li>Cr $3d^54s^1$, Cu $3d^{10}4s^1$; ions lose $4s$ first; maximum state Sc $+3$ to Mn $+7$; $IE_2$ highest for Cr, Cu; Mn $+2$ to $+7$; Sc $+3$, Zn $+2$ only.</li>
  <li>$\mu=\sqrt{n(n+2)}$: $1.73,2.83,3.87,4.90,5.92$; $d^0$, $d^{10}$ colourless; $\ce{MnO4-}$, $\ce{CrO4^{2-}}$, $\ce{Cr2O7^{2-}}$ coloured by charge transfer; $\ce{Cu^{2+}}$ more stable than $\ce{Cu+}$ in water.</li>
  <li>$\ce{K2Cr2O7}$: chromite fusion gives $\ce{Na2CrO4}$ (and $\ce{Fe2O3}$, $160$); $\ce{CrO4^{2-}}\rightleftharpoons\ce{Cr2O7^{2-}}$ with pH; $n_f=6$; chromyl chloride test; Cr always $+6$.</li>
  <li>$\ce{KMnO4}$: $\ce{MnO2}\to\ce{K2MnO4}\to\ce{KMnO4}$; $n_f$: $5$ (acid), $3$ (neutral), $1$ (alkaline); acidify only with dilute $\ce{H2SO4}$; $\ce{2KMnO4 -> K2MnO4 + MnO2 + O2}$.</li>
  <li>Lanthanoids: $+3$ common, contraction from poor $4f$ shielding, $\ce{Zr}\approx\ce{Hf}$; diamagnetic ions $\ce{La^{3+}}$, $\ce{Ce^{4+}}$, $\ce{Yb^{2+}}$, $\ce{Lu^{3+}}$; actinoids show many states and are radioactive.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}`, { title: 'd- and f-Block Elements', meta })
