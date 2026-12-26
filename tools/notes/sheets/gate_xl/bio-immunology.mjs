// GATE XL Biochemistry Ch 08: Immunology
// Build and lint: node tools/notes/build_sheet.mjs bio/immunology --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-immunology.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'High-yield revision sheet covering the full GATE XL Biochemistry Immunology syllabus: lymphoid organs and immune cells, innate PRRs/TLRs and NK cells, adaptive B/T activation and kinetics, immunoglobulin structure, V(D)J recombination, hybridoma/HAT selection, MHC I/II processing, complement cascades, tolerance and hypersensitivity Types I–IV, vaccines, and medical parasitology.',
  refs: ['Kuby Immunology (Owen, Punt, Stranford)', 'Abbas Cellular & Molecular Immunology', 'GATE XL Biochemistry PYQs (2016–2026)'],
  scope: 'innate · adaptive · antibodies & V(D)J · hybridoma/HAT · MHC I/II · complement · lymphoid organs · tolerance & disorders · vaccines · parasitology.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (45 PYQs, 2016–2026)'],
  ['Top Subtopics', 'Antibodies 31% · Parasitology 20% · Lymphoid 11%'],
  ['Format', '71% MCQ · 27% MSQ · 2% NAT'],
  ['Syllabus', 'GATE XL1 · Biochemistry Ch 08'],
])}
${MAP('Big-Picture Immune Architecture', G.conceptMap, 'Innate sensors (PRRs/TLRs) respond within hours and activate dendritic cells/macrophages (APCs). APCs bridge to adaptive immunity by presenting processed peptides on MHC-I/II with co-stimulation (B7–CD28) to drive antigen-specific Humoral (B cell/antibody) and Cell-Mediated (CD4⁺/CD8⁺ T cell) immunity with long-lived memory.')}

${h3(1, 'Lymphoid Organs, Hematopoiesis & Immune Cells')}
${C(r`<p>All blood and immune cells derive from pluripotent <b>hematopoietic stem cells (HSCs)</b> in the bone marrow, branching into <b>common myeloid progenitors (CMPs)</b> (innate phagocytes, granulocytes, RBCs, platelets) and <b>common lymphoid progenitors (CLPs)</b> (B, T, NK, and some dendritic cells). In GATE XL, leukocyte abundance order and primary vs secondary organ roles are frequent direct MCQs.</p>`)}
${T('Primary vs Secondary Lymphoid Organs',
  ['Type', 'Organ', 'Key Role', 'Exam Fact'],
  [
    ['<b>1°</b>', 'Bone Marrow', 'Hematopoiesis; <b>B-cell maturation</b> & central tolerance.', 'BCR rearrangement; IL-7 from stroma.'],
    ['<b>1°</b>', 'Thymus', '<b>T-cell maturation</b>: +ve (cortex) & −ve (medulla) selection.', 'Involutes w/ age; <b>AIRE</b> drives self-Ag.'],
    ['<b>2°</b>', 'Spleen', 'Filters <b>blood-borne</b> Ag; clears old RBCs (red pulp).', 'White pulp: PALS (T) & follicles (B).'],
    ['<b>2°</b>', 'Lymph Nodes', 'Filters <b>lymph/tissue</b> Ag; adaptive priming.', 'Cortex (B), Paracortex (T/HEVs), Medulla (PC).'],
    ['<b>2°</b>', 'MALT / GALT', 'Mucosal immunity (Peyer’s patches, tonsils, BALT).', '<b>M cells</b> sample Ag; secretory <b>IgA</b>.'],
  ],
)}
${MATRIX('Human Peripheral Leukocytes (WBCs) — Abundance & Signature Markers',
  ['Cell Type', '% WBCs', 'Lineage / Nucleus', 'Core Function & Key Markers'],
  [
    ['<b>Neutrophils</b>', '<b>60–70%</b>', 'Myeloid · Multi-lobed', 'Most abundant; acute bacteria, phagocytosis, NETs.'],
    ['<b>Lymphocytes</b>', '20–40%', 'Lymphoid · Round', '<b>B</b> (CD19/20), <b>T</b> (CD3; CD4/8), <b>NK</b> (CD16/56).'],
    ['<b>Monocytes / Mφ</b>', '2–8%', 'Myeloid · Kidney', 'Tissue Mφ & DCs; CD14, phagocytosis, APC.'],
    ['<b>Eosinophils</b>', '1–4%', 'Myeloid · Bilobed', '<b>Helminths</b> (IgE ADCC, MBP) & late allergy.'],
    ['<b>Basophils / Mast</b>', '< 1%', 'Myeloid · Granular', '<b>FcεRI</b> binds IgE → <b>histamine</b>, leukotrienes.'],
  ],
)}
${grid(2,
  DEF('Never Let Monkeys Eat Bananas', r`Normal adult WBC abundance mnemonic (highest $\to$ lowest): <b>N</b>eutrophils (60–70%) &gt; <b>L</b>ymphocytes (20–40%) &gt; <b>M</b>onocytes (2–8%) &gt; <b>E</b>osinophils (1–4%) &gt; <b>B</b>asophils (&lt;1%).`),
  box('key', 'Key Marker Shortcuts', r`<p><b>All T cells:</b> CD3⁺. <b>Helper T:</b> CD3⁺CD4⁺. <b>CTL:</b> CD3⁺CD8⁺. <b>Treg:</b> CD4⁺CD25⁺FoxP3⁺. <b>B cells:</b> CD19⁺/CD20⁺/MHC-II⁺. <b>NK cells:</b> CD3⁻CD16⁺CD56⁺. <b>Dendritic cells:</b> most potent naive T-cell APC (high B7/CD80-86).</p>`),
)}

