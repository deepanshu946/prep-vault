// JEE Main Chemistry, p-block elements (groups 13 to 18): long concept sheet. Build: node tools/notes/build_sheet.mjs chem/p-block --dpi 70
// Sources: Opus brief chem/p-block.md; every equation balanced with tools/notes/chemcheck.py, numbers recomputed in Python.
// Left off (brief marks `verify`): GeO2 is called acidic as in NCERT (many sources say amphoteric: noted in the table); exact XeO2F2 angles (about 174 and 105 degrees) are given as "close to 180" and "about 105"; hydride angles of AsH3 and SbH3 quoted as about 92.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-p-block.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The p-block group by group, from boron to the noble gases: trends and anomalies of the first member, the inert-pair effect, structures (diborane, allotropes of carbon and phosphorus, silicates), oxides and their nature, the main oxoacids and the reactions JEE asks, with the shapes of the xenon compounds. Each idea is explained first, then the tables, reactions and traps.',
  refs: ['NCERT XI · The p-Block Elements (groups 13 and 14)', 'NCERT XII · The p-Block Elements (groups 15 to 18)'],
  scope: 'general trends of groups 13 to 18, anomalous behaviour of the first element · inert-pair effect · boron and aluminium compounds, diborane, borax · allotropes and oxides of carbon, silicones, silicates · hydrides, oxides and oxoacids of nitrogen and phosphorus · oxygen, ozone, sulphur and its oxoacids · halogens, interhalogens, oxoacids · noble gases and xenon compounds.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Trends across the p-block and the inert-pair effect')}
${C(r`<ul class="cl">
<li>The p-block has the configuration $ns^2np^{1\text{ to }6}$, groups $13$ to $18$. The group oxidation state is $+3,+4,+5,+6,+7$ for groups $13$ to $17$ (the number of valence electrons) and the <b>lower state, two less</b>, becomes more stable down a group: this is the <b>inert-pair effect</b> (the $ns^2$ pair resists use, because of poor shielding by $d$ and $f$ electrons).</li>
<li>The oxide of an element becomes more <b>acidic</b> as its oxidation state rises, and the oxides become more <b>basic</b> down a group. Non-metal oxides are acidic except $\ce{CO}$, $\ce{NO}$, $\ce{N2O}$ (neutral); amphoteric ones to remember: $\ce{Al2O3}$, $\ce{Ga2O3}$, $\ce{SnO}$, $\ce{SnO2}$, $\ce{PbO}$, $\ce{PbO2}$, $\ce{ZnO}$, $\ce{BeO}$.</li>
<li>The <b>first element</b> of each group differs from the rest: small size, high electronegativity, no $d$ orbitals (covalency stops at $4$), and a strong tendency to form $p\pi$-$p\pi$ multiple bonds ($\ce{N#N}$, $\ce{C=O}$, $\ce{O=O}$).</li>
</ul>`)}
${T('Oxides of groups 13 to 15 by oxidation state', ['Group', 'Acidic', 'Amphoteric', 'Basic', 'Neutral'], [
  ['13', r`$\ce{B2O3}$`, r`$\ce{Al2O3}$, $\ce{Ga2O3}$`, r`$\ce{In2O3}$, $\ce{Tl2O3}$`, '$-$'],
  ['14', r`$\ce{CO2}$, $\ce{SiO2}$, $\ce{GeO2}$ (NCERT; often amphoteric elsewhere), $\ce{GeO}$`, r`$\ce{SnO}$, $\ce{SnO2}$, $\ce{PbO}$, $\ce{PbO2}$`, '$-$', r`$\ce{CO}$`],
  ['15', r`$\ce{N2O3}$, $\ce{NO2}$, $\ce{N2O5}$, $\ce{P4O6}$, $\ce{P4O10}$`, r`$\ce{Sb2O3}$, $\ce{As2O3}$`, r`$\ce{Bi2O3}$`, r`$\ce{N2O}$, $\ce{NO}$`]])}
