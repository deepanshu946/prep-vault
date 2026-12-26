// GATE XL Botany Ch 05: Bioinformatics & Genomics (theme: 'pine')
// Build and lint: node tools/notes/build_sheet.mjs bio/bioinformatics --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, PATTERN, PTS, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-bioinformatics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Comprehensive GATE XL revision sheet for Bioinformatics & Genomics: primary, secondary, and composite biological databases; standard file formats; PAM vs BLOSUM substitution matrices; dynamic programming (NW/SW), affine gaps, BLAST statistics, and MSA; molecular phylogenetics (UPGMA, NJ, MP, ML); protein structure prediction; and multi-omics workflows (genomics, RNA-seq, proteomics, metabolomics).',
  refs: ['GATE XL · Botany (XL2) Syllabus', 'Mount · Bioinformatics: Sequence & Genome Analysis', 'Lesk · Introduction to Bioinformatics'],
  scope: 'databases & formats · PAM vs BLOSUM · NW, SW, BLAST & MSA · phylogenetics · structure prediction · genomics, transcriptomics, proteomics & metabolomics.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Subject', 'GATE XL2 · Botany'],
  ['Core Pillars', 'Databases · Alignment · Phylogeny · Structure · Omics'],
  ['Format', 'Conceptual + Numerical (NAT & MCQ)'],
  ['Target', 'Comprehensive 10-Page Revision Sheet'],
])}
${MAP('Big-Picture Concept Map — Bioinformatics & Genomics Workflow', G.conceptMap, 'Biological data flows from archival databases into sequence alignment, evolutionary inference, structural modeling, and systems-level multi-omics.')}

${h3(1, 'Biological Databases & Standard File Formats')}
${C(r`<p>Biological databases organize nucleotide sequences, protein sequences, 3D macromolecular coordinates, motifs, pathways, and expression matrices. They are classified by <b>data origin and curation depth</b> into primary, secondary, composite/curated, and structural classification resources.</p>`)}
${MAP('Database Hierarchy & Information Flow', G.databaseMap, 'Every secondary and composite database ultimately derives from raw archival submissions stored in primary repositories.')}

${MATRIX('Classification of Core Biological Databases',
  ['Category', 'Key Databases', 'Data Content & Role', 'Curation'],
  [
    ['<b>Primary (Nucleotide)</b>', 'GenBank, EMBL-ENA, DDBJ', 'Archival DNA/RNA; synced daily via <b>INSDC</b>.', 'Unedited; high redundancy.'],
    ['<b>Primary (Protein)</b>', 'UniProtKB/TrEMBL, PIR', 'Auto-translated coding nucleotide sequences.', 'Automated; redundant.'],
    ['<b>Primary (Structure)</b>', 'PDB (wwPDB), BMRB, EMDB', '3D atomic coords (X-ray, NMR, cryo-EM).', 'Validated archival coords.'],
    ['<b>Secondary (Motifs)</b>', 'Pfam, PROSITE, PRINTS, InterPro', '<b>PROSITE</b> regex motifs; <b>Pfam</b> profile HMMs.', 'Curated; distant homology.'],
    ['<b>Composite / Curated</b>', 'Swiss-Prot, RefSeq, NR, Ensembl', 'Non-redundant, manually reviewed records.', '<b>Gold standard</b>; low redun.'],
    ['<b>Structural Hierarchy</b>', 'SCOP / SCOPe, CATH', 'Class → Fold/Arch → Superfamily → Family.', 'SCOP: manual; CATH: hybrid.'],
    ['<b>Pathways / Ontology</b>', 'KEGG, Reactome, GO (BP/MF/CC)', 'Metabolic maps &amp; controlled vocabularies.', 'Curated cross-species.'],
  ],
)}

${T('Essential Bioinformatics File Formats',
  ['Format', 'Header / Tag', 'Core Structure', 'Typical Use'],
  [
    ['<b>FASTA</b>', '<code>&gt;id desc</code>', 'Header + single-letter DNA/protein sequence.', 'BLAST, Clustal, HMMER.'],
    ['<b>FASTQ</b>', '<code>@id</code> (4 lines)', r`Seq + <code>+</code> + ASCII <b>Phred</b> $Q=-10\log_{10}P_{\text{err}}$.`, 'NGS reads; FastQC.'],
    ['<b>GenBank</b>', '<code>LOCUS</code>', '<code>ACCESSION</code>, <code>FEATURES</code> (CDS/exon), <code>ORIGIN</code>.', 'NCBI annotated entries.'],
    ['<b>PDB / mmCIF</b>', '<code>ATOM / HETATM</code>', '3D Cartesian $(x,y,z)$ Å coords, helix/sheet.', 'PyMOL, homology modeling.'],
    ['<b>SAM / BAM</b>', 'CIGAR / FLAG', 'Alignments, MAPQ; BAM = binary compressed.', 'BWA, HISAT2, Samtools.'],
    ['<b>GFF3 / GTF</b>', '9-col TSV', '1-based gene/exon/CDS coordinates &amp; strand.', 'featureCounts, browsers.'],
    ['<b>VCF</b>', '<code>##meta</code>', 'SNPs, indels, SVs vs reference + QUAL/GT.', 'GATK, BCFtools, GWAS.'],
  ],
)}

