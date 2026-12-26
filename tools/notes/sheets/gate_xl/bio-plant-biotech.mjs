// GATE XL Botany Ch 03: Plant Biotechnology (Comprehensive Revision Sheet)
// Build and lint: node tools/notes/build_sheet.mjs bio/plant-biotech --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, PATTERN, PTS, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-plant-biotech.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  title: 'Plant Biotechnology',
  theme: 'pine',
  lede: 'A complete GATE XL Botany revision sheet covering cellular totipotency, MS media and organogenesis, haploids and protoplast fusion/cybrids, Agrobacterium Ti-plasmid genetics and selectable markers, marker-free transgenics, plant breeding and CMS/MAS/QTL, and landmark GM crops.',
  refs: ['GATE XL-R (Botany) Official Syllabus', 'Taiz & Zeiger · Plant Physiology', 'Bhojwani & Razdan · Plant Tissue Culture'],
  scope: 'tissue culture · micropropagation · somaclonal variation · haploids & protoplasts · transgenics · breeding & MAS/QTL · GM crops.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (15 PYQs, 2016–2026)'],
  ['PYQ Split', 'Transgenics 60% · Tissue Culture 27% · Breeding 7% · GM 7%'],
  ['Format', '11 MCQ · 3 MSQ · 1 NAT'],
  ['Syllabus', 'GATE XL-R · Botany (Plant Biotech)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every modern GM crop links three pillars: totipotent regeneration (tissue culture/haploids), precise gene delivery (Agrobacterium/biolistics/CRISPR), and trait stabilization (breeding/CMS/MAS).')}

${h3(1, 'Totipotency, Culture Media & Micropropagation')}
${C(r`<p><b>Cellular totipotency</b> (Haberlandt, 1902) is the inherent genetic capacity of a living, nucleated plant cell to regenerate a complete fertile plant. When a mature differentiated explant is placed on hormone-supplemented medium, it undergoes <b>dedifferentiation</b> (reverting to meristematic callus; <i>GATE XL 2019</i>), followed by <b>redifferentiation</b> into organs or embryos.</p>`)}
${bento(
  span(6, DEF('Key Tissue Culture Terms', r`<b>Explant:</b> excised plant part (leaf disc, node, meristem). <b>Dedifferentiation:</b> mature cell $\to$ undifferentiated callus. <b>Redifferentiation:</b> callus $\to$ specialized tissue/organs. <b>Transdifferentiation:</b> direct conversion of one differentiated cell type to another (e.g., mesophyll $\to$ tracheary element).`)),
  span(6, DEF('Surface Sterilization & Asepsis', r`Common agents: <b>70% ethanol</b> (30–60 s rinse), <b>NaOCl</b> (1–2%, 10–15 min) or <b>HgCl$_2$</b> (0.1%, toxic, thorough sterile water washes). Autoclave media at <b>121 °C, 15 psi, 15–20 min</b>; heat-labile PGRs (GA$_3$, zeatin, ABA) and antibiotics are <b>filter-sterilized</b> (0.22 $\mu$m).`)),
)}
${T('Murashige & Skoog (MS, 1962) Medium — Key Components & Roles',
  ['Component Group', 'Representative Compounds', 'Physiological Role / Exam Note'],
  [
    ['<b>Macronutrients</b>', r`NH$_4$NO$_3$, KNO$_3$, CaCl$_2$, MgSO$_4$, KH$_2$PO$_4$`, r`High total nitrogen (~60 mM; NH$_4^+$ + NO$_3^-$ ratio) distinguishes MS from Gamborg B5 (higher NO$_3^-$) & White’s medium (low salt).`],
    ['<b>Micronutrients</b>', r`FeSO$_4$·7H$_2$O + Na$_2$EDTA, Mn, Zn, B, Cu, Mo, Co, I`, r`<b>EDTA chelates Fe$^{2+}$</b> keeping iron soluble and bioavailable at pH 5.6–5.8.`],
    ['<b>Vitamins & Organics</b>', r`Myo-inositol (100 mg/L), thiamine (B$_1$), pyridoxine (B$_6$), nicotinic acid`, r`Thiamine is essential; myo-inositol acts as a carbohydrate/signaling precursor.`],
    ['<b>Carbon Source</b>', r`Sucrose (2–3% w/v)`, r`Provides energy and maintains osmotic potential; cultured shoots are mostly photomixotrophic.`],
    ['<b>Gelling Agent</b>', r`Agar (0.6–0.8%), Phytagel / Gelrite`, r`Chemically inert support matrix; pH adjusted to <b>5.6–5.8</b> before autoclaving.`],
    ['<b>Plant Growth Regulators</b>', r`Auxins (IAA, NAA, IBA, 2,4-D), Cytokinins (BAP, Kinetin, Zeatin), GA$_3$`, r`<b>2,4-D</b> is the most potent synthetic auxin for callus and somatic embryogenesis induction.`],
  ],
)}
${C(G.auxinCytokininGrid)}
${grid(2,
  MATRIX('Micropropagation Stages (Murashige, 1974)',
    ['Stage', 'Goal', 'Key Condition'],
    [
      ['<b>Stage 0</b>', 'Donor selection', 'Healthy, pathogen-indexed mother plant'],
      ['<b>Stage I</b>', 'Establishment', 'Surface sterilization & aseptic initiation'],
      ['<b>Stage II</b>', 'Multiplication', 'High cytokinin (BAP) for axillary shoots'],
      ['<b>Stage III</b>', 'Rooting', 'High auxin (IBA/NAA), reduced salts'],
      ['<b>Stage IV</b>', 'Acclimatization', 'Hardening in mist house; cuticular wax forms'],
    ],
  ),
  box('key', 'Meristem Culture & Virus-Free Plants', r`<p><b>Apical meristem dome</b> (0.1–0.5 mm) is typically <b>virus-free</b> because: (i) rapid cell division outpaces viral replication, (ii) lack of mature vascular elements blocks phloem transport, and (iii) high endogenous auxin/RNAi activity suppresses viruses. Combine with <b>thermotherapy</b> (35–40 °C) for stubborn viruses.</p>`),
)}
${box('trap', 'Somaclonal Variation & Suspension Cultures', r`<p><b>Somaclonal variation</b> (Larkin & Scowcroft, 1981) is genetic/epigenetic variation arising during tissue culture—caused by chromosomal rearrangements, aneuploidy, transposon activation, and DNA methylation changes. It is <b>highest in unorganized callus</b> (especially with prolonged 2,4-D subculturing) and <b>lowest in axillary bud/meristem culture</b>. <b>Artificial (synthetic) seeds</b> encapsulate somatic embryos in <b>calcium alginate</b> beads (sodium alginate dropped into CaCl$_2$).</p>`)}

