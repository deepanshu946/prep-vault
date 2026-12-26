// GATE XL Microbiology Ch 03: Recombinant DNA Technology (bio/rdna)
// Build and lint: node tools/notes/build_sheet.mjs bio/rdna --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-rdna.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE XL Microbiology guide to Recombinant DNA Technology: restriction endonucleases and DNA-modifying enzymes, cloning and expression vectors, genomic and cDNA libraries, PCR/qPCR kinetics, Sanger and next-generation sequencing, blotting and hybridization, molecular markers, mutagenesis and CRISPR-Cas9 editing, and gene delivery systems.',
  refs: ['Brown · Gene Cloning & DNA Analysis', 'Primrose & Twyman · Principles of Gene Manipulation', 'GATE XL Microbiology (XL3) Official Syllabus'],
  scope: 'restriction & modifying enzymes · cloning & expression vectors · genomic/cDNA libraries & Clarke–Carbon · PCR/qPCR/RT-PCR · Sanger/NGS/long-read sequencing · blotting & FISH/microarray · RFLP/RAPD/AFLP/SSR/SNP · SDM & CRISPR-Cas9 · gene transfer & therapy.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (16 PYQs, 2016–2026)'],
  ['PYQ Split', 'PCR 44% · Restriction Enzymes 44% · Blot 6% · Editing 6%'],
  ['Format', '10 MCQ (62%) · 6 NAT (38%)'],
  ['Section', 'GATE XL · XL3 Microbiology'],
])}
${MAP('Big-Picture Workflow: From DNA Cutting to Gene Delivery', G.conceptMap, 'Every recombinant DNA workflow moves sequentially: cleave & modify DNA, insert into a vector to build a library or clone, amplify by PCR, verify by sequencing or blotting, analyze with markers or edit via CRISPR, and deliver into the target host.')}

${h3(1, 'Restriction Endonucleases & DNA-Modifying Enzymes')}
${C(r`<p><b>Restriction endonucleases (REs)</b> are bacterial defense enzymes that cleave double-stranded DNA at specific recognition sites. They form part of the <b>restriction–modification (R–M) system</b>, paired with a cognate DNA methyltransferase that methylates host recognition sites (typically N⁶-methyladenine or C⁵-methylcytosine) to prevent self-digestion. Nomenclature follows Smith–Nathans rules: genus (1st letter) + species (2 letters) + strain + Roman numeral discovery order (e.g. <i>Eco</i>RI = <i>Escherichia coli</i> strain RY13, enzyme I).</p>`)}

${MATRIX('Classification of Restriction Endonucleases (Types I, II, III & IV)',
  ['Type', 'Subunits & Cofactors', 'Recognition Site', 'Cleavage Position', 'Key Examples & Use'],
  [
    ['<b>Type I</b>', r`3 subunits (HsdR/M/S); requires <b>ATP, Mg²⁺, SAM</b>`, r`Asymmetric, bipartite (e.g. AAC(N₆)GTGC)`, r`Randomly ~1000 bp (up to 7 kb) away from site`, r`<i>Eco</i>KI, <i>Eco</i>BI; <b>not</b> used for cloning`],
    ['<b>Type II (IIP)</b>', r`Homodimer; requires <b>only Mg²⁺</b> (no ATP/SAM)`, r`4–8 bp <b>palindromic</b> (2-fold rotational symmetry)`, r`<b>At or strictly within</b> recognition sequence`, r`<i>Eco</i>RI, <i>Bam</i>HI, <i>Hind</i>III, <i>Pst</i>I, <i>Sma</i>I; workhorse of cloning`],
    ['<b>Type IIS</b>', r`Monomer/dimer; requires <b>Mg²⁺</b>`, r`Asymmetric, non-palindromic`, r`Defined distance <i>outside</i> site (e.g. 9/13 nt)`, r`<i>Bsa</i>I, <i>Bsm</i>BI, <i>Fok</i>I; Golden Gate & ZFNs/TALENs`],
    ['<b>Type III</b>', r`2 subunits (Mod + Res); requires <b>ATP, Mg²⁺</b> (SAM stimulates)`, r`Two inversely oriented asymmetric 5–6 bp sites`, r`Fixed ~25–27 bp downstream of recognition site`, r`<i>Eco</i>P1I, <i>Hinf</i>III; rarely used in cloning`],
    ['<b>Type IV</b>', r`Variable; requires <b>Mg²⁺</b> (±GTP)`, r`Recognizes <b>methylated / modified</b> DNA only`, r`Variable outside modified site`, r`<i>McrBC</i>, <i>Dpn</i>I (cuts GᵐATC in SDM template removal)`],
  ],
)}

${C(r`<p><b>Understanding the diagram below:</b> Type IIP enzymes recognize palindromes (identical $5'\to 3'$ sequence on both strands). Staggered cuts generate <b>cohesive (sticky) ends</b>—either $5'$ overhangs (<i>Eco</i>RI, <i>Bam</i>HI, <i>Hind</i>III) or $3'$ overhangs (<i>Pst</i>I, <i>Kpn</i>I, <i>Sac</i>I)—which base-pair transiently for efficient ligation. Flush cuts across the center of symmetry generate <b>blunt ends</b> (<i>Sma</i>I, <i>Eco</i>RV, <i>Hae</i>III, <i>Alu</i>I, <i>Sca</i>I, <i>Ssp</i>I), which ligate less efficiently but can join any two blunt fragments. Bottom strip distinguishes <b>isoschizomers</b>, <b>neoschizomers</b>, and <b>isocaudomers</b>.</p>`)}
${G.restrictionEnds}