${grid(2,
  box('key', 'Phred Quality Score Cheat Sheet (FASTQ)', r`<p>$Q = -10\log_{10}P_{\text{err}}$ where $P_{\text{err}}$ is base-call error probability:<br>• <b>Q10:</b> 1 in 10 (90% accuracy)<br>• <b>Q20:</b> 1 in 100 (99% accuracy)<br>• <b>Q30:</b> 1 in 1,000 (99.9% accuracy — NGS standard)<br>• <b>Q40:</b> 1 in 10,000 (99.99% accuracy)</p>`),
  box('trap', 'Common Exam Traps — Databases & Formats', r`<p>• <b>GI vs Accession.Version:</b> GenBank phased out GI numbers; always cite <code>ACCESSION.VERSION</code> (e.g., <code>NM_000546.6</code>).<br>• <b>PROSITE vs Pfam:</b> PROSITE uses short <b>regex patterns</b>; Pfam uses <b>profile HMMs</b> for full domains.<br>• <b>UniProtKB:</b> <i>Swiss-Prot</i> = manually reviewed; <i>TrEMBL</i> = unreviewed automatic translation.</p>`),
)}

${h3(2, 'Substitution Scoring Matrices — PAM vs BLOSUM')}
${C(r`<p>Protein alignment requires a $20\times 20$ <b>substitution scoring matrix</b> reflecting the log-odds probability that amino acid $i$ replaces amino acid $j$ through evolution rather than by random chance. Positive scores denote evolutionarily favored (conservative) substitutions; negative scores denote disfavored changes.</p>`)}

${bento(
  span(6, F('General Log-Odds Substitution Score', r`$S(i,j) = \lambda^{-1} \ln\!\left(\dfrac{q_{ij}}{p_i p_j}\right)$`, r`scaled by $1/\lambda$ (e.g. $2/\ln 2$ for half-bits in BLOSUM62); $q_{ij}$ = observed pair freq, $p_i p_j$ = random background`)),
  span(6, F('PAM (Point Accepted Mutation) Extrapolation', r`$M_n = (M_1)^n$` , r`1 PAM = 1% accepted point mutation per 100 residues; built as a <b>Markov chain</b> from global alignments of closely related (&gt;85% ID) proteins`)),
)}

${MATRIX('Head-to-Head Comparison: PAM vs BLOSUM Matrices',
  ['Feature', 'PAM Series (Dayhoff, 1978)', 'BLOSUM Series (Henikoff, 1992)'],
  [
    ['<b>Source</b>', 'Closely related (&ge;85% ID), global.', '<b>BLOCKS</b> conserved local blocks.'],
    ['<b>Number</b>', '<b>Higher</b> = more divergent (PAM250).', '<b>Lower</b> = more divergent (BLOSUM45).'],
    ['<b>Derivation</b>', r`Extrapolated Markov $M_n = (M_1)^n$.`, 'Directly observed at % ID cutoff.'],
    ['<b>Best Use</b>', 'PAM30/70 close · PAM250 distant.', '<b>BLOSUM62</b> default · B80 close · B45 far.'],
    ['<b>Equivalence</b>', 'PAM120 ≈ BLOSUM80', 'PAM160 ≈ B62 · PAM250 ≈ B45'],
  ],
)}

${grid(2,
  DEF('Why BLOSUM62 Outperforms PAM250 for General Searches', r`Because PAM250 extrapolates 250 steps from closely related proteins, it accumulates errors and overestimates mutations in conserved functional cores. BLOSUM62 directly measures substitution frequencies from real divergent protein blocks, giving higher sensitivity and specificity for detecting remote homologs.`),
  box('key', 'Physicochemical Substitution Patterns', r`<p>• <b>Highest self-scores (conserved):</b> <b>Trp (W)</b> (+11 in BLOSUM62) and <b>Cys (C)</b> (+9, disulfide bonds) — rare and structurally critical.<br>• <b>Conservative pairs (positive):</b> <code>I/L/V</code> (hydrophobic), <code>K/R</code> (basic), <code>D/E</code> (acidic), <code>F/Y/W</code> (aromatic).<br>• <b>Radical pairs (strongly negative):</b> charged vs bulky hydrophobic (e.g., <code>W</code> vs <code>D/E/P</code>).</p>`),
)}

