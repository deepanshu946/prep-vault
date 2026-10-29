// JEE Main Chemistry, Alcohols, Phenols, Ethers, Aldehydes, Ketones and Carboxylic acids: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/oxygen-compounds --dpi 70
// Sources: Opus brief chem/oxygen-compounds.md + NCERT XII ch. 11 and 12 (Alcohols, Phenols and Ethers; Aldehydes, Ketones and Carboxylic Acids); structures drawn with tools/notes/molfig.py (mols/oxygen-compounds.json); equations balanced with chemcheck.py.
// Left off (brief marks `verify`): the pH range for H2N-Z condensation is given as "weakly acidic"; the "cells in clocks" and HCHO-excess-Tollens items are not used; Tollens' ratio 2 Ag per RCHO stated for RCHO only.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as M from './figs/chem-oxygen-compounds-mols.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Alcohols, phenols, ethers, aldehydes, ketones and carboxylic acids with every NCERT preparation and reaction drawn as a scheme: oxidation ladders, dehydration, Lucas test, Kolbe and Reimer-Tiemann, Williamson and ether cleavage, nucleophilic addition, aldol, Cannizzaro, haloform, HVZ, esterification, and the tests that tell them apart. Each idea is explained first, then the reactions and the traps.',
  refs: ['NCERT XII · Alcohols, Phenols and Ethers', 'NCERT XII · Aldehydes, Ketones and Carboxylic Acids'],
  scope: 'classification, nomenclature, structure and physical properties · preparation and reactions of alcohols, phenols (acidity, electrophilic substitution, Kolbe, Reimer-Tiemann), ethers (Williamson, cleavage) · aldehydes and ketones (Rosenmund, Stephen, Etard, Gattermann-Koch; addition, condensation, reduction, oxidation tests, aldol, Cannizzaro, haloform) · carboxylic acids (acidity, reactions, HVZ, derivatives) · distinguishing tests.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Structure, properties and acidity')}
${C(r`<ul class="cl">
<li><b>Alcohols</b> $\ce{R-OH}$ (1°, 2°, 3° by the carbon bearing OH); <b>phenols</b> have OH on an aromatic ring; <b>ethers</b> $\ce{R-O-R'}$ (the C$-$O$-$C angle is a little above tetrahedral, about $111.7^\circ$, because the alkyl groups repel; methanol C$-$O$-$H about $108.9^\circ$); <b>aldehydes</b> $\ce{R-CHO}$ and <b>ketones</b> $\ce{R-CO-R'}$ have a planar $sp^2$ carbonyl carbon; <b>carboxylic acids</b> $\ce{R-COOH}$.</li>
<li><b>Boiling point</b> (similar molar mass): carboxylic acid (hydrogen-bonded dimers) $\gt$ alcohol (H bonds) $\gt$ aldehyde/ketone (dipole-dipole) $\gt$ ether $\gt$ alkane. Lower members dissolve in water by H bonding; solubility falls as the chain lengthens. $o$-Nitrophenol and salicylaldehyde (intramolecular H bond) are volatile in steam; the para isomers (intermolecular H bonds) are not.</li>
</ul>`)}
${T('Acidity: values and reasons', ['Compound', '$pK_a$', 'Reason'], [
  [r`$\ce{HCOOH}$`, '3.75', 'no +I group; stronger than any alkyl acid'],
  [r`$\ce{C6H5COOH}$`, '4.20', r`$sp^2$ ring (−I of aryl) stabilises the carboxylate; stronger than acetic acid`],
  [r`$\ce{CH3COOH}$`, '4.76', 'carboxylate: two equivalent resonance forms'],
  [r`phenol`, '10.0', 'phenoxide delocalised into the ring (not equivalent forms): weaker than acids, stronger than alcohols'],
  [r`water`, '15.7', ''],
  [r`ethanol`, 'about 16', r`alkoxide destabilised by +I; acidity $\ce{CH3OH}\gt1^\circ\gt2^\circ\gt3^\circ$`]])}