${bento(
  span(6, F('Expected Frequency of a Restriction Site', r`$\text{Avg. spacing} = 4^n\text{ bp}$`, r`4-cutter: $4^4 = 256\text{ bp}$; 6-cutter: $4^6 = 4{,}096\text{ bp}$; 8-cutter (<i>Not</i>I): $4^8 = 65{,}536\text{ bp}$`)),
  span(6, F('Fragment Counts: Linear vs Circular DNA', r`$\text{Linear} = k + 1 \quad|\quad \text{Circular} = k$`, r`where $k$ = total recognition sites cut; incomplete (partial) digestion of linear DNA with $n$ sites yields up to $\binom{n+2}{2} = \frac{(n+1)(n+2)}{2}$ distinct fragments`)),
  span(12, F('Palindrome Test for Type IIP (GATE XL 2024)', r`Top strand $5'\to 3'$ must equal <b>reverse complement</b> of itself`, r`e.g. $5'\text{-GAATTC-}3'$ complements $3'\text{-CTTAAG-}5' \xrightarrow{\text{rev}} 5'\text{-GAATTC-}3'$ (palindrome). Direct repeat $5'\text{-ATGATG-}3'$ is <b>NOT</b> a Type IIP site.`)),
)}

${T('Essential DNA-Modifying Enzymes in Molecular Cloning',
  ['Enzyme', 'Catalytic Activity / Polarity', 'Cofactor', 'Primary Recombinant DNA Application'],
  [
    ['<b>T4 DNA Ligase</b>', r`Forms phosphodiester bond ($3'$-OH + $5'$-PO₄)`, r`<b>ATP</b> + Mg²⁺`, r`Joins sticky <b>and blunt</b> ends (slow for blunt; PEG helps)`],
    ['<b><i>E. coli</i> DNA Ligase</b>', r`Seals nicks in cohesive ends only`, r`<b>NAD⁺</b> + Mg²⁺`, r`Does <b>not</b> ligate blunt ends efficiently; cDNA second strand`],
    ['<b>Alkaline Phosphatase (CIP/SAP)</b>', r`Removes $5'$-phosphate group from DNA/RNA`, r`Mg²⁺/Zn²⁺`, r`Prevents <b>vector self-ligation</b> after single-RE digest`],
    ['<b>T4 Polynucleotide Kinase (PNK)</b>', r`Transfers $\gamma$-PO₄ of ATP to free $5'$-OH`, r`ATP + Mg²⁺`, r`5'-end labeling ($^{32}$P) & phosphorylating PCR primers for blunt ligation`],
    ['<b>Klenow Fragment</b>', r`$5'\to 3'$ pol + $3'\to 5'$ exo (lacks $5'\to 3'$ exo)`, r`dNTPs + Mg²⁺`, r`<b>Fills in $5'$ overhangs</b>; chews back $3'$ overhangs to blunt; random-prime labeling`],
    ['<b>T4 DNA Polymerase</b>', r`$5'\to 3'$ pol + strong $3'\to 5'$ exo`, r`dNTPs + Mg²⁺`, r`Polishes $3'$ overhangs to blunt ends; fills $5'$ overhangs`],
    ['<b>Terminal Transferase (TdT)</b>', r`Template-independent $3'$-OH nucleotide addition`, r`dNTPs + Co²⁺`, r`Homopolymer tailing (poly-G/C) & 3'-end labeling`],
    ['<b>Reverse Transcriptase (M-MLV/AMV)</b>', r`RNA-dependent DNA pol + RNase H activity`, r`dNTPs + Mg²⁺`, r`Synthesizes first-strand cDNA from mRNA (oligo-dT or random hexamer)`],
    ['<b>S1 / Mung Bean Nuclease</b>', r`Degrades single-stranded DNA/RNA overhangs`, r`Zn²⁺`, r`Converts sticky ends to blunt ends; opens cDNA hairpin loops`],
  ],
)}

${grid(2,
  box('key', 'Star Activity (Relaxed Specificity)', r`<p>Under non-optimal conditions—<b>high glycerol (&gt;5%)</b>, low ionic strength, high pH, high enzyme:DNA ratio, or substituting Mn²⁺ for Mg²⁺—some REs (notably <i>Eco</i>RI, <i>Bam</i>HI, <i>Pst</i>I) cleave near-cognate sequences (e.g. <i>Eco</i>RI cuts NAATTN).</p>`),
  box('trap', 'Trap — Blunt Cutters & Partial Digests', r`<p>In GATE XL, memorize classic blunt cutters: <b><i>Sma</i>I, <i>Eco</i>RV, <i>Hae</i>III, <i>Alu</i>I, <i>Pvu</i>II, <i>Dra</i>I, <i>Sca</i>I, <i>Stu</i>I</b>. For partial digests, count <i>every contiguous combination</i> of adjacent fragments—check whether identical sizes merge into a single band on agarose gel!</p>`),
)}

${h3(2, 'Cloning Vectors, Expression Vectors & Screening')}
${C(r`<p>A <b>cloning vector</b> carries foreign DNA into a host cell and maintains it stably. Four essential features define a modern plasmid vector: (1) an <b>origin of replication (<i>ori</i>)</b> determining host range and copy number (stringent: 1–5 copies vs relaxed: 500–700 copies); (2) a <b>selectable marker</b> (e.g. <i>amp<sup>R</sup></i>, <i>kan<sup>R</sup></i>, <i>tet<sup>R</sup></i>); (3) a <b>multiple cloning site (MCS / polylinker)</b> containing unique RE sites; and (4) a <b>screening marker</b> (e.g. <i>lacZα</i>) to distinguish recombinants from empty recircularized vectors.</p>`)}

${C(r`<p><b>Understanding the diagram below:</b> The left panel shows <b>pUC19</b> (2.69 kb, relaxed ColE1/pMB1-derived <i>ori</i>). Inserting DNA into the MCS inside <i>lacZα</i> disrupts $\alpha$-complementation with the host $\omega$-fragment ($\Delta M15$): on media containing <b>IPTG</b> (gratuitous inducer) and <b>X-gal</b> (chromogenic substrate), non-recombinants hydrolyze X-gal into insoluble <b>blue</b> precipitate, whereas recombinants remain <b>white</b>. The right panel compares insert capacities on a logarithmic scale from plasmids (&le;10 kb) up to YACs (2 Mb).</p>`)}
${G.cloningVectors}

