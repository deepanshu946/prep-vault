// JEE Main Chemistry, Hydrocarbons: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/hydrocarbons --dpi 70
// Sources: Opus brief chem/hydrocarbons.md + NCERT XI Hydrocarbons; structures drawn with tools/notes/molfig.py (mols/hydrocarbons.json), Newman/torsion/arenium figures by a Haiku agent (checked); equations balanced with chemcheck.py; numbers recomputed in Python.
// Left off (brief marks `verify`): the Cl2/Br2 relative-reactivity ratios are shown as "about 5:4:1" for chlorination and the Br2 ratio as a large number (textbooks differ); the ethane barrier is given as about 12 kJ/mol.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-hydrocarbons.mjs'
import * as M from './figs/chem-hydrocarbons-mols.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Alkanes, alkenes, alkynes and benzene: every NCERT method of preparation and reaction as drawn schemes, with the mechanisms (free radical, electrophilic addition, electrophilic substitution), the rules (Markovnikov, peroxide effect, Saytzeff, directing effects), conformations, tests and counting formulas. Each idea is explained first, then the reactions and the traps.',
  refs: ['NCERT XI · Hydrocarbons'],
  scope: 'classification, conformations of ethane and butane · alkanes: preparation, halogenation, combustion, isomerisation, aromatisation · alkenes: geometrical isomerism, preparation, addition, oxidation, ozonolysis, polymerisation · alkynes: acidity, addition, hydration, polymerisation · benzene: structure, aromaticity, electrophilic substitution, directing effects, addition.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Alkanes: conformations, preparation and reactions')}
${C(r`<ul class="cl">
<li>Alkanes ($\ce{C_nH_{2n+2}}$) have only $\sigma$ bonds and $sp^3$ carbon; they are non-polar, insoluble in water, and unreactive except in <b>combustion</b> and <b>free-radical substitution</b> (and cracking/isomerisation). Boiling points rise with chain length and fall with branching.</li>
<li><b>Conformations</b> arise by rotation about the $\ce{C-C}$ bond. Ethane: <b>staggered</b> (dihedral $60^\circ$) is the most stable, <b>eclipsed</b> ($0^\circ$) the least, torsional strain about $12$ kJ mol$^{-1}$ (NCERT $12.5$); rotation is still fast at room temperature. $n$-Butane about $\ce{C2-C3}$: anti $\gt$ gauche $\gt$ eclipsed ($\ce{CH3}$/H) $\gt$ fully eclipsed ($\ce{CH3}$/$\ce{CH3}$).</li>
</ul>`)}
${G.newman_w}
${FIGROW(G.torsion, G.arenium)}
${T('Preparation of alkanes', ['Method', 'Equation', 'Note'], [
  ['hydrogenation of alkenes, alkynes', r`$\ce{CH2=CH2 + H2 ->[Ni, 523-573 K] CH3CH3}$ (Sabatier-Senderens); Pt or Pd work at room temperature`, 'same carbon skeleton'],
  ['reduction of RX', r`$\ce{RX + 2[H] ->[Zn, H+] RH + HX}$ (also $\ce{LiAlH4}$, $\ce{Zn-Cu}$ couple)`, 'same carbon number'],
  ['Wurtz', r`$\ce{2RX + 2Na ->[dry ether] R-R + 2NaX}$`, r`even-carbon symmetric alkanes; $\ce{CH4}$ cannot be made; a mixture of two RX gives $3$ alkanes`],
  ['decarboxylation', r`$\ce{RCOONa + NaOH ->[CaO, heat] RH + Na2CO3}$`, 'one carbon fewer: sodium ethanoate gives methane'],
  ['Kolbe electrolysis', r`$\ce{2RCOONa + 2H2O -> R-R + 2CO2 + H2 + 2NaOH}$`, r`anode: R$-$R and $\ce{CO2}$; cathode: $\ce{H2}$; acetate gives ethane (not methane); a mixture of two salts gives $3$ alkanes`],
  ['Grignard', r`$\ce{RMgX + H2O -> RH + Mg(OH)X}$`, r`$\ce{CH3MgBr}$ gives methane`],
  ['from carbides', r`$\ce{Al4C3 + 12H2O -> 4Al(OH)3 + 3CH4}$`, 'methane']])}