${h3(2, 'Haploid Production & Protoplast Fusion / Cybrids')}
${C(r`<p><b>Haploid plants ($n$)</b> carry a single chromosome set from one parent and enable instant homozygosity in a single generation after chromosome doubling (<b>doubled haploids, DH</b>), bypassing 6–8 generations of selfing. <b>Protoplasts</b> (wall-less living cells) enable parasexual hybridization across sexually incompatible species.</p>`)}
${grid(2,
  MATRIX('Routes to Haploid ($n$) & Doubled Haploid ($2n$) Plants',
    ['Method', 'Source / Mechanism', 'Classic Example'],
    [
      ['<b>Androgenesis</b>', 'Anther or isolated microspore culture (uninucleate stage); heat/cold shock diverts pollen to embryoid', '<i>Datura</i> (Guha & Maheshwari, 1964), wheat, tobacco'],
      ['<b>Gynogenesis</b>', 'Unfertilized ovule, ovary, or embryo sac culture (for male-sterile or recalcitrant crops)', 'Barley, sugar beet, onion'],
      ['<b>Wide Cross / Genome Elimination</b>', 'Selective loss of wild-parent chromosomes during early embryo divisions (requires embryo rescue)', '<i>Hordeum vulgare × H. bulbosum</i> (<b>Bulbosum method</b>)'],
      ['<b>Inducer Lines</b>', '<i>in vivo</i> maternal haploid induction (e.g., <i>MTL/ZmPLA1</i> or CENH3 mutants)', 'Maize RWS/KMS lines'],
    ],
  ),
  STEPS('Chromosome Doubling & Ploidy Check', [
    r`<b>Colchicine (0.05–0.2%):</b> binds $\alpha/\beta$-tubulin, prevents spindle microtubule assembly $\to$ arrests mitosis at metaphase (C-mitosis) $\to$ restitution nucleus becomes <b>$2n$ (completely homozygous)</b>.`,
    r`<b>Verification:</b> flow cytometry (1C vs 2C peak), stomatal guard-cell chloroplast count, or root-tip chromosome squash.`,
    r`<b>GATE Trap (2019):</b> Mature pollen (trinucleate), endosperm ($3n$), nucellus ($2n$), and somatic leaf tissue ($2n$) do <b>NOT</b> produce haploids directly.`,
  ]),
)}
${C(G.protoplastCybrid)}
${bento(
  span(6, DEF('Osmotic Stabilizer & Viability Tests', r`Mannitol / sorbitol (0.4–0.6 M) prevents bursting; cell wall removed by <b>cellulase + macerozyme (pectinase)</b>. Viability: <b>FDA</b> (green fluorescence = alive) or <b>Evans blue</b> (excluded by live membranes).`)),
  span(6, DEF('Somatic Hybrid vs Cybrid Selection', r`<b>Complementation:</b> albino $\times$ albino $\to$ green; <b>Double inactivation:</b> iodoacetate (metabolic block in A) + X-ray (nuclear block in B) $\to$ only heterokaryon divides. <b>Cybrids</b> transfer CMS/cpDNA without unwanted nuclear genes.`)),
)}
${T('Somatic Hybrids vs Cybrids — Quick Comparison',
  ['Feature', 'Somatic Hybrid (Synkaryon)', 'Cybrid (Cytoplasmic Hybrid)'],
  [
    ['<b>Nuclear Genome</b>', 'Combined from both parents ($2n_A + 2n_B$ allopolyploid)', 'Nuclear genome of <b>only one parent</b> (other irradiated/lost)'],
    ['<b>Cytoplasm (mtDNA/cpDNA)</b>', 'Mixed initially; rapid somatic segregation', '<b>Mixed / recombinant</b> mitochondria or chloroplasts'],
    ['<b>Primary Use</b>', 'Combining broad traits across species (e.g., <i>Pomato</i>: potato + tomato)', 'Transferring <b>CMS</b> (<i>Brassica</i>, tobacco, rice) & atrazine tolerance'],
    ['<b>Verification</b>', 'RAPD/SSR nuclear markers, chromosome count, isozyme banding', 'Organellar RFLP/PCR (mtDNA/cpDNA) + maternal nuclear markers'],
  ],
)}
${box('trap', 'Common Exam Misconceptions — Haploids & Protoplasts', r`<p><b>1.</b> A plant regenerated from the <b>anther wall / connective tissue / filament</b> is <b>diploid ($2n$)</b>, not haploid—only microspore-derived regenerants are $n$. <b>2.</b> <b>PEG</b> (polyethylene glycol, MW 1500–6000) causes protoplast agglutination in the presence of high <b>Ca$^{2+}$</b> and alkaline pH (9–10); dilution triggers membrane fusion. <b>3.</b> <b>Cybrids</b> can arise spontaneously (nuclear sorting/elimination during mitosis) OR by deliberate X-ray/$\gamma$-ray irradiation of the donor nucleus (<i>GATE XL 2019</i>).</p>`)}