${h3(2, 'Innate Immunity — Barriers, PRRs, TLRs & NK Cells')}
${C(r`<p><b>Innate immunity</b> is germline-encoded, immediate (0–12 h), non-clonal, and lacks classical immunological memory. It distinguishes self from non-self using <b>pattern recognition receptors (PRRs)</b> that bind conserved microbial structures called <b>PAMPs</b> (pathogen-associated molecular patterns) or host stress signals called <b>DAMPs</b> (damage-associated molecular patterns).</p>`)}
${bento(
  span(6, DEF('Four Lines of Innate Barriers', r`<b>Anatomic:</b> skin, keratin, mucosal cilia. <b>Physiologic:</b> stomach pH (~1–2), fever, lysozyme (cleaves β1→4 peptidoglycan), defensins, type I IFNs. <b>Phagocytic:</b> neutrophils, Mφ, DCs. <b>Inflammatory:</b> vasodilation, histamine, TNF-α, IL-1β, IL-6, leukocyte extravasation (selectins → integrins).`)),
  span(6, DEF('Phagocytic Killing (O₂-Dependent)', r`<b>Respiratory burst:</b> phagocyte <b>NADPH oxidase</b> generates superoxide (O₂<sup>•−</sup>) → H₂O₂ (SOD) → hypochlorous acid (HOCl, via <b>myeloperoxidase</b>). <b>iNOS</b> produces NO. O₂-independent: lysozyme, defensins, lactoferrin, cathepsins.`)),
)}
${T('Major Toll-Like Receptors (TLRs) & Non-TLR Innate Sensors',
  ['Sensor', 'Location', 'Key PAMP Ligand(s)', 'Adaptor / Outcome'],
  [
    ['<b>TLR1/2/6</b>', 'Plasma mem.', 'Lipoproteins, peptidoglycan, LTA (Gram⁺)', 'MyD88 → NF-κB'],
    ['<b>TLR4</b>', 'Plasma mem.', '<b>LPS</b> of Gram⁻ bacteria (MD-2, CD14)', '<b>MyD88 & TRIF</b> → NF-κB + IFN-β'],
    ['<b>TLR5</b>', 'Plasma mem.', 'Bacterial <b>flagellin</b>', 'MyD88 → NF-κB'],
    ['<b>TLR3</b>', 'Endosome', 'Viral <b>dsRNA</b>', '<b>TRIF only</b> → IRF3 → IFN-α/β'],
    ['<b>TLR7 / 8</b>', 'Endosome', 'Viral <b>ssRNA</b>', 'MyD88 → IRF7 → IFN-α/β'],
    ['<b>TLR9</b>', 'Endosome', 'Unmethylated <b>CpG DNA</b>', 'MyD88 → IRF7 → IFN-α/β'],
    ['<b>NOD/NLRP3</b>', 'Cytosol', 'PGN fragments; crystals / K⁺ efflux', 'NF-κB; <b>Inflammasome</b> → IL-1β'],
    ['<b>RIG-I/cGAS</b>', 'Cytosol', '5′-ppp RNA; cytosolic dsDNA (STING)', 'IRF3 → Type I IFN'],
  ],
)}
${grid(2,
  box('key', 'NK Cells — Missing-Self & ADCC', r`<p><b>NK cells</b> (CD3⁻CD16⁺CD56⁺) lack TCR/BCR and destroy virus-infected or tumor cells without prior sensitization. They balance activating receptors against inhibitory receptors (KIRs) that recognize <b>MHC-I</b>: if a cell downregulates MHC-I (<b>“missing-self”</b>), inhibition is lost and NK releases perforin/granzyme. NK cells also perform <b>ADCC</b> by binding IgG-coated targets via <b>FcγRIII (CD16)</b>.</p>`),
  box('trap', 'Trap — Innate vs Adaptive', r`<p><b>Type I IFNs (IFN-α/β)</b> induce an antiviral state in <i>neighboring</i> uninfected cells (via PKR, RNase L, Mx protein). <b>IFN-γ (Type II)</b> is secreted mainly by Th1/NK/CTL cells and activates macrophages (MHC-II upregulation). Only <b>TLR3</b> uses TRIF exclusively; only <b>TLR4</b> uses both MyD88 and TRIF.</p>`),
)}

${h3(3, 'Adaptive Immunity — Clonal Selection, B/T Activation & Kinetics')}
${C(r`<p><b>Adaptive immunity</b> exhibits four hallmarks: <b>specificity</b>, <b>diversity</b>, <b>memory</b>, and <b>self/non-self discrimination</b>. According to Burnet’s <b>clonal selection theory</b>, each naive lymphocyte carries a single unique receptor specificity generated before antigen encounter; antigen binds and expands only the matching clone into effector and memory cells.</p>`)}
${grid(2,
  STEPS('Three-Signal Naive T-Cell Activation', [
    r`<b>Signal 1 (Specificity):</b> TCR + CD4/CD8 binds peptide–MHC complex on professional APC (DC, Mφ, or B cell).`,
    r`<b>Signal 2 (Co-stimulation):</b> T-cell <b>CD28</b> binds APC <b>B7-1/B7-2 (CD80/CD86)</b>. Signal 1 alone induces <b>anergy</b> (tolerance).`,
    r`<b>Signal 3 (Polarization):</b> APC cytokines drive differentiation (e.g., IL-12 → Th1; IL-4 → Th2; IL-6/TGF-β → Th17).`,
  ]),
  STEPS('T-Dependent (TD) vs T-Independent (TI) B-Cell Activation', [
    r`<b>TD antigens (proteins):</b> B cell internalizes Ag via BCR, presents peptide on MHC-II to CD4⁺ Tfh cell, receives <b>CD40L–CD40</b> + cytokines → <b>germinal center</b> (CSR, somatic hypermutation, affinity maturation, memory).`,
    r`<b>TI antigens (polysaccharides/LPS):</b> Cross-link BCR directly (TI-2) or trigger TLR + BCR (TI-1) → mainly <b>IgM</b>, <b>no memory</b>, weak/no class switching.`,
    r`<b>CTLA-4 (CD152) & PD-1:</b> inhibitory checkpoint receptors that dampen T-cell activation to prevent autoimmunity.`,
  ]),
)}
${T('CD4⁺ Helper T-Cell Subsets & Effector Cytokine Profiles',
  ['Subset', 'Polarizing', 'TF', 'Signature Cytokine(s)', 'Primary Function'],
  [
    ['<b>Th1</b>', 'IL-12, IFN-γ', 'T-bet', '<b>IFN-γ</b>, IL-2', 'Intracellular microbes; Mφ (M1), CTL help.'],
    ['<b>Th2</b>', '<b>IL-4</b>', 'GATA3', '<b>IL-4, IL-5, IL-13</b>', 'Helminths & allergy; IgE (IL-4), eosinophils (IL-5).'],
    ['<b>Th17</b>', 'IL-6, TGF-β', 'RORγt', 'IL-17, IL-22', 'Extracellular bacteria/fungi; <b>neutrophils</b>.'],
    ['<b>Treg</b>', 'TGF-β, IL-2', '<b>FoxP3</b>', '<b>IL-10, TGF-β</b>', 'Peripheral tolerance; suppresses T cells.'],
    ['<b>Tfh</b>', 'IL-6, IL-21', 'Bcl-6', 'IL-21', 'GC B-cell help: CSR, SHM, affinity mat.'],
  ],
)}
${MAP('Primary vs Secondary Serum Antibody Kinetics', G.primarySecondaryResponse, 'On first antigen exposure (Day 0), a lag phase of 5–7 days precedes Peak I, dominated by low-affinity pentameric IgM followed by a modest IgG rise. Upon booster exposure (Day 28), memory B cells mount Peak II within 1–3 days: a rapid, prolonged, 100–1000× surge of high-affinity class-switched IgG, while IgM kinetics remain roughly similar to the primary response.')}
${box('key', 'CD8⁺ CTL Killing Mechanisms', r`<p>Cytotoxic T lymphocytes (CTLs) recognize viral/tumor peptides on <b>MHC-I</b> and induce apoptosis by two pathways: (1) <b>Perforin / Granzyme</b> granule exocytosis (perforin forms pores; granzyme B activates caspase-3/BID), and (2) <b>FasL–Fas (CD95)</b> death-receptor signaling (activates caspase-8). Both avoid necrotic spill of live intracellular virions.</p>`)}

