// JEE Main Chemistry, General Organic Chemistry: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/goc --dpi 70
// Sources: Opus brief chem/goc.md + NCERT XI Organic Chemistry (Some Basic Principles and Techniques); structures drawn with tools/notes/molfig.py (mols/goc.json); counts recomputed in Python.
// Left off (brief marks `verify`): the full protic-solvent nucleophilicity ladder beyond RS- > I- > Br- > Cl- > F-; the propanoic vs butanoic acid order is shown as the textbook +I order with a note; the 2-chlorobutane + Cl2 optical-isomer count is not used.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as M from './figs/chem-goc-mols.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The toolkit for all of organic chemistry: how compounds are named, every kind of isomerism and how to count isomers, electronic effects (inductive, resonance, hyperconjugation), reactive intermediates, aromaticity, the orders of acidity and basicity, and the types of organic reaction. Each idea is explained first, then the tables, counting rules and traps.',
  refs: ['NCERT XI · Organic Chemistry: Some Basic Principles and Techniques'],
  scope: 'IUPAC nomenclature and functional-group priority · structural, geometrical and optical isomerism and counting · inductive, resonance, electromeric effects and hyperconjugation · carbocations, free radicals, carbanions, carbenes · nucleophiles and electrophiles · aromaticity · acidity and basicity orders · types of organic reaction.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Nomenclature and degree of unsaturation')}
${C(r`<ul class="cl">
<li>An IUPAC name has a <b>parent chain</b> (longest chain containing the principal functional group), a <b>suffix</b> for that group and <b>prefixes</b> for substituents. Number the chain to give the principal group the lowest locant, then the multiple bonds, then the substituents (lowest set), and write prefixes <b>alphabetically</b> (di, tri, sec, tert are ignored; iso and neo count).</li>
<li>Only the highest-priority group becomes the suffix; the others are prefixes. Priority: carboxylic acid $\gt$ sulphonic acid $\gt$ anhydride $\gt$ ester $\gt$ acid halide $\gt$ amide $\gt$ nitrile $\gt$ aldehyde $\gt$ ketone $\gt$ alcohol $\gt$ amine $\gt$ alkene, alkyne (together named -en-yne). Always prefixes: halo, nitro, alkoxy, alkyl.</li>
</ul>`)}
${T('Common names and groups to know', ['Group or compound', 'Name', 'Group or compound', 'Name'], [
  [r`$\ce{C6H5-}$`, 'phenyl', r`$\ce{C6H5CH2-}$`, 'benzyl'],
  [r`$\ce{CH2=CH-}$`, 'vinyl (ethenyl)', r`$\ce{CH2=CH-CH2-}$`, 'allyl (prop-2-en-1-yl)'],
  [r`$\ce{(CH3)2CH-}$`, 'isopropyl', r`$\ce{(CH3)3C-}$, $\ce{(CH3)3CCH2-}$`, 'tert-butyl, neopentyl'],
  ['benzene-1,2-diol / 1,3- / 1,4-', 'catechol / resorcinol / hydroquinone', r`methoxybenzene, aminobenzene`, r`anisole, aniline (the same compound as phenylamine)`],
  ['methylbenzene, hydroxybenzene', 'toluene, phenol', r`$\ce{HCHO}$, $\ce{CH3CHO}$, $\ce{CH3COCH3}$`, 'formaldehyde, acetaldehyde, acetone'],
  [r`$\ce{HCOOH}$, $\ce{CH3COOH}$`, 'formic, acetic acid', r`$\ce{CH3Cl}$, $\ce{CHCl3}$, $\ce{CCl4}$`, 'methyl chloride, chloroform, carbon tetrachloride']])}
${grid(2,
  F('Degree of unsaturation', r`$\text{DBE}=C-\dfrac{H+X}{2}+\dfrac N2+1$`, r`each ring or $\pi$ bond counts $1$; O and S are ignored; a benzene ring is $4$ ($\ce{C6H6}$: $6-3+1=4$); $\ce{C8H8}$: $5$`),
  F('Specific rotation', r`$[\alpha]=\dfrac{\alpha_{obs}}{l\,c}$`, r`$l$ in dm, $c$ in g mL$^{-1}$; enantiomeric excess $=\dfrac{[\alpha]_{mix}}{[\alpha]_{pure}}\times100\%$`))}