${h3(3, 'Agrobacterium-Mediated Transformation & Ti-Plasmid Genetics')}
${C(r`<p><b><i>Agrobacterium tumefaciens</i></b> (soil Gram-negative bacterium) naturally causes <b>crown gall disease</b> by transferring a single-stranded segment of its <b>Ti (tumor-inducing) plasmid</b>—the <b>T-DNA</b>—into wounded dicot cells. <b><i>A. rhizogenes</i></b> carries the <b>Ri plasmid</b>, inducing <b>hairy roots</b> (<i>rol</i> genes).</p>`)}
${C(G.agrobacteriumTi)}
${T('Virulence (vir) Genes of Ti-Plasmid — Highest-Yield GATE XL Table (2022, 2024 PYQs)',
  ['vir Gene', 'Encoded Protein / Type', 'Exact Function in T-DNA Transfer'],
  [
    ['<b><i>virA</i></b>', 'Inner-membrane sensor <b>histidine kinase</b>', 'Senses wound phenolics (<b>acetosyringone</b>), acidic pH (~5.5), & monosaccharides; autophosphorylates & activates VirG.'],
    ['<b><i>virG</i></b>', 'Cytoplasmic <b>transcriptional activator</b>', 'Phosphorylated by VirA; binds <i>vir</i>-box promoters to turn on the entire <i>vir</i> regulon (<i>virB, C, D, E, F</i>).'],
    ['<b><i>virD1 / D2</i></b>', '<b>Topoisomerase / Endonuclease</b>', '<b>VirD2</b> nicks the bottom strand at <b>25 bp RB → LB</b> repeats and stays covalently attached to the <b>5′ end</b> of T-strand; bears NLS.'],
    ['<b><i>virC1 / C2</i></b>', '<b>Overdrive-binding / Helicase-like</b>', 'Binds <i>overdrive</i> enhancer sequence near RB to accelerate T-strand synthesis and nicking efficiency.'],
    ['<b><i>virE2</i></b>', '<b>ssDNA-binding protein (SSB)</b>', 'Coats T-strand cooperatively inside host cell; protects from plant nucleases and provides NLS for nuclear import.'],
    ['<b><i>virB</i> (1–11) + <i>virD4</i></b>', '<b>Type IV Secretion System (T4SS)</b>', 'Membrane channel/pilus bridging bacterium and plant cell; VirD4 is the coupling ATPase guiding the T-strand.'],
    ['<b><i>virF</i></b>', 'F-box protein (host SCF complex)', 'Targets host VIP1 and VirE2 for proteasomal degradation inside the nucleus so T-DNA can integrate.'],
  ],
)}
${bento(
  span(6, DEF('Wild-Type vs Disarmed Ti-Plasmid', r`Wild T-DNA carries oncogenes: <b><i>iaaM/iaaH</i></b> (auxin), <b><i>ipt</i></b> (cytokinin), and <b>opine synthase</b> (octopine/nopaline). Disarming deletes these oncogenes so transformed cells regenerate normally into fertile plants.`)),
  span(6, DEF('Cointegrate vs Binary Vector', r`<b>Cointegrate:</b> small cloning vector recombines into disarmed Ti via homologous region (single large plasmid). <b>Binary (preferred):</b> GOI + selectable marker between LB/RB on a small <i>E. coli/Agrobacterium</i> shuttle plasmid; <i>vir</i> genes act in <i>trans</i> on a separate helper Ti.`)),
)}
${grid(2,
  MATRIX('Physical & Direct Gene Delivery Methods',
    ['Method', 'Principle / Best Use', 'Limitation'],
    [
      ['<b>Biolistics (Gene Gun)</b>', r`High-pressure He gas shoots DNA-coated <b>gold/tungsten</b> microparticles (0.6–1.6 $\mu$m). Works in <b>monocots & chloroplasts</b>.`, 'High copy number, transgene rearrangements, silencing'],
      ['<b>Electroporation</b>', 'High-voltage pulse creates transient pores in protoplast/cell membranes.', 'Requires protoplasts; cell damage'],
      ['<b>PEG-Mediated</b>', 'Chemically induced DNA uptake into protoplasts.', 'Regeneration difficulty in cereals'],
      ['<b>Floral Dip</b>', 'Dipping inflorescences in <i>Agrobacterium</i> + surfactant (Silwet L-77).', 'Mainly <i>Arabidopsis thaliana</i>'],
    ],
  ),
  box('key', 'Promoters & Tissue Specificity', r`<p><b>Constitutive:</b> CaMV <b>35S</b> (dicots), Maize <b>Ubi1</b> / Rice <b>Act1</b> (monocots). <b>Seed/Endosperm-specific:</b> Glutelin (<i>GluB-1</i>, Golden Rice). <b>Tapetum-specific:</b> <b>TA29</b> (Barnase–Barstar). <b>Inducible:</b> <i>rd29A</i> (drought/cold), heat-shock <i>HSP</i>, Dex/Estrogen systems. T-DNA integrates predominantly by <b>NHEJ</b> (illegitimate recombination) at random loci.</p>`),
)}