${h3(4, 'Antibodies (Immunoglobulins) — Structure, Isotypes & Cleavage')}
${C(r`<p>Antibodies are Y-shaped glycoproteins composed of <b>two identical heavy (H) chains (~50–70 kDa)</b> and <b>two identical light (L) chains (~25 kDa, κ or λ)</b> linked by inter-chain disulfide (–S–S–) bonds. Each domain (~110 aa) folds into an antiparallel β-sandwich <b>immunoglobulin fold</b> stabilized by an intra-chain disulfide bond. <b>Antibody isotype (IgG, IgM, IgA, IgD, IgE) is determined strictly by the constant region of the heavy chain (C<sub>H</sub>)</b>.</p>`)}
${MAP('IgG Monomer Architecture & Proteolytic Cleavage', G.antibodyStructure, 'Each antigen-binding site (paratope) is formed by pairing VH and VL domains containing three hypervariable complementarity-determining regions (CDR1–3) apiece. The flexible hinge (proline/cysteine-rich) lies between CH1 and CH2. Papain cuts ABOVE the hinge S–S bonds yielding 2 monovalent Fab fragments + 1 crystallizable Fc fragment (~50 kDa each). Pepsin cuts BELOW the hinge S–S bonds yielding 1 divalent F(ab′)₂ fragment (~100 kDa, retains agglutination/precipitation) plus degraded Fc peptides.')}
${T('Proteolytic & Chemical Fragmentation of IgG (~150 kDa)',
  ['Treatment', 'Cut / Reduction Site', 'Products Generated', 'Binds Ag?', 'Precipitates / Cross-links?', 'Fixes C′ / FcR?'],
  [
    ['<b>Papain</b>', 'Above hinge S–S', '<b>2 Fab</b> (50 kDa) + <b>1 Fc</b> (50 kDa)', 'Yes (Fab, mono)', '<b>No</b> (monovalent)', 'Yes (Fc only)'],
    ['<b>Pepsin</b>', 'Below hinge S–S', '<b>1 F(ab′)₂</b> (100 kDa) + Fc peptides', 'Yes (divalent)', '<b>Yes</b> (divalent)', '<b>No</b> (Fc degraded)'],
    ['<b>β-ME / DTT</b>', 'Reduces S–S bonds', '<b>2 H chains</b> (50 kDa) + <b>2 L chains</b> (25 kDa)', 'Weak / Lost', 'No', 'No (denatured)'],
  ],
)}
${T('The Five Human Immunoglobulin Isotypes — Complete Exam Matrix',
  ['Isotype', 'H Chain', 'Form / MW', 'Serum %', 'Val.', 'C1q', 'Key Functions & Exam Facts'],
  [
    ['<b>IgG</b>', 'γ (1–4)', 'Monomer (150)', '<b>75–80%</b>', '2', 'Yes', 'Longest t<sub>½</sub> (23 d, <b>FcRn</b>); <b>placenta</b>; opsonization, ADCC, 2° response.'],
    ['<b>IgM</b>', 'μ', 'Pentamer (970)+J', '5–10%', '<b>10</b>', '<b>Best</b>', '<b>10 H + 10 L</b>; 1° peak & fetus; naive BCR; highest avidity.'],
    ['<b>IgA</b>', 'α (1–2)', 'Dimer+J+SC', '10–15%', '2/<b>4</b>', 'No', '<b>Secretions</b> (tears, milk, gut); SC blocks protease cleavage.'],
    ['<b>IgE</b>', 'ε', 'Monomer (190)', '0.002%', '2', 'No', '<b>Allergy, asthma</b> (Type I) & <b>helminths</b>; binds <b>FcεRI</b>.'],
    ['<b>IgD</b>', 'δ', 'Monomer (180)', '0.2%', '2', 'No', 'Co-expressed w/ IgM on <b>mature naive B cells</b>.'],
  ],
)}
${grid(2,
  DEF('Isotype vs Allotype vs Idiotype', r`<b>Isotype:</b> C<sub>H</sub>/C<sub>L</sub> differences shared by ALL healthy members of a species (IgG vs IgM; κ vs λ). <b>Allotype:</b> allelic C-region variants differing between <i>individuals</i>. <b>Idiotype:</b> unique V<sub>H</sub>/V<sub>L</sub> CDR sequence of a single B-cell clone (antigen specificity).`),
  DEF('Affinity vs Avidity (GATE Classic)', r`<b>Affinity ($K_a = 1/K_d$):</b> strength of a <i>single</i> paratope–epitope interaction (higher in 2° IgG after SHM). <b>Avidity:</b> total cumulative binding strength across multiple valencies (e.g., pentameric <b>IgM</b> has low per-site affinity but very high avidity).`),
)}
${box('key', 'Common Immunodetection Assays (Quick Contrast)', r`<p><b>Indirect ELISA:</b> coats Ag, detects sample Ab via enzyme-linked 2° Ab. <b>Sandwich ELISA:</b> captures Ag between two non-overlapping mAbs (highest specificity). <b>Western blot:</b> SDS-PAGE → membrane transfer → Ab probe (MW + identity). <b>Immunoprecipitation:</b> isolates protein complexes via Protein A/G beads (binds IgG Fc). <b>FACS / Flow cytometry:</b> measures fluorescence (surface CD markers) + FSC (size) & SSC (granularity).</p>`)}

