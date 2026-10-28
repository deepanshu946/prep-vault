// JEE Main Chemistry, Coordination Compounds: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/coordination-compounds --dpi 70
// Sources: Opus brief chem/coordination-compounds.md; equations balanced with tools/notes/chemcheck.py, numbers recomputed in Python (CFSE table by filling rule).
// Left off: stability-constant arithmetic appears only as the definition; Mn2(CO)10 and Co2(CO)8 18-electron counts are stated, not derived.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-coordination-compounds.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complexes from the ground up: Werner’s theory, ligands and denticity, naming and formulae, isomerism (structural and stereo), bonding by valence bond theory and crystal field theory, colour and magnetism, metal carbonyls and the uses of complexes. Each idea is explained first, then the tables, counting rules and traps.',
  refs: ['NCERT XII · Coordination Compounds'],
  scope: 'Werner’s theory · ligands, coordination number, oxidation state, EAN · IUPAC nomenclature · structural and stereoisomerism · valence bond theory (hybridisation, inner and outer orbital) · crystal field theory ($Δ_o$, $Δ_t$, CFSE, high and low spin) · colour · metal carbonyls · stability and applications.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, "Werner's theory, ligands and counting")}
${C(r`<ul class="cl">
<li>A <b>coordination compound</b> has a central metal atom or ion bonded to a fixed number of <b>ligands</b> (ions or molecules that donate an electron pair). The metal and ligands inside the square bracket form the <b>coordination sphere</b>; the ions outside are <b>counter-ions</b>, which ionise in water.</li>
<li><b>Werner</b>: a metal has a <b>primary valency</b> (the oxidation state, ionisable, satisfied by anions) and a <b>secondary valency</b> (the coordination number, non-ionisable, directional, fixes the geometry). $\ce{CoCl3.6NH3}$ (yellow) gives $3\ \ce{AgCl}$, $\ce{CoCl3.5NH3}$ (purple) gives $2$, $\ce{CoCl3.4NH3}$ (green or violet) gives $1$: the chloride that precipitates is the one outside the bracket.</li>
</ul>`)}
${grid(2,
  VS({ title: 'Ligand types', items: [
      r`<b>Monodentate</b>: $\ce{H2O}$, $\ce{NH3}$, $\ce{CO}$, $\ce{Cl-}$, $\ce{CN-}$, pyridine.`,
      r`<b>Bidentate</b>: en (ethane-1,2-diamine), oxalate $\ce{C2O4^{2-}}$, glycinate (unsymmetrical), acac, dmg.`,
      r`<b>Polydentate</b>: $\ce{EDTA^{4-}}$ is hexadentate.`,
      r`<b>Ambidentate</b>: $\ce{NO2-}$ (N or O), $\ce{SCN-}$ (S or N), $\ce{CN-}$/$\ce{NC-}$.`] },
    { title: 'Terms', items: [
      r`<b>Coordination number</b> = number of donor atoms bonded (a bidentate counts $2$).`,
      r`<b>Oxidation state</b>: charge of complex $=x+\sum$ ligand charges.`,
      r`<b>Chelate</b>: ring formed by a polydentate ligand; five- and six-membered rings are the most stable (chelate effect).`,
      r`<b>Homoleptic</b>: one kind of ligand; <b>heteroleptic</b>: more than one.`] }),
  F('Effective atomic number', r`$\text{EAN}=Z-\text{(ox. state)}+2\times\text{CN}$`, r`stable when EAN $=36$ ($\ce{Kr}$): $\ce{[Fe(CN)6]^{4-}}$: $26-2+12=36$; $\ce{[Co(NH3)6]^{3+}}$: $27-3+12=36$`))}
