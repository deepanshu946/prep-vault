// JEE Main Chemistry, Chemical Bonding and Molecular Structure: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/chemical-bonding --dpi 55
// Sources: Opus brief chem/chemical-bonding.md + Haiku notes chemical-bonding-concepts.md. Every MO row (bond order, unpaired electrons), every lone-pair / steric-number count and every example number was recomputed in Python (tools/notes/out/_calc3.py).
// Left off (marked `verify` in the brief): Pauling's electronegativity-from-bond-energy formula and the exp(-chi^2/4) ionic-character formula, radius-ratio rules, Born-Lande equation, XeF_n preparation conditions, Bent's rule; metallic bonding is a short note.
// Corrected: steric number is written as sigma bonds + lone pairs with lone pairs = (V - charge - electrons used)/2 (terminal O and S use 2 electrons of the central atom), which removes the "O counts as 0" convention of the notes.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-chemical-bonding.mjs'
import * as X from './figs/chem-bonding-extra.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Why atoms bond and what the molecule looks like: Lewis structures, formal charge and resonance, ionic bonds with lattice enthalpy and Fajans\' rules, VSEPR shapes and hybridisation, molecular orbital theory for diatomics, dipole moments and hydrogen bonding. Each idea is explained first, then the tables, shortcuts and traps.',
  refs: ['NCERT XI · Chemical Bonding and Molecular Structure'],
  scope: 'Kossel-Lewis approach · ionic bond and lattice enthalpy · covalent bond, electronegativity, Fajans\' rule, dipole moment · VSEPR shapes · valence bond theory, hybridisation involving s, p and d orbitals, resonance · molecular orbital theory, bond order, magnetism · hydrogen bonding · elementary metallic bonding.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Covalent bond: Lewis structures, formal charge, resonance')}
${C(r`<ul class="cl">
<li>Atoms bond to reach a stable noble-gas arrangement of valence electrons (the <b>octet</b>, $2$ for H). <b>Ionic</b> bonds come from complete transfer of electrons, <b>covalent</b> bonds from sharing of electron pairs; a <b>coordinate</b> bond is a shared pair that both come from one atom ($\ce{NH4+}$, the adduct $\text{H}_3\text{N}\to\text{BF}_3$).</li>
<li>In a Lewis structure each shared pair is a bond and each unshared pair a lone pair. More shared pairs between two atoms means a <b>shorter, stronger</b> bond: bond length $\ce{C-C}\gt\ce{C=C}\gt\ce{C#C}$ ($154$, $134$, $120$ pm).</li>
</ul>`)}
${grid(3,
  F('Formal charge', r`$FC=V-L-\dfrac B2$`, r`$V$ valence electrons of the free atom, $L$ non-bonding electrons, $B$ bonding electrons; the charges add up to the charge of the species`),
  F('Bond order from resonance', r`$BO=\dfrac{\text{bonds in one structure}}{\text{equivalent positions}}$`, r`all bonds of a hybrid are equal and fractional; $\ce{CO3^{2-}}$: $4$ bonds over $3$ positions $=1.33$`),
  F('Bond enthalpy trends', r`$BO\uparrow\Rightarrow$ length $\downarrow$, energy $\uparrow$`, r`H$-$F $\gt$ H$-$Cl $\gt$ H$-$Br $\gt$ H$-$I; but $\ce{F2}$ ($158$) $\lt$ $\ce{Cl2}$ ($242$) because lone pairs on small F repel`))}
${grid(2,
  T('Resonance: bond orders', ['Species', 'Structures', 'Bond order'], [
    [r`$\ce{O3}$, $\ce{NO2-}$, $\ce{SO2}$`, '2', '1.5'],
    [r`$\ce{CO3^{2-}}$, $\ce{NO3-}$, $\ce{SO3}$`, '3', '1.33'],
    [r`$\ce{SO4^{2-}}$`, '6 (d-orbital forms)', '1.5'],
    [r`$\ce{PO4^{3-}}$`, '4', '1.25'],
    [r`$\ce{ClO4-}$`, '4', '1.75'],
    ['benzene C$-$C', '2 (Kekulé)', '1.5']]),
  VS({ title: 'Octet rule exceptions', items: [
      r`<b>Electron-deficient</b>: $\ce{BeCl2}$ ($4$ e$^-$), $\ce{BF3}$ ($6$), $\ce{AlCl3}$ (dimerises to $\ce{Al2Cl6}$ through bridging Cl).`,
      r`<b>Odd-electron</b>: $\ce{NO}$, $\ce{NO2}$, $\ce{ClO2}$.`] },
    { title: 'Expanded octet', items: [
      r`Only for period $3$ and below (they have d orbitals): $\ce{PCl5}$, $\ce{SF6}$, $\ce{XeF4}$, $\ce{IF7}$.`,
      r`Period-$2$ atoms cannot expand: $\ce{NCl5}$ and $\ce{OF6}$ do not exist.`] }))}