${h3(4, 'Selectable Markers, Reporter Genes & Marker-Free Transgenics')}
${C(r`<p>Because only a small fraction (often 1–5%) of treated plant cells integrate the transgene, <b>selectable markers</b> kill untransformed cells while allowing transgenic shoots to survive. <b>Screenable (reporter) genes</b> allow visual or quantitative assay of promoter activity and transformation efficiency.</p>`)}
${T('Selectable Marker Genes & Selection Agents — Repeated GATE XL PYQs (2022, 2024, 2025)',
  ['Marker Gene', 'Encoded Enzyme', 'Selection Agent / Mechanism'],
  [
    ['<b><i>nptII</i> (<i>neo</i>)</b>', 'Neomycin phosphotransferase II', '<b>Kanamycin</b> / G418 (Geneticin) — phosphorylates aminoglycoside antibiotics (negative/antibiotic).'],
    ['<b><i>hpt</i> (<i>hph</i>)</b>', 'Hygromycin phosphotransferase', '<b>Hygromycin B</b> — detoxifies antibiotic; stronger than kanamycin in many cereals.'],
    ['<b><i>bar</i> / <i>pat</i></b>', 'Phosphinothricin acetyltransferase', '<b>Bialaphos / Glufosinate / Phosphinothricin</b> — herbicide tolerance (blocks glutamine synthetase).'],
    ['<b><i>CP4 EPSPS</i> / <i>aroA</i></b>', '5-Enolpyruvylshikimate-3-phosphate synthase', '<b>Glyphosate</b> (Roundup) — herbicide tolerance (shikimate pathway for aromatic amino acids).'],
    ['<b><i>dhfr</i></b>', 'Dihydrofolate reductase', '<b>Methotrexate</b> — insensitive enzyme maintains tetrahydrofolate synthesis.'],
    ['<b><i>als</i> (mutant)</b>', 'Acetolactate synthase', '<b>Chlorsulfuron / Imidazolinones</b> — branched-chain amino acid synthesis.'],
    ['<b><i>pmi</i> (<i>manA</i>)</b>', 'Phosphomannose isomerase', '<b>Mannose</b> — <i>positive selection</i>; converts mannose-6-P to fructose-6-P (no antibiotic!).'],
    ['<b><i>ptxD</i></b>', 'Phosphite dehydrogenase', '<b>Phosphite (Phi)</b> — converts phosphite to bioavailable phosphate (positive selection).'],
  ],
)}
${bento(
  span(6, MATRIX('Common Reporter (Screenable) Genes',
    ['Gene', 'Assay / Output'],
    [
      ['<b><i>uidA</i> (GUS)</b>', r`<i>E. coli</i> $\beta$-glucuronidase + X-Gluc $\to$ <b>blue precipitate</b> (destructive histochemical)`],
      ['<b><i>GFP / YFP / mCherry</i></b>', 'Intrinsic fluorescence under UV/blue light (<b>non-destructive, live imaging</b>)'],
      ['<b><i>LUC</i> (Luciferase)</b>', r`Firefly enzyme + luciferin + ATP $\to$ bioluminescence (short $t_{1/2}$, tracks circadian rhythms)`],
    ],
  )),
  span(6, MATRIX('Strategies for Marker-Free Transgenics',
    ['Strategy', 'How the Marker is Removed'],
    [
      ['<b>Co-transformation</b>', 'GOI and marker on <b>two separate T-DNAs</b>; segregate away in T$_1$ progeny.'],
      ['<b>Cre–<i>loxP</i> / FLP–<i>FRT</i></b>', 'Site-specific recombinase excises marker flanked by direct <i>loxP</i>/<i>FRT</i> repeats.'],
      ['<b>Transposon (<i>Ac/Ds</i>)</b>', 'Marker placed in mobile element jumps away from GOI and segregates out.'],
      ['<b>Positive Selection / CRISPR</b>', 'Use safe metabolic markers (<i>pmi</i>) or RNP-based transgene-free editing.'],
    ],
  )),
)}
${grid(2,
  DEF('RNAi vs Antisense vs CRISPR-Cas9 Knock-Out (GATE 2025 MSQ)', r`<b>Knock-down (partial):</b> Antisense RNA, hpRNA/RNAi (Dicer $\to$ siRNA $\to$ RISC degrades mRNA). <b>Complete knock-out (null mutant):</b> <b>CRISPR-Cas9</b> (frameshift indels via NHEJ), <b>T-DNA insertional mutagenesis</b>, or <b>site-directed deletion</b> (paired sgRNAs).`),
  box('key', 'Validating a Candidate Gene (GATE 2023 MSQ)', r`<p>To prove a missense mutation in gene <i>A</i> <b>causes</b> drought tolerance: (1) <b>Complement</b> the drought-sensitive wild type with the mutant allele (or overexpress/knock-in allele via CRISPR), and (2) <b>Knock out / revert</b> the mutant allele in the tolerant genotype to confirm loss of tolerance. Correlation/expression alone is insufficient!</p>`),
)}
${box('trap', 'Exam Trap — Antibiotic vs Positive Selection & Chloroplast Transformation', r`<p><b>Kanamycin/hygromycin</b> are <b>negative selection</b> (only transformed cells survive toxins); <b>mannose (<i>pmi</i>)</b> and <b>phosphite (<i>ptxD</i>)</b> are <b>positive selection</b> (transformed cells metabolize a substrate WT cannot). <b>Chloroplast transformation</b> (plastome, via biolistics) gives <b>maternal inheritance</b> (zero pollen gene flow!), high protein expression, and <b>no position effect/gene silencing</b> (homologous recombination).</p>`)}