${T('Comprehensive Comparison of Cloning & Specialized Vectors',
  ['Vector Type', 'Insert Size', 'Host System', 'Key Structural Elements & Selection', 'Primary Application'],
  [
    ['<b>Plasmid</b> (pBR322, pUC19)', r`0.1–10 kb`, r`<i>E. coli</i>`, r`pBR322: <i>amp<sup>R</sup></i> + <i>tet<sup>R</sup></i> (replica plating). pUC19: <i>amp<sup>R</sup></i> + <i>lacZα</i> (blue–white)`, r`Routine subcloning, PCR cloning, plasmid prep`],
    ['<b>Phage $\lambda$</b> (replacement/insertion)', r`10–23 kb`, r`<i>E. coli</i>`, r`Linear dsDNA with cohesive <i>cos</i> ends; packaged in vitro; plaques screened`, r`Prokaryotic & small eukaryotic genomic libraries`],
    ['<b>M13 Phagemid</b> (pBluescript)', r`&le;10 kb`, r`<i>E. coli</i> (F⁺)`, r`f1 <i>ori</i> + plasmid <i>ori</i>; helper phage produces <b>ssDNA</b>`, r`Historical Sanger sequencing, site-directed mutagenesis`],
    ['<b>Cosmid</b>', r`35–45 kb`, r`<i>E. coli</i>`, r`Plasmid backbone + $\lambda$ <i>cos</i> sites; lacks phage structural genes; antibiotic selection`, r`Mid-sized genomic libraries, gene cluster walking`],
    ['<b>P1 / PAC</b>', r`70–100 kb`, r`<i>E. coli</i>`, r`P1 phage packaging + plasmid replication; <i>sacB</i> counter-selection`, r`Large mammalian gene loci`],
    ['<b>BAC</b> (Bacterial Artificial Chr.)', r`100–300 kb`, r`<i>E. coli</i>`, r`Based on <b>F-factor</b> (1–2 copies/cell); <i>parA/parB</i> partitioning; very stable, low chimerism`, r`Whole-genome sequencing (Human Genome Project)`],
    ['<b>YAC</b> (Yeast Artificial Chr.)', r`200 kb–2 Mb`, r`<i>S. cerevisiae</i>`, r`Linear: <b>CEN</b> (centromere) + <b>ARS</b> (ori) + <b>2 TEL</b> (telomeres) + <i>TRP1/URA3</i>`, r`Very large eukaryotic genomic libraries (prone to chimerism)`],
    ['<b>Shuttle Vector</b> (e.g. YEp)', r`Variable`, r`2 hosts (e.g. <i>E. coli</i> + yeast)`, r`Two separate <i>ori</i>s and two selectable markers`, r`Clone in <i>E. coli</i>, express/test in yeast or mammals`],
  ],
)}

${bento(
  span(6, DEF('Prokaryotic Expression Vectors (pET)', r`<b>T7 promoter</b> + <i>lac</i>O + RBS (Shine–Dalgarno) + MCS + His₆-tag + T7 terminator in <i>E. coli</i> BL21(DE3) (IPTG-inducible T7 pol). <b>Fusion tags:</b> His₆ (Ni-NTA), GST (glutathione), MBP (solubility).`)),
  span(6, DEF('Eukaryotic Expression Vectors', r`<b>CMV/EF1α promoter</b> + Kozak + MCS + intron + SV40 poly-A signal. Supports splicing, capping, polyadenylation, glycosylation, and disulfide bonds (CHO, HEK293, Sf9, <i>Pichia</i>).`)),
  span(12, box('key', 'pBR322 Insertional Inactivation vs pUC19 Blue–White Screening', r`<p>In <b>pBR322</b>, cloning into <i>Bam</i>HI/<i>Sal</i>I inside <i>tet<sup>R</sup></i> yields <b>Amp<sup>R</sup> Tet<sup>S</sup></b> recombinants (replica plate from Amp onto Amp+Tet; non-growing colonies are recombinants). <b>pUC19</b> replaces replica plating with single-plate IPTG/X-gal selection (white = recombinant).</p>`)),
)}

${grid(2,
  DEF('Ti Plasmid (<i>Agrobacterium tumefaciens</i>)', r`Carries a <b>T-DNA</b> region flanked by 25 bp left/right borders and a <b><i>vir</i> region</b> (VirA/VirG two-component sensor; VirD1/D2 nickase) that transfers single-stranded T-DNA into dicot plant nuclei. Disarmed Ti vectors replace tumor-inducing auxin/cytokinin genes with the gene of interest + <i>nptII</i> (kanamycin resistance).`),
  box('trap', 'Trap — Expression vs Cloning Vector', r`<p>If asked why a eukaryotic gene fails to express active protein in <i>E. coli</i>: (1) genomic introns cannot be spliced; (2) missing Shine–Dalgarno sequence; (3) codon bias; (4) no post-translational glycosylation; (5) misfolding into <b>inclusion bodies</b>. Solution: clone <b>cDNA</b> in an expression vector with a bacterial promoter and RBS.</p>`),
)}

${h3(3, 'Genomic vs cDNA Libraries & Clarke–Carbon Formula')}
${C(r`<p>A <b>DNA library</b> is a comprehensive collection of clones representing either the entire genome of an organism (<b>genomic library</b>) or only the expressed mRNA population of a specific tissue/stage (<b>cDNA library</b>). Constructing a genomic library uses partial restriction digestion (e.g. <i>Sau</i>3AI) to generate overlapping random fragments; constructing a cDNA library starts from purified poly(A)⁺ mRNA using oligo-dT primers and reverse transcriptase.</p>`)}

${T('Genomic Library vs cDNA Library — Head-to-Head Comparison',
  ['Feature', 'Genomic Library', 'cDNA Library'],
  [
    ['<b>Starting Material</b>', r`Total chromosomal DNA (partial RE digest)`, r`Mature poly(A)⁺ mRNA (isolated via oligo-dT column)`],
    ['<b>Contains Introns / Promoters?</b>', r`<b>Yes</b> — introns, promoters, enhancers, intergenic DNA`, r`<b>No</b> — exons/ORFs only; ready for bacterial expression`],
    ['<b>Tissue / Stage Specific?</b>', r`<b>No</b> — identical for all somatic cells of an organism`, r`<b>Yes</b> — reflects genes actively transcribed in that cell type`],
    ['<b>Representation of Genes</b>', r`<b>Equal</b> (~1 copy per haploid genome)`, r`<b>Proportional to mRNA abundance</b> (rare genes hard to find)`],
    ['<b>Preferred Vector</b>', r`High-capacity: $\lambda$, cosmid, BAC, YAC`, r`Plasmids (pUC, pBluescript), $\lambda$gt11, expression vectors`],
    ['<b>Size Needed (eukaryote)</b>', r`Very large (e.g. $10^5$–$10^6$ clones for human)`, r`Smaller ($10^4$–$10^5$ clones; exons are ~2% of genome)`],
  ],
)}