${h3(5, 'Generation of Diversity — V(D)J Recombination, CSR & Hybridomas')}
${C(r`<p>The human genome has only ~20,000 genes yet produces &gt;10¹¹ unique antibody specificities through <b>somatic recombination (V(D)J)</b>, <b>junctional diversity (P/N nucleotides)</b>, <b>combinatorial H–L pairing</b>, and post-antigen <b>somatic hypermutation (SHM)</b>.</p>`)}
${MAP('Heavy-Chain Somatic Recombination (V–D–J) & Class Switching', G.vdjRecombination, 'Recombination signal sequences (RSS: conserved 7-mer + 12 or 23 bp spacer + 9-mer) enforce the 12/23 rule: a 12-RSS can ONLY recombine with a 23-RSS. In heavy chain, D segments are flanked by 12-RSS on both sides while VH and JH carry 23-RSS, so D→J always occurs before V→DJ and direct V→J is forbidden. Light chains (κ, λ) have no D segment (V–J only). Later, AID initiates Class Switch Recombination (CSR) to swap Cμ for Cγ/Cα/Cε while keeping the exact same VDJ variable exon.')}
${bento(
  span(6, F('Combinatorial + Junctional Diversity', r`$\text{Heavy}=V_H\times D_H\times J_H,\quad \text{Light}=V_L\times J_L$<br>$\text{Total Ab}\approx (V_H D_H J_H)\times(V_L J_L)$`, r`human ≈ 45×23×6 × (40×5 + 30×4) ≈ 2×10⁶ before junctional diversity`)),
  span(6, DEF('Key Enzymes & Genetic Phenomena', r`<b>RAG1/RAG2:</b> lymphoid-specific endonuclease creating DNA DSBs at RSS (deficiency → <b>SCID</b>). <b>TdT:</b> template-independent N-nucleotide addition at junctions. <b>AID:</b> cytidine deaminase required for <b>SHM & CSR</b> (deficiency → <b>Hyper-IgM</b>). <b>Allelic exclusion:</b> each B cell expresses only 1 productive H & 1 L allele (monospecificity).`)),
)}
${MAP('Hybridoma Technology & HAT Medium Selection (Köhler & Milstein)', G.hatSelection, 'To produce unlimited identical monoclonal antibodies (mAbs), spleen B cells from an immunized mouse (HGPRT⁺, mortal) are fused with HGPRT⁻ myeloma cells (immortal) using PEG. Cells are grown in HAT medium: Aminopterin blocks the de novo purine/pyrimidine synthesis pathway, forcing cells to rely on Hypoxanthine & Thymidine via the salvage pathway (requiring HGPRT & TK). Unfused myeloma cells (HGPRT⁻) die immediately; unfused B cells die by senescence; only fused hybridomas (HGPRT⁺ + immortal) survive.')}
${box('trap', 'Trap — Aminopterin, Monoclonal vs Polyclonal, Humanization', r`<p>If asked <i>“Which component of HAT blocks de novo nucleotide synthesis?”</i> → <b>Aminopterin</b> (dihydrofolate reductase inhibitor). Note suffix naming for therapeutic mAbs: <b>-omab</b> (mouse, 0% human), <b>-ximab</b> (chimeric, ~65% human), <b>-zumab</b> (humanized CDR-grafted, ~90–95% human), <b>-umab</b> (fully human, 100%).</p>`)}

${h3(6, 'MHC & Antigen Presentation (HLA Complex)')}
${C(r`<p>T-cell receptors (TCRs) cannot recognize free soluble antigen; they recognize <b>linear processed peptides bound to self-MHC molecules</b> (<i>MHC restriction</i>). The human MHC is the <b>HLA complex on chromosome 6p21</b>. It is <b>polygenic</b> (multiple class I/II loci), highly <b>polymorphic</b> (hundreds of alleles in population), and <b>codominantly expressed</b> (both maternal and paternal haplotypes expressed on every cell).</p>`)}
${MAP('Endogenous (MHC-I) vs Exogenous (MHC-II) Antigen Processing', G.mhcPathways, 'Cytosolic proteins (viral, tumor) are ubiquitinated, cleaved by the proteasome into 8–10 aa peptides, pumped into the ER by TAP1/2, loaded into the closed α1/α2 cleft of MHC-I, and presented to CD8⁺ CTLs. Extracellular antigens enter endosomes/phagolysosomes (13–25 aa peptides), where acidic proteases degrade the invariant chain (Ii) leaving CLIP in the MHC-II cleft; HLA-DM swaps CLIP for antigenic peptide to present to CD4⁺ Th cells.')}
${T('MHC Class I vs MHC Class II — Direct Structural & Functional Comparison',
  ['Feature', 'MHC Class I (HLA-A, -B, -C)', 'MHC Class II (HLA-DP, -DQ, -DR)'],
  [
    ['<b>Chain Composition</b>', '1 polymorphic α chain (45 kDa) + non-covalent <b>β₂-microglobulin</b> (12 kDa, chr 15)', 'Heterodimer of polymorphic <b>α chain</b> (33 kDa) + <b>β chain</b> (28 kDa)'],
    ['<b>Peptide-Binding Cleft</b>', 'Formed by <b>α1 and α2 domains</b> (<b>closed ends</b>)', 'Formed by <b>α1 and β1 domains</b> (<b>open ends</b>)'],
    ['<b>Peptide Length</b>', 'Short: <b>8–10 amino acids</b>', 'Longer: <b>13–25 amino acids</b> (ends overhang)'],
    ['<b>Cell Distribution</b>', '<b>All nucleated cells</b> + platelets (absent on mature RBCs)', '<b>Professional APCs only</b>: DCs, Mφ, B cells (and thymic epithelium)'],
    ['<b>Presenting T Cell / Co-R</b>', '<b>CD8⁺</b> cytotoxic T cell (CD8 binds α3 domain)', '<b>CD4⁺</b> helper T cell (CD4 binds β2 domain)'],
    ['<b>Source / Processing</b>', '<b>Endogenous</b> (cytosolic) · Proteasome + <b>TAP1/2</b>', '<b>Exogenous</b> (vesicular) · Endosome + <b>Ii / CLIP / HLA-DM</b>'],
  ],
)}
${grid(2,
  box('key', 'Cross-Presentation & Non-Classical MHC', r`<p><b>Cross-presentation:</b> specialized dendritic cells route exogenous phagocytosed antigen (e.g., from dying tumor/virus-infected cells) into the <b>MHC-I pathway</b> to prime naive CD8⁺ CTLs. <b>CD1</b> molecules (MHC-I-like) present <b>microbial lipids/glycolipids</b> (e.g., mycobacterial mycolic acid) to NKT cells.</p>`),
  box('trap', 'Trap — MHC-I Cleft Question (GATE XL 2025)', r`<p><b>Peptide-binding cleft in MHC-I is formed by α1 and α2 domains</b> (NOT β₂-microglobulin; β₂m only stabilizes folding and surface expression). In <b>MHC-II</b>, the cleft is formed by <b>α1 and β1</b> domains.</p>`),
)}