${h3(5, 'Plant Breeding, CMS Hybrid Seed & Molecular Markers (MAS/QTL)')}
${C(r`<p>Plant breeding integrates classical selection with molecular tools to accelerate cultivar development. Understanding mating systems (self- vs cross-pollinated), <b>backcross recovery math</b>, and <b>cytoplasmic male sterility (CMS)</b> is essential for GATE XL NAT and MCQ items.</p>`)}
${C(G.breedingMethods)}
${grid(2,
  C(G.backcrossRecovery),
  STEPS('Backcross Breeding & Exact Formulas', [
    r`<b>Goal:</b> transfer 1–2 major genes (e.g., disease resistance) from a <b>donor parent</b> into an elite <b>recurrent parent (RP)</b>.`,
    r`<b>Genome recovery after $n$ backcrosses:</b> $\text{RP fraction} = 1 - \left(\dfrac{1}{2}\right)^{n+1}$. Check: $F_1 (n=0)=50\%$, $BC_1=75\%$, $BC_2=87.5\%$, $BC_6=99.22\%$.`,
    r`<b>Heterozygosity</b> decays as $(1/2)^n$ per selfing generation (in pedigree/bulk breeding).`,
    r`<b>Marker-Assisted Backcrossing (MABC):</b> foreground selection (target gene) + recombinant selection (minimize <b>linkage drag</b>) + background selection (fast RP recovery in BC$_2$–BC$_3$).`,
  ]),
)}
${T('Three-Line CMS Hybrid Seed Production System (GATE XL 2023 NAT)',
  ['Line', 'Cytoplasm', 'Nuclear Restorer', 'Phenotype & Role in Hybrid Seed Production'],
  [
    ['<b>A-line</b> (CMS)', '<b>S</b> (sterile)', '<b><i>rr</i></b>', 'Male-sterile <b>female seed parent</b>; cannot self-pollinate.'],
    ['<b>B-line</b> (Maintainer)', '<b>N</b> (normal)', '<b><i>rr</i></b>', r`Isogenic to A-line except normal cytoplasm. Cross <b>A $\times$ B $\to$ maintains A-line</b> (all S, <i>rr</i> sterile)!`],
    ['<b>R-line</b> (Restorer)', '<b>N</b> or <b>S</b>', '<b><i>RR</i></b>', r`Carries dominant restorer gene. Cross <b>A $\times$ R $\to$ F$_1$ Hybrid</b> (S, <i>Rr</i> — <b>male-fertile</b> for farmers!).`],
  ],
)}
${bento(
  span(6, F('Heterosis (Hybrid Vigor)', r`$\text{MPH}=\dfrac{F_1-MP}{MP}\times 100$`, r`Better-parent: $(F_1-BP)/BP\times 100$; dominance &amp; overdominance.`)),
  span(6, DEF('QTL Mapping & Molecular Markers', r`<b>QTL</b> (polygenic traits: yield, height) mapped via marker–trait linkage in F$_2$, RILs, or DH lines. <b>Codominant</b> (SSR, RFLP, SNP, CAPS) distinguish $AA, Aa, aa$; <b>Dominant</b> (RAPD, AFLP) cannot.`)),
)}
${box('trap', 'Pedigree vs Bulk & CMS Maternal Rule', r`<p><b>Pedigree method</b> tracks exact parent–progeny records (fast for high-heritability traits, labor-intensive). <b>Bulk method</b> lets natural selection act on F$_2$–F$_5$ before single-plant selection in F$_6$. In <b>CMS test-crosses</b>, cytoplasm is <b>always maternal</b> — so A(S,<i>Rr</i>) $\times$ B(N,<i>rr</i>) yields 100% S cytoplasm, splitting 50% <i>Rr</i> (fertile) : 50% <i>rr</i> (sterile).</p>`)}

