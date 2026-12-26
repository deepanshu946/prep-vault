// GATE XL Zoology Ch 01: Animal Diversity & Behaviour
// Build and lint: node tools/notes/build_sheet.mjs bio/animal-diversity-behaviour --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-animal-diversity-behaviour.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  title: 'Animal Diversity & Behaviour',
  theme: 'rose',
  lede: 'A complete GATE XL4 Zoology revision sheet uniting metazoan phylogeny, comparative anatomy (symmetry, coelom, larval forms, excretory & circulatory evolution), and quantitative ethology (Tinbergen’s four questions, Hamilton’s rule $rB > C$, optimal foraging, mating systems, and ESS game theory).',
  refs: ['Hickman · Integrated Principles of Zoology', 'Campbell Biology · Animal Diversity & Behaviour', 'Alcock · Animal Behavior'],
  scope: 'classification & phylogeny · non-chordate & chordate phyla · comparative organs & larvae · innate vs learned behaviour · kin selection · foraging, mating systems & ESS.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '22 PYQs (2016–2026)'],
  ['Subtopic Split', 'Classification 12 (55%) · Behaviour 10 (45%)'],
  ['Format', '86% MCQ (19) · 14% MSQ (3)'],
  ['Section', 'GATE XL4 · Zoology · Ch 01'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Evolutionary body plans constrain organ systems and neural hardware, which in turn shape proximate mechanisms and ultimate fitness strategies in animal behaviour.')}

${h3(1, 'Basis of Animal Classification & Body Plans')}
${C(r`<p>Modern animal taxonomy relies on <b>five foundational body-plan axes</b>: level of organization (cellular → tissue → organ → organ system), symmetry, germ layers (diploblastic vs triploblastic), body cavity (coelom), and cleavage/blastopore fate (protostome vs deuterostome). Understanding these axes lets you deduce the phylum of almost any unfamiliar organism.</p>`)}
${MAP('Metazoan Phylogeny: Parazoa, Radiata, Protostomes & Deuterostomes', G.metazoanPhylogeny, 'Protostomes split into Lophotrochozoa (trochophore larva / lophophore) and Ecdysozoa (moulting via ecdysone). Deuterostomes include Echinodermata, Hemichordata, and Chordata.')}
${MAP('Triploblastic Body-Cavity Plans (Cross-Sections)', G.coelomTypes, 'Only eucoelomates have a true coelom completely lined by mesoderm and suspended by mesenteries. Note that Echinodermata and Chordata are enterocoelomates, while Annelida, Mollusca, and Arthropoda are schizocoelomates.')}
${bento(
  span(6, DEF('Symmetry Axes', r`<b>Asymmetry:</b> Porifera (most sponges). <b>Radial:</b> Cnidaria, Ctenophora, and <i>adult</i> Echinodermata (secondary pentaradial; larvae are bilateral!). <b>Bilateral:</b> Platyhelminthes through Chordata (except adult echinoderms); linked to <b>cephalization</b>.`)),
  span(6, DEF('Segmentation (Metamerism)', r`True <b>metameric segmentation</b> (serial repetition of organs/somites) occurs in three phyla only: <b>Annelida</b>, <b>Arthropoda</b>, and <b>Chordata</b>. Tapeworms (Platyhelminthes) show <i>pseudometamerism</i> (proglottids bud from the neck, not true embryonic somites).`)),
)}
${T('Protostomes vs Deuterostomes — High-Yield Comparison',
  ['Feature', 'Protostomes (Lophotrochozoa + Ecdysozoa)', 'Deuterostomes'],
  [
    ['<b>Blastopore fate</b>', 'Becomes the <b>mouth</b> first', 'Becomes the <b>anus</b> first; mouth forms second'],
    ['<b>Cleavage pattern</b>', '<b>Spiral</b> and <b>determinate</b> (mosaic)', '<b>Radial</b> and <b>indeterminate</b> (regulative)'],
    ['<b>Coelom formation</b>', '<b>Schizocoelous</b> (splitting of mesodermal mass)', '<b>Enterocoelous</b> (outpocketing of archenteron)'],
    ['<b>Major phyla</b>', 'Annelida, Mollusca, Arthropoda, Nematoda', 'Echinodermata, Hemichordata, Chordata'],
  ],
)}

${h3(2, 'Non-Chordate Phyla I — Porifera to Aschelminthes')}
${C(r`<p>Early diverging phyla illustrate the transition from loosely aggregated choanocytes (sponges) to nerve-net eumetazoans (cnidarians/ctenophores) and the first bilateral triploblasts (flatworms and roundworms).</p>`)}
${T('Lower Metazoan Phyla — Diagnostic Features & Larvae',
  ['Phylum', 'Organization / Coelom', 'Hallmark Structures', 'Excretion / Respiration', 'Key Larva & Examples'],
  [
    ['<b>Porifera</b><br>(Sponges)', 'Cellular level<br>Asymmetrical<br>Acoelomate', '<b>Choanocytes</b> (collar cells), ostia → spongocoel → osculum, <b>canal system</b> (ascon/sycon/leucon), spicules or spongin', 'Diffusion across body surface; intracellular digestion', '<b>Amphiblastula</b>, <b>Parenchymula</b><br><i>Sycon, Spongilla, Euplectella</i>'],
    ['<b>Cnidaria</b><br>(Coelenterata)', 'Tissue level<br>Radial, Diploblastic<br>GVC (incomplete gut)', '<b>Cnidoblasts</b> (nematocysts), <b>metagenesis</b> (polyp ↔ medusa), diffuse nerve net, statocysts', 'Diffusion; extracellular + intracellular digestion', '<b>Planula</b> larva<br><i>Hydra, Obelia, Physalia, Aurelia</i>'],
    ['<b>Ctenophora</b><br>(Comb jellies)', 'Tissue level<br>Biradial, Diploblastic', '8 ciliary <b>comb plates</b> (locomotion), <b>bioluminescence</b>, colloblasts (no nematocysts)', 'Diffusion; complete gut with anal pores', '<b>Cydippid</b> larva<br><i>Pleurobrachia, Ctenoplana</i>'],
    ['<b>Platyhelminthes</b><br>(Flatworms)', 'Organ level<br>Bilateral, Triploblastic<br><b>Acoelomate</b>', 'Dorsoventrally flattened, tegument (parasites), hooks & suckers, high regeneration (<i>Planaria</i>)', '<b>Flame cells</b> (protonephridia); osmoregulation & excretion', '<b>Miracidium, Sporocyst, Redia, Cercaria</b> (<i>Fasciola</i>); Hexacanth (<i>Taenia</i>)'],
    ['<b>Aschelminthes</b><br>(Nematoda)', 'Organ-system<br>Bilateral, Triploblastic<br><b>Pseudocoelomate</b>', 'Cylindrical unsegmented body, collagenous <b>cuticle</b>, muscular pharynx, complete gut, sexual dimorphism', '<b>Renette cells</b> / H-shaped excretory canal; no respiratory/circulatory system', 'Rhabditiform / Filariform larva<br><i>Ascaris, Wuchereria, Ancylostoma</i>'],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Canal Systems in Sponges', r`<p>Complexity increases surface area of choanocyte chambers: <b>Asconoid</b> (<i>Leucosolenia</i>) → <b>Syconoid</b> (<i>Sycon</i>) → <b>Leuconoid</b> (<i>Spongilla</i>, most efficient pumping).</p>`),
  box('trap', 'Trap — Tapeworm Segmentation', r`<p>Students often mark <i>Taenia</i> as segmented in GATE XL PYQs. It is <b>pseudometameric</b> (strobilation); only <b>Annelida, Arthropoda, and Chordata</b> have true metameric segmentation.</p>`),
)}

<!--pb-->
${h3(3, 'Non-Chordate Phyla II — Annelida to Hemichordata')}
${C(r`<p>The coelomate invertebrates include the three largest animal phyla — <b>Arthropoda</b> (largest overall), <b>Mollusca</b> (second largest), and <b>Annelida</b> — plus the deuterostome echinoderms and hemichordates that bridge toward chordates.</p>`)}
${T('Coelomate Non-Chordates — Organ Systems & Representative Classes',
  ['Phylum', 'Body Plan & Coelom', 'Circulatory / Respiratory', 'Excretory Organ', 'Larvae & Signature Examples'],
  [
    ['<b>Annelida</b><br>(Segmented worms)', 'True <b>metamerism</b><br>Schizocoelomate<br>Hydrostatic skeleton', '<b>Closed</b> circulation (haemoglobin in plasma); cutaneous respiration (parapodia gills in polychaetes)', '<b>Metanephridia</b> (paired per segment)', '<b>Trochophore</b> larva<br><i>Nereis</i> (dioecious), <i>Pheretima</i>, <i>Hirudinaria</i>'],
    ['<b>Arthropoda</b><br>(Jointed legs)', 'Chitinous exoskeleton<br>Haemocoel (reduced coelom)<br>Metameric', '<b>Open</b> circulation (haemolymph, ostia). Resp: <b>gills</b> (crustaceans), <b>book gills</b> (<i>Limulus</i>), <b>book lungs</b> (spiders/scorpions), <b>trachea</b> (insects)', '<b>Malpighian tubules</b> (insects), <b>Green/antennal glands</b> (crustaceans), <b>Coxal glands</b> (arachnids)', '<b>Nauplius, Zoea</b> (crustaceans); caterpillar/pupa (holometabolous)<br><i>Apis, Bombyx, Limulus, Scorpion</i>'],
    ['<b>Mollusca</b><br>(Soft-bodied)', 'Unsegmented: head, muscular foot, visceral hump + <b>mantle</b>', '<b>Open</b> (except <b>Cephalopoda: closed!</b>); <b>ctenidia</b> (feather-like gills) + haemocyanin (Cu)', '<b>Metanephridia</b> (Organ of Bojanus; Keber’s organ in bivalves)', '<b>Trochophore</b>, <b>Veliger</b>, <b>Glochidium</b> (freshwater bivalves)<br><i>Pila, Sepia, Octopus, Loligo</i>'],
    ['<b>Echinodermata</b><br>(Spiny-skinned)', 'Enterocoelomate<br><b>Larva: bilateral</b><br><b>Adult: pentaradial</b>', '<b>Water vascular system</b> (madreporite → ring canal → tube feet) for locomotion, feeding & gas exchange; reduced haemal system', 'No specialized excretory organ (diffusion via tube feet/papulae)', '<b>Bipinnaria, Brachiolaria</b> (starfish), <b>Auricularia</b> (holothurian), <b>Pluteus</b> (urchin)'],
    ['<b>Hemichordata</b><br>(Acorn worms)', 'Enterocoelomate<br>Proboscis, collar, trunk', '<b>Open</b> circulation; pharyngeal gill slits for respiration', '<b>Proboscis gland</b>', '<b>Tornaria</b> larva<br><i>Balanoglossus, Saccoglossus</i>'],
  ],
)}
${bento(
  span(6, box('key', 'Arthropod Subphyla & Respiratory PYQ Magnet', r`<p><b>Chelicerata:</b> <i>Limulus</i> (book gills), spiders/scorpions (<b>book lungs</b>).<br><b>Crustacea:</b> prawns/crabs (gills, green glands).<br><b>Hexapoda (Insecta):</b> tracheal system, Malpighian tubules.<br><b>Myriapoda:</b> centipedes (1 pair legs/seg), millipedes (2 pairs/seg).</p>`)),
  span(6, box('trap', 'Common "NOT an Arthropod" Traps', r`<p>Watch out for common names ending in "fish" or "worm" or resembling insects: <b>Silverfish</b> (<i>Lepisma</i>) IS an insect; <b>Peripatus</b> is <b>Onychophora</b> (connecting link Annelida–Arthropoda); <b>Centipede/Millipede</b> are arthropods; <b>Earthworm/Leech</b> are annelids; <b>Cuttlefish/Devilfish</b> are molluscs; <b>Starfish</b> is echinoderm.</p>`)),
)}

${h3(4, 'Master Comparative Matrix — Non-Chordates at a Glance')}
${MATRIX('High-Yield GATE XL Matching Table (Phylum × System)',
  ['Organ / Feature', 'Matching Phylum / Group', 'GATE XL Memory Hook'],
  [
    ['<b>Book lungs</b>', 'Arachnida (Arthropoda) — Scorpion, Spider', 'Lamellar air-filled sacs inside opisthosoma (PYQ 2023)'],
    ['<b>Book gills</b>', 'Merostomata (Arthropoda) — <i>Limulus</i>', 'Living fossil horseshoe crab'],
    ['<b>Flame cells (Protonephridia)</b>', 'Platyhelminthes (also Rotifera, <i>Amphioxus</i>)', 'Flickering cilia drive osmoregulation'],
    ['<b>Malpighian tubules</b>', 'Insecta / Arachnida (Arthropoda)', 'Uric acid excretion (water conservation)'],
    ['<b>Green (antennal) glands</b>', 'Crustacea (Arthropoda) — Prawn', 'At base of antennae'],
    ['<b>Proboscis gland</b>', 'Hemichordata — <i>Balanoglossus</i>', 'Single glomerulus in proboscis'],
    ['<b>Water vascular system</b>', 'Echinodermata — Starfish, Sea urchin', 'Tube feet + madreporite + calcareous ossicles'],
    ['<b>Radula (rasping organ)</b>', 'Mollusca (absent in Bivalvia!)', 'Chitinous ribbon for scraping algae'],
    ['<b>Closed circulation exception</b>', 'Cephalopoda (<i>Octopus, Sepia, Loligo</i>)', 'Active predators need high blood pressure'],
  ],
)}

${h3(5, 'Chordata — Hallmarks, Protochordates & Vertebrate Diversity')}
${C(r`<p>Every chordate exhibits <b>four diagnostic hallmarks</b> at some stage of its life cycle, plus a ventral heart and endostyle (homologue of the thyroid gland). Vertebrates add a cranium, vertebral column, and neural crest cells.</p>`)}
${MAP('Diagnostic Chordate Body Plan', G.chordateHallmarks, 'Unlike non-chordates (ventral solid nerve cord, dorsal heart), chordates have a dorsal hollow nerve cord, a stiff notochord beneath it, pharyngeal gill slits, and a muscular post-anal tail.')}
${T('Chordate Subphyla & Major Vertebrate Classes',
  ['Taxon', 'Notochord / Skeleton', 'Heart & Circulation', 'Respiration & Excretion', 'Key Distinguishing Features'],
  [
    ['<b>Urochordata</b><br>(Tunicates)', 'Notochord in <b>larval tail only</b> (retrogressive metamorphosis)', 'Open, reversible-flow heart', 'Pharyngeal slits; neural gland', 'Tunic of tunicin (cellulose); <i>Ascidia, Salpa</i>'],
    ['<b>Cephalochordata</b><br>(Lancelets)', 'Notochord head-to-tail <b>persists lifelong</b>', 'Closed, no true heart (contractile vessels)', 'Pharyngeal slits; protonephridia (solenocytes)', 'Wheel organ, myomeres; <i>Branchiostoma (Amphioxus)</i>'],
    ['<b>Cyclostomata</b><br>(Jawless fish)', 'Persistent notochord; cartilaginous cranium', '2-chambered heart, single circulation', '6–15 pairs gill slits; mesonephric kidney', 'No jaws or paired fins; <i>Petromyzon</i> (lamprey, anadromous), <i>Myxine</i>'],
    ['<b>Chondrichthyes</b><br>(Cartilaginous)', 'Cartilaginous endoskeleton; <b>placoid scales</b>', '2-chambered heart', '5–7 pairs gills (no operculum); <b>ureotelic</b>', 'Ventral mouth, no swim bladder, claspers; <i>Scoliodon, Torpedo</i>'],
    ['<b>Osteichthyes</b><br>(Bony fish)', 'Bony skeleton; cycloid/ctenoid scales', '2-chambered heart', '4 pairs gills with <b>operculum</b>; <b>ammonotelic</b>', 'Terminal mouth, <b>swim bladder</b>; <i>Labeo, Exocoetus, Hippocampus</i>'],
    ['<b>Amphibia</b>', 'Bony; moist scaleless skin with mucous glands', '<b>3-chambered</b> (2A + 1V); incomplete double', 'Gills (larva), lungs/skin (adult); <b>ureotelic</b>', '3-chambered heart, tympanum, external fertilization; <i>Rana, Salamandra</i>'],
    ['<b>Reptilia</b>', 'Bony; dry cornified epidermal scales/scutes', '<b>3-chambered*</b> (*Crocodilia: <b>4-chambered</b> + <b>Foramen of Panizza</b>)', 'Lungs only; <b>uricotelic</b>', 'Amniote cleidoic egg, internal fertilization; <i>Chelone, Naja, Crocodylus</i>'],
    ['<b>Aves</b><br>(Birds)', 'Pneumatic (hollow) bones; feathers; keel sternum', '<b>4-chambered</b>; complete double (right aortic arch)', 'Lungs + <b>air sacs</b> (unidirectional flow); <b>uricotelic</b>', 'Endothermic, oil gland at tail base, no urinary bladder; <i>Corvus, Struthio</i>'],
    ['<b>Mammalia</b>', 'Bony; hair, diaphragm, 7 cervical vertebrae (most)', '<b>4-chambered</b>; complete double (left aortic arch)', 'Alveolar lungs; <b>ureotelic</b>', 'Mammary glands, enucleated RBCs (except camel/llama), pinna; <i>Ornithorhynchus, Macropus</i>'],
  ],
)}

<!--pb-->
${h3(6, 'Vertebrate Circulatory Evolution, Excretion & Indian Endemics')}
${MAP('Evolution of Vertebrate Heart Chambers & Circulation', G.circulatoryHearts, 'Transition from aquatic to terrestrial life drove the separation of oxygenated (pulmonary) and deoxygenated (systemic) blood, enabling higher metabolic rates and endothermy in birds and mammals.')}
${bento(
  span(6, DEF('Foramen of Panizza (GATE XL 2025 PYQ)', r`A small shunt connecting the <b>left and right aortic arches</b> just outside the 4-chambered heart in <b>Crocodilians</b> (crocodiles, alligators, gharials). During diving (apnoea), it allows blood to bypass the lungs (right-to-left shunt), conserving oxygen.`)),
  span(6, DEF('Nitrogenous Waste & Habitat', r`<b>Ammonotelism</b> (NH<sub>3</sub>, high water loss): bony fishes, aquatic amphibians, tadpoles.<br><b>Ureotelism</b> (urea, moderate): mammals, adult amphibians, chondrichthyes.<br><b>Uricotelism</b> (uric acid, minimal water): birds, reptiles, insects, land snails.`)),
  span(6, box('key', 'Thermoregulation & Aortic Arches', r`<p><b>Ectotherms (poikilotherms):</b> fishes, amphibians, reptiles. <b>Endotherms (homeotherms):</b> birds (right systemic arch) and mammals (left systemic arch). Both evolved 4-chambered hearts <b>independently</b> (convergent evolution).</p>`)),
  span(6, box('trap', 'Indian Endemic Fauna (GATE XL MSQ Trap)', r`<p>Frequently tested endemics of India: <b>Lion-tailed macaque</b> (<i>Macaca silenus</i>, Western Ghats), <b>Nilgiri tahr</b>, <b>Malabar civet</b>, <b>Hangul</b> (Kashmir stag), <b>Pygmy hog</b>, <b>Sangai</b> (brow-antlered deer, Manipur). Not endemic: Tiger, Asian elephant, Indian peafowl (found outside India too).</p>`)),
)}

${h3(7, 'Ethology — Tinbergen’s Questions, Innate & Learned Behaviour')}
${C(r`<p><b>Ethology</b> studies animal behaviour in natural environments through both <b>proximate</b> (how?) and <b>ultimate</b> (why?) explanations. Behaviour lies along a continuum from hardwired genetic programs (innate) to experience-modified responses (learned).</p>`)}
${MAP('Ethology & Behavioural Ecology Framework', G.animalBehaviourFlow, 'Tinbergen’s 4 questions provide the organizing lens for every behaviour topic: Mechanism & Ontogeny explain how the behaviour works; Survival Value & Phylogeny explain why it evolved.')}
${T('Tinbergen’s Four Questions (Proximate vs Ultimate)',
  ['Level', 'Question', 'Focus', 'Classic Example (Bird Song)'],
  [
    ['<b>Proximate</b>', '1. <b>Mechanism</b> (Causation)', 'Immediate physiological / neural trigger', 'Testosterone activates HVC/RA brain nuclei → syrinx contracts'],
    ['<b>Proximate</b>', '2. <b>Ontogeny</b> (Development)', 'How it develops across the individual’s lifetime', 'Chick listens to tutor song during a critical sensitive period'],
    ['<b>Ultimate</b>', '3. <b>Survival Value</b> (Function)', 'How it increases fitness / reproductive success', 'Attracts mates and defends breeding territory from rivals'],
    ['<b>Ultimate</b>', '4. <b>Phylogeny</b> (Evolution)', 'Evolutionary history across related species', 'Song learning evolved independently in 3 avian clades'],
  ],
)}
${bento(
  span(6, DEF('Innate Behaviour (Hardwired)', r`<b>Fixed Action Pattern (FAP):</b> unlearned, stereotyped sequence triggered by a <b>sign stimulus</b> (releaser); once initiated, it runs to completion (e.g., greylag goose egg-rolling; stickleback red-belly attack).<br><b>Kinesis:</b> undirected change in speed/turning rate (e.g., woodlice in humidity).<br><b>Taxis:</b> directed movement toward (+) or away from (−) a stimulus (phototaxis, chemotaxis).`)),
  span(6, DEF('Types of Learned Behaviour', r`<b>Habituation:</b> waning response to a repeated, harmless stimulus (saves energy).<br><b>Imprinting</b> (Lorenz): rapid, irreversible learning during a <b>sensitive period</b> (filial/sexual).<br><b>Classical conditioning</b> (Pavlov): associating a neutral CS with an unconditioned US.<br><b>Operant conditioning</b> (Skinner): trial-and-error via reward/punishment.<br><b>Insight / Latent learning:</b> problem-solving without trial-and-error.`)),
)}

${h3(8, 'Behavioural Ecology — Kin Selection, Altruism & Game Theory')}
${C(r`<p>Why would an animal reduce its own direct reproduction to help another? <b>W. D. Hamilton (1964)</b> resolved Darwin’s paradox of altruism with <b>inclusive fitness</b> ($W_{\text{incl}} = W_{\text{direct}} + W_{\text{indirect}}$), while <b>Maynard Smith (1973)</b> formalized animal contests using <b>Evolutionarily Stable Strategies (ESS)</b>.</p>`)}
${bento(
  span(4, F('Hamilton’s Rule for Altruism', r`$rB > C$`, r`$r$ = relatedness; $B$ = recipient benefit; $C$ = actor cost`)),
  span(8, F('Relatedness Coefficients ($r$)', r`Parent–offspring $= 0.5$ · Full sib $= 0.5$<br>Half sib $= 0.25$ · 1st cousin $= 0.125$`, r`Haplodiploid (ants/bees/wasps): full sisters $= 0.75$ (mother gives $0.5$, father gives $1.0$)`)),
)}
${grid(2,
  box('key', 'Why Eusociality Thrives in Hymenoptera', r`<p>In haplodiploid ants, bees, and wasps, diploid females share <b>100% of paternal genes</b> and <b>50% of maternal genes</b> with full sisters: $r = \tfrac{1}{2}(1) + \tfrac{1}{2}(\tfrac{1}{2}) = \mathbf{0.75}$. Thus a worker passes more genes by raising sisters ($r=0.75$) than her own offspring ($r=0.50$).</p>`),
  box('trap', 'Reciprocal Altruism vs Kin Selection', r`<p>Altruism between <b>unrelated</b> individuals (e.g., vampire bat blood-sharing, grooming in primates) is explained by <b>reciprocal altruism</b> (Trivers): repeated interactions + recognition of cheaters + benefit $B \gg C$.</p>`),
)}
${T('Hawk–Dove Game Payoff Matrix (Row Player’s Payoff)',
  ['Strategy', 'vs Hawk (fights to injury)', 'vs Dove (displays, retreats)'],
  [
    ['<b>Hawk (H)</b>', r`$\dfrac{V - C}{2}$ (wins half, pays injury cost $C$ half)`, r`$V$ (takes full resource $V$ uncontested)`],
    ['<b>Dove (D)</b>', r`$0$ (retreats safely, no resource)`, r`$\dfrac{V}{2}$ (shares resource equally)`],
  ],
)}
${C(r`<p><b>ESS Condition:</b> If $V > C$ (resource more valuable than injury), <b>pure Hawk</b> is the ESS. If $V < C$, neither pure Hawk nor pure Dove is stable; the unique <b>mixed ESS</b> plays Hawk with probability $p^* = \mathbf{V / C}$ and Dove with probability $1 - V/C$. At this equilibrium, expected payoffs to Hawk and Dove are equal.</p>`)}

<!--pb-->
${h3(9, 'Mating Systems, Foraging & Antipredator Strategies')}
${C(r`<p>Reproductive strategies reflect the relative investment of males and females (<b>Bateman’s principle</b> / Trivers’ parental investment). Because eggs are energetically costlier than sperm, females are usually the choosy sex and males compete for mates.</p>`)}
${T('Animal Mating Systems & Adaptive Multiple Mating',
  ['Mating System', 'Definition', 'Typical Ecological Context / Example'],
  [
    ['<b>Monogamy</b>', '1 male × 1 female (social or genetic)', 'High biparental care required (most passerine birds, wolves)'],
    ['<b>Polygyny</b>', '1 male × multiple females', 'Resource defense (red-winged blackbird), harem (elephant seal), lek (peacock)'],
    ['<b>Polyandry</b>', '1 female × multiple males', 'Sex-role reversal; male incubates eggs (jacana, phalarope, pipefish)'],
    ['<b>Polygynandry</b>', 'Multiple males × multiple females (promiscuous pairs)', 'Sperm competition, reduced infanticide (salamanders — GATE XL 2024 PYQ)'],
  ],
)}
${bento(
  span(6, box('key', 'Adaptive Benefits of Multiple Mating in Insects (MSQ 2026)', r`<p>Why do female insects mate with multiple males?<br>• <b>Direct benefits:</b> nuptial gifts, spermatophores (nutrients/water), sperm replenishment.<br>• <b>Indirect (genetic) benefits:</b> good genes / sperm competition, genetic compatibility, bet-hedging against incompatible males, increased offspring diversity.</p>`)),
  span(6, DEF('Optimal Foraging Theory (OFT)', r`Animals maximize net energy intake rate: $\dfrac{E}{T} = \dfrac{E_1}{h_1 + s_1}$. A prey item $2$ is added to the diet only if $\dfrac{E_2}{h_2} > \dfrac{E_1}{h_1 + s_1}$ (profitability of prey 2 exceeds average rate of specializing on prey 1).`)),
)}
${bento(
  span(4, DEF('Aposematism (MSQ 2024)', r`Bright <b>warning colouration</b> advertising unpalatability/toxicity (e.g., monarch butterfly, poison dart frog, brightly coloured beetles). Predators learn to avoid after an aversive experience.`)),
  span(4, DEF('Batesian vs Müllerian Mimicry', r`<b>Batesian:</b> harmless species mimics a toxic model (frequency-dependent; breaks down if mimic > model). <b>Müllerian:</b> two <i>both</i> toxic species converge on the same warning signal (mutual benefit).`)),
  span(4, DEF('Inducible Defences & Brood Parasitism', r`<b>Predator-induced morphology</b> (<i>Daphnia</i> helmets/neck teeth, GATE XL 2022) develops when kairomones signal high predator density. <b>Brood parasitism</b> (cuckoo, cowbird, GATE XL 2025): lays eggs in host nest, offloading parental care.`)),
)}

${h3(10, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Hamilton’s Rule ($rB > C$)', r`<p>A ground squirrel gives an alarm call that lowers its own survival by $C = 0.12$ while increasing the survival of its 2 full sisters and 1 half-brother by $B = 0.15$ each. Will natural selection favour the alarm call?</p><p><b>Thought process:</b> Sum $\sum r_i B_i$ across all recipients. Full sister has $r = 0.5$; half-brother has $r = 0.25$.<br>$\text{Indirect benefit} = 2(0.5 \times 0.15) + 1(0.25 \times 0.15) = 0.15 + 0.0375 = 0.1875$.<br>Compare with cost $C = 0.12$: since $0.1875 > 0.12$, inclusive fitness increases.</p>`, r`Answer: <b>Yes, favoured</b> ($\sum rB = 0.1875 > C = 0.12$)`),
  ex('Example 2 · Hawk–Dove Mixed ESS', r`<p>In a contest over a nesting site worth $V = 4$ fitness units, fighting carries an injury cost of $C = 10$. Find the ESS proportion of Hawks ($p^*$) and the expected payoff at equilibrium.</p><p><b>Thought process:</b> Since $V < C$, the ESS is mixed: $p^* = \frac{V}{C} = \frac{4}{10} = 0.4$ (40% Hawk, 60% Dove).<br>Expected payoff to Dove: $E(D) = p^*(0) + (1-p^*)\frac{V}{2} = 0.6 \times 2 = 1.2$.<br>Check Hawk: $E(H) = 0.4(\frac{4-10}{2}) + 0.6(4) = -1.2 + 2.4 = 1.2$.</p>`, r`Answer: $p^* = \mathbf{0.4}$ (40% Hawk); payoff $= \mathbf{1.2}$`),
)}
${grid(2,
  ex('Example 3 · Larval Stage & Phylum Matching', r`<p>Match the larval form with its correct phylum:<br>(P) Trochophore · (Q) Bipinnaria · (R) Tornaria · (S) Amphiblastula<br>(i) Porifera · (ii) Annelida/Mollusca · (iii) Echinodermata · (iv) Hemichordata</p><p><b>Thought process:</b> Trochophore is the hallmark ciliated larva of Lophotrochozoa (Annelida, Mollusca). Bipinnaria belongs to starfish (Echinodermata). Tornaria is the hemichordate larva (resembles bipinnaria!). Amphiblastula is the free-swimming larva of calcareous sponges (Porifera).</p>`, r`Answer: <b>P–(ii), Q–(iii), R–(iv), S–(i)</b>`),
  ex('Example 4 · Coelom, Symmetry & Segmentation', r`<p>Which combination correctly describes phylum <b>Arthropoda</b> vs <b>Nematoda</b>?</p><p><b>Thought process:</b> Arthropoda: bilateral, triploblastic, <b>eucoelomate</b> (reduced to haemocoel), <b>true metameric segmentation</b>, open circulation, chitinous exoskeleton.<br>Nematoda (Aschelminthes): bilateral, triploblastic, <b>pseudocoelomate</b>, <b>unsegmented</b>, collagenous cuticle, no circulatory system.</p>`, r`Answer: Arthropoda = <b>segmented coelomate</b>; Nematoda = <b>unsegmented pseudocoelomate</b>`),
)}
${grid(2,
  ex('Example 5 · Vertebrate Heart & Respiration (PYQ 2023/2025)', r`<p>Which two statements are correct?<br>(I) The <b>Foramen of Panizza</b> connects the left and right aortic arches in crocodilians.<br>(II) <b>Book lungs</b> are the respiratory organs of insects such as locusts and beetles.</p><p><b>Thought process:</b> (I) is TRUE — it is a classic reptilian/crocodilian cardiac shunt used during diving. (II) is FALSE — book lungs occur in terrestrial <b>arachnids</b> (spiders, scorpions); insects breathe via a <b>tracheal system</b>.</p>`, r`Answer: <b>Only (I) is correct</b>`),
  ex('Example 6 · Aposematism & Behaviour MSQ (PYQ 2024)', r`<p>A brightly coloured beetle is avoided by naive birds after one trial. Which observations support <b>aposematism</b>?<br>(A) It synthesizes bitter alkaloids. (B) It lives only underground. (C) It advertises colouration to visual predators. (D) It is closely related to a green leaf-mimic.</p><p><b>Thought process:</b> Aposematism requires both <b>conspicuous warning colouration</b> (C) and an <b>actual defence/toxicity</b> (A) that predators learn to associate with the signal. Living underground (B) prevents visual signalling; relatedness to a cryptic mimic (D) is irrelevant.</p>`, r`Answer: <b>(A) and (C)</b>`),
)}

${h3(11, 'Last-Minute Exam Checklist')}
${PTS('Before You Enter the GATE XL Hall', [
  r`<b>True segmentation</b> occurs only in Annelida, Arthropoda, and Chordata (tapeworms are pseudometameric).`,
  r`<b>Coelom split:</b> Acoelomate = Platyhelminthes; Pseudocoelomate = Nematoda; Eucoelomate = Annelida → Chordata.`,
  r`<b>Top PYQ organs:</b> Book lungs (scorpions/spiders), Book gills (<i>Limulus</i>), Flame cells (flatworms), Malpighian tubules (insects), Foramen of Panizza (crocodilians).`,
  r`<b>Behaviour rules:</b> Hamilton’s rule $rB > C$ ($r=0.75$ for haplodiploid full sisters); Hawk–Dove mixed ESS $p^* = V/C$ when $V < C$.`,
  r`<b>Tinbergen’s 4 Qs:</b> Mechanism & Ontogeny = proximate (how); Survival Value & Phylogeny = ultimate (why).`,
])}
{{CTA}}`