${h3(3, 'Pairwise Sequence Alignment, Affine Gaps & BLAST')}
${C(r`<p>Pairwise alignment compares two sequences to infer homology, conserved motifs, or domain boundaries. Exact <b>dynamic programming (DP)</b> guarantees the mathematically optimal score in $O(mn)$ time and space; heuristic algorithms like <b>BLAST</b> trade guaranteed optimality for orders-of-magnitude speed against giant databases.</p>`)}

${MAP('Dynamic Programming Matrices — Needleman–Wunsch (Global) vs Smith–Waterman (Local)', G.dpAlignmentGrid, 'Both algorithms fill an (m+1) × (n+1) table cell by cell. NW maximizes end-to-end alignment with negative boundary penalties; SW inserts a 0 floor so poor prefixes are discarded, isolating the highest-scoring local conserved segment.')}

${bento(
  span(6, F('Needleman–Wunsch (Global) Recurrence', r`$F(i,j)=\max\!\begin{cases}F(i-1,j-1)+s(a_i,b_j)\\F(i-1,j)+d\\F(i,j-1)+d\end{cases}$`, r`init: $F(i,0)=i\cdot d,\ F(0,j)=j\cdot d$; traceback $(m,n)\to(0,0)$`)),
  span(6, F('Smith–Waterman (Local) Recurrence', r`$H(i,j)=\max\!\begin{cases}0\\H(i-1,j-1)+s(a_i,b_j)\\H(i-1,j)+d\\H(i,j-1)+d\end{cases}$`, r`init: row 0 = col 0 = $0$; traceback $\max H(i,j)\to$ first $0$`)),
  span(12, F('Linear vs Affine Gap Penalty (Gotoh Algorithm)', r`$\text{Linear: } \gamma(k) = k\cdot d \qquad|\qquad \text{Affine: } \gamma(k) = d + (k-1)\cdot e \quad (d \gt e \gt 0)$`, r`$d$ = gap opening penalty (paid once per contiguous gap), $e$ = gap extension penalty (smaller, paid per additional residue in the same gap). Biologically realistic because one single indel event of length $k$ is far more likely than $k$ separate 1-bp indels. Note: some conventions write $\gamma(k)=g_o+k\cdot g_e$ — always read the problem definition carefully!`)),
)}

${MAP('BLAST Heuristic Local Alignment Pipeline', G.blastPipeline, 'By seeding only short high-scoring words (k-mers) and extending locally until the score falls by X below the running peak, BLAST achieves ~50× speedup over Smith–Waterman.')}

${MATRIX('BLAST Program Variants (Match Query Type vs Database Type)',
  ['Program', 'Query', 'Database', 'Translation &amp; Primary Use'],
  [
    ['<b>BLASTN</b>', 'Nucl', 'Nucl', r`None; <b>$k=11$</b> (MegaBLAST $k=28$). DNA/EST search.`],
    ['<b>BLASTP</b>', 'Prot', 'Prot', r`None; <b>$k=3$</b>, BLOSUM62. Functional annotation.`],
    ['<b>BLASTX</b>', 'Nucl', 'Prot', 'Query in <b>6 frames</b>; find CDS in raw DNA/cDNA.'],
    ['<b>TBLASTN</b>', 'Prot', 'Nucl', 'DB in <b>6 frames</b>; find homologs in genomes/ESTs.'],
    ['<b>TBLASTX</b>', 'Nucl', 'Nucl', '<b>Both</b> in 6 frames (36×); distant coding homology.'],
    ['<b>PSI-BLAST</b>', 'Prot', 'Prot', 'Iterative <b>PSSM</b>; remote homologs (&lt;20% ID).'],
  ],
)}

${bento(
  span(6, F('Karlin–Altschul E-value (Expect Value)', r`$E = K\,m\,n\,e^{-\lambda S}$`, r`expected number of hits with score $\ge S$ <b>by chance</b>; $m$ = query length, $n$ = DB size, $K,\lambda$ = Karlin–Altschul parameters. <b>Smaller $E$ = more significant</b> ($E \le 10^{-5}$ strong; $E \lt 10^{-50}$ nearly identical).`)),
  span(6, F('Normalized Bit Score ($S\'$) &amp; P-value', r`$S' = \dfrac{\lambda S - \ln K}{\ln 2} \qquad E = m\,n\,2^{-S'}$`, r`Bit score $S'$ is <b>independent of scoring matrix &amp; DB size</b>, enabling cross-database comparison. $P = 1 - e^{-E}$ ($\approx E$ when $E \lt 0.01$).`)),
)}

