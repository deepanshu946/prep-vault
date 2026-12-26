// GATE XL0 Chemistry Ch 02: Chemical Bonding
// Build and lint: node tools/notes/build_sheet.mjs chem/bonding --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/chem-bonding.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE XL0 Chemistry revision for Chemical Bonding: ionic lattice energetics and Fajans’ rules, VSEPR geometries and Bent’s rule, dipole moments and % ionic character, homonuclear and heteronuclear MO theory (CO, NO), and intermolecular hydrogen bonding.',
  refs: ['GATE XL0 Chemistry Syllabus (Compulsory)', 'Lee · Concise Inorganic Chemistry', 'Atkins · Physical Chemistry (MO & Bonding)'],
  scope: 'ionic/covalent & Fajans · VSEPR & hybridization · Bent’s rule & dipole moment · MO & VB theory (N₂, O₂, CO, NO) · H-bonding & van der Waals.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['PYQ Count', '15 Qs (2016–2026)'],
  ['Subtopic Split', 'VSEPR 40% · MO/VB 33% · Ionic 20% · Intermol. 7%'],
  ['Format', '10 MCQ · 3 NAT · 2 MSQ'],
  ['Exam Weight', 'High-yield XL0 core (1–2 Qs/year)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Bonding type controls geometry, which controls polarity and orbital overlap, which controls boiling point and reactivity.')}

${h3(1, 'Ionic Bonding, Lattice Energy & Fajans’ Rules')}
${C(r`<p>An <b>ionic bond</b> forms by electrostatic attraction between oppositely charged ions arranged in a crystal lattice. The <b>lattice energy ($U$)</b> is the enthalpy change for forming 1 mol of ionic solid from gaseous ions; larger $|U|$ gives higher melting point and lower solubility.</p>`)}
${bento(
  span(6, F('Born–Landé Lattice Energy', r`$U = -\dfrac{N_A M z^+ z^- e^2}{4\pi\varepsilon_0 r_0}\left(1 - \dfrac{1}{n}\right)$`, r`$M$: Madelung constant; $r_0 = r_++r_-$; $n$: Born exponent`)),
  span(6, F('Kapustinskii Estimate (No Crystal Structure)', r`$U \approx -\dfrac{1214\,\nu\,|z^+||z^-|}{r_+ + r_-}\left(1 - \dfrac{34.5}{r_+ + r_-}\right)\text{ kJ mol}^{-1}$`, r`$\nu$: ions per formula unit; $r_\pm$ in pm`)),
  span(6, F('Pauling % Ionic Character', r`$\%\,\text{ionic} = \big[1 - e^{-0.25(\Delta\chi)^2}\big]\times 100\%$`, r`$\Delta\chi = |\chi_A - \chi_B|$; $\Delta\chi=1.7 \implies \approx 51\%$ ionic`)),
  span(6, F('Dipole-Moment % Ionic Character', r`$\%\,\text{ionic} = \dfrac{\mu_{\text{obs}}}{\mu_{\text{ionic}}}\times 100\%,\quad \mu_{\text{ionic}} = q\cdot d$`, r`$1\text{ D} = 3.336\times 10^{-30}\text{ C m}$; $e = 1.602\times 10^{-19}\text{ C}$`)),
)}
${G.bornHaberCycle}
${grid(2,
  DEF('Charge–Radius Ratio (Ionic Potential $\\phi = z/r$)', r`Higher $\phi$ increases polarizing power of the cation, pulling electron density from the anion into the internuclear region and raising <b>covalent character</b>.`),
  box('trap', 'Trap — Lattice Energy Order', r`<p>Charge product $|z^+z^-|$ dominates size $r_0$. Hence MgO ($2\times 2$) has much larger $|U|$ than NaCl ($1\times 1$). For equal charges, smaller ions give larger $|U|$: LiF &gt; NaF &gt; KF.</p>`),
)}

