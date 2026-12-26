// GATE XL Biochemistry Ch 07: Molecular Biology
// Build and lint: node tools/notes/build_sheet.mjs bio/molecular-biology --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, MATRIX, PATTERN, PTS, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-molecular-biology.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Comprehensive GATE XL revision sheet covering the complete molecular biology pipeline: experimental proof of DNA, chromosome topology, replication and telomerase, DNA repair and Holliday recombination, transcription, RNA processing and editing, the genetic code and translation, bacterial operons, eukaryotic regulation, epigenetics, RNAi, and CRISPR–Cas9.',
  refs: ['Watson et al. · Molecular Biology of the Gene', 'Lehninger · Principles of Biochemistry', 'Alberts · Molecular Biology of the Cell'],
  scope: 'genetic material · replication & telomerase · DNA repair & recombination · transcription · RNA processing · genetic code & translation · lac/trp/λ regulation · epigenetics, RNAi & CRISPR.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (40 PYQs, 2016–2026)'],
  ['Top Subtopics', 'Translation 13 · Replication 6 · Prok. Reg. 5 · Genetic Mat. 4'],
  ['Format Mix', 'MCQ 58% · NAT 22% · MSQ 20%'],
  ['Syllabus', 'GATE XL-Q Biochemistry · Unit 7'],
])}
${MAP('Big-Picture Concept Map — Central Dogma & Regulatory Layers', G.conceptMap, 'Information flows from DNA to RNA to protein, reversed by retroviral reverse transcriptase and telomerase (TERT). Chromatin epigenetics and RNAi layer reversible control onto DNA and RNA without altering sequence.')}

${h3(1, 'Genetic Material, Classic Experiments & DNA Topology')}
${C(r`<p>DNA was established as the hereditary molecule through three landmark experiments, while its semiconservative mode of duplication was proven by density-gradient centrifugation. In living cells, duplex DNA also adopts distinct helical conformations and topological states controlled by topoisomerases.</p>`)}
${MATRIX('Landmark Experiments Establishing DNA as the Genetic Material',
  ['Experiment (Year)', 'System & Key Setup', 'Decisive Observation', 'Core Conclusion'],
  [
    ['<b>Griffith (1928)</b>', r`<i>S. pneumoniae</i>: heat-killed virulent S + live rough R injected in mice`, r`Mice died; live S bacteria recovered from blood`, r`“Transforming principle” passes from dead S to live R`],
    ['<b>Avery, MacLeod &amp; McCarty (1944)</b>', r`Treated heat-killed S extract with protease, RNase, or DNase`, r`Only <b>DNase</b> abolished transformation of R → S`, r`DNA (not protein or RNA) is the transforming principle`],
    ['<b>Hershey &amp; Chase (1952)</b>', r`T2 phage labeled with $^{35}\text{S}$ (protein) or $^{32}\text{P}$ (DNA) infecting <i>E. coli</i>`, r`$^{32}\text{P}$ entered bacterial pellet; $^{35}\text{S}$ stayed in supernatant`, r`Phage DNA enters host cell to direct progeny synthesis`],
    ['<b>Meselson &amp; Stahl (1958)</b>', r`<i>E. coli</i> shifted $^{15}\text{N} \to {}^{14}\text{N}$; CsCl density equilibrium gradient`, r`Gen 1: 100% hybrid ($^{15}\text{N}/{}^{14}\text{N}$); Gen 2: 50% hybrid + 50% light`, r`DNA replicates <b>semiconservatively</b> (rules out conservative/dispersive)`],
  ],
)}
${bento(
  span(6, F('Chargaff’s Rules (dsDNA only)', r`$[A]=[T],\quad [G]=[C],\quad \dfrac{[A+G]}{[T+C]}=1$`, r`ratio $(A+T)/(G+C)$ is species-specific; fails for ssDNA/ssRNA`)),
  span(6, F('DNA Topology — Linking Number', r`$Lk = Tw + Wr,\qquad \sigma = \dfrac{Lk - Lk_0}{Lk_0}$`, r`$Lk_0 = N/10.5$ for relaxed B-DNA; negative $\sigma \approx -0.06$ aids melting`)),
  span(6, F('Hyperchromic Effect & $T_m$', r`Denaturation $\implies \uparrow A_{260}$ by $\sim 40\%$`, r`higher $\%GC$, higher ionic strength, and lower pH raise $T_m$`)),
  span(6, F('Meselson–Stahl ($n \\ge 1$)', r`$H=2,\ L=2^n-2,\ \dfrac{H}{L}=\dfrac{1}{2^{n-1}-1}$`, r`total dsDNA doubles each round ($2^n$); zero heavy after gen 1`)),
)}
${T('Comparison of Canonical DNA Helical Forms',
  ['Property', 'A-DNA', 'B-DNA (physiological)', 'Z-DNA'],
  [
    ['Handedness', 'Right-handed', 'Right-handed', 'Left-handed (zig-zag backbone)'],
    ['Base pairs / turn', r`$11\text{ bp}$`, r`$10.5\text{ bp}$ (in solution; $10$ in crystal)`, r`$12\text{ bp}$ (dimer repeat, alternating GC)`],
    ['Helix diameter / rise per bp', r`$23\text{ Å}$ / $2.6\text{ Å}$`, r`$20\text{ Å}$ / $3.4\text{ Å}$`, r`$18\text{ Å}$ / $3.7\text{ Å}$`],
    ['Sugar pucker / glycosidic', r`C3′-endo / <i>anti</i>`, r`C2′-endo / <i>anti</i>`, r`Purine C3′-endo <i>syn</i>; Pyr C2′-endo <i>anti</i>`],
    ['Grooves &amp; occurrence', r`Deep narrow major; dsRNA, DNA–RNA hybrids`, r`Wide major, narrow minor; predominant cellular form`, r`Flat major, deep narrow minor; negative supercoiling / high salt`],
  ],
)}
${grid(2,
  DEF('Topoisomerases (Change $Lk$)', r`<b>Type I</b> (e.g. Topo IA/IB): transient <b>ssDNA</b> break, changes $Lk$ by $\pm 1$, no ATP required. <b>Type II</b> (DNA gyrase, Topo IV): transient <b>dsDNA</b> break, changes $Lk$ by $\pm 2$, requires <b>ATP</b>. Bacterial gyrase introduces <b>negative supercoils</b> and is inhibited by fluoroquinolones (ciprofloxacin) and novobiocin.`),
  box('key', 'Nucleosome & Higher-Order Chromatin', r`<p>Each nucleosome core particle wraps <b>~147 bp</b> of DNA around a histone octamer: <b>(H2A, H2B, H3, H4)₂</b>. <b>H1</b> acts as the linker histone stabilizing the 30-nm fiber. Core histones are rich in positively charged <b>Lys and Arg</b> that neutralize negatively charged phosphate groups.</p>`),
)}