${grid(2,
  box('key', 'Why Dot Plots Still Matter', r`<p>A <b>dot-matrix plot</b> visually reveals features that 1D alignments obscure: <b>direct repeats</b> (parallel diagonals), <b>inverted repeats / palindromes</b> (perpendicular anti-diagonals), <b>insertions/deletions</b> (shifted diagonal offset), and <b>low-complexity regions</b> (solid squares). Window + stringency filters suppress random noise.</p>`),
  box('trap', 'Common BLAST Traps', r`<p>• Doubling database size $n$ <b>doubles</b> the E-value (less significant) even when raw score $S$ and bit score $S'$ stay identical.<br>• <b>Percent identity ≠ homology:</b> Homology is binary (common ancestry); identity/similarity are quantitative.<br>• <b>PSI-BLAST profile drift:</b> Including a false positive in iteration $t$ corrupts the PSSM for iteration $t+1$.</p>`),
)}

${h3(4, 'Multiple Sequence Alignment (MSA) & Profile HMMs')}
${C(r`<p>Exact dynamic programming for $N$ sequences of length $L$ scales as $O(L^N)$ — computationally intractable beyond $N \approx 4$. Practical MSA tools therefore use <b>progressive</b>, <b>iterative</b>, or <b>consistency-based</b> heuristics, maximizing the <b>Sum-of-Pairs (SP)</b> score.</p>`)}

${MATRIX('Comparison of Major MSA Algorithms & Tools',
  ['Strategy', 'Tools', 'Algorithmic Core', 'Strength / Limit'],
  [
    ['<b>Progressive</b>', 'ClustalW, ClustalΩ', 'Guide tree → merge closest pairs/profiles.', 'Fast; early gaps frozen (<i>once a gap…</i>).'],
    ['<b>Iterative</b>', 'MUSCLE, MAFFT', 'Repeatedly split &amp; realign until SP converges.', 'Fixes early errors; high speed &amp; accuracy.'],
    ['<b>Consistency</b>', 'T-Coffee, ProbCons', 'Local+global library + triplet consistency.', 'Best for divergent (&lt;30% ID); slower.'],
    ['<b>Structure-aware</b>', 'Expresso / 3D-Coffee', 'Combines 3D structural superpositions.', 'Gold standard for twilight-zone families.'],
  ],
)}

${grid(2,
  DEF('Profile Hidden Markov Models (HMMs)', r`A <b>Profile HMM</b> (used by <b>Pfam</b> and <b>HMMER</b>) models an MSA statistically using three state types per column: <b>Match (M)</b> (emission probabilities of all 20 amino acids), <b>Insert (I)</b>, and <b>Delete (D)</b> (silent gap state), plus position-specific transition probabilities. Unlike a static consensus sequence, HMMs preserve exact conservation information and handle position-specific gap penalties.`),
  PTS('Key MSA &amp; Scoring Equations', [
    r`<b>Sum-of-Pairs (SP) score</b> for column $c$: $\text{SP}(c) = \sum_{i \lt j} s(x_{ic}, x_{jc})$ across all $\binom{N}{2}$ sequence pairs.`,
    r`<b>Viterbi algorithm:</b> finds the single most probable alignment path through an HMM.`,
    r`<b>Forward algorithm:</b> sums probabilities over <i>all</i> possible paths (higher sensitivity in HMMER3).`,
    r`<b>Sequence Logos</b> (WebLogo): column height $= \log_2 A - H_c$ bits (Shannon information content; max $\log_2 4 = 2$ bits DNA, $\log_2 20 \approx 4.32$ bits protein).`,
  ]),
)}

${h3(5, 'Molecular Phylogenetics')}
${C(r`<p>Molecular phylogenetics reconstructs evolutionary relationships among genes or taxa from aligned sequences. Choosing the right method depends on whether you summarize data into a <b>pairwise distance matrix</b> (UPGMA, NJ) or analyze <b>individual alignment columns</b> directly (Maximum Parsimony, Maximum Likelihood, Bayesian Inference).</p>`)}

${MAP('Rooted Ultrametric Tree (UPGMA) vs Unrooted Additive Tree (Neighbor-Joining)', G.phyloTrees, 'UPGMA enforces a strict molecular clock so all leaves align at t = 0. Neighbor-Joining relaxes the clock assumption, producing an unrooted tree with unequal branch lengths proportional to evolutionary divergence.')}

${MATRIX('Phylogenetic Tree-Building Methods',
  ['Method', 'Data', 'Clock?', 'Rooted?', 'Core Principle &amp; Trade-offs'],
  [
    ['<b>UPGMA</b>', 'Distance', '<b>Yes</b>', '<b>Yes</b>', 'Closest pair height $d_{ij}/2$; weighted avg. Fails if rates differ!'],
    ['<b>NJ</b>', 'Distance', '<b>No</b>', 'No', 'Min total length via $Q$-matrix. Additive; needs outgroup to root.'],
    ['<b>MP</b>', 'Characters', 'No', 'No', 'Fewest substitutions at informative sites. Risk: <b>LBA</b>.'],
    ['<b>ML</b>', 'Char+Model', 'No', 'No', r`Max $P(\text{data}\mid\text{tree, model})$ (JC69, K2P, GTR). Slow.`],
    ['<b>Bayesian</b>', 'Char+Prior', 'No', 'No', r`Posterior $P(\text{tree}\mid\text{data})$ via MCMC (MrBayes, BEAST).`],
  ],
)}