${grid(2,
  PTS('Counting rules', [
    r`Moles of $\ce{AgCl}$ from $1$ mol complex $=$ number of $\ce{Cl-}$ <b>outside</b> the bracket; molar conductance rises with the number of ions. $[\ce{Cr(H2O)4Cl2}]\ce{Cl}$ gives $1$ $\ce{AgCl}$.`,
    r`Oxidation state of $\ce{Fe}$ in $\ce{[Fe(CN)6]^{3-}}$: $x-6=-3$, so $+3$; in $\ce{[Fe(CO)5]}$: $0$.`,
    r`$18$-electron rule for carbonyls: metal valence electrons $+2$ per CO $(+1$ per $\ce{M-M}$ bond$)=18$: $\ce{Cr(CO)6}$, $\ce{Fe(CO)5}$, $\ce{Ni(CO)4}$; $\ce{Mn2(CO)10}$ and $\ce{Co2(CO)8}$ need an $\ce{M-M}$ bond.`]),
  QC(r`$\ce{[Fe(NH3)_x(CN)_y]^-}$ is an iron(III) complex with no electron in $e_g$. Find $x+y$.`, r`Charge: $3-y=-1$, $y=4$; octahedral so CN $=6$, $x=2$; $x+y=6$ (low spin, $t_{2g}^5$).`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Nomenclature')}
${STEPS('IUPAC naming', [
  r`Cation first, then anion; inside the bracket: <b>ligands in alphabetical order</b> (ignore the multiplying prefix), then the metal, then its oxidation state in Roman numerals.`,
  r`Anionic ligands end in -ido/-ato/-ito: chlorido, cyanido, hydroxido, oxalato, nitrito-N, sulfato. Neutral: aqua ($\ce{H2O}$), ammine ($\ce{NH3}$ with two m), carbonyl, nitrosyl; others keep their name (ethane-1,2-diamine, pyridine).`,
  r`Prefixes di, tri, tetra; bis, tris, tetrakis (with brackets) for ligands whose own names contain a prefix. If the complex is an anion the metal ends in <b>-ate</b>, with Latin roots: Fe ferrate, Cu cuprate, Ag argentate, Au aurate, Pb plumbate, Sn stannate; others cobaltate, nickelate, chromate, zincate, platinate.`])}
${T('Examples', ['Formula', 'Name'], [
  [r`$\ce{[Co(NH3)5Cl]Cl2}$`, r`pentaamminechloridocobalt(III) chloride`],
  [r`$\ce{K3[Fe(CN)6]}$`, r`potassium hexacyanidoferrate(III)`],
  [r`$\ce{[Cr(H2O)4Cl2]Cl}$`, r`tetraaquadichloridochromium(III) chloride`],
  [r`$\ce{[PtBr2(PMe3)2]}$`, r`dibromidobis(trimethylphosphine)platinum(II)`],
  [r`$\ce{[Ni(CO)4]}$`, r`tetracarbonylnickel(0)`],
  [r`$\ce{K4[Fe(CN)6]}$`, r`potassium hexacyanidoferrate(II)`],
  [r`$\ce{Na2[Zn(OH)4]}$`, r`sodium tetrahydroxidozincate(II)`]])}
${grid(2,
  box('trap', 'Trap', r`<p>"Alphabetical" uses the name without the multiplying prefix: tetraaqua sits under <i>a</i>, dichlorido under <i>c</i>. <b>Ammine</b> (NH$_3$, two m) is not the organic <b>amine</b>. An anionic complex takes the "-ate" form of the metal and the oxidation state follows it.</p>`),
  QC(r`Formula of potassium tetrachloridonickelate(II) and of diamminedichloridoplatinum(II).`, r`$\ce{K2[NiCl4]}$ (charge $+2-4=-2$ balanced by $2\,\ce{K+}$); $\ce{[Pt(NH3)2Cl2]}$.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Isomerism')}
${T('Structural isomerism', ['Type', 'Example'], [
  ['ionisation', r`$\ce{[Co(NH3)5SO4]Br}$ and $\ce{[Co(NH3)5Br]SO4}$ (different ions in solution: $\ce{Br-}$ or $\ce{SO4^{2-}}$)`],
  ['linkage', r`$\ce{[Co(NH3)5(NO2)]^{2+}}$ (nitrito-N, yellow) and $\ce{[Co(NH3)5(ONO)]^{2+}}$ (nitrito-O, red): needs an ambidentate ligand`],
  ['coordination', r`$\ce{[Co(NH3)6][Cr(CN)6]}$ and $\ce{[Cr(NH3)6][Co(CN)6]}$: ligands exchanged between the two metals`],
  ['hydrate (solvate)', r`$\ce{[Cr(H2O)6]Cl3}$ violet, $\ce{[Cr(H2O)5Cl]Cl2.H2O}$ grey-green, $\ce{[Cr(H2O)4Cl2]Cl.2H2O}$ dark green: water inside or outside`]])}
${G.isomers_w}
${T('Isomer counts (octahedral; A, B, C monodentate; AA symmetric bidentate)', ['Type', 'Geometrical', 'Total stereoisomers'], [
  [r`$\ce{MA6}$, $\ce{MA5B}$`, '1', '1'],
  [r`$\ce{MA4B2}$`, '2 (cis, trans)', '2'],
  [r`$\ce{MA3B3}$`, '2 (fac, mer)', '2'],
  [r`$\ce{MA4BC}$`, '2', '2'],
  [r`$\ce{MA2B2C2}$`, '5', '6 (all-cis form chiral)'],
  [r`$\ce{M(AA)2B2}$`, '2 (cis, trans)', '3 (cis pair of enantiomers + trans)'],
  [r`$\ce{M(AA)3}$`, '1', r`2 ($\Delta$, $\Lambda$)`],
  [r`square planar $\ce{MA2B2}$`, '2 (cis, trans)', '2'],
  [r`square planar $\ce{MABCD}$`, '3', '3'],
  [r`tetrahedral $\ce{MA2B2}$ / $\ce{MABCD}$`, '1', r`1 / 2`]])}
${grid(2,
  PTS('Optical isomerism', [
    r`A complex is optically active if it has <b>no mirror plane</b> (non-superimposable on its mirror image): $\ce{[M(AA)3]}$ ($\ce{[Co(en)3]^{3+}}$) and <b>cis</b>-$\ce{[M(AA)2X2]}$ are active; the <b>trans</b> forms are inactive.`,
    r`Of cis-$\ce{[Cr(ox)2Cl2]^{3-}}$, $\ce{[Co(en)3]^{3+}}$, cis-$\ce{[Pt(en)2Cl2]^{2+}}$, cis-$\ce{[Co(en)2Cl2]^+}$, trans-$\ce{[Pt(en)2Cl2]^{2+}}$, trans-$\ce{[Cr(ox)2Cl2]^{3-}}$ the <b>first four</b> are optically active.`]),
  box('trap', 'Trap', r`<p>Tetrahedral complexes show no geometrical isomerism; square planar $\ce{MA2B2}$ does (cis-platin $\ce{cis-[Pt(NH3)2Cl2]}$ is the anticancer drug). Linkage isomerism needs an ambidentate ligand; ionisation isomers give different ions in solution.</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Valence bond theory')}
${C(r`<p>The ligand donates an electron pair into an empty orbital of the metal; the metal orbitals hybridise to match the geometry. Strong-field ligands ($\ce{CN-}$, $\ce{CO}$, en, $\ce{NH3}$ with $\ce{M^{3+}}$) <b>pair up</b> the metal $d$ electrons and use the inner $(n-1)d$ orbitals (<b>inner-orbital</b>, low spin); weak-field ligands ($\ce{F-}$, $\ce{Cl-}$, $\ce{H2O}$) leave them unpaired and use the outer $nd$ (<b>outer-orbital</b>, high spin).</p>`)}
${T('Hybridisation, geometry and magnetism', ['CN', 'Hybrid', 'Geometry', 'Examples (unpaired electrons)'], [
  ['4', r`$sp^3$`, 'tetrahedral', r`$\ce{[NiCl4]^{2-}}$ (2), $\ce{[Ni(CO)4]}$ (0), $\ce{[Zn(NH3)4]^{2+}}$ (0), $\ce{[CoCl4]^{2-}}$ (3)`],
  ['4', r`$dsp^2$`, 'square planar', r`$\ce{[Ni(CN)4]^{2-}}$ (0), $\ce{[PtCl4]^{2-}}$ (0), $\ce{[Pt(NH3)2Cl2]}$ (0), $\ce{[Cu(NH3)4]^{2+}}$ (1)`],
  ['5', r`$dsp^3$`, 'trigonal bipyramidal', r`$\ce{Fe(CO)5}$ (0)`],
  ['6', r`$d^2sp^3$ (inner, low spin)`, 'octahedral', r`$\ce{[Co(NH3)6]^{3+}}$ (0), $\ce{[Fe(CN)6]^{4-}}$ (0), $\ce{[Fe(CN)6]^{3-}}$ (1), $\ce{[Cr(NH3)6]^{3+}}$ (3)`],
  ['6', r`$sp^3d^2$ (outer, high spin)`, 'octahedral', r`$\ce{[CoF6]^{3-}}$ (4), $\ce{[Fe(H2O)6]^{2+}}$ (4), $\ce{[FeF6]^{3-}}$ (5), $\ce{[Mn(H2O)6]^{2+}}$ (5)`]])}
${grid(2,
  PTS('Rules that decide it', [
    r`$\ce{Cr^{3+}}$ ($d^3$) and $\ce{Ni^{2+}}$ ($d^8$) octahedral complexes have the same number of unpaired electrons for any ligand ($3$ and $2$); octahedral $\ce{Ni^{2+}}$ is always $sp^3d^2$.`,
    r`$\ce{Pd(II)}$, $\ce{Pt(II)}$, $\ce{Au(III)}$ ($d^8$, $4d$/$5d$) are square planar even with weak ligands.`,
    r`$\ce{NH3}$ gives an inner-orbital complex with $\ce{Co^{3+}}$ but outer-orbital ones with $\ce{Co^{2+}}$ and $\ce{Ni^{2+}}$.`]),
  box('trap', 'Trap', r`<p>$\ce{[Ni(CO)4]}$ is tetrahedral $sp^3$, diamagnetic (Ni(0), $3d^{10}$); $\ce{[Ni(CN)4]^{2-}}$ is square planar $dsp^2$, diamagnetic; $\ce{[NiCl4]^{2-}}$ is tetrahedral and paramagnetic. Tetrahedral complexes are never low spin.</p>`))}
${grid(2,
  QC(r`Hybridisation and magnetic moment of $\ce{[CoF6]^{3-}}$ and $\ce{[Co(NH3)6]^{3+}}$.`, r`Both $\ce{Co^{3+}}$ ($d^6$). $\ce{F-}$ weak: $sp^3d^2$, $4$ unpaired, $4.90$ BM. $\ce{NH3}$ strong: $d^2sp^3$, $0$ unpaired, diamagnetic.`),
  QC(r`Match $\ce{K2[Ni(CN)4]}$, $\ce{[Ni(CO)4]}$, $\ce{[Co(NH3)6]Cl3}$, $\ce{Na3[CoF6]}$ with $sp^3$, $sp^3d^2$, $dsp^2$, $d^2sp^3$.`, r`$dsp^2$; $sp^3$; $d^2sp^3$; $sp^3d^2$.`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Crystal field theory')}
${SPLIT(G.splitting, [C(r`<ul class="cl">
<li>Ligands are treated as point charges. In a <b>spherical</b> field the five $d$ orbitals stay degenerate; in an <b>octahedral</b> field the $e_g$ orbitals ($d_{x^2-y^2}$, $d_{z^2}$) point at the ligands and rise ($+0.6\Delta_o$), while $t_{2g}$ ($d_{xy}$, $d_{yz}$, $d_{xz}$) lie between them and fall ($-0.4\Delta_o$).</li>
<li>In a <b>tetrahedral</b> field the pattern is inverted ($e$ below, $t_2$ above) and smaller: $\Delta_t=\tfrac49\Delta_o$, so tetrahedral complexes are always high spin.</li>
</ul>`)].join(''), 96)}
${G.spin_w}
${grid(3,
  F('CFSE (octahedral)', r`$\text{CFSE}=(-0.4\,n_{t_{2g}}+0.6\,n_{e_g})\Delta_o$`, r`plus $mP$ for the extra electron pairs formed; negative means stabilisation`),
  F('Spin rule', r`$\Delta_o\lt P$: high spin; $\Delta_o\gt P$: low spin`, r`only for $d^4$ to $d^7$ octahedral complexes; $P$ is the pairing energy`),
  F('Tetrahedral', r`$\text{CFSE}=(-0.6\,n_e+0.4\,n_{t_2})\Delta_t$`, r`$\Delta_t=\tfrac49\Delta_o$; always high spin`))}
${T(r`Octahedral CFSE and unpaired electrons (in units of $\Delta_o$, pairing energy omitted)`, ['$d^n$', 'High spin', 'Unpaired', 'Low spin', 'Unpaired'], [
  ['$d^1$, $d^2$, $d^3$', '$-0.4,-0.8,-1.2$', '1, 2, 3', 'same', 'same'],
  ['$d^4$', '$-0.6$ ($t_{2g}^3e_g^1$)', '4', '$-1.6$ ($t_{2g}^4$)', '2'],
  ['$d^5$', '$0$ ($t_{2g}^3e_g^2$)', '5', '$-2.0$ ($t_{2g}^5$)', '1'],
  ['$d^6$', '$-0.4$ ($t_{2g}^4e_g^2$)', '4', '$-2.4$ ($t_{2g}^6$)', '0'],
  ['$d^7$', '$-0.8$ ($t_{2g}^5e_g^2$)', '3', '$-1.8$ ($t_{2g}^6e_g^1$)', '1'],
  ['$d^8$, $d^9$, $d^{10}$', '$-1.2,-0.6,0$', '2, 1, 0', 'same', 'same']])}
${SPLIT(G.spectro, [PTS(r`What increases $\Delta_o$`, [
    r`The ligand: the spectrochemical series (strong field to the right).`,
    r`The metal oxidation state: $\ce{M^{3+}}\gt\ce{M^{2+}}$ for the same ligand.`,
    r`Down a group: $3d\lt4d\lt5d$, so $4d$ and $5d$ complexes are nearly always low spin.`])].join(''), 96)}
${box('why', 'Why it works', r`<p>A stronger ligand repels the $e_g$ electrons more, so the gap $\Delta_o$ grows; once $\Delta_o\gt P$ it is cheaper to pair electrons in $t_{2g}$ than to place them in $e_g$. Aqua complexes of $3d$ $\ce{M^{2+}}$ are high spin; $\ce{Co^{3+}}$ complexes with $\ce{NH3}$, $\ce{CN-}$, en are low spin.</p>`)}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Colour, carbonyls and applications')}
${SPLIT(G.colourWheel_s, [C(r`<ul class="cl">
<li>The colour of a complex arises from $d$-$d$ transitions ($t_{2g}\to e_g$): it absorbs light of energy $\Delta_o=hc/\lambda$ and shows the <b>complement</b>. $\ce{[Ti(H2O)6]^{3+}}$ absorbs near $498$ nm (blue-green) and looks violet; $\Delta_o=\dfrac{N_Ahc}{\lambda}=\dfrac{1.196\times10^5}{498}=240$ kJ mol$^{-1}$.</li>
<li>A stronger ligand gives a larger $\Delta_o$ and a <b>shorter</b> wavelength absorbed. With no ligand there is no splitting: anhydrous $\ce{CuSO4}$ is white, $\ce{CuSO4.5H2O}$ is blue. Colourless when $d^0$ or $d^{10}$ (no $d$-$d$ transition).</li>
<li>Stepwise addition of en to $\ce{[Ni(H2O)6]^{2+}}$ (green): pale blue, blue-purple, violet $\ce{[Ni(en)3]^{2+}}$. $\ce{[Co(H2O)6]^{2+}}$ is pink; $\ce{[CoCl4]^{2-}}$ blue.</li>
</ul>`)].join(''), 62)}
${SPLIT(G.synergic_s, [DEF('Metal carbonyls and synergic bonding', r`CO donates a lone pair from C to the metal (a $\sigma$ bond) and the metal donates $d$ electrons back into the empty $\pi^*$ orbital of CO ($\pi$ back-donation). Each strengthens the other, so the M$-$C bond order rises and the C$-$O bond order falls (the C$-$O stretch is below that of free CO, $2143$ cm$^{-1}$).`),
  PTS('Shapes', [
    r`$\ce{Ni(CO)4}$ tetrahedral; $\ce{Fe(CO)5}$ trigonal bipyramidal; $\ce{Cr(CO)6}$ octahedral.`,
    r`$\ce{Mn2(CO)10}$: two square pyramids joined by an $\ce{Mn-Mn}$ bond, no bridging CO. $\ce{Co2(CO)8}$ ($\ce{Co-Co}$ + $2$ bridging CO, solid) and $\ce{Fe2(CO)9}$ ($3$ bridging CO) have bridging carbonyls.`])].join(''), 62)}
${T('Stability and uses', ['Topic', 'Fact or reaction'], [
  ['stability constant', r`$\beta_n=K_1K_2\cdots K_n$, $\log\beta_n=\sum\log K_i$; the larger $\beta$ the more stable; chelates have large $\beta$`],
  ['gold, silver extraction', r`$\ce{4Au + 8CN- + 2H2O + O2 -> 4[Au(CN)2]- + 4OH-}$; $\ce{2[Au(CN)2]- + Zn -> [Zn(CN)4]^{2-} + 2Au}$`],
  ['Mond process', r`$\ce{Ni + 4CO -> Ni(CO)4}$ ($330$ to $350$ K), decomposed at $450$ to $470$ K to pure Ni`],
  ['photography (fixing)', r`$\ce{AgBr + 2Na2S2O3 -> Na3[Ag(S2O3)2] + NaBr}$`],
  ['qualitative tests', r`$\ce{Ni^{2+}}$ + dmg: red $\ce{[Ni(dmg)2]}$; $\ce{Cu^{2+}}$ + excess $\ce{NH3}$: deep blue $\ce{[Cu(NH3)4]^{2+}}$; $\ce{Fe^{3+}}$ + $\ce{[Fe(CN)6]^{4-}}$: Prussian blue; $\ce{Fe^{3+}}$ + $\ce{SCN-}$: blood red`],
  ['biology and medicine', r`chlorophyll (Mg), haemoglobin (Fe), vitamin $\ce{B12}$ (Co); cisplatin $\ce{cis-[Pt(NH3)2Cl2]}$ against tumours; EDTA for lead poisoning, desferrioxamine for iron; EDTA titration for water hardness`],
  ['catalysis', r`Wilkinson's catalyst $\ce{[(Ph3P)3RhCl]}$ hydrogenates alkenes`]])}
${grid(2,
  box('key', 'Key idea', r`<p>Everything in this chapter follows from the metal's $d^n$ count, the ligand field strength and the geometry: first the ligand strength decides high or low spin, then the spin gives the unpaired count (magnetic moment) and the hybridisation (VBT), and $\Delta_o$ gives the colour.</p>`),
  QC(r`Spin-only moments of $\ce{[Fe(H2O)6]^{2+}}$, $\ce{[Fe(CN)6]^{4-}}$, $\ce{[Cu(H2O)6]^{2+}}$, $\ce{[Mn(H2O)6]^{2+}}$.`, r`$4.90$ ($d^6$ HS), $0$ ($d^6$ LS), $1.73$ ($d^9$), $5.92$ ($d^5$ HS).`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex('Silver chloride', r`<p>$100$ mL of $0.05$ M $\ce{[Cr(H2O)4Cl2]Cl}$ is treated with excess $\ce{AgNO3}$. Moles of $\ce{AgCl}$?</p>`, r`only the outer $\ce{Cl-}$ precipitates: $0.1\times0.05\times1=5\times10^{-3}$ mol`),
  ex('Oxidation state', r`<p>Oxidation state and $d^n$ of the metal in $\ce{[Co(NH3)4Cl2]+}$ and $\ce{K3[Fe(CN)6]}$.</p>`, r`$x+0-2=+1$: $\ce{Co}$ $+3$, $d^6$; $x-6=-3$: $\ce{Fe}$ $+3$, $d^5$`))}
${grid(2,
  ex('CFSE', r`<p>CFSE (units $\Delta_o$, ignore $P$) of $\ce{[Fe(H2O)6]^{2+}}$ and $\ce{[Fe(CN)6]^{4-}}$.</p>`, r`$d^6$: HS $t_{2g}^4e_g^2$: $-1.6+1.2=-0.4$; LS $t_{2g}^6$: $-2.4$`),
  ex('Colour', r`<p>Which absorbs the shorter wavelength: $\ce{[Co(NH3)6]^{3+}}$ or $\ce{[CoF6]^{3-}}$?</p>`, r`$\ce{NH3}$ is the stronger ligand, larger $\Delta_o$, higher energy, shorter $\lambda$: $\ce{[Co(NH3)6]^{3+}}$`))}
${grid(2,
  ex('Isomer count', r`<p>Total stereoisomers of $\ce{[Co(en)2Cl2]^+}$ and of $\ce{[Co(NH3)3Cl3]}$.</p>`, r`$\ce{[Co(en)2Cl2]^+}$: $\ce{M(AA)2B2}$: cis ($2$ enantiomers) + trans $=3$; $\ce{MA3B3}$: fac + mer $=2$`),
  ex('Hybridisation', r`<p>Hybridisation and magnetism of $\ce{[Ni(CN)4]^{2-}}$ and $\ce{[NiCl4]^{2-}}$.</p>`, r`$\ce{Ni^{2+}}$ $d^8$: CN$^-$ strong, pairs up: $dsp^2$, square planar, diamagnetic; $\ce{Cl-}$ weak: $sp^3$, tetrahedral, $2$ unpaired ($2.83$ BM)`))}
${grid(2,
  ex('Magnetic moment', r`<p>Spin-only $\mu$ of $\ce{[Co(H2O)6]^{2+}}$ and of $\ce{[Cr(H2O)6]^{2+}}$.</p>`, r`$\ce{Co^{2+}}$ $d^7$ (HS): $3$ unpaired, $3.87$ BM; $\ce{Cr^{2+}}$ $d^4$ (HS): $4$, $4.90$ BM`),
  ex('Name the complex', r`<p>Name $\ce{[Co(NH3)5(NO2)]Cl2}$ and $\ce{K2[PtCl4]}$.</p>`, r`pentaamminenitrito-N-cobalt(III) chloride (charge: $x+0-1=+2$, $x=3$); potassium tetrachloridoplatinate(II)`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Find the oxidation state and $d^n$ first. Strong or weak field ligand? Which geometry (CN $4$ or $6$)? Does the question want hybridisation, spin-only moment, CFSE, colour or isomer count?</p>`)}
<ul class="check">
  <li>Primary valency = oxidation state (ionisable), secondary = CN; $\ce{AgCl}$ moles = $\ce{Cl-}$ outside the bracket; EAN $=Z-ox+2\,CN$; naming: ligands alphabetical, metal -ate if anionic, Roman numeral.</li>
  <li>Isomers: ionisation, linkage (ambidentate), coordination, hydrate; $\ce{MA4B2}$ cis/trans; $\ce{MA3B3}$ fac/mer; $\ce{M(AA)3}$ and cis-$\ce{M(AA)2X2}$ optically active; tetrahedral: none geometrical.</li>
  <li>VBT: $sp^3$ tetrahedral, $dsp^2$ square planar, $d^2sp^3$ inner (low spin), $sp^3d^2$ outer (high spin); $\ce{[Ni(CO)4]}$ $sp^3$, $\ce{[Ni(CN)4]^{2-}}$ $dsp^2$, $\ce{[Co(NH3)6]^{3+}}$ and $\ce{[Fe(CN)6]^{4-}}$ diamagnetic.</li>
  <li>CFT: $t_{2g}$ at $-0.4\Delta_o$, $e_g$ at $+0.6\Delta_o$; $\Delta_t=\frac49\Delta_o$; $\Delta_o\gt P$ low spin; $\mu=\sqrt{n(n+2)}$; spectrochemical: $\ce{I-}\lt\ce{Br-}\lt\ce{Cl-}\lt\ce{F-}\lt\ce{OH-}\lt\ce{H2O}\lt\ce{NH3}\lt\text{en}\lt\ce{CN-}\lt\ce{CO}$.</li>
  <li>Colour is the complement of the absorbed light; stronger ligand gives shorter $\lambda$ absorbed; CO bonds by $\sigma$ donation and $\pi$ back-donation; bridging CO in $\ce{Co2(CO)8}$ and $\ce{Fe2(CO)9}$, not in $\ce{Mn2(CO)10}$.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Coordination Compounds', meta })