${h3(6, 'Landmark GM Crops & Biosafety')}
${C(r`<p>Genetically modified crops deliver agronomic traits (insect/herbicide resistance, hybrid sterility) and quality traits (biofortification, shelf life, modified oils). Know the exact <b>gene, donor organism, and mechanism</b> for every classic crop (<i>GATE XL 2021</i>).</p>`)}
${C(G.gmCropsMap)}
${T('Complete Exam Reference Table — GM Crops & Genetic Elements',
  ['GM Crop / Trait', 'Gene(s) / Element', 'Mechanism / Special Exam Note'],
  [
    ['<b>Bt Cotton / Brinjal</b>', '<i>cry1Ac</i>, <i>cry2Ab</i> (<i>Bacillus thuringiensis</i>)', r`Protoxin cleaved by proteases in <b>alkaline lepidopteran midgut</b> $\to$ pore formation $\to$ osmotic cell lysis.`],
    ['<b>Golden Rice (GR1 / GR2)</b>', '<i>psy</i> (daffodil/maize) + <i>crtI</i> (<i>Erwinia uredovora</i>)', r`Restores $\beta$-carotene (provitamin A) synthesis in rice endosperm; GR2 uses maize <i>psy</i> for ~23$\times$ higher yield.`],
    ['<b>Flavr Savr Tomato</b>', 'Antisense <b>polygalacturonase (PG)</b>', r`Blocks pectin breakdown $\to$ firmer fruit, delayed softening & extended shelf life (first FDA-approved GM food, 1994).`],
    ['<b>Roundup Ready Soybean</b>', '<i>CP4 EPSPS</i>', 'Bacterial enzyme insensitive to <b>glyphosate</b>; maintains aromatic amino acid synthesis (Phe, Tyr, Trp).'],
    ['<b>DMH-11 Hybrid Mustard</b>', '<b>Barnase–Barstar</b> + <i>bar</i> (TA29 promoter)', r`Barnase (RNase) causes tapetal death (male sterility); Barstar binds & inhibits Barnase to restore F$_1$ fertility.`],
    ['<b>High-Oleic Soybean</b>', r`Downregulated <b>$\Delta$12-desaturase (<i>fad2</i>)</b>`, 'Modified fatty acid profile: higher monounsaturated oleic acid, lower polyunsaturated linoleic acid (<i>GATE 2021</i>).'],
  ],
)}
${grid(2,
  DEF('Biosafety & Regulatory Framework (India)', r`<b>GEAC</b> (Genetic Engineering Appraisal Committee, MoEFCC) grants final environmental release approval for GM crops. <b>IBSC</b> oversees lab-level work; <b>RCGM</b> (DBT) monitors contained field trials.`),
  DEF('Gene Flow Containment & Terminator Tech', r`<b>Maternal/plastome transformation</b> eliminates pollen-mediated gene escape. <b>Buffer zones / refugia</b> (non-Bt strips around Bt cotton) delay evolution of resistant bollworms (<b>high-dose/refuge strategy</b>).`),
)}

