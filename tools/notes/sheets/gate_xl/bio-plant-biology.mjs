// GATE XL Botany Ch 01: Plant Biology (Comprehensive Revision Sheet)
// Build and lint: node tools/notes/build_sheet.mjs bio/plant-biology --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-plant-biology.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE XL2 (Botany) high-yield revision covering angiosperm systematics, comparative anatomy, meristem & floral development (ABCDE model), water potential & phloem transport, mineral nutrition & biological nitrogen fixation, phytohormones, photobiology, stress physiology, secondary metabolites, plant pathology, and economic botany.',
  refs: ['Taiz & Zeiger · Plant Physiology & Development', 'Esau · Plant Anatomy', 'Singh · Plant Systematics', 'Agrios · Plant Pathology'],
  scope: 'systematics · anatomy · development · water & nutrient transport · mineral nutrition · phytohormones · photobiology · stress · secondary metabolites · pathology · economic botany.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Total PYQs', '103 (2016–2026)'],
  ['Top Subtopics', 'Development (25) · Anatomy (19) · Pathology (16)'],
  ['Question Mix', '77 MCQ · 22 MSQ · 4 NAT'],
  ['Core Skills', 'Match Tables · Mutants · Ploidy · Ψw & ATP Math'],
])}
${MAP('Big-Picture Concept Map — Plant Biology', G.conceptMap, 'Structure (systematics & anatomy) shapes development and transport; signalling integrates light, hormones and stress into immunity and economic yield.')}

${h3(1, 'Plant Systematics & Angiosperm Families (9 PYQs)')}
${C(r`<p><b>Plant systematics</b> combines taxonomy (naming &amp; ranking), phylogenetics (evolutionary relationships), and diagnostic floral/vegetative traits. In GATE XL, the highest-frequency questions test <b>family-specific diagnostic characters</b> (e.g. gynobasic style, tetradynamous stamens, papilionaceous corolla, syconus/cypsela fruit, spikelet inflorescence) and <b>Bentham–Hooker vs. APG IV</b> principles.</p>`)}
${bento(
  span(6, DEF('Classification Systems', r`<b>Artificial</b> (Linnaeus: sexual system, few floral characters). <b>Natural</b> (Bentham &amp; Hooker: overall morphology; Dicots → Polypetalae, Gamopetalae, Monochlamydeae; placed <i>Gymnosperms between Dicots &amp; Monocots</i>). <b>Phylogenetic</b> (Engler–Prantl, Hutchinson, Takhtajan, <b>APG IV</b>: molecular DNA/chloroplast genes <i>rbcL</i>, <i>matK</i>; recognizes basal angiosperms ANA grade, magnoliids, monocots, eudicots).`)),
  span(6, DEF('Placentation & Inflorescence Keys', r`<b>Marginal</b>: Fabaceae · <b>Parietal</b>: Brassicaceae (with false septum <i>replum</i>), Cucurbitaceae · <b>Axile</b>: Solanaceae (swollen oblique placenta), Malvaceae, Liliaceae · <b>Basal</b>: Asteraceae, Poaceae · <b>Free-central</b>: Caryophyllaceae, <i>Primula</i>. <b>Inflorescence:</b> Raceme (Brassicaceae), Capitulum (Asteraceae), Verticillaster (Lamiaceae), Spikelet (Poaceae), Cyathium (Euphorbiaceae), Hypanthodium (<i>Ficus</i>).`)),
)}
${T('Diagnostic Characters of High-Yield Angiosperm Families',
  ['Family (Old Name)', 'Diagnostic Vegetative / Floral Traits', 'Gynoecium & Fruit', 'Representative Genera / Notes'],
  [
    ['<b>Brassicaceae</b><br>(Cruciferae)', 'Cruciform corolla (4 petals); <b>tetradynamous</b> stamens (4 long + 2 short); pungent glucosinolates', 'Bicarpellary, syncarpous, parietal with <b>replum</b>; <i>Siliqua / Silicula</i>', '<i>Brassica</i>, <i>Arabidopsis</i>, <i>Raphanus</i>'],
    ['<b>Fabaceae</b><br>(Papilionoideae)', 'Root nodules; <b>papilionaceous</b> corolla (standard, 2 wings, 2 keel); diadelphous stamens (9)+1', 'Monocarpellary, marginal placentation; <i>Legume / Pod</i>', '<i>Pisum</i>, <i>Cicer</i>, <i>Glycine</i>, <i>Dalbergia</i>'],
    ['<b>Solanaceae</b><br>(Potato family)', 'Alternate leaves; persistent accrescent calyx; epipetalous stamens; bicollateral vascular bundles in stem', 'Bicarpellary, syncarpous, <b>oblique septum</b>, swollen axile placenta; <i>Berry / Capsule</i>', '<i>Solanum</i>, <i>Nicotiana</i>, <i>Atropa</i>, <i>Withania</i>'],
    ['<b>Lamiaceae</b><br>(Labiatae)', '<b>Square (quadrangular) stem</b>; opposite decussate aromatic leaves; bilabiate corolla; verticillaster', 'Bicarpellary, deeply 4-lobed, <b>gynobasic style</b>; <i>Carcerulus (4 nutlets)</i>', '<i>Ocimum</i>, <i>Mentha</i>, <i>Salvia</i> (lever mechanism)'],
    ['<b>Asteraceae</b><br>(Compositae)', '<b>Capitulum (head)</b> with ray &amp; disc florets; calyx modified into hairy <b>pappus</b>; syngenesious anthers', 'Bicarpellary, inferior ovary, basal placentation; <i>Cypsela</i>', '<i>Helianthus</i>, <i>Tagetes</i>, <i>Parthenium</i>'],
    ['<b>Poaceae</b><br>(Gramineae)', 'Hollow culm with solid nodes; ligulate sheathing leaf; <b>spikelet</b> with glumes, lemma, palea, <b>lodicules</b>', 'Monocarpellary, superior, <b>feathery stigma</b>; <i>Caryopsis</i>', '<i>Triticum</i>, <i>Oryza</i>, <i>Zea</i>, <i>Saccharum</i>'],
    ['<b>Malvaceae</b><br>(Mallow family)', 'Mucilaginous sap; <b>epicalyx</b>; twisted corolla; <b>monadelphous</b> stamens with <b>monothecous</b> reniform anthers', 'Pentacarpellary, syncarpous, axile placentation; <i>Loculicidal capsule</i>', '<i>Gossypium</i>, <i>Hibiscus</i>, <i>Abelmoschus</i>'],
    ['<b>Cucurbitaceae</b>', 'Climber with tendrils; unisexual flowers; <b>synandrous</b> stamens; bicollateral stem bundles', 'Tricarpellary, inferior ovary, parietal placentation; <i>Pepo</i>', '<i>Cucurbita</i>, <i>Cucumis</i>, <i>Lagenaria</i>'],
    ['<b>Liliaceae</b>', 'Monocot; trimerous perianth (3+3 tepals); <b>epiphyllous</b> stamens; parallel venation', 'Tricarpellary, syncarpous, superior, axile; <i>Capsule / Berry</i>', '<i>Allium</i>, <i>Lilium</i>, <i>Colchicum</i>, <i>Aloe</i>'],
    ['<b>Euphorbiaceae</b>', 'Milky latex; <b>cyathium</b> inflorescence (male = single stamen, central female)', 'Tricarpellary, superior, axile; <i>Regma (3 cocci)</i>', '<i>Euphorbia</i>, <i>Hevea</i>, <i>Ricinus</i>'],
  ],
)}
${grid(2,
  box('key', 'APG IV &amp; ICN Nomenclature Rules', r`<p>Names follow binomial nomenclature (<i>Genus species</i>) with priority of publication (1753 <i>Species Plantarum</i>). <b>Holotype</b>: single specimen designated by author; <b>Isotype</b>: duplicate of holotype; <b>Lectotype</b>: chosen later if no holotype designated; <b>Neotype</b>: new type when all original material is lost. <b>Monophyletic</b> = ancestor + all descendants; <b>Paraphyletic</b> = excludes some descendants (e.g. "dicots").</p>`),
  box('trap', 'PYQ Trap — Gynobasic Style &amp; Oblique Septum', r`<p><b>Gynobasic style</b> (arising from the base between 4 ovary lobes) is diagnostic of <b>Lamiaceae</b> (also Boraginaceae). <b>Oblique ovary septum</b> with swollen placenta = <b>Solanaceae</b>. <b>Monothecous anthers</b> + monadelphous staminal tube = <b>Malvaceae</b>. <b>Lodicules</b> (reduced perianth) = <b>Poaceae</b>.</p>`),
)}