${h3(7, 'The Complement System')}
${C(r`<p>The <b>complement system</b> consists of &gt;30 heat-labile serum and membrane proteins (heat-inactivated at 56 °C for 30 min) that amplify humoral and innate immunity through sequential proteolytic activation. All three initiation pathways converge on <b>C3 convertase</b> and culminate in the pore-forming <b>Membrane Attack Complex (MAC, C5b–9)</b>.</p>`)}
${MAP('Three Complement Pathways Converging on C3/C5 Convertase & MAC', G.complementCascade, 'Classical (Ag–Ab complexes), Lectin (mannose-binding lectin on microbial sugars), and Alternative (spontaneous C3 tick-over on pathogen surfaces) converge to cleave C3 → C3a + C3b. Adding C3b forms C5 convertase, cleaving C5 → C5a + C5b. C5b recruits C6, C7, C8, and multiple C9 subunits to punch a transmembrane pore causing osmotic lysis of Gram⁻ bacteria and enveloped viruses.')}
${T('High-Yield Complement Proteins, Functions & Clinical Defects',
  ['Component', 'Pathway', 'Primary Function', 'Defect / Note'],
  [
    ['<b>C1q, r, s</b>', 'Classical', 'Binds Fc (C<sub>H</sub>2 IgG / C<sub>H</sub>3 IgM); ≥2 sites.', 'Loss → <b>SLE-like</b> disease.'],
    ['<b>MBL + MASP</b>', 'Lectin', 'Binds mannose/GlcNAc; Ab-independent.', 'Homolog of C1qrs.'],
    ['<b>B, D, Properdin</b>', 'Alternative', 'Builds & stabilizes <b>C3bBb</b> convertase.', 'Amplification loop.'],
    ['<b>C3a, C4a, C5a</b>', 'Anaphylatoxins', 'Mast degranulation; <b>C5a = chemoattractant</b>.', 'C5a &gt; C3a &gt; C4a.'],
    ['<b>C3b (C4b)</b>', 'Opsonin', 'Tags microbes for <b>CR1</b>; C5 convertase.', 'Loss → pyogenic inf.'],
    ['<b>C5b–9</b>', 'MAC pore', 'Transmembrane pore → osmotic lysis.', 'Loss → <b><i>Neisseria</i></b>.'],
    ['<b>C1-INH/DAF/CD59</b>', 'Regulators', 'Inhibit C1r/s, convertase, C9 polymerization.', 'Angioedema / PNH.'],
  ],
)}
${box('key', 'Four Major Complement Effector Outcomes (Mnemonic: L-O-C-A)', r`<p><b>L</b>ysis (MAC C5b–9) · <b>O</b>psonization (C3b → CR1/CR3 on phagocytes) · <b>C</b>hemotaxis (C5a recruits neutrophils) · <b>A</b>naphylaxis / inflammation (C3a, C5a trigger mast cells). Plus <b>immune complex clearance</b> (C3b-coated complexes bind RBC CR1 for delivery to liver/spleen).</p>`)}

${h3(8, 'Tolerance, Hypersensitivity (Types I–IV), Autoimmunity & Deficiencies')}
${C(r`<p><b>Immunological tolerance</b> prevents self-reactivity via <b>central tolerance</b> (clonal deletion / negative selection in bone marrow & thymus; receptor editing in B cells) and <b>peripheral tolerance</b> (anergy, Treg suppression via IL-10/TGF-β, activation-induced cell death, and sequestration in immune-privileged sites like eye/brain/testis).</p>`)}
${T('Gell & Coombs Hypersensitivity Classification — Types I to IV',
  ['Type', 'Name / Time', 'Mediator', 'Mechanism & Examples'],
  [
    ['<b>I</b>', 'Allergic (min–h)', '<b>IgE</b> + Mast', 'FcεRI cross-link → histamine. <b>Anaphylaxis, asthma</b>, hives.'],
    ['<b>II</b>', 'Cytotoxic (h)', '<b>IgG/IgM</b> + C′/NK', 'Cell-surface Ag lysis/block. <b>Rh hemolytic, Graves, MG</b>, Goodpasture.'],
    ['<b>III</b>', 'Immune complex (h–d)', '<b>IgG/IgM</b> + sol. Ag', 'Complexes deposit → C3a/C5a/PMNs. <b>SLE, Arthus, serum sickness</b>.'],
    ['<b>IV</b>', 'DTH (<b>48–72 h</b>)', '<b>T cells (No Ab!)</b>', 'Th1/CTL → Mφ / lysis. <b>Mantoux/PPD, contact dermatitis</b>, T1D, MS.'],
  ],
)}
${bento(
  span(6, DEF('Selected Autoimmune Disorders', r`<b>Organ-specific:</b> Type 1 diabetes (pancreatic β cells), Hashimoto thyroiditis (anti-TPO), Graves (anti-TSHR agonist), Myasthenia gravis (anti-AChR), Multiple sclerosis (myelin basic protein). <b>Systemic:</b> SLE (anti-dsDNA, anti-Sm), Rheumatoid arthritis (RF = IgM anti-IgG Fc; anti-CCP).`)),
  span(6, DEF('Primary & Secondary Immunodeficiencies', r`<b>SCID:</b> RAG1/2, ADA, or γc defect (no T/B cells). <b>XLA (Bruton):</b> BTK defect (no mature B cells/Ab). <b>DiGeorge:</b> 22q11.2 deletion (thymic aplasia, no T cells). <b>Hyper-IgM:</b> CD40L or AID defect (no CSR). <b>CGD:</b> NADPH oxidase defect (catalase⁺ bacteria). <b>HIV/AIDS:</b> gp120 binds <b>CD4 + CCR5/CXCR4</b> → progressive CD4⁺ depletion.`)),
)}