${h3(2, 'VSEPR Theory, Hybridization & Molecular Geometry')}
${C(r`<p>Determine the <b>steric number (SN)</b> of the central atom: $\text{SN} = \text{bonding pairs (BP)} + \text{lone pairs (LP)}$. Multiple bonds count as <b>one</b> electron domain. Electron-domain geometry is set by SN; molecular shape ignores lone pairs.</p>`)}
${G.vseprGeometries}
${MATRIX('Complete VSEPR Shape & Hybridization Reference (SN = 2 to 6)',
  ['SN (Hybrid.)', 'BP + LP', 'Molecular Shape', 'Bond Angle', 'Key GATE Examples'],
  [
    ['2 ($sp$)', '2 + 0', 'Linear', '180°', r`BeCl₂, CO₂, HCN, N₂O`],
    ['3 ($sp^2$)', '3 + 0', 'Trigonal planar', '120°', r`BF₃, SO₃, CO₃²⁻, NO₃⁻`],
    ['3 ($sp^2$)', '2 + 1', 'Bent / V-shaped', '&lt; 120°', r`SnCl₂, SO₂, O₃, NO₂⁻`],
    ['4 ($sp^3$)', '4 + 0', 'Tetrahedral', '109.5°', r`CH₄, NH₄⁺, ClO₄⁻, SO₄²⁻`],
    ['4 ($sp^3$)', '3 + 1', 'Trigonal pyramidal', '107° (NH₃)', r`NH₃, PCl₃, NF₃, H₃O⁺`],
    ['4 ($sp^3$)', '2 + 2', 'Bent / Angular', '104.5° (H₂O)', r`H₂O, OF₂, SCl₂, NH₂⁻`],
    ['5 ($sp^3d$)', '5 + 0', 'Trigonal bipyramidal', '90°, 120°', r`PF₅, PCl₅(g), AsF₅`],
    ['5 ($sp^3d$)', '4 + 1', 'See-saw', '&lt; 90°, &lt; 120°', r`SF₄, TeCl₄, XeO₂F₂`],
    ['5 ($sp^3d$)', '3 + 2', 'T-shaped', '&lt; 90°', r`ClF₃, BrF₃, ICl₃`],
    ['5 ($sp^3d$)', '2 + 3', 'Linear', '180°', r`I₃⁻, XeF₂, Br₃⁻`],
    ['6 ($sp^3d^2$)', '6 + 0', 'Octahedral', '90°', r`SF₆, PF₆⁻, SiF₆²⁻`],
    ['6 ($sp^3d^2$)', '5 + 1', 'Square pyramidal', '&lt; 90°', r`BrF₅, IF₅, XeOF₄`],
    ['6 ($sp^3d^2$)', '4 + 2', 'Square planar', '90°', r`XeF₄, ICl₄⁻, [PtCl₄]²⁻`],
  ],
)}
${grid(2,
  STEPS('Fast Steric-Number Formula (Main-Group)', [
    r`$\text{SN} = \tfrac{1}{2}(V + M - C + A)$, where $V$ = valence $e^-$ of central atom.`,
    r`$M$ = monovalent ligands (H, F, Cl, Br, I); $C$ = cation charge; $A$ = anion charge.`,
    r`O and S (divalent) contribute $0$ to $M$. Then $\text{LP} = \text{SN} - (\text{total bonded atoms})$.`,
  ]),
  box('key', 'Key Idea — Drago’s Rule (Heavy p-Block)', r`<p>For period 3+ hydrides (PH₃, H₂S, AsH₃, SbH₃), large $s$–$p$ energy gaps prevent hybridization. Bonding uses almost pure <b>$p$ orbitals</b>, giving bond angles close to <b>90°</b> (H₂S: 92°, PH₃: 93.5°).</p>`),
)}