${bento(
  span(7, F('Clarke–Carbon Formula (Minimum Library Size $N$)', r`$N = \dfrac{\ln(1 - P)}{\ln(1 - f)}, \qquad f = \dfrac{\text{avg. insert size } i}{\text{genome size } G}$`, r`$P$ = desired probability of including any given sequence (commonly $0.95$ or $0.99$). For $P=0.99$: $\ln(0.01) \approx -4.605$; for $P=0.95$: $\ln(0.05) \approx -2.996$.`)),
  span(5, F('Small-$f$ Approximation ($i \ll G$)', r`$N \approx \dfrac{-\ln(1-P)}{f} = \dfrac{G}{i}\cdot |\ln(1-P)|$`, r`At $P = 0.99$, $N \approx 4.61 \times \frac{G}{i}$ (4.6-fold genome coverage).`)),
)}

${STEPS('Four Major Library Screening Strategies', [
  r`<b>Nucleic Acid Hybridization (Colony/Plaque Lift):</b> Transfer colonies to nylon membrane, lyse/denature with NaOH, neutralize, UV-crosslink, and hybridize with a radiolabeled or fluorescent DNA/oligo probe complementary to the target.`,
  r`<b>Immunological Screening:</b> Used for cDNA expression libraries (e.g. $\lambda$gt11); colonies express fusion protein on nitrocellulose membrane and are probed with a specific <b>antibody</b> + enzyme-linked secondary antibody.`,
  r`<b>PCR Screening (Pool & Sub-pool):</b> Assay pooled liquid cultures with gene-specific primers, then subdivide the positive pool iteratively until isolating a single clone.`,
  r`<b>Functional Complementation:</b> Transform a mutant host strain (e.g. <i>trp⁻</i> yeast or <i>leuB⁻</i> <i>E. coli</i>) and select directly on minimal medium lacking the required nutrient.`,
])}

${h3(4, 'PCR, Primer Design, qPCR & Specialized PCR Variants')}
${C(r`<p><b>Polymerase Chain Reaction (PCR)</b> (Kary Mullis, 1983) exponentially amplifies a specific DNA segment <i>in vitro</i> using two flanking oligonucleotide primers, dNTPs, Mg²⁺ cofactor, buffer, and a thermostable DNA polymerase (typically <b><i>Taq</i></b> from <i>Thermus aquaticus</i>). <i>Taq</i> lacks $3'\to 5'$ proofreading exonuclease activity (error rate $\sim 10^{-4}$–$10^{-5}$/bp) and adds a single <b>$3'$-A overhang</b> (enabling TA cloning). High-fidelity proofreaders—<b><i>Pfu</i></b> (<i>Pyrococcus furiosus</i>), <b>Vent</b>, <b>Q5</b>—possess $3'\to 5'$ exonuclease activity (error rate $\sim 10^{-6}$–$10^{-7}$/bp) and produce <b>blunt ends</b>.</p>`)}

${C(r`<p><b>Understanding the two PCR diagrams below:</b> The thermal-cycle schematic summarizes the three repeating temperature steps inside each cycle (25–35 cycles total). During denaturation ($94\text{--}95\,^\circ\text{C}$), dsDNA melts. During annealing ($T_m - 5\,^\circ\text{C}$), primers bind antiparallel to the $3'$ ends of the target strands. During extension ($72\,^\circ\text{C}$), <i>Taq</i> synthesizes new DNA $5'\to 3'$. The qPCR plot shows real-time fluorescence crossing the threshold at cycle $C_t$: <b>lower $C_t$ = more starting template</b>.</p>`)}
${G.pcrCycle}
${SPLIT(G.qpcrCurve, [
  F('PCR Copy Number & Target-Only Amplicons', r`$N_{\text{total}} = N_0 \cdot 2^n \quad|\quad N_{\text{exact}} = N_0(2^n - 2n)$`, r`For $N_0 = 1$: after $n=3$ cycles, total dsDNA = $8$, exact target = $2$, long-extension = $6$. Original template strands = $2$ (always!).`),
  F('Primer Melting Temp — Wallace Rule', r`$T_m = 4(G+C) + 2(A+T)\;[^\circ\text{C}]$`, r`Valid for short oligos (14–20 nt). Choose annealing temp $T_a \approx T_m - 5\,^\circ\text{C}$ (match both primers within $2\text{--}3\,^\circ\text{C}$).`),
  F(r`Real-Time qPCR — $2^{-\Delta\Delta C_t}$ (Livak Method)`, r`$\Delta C_t = C_{t,\text{target}} - C_{t,\text{ref}}$<br>$\Delta\Delta C_t = \Delta C_{t,\text{treated}} - \Delta C_{t,\text{control}}$<br>$\text{Fold change} = 2^{-\Delta\Delta C_t}$`, r`At efficiency $E\neq 100\%$: ratio $= (1+E)^{-\Delta\Delta C_t}$. Note: $\Delta C_t = -1$ means $2\times$ <b>upregulated</b>!`),
].join(''), 52)}

