// GATE XL Biochemistry Ch 06: Cell Signalling
// Build and lint: node tools/notes/build_sheet.mjs bio/cell-signalling --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-cell-signalling.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Comprehensive GATE XL Biochemistry revision sheet covering receptor–ligand binding kinetics (Kd, Scatchard), GPCR/cAMP/IP₃–DAG/NO cascades, RTK–MAPK and PI3K–Akt–mTOR signalling, JAK–STAT and nuclear receptors, developmental pathways (TGF-β, Wnt, Notch, Hedgehog), hormones & neurotransmitters, action potentials & Nernst equilibrium, synaptic transmission, and bacterial two-component/quorum sensing.',
  refs: ['Lehninger Ch 12 · Biosignalling', 'Lodish · Molecular Cell Biology', 'GATE XL Syllabus (2016–2026)'],
  scope: 'receptors · signal-transduction · hormones-neurotransmitters · ion-channels · bacterial-signalling',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Moderate–High (1–2 Qs / yr)'],
  ['PYQ Split', 'Receptors 40% · Transduction 30% · Ion Ch. 20% · Bacterial 10%'],
  ['Format', '50% MCQ · 30% NAT · 20% MSQ'],
  ['PYQs (2016–26)', '10 Tagged Questions'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Extracellular signals bind specific receptors to initiate intracellular amplification cascades altering enzymes, ion flux, or gene expression.')}

${h3(1, 'Signalling Modes, Receptor–Ligand Forces & Receptor Classes')}
${C(r`<p>Hydrophilic signals bind <b>cell-surface receptors</b>; hydrophobic signals (steroids, thyroid hormone, retinoids, vitamin D, NO) cross the membrane to bind <b>intracellular receptors</b>.</p>`)}
${MATRIX('Modes of Intercellular Signalling',
  ['Mode', 'Route / Distance', 'Signal Type', 'Representative Examples'],
  [
    ['<b>Endocrine</b>', 'Long-range (blood)', 'Hormones', 'Insulin, glucagon, epinephrine, cortisol, T₃/T₄'],
    ['<b>Paracrine</b>', 'Short-range (ECF)', 'Local mediators', 'NO, prostaglandins, histamine, EGF, Wnt'],
    ['<b>Autocrine</b>', 'Same cell', 'Growth factors', 'IL-2 in T-cells, tumor self-stimulation (TGF-α)'],
    ['<b>Juxtacrine</b>', 'Direct contact', 'Membrane ligands', 'Delta–Notch, MHC–TCR, FasL–Fas'],
    ['<b>Synaptic</b>', '~20 nm cleft', 'Neurotransmitters', 'ACh, glutamate, GABA, dopamine, serotonin'],
  ],
)}
${T('Major Receptor Superfamilies',
  ['Class', 'Topology', 'Intrinsic Activity', 'Transduction Mechanism', 'Examples'],
  [
    ['<b>GPCR</b>', '7-TM α-helices', 'None (GEF)', 'Heterotrimeric G-protein (Gαs/i/q)', 'β-adrenergic, rhodopsin'],
    ['<b>RTK</b>', '1-TM dimer', 'Tyr kinase', 'Auto-P → SH2 docking (Grb2, PI3K)', 'Insulin R, EGFR, PDGFR'],
    ['<b>Cytokine/JAK</b>', '1-TM dimer', 'Binds JAK', 'JAK trans-P → STAT dimerization', 'EPO, IFN-γ, IL-2, GH'],
    ['<b>Ser/Thr Kin.</b>', '1-TM tetramer', 'Ser/Thr kinase', 'R-Smads → Smad4 complex', 'TGF-β, BMP, activin'],
    ['<b>Ion Channel</b>', 'Multi-subunit', 'Pore gating', 'Direct Na⁺, K⁺, Ca²⁺, Cl⁻ flux', 'nAChR, GABA<sub>A</sub>, NMDA'],
    ['<b>Nuclear R</b>', 'Intracellular', 'TF', 'HRE DNA binding + coactivators', 'GR, ER, TR, RAR, VDR'],
  ],
)}
${grid(2,
  DEF('Reversible Binding Forces (GATE XL 2022 MSQ)', r`Driven by weak <b>non-covalent forces</b>: H-bonds, ionic, van der Waals, and hydrophobic interactions (NOT covalent). Hallmarks: specificity, high affinity, saturability, reversibility.`),
  box('key', 'Plant Immune Receptors (GATE XL 2016 MCQ)', r`<p>Surface <b>PRRs</b> (RLKs/RLPs) mediate <b>PTI</b>; intracellular <b>NLRs</b> (R-proteins) mediate <b>ETI</b>. Salicylic acid → biotrophs (SAR); jasmonic acid/ethylene → necrotrophs &amp; herbivores.</p>`),
)}

${h3(2, 'Receptor–Ligand Binding Kinetics & Scatchard Analysis')}
${C(r`<p>For single-site reversible binding $R + L \underset{k_{\text{off}}}{\overset{k_{\text{on}}}{\rightleftharpoons}} RL$, the <b>dissociation constant</b> $K_d$ measures affinity inversely: smaller $K_d$ = tighter binding (typical hormones: $10^{-11}$–$10^{-9}\text{ M}$).</p>`)}
${SPLIT(G.scatchardPlot, [
  F('Dissociation Constant ($K_d$)', r`$K_d = \dfrac{k_{\text{off}}}{k_{\text{on}}} = \dfrac{[R]_{\text{free}}[L]_{\text{free}}}{[RL]}$`, r`$[R]_{\text{free}} = [R]_{\text{total}} - [RL]$`),
  F('Fractional Occupancy ($\theta$)', r`$\theta = \dfrac{[RL]}{[R]_{\text{total}}} = \dfrac{[L]}{K_d + [L]}$`, r`At 50% saturation ($\theta=0.5$): $[L]_{\text{free}} = K_d$`),
  F('Scatchard Linearization', r`$\dfrac{[RL]}{[L]} = -\dfrac{1}{K_d}[RL] + \dfrac{B_{\max}}{K_d}$`, r`Linear = single non-interacting site class`),
].join(''), 70)}
${T('Key Quantitative Binding & Dose–Response Parameters',
  ['Parameter', 'Definition / Meaning', 'Graphical / Practical Readout', 'Effect of Antagonist'],
  [
    ['<b>$K_d$</b>', 'Dissociation constant ($k_{\\text{off}}/k_{\\text{on}}$); affinity⁻¹', '$[L]_{\\text{free}}$ at 50% saturation ($\\theta=0.5$)', 'Competitive increases apparent $K_d$'],
    ['<b>$B_{\\max}$</b>', 'Total receptor concentration / binding sites', 'x-intercept of Scatchard plot', 'Unchanged by competitive blocker'],
    ['<b>$EC_{50}$</b>', 'Ligand conc. for 50% maximal biological effect', 'Midpoint of sigmoidal log$[L]$ curve', 'Shifts <b>right</b> with competitive antagonist'],
    ['<b>$E_{\\max}$</b>', 'Maximal attainable efficacy / response', 'Upper plateau of dose–response curve', 'Lowered by <b>non-competitive</b> antagonist'],
    ['<b>$n_H$</b>', 'Hill coefficient (degree of cooperativity)', '$n_H>1$ pos., $=1$ none, $<1$ neg.', 'Non-linear Scatchard if $n_H\\neq 1$'],
  ],
)}
${grid(2,
  box('key', 'Hill Cooperativity & Pharmacology', r`<p><b>Hill eq.:</b> $\theta = [L]^{n_H}/(K_d + [L]^{n_H})$. <b>Agonist</b> activates fully; <b>partial agonist</b> gives sub-max $E_{\max}$; <b>inverse agonist</b> reduces basal constitutive activity below zero.</p>`),
  box('trap', 'NAT Trap — Total vs Free Receptor', r`<p>Always subtract bound complex $[RL]$ from total receptor: $[R]_{\text{free}} = [R]_{\text{total}} - [RL]$. Never plug $[R]_{\text{total}}$ directly into the $K_d$ formula!</p>`),
)}

${h3(3, 'GPCRs, Heterotrimeric G-Proteins & Second Messengers')}
${C(r`<p><b>GPCRs</b> (~800 human genes) are 7-TM receptors. Ligand binding converts the receptor into a <b>GEF</b> that swaps GDP for GTP on the Gα subunit of a heterotrimeric G-protein (Gαβγ), releasing active Gα-GTP and free Gβγ.</p>`)}
${MAP('GPCR Cycle, Effector Branches & Toxin Locks', G.gpcrCycle, 'Gα is active when GTP-bound and inactive when GDP-bound. Intrinsic GTPase (+RGS GAP proteins) hydrolyses GTP → GDP to terminate signalling.')}
${MATRIX('Heterotrimeric G-Protein Subfamilies & Effectors',
  ['Gα Class', 'Effector', '2nd Messenger', 'Downstream Outcome', 'Examples / Toxin'],
  [
    ['<b>Gαs</b>', 'Adenylyl cyclase (+)', '↑ cAMP', 'PKA → CREB, glycogenolysis, ↑ HR', 'β₁/β₂, glucagon · <b>Cholera (+)</b>'],
    ['<b>Gαi/o</b>', 'Adenylyl cyclase (−)', '↓ cAMP', '↓ PKA; Gβγ opens GIRK K⁺', 'α₂, M₂ · <b>Pertussis (−)</b>'],
    ['<b>Gαq/11</b>', 'PLCβ (+)', 'IP₃ + DAG + Ca²⁺', 'IP₃ → ER Ca²⁺; DAG+Ca²⁺ → PKC', 'α₁, V₁, M₁/M₃'],
    ['<b>Gα12/13</b>', 'RhoGEF (+)', 'RhoA-GTP', 'Actin remodelling, migration', 'Thrombin, LPA'],
    ['<b>Gαt</b>', 'cGMP PDE (+)', '↓ cGMP', 'Closes Na⁺/Ca²⁺ ch. (hyperpol.)', 'Rhodopsin (vision)'],
  ],
)}
${bento(
  span(6, F('cAMP–PKA Pathway', r`$\text{ATP} \xrightarrow{\text{AC}} \text{cAMP} \xrightarrow{\text{PDE}} 5'\text{-AMP}$`, r`4 cAMP bind R₂C₂ → release 2 active catalytic C subunits`)),
  span(6, F('Phosphoinositide (GATE XL 2023)', r`$\text{PIP}_2 \xrightarrow{\text{PLC}\beta} \text{IP}_3 + \text{DAG}$`, r`IP₃ → ER Ca²⁺ (calmodulin); DAG + Ca²⁺ + PS → PKC`)),
  span(12, F('Nitric Oxide (NO)–sGC–cGMP (GATE XL 2019 MCQ)', r`$\text{L-Arginine} + \text{O}_2 + \text{NADPH} \xrightarrow{\text{NOS}} \text{NO} + \text{L-Citrulline} \;\longrightarrow\; \text{sGC} \uparrow\text{cGMP} \to \text{PKG}$`, r`Vasodilation in smooth muscle; sildenafil blocks PDE5 (cGMP breakdown).`)),
)}
${grid(2,
  box('trap', 'Bacterial Toxins — Classic PYQ Contrast', r`<p><b>Cholera toxin</b> (<i>V. cholerae</i>): ADP-ribosylates Arg on <b>Gαs</b> → kills GTPase → <b>locked ON</b> (↑↑ cAMP → CFTR Cl⁻/H₂O secretion).<br><b>Pertussis toxin</b> (<i>B. pertussis</i>): ADP-ribosylates Cys on <b>Gαi</b> → blocks GDP→GTP → <b>locked OFF</b> (no inhibition → ↑ cAMP).</p>`),
  PTS('Desensitization & Amplification', [
    '<b>GRK</b> phosphorylates active GPCR tail → <b>β-arrestin</b> blocks G-protein &amp; recruits clathrin (endocytosis).',
    '<b>Caffeine/theophylline</b> inhibit cAMP phosphodiesterase (PDE).',
    'Enzymatic cascades (AC → PKA → phosphorylase kinase) yield ~10⁸-fold amplification.',
  ]),
)}

${h3(4, 'Receptor Tyrosine Kinases (RTKs), MAPK & PI3K–Akt–mTOR')}
${C(r`<p>RTKs (EGFR, PDGFR, VEGFR, insulin R) undergo <b>ligand-induced dimerization</b> and <b>trans-autophosphorylation</b> on cytoplasmic tyrosines (insulin R is a pre-formed α₂β₂ tetramer).</p>`)}
${MAP('RTK Dimerization → Ras–MAPK & PI3K–Akt–mTOR Axes', G.rtkMapk, 'SH2/PTB domains recognize phosphotyrosine (pY); SH3 recognizes proline-rich (PxxP); PH binds membrane phosphoinositides (PIP₂/PIP₃).')}
${bento(
  span(6, F('Ras Small GTPase Cycle', r`$\text{Ras-GDP} \underset{\text{GAP (NF1)}}{\overset{\text{GEF (SOS)}}{\rightleftharpoons}} \text{Ras-GTP}$`, r`Farnesyl-anchored; G12V/Q61L kills GTPase (oncogenic)`)),
  span(6, F('3-Tier MAPK Kinase Relay', r`$\text{Raf} \xrightarrow{\text{P}} \text{MEK} \xrightarrow{\text{P}} \text{ERK1/2}$`, r`MAPKKK (Ser/Thr) → MAPKK (dual) → MAPK (KSR scaffold)`)),
  span(12, F('PI3K–Akt–mTOR Survival Axis', r`$\text{PIP}_2 \underset{\text{PTEN}}{\overset{\text{PI3K}}{\rightleftharpoons}} \text{PIP}_3 \longrightarrow \text{PDK1 + Akt/PKB} \longrightarrow \text{mTORC1}$`, r`Akt inactivates pro-apoptotic BAD &amp; FOXO, triggers GLUT4 translocation, activates eNOS.`)),
)}
${T('Modular Protein Interaction Domains',
  ['Domain', 'Target Motif', 'Key Proteins', 'Role'],
  [
    ['<b>SH2</b>', 'pY + C-term residue', 'Grb2, PI3K (p85), PLCγ, STAT', 'Docks onto phosphorylated RTKs / JAKs'],
    ['<b>PTB</b>', 'NPXpY motif', 'IRS-1 (insulin), Shc', 'Links insulin receptor to PI3K &amp; Grb2'],
    ['<b>SH3</b>', 'Proline-rich (PxxP)', 'Grb2, Src, Crk', 'Constitutively links Grb2 to SOS'],
    ['<b>PH</b>', 'PIP₂ / PIP₃', 'Akt, PDK1, PLCδ, Btk', 'Membrane recruitment of cytosolic kinases'],
  ],
)}

${h3(5, 'JAK–STAT & Nuclear (Intracellular) Receptors')}
${C(r`<p>Cytokine receptors (EPO, IFN, IL-2, GH) lack intrinsic kinase activity and bind cytoplasmic <b>JAK1–3 / Tyk2</b> kinases, creating a direct route to the nucleus without second messengers.</p>`)}
${MAP('Cytokine Receptor → JAK–STAT Nuclear Signalling', G.jakStat, 'Negative feedback: SOCS blocks JAK & marks receptors for degradation; SHP phosphatases remove pY; PIAS blocks STAT DNA binding.')}
${grid(2,
  DEF('Nuclear Receptor Domains', r`<b>A/B:</b> AF-1 activation · <b>C (DBD):</b> 2 Cys₄ zinc fingers · <b>D:</b> hinge + NLS · <b>E/F (LBD):</b> ligand, dimerization, HSP90 &amp; AF-2 (recruits p300/CBP HAT coactivators).`),
  box('key', 'Corepressors vs Coactivators', r`<p>Unliganded Type II receptors bind NCoR/SMRT → <b>HDAC</b> (closed chromatin). Ligand flips helix 12 → recruits SRC-1, p300/CBP → <b>HAT</b> (open chromatin, transcription ON).</p>`),
)}
${MATRIX('Type I vs Type II Nuclear Receptors',
  ['Feature', 'Type I (Steroid Hormone R)', 'Type II (Non-Steroid Nuclear R)'],
  [
    ['<b>Examples</b>', 'GR, ER, PR, AR, MR', 'TR, RAR, VDR, PPAR'],
    ['<b>Unliganded</b>', 'Cytosol + <b>HSP90/HSP70</b> chaperones', '<b>Nucleus</b>, bound to DNA HRE'],
    ['<b>Dimer</b>', '<b>Homodimer</b> (after HSP90 release)', '<b>Heterodimer with RXR</b>'],
    ['<b>DNA Element</b>', 'Inverted repeats (3 bp spacer)', 'Direct repeats (AGGTCA, DR1–5)'],
    ['<b>Basal State</b>', 'Inactive (sequestered)', 'Active repression (corepressor + <b>HDAC</b>)'],
  ],
)}

${h3(6, 'Developmental & Stress Signalling Pathways')}
${C(r`<p>Four conserved pathways—<b>TGF-β/Smad</b>, <b>Wnt/β-catenin</b>, <b>Notch/NICD</b>, and <b>Hedgehog/Gli</b>—control embryonic patterning, stem cell fate, and homeostasis.</p>`)}
${MAP('Four Core Developmental Pathways', G.tgfWntNotchHedgehog, 'Unique Notch logic: juxtacrine Delta/Jagged binding triggers dual cleavage (ADAM + γ-secretase), sending NICD directly to the nucleus.')}
${MATRIX('Comparative Summary of Developmental & Immune Pathways',
  ['Pathway', 'Ligand', 'Receptor', 'Cytosolic Switch', 'Transcription Factor'],
  [
    ['<b>TGF-β / BMP</b>', 'TGF-β, BMP', 'TβRII/I (Ser/Thr)', 'R-Smad (2/3 or 1/5/8) P', '<b>Smad2/3–Smad4</b>'],
    ['<b>Wnt</b>', 'Wnt', 'Frizzled + LRP5/6', 'Dvl blocks <b>APC–Axin–GSK3β</b>', '<b>β-catenin</b> + TCF/LEF'],
    ['<b>Notch</b>', 'Delta/Jagged', 'Notch (1-TM)', '<b>γ-secretase</b> cleaves NICD', '<b>NICD</b> + CSL/RBP-J'],
    ['<b>Hedgehog</b>', 'Shh / Ihh', 'Ptch1 → Smo', 'Ptch1 releases Smo in cilium', '<b>Gli-A</b> (stops Gli-R)'],
    ['<b>NF-κB</b>', 'TNF-α, LPS', 'TNFR / TLR4', 'IKK P-labels <b>IκB</b> → degraded', '<b>NF-κB (p50/p65)</b>'],
  ],
)}
${grid(2,
  box('trap', 'Wnt & Hedgehog Are ON by Relief of Inhibition', r`<p><b>Wnt OFF:</b> GSK3β phosphorylates β-catenin → proteasome. <b>Hh OFF:</b> Ptch1 suppresses Smo → Gli cleaved to repressor Gli-R. Ligands lift constitutive brakes!</p>`),
  box('key', 'Apoptosis Convergence (Caspase Cascade)', r`<p><b>Extrinsic:</b> FasL/TNF → FADD → <b>Caspase-8</b>. <b>Intrinsic:</b> Bax/Bak → Cyt c → Apaf-1 → <b>Caspase-9</b>. Both activate effector <b>Caspases-3/7</b>.</p>`),
)}

${h3(7, 'Hormones, Neurotransmitters & Signalling Integration')}
${T('Chemical Classification of Hormones',
  ['Class', 'Precursor', 'Plasma Transport', 'Receptor', 'Examples'],
  [
    ['<b>Peptides/Proteins</b>', 'Preprohormones', 'Free (short t₁/₂)', 'GPCR / RTK', 'Insulin, glucagon, GH, ADH'],
    ['<b>Catecholamines</b>', 'L-Tyrosine', 'Free (very short)', 'GPCR', 'Epinephrine, NE, dopamine'],
    ['<b>Thyroid (T₃/T₄)</b>', 'Iodinated Tyr', 'TBG-bound (days)', '<b>Nuclear II</b>', 'T₃ (active), T₄'],
    ['<b>Steroids</b>', 'Cholesterol', 'Carrier-bound (long)', '<b>Nuclear I</b>', 'Cortisol, aldosterone, ER/AR'],
    ['<b>Eicosanoids</b>', 'Arachidonate (20:4)', 'Local (sec–min)', 'GPCR', 'PGE₂, TXA₂, leukotrienes'],
  ],
)}
${MATRIX('Major Neurotransmitters',
  ['Transmitter', 'Precursor', 'Receptor(s)', 'Net Effect / Clinical Link'],
  [
    ['<b>ACh</b>', 'Choline + Ac-CoA', 'Nicotinic (Na⁺) · Muscarinic (GPCR)', 'Excitatory NMJ; M₂ heart (−); cleared by <b>AChE</b>'],
    ['<b>Glutamate</b>', 'α-KG / Gln', 'AMPA, Kainate, <b>NMDA</b> (Ca²⁺)', 'Major <b>excitatory</b> CNS; NMDA → LTP/memory'],
    ['<b>GABA</b>', 'Glu (GAD+PLP)', 'GABA<sub>A</sub> (Cl⁻) · GABA<sub>B</sub> (Gαi)', 'Major <b>inhibitory</b> brain; target of benzodiazepines'],
    ['<b>Glycine</b>', 'Serine', 'GlyR (Cl⁻ channel)', 'Spinal cord inhibitory; blocked by strychnine'],
    ['<b>Dopamine</b>', 'Tyr → L-DOPA', 'D₁ (Gαs) · D₂ (Gαi)', 'Motor/reward; loss → Parkinson’s disease'],
    ['<b>Serotonin</b>', 'L-Tryptophan', '5-HT₃ (ion ch.) · others GPCR', 'Mood/sleep; SSRIs block SERT reuptake'],
  ],
)}
${box('key', 'Metabolic Opposition & Scaffolding', r`<p><b>Insulin</b> (RTK → PI3K/Akt): ↑ GLUT4, ↑ glycogen/FA synthesis, ↓ gluconeogenesis. <b>Glucagon/Epinephrine</b> (Gαs → cAMP/PKA): ↑ glycogenolysis, ↑ gluconeogenesis, ↑ lipolysis. Scaffolds like <b>AKAPs</b> (PKA) and <b>KSR</b> (MAPK) localize complexes and prevent unwanted crosstalk.</p>`)}

${h3(8, 'Ion Channels, Equilibrium Potentials & Action Potential')}
${C(r`<p>The <b>Na⁺/K⁺-ATPase</b> (3 Na⁺ out / 2 K⁺ in per ATP) and resting K⁺ leak maintain $V_m \approx -70\text{ mV}$. Reaching threshold ($-55\text{ mV}$) triggers an all-or-none <b>action potential</b>.</p>`)}
${MAP('Phases of the Neuronal Action Potential', G.actionPotential, 'Depolarization = voltage-gated Na⁺ influx. Repolarization = Na⁺ inactivation + voltage-gated K⁺ efflux (GATE XL 2025 MCQ!).')}
${bento(
  span(6, F('Nernst Equilibrium Potential', r`$E_X = \dfrac{RT}{zF}\ln\dfrac{[X]_o}{[X]_i} = \dfrac{2.303\,RT}{zF}\log_{10}\dfrac{[X]_o}{[X]_i}$`, r`$z=+1$: <b>58.2 mV</b> (20 °C) · <b>59.2 mV</b> (25 °C) · <b>61.5 mV</b> (37 °C)`)),
  span(6, F('Goldman–Hodgkin–Katz (GHK)', r`$V_m = \dfrac{RT}{F}\ln\dfrac{P_K[K^+]_o + P_{Na}[Na^+]_o + P_{Cl}[Cl^-]_i}{P_K[K^+]_i + P_{Na}[Na^+]_i + P_{Cl}[Cl^-]_o}$`, r`Permeability-weighted potential; at rest $P_K \gg P_{Na}$`)),
)}
${T('Ion Gradients, Equilibrium Potentials & Blockers',
  ['Ion', '[X]₀ (out)', '[X]ᵢ (in)', '$E_X$ (37 °C)', 'Key Channel / Blocker'],
  [
    ['<b>Na⁺</b>', '~145 mM', '~12 mM', '<b>+60 to +66 mV</b>', 'Voltage-gated Na⁺ blocked by <b>TTX</b>'],
    ['<b>K⁺</b>', '~4 mM', '~140 mM', '<b>−90 to −95 mV</b>', 'Voltage-gated K⁺ blocked by <b>TEA</b>'],
    ['<b>Ca²⁺</b>', '~1.5–2 mM', '~0.1 µM', '<b>+120 to +130 mV</b>', 'Triggers vesicle exocytosis &amp; contraction'],
    ['<b>Cl⁻</b>', '~115 mM', '~4–10 mM', '<b>−70 to −80 mV</b>', 'GABA<sub>A</sub>/GlyR ($z=-1$ flips log ratio)'],
  ],
)}
${grid(2,
  STEPS('Chemical Synaptic Transmission', [
    'AP reaches terminal → opens <b>voltage-gated Ca²⁺ channels</b>.',
    'Ca²⁺ binds <b>synaptotagmin</b> → <b>SNARE</b> fusion &amp; exocytosis.',
    'Transmitter crosses ~20 nm cleft → <b>EPSP</b> (Na⁺/Ca²⁺) or <b>IPSP</b> (Cl⁻/K⁺).',
    'Cleared by <b>AChE</b>, reuptake (SERT/DAT), or diffusion.',
  ]),
  box('key', 'Refractory Periods & Saltatory Conduction', r`<p><b>Absolute:</b> Na⁺ channels inactivated → guarantees one-way propagation. <b>Relative:</b> K⁺ channels closing (hyperpolarized); needs stronger stimulus. Myelin enables rapid <b>saltatory conduction</b> between nodes of Ranvier.</p>`),
)}

${h3(9, 'Bacterial Signalling, Quorum Sensing & Biofilm Regulation')}
${MAP('Two-Component His–Asp Phosphorelay & Quorum Sensing', G.twoComponent, 'Bacterial Asp-P acyl-phosphates are acid-labile for fast shut-off, unlike stable eukaryotic Ser/Thr/Tyr phosphoesters.')}
${MATRIX('Key Bacterial Signalling Systems & Second Messengers',
  ['System / Signal', 'Group', 'Mechanism', 'Output'],
  [
    ['<b>EnvZ / OmpR</b>', '<i>E. coli</i>', 'HK → RR phosphorelay', 'Osmoregulation (OmpF / OmpC porins)'],
    ['<b>PhoR / PhoB</b>', 'Bacteria', 'HK → RR phosphorelay', 'Pi starvation (alkaline phosphatase)'],
    ['<b>CheA / CheY</b>', '<i>E. coli</i>', 'MCP → CheA → CheY-P', 'CheY-P → CW tumble; CheR/B adapt'],
    ['<b>AHL (LuxI/R)</b>', 'Gram (−)', 'Homoserine lactone + TF', 'Bioluminescence, virulence'],
    ['<b>AIP</b>', 'Gram (+)', 'Oligopeptide + 2-comp.', 'Virulence, competence (<i>S. aureus</i>)'],
    ['<b>AI-2</b>', 'Gram (−)/(+)', 'Furanosyl borate diester', 'Universal interspecies quorum signal'],
    ['<b>c-di-GMP</b>', '<i>P. aeruginosa</i>', 'DGC (makes) / PDE (breaks)', '<b>Planktonic → biofilm switch</b> (GATE 2026)'],
  ],
)}
${box('trap', 'Bacterial Second Messenger Distinction', r`<p><b>c-di-GMP</b> = biofilm master regulator (<i>P. aeruginosa</i>) · <b>cAMP–CRP</b> = catabolite repression (<i>E. coli lac</i> operon) · <b>ppGpp</b> = stringent response (amino acid starvation).</p>`)}

${h3(10, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Equilibrium $K_d$ (GATE XL 2026 NAT)', r`<p>To $10\text{ nM}$ receptor, ligand was added. At equilibrium, $[L]_{\text{free}}=5\text{ nM}$ and $[RL]=6\text{ nM}$. Find $K_d$.<br><b>Solution:</b> $[R]_{\text{free}}=10-6=4\text{ nM}$.<br>$K_d=\dfrac{[R]_{\text{free}}[L]_{\text{free}}}{[RL]}=\dfrac{4\times 5}{6}=3.33\text{ nM}$.</p>`, r`Answer: $\mathbf{3.33 \times 10^{-9}\text{ M}}$`),
  ex('Example 2 · 50% Saturation (GATE XL 2022 NAT)', r`<p>$K_d=0.25\times 10^{-7}\text{ M}$; single-site receptor is 50% saturated. Find $[L]_{\text{free}}$ in nM.<br><b>Solution:</b> At $\theta=0.5$, $[L]_{\text{free}}=K_d$.<br>Convert: $0.25\times 10^{-7}\text{ M}=25\times 10^{-9}\text{ M}=25\text{ nM}$.</p>`, r`Answer: $\mathbf{25\text{ nM}}$`),
)}
${grid(2,
  ex('Example 3 · Na⁺ Nernst Potential at 20 °C (GATE XL 2023 NAT)', r`<p>$[\text{Na}^+]_o=10[\text{Na}^+]_i$, $T=293.15\text{ K}$, $R=1.987$, $F=23062$.<br>$E_{\text{Na}}=\dfrac{1.987\times 293.15}{1\times 23062}\ln(10)=0.05816\text{ V}=58.16\text{ mV}$.</p>`, r`Answer: $\mathbf{+58.16\text{ mV}}$ (key: 57.8–58.8)`),
  ex('Example 4 · Cholera vs Pertussis Toxin Readout', r`<p><b>Cholera:</b> ADP-ribosylates Arg on Gαs → kills GTPase → Gαs locked ON → <b>↑↑ cAMP</b>.<br><b>Pertussis:</b> ADP-ribosylates Cys on Gαi → locks GDP → blocks inhibition → <b>↑ cAMP</b>.</p>`, r`Answer: <b>Both elevate cAMP</b>`),
)}
${ex('Example 5 · Phosphoinositide Cascade & Second Messengers (GATE XL 2023 MSQ / 2019 MCQ)', r`<p>Activated <b>PLCβ/γ</b> hydrolyses membrane phospholipid <b>PIP₂</b> (substrate) into two second messengers: water-soluble <b>IP₃</b> (releases ER <b>Ca²⁺</b>) and membrane-bound <b>DAG</b> (activates <b>PKC</b> with Ca²⁺ + PS). PIP₂ itself is NOT a second messenger; PIP₃ comes from PI3K.</p>`, r`Answer: <b>IP₃, DAG (and downstream Ca²⁺)</b>`)}

${h3(11, 'Last-Minute Exam Checklist')}
${PTS('Before You Enter the Exam Hall', [
  '<b>Binding:</b> $K_d=[R]_{\\text{free}}[L]_{\\text{free}}/[RL]$; subtract $[RL]$ from $[R]_{\\text{total}}$; 50% sat $\\Rightarrow [L]_{\\text{free}}=K_d$. Scatchard slope $=-1/K_d$, x-int $=B_{\\max}$.',
  '<b>Reversible forces:</b> non-covalent only (H-bond, ionic, vdW, hydrophobic).',
  '<b>GPCR &amp; Toxins:</b> Gαs (+AC, cholera ON), Gαi (−AC, pertussis OFF), Gαq (PLCβ → IP₃/DAG). NO from <b>L-arginine</b> → sGC → cGMP.',
  '<b>RTK/JAK/Nuclear:</b> SH2→pY, SH3→PxxP, PH→PIP₃. PTEN opposes PI3K. Type I nuclear = cytosol/HSP90/homodimer; Type II = nucleus/RXR.',
  '<b>Developmental:</b> TGF-β→Smad; Wnt→β-catenin; Notch→γ-secretase/NICD; Hh→Ptch releases Smo→Gli-A.',
  '<b>Action potential &amp; Nernst:</b> Depol = Na⁺ in; repol = <b>K⁺ out</b>. $z=+1$: 58.2 mV (20 °C), 59.2 mV (25 °C), 61.5 mV (37 °C).',
  '<b>Bacterial:</b> His→Asp (labile acyl-P); AHL (Gram−), AIP (Gram+), AI-2 (universal); <i>P. aeruginosa</i> biofilm = <b>c-di-GMP</b>.',
])}
{{CTA}}`