${h3(7, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Auxin : Cytokinin Ratio & Organogenesis', r`<p>Leaf explants of tobacco are transferred from callus-inducing medium (1 mg/L NAA + 1 mg/L BAP) to Medium X (0.1 mg/L NAA + 2.5 mg/L BAP), and then to Medium Y (1.5 mg/L IBA, no cytokinin). Predict the sequential morphogenetic response and explain why 2,4-D is avoided in Medium X.</p><p><b>Solution:</b> Medium X has a <b>low auxin : cytokinin ratio (1 : 25)</b>, favoring <b>shoot organogenesis</b> (unipolar). Medium Y has <b>high auxin alone</b>, promoting <b>adventitious rooting</b>. 2,4-D is avoided during shooting because it strongly promotes dedifferentiated callus/somatic embryogenesis and suppresses shoot bud initiation.</p>`, r`Answer: <b>Medium X → Shoots; Medium Y → Roots</b> (sequential unipolar organogenesis)`),
  ex('Example 2 · Anther Culture & Ploidy (GATE 2019 Style)', r`<p>An anther from a diploid crop ($2n = 2x = 24$) is cultured on MS medium. Regenerant P arises from a uninucleate microspore and is later treated with 0.1% colchicine. Regenerant Q arises from the tapetal/connective tissue of the anther wall. Determine the chromosome number ($N$) and zygosity of P (before/after colchicine) and Q.</p><p><b>Solution:</b> Microspores are products of meiosis $\implies$ haploid $n = 12$ (hemizygous). After colchicine-induced C-mitosis (spindle inhibition), P doubles to $2n = 24$ and is <b>100% homozygous</b> at every locus (doubled haploid). Regenerant Q comes from somatic anther wall tissue $\implies$ diploid $2n = 24$, retaining parent heterozygosity.</p>`, r`Answer: <b>P: 12 → 24 (100% homozygous DH); Q: 24 (parental)</b>`),
)}
${grid(2,
  ex('Example 3 · Ti-Plasmid <i>vir</i> Mutant Analysis (GATE 2022/2024 Style)', r`<p>Predict the effect of loss-of-function mutations in (a) <i>virA</i>, (b) <i>virD2</i>, and (c) <i>virE2</i> on <i>Agrobacterium</i>-mediated plant transformation.</p><p><b>Solution:</b> (a) <b><i>virA</i> mutant:</b> cannot sense acetosyringone or phosphorylate VirG $\implies$ no transcriptional induction of the <i>vir</i> regulon $\implies$ <b>zero transformation</b>. (b) <b><i>virD2</i> mutant:</b> cannot nick T-DNA borders (RB/LB) or cap the 5′ end of T-strand $\implies$ <b>no T-strand generated/transferred</b>. (c) <b><i>virE2</i> mutant:</b> T-strand is produced and exported but remains naked $\implies$ degraded by host nucleases, drastically reducing transformation (can be <i>complemented in trans</i> by a VirE2-expressing host plant!).</p>`, r`Answer: <b><i>virA/D2</i> → completely abolished; <i>virE2</i> → severely attenuated (rescuable)</b>`),
  ex('Example 4 · Backcross Genome Recovery % (NAT Style)', r`<p>A breeder transfers a dominant leaf-rust resistance gene from a wild wheat donor into an elite cultivar using backcross breeding. Compute the average percentage of the <b>recurrent parent (RP)</b> genome present in (a) BC$_3$ and (b) BC$_6$. How many backcrosses are needed to exceed 99% RP recovery?</p><p><b>Solution:</b> Formula: $\text{RP\%} = \left[1 - \left(\frac{1}{2}\right)^{n+1}\right] \times 100$.<br>• For $n=3$ (BC$_3$): $1 - (1/2)^4 = 1 - 1/16 = 15/16 = \mathbf{93.75\%}$.<br>• For $n=6$ (BC$_6$): $1 - (1/2)^7 = 1 - 1/128 = 127/128 = \mathbf{99.22\%}$.<br>Check BC$_5$: $1 - 1/64 = 98.44\% < 99\%$.</p>`, r`Answer: <b>BC₃ = 93.75% · BC₆ = 99.22% · Need n = 6 backcrosses</b>`),
)}
${ex('Example 5 · CMS Restorer Test-Cross (GATE XL 2023 Q64 Exact NAT)', r`<p>A cytoplasmic male-sterile (CMS) female plant with nuclear genotype <i>rr</i> [S, <i>rr</i>] is crossed to a male-fertile male plant with genotype <i>RR</i> [N, <i>RR</i>]. Both <i>RR</i> and <i>Rr</i> restore fertility, whereas <i>rr</i> cannot. An F$_1$ female plant (<i>Rr</i>) is then test-crossed to a male-fertile male plant with genotype <i>rr</i> [N, <i>rr</i>]. What percentage of the resulting population is <b>male-fertile</b>?</p><p><b>Solution:</b> Cytoplasm is <b>maternally inherited</b>. The F$_1$ female receives <b>S (sterile) cytoplasm</b> from the CMS mother and nuclear genotype <i>Rr</i> (fertile). In the test-cross $\text{F}_1\text{[S, }Rr\text{]} \times \text{male [N, }rr\text{]}$, all progeny inherit <b>S cytoplasm</b> from the female. Their nuclear genotypes segregate 1 <i>Rr</i> : 1 <i>rr</i>. Since <i>Rr</i> restores fertility in S cytoplasm while <i>rr</i> remains sterile, exactly $\frac{1}{2} \times 100\% = 50\%$ are male-fertile.</p>`, r`Answer: <b>50.0% male-fertile</b> (50.0% male-sterile)`)}