${T('Key PCR Variants & Diagnostic Applications',
  ['Variant', 'Key Modification / Principle', 'Typical Exam Application'],
  [
    ['<b>RT-PCR</b>', r`Reverse transcriptase converts mRNA → cDNA prior to PCR`, r`Detecting RNA viruses (SARS-CoV-2, HIV) & gene expression`],
    ['<b>qPCR (Real-Time)</b>', r`SYBR Green (dsDNA dye) or TaqMan probe (5'-nuclease FRET cleavage)`, r`Absolute/relative quantification; <b>melt curve</b> checks specificity (SYBR)`],
    ['<b>Inverse PCR</b>', r`Digest flanking DNA → self-circularize → outward-facing primers`, r`Amplifying <b>unknown flanking sequences</b> (e.g. transposon insertions)`],
    ['<b>Nested PCR</b>', r`Two consecutive rounds: outer primers, then inner primer pair`, r`Dramatically boosts sensitivity and specificity from trace templates`],
    ['<b>Multiplex PCR</b>', r`Multiple primer pairs in a single reaction tube`, r`Simultaneous detection of several exons, pathogens, or STR loci`],
    ['<b>Colony PCR</b>', r`Direct bacterial colony lysis as template (initial heat step)`, r`Fast screening of recombinant clones for insert size/orientation`],
    ['<b>Touchdown PCR</b>', r`Start $T_a$ ~10 °C above $T_m$, decrease 0.5–1 °C/cycle`, r`Eliminates non-specific mispriming bands without redesigning primers`],
    ['<b>Hot-Start PCR</b>', r`Antibody/aptamer/wax inhibits <i>Taq</i> below 72 °C`, r`Prevents primer-dimers and non-specific extension during setup`],
    ['<b>Digital (dPCR)</b>', r`Partitions sample into 10⁴+ droplets/wells; Poisson statistics`, r`Absolute copy-number quantification without a standard curve`],
  ],
)}

${grid(2,
  box('key', 'Radiolabeled dNTPs After $n$ Cycles (GATE XL 2025)', r`<p>After $n$ cycles starting from <b>1 unlabeled dsDNA</b> (2 parent ssDNA strands), total ssDNA strands $= 2 \times 2^n = 2^{n+1}$. Because only the <b>2 original template strands</b> remain unlabeled, the fraction of radiolabeled ssDNA is:<br>$$\text{\% labeled} = \frac{2^{n+1} - 2}{2^{n+1}} \times 100 = \left(1 - \frac{1}{2^n}\right)\times 100$$</p>`),
  box('trap', 'Trap — TaqMan vs SYBR Green', r`<p><b>SYBR Green</b> binds <i>any</i> dsDNA including primer-dimers (requires a melt-curve check). <b>TaqMan</b> hydrolyzes a sequence-specific dual-labeled probe (reporter + quencher) using <i>Taq</i>'s <b>$5'\to 3'$ exonuclease</b> activity—enabling multiplex qPCR with distinct fluorophores.</p>`),
)}

${h3(5, 'DNA Sequencing: Sanger, NGS, PacBio & Nanopore')}
${C(r`<p>DNA sequencing progressed from <b>first-generation</b> chemical/enzymatic methods (Maxam–Gilbert cleavage and Sanger dideoxy termination) to <b>second-generation</b> massively parallel short-read platforms (Illumina SBS, Ion Torrent) and <b>third-generation</b> single-molecule long-read technologies (PacBio SMRT, Oxford Nanopore).</p>`)}

${C(r`<p><b>Understanding the diagram below:</b> In <b>Sanger sequencing</b> (left), DNA polymerase incorporates standard dNTPs plus a low ratio of fluorescently labeled <b>dideoxynucleotides (ddNTPs)</b> lacking a $3'$-OH group, terminating extension at random positions. Capillary electrophoresis resolves fragments differing by exactly 1 nt to produce a four-color chromatogram. In <b>Illumina SBS</b> (right), clonal DNA clusters undergo cyclic incorporation of $3'$-blocked fluorescent reversible terminators, laser imaging, and chemical cleavage of the blocker + fluorophore to free the $3'$-OH for the next cycle.</p>`)}
${G.sangerVsNgs}

${T('Comparison of DNA Sequencing Generations & Platforms',
  ['Platform', 'Chemistry / Signal', 'Read Length', 'Throughput / Cost', 'Error Profile & Strengths'],
  [
    ['<b>Sanger</b> (ABI 3730)', r`ddNTP chain termination (no 3'-OH); fluorescent capillary peaks`, r`700–1,000 bp`, r`Low (96 reads/run)`, r`<b>99.99% accurate</b>; gold standard for plasmid/PCR verification`],
    ['<b>Illumina SBS</b>', r`Bridge PCR clusters + reversible 3'-blocked fluorescent terminators`, r`150–300 bp (PE)`, r`Very high (Gb–Tb); lowest cost/Gb`, r`<b>&gt;99.9% accurate</b> (substitution errors); weak on long repeats`],
    ['<b>Ion Torrent</b>', r`Emulsion PCR + semiconductor ISFET detects <b>H⁺ release</b> (pH drop)`, r`200–400 bp`, r`Medium; fast, no optics`, r`Struggles with <b>homopolymer</b> runs (e.g. AAAAAA)`],
    ['<b>PacBio SMRT / HiFi</b>', r`Single-molecule polymerase in Zero-Mode Waveguide (ZMW); pulse fluor`, r`10–25 kb (HiFi)`, r`High; detects <b>methylation</b> directly`, r`Circular consensus sequencing (CCS) achieves <b>&gt;99.9%</b> accuracy`],
    ['<b>Oxford Nanopore</b>', r`Single ssDNA pulled through protein pore; ionic <b>current drops</b>`, r`10 kb–&gt;2 Mb (ultra-long)`, r`Portable (MinION); real-time`, r`Native DNA/RNA + base modifications; ~99% with R10.4 pores`],
  ],
)}

${h3(6, 'Blotting, Hybridization, Microarray, FISH & EMSA')}
${C(r`<p><b>Blotting techniques</b> separate macromolecules by gel electrophoresis, immobilize them onto a solid membrane (nitrocellulose or charged nylon), and detect specific targets with labeled probes or antibodies. <b>Understanding the diagram below:</b> All three classical blots share the same gel → membrane transfer backbone, differing in the <b>target molecule</b> (DNA, RNA, or protein) and <b>detection reagent</b> (nucleic acid probe vs antibody). Pairing <b>Northern</b> and <b>Western</b> blots (GATE XL 2026) pinpoints whether a mutation disrupts transcription, mRNA stability, translation, or protein folding/stability.</p>`)}
${MAP('Blotting & Hybridization Workflow Comparison', G.blottingCompare, 'Gel separation followed by membrane transfer underpins Southern (DNA), Northern (RNA), and Western (protein) blots; DNA microarrays and FISH extend hybridization to whole-transcriptome and intact-chromosome contexts.')}