${h3(2, 'Plant Anatomy & Secondary Growth (19 PYQs)')}
${C(r`<p>Plant anatomy links tissue specialization to mechanical support and long-distance transport. GATE XL frequently tests identification of plant organs from four-clue histological lists (e.g., starch sheath + conjoint collateral open bundles + endarch xylem + medullary rays = <b>dicot stem</b>), root vs. stem xylem maturation, and <b>anomalous secondary growth</b>.</p>`)}
${MAP('Figure 1 — Dicot Stem, Monocot Stem & Root Endodermis Anatomy', G.vascularBundles, 'A: Dicot stem with ring of open collateral bundles (cambium present, endarch xylem). B: Monocot stem with scattered closed bundles (no cambium, sclerenchyma sheath). C: Root endodermis bearing suberized Casparian strip forcing water into the symplast.')}
${T('Comparative Primary Anatomy of Dicot vs. Monocot Organs',
  ['Feature', 'Dicot Stem', 'Monocot Stem', 'Dicot Root', 'Monocot Root'],
  [
    ['<b>Vascular Bundle</b>', 'Conjoint, collateral, <b>open</b> (in a ring)', 'Conjoint, collateral, <b>closed</b> (scattered)', '<b>Radial</b> (diarch to hexarch)', '<b>Radial</b> (polyarch, &gt;6 xylem arcs)'],
    ['<b>Xylem Maturation</b>', '<b>Endarch</b> (protoxylem inward)', '<b>Endarch</b> (Y-shaped)', '<b>Exarch</b> (protoxylem outward)', '<b>Exarch</b>'],
    ['<b>Endodermis</b>', '<b>Starch sheath</b> (no Casparian strip)', 'Absent / indistinguishable', 'Prominent with <b>Casparian strip</b>', 'Prominent with Casparian strip'],
    ['<b>Medullary Rays &amp; Pith</b>', 'Well-developed pith &amp; medullary rays', 'Undifferentiated ground tissue', 'Small or absent pith', 'Large, well-developed pith'],
    ['<b>Secondary Growth</b>', 'Yes (vascular &amp; cork cambium)', 'Absent (except anomalies)', 'Yes (cambium from pericycle + conjunctive)', 'Absent'],
    ['<b>Hypodermis</b>', 'Collenchymatous', 'Sclerenchymatous', 'Absent (exodermis may form)', 'Absent'],
  ],
)}
${bento(
  span(6, DEF('Simple &amp; Complex Permanent Tissues', r`<b>Parenchyma</b>: living, thin primary wall, totipotent (chlorenchyma, aerenchyma). <b>Collenchyma</b>: living, uneven cellulose/pectin thickening at corners (angular, lamellar, lacunar); mechanical support in young dicot stems. <b>Sclerenchyma</b>: dead, lignified secondary walls (fibres &amp; sclereids/stone cells). <b>Xylem</b>: tracheids, vessels (angiosperms), xylem parenchyma (living!), fibres. <b>Phloem</b>: sieve tubes (enucleate at maturity), <b>companion cells</b> (control loading; absent in gymnosperms), phloem parenchyma, fibres.`)),
  span(6, DEF('Secondary Growth &amp; Bark', r`<b>Vascular cambium</b> has <i>fusiform initials</i> (vertical axial system: secondary xylem/phloem) and <i>ray initials</i> (horizontal medullary rays). <b>Periderm</b> = phellem (cork, suberized dead) + phellogen (cork cambium) + phelloderm (secondary cortex, living). <b>Heartwood (duramen)</b>: dark, central, dead, clogged with tyloses/tannins/resins, durable. <b>Sapwood (alburnum)</b>: pale, outer, conducts water. <b>Lenticels</b>: gas exchange pores in periderm.`)),
)}
${grid(2,
  MATRIX('Stomatal Types (by Subsidiary Cells)',
    ['Type', 'Subsidiary Cell Arrangement', 'Example Family'],
    [
      ['<b>Anomocytic</b>', 'No distinct subsidiary cells (ranunculaceous)', 'Ranunculaceae, Brassicaceae'],
      ['<b>Anisocytic</b>', '3 subsidiary cells, <b>one markedly smaller</b>', 'Brassicaceae, Solanaceae'],
      ['<b>Paracytic</b>', '2 cells <b>parallel</b> to guard cells (rubiaceous)', 'Rubiaceae, Fabaceae'],
      ['<b>Diacytic</b>', '2 cells <b>perpendicular</b> to guard cells', 'Lamiaceae, Caryophyllaceae'],
      ['<b>Gramineous</b>', '<b>Dumbbell-shaped</b> guard cells', 'Poaceae (monocots)'],
    ],
  ),
  box('key', 'Anomalous Secondary Growth (High-Yield PYQs)', r`<p><b>Monocot woody stems</b> (<i>Dracaena</i>, <i>Yucca</i>, <i>Aloe</i>): secondary cambium arises in cortex producing amphivasal (leptocentric) bundles in ground tissue. <b>Dicot anomalies:</b> <i>Boerhaavia</i> &amp; <i>Amaranthus</i> (successive concentric rings of cambium); <i>Bignonia</i> (furrowed/lobed xylem due to unequal cambial activity); <i>Strychnos</i> &amp; <i>Salvadora</i> (interxylary/included phloem); <i>Beta vulgaris</i> (supernumerary cambia in root).</p>`),
)}