${T('Structural isomer counts to memorise', ['Formula', 'Count'], [
  [r`$\ce{C4H10}$, $\ce{C5H12}$, $\ce{C6H14}$, $\ce{C7H16}$ (alkanes)`, '2, 3, 5, 9'],
  [r`$\ce{C4H8}$`, r`alkenes $4$ (but-1-ene, cis- and trans-but-2-ene, 2-methylpropene); with two cyclic isomers $6$`],
  [r`$\ce{C4H9Cl}$`, r`$4$ structural ($5$ counting the enantiomers of 2-chlorobutane)`],
  [r`$\ce{C4H10O}$`, r`$4$ alcohols $+$ $3$ ethers $=7$`],
  [r`$\ce{C5H10O}$ carbonyls`, r`$4$ aldehydes $+$ $3$ ketones $=7$`],
  [r`$\ce{C3H9N}$`, r`$4$ amines ($1^\circ$ two, $2^\circ$ one, $3^\circ$ one)`],
  [r`$\ce{C7H8O}$ aromatic`, r`$5$ ($o$-, $m$-, $p$-cresol, benzyl alcohol, anisole)`],
  [r`monochloro products of 2-methylbutane`, r`$4$ structural isomers (more counting stereoisomers)`]])}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Isomerism')}
${T('Types of structural isomerism', ['Type', 'Meaning', 'Example'], [
  ['chain', 'different carbon skeleton', r`butane and 2-methylpropane`],
  ['position', 'same skeleton, group in a different place', r`propan-1-ol and propan-2-ol`],
  ['functional group', 'different functional groups', r`ethanol and methoxymethane; propanal and propanone`],
  ['metamerism', 'different alkyl groups on the same polyvalent atom', r`$\ce{CH3OC3H7}$ and $\ce{C2H5OC2H5}$`],
  ['tautomerism', r`rapid equilibrium, shifting of H (needs an $\alpha$-H next to C=O)`, r`keto-enol: propanone $\rightleftharpoons$ prop-1-en-2-ol; no tautomerism in benzaldehyde, $\ce{HCHO}$`],
  ['ring-chain', 'ring and open-chain form', r`$\ce{C3H6}$: propene and cyclopropane`]])}
${M.stereo_w}
${VS({ title: 'Geometrical (cis-trans, E-Z)', items: [
      r`Needs restricted rotation (C=C, ring) and two <b>different</b> groups on each carbon of the double bond; a terminal $\ce{=CH2}$ has none.`,
      r`<b>CIP</b>: rank the two groups on each carbon by atomic number (then the next atoms); higher-priority groups on the same side is <b>Z</b>, opposite is <b>E</b>.`,
      r`Counts: $n$ unlike C=C: $2^n$; symmetric polyene: $n$ even $2^{n-1}+2^{n/2-1}$, $n$ odd $2^{n-1}+2^{(n-1)/2}$ (hexa-2,4-diene: $3$).`] },
    { title: 'Optical (chirality)', items: [
      r`A carbon with <b>four different groups</b> is a chiral centre; the molecule is optically active if it has no plane or centre of symmetry. Enantiomers: mirror images; diastereomers: stereoisomers that are not mirror images (different physical properties).`,
      r`$n$ different chiral centres: $2^n$ stereoisomers. Symmetric molecule, $n$ even: active $2^{n-1}$, meso $2^{n/2-1}$ (tartaric acid: $2$ + $1$ meso $=3$). $n$ odd: active $2^{n-1}-2^{(n-1)/2}$, meso $2^{(n-1)/2}$.`,
      r`<b>R/S</b>: lowest-priority group away from the viewer; priorities $1\to2\to3$ clockwise is R. A racemic mixture ($d/l$, $50:50$) is inactive by external compensation, a meso compound by internal.`] })}