${h3(2, 'DNA Replication & Telomerase')}
${C(r`<p>Replication starts at specific origins (<i>oriC</i> in <i>E. coli</i>, rich in AT repeats bound by <b>DnaA·ATP</b>; multiple <b>ARS</b> origins in eukaryotes licensed by <b>ORC–Cdc6–Cdt1–MCM2-7</b> during G1 so firing occurs once per S phase). Both prokaryotic and eukaryotic forks advance bidirectionally and synthesize DNA strictly in the <b>$5'\to 3'$ direction</b>.</p>`)}
${G.replicationFork}
${C(r`<p><b>Reading the Fork Diagram:</b> As <b>DnaB helicase</b> separates parental strands, <b>SSB</b> proteins (RPA in eukaryotes) stabilize ssDNA and prevent hairpin formation. Positive supercoils ahead of the fork are relaxed by <b>DNA gyrase</b>. Because DNA polymerases require both a free $3'\text{-OH}$ primer and a $3'\to 5'$ template, the <b>leading strand</b> grows continuously toward the fork, while the <b>lagging strand</b> is built discontinuously as <b>Okazaki fragments</b> (1–2 kb in bacteria; 100–200 nt in eukaryotes) initiated by <b>DnaG primase</b>. <b>DNA Pol I</b> removes RNA primers via its $5'\to 3'$ exonuclease activity and fills gaps; <b>DNA ligase</b> seals the nick (using $\text{NAD}^+$ in <i>E. coli</i>, $\text{ATP}$ in eukaryotes and T4 phage).</p>`)}
${MATRIX('Key Prokaryotic & Eukaryotic DNA Polymerases',
  ['Polymerase', 'Role / Processivity', '$3\'\\to 5\'$ Exo (Proofreading)', '$5\'\\to 3\'$ Exo'],
  [
    ['<b><i>E. coli</i> Pol I</b>', r`Gap filling &amp; Okazaki RNA primer removal (Klenow fragment lacks $5'\to 3'$ exo)`, 'Yes', '<b>Yes</b>'],
    ['<b><i>E. coli</i> Pol II</b>', r`DNA repair &amp; restart of stalled forks (SOS response)`, 'Yes', 'No'],
    ['<b><i>E. coli</i> Pol III</b>', r`Main replicative holoenzyme (with $\beta$-clamp ring &amp; $\gamma$-clamp loader)`, '<b>Yes</b>', 'No'],
    ['<b><i>E. coli</i> Pol IV / V</b>', r`Error-prone translesion synthesis (TLS) past bulky lesions`, 'No', 'No'],
    [r`<b>Euk. Pol $\alpha$</b>`, r`Forms primase complex; initiates short RNA–DNA primers`, 'No', 'No'],
    [r`<b>Euk. Pol $\delta$ / $\varepsilon$</b>`, r`Main lagging ($\delta$) and leading ($\varepsilon$) polymerases (with <b>PCNA</b> sliding clamp)`, '<b>Yes</b>', 'No'],
    [r`<b>Euk. Pol $\gamma$ / $\beta$</b>`, r`Pol $\gamma$: mitochondrial DNA replication; Pol $\beta$: nuclear BER gap-filling`, r`$\gamma$: Yes · $\beta$: No`, 'No'],
  ],
)}
${grid(2,
  DEF('End-Replication Problem & Telomerase', r`Linear chromosomes shorten on the lagging-strand $5'$ end after final RNA primer removal. <b>Telomerase</b> is a ribonucleoprotein <b>reverse transcriptase</b> containing a catalytic protein subunit (<b>TERT</b>) and an internal RNA template (<b>TERC</b>) that adds tandem G-rich repeats (<b>5′-TTAGGG-3′</b> in humans) to the $3'$ overhang.`),
  box('trap', 'GATE XL Trap — Telomerase Activities', r`<p>Telomerase exhibits both <b>RNA-dependent DNA polymerase (reverse transcriptase)</b> activity and the ability to <b>elongate the $3'$ G-rich overhang</b> using its own RNA template—it does <i>not</i> synthesize DNA from a DNA template or act as a DNA ligase. High in germ/stem/cancer cells; low in most somatic cells.</p>`),
)}
${box('key', 'Bidirectional Mapping Logic (PYQ Favorite)', r`<p>In a circular bacterial chromosome (e.g. <i>E. coli</i>), two forks leave <i>oriC</i> simultaneously at equal speed. Genes are replicated strictly in order of their <b>shortest arc distance from <i>oriC</i></b> along either clockwise or counterclockwise arm—NOT simply clockwise map order!</p>`)}