${T('Pattern of the group trends', ['Property', 'Group 13', 'Group 14', 'Group 15'], [
  ['ionisation enthalpy', r`B $\gt$ Tl $\gt$ Ga $\gt$ Al $\gt$ In`, r`C $\gt$ Si $\gt$ Ge $\gt$ Pb $\gt$ Sn`, r`N $\gt$ P $\gt$ As $\gt$ Sb $\gt$ Bi`],
  ['stable lower state', r`$\ce{Tl+}\gt\ce{In+}\gt\ce{Ga+}$ (+1)`, r`$\ce{Pb^{2+}}$ stable, $\ce{Sn^{2+}}$ reducing, $\ce{Pb^{4+}}$ oxidising`, r`$\ce{Bi^{3+}}$ stable, $\ce{Bi(V)}$ oxidising`],
  [r`non-metal $\to$ metal`, r`B non-metal, rest metals`, r`C non-metal, Si and Ge metalloids, Sn and Pb metals`, r`N, P non-metals; As, Sb metalloids; Bi metal`],
  ['first-member anomaly', r`B: no $\ce{B^{3+}}$, covalent`, r`C: catenation, $p\pi$-$p\pi$ bonds`, r`N: $\ce{N#N}$, covalency $\le4$, weak $\ce{N-N}$`]])}