${h3(3, 'Plant Development, Meristems & ABCDE Floral Model (25 PYQs)')}
${C(r`<p><b>Development</b> is the single largest GATE XL Botany subtopic (25 PYQs). Master three pillars: (1) <b>Shoot &amp; root apical meristem (SAM/RAM) genetic loops</b>, (2) <b>Gametogenesis, double fertilization &amp; ploidy calculations</b>, and (3) the <b>ABCDE model of floral organ identity</b> with single/double mutant predictions.</p>`)}
${MAP('Figure 2 — ABCDE Model of Floral Organ Patterning & Mutant Key', G.abcFloralModel, 'Class A (AP1, AP2) specifies sepal/petal; Class B (AP3, PI) specifies petal/stamen; Class C (AGAMOUS) specifies stamen/carpel; Class E (SEP1–4) is required across all four whorls. Class A and C mutually repress each other.')}
${bento(
  span(6, DEF('SAM &amp; RAM Regulatory Networks', r`<b>SAM Maintenance (CLV–WUS Loop):</b> <i>WUSCHEL (WUS)</i> in the organizing center promotes stem-cell identity and activates <i>CLAVATA3 (CLV3)</i> in the central zone. CLV3 peptide binds <i>CLV1/CLV2</i> receptor kinase to <b>repress WUS</b>, stabilizing meristem size. <i>clv3</i> mutant → enlarged SAM &amp; fasciated stem; <i>wus</i> mutant → premature termination.<br><b>RAM Patterning:</b> <i>SHORTROOT (SHR)</i> moves from stele to endodermis, activating <b>SCARECROW (SCR)</b> for asymmetric division forming endodermis + cortex. <i>WOX5</i> maintains quiescent center (QC).`)),
  span(6, DEF('Key Arabidopsis Developmental Genes', r`<b>CONSTANS (CO):</b> zinc-finger TF activating <i>FLOWERING LOCUS T (FT)</i> under long days (photoperiodic flowering). <b>LEAFY (LFY) &amp; AP1:</b> floral meristem identity genes (transition from shoot to flower). <b>FLC:</b> MADS-box floral repressor silenced by vernalization (H3K27me3). <b>AUX1 / PIN1:</b> auxin influx/efflux carriers establishing polar gradients. <b>GLABRA1 (GL1):</b> trichome initiation. <b>EIN3 / CTR1:</b> ethylene pathway.`)),
)}
${grid(2,
  T('Ploidy of Angiosperm Reproductive Structures (Diploid Plant = 2n)',
    ['Structure', 'Ploidy', 'Origin / Note'],
    [
      ['Microspore mother cell (MMC)', '<b>2n</b>', 'Undergoes meiosis → 4 microspores (<i>n</i>)'],
      ['Pollen vegetative / generative cell', '<b>n</b>', 'Haploid male gametophyte'],
      ['Egg cell / Synergids / Antipodals', '<b>n</b>', '7-celled, 8-nucleate <i>Polygonum</i> embryo sac'],
      ['Central cell (2 polar nuclei)', '<b>n + n</b>', 'Fuses with 1 sperm → <b>3n</b> PEN'],
      ['<b>Endosperm (typical angiosperm)</b>', '<b>3n</b>', 'Result of triple fusion (double fertilization)'],
      ['Zygote / Embryo / Nucellus / Integument', '<b>2n</b>', 'Integuments develop into seed coat (testa/tegmen)'],
    ],
  ),
  box('key', 'Endosperm Types &amp; Self-Incompatibility (SI)', r`<p><b>Endosperm development:</b> <i>Nuclear</i> (free nuclei first, e.g. coconut water, wheat — most common), <i>Cellular</i> (wall after every division, e.g. <i>Petunia</i>), <i>Helobial</i> (intermediate, monocots). <b>Embryo stages:</b> Zygote → 2-cell → quadrant → octant → globular → heart → torpedo → mature.<br><b>Self-incompatibility:</b> <i>Gametophytic SI (GSI)</i> controlled by pollen’s own haploid <i>S</i>-allele (Solanaceae, Rosaceae; S-RNase). <i>Sporophytic SI (SSI)</i> controlled by diploid parent’s <i>S</i>-alleles (Brassicaceae; SCR/SP11–SRK).</p>`),
)}
${box('trap', 'PYQ Trap — Deletion of Class B + C vs. Single Mutants', r`<p>In <i>Arabidopsis</i>, <b>sepal formation in ALL 4 whorls (Se–Se–Se–Se)</b> occurs when <b>Class B + Class C</b> genes are deleted (leaving only A + E active across the whole flower; <i>A expands into whorls 3 &amp; 4 because C is gone!</i>). A single <i>b⁻</i> mutant yields <b>Se–Se–Ca–Ca</b>; a single <i>c⁻</i> mutant (<i>agamous</i>) yields <b>Se–Pe–Pe–Se</b> (indeterminate); a single <i>a⁻</i> mutant (<i>ap2</i>) yields <b>Ca–St–St–Ca</b>.</p>`)}

${h3(4, 'Water Potential, Transpiration & Phloem Transport (4 PYQs)')}
${C(r`<p>Long-distance water ascent in xylem is passive and driven by a continuous gradient of <b>water potential ($\Psi_w$)</b> across the soil–plant–atmosphere continuum (SPAC), whereas sugar translocation in phloem is osmotically driven by the <b>Münch pressure-flow hypothesis</b> from source (high $\Psi_p$) to sink (low $\Psi_p$).</p>`)}
${MAP('Figure 3 — Water Potential Gradient Across SPAC', G.waterPotentialPlot, 'Water flows spontaneously down the water potential gradient from soil (−0.3 MPa) through root and stem xylem into leaf mesophyll (−1.5 MPa) and finally to dry air (≈ −100 MPa).')}
${bento(
  span(6, F('Water Potential &amp; Solute Potential', r`$\Psi_w = \Psi_s + \Psi_p \quad (\text{add }\Psi_m, \Psi_g\text{ if needed})$<br>$\Psi_s = -iCRT$`, r`$i$ = van’t Hoff factor, $C$ = molarity, $R = 0.00831\text{ L·MPa·mol}^{-1}\text{·K}^{-1}$, $T$ in K.`)),
  span(6, DEF('Cell Water States &amp; Transport Pathways', r`<b>Fully turgid:</b> $\Psi_p = -\Psi_s \implies \Psi_w = 0$. <b>Incipient plasmolysis:</b> $\Psi_p = 0 \implies \Psi_w = \Psi_s$. <b>Apoplastic:</b> via cell walls/intercellular spaces (fast, blocked by Casparian strip). <b>Symplastic:</b> via plasmodesmata. <b>Transmembrane:</b> across plasma membrane + aquaporins (PIP/TIP).`)),
)}
${MAP('Figure 4 — Guard Cell Stomatal Opening & Closing Mechanism', G.stomatalMechanism, 'Stomatal aperture is controlled by reversible turgor changes in guard cells. Blue light drives H⁺-ATPase, creating an electrical gradient for K⁺/Cl⁻ influx and malate²⁻ synthesis; ABA reverses this under water deficit.')}
${grid(2,
  DEF('Münch Pressure-Flow Hypothesis (Phloem)', r`1. <b>Loading at Source (leaf):</b> Sucrose is actively loaded into sieve-element–companion-cell (SE–CC) complex via <b>SUT1 (H⁺/sucrose symporter)</b> (apoplastic) or polymer trapping (symplastic).<br>2. High solute → $\Psi_s\downarrow,\ \Psi_w\downarrow$ → water enters from xylem → <b>turgor $\Psi_p\uparrow$</b>.<br>3. <b>Bulk flow</b> pushes sap down $\Psi_p$ gradient to sink.<br>4. <b>Unloading at Sink (root/fruit):</b> Sucrose leaves → water returns to xylem → $\Psi_p\downarrow$.`),
  box('key', 'Cohesion–Tension, Guttation &amp; Anti-Transpirants', r`<p><b>Cohesion–Tension (Dixon–Joly):</b> H-bonding between water molecules (cohesion) + adhesion to hydrophilic xylem walls resists cavitation under negative pressure (tension). <b>Guttation:</b> liquid water exuded via <b>hydathodes</b> at leaf margins at night due to positive <b>root pressure</b>. <b>Anti-transpirants:</b> Stomatal closing (ABA, PMA), film-forming (waxes, silicone), reflectant (kaolin). <b>WUE:</b> $\text{C}_4/\text{CAM} \gt \text{C}_3$.</p>`),
)}