${h3(3, 'DNA Repair, Recombination & Transposons')}
${C(r`<p>Cellular DNA sustains thousands of spontaneous and environmental lesions daily (depurination, cytosine deamination to uracil, UV-induced pyrimidine dimers, oxidative 8-oxoG, and double-strand breaks). Cells deploy specialized excision and break-repair systems to preserve genomic integrity.</p>`)}
${G.dnaRepair}
${C(r`<p><b>Reading the Repair Map:</b> Small non-distorting base lesions (uracil, 8-oxoG, alkylated bases) are excised by lesion-specific <b>DNA glycosylases</b> in <b>BER</b>, leaving an AP site cleaved by AP endonuclease. Bulky helix-distorting lesions (CPDs, 6-4 photoproducts, cisplatin adducts) trigger <b>NER</b>, excising an oligonucleotide patch (~12–13 nt in bacteria via UvrABC; ~24–32 nt in humans via XPC/TFIIH/XPF/XPG). <b>MMR</b> fixes post-replicative mismatches using strand-discrimination marks (hemimethylated <b>GATC</b> in <i>E. coli</i> cleaved by MutH on the unmethylated daughter strand). For <b>double-strand breaks (DSBs)</b>, <b>HR</b> uses an undamaged sister chromatid in S/G2 for error-free repair, whereas <b>NHEJ</b> directly ligates broken ends in G1, often creating small indels.</p>`)}
${T('Summary of DNA Repair Mechanisms & Human Disorders',
  ['Pathway', 'Typical Lesion', 'Core Enzymes (Prok. / Euk.)', 'Error Rate / Disease Link'],
  [
    ['<b>Direct repair</b>', r`UV dimers; $O^6$-methylguanine`, r`Photolyase (light); MGMT (suicide enzyme)`, r`Error-free; photolyase absent in placentals`],
    ['<b>BER</b>', r`Deaminated C→U, 8-oxoG, AP sites`, r`DNA glycosylase, AP endo, Pol I/$\beta$, Ligase`, r`Error-free; MUTYH-associated polyposis`],
    ['<b>NER</b>', r`Pyrimidine dimers, bulky adducts`, r`UvrA/B/C/D / XPA–XPG, TFIIH, RPA`, r`Error-free; <b>Xeroderma pigmentosum (XP)</b>`],
    ['<b>MMR</b>', r`Base mismatches, small loops`, r`MutS, MutL, MutH / MSH2, MLH1, PMS2`, r`Error-free; <b>Lynch syndrome (HNPCC)</b>`],
    ['<b>HR</b>', r`DSBs, collapsed replication forks`, r`RecBCD, RecA, RuvABC / MRN, BRCA1/2, Rad51`, r`Error-free (S/G2); breast/ovarian cancer`],
    ['<b>NHEJ</b>', r`DSBs without sister template`, r`Ku70/80, DNA-PKcs, Artemis, Ligase IV`, r`Error-prone (G1); SCID if defective`],
  ],
)}
${grid(2,
  STEPS('Holliday Junction & Homologous Recombination', [
    r`<b>Initiation & resection:</b> DSB/nick processed by <b>RecBCD</b> (<i>E. coli</i>) or MRN to expose $3'$ ssDNA tails.`,
    r`<b>Strand invasion:</b> <b>RecA / Rad51</b> coats $3'$ ssDNA and forms a D-loop with the homologous duplex.`,
    r`<b>Branch migration:</b> <b>RuvAB</b> (motor helicase) shifts the cross-strand Holliday junction along the duplex.`,
    r`<b>Resolution:</b> <b>RuvC</b> endonuclease cleaves either horizontal (non-crossover / splice) or vertical (crossover / patch) strands.`,
  ]),
  box('key', 'Site-Specific Recombination & Transposons', r`<p><b>Site-specific:</b> $\lambda$ integrase (<i>attP/attB</i>) and <b>Cre–loxP</b> (34 bp loxP sites: same orientation = <b>excision</b>, inverted = <b>inversion</b>). <b>Transposons:</b> Class I <b>retrotransposons</b> (copy-and-paste via RNA intermediate &amp; RT: LINEs, SINEs/<i>Alu</i>); Class II <b>DNA transposons</b> (cut-and-paste via transposase targeting terminal inverted repeats, TIRs).</p>`),
)}

