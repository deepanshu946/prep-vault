// JEE Main Chemistry, Organic Compounds Containing Nitrogen (amines, diazonium salts, nitro compounds, cyanides): long concept sheet. Build: node tools/notes/build_sheet.mjs chem/nitrogen-compounds --dpi 70
// Sources: Opus brief chem/nitrogen-compounds.md + NCERT XII Amines; structures drawn with tools/notes/molfig.py (mols/nitrogen-compounds.json); equations balanced with chemcheck.py; numbers recomputed in Python.
// Left off (brief marks `verify`): p-anisidine vs p-toluidine order (only "EDG raises" is printed); coupling pH ranges are typical values, not NCERT wording; reduction products of nitrobenzene by medium are given as standard textbook facts.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as M from './figs/chem-nitrogen-compounds-mols.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Amines and their relatives: structure and classification, every NCERT method of preparation (reduction, ammonolysis, Gabriel, Hofmann), basicity orders and the reasons, reactions (acylation, carbylamine, Hinsberg, nitrous acid), electrophilic substitution of aniline and the protecting-group trick, diazonium salts and the whole family of replacement and coupling reactions, with nitro compounds and cyanides. Each idea is explained first, then the reactions drawn as schemes.',
  refs: ['NCERT XII · Amines'],
  scope: 'classification, structure, nomenclature · preparation of amines (nitro reduction, ammonolysis, nitrile and amide reduction, Gabriel, Hofmann bromamide) · basicity · alkylation, acylation, carbylamine, Hinsberg, HNO$_2$ · electrophilic substitution of aniline · diazonium salts: Sandmeyer, Gattermann, Balz-Schiemann, coupling · nitro compounds, cyanides and isocyanides.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Structure, classification and basicity')}
${C(r`<ul class="cl">
<li><b>Amines</b> are derivatives of $\ce{NH3}$: $1^\circ$ ($\ce{RNH2}$), $2^\circ$ ($\ce{R2NH}$), $3^\circ$ ($\ce{R3N}$); $4^\circ$ ammonium salts $\ce{R4N+X-}$. The nitrogen is $sp^3$ with a lone pair (pyramidal, C$-$N$-$C about $108^\circ$); amines are polar, $1^\circ$ and $2^\circ$ form H bonds (b.p. $1^\circ\gt2^\circ\gt3^\circ$ of the same mass, all below alcohols). A saturated amine is $\ce{C_nH_{2n+3}N}$.</li>
<li>Names: alkanamine ($\ce{CH3CH2NH2}$ ethanamine), $N$-alkyl for substituents on N ($\ce{CH3NHC2H5}$ $N$-methylethanamine); aromatic: benzenamine (aniline), $N,N$-dimethylaniline.</li>
<li>The <b>lone pair</b> makes amines basic and nucleophilic. Basicity in water is a balance of the $+I$ effect (raises), <b>solvation</b> of the ammonium ion (more N$-$H gives more H-bonding, better) and steric hindrance.</li>
</ul>`)}
${T('Basicity: pK$_b$ in water (NCERT values; lower pK$_b$ is the stronger base)', ['Amine', '$pK_b$', 'Amine', '$pK_b$'], [
  [r`$\ce{(C2H5)2NH}$`, '3.00', r`$\ce{CH3NH2}$`, '3.38'],
  [r`$\ce{(C2H5)3N}$`, '3.25', r`$\ce{(CH3)3N}$`, '4.22'],
  [r`$\ce{C2H5NH2}$`, '3.29', r`$\ce{NH3}$`, '4.75'],
  [r`$\ce{(CH3)2NH}$`, '3.27', r`$\ce{C6H5CH2NH2}$`, '4.70'],
  [r`$\ce{C6H5N(CH3)2}$`, '8.92', r`$\ce{C6H5NHCH3}$`, '9.30'],
  [r`$\ce{C6H5NH2}$ (aniline)`, '9.38', '', '']])}