${T('What changes acidity', ['Factor', 'Rule'], [
  ['carboxylic acids', r`−I/−M groups raise acidity, +I lowers it; the effect falls with distance; more halogens means stronger: $\ce{Cl3CCOOH}\gt\ce{Cl2CHCOOH}\gt\ce{ClCH2COOH}\gt\ce{CH3COOH}$; $\ce{FCH2COOH}\gt\ce{ClCH2COOH}\gt\ce{BrCH2COOH}\gt\ce{ICH2COOH}$; $\ce{HCOOH}\gt\ce{C6H5COOH}\gt\ce{CH3COOH}\gt\ce{CH3CH2COOH}$`],
  ['substituted benzoic acids', r`$p$-nitro $\gt$ $m$-nitro $\gt$ benzoic $\gt$ $p$-methyl $\gt$ $p$-methoxy; ortho effect makes nearly any $o$-substituted benzoic acid stronger`],
  ['substituted phenols', r`picric acid $\gg$ 2,4-dinitrophenol $\gt$ $p$-nitrophenol $\gt$ $o$-nitrophenol (intramolecular H bond) $\gt$ $m$-nitrophenol $\gt$ phenol $\gt$ cresols; the nitro group helps most at o/p by resonance`],
  ['reaction with bases', r`phenol reacts with Na and NaOH, <b>not</b> with $\ce{NaHCO3}$; carboxylic acids (and picric acid) liberate $\ce{CO2}$ from $\ce{NaHCO3}$`]])}
${grid(2,
  box('key', 'Key idea', r`<p>Acidity is the stability of the conjugate base. In carboxylate the charge is shared equally by two oxygens (two equivalent forms); in phenoxide it spreads onto ring carbons (less stable); in alkoxide it stays on one oxygen and is pushed up by alkyl groups. So acid $\gt$ phenol $\gt$ water $\gt$ alcohol.</p>`),
  QC(r`Rank by acidity: ethanol, phenol, $p$-nitrophenol, acetic acid, trichloroacetic acid.`, r`$\ce{Cl3CCOOH}\gt\ce{CH3COOH}\gt p\text{-nitrophenol}\gt\text{phenol}\gt\ce{C2H5OH}$.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Alcohols: preparation and reactions')}
${M.alcPrep_w}
${M.alcRxn_w}
${T('Reactions of alcohols: conditions and facts', ['Reaction', 'Detail'], [
  ['with sodium', r`$\ce{2ROH + 2Na -> 2RONa + H2}$; acidity $1^\circ\gt2^\circ\gt3^\circ$; reaction with Grignard and $\ce{NaH}$ also shows the acidic H`],
  ['esterification', r`$\ce{ROH + R'COOH <=>[H+] R'COOR + H2O}$ (acyl-oxygen cleavage: the ester's $\ce{OR}$ oxygen comes from the alcohol); faster and complete with $\ce{(R'CO)2O}$ or $\ce{R'COCl}$ (pyridine); aspirin is made this way from salicylic acid`],
  ['to alkyl halides', r`$\ce{HX/ZnCl2}$, $\ce{PCl3}$, $\ce{PCl5}$, $\ce{SOCl2}$ (see Haloalkanes)`],
  [r`<b>Lucas test</b> (conc. HCl + anhyd. $\ce{ZnCl2}$)`, r`$3^\circ$ turbid <b>immediately</b>; $2^\circ$ in about $5$ min; $1^\circ$ no turbidity at room temperature (only on heating): the rate follows carbocation stability`],
  ['dehydration', r`$1^\circ$: conc. $\ce{H2SO4}$, $443$ K; $2^\circ$: $85\%$ $\ce{H3PO4}$, $440$ K; $3^\circ$: $20\%$ $\ce{H3PO4}$, $358$ K; ease $3^\circ\gt2^\circ\gt1^\circ$. Mechanism: (1) protonation of OH; (2) loss of $\ce{H2O}$ to give a carbocation (slow); (3) loss of a $\beta$-H$^+$ (Saytzeff alkene; rearrangement possible). At $413$ K with excess alcohol, ethanol gives diethyl ether ($S_N2$ of a second ROH on the protonated alcohol)`],
  ['oxidation', r`$1^\circ\to$ aldehyde ($\ce{PCC}$, anhydrous $\ce{CrO3}$) $\to$ acid ($\ce{KMnO4}$, acidified $\ce{K2Cr2O7}$); $2^\circ\to$ ketone; $3^\circ$ resist (strong conditions break C$-$C)`],
  ['dehydrogenation', r`over Cu at $573$ K: $1^\circ\to$ aldehyde, $2^\circ\to$ ketone, $3^\circ\to$ alkene`]])}