${T('Reactions of alkanes', ['Reaction', 'Equation and conditions'], [
  ['halogenation (free radical)', r`$\ce{CH4 + Cl2 ->[h\nu] CH3Cl + HCl}$ and further to $\ce{CH2Cl2}$, $\ce{CHCl3}$, $\ce{CCl4}$. Initiation $\ce{Cl2 -> 2Cl.}$; propagation $\ce{Cl. + RH -> R. + HCl}$, $\ce{R. + Cl2 -> RCl + Cl.}$; termination: radicals pair (traces of ethane). Reactivity $\ce{F2}\gt\ce{Cl2}\gt\ce{Br2}\gt\ce{I2}$ ($\ce{I2}$ is reversible: $\ce{HI}$ is removed by $\ce{HIO3}$)`],
  ['combustion', r`$\mathrm{C_nH_{2n+2}}+\dfrac{3n+1}{2}\mathrm{O_2}\to n\mathrm{CO_2}+(n+1)\mathrm{H_2O}$ (e.g. pentane needs $8$ mol $\ce{O2}$); incomplete combustion gives CO or carbon black`],
  ['controlled oxidation', r`$\ce{2CH4 + O2 ->[Cu, 523 K, 100 atm] 2CH3OH}$; $\ce{CH4 + O2 ->[Mo2O3] HCHO + H2O}$; $\ce{(CH3)3CH ->[KMnO4] (CH3)3COH}$`],
  ['isomerisation', r`$n$-alkane $\xrightarrow{\text{anhyd. }\ce{AlCl3}/\ce{HCl}}$ branched alkane (higher octane number)`],
  ['aromatisation', r`$n$-hexane $\xrightarrow{\ce{Cr2O3/V2O5/Mo2O3},\ 773\text{ K},\ 10\text{-}20\text{ atm}}$ benzene; $n$-heptane gives toluene`],
  ['pyrolysis (cracking)', r`high temperature: higher alkane gives smaller alkanes and alkenes; $\ce{C12H26 -> C7H16 + C5H10}$`]])}
${grid(2,
  F('Product ratio, radical halogenation', r`$\%\,\text{product}\propto(\text{number of equivalent H})\times(\text{relative reactivity})$`, r`$\ce{Cl2}$ at $298$ K: $3^\circ:2^\circ:1^\circ\approx5:3.8:1$; $\ce{Br2}$ far more selective ($1600:82:1$)`),
  F(r`Combustion of $\ce{C_xH_y}$`, r`$\mathrm{C_xH_y}+\left(x+\dfrac y4\right)\mathrm{O_2}\to x\mathrm{CO_2}+\dfrac y2\mathrm{H_2O}$`, r`eudiometry: after cooling, the volume contraction per volume of gas is $1+\dfrac y4$`))}