${h3(9, 'Vaccines & Immunization')}
${C(r`<p>Immunity can be acquired <b>actively</b> (host makes Ab + memory) or <b>passively</b> (pre-formed Ab transferred: fast protection, <b>no memory</b>). Examples: <b>natural passive</b> = maternal IgG across placenta &amp; colostrum IgA; <b>artificial passive</b> = anti-venom, rabies/tetanus immunoglobulin (TIG); <b>natural active</b> = infection; <b>artificial active</b> = vaccination.</p>`)}
${T('Major Vaccine Platforms — Composition, Pros & Cons',
  ['Platform', 'Composition', 'Examples', 'Key Notes'],
  [
    ['<b>Live-Attenuated</b>', 'Weakened live microbe', 'MMR, OPV, BCG, Yellow fever', 'Humoral + CTL; 1 dose; avoid in pregnancy/SCID.'],
    ['<b>Inactivated</b>', 'Killed intact microbe', 'IPV (Salk), Rabies, Hep A', 'Safe; mainly humoral; needs boosters.'],
    ['<b>Toxoid</b>', 'Inactivated exotoxin', '<b>Tetanus</b>, <b>Diphtheria</b>', 'Neutralizes toxin; needs boosters.'],
    ['<b>Subunit / VLP</b>', 'Purified protein / VLP', '<b>Hep B</b> (HBsAg), <b>HPV</b>', 'Very safe; needs adjuvant (alum).'],
    ['<b>Conjugate</b>', 'Polysaccharide + carrier', 'Hib, PCV, Meningococcal', 'TI-2 → <b>TD</b>; protects infants &lt;2 yr.'],
    ['<b>mRNA / Vector</b>', 'Encodes Ag endogenously', 'SARS-CoV-2 mRNA; Ad vector', 'Induces both <b>CTL + Ab</b>; cold chain.'],
  ],
)}
${grid(2,
  F('Herd Immunity Threshold ($H$)', r`$H = 1 - \dfrac{1}{R_0}$`, r`$R_0$ = basic reproduction number. E.g. measles $R_0 \approx 12\text{–}18 \implies H \approx 92\text{–}95\%$.`),
  box('key', 'Adjuvants & Route Logic', r`<p><b>Adjuvants</b> (e.g., <b>Alum</b> [Al(OH)₃], MF59, AS04) enhance immunogenicity via depot effect and innate PRR/inflammasome activation (danger signal). <b>OPV</b> induces mucosal <b>sIgA</b> at the gut entry portal; <b>IPV</b> induces mainly systemic <b>IgG</b>.</p>`),
)}

${h3(10, 'Medical Parasitology & Vector-Borne Diseases')}
${C(r`<p>Parasitology accounts for <b>20% of GATE XL Immunology PYQs (9/45)</b>—mostly matching diseases to exact scientific names, classifying protozoa vs helminths vs bacteria, and identifying insect vectors. Memorize both tables below verbatim.</p>`)}
${T('High-Yield Protozoal Diseases',
  ['Disease', 'Organism (Protozoan)', 'Vector / Route', 'Exam Fact'],
  [
    ['<b>Malaria</b>', '<i>Plasmodium</i> spp.', '<b><i>Anopheles</i></b> mosquito', 'Apicomplexan; liver + RBCs.'],
    ['<b>Sleeping Sickness</b>', '<b><i>Trypanosoma brucei</i></b>', '<b>Tsetse fly</b> (<i>Glossina</i>)', 'VSG antigenic variation.'],
    ['<b>Chagas Disease</b>', '<b><i>Trypanosoma cruzi</i></b>', '<b>Triatomine (kissing) bug</b>', 'Intracellular amastigote.'],
    ['<b>Kala-azar</b>', '<i>Leishmania donovani</i>', '<b>Sandfly</b> (<i>Phlebotomus</i>)', 'Replicates in <b>Mφ</b>.'],
    ['<b>Toxoplasmosis</b>', '<b><i>Toxoplasma gondii</i></b>', 'Cat feces / raw meat', '<b>Obligate intracellular</b>; TORCH.'],
    ['<b>Amoebiasis</b>', '<i>Entamoeba histolytica</i>', 'Fecal–oral (cysts)', 'Flask-shaped ulcers; liver abscess.'],
    ['<b>Giardiasis</b>', '<i>Giardia lamblia</i>', 'Fecal–oral (cysts)', 'Flagellate; 2 nuclei; steatorrhea.'],
  ],
)}
${T('High-Yield Helminthic & Vector-Borne Non-Protozoal Diseases',
  ['Disease', 'Organism (Group)', 'Vector / Route', 'Exam Fact'],
  [
    ['<b>Elephantiasis</b>', '<b><i>Wuchereria bancrofti</i></b> (Nematode)', '<b>Mosquito</b> (<i>Culex/Aedes</i>)', 'Blocks lymphatics; nocturnal.'],
    ['<b>Schistosomiasis</b>', '<i>Schistosoma</i> (Trematode)', 'Freshwater <b>snail</b>', 'Cercariae pierce skin; fluke.'],
    ['<b>Taeniasis</b>', '<i>Taenia solium/saginata</i> (Cestode)', 'Meat / fecal–oral eggs', 'Tapeworm; neurocysticercosis.'],
    ['<b>Ascariasis</b>', '<i>Ascaris lumbricoides</i> (Nematode)', 'Fecal–oral (eggs)', 'Giant roundworm; lung phase.'],
    ['<b>Dengue / Zika</b>', 'Arboviruses (NOT parasite)', '<b><i>Aedes aegypti</i></b> mosquito', 'Common MSQ distractor.'],
    ['<b>Lyme Disease</b>', '<b><i>Borrelia burgdorferi</i></b> (Bacterium)', '<b><i>Ixodes</i> tick</b>', 'Spirochete; bull’s-eye rash.'],
    ['<b>RMSF</b>', '<i>Rickettsia rickettsii</i> (Bacterium)', '<i>Dermacentor</i> tick', 'Obligate intracellular.'],
  ],
)}
${box('trap', 'Trap — Mosquito Vector MSQ (GATE XL 2024)', r`<p><b>Mosquito-transmitted parasites:</b> <i>Plasmodium</i> (<i>Anopheles</i>) and <i>Wuchereria bancrofti</i> (<i>Culex/Aedes</i>). <b>NOT mosquitoes:</b> <i>Trypanosoma brucei</i> (tsetse fly), <i>T. cruzi</i> (kissing bug), <i>Leishmania</i> (sandfly), <i>Borrelia</i> (tick), <i>Toxoplasma</i> (cat feces/food). Also distinguish <b>protozoa</b> (unicellular eukaryotes: <i>Plasmodium, Toxoplasma, Trypanosoma, Leishmania, Entamoeba, Giardia</i>) from <b>helminths</b> (multicellular worms) and <b>bacteria</b> (<i>Borrelia, Rickettsia</i>).</p>`)}

