// JEE Main Chemistry, Classification of Elements and Periodicity: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/periodicity --dpi 70
// Sources: Opus brief chem/periodicity.md; every number recomputed in Python; tools/notes/chemcheck.py for equations.
// Left off (brief marks `verify`): Pauling/Mulliken/Allred-Rochow electronegativity formulas (coaching extras) appear only as one NOTE; the 2019 hydrate question is not used (stem not checked); the s-block and hydrogen facts are kept short and flagged as beyond the unit title.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-periodicity.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'How the periodic table is organised and why properties repeat: periods, groups and blocks from electron configuration, then atomic and ionic radius, ionisation enthalpy, electron gain enthalpy, electronegativity and valence, with every exception JEE asks, the diagonal relationship and the nature of oxides. Each idea is explained first, then the tables, shortcuts and traps.',
  refs: ['NCERT XI · Classification of Elements and Periodicity in Properties'],
  scope: r`modern periodic law, blocks · location from electron configuration · IUPAC names of $Z\gt100$ · atomic and ionic radii, isoelectronic species · ionisation enthalpy and its exceptions · electron gain enthalpy · electronegativity · valence and oxidation state, inert-pair effect · anomalous behaviour of second-period elements, diagonal relationship · acidic and basic oxides.`,
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Structure of the periodic table')}
${C(r`<ul class="cl">
<li><b>Modern periodic law</b>: the properties of elements are periodic functions of their <b>atomic numbers</b> (Mendeleev used atomic masses). Properties repeat because the outer electron configuration repeats.</li>
<li>The table has $7$ <b>periods</b> (rows) and $18$ <b>groups</b> (columns). The period number is the highest principal quantum number $n$ of the occupied shells; periods hold $2,8,8,18,18,32,32$ elements (filling $1s$; $2s2p$; $3s3p$; $4s3d4p$; $5s4d5p$; $6s4f5d6p$; $7s5f6d7p$).</li>
<li>Elements of one group have the same valence configuration and similar chemistry. The <b>f-block</b> (lanthanoids, actinoids) is written separately so the table stays compact and similar elements stay together.</li>
</ul>`)}
${G.ptBlocks_w}
${T('Locating an element from its configuration', ['Block', 'Last electron enters', 'Group number', 'Example'], [
  ['s', r`$ns$`, r`number of $ns$ electrons ($1$ or $2$)`, r`$[\ce{Ne}]3s^1$: period $3$, group $1$`],
  ['p', r`$np$`, r`$10+(ns+np)$ electrons`, r`$3s^23p^5$: period $3$, group $17$`],
  ['d', r`$(n-1)d$`, r`$ns+(n-1)d$ electrons ($3$ to $12$)`, r`$3d^54s^1$ (Cr): group $6$, period $4$`],
  ['f', r`$(n-2)f$`, r`placed in group $3$, period $6$ or $7$`, r`$4f$: lanthanoids; $5f$: actinoids`]])}
${grid(2,
  T(r`IUPAC names for $Z\gt100$`, ['Digit', 'Root', 'Digit', 'Root'], [
    ['0', 'nil', '5', 'pent'],
    ['1', 'un', '6', 'hex'],
    ['2', 'bi', '7', 'sept'],
    ['3', 'tri', '8', 'oct'],
    ['4', 'quad', '9', 'enn']]),
  PTS('Reading the roots', [
    r`Join the roots of the digits and add "ium": $Z=119$ is un-un-enn-ium, <b>ununennium</b>, symbol Uue.`,
    r`The symbol is the first letters of the roots: $Z=111$ is un-un-un-ium, <b>unununium</b>, Uuu; $111-100$ puts it in group $11$ ($\ce{Rg}$ today).`,
    r`Names run from $Z=101$: $Z=104$ is unnilquadium in old texts, now rutherfordium.`]))}
