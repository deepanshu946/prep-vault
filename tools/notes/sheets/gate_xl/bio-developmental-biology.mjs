// GATE XL Zoology Ch 08: Developmental Biology
// Build and lint: node tools/notes/build_sheet.mjs bio/developmental-biology --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, MATRIX, PATTERN, PTS, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-developmental-biology.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A comprehensive revision sheet covering gametogenesis and fertilization, cleavage and gastrulation morphogenesis, embryonic germ layers, Spemann–Mangold axis induction, Drosophila segmentation genetics, vertebrate limb patterning, C. elegans vulva induction, regeneration, and stem cell/iPSC biology.',
  refs: ['Gilbert & Barresi · Developmental Biology', 'GATE XL-T (Zoology) Syllabus · Unit 8'],
  scope: 'gametogenesis & fertilization · cleavage, blastulation & gastrulation · germ layers & teratogens · Spemann organizer & axis induction · Drosophila segmentation & Hox genes · limb bud & vulva · regeneration & stem cells / iPSCs.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (18 PYQs · 2016–2026)'],
  ['PYQ Split', 'Early Dev 78% (14) · Pattern Form. 22% (4)'],
  ['Format', '16 MCQ · 2 MSQ'],
  ['High-Yield', 'Gastrulation · Bicoid/ftz · Cleavage'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Development proceeds from haploid gametes to a patterned multicellular organism via tightly controlled cleavage, cell movements, morphogen gradients, and stem cell differentiation.')}

${h3(1, 'Gametogenesis, Fertilization & Blocks to Polyspermy')}
${C(r`<p><b>Gametogenesis</b> converts diploid primordial germ cells (PGCs) into haploid gametes. Spermatogenesis produces <b>4 equal motile spermatids</b> per primary spermatocyte (meiosis completes continuously after puberty), whereas oogenesis yields <b>1 large ovum + 2–3 polar bodies</b> (arrested at Prophase I until ovulation, then Metaphase II until fertilization).</p>`)}
${bento(
  span(12, F('Spermatogenesis Timeline & Arrest', r`$\text{1° spermatocyte (2n)} \xrightarrow{\text{MI}} 2\text{ 2° spermatocytes (n)} \xrightarrow{\text{MII}} 4\text{ spermatids (n)} \xrightarrow{\text{spermiogenesis}} 4\text{ sperm}$`, r`acrosome derives from Golgi; flagellum derives from centriole`)),
  span(12, F('Oogenesis Arrests (Mammals)', r`$\text{Diplotene (Prophase I)} \xrightarrow{\text{LH surge}} \text{Metaphase II} \xrightarrow{\text{Fertilization}} \text{Mature Ovum + Polar Bodies}$`, r`unequal cytokinesis preserves maternal mRNA &amp; yolk`)),
)}
${MAP('Fertilization Steps & Polyspermy Blocks', G.fertilizationSteps, 'Capacitation primes mammalian sperm in the female reproductive tract; ZP3 triggers the acrosome reaction; fast Na⁺ depolarization and slow cortical Ca²⁺ granule exocytosis prevent polyspermy.')}
${T('Comparative Fertilization Features: Sea Urchin vs Mammals',
  ['Feature', 'Sea Urchin (External)', 'Mammals (Internal)'],
  [
    ['<b>Chemoattraction</b>', 'Resact peptide (from egg jelly)', 'Progesterone &amp; thermotaxis in oviduct'],
    ['<b>Capacitation</b>', 'Not required', 'Required (cholesterol efflux, ↑cAMP, ↑Ca²⁺, hyperactivation)'],
    ['<b>Acrosome Reaction Trigger</b>', 'Sulfated fucose polymer in egg jelly', '<b>ZP3</b> glycoprotein in zona pellucida'],
    ['<b>Sperm–Egg Adhesion</b>', '<b>Bindin</b> (sperm) → <b>EBR1</b> (egg)', '<b>Izumo1</b> (sperm) → <b>Juno</b> (oocyte)'],
    ['<b>Fast Block to Polyspermy</b>', 'Strong: Na⁺ influx (−70 mV → +20 mV, sec)', 'Weak / absent in most mammals'],
    ['<b>Slow Block to Polyspermy</b>', 'Cortical granule exocytosis → fertilization envelope', 'IP₃/Ca²⁺ wave → ovastacin cleaves <b>ZP2</b> (zona hardening)'],
  ],
)}
${grid(2,
  DEF('Egg Types by Yolk Quantity', r`<b>Alecithal</b> (human/eutherians: negligible), <b>Isolecithal/Microlecithal</b> (sea urchin, amphioxus: sparse, even), <b>Mesolecithal</b> (amphibians: moderate, vegetal), <b>Telolecithal</b> (birds, reptiles, fish: heavy vegetal yolk), <b>Centrolecithal</b> (insects: central yolk).`),
  box('trap', 'Exam Trap — Acrosome vs Cortical Reaction', r`<p><b>Acrosome reaction</b> is exocytosis of the sperm tip (digestive enzymes: acrosin, hyaluronidase). <b>Cortical reaction</b> is exocytosis of egg cortical granules (triggered by ER <b>Ca²⁺</b> wave via IP₃/PLCζ) causing permanent zona hardening.</p>`),
)}

<!--pb-->
${h3(2, 'Cleavage Patterns & Blastulation')}
${C(r`<p><b>Cleavage</b> is a series of rapid mitotic divisions (alternating S and M phases, virtually no G₁/G₂ growth) that partitions the zygote cytoplasm into smaller <b>blastomeres</b> without increasing total embryo volume. Yolk inhibits cleavage furrow progression, so yolk amount and distribution dictate the pattern.</p>`)}
${MAP('Holoblastic vs Meroblastic Cleavage', G.cleavagePatterns, 'Complete (holoblastic) cleavage occurs in low-to-moderate yolk eggs; incomplete (meroblastic) cleavage restricts division to the yolk-free blastodisc or peripheral rim.')}
${T('Master Comparison of Cleavage Types (GATE XL High-Yield)',
  ['Cleavage Type', 'Yolk Distribution', 'Characteristic Feature', 'Representative Taxa'],
  [
    ['<b>Holoblastic Radial</b>', 'Isolecithal / Mesolecithal', 'Spindles parallel/perpendicular to A–V axis; stacked tiers', 'Sea urchin, amphioxus, amphibians'],
    ['<b>Holoblastic Spiral</b>', 'Isolecithal / Telolecithal', 'Oblique spindles; blastomeres twist into grooves (mosaic)', 'Annelids, molluscs, flatworms'],
    ['<b>Holoblastic Rotational</b>', 'Isolecithal / Alecithal', 'Asynchronous; 1st meridional, 2nd one meridional + one equatorial', '<b>Mammals</b>, nematodes (<i>C. elegans</i>)'],
    ['<b>Holoblastic Bilateral</b>', 'Isolecithal', 'First cleavage establishes plane of bilateral symmetry', 'Tunicates (ascidians)'],
    ['<b>Meroblastic Discoidal</b>', 'Macrolecithal (Telolecithal)', 'Flat blastodisc sits atop massive uncleaved yolk', '<b>Birds, reptiles, fishes</b> (PYQ 2024)'],
    ['<b>Meroblastic Superficial</b>', 'Centrolecithal', 'Nuclear divisions first (syncytium), then cellularization', '<b>Insects (<i>Drosophila</i>)</b> (PYQ 2024)'],
  ],
)}
${grid(2,
  DEF('Key Early-Embryo Terms (PYQ 2021)', r`<b>Zygote:</b> diploid cell formed by fertilization. <b>Morula:</b> compact solid ball of 16–32 blastomeres. <b>Blastocyst / Blastula:</b> hollow sphere with fluid-filled blastocoel; in mammals contains inner cell mass (<b>ICM</b> → embryo proper) and <b>trophoblast</b> (→ placenta/chorion).`),
  box('key', 'Compaction &amp; Mid-Blastula Transition', r`<p>In mammals at the 8-cell stage, <b>E-cadherin</b> drives <b>compaction</b> (tight junctions seal outer cells). At the <b>Mid-Blastula Transition (MBT)</b>, zygotic genome activation (ZGA) begins, G₁/G₂ phases reappear, and cells become motile for gastrulation.</p>`),
)}
${box('trap', 'PYQ Trap — Extraembryonic Membranes (Mammals, PYQ 2025)', r`<p>The mammalian <b>yolk sac</b> is formed by <b>hypoblast (endoderm) + splanchnic mesoderm</b> (no yolk, but first site of hematopoiesis and PGCs). The <b>amnion</b> &amp; <b>chorion</b> consist of ectoderm/trophoblast + somatic mesoderm. The <b>allantois</b> arises from hindgut endoderm + splanchnic mesoderm (forms umbilical vessels).</p>`)}

<!--pb-->
${h3(3, 'Gastrulation & Five Morphogenetic Cell Movements')}
${C(r`<p><b>Gastrulation</b> reorganizes the single-layered blastula into the three primary germ layers (<b>ectoderm, mesoderm, endoderm</b>) and establishes the gut (archenteron). Five conserved cell movements drive gastrulation across animals.</p>`)}
${MATRIX('The Five Morphogenetic Cell Movements (PYQ 2021 · 2025)',
  ['Movement', 'Mechanism', 'Key Example'],
  [
    ['<b>Invagination</b>', 'Infolding of an epithelial cell sheet into the interior (like poking a deflated ball)', 'Sea urchin endoderm (vegetal plate); amphioxus'],
    ['<b>Involution</b>', 'Inward rolling/turning of a sheet over the basal surface of an outer layer', 'Amphibian mesoderm rolling over dorsal blastopore lip'],
    ['<b>Ingression</b>', 'Migration of <b>individual cells</b> from surface layer into the blastocoel (EMT)', 'Sea urchin <b>primary mesenchyme cells (PMCs)</b>; chick epiblast'],
    ['<b>Delamination</b>', 'Splitting of one cellular sheet into two nearly parallel sheets', 'Mammalian/avian <b>hypoblast</b> formation from ICM/epiblast'],
    ['<b>Epiboly</b>', 'Spreading and thinning of epithelial sheet (ectoderm) to enclose deeper layers', 'Amphibian &amp; zebrafish ectoderm covering vegetal yolk'],
  ],
)}
${grid(2,
  box('key', 'Bottle Cells &amp; Amphibian Gastrulation (PYQ 2023)', r`<p><b>Bottle cells</b> initiate the blastopore groove in <b>amphibians (<i>Xenopus</i>/frog)</b>. Their apical domains constrict (myosin/actin) while basal bodies expand, creating the slit of the dorsal blastopore lip through which mesodermal cells involute.</p>`),
  box('key', 'Sea Urchin Gastrulation (PYQ 2025 MSQ)', r`<p>1) <b>PMCs</b> (micromere progeny) undergo <b>ingression</b> to form skeletal spicules. 2) Vegetal plate bends inward by <b>invagination</b> to form archenteron. 3) <b>Convergent extension</b> elongates the gut. 4) <b>SMCs</b> extend filopodia at tip to pull archenteron toward stomodeum.</p>`),
)}
${T('Specification & Fate Modes in Early Embryos',
  ['Mode', 'Mechanism', 'Result of Cell Isolation / Removal'],
  [
    ['<b>Autonomous (Mosaic)</b>', 'Intrinsic cytoplasmic determinants unevenly partitioned during cleavage', 'Isolated cell forms only its own fate (e.g., tunicates, snails)'],
    ['<b>Conditional (Regulative)</b>', 'Extrinsic cell–cell signaling &amp; neighbor interactions determine fate', 'Remaining cells compensate → normal larva (e.g., mammals, sea urchin)'],
    ['<b>Syncytial</b>', 'Nuclei share one cytoplasm; morphogen gradients diffuse without membranes', '<i>Drosophila</i> early cleavage (nuclear cycles 1–13)'],
  ],
)}

<!--pb-->
${h3(4, 'Germ Layer Derivatives, Neurulation & Teratogens')}
${C(r`<p>After gastrulation, organogenesis maps each adult tissue back to its embryonic germ layer. Failure of morphogenetic signaling or exposure to <b>teratogens</b> causes characteristic congenital malformations.</p>`)}
${T('Embryonic Germ Layer Derivatives (PYQ 2024)',
  ['Germ Layer', 'Major Adult Organs &amp; Tissues', 'Memory Anchor'],
  [
    ['<b>Ectoderm</b>', 'Surface: epidermis, hair, nails, tooth enamel, lens/cornea. Neural tube: <b>brain (cerebellum), spinal cord</b>, retina. Neural crest: PNS ganglia, melanocytes, adrenal medulla, craniofacial cartilage.', 'Outer cover + CNS + Crest'],
    ['<b>Mesoderm</b>', 'Notochord, axial skeleton (<b>femur/bone</b>), skeletal/smooth/cardiac muscle, dermis, kidneys/gonads, blood, heart, vessels, spleen, adrenal cortex.', 'Support, muscle, circulation, urogenital'],
    ['<b>Endoderm</b>', 'Epithelial lining of GI tract, <b>liver</b>, pancreas, lungs/trachea, thyroid, parathyroid, urinary bladder, auditory tube.', 'Inner linings + digestive/respiratory glands'],
  ],
)}
${grid(2,
  DEF('Neurulation &amp; Neural Tube Defects (PYQ 2019)', r`The notochord induces overlying dorsal ectoderm to form the <b>neural plate</b> → neural folds elevate → fuse into the <b>neural tube</b>. <b>Craniorachischisis:</b> failure of closure of the <i>entire</i> neural tube (brain + spinal cord). <b>Anencephaly:</b> anterior/cranial failure. <b>Spina bifida:</b> posterior/caudal failure.`),
  box('trap', 'Classic Teratogens (PYQ 2022 Match)', r`<p><b>Thalidomide:</b> Phocomelia (limb truncation). <b>Veratrum alkaloids (cyclopamine):</b> Cyclopia (blocks Shh pathway). <b>Methylmercury:</b> Minamata syndrome (CNS neurotoxicity). <b>Diethylstilbestrol (DES):</b> reproductive tract defects &amp; metabolic/obesity link.</p>`),
)}
${STEPS('Stages of Primary Neurulation', [
  r`<b>Induction:</b> Notochord secretes BMP4 antagonists (Chordin/Noggin) → dorsal ectoderm becomes neural plate.`,
  r`<b>Shaping:</b> Plate narrows and elongates via planar cell polarity (<b>convergent extension</b>).`,
  r`<b>Bending:</b> Median &amp; dorsolateral hinge points constrict apically (wedge-shaped cells).`,
  r`<b>Closure:</b> Neural folds meet dorsally; <b>N-cadherin</b> keeps neural tube separate from <b>E-cadherin</b> surface ectoderm.`,
])}

<!--pb-->
${h3(5, 'Axis Formation & Spemann–Mangold Organizer')}
${C(r`<p>In amphibians (<i>Xenopus</i>), sperm entry triggers <b>cortical rotation</b> (30° toward sperm entry point), relocating <b>Dishevelled (Dsh)</b> and <b>Wnt11</b> to the future dorsal side. This stabilizes <b>β-catenin</b> dorsally, establishing the <b>Nieuwkoop center</b> in dorsal vegetal cells.</p>`)}
${MAP('Nieuwkoop Center & Spemann–Mangold Organizer', G.spemannOrganizer, 'High β-catenin + Nodal/Vg1 defines the Nieuwkoop center, which induces the overlying dorsal blastopore lip (Spemann organizer). The organizer secretes BMP4 inhibitors to carve out neural ectoderm.')}
${bento(
  span(12, F('Primary Axis Signaling Cascade', r`$\text{Cortical rotation} \to \beta\text{-catenin (dorsal)} \to \text{Nieuwkoop center} \to \text{Spemann Organizer}$`, r`Organizer markers: <i>Goosecoid, Chordin, Noggin, Follistatin, Cerberus</i>`)),
  span(12, F('Default Model of Neural Induction', r`$\text{Low BMP4 (Dorsal)} \to \text{Neural Ectoderm (CNS)} \quad|\quad \text{High BMP4 (Ventral)} \to \text{Epidermis}$`, r`Chordin/Noggin bind BMP4 extracellularly, blocking Smad1/5/8`)),
)}
${grid(2,
  box('key', 'Hensen’s Node &amp; Nodal (L–R Asymmetry)', r`<p>The amniote (bird/mammal) equivalent of the Spemann organizer is <b>Hensen’s node</b> (primitive node). Left–right asymmetry is broken by leftward nodal ciliary flow triggering <b>Shh → Nodal → Lefty → Pitx2</b> on the <i>left</i> side only.</p>`),
  box('trap', 'Anterior–Posterior Gradient (Wnt / RA)', r`<p>While BMP4 inhibition specifies <i>neural</i> fate, caudalization (brain vs spinal cord) requires posterior-high gradients of <b>Wnt</b>, <b>FGF</b>, and <b>Retinoic Acid (RA)</b>. <i>Cerberus</i> blocks BMP + Wnt + Nodal simultaneously to induce <b>head</b> structures.</p>`),
)}

<!--pb-->
${h3(6, 'Drosophila Segmentation & Hox Gene Hierarchy')}
${C(r`<p>Early <i>Drosophila</i> development is a <b>syncytial blastoderm</b> where maternal mRNAs establish orthogonal morphogen gradients before cell membranes form. Zygotic genes then progressively subdivide the embryo into 14 parasegments and assign unique segment identities.</p>`)}
${MAP('Drosophila Anterior–Posterior Gene Hierarchy', G.drosophilaCascade, 'Maternal effect genes activate gap genes in broad domains, which stripe pair-rule genes, which lock in segment polarity boundaries, finally instructing Hox selector genes.')}
${T('Drosophila Segmentation Gene Classes & Mutant Phenotypes',
  ['Gene Class', 'Key Genes', 'Expression Pattern', 'Loss-of-Function Phenotype'],
  [
    ['<b>Maternal Effect</b>', '<i>bicoid, hunchback</i> (Ant)<br><i>nanos, caudal</i> (Post)', 'Broad A–P protein gradients in oocyte/syncytium', '<i>bicoid⁻</i>: loss of head/thorax (2 posteriors). <i>nanos⁻</i>: loss of abdomen.'],
    ['<b>Gap Genes</b>', '<i>Krüppel, knirps, giant, tailless, hunchback</i>', 'Broad contiguous overlapping bands', 'Deletes <b>large contiguous regions</b> (e.g., <i>Krüppel⁻</i> deletes thorax + A1–A5).'],
    ['<b>Pair-Rule Genes</b>', '<i>even-skipped (eve), fushi tarazu (ftz), hairy</i>', '<b>7 alternating stripes</b> (even or odd parasegments)', 'Deletes <b>every alternate segment</b> (PYQ 2022: <i>ftz</i> = pair-rule).'],
    ['<b>Segment Polarity</b>', '<i>engrailed (en), wingless (wg), hedgehog (hh)</i>', '<b>14 narrow stripes</b> (1 per parasegment)', 'Deletes half of each segment; replaced by mirror-image duplication.'],
    ['<b>Hox / Homeotic</b>', '<b>ANT-C</b> (<i>Antp</i>) · <b>BX-C</b> (<i>Ubx, abd-A, Abd-B</i>)', 'Nested domains following <b>spatial colinearity</b> (3′→5′)', '<b>Homeotic transformation</b> (one body part converted into another).'],
  ],
)}
${grid(2,
  DEF('Bicoid–Nanos Mutual Repression', r`<b>Bicoid</b> (anterior) activates <i>hunchback</i> transcription and <b>represses <i>caudal</i> translation</b>. <b>Nanos</b> (posterior) <b>represses <i>hunchback</i> translation</b>. Result: Hb protein is anterior-high; Cad protein is posterior-high.`),
  box('key', 'Dorsal–Ventral Axis (Toll Pathway)', r`<p>Ventral follicle cells secrete <b>Pipe</b> → cleaves <b>Spätzle</b> → activates <b>Toll receptor</b> on ventral egg → degrades Cactus → <b>Dorsal</b> TF enters ventral nuclei. High Dorsal = mesoderm (<i>twist, snail</i>); intermediate = neuroectoderm; zero = dorsal ectoderm (<i>dpp</i>).</p>`),
)}

<!--pb-->
${h3(7, 'Vertebrate Limb Bud Patterning & C. elegans Vulva')}
${C(r`<p>The vertebrate limb bud grows as a mesenchymal core covered by ectoderm. Three orthogonal signaling centers coordinate growth along the proximal–distal (P–D), anterior–posterior (A–P), and dorsal–ventral (D–V) axes.</p>`)}
${MAP('Vertebrate Limb Bud Three Signaling Axes', G.limbBudAxes, 'AER (FGF8) drives P–D outgrowth; ZPA (Shh) specifies A–P digit identity; dorsal Wnt7a/Lmx1b opposes ventral En1 to establish D–V polarity.')}
${grid(2,
  DEF('Classic Limb Bud Experiments', r`<b>Remove AER early:</b> only humerus (stylopod) forms. <b>Remove AER late:</b> humerus + radius/ulna (zeugopod), no digits. <b>Graft ectopic ZPA anteriorly:</b> mirror-image digit duplication (<b>4–3–2–2–3–4</b>). <b>FGF8 bead on flank:</b> induces an ectopic limb!`),
  box('key', 'Tbx5 vs Tbx4 (Forelimb vs Hindlimb)', r`<p><b>Tbx5</b> specifies <b>forelimb/wing</b> identity; <b>Tbx4</b> (and Pitx1) specifies <b>hindlimb/leg</b> identity. Both activate FGF10 in lateral plate mesoderm to initiate AER formation.</p>`),
)}
${MAP('C. elegans Vulva Induction & Stem Cell Potency', G.vulvaStemCells, 'Left: Anchor cell LIN-3/EGF induces P6.p (1°) directly; lateral Notch/LIN-12 signaling specifies P5.p/P7.p (2°); distal VPCs default to 3° hypodermis. Right: Potency narrows progressively during differentiation.')}
${box('trap', 'C. elegans Vulva Mutant Outcomes', r`<p><b>Anchor cell ablated</b> or <i>lin-3⁻ / let-23⁻</i> (EGFR) → <b>Vulvaless (Vul)</b> (all VPCs = 3°). Constitutive <i>let-60</i> (Ras) gain-of-function → <b>Multivulva (Muv)</b>. Loss of <i>lin-12</i> (Notch) → all central VPCs become 1° (no 2°).</p>`)}

<!--pb-->
${h3(8, 'Regeneration, Metamorphosis & Stem Cells / iPSCs')}
${C(r`<p><b>Regeneration</b> restores lost structures via four distinct modes. <b>Stem cells</b> maintain tissues through asymmetric self-renewal and lineage differentiation; somatic cells can be reprogrammed back to pluripotency using four defined transcription factors.</p>`)}
${MATRIX('Four Modes of Animal Regeneration',
  ['Mode', 'Mechanism', 'Classic Example'],
  [
    ['<b>Epimorphosis</b>', 'Adult cells dedifferentiate to form a proliferating <b>blastema</b>, then redifferentiate', 'Salamander / urodele limb &amp; tail regeneration'],
    ['<b>Morphallaxis</b>', 'Repatterning of existing tissue with <b>little or no cell division</b>', '<i>Hydra</i> head/foot regeneration'],
    ['<b>Compensatory</b>', 'Mature differentiated cells divide without dedifferentiating to restore mass', 'Mammalian <b>liver</b> regeneration'],
    ['<b>Stem-Cell Mediated</b>', 'Dedicated pluripotent stem cells (<b>neoblasts</b>) rebuild the entire body', 'Planarian flatworm regeneration'],
  ],
)}
${bento(
  span(12, F('Yamanaka Factors (iPSCs, 2006)', r`$\mathbf{Oct4 \cdot Sox2 \cdot Klf4 \cdot c\text{-}Myc}\quad(\text{OSKM})$`, r`reprogram adult somatic fibroblasts into induced pluripotent stem cells`)),
  span(12, F('Metamorphosis Hormonal Control', r`$\text{Amphibians: }\mathbf{T_3 / T_4\ (Thyroxine)} \quad|\quad \text{Insects: }\mathbf{Ecdysone + Juvenile\ Hormone\ (JH)}$`, r`high JH → larva→larva; low JH + ecdysone → pupa/adult`)),
)}
${T('Stem Cell Potency Classes & Marker Highlights',
  ['Potency Class', 'Differentiation Potential', 'Representative Examples'],
  [
    ['<b>Totipotent</b>', 'All embryonic <i>and</i> extraembryonic (placental) lineages', 'Zygote, 2–8 cell mammalian blastomeres'],
    ['<b>Pluripotent</b>', 'All 3 germ layers (ectoderm, mesoderm, endoderm), <i>no</i> placenta', 'ICM / ESCs, <b>iPSCs</b> (markers: Oct4, Sox2, Nanog)'],
    ['<b>Multipotent</b>', 'Multiple cell types within one restricted tissue/lineage', 'Hematopoietic (HSC), Mesenchymal (MSC), Neural (NSC)'],
    ['<b>Unipotent</b>', 'Single specialized cell type only (still self-renews)', 'Spermatogonial stem cells, satellite cells (muscle)'],
  ],
)}

<!--pb-->
${h3(9, 'Worked Examples — GATE XL PYQ Archetypes')}
${grid(2,
  ex('Example 1 · Excess Bicoid mRNA (GATE XL 2023)', r`<p>Excess <i>bicoid</i> mRNA (higher than wild-type) is injected into the <b>posterior pole</b> of a wild-type <i>Drosophila</i> embryo at the pre-blastodermal stage. Predict the phenotype.</p><p><b>Thought process:</b> Bicoid is the anterior morphogen that induces head &amp; thorax and represses posterior <i>caudal</i>. Because endogenous Bicoid is already at the anterior pole and excess Bicoid is added posteriorly, both ends receive high Bicoid signal.</p>`, r`Answer: <b>Bicephalic embryo (head at both anterior &amp; posterior poles)</b>`),
  ex('Example 2 · fushi tarazu Gene Class (GATE XL 2022)', r`<p>To which class of <i>Drosophila</i> developmental genes does <i>fushi tarazu (ftz)</i> belong, and what happens when it is mutated?</p><p><b>Thought process:</b> <i>ftz</i> (Japanese: "not enough segments") and <i>eve</i> are expressed in 7 alternating stripes across the blastoderm. Loss of <i>ftz</i> deletes every alternate (even-numbered) parasegment, cutting total segment number in half.</p>`, r`Answer: <b>Pair-rule gene</b> (alternating segment loss)`),
)}
${grid(2,
  ex('Example 3 · ZPA Graft Experiment (Limb Patterning)', r`<p>A Zone of Polarizing Activity (<b>ZPA</b>) from the posterior margin of a chick wing bud is grafted to the <b>anterior</b> margin of a host wing bud. Predict the resulting digit pattern.</p><p><b>Thought process:</b> Normal chick wing has digits 2–3–4 (anterior to posterior) specified by a posterior-to-anterior Shh gradient. Adding a second Shh source anteriorly creates a U-shaped (symmetric) high-low-high Shh gradient across the bud.</p>`, r`Answer: <b>Mirror-image duplication: 4–3–2–2–3–4</b>`),
  ex('Example 4 · Spemann Organizer Transplant', r`<p>The <b>dorsal blastopore lip (DBL)</b> from an early pigmented frog gastrula is transplanted to the ventral side of a light-colored host gastrula. What develops?</p><p><b>Thought process:</b> The DBL (Spemann–Mangold organizer) secretes Chordin, Noggin, and Follistatin to antagonize ventral BMP4. It self-differentiates into a second notochord and recruits host ventral ectoderm/mesoderm into a secondary CNS and somites.</p>`, r`Answer: <b>Conjoined twin (secondary dorsal body axis)</b>`),
)}
${ex('Example 5 · Homeotic Mutations: Antennapedia vs Bithorax (Classic)', r`<p>Compare the gain-of-function <i>Antennapedia</i> (<i>Antp</i>) mutation and the loss-of-function <i>Ultrabithorax</i> (<i>Ubx</i>) mutation in <i>Drosophila</i>.</p><p><b>Thought process:</b> In <b><i>Antp</i></b> (gain-of-function), the thoracic leg-specifying gene is ectopically expressed in the head → <b>legs grow where antennae should be</b>. In <b><i>Ubx</i></b> (loss-of-function, BX-C), haltere segment T3 loses its posterior identity and reverts to anterior T2 → <b>four-winged fly</b> (halteres become a second pair of wings).</p>`, r`Answer: <b>Antp⁺ → legs on head; Ubx⁻ → 4-winged fly (halteres → wings)</b>`)}

${h3(10, 'Last-Minute GATE XL Zoology Checklist')}
${PTS('High-Yield Exam Recall Points', [
  r`<b>Cleavage:</b> Mammals = holoblastic rotational; birds/fish/reptiles = meroblastic discoidal; insects = meroblastic superficial.`,
  r`<b>Gastrulation:</b> Sea urchin = ingression (PMCs) + invagination (archenteron); amphibians = bottle cells + involution + epiboly.`,
  r`<b>Germ layers:</b> Liver/lungs/pancreas = endoderm; femur/muscle/blood/kidney = mesoderm; brain/cerebellum/enamel = ectoderm.`,
  r`<b>Organizer &amp; axes:</b> Spemann organizer blocks BMP4 via Chordin/Noggin/Follistatin; dorsal Wnt7a/Lmx1b vs ventral En1 in limb buds.`,
  r`<b>Drosophila:</b> Maternal (<i>bicoid, nanos</i>) → Gap (<i>Krüppel, knirps</i>) → Pair-rule (<i>eve, ftz</i>) → Segment polarity (<i>en, wg, hh</i>) → Hox (<i>Antp, Ubx</i>).`,
  r`<b>Stem cells:</b> Totipotent (zygote/2–8 cell) → Pluripotent (ICM/ESC/iPSC via <b>Oct4, Sox2, Klf4, c-Myc</b>) → Multipotent (HSC/MSC/NSC).`,
])}
{{CTA}}`