${h3(5, 'Mineral Nutrition & Biological Nitrogen Fixation (3 PYQs)')}
${C(r`<p>Plants require 17 essential elements (9 macronutrients: C, H, O, N, P, K, Ca, Mg, S; 8 micronutrients: Fe, Mn, Zn, Cu, B, Mo, Cl, Ni). Nitrogen is the most common limiting nutrient; only prokaryotic <b>diazotrophs</b> carry the <b>nitrogenase</b> enzyme complex to reduce atmospheric $\text{N}_2$ to $\text{NH}_3$.</p>`)}
${MAP('Figure 5 — Legume Root Nodule & Nitrogenase Enzyme Complex', G.nitrogenFixation, 'Leghemoglobin (pink heme protein) binds O₂ to keep the symbiosome microaerobic while delivering O₂ for bacteroid respiration. Nitrogenase splits N≡N using 8 electrons, 8 protons, and 16 MgATP per N₂ molecule.')}
${T('Essential Mineral Nutrients — Key Cofactors & Deficiency Symptoms',
  ['Element', 'Class & Form Absorbed', 'Primary Biochemical Role', 'Classic Deficiency Symptom'],
  [
    ['<b>N</b>', 'Macro (NO₃⁻, NH₄⁺)', 'Amino acids, proteins, nucleic acids, chlorophyll', 'Uniform <b>chlorosis</b> in <i>older</i> leaves (mobile)'],
    ['<b>P</b>', 'Macro (H₂PO₄⁻)', 'ATP, phospholipids, nucleic acids, sugar phosphates', 'Purple/anthocyanin tint; stunted root growth'],
    ['<b>K</b>', 'Macro (K⁺)', 'Osmoregulation, stomatal opening, enzyme activator', 'Marginal scorching/necrosis of older leaves'],
    ['<b>Mg</b>', 'Macro (Mg²⁺)', 'Central atom of <b>chlorophyll</b>; RuBisCO &amp; ATPase activator', '<b>Interveinal chlorosis</b> of older leaves'],
    ['<b>Ca</b>', 'Macro (Ca²⁺)', 'Middle lamella (Ca-pectate); second messenger', 'Death of meristem tip; blossom-end rot (<b>immobile</b>)'],
    ['<b>Fe</b>', 'Micro (Fe²⁺/Fe³⁺)', 'Cytochromes, ferredoxin, chlorophyll synthesis', '<b>Interveinal chlorosis</b> of <i>young</i> leaves (immobile)'],
    ['<b>Zn</b>', 'Micro (Zn²⁺)', '<b>Auxin (IAA) synthesis</b>; carbonic anhydrase; Zn-fingers', '<b>Little leaf</b>; <i>Khaira</i> disease of rice'],
    ['<b>Mo</b>', 'Micro (MoO₄²⁻)', '<b>Nitrogenase (FeMo-co)</b> &amp; <b>nitrate reductase</b>', '<b>Whiptail</b> of cauliflower; interveinal mottling'],
    ['<b>B</b>', 'Micro (H₃BO₃)', 'Cell wall cross-linking, <b>pollen tube growth</b>, sugar transport', 'Heart rot of sugar beet; hollow stem'],
    ['<b>Mn / Ni</b>', 'Micro (Mn²⁺/Ni²⁺)', 'Mn: <b>water-splitting PS II (OEC)</b> · Ni: <b>urease</b>', 'Mn: grey speck of oat · Ni: urea toxicity at tips'],
  ],
)}
${bento(
  span(6, F('Nitrate Assimilation &amp; GS–GOGAT Cycle', r`$\text{NO}_3^- \xrightarrow{\text{NR (cytosol, Mo)}} \text{NO}_2^- \xrightarrow{\text{NiR (plastid, Fe)}} \text{NH}_4^+$<br>$\text{Glu} + \text{NH}_4^+ + \text{ATP} \xrightarrow{\text{GS}} \text{Gln} \xrightarrow{\text{GOGAT + 2-OG}} 2\,\text{Glu}$`, r`<b>NR</b> = nitrate reductase (NADH); <b>NiR</b> = nitrite reductase (reduced ferredoxin).`)),
  span(6, DEF('Symbiotic &amp; Free-Living Diazotrophs', r`<b>Symbiotic:</b> <i>Rhizobium / Bradyrhizobium</i> (legumes), <i>Frankia</i> (actinorhizal, e.g. <i>Alnus</i>), <i>Anabaena azollae</i> (water fern <i>Azolla</i>), <i>Nostoc</i> (<i>Cycas</i> coralloid roots).<br><b>Free-living:</b> <i>Azotobacter</i> (aerobic), <i>Clostridium</i> (anaerobic), <i>Azospirillum</i> (associative, grasses).<br><b>Nodulation steps:</b> Flavonoids → bacterial <i>nod</i> genes → Nod factors → root hair curling → infection thread → cortical division → bacteroid.`)),
)}