${h3(11, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Papain, Pepsin & Reducing SDS-PAGE',
    r`<p>A pure sample of human IgG (~150 kDa) is treated separately with (i) papain, (ii) pepsin, and (iii) β-mercaptoethanol (β-ME), then analyzed by <b>non-reducing</b> (for i, ii) or <b>reducing</b> (for iii) SDS-PAGE. Predict the band MW(s) observed in each lane.</p>
    <p><b>Solution:</b><br>• <b>(i) Papain</b> cuts <i>above</i> the hinge disulfides → 2 Fab (~50 kDa each) + 1 Fc (~50 kDa) → <b>single band at ~50 kDa</b> (mass: $3\times 50 = 150\,\text{kDa}$).<br>• <b>(ii) Pepsin</b> cuts <i>below</i> the hinge disulfides → 1 F(ab′)₂ (~100 kDa) + small degraded Fc peptides (&lt;10 kDa) → <b>major band at ~100 kDa</b>.<br>• <b>(iii) β-ME</b> breaks all inter-chain S–S bonds → 2 Heavy (50 kDa) + 2 Light (25 kDa) → <b>two bands at 50 kDa and 25 kDa</b> ($2\times 50 + 2\times 25 = 150\,\text{kDa}$).</p>`,
    r`Answer: (i) 50 kDa (2 Fab + 1 Fc) · (ii) 100 kDa (F(ab′)₂) · (iii) 50 &amp; 25 kDa (2H + 2L)`),
  ex('Example 2 · MHC Haplotype Inheritance & Graft Rejection',
    r`<p>A diploid mouse strain has genotype <b>H-2<sup>a/b</sup></b> (maternal haplotype <i>a</i>, paternal haplotype <i>b</i>). It is crossed with an <b>H-2<sup>c/d</sup></b> mouse. (1) How many distinct F₁ genotypes are possible? (2) Can an <b>F₁ (H-2<sup>a/c</sup>)</b> accept a skin graft from its <b>H-2<sup>a/b</sup></b> parent?</p>
    <p><b>Solution:</b><br>• <b>(1)</b> Because linked MHC loci are inherited <i>en bloc</i> as haplotypes: $a/c,\ a/d,\ b/c,\ b/d$ → <b>4 distinct F₁ genotypes</b> (each 25%).<br>• <b>(2)</b> MHC is <b>codominant</b>. The <b>H-2<sup>a/b</sup></b> parent expresses both <i>a</i> and <i>b</i> alleles. The F₁ (<i>a/c</i>) recipient expresses <i>a</i> and <i>c</i> — it lacks <b><i>b</i></b>, so its T cells recognize <i>b</i> as foreign and <b>reject the parent graft</b>. Conversely, an F₁ graft carries <i>c</i> (foreign to parent), whereas an inbred <b>parent A → (A×B) F₁</b> graft IS accepted because F₁ expresses all parental alleles.</p>`,
    r`Answer: (1) <b>4 genotypes</b> · (2) <b>No (rejected)</b> — donor expresses foreign H-2<sup>b</sup>`),
)}
${grid(2,
  ex('Example 3 · Hypersensitivity Type Matching',
    r`<p>Match each clinical event to its Gell &amp; Coombs Type:<br><b>P.</b> Wheal-and-flare skin test within 15 min &nbsp;|&nbsp; <b>Q.</b> Positive Mantoux (PPD) induration at 48–72 h &nbsp;|&nbsp; <b>R.</b> Erythroblastosis fetalis (anti-Rh IgG) &nbsp;|&nbsp; <b>S.</b> Lupus nephritis (anti-dsDNA complexes in glomeruli).</p>
    <p><b>Solution:</b><br>• <b>P</b> → immediate mast-cell degranulation via IgE/FcεRI = <b>Type I</b>.<br>• <b>Q</b> → delayed T-cell/Mφ reaction (48–72 h, no Ab) = <b>Type IV</b>.<br>• <b>R</b> → IgG targeting RhD on fetal RBC surface → hemolysis = <b>Type II</b>.<br>• <b>S</b> → soluble Ag–Ab immune complex deposition + C′ = <b>Type III</b>.</p>`,
    r`Answer: <b>P–I · Q–IV · R–II · S–III</b>`),
  ex('Example 4 · Hybridoma & HAT Medium Metabolic Logic',
    r`<p>A researcher fuses spleen B cells from an immunized mouse with mutant myeloma cells lacking <b>HGPRT</b> and plates the mixture in HAT medium. Which cell type(s) survive after 2 weeks, and what happens if <b>aminopterin is omitted</b>?</p>
    <p><b>Solution:</b><br>• <b>In complete HAT:</b> Aminopterin blocks <i>de novo</i> purine/thymidylate synthesis. Unfused HGPRT⁻ myeloma cells cannot use hypoxanthine (salvage blocked) → <b>die</b>. Unfused B cells have HGPRT⁺ but finite lifespan → <b>die</b>. Only fused <b>B cell × myeloma hybridomas</b> (HGPRT⁺ AND immortal) → <b>survive</b>.<br>• <b>Without aminopterin:</b> The <i>de novo</i> pathway stays active, so unfused HGPRT⁻ myeloma cells proliferate rapidly and <b>overgrow the hybridomas</b>.</p>`,
    r`Answer: Only <b>Hybridomas</b> survive in HAT; without aminopterin, <b>myeloma cells overgrow</b>`),
)}
${grid(2,
  ex('Example 5 · Affinity vs Avidity & Pentameric IgM (Quantitative)',
    r`<p>An individual’s primary serum contains pentameric <b>IgM</b> with single-site $K_d = 10^{-5}\,\text{M}$ ($K_a = 10^5\,\text{M}^{-1}$). After a booster, affinity-matured <b>IgG</b> shows $K_d = 10^{-9}\,\text{M}$. (1) By what factor did single-site affinity increase? (2) How many H and L chains does 1 mole of secretory IgM pentamer contain?</p>
    <p><b>Solution:</b><br>• <b>(1)</b> $K_a(\text{IgG}) = 1/10^{-9} = 10^9\,\text{M}^{-1}$; ratio $= \dfrac{10^9}{10^5} = \mathbf{10^4\times}$ (10,000-fold higher intrinsic affinity).<br>• <b>(2)</b> Each IgM monomer is $H_2L_2$. A pentamer has $5$ monomers linked by 1 J chain → $5\times 2 = \mathbf{10\text{ heavy } (\mu)}$ chains and $5\times 2 = \mathbf{10\text{ light}}$ chains (total 20 polypeptide chains + 1 J chain; 10 paratopes).</p>`,
    r`Answer: (1) <b>10⁴-fold</b> higher affinity · (2) <b>10 H + 10 L chains</b> (IgM pentamer)`),
  ex('Example 6 · Herd Immunity NAT & Combinatorial V(D)J Diversity',
    r`<p><b>(a)</b> A respiratory virus has $R_0 = 4$. Compute the minimum herd immunity threshold (%) required to halt sustained transmission.<br><b>(b)</b> A hypothetical locus contains $40\,V_H,\ 20\,D_H,\ 6\,J_H$ and $30\,V_L,\ 5\,J_L$ segments. Compute the maximum combinatorial antibody diversity (ignoring junctional diversity and SHM).</p>
    <p><b>Solution:</b><br>• <b>(a)</b> $H = 1 - \dfrac{1}{R_0} = 1 - \dfrac{1}{4} = 0.75 = \mathbf{75\%}$.<br>• <b>(b)</b> Heavy: $40\times 20\times 6 = 4{,}800$. Light: $30\times 5 = 150$. Total $= 4{,}800\times 150 = \mathbf{7{,}20{,}000}\ (7.2\times 10^5)$.</p>`,
    r`Answer: (a) <b>75%</b> · (b) <b>$7.2\times 10^5$</b> distinct antibodies`),
)}