${MATRIX('Complete Reference: Blotting, Hybridization & Protein–DNA Assays',
  ['Technique', 'Target Molecule', 'Gel Matrix', 'Probe / Detection', 'Key Diagnostic Interpretation'],
  [
    ['<b>Southern Blot</b> (E. Southern)', r`dsDNA (digested)`, r`Agarose (alkaline denature)`, r`Labeled ssDNA/RNA probe`, r`Gene copy number, RFLP, transgene integration, methylation`],
    ['<b>Northern Blot</b>', r`ssRNA / mRNA`, r`Denaturing formaldehyde-agarose`, r`Labeled DNA/RNA probe`, r`<b>Transcript size & abundance</b>; alternative splicing`],
    ['<b>Western Blot</b> (Immunoblot)', r`Protein`, r`SDS-PAGE (denaturing)`, r`1° Ab + HRP/AP-conjugated 2° Ab`, r`<b>Protein size, abundance & PTMs</b> (e.g. phosphorylation)`],
    ['<b>Southwestern Blot</b>', r`DNA-binding protein`, r`SDS-PAGE → renature`, r`Labeled dsDNA motif`, r`Identifies transcription factors binding a consensus site`],
    ['<b>EMSA</b> (Gel-Shift Assay)', r`DNA–protein complex`, r`<b>Native</b> polyacrylamide`, r`Labeled DNA oligo ± antibody`, r`Bound complex migrates <b>slower</b> (shifted); <b>supershift</b> confirms protein identity`],
    ['<b>DNA Microarray</b>', r`Global cDNA / mRNA`, r`Glass chip (spotted oligos)`, r`Cy3 (green) / Cy5 (red) competitive hyb`, r`<b>Global gene expression</b> across thousands of genes simultaneously`],
    ['<b>FISH</b>', r`Intact chromosomal DNA`, r`Metaphase spread / tissue`, r`Fluorophore-labeled locus probe`, r`Gene localization, deletions, translocations, aneuploidy in situ`],
  ],
)}

${box('key', 'Diagnosing Mutants via Northern (N) + Western (W) Blots (GATE XL 2026)', r`<p><b>Promoter / enhancer mutation:</b> N absent (or weak), W absent. &nbsp;|&nbsp; <b>Nonsense / frameshift mutation (NMD or truncation):</b> N normal (or reduced), W absent or <b>shorter band</b>. &nbsp;|&nbsp; <b>Missense / splice mutation causing unstable protein:</b> N normal, W absent/reduced. &nbsp;|&nbsp; <b>UTR translational block:</b> N normal, W absent. &nbsp;|&nbsp; <b>Silent mutation:</b> N normal, W normal.</p>`)}

${h3(7, 'Molecular Markers & DNA Fingerprinting')}
${C(r`<p><b>Molecular markers</b> detect DNA sequence polymorphisms without relying on visible phenotypes. A key exam distinction is <b>codominant</b> (heterozygotes show <i>both</i> parental alleles—distinguishes AA, Aa, aa) versus <b>dominant</b> (scores presence/absence of a band—cannot distinguish AA from Aa) and <b>hybridization-based</b> versus <b>PCR-based</b> markers.</p>`)}

${T('Molecular Markers Compared for GATE XL (RFLP, RAPD, AFLP, SSR, SNP)',
  ['Marker', 'Basis (PCR / Hyb)', 'Inheritance', 'Polymorphism & Key Advantages', 'Limitations'],
  [
    ['<b>RFLP</b>', r`Hybridization (Southern) after RE digest`, r`<b>Codominant</b>`, r`High reproducibility; detects point mutations or indels at RE sites`, r`Slow, labor-intensive, requires large pure DNA (µg)`],
    ['<b>RAPD</b>', r`PCR; single arbitrary <b>10-mer</b> primer, low $T_a$`, r`<b>Dominant</b>`, r`Fast, cheap, <b>no prior sequence needed</b>; random genomic bands`, r`<b>Poor reproducibility</b> across labs (sensitive to $T_a$/Mg²⁺)`],
    ['<b>AFLP</b>', r`RE digest (<i>Eco</i>RI + <i>Mse</i>I) + adapter ligation + selective PCR`, r`<b>Dominant</b>`, r`High reproducibility & multiplex ratio; no prior sequence needed`, r`Technically demanding; requires good DNA quality`],
    ['<b>SSR</b> (Microsatellites / STRs)', r`PCR; flanking primers around 1–6 bp tandem repeats`, r`<b>Codominant</b>`, r`Hypervariable, multi-allelic, reproducible; <b>forensic DNA fingerprinting</b>`, r`Requires prior flanking sequence to design primers`],
    ['<b>SNP</b>', r`Sequencing / TaqMan / SNP array / KASP`, r`<b>Codominant</b>`, r`Most abundant (~1 per 300–1000 bp); biallelic; high-throughput GWAS`, r`Lower information content per locus than multi-allelic SSR`],
    ['<b>VNTR</b> (Minisatellites)', r`Hybridization (10–100 bp tandem repeats)`, r`<b>Codominant</b>`, r`Original Jeffreys DNA fingerprinting (multi-locus profile)`, r`Superseded in forensics by PCR-based STR multiplex panels`],
  ],
)}

${h3(8, 'Site-Directed Mutagenesis & CRISPR-Cas9 Genome Editing')}
${C(r`<p><b>Site-directed mutagenesis (SDM)</b> introduces defined base substitutions, insertions, or deletions into a cloned gene to probe protein structure–function. In <b>QuikChange (PCR-based) SDM</b>, complementary mutagenic primers amplify the entire methylated circular plasmid using high-fidelity polymerase (<i>Pfu</i>). Treatment with <b><i>Dpn</i>I</b> selectively digests the parental <b>methylated (GᵐATC)</b> template strand, leaving the unmethylated mutant plasmid intact for transformation into <i>E. coli</i>.</p>`)}

