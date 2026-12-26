// GATE XL Zoology Ch 02: Evolution
// Build and lint: node tools/notes/build_sheet.mjs bio/evolution --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-evolution.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A comprehensive revision sheet for GATE XL Zoology Evolution: origin of life and geologic eras, Darwinian and modern natural selection, genetic drift and neutral theory, speciation and isolating barriers, molecular clock/dN/dS ratios, and phylogenetic inference.',
  refs: ['GATE XL · Section XL4 Zoology', 'Futuyma & Kirkpatrick · Evolution'],
  scope: 'origin of life · Miller–Urey & RNA world · geologic eras · natural & sexual selection · drift & gene flow · speciation & barriers · molecular evolution & phylogeny.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '16 PYQs (2016–2026)'],
  ['PYQ Split', 'Natural Selection 38% · Phylogeny 31% · Speciation 25% · Origin 6%'],
  ['Format', '81% MCQ · 19% MSQ'],
  ['Syllabus', 'XL4 · Zoology Ch 02'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Evolution proceeds from prebiotic chemistry to heritable variation, sorting by selection and drift, reproductive isolation, and macroevolutionary phylogeny.')}

${h3(1, 'Origin of Life, Prebiotic Chemistry & Geologic Eras')}
${C(r`<p>Life originated ~3.8–4.0 billion years ago (Ga) on a reducing/weakly reducing early Earth via <b>abiogenesis</b> (chemical evolution) followed by RNA-based self-replication and cellular compartmentalization. The <b>Oparin–Haldane</b> hypothesis proposed that UV light and lightning synthesized simple organic monomers from atmospheric gases in the primordial soup.</p>`)}
${grid(2,
  DEF('Miller–Urey Experiment (1953)', r`Electric sparks discharged through $\mathrm{CH_4}$, $\mathrm{NH_3}$, $\mathrm{H_2}$, and $\mathrm{H_2O}$ vapour (no free $\mathrm{O_2}$) produced amino acids (<b>glycine, alanine, aspartic acid</b>) and simple organic acids, demonstrating abiotic monomer synthesis.`),
  DEF('RNA World & Protobionts', r`<b>Ribozymes</b> (catalytic RNA) show RNA can both store genetic information and catalyze reactions (e.g., peptidyl transferase). Lipid vesicles (<b>coacervates / liposomes</b>) formed early compartments before DNA and proteins took over specialized roles.`),
)}
${T('Geologic Time Scale — Key Evolutionary Milestones',
  ['Era / Eon', 'Approx. Age (Ma)', 'Major Biological Milestones'],
  [
    ['<b>Precambrian (Archean–Proterozoic)</b>', '4600–541', 'Origin of life (~3.8 Ga), cyanobacteria & Great Oxidation Event (~2.4 Ga), first eukaryotes (~1.8 Ga), Ediacaran fauna'],
    ['<b>Paleozoic</b>', '541–252', 'Cambrian explosion (541 Ma), jawless/jawed fishes, land plants & amphibians, amniotes; ends with <b>Permian mass extinction</b> (~90% marine species)'],
    ['<b>Mesozoic</b>', '252–66', 'Age of Reptiles (dinosaurs), first mammals & birds (<i>Archaeopteryx</i>), angiosperms; ends with <b>K–Pg extinction</b> (asteroid impact)'],
    ['<b>Cenozoic</b>', '66–present', 'Adaptive radiation of mammals & birds, primate evolution, hominins (~6 Ma), <i>Homo sapiens</i> (~300 ka)'],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Endosymbiotic Theory', r`<p>Mitochondria and chloroplasts evolved from engulfed aerobic $\alpha$-proteobacteria and cyanobacteria, respectively. Evidence: <b>double membrane</b>, circular DNA without histones, 70S ribosomes, and binary fission.</p>`),
  box('trap', 'Trap — Spontaneous Generation vs Abiogenesis', r`<p><b>Pasteur's swan-neck flask</b> disproved spontaneous generation (life from decaying matter today), NOT ancient chemical evolution (abiogenesis) under anoxic early-Earth conditions.</p>`),
)}

<!--pb-->
${h3(2, 'Theories of Evolution, Fitness & Modes of Selection')}
${C(r`<p><b>Lamarckism</b> proposed use/disuse and inheritance of acquired characters (rejected by Weismann's germ plasm theory). <b>Darwin–Wallace natural selection</b> rests on four postulates: (1) phenotypic variation exists, (2) variation is heritable, (3) organisms overproduce relative to resources, and (4) individuals with higher reproductive success leave more offspring.</p>`)}
${bento(
  span(6, F('Relative Fitness & Selection Coefficient', r`$w_i = \dfrac{W_i}{W_{\max}},\qquad s = 1 - w_i$`, r`$W_i$: absolute fitness; $w_{\max}=1$ for fittest genotype`)),
  span(6, F('Hardy–Weinberg Equilibrium (Null Model)', r`$p + q = 1,\qquad p^2 + 2pq + q^2 = 1$`, r`assumes no selection, mutation, drift, migration, random mating`)),
  span(6, F('Heterozygote Advantage (Balancing)', r`$\hat{p} = \dfrac{t}{s + t},\qquad \hat{q} = \dfrac{s}{s + t}$`, r`$w_{AA}=1-s,\ w_{Aa}=1,\ w_{aa}=1-t$ (e.g., sickle-cell $\mathrm{Hb}^S$)`)),
  span(6, F(r`Directional Selection Rate ($\Delta p$)`, r`$\Delta p = \dfrac{pq\big[p(w_{AA}-w_{Aa})+q(w_{Aa}-w_{aa})\big]}{\bar{w}}$`, r`mean fitness $\bar{w}=p^2w_{AA}+2pqw_{Aa}+q^2w_{aa}$`)),
)}
${MAP('Modes of Natural Selection on Quantitative Traits', G.selectionModes, 'Natural selection alters the mean and/or variance of a phenotypic distribution depending on which phenotypes have highest fitness.')}
${MATRIX('Comparing the Three Modes of Natural Selection',
  ['Mode', 'Who Has Highest Fitness?', 'Effect on $\\mu$ & $\\sigma^2$', 'Classic GATE XL Examples'],
  [
    ['<b>Stabilizing</b>', 'Intermediate phenotype', r`$\mu$ unchanged, $\sigma^2 \downarrow$`, 'Human birth weight; gall size in goldenrod fly'],
    ['<b>Directional</b>', 'One extreme phenotype', r`$\mu$ shifts toward favoured extreme`, 'Peppered moth (<i>Biston betularia</i>) industrial melanism; antibiotic resistance'],
    ['<b>Disruptive</b>', 'Both extremes; intermediate maladaptive', r`$\mu$ often unchanged, $\sigma^2 \uparrow$ (bimodal)`, 'Finches with small & large beaks (no medium); African seedcrackers'],
  ],
)}
${grid(2,
  DEF('Sexual Selection (Darwin)', r`<b>Intrasexual selection:</b> competition within one sex (usually male–male combat: antlers, horns). <b>Intersexual selection:</b> mate choice by the opposite sex (peacock tail, bowerbirds), explained by <i>good genes</i>, <i>Fisherian runaway</i>, and <i>handicap principle</i>.`),
  box('trap', 'Trap — Classical Darwinism', r`<p>Classical Darwinism did <b>NOT</b> explain the source of heritable variation (mutations, recombination) or Mendelian particulate inheritance—those were integrated in the <b>Modern Synthesis</b> (1930s–40s).</p>`),
)}

<!--pb-->
${h3(3, 'Genetic Drift, Gene Flow & Neutral Theory')}
${C(r`<p><b>Genetic drift</b> is random, undirected change in allele frequencies caused by finite-population sampling error. Its strength is inversely proportional to effective population size $N_e$. Unlike natural selection, drift reduces within-population heterozygosity and increases differentiation ($F_{ST}$) among isolated populations.</p>`)}
${MAP('Allele Frequency Trajectories Under Genetic Drift', G.geneticDriftPlot, 'In small populations, random sampling rapidly drives neutral alleles to fixation ($p=1$) or loss ($p=0$).')}
${bento(
  span(4, F('Heterozygosity Decay', r`$H_t = H_0\!\left(1 - \dfrac{1}{2N_e}\right)^t$`, r`faster loss when $N_e$ is small`)),
  span(4, F('Fixation Probability (Neutral)', r`$P_{\mathrm{fix}} = p_0 = \dfrac{1}{2N}$`, r`for a single new diploid mutation`)),
  span(4, F('Effective Size (Sex Ratio)', r`$N_e = \dfrac{4N_m N_f}{N_m + N_f}$`, r`skewed sex ratio lowers $N_e$`)),
)}
${grid(2,
  STEPS('Bottleneck vs Founder Effect', [
    r`<b>Population bottleneck:</b> sharp temporary drop in $N$ (disaster/overhunting) reduces genetic diversity; recovery does not restore lost rare alleles (e.g., northern elephant seals, cheetahs).`,
    r`<b>Founder effect:</b> small subset colonizes a new habitat, carrying a non-representative allele sample (e.g., Amish Ellis–van Creveld syndrome, island finches).`,
  ]),
  box('key', 'Key Idea — Kimura’s Neutral Theory (1968)', r`<p>Most molecular substitutions are selectively neutral and fixed by genetic drift. The substitution rate equals the mutation rate: $k = (2N\mu)\cdot\frac{1}{2N} = \mu$, independent of population size $N$!</p>`),
)}
${box('trap', 'Trap — Gene Flow vs Drift', r`<p><b>Gene flow</b> (migration between populations) homogenizes allele frequencies and opposes divergence caused by drift or local selection. As few as $N_e m \ge 1$ migrant per generation prevents strong drift-driven fixation differences.</p>`)}

<!--pb-->
${h3(4, 'Speciation & Reproductive Isolating Mechanisms')}
${C(r`<p>Under Mayr's <b>Biological Species Concept (BSC)</b>, a species is a group of actually or potentially interbreeding natural populations reproductively isolated from other such groups. Speciation requires divergence and the evolution of <b>reproductive isolating barriers</b>.</p>`)}
${MAP('Geographic Modes of Speciation', G.speciationModes, 'Allopatric speciation is most common in animals; sympatric speciation frequently occurs via polyploidy in plants or ecological host shifts in insects.')}
${MATRIX('Pre-Zygotic vs Post-Zygotic Isolating Barriers',
  ['Category', 'Mechanism', 'Description / Classic Example'],
  [
    ['<b>Pre-zygotic</b>', 'Habitat / Ecological', 'Species occupy different microhabitats/diets in same range (e.g., snakes eating rodents vs invertebrates)'],
    ['<b>Pre-zygotic</b>', 'Temporal', 'Breed at different times of day or season (e.g., spring vs winter field crickets)'],
    ['<b>Pre-zygotic</b>', 'Behavioural', 'Species-specific courtship songs, pheromones, or displays (e.g., firefly flash patterns)'],
    ['<b>Pre-zygotic</b>', 'Mechanical / Gametic', 'Incompatible genitalia or sperm–egg recognition proteins (e.g., sea urchin bindin)'],
    ['<b>Post-zygotic</b>', 'Hybrid Inviability', 'Zygote fails to develop or dies before reproductive maturity'],
    ['<b>Post-zygotic</b>', 'Hybrid Sterility', 'Healthy hybrid cannot produce viable gametes (e.g., mule = horse × donkey)'],
    ['<b>Post-zygotic</b>', 'Hybrid Breakdown', 'F₁ hybrids are fertile, but F₂/backcross offspring are weak or sterile'],
  ],
)}
${grid(2,
  DEF('Adaptive Radiation', r`Rapid diversification of a single ancestral lineage into multiple ecologically specialized species occupying vacant niches (e.g., <b>Galápagos finches</b>, Hawaiian silverswords, cichlids of African Rift Lakes).`),
  box('trap', 'Trap — BSC Limitations', r`<p>The Biological Species Concept cannot be applied to <b>asexual organisms</b> (bacteria), <b>extinct fossils</b>, or allopatric populations where interbreeding cannot be directly tested. Use the Phylogenetic or Morphological Species Concept instead.</p>`),
)}
${box('key', 'Key Idea — Reinforcement & Polyploidy', r`<p><b>Reinforcement:</b> when hybrid offspring have lower fitness (post-zygotic barrier), natural selection strengthens pre-zygotic barriers to prevent wasted mating effort. In plants, <b>polyploidy</b> (autopolyploidy or allopolyploidy) produces instant sympatric speciation by creating chromosome-pairing mismatches with parental diploids.</p>`)}

<!--pb-->
${h3(5, 'Molecular Evolution, Clock & dN/dS Ratio')}
${C(r`<p>DNA and protein sequences evolve by point mutations and substitutions. Comparing <b>nonsynonymous</b> ($d_N$: changes amino acid) to <b>synonymous</b> ($d_S$: silent, same amino acid) substitution rates reveals the mode of selection acting on a coding gene.</p>`)}
${MAP('Molecular Clock & Selection Regimes (dN/dS)', G.molecularClock, 'A faster substitution rate increases the slope of sequence divergence plotted against divergence time.')}
${bento(
  span(4, F('Purifying (Negative)', r`$\omega = \dfrac{d_N}{d_S} \lt 1$`, r`deleterious changes purged; e.g., histones`)),
  span(4, F('Neutral Evolution', r`$\omega = \dfrac{d_N}{d_S} = 1$`, r`drift dominates; e.g., pseudogenes`)),
  span(4, F('Positive (Adaptive)', r`$\omega = \dfrac{d_N}{d_S} \gt 1$`, r`new variants favoured; e.g., immune MHC`)),
  span(12, F('Molecular Clock Equation', r`$D = 2rt \implies r = \dfrac{D}{2t}$`, r`$D$: total genetic distance (subst./site) between two lineages; $r$: rate per lineage per unit time; $t$: time since MRCA`)),
)}
${grid(2,
  DEF('Homology, Orthologs & Paralogs', r`<b>Homology:</b> similarity due to shared ancestry (divergent evolution, e.g., bat wing & human arm). <b>Orthologs</b> arise by speciation (different species); <b>paralogs</b> arise by gene duplication (same or different species).`),
  DEF('Analogy & Convergent Evolution', r`<b>Analogy (homoplasy):</b> similarity due to independent adaptation to similar environments, NOT common ancestry (e.g., bird wing vs insect wing; shark vs dolphin body shape).`),
)}

<!--pb-->
${h3(6, 'Phylogenetics, Cladistics & Tree Inference')}
${C(r`<p>A <b>phylogenetic tree</b> depicts evolutionary relationships among taxa. Branching order (topology) indicates recency of common ancestry; rotating branches around any internal node does <b>NOT</b> change the phylogeny. <b>Carl Woese</b> used 16S/18S rRNA to divide life into three domains: <b>Bacteria, Archaea, and Eukarya</b> (Archaea and Eukarya are sister groups).</p>`)}
${MAP('Monophyletic, Paraphyletic & Polyphyletic Groups', G.phyloConcepts, 'Modern cladistics recognizes only monophyletic groups (clades) as valid taxonomic units.')}
${grid(2,
  MATRIX('Tree-Building Methods',
    ['Method', 'Core Principle'],
    [
      ['<b>Maximum Parsimony</b>', 'Chooses tree requiring the <i>fewest</i> evolutionary character-state changes'],
      ['<b>Distance (NJ / UPGMA)</b>', 'Clusters taxa by pairwise genetic distances; UPGMA assumes a strict molecular clock'],
      ['<b>Maximum Likelihood</b>', 'Finds tree maximizing probability of observing the sequence alignment under a substitution model'],
    ],
  ),
  DIMCHK('Phylogenetic Reading Rules', [
    r`<b>Rooted vs unrooted:</b> rooted trees show direction of time via an <i>outgroup</i>.`,
    r`<b>Informative site (parsimony):</b> needs at least 2 different states, each present in $\ge 2$ taxa.`,
    r`<b>Derived vs ancestral:</b> shared derived traits (<b>synapomorphies</b>) define clades; shared ancestral traits (<b>symplesiomorphies</b>) do not.`,
  ]),
)}
${grid(2,
  box('key', 'Key Idea — Three Domains of Life (Woese)', r`<p>Small-subunit rRNA trees place <b>Bacteria</b> as the deepest branch, while <b>Archaea and Eukarya</b> share a more recent common ancestor (sister domains). Classic <b>"Reptilia"</b> excluding birds is paraphyletic; <b>"warm-blooded animals"</b> (birds + mammals) is polyphyletic.</p>`),
  box('trap', 'Trap — Reading Tip Order', r`<p>Never read evolutionary advancement or relatedness from left-to-right tip order! Two species are closest relatives if and only if they share the most recent common ancestor (<b>internal node</b>), regardless of how branches are rotated.</p>`),
)}

<!--pb-->
${h3(7, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Relative Fitness & Selection Coefficient', r`<p>In a beetle population, absolute fitnesses are $W_{AA}=1.20$, $W_{Aa}=0.96$, and $W_{aa}=0.60$. Find the relative fitnesses ($w$) and selection coefficients ($s$).</p><p><b>Solution:</b> Divide each absolute fitness by $W_{\max}=1.20$:<br>$w_{AA}=1.20/1.20=1.00 \implies s_{AA}=0$<br>$w_{Aa}=0.96/1.20=0.80 \implies s_{Aa}=0.20$<br>$w_{aa}=0.60/1.20=0.50 \implies s_{aa}=0.50$.</p>`, r`Answer: $w=(1.0,\,0.8,\,0.5);\ s=(0,\,0.2,\,0.5)$`),
  ex('Example 2 · Heterozygote Advantage Equilibrium', r`<p>In a diploid population, $w_{AA}=0.85$, $w_{Aa}=1.00$, and $w_{aa}=0.55$. Find the equilibrium allele frequencies $\hat{p}$ and $\hat{q}$.</p><p><b>Solution:</b> Here $s=1-0.85=0.15$ and $t=1-0.55=0.45$.<br>$\hat{p}=\dfrac{t}{s+t}=\dfrac{0.45}{0.15+0.45}=\dfrac{0.45}{0.60}=0.75$.<br>$\hat{q}=1-\hat{p}=0.25$.</p>`, r`Answer: $\hat{p}=0.75,\ \hat{q}=0.25$`),
)}
${grid(2,
  ex('Example 3 · Neutral Fixation Probability', r`<p>A single new neutral mutation arises in a diploid population of constant size $N=250$. What is its probability of eventual fixation?</p><p><b>Solution:</b> A single new copy in a diploid population has initial allele frequency $p_0 = \dfrac{1}{2N}$. For a strictly neutral allele, $P_{\mathrm{fix}} = p_0 = \dfrac{1}{2\times 250} = \dfrac{1}{500} = 0.002$.</p>`, r`Answer: $P_{\mathrm{fix}} = \mathbf{0.002}$ (0.2%)`),
  ex('Example 4 · Effective Population Size ($N_e$)', r`<p>An endangered mammal population has $N_m=20$ breeding males and $N_f=80$ breeding females. Calculate $N_e$.</p><p><b>Solution:</b> Using the unequal sex-ratio formula:<br>$N_e = \dfrac{4N_m N_f}{N_m + N_f} = \dfrac{4(20)(80)}{20+80} = \dfrac{6400}{100} = 64$.<br>Note that $N_e=64 \lt N=100$.</p>`, r`Answer: $N_e = \mathbf{64}$`),
)}
${grid(2,
  ex('Example 5 · Molecular Clock Rate', r`<p>Two primate species diverged $t=25$ Ma ago and show $D=0.10$ substitutions per site in a neutral gene. Estimate the substitution rate $r$ per lineage per Ma.</p><p><b>Solution:</b> Total divergence spans both lineages, so $D = 2rt$.<br>$r = \dfrac{D}{2t} = \dfrac{0.10}{2\times 25} = 0.002$ substitutions/site/Ma.</p>`, r`Answer: $r = \mathbf{2\times 10^{-3}}$ subst./site/Ma`),
  ex('Example 6 · Interpreting $d_N/d_S$ Ratios', r`<p>Gene X has $d_N=0.04,\ d_S=0.20$. Gene Y has $d_N=0.36,\ d_S=0.18$. Classify the selection acting on X and Y.</p><p><b>Solution:</b><br>Gene X: $\omega_X = 0.04/0.20 = 0.20 \lt 1 \implies$ <b>purifying selection</b>.<br>Gene Y: $\omega_Y = 0.36/0.18 = 2.00 \gt 1 \implies$ <b>positive selection</b>.</p>`, r`Answer: X = Purifying ($0.2$); Y = Positive ($2.0$)`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('High-Yield GATE XL Reminders', [
  r`<b>Miller–Urey</b> used $\mathrm{CH_4, NH_3, H_2, H_2O}$ (anoxic); produced amino acids like glycine & alanine.`,
  r`<b>Three domains (Woese):</b> rRNA phylogeny places <b>Archaea closer to Eukarya</b> than to Bacteria.`,
  r`<b>Selection modes:</b> stabilizing ($\sigma^2\downarrow$), directional ($\mu$ shifts), disruptive (both extremes, bimodal).`,
  r`<b>Drift:</b> strongest at small $N_e$; neutral fixation probability $P_{\mathrm{fix}} = 1/(2N)$ and substitution rate $k=\mu$.`,
  r`<b>Orthologs</b> = speciation (different species); <b>paralogs</b> = gene duplication; <b>analogous</b> = convergent evolution.`,
  r`<b>Clades:</b> only <b>monophyletic</b> groups include the MRCA and all its descendants.`,
])}
{{CTA}}`