${h3(12, 'Last-Minute Exam-Hall Checklist')}
${PTS('Must-Recall Facts Before You Enter GATE XL', [
  r`<b>WBC order:</b> Neutrophils (60–70%) &gt; Lymphocytes &gt; Monocytes &gt; Eosinophils &gt; Basophils. Primary organs: Bone marrow (B), Thymus (T).`,
  r`<b>TLRs:</b> TLR4 = LPS (MyD88 + TRIF); TLR3 = dsRNA (TRIF only); TLR7/8 = ssRNA; TLR9 = CpG DNA. NK cells kill MHC-I-low targets (missing-self) &amp; mediate ADCC via CD16.`,
  r`<b>Antibody isotype</b> = Heavy-chain C region (C<sub>H</sub>). <b>IgG:</b> placenta, FcRn, 2° surge. <b>IgM:</b> pentamer (10 H + 10 L), J chain, 1° peak, best C1q fixer. <b>IgA:</b> dimer + J + SC in secretions. <b>IgE:</b> allergy/asthma &amp; helminths (FcεRI).`,
  r`<b>Cleavage:</b> Papain (above hinge) → 2 Fab + 1 Fc (50 kDa); Pepsin (below hinge) → 1 F(ab′)₂ (100 kDa) + Fc peptides; β-ME → 2H (50) + 2L (25).`,
  r`<b>V(D)J &amp; CSR:</b> 12/23 RSS rule (D→J then V→DJ); RAG1/2 (SCID), TdT (N-additions), AID (SHM/CSR, Hyper-IgM). <b>HAT:</b> Aminopterin blocks <i>de novo</i>; only HGPRT⁺ hybridoma survives.`,
  r`<b>MHC:</b> I = α1/α2 cleft + β2m (8–10 aa, proteasome/TAP, CD8⁺); II = α1/β1 cleft (13–25 aa, Ii/CLIP/HLA-DM, CD4⁺). Codominant &amp; polymorphic.`,
  r`<b>Complement:</b> Classical/Lectin/Alternative → C3 convertase → C3b (opsonin) / C3a, C5a (anaphylatoxins, C5a chemoattractant) → C5 convertase → MAC (C5b–9 lysis).`,
  r`<b>Hypersensitivity:</b> I (IgE/mast, fast), II (IgG/IgM cell-surface Ag), III (IgG/IgM soluble immune complexes), IV (T-cell DTH, 48–72 h, NO Ab).`,
  r`<b>Parasitology:</b> <i>T. brucei</i> = sleeping sickness (tsetse); <i>T. cruzi</i> = Chagas (kissing bug); <i>W. bancrofti</i> = elephantiasis (mosquito); <i>B. burgdorferi</i> = Lyme (tick); <i>T. gondii</i> = obligate intracellular protozoan.`,
])}
{{CTA}}`
