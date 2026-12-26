// GATE XL0 Chemistry Ch 03: Inorganic & Coordination Chemistry
// Build and lint: node tools/notes/build_sheet.mjs chem/inorganic --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/chem-inorganic.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A complete GATE XL0 (Chemistry) revision sheet for Inorganic & Coordination Chemistry: s- and p-block trends, HSAB principle, boranes and oxyacids, d-block chemistry and redox oxidants, Werner theory, isomerism, VBT/CFT/CFSE, Jahn–Teller distortion, trans-effect, the 18-electron rule, and bioinorganic metallosites.',
  refs: ['Shriver & Atkins · Inorganic Chemistry', 'Huheey / J.D. Lee · Coordination & Bioinorganic', 'GATE XL0 PYQs (2016–2026)'],
  scope: 's/p-block (inert pair, HSAB, boranes, oxyacids, allotropes) · d-block (KMnO₄, K₂Cr₂O₇, trends) · coordination (Werner, IUPAC, isomerism, VBT, CFT, CFSE, Jahn–Teller, trans-effect, 18e⁻) · bioinorganic (Hb/Mb, Chl, B₁₂, metalloenzymes).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '20 PYQs (2016–2026)'],
  ['PYQ Split', 'Coordination 85% · s/p-Block 15%'],
  ['Format', '50% MCQ · 30% MSQ · 20% NAT'],
  ['Theme', 'XL0 Chemistry · Emerald'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Coordination chemistry dominates GATE XL0 Inorganic (17/20 PYQs), linking s/p-block Lewis acid–base ideas and d-orbital splitting directly to bioinorganic active sites.')}

${h3(1, 's- & p-Block: Inert Pair, HSAB, Boranes & Oxyacids')}
${C(r`<p>Down the heavier p-block groups (13–15), the <b>inert pair effect</b> stabilizes the lower oxidation state (group oxidation state minus 2) because poor shielding by inner $d$ and $f$ electrons makes the $ns^2$ pair reluctant to ionize.</p>`)}
${bento(
  span(6, F('Inert Pair Stability Trend', r`$\mathrm{Tl^+ > Tl^{3+}},\quad \mathrm{Pb^{2+} > Pb^{4+}},\quad \mathrm{Bi^{3+} > Bi^{5+}}$`, r`$\mathrm{PbO_2}$ and $\mathrm{Bi^{5+}}$ are strong oxidants`)),
  span(6, F('HSAB Principle (Pearson)', r`$\text{Hard acid} + \text{Hard base} \;\text{and}\; \text{Soft acid} + \text{Soft base}$`, r`hard–hard: ionic/high $q/r$; soft–soft: covalent/polarizable`)),
  span(6, F('Borane Electron-Count Rule ($\\mathrm{B_n H_{n+p}}$)', r`$\text{styx}: \;\; s = \text{B–H–B bridges},\;\; t = \text{B–B–B 3c–2e}$`, r`$\mathrm{B_4H_{10}}$ ($p=6$, arachno): 4 B–H–B + 1 B–B bond`)),
  span(6, F('Oxide & Hydride Acid–Base Trend', r`$\mathrm{MnO < MnO_2 < Mn_2O_7}$ (acidic $\uparrow$)`, r`basic $\to$ amphoteric $\to$ acidic across a period`)),
)}
${MATRIX('Hard–Soft Acid–Base (HSAB) Classification & Solubility',
  ['Class', 'Lewis Acids', 'Lewis Bases', 'GATE Application'],
  [
    ['<b>Hard</b>', r`$\mathrm{H^+, Li^+, Na^+, Mg^{2+}, Al^{3+}, Fe^{3+}, Cr^{3+}, Ti^{4+}}$`, r`$\mathrm{F^-, OH^-, O^{2-}, H_2O, NH_3, CO_3^{2-}, SO_4^{2-}}$`, r`$\mathrm{LiF}$ & $\mathrm{BaSO_4}$: strong ionic lattice, lower solubility`],
    ['<b>Borderline</b>', r`$\mathrm{Fe^{2+}, Co^{2+}, Ni^{2+}, Cu^{2+}, Zn^{2+}, Pb^{2+}}$`, r`$\mathrm{Br^-, NO_2^-, SO_3^{2-}, py, N_2}$`, r`Flexible coordination in biological active sites`],
    ['<b>Soft</b>', r`$\mathrm{Cu^+, Ag^+, Au^+, Hg^{2+}, Cd^{2+}, Pt^{2+}, Pd^{2+}}$`, r`$\mathrm{I^-, S^{2-}, CN^-, CO, H^-, PR_3, SCN^-}$`, r`$\mathrm{AgI}$ (soft–soft) far less soluble than $\mathrm{AgF}$ (soft–hard)`],
  ],
)}
${grid(2,
  T('Key Oxyacids & Allotropes',
    ['Species', 'Structure / Bonding', 'Key Property'],
    [
      [r`$\mathrm{H_3PO_2}$`, 'Monobasic (2 P–H, 1 P–OH)', 'Strong reducing agent'],
      [r`$\mathrm{H_3PO_3}$`, 'Dibasic (1 P–H, 2 P–OH)', 'Reducing agent'],
      [r`$\mathrm{H_3PO_4}$`, 'Tribasic (3 P–OH, 0 P–H)', 'Non-reducing'],
      [r`$\mathrm{H_2SO_5}$ / $\mathrm{H_2S_2O_8}$`, 'Peroxo (O–O) linkage', 'Strong oxidants (S in +6)'],
      ['Carbon', r`Diamond ($sp^3$), Graphite ($sp^2$), $\mathrm{C_{60}}$`, 'Graphite conducts'],
      ['Phosphorus', r`White ($\mathrm{P_4}$, strained $60^\circ$), Red (polymer)`, 'White is reactive'],
    ],
  ),
  box('key', 'Key Idea — 3-Centre 2-Electron (3c–2e) Bonds', r`<p>In electron-deficient boranes, a bridging hydrogen shares <b>2 electrons across 3 atoms</b> (B–H–B). For <b>diborane ($\mathrm{B_2H_6}$)</b>: 2 B–H–B bridges (2 × 3c–2e) and 4 terminal B–H bonds. For <b>tetraborane ($\mathrm{B_4H_{10}}$)</b>: <b>4 B–H–B bridges</b> (4 × 3c–2e), 6 terminal B–H bonds, and 1 B–B (2c–2e) bond.</p>`),
)}

${h3(2, 'd-Block Elements, Trends & Redox Oxidants')}
${C(r`<p>Transition metals ($d^1$–$d^9$) show variable oxidation states, coloured ions ($d$–$d$ or LMCT/MLCT transitions), catalytic activity, and strong paramagnetic behaviour arising from unpaired $d$ electrons.</p>`)}
${bento(
  span(4, F('Lanthanide Contraction', r`$\mathrm{Zr \approx Hf,\;\; Nb \approx Ta,\;\; Mo \approx W}$`, r`poor $4f$ shielding shrinks 5d radii to match 4d`)),
  span(4, F('Spin-Only Magnetic Moment', r`$\mu_{\text{so}} = \sqrt{n(n+2)}\;\mathrm{BM}$`, r`$n=1\!\to\!1.73,\; 2\!\to\!2.83,\; 3\!\to\!3.87,\; 4\!\to\!4.90,\; 5\!\to\!5.92$`)),
  span(4, F('Maximum Oxidation States', r`$\mathrm{Mn}\,(+7),\;\mathrm{Cr}\,(+6),\;\mathrm{Os/Ru}\,(+8)$`, r`all $ns$ + $(n-1)d$ electrons used in bonding`)),
)}
${MATRIX('KMnO₄ and K₂Cr₂O₇: Medium-Dependent Redox Chemistry',
  ['Oxidant / Medium', 'Half-Reaction', 'Change in ON', 'Colour Change / $n$-factor'],
  [
    [r`$\mathrm{KMnO_4}$ (Acidic)`, r`$\mathrm{MnO_4^- + 8H^+ + 5e^- \to Mn^{2+} + 4H_2O}$`, r`$+7 \to +2$`, r`Purple $\to$ colourless ($n=5$)`],
    [r`$\mathrm{KMnO_4}$ (Neutral / Weakly Basic)`, r`$\mathrm{MnO_4^- + 2H_2O + 3e^- \to MnO_2\downarrow + 4OH^-}$`, r`$+7 \to +4$`, r`Purple $\to$ brown ppt ($n=3$)`],
    [r`$\mathrm{KMnO_4}$ (Strongly Basic)`, r`$\mathrm{MnO_4^- + e^- \to MnO_4^{2-}}$`, r`$+7 \to +6$`, r`Purple $\to$ green ($n=1$)`],
    [r`$\mathrm{K_2Cr_2O_7}$ (Acidic)`, r`$\mathrm{Cr_2O_7^{2-} + 14H^+ + 6e^- \to 2Cr^{3+} + 7H_2O}$`, r`$+6 \to +3$`, r`Orange $\to$ green ($n=6$)`],
  ],
)}
${grid(2,
  box('key', 'Why Are KMnO₄ & K₂Cr₂O₇ Intensely Coloured?', r`<p>Both $\mathrm{Mn^{VII}}$ and $\mathrm{Cr^{VI}}$ are <b>$d^0$ ions</b>, so $d$–$d$ transitions are impossible. Their intense purple and orange colours arise from <b>Ligand-to-Metal Charge Transfer (LMCT)</b> ($\mathrm{O^{2-} \to M}$).</p>`),
  box('trap', 'Trap — Faint Colour of [Mn(H₂O)₆]²⁺', r`<p>High-spin $d^5$ $\mathrm{Mn^{2+}}$ ($t_{2g}^3 e_g^2$) has <b>no spin-allowed $d$–$d$ transition</b> (both Laporte-forbidden and spin-forbidden). Thus $[\mathrm{Mn(H_2O)_6}]^{2+}$ is very faintly pink!</p>`),
)}

${h3(3, 'Coordination Chemistry: Werner Theory, IUPAC & Isomerism')}
${C(r`<p><b>Werner’s theory</b> distinguishes two valencies: <b>primary valency</b> (ionisable, equals oxidation state, satisfied by anions) and <b>secondary valency</b> (non-ionisable, equals coordination number, satisfied by neutral or anionic ligands and defines geometry).</p>`)}
${grid(2,
  STEPS('IUPAC Naming Rules (Quick Order)', [
    r`<b>Cation first, then anion</b>; oxidation state in Roman numerals in parentheses.`,
    r`Inside the coordination sphere: <b>ligands alphabetically</b> (ignoring prefixes di-, tri-, bis-, tris-), then metal.`,
    r`Anionic ligands end in <b>-o</b> ($\mathrm{Cl^-}$ chlorido, $\mathrm{CN^-}$ cyanido, $\mathrm{SO_4^{2-}}$ sulfato); neutral use common name (aqua, ammine, carbonyl, nitrosyl).`,
    r`If the complex ion is anionic, add <b>-ate</b> to the metal (ferrate, cuprate, cobaltate, nickelate, platinate).`,
  ]),
  T('AgNO₃ Precipitation Test (Werner)',
    ['Complex Formula', 'Ions in Solution', 'mol AgCl ppt'],
    [
      [r`$\mathrm{[Co(NH_3)_6]Cl_3}$`, r`$[\mathrm{Co(NH_3)_6}]^{3+} + 3\mathrm{Cl^-}$`, '3 mol'],
      [r`$\mathrm{[Co(NH_3)_5Cl]Cl_2}$`, r`$[\mathrm{Co(NH_3)_5Cl}]^{2+} + 2\mathrm{Cl^-}$`, '2 mol'],
      [r`$\mathrm{[Co(NH_3)_4Cl_2]Cl}$`, r`$[\mathrm{Co(NH_3)_4Cl_2}]^+ + \mathrm{Cl^-}$`, '1 mol'],
      [r`$\mathrm{[Co(NH_3)_3Cl_3]}$`, 'None (neutral)', '0 mol'],
    ],
  ),
)}
${MAP('Classification of Isomerism in Coordination Compounds', G.isomerismTree, 'Structural isomers differ in bond connectivity; stereoisomers share connectivity but differ in 3D spatial arrangement.')}
${MAP('Square-Planar MABCD: 3 Geometrical Isomers', G.ptIsomers, 'GATE XL 2021 PYQ: fix one ligand (e.g. Br) and place each of the remaining 3 ligands trans to it.')}
${T('Quick Stereoisomer Count Table (Monodentate A,B,C,D & Symmetrical Bidentate AA)',
  ['Geometry / Type', 'Geometrical (GI)', 'Optical (OI)', 'Notes / Examples'],
  [
    [r`Square planar $\mathrm{MA_2B_2}$`, '2 (cis, trans)', '0', 'cisplatin vs transplatin (plane of symmetry)'],
    [r`Square planar $\mathrm{MABCD}$`, '3', '0', r`$[\mathrm{PtBrCl(NH_3)(py)}]$`],
    [r`Octahedral $\mathrm{MA_4B_2}$`, '2 (cis, trans)', '0', r`$[\mathrm{Co(NH_3)_4Cl_2}]^+$`],
    [r`Octahedral $\mathrm{MA_3B_3}$`, '2 (fac, mer)', '0', r`$[\mathrm{Co(NH_3)_3Cl_3}]$`],
    [r`Octahedral $\mathrm{M(AA)_2B_2}$`, '2 (cis, trans)', 'cis is chiral (2 enantiomers)', r`Total 3 stereoisomers: trans + d/l-cis`],
    [r`Octahedral $\mathrm{M(AA)_3}$`, '1', r`2 ($\Delta, \Lambda$ enantiomers)`, r`$[\mathrm{Co(en)_3}]^{3+}$`],
  ],
)}

<!--pb-->
${h3(4, 'Valence Bond Theory (VBT) & Crystal Field Theory (CFT)')}
${C(r`<p><b>VBT</b> describes coordination bonds as ligand lone pairs donated into hybridised empty metal orbitals ($d^2sp^3$ inner-orbital low-spin vs $sp^3d^2$ outer-orbital high-spin for CN 6; $dsp^2$ square planar vs $sp^3$ tetrahedral for CN 4). <b>CFT</b> treats ligands as point charges/dipoles that lift the five-fold degeneracy of metal $d$ orbitals.</p>`)}
${MAP('Crystal Field Splitting Diagrams', G.cftSplitting, 'In Oₕ fields, ligands lie on axes so e_g rises by +0.6 Δo and t₂g drops by −0.4 Δo. In T_d fields, no ligand lies on an axis so splitting inverts and Δt = (4/9) Δo.')}
${bento(
  span(12, F('Spectrochemical Series (Weak Field → Strong Field, Δo increases)', r`$\mathrm{I^- < Br^- < S^{2-} < SCN^- < Cl^- < F^- < OH^- < C_2O_4^{2-} < H_2O}$` + '<br>' + r`$\mathrm{< NCS^- < EDTA^{4-} < NH_3 < en < bpy < phen < NO_2^- < CN^- < CO}$`, r`$\pi$-donors (weak) $\;\longrightarrow\;$ $\sigma$-donors (intermediate) $\;\longrightarrow\;$ $\pi$-acceptors (strong)`)),
  span(6, F('Octahedral & Tetrahedral CFSE Formulas', r`$\mathrm{CFSE}_{O_h} = (-0.4\,n_{t_{2g}} + 0.6\,n_{e_g})\,\Delta_o + n_p P$` + '<br>' + r`$\mathrm{CFSE}_{T_d} = (-0.6\,n_e + 0.4\,n_{t_2})\,\Delta_t$`, r`no $P$ term in $T_d$ (always high-spin since $\Delta_t \approx 0.44\Delta_o < P$)`)),
  span(6, F('Hydration Enthalpy Double-Hump', r`$\Delta_{\text{hyd}} H^\circ = \text{smooth trend} + \mathrm{CFSE}$`, r`peaks at $d^3$ ($\mathrm{V^{2+}, Cr^{3+}}$) and $d^8$ ($\mathrm{Ni^{2+}}$); dips at $d^0, d^5, d^{10}$`)),
)}
${MAP('High-Spin vs Low-Spin Octahedral d⁴–d⁷', G.spinStateDiagram, 'For d¹–d³, d⁸–d¹⁰, only one spin state exists in octahedral fields. Spin-state choice arises only for d⁴–d⁷ depending on Δo vs pairing energy P.')}
${grid(2,
  T('Classic Ni(II) & Co(II/III) Complexes (GATE Favourite)',
    ['Complex', 'Hybridisation / Geometry', 'Unpaired $e^-$ / Magnetism'],
    [
      [r`$[\mathrm{Ni(CN)_4}]^{2-}$ ($d^8$)`, r`$dsp^2$ · Square planar`, '0 · Diamagnetic'],
      [r`$[\mathrm{NiCl_4}]^{2-}$ ($d^8$)`, r`$sp^3$ · Tetrahedral`, '2 · Paramagnetic (2.83 BM)'],
      [r`$[\mathrm{Ni(CO)_4}]$ ($d^{10}$)`, r`$sp^3$ · Tetrahedral`, '0 · Diamagnetic'],
      [r`$[\mathrm{CoF_6}]^{3-}$ ($d^6$)`, r`$sp^3d^2$ · Octahedral HS`, '4 · Paramagnetic (4.90 BM)'],
      [r`$[\mathrm{Co(NH_3)_6}]^{3+}$ ($d^6$)`, r`$d^2sp^3$ · Octahedral LS`, '0 · Diamagnetic'],
      [r`$[\mathrm{CoCl_4}]^{2-}$ ($d^7$)`, r`$sp^3$ · Tetrahedral (blue)`, '3 · Paramagnetic (3.87 BM)'],
    ],
  ),
  box('trap', 'Trap — CoCl₂ + Conc. HCl Colour Change', r`<p>Adding conc. $\mathrm{HCl}$ to pink aqueous $[\mathrm{Co(H_2O)_6}]^{2+}$ (octahedral, weak $d$–$d$ bands) forms <b>dark blue tetrahedral $[\mathrm{CoCl_4}]^{2-}$</b>. Tetrahedral complexes lack an inversion centre, relaxing the Laporte rule so their colour is far more intense!</p>`),
)}

${h3(5, 'Jahn–Teller Distortion, trans-Effect & 18-Electron Rule')}
${grid(2,
  box('key', 'Jahn–Teller Theorem', r`<p>Any non-linear molecule with an <b>orbitally degenerate electronic ground state</b> distorts geometrically to lower its energy and remove degeneracy. In octahedral complexes:</p><ul><li><b>Strong distortion</b> (asymmetrically filled $e_g$): <b>HS $d^4$</b> ($\mathrm{Cr^{2+}, Mn^{3+}}$), <b>LS $d^7$</b> ($\mathrm{Co^{2+}}$), <b>$d^9$</b> ($\mathrm{Cu^{2+}}$).</li><li><b>Weak distortion</b> (asymmetrically filled $t_{2g}$): $d^1, d^2$, LS $d^4, d^5$, HS $d^6, d^7$.</li><li><b>No distortion</b>: $d^0, d^3, d^8, d^{10}$, HS $d^5$, LS $d^6$.</li></ul>`),
  STEPS('trans-Effect & 18-Electron Rule', [
    r`<b>trans-Effect (kinetic):</b> ligands that labilize the group <i>trans</i> to them in square-planar Pt(II) substitution:<br>$\mathrm{CO, CN^-, C_2H_4 > PR_3, H^- > NO_2^-, I^- > Br^- > Cl^- > py > NH_3 > OH^- > H_2O}$.`,
    r`<b>Synthesis of cisplatin:</b> $[\mathrm{PtCl_4}]^{2-} \xrightarrow{\mathrm{NH_3}} [\mathrm{PtCl_3(NH_3)}]^- \xrightarrow{\mathrm{NH_3}} \text{cis-}[\mathrm{PtCl_2(NH_3)_2}]$ (since $\mathrm{Cl^-}$ directs faster than $\mathrm{NH_3}$).`,
    r`<b>18-Electron Rule (neutral-atom method):</b> sum metal valence $e^-$ + ligand donated $e^-$ ($\mathrm{CO, PR_3, NH_3}=2$; $\mathrm{H, X, CH_3}=1$; $\eta^5\text{-Cp}=5$; $\eta^6\text{-}\mathrm{C_6H_6}=6$; $\text{M–M bond}=1$ per metal). Stable carbonyls obey $18\text{ e}^-$.`,
  ]),
)}

<!--pb-->
${h3(6, 'Bioinorganic Chemistry: O₂ Transport, Electron Transfer & Metalloenzymes')}
${C(r`<p>Essential metals act as structural stabilizers, Lewis acid catalysts, redox centres, and reversible $\mathrm{O_2}$ carriers. Nature tunes metal redox potentials and spin states using macrocyclic rings (porphyrin, chlorin, corrin) and protein ligands (His, Cys, Asp/Glu).</p>`)}
${MAP('Key Bioinorganic Active Sites', G.bioinorganicSites, 'Porphyrin (Hb/Mb), reduced chlorin (chlorophyll), and contracted corrin (Vitamin B₁₂) are all tetrapyrrole macrocycles tuned for Fe²⁺, Mg²⁺, and Co.')}
${MATRIX('High-Yield Bioinorganic Metal–Protein–Function Table',
  ['Protein / Enzyme', 'Metal & State', 'Active Site / Ligand', 'Biological Function'],
  [
    ['<b>Hemoglobin (Hb)</b>', r`$\mathrm{Fe^{2+}}$ (heme)`, r`Tetrameric ($\alpha_2\beta_2$); prox. His`, r`Cooperative $\mathrm{O_2}$ transport (sigmoidal)`],
    ['<b>Myoglobin (Mb)</b>', r`$\mathrm{Fe^{2+}}$ (heme)`, 'Monomeric; prox. His', r`$\mathrm{O_2}$ storage in muscle (hyperbolic)`],
    ['<b>Hemerythrin</b>', r`2 $\mathrm{Fe^{2+}}$ (non-heme)`, r`$\mu$-oxo / carboxylate bridge`, r`$\mathrm{O_2}$ carrier in marine invertebrates`],
    ['<b>Hemocyanin</b>', r`2 $\mathrm{Cu^+}$ (non-heme)`, '3 His per Cu', r`$\mathrm{O_2}$ carrier (blue when oxygenated)`],
    ['<b>Cytochromes</b>', r`$\mathrm{Fe^{2+}/Fe^{3+}}$ (heme)`, 'Axial His/Met or His/His', 'Electron transfer (respiratory chain)'],
    ['<b>Ferredoxins / Fe–S</b>', r`$\mathrm{Fe^{2+}/Fe^{3+}}$`, r`Cys–S & bridging $\mathrm{S^{2-}}$`, r`Low-potential $e^-$ transfer ($[2\text{Fe-}2\text{S}], [4\text{Fe-}4\text{S}]$)`],
    ['<b>Carbonic Anhydrase</b>', r`$\mathrm{Zn^{2+}}$ ($d^{10}$)`, r`$\mathrm{His_3\text{–}Zn\text{–}OH_2}$`, r`Reversible $\mathrm{CO_2 + H_2O \rightleftharpoons HCO_3^- + H^+}$`],
    ['<b>Carboxypeptidase A</b>', r`$\mathrm{Zn^{2+}}$ ($d^{10}$)`, r`$\mathrm{His_2, Glu, H_2O}$`, 'Peptide bond hydrolysis (C-terminal)'],
    ['<b>Nitrogenase</b>', r`$\mathrm{Fe, Mo}$ (FeMoCo)`, r`$\mathrm{Fe_7MoS_9C}$ cluster`, r`$\mathrm{N_2 + 8H^+ + 8e^- \to 2NH_3 + H_2}$`],
    ['<b>Vitamin B₁₂</b>', r`$\mathrm{Co^{+/2+/3+}}$`, 'Corrin ring + axial Co–C', 'Methyl transfer / radical isomerase'],
    ['<b>Chlorophyll a/b</b>', r`$\mathrm{Mg^{2+}}$`, 'Chlorin macrocycle', 'Light harvesting in photosynthesis'],
    ['<b>Superoxide Dismutase</b>', r`$\mathrm{Cu^{2+}/Zn^{2+}}$`, 'Bridging His imidazolate', r`$2\mathrm{O_2^{\cdot-}} + 2\mathrm{H^+} \to \mathrm{O_2 + H_2O_2}$`],
  ],
)}
${box('key', 'Spin-State Change on Oxygenation of Hemoglobin', r`<p>Deoxy-Hb has <b>high-spin $\mathrm{Fe^{2+}}$</b> ($d^6$, $S=2$, paramagnetic), too large to fit inside the porphyrin plane (sits ~0.4 Å out-of-plane, <i>T-state</i>). Upon binding $\mathrm{O_2}$, it becomes <b>low-spin $\mathrm{Fe^{2+}}$</b> ($S=0$, diamagnetic; formal $\mathrm{Fe^{3+}\text{–}O_2^{\cdot-}}$), shrinks into the plane, and pulls the proximal His to trigger cooperative <i>R-state</i> switching.</p>`)}

${h3(7, 'Worked Examples (GATE XL0 PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · CFSE in $\\Delta_o$ & $P$ (Octahedral $d^6$)', r`<p>Calculate the CFSE of high-spin $[\mathrm{CoF_6}]^{3-}$ and low-spin $[\mathrm{Co(NH_3)_6}]^{3+}$ ($Z=27$).</p><p><b>Solution:</b> $\mathrm{Co^{3+}}$ is $d^6$.<br>High-spin ($t_{2g}^4 e_g^2$): $\mathrm{CFSE} = 4(-0.4\Delta_o)+2(0.6\Delta_o) = -0.4\Delta_o$.<br>Low-spin ($t_{2g}^6 e_g^0$): $\mathrm{CFSE} = 6(-0.4\Delta_o)+2P = -2.4\Delta_o + 2P$.</p>`, r`Answer: $-0.4\Delta_o$ (HS) and $-2.4\Delta_o + 2P$ (LS)`),
  ex('Example 2 · Spin-Only Magnetic Moment', r`<p>Find $\mu_{\text{so}}$ for $[\mathrm{Fe(CN)_6}]^{3-}$, $[\mathrm{FeF_6}]^{3-}$, and $[\mathrm{CoCl_4}]^{2-}$.</p><p><b>Solution:</b><br>$[\mathrm{Fe(CN)_6}]^{3-}$: LS $d^5$ ($t_{2g}^5$), $n=1 \Rightarrow \sqrt{3} = 1.73\text{ BM}$.<br>$[\mathrm{FeF_6}]^{3-}$: HS $d^5$ ($t_{2g}^3 e_g^2$), $n=5 \Rightarrow \sqrt{35} = 5.92\text{ BM}$.<br>$[\mathrm{CoCl_4}]^{2-}$: $T_d$ $d^7$ ($e^4 t_2^3$), $n=3 \Rightarrow \sqrt{15} = 3.87\text{ BM}$.</p>`, r`Answer: $1.73$, $5.92$, and $3.87\text{ BM}$`),
)}
${grid(2,
  ex('Example 3 · Geometrical Isomers (GATE XL 2021 NAT)', r`<p>Find the total number of geometrical isomers possible for square-planar $[\mathrm{PtBrCl(NH_3)(py)}]$.</p><p><b>Solution:</b> This is a square-planar $\mathrm{MABCD}$ complex with four distinct monodentate ligands. Fixing Br, the ligand <i>trans</i> to it can be Cl, $\mathrm{NH_3}$, or py—giving 3 distinct isomers (all achiral).</p>`, r`Answer: $\mathbf{3}$`),
  ex('Example 4 · 3c–2e Bonds in Boranes (GATE XL 2022 NAT)', r`<p>How many 3-centre 2-electron (3c–2e) bonds are present in $\mathrm{B_4H_{10}}$?</p><p><b>Solution:</b> In $\mathrm{B_4H_{10}}$ (arachno, $s=4$), each of the 4 bridging hydrogens forms one B–H–B 3c–2e bond. There are 6 terminal B–H bonds and 1 central B–B (2c–2e) bond, with zero B–B–B 3c–2e bonds ($t=0$).</p>`, r`Answer: $\mathbf{4}$`),
)}
${grid(2,
  ex('Example 5 · 18-Electron Rule (Metal Carbonyls)', r`<p>Verify the total valence electron count of $\mathrm{Cr(CO)_6}$, $\mathrm{Fe(CO)_5}$, and $\mathrm{Mn_2(CO)_{10}}$.</p><p><b>Solution:</b><br>$\mathrm{Cr(CO)_6}$: $6 + 6(2) = 18\text{ e}^-$.<br>$\mathrm{Fe(CO)_5}$: $8 + 5(2) = 18\text{ e}^-$.<br>$\mathrm{Mn_2(CO)_{10}}$: per Mn = $7 + 5(2) + 1(\text{Mn–Mn}) = 18\text{ e}^-$ (total $36\text{ e}^-$).</p>`, r`Answer: All obey the $\mathbf{18\text{-electron rule}}$`),
  ex('Example 6 · Bioinorganic Metal–Enzyme Matching', r`<p>Match: (P) Carbonic anhydrase, (Q) Vitamin $\mathrm{B_{12}}$, (R) Chlorophyll, (S) Nitrogenase with: (1) Co, (2) Fe/Mo, (3) $\mathrm{Zn^{2+}}$, (4) $\mathrm{Mg^{2+}}$.</p><p><b>Solution:</b> Carbonic anhydrase uses $\mathrm{Zn^{2+}}$ (Lewis acid), Vitamin $\mathrm{B_{12}}$ contains Co in a corrin ring, Chlorophyll contains $\mathrm{Mg^{2+}}$ in a chlorin ring, and Nitrogenase uses the FeMoCo cluster.</p>`, r`Answer: $\mathbf{P\!\to\!3,\; Q\!\to\!1,\; R\!\to\!4,\; S\!\to\!2}$`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`<b>Inert pair & HSAB:</b> $\mathrm{Tl^+ > Tl^{3+}}$, $\mathrm{Pb^{2+} > Pb^{4+}}$; hard–hard & soft–soft prefer each other ($\mathrm{AgI}$ insoluble vs $\mathrm{AgF}$).`,
  r`<b>$\mathrm{KMnO_4}$ $n$-factors:</b> acidic $=5$ ($\mathrm{Mn^{2+}}$), neutral $=3$ ($\mathrm{MnO_2}$), strongly basic $=1$ ($\mathrm{MnO_4^{2-}}$); $\mathrm{K_2Cr_2O_7}$ acidic $=6$.`,
  r`<b>CFT splitting:</b> $O_h$ ($t_{2g} = -0.4\Delta_o$, $e_g = +0.6\Delta_o$); $T_d$ ($\Delta_t = \tfrac{4}{9}\Delta_o$, always high-spin, no inversion centre).`,
  r`<b>Isomers & VBT:</b> $[\mathrm{PtBrCl(NH_3)(py)}]$ has 3 GI; $[\mathrm{Ni(CN)_4}]^{2-}$ ($dsp^2$, diamag.) vs $[\mathrm{NiCl_4}]^{2-}$ ($sp^3$, 2.83 BM).`,
  r`<b>Jahn–Teller strong:</b> HS $d^4$, LS $d^7$, $d^9$ ($\mathrm{Cu^{2+}}$). <b>18e⁻ rule:</b> count metal + ligand + M–M bonds.`,
  r`<b>Bioinorganic:</b> Hb/Mb ($\mathrm{Fe^{2+}}$ heme), Hemocyanin ($\mathrm{Cu^+}$), Chlorophyll ($\mathrm{Mg^{2+}}$ chlorin), $\mathrm{B_{12}}$ (Co corrin), Carbonic anhydrase ($\mathrm{Zn^{2+}}$), Nitrogenase (FeMoCo).`,
])}
{{CTA}}`