${h3(4, 'Transcription — Prokaryotic vs Eukaryotic')}
${C(r`<p>Transcription synthesizes RNA in the $5'\to 3'$ direction using the <b>template (antisense) strand</b> read $3'\to 5'$. The RNA sequence matches the <b>coding (sense) strand</b> (with U replacing T). Unlike DNA polymerases, RNA polymerases do <b>not require a primer</b> and lack robust proofreading exonuclease activity.</p>`)}
${G.prokEukPromoter}
${C(r`<p><b>Reading the Promoter Comparison:</b> In <i>E. coli</i>, the core RNA polymerase ($\alpha_2\beta\beta'\omega$) synthesizes RNA, but the <b>$\sigma$ subunit</b> (housekeeping $\sigma^{70}$, heat-shock $\sigma^{32}$, starvation $\sigma^{S}$) is essential to recognize the <b>$-35$ (TTGACA)</b> and <b>$-10$ Pribnow box (TATAAT)</b> elements and initiate promoter melting. After ~10 nt, $\sigma$ is released. In eukaryotes, RNA Pol II cannot bind DNA alone: general transcription factors (<b>GTFs</b>) assemble sequentially starting with <b>TFIID (containing TBP)</b> at the TATA box, followed by TFIIA, TFIIB, TFIIF+Pol II, TFIIE, and <b>TFIIH</b> (which unwinds DNA and phosphorylates Ser5 of Pol II’s <b>CTD</b> repeat). Distal <b>enhancers</b> loop via the <b>Mediator</b> complex to stimulate initiation.</p>`)}
${MATRIX('Eukaryotic RNA Polymerases & α-Amanitin Sensitivity',
  ['Enzyme', 'Primary Transcripts', 'Location', '$\\alpha$-Amanitin Sensitivity'],
  [
    ['<b>RNA Pol I</b>', r`45S pre-rRNA (18S, 5.8S, 28S rRNA)`, 'Nucleolus', '<b>Insensitive</b>'],
    ['<b>RNA Pol II</b>', r`mRNA (hnRNA), most snRNA, miRNA, lncRNA`, 'Nucleoplasm', '<b>Highly sensitive</b> (nM)'],
    ['<b>RNA Pol III</b>', r`tRNA, 5S rRNA, U6 snRNA, 7SL RNA`, 'Nucleoplasm', r`Intermediate ($\mu\text{M}$)`],
  ],
)}
${grid(2,
  DEF('Prokaryotic Termination Mechanisms', r`<b>Rho-independent (intrinsic):</b> GC-rich inverted repeat forms a stable RNA hairpin followed immediately by a weak <b>poly-U tract</b> (rU–dA hybrids dissociate). <b>Rho-dependent:</b> Hexa-meric <b>Rho ATPase</b> binds the C-rich <i>rut</i> site on nascent RNA, translocates $5'\to 3'$, and unwinds the RNA–DNA hybrid at a pause site.`),
  box('trap', 'Rifampicin vs Actinomycin D vs Cordycepin', r`<p><b>Rifampicin</b> binds the bacterial $\beta$ subunit to block transcription initiation (not elongation). <b>Actinomycin D</b> intercalates at GC-rich DNA to block both prok. and euk. elongation. <b>Cordycepin</b> ($3'$-deoxyadenosine) acts as a chain terminator of RNA synthesis.</p>`),
)}

${h3(5, 'RNA Processing, Splicing, Editing & Ribozymes')}
${C(r`<p>Prokaryotic mRNAs are often polycistronic and translated <b>co-transcriptionally</b> with minimal processing. In contrast, eukaryotic Pol II transcripts undergo three essential co-transcriptional modifications anchored to the phosphorylated CTD tail before nuclear export.</p>`)}
${G.rnaSplicing}
${C(r`<p><b>Reading the Splicing Diagram:</b> The <b>5′ cap</b> ($\text{m}^7\text{G}$) is attached by an unusual <b>$5'\text{–}5'$ triphosphate linkage</b> (catalyzed by RNA triphosphatase, guanylyltransferase, and methyltransferase), protecting against $5'\to 3'$ exonucleases and recruiting eIF4E for translation. The <b>3′ poly-A tail</b> (~150–250 nt) is added downstream of the <b>AAUAAA</b> signal by cleavage factor (CPSF/CstF) and template-independent <b>poly-A polymerase (PAP)</b>. During <b>spliceosome</b> splicing (snRNPs U1, U2, U4/U5/U6), the branch-point adenosine’s $2'\text{-OH}$ attacks the $5'$ splice site (GU), forming a <b>$2'\text{–}5'$ lariat</b>; Exon 1’s free $3'\text{-OH}$ then attacks the $3'$ splice site (AG) to ligate exons and release the lariat. <b>Alternative splicing</b> lets a single gene encode multiple tissue-specific protein isoforms.</p>`)}
${grid(2,
  PTS('RNA Processing & 5′-Capping Facts (MSQ High-Yield)', [
    r`5′-cap linkage is a <b>$5'\text{–}5'$ triphosphate bridge</b> (inverted guanosine methylated at N7).`,
    r`Cap prevents degradation, promotes nuclear export (CBC), enhances splicing, and aids <b>eIF4E</b> ribosome loading.`,
    r`<b>Group I introns</b> self-splice using an external <b>G nucleotide</b> ($3'\text{-OH}$ attack); <b>Group II introns</b> self-splice via an internal <b>A branch point</b> forming a lariat (like spliceosome).`,
    r`<b>RNase P</b> is a catalytic <b>ribozyme</b> that cleaves the $5'$ leader sequence of precursor tRNAs.`,
  ]),
  box('key', 'RNA Editing & Key Ribozymes', r`<p><b>C → U editing:</b> <b>APOBEC1</b> deaminates cytidine in <i>ApoB</i> mRNA (liver makes ApoB-100; intestine inserts a UAA stop codon to make ApoB-48). <b>A → I editing:</b> <b>ADAR</b> converts adenosine to inosine (read as G) in dsRNA regions. <b>Classic ribozymes:</b> RNase P, 23S/28S peptidyl transferase, hammerhead ribozyme, Group I/II introns, spliceosome U6/U2 core.</p>`),
)}