${h3(6, 'Phytohormones & Signal Transduction (3 PYQs)')}
${C(r`<p>Most plant hormones act by <b>ubiquitin-mediated relief of transcriptional repression</b>: the hormone serves as a "molecular glue" between a receptor (often an F-box protein) and a repressor, marking it for 26S proteasome degradation. Cytokinin and ethylene instead use <b>two-component histidine-kinase phosphorelay</b> cascades.</p>`)}
${MAP('Figure 6 — Phytohormone Signalling Modules & Roles', G.phytohormoneFlow, 'Growth-promoting hormones (Auxin, GA, Cytokinin) balance against stress and senescence hormones (ABA, Ethylene). High Auxin/Cytokinin ratio promotes roots; low ratio promotes shoots.')}
${T('Complete Phytohormone Reference Table (Precursor, Receptor, Repressor & Bioassay)',
  ['Hormone', 'Biosynthetic Precursor', 'Receptor / Repressor (Degraded)', 'Key Physiological Roles &amp; Bioassay'],
  [
    ['<b>Auxin (IAA)</b>', '<b>Tryptophan</b>', '<b>TIR1</b> (F-box) / <b>Aux/IAA</b> degraded', 'Apical dominance, lateral root initiation, parthenocarpy, phototropism. <i>Bioassay:</i> Avena coleoptile curvature test.'],
    ['<b>Gibberellin (GA₃)</b>', '<b>GGPP</b> (MEP pathway)', '<b>GID1</b> / <b>DELLA</b> proteins degraded', 'Bolting (rosette stems), breaks seed dormancy, induces <b>α-amylase in barley aleurone</b>. <i>Bioassay:</i> Dwarf pea/maize elongation.'],
    ['<b>Cytokinin</b>', '<b>AMP / ATP</b> (adenine)', '<b>AHK</b> (His-kinase) → AHP → <b>ARR</b>', 'Cell division (cytokinesis), delays senescence (<b>Richmond–Lang effect</b>), overcomes apical dominance. <i>Bioassay:</i> Tobacco callus / radish cotyledon.'],
    ['<b>Abscisic Acid (ABA)</b>', '<b>Violaxanthin</b> (C₄₀ carotenoid)', '<b>PYR/PYL/RCAR</b> inhibits PP2C → activates <b>SnRK2</b>', '<b>Stomatal closure</b> during drought, induces seed dormancy &amp; desiccation tolerance, inhibits GA-induced germination.'],
    ['<b>Ethylene (C₂H₄)</b>', '<b>Methionine</b> → SAM → ACC', '<b>ETR1</b> (ER) → inactivates <b>CTR1</b> → stabilizes <b>EIN2/EIN3</b>', '<b>Triple response</b> (short, thick, hooked hypocotyl), climacteric fruit ripening, abscission, epinasty, female flowers in cucurbits.'],
    ['<b>Brassinosteroids (BR)</b>', 'Campesterol (steroid)', '<b>BRI1/BAK1</b> (PM RLK) → activates <b>BZR1/BES1</b>', 'Cell elongation, xylem differentiation, pollen tube growth, stress tolerance.'],
    ['<b>Jasmonic Acid (JA)</b>', '<b>Linolenic acid</b> (C₁₈)', '<b>COI1</b> (F-box) / <b>JAZ</b> degraded → MYC2', 'Defense against <b>herbivores &amp; necrotrophic pathogens</b>; tendril coiling; pollen maturation.'],
    ['<b>Salicylic Acid (SA)</b>', 'Chorismate / Phenylalanine', '<b>NPR1</b> (monomerizes to nucleus)', 'Defense against <b>biotrophic pathogens</b>; triggers <b>Systemic Acquired Resistance (SAR)</b>; thermogenesis in arum lilies.'],
  ],
)}
${grid(2,
  box('key', 'Auxin–Cytokinin Organogenesis Rule (Skoog–Miller)', r`<p>In plant tissue culture (callus): <b>High Auxin : Low Cytokinin → Roots</b>. <b>Low Auxin : High Cytokinin → Shoots</b>. <b>Balanced (equal) → Undifferentiated Callus</b>. Synthetic auxins: <b>NAA, IBA</b> (rooting), <b>2,4-D</b> (broadleaf herbicide).</p>`),
  box('trap', 'PYQ Trap — Precursor Matching', r`<p>Auxin = <b>Tryptophan</b> · Ethylene = <b>Methionine</b> (via ACC synthase, inhibited by AVG; ACC oxidase needs O₂) · ABA = <b>Carotenoid</b> (epoxy-carotenoid) · GA = <b>Terpenoid (diterpene, C₂₀)</b> · Cytokinin = <b>Adenine derivative</b> (zeatin, kinetin) · JA = <b>Oxylipin (linolenic acid)</b>.</p>`),
)}

${h3(7, 'Photobiology, Photoperiodism & Plant Movements (4 PYQs)')}
${C(r`<p>Plants sense light quality, intensity, duration, and direction via specialized photoreceptors: <b>phytochromes</b> (red/far-red, chromophore = phytochromobilin), <b>cryptochromes</b> (blue/UV-A, FAD), <b>phototropins</b> (blue, FMN — phototropism &amp; stomatal opening), and <b>UVR8</b> (UV-B).</p>`)}
${MAP('Figure 7 — Phytochrome Pr (660 nm) ⇌ Pfr (730 nm) Absorption Spectra', G.phytochromePlot, 'Red light (660 nm) converts inactive cytosolic Pr into active nuclear Pfr, which targets PIFs for degradation to trigger photomorphogenesis. Far-red light (730 nm) rapidly converts Pfr back to Pr.')}
${bento(
  span(6, DEF('Photoperiodism &amp; Night-Break Rule', r`Plants actually measure the <b>length of the uninterrupted dark period (critical night length)</b>, not day length!<br>• <b>Short-Day Plants (SDP, e.g. rice, soybean, chrysanthemum):</b> require dark period &gt; critical night. A <b>red flash</b> in the middle of the night prevents flowering; a subsequent <b>far-red flash reverses it</b> (phytochrome control).<br>• <b>Long-Day Plants (LDP, e.g. wheat, spinach, <i>Arabidopsis</i>):</b> require dark period &lt; critical night. A red night break <i>induces</i> flowering.<br>• <b>Day-Neutral (DNP):</b> tomato, cucumber, maize.`)),
  span(6, DEF('Phytochrome Fluence Modes &amp; Vernalization', r`<b>VLFR</b> (very low fluence): non-photoreversible (e.g. seed germination). <b>LFR</b> (low fluence): classic <b>R/FR photoreversible</b> (lettuce seed germination, leaf unrolling). <b>HIR</b> (high irradiance): prolonged light, non-reversible (de-etiolation, anthocyanin). <b>Vernalization:</b> cold treatment (0–4 °C) required by winter annuals/biennials to flower; epigenetically silences <i>FLC</i> via H3K27me3.`)),
)}
${MATRIX('Plant Movements — Tropic (Directional) vs. Nastic (Non-Directional)',
  ['Category', 'Subtypes &amp; Stimulus', 'Mechanism / Example'],
  [
    ['<b>Tropic</b><br>(growth movement)', '<b>Phototropism</b> (light), <b>Gravitropism</b> (gravity), <b>Thigmotropism</b> (touch), <b>Hydrotropism</b> (water)', 'Differential cell elongation mediated by <b>PIN-driven auxin redistribution</b> (Cholodny–Went hypothesis). Root cap <b>statoliths</b> (amyloplasts) sense gravity.'],
    ['<b>Nastic</b><br>(stimulus direction independent)', '<b>Seismonasty</b> (mechanical shock), <b>Nyctinasty</b> (sleep movement / day–night), <b>Photonasty</b>, <b>Thermonasty</b>', 'Reversible <b>turgor changes in motor cells (pulvinus)</b> driven by K⁺/Cl⁻ fluxes. Example: <i>Mimosa pudica</i> folding (seismonasty), <i>Samanea</i>/legume leaves closing at dusk (nyctinasty).'],
  ],
)}

${h3(8, 'Abiotic & Biotic Stress Physiology')}
${C(r`<p>Plants experience osmotic, ionic, oxidative, and thermal stresses alongside constant microbial attack. Abiotic stress converges on <b>ABA signalling, ROS detoxification, and osmolyte accumulation</b>; biotic immunity operates via a two-tier receptor system (<b>PTI → ETI</b>) leading to systemic resistance (<b>SAR vs. ISR</b>).</p>`)}
${bento(
  span(6, DEF('Abiotic Stress Responses &amp; Osmolytes', r`<b>Drought &amp; Salinity:</b> ABA closes stomata; ionic stress ($\text{Na}^+$ toxicity) countered by <b>SOS pathway</b> (SOS3→SOS2→SOS1 $\text{Na}^+/\text{H}^+$ antiporter) &amp; vacuolar NHX1. <b>Compatible osmolytes:</b> <i>Proline, glycine betaine, mannitol, trehalose, raffinose</i> (protect proteins without disrupting enzymes).<br><b>Cold/Freezing:</b> <i>CBF/DREB</i> transcription factors induce <i>COR</i> genes; higher <b>unsaturated fatty acids</b> maintain membrane fluidity. <b>Heat:</b> <i>Heat Shock Proteins (HSP70/90)</i> act as molecular chaperones via HSF.`)),
  span(6, DEF('Biotic Stress — PTI, ETI, SAR &amp; ISR', r`<b>PTI (PAMP-Triggered Immunity):</b> Cell-surface PRRs (e.g. FLS2 binds flagellin) trigger ROS burst, callose deposition, MAPK cascade. <b>ETI (Effector-Triggered Immunity):</b> Intracellular <b>NBS-LRR (R) proteins</b> recognize pathogen effectors → strong <b>Hypersensitive Response (HR)</b> (localized programmed cell death).<br><b>SAR (Systemic Acquired Resistance):</b> Induced by biotrophs; <b>SA-dependent</b>, <i>PR-1</i> marker gene, mobile signal MeSA. <b>ISR (Induced Systemic Resistance):</b> Beneficial rhizobacteria; <b>JA/ET-dependent</b>.`)),
)}
${box('key', 'Reactive Oxygen Species (ROS) Detoxification Enzymes', r`<p>Superoxide ($\text{O}_2^{\bullet-}$) is converted to $\text{H}_2\text{O}_2$ by <b>SOD (Superoxide Dismutase)</b>; $\text{H}_2\text{O}_2$ is detoxified to $\text{H}_2\text{O}$ by <b>Catalase (CAT, peroxisome)</b> and <b>Ascorbate Peroxidase (APX, chloroplast/cytosol)</b> via the Halliwell–Asada (ascorbate–glutathione) cycle.</p>`)}