${C(r`<p><b>Understanding the diagram below:</b> Type II <b>CRISPR–Cas9</b> (<i>Streptococcus pyogenes</i>, SpCas9) acts as an RNA-guided endonuclease. A chimeric <b>sgRNA</b> (crRNA + tracrRNA) guides Cas9 via a 20 nt spacer that base-pairs to the target strand immediately adjacent to a <b>$5'\text{-NGG-}3'$ PAM</b> (Protospacer Adjacent Motif) on the non-target strand. The <b>HNH</b> domain cleaves the target (RNA-paired) strand and <b>RuvC</b> cleaves the non-target strand, creating a <b>blunt DSB 3 nt upstream of PAM</b>. Cellular repair then proceeds via error-prone <b>NHEJ</b> (indels → knockout) or template-driven <b>HDR</b> (precise knock-in / gene correction).</p>`)}
${G.crisprCas9}

${grid(2,
  DEF('Engineered Nucleases Comparison', r`<b>ZFNs</b> (zinc-finger + <i>Fok</i>I dimer) and <b>TALENs</b> (TALE repeat + <i>Fok</i>I dimer) use <i>protein–DNA</i> recognition (re-engineering required per target). <b>CRISPR–Cas9</b> uses <i>RNA–DNA</i> pairing (change only the 20 nt sgRNA). <b>Cas12a (Cpf1)</b> recognizes T-rich PAM (5'-TTTV), makes staggered 5' overhangs, and requires no tracrRNA.`),
  DEF('dCas9, Base & Prime Editing', r`Mutating RuvC (D10A) + HNH (H840A) creates <b>dCas9</b> (catalytically dead): fused to VP64 → <b>CRISPRa</b> (activation), fused to KRAB → <b>CRISPRi</b> (repression). <b>Base editors</b> (CBE/ABE) convert C→T or A→G without DSBs. <b>Prime editing</b> uses Cas9-nickase + reverse transcriptase + pegRNA for precise small edits without a donor dsDNA.`),
)}

${h3(9, 'Gene Transfer, Delivery Systems & Gene Therapy')}
${C(r`<p>Introducing recombinant DNA into host cells requires overcoming the plasma membrane (and cell wall in plants/fungi). Selection of delivery method depends on <b>host species</b>, <b>insert size</b>, <b>transient vs stable expression</b>, and <b>clinical safety</b> (immunogenicity and insertional mutagenesis risk).</p>`)}

${T('Viral vs Non-Viral Gene Delivery & Therapy Platforms',
  ['Method / Vector', 'Target Host', 'Packaging / Insert', 'Integration & Expression', 'Key Features & Safety Notes'],
  [
    ['<b>Retrovirus / Lentivirus</b>', r`Dividing (retro); dividing & non-dividing (lenti)`, r`~8–10 kb (ssRNA)`, r`<b>Integrates</b> into host genome; stable, long-term`, r`Used in <i>ex vivo</i> CAR-T & HSC therapy; risk of insertional mutagenesis`],
    ['<b>Adenovirus (AdV)</b>', r`Dividing & non-dividing cells`, r`~8–36 kb (dsDNA)`, r`<b>Episomal</b> (non-integrating); transient`, r`Very high efficiency; strong <b>innate immune response</b>; vaccines`],
    ['<b>AAV</b> (Adeno-Associated)', r`Broad tropism (CNS, liver, retina, muscle)`, r`<b>&le;4.7 kb</b> (ssDNA)`, r`Mostly <b>episomal</b>; long-term in non-dividing cells`, r`<b>Low immunogenicity</b>; gold standard for <i>in vivo</i> gene therapy`],
    ['<b>Electroporation</b>', r`Bacteria, yeast, mammalian, protoplasts`, r`No size limit`, r`Transient (or stable w/ selection)`, r`High-voltage pulse opens transient membrane pores`],
    ['<b>Chemical (CaCl₂ / Lipofection)</b>', r`Bacteria (CaCl₂ + 42 °C heat shock); animals (liposomes)`, r`Large plasmids OK`, r`Transient / stable`, r`Low toxicity; cationic lipids condense anionic DNA`],
    ['<b>Biolistics (Gene Gun)</b>', r`<b>Monocot plants</b>, plastids, intact tissue`, r`Gold/tungsten beads`, r`Stable (random integration)`, r`Physical bombardment bypasses plant cell walls`],
    ['<b>Microinjection</b>', r`Animal zygotes / oocytes`, r`Unlimited`, r`Stable transgenic lines`, r`Direct nuclear injection; low throughput, high precision`],
    ['<b><i>Agrobacterium</i> (Ti)</b>', r`<b>Dicot plants</b> (some monocots)`, r`Large T-DNA`, r`Stable nuclear integration`, r`Natural genetic engineer; <i>vir</i> genes drive transfer (GATE XL 2026)`],
  ],
)}

${h3(10, 'GATE XL PYQ-Style Worked Examples')}
${grid(2,
  ex('Example 1 · PCR Radiolabeled ssDNA % (GATE XL 2025 NAT)',
    r`<p>A PCR amplifies a 500 bp DNA starting from 1 unlabeled dsDNA molecule with radiolabeled dNTPs. Calculate the percentage of radiolabeled single-stranded DNA after $n = 3$ cycles.</p>
    <p><b>Solution:</b> Total dsDNA after 3 cycles $= 2^3 = 8 \implies$ total ssDNA strands $= 2 \times 8 = 16$. Only the <b>2 original parent strands</b> are unlabeled; the remaining $16 - 2 = 14$ strands are newly synthesized and labeled.<br>
    $$\text{\% labeled} = \frac{14}{16}\times 100 = 87.5\%$$</p>`,
    r`Answer: <b>87.5%</b>`),

  ex('Example 2 · PCR + Bacterial Growth Back-Calculation (GATE XL 2025 NAT)',
    r`<p>A target gene occurs in 3 copies per bacterial genome. Cells undergo 1 doubling before lysis. After 9 PCR cycles (100% efficiency), 3072 amplicons are obtained. Find the initial number of bacteria $B_0$.</p>
    <p><b>Solution:</b> After 1 growth cycle: $B = 2B_0$. Initial template copies entering PCR: $N_0 = 3 \times 2B_0 = 6B_0$. After 9 cycles: $N_0 \cdot 2^9 = 3072 \implies 6B_0 \times 512 = 3072 \implies 3072\,B_0 = 3072$.</p>`,
    r`Answer: $B_0 = \mathbf{1\text{ bacterium}}$`),
)}