${h3(6, 'Genetic Code, Wobble Hypothesis & Translation')}
${C(r`<p>Translation accounts for the <b>largest share of GATE XL Molecular Biology PYQs (13/40)</b>. Know the genetic code exceptions, wobble base-pairing, tRNA charging fidelity, ribosome architecture, energetic cost, and antibiotic targets cold.</p>`)}
${bento(
  span(6, F('Genetic Code Architecture', r`$4^3 = 64\text{ codons} = 61\text{ sense} + 3\text{ stop}$`, r`triplet, non-overlapping, commaless, degenerate, nearly universal`)),
  span(6, F('Start &amp; Stop Codons', r`Start: $\text{AUG}$ (fMet/Met) · Stop: $\text{UAA, UAG, UGA}$`, r`only Met ($\text{AUG}$) and Trp ($\text{UGG}$) have a single codon`)),
  span(6, F('Translational Energy Cost (per aa)', r`$2\text{ ATP}+2\text{ GTP}\ (\text{EF-Tu/G})=4\text{ ~P}$`, r`charging ($2$ ~P) + elongation ($2$ GTP); $\approx 4n$ ~P for $n$ aa`)),
  span(6, F('Peptide Mass from ORF (NAT Formula)', r`$\text{Mass} = (\text{codons before stop}) \times \overline{M}_{\text{aa}}$`, r`count from <b>first in-frame AUG</b> up to (not including) stop codon`)),
)}
${T('Crick’s Wobble Pairing Rules (5′ Anticodon Base ↔ 3′ Codon Base)',
  ['5′ Base of tRNA Anticodon', '3′ Base(s) of mRNA Codon Recognized', 'Example / Note'],
  [
    ['<b>G</b>', 'C or U', 'Standard G–C plus wobble G–U'],
    ['<b>U</b>', 'A or G', 'Standard U–A plus wobble U–G'],
    ['<b>C</b>', 'G only', 'Strict Watson–Crick pairing'],
    ['<b>A</b>', 'U only', 'Rare in tRNA wobble position'],
    ['<b>I (Inosine)</b>', '<b>U, C, or A</b>', 'Widest wobble — lets 1 tRNA read 3 codons'],
  ],
)}
${G.translationRibosome}
${C(r`<p><b>Reading the Ribosome Diagram:</b> Translation proceeds from the <b>$5'\to 3'$ end of mRNA</b> (building protein from <b>N-terminus to C-terminus</b>). Prokaryotes align the 30S subunit via base-pairing between the <b>Shine–Dalgarno sequence</b> (AGGAGGU) and 16S rRNA; eukaryotes load the 40S subunit at the $5'$ cap (eIF4E) and scan to the first AUG in a favorable <b>Kozak consensus</b> (GCC<b>A/G</b>CCAUG<b>G</b>). The initiator tRNA (fMet-tRNA$^{\text{fMet}}$ in bacteria; Met-tRNA$_i^{\text{Met}}$ in eukaryotes) enters the <b>P site</b> directly. Subsequent aminoacyl-tRNAs enter the <b>A site</b> escorted by <b>EF-Tu·GTP</b> (eEF1A). Peptide bond formation is catalyzed by the <b>23S/28S rRNA peptidyl transferase ribozyme</b> (not protein!). <b>EF-G·GTP</b> (eEF2) translocates the ribosome by one codon, shifting deacylated tRNA to the <b>E site</b>. At stop codons, release factors mimic tRNA to hydrolyze the finished polypeptide.</p>`)}
${MATRIX('High-Yield Translation Inhibitors, Antibiotics & Toxins',
  ['Agent', 'Target Organism / Subunit', 'Mechanism of Action'],
  [
    ['<b>Streptomycin</b>', 'Prok. 30S (16S rRNA)', 'Causes misreading of mRNA &amp; blocks initiation'],
    ['<b>Tetracycline</b>', 'Prok. 30S (A site)', 'Blocks binding of incoming aminoacyl-tRNA to A site'],
    ['<b>Chloramphenicol</b>', 'Prok. 50S (23S rRNA)', 'Inhibits peptidyl transferase activity'],
    ['<b>Erythromycin</b>', 'Prok. 50S (exit tunnel)', 'Blocks translocation / nascent peptide exit'],
    ['<b>Puromycin</b>', 'Prok. &amp; Euk. (A site)', 'Aminoacyl-tRNA analog; causes premature chain termination'],
    ['<b>Cycloheximide</b>', 'Euk. 60S only', 'Inhibits eukaryotic peptidyl transferase'],
    ['<b>Diphtheria toxin</b>', 'Euk. eEF2', 'ADP-ribosylates diphthamide on eEF2 → blocks translocation'],
    [r`<b>Ricin / $\alpha$-Sarcin</b>`, 'Euk. 28S rRNA', 'Depurinates/cleaves sarcin-ricin loop → blocks EF binding'],
  ],
)}
${grid(2,
  DEF('Aminoacyl-tRNA Synthetases (aaRS)', r`20 enzymes (1 per amino acid) charge cognate tRNAs in a two-step ATP-driven reaction: $\text{aa + ATP} \to \text{aa–AMP + PP}_i$, then $\text{aa–AMP + tRNA} \to \text{aa–tRNA + AMP}$ (costs <b>2 high-energy bonds</b>). <b>Class I</b> attaches aa to $2'\text{-OH}$ (mostly monomeric); <b>Class II</b> attaches aa to $3'\text{-OH}$ (mostly dimeric/tetrameric).`),
  box('key', 'Protein Folding & Degradation', r`<p><b>Chaperones:</b> Hsp70/DnaK binds nascent chains; chaperonins (<b>GroEL/GroES</b>) form ATP-driven folding cages. <b>Ubiquitin–proteasome:</b> E1 (activates) → E2 (conjugates) → E3 (ligates substrate) adds K48-linked polyubiquitin targeting proteins to the <b>26S proteasome</b>. Note: <b>UGA</b> can encode <b>selenocysteine</b> via SECIS element; <b>UAG</b> encodes pyrrolysine in some archaea.</p>`),
)}