<!--pb-->
${h3(3, 'Bent’s Rule, Bond Angle Trends & Dipole Moment')}
${C(r`<p><b>Bent’s rule</b> refines VSEPR by assigning hybrid-orbital <i>s</i>-character: atomic <i>s</i>-character concentrates in orbitals directed toward <b>electropositive substituents and lone pairs</b>, while <i>p</i>-character concentrates toward <b>electronegative substituents</b>.</p>`)}
${bento(
  span(6, F('Bond Angle Ordering Factors', r`1. Hybridization ($sp \gt sp^2 \gt sp^3$)<br>2. Lone pairs ($\text{CH}_4 \gt \text{NH}_3 \gt \text{H}_2\text{O}$)<br>3. Terminal EN ($\text{NH}_3 \gt \text{NF}_3;\ \text{PCl}_3 \gt \text{PF}_3$)`, r`more EN terminal pulls BP away, reducing BP–BP repulsion`)),
  span(6, F('Molecular Dipole Moment (Vector Sum)', r`$\vec{\mu}_{\text{net}} = \sum_i \vec{\mu}_i,\quad \mu = q\cdot d$`, r`linear, trig. planar, tetrahedral, oct., sq. planar with identical ligands $\implies \mu = 0$`)),
)}
${T('Classic Dipole Moment Comparisons (GATE XL MSQ Favorite)',
  ['Pair / Species', 'Dipole Moment Comparison', 'Reason'],
  [
    [r`NH₃ vs NF₃`, r`NH₃ (1.47 D) ≫ NF₃ (0.24 D)`, r`In NH₃, N–H dipoles <b>reinforce</b> the lone-pair dipole; in NF₃, N–F dipoles <b>oppose</b> it.`],
    [r`CO₂, BF₃, CCl₄, XeF₄`, r`$\mu = 0$ (nonpolar)`, r`Symmetric cancellation of equal bond dipoles in all directions.`],
    [r`SO₂, H₂O, SF₄, ClF₃`, r`$\mu \neq 0$ (polar)`, r`Lone pairs break symmetry; bond dipoles do not cancel.`],
    [r`<i>cis</i> vs <i>trans</i>-C₂H₂Cl₂`, r`<i>cis</i> ($\mu \neq 0$) &gt; <i>trans</i> ($\mu = 0$)`, r`Opposite C–Cl vectors cancel only in the <i>trans</i> isomer.`],
    [r`HF vs HCl vs HBr vs HI`, r`HF &gt; HCl &gt; HBr &gt; HI`, r`Electronegativity difference $\Delta\chi$ dominates bond length $d$.`],
  ],
)}

${h3(4, 'Molecular Orbital (MO) Theory — Homonuclear Diatomics')}
${C(r`<p>In LCAO–MO theory, atomic orbitals combine in-phase (<b>bonding</b>, lower energy) and out-of-phase (<b>antibonding</b>, higher energy with a nodal plane). Always check whether <b>$2s$–$2p$ mixing</b> is active before filling electrons.</p>`)}
${bento(
  span(6, F('Bond Order (BO)', r`$\text{BO} = \dfrac{N_b - N_a}{2}$`, r`$\text{BO} \propto \text{bond energy} \propto \dfrac{1}{\text{bond length}}$; $\text{BO}=0$ unstable`)),
  span(6, F('Spin-Only Magnetic Moment', r`$\mu_s = \sqrt{n(n+2)}\text{ BM}$`, r`$n$ = unpaired $e^-$; $n=0$ diamagnetic, $n\ge 1$ paramagnetic`)),
)}
${G.moDiagramN2O2}
${T('Homonuclear Diatomic & Ion Summary (B₂ → F₂)',
  ['Species (total $e^-$)', 'Highest Occupied MO', 'Bond Order', 'Unpaired $e^-$', 'Magnetism'],
  [
    ['B₂ (10)', r`$\pi 2p^2$ (half-filled)`, '1.0', '2', '<b>Paramagnetic</b>'],
    ['C₂ (12)', r`$\pi 2p^4$`, '2.0', '0', 'Diamagnetic'],
    ['N₂⁺ (13)', r`$\sigma 2p^1$`, '2.5', '1', '<b>Paramagnetic</b>'],
    ['N₂ (14)', r`$\sigma 2p^2$`, '3.0', '0', 'Diamagnetic'],
    ['N₂²⁻ (16)', r`$\pi^* 2p^2$`, '2.0', '2', '<b>Paramagnetic</b>'],
    ['O₂⁺ (15)', r`$\pi^* 2p^1$`, '2.5', '1', '<b>Paramagnetic</b>'],
    ['O₂ (16)', r`$\pi^* 2p^2$`, '2.0', '2', '<b>Paramagnetic</b>'],
    ['O₂⁻ (17, superoxide)', r`$\pi^* 2p^3$`, '1.5', '1', '<b>Paramagnetic</b>'],
    ['O₂²⁻ (18, peroxide)', r`$\pi^* 2p^4$`, '1.0', '0', 'Diamagnetic'],
    ['F₂ (18)', r`$\pi^* 2p^4$`, '1.0', '0', 'Diamagnetic'],
  ],
)}
${box('trap', 'Trap — B₂ and O₂ Magnetism', r`<p><b>B₂</b> is paramagnetic (2 unpaired $e^-$ in $\pi 2p$ because of $s$–$p$ mixing). <b>O₂</b> is paramagnetic (2 unpaired $e^-$ in $\pi^* 2p$), which Lewis theory fails to predict. Removing an $e^-$ from an antibonding orbital (O₂ → O₂⁺) <b>increases</b> bond order from 2 to 2.5 and <b>shortens</b> the bond.</p>`)}
${MATRIX('VBT vs. MO Theory — What Each Explains Best',
  ['Feature', 'Valence Bond Theory (VBT)', 'Molecular Orbital Theory (MOT)'],
  [
    ['Electron location', 'Localized between two nuclei', 'Delocalized over the entire molecule'],
    ['Geometry prediction', 'Direct via hybridization ($sp, sp^2, sp^3\\dots$)', 'Requires Walsh diagrams'],
    ['O₂ / B₂ paramagnetism', '<b>Fails</b> (predicts diamagnetic)', '<b>Succeeds</b> (2 unpaired $e^-$ in $\\pi^*2p$ / $\\pi 2p$)'],
    ['Fractional bond order', 'Needs resonance structures', 'Direct: $\\text{BO} = (N_b - N_a)/2$'],
  ],
)}