${T('Basicity orders', ['Series', 'Order'], [
  ['ethylamines (aqueous)', r`$\ce{(C2H5)2NH}\gt\ce{(C2H5)3N}\gt\ce{C2H5NH2}\gt\ce{NH3}$`],
  ['methylamines (aqueous)', r`$\ce{(CH3)2NH}\gt\ce{CH3NH2}\gt\ce{(CH3)3N}\gt\ce{NH3}$ (the tertiary amine is hindered and poorly solvated)`],
  ['gas phase', r`$3^\circ\gt2^\circ\gt1^\circ\gt\ce{NH3}$ (only the $+I$ effect acts)`],
  ['aliphatic vs aromatic', r`aliphatic amine $\gt\ce{NH3}\gt$ aniline $\gt$ diphenylamine $\gt$ triphenylamine; benzylamine behaves as aliphatic`],
  ['substituted anilines', r`electron-donating groups raise the basicity, electron-withdrawing groups lower it: $m$- and $p$-toluidine $\gt$ aniline ($o$-toluidine is weaker: ortho effect) $\gt$ $p$-chloroaniline $\gt$ $m$-nitroaniline $\gt$ $p$-nitroaniline; ortho-substituted anilines are weaker (ortho effect)`],
  ['others', r`amides are nearly neutral (the lone pair is conjugated with C=O); guanidine is the strongest neutral organic base; pyridine ($pK_b$ 8.8) $\gt$ aniline; pyrrole is not basic`]])}