${bento(
  span(6, F('Jukes–Cantor (JC69) Distance Correction', r`$d = -\dfrac{3}{4}\ln\!\left(1 - \dfrac{4}{3}p\right)$`, r`corrects for <b>multiple hits / back-mutations</b>; $p$ = observed fraction of differing sites; assumes equal base freqs &amp; equal substitution rates. Fails when $p \ge 0.75$ (saturation).`)),
  span(6, F('Parsimony-Informative Site Rule', r`$\ge 2\text{ distinct states, each occurring } \ge 2\text{ times}$`, r`constant sites &amp; singleton sites give identical counts on every tree topology, so MP ignores them. Minimum 4 taxa needed to distinguish unrooted trees.`)),
  span(6, F('Count of Unrooted vs Rooted Binary Trees', r`Unrooted: $\dfrac{(2n-5)!}{2^{n-3}(n-3)!} \quad|\quad$ Rooted: $\dfrac{(2n-3)!}{2^{n-2}(n-2)!}$`, r`for $n=4$ taxa: $3$ unrooted, $15$ rooted; for $n=5$: $15$ unrooted, $105$ rooted.`)),
  span(6, F('Kimura 2-Parameter (K2P) Model', r`$d = -\tfrac{1}{2}\ln(1-2P-Q) - \tfrac{1}{4}\ln(1-2Q)$`, r`separates <b>transitions</b> ($P$: A↔G, C↔T, more frequent) from <b>transversions</b> ($Q$: purine↔pyrimidine).`)),
)}

${grid(2,
  DEF('Homology Taxonomy — Ortholog vs Paralog vs Xenolog', r`• <b>Orthologs:</b> diverged by <b>speciation</b> (same ancestral gene in different species; typically conserve function, e.g., human &amp; mouse α-globin).<br>• <b>Paralogs:</b> diverged by <b>gene duplication</b> within a genome (may undergo sub-/neo-functionalization, e.g., α- vs β-globin).<br>• <b>Xenologs:</b> arose via <b>horizontal gene transfer (HGT)</b> across species.`),
  box('key', 'Rooting &amp; Reliability Assessment', r`<p>• <b>Outgroup rooting:</b> place root on branch to a known distantly related species (most reliable).<br>• <b>Midpoint rooting:</b> place root halfway between the two most distant leaves (assumes clock).<br>• <b>Bootstrapping:</b> randomly resample MSA columns <i>with replacement</i> (100–1000×) and count clade recovery %. <b>≥70%</b> = strong support.</p>`),
)}

${h3(6, 'Protein Structure Prediction & Structural Bioinformatics')}
${C(r`<p>Predicting a protein’s 3D structure from its amino-acid sequence bridges the gap between sequence databases (hundreds of millions of entries) and experimental PDB structures (~200,000 entries). Methods span fast <b>secondary structure propensity</b> algorithms to template-based and deep-learning <b>tertiary structure</b> modeling.</p>`)}

${MAP('Protein Structure Prediction & Validation Pipeline', G.structurePipeline, 'Template sequence identity guides 3D strategy: >30% enables reliable homology modeling, 20–30% is the twilight zone requiring threading/fold recognition, and <20% relies on ab initio or AlphaFold2.')}

${MATRIX('Secondary Structure Prediction Methods (Alpha-Helix, Beta-Strand, Coil)',
  ['Method', 'Input', 'Core Algorithm', 'Q₃ &amp; Key Feature'],
  [
    ['<b>Chou–Fasman</b>', '1 seq (1st)', r`Propensities ($P_\alpha, P_\beta$); nucleate &amp; extend.`, '~50–55%. Helix: E,A,L,M; Sheet: V,I,Y; Break: P,G.'],
    ['<b>GOR</b>', '1 seq (2nd)', r`Info theory, <b>17-aa window</b> ($-8$ to $+8$).`, '~60–65%. Adds local neighbor context.'],
    ['<b>PHD / PSIPRED</b>', 'PSSM (3rd)', 'Two-layer neural net on PSI-BLAST profile.', '<b>~78–82%</b>. Evolutionary signal boosts Q₃.'],
  ],
)}

