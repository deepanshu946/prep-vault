import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of NCERT Class 11 Chapter 3: Algae (Chloro/Phaeo/Rhodo), Bryophytes, Pteridophytes, Gymnosperms, Angiosperms, and Haplontic/Diplontic/Haplo-diplontic life cycles.',
  refs: ['NCERT Class 11 Biology Ch. 3: Plant Kingdom', 'NEET UG 2017–2025 PYQs (27 tagged)'],
  scope: 'Algae (Chlorophyceae, Phaeophyceae, Rhodophyceae), Bryophytes (Liverworts & Mosses), Pteridophytes (Classes & Heterospory), Gymnosperms, Angiosperms, Plant Life Cycles',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '27 tagged MCQs (~3/yr)'],
  ['Top subtopic', 'Gymnosperms (10) & Algae (8)'],
  ['Core focus', 'Examples, life-cycle order, pigments & stored food'],
  ['Top traps', 'Salvia vs Salvinia, pollen tube in gymnosperms, hydrocolloids'],
])}

${MAP('Big-Picture Evolutionary Map — Plant Kingdom', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="pk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="6" y="16" width="114" height="72" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="63" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Algae</text>
  <text x="63" y="54" text-anchor="middle" font-size="9.5" fill="#047857">Thalloid · Aquatic</text>
  <text x="63" y="68" text-anchor="middle" font-size="9" fill="#064e3b">Chloro / Phaeo / Rhodo</text>
  <text x="63" y="81" text-anchor="middle" font-size="8.5" fill="#065f46">Mostly Haplontic (n)</text>

  <line x1="120" y1="52" x2="140" y2="52" stroke="#475569" stroke-width="1.5" marker-end="url(#pk-arr)"/>

  <rect x="142" y="16" width="114" height="72" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="199" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Bryophytes</text>
  <text x="199" y="54" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Amphibians of plants</text>
  <text x="199" y="68" text-anchor="middle" font-size="9" fill="#1e3a8a">Liverworts · Mosses</text>
  <text x="199" y="81" text-anchor="middle" font-size="8.5" fill="#1e40af">Dominant Gametophyte</text>

  <line x1="256" y1="52" x2="276" y2="52" stroke="#475569" stroke-width="1.5" marker-end="url(#pk-arr)"/>

  <rect x="278" y="16" width="114" height="72" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="335" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Pteridophytes</text>
  <text x="335" y="54" text-anchor="middle" font-size="9.5" fill="#b45309">1st Vascular (X + P)</text>
  <text x="335" y="68" text-anchor="middle" font-size="9" fill="#78350f">Horsetails · Ferns</text>
  <text x="335" y="81" text-anchor="middle" font-size="8.5" fill="#92400e">Dominant Sporophyte</text>

  <line x1="392" y1="52" x2="412" y2="52" stroke="#475569" stroke-width="1.5" marker-end="url(#pk-arr)"/>

  <rect x="414" y="16" width="118" height="72" rx="10" fill="#fdf2f8" stroke="#db2777" stroke-width="1.6"/>
  <text x="473" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9d174d">Gymnosperms</text>
  <text x="473" y="54" text-anchor="middle" font-size="9.5" fill="#be185d">Naked Ovules / Seeds</text>
  <text x="473" y="68" text-anchor="middle" font-size="9" fill="#831843">Cycas · Pinus · Ginkgo</text>
  <text x="473" y="81" text-anchor="middle" font-size="8.5" fill="#9d174d">Diplontic · n Endosperm</text>

  <line x1="532" y1="52" x2="552" y2="52" stroke="#475569" stroke-width="1.5" marker-end="url(#pk-arr)"/>

  <rect x="554" y="16" width="120" height="72" rx="10" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="614" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">Angiosperms</text>
  <text x="614" y="54" text-anchor="middle" font-size="9.5" fill="#6d28d9">Flowers &amp; Fruits</text>
  <text x="614" y="68" text-anchor="middle" font-size="9" fill="#4c1d95">Dicots · Monocots</text>
  <text x="614" y="81" text-anchor="middle" font-size="8.5" fill="#5b21b6">Diplontic · 3n Endosperm</text>

  <line x1="18" y1="114" x2="656" y2="114" stroke="#64748b" stroke-width="1.5" marker-end="url(#pk-arr)"/>
  <text x="340" y="132" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Evolutionary trend: Gametophyte (n) reduces  |  Sporophyte (2n) dominates  |  Water dependence decreases</text>
</svg>`, 'Core progression across all 5 plant groups. Note that vascular tissue first appears in Pteridophytes, seeds in Gymnosperms, and fruits/flowers in Angiosperms.')}

<h3 data-sec="Classification Systems">1. Systems of Classification &amp; Taxonomy</h3>
${C('Before diving into plant groups, NCERT briefly contrasts artificial, natural, and phylogenetic systems of classification, plus modern taxonomic tools used when fossils are absent.')}
${T(['System / Tool', 'Basis / Key Idea', 'Example / Scientist'], [
  ['Artificial System', 'Superficial morphological characters (habit, colour, number & shape of leaves, or androecium structure)', 'Linnaeus (sexual system)'],
  ['Natural System', 'Natural affinities; external AND internal features (ultrastructure, anatomy, embryology, phytochemistry)', 'George Bentham & Joseph Dalton Hooker'],
  ['Phylogenetic System', 'Evolutionary relationships between organisms (common ancestry)', 'Modern accepted system'],
  ['Numerical Taxonomy', 'All observable characteristics assigned numbers & codes; processed by computers; equal weightage to each character', '100s of characters at once'],
  ['Cytotaxonomy', 'Cytological information: chromosome number, structure, and behaviour', 'Mitotic/meiotic traits'],
  ['Chemotaxonomy', 'Chemical constituents of the plant (secondary metabolites, proteins, DNA)', 'Resolves evolutionary confusion'],
])}

<h3 data-sec="Algae">2. Algae (Chlorophyceae, Phaeophyceae &amp; Rhodophyceae)</h3>
${C('Algae are chlorophyll-bearing, simple, thalloid, autotrophic, and largely aquatic (freshwater and marine) organisms. They reproduce vegetatively by <b>fragmentation</b>, asexually by <b>zoospores</b> (flagellated, motile), and sexually by fusion of two gametes: <b>isogamous</b> (similar size: flagellated in <i>Ulothrix</i>, non-flagellated in <i>Spirogyra</i>), <b>anisogamous</b> (dissimilar size: <i>Eudorina</i>), or <b>oogamous</b> (large non-motile female + small motile male: <i>Volvox</i>, <i>Fucus</i>).')}

<svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" style="margin:6px 0">
  <rect x="10" y="10" width="208" height="120" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="114" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Chlorophyceae (Green)</text>
  <ellipse cx="114" cy="64" rx="16" ry="12" fill="#34d399" stroke="#047857" stroke-width="1.4"/>
  <path d="M 108 53 Q 96 42 86 46" fill="none" stroke="#065f46" stroke-width="1.5"/>
  <path d="M 120 53 Q 132 42 142 46" fill="none" stroke="#065f46" stroke-width="1.5"/>
  <text x="114" y="92" text-anchor="middle" font-size="9.5" fill="#064e3b">2–8, equal, apical flagella</text>
  <text x="114" y="107" text-anchor="middle" font-size="9" fill="#047857">Chl a, b · Food: Starch</text>
  <text x="114" y="121" text-anchor="middle" font-size="8.5" fill="#065f46">Cellulose (inner) + Pectose (outer)</text>

  <rect x="236" y="10" width="208" height="120" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="340" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Phaeophyceae (Brown)</text>
  <ellipse cx="340" cy="64" rx="14" ry="18" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>
  <path d="M 353 60 Q 372 48 380 56" fill="none" stroke="#78350f" stroke-width="1.5"/>
  <path d="M 353 66 Q 368 78 362 84" fill="none" stroke="#78350f" stroke-width="1.5"/>
  <text x="340" y="92" text-anchor="middle" font-size="9.5" fill="#78350f">2, unequal, lateral flagella</text>
  <text x="340" y="107" text-anchor="middle" font-size="9" fill="#92400e">Chl a, c, fucoxanthin</text>
  <text x="340" y="121" text-anchor="middle" font-size="8.5" fill="#78350f">Food: Mannitol / Laminarin · Algin</text>

  <rect x="462" y="10" width="208" height="120" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="566" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Rhodophyceae (Red)</text>
  <circle cx="566" cy="64" r="14" fill="#f87171" stroke="#b91c1c" stroke-width="1.4"/>
  <text x="566" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7f1d1d">0</text>
  <text x="566" y="92" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Absent (non-motile spores/gametes)</text>
  <text x="566" y="107" text-anchor="middle" font-size="9" fill="#991b1b">Chl a, d, r-phycoerythrin</text>
  <text x="566" y="121" text-anchor="middle" font-size="8.5" fill="#7f1d1d">Food: Floridean starch · Carrageen</text>
</svg>

${MATRIX(['Feature', 'Chlorophyceae (Green)', 'Phaeophyceae (Brown)', 'Rhodophyceae (Red)'], [
  ['Major pigments', 'Chl <i>a, b</i>', 'Chl <i>a, c</i>, fucoxanthin', 'Chl <i>a, d</i>, phycoerythrin'],
  ['Stored food', 'Starch (in pyrenoids)', 'Mannitol, laminarin', 'Floridean starch (amylopectin &amp; glycogen-like)'],
  ['Cell wall', 'Cellulose (inner) + pectose (outer)', 'Cellulose + algin (gelatinous)', 'Cellulose, pectin &amp; polysulphate esters'],
  ['Flagella (no. &amp; pos.)', '2–8, equal, apical', '2, unequal, lateral', 'Absent'],
  ['Habitat', 'Freshwater, brackish, salt', 'Mostly marine (brackish/salt)', 'Mostly marine (warmer areas)'],
  ['Exact NCERT examples', '<i>Chlamydomonas, Volvox, Ulothrix, Spirogyra, Chara</i>', '<i>Ectocarpus, Dictyota, Laminaria, Sargassum, Fucus</i>', '<i>Polysiphonia, Porphyra, Gracilaria, Gelidium</i>'],
])}

${bento(
  span(6, F('Algal Hydrocolloids', '\\text{Algin} \\to \\text{Brown algae} \\quad|\\quad \\text{Carrageen} \\to \\text{Red algae}', 'water-holding substances')),
  span(6, F('Agar Source (Microbiology)', '\\text{Agar} \\leftarrow \\textit{Gelidium} \\;\\&\\; \\textit{Gracilaria}', 'ice-creams &amp; jellies'))
)}
${NCERT('At least a half of the total CO₂ fixation on earth is carried out by algae through photosynthesis. <i>Porphyra</i>, <i>Laminaria</i> and <i>Sargassum</i> are among 70 marine algal species used as food. <i>Chlorella</i> (unicellular green alga) is rich in proteins and used as food supplement by space travellers.')}
${trap('<b>Brown algae sexual reproduction (NEET 2024):</b> Phaeophyceae undergo isogamous, anisogamous, AND oogamous sexual reproduction — NOT oogamous only! Also, do NOT confuse <b>pyrenoids</b> (contain protein besides starch, in green algae) with floridean starch (red algae).')}

<h3 data-sec="Bryophytes">3. Bryophytes — Amphibians of the Plant Kingdom</h3>
${C('Bryophytes live in soil but depend on water for sexual reproduction (flagellated antherozoids swim to the archegonium). Their plant body is more differentiated than algae: thallus-like and prostrate or erect, attached to the substratum by unicellular or multicellular <b>rhizoids</b>. They lack true roots, stems, or leaves. The <b>main plant body is haploid (gametophyte)</b>; the diploid <b>sporophyte</b> is NOT free-living — it stays attached to the photosynthetic gametophyte and derives nourishment from it.')}

${VS('Liverworts (e.g. <i>Marchantia</i>)', [
  'Thalloid body, dorsiventral, closely appressed to substrate',
  'Asexual reproduction by fragmentation OR specialised multicellular green buds called <b>gemmae</b> (inside gemma cups)',
  'Leafy members have tiny leaf-like appendages in two rows on stem-like structures',
  'Sporophyte differentiated into foot, seta &amp; capsule; meiosis produces spores in capsule',
], 'Mosses (e.g. <i>Funaria, Polytrichum, Sphagnum</i>)', [
  'Predominant stage is gametophyte with <b>two stages</b>: (1) <b>Protonema</b> (creeping, green, branched, filamentous — develops directly from spore) &amp; (2) <b>Leafy stage</b> (develops as lateral bud from secondary protonema)',
  'Attached to soil through multicellular and branched rhizoids',
  'Vegetative reproduction by fragmentation and budding in secondary protonema',
  'More elaborate spore dispersal mechanism in capsule than liverworts',
])}

<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" style="margin:6px 0">
  <defs>
    <marker id="pk-br-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="12" y="18" width="110" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="67" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">Spores (n)</text>
  <text x="67" y="52" text-anchor="middle" font-size="8.5" fill="#1e3a8a">from Capsule</text>

  <line x1="122" y1="40" x2="146" y2="40" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#pk-br-arr)"/>

  <rect x="148" y="18" width="118" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="207" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">Protonema (n)</text>
  <text x="207" y="52" text-anchor="middle" font-size="8.5" fill="#1e3a8a">1st gametophyte stage</text>

  <line x1="266" y1="40" x2="290" y2="40" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#pk-br-arr)"/>

  <rect x="292" y="18" width="136" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="360" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">Leafy Stage (n)</text>
  <text x="360" y="52" text-anchor="middle" font-size="8.5" fill="#1e3a8a">bears Antheridia / Archegonia</text>

  <line x1="428" y1="40" x2="452" y2="40" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#pk-br-arr)"/>

  <rect x="454" y="18" width="120" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="514" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Fertilisation</text>
  <text x="514" y="52" text-anchor="middle" font-size="8.5" fill="#78350f">in water (syngamy)</text>

  <path d="M 514 62 L 514 96 L 444 96" fill="none" stroke="#b45309" stroke-width="1.4" marker-end="url(#pk-br-arr)"/>

  <rect x="292" y="76" width="150" height="46" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="367" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Sporophyte (2n)</text>
  <text x="367" y="110" text-anchor="middle" font-size="8.5" fill="#7f1d1d">Zygote → Foot, Seta, Capsule</text>

  <line x1="292" y1="99" x2="220" y2="99" stroke="#b91c1c" stroke-width="1.4" marker-end="url(#pk-br-arr)"/>

  <rect x="66" y="76" width="152" height="46" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="142" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Meiosis in Capsule</text>
  <text x="142" y="110" text-anchor="middle" font-size="8.5" fill="#7f1d1d">2n → n haploid spores</text>

  <path d="M 66 99 L 36 99 L 36 62 L 36 62" fill="none" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#pk-br-arr)"/>
  <text x="340" y="144" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Moss (Bryophyte) life cycle — Haplo-diplontic with dominant haploid (n) gametophyte</text>
</svg>

${key('<b><i>Sphagnum</i> (moss)</b> provides <b>peat</b> used as fuel and as packing material for trans-shipment of living material because of its high water-holding capacity. Mosses along with lichens are the first organisms to colonise rocks (ecological importance).')}

<h3 data-sec="Pteridophytes">4. Pteridophytes — First Terrestrial Vascular Plants</h3>
${C('Includes horsetails and ferns. They are the <b>first terrestrial plants to possess vascular tissues (xylem and phloem)</b>. Unlike bryophytes, the <b>main plant body is a diploid sporophyte (2n)</b> differentiated into true root, stem, and leaves. Leaves may be small (<b>microphylls</b>, as in <i>Selaginella</i>) or large (<b>macrophylls</b>, as in ferns). Sporophytes bear sporangia subtended by leaf-like <b>sporophylls</b>, which in some cases form compact structures called <b>strobili or cones</b> (<i>Selaginella, Equisetum</i>).')}

${T(['Class', 'Exact NCERT Examples', 'Key Diagnostic Trait'], [
  ['Psilopsida', '<i>Psilotum</i>', 'Primitive whisk ferns'],
  ['Lycopsida', '<i>Selaginella, Lycopodium</i>', 'Microphylls; strobili in <i>Selaginella</i>'],
  ['Sphenopsida', '<i>Equisetum</i>', 'Horsetails; distinct strobili/cones'],
  ['Pteropsida', '<i>Dryopteris, Pteris, Adiantum</i>', 'Ferns; macrophylls, sori on underside'],
])}

<svg viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" style="margin:6px 0">
  <defs>
    <marker id="pk-pt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="10" y="18" width="120" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="70" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Sporophyte (2n)</text>
  <text x="70" y="52" text-anchor="middle" font-size="8.5" fill="#78350f">Dominant · Vascular</text>

  <line x1="130" y1="40" x2="152" y2="40" stroke="#b45309" stroke-width="1.4" marker-end="url(#pk-pt-arr)"/>

  <rect x="154" y="18" width="122" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="215" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Sporophylls / Sori</text>
  <text x="215" y="52" text-anchor="middle" font-size="8.5" fill="#78350f">Spore mother cells (2n)</text>

  <line x1="276" y1="40" x2="298" y2="40" stroke="#b45309" stroke-width="1.4" marker-end="url(#pk-pt-arr)"/>

  <rect x="300" y="18" width="108" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="354" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Meiosis → Spores</text>
  <text x="354" y="52" text-anchor="middle" font-size="8.5" fill="#7f1d1d">haploid (n)</text>

  <line x1="408" y1="40" x2="430" y2="40" stroke="#b45309" stroke-width="1.4" marker-end="url(#pk-pt-arr)"/>

  <rect x="432" y="18" width="124" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="494" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Prothallus (n)</text>
  <text x="494" y="52" text-anchor="middle" font-size="8.5" fill="#047857">Free-living · Thalloid</text>

  <path d="M 494 62 L 494 94 L 418 94" fill="none" stroke="#047857" stroke-width="1.4" marker-end="url(#pk-pt-arr)"/>

  <rect x="268" y="74" width="148" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="342" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Antheridia &amp; Archegonia</text>
  <text x="342" y="108" text-anchor="middle" font-size="8.5" fill="#047857">Water needed for transfer</text>

  <line x1="268" y1="96" x2="220" y2="96" stroke="#b45309" stroke-width="1.4" marker-end="url(#pk-pt-arr)"/>

  <rect x="76" y="74" width="142" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="147" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Zygote (2n) → Embryo</text>
  <text x="147" y="108" text-anchor="middle" font-size="8.5" fill="#78350f">Grows into new sporophyte</text>

  <path d="M 76 96 L 44 96 L 44 62" fill="none" stroke="#b45309" stroke-width="1.4" marker-end="url(#pk-pt-arr)"/>
  <text x="340" y="135" text-anchor="middle" font-size="9.5" font-weight="600" fill="#334155">Pteridophyte life cycle — Both sporophyte (2n) and gametophyte/prothallus (n) are independent</text>
</svg>

${bento(
  span(12, F('Heterosporous Pteridophytes (Precursor to Seed Habit)', '\\textit{Selaginella} \\;\\&\\; \\textit{Salvinia} \\longrightarrow \\text{produce macro (female) \\& micro (male) spores}', 'asked repeatedly in NEET'))
)}
${trap('<b><i>Salvia</i> vs <i>Salvinia</i> (NEET 2025 trap!):</b> <i>Salvinia</i> is a heterosporous <b>pteridophyte</b>. <i>Salvia</i> is an <b>angiosperm</b> (classic lever-mechanism pollination). Do NOT swap them in match-the-following!')}

<h3 data-sec="Gymnosperms">5. Gymnosperms — Naked-Seed Plants (Highest PYQ Yield)</h3>
${C('<i>Gymnos</i> = naked, <i>sperma</i> = seed. Ovules are <b>not enclosed by any ovary wall</b> and remain exposed both before and after fertilisation. They are medium-sized trees or tall trees and shrubs; <b><i>Sequoia</i></b> (giant redwood) is one of the tallest tree species. Roots are generally <b>tap roots</b>: <i>Pinus</i> has fungal association (<b>mycorrhiza</b>), while <i>Cycas</i> has small specialised <b>coralloid roots</b> associated with N₂-fixing cyanobacteria.')}

${T(['Feature', '<i>Cycas</i>', '<i>Pinus</i>', '<i>Ginkgo</i>'], [
  ['Stem', 'Unbranched', 'Branched', 'Branched'],
  ['Root association', 'Coralloid roots (N₂-fixing cyanobacteria)', 'Mycorrhiza (fungal association)', 'Normal tap root'],
  ['Leaves', 'Pinnate (persist few years)', 'Needle-like (thick cuticle, sunken stomata)', 'Fan-shaped'],
  ['Sexuality', '<b>Dioecious</b> (male &amp; female cones on different trees)', '<b>Monoecious</b> (male &amp; female cones on same tree)', 'Dioecious'],
])}

<svg viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" style="margin:6px 0">
  <defs>
    <marker id="pk-gy-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#be185d"/>
    </marker>
  </defs>
  <rect x="10" y="18" width="142" height="50" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="81" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9d174d">Microsporangium</text>
  <text x="81" y="53" text-anchor="middle" font-size="8.5" fill="#831843">Pollen grain (reduced ♂ gamet.)</text>

  <line x1="152" y1="43" x2="180" y2="43" stroke="#be185d" stroke-width="1.4" marker-end="url(#pk-gy-arr)"/>

  <rect x="182" y="18" width="132" height="50" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.4"/>
  <text x="248" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9d174d">Air Currents</text>
  <text x="248" y="53" text-anchor="middle" font-size="8.5" fill="#831843">Wind pollination (no water)</text>

  <line x1="314" y1="43" x2="342" y2="43" stroke="#be185d" stroke-width="1.4" marker-end="url(#pk-gy-arr)"/>

  <rect x="344" y="18" width="160" height="50" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="424" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9d174d">Pollen Tube Forms</text>
  <text x="424" y="53" text-anchor="middle" font-size="8.5" fill="#831843">Grows towards archegonia</text>

  <line x1="504" y1="43" x2="532" y2="43" stroke="#be185d" stroke-width="1.4" marker-end="url(#pk-gy-arr)"/>

  <rect x="534" y="18" width="136" height="50" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="602" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">Naked Seed</text>
  <text x="602" y="53" text-anchor="middle" font-size="8.5" fill="#4c1d95">No ovary · No fruit</text>

  <rect x="112" y="88" width="456" height="36" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.3"/>
  <text x="340" y="110" text-anchor="middle" font-size="10" font-weight="600" fill="#9f1239">Gymnosperm Endosperm = Haploid (n, pre-fertilisation)  |  Embryo = Diploid (2n)  |  Gametophytes NOT free-living</text>
</svg>

${trap('<b>Pollen tube in Gymnosperms (NEET 2023 A/R trap!):</b> Air currents carry pollen grains to the opening of the ovules borne on megasporophylls. A <b>pollen tube IS formed</b> carrying the male gametes and grows towards archegonia in the ovules, discharging its contents near the mouth of the archegonia. Saying "pollen tube is not formed" is <b>FALSE</b>!')}

<h3 data-sec="Angiosperms">6. Angiosperms &amp; Plant Life Cycles</h3>
${C('Angiosperms (flowering plants) enclose their ovules and seeds inside ovaries/fruits. They are divided into <b>dicotyledons</b> (two cotyledons, reticulate venation, tetramerous/pentamerous flowers) and <b>monocotyledons</b> (one cotyledon, parallel venation, trimerous flowers). Double fertilisation produces a diploid zygote (<b>2n</b>) and a <b>triploid (3n) endosperm</b>.')}

<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif" style="margin:6px 0">
  <rect x="12" y="12" width="208" height="122" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="116" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Haplontic</text>
  <rect x="34" y="48" width="164" height="22" rx="6" fill="#34d399"/>
  <text x="116" y="63" text-anchor="middle" font-size="9.5" font-weight="700" fill="#064e3b">Dominant Gametophyte (n)</text>
  <rect x="34" y="76" width="164" height="14" rx="4" fill="#fca5a5"/>
  <text x="116" y="86" text-anchor="middle" font-size="8" font-weight="600" fill="#7f1d1d">Zygote (2n) only — no sporophyte</text>
  <text x="116" y="109" text-anchor="middle" font-size="9" fill="#065f46">Volvox, Spirogyra, Chlamydomonas</text>
  <text x="116" y="123" text-anchor="middle" font-size="8.5" fill="#047857">(most algae)</text>

  <rect x="236" y="12" width="208" height="122" rx="10" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="340" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9d174d">Diplontic</text>
  <rect x="258" y="48" width="164" height="22" rx="6" fill="#f472b6"/>
  <text x="340" y="63" text-anchor="middle" font-size="9.5" font-weight="700" fill="#831843">Dominant Sporophyte (2n)</text>
  <rect x="258" y="76" width="164" height="14" rx="4" fill="#bbf7d0"/>
  <text x="340" y="86" text-anchor="middle" font-size="8" font-weight="600" fill="#14532d">Single-to-few celled gamet. (n)</text>
  <text x="340" y="109" text-anchor="middle" font-size="9" fill="#9d174d">All seed plants (Gymno &amp; Angio)</text>
  <text x="340" y="123" text-anchor="middle" font-size="8.5" fill="#be185d">Exception alga: Fucus</text>

  <rect x="460" y="12" width="208" height="122" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="564" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Haplo-diplontic</text>
  <rect x="482" y="48" width="164" height="18" rx="5" fill="#60a5fa"/>
  <text x="564" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">Multicellular Gametophyte (n)</text>
  <rect x="482" y="72" width="164" height="18" rx="5" fill="#fbbf24"/>
  <text x="564" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">Multicellular Sporophyte (2n)</text>
  <text x="564" y="109" text-anchor="middle" font-size="9" fill="#1e40af">Bryophytes &amp; Pteridophytes</text>
  <text x="564" y="123" text-anchor="middle" font-size="8.5" fill="#1d4ed8">Algae: Ectocarpus, Polysiphonia, Kelps</text>
</svg>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 — Gemmae in Bryophytes', 'In bryophytes, the gemmae help in which one of the following?', '<b>Asexual reproduction.</b> Gemmae are green, multicellular, asexual buds that develop in small receptacles called gemma cups on the thalli (e.g., liverwort <i>Marchantia</i>).')}
${ex('2. NEET 2025 — Match Plant Groups', 'Match List-I with List-II: (A) Pteridophyte, (B) Bryophyte, (C) Angiosperm, (D) Gymnosperm with (I) <i>Salvia</i>, (II) <i>Ginkgo</i>, (III) <i>Polytrichum</i>, (IV) <i>Salvinia</i>.', '<b>A–IV (<i>Salvinia</i>), B–III (<i>Polytrichum</i>), C–I (<i>Salvia</i>), D–II (<i>Ginkgo</i>).</b> Classic trap: <i>Salvia</i> is an angiosperm, <i>Salvinia</i> is a heterosporous pteridophyte.')}
${ex('3. NEET 2025 — Bryophyte Life Cycle Sequence', 'Arrange in correct sequence: A. Fusion of antherozoid with egg, B. Attachment of gametophyte to substratum, C. Reduction division to produce haploid spores, D. Formation of sporophyte, E. Release of antherozoids into water.', '<b>B → E → A → D → C.</b> Gametophyte attaches to substratum → antherozoids released into water → fuse with egg (syngamy) → zygote forms sporophyte → meiosis (reduction division) in capsule produces haploid spores.')}
${ex('4. NEET 2024 — Phaeophyceae Statements', 'In Phaeophyceae: A. Asexual reproduction by biflagellate zoospores. B. Sexual reproduction is oogamous only. C. Stored food is mannitol or laminarin. D. Major pigments are chl a, c and fucoxanthin. Choose the correct set.', '<b>A, C, and D are correct; B is incorrect.</b> Brown algae exhibit isogamous, anisogamous, AND oogamous sexual reproduction.')}
${ex('5. NEET 2023 — Gymnosperms Assertion/Reason', 'A: Pollen grains are released from microsporangium and carried by air currents. R: Air currents carry pollen grains to the mouth of archegonia where male gametes are discharged and pollen tube is not formed.', '<b>A is true, but R is false.</b> Gymnosperms DO form a pollen tube that grows towards the archegonia inside the ovule and discharges male gametes near the mouth of the archegonia.')}
${ex('6. NEET 2022 — Hydrocolloid Carrageen', 'Hydrocolloid carrageen is obtained from which algal group? Also state the stored food of brown algae.', '<b>Carrageen</b> is obtained from <b>Rhodophyceae (red algae)</b>, while <b>algin</b> is from brown algae. Stored food of brown algae (Phaeophyceae) is <b>mannitol or laminarin</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Algae exceptions:</b> <i>Fucus</i> is diplontic; <i>Ectocarpus</i>, <i>Polysiphonia</i>, and kelps are haplo-diplontic; most other algae are haplontic.',
  '<b>Flagella check:</b> Green = 2–8 equal apical; Brown = 2 unequal lateral; Red = absent.',
  '<b>Bryophyte stages:</b> Moss gametophyte = 1st stage <b>protonema</b> (from spore) → 2nd stage <b>leafy stage</b> (lateral bud). Sporophyte depends on gametophyte.',
  '<b>Heterosporous pteridophytes:</b> <i>Selaginella</i> and <i>Salvinia</i> (NOT <i>Salvia</i>!).',
  '<b>Gymnosperm endosperm:</b> Haploid (<i>n</i>), formed before fertilisation. Angiosperm endosperm: Triploid (<i>3n</i>), formed after double fertilisation.',
  '<b>Cone sexuality:</b> <i>Pinus</i> = monoecious; <i>Cycas</i> = dioecious.',
])}
{{CTA}}`