<!--pb-->
${h3(5, 'Heteronuclear Diatomics — CO, NO & Isoelectronic Series')}
${C(r`<p>For heteronuclear molecules ($AB$), the more electronegative atom lies <b>lower in energy</b>, so bonding MOs have greater character of the more electronegative atom and antibonding MOs have greater character of the less electronegative atom.</p>`)}
${grid(2,
  DEF('Carbon Monoxide (CO, 14 $e^-$, isoelectronic with N₂)', r`Order: $\sigma 2s^2 \lt \sigma^* 2s^2 \lt \pi 2p^4 \lt \sigma 2p^2$ (HOMO, slightly antibonding on C). <b>BO = 3.0</b>, diamagnetic. Removing an $e^-$ to form <b>CO⁺</b> gives BO = <b>3.5</b> (bond shortens!) because the HOMO is slightly antibonding.`),
  DEF('Nitric Oxide (NO, 15 $e^-$)', r`One electron occupies the $\pi^* 2p$ orbital: <b>BO = 2.5</b>, paramagnetic (1 unpaired $e^-$). Oxidizing to <b>NO⁺</b> (14 $e^-$, isoelectronic with N₂/CO/CN⁻) raises BO to <b>3.0</b> and makes it diamagnetic.`),
)}
${MATRIX('Isoelectronic 14-Electron Series (All BO = 3, Diamagnetic)',
  ['Species', 'Charge', 'Key Property'],
  [
    ['CO', '0', r`Tiny dipole ($\mu \approx 0.11\text{ D}$, C$^{\delta-}$–O$^{\delta+}$); strong $\pi$-acceptor ligand`],
    ['N₂', '0', r`Nonpolar, very high bond energy (945 kJ mol⁻¹)`],
    ['CN⁻', '−1', r`Strong $\sigma$-donor / $\pi$-acceptor; coordinate via carbon`],
    ['NO⁺', '+1', r`Nitrosonium ion; shorter bond than NO`],
  ],
)}

