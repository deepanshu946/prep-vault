// GATE XL Botany/Zoology Ch 02: Genetics (theme 'pine')
// Build and lint: node tools/notes/build_sheet.mjs bio/genetics --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-genetics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE XL Genetics revision sheet: Mendelian laws and probability, gene interactions and epistasis, linkage and three-point mapping, ordered tetrad analysis, sex-linked and extrachromosomal inheritance, chromosomal aberrations, mutations and reversion tests, Hardy–Weinberg population genetics, human pedigrees, and model organisms.',
  refs: ['GATE XL Botany (XL2) · Unit: Genetics', 'GATE XL Zoology (XL4) · Unit: Genetics'],
  scope: 'Mendelian · epistasis · linkage & 3-point · tetrad analysis · sex-linked · extrachromosomal · aberrations · mutations · Hardy–Weinberg · pedigrees · model organisms.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (40 PYQs · 2016–2026)'],
  ['PYQ Split', 'Mendelian 28% · Pop. Gen. 25% · Mut. 13% · Human 10% · Linkage/GI 15%'],
  ['Format', '63% NAT (25) · 32% MCQ (13) · 5% MSQ (2)'],
  ['Syllabus', 'GATE XL2 Botany / XL4 Zoology'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Genetics scales seamlessly from single-locus Mendelian segregation to multi-gene epistasis, meiotic recombination mapping, DNA mutations, and allele-frequency dynamics across populations.')}

${h3(1, 'Mendelian Genetics, Probability & Chi-Square Test')}
${C(r`<p><b>Mendel’s laws</b> govern transmission of discrete nuclear genes located on chromosomes. They form the baseline null hypothesis against which linkage, epistasis, lethality, and selection are detected in GATE XL numericals.</p>`)}
${DEF('Core Genetic Terminology', r`<b>Alleles</b> are alternative forms of a gene at the same locus. A <b>testcross</b> always crosses an unknown dominant phenotype ($A\_$) with a <b>homozygous recessive tester</b> ($aa$) so the progeny ratio directly mirrors the gamete ratio produced by the unknown parent. A <b>backcross</b> crosses $F_1$ with either parent.`)}
${bento(
  span(6, F('Law of Segregation (1st Law)', r`Mono $F_2$: Geno $\mathbf{1:2:1}$, Pheno $\mathbf{3:1}$`, r`Homologous alleles separate during anaphase I of meiosis`)),
  span(6, F('Independent Assortment (2nd Law)', r`Dihybrid $F_2$: $\mathbf{9:3:3:1}$ · Testcross: $\mathbf{1:1:1:1}$`, r`Requires genes on different chromosomes or $\ge 50\text{ cM}$ apart`)),
  span(4, F('Gamete Types ($n$ het. loci)', r`$\text{Gametes} = 2^n$`, r`Ignore homozygous loci`)),
  span(4, F('Selfing $F_2$ Genotypes', r`$\text{Genotypes} = 3^n$`, r`For $n=3$: $3^3=27$`)),
  span(4, F('Selfing $F_2$ Phenotypes', r`$\text{Phenotypes} = 2^n$`, r`Complete dominance only`)),
)}
${T('Standard Cross Ratios & Fork-Line Counting Shortcuts',
  ['Cross Type', 'Genotypic Ratio', 'Phenotypic Ratio', 'Key Note for GATE XL'],
  [
    [r`Monohybrid ($Aa \times Aa$)`, r`$1:2:1$`, r`$3:1$`, r`Among dominant ($A\_$), $P(AA)=\tfrac{1}{3},\ P(Aa)=\tfrac{2}{3}$`],
    [r`Monohybrid Testcross ($Aa \times aa$)`, r`$1:1$`, r`$1:1$`, r`Directly reveals linkage when extended to 2+ loci`],
    [r`Dihybrid ($AaBb \times AaBb$)`, r`$(1:2:1)^2$ (9 classes)`, r`$9:3:3:1$`, r`Multiply independent single-gene probabilities`],
    [r`Dihybrid Testcross ($AaBb \times aabb$)`, r`$1:1:1:1$`, r`$1:1:1:1$`, r`Each class $=25\%$ if unlinked`],
    [r`Trihybrid ($AaBbCc \times AaBbCc$)`, r`27 classes`, r`$27:9:9:9:3:3:3:1$`, r`Total $=64$ boxes; use fork-line, never draw 64-box Punnett`],
  ],
)}
${bento(
  span(7, F('Probability Rules & Binomial Expansion', r`<b>AND:</b> $P(A\cap B)=P(A)P(B)$ · <b>OR:</b> $P(A)+P(B)$<br><b>Binomial:</b> $P(X=k)=\binom{n}{k}p^k q^{n-k}$`, r`Used for sibship problems (e.g., 3 normal &amp; 2 affected)`)),
  span(5, F(r`Chi-Square ($\chi^2$) Goodness-of-Fit`, r`$\chi^2 = \sum \dfrac{(O_i - E_i)^2}{E_i},\quad \text{df}=k-1$`, r`$k$ = classes. Compare to $\alpha=0.05$ crit.`)),
)}
${MATRIX(r`Chi-Square ($\chi^2$) Critical Values at $\alpha = 0.05$ & Decision Rule`,
  ['Degrees of Freedom (df)', r`Critical $\chi^2_{0.05}$`, 'Typical Genetics Cross', 'Decision Rule'],
  [
    [r`$\text{df}=1$ ($2$ classes)`, r`$\mathbf{3.841}$`, r`3:1 monohybrid, 1:1 testcross`, r`If $\chi^2_{\text{calc}} \lt \chi^2_{\text{crit}}$: <b>Fail to reject $H_0$</b> (fits model)`],
    [r`$\text{df}=2$ ($3$ classes)`, r`$\mathbf{5.991}$`, r`1:2:1 incomplete dom., 9:6:1`, r`If $\chi^2_{\text{calc}} \ge \chi^2_{\text{crit}}$: <b>Reject $H_0$</b> (deviation significant)`],
    [r`$\text{df}=3$ ($4$ classes)`, r`$\mathbf{7.815}$`, r`9:3:3:1 dihybrid, 1:1:1:1 testcross`, r`Always use raw <b>counts</b> ($O_i, E_i$), never percentages!`],
  ],
)}
${box('trap', 'Trap — Conditional F₂ Probability', r`<p>If a question says <i>“one <b>tall</b> plant is selected from the $F_2$ population”</i>, the sample space shrinks from 4 parts to <b>3 parts</b> ($TT, Tt, Tt$). So $P(TT \mid \text{tall}) = \tfrac{1}{3}$ and $P(Tt \mid \text{tall}) = \tfrac{2}{3}$ — never $\tfrac{1}{4}$ or $\tfrac{1}{2}$!</p>`)}

${h3(2, 'Gene Interaction, Epistasis & Genetic Pathways')}
${C(r`<p>Deviations from 3:1 or 9:3:3:1 arise either from <b>allelic (intralocus) interactions</b> within a single gene or from <b>non-allelic (interlocus) interactions</b> where two or more genes act in the same biochemical or developmental pathway. All modified dihybrid $F_2$ ratios still sum to <b>16</b>.</p>`)}
${bento(
  span(4, F('Incomplete Dominance', r`Genotype &amp; Phenotype: $\mathbf{1:2:1}$`, r`Heterozygote intermediate (e.g., <i>Mirabilis jalapa</i> pink flowers)`)),
  span(4, F('Codominance', r`Both alleles expressed equally`, r`ABO blood group $I^A I^B$ (AB), MN blood group, HbA/HbS`)),
  span(4, F('Recessive Lethal Allele', r`Living $F_2$ ratio: $\mathbf{2:1}$`, r`Mouse yellow coat ($A^Y A^Y$ lethal); Manx cat tailless`)),
  span(6, F('Multiple Alleles ($n$ alleles)', r`$\text{Genotypes} = \dfrac{n(n+1)}{2}$`, r`ABO ($n=3$): 6 genotypes, 4 phenotypes; rabbit coat $C > c^{ch} > c^h > c$`)),
  span(6, F('Penetrance, Expressivity & Pleiotropy', r`<b>Penetrance:</b> % with genotype showing trait`, r`<b>Expressivity:</b> severity of trait. <b>Pleiotropy:</b> 1 gene $\to$ multiple traits (e.g., PKU, sickle cell).`)),
)}
${MAP('Modified Dihybrid Ratios (Epistasis Models)', G.epistasisRatios, 'Every non-allelic interaction collapses specific cells of the 16-square dihybrid Punnett square (9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb).')}
${T('Complete Summary of Epistatic & Non-Allelic Ratios (Dihybrid $F_2$)',
  ['Interaction Type', 'F₂ Ratio', 'Collapsed Classes', 'Classic Textbook Example'],
  [
    [r`<b>Complementary</b> (Dup. recessive)`, r`$\mathbf{9:7}$`, r`$A\_B\_$ vs $(A\_bb + aaB\_ + aabb)$`, r`Sweet pea (<i>Lathyrus</i>) purple vs white flower`],
    [r`<b>Recessive epistasis</b>`, r`$\mathbf{9:3:4}$`, r`$A\_B\_$ : $A\_bb$ : $(aaB\_ + aabb)$`, r`Labrador coat color ($ee$ masks $B/b \to$ yellow)`],
    [r`<b>Dominant epistasis</b>`, r`$\mathbf{12:3:1}$`, r`$(A\_B\_ + A\_bb)$ : $aaB\_$ : $aabb$`, r`Summer squash fruit color ($W\_$ gives white)`],
    [r`<b>Dominant suppression</b>`, r`$\mathbf{13:3}$`, r`$(A\_B\_ + A\_bb + aabb)$ : $aaB\_$`, r`Chicken plumage ($I\_$ inhibits pigment $C\_$)`],
    [r`<b>Duplicate dominant</b>`, r`$\mathbf{15:1}$`, r`$(A\_B\_ + A\_bb + aaB\_)$ : $aabb$`, r`Shepherd’s purse (<i>Capsella</i>) seed capsule shape`],
    [r`<b>Duplicate w/ cumulative effect</b>`, r`$\mathbf{9:6:1}$`, r`$A\_B\_$ : $(A\_bb + aaB\_)$ : $aabb$`, r`Squash fruit shape (disc : sphere : long)`],
  ],
)}
${grid(2,
  STEPS('Complementation Test (Cis–Trans Test)', [
    r`Cross two <b>recessive</b> mutants showing the same phenotype ($m_1 \times m_2$).`,
    r`<b>Wild-type $F_1$ (complementation):</b> mutations are in <b>different genes</b> (different complementation groups).`,
    r`<b>Mutant $F_1$ (no complementation):</b> mutations are <b>alleles of the same gene</b>.`,
    r`<i>Limit:</i> Only valid for recessive loss-of-function mutations, not dominant ones!`,
  ]),
  box('key', 'Key Idea — Genetic Pathway Epistasis (GOF / LOF)', r`<p>To order genes $X$ and $Y$ in a signaling pathway from double-mutant phenotypes: <b>the epistatic gene acts DOWNSTREAM</b> (later in the pathway).<br>• If <b>GOF($X$)</b> and <b>LOF($Y$)</b> both cause the same phenotype (e.g., rootless), and the double mutant <b>GOF($X$); LOF($Y$)</b> shows that phenotype, the pathway is typically linear with $X$ negatively regulating $Y$ ($X \dashv Y \to \text{root}$) — a frequent GATE XL conceptual MCQ!</p>`),
)}

${h3(3, 'Linkage, Recombination & Three-Point Mapping')}
${C(r`<p>Genes located on the same chromosome are physically <b>linked</b> and tend to co-inherit unless separated by crossing over during prophase I (pachytene) of meiosis. Recombination frequency ($RF$) never exceeds <b>50%</b> because even on infinitely distant loci, at most half of the gametes are recombinant.</p>`)}
${bento(
  span(6, F('Coupling (Cis) vs Repulsion (Trans)', r`<b>Cis:</b> $AB/ab$ &nbsp;|&nbsp; <b>Trans:</b> $Ab/aB$`, r`Always check parental phase before classifying progeny as parental vs recombinant!`)),
  span(6, F('Recombination Frequency & Map Unit (cM)', r`$RF = \dfrac{\text{Recombinants}}{\text{Total progeny}} \times 100\% \equiv \text{cM}$`, r`1% recombination = 1 centiMorgan (cM) = 1 map unit (mu). Max observable $RF = 50\%$.`)),
  span(6, F('Complete Linkage (e.g., male <i>Drosophila</i>)', r`No crossing over $\implies 100\%$ parental gametes`, r`Testcross of $AaBb$ ($Ab/aB$) $\times aabb$ gives only $Ab$ (50%) and $aB$ (50%).`)),
  span(6, F('Mapping Functions (Multiple-CO Correction)', r`<b>Haldane:</b> $RF = \tfrac{1}{2}(1 - e^{-2d})$<br><b>Kosambi:</b> $RF = \tfrac{1}{2}\tanh(2d)$`, r`Haldane assumes zero interference ($I=0$); Kosambi accounts for positive interference ($I \gt 0$).`)),
)}
${MAP('Three-Point Testcross Architecture & Interference', G.threePointCross, 'Comparing the two most frequent (parental) and two least frequent (DCO) classes immediately identifies the middle gene because only the middle allele flips in a double crossover.')}
${grid(2,
  STEPS('5-Step Algorithm for Any 3-Point Mapping Problem', [
    r`Sum total progeny $N$ and group the 8 phenotypic classes into <b>4 complementary pairs</b>.`,
    r`Identify <b>Parental (P)</b> pair = largest counts; <b>Double Crossover (DCO)</b> pair = smallest counts.`,
    r`Determine <b>gene order</b>: compare P vs DCO; the single locus that swaps relative to the other two is in the <b>middle</b>.`,
    r`Calculate map distances by adding DCO to each SCO pair: $d_1 = \frac{\text{SCO}_1+\text{DCO}}{N}\times 100$, $d_2 = \frac{\text{SCO}_2+\text{DCO}}{N}\times 100$.`,
    r`Compute $\text{Exp DCO} = (d_1/100)(d_2/100)N$, then $\text{CoC} = \frac{\text{Obs DCO}}{\text{Exp DCO}}$ and $\mathbf{I = 1 - \text{CoC}}$.`,
  ]),
  box('trap', 'Trap — Forgetting DCO in Map Distances', r`<p>A double crossover exchanges alleles in <b>both</b> regions I and II simultaneously. Every DCO individual must be added to <b>both</b> $d_1$ and $d_2$. Also interpret interference cleanly: $I=0$ (no interference), $0 \lt I \lt 1$ (positive interference, typical), $I=1$ (complete interference — zero DCO observed), $I \lt 0$ (negative interference, excess DCO).</p>`),
)}

${h3(4, 'Fungal Tetrad Analysis (Ordered & Unordered)')}
${C(r`<p>In haploid ascomycete fungi such as <i>Neurospora crassa</i>, all four products of a single meiosis stay together inside an ascus (followed by one mitotic division to form 8 ordered ascospores in <i>Neurospora</i>). This lets geneticists detect individual crossover events and map genes directly to their <b>centromere</b>.</p>`)}
${MAP('Ordered Neurospora Ascospore Patterns & Formulas', G.tetradAnalysis, 'First-division (MI) segregation produces 4:4 patterns (no crossover between gene and centromere). Second-division (MII) segregation produces 2:2:2:2 or 2:4:2 patterns (crossover occurred between gene and centromere).')}
${MATRIX('Comparing Ordered vs Unordered Tetrad Analysis',
  ['Feature / Calculation', 'Formula / Pattern', 'Interpretation'],
  [
    [r`<b>Gene–centromere distance</b> (ordered only)`, r`$d(\text{gene–cen}) = \dfrac{1}{2} \times \dfrac{\text{MII octads}}{\text{Total octads}} \times 100\text{ cM}$`, r`Factor $\tfrac{1}{2}$ because each crossover affects only 2 of the 4 chromatids`],
    [r`<b>Linkage test</b> (ordered &amp; unordered)`, r`Compare $\text{PD}$ vs $\text{NPD}$`, r`If $\text{PD} \approx \text{NPD}$: unlinked (independent assortment). If $\text{PD} \gg \text{NPD}$: <b>linked</b>!`],
    [r`<b>Two-gene map distance</b>`, r`$d(A\text{–}B) = \dfrac{\text{NPD} + \tfrac{1}{2}T}{\text{Total}} \times 100\text{ cM}$`, r`Exact when NPD is small; Perkins formula adds $3\times\text{NPD}$ for distant linked loci`],
  ],
)}

${h3(5, 'Sex-Linked Inheritance & Dosage Compensation')}
${C(r`<p>Sex chromosomes carry sex-determining loci and unrelated somatic genes whose inheritance depends on the sex of the parent and offspring. Because heterogametic sexes carry only one copy of the major sex chromosome, organisms evolve <b>dosage compensation</b> to equalize gene expression between males and females.</p>`)}
${T('Major Sex-Determination Systems in Eukaryotes',
  ['System', 'Homogametic', 'Heterogametic', 'Representative Organisms'],
  [
    [r`<b>XX–XY</b>`, r`Female (XX)`, r`Male (XY)`, r`Humans, mammals, <i>Drosophila</i> (ratio-based!)`],
    [r`<b>ZZ–ZW</b>`, r`Male (ZZ)`, r`Female (ZW)`, r`Birds, butterflies, moths, some reptiles &amp; fish`],
    [r`<b>XX–XO</b>`, r`Female (XX)`, r`Male (XO, 1 chr less)`, r`Grasshoppers, crickets, <i>C. elegans</i> (XX hermaph.)`],
    [r`<b>Haplodiploidy</b>`, r`Female (2n, fertilized)`, r`Male (n, unfertilized)`, r`Honeybees, ants, wasps (arrhenotoky)`],
  ],
)}
${bento(
  span(6, F('Drosophila Genic Balance ($X/A$ Ratio)', r`$X/A = 1.0$: Female &nbsp;|&nbsp; $0.5$: Male<br>$\gt 1.0$: Metafemale &nbsp;|&nbsp; $0.5\text{–}1.0$: Intersex`, r`Unlike humans (where <i>SRY</i> on Y dictates maleness), Y in <i>Drosophila</i> is only needed for male fertility (XO = sterile male)!`)),
  span(6, F('Barr Body Count (Lyon Hypothesis)', r`$\text{Barr bodies} = N_X - 1$`, r`Random inactivation of one X early in female mammalian embryogenesis via <i>Xist</i> lncRNA. Turner (XO): 0; Klinefelter (XXY): 1; XXX: 2.`)),
)}
${MATRIX('Three Distinct Dosage Compensation Strategies',
  ['Organism', 'Mechanism', 'Key Molecular Players', 'Phenotypic Example'],
  [
    [r`<b>Mammals</b> (XX vs XY)`, r`Random inactivation of 1 X in female somatic cells`, r`<i>Xist</i> coating, H3K27me3, DNA methylation`, r`Calico / tortoiseshell cat mosaicism`],
    [r`<b><i>Drosophila</i></b> (XX vs XY)`, r`<b>2× hypertranscription</b> of the single male X`, r`MSL complex + roX1/roX2 lncRNAs + H4K16ac`, r`Male X equals output of two female Xs`],
    [r`<b><i>C. elegans</i></b> (XX vs XO)`, r`<b>½× repression</b> of BOTH hermaphrodite Xs`, r`DCC (Dosage Compensation Complex, condensin-like)`, r`Each XX X produces 0.5× output`],
  ],
)}
${grid(2,
  box('key', 'Sex-Influenced vs Sex-Limited vs Sex-Linked', r`<p>• <b>Sex-linked:</b> Gene sits on X or Y (e.g., hemophilia, color blindness).<br>• <b>Sex-influenced:</b> Autosomal gene; dominance reverses by sex (e.g., pattern baldness: dominant in males, recessive in females).<br>• <b>Sex-limited:</b> Autosomal gene; expressed in <b>only one sex</b> (e.g., milk production, beard growth, cock-feathering).</p>`),
  box('key', 'Maternal Effect (Not Extrachromosomal!)', r`<p>Offspring phenotype is determined solely by the <b>mother’s nuclear genotype</b> (via mRNA/proteins deposited in the oocyte), NOT the offspring’s own genotype. Classic example: <i>Lymnaea peregra</i> (pond snail) shell coiling — dextral ($D$) dominant over sinistral ($d$).</p>`),
)}

${h3(6, 'Extrachromosomal (Non-Mendelian) Inheritance')}
${C(r`<p>Mitochondria and chloroplasts retain circular, prokaryotic-like double-stranded genomes (<b>mtDNA</b>, <b>cpDNA</b>) replicated independently of mitosis. Organellar traits violate Mendel’s ratios and yield <b>non-identical reciprocal crosses</b>.</p>`)}
${T('Hallmarks of Extrachromosomal (Cytoplasmic) Inheritance',
  ['Feature', 'Nuclear (Mendelian)', 'Mitochondrial / Chloroplast'],
  [
    [r`<b>Reciprocal cross result</b>`, r`Identical $F_1$ and $F_2$ ratios`, r`<b>Different</b>; progeny follow female (egg) parent`],
    [r`<b>Segregation in $F_2$</b>`, r`Predictable 3:1 / 9:3:3:1`, r`No Mendelian segregation (cytoplasmic sorting)`],
    [r`<b>Heteroplasmy</b>`, r`N/A (diploid 2 alleles)`, r`Mix of mutant &amp; wild-type mtDNA inside same cell`],
    [r`<b>Threshold effect</b>`, r`Fixed dominance relationship`, r`Disease appears only when mutant mtDNA % exceeds tissue threshold`],
  ],
)}
${bento(
  span(4, F('<i>Mirabilis jalapa</i>', r`Egg branch $\to$ progeny<br>(green / white / varieg.)`, r`Carl Correns (1909) — cpDNA sorting`)),
  span(4, F('Yeast <i>petite</i> Mutants', r`Nuclear vs neutral /<br>suppressive (mtDNA)`, r`Small colonies; defective OxPhos`)),
  span(4, F('CMS (Maize / Rice)', r`Maternal mtDNA blocks<br>viable pollen formation`, r`Hybrid seeds w/ nuclear restorer <i>Rf</i>`)),
)}
${box('trap', 'Trap — Genomic Imprinting & Uniparental Disomy', r`<p><b>Genomic imprinting</b> silences either the maternal or paternal allele via DNA methylation in the germline (monoallelic expression): e.g., <b>Prader–Willi</b> (loss of paternal 15q11–q13) vs <b>Angelman</b> (loss of maternal 15q11–q13). <b>Uniparental disomy (UPD)</b> occurs when both homologs come from one parent.</p>`)}

${h3(7, 'Chromosomal Aberrations & Cytogenetics')}
${C(r`<p>Changes in chromosome <b>structure</b> (rearrangements) or <b>number</b> (euploidy/aneuploidy) drive altered gene dosage, meiotic pairing loops, semisterility, and major genetic syndromes.</p>`)}
${MAP('Structural Chromosomal Rearrangements & Meiotic Pairing', G.chromosomalAberrations, 'Deletions unmask recessive alleles (pseudodominance); inversions suppress recovery of recombinants; reciprocal translocations pair as a cross-shaped quadrivalent and produce ~50% unbalanced gametes.')}
${T('Numerical Chromosomal Aberrations (Ploidy Changes; Base Set $= x$, Diploid $= 2n$)',
  ['Category', 'Term', 'Formula', 'Example / Genetic Consequence'],
  [
    [r`<b>Euploidy</b>`, r`Monoploid / Haploid`, r`$n$`, r`Male honeybees, gametophytes; sterile if forced in diploids`],
    [r`<b>Euploidy</b>`, r`Autopolyploidy`, r`$3n, 4n$`, r`Seedless watermelon ($3n$, odd ploidy $\to$ sterile); potato ($4n$)`],
    [r`<b>Euploidy</b>`, r`Allopolyploidy`, r`$2n_A + 2n_B$`, r`Bread wheat (<i>Triticum aestivum</i>, $6x=42$); <i>Raphanobrassica</i>`],
    [r`<b>Aneuploidy</b>`, r`Nullisomy`, r`$2n - 2$`, r`Missing BOTH homologs of one chromosome pair (lethal in humans)`],
    [r`<b>Aneuploidy</b>`, r`Monosomy`, r`$2n - 1$`, r`<b>Turner syndrome</b> (45, X) — only viable human monosomy`],
    [r`<b>Aneuploidy</b>`, r`Trisomy`, r`$2n + 1$`, r`<b>Down</b> (+21), <b>Edwards</b> (+18), <b>Patau</b> (+13), <b>Klinefelter</b> (XXY)`],
    [r`<b>Aneuploidy</b>`, r`<b>Double trisomy</b>`, r`$2n + 1 + 1$`, r`Two different chromosomes each have an extra copy (PYQ: $n=10 \to 22$)`],
    [r`<b>Aneuploidy</b>`, r`Tetrasomy`, r`$2n + 2$`, r`One single chromosome present in 4 copies (same total as double trisomy!)`],
  ],
)}
${box('trap', 'Trap — Double Trisomy vs Tetrasomy', r`<p>Both have the total chromosome count $2n + 2$, but <b>double trisomy</b> is $(2n+1+1)$ (two distinct chromosomes trisomic) whereas <b>tetrasomy</b> is $(2n+2)$ (one chromosome in 4 copies). If an egg cell has $n=10$ chromosomes, then $2n=20$ and a double trisomic somatic cell has $20+1+1 = \mathbf{22}$ chromosomes.</p>`)}

<!--pb-->
${h3(8, 'Mutations, Mutagens & Reversion Tests')}
${C(r`<p>Mutations are heritable changes in DNA sequence — the ultimate source of genetic variation. GATE XL regularly tests <b>mutagen mechanisms</b> (especially nitrous acid $\text{HNO}_2$ deamination!), coding consequences, and the <b>Ames test</b>.</p>`)}
${MAP('Base Substitutions & Coding Effects', G.mutationTypes, 'Transitions (Pu↔Pu or Py↔Py: 4 possible) outnumber transversions (Pu↔Py: 8 possible) in real genomes despite fewer possible paths because chemical tautomerism and deamination preserve ring geometry.')}
${T('High-Yield Chemical & Physical Mutagens (Action & Mutation Signature)',
  ['Mutagen', 'Class / Mechanism', 'Specific Base Change', 'Signature Outcome'],
  [
    [r`<b>5-Bromouracil (5-BU)</b>`, r`Base analog (keto→enol shift)`, r`$A:T \leftrightarrow G:C$`, r`Transitions (both directions)`],
    [r`<b>2-Aminopurine (2-AP)</b>`, r`Base analog of adenine`, r`$A:T \leftrightarrow G:C$`, r`Transitions (pairs w/ C in rare form)`],
    [r`<b>Nitrous acid ($\text{HNO}_2$)</b>`, r`<b>Oxidative deamination</b>`, r`C→U ($G:C\to A:T$); A→HX ($A:T\to G:C$)`, r`Transitions; 5-mC→T hotspot`],
    [r`<b>Hydroxylamine ($\text{NH}_2\text{OH}$)</b>`, r`Hydroxylating agent`, r`<b>Only</b> $G:C \to A:T$`, r`One-way transition (not revertible by itself)`],
    [r`<b>EMS / MMS</b>`, r`Alkylating agents ($O^6$-ethylG)`, r`Mainly $G:C \to A:T$`, r`Also induces small transitions/transversions`],
    [r`<b>Acridine orange / EtBr</b>`, r`Intercalating dyes`, r`$\pm 1$ or $\pm 2$ bp indel`, r`<b>Frameshift</b> mutations (revertible by indels)`],
    [r`<b>UV light (260 nm)</b>`, r`Non-ionizing radiation`, r`Pyrimidine (T–T) dimers`, r`Bulky distortion; repaired by NER/photolyase`],
    [r`<b>X-rays / $\gamma$-rays</b>`, r`Ionizing radiation`, r`DSBs &amp; free-radical breaks`, r`Chromosomal rearrangements / deletions`],
  ],
)}
${grid(2,
  STEPS('Ames Test (Mutagenicity & Carcinogenicity Screen)', [
    r`Use histidine-auxotrophic <i>Salmonella typhimurium</i> (<b>his⁻</b>) tester strains (base-subst. or frameshift).`,
    r`Add suspected chemical <b>± rat liver S9 extract</b> (activates <i>pro-mutagens</i> to active mutagens).`,
    r`Plate on <b>histidine-free</b> minimal medium; count <b>his⁺ revertant</b> colonies.`,
    r`Revertant count $\gg$ spontaneous control $\implies$ chemical is a <b>mutagen</b> (~80–90% correlate with carcinogens).`,
  ]),
  box('key', 'Luria–Delbrück & Suppressor Mutations', r`<p>• <b>Fluctuation test (1943):</b> Proved bacterial mutations are <b>spontaneous &amp; random</b> (high variance $\gg$ mean across parallel cultures), not directed by selection.<br>• <b>Suppressor mutation:</b> Second mutation restoring phenotype — <b>intragenic</b> (same gene, e.g., compensatory frameshift) or <b>intergenic</b> (different gene, e.g., mutant tRNA anticodon reading UAG stop codon).</p>`),
)}

${h3(9, 'Population Genetics, Hardy–Weinberg & Evolution')}
${C(r`<p>Population genetics tracks <b>allele frequencies</b> ($p, q$) and <b>genotype frequencies</b> in gene pools across generations. It is the <b>#2 highest-yield topic in GATE XL Genetics</b> (10 PYQs), heavily tested through NAT calculations.</p>`)}
${SPLIT(G.hardyWeinbergPlot, [
  F('Allele Frequencies (Always Valid!)', r`$p = f(A) = \dfrac{2N_{AA} + N_{Aa}}{2N} = f(AA) + \tfrac{1}{2}f(Aa)$<br>$q = 1 - p = f(aa) + \tfrac{1}{2}f(Aa)$`, r`Never take $\sqrt{f(aa)}$ unless population is explicitly in HWE!`),
  F('Hardy–Weinberg Equilibrium (HWE)', r`$p + q = 1, \qquad p^2 + 2pq + q^2 = 1$`, r`Reached in <b>one generation</b> of random mating (for autosomal loci)`),
  F('X-Linked &amp; Multiple-Allele (ABO) HWE', r`Males: $p$ ($X^A Y$), $q$ ($X^a Y$) &nbsp;|&nbsp; Females: $p^2, 2pq, q^2$<br>ABO: $(p+q+r)^2 = p^2+q^2+r^2+2pq+2pr+2qr = 1$`, r`For rare X-linked trait ($q=0.01$): males $1\%$, females $0.01\%$!`),
].join(''), 62)}
${bento(
  span(12, F('The 5 Strict Assumptions of Hardy–Weinberg Equilibrium', r`<b>1.</b> No mutation · <b>2.</b> No natural selection · <b>3.</b> No migration (gene flow)<br><b>4.</b> Infinitely large population (no genetic drift) · <b>5.</b> Random mating`, r`Violation of ANY one shifts allele or genotype frequencies away from $p^2 : 2pq : q^2$. Note: non-random mating (inbreeding) changes <b>genotype</b> frequencies (↑ homozygotes) WITHOUT changing allele frequencies $p,q$!`)),
)}
${T('Evolutionary Forces Altering Population Genetic Structure',
  ['Force', 'Key Formula / Metric', 'Effect on Diversity', 'Classic Example / Note'],
  [
    [r`<b>Natural Selection</b>`, r`$w = 1 - s$ (fitness, selection coeff.)`, r`Directional/stabilizing $\downarrow$; balancing keeps polymorphism`, r`<b>Heterozygote advantage:</b> HbA/HbS in malaria regions`],
    [r`<b>Mutation–Selection Bal.</b>`, r`Recessive: $\hat{q} = \sqrt{\mu / s}$ &nbsp;|&nbsp; Dom.: $\hat{p} = \mu / s$`, r`Maintains low deleterious allele freq.`, r`Exact equilibrium for lethal recessive ($s=1$): $\hat{q}=\sqrt{\mu}$`],
    [r`<b>Genetic Drift</b>`, r`$P(\text{fixation}) = p_0$; $\Delta \text{He} = -1/(2N_e)$`, r`Reduces variation; strongest in <b>small $N$</b>`, r`<b>Bottleneck effect</b> (disaster) &amp; <b>founder effect</b> (island)`],
    [r`<b>Gene Flow (Migration)</b>`, r`$\Delta p = m(p_m - p_0)$`, r`Homogenizes populations; increases local diversity`, r`$m$ = fraction of migrants per generation`],
    [r`<b>Inbreeding</b>`, r`$f(AA)=p^2+pqF$<br>$f(Aa)=2pq(1-F)$`, r`Increases homozygosity; $p, q$ unchanged`, r`$F$ = inbreeding coeff. ($F_{ST} = (H_T-H_S)/H_T$)`],
  ],
)}
${box('trap', 'Trap — Testing a Real Population for HWE', r`<p>To test if observed genotype counts ($N_{AA}, N_{Aa}, N_{aa}$) satisfy HWE, <b>FIRST estimate $p$ and $q$ from the observed counts</b>, compute expected $(Np^2, 2Npq, Nq^2)$, and run $\chi^2$ with <b>$\text{df} = (\text{genotypes}) - (\text{alleles}) = 3 - 2 = \mathbf{1}$</b> (NOT df = 2! Estimating $p$ from data consumes an extra degree of freedom).</p>`)}

${h3(10, 'Human Genetics, Pedigrees & Disorders')}
${C(r`<p>Pedigree analysis infers the mode of inheritance from family trees where controlled crosses are impossible. Always test hypotheses by <b>elimination</b> first, then compute carrier or recurrence probabilities.</p>`)}
${MAP('Canonical Human Pedigree Modes & Elimination Rules', G.pedigreePatterns, 'Check three fast eliminators: (1) Two unaffected parents having an affected child rules out dominant; (2) Any father-to-son transmission rules out X-linked; (3) Affected father with healthy children rules out mitochondrial.')}
${T('High-Yield Human Genetic Disorders & Trinucleotide Repeat Expansions (MSQ Favorite)',
  ['Category', 'Disorder', 'Mode / Cause', 'Key Molecular Detail'],
  [
    [r`<b>Autosomal Rec.</b>`, r`Cystic fibrosis (CF)`, r`AR (chr 7, <i>CFTR</i>)`, r`$\Delta$F508 deletion; defective $\text{Cl}^-$ channel`],
    [r`<b>Autosomal Rec.</b>`, r`Sickle cell anemia`, r`AR (chr 11, <i>HBB</i>)`, r`Missense Glu6Val ($\text{GAG}\to\text{GTG}$)`],
    [r`<b>Autosomal Rec.</b>`, r`PKU / Tay–Sachs`, r`AR (metabolic)`, r`PKU: <i>PAH</i> defect; Tay–Sachs: <i>HEXA</i> defect`],
    [r`<b>Autosomal Dom.</b>`, r`Achondroplasia / Marfan`, r`AD (<i>FGFR3</i> / <i>FBN1</i>)`, r`High penetrance; Marfan = fibrillin-1 defect`],
    [r`<b>X-Linked Rec.</b>`, r`Hemophilia A / DMD`, r`XLR (Factor VIII / dystrophin)`, r`Carrier mom $\to$ 50% of sons affected`],
    [r`<b>Trinucleotide</b>`, r`<b>Huntington disease</b>`, r`AD · <b>CAG</b> repeat (<i>HTT</i>)`, r`Polyglutamine tract; shows <b>anticipation</b>`],
    [r`<b>Trinucleotide</b>`, r`<b>Fragile X syndrome</b>`, r`XLD · <b>CGG</b> repeat (<i>FMR1</i>)`, r`5′ UTR hypermethylation silences gene`],
    [r`<b>Trinucleotide</b>`, r`<b>Myotonic dystrophy / Friedreich</b>`, r`AD · <b>CTG</b> / AR · <b>GAA</b>`, r`DM1 (3′ UTR); Friedreich ataxia (intron 1)`],
    [r`<b>Chromosomal</b>`, r`Cri-du-chat / Philadelphia`, r`5p− del. / t(9;22) transloc.`, r`Philadelphia creates oncogenic <i>BCR–ABL</i> fusion`],
  ],
)}

<!--pb-->
${h3(11, 'Model Organisms in Genetics')}
${C(r`<p>Model organisms share conserved genetic pathways with humans while offering short generation times, large progeny counts, compact genomes, and tractable tools for mutagenesis and mapping.</p>`)}
${T('Comparative Guide to Classic Genetic Model Organisms',
  ['Organism', 'Taxon / Ploidy', 'Key Genetic Advantages &amp; Features', 'Landmark Discoveries / Tools'],
  [
    [r`<b><i>E. coli</i></b>`, r`Bacterium (haploid)`, r`20 min doubling; ~4.6 Mb genome; simple media`, r`Lac operon, conjugation, Luria–Delbrück, CRISPR`],
    [r`<b><i>S. cerevisiae</i></b>`, r`Yeast (n / 2n)`, r`90 min doubling; ~12 Mb; homologous recomb.`, r`Cell cycle (<i>cdc</i>), unordered tetrads, yeast 2-hybrid`],
    [r`<b><i>Neurospora crassa</i></b>`, r`Bread mold (n)`, r`<b>Ordered octads</b> (8 ascospores in a row)`, r`One gene–one enzyme (Beadle &amp; Tatum), cen. mapping`],
    [r`<b><i>Arabidopsis thaliana</i></b>`, r`Angiosperm (2n=10)`, r`6–8 wk life cycle; ~135 Mb; self-fertile`, r`Floral ABC model, T-DNA insertion mutagenesis`],
    [r`<b><i>Drosophila melanogaster</i></b>`, r`Fruit fly (2n=8)`, r`10–14 d; polytene chr.; <b>no male CO</b>`, r`Linkage maps, balancer chr., Hox genes, <i>P</i>-elements`],
    [r`<b><i>C. elegans</i></b>`, r`Nematode (2n=12)`, r`3 d; invariant 959 somatic cells; transparent`, r`Apoptosis (<i>ced</i>), RNAi, GFP tagging, lineage map`],
    [r`<b><i>Mus musculus</i></b>`, r`Mammal (2n=40)`, r`~9 wk; ~85% gene homology w/ humans`, r`ES-cell knockouts, transgenic models of disease`],
    [r`<b><i>Zea mays</i></b>`, r`Maize (2n=20)`, r`Large kernels = visible gametes; high yield`, r`Transposons (<i>Ac/Ds</i>, McClintock), CMS`],
    [r`<b><i>Pisum sativum</i></b>`, r`Garden pea (2n=14)`, r`True-breeding lines; 7 discrete traits`, r`Mendel’s laws of segregation &amp; assortment`],
  ],
)}

${h3(12, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · 3-Point Testcross & Interference (NAT)', r`<p>A trihybrid testcross (<i>AaBbCc × aabbcc</i>) produces $N=1000$ progeny:<br>ABC 340, abc 350 · Abc 85, aBC 90 · ABc 60, abC 55 · AbC 9, aBc 11.<br>Find gene order, map distances $d_1, d_2$, CoC, and interference $I$.</p><p><b>Solution:</b><br>1. P (largest): ABC/abc (690). DCO (smallest): AbC/aBc (20).<br>2. Compare P vs DCO: allele <b>B/b</b> is swapped $\implies$ order is <b>A–B–C</b>.<br>3. $d(A\text{–}B) = (85+90+20)/1000 \times 100 = 19.5\text{ cM}$.<br>4. $d(B\text{–}C) = (60+55+20)/1000 \times 100 = 13.5\text{ cM}$.<br>5. Exp DCO $= 0.195 \times 0.135 \times 1000 = 26.325$.<br>6. $\text{CoC} = 20 / 26.325 = 0.76$; &nbsp; $I = 1 - 0.76 = 0.24$.</p>`, r`Order: <b>A–B–C</b> · 19.5 cM · 13.5 cM · CoC = <b>0.76</b> · $I$ = <b>0.24</b>`),
  ex('Example 2 · Hardy–Weinberg Allele & Carrier Freq. (2025 NAT)', r`<p>In a diploid population in Hardy–Weinberg equilibrium, the frequency of homozygous recessive genotype <i>aa</i> is 1 in 10,000. Find the frequency of allele <i>A</i> and the carrier (<i>Aa</i>) frequency.</p><p><b>Solution:</b><br>1. Given $q^2 = 1/10000 = 0.0001$.<br>2. Take square root: $q = \sqrt{0.0001} = 0.01$.<br>3. Since $p + q = 1$: $p = 1 - 0.01 = 0.99$.<br>4. Carrier frequency: $2pq = 2(0.99)(0.01) = 0.0198$ ($1.98\%$).</p>`, r`Answer: $p = \mathbf{0.99}$ · Carrier $2pq = \mathbf{0.0198}$`),
)}
${grid(2,
  ex('Example 3 · Chi-Square Dihybrid Test (9:3:3:1)', r`<p>A dihybrid $F_2$ ($N=320$) yields: 192 Y_R_, 54 Y_rr, 58 yyR_, 16 yyrr. Test goodness of fit to 9:3:3:1 at $\alpha = 0.05$ ($\chi^2_{0.05,\text{df}=3} = 7.815$).</p><p><b>Solution:</b><br>1. Expected counts: $180, 60, 60, 20$ (each $= 320 \times k/16$).<br>2. $\chi^2 = \frac{12^2}{180} + \frac{(-6)^2}{60} + \frac{(-2)^2}{60} + \frac{(-4)^2}{20}$<br>$= 0.80 + 0.60 + 0.067 + 0.80 = 2.267$.<br>3. Since $2.27 \lt 7.815$ ($\text{df}=4-1=3$), <b>fail to reject $H_0$</b>.</p>`, r`Answer: $\chi^2 = \mathbf{2.27}$ (fits 9:3:3:1)`),
  ex('Example 4 · Pedigree Binomial Sibship (2025 NAT)', r`<p>Two heterozygous carrier parents (<i>Aa × Aa</i>) for cystic fibrosis (AR) have 5 children. Find the probability that <b>exactly 3 children are phenotypically normal</b>.</p><p><b>Solution:</b><br>1. Single-child probabilities: $P(\text{normal}) = \tfrac{3}{4} = 0.75$, $P(\text{affected}) = \tfrac{1}{4} = 0.25$.<br>2. Binomial formula ($n=5, k=3$):<br>$P(X=3) = \binom{5}{3}(0.75)^3(0.25)^2 = 10 \times \frac{27}{64} \times \frac{1}{16} = \frac{270}{1024} = 0.2637$.</p>`, r`Answer: $\mathbf{0.26}$ (0.2637 exact)`),
)}
${grid(2,
  ex('Example 5 · Ordered Tetrad Analysis (Neurospora)', r`<p>In a <i>Neurospora</i> cross (<i>ab × ++</i>), 200 ordered octads yield: <b>PD = 136, NPD = 4, T = 60</b>. Separately, locus <i>a</i> shows <b>36 MII</b> (2:2:2:2 / 2:4:2) octads. Are <i>a</i> and <i>b</i> linked? Find $d(a\text{–}b)$ and $d(a\text{–cen})$.</p><p><b>Solution:</b><br>1. Linkage: PD (136) $\gg$ NPD (4) $\implies$ <b>linked</b>.<br>2. $d(a\text{–}b) = \frac{\text{NPD}+\frac{1}{2}T}{\text{Total}}\times 100 = \frac{4+30}{200}\times 100 = 17.0\text{ cM}$.<br>3. $d(a\text{–cen}) = \frac{1}{2}\times\frac{36}{200}\times 100 = 9.0\text{ cM}$.</p>`, r`Linked · $d(a\text{–}b)=\mathbf{17.0\text{ cM}}$ · $d(a\text{–cen})=\mathbf{9.0\text{ cM}}$`),
  ex('Example 6 · Counting, Conditional & Double Trisomy (2025)', r`<p><b>(a)</b> Genotypes &amp; phenotypes from <i>AaBBCcDd × AaBBCcDd</i>?<br><b>(b)</b> If an egg cell has $n=10$, chromosomes in a double trisomic cell?<br><b>(c)</b> In <i>TtRr × TtRr</i>, given a <b>tall</b> ($T\_$) $F_2$ plant, find $P(TTR\_)$.</p><p><b>Solution:</b><br><b>(a)</b> 3 het. loci ($A,C,D$); $B$ fixed $\implies 3^3 = 27$ genotypes, $2^3 = 8$ phenotypes.<br><b>(b)</b> $2n = 20 \implies$ double trisomy $= 2n+1+1 = 22$.<br><b>(c)</b> $P(TT\mid\text{tall}) = \tfrac{1}{3}$, $P(R\_) = \tfrac{3}{4} \implies \tfrac{1}{3}\times\tfrac{3}{4} = \tfrac{1}{4} = 0.25$.</p>`, r`(a) <b>27, 8</b> · (b) <b>22</b> · (c) <b>0.25</b>`),
)}

${h3(13, 'Last-Minute Exam-Hall Checklist')}
${PTS('Rapid Verification Before Submitting GATE XL Genetics Answers', [
  r`<b>Counting:</b> $n$ heterozygous loci $\implies 2^n$ gametes, $3^n$ selfing genotypes, $2^n$ phenotypes (dom.).`,
  r`<b>Epistasis ratios (sum = 16):</b> 9:7 comp., 9:3:4 rec. ep., 12:3:1 dom. ep., 13:3 dom. supp., 15:1 dup. dom., 9:6:1 polym.`,
  r`<b>3-Point cross:</b> P = largest, DCO = smallest; swapped allele = middle locus; <b>always add DCO to both SCOs</b>; $I = 1 - \text{CoC}$.`,
  r`<b>Tetrad analysis:</b> $d(\text{gene–cen}) = \tfrac{1}{2}\times\%\text{MII}$; $d(A\text{–}B) = (\text{NPD}+\tfrac{1}{2}T)/\text{Total}\times 100$.`,
  r`<b>Mutations:</b> $\text{HNO}_2$ deaminates C→U &amp; A→HX (transitions); acridine orange = frameshift; Ames uses <i>his⁻ Salmonella</i> + S9.`,
  r`<b>Hardy–Weinberg:</b> $q^2 = f(aa) \implies q = \sqrt{f(aa)} \implies p=1-q \implies$ carriers $= 2pq$. For HWE $\chi^2$ test, <b>df = 1</b>.`,
  r`<b>Pedigree &amp; Repeats:</b> No father-to-son $\to$ check X-linked; mother→all $\to$ mtDNA. CAG = Huntington, CGG = Fragile X, CTG = DM1, GAA = Friedreich.`,
  r`<b>Ploidy:</b> Double trisomy $= 2n+1+1$; nullisomy $= 2n-2$; Barr bodies $= N_X - 1$ (mammals).`,
])}
{{CTA}}`