${grid(2,
  box('key', 'Key idea', r`<p>The inert-pair effect explains the reverse of the expected trend: $\ce{Tl+}$ is stable and $\ce{Tl^{3+}}$ oxidising, $\ce{Pb^{2+}}$ stable and $\ce{PbO2}$ a strong oxidant, $\ce{Bi(V)}$ a strong oxidant, and $\ce{SnCl2}$ a reducing agent. The first member (B, C, N, O, F) always shows the group's anomalies.</p>`),
  QC(r`Why is $\ce{NCl5}$ unknown but $\ce{PCl5}$ stable?`, r`Nitrogen has no $d$ orbitals, so its covalency is limited to $4$; phosphorus uses $3d$ orbitals ($sp^3d$).`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Group 13: boron family')}
${SPLIT(G.diborane, [DEF(r`Diborane, $\ce{B2H6}$`, r`An electron-deficient hydride: boron has too few electrons for $8$ two-centre bonds. It has <b>four terminal</b> $\ce{B-H}$ (two-centre two-electron) bonds and <b>two bridging</b> $\ce{B-H-B}$ (three-centre two-electron, "banana") bonds; each B is $sp^3$. Made by $\ce{3LiAlH4 + 4BF3 -> 2B2H6 + 3LiF + 3AlF3}$.`)].join(''), 96)}
${T('Boron and aluminium compounds and reactions', ['Species', 'Fact or reaction'], [
  [r`$\ce{BX3}$ Lewis acidity`, r`$\ce{BF3}\lt\ce{BCl3}\lt\ce{BBr3}\lt\ce{BI3}$: back-bonding ($p\pi$-$p\pi$, filled F orbital into the empty B $2p$) is strongest in $\ce{BF3}$, which lowers its acidity (opposite to the electronegativity expectation)`],
  ['boric acid', r`weak monobasic Lewis acid (not a proton donor): $\ce{B(OH)3 + 2H2O <=> [B(OH)4]- + H3O+}$; layered structure held by hydrogen bonds; on heating $\ce{H3BO3 -> HBO2 + H2O}$ and then $\ce{2HBO2 -> B2O3 + H2O}$`],
  ['borax', r`$\ce{Na2B4O7.10H2O}$; $\ce{Na2B4O7.10H2O + 2HCl -> 4H3BO3 + 2NaCl + 5H2O}$; on heating gives $\ce{Na2B4O7 -> 2NaBO2 + B2O3}$, the glassy bead that makes the coloured metaborate (borax-bead test, $\ce{CuO + B2O3 -> Cu(BO2)2}$, blue)`],
  ['diborane', r`$\ce{B2H6 + 6H2O -> 2H3BO3 + 6H2}$; $\ce{B2H6 + 3O2 -> B2O3 + 3H2O}$ (highly exothermic)`],
  ['aluminium', r`amphoteric: $\ce{2Al + 6HCl -> 2AlCl3 + 3H2}$ and $\ce{2Al + 2NaOH + 6H2O -> 2Na[Al(OH)4] + 3H2}$; passive in conc. $\ce{HNO3}$ (oxide film)`],
  [r`$\ce{AlCl3}$`, r`exists as the dimer $\ce{Al2Cl6}$ (two bridging Cl, vapour and non-polar solvents); a Lewis acid; hydrolysed by water`],
  [r`$\ce{Al2O3}$`, r`amphoteric: $\ce{Al2O3 + 6HCl -> 2AlCl3 + 3H2O}$; $\ce{Al2O3 + 2NaOH + 3H2O -> 2Na[Al(OH)4]}$`]])}
${grid(2,
  PTS('Group 13 summary', [
    r`Boron: a non-metal, forms only covalent compounds, maximum covalency $4$ ($\ce{BF4-}$); no $\ce{B^{3+}}$ ion (very high sum of the first three $IE$).`,
    r`Down the group: metallic character rises; the $+1$ state grows more stable ($\ce{Ga}\lt\ce{In}\lt\ce{Tl}$); $\ce{Ga}$ is smaller than $\ce{Al}$ because of the $3d$ electrons.`,
    r`$\ce{Tl+}$ resembles alkali metal ions; $\ce{Tl^{3+}}$ is oxidising.`]),
  box('trap', 'Trap', r`<p>$\ce{BF3}$ is the <b>weakest</b> Lewis acid of the boron halides; $\ce{H3BO3}$ is <b>monobasic</b> and acts by accepting $\ce{OH-}$ (a Lewis acid), not by losing a proton. $\ce{Al}$ dissolves in alkali as well as acid, but is passive in conc. $\ce{HNO3}$.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Group 14: carbon family')}
${SPLIT(G.c60_s, [VS({ title: 'Allotropes of carbon', items: [
      r`<b>Diamond</b>: $sp^3$, rigid three-dimensional network, hardest, insulator, high melting point.`,
      r`<b>Graphite</b>: $sp^2$ layers, free $\pi$ electrons, conducts, soft, a lubricant; the stable form of carbon.`,
      r`<b>Fullerene $\ce{C60}$</b>: $sp^2$ soccer ball, $60$ C, $12$ pentagons, $20$ hexagons, $90$ edges.`] },
    { title: 'Catenation and structure', items: [
      r`C$-$C $348$ $\gt$ Si$-$Si $297$ kJ mol$^{-1}$: catenation $\ce{C}\gg\ce{Si}\gt\ce{Ge}\approx\ce{Sn}$; Pb almost none.`,
      r`Si and Ge are semiconductors; diamond an insulator.`,
      r`$\ce{CO2}$ is a molecule, $\ce{SiO2}$ a network solid (high melting).`] })].join(''), 62)}
${T('Compounds and reactions', ['Species', 'Fact or reaction'], [
  [r`$\ce{CO}$`, r`neutral, toxic (binds haemoglobin), reducing agent; $\ce{HCOOH -> CO + H2O}$ (conc. $\ce{H2SO4}$); water gas $\ce{C + H2O -> CO + H2}$`],
  [r`$\ce{CO2}$`, r`acidic, linear, $sp$; dry ice; greenhouse gas`],
  [r`$\ce{SiO2}$`, r`acidic network oxide: $\ce{SiO2 + 4HF -> SiF4 + 2H2O}$ (etches glass); $\ce{SiO2 + 2NaOH -> Na2SiO3 + H2O}$`],
  ['halides', r`$\ce{CCl4}$ is not hydrolysed (no vacant low-energy orbital on C); $\ce{SiCl4 + 4H2O -> Si(OH)4 + 4HCl}$`],
  ['silicones', r`polymers $(\ce{R2SiO})_n$: $\ce{Si + 2CH3Cl -> (CH3)2SiCl2}$ (Cu, $573$ K), then hydrolysis and condensation; water-repellent, heat resistant, inert`],
  ['silicates', r`building unit $\ce{SiO4^{4-}}$ tetrahedron; sharing corners gives chains (asbestos), sheets (mica, talc), 3D frameworks (quartz, feldspar, zeolites)`],
  ['zeolites', r`aluminosilicates with channels; ZSM-5 converts alcohols to petrol; used as catalysts and molecular sieves`],
  ['lower oxidation state', r`$\ce{Sn^{2+}}$ reduces; $\ce{PbO2}$ oxidises (lead storage battery); $\ce{Pb^{2+}}$ is the stable state`]])}
${grid(2,
  box('why', 'Why it works', r`<p>$\ce{CCl4}$ resists hydrolysis because carbon has no $d$ orbitals to accept the lone pair of water, while $\ce{SiCl4}$ hydrolyses at once. Carbon also forms $p\pi$-$p\pi$ double and triple bonds; silicon, being large, forms $\ce{Si-O}$ chains instead.</p>`),
  QC(r`Count the faces and bonds of $\ce{P4}$ and $\ce{C60}$ ($V-E+F=2$ check for C60).`, r`$\ce{P4}$: $4$ triangular faces, $6$ $\ce{P-P}$ bonds, $60^\circ$ angle. $\ce{C60}$: $60-90+32=2$ ($12$ pentagons $+20$ hexagons $=32$ faces).`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Group 15: nitrogen family')}
${C(r`<ul class="cl">
<li><b>Nitrogen</b> is anomalous: small, very electronegative, no $d$ orbitals (covalency $\le4$), forms the strong $\ce{N#N}$ triple bond (so $\ce{N2}$ is inert), and its $\ce{N-N}$ single bond is <b>weaker</b> than $\ce{P-P}$ (lone-pair repulsion on small atoms). Phosphorus and heavier members have $d$ orbitals and show $+3$ and $+5$.</li>
<li>Hydrides $\ce{EH3}$: bond angle $\ce{NH3}$ ($107.8^\circ$) $\gt\ce{PH3}$ ($93.6^\circ$) $\gt\ce{AsH3}\gt\ce{SbH3}$ (about $92^\circ$); basicity and thermal stability fall down the group; reducing power rises ($\ce{BiH3}$ strongest); boiling point $\ce{PH3}\lt\ce{AsH3}\lt\ce{NH3}\lt\ce{SbH3}\lt\ce{BiH3}$ ($\ce{NH3}$ is raised by hydrogen bonding).</li>
</ul>`)}
${T('Oxides of nitrogen', ['Oxide', 'Oxidation state', 'Nature', 'Facts'], [
  [r`$\ce{N2O}$`, '$+1$', 'neutral', r`laughing gas; $\ce{NH4NO3 -> N2O + 2H2O}$`],
  [r`$\ce{NO}$`, '$+2$', 'neutral', r`paramagnetic; $\ce{2NO + O2 -> 2NO2}$`],
  [r`$\ce{N2O3}$`, '$+3$', 'acidic', 'blue solid, anhydride of nitrous acid'],
  [r`$\ce{NO2}$`, '$+4$', 'acidic', r`brown, paramagnetic, dimerises: $\ce{2NO2 <=> N2O4}$ (colourless)`],
  [r`$\ce{N2O5}$`, '$+5$', 'acidic', r`anhydride of $\ce{HNO3}$`]])}
${T('Nitric acid and phosphorus', ['Reaction', 'Equation'], [
  ['Ostwald process', r`$\ce{4NH3 + 5O2 -> 4NO + 6H2O}$ (Pt-Rh, $1100$ K); $\ce{2NO + O2 -> 2NO2}$; $\ce{3NO2 + H2O -> 2HNO3 + NO}$`],
  [r`Cu with conc. $\ce{HNO3}$`, r`$\ce{Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 + 2H2O}$`],
  [r`Cu with dilute $\ce{HNO3}$`, r`$\ce{3Cu + 8HNO3 -> 3Cu(NO3)2 + 2NO + 4H2O}$`],
  [r`Zn with dilute / very dilute`, r`$\ce{4Zn + 10HNO3 -> 4Zn(NO3)2 + N2O + 5H2O}$; $\ce{4Zn + 10HNO3 -> 4Zn(NO3)2 + NH4NO3 + 3H2O}$`],
  [r`PbS with dilute $\ce{HNO3}$`, r`$\ce{3PbS + 8HNO3 -> 3Pb(NO3)2 + 3S + 2NO + 4H2O}$ (S is not taken to $\ce{SO2}$)`],
  ['ammonia in the lab', r`$\ce{2NH4Cl + Ca(OH)2 -> 2NH3 + 2H2O + CaCl2}$`],
  ['phosphine', r`$\ce{P4 + 3NaOH + 3H2O -> PH3 + 3NaH2PO2}$`],
  [r`$\ce{PCl3}$, $\ce{PCl5}$`, r`$\ce{PCl3 + 3H2O -> H3PO3 + 3HCl}$; $\ce{PCl5 + H2O -> POCl3 + 2HCl}$ (partial); $\ce{PCl5 + 4H2O -> H3PO4 + 5HCl}$ (excess); solid $\ce{PCl5}$ is $[\ce{PCl4}]^+[\ce{PCl6}]^-$`],
  [r`$\ce{H3PO3}$ on heating`, r`$\ce{4H3PO3 -> 3H3PO4 + PH3}$ (disproportionation)`]])}
${SPLIT(G.p4_s, [VS({ title: 'Allotropes of phosphorus', items: [
      r`<b>White</b> $\ce{P4}$: tetrahedral, $60^\circ$ strain, reactive, glows in the dark, kept under water, poisonous.`,
      r`<b>Red</b>: polymeric chains, stable, not poisonous.`,
      r`<b>Black</b>: layered, the most stable form.`] },
    { title: 'Counting', items: [
      r`$\ce{P4}$ has $6$ $\ce{P-P}$ bonds and $4$ lone pairs.`,
      r`Basicity of a P oxoacid = number of $\ce{P-OH}$ groups.`] })].join(''), 62)}
${G.phosAcids_w}
${grid(2,
  box('trap', 'Trap', r`<p>$\ce{H3PO3}$ is <b>dibasic</b> and $\ce{H3PO2}$ <b>monobasic</b>: only $\ce{P-OH}$ hydrogens ionise. Both are reducing agents (they have $\ce{P-H}$ bonds). Conc. $\ce{HNO3}$ gives $\ce{NO2}$ and dilute gives $\ce{NO}$ with copper; $\ce{Fe}$ and $\ce{Al}$ are passive in conc. $\ce{HNO3}$.</p>`),
  QC(r`Basicity of $\ce{H3PO2}$, $\ce{H3PO3}$, $\ce{H4P2O7}$?`, r`$1,\ 2,\ 4$ (count $\ce{P-OH}$ groups: pyrophosphoric acid has four).`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Group 16: oxygen family')}
${C(r`<ul class="cl">
<li><b>Oxygen</b> is anomalous because of small size and high electronegativity: hydrogen bonding in $\ce{H2O}$ (high b.p.), no $d$ orbitals (covalency $2$, at most $4$), $\ce{O=O}$ double bond ($\ce{O2}$ is paramagnetic), and the oxidation state $-2$ (also $-1$ in peroxides, $+2$ in $\ce{OF2}$). Sulphur has the more negative electron gain enthalpy and a far greater tendency to catenate ($\ce{S8}$ crown ring).</li>
<li>Hydrides $\ce{H2E}$: thermal stability $\ce{H2O}\gt\ce{H2S}\gt\ce{H2Se}\gt\ce{H2Te}$; acidity $\ce{H2O}\lt\ce{H2S}\lt\ce{H2Se}\lt\ce{H2Te}$ (weaker E$-$H bond); bond angle $\ce{H2O}$ $104.5^\circ\gt\ce{H2S}$ about $92^\circ$.</li>
</ul>`)}
${T('Oxygen, ozone, sulphur compounds', ['Species', 'Fact or reaction'], [
  [r`$\ce{O3}$`, r`bent ($117^\circ$), diamagnetic, a strong oxidant: $\ce{O3 + 2I- + H2O -> O2 + I2 + 2OH-}$; $\ce{2O3 -> 3O2}$; $\ce{NO + O3 -> NO2 + O2}$ (ozone-layer depletion)`],
  [r`$\ce{SO2}$`, r`reducing agent: $\ce{5SO2 + 2MnO4- + 2H2O -> 5SO4^{2-} + 2Mn^{2+} + 4H+}$ (decolourises acidified $\ce{KMnO4}$); bent, $sp^2$, acidic`],
  ['contact process', r`$\ce{2SO2 + O2 <=> 2SO3}$ ($\ce{V2O5}$, about $720$ K, $2$ bar); $\ce{SO3 + H2SO4 -> H2S2O7}$ (oleum); $\ce{H2S2O7 + H2O -> 2H2SO4}$`],
  ['oleum', r`$\ce{H2S2O7}$ has $7$ oxygen atoms`],
  [r`conc. $\ce{H2SO4}$`, r`dehydrating and oxidising: $\ce{C + 2H2SO4 -> CO2 + 2SO2 + 2H2O}$; $\ce{Cu + 2H2SO4 -> CuSO4 + SO2 + 2H2O}$`],
  ['sulphur allotropes', r`rhombic ($\alpha$, stable below $369$ K) and monoclinic ($\beta$), both $\ce{S8}$; transition temperature $369$ K`],
  [r`$\ce{H2S}$`, r`reducing agent, weak diprotic acid, rotten-egg smell; precipitates metal sulphides`]])}
${grid(2,
  PTS('Hydrides and oxoacids to know', [
    r`$\ce{H2SO4}$: strong dibasic acid, $sp^3$ S with two $\ce{S=O}$ and two $\ce{S-OH}$.`,
    r`$\ce{H2SO3}$ and $\ce{H2S2O3}$ are unstable; thiosulphate $\ce{S2O3^{2-}}$ is a reducing agent used in iodometry.`,
    r`$\ce{H2O2}$ is both oxidising and reducing; it disproportionates: $\ce{2H2O2 -> 2H2O + O2}$.`]),
  box('trap', 'Trap', r`<p>Electron gain enthalpy of $\ce{S}$ ($-200$) is more negative than that of $\ce{O}$ ($-141$); but $\ce{H2O}$ is the most thermally stable hydride and the weakest acid. $\ce{SO2}$ reduces $\ce{KMnO4}$ and $\ce{K2Cr2O7}$; it does not oxidise them.</p>`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Group 17: halogens')}
${T('Trends in the halogens', ['Property', 'Order'], [
  ['electronegativity', r`$\ce{F}\gt\ce{Cl}\gt\ce{Br}\gt\ce{I}$`],
  ['electron gain enthalpy (most negative first)', r`$\ce{Cl}\gt\ce{F}\gt\ce{Br}\gt\ce{I}$ ($-349,-328,-325,-295$ kJ mol$^{-1}$)`],
  ['bond dissociation enthalpy', r`$\ce{Cl2}\gt\ce{Br2}\gt\ce{F2}\gt\ce{I2}$ ($\ce{F2}$ is weak because of lone-pair repulsion in the short bond)`],
  ['oxidising power (aqueous)', r`$\ce{F2}\gt\ce{Cl2}\gt\ce{Br2}\gt\ce{I2}$ (low bond energy and high hydration enthalpy of $\ce{F-}$)`],
  [r`$\ce{HX}$ acid strength`, r`$\ce{HF}\lt\ce{HCl}\lt\ce{HBr}\lt\ce{HI}$ (bond enthalpy falls $\ce{HF}\gt\ce{HCl}\gt\ce{HBr}\gt\ce{HI}$)`],
  [r`$\ce{HX}$ boiling point`, r`$\ce{HCl}\lt\ce{HBr}\lt\ce{HI}\lt\ce{HF}$ (hydrogen bonding in $\ce{HF}$)`],
  ['oxoacid acidity', r`$\ce{HClO4}\gt\ce{HClO3}\gt\ce{HClO2}\gt\ce{HOCl}$; $\ce{HOCl}\gt\ce{HOBr}\gt\ce{HOI}$`],
  ['oxidation states', r`$\ce{F}$ only $-1$; the others $-1,+1,+3,+5,+7$`]])}
${T('Reactions and compounds', ['Item', 'Fact or reaction'], [
  ['chlorine, lab', r`$\ce{MnO2 + 4HCl -> MnCl2 + Cl2 + 2H2O}$; $\ce{2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 8H2O + 5Cl2}$`],
  ['with alkali', r`cold dilute: $\ce{Cl2 + 2NaOH -> NaCl + NaOCl + H2O}$; hot conc.: $\ce{3Cl2 + 6NaOH -> 5NaCl + NaClO3 + 3H2O}$ (disproportionations)`],
  ['bleaching powder', r`$\ce{Ca(OH)2 + Cl2 -> CaOCl2 + H2O}$; bleaching by oxidation (nascent oxygen from $\ce{HOCl}$)`],
  [r`$\ce{HF}$`, r`weak acid in water (strong $\ce{H-F}$ bond, $\ce{HF2-}$ formation); etches glass: $\ce{SiO2 + 4HF -> SiF4 + 2H2O}$`],
  ['interhalogens XX′ₙ', r`$n=1,3,5,7$; $\ce{ClF3}$ T-shaped ($sp^3d$), $\ce{BrF5}$ square pyramidal ($sp^3d^2$), $\ce{IF7}$ pentagonal bipyramidal ($sp^3d^3$); more reactive than the halogens (weak $\ce{X-X'}$ bond), except $\ce{F2}$; the larger atom is central`],
  ['polyhalide', r`$\ce{I2 + I- <=> I3-}$ (linear, $\ce{I3-}$ has $sp^3d$ and $3$ lone pairs on I)`]])}
${grid(2,
  box('trap', 'Trap', r`<p>$\ce{Cl}$ has a more negative electron gain enthalpy than $\ce{F}$, but $\ce{F2}$ is the stronger oxidant. $\ce{F2}$ is weaker (lower bond energy) than $\ce{Cl2}$ and $\ce{Br2}$. $\ce{F}$ never shows a positive oxidation state, so there are no fluorine oxoacids.</p>`),
  QC(r`Shape of $\ce{ClF3}$ and $\ce{IF7}$?`, r`$\ce{ClF3}$: $SN=5$ (3 bp + 2 lp), T-shaped. $\ce{IF7}$: $SN=7$, pentagonal bipyramid.`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Group 18: noble gases')}
${C(r`<ul class="cl">
<li>Noble gases have closed shells ($ns^2np^6$, $\ce{He}$ $1s^2$), the highest ionisation enthalpies, and positive electron gain enthalpy. Neil Bartlett made the first compound, $\ce{O2+[PtF6]-}$ ($IE$ of $\ce{O2}$ $1175$ kJ mol$^{-1}$), then $\ce{Xe+[PtF6]-}$ because $IE(\ce{Xe})=1170$ is nearly the same. Only $\ce{Xe}$ (and $\ce{Kr}$, $\ce{Rn}$) form compounds, with $\ce{F}$ and $\ce{O}$.</li>
<li>Preparation: $\ce{Xe + F2 -> XeF2}$ ($673$ K, high pressure), $\ce{Xe + 2F2 -> XeF4}$ ($873$ K, $7$ bar), $\ce{Xe + 3F2 -> XeF6}$ ($573$ K, $60$ to $70$ bar). Hydrolysis gives the oxides and oxyfluorides.</li>
</ul>`)}
${G.xeShapes_w}
${T('Xenon compounds and their shapes', ['Compound', 'SN', 'Lone pairs', 'Shape', 'Hydrolysis'], [
  [r`$\ce{XeF2}$`, '5', '3', 'linear', r`$\ce{2XeF2 + 2H2O -> 2Xe + 4HF + O2}$`],
  [r`$\ce{XeF4}$`, '6', '2', 'square planar', r`$\ce{6XeF4 + 12H2O -> 4Xe + 2XeO3 + 24HF + 3O2}$`],
  [r`$\ce{XeF6}$`, '7', '1', 'distorted octahedral', r`$\ce{XeF6 + 3H2O -> XeO3 + 6HF}$; partial: $\ce{XeF6 + H2O -> XeOF4 + 2HF}$`],
  [r`$\ce{XeO3}$`, '4', '1', 'trigonal pyramidal', 'explosive, acidic'],
  [r`$\ce{XeOF4}$`, '6', '1', 'square pyramidal', ''],
  [r`$\ce{XeO2F2}$`, '5', '1', r`see-saw (F axial, $\ce{F-Xe-F}$ close to $180^\circ$; O equatorial, $\ce{O-Xe-O}$ about $105^\circ$)`, ''],
  [r`$\ce{XeO4}$`, '4', '0', 'tetrahedral', '']])}
${grid(2,
  box('why', 'Why it works', r`<p>Lone pairs on $\ce{Xe}=(8-\text{electrons used in bonding})/2$, with each F using $1$ and each $=\ce{O}$ using $2$. $\ce{XeO2F2}$: $(8-6)/2=1$, so $SN=4+1=5$, a trigonal bipyramid with the lone pair equatorial (see-saw).</p>`),
  box('trap', 'Trap', r`<p>In $\ce{XeO2F2}$ the angle near $180^\circ$ is $\ce{F-Xe-F}$, not $\ce{O-Xe-O}$ (that is about $105^\circ$). $\ce{XeF2}$ is linear because the three lone pairs sit in the equatorial plane. Argon and helium form no compounds.</p>`))}`

// ------------------------------------------------------------ 8
const s8 = r`${h3(8, 'Worked examples')}
${grid(2,
  ex('Shapes from lone pairs', r`<p>Lone pairs on Xe in $\ce{XeF4}$, $\ce{XeOF4}$, $\ce{XeO3}$ and their shapes?</p>`, r`$\ce{XeF4}$: $\dfrac{8-4}{2}=2$, $SN=6$, square planar. $\ce{XeOF4}$: $\dfrac{8-(2+4)}{2}=1$, $SN=6$, square pyramidal. $\ce{XeO3}$: $\dfrac{8-6}{2}=1$, $SN=4$, pyramidal`),
  ex('Oxygen atoms', r`<p>Number of oxygen atoms in oleum ($\ce{H2S2O7}$)?</p>`, r`$\ce{H2S2O7}$: $7$ (formed from $\ce{SO3 + H2SO4}$: $3+4=7$)`))}
${grid(2,
  ex('Oxide types', r`<p>How many of $\ce{CO}$, $\ce{N2O}$, $\ce{Al2O3}$, $\ce{SnO2}$, $\ce{B2O3}$ are amphoteric?</p>`, r`$\ce{Al2O3}$ and $\ce{SnO2}$: $2$ ($\ce{CO}$, $\ce{N2O}$ neutral; $\ce{B2O3}$ acidic)`),
  ex('Balancing', r`<p>Balance and name the oxidation states: $\ce{Cu + HNO3(conc.) -> Cu(NO3)2 + NO2 + H2O}$.</p>`, r`$\ce{Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 + 2H2O}$; Cu $0\to+2$, N $+5\to+4$`))}
${grid(2,
  ex('Order of hydrides', r`<p>Arrange $\ce{NH3}$, $\ce{PH3}$, $\ce{AsH3}$, $\ce{SbH3}$ by boiling point and by bond angle.</p>`, r`b.p.: $\ce{PH3}\lt\ce{AsH3}\lt\ce{NH3}\lt\ce{SbH3}$; angle: $\ce{NH3}\gt\ce{PH3}\gt\ce{AsH3}\gt\ce{SbH3}$`),
  ex('Acid strength', r`<p>Order $\ce{HClO}$, $\ce{HClO2}$, $\ce{HClO3}$, $\ce{HClO4}$ and $\ce{HOBr}$, $\ce{HOI}$, $\ce{HOCl}$ by acidity.</p>`, r`$\ce{HClO4}\gt\ce{HClO3}\gt\ce{HClO2}\gt\ce{HClO}$; $\ce{HOCl}\gt\ce{HOBr}\gt\ce{HOI}$`))}

${h3(9, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Group trend first, then the first-member anomaly (B, C, N, O, F), then the inert-pair exception. Is the oxide acidic, amphoteric, basic or neutral? Count $\ce{P-OH}$ for basicity; count lone pairs for shapes.</p>`)}
<ul class="check">
  <li>Inert pair: $\ce{Tl+}$, $\ce{Pb^{2+}}$, $\ce{Bi^{3+}}$ stable; $\ce{Tl^{3+}}$, $\ce{PbO2}$, $\ce{Bi(V)}$ oxidising. Neutral oxides: $\ce{CO}$, $\ce{NO}$, $\ce{N2O}$. Amphoteric: $\ce{Al2O3}$, $\ce{Ga2O3}$, $\ce{SnO}$, $\ce{SnO2}$, $\ce{PbO}$, $\ce{PbO2}$, $\ce{ZnO}$, $\ce{BeO}$.</li>
  <li>Boron: $\ce{BF3}\lt\ce{BCl3}\lt\ce{BBr3}$ (Lewis acidity); $\ce{B2H6}$: $4$ terminal $2c\text{-}2e$, $2$ bridging $3c\text{-}2e$; $\ce{H3BO3}$ monobasic Lewis acid; $\ce{AlCl3}$ dimer.</li>
  <li>Carbon: diamond $sp^3$, graphite $sp^2$, $\ce{C60}$ $12$ pentagons and $20$ hexagons; $\ce{CCl4}$ not hydrolysed; $\ce{SiO4}$ tetrahedra in silicates; silicones $(\ce{R2SiO})_n$.</li>
  <li>Nitrogen: $\ce{N2O}$ $+1$ to $\ce{N2O5}$ $+5$; conc. $\ce{HNO3}$ gives $\ce{NO2}$, dilute $\ce{NO}$; $\ce{H3PO2}$ monobasic, $\ce{H3PO3}$ dibasic, $\ce{H3PO4}$ tribasic; $\ce{P4}$: $6$ bonds.</li>
  <li>Oxygen/sulphur: $\ce{H2O}\gt\ce{H2S}$ in stability, reverse in acidity; contact process $\ce{V2O5}$; oleum $\ce{H2S2O7}$ ($7$ O); $\ce{O3}$ bent $117^\circ$; halogens: EGE $\ce{Cl}\gt\ce{F}$, oxidant $\ce{F2}$, $\ce{HF}$ highest b.p., $\ce{HI}$ strongest acid.</li>
  <li>Xe: $\ce{XeF2}$ linear, $\ce{XeF4}$ square planar, $\ce{XeF6}$ distorted octahedral, $\ce{XeO3}$ pyramidal, $\ce{XeOF4}$ square pyramidal, $\ce{XeO2F2}$ see-saw, $\ce{XeO4}$ tetrahedral.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}`, { title: 'p-Block Elements', meta })