${h3(7, 'Prokaryotic Gene Regulation — Operons & Stringent Response')}
${C(r`<p>Bacteria group functionally related genes into <b>operons</b> transcribed as a single polycistronic mRNA under a shared promoter and operator. Regulation combines <b>negative control</b> (repressor blocks RNA Pol), <b>positive control</b> (activator helps recruit RNA Pol), and <b>attenuation</b> (coupling transcription to translation).</p>`)}
${G.lacTrpOperon}
${C(r`<p><b>Reading the Operon Diagram:</b> In the <b><i>lac</i> operon</b>, the LacI tetramer acts as a <i>trans</i>-acting repressor binding the <i>cis</i>-acting operator ($O$). Lactose is converted to the true inducer <b>allolactose</b> (synthetic non-metabolizable analog: <b>IPTG</b>), which locks LacI off the operator. Glucose suppresses <i>lac</i> transcription via <b>catabolite repression</b>: high glucose lowers cAMP, preventing <b>cAMP–CRP (CAP)</b> from activating the promoter. In the <b><i>trp</i> operon</b>, tryptophan serves as a corepressor activating TrpR, AND also triggers fine-tuned <b>leader attenuation</b> in <i>trpL</i>: when Trp is scarce, the ribosome stalls at tandem Trp codons in region 1, allowing the <b>2–3 antiterminator</b> stem-loop to form so Pol transcribes <i>trpE–A</i>. When Trp is abundant, the ribosome translates rapidly past region 2, permitting the <b>3–4 terminator hairpin</b> (+ poly-U) to abort transcription.</p>`)}
${T('<i>lac</i> Operon Expression Matrix (Wild-Type <i>E. coli</i>)',
  ['Glucose', 'Lactose', 'cAMP–CRP (CAP site)', 'LacI Repressor', 'Transcription Level'],
  [
    ['High', 'Absent', 'Unbound (↓cAMP)', 'Bound to <i>O</i>', '<b>OFF</b> (basal)'],
    ['High', 'Present', 'Unbound (↓cAMP)', 'Inactive (allolactose)', '<b>Low</b> (catabolite repressed)'],
    ['Low', 'Absent', 'Bound (↑cAMP)', 'Bound to <i>O</i>', '<b>OFF</b> (basal)'],
    ['<b>Low</b>', '<b>Present</b>', '<b>Bound (↑cAMP)</b>', '<b>Inactive (allolactose)</b>', '<b>HIGH (fully induced)</b>'],
  ],
)}
${grid(2,
  DEF('Bacteriophage λ Lytic vs Lysogenic Switch', r`<b>Lysogeny</b> is maintained by <b>CI (λ repressor)</b>, which represses early promoters ($P_L, P_R$) and activates its own synthesis from $P_{RM}$. <b>Lytic growth</b> is driven by <b>Cro</b> (represses $P_{RM}$) and high host protease RecA activity under UV/SOS stress, which cleaves CI repressor and induces the lytic cascade.`),
  box('key', 'Stringent Response &amp; Other Bacterial Controls', r`<p>Under amino-acid starvation, uncharged tRNAs in the ribosomal A site activate <b>RelA</b> to synthesize the alarmone <b>ppGpp</b> (guanosine tetraphosphate). ppGpp binds RNA Pol to <b>downregulate rRNA/tRNA synthesis</b> and upregulate amino-acid biosynthesis genes. Also recall: <b><i>ara</i> operon</b> (AraC acts as both repressor and activator) and <b>riboswitches</b> (metabolite-sensing mRNA aptamers).</p>`),
)}

