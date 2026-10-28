// JEE Main Chemistry, Haloalkanes and Haloarenes: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/haloalkanes --dpi 70
// Sources: Opus brief chem/haloalkanes.md + NCERT XII Haloalkanes and Haloarenes; structures drawn with tools/notes/molfig.py (mols/haloalkanes.json), energy and Newman figures by a Haiku agent (checked); equations balanced with chemcheck.py.
// Left off (brief marks `verify`): none of the numerical PYQs is reproduced; the SN2 transition-state diagram is replaced by the (R) to (S) inversion drawing; DDT structure is described, not drawn.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-haloalkanes.mjs'
import * as M from './figs/chem-haloalkanes-mols.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Alkyl and aryl halides: classification, the polar C$-$X bond and physical trends, every method of preparation, nucleophilic substitution ($S_N1$, $S_N2$) and elimination (E1, E2) with their stereochemistry and the factors that decide between them, reactions with metals, why haloarenes are unreactive, their special reactions, and the polyhalogen compounds. Each idea is explained first, then the reactions as drawn schemes and tables.',
  refs: ['NCERT XII · Haloalkanes and Haloarenes'],
  scope: r`classification and nomenclature · preparation from alcohols, alkenes, by halogen exchange (Finkelstein, Swarts), from arenes and diazonium salts (Sandmeyer, Gattermann, Balz-Schiemann) · $S_N1$ and $S_N2$, stereochemistry · E1 and E2, Saytzeff and Hofmann · Grignard, Wurtz, Wurtz-Fittig, Fittig · haloarene reactivity, Dow process · chloroform, iodoform, $\ce{CCl4}$, freons, DDT.`,
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Classification, the C–X bond and physical properties')}
${C(r`<ul class="cl">
<li><b>Haloalkanes</b> $\ce{R-X}$ have X on an $sp^3$ carbon and are $1^\circ$, $2^\circ$ or $3^\circ$ by the carbon carrying X; <b>allyl</b> halides ($\ce{C=C-C-X}$) and <b>benzyl</b> halides ($\ce{Ar-C-X}$) have X on an $sp^3$ carbon next to a $\pi$ system; <b>vinyl</b> and <b>aryl</b> halides have X on an $sp^2$ carbon (haloarenes). Dihalides: <b>gem</b> (same carbon), <b>vic</b> (adjacent carbons).</li>
<li>The $\ce{C-X}$ bond is polar ($\delta+$ on C, $\delta-$ on X) because X is more electronegative. Down the group the bond gets <b>longer and weaker</b>: length $\ce{C-F}\lt\ce{C-Cl}\lt\ce{C-Br}\lt\ce{C-I}$, enthalpy $\ce{C-F}\gt\ce{C-Cl}\gt\ce{C-Br}\gt\ce{C-I}$; so reactivity $\ce{RI}\gt\ce{RBr}\gt\ce{RCl}\gt\ce{RF}$ and iodide is the best leaving group.</li>
</ul>`)}
${T('Physical properties', ['Property', 'Trend and reason'], [
  ['boiling point', r`$\ce{RI}\gt\ce{RBr}\gt\ce{RCl}\gt\ce{RF}$ (larger, more polarisable halogens, stronger dispersion forces); rises with the chain length; branching lowers it (less surface); higher than the parent alkane`],
  ['density', r`$\ce{RI}\gt\ce{RBr}\gt\ce{RCl}$; $\ce{CH2Cl2}$, $\ce{CHCl3}$, $\ce{CCl4}$ and bromo/iodo compounds are denser than water`],
  ['solubility', r`insoluble in water (cannot break water's H-bond network), soluble in organic solvents`],
  ['dipole moment (D)', r`$\ce{CH3Cl}$ $1.86\gt\ce{CH3F}$ $1.85\gt\ce{CH3Br}$ $1.81\gt\ce{CH3I}$ $1.62$ (bond length offsets charge)`],
  ['dichlorobenzenes', r`$p$-isomer has the highest melting point (symmetry packs better in the crystal) but the lowest solubility; boiling points are close`]])}