${grid(2,
  box('key', 'Key idea', r`<p>Properties repeat because the <b>valence-shell configuration</b> repeats, not because the atomic number does. The noble gases ($ns^2np^6$) close each period; every trend in this chapter follows from the nuclear charge felt by the outer electron and how far it is from the nucleus.</p>`),
  QC(r`Period, group and block of the element with configuration $[\ce{Ar}]3d^{10}4s^24p^3$?`, r`Highest $n=4$: period $4$; $10+(2+3)=15$; $p$-block: arsenic.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Atomic and ionic radii')}
${C(r`<ul class="cl">
<li>The atomic radius is half the distance between nuclei: <b>covalent</b> radius for bonded atoms, <b>metallic</b> radius in a metal, <b>van der Waals</b> radius for non-bonded atoms (always larger; the "radius" of a noble gas is of this kind).</li>
<li>Radius depends on the number of shells and on the <b>effective nuclear charge</b> $Z_{eff}=Z-\sigma$, where $\sigma$ is the screening by inner electrons. Across a period the shell stays the same while $Z_{eff}$ rises (by about $0.65$ per element: each added proton adds $1$, the extra same-shell electron screens only about $0.35$, Slater), so atoms shrink. Down a group a new shell is added and the radius grows.</li>
</ul>`)}
${SPLIT(G.isoelectronic_s, [T('Trends and exceptions in size', ['Fact', 'Detail'], [
  ['across a period', r`decreases: Li $152$, Be $111$, B $88$, C $77$, N $74$, O $66$, F $64$ pm`],
  ['down a group', r`increases: Li $152$, Na $186$, K $231$, Rb $244$, Cs $262$ pm (NCERT values)`],
  ['Ga smaller than Al', r`Ga $135$ against Al $143$ pm: the $10$ poorly shielding $3d$ electrons raise $Z_{eff}$`],
  ['4d, 5d same size', r`Zr $\approx$ Hf, Nb $\approx$ Ta: the lanthanoid contraction offsets the extra shell`],
  ['cation', r`smaller than its atom (fewer electrons, same nuclear charge); the higher the charge, the smaller: $\ce{Fe^{3+}}\lt\ce{Fe^{2+}}\lt\ce{Fe}$`],
  ['anion', r`larger than its atom (more repulsion): $\ce{Cl-}\gt\ce{Cl}$`]])].join(''), 62)}
${grid(2,
  F('Isoelectronic species', r`$r\propto\dfrac1{Z}$`, r`same electrons, more protons pull harder: $\ce{N^{3-}}\gt\ce{O^{2-}}\gt\ce{F-}\gt\ce{Ne}\gt\ce{Na+}\gt\ce{Mg^{2+}}\gt\ce{Al^{3+}}$`),
  F('Polarising power', r`$\phi=\dfrac{\text{charge}}{\text{radius}}$`, r`high $\phi$ gives covalent character (Fajans) and less thermally stable oxo-salts: $\ce{Li+}$, $\ce{Be^{2+}}$, $\ce{Al^{3+}}$`))}
${grid(2,
  box('trap', 'Trap', r`<p>Noble-gas radii in tables are van der Waals values, so they look larger than the halogen next to them. In a transition series the radius is almost constant in the middle (the $d$ electrons screen each other poorly) and the whole $d$ and $f$ block shows <b>contraction</b> that reaches the third row.</p>`),
  QC(r`Order $\ce{Na+}$, $\ce{Mg^{2+}}$, $\ce{F-}$, $\ce{O^{2-}}$ by size.`, r`All have $10$ electrons: $\ce{O^{2-}}\gt\ce{F-}\gt\ce{Na+}\gt\ce{Mg^{2+}}$ (fewest protons largest).`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Ionisation enthalpy')}
${DEF('Ionisation enthalpy', r`The energy needed to remove the outermost electron from an isolated gaseous atom, $\ce{M(g) -> M+(g) + e-}$, always positive. Successive enthalpies rise: $IE_1\lt IE_2\lt IE_3$, because the same nuclear charge holds fewer electrons. $1$ eV per atom $=96.49$ kJ mol$^{-1}$.`)}
${SPLIT(G.ieZigzag, [PTS('General trend and its reasons', [
    r`Increases across a period (higher $Z_{eff}$, smaller atom); noble gases are highest, $\ce{He}$ the highest of all.`,
    r`Decreases down a group (bigger atom, more shielding).`,
    r`A <b>filled</b> or <b>half-filled</b> subshell is extra stable, so removing from it costs more.`,
    r`$s$ electrons are held more tightly than $p$ of the same shell (penetration).`])].join(''), 96)}
${T('Exceptions and orders to memorise', ['Item', 'Order or fact', 'Reason'], [
  ['Be and B', r`$\ce{Be}\gt\ce{B}$ ($900$, $801$)`, r`B loses a $2p$ electron, easier than a filled $2s$`],
  ['Mg and Al', r`$\ce{Mg}\gt\ce{Al}$ ($738$, $578$)`, 'same'],
  ['N and O', r`$\ce{N}\gt\ce{O}$ ($1402$, $1314$)`, r`N has a half-filled $2p^3$; O has a paired electron to remove`],
  ['P and S', r`$\ce{P}\gt\ce{S}$ ($1012$, $1000$)`, 'same'],
  ['period 2', r`$\ce{Li}\lt\ce{B}\lt\ce{Be}\lt\ce{C}\lt\ce{O}\lt\ce{N}\lt\ce{F}\lt\ce{Ne}$`, 'both dips'],
  ['period 3', r`$\ce{Na}\lt\ce{Al}\lt\ce{Mg}\lt\ce{Si}\lt\ce{S}\lt\ce{P}\lt\ce{Cl}\lt\ce{Ar}$`, 'both dips'],
  ['group 13', r`$\ce{B}\gt\ce{Tl}\gt\ce{Ga}\gt\ce{Al}\gt\ce{In}$`, r`poor $d$ shielding (Ga) and $f$ shielding (Tl)`],
  ['group 14', r`$\ce{C}\gt\ce{Si}\gt\ce{Ge}\gt\ce{Pb}\gt\ce{Sn}$ ($1086,786,762,716,708$)`, r`$f$ electrons (Pb) shield badly`],
  ['group 1, 2', r`Li $\gt$ Na $\gt$ K $\gt$ Rb $\gt$ Cs; Be $\gt$ Mg $\gt$ Ca $\gt$ Sr $\gt$ Ba`, 'regular fall'],
  ['d block', r`Cr ($653$) $\lt$ Mn ($717$); $IE_3$: Cr $2987\lt$ Mn $3248$`, r`Cr loses $4s^1$ to reach a stable $3d^5$ (low $IE_1$); $\ce{Mn^{2+}}$ is $3d^5$, so Mn has a large $IE_3$`]])}
${STEPS('Group from successive ionisation enthalpies', [
  r`List $IE_1,IE_2,\dots$ and find the first ratio $IE_{k+1}/IE_k$ that is far larger than the others (about $5$ or more).`,
  r`The jump after $IE_k$ means $k$ valence electrons: $k=1,2$ gives group $1,2$; otherwise group $10+k$ for a $p$-block element.`,
  r`Check with $800, 2427, 3658, 25024$ kJ mol$^{-1}$: the jump is after the third, so group $13$ (boron, $IE_1=801$).`])}
${grid(2,
  box('trap', 'Trap', r`<p>Ionisation enthalpy applies to isolated gaseous atoms; do not compare it with electrode potential: Li has the lowest $E^\circ$ (hydration energy is huge) but Cs has the lowest $IE_1$. $IE_1$ of Pb is higher than Sn but Ge is lower than Si; both are asked.</p>`),
  QC(r`Energy to ionise $0.1$ mol of gaseous Na atoms ($IE_1=496$ kJ mol$^{-1}$)? And Na to $\ce{Na+}$ in eV per atom?`, r`$0.1\times496=49.6$ kJ; $\dfrac{496}{96.49}=5.14$ eV per atom.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Electron gain enthalpy and electronegativity')}
${SPLIT(G.egeBars, [DEF('Electron gain enthalpy', r`The enthalpy change when a gaseous atom takes up an electron, $\ce{X(g) + e- -> X-(g)}$. It is <b>negative</b> (energy released) for most atoms; "more negative" means more readily gained. Noble gases, $\ce{N}$, $\ce{Be}$, $\ce{Mg}$ have values near zero or positive because their orbitals are full or half-full. The second electron gain ($\ce{O-} \to \ce{O^{2-}}$) is positive.`)].join(''), 96)}
${T('Trend and exceptions', ['Fact', 'Detail'], [
  ['across a period', 'becomes more negative (smaller atoms, higher $Z_{eff}$)'],
  ['down a group', r`less negative, except that the <b>second-period</b> elements are lower than the third: $\ce{Cl}\gt\ce{F}\gt\ce{Br}\gt\ce{I}$ ($-349,-328,-325,-295$ kJ mol$^{-1}$)`],
  ['why F is low', r`the very small $2p$ shell repels the incoming electron; same for $\ce{O}$ against $\ce{S}$ ($-141$ against $-200$)`],
  ['near zero or positive', r`$\ce{Be}$, $\ce{Mg}$ ($ns^2$), $\ce{N}$ ($2p^3$), noble gases`],
  ['ionic character', r`more negative EGE of the anion-forming atom gives a more ionic compound with the same metal: with $-328,-349,-325,-295$ the ionic character order is $\ce{ED}\lt\ce{EC}\lt\ce{EA}\lt\ce{EB}$`]])}
${grid(2,
  PTS('Electronegativity (Pauling scale)', [
    r`The power of an atom in a bond to attract the shared pair. It is not measurable directly, and not the same as electron gain enthalpy.`,
    r`Rises across a period, falls down a group; $\ce{F}$ $4.0\gt\ce{O}$ $3.5\gt\ce{N}\approx\ce{Cl}$ $3.0\gt\ce{C}$ $2.5\approx\ce{S}$; $\ce{H}$ $2.1$; $\ce{Na}$ $0.9$; $\ce{Cs}$ about $0.7$.`,
    r`Rises with oxidation state and with the $s$ character of the hybrid orbital ($sp\gt sp^2\gt sp^3$): $\ce{C}$ in ethyne is more electronegative than in ethane.`]),
  NOTE(r`<p>Coaching extras (not NCERT): Mulliken $\chi=\dfrac{IE+EA}{2}$ (eV); Pauling $\chi_A-\chi_B=0.208\sqrt{\Delta}$ with $\Delta=E_{A-B}-\sqrt{E_{A-A}E_{B-B}}$ in kcal mol$^{-1}$; Allred-Rochow $\chi=0.744+0.359\,Z_{eff}/r^2$ ($r$ in Å).</p>`))}
${grid(2,
  box('key', 'Key idea', r`<p>F is the most electronegative element yet Cl has the more negative electron gain enthalpy: electronegativity is the pull inside a bond, electron gain enthalpy the energy of taking up a free electron, and the compact $2p$ shell of F repels it.</p>`),
  QC(r`Arrange the EGE (most negative first): $\ce{F}$, $\ce{Cl}$, $\ce{Br}$, $\ce{O}$, $\ce{S}$.`, r`$\ce{Cl}\gt\ce{F}\gt\ce{Br}$ and $\ce{S}\gt\ce{O}$: overall $\ce{Cl}\gt\ce{F}\gt\ce{Br}\gt\ce{S}\gt\ce{O}$ ($-349,-328,-325,-200,-141$).`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Valence, anomalous behaviour and the nature of oxides')}
${T('Valence and oxidation state', ['Idea', 'Rule or fact'], [
  ['valence', r`groups $1,2,13,14$: the group electrons ($1,2,3,4$); groups $15$ to $17$ usually $8-$ valence electrons ($3,2,1$)`],
  ['fluorine', r`only $-1$ (the most electronegative element); oxygen shows $-2$, $-1$, $+2$ (in $\ce{OF2}$) but never $+6$`],
  ['second period', r`maximum covalency $4$ (no $d$ orbitals): $\ce{NCl5}$, $\ce{OF4}$, $\ce{BF6^{3-}}$ do not exist`],
  ['inert-pair effect', r`down groups $13$ to $15$ the oxidation state two below the group value becomes more stable: $\ce{Tl+}$, $\ce{Pb^{2+}}$, $\ce{Bi^{3+}}$ (Tl$^{3+}$, Pb$^{4+}$ are oxidising)`],
  ['lowest oxidation state', r`$\ce{A2B}$ with B at $-2$ means B is in group $16$ with $6$ valence electrons`]])}
${grid(2,
  VS({ title: 'Why the first element of a group differs', items: [
      r`small size and high charge/radius ratio; high electronegativity.`,
      r`no $d$ orbitals, so covalency stops at $4$.`,
      r`readily forms $p\pi$-$p\pi$ multiple bonds ($\ce{C=C}$, $\ce{N#N}$) which the heavier members do not.`] },
    { title: 'Diagonal relationship', items: [
      r`Li and Mg: both burn to give normal oxide and a nitride; carbonates decompose on heating; hydrated chlorides.`,
      r`Be and Al: amphoteric oxides and hydroxides; form complexes; chlorides are covalent.`,
      r`B and Si: covalent hydrides and acidic oxides; similar acidic nature.`] }),
  T('Nature of oxides', ['Type', 'Examples'], [
    ['basic', r`$\ce{Na2O}$, $\ce{MgO}$, $\ce{CaO}$, $\ce{BaO}$, $\ce{K2O}$`],
    ['amphoteric', r`$\ce{BeO}$, $\ce{Al2O3}$, $\ce{ZnO}$, $\ce{SnO}$, $\ce{PbO}$, $\ce{Ga2O3}$`],
    ['acidic', r`$\ce{B2O3}$, $\ce{CO2}$, $\ce{SiO2}$, $\ce{N2O5}$, $\ce{P4O10}$, $\ce{SO3}$, $\ce{Cl2O7}$`],
    ['neutral', r`$\ce{CO}$, $\ce{NO}$, $\ce{N2O}$, $\ce{H2O}$`]]))}
${T('Quick facts on the s-block and hydrogen (kept short; standard PYQ items)', ['Fact', 'Equation or order'], [
  ['Mg burns in air', r`$\ce{2Mg + O2 -> 2MgO}$ and $\ce{3Mg + N2 -> Mg3N2}$`],
  ['saline hydride with water', r`$\ce{NaH + H2O -> NaOH + H2}$`],
  ['diborane', r`$\ce{3LiAlH4 + 4BF3 -> 2B2H6 + 3LiF + 3AlF3}$`],
  ['hydride classes', r`electron-deficient $\ce{B2H6}$; electron-precise $\ce{CH4}$, $\ce{SiH4}$; electron-rich $\ce{NH3}$, $\ce{H2O}$, $\ce{HF}$`],
  ['group 2 carbonates', r`thermal stability $\ce{BeCO3}\lt\ce{MgCO3}\lt\ce{CaCO3}\lt\ce{SrCO3}\lt\ce{BaCO3}$ (a large cation polarises $\ce{CO3^{2-}}$ less)`],
  ['group 1 and 2 hydroxides', r`basic strength and solubility rise down the group; $\ce{Be(OH)2}$ amphoteric`]])}
${grid(2,
  box('trap', 'Trap', r`<p>$\ce{CO}$, $\ce{NO}$ and $\ce{N2O}$ are neutral, not acidic. $\ce{Al2O3}$ is amphoteric, not basic. Down a group acidic oxides become less acidic and basic ones more basic. In group 13, $\ce{Tl}$ (not $\ce{Pb}$) shows $+1$ chiefly; do not extend this to carbon.</p>`),
  QC(r`Which of $\ce{Li}$, $\ce{Na}$, $\ce{Be}$, $\ce{Mg}$, $\ce{B}$, $\ce{Al}$ has the smallest radius and its oxide's nature?`, r`Boron ($88$ pm); $\ce{B2O3}$ is acidic.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Worked examples')}
${grid(2,
  ex('Group from IE data', r`<p>Successive $IE$ values $800,2427,3658,25024,32824$ kJ mol$^{-1}$. Group?</p>`, r`ratios: $3.0,\ 1.5,\ 6.8,\ 1.3$: the jump follows $IE_3$, so $3$ valence electrons, group $13$ (B)`),
  ex('Ionic character', r`<p>$\ce{E}$ has $IE_1=374$ kJ mol$^{-1}$; it reacts with A, B, C, D (EGE $-328,-349,-325,-295$). Order of ionic character of $\ce{EA},\ce{EB},\ce{EC},\ce{ED}$?</p>`, r`the more negative the EGE, the more ionic: $\ce{ED}\lt\ce{EC}\lt\ce{EA}\lt\ce{EB}$`))}
${grid(2,
  ex('IUPAC name', r`<p>The group number of unununium (Z $=111$)?</p>`, r`Z $=111$: $11$ (it is in group $11$, now roentgenium, $[\ce{Rn}]5f^{14}6d^{10}7s^1$)`),
  ex('Statements', r`<p>True or false: (I) $IE_1$ of $\ce{Pb}\gt\ce{Sn}$; (II) $IE_1$ of $\ce{Ge}\gt\ce{Si}$.</p>`, r`(I) true ($716\gt708$). (II) false ($762\lt786$, Ge below Si)`))}
${grid(2,
  ex('Cr and Mn', r`<p>(I) $IE_1$ of $\ce{Cr}$ is lower than of $\ce{Mn}$. (II) $IE_2$ and $IE_3$ of $\ce{Cr}$ are higher than of $\ce{Mn}$.</p>`, r`(I) true ($653\lt717$). (II) false: $IE_2$ is higher ($1590\gt1509$) but $IE_3$ is lower ($2987\lt3248$)`),
  ex('Isoelectronic', r`<p>Which has the largest radius among $\ce{K+}$, $\ce{Cl-}$, $\ce{Ca^{2+}}$, $\ce{S^{2-}}$ (all $18$ electrons)?</p>`, r`fewest protons: $\ce{S^{2-}}$ ($Z=16$), then $\ce{Cl-}\gt\ce{K+}\gt\ce{Ca^{2+}}$`))}

${h3(7, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Same shell or new shell? $Z_{eff}$ up or down? Any filled or half-filled subshell? Is the question about IE, EGE (sign!) or electronegativity?</p>`)}
<ul class="check">
  <li>Group: $s$ block $=ns$ electrons; $p$ block $=10+(ns+np)$; $d$ block $=ns+(n-1)d$. Roots: nil, un, bi, tri, quad, pent, hex, sept, oct, enn.</li>
  <li>Radius: down group up, across period down; Ga $\lt$ Al; $\ce{N^{3-}}\gt\ce{O^{2-}}\gt\ce{F-}\gt\ce{Na+}\gt\ce{Mg^{2+}}\gt\ce{Al^{3+}}$; cation smaller, anion larger than the atom.</li>
  <li>IE: Be $\gt$ B, Mg $\gt$ Al, N $\gt$ O, P $\gt$ S; B $\gt$ Tl $\gt$ Ga $\gt$ Al $\gt$ In; C $\gt$ Si $\gt$ Ge $\gt$ Pb $\gt$ Sn; $IE_1\lt IE_2\lt IE_3$; jump after $IE_k$: $k$ valence electrons.</li>
  <li>EGE (kJ mol$^{-1}$): Cl $-349$ $\gt$ F $-328$ $\gt$ Br $-325$ $\gt$ I $-295$; S $-200$ $\gt$ O $-141$; Be, Mg, N, noble gases near zero; EN: F $4.0$, O $3.5$, N and Cl $3.0$.</li>
  <li>Second period: covalency $\le4$, anomalous; diagonal pairs Li-Mg, Be-Al, B-Si; inert pair: Tl$^+$, Pb$^{2+}$, Bi$^{3+}$; oxides: $\ce{Al2O3}$, $\ce{ZnO}$ amphoteric, $\ce{CO}$, $\ce{NO}$ neutral.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}`, { title: 'Classification of Elements & Periodicity', meta })