${h3(8, 'Eukaryotic Regulation, Epigenetics, RNAi & CRISPR–Cas9')}
${C(r`<p>Eukaryotic gene expression is predominantly under <b>positive control</b> at the chromatin level, reinforced by long-range enhancers, DNA/histone covalent modifications, and post-transcriptional small-RNA silencing.</p>`)}
${MATRIX('Eukaryotic Cis-Elements & Chromatin-Modifying Enzymes',
  ['Element / Enzyme', 'Function / Biologic Effect', 'Key Property / Example'],
  [
    ['<b>Enhancer</b>', r`Boosts Pol II transcription via activator + <b>Mediator</b> looping`, r`Works <b>position- and orientation-independently</b>, kb away`],
    ['<b>Silencer / Insulator</b>', r`Represses transcription / blocks enhancer–promoter cross-talk`, r`<b>CTCF</b> binds boundary insulators to partition TADs`],
    ['<b>HAT / HDAC</b>', r`Acetylates / deacetylates histone H3/H4 Lys tails`, r`HAT removes $+$ charge → <b>euchromatin (ON)</b>; HDAC → OFF`],
    ['<b>HMT (Histone methyl.)</b>', r`Methylates Lys/Arg residues (mono-, di-, tri-)`, r`<b>H3K4me3 / H3K36me3</b>: active; <b>H3K9me3 / H3K27me3</b>: silent`],
    ['<b>DNMT1 / DNMT3A,B</b>', r`DNA methylation at <b>5-methylcytosine (5mC)</b> in CpG islands`, r`DNMT1 = maintenance; DNMT3 = <i>de novo</i> → gene silencing`],
    ['<b>SWI/SNF complex</b>', r`ATP-dependent chromatin remodeling`, r`Slides, ejects, or repositions nucleosomes to expose promoters`],
  ],
)}
${G.rnaiCrispr}
${C(r`<p><b>Reading the Silencing &amp; Editing Map:</b> In <b>RNA interference (RNAi)</b>, nuclear <b>pri-miRNAs</b> are processed by <b>Drosha/DGCR8</b> to ~70-nt <b>pre-miRNAs</b>, exported via Exportin-5, and cleaved in the cytoplasm by <b>Dicer</b> (RNase III) into 21–23 nt duplexes. The guide strand loads into <b>RISC (Argonaute / AGO2)</b>. Exogenous <b>siRNAs</b> show perfect complementarity and trigger direct mRNA cleavage; endogenous <b>miRNAs</b> show partial seed-region pairing and typically repress translation or promote deadenylation. In <b>CRISPR–Cas9</b>, a programmable 20-nt <b>sgRNA</b> directs Cas9 next to a <b>5′-NGG-3′ PAM</b> sequence; the HNH domain cuts the target strand and RuvC cuts the non-target strand, generating a blunt DSB repaired by <b>NHEJ</b> (knockout) or <b>HDR</b> (precise knock-in).</p>`)}
${grid(2,
  DEF('Assays to Map TF–DNA Binding (PYQ)', r`<b>EMSA (Gel Shift):</b> detects binding via slower electrophoretic mobility of protein–DNA complex. <b>DNase I Footprinting:</b> identifies the <b>exact nucleotide footprint</b> protected by the TF from cleavage. <b>ChIP / ChIP-seq:</b> crosslinks TF to chromatin in vivo and immunoprecipitates bound genomic loci.`),
  box('trap', 'Epigenetic Phenomena — Imprinting & X-Inactivation', r`<p><b>Genomic imprinting:</b> parent-of-origin monoallelic expression driven by differential CpG methylation (e.g. <i>IGF2/H19</i> locus; Prader–Willi vs Angelman). <b>X-inactivation (lyonization):</b> random silencing of one X chromosome in female mammals coated by the lncRNA <b><i>XIST</i></b>, forming a condensed Barr body.</p>`),
)}