${h3(6, 'Intermolecular Forces — Hydrogen Bonding & van der Waals')}
${C(r`<p><b>Hydrogen bonding</b> occurs when H is covalently bonded to a small, highly electronegative atom (<b>F, O, or N</b>) and interacts electrostatically with a lone pair on another F, O, or N. It causes anomalously high boiling points, viscosity, and water’s density maximum at 4°C.</p>`)}
${SPLIT(G.hBondingPlot, [
  F('Hydrogen-Bonding Strength & Geometry', r`$\text{F}\cdots\text{H–F} \gt \text{O}\cdots\text{H–O} \gt \text{N}\cdots\text{H–N}$`, r`linear ($180^\circ$) strongest; energy $10\text{–}40\text{ kJ mol}^{-1}$`),
  F('Boiling Point Orders (GATE XL)', r`Group 17: $\text{HF} \gt \text{HI} \gt \text{HBr} \gt \text{HCl}$<br>Group 16: $\text{H}_2\text{O} \gt \text{H}_2\text{Te} \gt \text{H}_2\text{Se} \gt \text{H}_2\text{S}$<br>Group 15: $\text{NH}_3 \gt \text{SbH}_3 \gt \text{AsH}_3 \gt \text{PH}_3$`, r`heavier hydrides follow molar-mass London dispersion`),
  F('van der Waals Distance Scaling', r`Ion–ion $\propto r^{-1}$ · Ion–dipole $\propto r^{-2}$<br>Dipole–dipole $\propto r^{-3}$ · London $\propto r^{-6}$`, r`London dispersion increases with polarizability &amp; surface area`),
].join(''), 52)}
${grid(2,
  box('key', 'Inter vs Intramolecular H-Bonding', r`<p><b>Intramolecular</b> H-bonding (e.g., <i>o</i>-nitrophenol, salicylaldehyde) lowers boiling point and increases volatility compared to the <i>para</i>-isomer, which forms <b>intermolecular</b> H-bonded chains.</p>`),
  box('trap', 'Trap — H₂O vs HF Boiling Point', r`<p>Even though individual H–F···H bonds are stronger than O–H···H bonds, <b>H₂O boils at 100°C vs HF at 19.5°C</b> because each H₂O forms up to <b>4 H-bonds</b> in a 3D tetrahedral network, whereas HF forms only 2 in zig-zag chains.</p>`),
)}

<!--pb-->
${h3(7, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Paramagnetic Species Count (GATE XL 2019 NAT)', r`<p>Using MO theory, count paramagnetic species among: N₂, N₂⁺, N₂²⁻, O₂, O₂⁺, O₂⁻, O₂²⁻.</p><p><b>Solution:</b> Check unpaired $e^-$:<br>N₂ (14): 0 · N₂⁺ (13): <b>1</b> · N₂²⁻ (16): <b>2</b> (in $\pi^*2p$)<br>O₂ (16): <b>2</b> · O₂⁺ (15): <b>1</b> · O₂⁻ (17): <b>1</b> · O₂²⁻ (18): 0.<br>Total paramagnetic species = 5.</p>`, r`Answer: <b>5</b>`),
  ex('Example 2 · Bond Order of O₂²⁻ & N₂²⁻ (GATE XL 2021 / 2025)', r`<p>Find the bond order of (a) O₂²⁻ and (b) N₂²⁻.</p><p><b>Solution:</b><br>(a) O₂²⁻ (18 $e^-$): $N_b = 10,\ N_a = 8 \implies \text{BO} = (10-8)/2 = 1.0$.<br>(b) N₂²⁻ (16 $e^-$): $N_b = 10,\ N_a = 6 \implies \text{BO} = (10-6)/2 = 2.0$.</p>`, r`Answer: <b>O₂²⁻: 1.0; N₂²⁻: 2.0</b>`),
)}
${grid(2,
  ex('Example 3 · VSEPR Shapes & Hybridization (GATE XL 2025)', r`<p>Match central-atom hybridization and shape for: I₃⁻, SF₄, ClF₃, XeF₄.</p><p><b>Solution:</b><br>• I₃⁻: $\text{SN} = \tfrac{1}{2}(7+2+1) = 5$ (2BP+3LP) → $sp^3d$, <b>linear</b>.<br>• SF₄: $\text{SN} = \tfrac{1}{2}(6+4) = 5$ (4BP+1LP) → $sp^3d$, <b>see-saw</b>.<br>• ClF₃: $\text{SN} = \tfrac{1}{2}(7+3) = 5$ (3BP+2LP) → $sp^3d$, <b>T-shaped</b>.<br>• XeF₄: $\text{SN} = \tfrac{1}{2}(8+4) = 6$ (4BP+2LP) → $sp^3d^2$, <b>square planar</b>.</p>`, r`Answer: <b>I₃⁻ linear · SF₄ see-saw · ClF₃ T-shaped · XeF₄ sq. planar</b>`),
  ex('Example 4 · Lone Pairs on Central Atom (GATE XL 2026 NAT)', r`<p>Count species with one or more lone pairs on the central atom: BeCl₂, SnCl₂, BF₃, NH₃, SF₄, PF₅, SF₆.</p><p><b>Solution:</b> Calculate $\text{LP} = \text{SN} - \text{BP}$:<br>BeCl₂ (0), <b>SnCl₂ (1)</b>, BF₃ (0), <b>NH₃ (1)</b>, <b>SF₄ (1)</b>, PF₅ (0), SF₆ (0).<br>Three molecules carry a lone pair.</p>`, r`Answer: <b>3</b>`),
)}
${grid(2,
  ex('Example 5 · Charge $q$ from Dipole Moment (GATE XL 2023 NAT)', r`<p>BrF has $\mu = 1.42\text{ D}$ and bond length $d = 176\text{ pm}$. Find atomic charge $q$ (in units of $e$).</p><p><b>Solution:</b><br>$\mu = 1.42 \times 3.34\times 10^{-30} = 4.743\times 10^{-30}\text{ C m}$.<br>$q = \dfrac{\mu}{d} = \dfrac{4.743\times 10^{-30}}{1.76\times 10^{-10}} = 2.695\times 10^{-20}\text{ C}$.<br>In units of $e$: $\dfrac{2.695\times 10^{-20}}{1.60\times 10^{-19}} = 0.168\,e \approx \mathbf{0.17\,e}$ (17% ionic).</p>`, r`Answer: <b>0.17</b> (range 0.16–0.18)`),
  ex('Example 6 · Occupied MOs of CO (GATE XL 2026 MSQ)', r`<p>Which statement(s) correctly describe the occupied valence MOs of CO (14 $e^-$)?</p><p><b>Solution:</b> CO valence configuration is $(\sigma 2s)^2(\sigma^* 2s)^2(\pi 2p)^4(\sigma 2p)^2$. Both $\pi 2p$ (bonding, 4 $e^-$) and $\sigma 2p$ (HOMO, 2 $e^-$) are occupied; $\pi^* 2p$ and $\sigma^* 2p$ are empty (LUMO is $\pi^* 2p$). Bond order $= 3.0$, diamagnetic.</p>`, r`Answer: <b>$\sigma 2s$, $\sigma^* 2s$, $\pi 2p$, $\sigma 2p$ occupied</b>`),
)}