${grid(2,
  ex('Example 3 · qPCR Relative Fold Change ($2^{-\\Delta\\Delta C_t}$)',
    r`<p>In an RT-qPCR assay (100% efficiency), control cells give $C_{t,\text{gene}} = 24.0$, $C_{t,\text{GAPDH}} = 18.0$. Treated cells give $C_{t,\text{gene}} = 21.5$, $C_{t,\text{GAPDH}} = 18.5$. Find the fold change in expression.</p>
    <p><b>Solution:</b><br>
    $\Delta C_{t,\text{ctrl}} = 24.0 - 18.0 = 6.0$<br>
    $\Delta C_{t,\text{trt}} = 21.5 - 18.5 = 3.0$<br>
    $\Delta\Delta C_t = 3.0 - 6.0 = -3.0$<br>
    Fold change $= 2^{-(-3.0)} = 2^3 = 8$.</p>`,
    r`Answer: <b>8-fold upregulated</b>`),

  ex('Example 4 · Clarke–Carbon Genomic Library Size',
    r`<p>How many independent BAC clones (average insert size $i = 150\text{ kb}$) are needed to represent a $G = 3\text{ Mb}$ bacterial genome with $P = 99\%$ probability?</p>
    <p><b>Solution:</b> $f = \dfrac{i}{G} = \dfrac{150}{3000} = 0.05$.<br>
    $$N = \frac{\ln(1 - 0.99)}{\ln(1 - 0.05)} = \frac{\ln(0.01)}{\ln(0.95)} = \frac{-4.6052}{-0.05129} \approx 89.78$$</p>`,
    r`Answer: $N = \mathbf{90\text{ clones}}$ (always round <b>up</b>)`),
)}

${grid(2,
  ex('Example 5 · Restriction Double Digest Map (GATE XL 2023)',
    r`<p>A 5 kb linear DNA yields <b>2.5, 1.5, 1.0 kb</b> with <i>Eco</i>RI alone, and <b>3.5, 1.5 kb</b> with <i>Xba</i>I alone. Predict the double-digest fragments when both enzymes act simultaneously.</p>
    <p><b>Solution:</b> Place the three <i>Eco</i>RI segments sequentially along the 5 kb molecule as <b>[2.5 kb]</b> — <i>Eco</i>RI — <b>[1.5 kb]</b> — <i>Eco</i>RI — <b>[1.0 kb]</b>. The <i>Xba</i>I cut creates 3.5 kb and 1.5 kb, so it lies inside the middle 1.5 kb segment: <b>[2.5]</b> — <i>E</i> — <b>[1.0]</b> — <i>X</i> — <b>[0.5]</b> — <i>E</i> — <b>[1.0]</b>. Check <i>Eco</i>RI alone: 2.5, (1.0+0.5)=1.5, 1.0 ✓. Check <i>Xba</i>I alone: (2.5+1.0)=3.5, (0.5+1.0)=1.5 ✓.</p>`,
    r`Answer: Double digest = <b>2.5, 1.0, 1.0, 0.5 kb</b> (sum = 5.0 kb)`),

  ex('Example 6 · Primer $T_m$ & Transformation Efficiency',
    r`<p>(a) Find $T_m$ (Wallace rule) and $T_a$ for primer <code>5'-ATGGCTAGCTTGCCTAAG-3'</code> (18 nt: 4 A, 5 T, 5 G, 4 C).<br>
    (b) 10 ng of plasmid transformed into 100 µL cells (diluted in 900 µL SOC → 1 mL total); plating 50 µL yields 250 colonies. Find efficiency (CFU/µg).</p>
    <p><b>Solution:</b><br>
    (a) $T_m = 4(5+4) + 2(4+5) = 36 + 18 = 54\,^\circ\text{C} \implies T_a = 54 - 5 = 49\,^\circ\text{C}$.<br>
    (b) DNA = $0.01\;\mu\text{g}$; dilution factor = $\frac{1000}{50} = 20$.<br>
    $\text{Eff} = \dfrac{250 \times 20}{0.01\;\mu\text{g}} = 5 \times 10^5\;\text{CFU}/\mu\text{g}$.</p>`,
    r`Answer: (a) $T_m = \mathbf{54\,^\circ\text{C}},\ T_a = \mathbf{49\,^\circ\text{C}}$ &nbsp;|&nbsp; (b) $\mathbf{5\times 10^5\text{ CFU}/\mu\text{g}}$`),
)}

${h3(11, 'Last-Minute High-Yield Exam Checklist')}
${grid(2,
  DIMCHK('Numerical Shortcuts to Verify Under Time Pressure', [
    r`<b>Restriction fragments:</b> Linear $k$ cuts $= k+1$; circular $k$ cuts $= k$. Double-check fragment sums equal total DNA length!`,
    r`<b>PCR cycles:</b> Total $= N_0\cdot 2^n$; exact target $= N_0(2^n - 2n)$; % labeled ssDNA $= (1 - 2^{-n})\times 100$.`,
    r`<b>qPCR:</b> Lower $C_t$ = <i>higher</i> template. $\Delta\Delta C_t = -k \implies 2^k$-fold <b>increase</b>.`,
    r`<b>Clarke–Carbon:</b> Always round $N$ <b>UP</b> to the next integer clone.`,
  ]),
  PTS('Must-Remember GATE XL One-Liners', [
    r`<b>Blunt cutters:</b> <i>Sma</i>I, <i>Eco</i>RV, <i>Hae</i>III, <i>Alu</i>I, <i>Pvu</i>II, <i>Dra</i>I, <i>Sca</i>I.`,
    r`<b>pUC19 blue–white:</b> White = recombinant (disrupted <i>lacZα</i>); Blue = empty vector.`,
    r`<b>Sanger vs NGS:</b> ddNTPs lack $3'$-OH (irreversible); Illumina terminators are <b>reversible</b>.`,
    r`<b>CRISPR–Cas9:</b> SpCas9 PAM = $5'\text{-NGG-}3'$; blunt cut 3 nt upstream (RuvC = non-target, HNH = target).`,
    r`<b>Plant vs Animal:</b> <i>Agrobacterium</i> <i>vir</i> genes transfer T-DNA to dicots; AAV ($\le 4.7\text{ kb}$) is low-immunogenicity <i>in vivo</i>.`,
  ]),
)}
{{CTA}}`