${grid(2,
  box('key', 'Key idea', r`<p>The reactivity of $\ce{R-X}$ is set by two things: the strength of the $\ce{C-X}$ bond (leaving-group ability, $\ce{I^-}\gt\ce{Br^-}\gt\ce{Cl^-}\gt\ce{F^-}$) and the stability of the carbon centre (carbocation for $S_N1$, access for $S_N2$). Aryl and vinyl halides fail on both counts.</p>`),
  QC(r`Arrange by boiling point: $\ce{CH3CH2Cl}$, $\ce{CH3CH2Br}$, $\ce{CH3CH2I}$, $\ce{CH3CH2CH2Cl}$ and by $\ce{C-X}$ bond enthalpy: $\ce{CH3F}$, $\ce{CH3Cl}$, $\ce{CH3Br}$.`, r`b.p. (K): $\ce{C2H5Cl}$ $285\lt\ce{C2H5Br}$ $311\lt\ce{C3H7Cl}$ $320\lt\ce{C2H5I}$ $345$. Bond enthalpy: $\ce{CH3F}\gt\ce{CH3Cl}\gt\ce{CH3Br}$.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Preparation of haloalkanes and haloarenes')}
${M.prep_w}
${T('Preparation of haloalkanes (all NCERT methods)', ['From', 'Reagent and equation', 'Remark'], [
  ['alcohol + HCl', r`$\ce{ROH + HCl ->[anhyd. ZnCl2] RCl + H2O}$ (Groves)`, r`3° alcohols react even without $\ce{ZnCl2}$; ZnCl$_2$ is the Lucas reagent`],
  ['alcohol + PCl5', r`$\ce{ROH + PCl5 -> RCl + POCl3 + HCl}$`, 'gaseous HCl and liquid POCl$_3$ to separate'],
  ['alcohol + PCl3', r`$\ce{3ROH + PCl3 -> 3RCl + H3PO3}$`, r`red P + Br$_2$ or I$_2$ gives PBr$_3$/PI$_3$ in situ`],
  ['alcohol + SOCl2', r`$\ce{ROH + SOCl2 ->[pyridine] RCl + SO2 + HCl}$`, 'best method: both by-products are gases'],
  ['alkene + HX', r`$\ce{CH3CH=CH2 + HBr -> CH3CHBrCH3}$ (Markovnikov); with peroxide the anti-Markovnikov $\ce{CH3CH2CH2Br}$`, 'HI and HBr add easily, HCl needs a catalyst'],
  ['alkene + X2', r`$\ce{CH2=CH2 + Br2 -> BrCH2CH2Br}$ (vicinal dibromide, anti addition)`, 'bromine test: reddish-orange colour discharged'],
  ['alkane + X2, light', r`$\ce{CH4 + Cl2 ->[h\nu] CH3Cl + HCl}$`, 'mixture of products, poor for a single one'],
  ['Finkelstein', r`$\ce{RCl + NaI ->[dry acetone] RI + NaCl}$`, 'NaCl/NaBr precipitate in acetone and drive the reaction'],
  ['Swarts', r`$\ce{CH3Br + AgF -> CH3F + AgBr}$`, r`also Hg$_2$F$_2$, CoF$_2$, SbF$_3$ for fluorides`],
  ['iodoform route', r`$\ce{CH3CH2OH + 4I2 + 6NaOH -> CHI3 + 5NaI + HCOONa + 5H2O}$ (haloform)`, 'yellow ppt']])}
${T('Preparation of haloarenes', ['Method', 'Equation and conditions'], [
  ['electrophilic substitution', r`$\ce{C6H6 + Cl2 ->[anhyd. FeCl3, dark] C6H5Cl + HCl}$; $\ce{C6H6 + Br2 ->[FeBr3] C6H5Br + HBr}$; toluene gives $o$ and $p$ isomers (separated by fractional distillation)`],
  ['Sandmeyer', r`$\ce{C6H5N2+Cl- ->[CuCl/HCl] C6H5Cl + N2}$; $\ce{CuBr/HBr}$ gives bromide; $\ce{CuCN/KCN}$ gives benzonitrile`],
  ['Gattermann', r`$\ce{C6H5N2+Cl- ->[Cu, HCl] C6H5Cl + N2}$ (copper powder instead of Cu(I) salt; lower yield)`],
  ['iodide', r`$\ce{C6H5N2+Cl- + KI -> C6H5I + KCl + N2}$ (no catalyst needed)`],
  ['Balz-Schiemann', r`$\ce{C6H5N2+BF4- ->[heat] C6H5F + BF3 + N2}$`],
  ['not possible', r`phenol with HX or $\ce{PCl5}$ gives no useful aryl halide: the $\ce{C-O}$ bond has double-bond character by resonance; iodination of benzene needs an oxidant ($\ce{HIO3}$, $\ce{HNO3}$) to remove HI`]])}
${M.arenes_w}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Nucleophilic substitution: SN2 and SN1')}
${M.sn2inv_w}
${SPLIT(G.e2newman_s, [DEF('$S_N2$ and $S_N1$ in one line each', r`<b>$S_N2$</b>: one step; the nucleophile attacks from the side opposite to the leaving group, through a pentacoordinate transition state; rate $=k[\ce{RX}][\ce{Nu^-}]$; inversion. <b>$S_N1$</b>: slow ionisation to a planar carbocation, then fast attack from either face; rate $=k[\ce{RX}]$; racemisation (often with some excess inversion because the leaving group still shields one face); rearrangement of the carbocation is possible.`)].join(''), 62)}
${G.profiles_w}
${T('Substitution versus elimination: what decides', ['Factor', '$S_N2$', '$S_N1$', 'E2', 'E1'], [
  ['rate law', r`$k[\ce{RX}][\ce{Nu}]$`, r`$k[\ce{RX}]$`, r`$k[\ce{RX}][\ce{B}]$`, r`$k[\ce{RX}]$`],
  ['substrate', r`$\ce{CH3X}\gt1^\circ\gt2^\circ$; allyl, benzyl fast; neopentyl very slow`, r`$3^\circ\gt2^\circ$; allyl, benzyl, $(\ce{C6H5})_2\ce{CHX}$, $(\ce{C6H5})_3\ce{CX}$ fastest`, r`$3^\circ\gt2^\circ\gt1^\circ$`, r`$3^\circ$ (same as $S_N1$)`],
  ['reagent', 'strong, high-concentration nucleophile', 'weak nucleophile (water, alcohol)', r`strong base: alc. KOH, NaOEt; bulky $\ce{(CH3)3CO-K+}$ gives Hofmann product`, 'weak base, heat'],
  ['solvent', r`polar aprotic (DMSO, DMF, acetone) speeds up`, r`polar protic (water, alcohols, HCOOH) stabilises ions`, 'ethanol (alcoholic)', 'polar protic'],
  ['stereochemistry', 'inversion', 'racemisation', 'anti-periplanar H and X', 'planar cation'],
  ['rearrangement', 'no', 'yes (hydride, methyl shift)', 'no', 'yes'],
  ['product', 'substitution', 'substitution (+ alkene)', r`alkene (Saytzeff: more substituted)`, 'alkene (Saytzeff)']])}
${grid(2,
  PTS('Reading the table', [
    r`<b>Aqueous KOH</b> gives substitution (alcohol; $\ce{OH-}$ is heavily solvated by water); <b>alcoholic KOH</b> gives elimination (alkene). A $3^\circ$ halide with a strong base eliminates.`,
    r`<b>Saytzeff rule</b>: the more substituted (more stable) alkene is the major product of dehydrohalogenation, e.g. 2-bromobutane gives but-2-ene (major) and but-1-ene.`,
    r`<b>Ambident nucleophiles</b>: $\ce{KCN}$ (ionic, C attacks) gives nitrile, $\ce{AgCN}$ (covalent, N attacks) gives isocyanide; $\ce{KNO2}$ gives nitrite (O attacks), $\ce{AgNO2}$ nitroalkane (N attacks).`]),
  box('trap', 'Trap', r`<p>$2^\circ$ halide with a strong, unhindered nucleophile at high concentration goes $S_N2$; the same halide in a polar protic solvent without a strong nucleophile goes $S_N1$. Optical activity: $S_N2$ gives one inverted product; $S_N1$ gives a (mostly) racemic mixture. Vinyl and aryl halides do neither.</p>`))}
${FIGROW(M.subst1, M.subst2)}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Reactions with metals and the Grignard reagent')}
${M.organo_w}
${T('Organometallic and coupling reactions', ['Reaction', 'Equation', 'Notes'], [
  ['Grignard reagent', r`$\ce{RX + Mg ->[dry ether] RMgX}$`, r`reactivity of RX: $\ce{RI}\gt\ce{RBr}\gt\ce{RCl}$; strictly dry ether`],
  ['destroyed by active H', r`$\ce{RMgX + H2O -> RH + Mg(OH)X}$; same with ROH, $\ce{NH3}$, $\ce{RC#CH}$ ($\ce{RMgX + R'C#CH -> RH + R'C#CMgX}$)`, 'a way to make alkanes and acetylide Grignards'],
  ['Wurtz', r`$\ce{2RX + 2Na ->[dry ether] R-R + 2NaX}$`, 'even-carbon alkanes; unsymmetrical gives a mixture'],
  ['Wurtz-Fittig', r`$\ce{ArX + RX + 2Na ->[dry ether] Ar-R + 2NaX}$`, r`alkylbenzene; also gives biaryl and R$-$R as by-products`],
  ['Fittig', r`$\ce{2ArX + 2Na ->[dry ether] Ar-Ar + 2NaX}$`, 'biphenyl from bromobenzene'],
  ['reduction', r`$\ce{RX + 4[H] ->[LiAlH4] RH + HX}$ (also $\ce{Zn/H+}$, $\ce{Zn-Cu}$ couple)`, 'alkane of the same carbon number'],
  ['with alkynides', r`$\ce{RX + R'C#C-Na+ -> R-C#C-R' + NaX}$`, 'chain extension of terminal alkynes']])}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Haloarenes: why they are unreactive and how they do react')}
${M.resonanceCl_w}
${grid(2,
  PTS('Five reasons aryl halides resist nucleophilic substitution', [
    r`<b>Resonance</b>: the lone pair of X delocalises into the ring, so $\ce{C-X}$ has partial double-bond character (shorter, stronger).`,
    r`<b>Hybridisation</b>: the $sp^2$ carbon is more electronegative and holds the bond tighter than $sp^3$.`,
    r`The phenyl cation is not resonance stabilised, so no $S_N1$.`,
    r`The ring blocks the backside approach, so no $S_N2$; the electron-rich ring also repels the nucleophile.`]),
  box('why', 'Why it works', r`<p>Chlorine pulls electrons through the $\sigma$ bond ($-I$, deactivating) but donates a lone pair into the ring ($+M$), which raises the electron density at the ortho and para positions. So haloarenes are slower than benzene in electrophilic substitution yet direct <b>ortho/para</b>: chlorobenzene with $\ce{Cl2/FeCl3}$ gives mainly the para (and ortho) dichlorobenzene; nitration, sulphonation and Friedel-Crafts also go o/p.</p>`))}
${T('Reactions of haloarenes', ['Reaction', 'Conditions and product'], [
  ['Dow process', r`$\ce{C6H5Cl + 2NaOH ->[623 K, 300 atm] C6H5ONa + NaCl + H2O}$; $\ce{H+}$ then gives phenol`],
  ['nitro activation', r`$\ce{-NO2}$ at ortho or para (not meta) makes substitution easy: $p$-nitrochlorobenzene with $\ce{NaOH}$ at $443$ K, 2,4-dinitro at $368$ K, 2,4,6-trinitro with warm water, each giving the phenol after acidification`],
  ['mechanism', r`addition-elimination: $\ce{OH-}$ adds to the ring carbon bearing Cl, giving a resonance-stabilised carbanion (Meisenheimer complex, negative charge delocalised onto the o/p nitro groups), then $\ce{Cl-}$ leaves`],
  ['Wurtz-Fittig, Fittig', r`see section 4 ($\ce{ArX}$ with Na)`]])}
${grid(2,
  box('trap', 'Trap', r`<p>Nitro groups activate haloarenes towards nucleophiles only at <b>ortho and para</b>; a meta nitro group does not help. And they are $-I$,$-M$ groups that <b>deactivate</b> the ring for electrophiles. Do not confuse the Dow process (high $T$ and $p$) with the easy hydrolysis of nitro-substituted chlorobenzenes.</p>`),
  QC(r`Which is hydrolysed fastest by aqueous NaOH: chlorobenzene, $p$-nitrochlorobenzene, $m$-nitrochlorobenzene, 2,4-dinitrochlorobenzene?`, r`2,4-dinitrochlorobenzene $\gt$ $p$-nitrochlorobenzene $\gt$ $m$-nitro (no resonance help) $\approx$ chlorobenzene.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Polyhalogen compounds and environmental effects')}
${T('Polyhalogen compounds', ['Compound', 'Uses', 'Hazard and facts'], [
  [r`$\ce{CH2Cl2}$ (methylene chloride)`, 'solvent, paint remover, propellant, metal cleaning', 'harms the CNS; harmful in air'],
  [r`$\ce{CHCl3}$ (chloroform)`, 'solvent, formerly an anaesthetic', r`slowly oxidised by air and light to poisonous <b>phosgene</b> $\ce{COCl2}$: $\ce{2CHCl3 + O2 ->[h\nu] 2COCl2 + 2HCl}$; stored in dark, filled, closed brown bottles (a little ethanol stops it); liver damage`],
  [r`$\ce{CHI3}$ (iodoform)`, 'antiseptic (liberates iodine)', 'yellow solid, characteristic smell; made by the haloform reaction'],
  [r`$\ce{CCl4}$ (carbon tetrachloride)`, 'refrigerant and aerosol-propellant manufacture, solvent, fire extinguisher (earlier)', 'damages the liver; contributes to ozone depletion; not hydrolysed by water'],
  [r`freons (CFCs), $\ce{CCl2F2}$`, 'refrigerants, air conditioning, aerosol propellants', r`in the stratosphere $\ce{Cl.}$ radicals destroy ozone: $\ce{Cl. + O3 -> ClO. + O2}$ and $\ce{ClO. + O -> Cl. + O2}$ (chain); the ozone hole`],
  ['DDT', 'insecticide against malaria and typhus vectors (2,2-bis(4-chlorophenyl)-1,1,1-trichloroethane)', 'not biodegradable, accumulates in fatty tissue, harms birds and fish; banned in many countries']])}
${grid(2,
  box('key', 'Key idea', r`<p>Halogenated compounds persist: $\ce{CCl4}$ and freons release chlorine atoms high in the atmosphere, and DDT passes up the food chain. Chloroform must be kept from light and air to avoid phosgene. Iodoform formation ($\ce{CHI3}$, yellow precipitate with $\ce{I2/NaOH}$) is also the test for $\ce{CH3CO-}$ and $\ce{CH3CH(OH)-}$ groups.</p>`),
  QC(r`Why is chloroform stored in dark brown, full bottles?`, r`Light and air oxidise it to poisonous phosgene, $\ce{COCl2}$; a full bottle leaves no air.`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex('Order of $S_N2$ rate', r`<p>Order $\ce{CH3Br}$, $\ce{CH3CH2Br}$, $\ce{(CH3)2CHBr}$, $\ce{(CH3)3CBr}$ towards $\ce{OH-}$ ($S_N2$) and towards $\ce{H2O}$ ($S_N1$).</p>`, r`$S_N2$: $\ce{CH3Br}\gt1^\circ\gt2^\circ\gt3^\circ$ (steric hindrance); $S_N1$: the reverse, $3^\circ\gt2^\circ\gt1^\circ\gt\ce{CH3Br}$ (carbocation stability)`),
  ex('Stereochemistry', r`<p>(R)-$\ce{CH3CH(Br)C2H5}$ with $\ce{NaOH}$ gives $100\%$ (S)-alcohol by $S_N2$; by $S_N1$ with $\ce{H2O}$ the product has $40\%$ ee. % inversion and % retention?</p>`, r`$S_N2$: $100\%$ inversion. $S_N1$: ee $=\%\text{inv}-\%\text{ret}=40$ and the sum is $100$: $70\%$ inversion and $30\%$ retention`))}
${grid(2,
  ex('Dehydrohalogenation', r`<p>Major product of 2-bromobutane with alcoholic KOH and with $\ce{(CH3)3CO-K+}$.</p>`, r`alcoholic KOH: but-2-ene (Saytzeff, more substituted); bulky tert-butoxide: but-1-ene (Hofmann, less hindered H removed)`),
  ex('Reagent choice', r`<p>Prepare ethyl iodide from ethyl chloride, and ethyl isocyanide from ethyl bromide.</p>`, r`$\ce{C2H5Cl + NaI ->[dry acetone] C2H5I + NaCl}$ (Finkelstein); $\ce{C2H5Br + AgCN -> C2H5NC + AgBr}$`))}
${grid(2,
  ex('Conversion', r`<p>Convert benzene to phenol in two ways through a halogen compound.</p>`, r`(i) $\ce{C6H6 ->[Cl2/FeCl3] C6H5Cl ->[NaOH, 623 K, 300 atm][then H+] C6H5OH}$ (Dow); (ii) $\ce{C6H6}\to\ce{C6H5NO2}\to\ce{C6H5NH2}\to\ce{C6H5N2+}\to\ce{C6H5OH}$ (diazonium hydrolysis)`),
  ex('Carbylamine link', r`<p>Why does $\ce{AgCN}$ with an alkyl halide give an isocyanide?</p>`, r`$\ce{AgCN}$ is largely covalent: the lone pair on N (not C) is available, so the N attacks the carbon; ionic $\ce{KCN}$ attacks through C to give the nitrile`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Primary, secondary or tertiary? Strong or weak nucleophile or base? Protic or aprotic solvent? Aqueous or alcoholic KOH? Is the halogen on an $sp^3$ carbon at all?</p>`)}
<ul class="check">
  <li>$\ce{C-X}$: length $\ce{F}\lt\ce{Cl}\lt\ce{Br}\lt\ce{I}$, enthalpy opposite; reactivity $\ce{RI}\gt\ce{RBr}\gt\ce{RCl}$; boiling points $\ce{RI}\gt\ce{RBr}\gt\ce{RCl}$, branching lowers; $p$-dichlorobenzene highest m.p.</li>
  <li>Make R$-$Cl: $\ce{SOCl2}$ (best), $\ce{PCl5}$, $\ce{PCl3}$, $\ce{HCl/ZnCl2}$; R$-$I: Finkelstein; R$-$F: Swarts; ArX: Sandmeyer (Cu(I)), Gattermann (Cu), KI, Balz-Schiemann; not from phenol.</li>
  <li>$S_N2$: inversion, $k[\ce{RX}][\ce{Nu}]$, $\ce{CH3}\gt1^\circ$; $S_N1$: racemisation, $k[\ce{RX}]$, $3^\circ$, benzyl, allyl; E2 anti-periplanar, Saytzeff, bulky base gives Hofmann; aq. KOH substitutes, alc. KOH eliminates.</li>
  <li>KCN nitrile, AgCN isocyanide, KNO$_2$ nitrite, AgNO$_2$ nitro; Grignard needs dry ether and is destroyed by active H; Wurtz, Wurtz-Fittig, Fittig use Na in dry ether.</li>
  <li>Haloarenes: partial double bond, $sp^2$, no $S_N1$/$S_N2$; o/p nitro activates (addition-elimination, Meisenheimer); Dow process; EAS slow but o/p; $\ce{CHCl3}$ to phosgene; freons deplete ozone; DDT persists.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Haloalkanes & Haloarenes', meta })