${h3(8, 'Last-Minute Checklist')}
${DIMCHK('6 Checks Before You Box Any Bonding Answer', [
  r`<b>Steric Number:</b> $\text{SN} = \frac{1}{2}(V + M - C + A)$; count multiple bonds as 1 domain, O/S as $M=0$.`,
  r`<b>MO s–p Mixing Cutoff:</b> $\le 14\ e^-$ (B₂, C₂, N₂): $\pi 2p \lt \sigma 2p$; $\gt 14\ e^-$ (O₂, F₂): $\sigma 2p \lt \pi 2p$.`,
  r`<b>Bond Order &amp; Length:</b> $\text{BO} = (N_b - N_a)/2$; removing antibonding $e^-$ raises BO and shortens bond.`,
  r`<b>Dipole Check:</b> Check geometry symmetry <i>and</i> lone pairs; NH₃ &gt; NF₃; XeF₄ is nonpolar ($\mu=0$).`,
  r`<b>Fajans’ Rules:</b> Small highly charged cation + large polarizable anion = maximum covalent character.`,
  r`<b>H-Bonding Boiling Points:</b> HF &gt; HI &gt; HBr &gt; HCl; H₂O &gt; H₂Te &gt; H₂Se &gt; H₂S; NH₃ &gt; SbH₃ &gt; AsH₃ &gt; PH₃.`,
])}
${PTS('Quick-Recall Numbers', [
  r`Unit conversion: $1\text{ D} = 3.336\times 10^{-30}\text{ C m}$; $e = 1.602\times 10^{-19}\text{ C}$.`,
  r`Pauling % ionic: $\Delta\chi = 1.7 \to \approx 51\%$; $\Delta\chi = 2.0 \to 63\%$.`,
  r`Common angles: CH₄ $109.5^\circ$ · NH₃ $107^\circ$ · H₂O $104.5^\circ$ · NF₃ $102.5^\circ$ · PH₃ $93.5^\circ$ · H₂S $92^\circ$.`,
  r`CO⁺ has BO = 3.5 (stronger than CO, BO = 3.0) because HOMO is slightly antibonding.`,
])}
{{CTA}}`