${grid(2,
  PTS('Remember', [
    r`Hydroboration gives the anti-Markovnikov alcohol without rearrangement; acid hydration gives Markovnikov and may rearrange.`,
    r`$\ce{LiAlH4}$ reduces acids and esters; $\ce{NaBH4}$ does not (aldehydes and ketones only).`,
    r`Grignard + HCHO $\to1^\circ$; + other RCHO $\to2^\circ$; + ketone $\to3^\circ$; + ester (2 equivalents) $\to3^\circ$; + $\ce{CO2}\to$ acid.`]),
  box('trap', 'Trap', r`<p>Ethanol (1°) gives no immediate turbidity with Lucas reagent. $\ce{NaBH4}$ does not reduce $\ce{RCOOH}$. Dehydration needs heat and excess acid for the alkene but excess alcohol and lower temperature for the ether.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Phenols')}
${M.phenolPrep_w}
${M.phenolRxnA_w}
${T('Facts about phenol', ['Item', 'Detail'], [
  ['acidity', r`phenoxide is resonance stabilised, so phenol dissolves in NaOH but not $\ce{NaHCO3}$; $-NO_2$ at o/p raises acidity, alkyl groups lower it`],
  ['nitration', r`dilute $\ce{HNO3}$ at $298$ K gives $o$- and $p$-nitrophenol (separated by steam distillation: the ortho isomer is volatile); concentrated gives picric acid (better by sulphonation first, then nitration)`],
  ['halogenation', r`$\ce{Br2}$ water: white precipitate of 2,4,6-tribromophenol (no Lewis acid needed, OH strongly activates); $\ce{Br2}$ in $\ce{CS2}$ or $\ce{CHCl3}$ at low $T$: mono-bromophenols (para major)`],
  ['sulphonation', r`conc. $\ce{H2SO4}$: $o$-hydroxybenzenesulphonic acid at room $T$ (kinetic), $p$- at $373$ K (thermodynamic)`],
  ['Kolbe reaction', r`sodium phenoxide + $\ce{CO2}$ (4 to 7 atm, about 400 K), then $\ce{H+}$: salicylic acid; the electrophile is $\ce{CO2}$`],
  ['Reimer-Tiemann', r`$\ce{CHCl3}$ + aq. NaOH (about $340$ K) then $\ce{H+}$: salicylaldehyde; electrophile dichlorocarbene $:\ce{CCl2}$ (with $\ce{CCl4}$ the product is salicylic acid)`],
  ['other', r`$\ce{Zn}$ dust, heat: benzene; oxidation to $p$-benzoquinone; neutral $\ce{FeCl3}$: violet colour (also enols)`]])}
${grid(2,
  box('why', 'Why it works', r`<p>The lone pair of O delocalises into the ring ($+M$), so OH is a strong ortho/para activator (bromine water goes to the tri-bromide at once) and the C$-$O bond has partial double-bond character (phenol does not give aryl halides with HX). Intramolecular H bonding in the ortho isomers lowers their boiling point and acidity.</p>`),
  QC(r`How can $o$- and $p$-nitrophenol be separated, and which is more acidic?`, r`Steam distillation: $o$-nitrophenol (intramolecular H bond) distils over. $p$-Nitrophenol is the stronger acid.`))}
${M.phenolRxnB_w}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Ethers')}
${M.ether_w}
${grid(2,
  PTS('Williamson synthesis and its limits', [
    r`$\ce{R-X + R'O^-Na^+ -> R-O-R' + NaX}$ ($S_N2$). Use the <b>primary</b> (or methyl) halide with the bulkier alkoxide: a $3^\circ$ halide gives an alkene by E2.`,
    r`Aryl ethers: phenoxide + alkyl halide, never aryl halide + alkoxide ($\ce{ArX}$ does not do $S_N2$).`,
    r`Other routes: dehydration of alcohols with excess alcohol at $413$ K (symmetrical ethers only).`]),
  PTS('Cleavage and substitution', [
    r`$\ce{R-O-R' + HI -> ROH + R'I}$ (HI $\gt$ HBr $\gt$ HCl). Methyl with $1^\circ$/$2^\circ$ alkyl: $\ce{I-}$ attacks the smaller group ($S_N2$): $\ce{CH3I}$ + the other alcohol. A $3^\circ$ group: $S_N1$, the tertiary iodide.`,
    r`<b>Alkyl aryl ethers</b> always give <b>phenol</b> + alkyl halide (the $\ce{Ar-O}$ bond is stronger).`,
    r`Anisole: $\ce{-OCH3}$ is an o/p activator: bromination (in ethanoic acid, no catalyst) gives mainly $p$-bromoanisole; Friedel-Crafts and nitration go o/p.`]))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Aldehydes and ketones: preparation')}
${M.carbPrep_w}
${T('Preparation: summary of named methods', ['Name', 'Reaction'], [
  ['Rosenmund', r`$\ce{RCOCl + H2 ->[Pd/BaSO4] RCHO + HCl}$ ($\ce{BaSO4}$ poisons the catalyst so reduction stops at the aldehyde)`],
  ['Stephen', r`$\ce{RCN + SnCl2 + HCl -> RCH=NH.HCl ->[H3O+] RCHO}$`],
  ['DIBAL-H', r`nitrile or ester, then $\ce{H2O}$: aldehyde`],
  ['Etard', r`toluene + $\ce{CrO2Cl2}$ in $\ce{CS2}$, then $\ce{H3O+}$: benzaldehyde (chromium complex); with $\ce{CrO3}$/acetic anhydride the benzylidene diacetate hydrolyses to benzaldehyde`],
  ['Gattermann-Koch', r`benzene + CO + HCl, anhyd. $\ce{AlCl3}$/CuCl: benzaldehyde (formyl chloride, $\ce{HCOCl}$)`],
  ['ketones', r`Friedel-Crafts acylation; $\ce{2RCOCl + R'2Cd -> 2RCOR' + CdCl2}$; nitrile + Grignard then $\ce{H3O+}$; oxidation or dehydrogenation of $2^\circ$ alcohols; hydration of alkynes (Markovnikov)`],
  ['aldehydes (others)', r`oxidation or dehydrogenation of $1^\circ$ alcohols (PCC, $\ce{Cu}$, $573$ K); ozonolysis of alkenes; hydration of ethyne (ethanal)`]])}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Aldehydes and ketones: reactions')}
${C(r`<p>The carbonyl carbon is $sp^2$, planar and $\delta+$, so the characteristic reaction is <b>nucleophilic addition</b>: the nucleophile attacks from either face, the oxygen takes the electrons (tetrahedral alkoxide), then protonation. If a new chiral centre forms the product is racemic. <b>Reactivity</b>: $\ce{HCHO}\gt\ce{CH3CHO}\gt$ other RCHO $\gt\ce{CH3COCH3}\gt$ other ketones (sterics plus $+I$ of two alkyl groups); aromatic carbonyls are less reactive than aliphatic (resonance with the ring); electron-withdrawing groups raise reactivity ($p$-nitrobenzaldehyde $\gt$ benzaldehyde $\gt$ $p$-tolualdehyde).</p>`)}
${M.carbAdd1_w}
${M.carbAdd2_w}
${T('Addition and condensation products', ['Reagent', 'Product', 'Notes'], [
  [r`$\ce{HCN}$ (with base)`, r`cyanohydrin $\ce{R2C(OH)CN}$`, 'extends the chain by one carbon; hydrolysis gives a hydroxy acid'],
  [r`$\ce{NaHSO3}$`, 'crystalline bisulphite adduct', 'aldehydes and methyl ketones; used to separate and purify, regenerated by acid or base'],
  [r`$\ce{ROH}$ / dry $\ce{HCl}$`, 'hemiacetal then acetal', 'ketone + ethylene glycol: cyclic ketal (protecting group)'],
  [r`$\ce{H2N-Z}$ in weak acid`, r`$\ce{R2C=N-Z}$`, r`$\ce{NH2OH}$ oxime; $\ce{NH2NH2}$ hydrazone; $\ce{C6H5NHNH2}$ phenylhydrazone; 2,4-DNP orange precipitate (test for C=O); semicarbazide: semicarbazone $\ce{R2C=N-NH-CO-NH2}$`],
  ['Grignard reagent', 'alcohol', r`HCHO $1^\circ$, RCHO $2^\circ$, ketone $3^\circ$`]])}
${T('Reductions and oxidation tests', ['Reaction', 'Detail'], [
  ['to alcohols', r`$\ce{NaBH4}$, $\ce{LiAlH4}$, $\ce{H2/Ni}$`],
  ['Clemmensen', r`$\ce{C=O -> CH2}$ with Zn-Hg and conc. HCl (acid-stable substrates)`],
  ['Wolff-Kishner', r`$\ce{C=O -> CH2}$ with $\ce{NH2NH2}$ then KOH in ethylene glycol, heat ($\ce{N2}$ lost; base-stable substrates)`],
  ['Tollens\' reagent', r`$\ce{RCHO + 2[Ag(NH3)2]+ + 3OH- -> RCOO- + 2Ag + 2H2O + 4NH3}$: silver mirror (aldehydes, also $\ce{HCOOH}$); ketones negative`],
  ['Fehling\'s, Benedict\'s', r`$\ce{RCHO + 2Cu^{2+} + 5OH- -> RCOO- + Cu2O + 3H2O}$: red-brown precipitate; <b>aromatic aldehydes negative</b>, ketones negative (except $\alpha$-hydroxy ketones such as fructose)`],
  ['Schiff\'s reagent', 'magenta colour restored (pink) by aldehydes'],
  ['strong oxidants', r`ketones with hot $\ce{HNO3}$ or $\ce{KMnO4/H2SO4}$ cleave next to C=O to a mixture of acids; benzaldehyde is a meta director`]])}
${grid(2,
  box('trap', 'Trap', r`<p>The semicarbazone forms through the $\ce{NH2}$ that is attached to $\ce{NH}$, not the amide $\ce{NH2}$. Benzaldehyde: Tollens' positive, Fehling's negative. $\ce{KOI}$ (hypoiodite) is an <b>oxidising</b> agent. Formaldehyde with excess Tollens' can give more than $2$ Ag: use the $2:1$ ratio for RCHO only.</p>`),
  QC(r`Which of ethanal, propanal, benzaldehyde, propanone give (a) Tollens', (b) Fehling's, (c) iodoform?`, r`(a) first three; (b) ethanal and propanal; (c) ethanal and propanone (CH$_3$CO$-$ group).`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'α-Hydrogen chemistry: aldol, Cannizzaro, haloform')}
${M.alpha_w}
${T('α-Hydrogen reactions', ['Reaction', 'Requirement and facts'], [
  ['acidity of α-H', r`enolate resonance stabilises the carbanion; $pK_a$ about $19$ to $20$ for simple ketones`],
  ['<b>aldol condensation</b>', r`aldehyde or ketone with $\alpha$-H + dilute NaOH: $\ce{2CH3CHO -> CH3CH(OH)CH2CHO}$ (3-hydroxybutanal, aldol); heating dehydrates to but-2-enal; acetone gives 4-hydroxy-4-methylpentan-2-one, then 4-methylpent-3-en-2-one. Cross-aldol of two enolisable carbonyls gives $4$ products`],
  ['Claisen-Schmidt', r`$\ce{C6H5CHO}$ (no $\alpha$-H) + $\ce{CH3CHO}$: cinnamaldehyde; + acetophenone: chalcone (benzalacetophenone)`],
  ['<b>Cannizzaro</b>', r`aldehydes with <b>no</b> $\alpha$-H ($\ce{HCHO}$, $\ce{C6H5CHO}$, $\ce{(CH3)3CCHO}$) + <b>concentrated</b> NaOH: half oxidised to carboxylate, half reduced to alcohol ($\ce{2HCHO + NaOH -> CH3OH + HCOONa}$; $\ce{2C6H5CHO + KOH -> C6H5CH2OH + C6H5COOK}$); crossed Cannizzaro with HCHO: HCHO is oxidised, the other aldehyde reduced`],
  ['<b>haloform</b>', r`$\ce{CH3CO-}$ (methyl ketones, ethanal) and $\ce{CH3CH(OH)-}$ (ethanol, propan-2-ol, butan-2-ol) with $\ce{X2/NaOH}$: $\ce{RCOCH3 + 3I2 + 4NaOH -> CHI3 + RCOONa + 3NaI + 3H2O}$; iodoform is a yellow solid with a characteristic smell (M $=394$). Methanol, propanal, pentan-3-one, benzophenone, propan-1-ol: negative`]])}
${grid(2,
  box('key', 'Key idea', r`<p>With $\alpha$-H and <b>dilute</b> base, aldehydes and ketones undergo aldol (C$-$C bond formation). Without $\alpha$-H and with <b>concentrated</b> base they undergo Cannizzaro (disproportionation by hydride transfer). Look for the methyl-carbonyl or methyl-carbinol group for iodoform.</p>`),
  QC(r`Products of cross-Cannizzaro of $\ce{HCHO}$ with $\ce{C6H5CHO}$ and conc. NaOH.`, r`$\ce{HCOONa}$ (HCHO oxidised) and $\ce{C6H5CH2OH}$ (benzaldehyde reduced).`))}`

// ------------------------------------------------------------ 8
const s8 = r`${h3(8, 'Carboxylic acids and their derivatives')}
${M.acidPrep_w}
${M.acidRxn_w}
${T('Reactions of carboxylic acids', ['Reaction', 'Detail'], [
  [r`with $\ce{NaHCO3}$`, r`$\ce{RCOOH + NaHCO3 -> RCOONa + H2O + CO2}$: brisk effervescence (test; phenols do not)`],
  ['acid chloride', r`$\ce{RCOOH + PCl5 -> RCOCl + POCl3 + HCl}$; $\ce{3RCOOH + PCl3 -> 3RCOCl + H3PO3}$; $\ce{RCOOH + SOCl2 -> RCOCl + SO2 + HCl}$`],
  ['anhydride', r`heat with $\ce{P2O5}$ or $\ce{H2SO4}$ (two molecules, loss of water)`],
  ['amide', r`$\ce{RCOOH + NH3 <=> RCOO-NH4+ ->[heat] RCONH2 + H2O}$`],
  ['ester', r`Fischer: $\ce{RCOOH + R'OH <=>[H+] RCOOR' + H2O}$, $K_c\approx4$ for acetic acid with ethanol (use excess alcohol or remove water)`],
  ['reduction', r`$\ce{LiAlH4}$ or $\ce{B2H6}$ gives the $1^\circ$ alcohol ($\ce{NaBH4}$ does not)`],
  ['decarboxylation', r`$\ce{RCOONa + NaOH ->[CaO, heat] RH + Na2CO3}$; Kolbe electrolysis gives R$-$R`],
  ['<b>HVZ</b> (Hell-Volhard-Zelinsky)', r`$\ce{RCH2COOH ->[1. X2/red P  2. H2O] RCHXCOOH}$ ($\alpha$-halogenation)`],
  ['aromatic ring', r`$\ce{-COOH}$ is a meta director and deactivating; benzoic acid does not undergo Friedel-Crafts`],
  ['formic acid', r`also has a $\ce{-CHO}$ group: reduces Tollens' and Fehling's reagents`]])}
${T('Reactivity of acid derivatives and distinguishing tests', ['Order or test', 'Result'], [
  ['nucleophilic acyl substitution', r`$\ce{RCOCl}\gt\ce{(RCO)2O}\gt\ce{RCOOR'}\gt\ce{RCONH2}$ (better leaving group $=$ more reactive)`],
  ['alcohols 1°/2°/3°', 'Lucas test: 3° immediate, 2° in 5 min, 1° none at room T'],
  ['phenol vs alcohol', r`neutral $\ce{FeCl3}$ violet; $\ce{Br2}$ water white precipitate; dissolves in NaOH`],
  ['phenol vs carboxylic acid', r`$\ce{NaHCO3}$: only the acid gives $\ce{CO2}$`],
  ['aldehyde vs ketone', r`Tollens\' silver mirror, Fehling\'s red Cu$_2$O (aliphatic aldehydes), Schiff\'s pink`],
  ['any carbonyl', '2,4-DNP: yellow-orange-red precipitate'],
  [r`methyl ketone, $\ce{CH3CH(OH)-}$, ethanol`, 'iodoform: yellow precipitate'],
  ['benzaldehyde vs ethanal', 'Fehling\'s and iodoform positive only for ethanal'],
  ['formic vs acetic acid', 'Tollens\': only formic acid']])}
${grid(2,
  box('trap', 'Trap', r`<p>Fischer esterification: the alkoxy oxygen of the ester comes from the <b>alcohol</b>, the water's oxygen from the acid. $\ce{LiAlH4}$ on an $\alpha,\beta$-unsaturated ester ($\ce{CH3CH=CHCO2CH3}$) usually reduces only the ester: $\ce{CH3CH=CHCH2OH}$ + $\ce{CH3OH}$. Aldehydes are oxidised easily (reducing agents); ketones are not.</p>`),
  QC(r`Order the acidity: $\ce{HCOOH}$, $\ce{CH3COOH}$, $\ce{C6H5COOH}$, $\ce{CH3CH2COOH}$, $\ce{ClCH2COOH}$.`, r`$\ce{ClCH2COOH}\gt\ce{HCOOH}\gt\ce{C6H5COOH}\gt\ce{CH3COOH}\gt\ce{CH3CH2COOH}$.`))}`

// ------------------------------------------------------------ 9
const s9 = r`${h3(9, 'Worked examples')}
${grid(2,
  ex('Grignard gas volume', r`<p>$1$ g of an alcohol (active H, one OH) liberates $0.7$ L of $\ce{CH4}$ at STP with $\ce{CH3MgI}$. Its molar mass?</p>`, r`$0.7$ L $=0.03125$ mol $\ce{CH4}=$ mol of OH; $M=\dfrac{1}{0.03125}=32$: methanol (check: $\ce{CH3OH}$ $=32$)`),
  ex('Iodoform stoichiometry', r`<p>Mass of iodoform from $1.16$ g of propanone ($M=58$)?</p>`, r`$\dfrac{1.16}{58}=0.02$ mol $\to0.02$ mol $\ce{CHI3}$ ($M=394$) $=7.88$ g`))}
${grid(2,
  ex('Tollens\' silver', r`<p>Mass of silver from $0.44$ g ethanal ($M=44$) with Tollens' reagent?</p>`, r`$0.01$ mol $\ce{CH3CHO}\to2\times0.01=0.02$ mol Ag $=2.16$ g`),
  ex('Road map', r`<p>A ($\ce{C3H6O}$) gives a 2,4-DNP precipitate and no silver mirror; with $\ce{I2/NaOH}$ it gives a yellow solid. Identify A, and its reaction with $\ce{CH3MgBr}$.</p>`, r`A is propanone (ketone, methyl ketone); with $\ce{CH3MgBr}$ then $\ce{H3O+}$: tert-butanol`))}
${grid(2,
  ex('Ether cleavage', r`<p>Products of heating $\ce{C2H5OCH3}$ with HI, and of $\ce{C6H5OC2H5}$ with HI.</p>`, r`$\ce{CH3I}$ + $\ce{C2H5OH}$ ($\ce{I-}$ attacks the smaller methyl); phenol + $\ce{C2H5I}$ (aryl-O bond not cleaved)`),
  ex('Cannizzaro or aldol', r`<p>Which of $\ce{HCHO}$, $\ce{C6H5CHO}$, $\ce{CH3CHO}$, $\ce{(CH3)2CHCHO}$ undergo Cannizzaro?</p>`, r`those with no $\alpha$-H: $\ce{HCHO}$ and $\ce{C6H5CHO}$; the others (with $\alpha$-H) undergo aldol`))}
${grid(2,
  ex('Percent oxygen', r`<p>%O in phenol ($\ce{C6H6O}$, $94$) and in $o$-nitrophenol ($\ce{C6H5NO3}$, $139$)?</p>`, r`$\dfrac{16}{94}=17.0\%$; $\dfrac{48}{139}=34.5\%$`),
  ex('Conversion', r`<p>Propene to propan-1-ol and to propan-2-ol; ethanal to 2-hydroxypropanoic acid.</p>`, r`1° via $\ce{B2H6}$ then $\ce{H2O2/OH-}$; 2° via $\ce{H2O/H+}$; ethanal $\ce{->[HCN]}$ cyanohydrin $\ce{->[H3O+]}$ lactic acid`))}
${grid(2,
  ex('Kolbe then aspirin', r`<p>Phenol to aspirin.</p>`, r`$\ce{C6H5OH ->[NaOH] C6H5ONa ->[CO2, 400 K][H+] salicylic acid ->[(CH3CO)2O] aspirin}$`),
  ex('Reagent for a step', r`<p>$\ce{C6H5COCl}\to\ce{C6H5CHO}$ and $\ce{C6H5CN}\to\ce{C6H5CHO}$.</p>`, r`Rosenmund ($\ce{H2}$, $\ce{Pd/BaSO4}$); Stephen ($\ce{SnCl2/HCl}$, then $\ce{H3O+}$) or DIBAL-H`))}

${h3(10, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Which functional group, and is there an $\alpha$-H? Mild or strong oxidant? Acid or base catalyst? For tests: which reagent is positive only for the aldehyde, the methyl ketone, the acid or the phenol?</p>`)}
<ul class="check">
  <li>Alcohol prep: hydration (Markovnikov), hydroboration (anti), $\ce{NaBH4}$/$\ce{LiAlH4}$, Grignard ($1^\circ$ HCHO, $2^\circ$ RCHO, $3^\circ$ ketone); reactions: Na, esterification, dehydration ($443$ K alkene, $413$ K ether), oxidation ladder, Lucas ($3^\circ$ fast).</li>
  <li>Phenol: Dow, cumene, diazonium; acidity (not with $\ce{NaHCO3}$); $\ce{Br2}$ water tribromide; nitration o/p, picric; Kolbe (salicylic acid, aspirin); Reimer-Tiemann (salicylaldehyde, $:\ce{CCl2}$); Zn gives benzene; $\ce{FeCl3}$ violet.</li>
  <li>Ethers: Williamson ($1^\circ$ halide + bulky alkoxide), HI cleavage (smaller group, $3^\circ$ by $S_N1$, aryl alkyl gives phenol), anisole o/p.</li>
  <li>Carbonyl prep: Rosenmund, Stephen, DIBAL-H, Etard, Gattermann-Koch, FC acylation, $\ce{R2Cd}$; addition: HCN, $\ce{NaHSO3}$, acetal, $\ce{H2N-Z}$ (2,4-DNP, semicarbazide), Grignard; Clemmensen (acid), Wolff-Kishner (base); Tollens', Fehling's, Schiff's.</li>
  <li>Aldol (dilute, $\alpha$-H), Cannizzaro (conc., no $\alpha$-H), Claisen-Schmidt, haloform (CH$_3$CO$-$ and CH$_3$CH(OH)$-$); acids: HVZ, $\ce{SOCl2}$, esterification, $\ce{NaHCO3}$ test, $\ce{LiAlH4}$; acidity: $\ce{HCOOH}\gt\ce{C6H5COOH}\gt\ce{CH3COOH}$; reactivity $\ce{RCOCl}\gt\ce{(RCO)2O}\gt\ce{ester}\gt\ce{amide}$.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}${s9}`, { title: 'Alcohols, Phenols, Aldehydes, Ketones & Acids', meta })