${M.resAniline_w}
${grid(2,
  box('why', 'Why it works', r`<p>In aniline the nitrogen lone pair overlaps with the ring, so it is shared (resonance) and less available to accept $\ce{H+}$; the anilinium ion has no such delocalisation, so the equilibrium lies towards the free base. Electron-releasing groups push electron density back on N (stronger base), electron-withdrawing groups pull it away.</p>`),
  QC(r`Arrange by basicity in water: $\ce{CH3NH2}$, $\ce{(CH3)2NH}$, $\ce{(CH3)3N}$, $\ce{C6H5NH2}$.`, r`$\ce{(CH3)2NH}\gt\ce{CH3NH2}\gt\ce{(CH3)3N}\gt\ce{C6H5NH2}$ ($pK_b$ $3.27,3.38,4.22,9.38$).`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Preparation of amines')}
${M.aminePrep_w}
${T('Preparation: summary and traps', ['Route', 'Detail'], [
  ['nitro reduction', r`$\ce{ArNO2 + 6[H] ->[Sn/HCl, Fe/HCl, or H2/Pd] ArNH2 + 2H2O}$; $\ce{Fe/HCl}$ is preferred (the $\ce{FeCl2}$ formed hydrolyses and regenerates $\ce{HCl}$, so little acid is needed)`],
  ['ammonolysis', r`$\ce{RX + NH3 -> RNH2 -> R2NH -> R3N -> R4N+X-}$ (successive alkylation): a mixture; a large excess of $\ce{NH3}$ favours the $1^\circ$ amine; aryl halides do not react`],
  ['nitrile reduction', r`$\ce{RC#N + 4[H] ->[LiAlH4 or H2/Ni] RCH2NH2}$ (also $\ce{Na/C2H5OH}$, Mendius): one carbon <b>more</b> than the halide used to make the nitrile`],
  ['amide reduction', r`$\ce{RCONH2 ->[LiAlH4, then H2O] RCH2NH2}$ (same carbon count)`],
  ['<b>Gabriel phthalimide</b>', r`phthalimide $\to$ potassium salt (alc. KOH) $\to$ $N$-alkylphthalimide (RX, $S_N2$) $\to$ $\ce{RNH2}$ (aq. NaOH or $\ce{N2H4}$): only <b>pure $1^\circ$ aliphatic</b> amines; not aniline (aryl halides do not undergo $S_N2$)`],
  ['<b>Hofmann bromamide</b>', r`$\ce{RCONH2 + Br2 + 4NaOH -> RNH2 + Na2CO3 + 2NaBr + 2H2O}$; one carbon <b>fewer</b>; through an isocyanate by a $1,2$-shift of R from C to N (the migrating group keeps its configuration)`]])}
${grid(2,
  box('key', 'Key idea', r`<p>Carbon count decides the route: Hofmann removes one C, nitrile reduction adds one C (to the halide), amide reduction and Gabriel keep the same carbon skeleton. To get a pure $1^\circ$ amine: Gabriel (aliphatic) or nitro reduction (aromatic).</p>`),
  QC(r`Propanamide, propanenitrile and 1-bromopropane: which route gives (a) propylamine, (b) ethylamine, (c) butylamine?`, r`(a) $\ce{CH3CH2CH2Br}$ by Gabriel or propanamide + $\ce{LiAlH4}$; (b) propanamide by Hofmann; (c) propanenitrile $\ce{+LiAlH4}$ gives propylamine, but butylamine needs butanenitrile (from propyl bromide + KCN).`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Reactions of amines and the tests')}
${M.amineRxn_w}
${T('Reactions of amines', ['Reaction', 'Detail'], [
  ['salt formation', r`$\ce{RNH2 + HCl -> RNH3+Cl-}$; water-insoluble amines dissolve in dilute acid, NaOH regenerates them`],
  ['alkylation', r`with RX $1^\circ\to2^\circ\to3^\circ\to$ quaternary ammonium salt`],
  ['acylation', r`$1^\circ$ and $2^\circ$ only ($3^\circ$ has no N$-$H): $\ce{RNH2 + CH3COCl ->[pyridine] RNHCOCH3 + HCl}$; benzoylation with $\ce{C6H5COCl}$ (Schotten-Baumann); pyridine removes HCl and drives it forward`],
  ['<b>carbylamine</b>', r`$\ce{RNH2 + CHCl3 + 3KOH ->[heat] RNC + 3KCl + 3H2O}$: $1^\circ$ amines only (aliphatic and aromatic), foul-smelling isocyanide; the carbene $:\ce{CCl2}$ is the reagent`],
  [r`<b>nitrous acid</b> ($\ce{NaNO2 + HCl}$)`, r`$1^\circ$ aliphatic: $\ce{RNH2 + HNO2 -> ROH + N2 + H2O}$ (bubbles); $1^\circ$ aromatic at $273$ to $278$ K: diazonium salt; $2^\circ$: yellow oily $N$-nitrosamine $\ce{R2N-N=O}$; $3^\circ$ aliphatic: soluble nitrite salt; $3^\circ$ aromatic ($\ce{PhNMe2}$): $p$-nitroso compound (green)`],
  [r`<b>Hinsberg</b> ($\ce{C6H5SO2Cl}$)`, r`$1^\circ$: sulphonamide with an acidic N$-$H, <b>soluble</b> in alkali; $2^\circ$: sulphonamide with no N$-$H, <b>insoluble</b>; $3^\circ$: no reaction`]])}
${T(r`Telling $1^\circ$, $2^\circ$ and $3^\circ$ amines apart`, ['Test', r`$1^\circ$`, r`$2^\circ$`, r`$3^\circ$`], [
  ['Hinsberg', 'soluble in KOH', 'insoluble in KOH', 'no reaction'],
  ['carbylamine', 'foul smell', 'none', 'none'],
  [r`$\ce{HNO2}$ (aliphatic)`, r`$\ce{N2}$ gas + alcohol`, 'yellow nitrosamine', 'nitrite salt'],
  ['acetylation', 'yes', 'yes', 'no'],
  [r`azo dye (aromatic $1^\circ$ only)`, r`diazotise, then $\beta$-naphthol: orange-red dye`, 'none', 'none']])}
${grid(2,
  box('trap', 'Trap', r`<p>Both aliphatic and aromatic $1^\circ$ amines give the carbylamine test; the statement "$1^\circ$ amines do not give diazonium salts" is false for aromatic ones. A $3^\circ$ amine does not react with Hinsberg's reagent nor with acid chlorides. A clear solution after adding alkali to the Hinsberg product means a $1^\circ$ amine.</p>`),
  QC(r`A compound $\ce{C3H9N}$ forms a sulphonamide soluble in KOH and gives a foul smell with $\ce{CHCl3/KOH}$. Identify it.`, r`A $1^\circ$ amine: propan-1-amine or propan-2-amine (both fit; $\ce{C3H9N}$ with $1^\circ$ means $\ce{CH3CH2CH2NH2}$ or $\ce{(CH3)2CHNH2}$).`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Aniline: electrophilic substitution and protection')}
${M.anilineRxn_w}
${M.protect_w}
${grid(2,
  PTS('Aniline and electrophilic substitution', [
    r`$\ce{-NH2}$ is a strong o/p activator: bromine water gives 2,4,6-tribromoaniline at once (white precipitate).`,
    r`Direct nitration gives tarry oxidation products and a large meta fraction (about $51\%$ para, $47\%$ meta, $2\%$ ortho), because in the acid the amine is protonated to $\ce{C6H5NH3+}$, a meta director.`,
    r`<b>Protection</b> by acetylation ($\ce{-NHCOCH3}$, a milder o/p activator whose lone pair is shared with C=O) allows clean para bromination or nitration; hydrolysis then frees the amine.`]),
  box('trap', 'Trap', r`<p>Aniline gives no Friedel-Crafts reaction: the N lone pair binds $\ce{AlCl3}$ and the ring becomes strongly deactivated. Sulphonation with conc. $\ce{H2SO4}$ goes through anilinium hydrogensulphate; heating at $453$ to $473$ K gives sulphanilic acid, a zwitterion ($\ce{H3N+-C6H4-SO3-}$).</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Diazonium salts')}
${C(r`<ul class="cl">
<li>Primary aromatic amines react with $\ce{NaNO2}$ + $\ce{HCl}$ at $273$ to $278$ K to give <b>diazonium salts</b> $\ce{ArN2+X-}$ ($\ce{C6H5NH2 + NaNO2 + 2HCl -> C6H5N2+Cl- + NaCl + 2H2O}$). Aryl diazonium ions are stable only in cold solution because the $\ce{Ar-N2+}$ is stabilised by resonance with the ring; aliphatic ones decompose at once to the alcohol and $\ce{N2}$. On warming, $\ce{ArN2+}$ loses $\ce{N2}$.</li>
<li>Two kinds of reaction: <b>replacement</b> of $\ce{N2}$ (gives $\ce{Cl}$, $\ce{Br}$, $\ce{CN}$, $\ce{I}$, $\ce{F}$, $\ce{H}$, $\ce{OH}$, $\ce{NO2}$ on the ring where direct substitution fails) and <b>coupling</b> (the $\ce{N2}$ is kept: azo dyes).</li>
</ul>`)}
${M.diazoHub1_w}
${M.diazoHub2_w}
${T('Replacement and coupling: reagents at a glance', ['Reagent', 'Product', 'Name'], [
  [r`$\ce{CuCl/HCl}$, $\ce{CuBr/HBr}$`, r`$\ce{ArCl}$, $\ce{ArBr}$`, 'Sandmeyer'],
  [r`$\ce{CuCN/KCN}$`, r`$\ce{ArCN}$`, 'Sandmeyer'],
  [r`$\ce{Cu}$ powder + $\ce{HCl}$ or $\ce{HBr}$`, r`$\ce{ArCl}$, $\ce{ArBr}$`, 'Gattermann'],
  [r`$\ce{KI}$ (no Cu needed)`, r`$\ce{ArI}$`, ''],
  [r`$\ce{HBF4}$, then heat`, r`$\ce{ArN2+BF4-\to ArF + BF3 + N2}$`, 'Balz-Schiemann'],
  [r`$\ce{H3PO2}$ or $\ce{C2H5OH}$`, r`$\ce{ArH}$ (ethanol gives ethanal)`, 'deamination'],
  [r`$\ce{H2O}$, warm`, r`$\ce{ArOH}$`, 'hydrolysis'],
  [r`$\ce{HBF4}$, then $\ce{NaNO2/Cu}$, heat`, r`$\ce{ArNO2}$`, ''],
  [r`phenol, aniline, $\beta$-naphthol`, 'azo dyes (coupling)', r`phenol: alkaline pH 9-10; aniline: pH 4-5; $\beta$-naphthol: alkaline`]])}
${grid(2,
  box('why', 'Why it works', r`<p>The diazonium ion is a weak electrophile: it attacks only strongly activated rings (phenoxide, aniline, naphthol) at the para position (ortho if para is blocked). In strongly acidic solution the aniline is protonated and does not couple; in strongly alkaline solution the diazonium ion is converted to inactive diazotate: hence the pH windows. Diazonium chemistry puts $\ce{F}$, $\ce{I}$, $\ce{CN}$, $\ce{OH}$, $\ce{H}$ on a ring where direct substitution fails, e.g. 1,3,5-tribromobenzene from aniline (brominate, diazotise, $\ce{H3PO2}$).</p>`),
  QC(r`Aniline to 1,3,5-tribromobenzene, and aniline to iodobenzene.`, r`$\ce{C6H5NH2 ->[Br2/H2O] 2,4,6-C6H2Br3NH2 ->[NaNO2/HCl][273 K] diazonium ->[H3PO2] 1,3,5-C6H3Br3}$; iodobenzene: diazotise, then $\ce{KI}$.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Nitro compounds, cyanides and isocyanides')}
${T('Nitro compounds', ['Item', 'Reaction'], [
  ['nitroalkane', r`$\ce{RX + AgNO2 -> RNO2 + AgX}$ ($\ce{KNO2}$ gives the nitrite ester $\ce{RONO}$ instead); also from nitration of alkanes at high $T$`],
  ['nitrobenzene', r`$\ce{C6H6 + HNO3 ->[conc. H2SO4, 333 K] C6H5NO2 + H2O}$; $m$-dinitrobenzene with fuming $\ce{HNO3}$ at higher $T$; pale yellow oil of bitter-almond smell`],
  ['reduction in acid', r`$\ce{ArNO2 ->[Sn/HCl] ArNH2}$ (aniline)`],
  ['reduction by medium', r`neutral ($\ce{Zn/NH4Cl}$): $\ce{ArNHOH}$ (phenylhydroxylamine); alkaline: azoxybenzene $\to$ azobenzene $\to$ hydrazobenzene ($\ce{Zn/NaOH}$)`],
  ['acidity', r`nitroalkanes with $\alpha$-H show nitro-aci tautomerism and dissolve in alkali`]])}
${T('Cyanides and isocyanides', ['Item', 'Reaction'], [
  ['alkyl cyanide (nitrile)', r`$\ce{RX + KCN -> RCN + KX}$ ($\ce{KCN}$ is ionic: C attacks); hydrolysis $\ce{RCN ->[H3O+] RCONH2 -> RCOOH}$; reduction to $\ce{RCH2NH2}$; Stephen (to aldehyde); Grignard (to ketone)`],
  ['alkyl isocyanide', r`$\ce{RX + AgCN -> RNC + AgX}$ (covalent $\ce{AgCN}$: N attacks); carbylamine reaction; hydrolysis with dilute acid gives $\ce{RNH2}$ + $\ce{HCOOH}$ (isocyanides are stable to alkali); reduction gives the $N$-methyl amine $\ce{RNHCH3}$`],
  ['difference', r`cyanide: R–C≡N (sweet smell, hydrolysed by acid and alkali); isocyanide: R–N⁺≡C⁻ (offensive smell, not hydrolysed by alkali)`]])}
${grid(2,
  PTS('Remember', [
    r`Stephen reduction of a nitrile ($\ce{SnCl2/HCl}$, then $\ce{H2O}$) gives an <b>aldehyde</b>, not an amine; $\ce{LiAlH4}$ gives the amine.`,
    r`$\ce{KCN}$ gives nitrile, $\ce{AgCN}$ gives isocyanide; $\ce{KNO2}$ gives nitrite, $\ce{AgNO2}$ nitro compound.`,
    r`N-benzylphthalimide has $8$ $\pi$ bonds ($2$ C=O + two benzene rings $\times3$).`]),
  QC(r`$279$ g of aniline is coupled with $1$ equivalent of benzenediazonium chloride at pH 4-5. Mass of the dye ($\ce{C12H11N3}$, $M=197$)?`, r`$279/93=3$ mol aniline, $3$ mol aniline yellow: $3\times197=591$ g.`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex('Hofmann', r`<p>Amine from propanamide by Hofmann bromamide, and its carbon count change.</p>`, r`$\ce{CH3CH2CONH2 + Br2 + 4NaOH -> CH3CH2NH2 + Na2CO3 + 2NaBr + 2H2O}$; ethylamine, one C fewer`),
  ex('Conversion', r`<p>Benzene to aniline to $p$-bromoaniline.</p>`, r`$\ce{C6H6 ->[HNO3/H2SO4] C6H5NO2 ->[Sn/HCl] C6H5NH2 ->[(CH3CO)2O] acetanilide ->[Br2/AcOH] p-BrC6H4NHCOCH3 ->[H3O+] p-BrC6H4NH2}$`))}
${grid(2,
  ex('Gabriel limits', r`<p>Can Gabriel's synthesis make aniline or isopropylamine?</p>`, r`aniline: no (aryl halide does not undergo $S_N2$); isopropylamine: poor ($2^\circ$ halide, E2 competes); best for methylamine, ethylamine and other $1^\circ$ alkyl halides`),
  ex('Product of coupling', r`<p>Product when benzenediazonium chloride is added to a mixture of phenol and aniline in acid, in base?</p>`, r`in <b>acidic</b> medium it couples with aniline ($p$-aminoazobenzene, phenol coupling is slow in acid); in <b>alkaline</b> medium with phenoxide ($p$-hydroxyazobenzene)`))}
${grid(2,
  ex('Hinsberg result', r`<p>An amine gives a sulphonamide that dissolves in KOH. Which class? And with $\ce{HNO2}$ at 273 K, the amine is aliphatic and evolves a gas: product?</p>`, r`$1^\circ$ amine (acidic N$-$H); $\ce{RNH2 + HNO2 -> ROH + N2 + H2O}$ (nitrogen gas)`),
  ex('Basicity ranking', r`<p>Order $\ce{C6H5NH2}$, $p$-$\ce{O2NC6H4NH2}$, $p$-$\ce{CH3C6H4NH2}$, $\ce{C6H5CH2NH2}$.</p>`, r`$\ce{C6H5CH2NH2}\gt p\text{-toluidine}\gt\text{aniline}\gt p\text{-nitroaniline}$`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Aliphatic or aromatic? $1^\circ$, $2^\circ$ or $3^\circ$? Does the question want one carbon fewer (Hofmann), one more (nitrile) or the same (Gabriel, amide reduction)? Which pH for coupling?</p>`)}
<ul class="check">
  <li>Prep: Sn/HCl, Fe/HCl, H$_2$/Pd on $\ce{ArNO2}$; ammonolysis mixes; nitrile and amide reduction ($\ce{LiAlH4}$); Gabriel (pure $1^\circ$ aliphatic); Hofmann $\ce{RCONH2 + Br2 + 4NaOH}$ ($-1$ C).</li>
  <li>Basicity (aq.): $\ce{R2NH}\gt\ce{R3N}\gt\ce{RNH2}\gt\ce{NH3}$ (ethyl), $\ce{Me2NH}\gt\ce{MeNH2}\gt\ce{Me3N}$; aliphatic $\gt\ce{NH3}\gt$ aniline; EDG raises, EWG lowers; amide neutral.</li>
  <li>Tests: carbylamine ($1^\circ$, foul smell), Hinsberg ($1^\circ$ soluble in alkali, $2^\circ$ insoluble, $3^\circ$ none), $\ce{HNO2}$ ($1^\circ$ aliphatic $\ce{N2}$; $2^\circ$ nitrosamine; $1^\circ$ aromatic diazonium); acylation $1^\circ$ and $2^\circ$ only.</li>
  <li>Aniline: tribromo with bromine water; nitration gives meta (anilinium); acetylation protects; no Friedel-Crafts; sulphanilic acid is a zwitterion.</li>
  <li>Diazonium (273-278 K): Sandmeyer (Cu(I)), Gattermann (Cu), KI, $\ce{HBF4}$ (F), $\ce{H3PO2}$ (H), $\ce{H2O}$ warm (OH), coupling (phenol alkaline, aniline weakly acidic, naphthol dye); KCN nitrile vs AgCN isocyanide; Stephen gives an aldehyde.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Amines & Nitrogen Compounds', meta })