${MATRIX('Tertiary (3D) Structure Prediction Strategies',
  ['Approach', 'Identity', 'Principle &amp; Tools', 'Key Trade-off'],
  [
    ['<b>Homology Modeling</b>', '<b>&gt;30%</b>', 'Template → align → build → refine (<b>MODELLER, SWISS-MODEL</b>).', 'Best accuracy; needs PDB homolog.'],
    ['<b>Threading</b>', '<b>15–30%</b>', 'Fold recognition w/ contact potentials (<b>I-TASSER, Phyre2</b>).', 'Finds distant folds in twilight zone.'],
    ['<b>Ab initio / De novo</b>', '<b>&lt;15–20%</b>', 'Fragment/energy min, Anfinsen dogma (<b>Rosetta</b>).', 'Novel folds; slow for large proteins.'],
    ['<b>Deep Learning</b>', 'Any (MSA)', 'Evoformer + attention (<b>AlphaFold2, RoseTTAFold</b>).', '~1 Å RMSD; outputs <b>pLDDT</b> (0–100).'],
  ],
)}

${grid(2,
  DIMCHK('Structure Validation Metrics (Check Before Interpreting)', [
    r`<b>Ramachandran Plot (PROCHECK):</b> plots backbone dihedral angles $(\phi, \psi)$. High-quality X-ray/model has <b>&gt;90% residues in most favored regions</b> (Gly is flexible; Pro $\phi\approx -60^\circ$ is rigid).`,
    r`<b>RMSD (Root-Mean-Square Deviation):</b> $\sqrt{\frac{1}{N}\sum d_i^2}$ over $\text{C}\alpha$ atoms. Lower = better (&lt;2 Å close; sensitive to flexible loops/length).`,
    r`<b>TM-score (0 to 1):</b> length-independent fold similarity. <b>&gt;0.5</b> = same fold; &lt;0.17 = random.`,
    r`<b>DOPE / QMEAN / Verify3D / Z-score:</b> statistical energy &amp; local packing quality scores.`,
  ]),
  box('note', 'Exam Context Note — GATE XL 2016 Q52', r`<p>In the tagged corpus, <b>gate_xl-2016-q52</b> (<i>structure-prediction</i> tag) asks for the commercial plant source of <b>atropine</b> used in pesticide poisoning management → <b><i>Atropa belladonna</i></b> (Solanaceae; deadly nightshade). Always review classic medicinal/alkaloid plant sources alongside structural &amp; bioinformatics concepts in GATE XL Botany!</p>`),
)}

${h3(7, 'Multi-Omics — Genomics, Transcriptomics, Proteomics & Metabolomics')}
${C(r`<p>Modern plant and life-science research integrates four molecular layers: <b>genomics</b> (DNA blueprint), <b>transcriptomics</b> (active RNA expression), <b>proteomics</b> (functional protein abundance &amp; PTMs), and <b>metabolomics</b> (downstream biochemical phenotype).</p>`)}

${MAP('Standard Bulk RNA-seq Analysis Workflow', G.rnaseqPipeline, 'Each stage transforms data systematically: raw reads (FASTQ) → quality-filtered reads → splice-aware genome alignments (BAM) → gene count matrix → normalized differential expression (DEGs) → biological pathway enrichment.')}

${bento(
  span(6, F('RPKM / FPKM Formula', r`$\dfrac{R \times 10^9}{L \times N}$`, r`single-end (RPKM) / paired-end (FPKM); <b>sums differ across samples</b>`)),
  span(6, F('TPM (Transcripts Per Million)', r`$\dfrac{R_i / L_i}{\sum_j (R_j / L_j)} \times 10^6$`, r`length <b>first</b>, then depth; <b>sum always $= 10^6$</b>`)),
  span(12, F('DESeq2 / edgeR (Differential Expression)', r`$\text{Negative Binomial GLM} + \text{Benjamini–Hochberg FDR}$`, r`takes <b>raw integer counts</b> (never TPM/FPKM!); applies median-of-ratios size factor; outputs $\log_2\text{FC}$ &amp; $p_{\text{adj}} \lt 0.05$.`)),
)}

${MATRIX('The Four Multi-Omics Layers at a Glance',
  ['Omics Layer', 'Technologies', 'Core Tools &amp; Metrics', 'Biological Insight'],
  [
    ['<b>Genomics</b>', 'Illumina, PacBio HiFi, ONT', 'SPAdes/Flye (de Bruijn/OLC), <b>N50/L50</b>, BUSCO, AUGUSTUS.', 'Size, ploidy, SNPs, SVs, gene families.'],
    ['<b>Transcriptomics</b>', 'RNA-seq, scRNA-seq', 'FastQC, <b>HISAT2/STAR</b>, Salmon, <b>DESeq2/edgeR</b>, Seurat.', 'DEGs, splicing, co-expression (WGCNA).'],
    ['<b>Proteomics</b>', '2D-PAGE, LC-MS/MS, TMT', 'Mascot, SEQUEST, MaxQuant; target–decoy FDR.', 'Abundance, PTMs, PPIs (STRING).'],
    ['<b>Metabolomics</b>', '<b>GC-MS, LC-MS, NMR</b>', 'XCMS, MZmine, <b>MetaboAnalyst</b>; PCA, PLS-DA.', 'Sugars, amino acids, plant alkaloids.'],
  ],
)}