${T('Bond parameters', ['Parameter', 'Meaning'], [
  ['bond length', r`distance between the nuclei; covalent radius $\lt$ van der Waals radius of the same atom`],
  ['bond angle', 'angle between two bonds at an atom; fixed by electron-pair repulsion'],
  ['bond enthalpy', r`energy to break one mole of the bond in gaseous molecules, in kJ mol$^{-1}$; for polyatomics the average over equivalent bonds`],
  ['bond order', r`number of bonds between two atoms ($1,2,3$; fractional in resonance hybrids and in MO theory)`]])}
${grid(2,
  box('key', 'Key idea', r`<p>Choose the best Lewis structure by formal charge: small charges, negative charge on the more electronegative atom, no adjacent like charges. Ozone: central O $+1$, one terminal O $-1$, the other $0$; sum $0$.</p>`),
  box('trap', 'Trap', r`<p>Resonance structures are not different molecules in equilibrium: the real molecule is one hybrid, lower in energy than any single structure, with <b>equal</b> bond lengths. Formal charge is bookkeeping, not the real charge.</p>`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Ionic bond, lattice enthalpy and Fajans\' rules')}
${SPLIT(X.bornHaber, [DEF('Lattice enthalpy $U$', r`The energy released when one mole of an ionic solid forms from its gaseous ions, $\ce{Na+(g) + Cl-(g) -> NaCl(s)}$ (quoted as a positive magnitude, NaCl $\approx787$ kJ mol$^{-1}$). It is the main reason ionic compounds form even though ionisation costs energy.`),
  F('Trend', r`$U\propto\dfrac{z^+z^-}{r^++r^-}$`, r`rises with ionic charge, falls with ionic size: $\ce{MgO}$ ($\approx3800$) $\gg$ $\ce{LiF}$ ($1037$) $\gt$ $\ce{NaCl}$ ($787$)`),
  F('Born-Haber (NaCl type)', r`$\Delta_fH=\Delta_{sub}H+IE+\tfrac12\Delta_{diss}H+\Delta_{eg}H-U$`, r`Hess's law around the cycle; $U$ positive, $\Delta_{eg}H$ negative for Cl`)].join(''), 96)}
${T('Born-Haber steps for NaCl (kJ mol$^{-1}$)', ['Step', 'Equation', r`$\Delta H$`], [
  ['sublimation of Na', r`$\ce{Na(s) -> Na(g)}$`, '$+108$'],
  ['ionisation of Na', r`$\ce{Na(g) -> Na+(g) + e-}$`, '$+496$'],
  [r`half dissociation of Cl$_2$`, r`$\ce{1/2Cl2(g) -> Cl(g)}$`, '$+121$'],
  ['electron gain of Cl', r`$\ce{Cl(g) + e- -> Cl-(g)}$`, '$-349$'],
  ['lattice formation', r`$\ce{Na+(g) + Cl-(g) -> NaCl(s)}$`, '$-787$'],
  ['overall', r`$\ce{Na(s) + 1/2Cl2(g) -> NaCl(s)}$`, '$-411$']], r`$108+496+121-349-787=-411$. The second electron gain of oxygen, $\ce{O-(g) + e- -> O^{2-}(g)}$, is <b>endothermic</b> (repulsion), yet $\ce{MgO}$ forms because $U$ is huge.`)}
${grid(2,
  VS({ title: "Fajans' rules: more covalent character", items: [
      r`<b>small, highly charged cation</b> (it polarises the anion): $\ce{Li+}\gt\ce{Na+}$, $\ce{Al^{3+}}\gt\ce{Mg^{2+}}$`,
      r`<b>large, highly charged anion</b> (easily polarised): $\ce{I-}\gt\ce{Cl-}$, $\ce{S^{2-}}\gt\ce{O^{2-}}$`,
      r`cation with an <b>18-electron</b> (pseudo-noble-gas) shell: $\ce{Cu+}$, $\ce{Ag+}$ more than $\ce{Na+}$ of the same size`] },
    { title: 'Results to remember', items: [
      r`$\ce{LiCl}$ is more covalent than $\ce{NaCl}$; $\ce{AlCl3}$ is covalent; $\ce{AgI}$ is the least soluble silver halide; $\ce{LiI}$ dissolves in ethanol.`,
      r`Polarisation order of halides: $\ce{F-}\lt\ce{Cl-}\lt\ce{Br-}\lt\ce{I-}$, so ionic character $\ce{AgF}\gt\ce{AgCl}\gt\ce{AgBr}\gt\ce{AgI}$.`] }),
  T('Pauling electronegativity', ['Atom', r`$\chi$`, 'Atom', r`$\chi$`], [
    ['F', '4.0', 'C, S, I', '2.5'], ['O', '3.5', 'H, P', '2.1'], ['N, Cl', '3.0', 'Si', '1.8'], ['Br', '2.8', 'Na', '0.9']],
    r`Rises across a period, falls down a group; rises with $s$-character of the hybrid ($sp\gt sp^2\gt sp^3$) and with oxidation state. A larger difference means a more polar bond.`))}
${T('Ionic and covalent compounds compared', ['Property', 'Ionic', 'Covalent'], [
  ['bond', 'electrostatic, non-directional', 'shared pairs, directional'],
  ['state, melting point', 'hard crystalline solids, high m.p. and b.p. (strong lattice)', r`gases, liquids, soft solids, low m.p.; network solids ($\ce{SiO2}$, diamond) are the exception`],
  ['conduction', 'conduct when molten or dissolved (mobile ions), not as solids', 'poor conductors; graphite and acid solutions are exceptions'],
  ['solubility', 'soluble in polar solvents (water), not in non-polar', 'soluble in non-polar solvents; polar covalent ones dissolve in water'],
  ['reactions', 'fast, ion combination', 'slow, molecular, often need a catalyst']])}
${grid(2,
  box('key', 'Key idea', r`<p>Ionic versus covalent is a scale, not two boxes: no bond is $100\%$ ionic. Ionic character of an A$-$B bond rises with the electronegativity difference; Fajans' rules tell how an ionic bond turns covalent.</p>`),
  box('trap', 'Trap', r`<p>Lattice enthalpy goes <b>up</b> for higher charge and smaller ions; do not confuse it with hydration enthalpy or ionisation enthalpy. $\ce{NCl5}$ and $\ce{OF6}$ do not exist: period $2$ cannot expand its octet.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'VSEPR: shapes of molecules and ions')}
${DEF('VSEPR', r`Electron pairs (bond pairs and lone pairs) around the central atom repel and take positions of minimum repulsion, so the shape follows from the <b>steric number</b> $SN$ = $\sigma$ bonds + lone pairs on the central atom. Lone-pair repulsion is stronger: $lp\text{-}lp\gt lp\text{-}bp\gt bp\text{-}bp$, so lone pairs squeeze the bond angles.`)}
${STEPS('Shape in four steps', [
  r`Valence electrons $V$ of the central atom; add $1$ for each negative charge, subtract $1$ for each positive charge.`,
  r`Subtract the electrons used in bonds: $1$ per monovalent atom (H, halogen), $2$ per terminal O or S (whether drawn single or double bonded).`,
  r`Lone pairs $=\dfrac{\text{what is left}}{2}$; $SN=\sigma\ \text{bonds}+\text{lone pairs}$ ($\sigma$ bonds $=$ number of atoms attached).`,
  r`Read shape and hybridisation from the table below: $SN$ $2,3,4,5,6,7$ gives $sp,\ sp^2,\ sp^3,\ sp^3d,\ sp^3d^2,\ sp^3d^3$.`])}
${T('Shapes by steric number', ['SN', 'bp + lp', 'Shape', 'Hybrid', 'Examples'], [
  ['2', '2 + 0', 'linear', r`$sp$`, r`$\ce{BeCl2}$, $\ce{CO2}$, $\ce{HgCl2}$, $\ce{NO2+}$`],
  ['3', '3 + 0', 'trigonal planar', r`$sp^2$`, r`$\ce{BF3}$, $\ce{SO3}$, $\ce{NO3-}$, $\ce{CO3^{2-}}$`],
  ['3', '2 + 1', 'bent', r`$sp^2$`, r`$\ce{SO2}$, $\ce{O3}$, $\ce{NO2-}$`],
  ['4', '4 + 0', 'tetrahedral', r`$sp^3$`, r`$\ce{CH4}$, $\ce{NH4+}$, $\ce{SO4^{2-}}$, $\ce{ClO4-}$`],
  ['4', '3 + 1', 'trigonal pyramidal', r`$sp^3$`, r`$\ce{NH3}$, $\ce{PCl3}$, $\ce{H3O+}$, $\ce{ClO3-}$, $\ce{XeO3}$`],
  ['4', '2 + 2', 'bent', r`$sp^3$`, r`$\ce{H2O}$, $\ce{OF2}$, $\ce{H2S}$`],
  ['5', '5 + 0', 'trigonal bipyramidal', r`$sp^3d$`, r`$\ce{PCl5}$, $\ce{PF5}$, $\ce{Fe(CO)5}$`],
  ['5', '4 + 1', 'see-saw', r`$sp^3d$`, r`$\ce{SF4}$, $\ce{XeO2F2}$`],
  ['5', '3 + 2', 'T-shaped', r`$sp^3d$`, r`$\ce{ClF3}$, $\ce{BrF3}$`],
  ['5', '2 + 3', 'linear', r`$sp^3d$`, r`$\ce{XeF2}$, $\ce{I3-}$, $\ce{ICl2-}$`],
  ['6', '6 + 0', 'octahedral', r`$sp^3d^2$`, r`$\ce{SF6}$, $\ce{PF6-}$, $\ce{SiF6^{2-}}$`],
  ['6', '5 + 1', 'square pyramidal', r`$sp^3d^2$`, r`$\ce{BrF5}$, $\ce{IF5}$, $\ce{XeOF4}$`],
  ['6', '4 + 2', 'square planar', r`$sp^3d^2$`, r`$\ce{XeF4}$, $\ce{ICl4-}$, $\ce{BrF4-}$`],
  ['7', '7 + 0', 'pentagonal bipyramidal', r`$sp^3d^3$`, r`$\ce{IF7}$`],
  ['7', '6 + 1', 'distorted octahedral', r`$sp^3d^3$`, r`$\ce{XeF6}$`]])}
${X.vseprA}
${X.vseprB}
${grid(2,
  MEM(r`<p>Steric number $2,3,4,5,6$ gives line, triangle, tetrahedron, bipyramid, octahedron. Each lone pair replaces a bonded atom: $\ce{CH4}\to\ce{NH3}\to\ce{H2O}$ (tetrahedron to pyramid to bent); $\ce{PCl5}\to\ce{SF4}\to\ce{ClF3}\to\ce{XeF2}$; $\ce{SF6}\to\ce{BrF5}\to\ce{XeF4}$. Name the <b>shape</b> from the atoms only, the <b>geometry</b> from atoms plus lone pairs.</p>`),
  QC(r`Shape and hybridisation of $\ce{XeF4}$ and of $\ce{ClF3}$?`, r`$\ce{XeF4}$: $SN=4+2=6$, $sp^3d^2$, square planar. $\ce{ClF3}$: $SN=3+2=5$, $sp^3d$, T-shaped.`))}
${grid(2,
  T('Bond angle comparisons', ['Series', 'Angles (degrees)'], [
    [r`$\ce{NO2+}\gt\ce{NO2}\gt\ce{NO2-}$`, '180, 134, 115'],
    [r`$\ce{CH4}\gt\ce{NH3}\gt\ce{H2O}$`, '109.5, 107, 104.5'],
    [r`$\ce{NH3}\gt\ce{PH3}\gt\ce{AsH3}$`, '107, 93.5, 92'],
    [r`$\ce{H2O}\gt\ce{H2S}\gt\ce{H2Se}$`, '104.5, 92, 91'],
    [r`$\ce{NH3}\gt\ce{NF3}$`, '107, 102'],
    [r`$\ce{OF2}\lt\ce{H2O}\lt\ce{Cl2O}$`, '103, 104.5, 111']]),
  PTS('Reasons', [
    r`More lone pairs (or a lone pair instead of a bond pair) means a smaller angle.`,
    r`Down a group the central atom is bigger and hardly hybridises, so the angle falls towards $90^\circ$.`,
    r`Electronegative <b>ligands</b> pull the bonding pairs away from the central atom: the angle shrinks ($\ce{NF3}\lt\ce{NH3}$); electronegative <b>central atom</b>: the pairs are held near it and repel more, the angle rises.`,
    r`In trigonal bipyramids and their derivatives the lone pairs go in the <b>equatorial</b> positions; in square planar $\ce{XeF4}$ they are trans.`]))}
${grid(2,
  box('key', 'Key idea', r`<p>Isoelectronic species share a shape: $\ce{CO2}$, $\ce{NO2+}$, $\ce{N3-}$ are linear; $\ce{NH4+}$, $\ce{BF4-}$, $\ce{CH4}$ tetrahedral. $\ce{SF4}$, $\ce{ClF3}$, $\ce{XeF2}$ show how $1$, $2$, $3$ lone pairs turn a bipyramid into see-saw, T and linear.</p>`),
  box('trap', 'Trap', r`<p>Electron geometry is not molecular shape: $\ce{NH3}$ and $\ce{H2O}$ are both tetrahedral in electron geometry. $\ce{XeOF4}$ is $SN=6$ with one lone pair (square pyramid), not octahedral. Hybridisation describes the central atom only.</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Valence bond theory and hybridisation')}
${SPLIT(G.overlapTypes, [DEF('Valence bond theory', r`A covalent bond forms when half-filled orbitals of two atoms overlap with opposite spins; the greater the overlap, the stronger the bond. <b>Sigma ($\sigma$)</b> bonds come from end-on overlap along the bond axis (free rotation); <b>pi ($\pi$)</b> bonds from sideways overlap of parallel p orbitals above and below the axis (a nodal plane contains the axis; rotation is blocked).`),
  PTS('Counting', [
    r`Single bond: $1\sigma$; double: $1\sigma+1\pi$; triple: $1\sigma+2\pi$. A $\sigma$ bond is stronger than a $\pi$ bond.`,
    r`Ethane $7\sigma$; ethene $5\sigma,1\pi$; ethyne $3\sigma,2\pi$; benzene $12\sigma,3\pi$; allene $\ce{CH2=C=CH2}$ $6\sigma,2\pi$; hex-1,3-dien-5-yne $11\sigma,4\pi$.`])].join(''), 96)}
${DEF('Hybridisation', r`The mixing of atomic orbitals of one atom (of similar energy) into the same number of <b>equivalent hybrid orbitals</b> that point to the corners of a regular figure and overlap better than pure orbitals. The number of hybrids equals the steric number.`)}
${T('Hybridisation and its consequences (carbon)', ['Hybrid', 'Geometry', '% s', 'Example', 'C$-$H bond (pm)', 'C$-$C (pm)'], [
  [r`$sp$`, r`linear, $180^\circ$`, '50', r`$\ce{C2H2}$, $\ce{BeCl2}$`, '106', '120 (triple)'],
  [r`$sp^2$`, r`trigonal planar, $120^\circ$`, '33.3', r`$\ce{C2H4}$, $\ce{BF3}$, benzene`, '108', '134 (double)'],
  [r`$sp^3$`, r`tetrahedral, $109.5^\circ$`, '25', r`$\ce{CH4}$, $\ce{C2H6}$`, '109', '154 (single)']],
  r`More $s$-character gives a shorter, stronger bond and a more electronegative carbon: acidity of C$-$H, $\ce{HC#CH}\gt\ce{H2C=CH2}\gt\ce{H3C-CH3}$.`)}
${T('Which d orbitals are used', ['Hybrid', 'Orbitals mixed', 'Example'], [
  [r`$sp^3d$`, r`$s$, three $p$, $d_{z^2}$`, r`$\ce{PCl5}$ (trigonal bipyramidal)`],
  [r`$sp^3d^2$`, r`$s$, three $p$, $d_{z^2}$, $d_{x^2-y^2}$`, r`$\ce{SF6}$ (octahedral)`],
  [r`$dsp^2$`, r`$(n-1)d_{x^2-y^2}$, $s$, two $p$`, r`$\ce{[Ni(CN)4]^{2-}}$, $\ce{PtCl4^{2-}}$ (square planar)`],
  [r`$sp^3d^3$`, r`$s$, three $p$, three $d$`, r`$\ce{IF7}$ (pentagonal bipyramidal)`]])}
${grid(2,
  F('Counting hybridisation', r`$SN=\sigma\text{ bonds}+\text{lone pairs}$`, r`each $\pi$ bond uses an unhybridised p orbital, so it does not change $SN$: $\ce{CH2=CH2}$ carbon has $SN=3$, $sp^2$`),
  box('trap', 'Trap', r`<p>$d$ orbitals are involved only for period $3$ and below ($\ce{SF6}$, $\ce{PCl5}$). In $\ce{PH3}$ and $\ce{H2S}$ the angle is near $90^\circ$: little or no hybridisation. $\ce{PtCl4^{2-}}$ and $\ce{XeF4}$ are square planar.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Molecular orbital theory')}
${C(r`<ul class="cl">
<li>Atomic orbitals combine (<b>LCAO</b>) into molecular orbitals that belong to the whole molecule: adding the waves gives a lower-energy <b>bonding</b> MO ($\sigma$, $\pi$), subtracting them gives a higher-energy <b>antibonding</b> MO ($\sigma^*$, $\pi^*$, with an extra nodal plane between the nuclei). $n$ atomic orbitals give $n$ molecular orbitals.</li>
<li>Electrons fill the MOs by the Aufbau, Pauli and Hund rules. A molecule is stable if $N_b\gt N_a$.</li>
</ul>`)}
${grid(2,
  F('Bond order', r`$BO=\dfrac{N_b-N_a}{2}$`, r`$N_b$, $N_a$ electrons in bonding and antibonding MOs; $BO=0$ means no molecule ($\ce{He2}$, $\ce{Be2}$, $\ce{Ne2}$)`),
  F('Magnetism', r`$\mu=\sqrt{n(n+2)}$ BM`, r`$n$ unpaired electrons: any unpaired electron means paramagnetic; none means diamagnetic`))}
${SPLIT(G.moDiagrams, [PTS('Order of the MOs', [
    r`Up to $14$ electrons ($\ce{B2}$, $\ce{C2}$, $\ce{N2}$ and lighter): s-p mixing puts $\pi2p$ <b>below</b> $\sigma2p_z$: $\sigma1s\lt\sigma^*1s\lt\sigma2s\lt\sigma^*2s\lt\pi2p_{x,y}\lt\sigma2p_z\lt\pi^*2p_{x,y}\lt\sigma^*2p_z$.`,
    r`More than $14$ electrons ($\ce{O2}$, $\ce{F2}$, $\ce{Ne2}$ and their ions): $\sigma2p_z$ is <b>below</b> the $\pi2p$ pair.`,
    r`The $\pi$ and $\pi^*$ pairs are degenerate: electrons go in singly first (Hund), which is why $\ce{B2}$ and $\ce{O2}$ are paramagnetic.`,
    r`$\ce{N2}$: $\sigma2s^2\,\sigma^*2s^2\,\pi2p^4\,\sigma2p^2$, $BO=3$.`])].join(''), 96)}
${T('Homonuclear and isoelectronic species (all electrons counted)', ['Electrons', 'Species', 'BO', 'Magnetism'], [
  ['1, 2', r`$\ce{H2+}$, $\ce{H2}$`, '0.5, 1', 'para, dia'],
  ['3, 4', r`$\ce{He2+}$, $\ce{He2}$`, '0.5, 0', r`para; $\ce{He2}$ does not exist`],
  ['6, 8', r`$\ce{Li2}$, $\ce{Be2}$`, '1, 0', r`dia; $\ce{Be2}$ unstable`],
  ['10', r`$\ce{B2}$`, '1', 'para (2 unpaired)'],
  ['12', r`$\ce{C2}$`, '2', r`dia (two $\pi$ bonds, no $\sigma$)`],
  ['13', r`$\ce{C2-}$, $\ce{N2+}$`, '2.5', 'para'],
  ['14', r`$\ce{N2}$, CO, $\ce{CN-}$, $\ce{NO+}$, $\ce{C2^{2-}}$`, '3', 'dia'],
  ['15', r`$\ce{N2-}$, NO, $\ce{O2+}$`, '2.5', 'para'],
  ['16', r`$\ce{O2}$, $\ce{N2^{2-}}$`, '2', 'para (2 unpaired)'],
  ['17', r`$\ce{O2-}$ (superoxide)`, '1.5', 'para'],
  ['18', r`$\ce{O2^{2-}}$ (peroxide), $\ce{F2}$`, '1', 'dia'],
  ['20', r`$\ce{Ne2}$`, '0', 'does not exist']], r`Bond length $\propto1/BO$: $\ce{O2+}\lt\ce{O2}\lt\ce{O2-}\lt\ce{O2^{2-}}$ ($BO$ $2.5,2,1.5,1$). Isoelectronic species have the same bond order and magnetism.`)}
${grid(2,
  box('key', 'Key idea', r`<p>Do MO questions in this order: total electrons (add for $-$ charge, remove for $+$); pick the MO order (up to $14$ or more); fill with Hund; then $BO$, unpaired count, bond-length order.</p>`),
  box('trap', 'Trap', r`<p>$\ce{O2}$ is paramagnetic though its Lewis structure shows none unpaired; $\ce{B2}$ is paramagnetic <b>because of</b> s-p mixing; $\ce{C2}$ has two $\pi$ bonds and no $\sigma$ bond. Removing an electron from $\ce{O2}$ raises the bond order ($\ce{O2+}$ $2.5$); from $\ce{N2}$ it lowers it.</p>`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Dipole moment and polarity')}
${SPLIT(G.dipoleVectors, [DEF('Dipole moment', r`A polar bond has a dipole moment $\mu=q\times d$ (charge times separation), a vector pointing towards the more electronegative atom. The molecular moment is the <b>vector sum</b> of the bond moments (and lone-pair moments): symmetric shapes cancel to zero. Units: debye, $1$ D $=3.336\times10^{-30}$ C m.`)].join('') + F('Resultant', r`$\mu=\sqrt{\mu_1^2+\mu_2^2+2\mu_1\mu_2\cos\theta}$`, r`two equal moments at angle $\theta$: $\mu=2\mu_1\cos\dfrac\theta2$`), 96)}
${grid(2,
  F('Percent ionic character', r`$\%\,\text{ionic}=\dfrac{\mu_{obs}}{e\,d}\times100$`, r`$e\,d$ for $100\%$ ionic ($e=4.8\times10^{-10}$ esu, $d$ in cm; divide by $10^{-18}$ to get D)`),
  T('Zero and non-zero moments', ['Zero', 'Non-zero (D)'], [
    [r`$\ce{CO2}$, $\ce{BF3}$, $\ce{CH4}$, $\ce{CCl4}$`, r`$\ce{H2O}$ 1.85, $\ce{NH3}$ 1.47`],
    [r`$\ce{PCl5}$, $\ce{SF6}$, $\ce{XeF2}$, $\ce{XeF4}$`, r`$\ce{NF3}$ 0.23, $\ce{CHCl3}$ 1.0`],
    ['trans-1,2-dichloroethene, p-dichlorobenzene', r`cis-isomer 1.9; o- $\gt$ m- ($2.5$, $1.5$)`],
    [r`$\ce{BeCl2}$ (linear)`, r`HF 1.9, HCl 1.0, HBr 0.8, HI 0.4`]]))}
${grid(2,
  box('key', 'Key idea', r`<p>$\ce{NH3}$ ($1.47$ D) is much more polar than $\ce{NF3}$ ($0.23$ D): in $\ce{NH3}$ the N$-$H bond moments point towards N, <b>along</b> the lone-pair moment; in $\ce{NF3}$ the N$-$F moments point to F, <b>against</b> it.</p>`),
  box('trap', 'Trap', r`<p>Polar bonds do not make a polar molecule ($\ce{CO2}$, $\ce{CCl4}$, $\ce{BF3}$ are non-polar); lone pairs can. Draw the arrows to the more electronegative atom before adding vectors.</p>`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Hydrogen bonding and metallic bonding')}
${C(r`<ul class="cl">
<li>A <b>hydrogen bond</b> is the attraction between H, covalently bonded to a small highly electronegative atom (F, O, N), and a lone pair on another such atom: $\ce{X-H\cdots Y}$, about $10$ to $40$ kJ mol$^{-1}$, far weaker than a covalent bond but much stronger than van der Waals forces. Strength $\ce{F-H\cdots F}\gt\ce{O-H\cdots O}\gt\ce{N-H\cdots N}$.</li>
<li><b>Intermolecular</b> H-bonds link different molecules (water, HF chains, carboxylic acid dimers, p-nitrophenol) and raise boiling point, viscosity and solubility in water; <b>intramolecular</b> H-bonds close a ring inside one molecule (o-nitrophenol, salicylaldehyde) and lower boiling point and water solubility.</li>
</ul>`)}
${grid(2,
  T('Boiling points and H-bonding', ['Comparison', 'Reason'], [
    [r`$\ce{H2O}\gt\ce{HF}\gt\ce{NH3}$ (each far above its group)`, 'each water molecule can form up to four H-bonds (two as donor, two as acceptor)'],
    [r`$\ce{H2S}\lt\ce{H2Se}\lt\ce{H2Te}\ll\ce{H2O}$`, 'van der Waals rise with mass; only water is H-bonded'],
    [r`$\ce{PH3}\lt\ce{AsH3}\lt\ce{SbH3}$, $\ce{NH3}$ highest`, r`size for the heavier three; H-bonding for $\ce{NH3}$`],
    [r`p-nitrophenol $\gt$ o-nitrophenol`, 'intermolecular versus intramolecular']]),
  PTS('Other consequences', [
    r`Ice is less dense than water: the open H-bonded cage; water is densest at $4^\circ$C.`,
    r`Acetic acid is a dimer in benzene; HF is associated and a weak acid.`,
    r`H-bonds hold the double helix of DNA and the secondary structure of proteins (see <b>Biomolecules</b>).`,
    r`<b>Metallic bond</b>: metal cations in a sea of delocalised valence electrons, which explains conduction, lustre and malleability; strength rises with the number of valence electrons and falls with atomic size.`]))}`

// ------------------------------------------------------------ 8
const s8 = r`${h3(8, 'Worked examples')}
${grid(2,
  ex('Lone pairs', r`<p>Total lone pairs on the central atoms of $\ce{SF4}$, $\ce{ClF3}$ and $\ce{XeF4}$?</p>`, r`$\dfrac{6-4}{2}=1$; $\dfrac{7-3}{2}=2$; $\dfrac{8-4}{2}=2$. Total $5$`),
  ex('Shape', r`<p>Shape and hybridisation of $\ce{XeOF4}$?</p>`, r`Xe $8$ e$^-$; $4$ F use $4$, O uses $2$; left $2$ is $1$ lone pair; $\sigma$ bonds $5$, $SN=6$: square pyramidal, $sp^3d^2$`))}
${grid(2,
  ex('Formal charge', r`<p>Formal charges in ozone ($\ce{O=O+-O-}$ form)?</p>`, r`central: $6-2-\dfrac62=+1$; double-bonded O: $6-4-\dfrac42=0$; single-bonded O: $6-6-\dfrac22=-1$`),
  ex('Species count', r`<p>How many have square planar shape: $\ce{XeF4}$, $\ce{SF4}$, $\ce{ICl4-}$, $\ce{BrF4-}$, $\ce{PtCl4^{2-}}$?</p>`, r`$\ce{XeF4}$, $\ce{ICl4-}$, $\ce{BrF4-}$ ($SN=6$, $2$ lp) and $\ce{PtCl4^{2-}}$ ($dsp^2$): $4$; $\ce{SF4}$ is see-saw`))}
${grid(2,
  ex('Unpaired electrons', r`<p>Total unpaired electrons in $\ce{O2}$, $\ce{O2^{2-}}$ and $\ce{O2+}$?</p>`, r`$\ce{O2}$ ($16$ e): $2$; $\ce{O2^{2-}}$ ($18$ e): $0$; $\ce{O2+}$ ($15$ e): $1$. Total $3$`),
  ex('Bond order', r`<p>Compare NO and $\ce{NO+}$.</p>`, r`NO ($15$ e): $BO=\dfrac{10-5}2=2.5$, one unpaired, para; $\ce{NO+}$ ($14$ e): $BO=\dfrac{10-4}2=3$, dia`))}
${grid(2,
  ex('Diamagnetic species', r`<p>How many are diamagnetic: $\ce{N2}$, $\ce{O2}$, $\ce{C2}$, $\ce{B2}$, $\ce{O2^{2-}}$, CO?</p>`, r`$\ce{N2}$, $\ce{C2}$, $\ce{O2^{2-}}$, CO: $4$ ($\ce{O2}$ and $\ce{B2}$ have two unpaired electrons each)`),
  ex('Resultant dipole', r`<p>Two bond moments of $1.5$ D at $120^\circ$?</p>`, r`$\mu=2(1.5)\cos60^\circ=1.5$ D; check: $\sqrt{2.25+2.25+2(2.25)(-0.5)}=1.5$`))}
${grid(2,
  ex('Ionic character', r`<p>HCl: $\mu=1.03$ D, bond length $1.27$ Å. Percent ionic character?</p>`, r`$e\,d=4.8\times10^{-10}\times1.27\times10^{-8}=6.10\times10^{-18}$ esu cm $=6.10$ D; $\dfrac{1.03}{6.10}\times100\approx17\%$`),
  ex('Born-Haber', r`<p>$\Delta_{sub}H=108$, $IE=496$, $\Delta_{diss}H(\ce{Cl2})=242$, $\Delta_{eg}H=-349$, $U=787$ kJ mol$^{-1}$. $\Delta_fH$ of NaCl?</p>`, r`$108+496+121-349-787=-411$ kJ mol$^{-1}$`))}
${grid(2,
  ex('Dichlorobenzenes', r`<p>Taking each C$-$Cl bond moment as $1.5$ D, estimate $\mu$ of the o-, m- and p-isomers.</p>`, r`o ($60^\circ$): $2(1.5)\cos30^\circ=2.6$ D; m ($120^\circ$): $2(1.5)\cos60^\circ=1.5$ D; p ($180^\circ$): $0$. Observed $2.5,\ 1.5,\ 0$`),
  ex('Bond angle order', r`<p>Arrange $\ce{NH3}$, $\ce{PH3}$, $\ce{NF3}$ in decreasing bond angle.</p>`, r`$\ce{NH3}$ ($107^\circ$) $\gt$ $\ce{NF3}$ ($102^\circ$, electronegative F) $\gt$ $\ce{PH3}$ ($93.5^\circ$, big central atom, little hybridisation)`))}
${grid(2,
  ex('Boiling-point order', r`<p>Order $\ce{H2O}$, $\ce{H2S}$, $\ce{H2Se}$, $\ce{H2Te}$ by boiling point.</p>`, r`only water is strongly H-bonded; the others follow molar mass: $\ce{H2S}\lt\ce{H2Se}\lt\ce{H2Te}\lt\ce{H2O}$ ($-60$, $-41$, $-2$, $100^\circ$C)`),
  ex('Sigma and pi', r`<p>Total $\sigma$ and $\pi$ bonds in $\ce{CH2=C=CH2}$ and in $\ce{CH2=CH-C#N}$?</p>`, r`allene $6\sigma+2\pi=8$; acrylonitrile $\sigma$: $3$ C$-$H, $2$ C$-$C, $1$ C$-$N $=6$; $\pi$: $1+2=3$; total $9$`))}

${h3(9, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Total electrons and charge? Which MO order (up to $14$ or more)? Lone pairs on the central atom? Do the bond dipoles cancel by symmetry?</p>`)}
<ul class="check">
  <li>$FC=V-L-B/2$; hybrids from $SN$ ($2$ sp, $3$ sp$^2$, $4$ sp$^3$, $5$ sp$^3$d, $6$ sp$^3$d$^2$, $7$ sp$^3$d$^3$); lone pairs go equatorial in a bipyramid.</li>
  <li>Shapes: bent, pyramidal, see-saw, T, square pyramidal, square planar from lone pairs on $SN$ $3,4,5,6$; $lp\text{-}lp\gt lp\text{-}bp\gt bp\text{-}bp$.</li>
  <li>$U\propto z^+z^-/(r^++r^-)$; Born-Haber $\Delta_fH=\Delta_{sub}H+IE+\tfrac12\Delta_{diss}H+\Delta_{eg}H-U$; Fajans: small, highly charged cation, large anion, 18-electron cation.</li>
  <li>$BO=(N_b-N_a)/2$; $\pi2p$ below $\sigma2p$ up to $14$ electrons; $\ce{B2}$, $\ce{O2}$, $\ce{O2+}$, $\ce{O2-}$, NO, $\ce{N2+}$ are paramagnetic; $\ce{N2}$, CO, $\ce{CN-}$, $\ce{NO+}$, $\ce{C2^{2-}}$ have $BO=3$.</li>
  <li>$\mu=q\times d$; vector sum; $\ce{CO2}$, $\ce{BF3}$, $\ce{CCl4}$, $\ce{XeF4}$ zero; $\ce{NH3}\gt\ce{NF3}$; o- $\gt$ m- $\gt$ p-dichlorobenzene.</li>
  <li>H-bond needs H on F, O or N; intramolecular lowers boiling point and solubility; $\sigma+\pi$: single $1\sigma$, double $1\sigma1\pi$, triple $1\sigma2\pi$.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}`, { title: 'Chemical Bonding & Molecular Structure', meta })