${grid(2,
  box('key', 'Key idea', r`<p>Count stereoisomers in this order: (1) find the stereocentres and stereogenic double bonds; (2) look for symmetry (meso); (3) apply $2^n$ and subtract duplicates. Optical activity needs chirality, not just a chiral centre: a meso compound has chiral centres and is inactive.</p>`),
  QC(r`Total stereoisomers of $\ce{CH3CH(OH)CH(OH)CH3}$ and of $\ce{CH3CH(OH)CH(OH)CH2CH3}$?`, r`First is symmetric, $n=2$: $2$ active + $1$ meso $=3$. Second is unsymmetrical: $2^2=4$.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Electronic effects')}
${C(r`<ul class="cl">
<li><b>Inductive effect</b> ($I$): permanent polarisation of a $\sigma$ bond by the electronegativity of an atom or group; it falls off sharply and is felt for about three carbons. $-I$ groups withdraw electrons; $+I$ groups push. A carbon is more electronegative the more $s$ character: $sp\gt sp^2\gt sp^3$.</li>
<li><b>Resonance (mesomeric) effect</b> ($M$): delocalisation of $\pi$ electrons or lone pairs through a conjugated system. $+M$ groups donate a lone pair into the $\pi$ system; $-M$ groups pull $\pi$ density. The real molecule is a <b>hybrid</b>, lower in energy than any contributor; the contributors are not in equilibrium.</li>
<li><b>Hyperconjugation</b>: delocalisation of the $\sigma$ electrons of a C$-$H bond on an $\alpha$-carbon into an adjacent empty $p$ orbital or $\pi$ bond ("no-bond resonance"): the number of hyperconjugative structures equals the number of $\alpha$-hydrogens. It stabilises alkenes, carbocations and radicals.</li>
<li><b>Electromeric effect</b>: temporary, appears only in the presence of an attacking reagent, on a multiple bond ($+E$ towards the electrophile, $-E$ away).</li>
</ul>`)}
${M.resonance_w}
${T('Effects of common groups', ['Effect', 'Groups (strongest first where an order is known)'], [
  [r`$-I$`, r`$\ce{-NR3+}\gt\ce{-NO2}\gt\ce{-CN}\gt\ce{-SO3H}\gt\ce{-CHO}\gt\ce{-COR}\gt\ce{-COOH}\gt\ce{-F}\gt\ce{-Cl}\gt\ce{-Br}\gt\ce{-I}\gt\ce{-OH}\gt\ce{-OR}\gt\ce{-NH2}\gt\ce{-C6H5}\gt\ce{-H}$`],
  [r`$+I$`, r`$\ce{-O-}\gt\ce{-COO-}\gt\ce{-C(CH3)3}\gt\ce{-CH(CH3)2}\gt\ce{-CH2CH3}\gt\ce{-CH3}\gt\ce{-H}$ (and D $\gt$ H)`],
  [r`$+M$`, r`$\ce{-O-}\gt\ce{-NR2}\approx\ce{-NH2}\gt\ce{-OH}\gt\ce{-OR}\gt\ce{-NHCOR}\gt\ce{-X}$ (halogens: weak $+M$)`],
  [r`$-M$`, r`$\ce{-NO2}$, $\ce{-CN}$, $\ce{-CHO}$, $\ce{-COR}$, $\ce{-COOH}$, $\ce{-COOR}$, $\ce{-CONH2}$, $\ce{-SO3H}$`]])}
${grid(2,
  PTS('Resonance rules (stability of contributors)', [
    r`More covalent bonds and complete octets are better; less charge separation is better; negative charge on the more electronegative atom, positive on the less.`,
    r`Equivalent contributors (carboxylate, benzene) give a large stabilisation. The hybrid has bond orders between those of the contributors.`]),
  box('trap', 'Trap', r`<p>Halogens: $-I$ outweighs $+M$, so they <b>deactivate</b> the ring but direct <b>ortho/para</b>. $\ce{-OCH3}$ is $-I$ but $+M$: at the meta position only $-I$ acts, so $m$-methoxybenzoic acid is stronger than benzoic acid, $p$-methoxy weaker. Aminobenzene and aniline are the same compound.</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Reactive intermediates and types of reaction')}
${T('Reactive intermediates', ['Intermediate', 'Shape', 'Stability order', 'Notes'], [
  ['carbocation', r`$sp^2$, planar, empty $p$`, r`$(\ce{C6H5})_3\ce{C+}\gt(\ce{C6H5})_2\ce{CH+}\gt\text{benzyl}\approx\text{allyl}\approx3^\circ\gt2^\circ\gt1^\circ\gt\ce{CH3+}$; $\ce{CH3OCH2+}$ stabilised by $+M$ of O; vinyl and phenyl cations very unstable`, r`forms by heterolysis; $1,2$-hydride or methyl shifts give a more stable cation`],
  ['free radical', r`$sp^2$, nearly planar`, r`benzyl $\approx$ allyl $\gt3^\circ\gt2^\circ\gt1^\circ\gt\ce{CH3.}\gt$ vinyl`, 'forms by homolysis (heat, light, peroxide)'],
  ['carbanion', r`$sp^3$ pyramidal`, r`$\ce{CH3-}\gt1^\circ\gt2^\circ\gt3^\circ$ (reverse of carbocation); more stable with $s$ character and $-I/-M$: $\ce{HC#C-}\gt\ce{CH2=CH-}\gt\ce{CH3CH2-}$`, 'forms by deprotonation'],
  ['carbene (:CR₂)', r`singlet $sp^2$ or triplet`, 'electrophilic, neutral divalent C', r`$\ce{CHCl3 + KOH}\to$ :CCl$_2$ (Reimer-Tiemann, carbylamine)`]])}
${T('Reaction types and the usual examples', ['Type', 'Examples'], [
  ['nucleophilic substitution', r`$S_N1$, $S_N2$: hydrolysis of R$-$X, Williamson ether synthesis`],
  ['electrophilic substitution', r`nitration, halogenation, sulphonation, Friedel-Crafts of benzene`],
  ['electrophilic addition', r`$\ce{HX}$, $\ce{Br2}$, $\ce{H2O/H+}$ to alkenes and alkynes`],
  ['free-radical substitution', r`halogenation of alkanes ($\ce{Cl2}/h\nu$), allylic bromination (NBS)`],
  ['nucleophilic addition', r`$\ce{HCN}$, Grignard, $\ce{NaHSO3}$, $\ce{NH2Z}$ to C=O`],
  ['elimination', r`alc. KOH on R$-$X; acid dehydration of alcohols`],
  ['rearrangement', r`pinacol-pinacolone, Hofmann bromamide, carbocation shifts, Beckmann`]])}
${grid(2,
  PTS('Electrophiles and nucleophiles', [
    r`<b>Electrophiles</b> (electron-pair acceptors): $\ce{H+}$, $\ce{NO2+}$, $\ce{Br+}$ (from $\ce{Br2/FeBr3}$), $\ce{R+}$, $\ce{RCO+}$, $\ce{SO3}$, $\ce{BF3}$, $\ce{AlCl3}$, carbonyl carbon.`,
    r`<b>Nucleophiles</b> (donors): $\ce{OH-}$, $\ce{RO-}$, $\ce{CN-}$, $\ce{X-}$, $\ce{RS-}$, $\ce{H2O}$, $\ce{ROH}$, $\ce{NH3}$, amines, C=C (weak).`,
    r`Same attacking atom: nucleophilicity follows basicity, $\ce{RO-}\gt\ce{HO-}\gt\ce{RCOO-}\gt\ce{ROH}$. Protic solvents: $\ce{I-}\gt\ce{Br-}\gt\ce{Cl-}\gt\ce{F-}$ (small ions are solvated); polar aprotic (DMSO, DMF): $\ce{F-}\gt\ce{Cl-}\gt\ce{Br-}\gt\ce{I-}$.`]),
  box('why', 'Why it works', r`<p>The stability of the intermediate decides the reaction. More hyperconjugation (more $\alpha$-H) and more resonance mean a more stable carbocation or radical, so they drive $\ce{S_N1}$, E1, Markovnikov addition and easy dehydration. A carbocation is stabilised by electron donation; a carbanion by electron withdrawal: opposite trends.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Aromaticity, acidity and basicity')}
${M.aromatic_w}
${T('Acidity orders', ['Series', 'Order and reason'], [
  ['general', r`$\ce{RSO3H}\gt\ce{RCOOH}\gt\ce{C6H5OH}\gt\ce{H2O}\gt\ce{ROH}\gt\ce{HC#CH}\gt\ce{NH3}\gt\ce{CH2=CH2}\gt\ce{CH3CH3}$`],
  ['carboxylic acids', r`$\ce{HCOOH}\gt\ce{CH3COOH}\gt\ce{CH3CH2COOH}$ (+I of alkyl lowers acidity; the textbook order continues with larger alkyl groups)`],
  ['haloacids', r`$\ce{FCH2COOH}\gt\ce{ClCH2COOH}\gt\ce{BrCH2COOH}\gt\ce{ICH2COOH}$; $\ce{Cl3CCOOH}\gt\ce{Cl2CHCOOH}\gt\ce{ClCH2COOH}$; nearer to COOH is stronger (2-chloro $\gt$ 3- $\gt$ 4-chlorobutanoic)`],
  ['benzoic acids', r`$p$-nitro $\gt$ $m$-nitro $\gt$ benzoic ($pK_a$ $4.2$) $\gt$ $p$-methyl $\gt$ $p$-methoxy; benzoic $\gt$ acetic ($4.76$); ortho substituents (nearly any) raise acidity`],
  ['phenols', r`picric acid $\gg$ 2,4-dinitrophenol $\gt$ $p$-nitrophenol $\gt$ $o$-nitrophenol (intramolecular H bond) $\gt$ $m$-nitrophenol $\gt$ phenol $\gt$ cresols; $p$-chlorophenol $\gt$ phenol`],
  ['alcohols', r`methanol $\gt1^\circ\gt2^\circ\gt3^\circ$ (more alkyl groups: $+I$ and poorer solvation of the alkoxide)`],
  ['C$-$H acids', r`terminal alkyne ($pK_a$ about $25$) reacts with Na, $\ce{NaNH2}$, ammoniacal $\ce{AgNO3}$; 1,3-dicarbonyl $\ce{CH2}$ ($9$ to $13$)`]])}
${T('Basicity (aqueous amines; details in the Nitrogen sheet)', ['Order', 'Remark'], [
  [r`$\ce{(C2H5)2NH}\gt\ce{(C2H5)3N}\gt\ce{C2H5NH2}\gt\ce{NH3}$; $\ce{(CH3)2NH}\gt\ce{CH3NH2}\gt\ce{(CH3)3N}\gt\ce{NH3}$`, 'balance of +I, solvation and sterics'],
  [r`aliphatic amine $\gt\ce{NH3}\gt$ aniline $\gt$ diphenylamine $\gt$ triphenylamine`, 'aryl groups delocalise the lone pair'],
  [r`pyridine ($pK_b$ about $8.8$) $\gt$ aniline ($9.4$); pyrrole is not basic`, 'lone pair of pyrrole is part of the aromatic sextet'],
  ['guanidine', 'strongest neutral organic base: resonance-stabilised cation']])}
${grid(2,
  box('trap', 'Trap', r`<p>Cyclooctatetraene is non-aromatic (tub-shaped, not planar), not antiaromatic. Heteroatoms: S is in thiophene, cysteine and methionine; O in furan; N in pyridine and pyrrole. A cyclopentadiene $\ce{CH2}$ ring is non-aromatic; its anion is aromatic (hence cyclopentadiene is a strong carbon acid, $pK_a\approx16$).</p>`),
  QC(r`Which is more acidic: $p$-nitrophenol or $m$-nitrophenol? $\ce{CH3COOH}$ or $\ce{ClCH2COOH}$?`, r`$p$-nitrophenol ($-M$ and $-I$ both act at para). $\ce{ClCH2COOH}$ ($-I$ of Cl stabilises the anion).`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Worked examples')}
${grid(2,
  ex('Degree of unsaturation', r`<p>DBE of $\ce{C7H7NO2}$ (nitrotoluene) and of $\ce{C4H8O}$?</p>`, r`$\ce{C7H7NO2}$: $7-\dfrac72+\dfrac12+1=5$ (ring $4$ + N=O $1$); $\ce{C4H8O}$: $4-4+1=1$ (one ring or C=O)`),
  ex('Optical isomers', r`<p>Total stereoisomers of 2,3,4-trihydroxypentanedioic acid ($\ce{HOOC(CHOH)3COOH}$, symmetric).</p>`, r`$n=3$ odd: active $2^2-2^1=2$, meso $2^1=2$; total $4$`))}
${grid(2,
  ex('Geometrical isomers', r`<p>Geometrical isomers of hexa-2,4-diene and of 3-methylpent-2-ene.</p>`, r`hexa-2,4-diene is symmetric, $n=2$: $2^{1}+2^{0}=3$ (EE, ZZ, EZ); 3-methylpent-2-ene: ends differ ($\ce{CH3}$/H and $\ce{CH3}$/$\ce{C2H5}$): $2$`),
  ex('Stability order', r`<p>Order the carbocations $\ce{CH3CH2+}$, $(\ce{CH3})_2\ce{CH+}$, $\ce{C6H5CH2+}$, $\ce{CH2=CH+}$.</p>`, r`$\ce{C6H5CH2+}\gt(\ce{CH3})_2\ce{CH+}\gt\ce{CH3CH2+}\gt\ce{CH2=CH+}$ (resonance, then hyperconjugation $6$ vs $3$ $\alpha$-H, then vinyl worst)`))}
${grid(2,
  ex('Alkene stability', r`<p>Order by stability: 2-methylbut-2-ene, cis-but-2-ene, propene, 2,3-dimethylbut-2-ene.</p>`, r`more alkyl groups on the double bond means more hyperconjugation: $2,3$-dimethylbut-2-ene $\gt$ 2-methylbut-2-ene $\gt$ cis-but-2-ene $\gt$ propene (trans $\gt$ cis for the same substitution)`),
  ex('Aromatic count', r`<p>How many of benzene, pyridine, pyrrole, cyclobutadiene, tropylium cation, cyclooctatetraene are aromatic?</p>`, r`benzene, pyridine, pyrrole, tropylium: $4$ ($6\pi$ each); cyclobutadiene antiaromatic; cyclooctatetraene non-aromatic`))}

${h3(7, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Name the effect (I, M, hyperconjugation) and the direction. For stability, always look at the intermediate or the conjugate base. Count stereocentres first, then check symmetry.</p>`)}
<ul class="check">
  <li>DBE $=C-\frac{H+X}2+\frac N2+1$; chiral centre needs $4$ different groups; $2^n$ stereoisomers, meso reduces it; $E/Z$ by CIP; geometrical isomerism needs two different groups on each C.</li>
  <li>$-I$: $\ce{NR3+}\gt\ce{NO2}\gt\ce{CN}\gt\ce{COOH}\gt\ce{F}\gt\ce{Cl}\gt\ce{OH}$; $+I$: $\ce{tert-Bu}\gt\ce{iPr}\gt\ce{Et}\gt\ce{Me}$; halogens: $-I\gt+M$ (deactivating, o/p); $\ce{OH}$, $\ce{OR}$, $\ce{NH2}$: $+M\gt-I$.</li>
  <li>Carbocation: $3^\circ\gt2^\circ\gt1^\circ$, benzyl and allyl highest; radical same; carbanion reverse; alkene stability by number of $\alpha$-H; heat of hydrogenation lower is more stable.</li>
  <li>Aromatic: cyclic, planar, conjugated, $4n+2$ $\pi$ electrons; tropylium, cyclopentadienyl anion aromatic; cyclobutadiene antiaromatic; cyclooctatetraene non-aromatic.</li>
  <li>Acidity: carboxylic $\gt$ phenol $\gt$ alcohol; $-I$/$-M$ raises, $+I$ lowers; o-nitrophenol is less acidic than $p$ (intramolecular H bond); aliphatic amine $\gt\ce{NH3}\gt$ aniline.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}`, { title: 'General Organic Chemistry', meta })