${grid(2,
  box('key', 'Genome Assembly Metrics — N50 &amp; L50', r`<p>Sort all assembled contigs from <b>longest to shortest</b>:<br>• <b>N50:</b> length of the contig where the cumulative sum reaches <b>≥50%</b> of total assembly length (higher = more contiguous).<br>• <b>L50:</b> minimum <i>number</i> of contigs whose combined length is ≥50% of total assembly (lower = better).</p>`),
  box('trap', 'Common Multi-Omics Traps', r`<p>• Never feed <b>TPM or FPKM</b> into DESeq2 or edgeR — they require <b>unnormalized raw integer counts</b>.<br>• <b>DNA vs RNA aligners:</b> BWA/Bowtie2 cannot split reads across introns; always use <b>splice-aware</b> aligners (HISAT2, STAR) for eukaryotic RNA-seq.<br>• <b>Multiple testing correction:</b> Testing 20,000 genes at $p\lt 0.05$ yields ~1,000 false positives by chance; apply <b>Benjamini–Hochberg (BH) FDR</b>.</p>`),
)}

${h3(8, 'Worked Examples — GATE XL PYQ-Style Numericals')}
${grid(2,
  ex('Example 1 · Alignment Score with Affine Gap Penalty', r`<p>Score the pairwise alignment below using match $= +2$, mismatch $= -1$, gap opening penalty $d = -4$, and gap extension penalty $e = -1$ (using $\gamma(k) = d + (k-1)e$):</p><p style="font-family:monospace;text-align:center;margin:4px 0;">Seq1: A C G T T A C G<br>Seq2: A C − − − A G G</p><p><b>Step-by-step:</b><br>• Matches (<code>A, C, A, G</code>): $4 \times (+2) = +8$<br>• Mismatches (<code>C vs G</code>): $1 \times (-1) = -1$<br>• One contiguous gap of length $k = 3$: $\gamma(3) = -4 + (3-1)(-1) = -6$<br>• Total score $= 8 - 1 - 6 = +1$.</p>`, r`Answer: <b>+1</b> (compare linear gap at $-4$/base: $8 - 1 - 12 = -5$)`),

  ex('Example 2 · Karlin–Altschul E-value &amp; Bit Score', r`<p>A BLASTP search has query length $m = 200$, database size $n = 10^8$, raw score $S = 65$, $\lambda = 0.267$, and $K = 0.041$. Calculate the bit score $S'$ and E-value $E$.</p><p><b>Step-by-step:</b><br>• $\lambda S = 0.267 \times 65 = 17.355$<br>• $\ln K = \ln(0.041) \approx -3.194$<br>• $S' = \dfrac{17.355 - (-3.194)}{\ln 2} = \dfrac{20.549}{0.6931} \approx \mathbf{29.6\text{ bits}}$<br>• $E = K m n e^{-\lambda S} = (0.041)(2\times 10^{10}) e^{-17.355}$<br>• $e^{-17.355} \approx 2.90 \times 10^{-8} \implies E \approx 8.2\times 10^8 \times 2.90\times 10^{-8} \approx \mathbf{23.8}$.</p>`, r`Answer: $S'\approx \mathbf{29.6\text{ bits}},\ E\approx \mathbf{23.8}$ (NOT significant; need $E \ll 10^{-5}$)`),
)}
${grid(2,
  ex('Example 3 · Selecting PAM vs BLOSUM62 Matrix', r`<p>A researcher searches a database for (i) a nearly identical plant enzyme (<b>~85% ID</b>), (ii) a moderately conserved family member (<b>~30% ID</b>), and (iii) a very distant prokaryotic homolog (<b>&lt;20% ID</b>). Match each to the optimal scoring matrix.</p><p><b>Thought process:</b> Remember the opposite numbering scales! <b>Higher PAM</b> = more divergent; <b>lower BLOSUM</b> = more divergent.<br>• (i) ~85% ID (close): <b>PAM30 / PAM70</b> or <b>BLOSUM80 / BLOSUM90</b><br>• (ii) ~30% ID (mid-range): <b>BLOSUM62</b> (or PAM160)<br>• (iii) &lt;20% ID (distant): <b>BLOSUM45</b> or <b>PAM250</b> (or PSI-BLAST!)</p>`, r`Answer: <b>(i) BLOSUM80/PAM30 · (ii) BLOSUM62 · (iii) BLOSUM45/PAM250</b>`),

  ex('Example 4 · UPGMA Clustering Distance &amp; Branch Height', r`<p>Given pairwise distances: $d(A,B)=2,\ d(A,C)=6,\ d(A,D)=8,\ d(B,C)=6,\ d(B,D)=8,\ d(C,D)=4$. Find the first two merges and their node heights under UPGMA.</p><p><b>Step-by-step:</b><br>• Smallest distance is $d(A,B) = 2 \implies$ merge $(A,B)$ at height $h_{AB} = 2/2 = \mathbf{1.0}$.<br>• Update distances to cluster $(AB)$ (weight $n_A=n_B=1$):<br>&nbsp;&nbsp;$d(AB,C) = \frac{1(6)+1(6)}{2} = 6$,&nbsp; $d(AB,D) = \frac{1(8)+1(8)}{2} = 8$.<br>• Next smallest distance is $d(C,D) = 4 \implies$ merge $(C,D)$ at height $h_{CD} = 4/2 = \mathbf{2.0}$.<br>• Final merge $(AB)$ with $(CD)$: $d(AB,CD) = \frac{2(6)+2(8)}{4} = 7 \implies$ root height $= 7/2 = \mathbf{3.5}$.</p>`, r`Answer: <b>$(A,B)$ at $1.0$, $(C,D)$ at $2.0$, Root at $3.5$</b>`),
)}
${ex('Example 5 · Computing RPKM vs TPM from Raw RNA-seq Counts', r`<p>A simplified library has only two genes: <b>Gene A</b> (length $L_A = 2\text{ kb}$, reads $R_A = 100$) and <b>Gene B</b> (length $L_B = 1\text{ kb}$, reads $R_B = 50$). Total mapped reads $N = 150$. Compute <b>TPM</b> and <b>RPKM</b> for both genes and verify which normalizes to a constant total.</p><p><b>Step-by-step:</b><br>• <b>TPM</b> (length first, then depth): RPK$_A = 100/2 = 50$; RPK$_B = 50/1 = 50$. Sum RPK $= 100$.<br>&nbsp;&nbsp;$\text{TPM}_A = \frac{50}{100}\times 10^6 = \mathbf{500{,}000}$, &nbsp;$\text{TPM}_B = \frac{50}{100}\times 10^6 = \mathbf{500{,}000}$. <b>Sum = $10^6$!</b><br>• <b>RPKM</b> ($\frac{R \times 10^9}{L_{\text{bp}} \times N}$):<br>&nbsp;&nbsp;$\text{RPKM}_A = \frac{100\times 10^9}{2000\times 150} = \mathbf{333{,}333.3}$, &nbsp;$\text{RPKM}_B = \frac{50\times 10^9}{1000\times 150} = \mathbf{333{,}333.3}$. <b>Sum = $666{,}666.7 \neq 10^6$!</b></p>`, r`Answer: <b>TPM = 500,000 each (sum = $10^6$); RPKM = 333,333.3 each (sum varies by sample)</b>`)}