${h3(9, 'Secondary Metabolites — Pathways, Classes & Uses (10 PYQs)')}
${C(r`<p>Unlike primary metabolites, secondary metabolites are restricted to specific lineages and serve in <b>defense, pollination, and allelopathy</b>. GATE XL repeatedly tests <b>chemical class matching</b> (e.g. codeine = alkaloid, podophyllotoxin = lignan, resveratrol = stilbene, linamarin = cyanogenic glycoside, limonene = monoterpene) and <b>commercial/medicinal alkaloid sources</b>.</p>`)}
${T('High-Yield Secondary Metabolite Classification & Biosynthetic Origins',
  ['Major Class', 'Biosynthetic Pathway', 'Subclasses &amp; Diagnostic Compounds (Source / Commercial Use)'],
  [
    ['<b>Terpenoids</b><br>(C₅ isoprene units)', '<b>MVA</b> (cytosol: sesqui-, triterpenes)<br><b>MEP</b> (plastid: mono-, di-, tetraterpenes)', '<b>Monoterpenes (C₁₀):</b> <i>Limonene</i> (citrus), menthol, camphor, pyrethroids.<br><b>Sesquiterpenes (C₁₅):</b> <i>Artemisinin</i> (antimalarial), ABA, gossypol.<br><b>Diterpenes (C₂₀):</b> <i>Taxol/paclitaxel</i> (<i>Taxus brevifolia</i>, anticancer), gibberellins, phytol.<br><b>Triterpenes (C₃₀):</b> Sterols, saponins, azadirachtin (neem). <b>Tetraterpenes (C₄₀):</b> Carotenoids. <b>Polyterpene:</b> Natural rubber (<i>Hevea</i>).'],
    ['<b>Phenolics</b><br>(aromatic rings)', '<b>Shikimate pathway</b> (Phe/Tyr → PAL enzyme) &amp; malonate', '<b>Lignans:</b> <i>Podophyllotoxin</i> (anticancer/etoposide precursor). <b>Stilbenes:</b> <i>Resveratrol</i> (grape/phytoalexin). <b>Coumarins:</b> Umbelliferone, scopoletin. <b>Flavonoids:</b> Flavones (luteolin), flavonols (quercetin), anthocyanins (vacuolar pH-dependent pigments). <b>Lignin:</b> Structural wood polymer. <b>Tannins:</b> Hydrolyzable/condensed (anti-herbivore).'],
    ['<b>Alkaloids</b><br>(N-containing, basic)', 'Amino acids (Tyr, Trp, Lys, Orn, Phe)', '<b>Codeine &amp; Morphine:</b> <i>Papaver somniferum</i> (opium poppy; analgesic/antitussive).<br><b>Quinine:</b> <i>Cinchona officinalis</i> (bark; antimalarial). <b>Atropine:</b> <i>Atropa belladonna</i> (anticholinergic).<br><b>Vincristine &amp; Vinblastine:</b> <i>Catharanthus roseus</i> (anticancer/leukemia).<br><b>Reserpine:</b> <i>Rauvolfia serpentina</i> (antihypertensive). <b>Colchicine:</b> <i>Colchicum autumnale</i> (mitotic spindle inhibitor). <b>Caffeine:</b> <i>Coffea</i>. <b>Nicotine:</b> <i>Nicotiana</i>.'],
    ['<b>Cyanogenic Glycosides</b>', 'Amino acid derivatives', '<b>Linamarin</b> (cassava), <b>amygdalin</b> (almond), <b>dhurrin</b> (sorghum) — release toxic HCN upon tissue disruption (defense).'],
    ['<b>Glucosinolates</b>', 'Amino acid (S + N containing)', 'Mustard oil glycosides (Brassicaceae); hydrolyzed by <b>myrosinase</b> to pungent isothiocyanates (sinigrin, sulforaphane).'],
  ],
)}