${h3(8, 'Last-Minute High-Yield Checklist')}
${grid(2,
  PTS('Tissue Culture & Transgenics Must-Knows', [
    r`<b>Totipotency:</b> dedifferentiation (mature $\to$ callus) $\to$ redifferentiation (callus $\to$ plant).`,
    r`<b>Skoog–Miller:</b> Auxin $>$ Cytokinin $\to$ Roots; $\approx 1:1$ $\to$ Callus; Cytokinin $>$ Auxin $\to$ Shoots.`,
    r`<b>Protoplasts:</b> cellulase + pectinase in mannitol; PEG/electrofusion $\to$ hybrid ($N_1+N_2$) vs cybrid (1 nucleus, mixed mtDNA/cpDNA).`,
    r`<b>Ti-plasmid:</b> VirA (kinase), VirG (regulator), VirC (helicase/overdrive), VirD1/D2 (nick RB$\to$LB), VirE2 (SSB), VirB/D4 (channel).`,
    r`<b>Markers:</b> <i>nptII</i>/kanamycin, <i>hpt</i>/hygromycin, <i>bar</i>/bialaphos, <i>CP4 EPSPS</i>/glyphosate, <i>dhfr</i>/methotrexate, <i>pmi</i>/mannose (positive).`,
  ]),
  DIMCHK('Breeding, GM Crops & Quick Sanity Checks', [
    r`<b>Backcross RP%:</b> $1-(1/2)^{n+1}$ (BC$_1$=75%, BC$_3$=93.75%, BC$_6$=99.22%).`,
    r`<b>3-Line CMS:</b> A(S,<i>rr</i>) $\times$ B(N,<i>rr</i>) $\to$ A; A $\times$ R(N,<i>RR</i>) $\to$ fertile F$_1$ (S,<i>Rr</i>).`,
    r`<b>Anther vs Wall:</b> microspore $\to n$ (colchicine $\to 2n$ DH); anther wall $\to 2n$ parental.`,
    r`<b>GM Trio:</b> Bt = Cry1Ac (alkaline midgut); Golden Rice = <i>psy+crtI</i>; Flavr Savr = antisense PG; DMH-11 = Barnase/Barstar.`,
    r`<b>Knock-out vs Knock-down:</b> CRISPR-Cas9 = complete KO; RNAi/antisense = partial KD.`,
  ]),
)}
{{CTA}}`