${h3(9, 'Last-Minute Exam Checklist & Formula Summary')}
${PTS('Rapid-Recall Points Before You Enter the Exam Hall', [
  r`<b>INSDC primary trio:</b> GenBank (NCBI) ↔ EMBL-ENA (EBI) ↔ DDBJ (Japan). <b>Secondary:</b> Pfam (HMM), PROSITE (regex). <b>Curated composite:</b> UniProtKB/Swiss-Prot, RefSeq.`,
  r`<b>Phred score:</b> $Q = -10\log_{10}P_{\text{err}}$ (Q20 = 99%, Q30 = 99.9%). <b>Affine gap:</b> $\gamma(k) = d + (k-1)e$ with $d \gt e$.`,
  r`<b>Scoring matrix direction:</b> <b>PAM</b> ↑ = more divergent (PAM250); <b>BLOSUM</b> ↓ = more divergent (BLOSUM45); default = <b>BLOSUM62</b>.`,
  r`<b>Alignment algorithms:</b> <b>NW</b> = global (no floor, edge gap init); <b>SW</b> = local (floor at 0, peak → 0); <b>BLAST</b> = heuristic k-mer ($k=3$ prot, $k=11$ nucl).`,
  r`<b>BLAST statistics:</b> $E = Kmn e^{-\lambda S}$, $S' = (\lambda S - \ln K)/\ln 2$. Smaller $E$ = more significant; $S'$ is database-size independent.`,
  r`<b>Phylogenetics:</b> <b>UPGMA</b> = rooted, ultrametric, strict molecular clock; <b>NJ</b> = unrooted, additive, no clock; <b>MP</b> = min changes (LBA risk); <b>ML</b> = substitution model (JC69, K2P, GTR).`,
  r`<b>Structure prediction:</b> Chou–Fasman (propensity) → GOR (17-aa window) → PSIPRED (NN + PSSM). &gt;30% ID = homology modeling; Ramachandran &gt;90% favored.`,
  r`<b>RNA-seq normalization:</b> Use <b>TPM</b> (column sum $=10^6$) for comparing proportions; feed <b>raw integer counts</b> into DESeq2/edgeR (BH FDR).`,
])}
{{CTA}}`