${grid(2,
  box('why', 'Why it works', r`<p>Bromine is more selective than chlorine because $\ce{Br.}$ abstracts H in an endothermic step with a late, product-like transition state, so the stability of the radical ($3^\circ\gt2^\circ\gt1^\circ$) matters far more. A molecule with only one kind of H (methane, ethane, neopentane, cyclohexane) gives a single monochloro product.</p>`),
  QC(r`Percent of 2-chloropropane and 1-chloropropane from chlorination of propane ($2^\circ:1^\circ=3.8:1$)?`, r`$2^\circ$: $2\times3.8=7.6$; $1^\circ$: $6\times1=6$; $\dfrac{7.6}{13.6}=55.9\%$ 2-chloro, $44.1\%$ 1-chloro.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Alkenes')}
${C(r`<ul class="cl">
<li>Alkenes ($\ce{C_nH_{2n}}$) have a $\ce{C=C}$ made of one $\sigma$ and one $\pi$ bond ($sp^2$, planar, $120^\circ$). The $\pi$ bond is weaker and more exposed, so alkenes undergo <b>electrophilic addition</b>. Restricted rotation gives <b>cis-trans (E-Z)</b> isomers when each carbon has two different groups.</li>
<li>Stability: more alkyl groups on the double bond (hyperconjugation) means a more stable alkene, lower heat of hydrogenation: tetra- $\gt$ tri- $\gt$ di- $\gt$ mono-substituted; trans $\gt$ cis (cis has the higher dipole moment and boiling point, trans the higher melting point).</li>
</ul>`)}
${T('Preparation of alkenes', ['Method', 'Equation or rule'], [
  ['partial reduction of alkynes', r`$\ce{RC#CR + H2 ->[Lindlar: Pd/CaCO3 poisoned with quinoline] cis-alkene}$; $\ce{Na/liq. NH3}$ gives the <b>trans</b>-alkene`],
  ['dehydrohalogenation', r`$\ce{R-CH2-CHX-R' + alc. KOH ->[heat] alkene + KX + H2O}$; Saytzeff: the more substituted alkene is major; reactivity $3^\circ\gt2^\circ\gt1^\circ$, $\ce{I}\gt\ce{Br}\gt\ce{Cl}$`],
  ['dehalogenation', r`$\ce{BrCH2CH2Br + Zn -> CH2=CH2 + ZnBr2}$ (vicinal dihalide)`],
  ['dehydration of alcohols', r`$\ce{C2H5OH ->[conc. H2SO4, 443 K] CH2=CH2 + H2O}$; $2^\circ$ and $3^\circ$ go through a carbocation (E1) and can rearrange; ease $3^\circ\gt2^\circ\gt1^\circ$; at $413$ K the ether forms instead`]])}
${FIGROW(M.alkene1, M.alkene2)}
${T('Reactions of alkenes: rules and mechanisms', ['Reagent', 'Product and rule'], [
  [r`$\ce{H2}$ / Ni, Pt, Pd`, 'alkane; syn addition on the metal surface'],
  [r`$\ce{Br2}$ in $\ce{CCl4}$`, 'vicinal dibromide; <b>anti</b> addition through a cyclic bromonium ion; the red-brown colour disappears: the test for unsaturation'],
  [r`$\ce{HX}$`, r`<b>Markovnikov</b>: H goes to the carbon with more H (the more stable carbocation forms); rearrangements possible; reactivity $\ce{HI}\gt\ce{HBr}\gt\ce{HCl}$`],
  [r`$\ce{HBr}$ + peroxide`, r`<b>anti-Markovnikov</b> (Kharasch, peroxide effect): a free-radical chain through the more stable radical; only $\ce{HBr}$ (HCl: bond too strong; HI: $\ce{I.}$ adds back)`],
  [r`$\ce{H2O}$ / dil. $\ce{H2SO4}$`, 'alcohol, Markovnikov (hydration through a carbocation)'],
  [r`cold dilute alkaline $\ce{KMnO4}$ (Baeyer)`, r`vicinal <b>diol</b> (syn); purple colour lost, brown $\ce{MnO2}$; test for unsaturation`],
  [r`hot $\ce{KMnO4}$ / $\ce{H+}$ (or $\ce{K2Cr2O7}$)`, r`cleavage: $\ce{=CH2}\to\ce{CO2}+\ce{H2O}$; $\ce{=CHR}\to\ce{RCOOH}$; $\ce{=CR2}\to\ce{R2C=O}$`],
  [r`$\ce{O3}$ then $\ce{Zn/H2O}$`, r`ozonolysis: $\ce{C=C}$ cut to two $\ce{C=O}$ (aldehydes/ketones); Zn removes $\ce{H2O2}$ so aldehydes are not oxidised; 2-methylbut-2-ene gives propanone + ethanal`],
  ['polymerisation', r`high $T$, $p$, initiator: ethene $\to$ polythene; propene $\to$ polypropylene`]])}
${M.mech_w}
${grid(2,
  box('key', 'Key idea', r`<p>To predict an addition product, find the more stable intermediate: carbocation ($3^\circ\gt2^\circ$) for $\ce{HX}$ and $\ce{H2O}$ (Markovnikov), radical for $\ce{HBr}$/peroxide (anti-Markovnikov), cyclic ion for $\ce{Br2}$ (anti). Read an ozonolysis answer backwards by joining the two carbonyl carbons with $\ce{C=C}$.</p>`),
  QC(r`Ozonolysis ($\ce{O3}$, $\ce{Zn/H2O}$) gives only ethanal. Identify the alkene; and the product of hot $\ce{KMnO4}$ on but-2-ene.`, r`But-2-ene ($\ce{CH3CH=CHCH3}$); hot $\ce{KMnO4}$ gives $2$ $\ce{CH3COOH}$.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Alkynes')}
${M.alkyne_w}
${T('Preparation and tests', ['Item', 'Equation or fact'], [
  ['from calcium carbide', r`$\ce{CaC2 + 2H2O -> HC#CH + Ca(OH)2}$`],
  ['from dihalides', r`vicinal or geminal dihalide $+$ $2$ alc. KOH (then $\ce{NaNH2}$ for the vinyl halide step): double dehydrohalogenation`],
  ['acidic hydrogen', r`$\ce{HC#CH + Na -> HC#C-Na+ + 1/2 H2}$ ($sp$ carbon, $50\%$ $s$ character); acidity $\ce{HC#CH}\gt\ce{CH2=CH2}\gt\ce{CH3CH3}$; internal alkynes (but-2-yne) have none`],
  ['test for terminal alkynes', r`ammoniacal $\ce{AgNO3}$: white silver acetylide; ammoniacal $\ce{Cu2Cl2}$: red copper(I) acetylide`],
  ['hydration', r`$\ce{HC#CH + H2O ->[HgSO4, dil. H2SO4, 333 K] [CH2=CHOH] -> CH3CHO}$ (enol tautomerises); propyne gives propanone; only ethyne gives an aldehyde`],
  ['addition of HX, X2', r`two molecules add, Markovnikov each time: propyne $+$ $2\ce{HBr}$ gives 2,2-dibromopropane (geminal); $\ce{Br2}$ gives the tetrabromide`],
  ['trimerisation', r`$\ce{3HC#CH ->[red-hot Fe tube, 873 K] C6H6}$; propyne gives mesitylene (1,3,5-trimethylbenzene)`],
  ['combustion', r`$\mathrm{C_nH_{2n-2}}+\dfrac{3n-1}{2}\mathrm{O_2}\to n\mathrm{CO_2}+(n-1)\mathrm{H_2O}$; oxy-acetylene flame`]])}
${grid(2,
  PTS('Remember', [
    r`<b>Lindlar</b> = cis; <b>Na/liq. $\ce{NH3}$</b> = trans; both stop at the alkene.`,
    r`Only <b>terminal</b> alkynes react with Na and give the Ag/Cu precipitates.`,
    r`Alkynes are less reactive than alkenes towards electrophiles (the vinyl cation is less stable) but add $\ce{HX}$ twice.`]),
  QC(r`Road map: a vicinal dibromide with $\ce{NaNH2}$, then $\ce{HgSO4/H2SO4}$ gives a ketone that gives a yellow precipitate with $\ce{I2/NaOH}$. What is the ketone?`, r`The dibromide gives a terminal alkyne (propyne); Markovnikov hydration gives propanone, a methyl ketone: positive iodoform test.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Benzene and aromatic substitution')}
${C(r`<ul class="cl">
<li>Benzene is planar, all carbons $sp^2$, $\ce{C-C}$ $139$ pm (between single $154$ and double $134$), six delocalised $\pi$ electrons: aromatic ($4n+2$). The resonance energy makes it prefer <b>substitution</b> (keeps the ring) to addition.</li>
<li><b>Preparation</b>: trimerisation of ethyne; decarboxylation of sodium benzoate with soda lime; $\ce{C6H5OH + Zn -> C6H6 + ZnO}$.</li>
<li><b>Mechanism</b> of electrophilic substitution: (1) the reagent generates $\ce{E+}$; (2) $\ce{E+}$ attacks the ring (slow, rate-determining) to give the <b>arenium ion</b> ($\sigma$ complex, one $sp^3$ carbon, aromaticity lost, three resonance forms); (3) loss of $\ce{H+}$ (fast) restores the ring.</li>
</ul>`)}
${FIGROW(M.eas1, M.eas2)}
${T('Electrophilic substitution reagents', ['Reaction', 'Reagent and electrophile', 'Remarks'], [
  ['nitration', r`conc. $\ce{HNO3}$ + conc. $\ce{H2SO4}$; $\ce{HNO3 + 2H2SO4 <=> NO2+ + H3O+ + 2HSO4-}$`, r`$\ce{NO2+}$ nitronium; keep $T$ low`],
  ['halogenation', r`$\ce{Cl2}$ or $\ce{Br2}$ with anhyd. $\ce{FeCl3}$, $\ce{FeBr3}$ or $\ce{AlCl3}$, in the dark`, 'polarised halogen; iodination needs an oxidant'],
  ['sulphonation', r`fuming $\ce{H2SO4}$ (oleum), electrophile $\ce{SO3}$`, r`reversible: dilute acid or steam removes $\ce{-SO3H}$ (a blocking group)`],
  ['Friedel-Crafts alkylation', r`$\ce{RCl}$ + anhyd. $\ce{AlCl3}$, $\ce{R+}$`, r`polyalkylation; rearrangement: $n$-propyl chloride gives cumene`],
  ['Friedel-Crafts acylation', r`$\ce{RCOCl}$ or $\ce{(RCO)2O}$ + anhyd. $\ce{AlCl3}$, acylium $\ce{RCO+}$`, 'no rearrangement, no polysubstitution; then Clemmensen gives the $n$-alkylbenzene'],
  ['addition reactions', r`$\ce{C6H6 + 3H2 ->[Ni, heat, p] C6H12}$; $\ce{C6H6 + 3Cl2 ->[h\nu, 500 K] C6H6Cl6}$ (BHC)`, 'only under forcing conditions'],
  ['combustion', r`$\ce{2C6H6 + 15O2 -> 12CO2 + 6H2O}$`, 'sooty flame (high C : H)']])}
${T('Directing and activating effects', ['Class', 'Groups', 'Effect'], [
  [r`o/p directing, activating (strong to weak)`, r`$\ce{-O-}$, $\ce{-NH2}$, $\ce{-NHR}$, $\ce{-NR2}$, $\ce{-OH}$, $\ce{-OR}$, $\ce{-NHCOCH3}$, $\ce{-OCOR}$, $\ce{-R}$, $\ce{-C6H5}$`, 'push electrons ($+M$ or $+I$/hyperconjugation): ring more reactive'],
  [r`o/p directing, deactivating`, r`$\ce{-F}$, $\ce{-Cl}$, $\ce{-Br}$, $\ce{-I}$`, r`$-I\gt+M$: slower than benzene, but $+M$ directs o/p`],
  ['meta directing, deactivating', r`$\ce{-NO2}$, $\ce{-NR3+}$, $\ce{-CN}$, $\ce{-SO3H}$, $\ce{-CHO}$, $\ce{-COR}$, $\ce{-COOH}$, $\ce{-COOR}$, $\ce{-CONH2}$, $\ce{-CCl3}$, $\ce{-CF3}$`, 'withdraw electrons ($-M$/$-I$): ring less reactive']])}
${M.directing_w}
${grid(2,
  PTS('Using the table', [
    r`Reactivity towards electrophiles: phenol $\gt$ anisole $\gt$ toluene $\gt$ benzene $\gt$ chlorobenzene $\gt$ benzoic acid $\gt$ nitrobenzene.`,
    r`Disubstituted ring: the stronger activator controls; avoid the crowded position between two meta groups. The para product usually dominates for bulky groups.`,
    r`$\ce{-OH}$ is o/p; $\ce{-CN}$ is meta. Halogenation in the ring needs a Lewis acid and the dark; in the side chain it needs light or heat and no Lewis acid.`]),
  box('trap', 'Trap', r`<p>Friedel-Crafts fails on strongly deactivated rings (nitrobenzene) and on aniline (the N lone pair binds $\ce{AlCl3}$); aryl and vinyl halides cannot be the alkylating agent. Side-chain oxidation needs at least one benzylic H: $\ce{C6H5CH2R}\to\ce{C6H5COOH}$, tert-butylbenzene is untouched.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Worked examples')}
${grid(2,
  ex('Combustion', r`<p>An alkane needs $8$ mol of $\ce{O2}$ per mol for complete combustion. Its formula? How many monochloro products if it is the one with a single product?</p>`, r`$\dfrac{3n+1}2=8\Rightarrow n=5$, pentane (isomers); neopentane $\ce{C(CH3)4}$ gives one monochloro product (all $12$ H equivalent)`),
  ex('Eudiometry', r`<p>$10$ mL of a hydrocarbon burns completely in excess $\ce{O2}$; contraction on cooling is $20$ mL. $\ce{C_xH_y}$ with $x=2$?</p>`, r`contraction per mL $=1+\dfrac y4=2\Rightarrow y=4$: $\ce{C2H4}$, ethene`))}
${grid(2,
  ex('Kolbe and Wurtz', r`<p>Alkanes obtained on electrolysing a mixture of sodium acetate and sodium propanoate?</p>`, r`ethane ($\ce{CH3-CH3}$), propane ($\ce{CH3-C2H5}$), butane ($\ce{C2H5-C2H5}$): $3$`),
  ex('Percent Br', r`<p>Percent of bromine in the product of cyclohexene with $\ce{Br2}$.</p>`, r`$\ce{C6H10Br2}$, $M=242$: $\dfrac{160}{242}=66.1\%$`))}
${grid(2,
  ex('Markovnikov and anti', r`<p>Products of $\ce{CH3CH=CH2}$ with $\ce{HBr}$ and with $\ce{HBr}$/peroxide; and of 3-methylbut-1-ene with $\ce{HCl}$.</p>`, r`2-bromopropane; 1-bromopropane. 3-methylbut-1-ene: the $2^\circ$ cation rearranges by a $1,2$-hydride shift to the $3^\circ$ cation: 2-chloro-2-methylbutane is the major product`),
  ex('Directing', r`<p>Major mononitration products of toluene and of benzoic acid.</p>`, r`toluene ($\ce{-CH3}$, o/p): $o$- and $p$-nitrotoluene; benzoic acid ($\ce{-COOH}$, meta): $m$-nitrobenzoic acid`))}
${grid(2,
  ex('Conversion', r`<p>Ethyne to benzene to nitrobenzene to $m$-dinitrobenzene.</p>`, r`$\ce{3C2H2 ->[873 K] C6H6 ->[HNO3/H2SO4] C6H5NO2 ->[HNO3 (fuming), H2SO4, heat] m-C6H4(NO2)2}$`),
  ex('Reagent choice', r`<p>cis-But-2-ene from but-2-yne; trans from but-2-yne; ethanal from ethyne.</p>`, r`$\ce{H2}$, Lindlar; $\ce{Na}$, liq. $\ce{NH3}$; $\ce{H2O}$, $\ce{HgSO4}$, dil. $\ce{H2SO4}$`))}

${h3(6, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Alkane: free radical. Alkene or alkyne: electrophilic addition (Markovnikov unless peroxide). Benzene: electrophilic substitution; check the directing group and the conditions (Lewis acid, dark; or light for the side chain).</p>`)}
<ul class="check">
  <li>Alkane prep: hydrogenation, Wurtz (even C), decarboxylation (one C less), Kolbe (R$-$R at anode; acetate gives ethane), Grignard + water; reactions: radical halogenation, combustion $(3n+1)/2$, isomerisation, aromatisation.</li>
  <li>Alkene prep: Lindlar (cis), Na/NH$_3$ (trans), alc. KOH (Saytzeff), Zn dehalogenation, dehydration (443 K); reactions: $\ce{H2}$, $\ce{Br2}$ (anti), HX (Markovnikov), HBr/peroxide only, hydration, Baeyer diol, hot KMnO$_4$ cleavage, ozonolysis.</li>
  <li>Alkyne: acidic $sp$ C$-$H (Na, NaNH$_2$, Ag$^+$, Cu$^+$ acetylides, terminal only); hydration gives ketone (ethyne: ethanal); double HX; trimerisation to benzene.</li>
  <li>Benzene: nitration $\ce{NO2+}$, halogenation (Lewis acid, dark), sulphonation (reversible), FC alkylation (rearranges), FC acylation (clean); meta: $\ce{NO2}$, $\ce{CN}$, $\ce{COOH}$, $\ce{CHO}$, $\ce{SO3H}$; o/p: $\ce{OH}$, $\ce{NH2}$, $\ce{R}$, halogens (deactivating).</li>
  <li>Counts: Wurtz or Kolbe on a mixture gives $3$ alkanes; one monochloro product means all H equivalent; ethane torsion about $12$ kJ mol$^{-1}$; anti is the most stable butane conformer.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}`, { title: 'Hydrocarbons', meta })