${h3(10, 'Plant Pathology, Parasitic Plants & Fungicides (16 PYQs)')}
${C(r`<p>Disease requires the <b>disease triangle</b> (virulent pathogen + susceptible host + favorable environment). GATE XL Pathology questions are dominated by <b>disease → causal organism matching tables</b>, <b>parasitic angiosperm classification</b> (stem vs. root; total vs. partial), and <b>systemic vs. contact fungicides</b>.</p>`)}
${T('High-Yield Plant Diseases & Causal Organisms (GATE XL Repeat Hits)',
  ['Crop &amp; Disease Name', 'Causal Organism', 'Pathogen Group', 'Key Diagnostic Symptom / Note'],
  [
    ['<b>Red rot of sugarcane</b>', '<i>Colletotrichum falcatum</i>', 'Fungus (Deutero/Asco)', 'Reddened internal pith with <b>white transverse bands</b>; alcoholic odor'],
    ['<b>Tikka disease of groundnut</b>', '<i>Cercospora personata / arachidicola</i>', 'Fungus (Ascomycete)', 'Dark brown/black circular leaf spots with yellow halo'],
    ['<b>Late blight of potato</b>', '<i>Phytophthora infestans</i>', '<b>Oomycete</b> (NOT true fungus!)', 'Irish Famine (1845); water-soaked lesions, white downy growth'],
    ['<b>Early blight of potato</b>', '<i>Alternaria solani</i>', 'Fungus', 'Concentric ring ("target-board" / bull’s-eye) lesions'],
    ['<b>White rust of mustard</b>', '<i>Albugo candida</i>', '<b>Oomycete</b>', 'White chalky pustules; <b>staghead</b> inflorescence hypertrophy'],
    ['<b>Clubroot of crucifers</b>', '<i>Plasmodiophora brassicae</i>', 'Protist (Rhizaria)', 'Swollen, distorted club-shaped roots; acidic soil favors it'],
    ['<b>Black stem rust of wheat</b>', '<i>Puccinia graminis tritici</i>', 'Fungus (Basidiomycete)', 'Heteroecious (wheat + barberry); 5 spore stages (u, t, b, p, a)'],
    ['<b>Loose smut of wheat</b>', '<i>Ustilago tritici</i>', 'Fungus (Basidiomycete)', 'Internally seed-borne; black powdery spore mass replaces grain'],
    ['<b>Blast of rice</b>', '<i>Magnaporthe oryzae</i>', 'Fungus (Ascomycete)', 'Diamond/spindle-shaped lesions with grey center'],
    ['<b>Brown spot of rice</b>', '<i>Bipolaris oryzae</i>', 'Fungus', 'Bengal Famine (1943); oval brown spots on leaves/glumes'],
    ['<b>Downy mildew of pearl millet</b>', '<i>Sclerospora graminicola</i>', 'Oomycete', '"Green ear" disease; phyllody of inflorescence'],
    ['<b>Citrus canker</b>', '<i>Xanthomonas citri</i>', 'Bacterium (Gram −)', 'Corky, crater-like raised lesions with yellow halo'],
    ['<b>Crown gall</b>', '<i>Agrobacterium tumefaciens</i>', 'Bacterium (Ti plasmid)', 'Natural genetic engineer; transfers T-DNA → auxin/cytokinin tumors'],
    ['<b>Bacterial wilt of tomato</b>', '<i>Ralstonia solanacearum</i>', 'Bacterium', 'Vascular plugging; ooze test shows milky bacterial streaming'],
    ['<b>Tobacco Mosaic / Bunchy top</b>', 'TMV / BBTV', 'RNA / DNA Virus', 'TMV: ssRNA helical rod; Banana Bunchy Top: aphid-transmitted'],
  ],
)}
${grid(2,
  MATRIX('Parasitic Flowering Plants (4 Classic Categories)',
    ['Parasite Type', 'Examples (Memorize!)', 'Host Attachment'],
    [
      ['<b>Total (Holo) Stem</b>', '<b><i>Cuscuta</i> (Dodder)</b>', 'Achlorophyllous yellow twiner; haustoria'],
      ['<b>Partial (Hemi) Stem</b>', '<b><i>Viscum</i>, <i>Loranthus</i></b> (Mistletoe)', 'Green (photosynthetic); takes water/minerals'],
      ['<b>Total (Holo) Root</b>', '<b><i>Orobanche</i>, <i>Rafflesia</i>, <i>Balanophora</i></b>', 'Achlorophyllous; attacks roots (e.g. mustard)'],
      ['<b>Partial (Hemi) Root</b>', '<b><i>Striga</i> (Witchweed), <i>Santalum</i> (Sandalwood)</b>', 'Green; attacks monocot/tree roots'],
    ],
  ),
  box('trap', 'Systemic vs. Contact Fungicides (PYQ Favorite)', r`<p><b>Systemic (absorbed &amp; translocated inside plant):</b> <b>Carbendazim</b> (Bavistin), <b>Benomyl</b>, <b>Metalaxyl</b> (oomycetes — inhibits RNA Pol I), <b>Carboxin / Oxycarboxin</b> (smuts/rusts), <b>Triadimefon</b>, <b>Azoxystrobin</b> (QoI).<br><b>Contact / Protectant (surface only):</b> <b>Bordeaux mixture</b> ($\text{CuSO}_4 + \text{Ca(OH)}_2$, 1st fungicide by Millardet), <b>Mancozeb</b>, <b>Zineb</b>, <b>Captan</b>, <b>Thiram</b>, elemental sulfur.<br><b>Bio-control:</b> <i>Trichoderma viride</i>, <i>Pseudomonas fluorescens</i>.</p>`),
)}

${h3(11, 'Economic Botany — High-Yield Crops, Products & Sources (10 PYQs)')}
${T('Economic Plant Species, Families, Parts Used & Commercial Products',
  ['Category', 'Plant Species (Botanical Name)', 'Family', 'Part Used &amp; Main Commercial Product'],
  [
    ['<b>Fibres</b>', '<i>Gossypium arboreum / hirsutum</i> (Cotton)', 'Malvaceae', 'Epidermal seed-coat hairs (lint) → textile fibre'],
    ['<b>Fibres</b>', '<i>Corchorus capsularis</i> (Jute) · <i>Linum usitatissimum</i> (Flax)', 'Malvaceae · Linaceae', 'Phloem (bast) fibres → gunny bags / linen'],
    ['<b>Timber</b>', '<i>Dalbergia sissoo</i> (Shisham) · <i>Tectona grandis</i> (Teak)', 'Fabaceae · Lamiaceae', 'Heartwood → high-grade furniture &amp; construction timber'],
    ['<b>Timber</b>', '<i>Shorea robusta</i> (Sal) · <i>Cedrus deodara</i> (Deodar)', 'Dipterocarpaceae · Pinaceae', 'Hardwood / gymnosperm timber (railway sleepers)'],
    ['<b>Rubber</b>', '<i>Hevea brasiliensis</i> (Para rubber)', 'Euphorbiaceae', 'Laticifer milky latex → <i>cis</i>-1,4-polyisoprene rubber'],
    ['<b>Essential Oils</b>', '<i>Pelargonium graveolens</i> (Geranium) · <i>Cymbopogon</i> (Lemongrass)', 'Geraniaceae · Poaceae', 'Leaves/stems → perfumery &amp; aromatherapy essential oil'],
    ['<b>Essential Oils</b>', '<i>Santalum album</i> (Sandalwood) · <i>Lavandula</i> (Lavender)', 'Santalaceae · Lamiaceae', 'Heartwood / flower → fragrant essential oil'],
    ['<b>Spices</b>', '<i>Piper nigrum</i> (Black pepper) · <i>Curcuma longa</i> (Turmeric)', 'Piperaceae · Zingiberaceae', 'Unripe fruit (piperine) · Rhizome (curcumin)'],
    ['<b>Spices</b>', '<i>Syzygium aromaticum</i> (Clove) · <i>Crocus sativus</i> (Saffron)', 'Myrtaceae · Iridaceae', 'Dried flower bud (eugenol) · Dried stigma/style (crocin)'],
    ['<b>Beverages</b>', '<i>Coffea arabica</i> · <i>Camellia sinensis</i> · <i>Theobroma cacao</i>', 'Rubiaceae · Theaceae · Malvaceae', 'Roasted seed (caffeine) · Leaf (theine) · Seed (theobromine)'],
    ['<b>Medicinal</b>', '<i>Digitalis purpurea</i> · <i>Withania somnifera</i> · <i>Artemisia annua</i>', 'Plantaginaceae · Solanaceae · Asteraceae', 'Digitoxin (cardiac) · Withanolides · Artemisinin'],
  ],
)}