${h3(9, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Meselson–Stahl Ratio (GATE XL 2025 NAT)', r`<p><i>E. coli</i> grown exclusively in $^{15}\text{NH}_4\text{Cl}$ is shifted to $^{14}\text{NH}_4\text{Cl}$. Find the molar ratio of hybrid DNA ($^{15}\text{N–}^{14}\text{N}$) to light DNA ($^{14}\text{N–}^{14}\text{N}$) after <b>4 generations</b>.</p><p><b>Solution:</b> Total dsDNA duplexes after $n=4$ generations $=2^4=16$. Original heavy strands remain conserved in exactly <b>2 hybrid duplexes</b>. Light duplexes $=16-2=14$. Ratio $=2/14=1/7$.</p>`, r`Answer: $\mathbf{0.14}$ (rounded to 2 d.p.)`),
  ex('Example 2 · Linking Number &amp; Superhelical Density', r`<p>A relaxed circular B-DNA plasmid has $4200\text{ bp}$ ($10.5\text{ bp/turn}$). DNA gyrase introduces $24$ negative supercoils ($Wr=-24$) with no net twist change. Calculate $Lk_0$, $Lk$, and $\sigma$.</p><p><b>Solution:</b> $Lk_0 = 4200 / 10.5 = 400$. After gyrase: $Lk = Tw + Wr = 400 + (-24) = 376$. Superhelical density: $\sigma = (Lk - Lk_0)/Lk_0 = -24/400$.</p>`, r`Answer: $Lk_0 = \mathbf{400},\ Lk = \mathbf{376},\ \sigma = \mathbf{-0.06}$`),
)}
${grid(2,
  ex('Example 3 · ORF Translation &amp; Mass (GATE XL 2024 NAT)', r`<p>Consider the mRNA: <code>5′-GCCGCC<b>AUG</b>GCGUCUGCUAGCUGGCUCGAUCGCGAGCGAUCGUACGUA<b>UAG</b>UAUGAA-3′</code>. Average residue mass $=110\text{ Da}$. Find theoretical polypeptide mass.</p><p><b>Solution:</b> Locate the first start codon <code>AUG</code> (pos. 7–9). Read in-frame triplets to the first stop codon <code>UAG</code> (pos. 49–51): <code>AUG GCG UCU GCU AGC UGG CUC GAU CGC GAG CGA UCG UAC GUA | UAG</code> $\implies 14$ sense codons (stop codon ignored). Mass $=14 \times 110\text{ Da}$.</p>`, r`Answer: $\mathbf{1540.0\text{ Da}}$`),
  ex('Example 4 · <i>lac</i> Operon Merodiploid Genotypes', r`<p>Predict $\beta$-galactosidase (<i>lacZ</i>) expression without and with lactose for the partial diploid: <b>$I^+\ O^c\ Z^-\ /\ I^-\ O^+\ Z^+$</b>.</p><p><b>Solution:</b> <i>O<sup>c</sup></i> is <b>cis-dominant</b> (only affects <i>Z<sup>−</sup></i> on the same DNA, which makes non-functional enzyme). <i>I<sup>+</sup></i> is <b>trans-dominant</b> and produces active repressor that diffuses to bind <i>O<sup>+</sup></i> on the second DNA, keeping <i>Z<sup>+</sup></i> OFF without lactose and ON with lactose.</p>`, r`Answer: <b>Inducible</b> (−Lac: OFF · +Lac: ON)`),
)}
${grid(2,
  ex('Example 5 · Wobble Pairing Minimum tRNAs', r`<p>How many minimum distinct tRNAs (using standard wobble including inosine I) are required to translate the <b>four leucine/valine-style codons</b> ending in U, C, A, and G (e.g. GUU, GUC, GUA, GUG)?</p><p><b>Solution:</b> Inosine (<b>I</b>) at the $5'$ anticodon wobble position pairs with <b>U, C, and A</b> (3 codons). A second tRNA with <b>C</b> (or U) at the $5'$ wobble position is needed to read <b>G</b>. Thus only $2$ tRNAs suffice instead of $4$.</p>`, r`Answer: Minimum $\mathbf{2}$ tRNAs (<b>I</b> reads U/C/A; <b>C</b> reads G)`),
  ex('Example 6 · <i>trp</i> Attenuation Mutant Prediction', r`<p>A deletion removes <b>region 1</b> (containing tandem Trp codons) or <b>region 2</b> of the <i>trpL</i> leader transcript in <i>E. coli</i>. What happens to <i>trpE–A</i> expression at <b>low Trp</b>?</p><p><b>Solution:</b> If <b>region 2</b> is deleted, the 2–3 antiterminator hairpin <b>cannot form</b>. Region 3 always pairs with region 4 to build the rho-independent terminator stem-loop + poly-U, causing constitutive attenuation.</p>`, r`Answer: <b>Constitutively attenuated (OFF)</b> even when Trp is low`),
)}

${h3(10, 'Last-Minute GATE XL Exam Checklist')}
${PTS('Quick-Fire Revision Points Before the Exam', [
  r`<b>Meselson–Stahl:</b> Gen $n \ge 1$ always has exactly <b>2 hybrid</b> duplexes and $2^n - 2$ light duplexes (ratio $=1/(2^{n-1}-1)$).`,
  r`<b>Linking Number:</b> Topo I changes $Lk$ by $\pm 1$ (no ATP, ssDNA cut); Topo II/Gyrase changes $Lk$ by $\pm 2$ (ATP, dsDNA cut).`,
  r`<b>Replication:</b> Pol I has $5'\to 3'$ exo (primer removal); Pol III &amp; $\delta/\varepsilon$ do main synthesis; telomerase is an RNA-dependent DNA Pol (TERT + TERC).`,
  r`<b>Repair:</b> Glycosylase = <b>BER</b>; UvrABC / XP = <b>NER</b>; MutSLH / GATC = <b>MMR</b>; HR = error-free (S/G2, Rad51); NHEJ = error-prone (G1, Ku70/80).`,
  r`<b>Transcription:</b> Pol I (rRNA, insensitive), Pol II (mRNA, <b>nM $\alpha$-amanitin</b>), Pol III (tRNA/5S, $\mu\text{M}$). 5′ cap = <b>$5'\text{–}5'$ triphosphate</b>.`,
  r`<b>Translation:</b> 23S/28S rRNA = peptidyl transferase ribozyme; cost = $4$ ~P/aa; EF-Tu delivers, EF-G translocates; diphtheria toxin hits <b>eEF2</b>.`,
  r`<b>Regulation:</b> <i>O<sup>c</sup></i> is <i>cis</i>-dominant; <i>I<sup>+</sup></i> is <i>trans</i>-dominant; <i>I<sup>s</sup></i> (super-repressor) is <i>trans</i>-dominant uninducible; <b>ppGpp</b> = stringent response; <b>2–3</b> = antiterminator, <b>3–4</b> = terminator.`,
  r`<b>Epigenetics &amp; RNAi:</b> HAT/H3K4me3 = ON; HDAC/H3K9me3/H3K27me3/CpG 5mC = OFF; Drosha → Dicer → AGO2-RISC; Cas9 requires <b>5′-NGG-3′ PAM</b>.`,
])}
{{CTA}}`