${h3(12, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Water Potential &amp; Flow Direction (NAT)', r`<p>Two adjacent plant cells A and B have osmotic potential and pressure potential: Cell A ($\Psi_s = -1.2\text{ MPa},\ \Psi_p = +0.5\text{ MPa}$) and Cell B ($\Psi_s = -0.9\text{ MPa},\ \Psi_p = +0.1\text{ MPa}$). Compute $\Psi_w$ of each cell and determine the direction of net water flow.</p><p><b>Solution:</b> Using $\Psi_w = \Psi_s + \Psi_p$:<br>$\Psi_{w,A} = -1.2 + 0.5 = -0.7\text{ MPa}$<br>$\Psi_{w,B} = -0.9 + 0.1 = -0.8\text{ MPa}$<br>Water always moves from <b>higher</b> (less negative) $\Psi_w$ to <b>lower</b> (more negative) $\Psi_w$. Since $-0.7 \gt -0.8$, water flows from <b>Cell A → Cell B</b> (gradient $\Delta\Psi_w = 0.1\text{ MPa}$).</p>`, r`Answer: $\Psi_{w,A}=-0.7\text{ MPa}$, $\Psi_{w,B}=-0.8\text{ MPa}$; flow <b>A → B</b>`),
  ex('Example 2 · Endosperm vs. MMC Ploidy (GATE XL 2026 NAT)', r`<p>If an endosperm cell of a typical diploid angiosperm species has $15$ chromosomes, find the number of chromosomes in a microspore mother cell (MMC) of the same species.</p><p><b>Solution:</b> In a typical angiosperm (<i>Polygonum</i>-type embryo sac), the endosperm is formed by triple fusion (1 sperm $n$ + 2 polar nuclei $n+n$) and is therefore <b>triploid ($3n$)</b>.<br>$3n = 15 \implies n = 5$.<br>A microspore mother cell (MMC) is a diploid sporophytic cell ($2n$). Therefore, $\text{MMC} = 2n = 2 \times 5 = 10$.</p>`, r`Answer: <b>10 chromosomes</b>`),
)}
${grid(2,
  ex('Example 3 · ABC Floral Mutant Patterning (GATE XL 2026 MCQ)', r`<p>Which class(es) of genes, when deleted in <i>Arabidopsis</i>, result in <b>sepals in all four floral whorls</b> (Se–Se–Se–Se)?</p><p><b>Solution:</b> Under the ABC model, whorl 1 = A (Sepal), whorl 2 = A+B (Petal), whorl 3 = B+C (Stamen), whorl 4 = C (Carpel). Remember <b>A ⊣ C</b> mutual antagonism. Deleting <b>both B and C</b> leaves only Class A active in whorls 1 &amp; 2, and allows Class A to expand into whorls 3 &amp; 4 (no C to repress it). All four whorls express only A (+E) → <b>Sepal–Sepal–Sepal–Sepal</b>.</p>`, r`Answer: <b>Both Class B and Class C genes deleted</b>`),
  ex('Example 4 · Biological N₂ Fixation ATP Cost (NAT)', r`<p>Calculate the minimum moles of ATP hydrolyzed by nitrogenase to reduce $3\text{ moles}$ of atmospheric $\text{N}_2$ into $\text{NH}_3$, and state how many moles of $\text{NH}_3$ and $\text{H}_2$ are produced.</p><p><b>Solution:</b> Balanced nitrogenase reaction per $1\text{ mol N}_2$:<br>$\text{N}_2 + 8\text{H}^+ + 8\text{e}^- + 16\text{MgATP} \to 2\text{NH}_3 + \text{H}_2 + 16\text{MgADP} + 16\text{P}_i$.<br>For $3\text{ mol N}_2$: $\text{ATP} = 3 \times 16 = 48\text{ mol}$; $\text{NH}_3 = 3 \times 2 = 6\text{ mol}$; $\text{H}_2 = 3 \times 1 = 3\text{ mol}$.</p>`, r`Answer: <b>48 mol ATP</b> · <b>6 mol NH₃</b> · <b>3 mol H₂</b>`),
)}
${grid(2,
  ex('Example 5 · Osmotic Potential &amp; Photoperiodism (MSQ)', r`<p>A $0.1\text{ M}$ aqueous sucrose solution ($i=1$) is held at $27^\circ\text{C}$ ($300\text{ K}$) in an open beaker ($\Psi_p = 0$). Compute $\Psi_w$ ($R = 0.00831\text{ L·MPa·mol}^{-1}\text{·K}^{-1}$). Also predict whether an SDP flowers if its long night is interrupted by a red flash followed immediately by a far-red flash.</p><p><b>Solution:</b> $\Psi_s = -iCRT = -(1)(0.1)(0.00831)(300) = -0.2493\text{ MPa}$. Open beaker $\implies \Psi_p = 0 \implies \Psi_w = -0.2493\text{ MPa}$.<br>For the SDP: R flash converts Pr → Pfr (inhibits SDP); immediate FR flash reverts Pfr → Pr, <b>cancelling</b> the red break → SDP <b>flowers</b>.</p>`, r`Answer: $\Psi_w \approx \mathbf{-0.25\text{ MPa}}$ · SDP <b>flowers</b>`),
  ex('Example 6 · Secondary Metabolite &amp; Disease Matching (MCQ)', r`<p>Match Group I with Group II:<br>(P) Codeine · (Q) Podophyllotoxin · (R) Resveratrol · (S) Linamarin · (T) Limonene<br>Classes: (1) Flavones · (2) Alkaloids · (3) Lignans · (4) Monoterpenes · (5) Cyanogenic glycosides · (6) Stilbenes</p><p><b>Solution:</b> Codeine (opium) → <b>Alkaloid (2)</b>; Podophyllotoxin (anticancer) → <b>Lignan (3)</b>; Resveratrol (grape phytoalexin) → <b>Stilbene (6)</b>; Linamarin (cassava, HCN) → <b>Cyanogenic glycoside (5)</b>; Limonene (C₁₀ citrus oil) → <b>Monoterpene (4)</b>.</p>`, r`Answer: <b>P-2, Q-3, R-6, S-5, T-4</b>`),
)}

${h3(13, 'Last-Minute Exam-Hall Checklist')}
${PTS('Rapid-Fire Recall — Must Know Cold Before GATE XL', [
  r`<b>Systematics traps:</b> Gynobasic style = <b>Lamiaceae</b>; oblique septum + swollen placenta = <b>Solanaceae</b>; replum + tetradynamous = <b>Brassicaceae</b>; lodicules + caryopsis = <b>Poaceae</b>; cyathium = <b>Euphorbiaceae</b>.`,
  r`<b>Anatomy clues:</b> Dicot stem = starch sheath + conjoint/collateral/<b>open</b> + endarch + medullary rays. Root = <b>radial + exarch</b> + Casparian strip (suberin, blocks apoplast). Monocot anomaly = <i>Dracaena</i>.`,
  r`<b>ABCDE model &amp; ploidy:</b> Whorls Se(AE), Pe(ABE), St(BCE), Ca(CE); delete B+C → all sepals. Typical endosperm = <b>3n</b>, MMC = <b>2n</b>, microspore/egg = <b>n</b>.`,
  r`<b>Water &amp; N₂ fixation:</b> $\Psi_w = \Psi_s + \Psi_p$, $\Psi_s = -iCRT$; water flows high → low $\Psi_w$. Nitrogenase needs <b>16 ATP, 8e⁻, 8H⁺ per N₂</b>; leghemoglobin buffers O₂.`,
  r`<b>Hormones &amp; light:</b> Auxin (Trp, TIR1), GA (GGPP, GID1/DELLA), Cytokinin (adenine, AHK), ABA (carotenoid, PYR/PYL→SnRK2), Ethylene (Met, ETR1→CTR1 off). Red (660 nm) Pr→Pfr; Far-Red (730 nm) Pfr→Pr.`,
  r`<b>Pathology &amp; parasites:</b> Late blight/white rust = <b>Oomycetes</b>. Red rot = <i>Colletotrichum falcatum</i>. Total stem = <i>Cuscuta</i>; partial stem = <i>Viscum/Loranthus</i>; total root = <i>Orobanche</i>; partial root = <i>Striga</i>. Carbendazim/metalaxyl = systemic.`,
])}
{{CTA}}`
