import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 11 Chapter 2 revision: Whittaker’s 5-kingdom classification, Monera, Protista, Fungi, Plantae/Animalia, and acellular agents (Viruses, Viroids, Prions, Lichens).',
  refs: ['NCERT Biology Class XI — Ch. 2: Biological Classification', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'Five-kingdom classification, Monera (Archaebacteria, Eubacteria, Mycoplasma), Protista (5 groups), Fungi (4 classes + sexual cycle), Plantae/Animalia, Viruses, Viroids, Prions, Lichens',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '20 tagged (2017–2025)'],
  ['Weightage', 'Fungi (7) & Monera (7) = 70%'],
  ['Focus', 'Examples, cell walls, spores, match-the-column'],
  ['Traps', 'Mycoplasma wall, viroid protein coat, fruiting bodies'],
])}
${MAP('Big-Picture Concept Map — Biological Classification', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="bc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="230" y="6" width="220" height="28" rx="6" fill="#0f172a"/>
  <text x="340" y="24" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">Living World (Whittaker, 1969)</text>

  <line x1="270" y1="34" x2="70" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#bc-arr)"/>
  <line x1="305" y1="34" x2="205" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#bc-arr)"/>
  <line x1="340" y1="34" x2="340" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#bc-arr)"/>
  <line x1="375" y1="34" x2="475" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#bc-arr)"/>
  <line x1="410" y1="34" x2="605" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#bc-arr)"/>

  <rect x="12" y="64" width="116" height="44" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="70" y="81" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">1. Monera</text>
  <text x="70" y="96" text-anchor="middle" fill="#334155" font-size="8.5">Prokaryotes • 7 PYQs</text>

  <rect x="147" y="64" width="116" height="44" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
  <text x="205" y="81" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700">2. Protista</text>
  <text x="205" y="96" text-anchor="middle" fill="#334155" font-size="8.5">Single-cell Euk • 2 PYQs</text>

  <rect x="282" y="64" width="116" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="340" y="81" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">3. Fungi</text>
  <text x="340" y="96" text-anchor="middle" fill="#334155" font-size="8.5">Chitin wall • 7 PYQs</text>

  <rect x="417" y="64" width="116" height="44" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="475" y="81" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">4. Plantae</text>
  <text x="475" y="96" text-anchor="middle" fill="#334155" font-size="8.5">Cellulose wall • Autotroph</text>

  <rect x="552" y="64" width="116" height="44" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="1.2"/>
  <text x="610" y="81" text-anchor="middle" fill="#9d174d" font-size="10.5" font-weight="700">5. Animalia</text>
  <text x="610" y="96" text-anchor="middle" fill="#334155" font-size="8.5">No wall • Holozoic</text>

  <rect x="120" y="120" width="440" height="28" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/>
  <text x="340" y="138" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Not in Whittaker’s 5 Kingdoms: Viruses • Viroids • Prions • Lichens (2 PYQs)</text>
</svg>`, 'Every NEET question from this chapter maps to one of these 5 kingdoms or the acellular/symbiotic exceptions.')}

<h3 data-sec="Five-Kingdom Classification">1. Five-Kingdom Classification (R.H. Whittaker, 1969)</h3>
${C('<strong>Aristotle</strong> was the earliest to attempt a scientific basis of classification: plants into <em>trees, shrubs, herbs</em> and animals into <em>with red blood</em> vs <em>without red blood</em>. <strong>Linnaeus</strong> gave the <strong>Two-Kingdom system</strong> (Plantae & Animalia), which failed to distinguish eukaryotes vs prokaryotes, unicellular vs multicellular, and photosynthetic vs non-photosynthetic organisms.')}
${bento(
  span(12, F('Whittaker’s 5 Criteria (1969)', '\\text{Cell structure} \\mid \\text{Body organisation} \\mid \\text{Mode of nutrition} \\mid \\text{Reproduction} \\mid \\text{Phylogenetic relationships}', 'NEET asks which criterion is included/excluded.')),
)}
${T(
  ['Character', 'Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia'],
  [
    ['Cell type', 'Prokaryotic', 'Eukaryotic', 'Eukaryotic', 'Eukaryotic', 'Eukaryotic'],
    ['Cell wall', 'Noncellulosic (polysaccharide + amino acid)', 'Present in some', 'Present (chitin)', 'Present (cellulose)', 'Absent'],
    ['Nuclear membrane', 'Absent', 'Present', 'Present', 'Present', 'Present'],
    ['Body organisation', 'Cellular', 'Cellular', 'Multicellular / loose tissue', 'Tissue / organ', 'Tissue / organ / organ system'],
    ['Mode of nutrition', 'Autotrophic (chemo/photo) & heterotrophic', 'Autotrophic (photo) & heterotrophic', 'Heterotrophic (saprophytic / parasitic)', 'Autotrophic (photosynthetic)', 'Heterotrophic (holozoic / saprophytic)'],
  ]
)}
<div style="margin:8px 0;">
<svg viewBox="0 0 680 145" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="bc-tarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="129" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="26" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Increasing Complexity of Body Organisation &amp; Evolution</text>

  <line x1="60" y1="112" x2="620" y2="112" stroke="#64748b" stroke-width="1.5" marker-end="url(#bc-tarr)"/>
  <text x="340" y="128" text-anchor="middle" fill="#475569" font-size="9">Prokaryote → Unicellular Eukaryote → Multicellular / Loose Tissue → Tissue / Organ → Organ System</text>

  <rect x="28" y="54" width="110" height="44" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="83" y="72" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Monera</text>
  <text x="83" y="87" text-anchor="middle" fill="#334155" font-size="8.2">Cellular (Prok.)</text>

  <rect x="160" y="54" width="110" height="44" rx="6" fill="#d1fae5" stroke="#059669"/>
  <text x="215" y="72" text-anchor="middle" fill="#065f46" font-size="10" font-weight="700">Protista</text>
  <text x="215" y="87" text-anchor="middle" fill="#334155" font-size="8.2">Cellular (Euk.)</text>

  <rect x="292" y="54" width="110" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="347" y="72" text-anchor="middle" fill="#92400e" font-size="10" font-weight="700">Fungi</text>
  <text x="347" y="87" text-anchor="middle" fill="#334155" font-size="8.2">Loose tissue</text>

  <rect x="424" y="54" width="110" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="479" y="72" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">Plantae</text>
  <text x="479" y="87" text-anchor="middle" fill="#334155" font-size="8.2">Tissue / Organ</text>

  <rect x="556" y="54" width="102" height="44" rx="6" fill="#fce7f3" stroke="#db2777"/>
  <text x="607" y="72" text-anchor="middle" fill="#9d174d" font-size="10" font-weight="700">Animalia</text>
  <text x="607" y="87" text-anchor="middle" fill="#334155" font-size="8.2">Organ system</text>

  <line x1="138" y1="76" x2="158" y2="76" stroke="#64748b" stroke-width="1.3" marker-end="url(#bc-tarr)"/>
  <line x1="270" y1="76" x2="290" y2="76" stroke="#64748b" stroke-width="1.3" marker-end="url(#bc-tarr)"/>
  <line x1="402" y1="76" x2="422" y2="76" stroke="#64748b" stroke-width="1.3" marker-end="url(#bc-tarr)"/>
  <line x1="534" y1="76" x2="554" y2="76" stroke="#64748b" stroke-width="1.3" marker-end="url(#bc-tarr)"/>
</svg>
</div>
${NCERT('The three-domain system (Carl Woese) divides Kingdom Monera into two domains (Archaea & Bacteria) and puts all eukaryotes in the third domain (Eukarya), creating a six-kingdom classification.')}
${key('<strong>Plantae</strong> includes partially heterotrophic plants like insectivorous <em>Bladderwort</em>, <em>Venus fly trap</em>, and parasitic <em>Cuscuta</em>. <strong>Animalia</strong> stores food as <strong>glycogen or fat</strong> and shows definite growth pattern.')}

<h3 data-sec="Kingdom Monera">2. Kingdom Monera (7 PYQs)</h3>
${C('Bacteria are the sole members of Kingdom Monera. They are the most abundant micro-organisms, showing the <strong>most extensive metabolic diversity</strong> despite a very simple structure. Grouped into 4 shapes: <strong>Coccus</strong> (spherical), <strong>Bacillus</strong> (rod-shaped), <strong>Vibrium</strong> (comma-shaped), and <strong>Spirillum</strong> (spiral).')}
<div style="margin:8px 0;">
<svg viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="6" y="6" width="668" height="123" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="195" y="24" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Four Basic Bacterial Shapes</text>

  <circle cx="48" cy="68" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/>
  <circle cx="70" cy="68" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/>
  <circle cx="59" cy="50" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/>
  <text x="59" y="102" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600">Coccus</text>
  <text x="59" y="114" text-anchor="middle" fill="#475569" font-size="8">Spherical</text>

  <rect x="118" y="54" width="44" height="18" rx="9" fill="#a7f3d0" stroke="#059669" stroke-width="1.2"/>
  <rect x="132" y="76" width="38" height="14" rx="7" fill="#a7f3d0" stroke="#059669" stroke-width="1.2"/>
  <text x="144" y="102" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600">Bacillus</text>
  <text x="144" y="114" text-anchor="middle" fill="#475569" font-size="8">Rod-shaped</text>

  <path d="M 218 52 C 232 52, 240 64, 232 76 C 228 82, 224 84, 220 84" fill="none" stroke="#d97706" stroke-width="10" stroke-linecap="round"/>
  <text x="228" y="102" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600">Vibrium</text>
  <text x="228" y="114" text-anchor="middle" fill="#475569" font-size="8">Comma-shaped</text>

  <path d="M 284 70 Q 294 46, 306 70 T 328 70 T 348 70" fill="none" stroke="#7c3aed" stroke-width="7" stroke-linecap="round"/>
  <text x="316" y="102" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="600">Spirillum</text>
  <text x="316" y="114" text-anchor="middle" fill="#475569" font-size="8">Spiral</text>

  <line x1="382" y1="16" x2="382" y2="118" stroke="#cbd5e1" stroke-dasharray="4 3"/>

  <text x="528" y="24" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700">Nostoc Filament (Cyanobacteria)</text>
  <rect x="404" y="42" width="248" height="44" rx="22" fill="#ecfdf5" stroke="#10b981" stroke-dasharray="3 2"/>
  <circle cx="430" cy="64" r="11" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>
  <circle cx="456" cy="64" r="11" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>
  <circle cx="484" cy="64" r="13" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
  <circle cx="512" cy="64" r="11" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>
  <circle cx="538" cy="64" r="11" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>
  <circle cx="564" cy="64" r="11" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>
  <circle cx="590" cy="64" r="11" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>
  <circle cx="616" cy="64" r="11" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>
  <text x="484" y="67" text-anchor="middle" fill="#78350f" font-size="8" font-weight="700">H</text>
  <text x="484" y="102" text-anchor="middle" fill="#b45309" font-size="9" font-weight="700">Heterocyst (N₂ fixation)</text>
  <text x="605" y="102" text-anchor="middle" fill="#15803d" font-size="8.5">Mucilaginous sheath</text>
</svg>
</div>
${MATRIX('Major Monera Groups', ['Group', 'Key Feature', 'Habitat / Function', 'NCERT Examples'], [
  ['<strong>Archaebacteria</strong>', 'Different cell wall structure for extreme survival', 'Salty areas, hot springs, marshy areas', '<em>Halophiles</em>, <em>Thermoacidophiles</em>, <em>Methanogens</em> (biogas in gut of ruminants)'],
  ['<strong>Cyanobacteria</strong> (Blue-green algae)', 'Chlorophyll <em>a</em> similar to green plants; oxygenic photosynthesis', 'Freshwater/marine/terrestrial; form blooms in polluted water', '<em>Nostoc</em>, <em>Anabaena</em> (fix atmospheric N₂ in <strong>heterocysts</strong>)'],
  ['<strong>Chemosynthetic autotrophs</strong>', 'Oxidise inorganic substances (nitrates, nitrites, ammonia) for ATP', 'Nutrient recycling (N, P, Fe, S)', '<em>Thiobacillus</em> (denitrification — NEET 2019 PYQ)'],
  ['<strong>Heterotrophic bacteria</strong>', 'Most abundant; major decomposers', 'Curd, antibiotics, N₂ fixation in legumes; also pathogens', '<em>Lactobacillus</em>; Cholera, Typhoid, Tetanus, Citrus canker'],
  ['<strong>Mycoplasma</strong>', '<strong>Completely lack cell wall</strong>; smallest living cells', 'Can survive without oxygen; pass through &lt;1 μm filters', 'Pathogenic in animals and plants'],
])}
${trap('<strong>NEET 2022 PYQ Trap:</strong> Statement II said "Mycoplasma are bacteria with cell wall" — <strong>FALSE</strong>. Mycoplasma <em>completely lack a cell wall</em> and can survive without oxygen.')}
${key('Bacterial reproduction: mainly <strong>fission</strong>; under unfavourable conditions they produce <strong>spores</strong>; they also show a primitive type of DNA transfer (conjugation/transformation/transduction).')}

<h3 data-sec="Kingdom Protista">3. Kingdom Protista (2 PYQs)</h3>
${C('All single-celled eukaryotes are placed under Protista (boundaries are not well defined). Primarily aquatic; link with plants, animals, and fungi. Reproduce asexually and sexually by cell fusion and zygote formation.')}
${T(
  ['Group', 'Cell Wall / Covering', 'Pigments / Nutrition', 'Locomotion / Key Trait', 'NCERT Examples'],
  [
    ['<strong>Chrysophytes</strong> (Diatoms & Desmids)', 'Silica-impregnated; two thin overlapping shells (soap-box)', 'Photosynthetic (<strong>chief producers in oceans</strong>)', 'Float passively; <strong>diatomaceous earth</strong> (polishing, filtration)', 'Diatoms, Golden algae (Desmids)'],
    ['<strong>Dinoflagellates</strong>', 'Stiff cellulose plates on outer surface', 'Photosynthetic (yellow, green, brown, blue, red)', '2 flagella (1 longitudinal, 1 transverse); <strong>red tides</strong>', '<em>Gonyaulax</em> (toxins kill marine animals)'],
    ['<strong>Euglenoids</strong>', 'No cell wall; protein-rich layer <strong>pellicle</strong>', 'Photosynthetic in light, heterotrophic in dark (mixotrophic)', '2 flagella (1 short, 1 long)', '<em>Euglena</em>'],
    ['<strong>Slime Moulds</strong>', 'No cell wall in plasmodium; spores have true walls', 'Saprophytic (engulf decaying twigs/leaves)', 'Aggregate as <strong>plasmodium</strong>; spores dispersed by air currents', 'Acellular slime moulds'],
    ['<strong>Protozoans</strong>', 'No cell wall', 'Heterotrophic (predators or parasites)', 'Amoeboid, Flagellated, Ciliated (gullet), Sporozoans', '<em>Amoeba</em>, <em>Entamoeba</em>, <em>Trypanosoma</em>, <em>Paramecium</em>, <em>Plasmodium</em>'],
  ]
)}
<div style="margin:8px 0;">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="6" y="6" width="668" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <rect x="52" y="34" width="68" height="24" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <rect x="48" y="30" width="76" height="14" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="1.3"/>
  <text x="86" y="76" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Diatom</text>
  <text x="86" y="89" text-anchor="middle" fill="#475569" font-size="8">Silica soap-box shells</text>
  <text x="86" y="100" text-anchor="middle" fill="#b45309" font-size="7.8">Chief ocean producer</text>

  <polygon points="240,26 266,52 240,70 214,52" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <line x1="214" y1="52" x2="266" y2="52" stroke="#991b1b" stroke-width="1.2"/>
  <path d="M 240 70 Q 252 80 264 72" fill="none" stroke="#dc2626" stroke-width="1.3"/>
  <text x="240" y="86" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Dinoflagellate</text>
  <text x="240" y="99" text-anchor="middle" fill="#475569" font-size="8">2 flagella + red tides</text>

  <ellipse cx="408" cy="48" rx="34" ry="15" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <path d="M 442 48 Q 456 36 468 48" fill="none" stroke="#15803d" stroke-width="1.4"/>
  <circle cx="432" cy="45" r="2.5" fill="#dc2626"/>
  <text x="408" y="76" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Euglena</text>
  <text x="408" y="89" text-anchor="middle" fill="#475569" font-size="8">Pellicle • Mixotrophic</text>
  <text x="408" y="100" text-anchor="middle" fill="#15803d" font-size="7.8">1 long + 1 short flagellum</text>

  <ellipse cx="578" cy="48" rx="38" ry="16" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.3"/>
  <circle cx="566" cy="47" r="6" fill="#818cf8"/>
  <circle cx="580" cy="45" r="2.5" fill="#312e81"/>
  <text x="578" y="76" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Paramecium</text>
  <text x="578" y="89" text-anchor="middle" fill="#475569" font-size="8">Cilia + 2 nuclei</text>
  <text x="578" y="100" text-anchor="middle" fill="#4338ca" font-size="7.8">NEET 2018 PYQ</text>
</svg>
</div>
${key('<strong>Ciliates differ from all other protozoans</strong> in having <strong>two types of nuclei</strong> (macronucleus and micronucleus) — directly asked in NEET 2018!')}

<h3 data-sec="Kingdom Fungi">4. Kingdom Fungi (7 PYQs)</h3>
${C('Unique kingdom of <strong>heterotrophic</strong> organisms. Filamentous body consists of <strong>hyphae</strong> forming a network called <strong>mycelium</strong>. Cell walls are composed of <strong>chitin and polysaccharides</strong>. Hyphae may be <strong>coenocytic</strong> (aseptate, multinucleate) or <strong>septate</strong>. Most are saprophytes; some are parasites or symbionts (<strong>lichens</strong> with algae; <strong>mycorrhiza</strong> with roots of higher plants).')}
${STEPS('Sexual Cycle in Fungi (3 Sequential Steps)', [
  '<strong>Plasmogamy:</strong> Fusion of protoplasm between two motile or non-motile gametes.',
  '<strong>Karyogamy:</strong> Fusion of two nuclei to form a diploid zygote (in Ascomycetes & Basidiomycetes, an intervening <strong>dikaryophase (n + n)</strong> occurs before karyogamy!).',
  '<strong>Meiosis:</strong> Occurs in the zygote resulting in haploid spores.',
])}
<div style="margin:8px 0;">
<svg viewBox="0 0 680 126" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="bc-farr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="6" y="6" width="668" height="114" rx="8" fill="#fffbeb" stroke="#fcd34d"/>
  <text x="340" y="24" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">Fungal Sexual Cycle &amp; Dikaryophase (n + n)</text>

  <rect x="24" y="42" width="108" height="44" rx="6" fill="#fff" stroke="#d97706"/>
  <text x="78" y="61" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700">Haploid Hyphae</text>
  <text x="78" y="75" text-anchor="middle" fill="#92400e" font-size="8.5">(n) + (n)</text>

  <line x1="132" y1="64" x2="174" y2="64" stroke="#b45309" stroke-width="1.5" marker-end="url(#bc-farr)"/>
  <text x="153" y="56" text-anchor="middle" fill="#78350f" font-size="7.5">Plasmogamy</text>

  <rect x="176" y="42" width="132" height="44" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
  <text x="242" y="61" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700">Dikaryon (n + n)</text>
  <text x="242" y="75" text-anchor="middle" fill="#92400e" font-size="8">Ascomycetes &amp; Basidiomycetes</text>

  <line x1="308" y1="64" x2="352" y2="64" stroke="#b45309" stroke-width="1.5" marker-end="url(#bc-farr)"/>
  <text x="330" y="56" text-anchor="middle" fill="#78350f" font-size="7.5">Karyogamy</text>

  <rect x="354" y="42" width="110" height="44" rx="6" fill="#fff" stroke="#d97706"/>
  <text x="409" y="61" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700">Diploid Zygote</text>
  <text x="409" y="75" text-anchor="middle" fill="#92400e" font-size="8.5">(2n)</text>

  <line x1="464" y1="64" x2="506" y2="64" stroke="#b45309" stroke-width="1.5" marker-end="url(#bc-farr)"/>
  <text x="485" y="56" text-anchor="middle" fill="#78350f" font-size="7.5">Meiosis</text>

  <rect x="508" y="42" width="144" height="44" rx="6" fill="#fff" stroke="#d97706"/>
  <text x="580" y="61" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700">Haploid Spores (n)</text>
  <text x="580" y="75" text-anchor="middle" fill="#92400e" font-size="8">Ascospores / Basidiospores</text>

  <text x="340" y="106" text-anchor="middle" fill="#78350f" font-size="8.5">Criteria for Fungi classification (NEET 2024): Morphology of mycelium • Mode of spore formation • Fruiting bodies (NOT cell wall composition!)</text>
</svg>
</div>
${MATRIX('Four Classes of Kingdom Fungi', ['Class', 'Mycelium', 'Asexual Spores', 'Sexual Spores / Fruiting Body', 'NCERT Examples'], [
  ['<strong>Phycomycetes</strong> (Lower fungi)', 'Aseptate, coenocytic', 'Zoospores (motile) or aplanospores (non-motile); endogenous', 'Zygospore', '<em>Mucor</em>, <em>Rhizopus</em> (bread mould), <em>Albugo</em> (mustard parasite)'],
  ['<strong>Ascomycetes</strong> (Sac-fungi)', 'Branched, septate', '<strong>Conidia</strong> (exogenous on conidiophores)', '<strong>Ascospores</strong> (endogenous in asci / ascocarps)', '<em>Aspergillus</em>, <em>Claviceps</em>, <em>Neurospora</em> (genetics), <em>Penicillium</em>, Yeast, Morels &amp; truffles'],
  ['<strong>Basidiomycetes</strong> (Club fungi)', 'Branched, septate', 'Generally not found (fragmentation common)', '<strong>Basidiospores</strong> (exogenous on basidia / basidiocarps)', '<em>Agaricus</em> (mushroom), <em>Ustilago</em> (smut), <em>Puccinia</em> (rust)'],
  ['<strong>Deuteromycetes</strong> (Imperfect fungi)', 'Branched, septate', '<strong>Conidia</strong> only', 'Sexual stage <strong>not known</strong>', '<em>Alternaria</em>, <em>Colletotrichum</em>, <em>Trichoderma</em>'],
])}
${trap('<strong>Endogenous vs Exogenous:</strong> <strong>Ascospores</strong> are produced <em>endogenously</em> inside asci, whereas <strong>basidiospores</strong> and <strong>conidia</strong> are produced <em>exogenously</em>. NEET frequently flips these words!')}

<h3 data-sec="Viruses, Viroids, Prions & Lichens">5. Viruses, Viroids, Prions &amp; Lichens (2 PYQs)</h3>
${C('Whittaker’s 5-kingdom classification excludes acellular organisms (<strong>viruses, viroids, prions</strong>) and <strong>lichens</strong>. Viruses are inert crystalline structures outside the host cell; once they infect a cell, they take over its machinery (obligate parasites).')}
<div style="margin:8px 0;">
<svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="6" y="6" width="668" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="168" y="24" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">Tobacco Mosaic Virus (TMV)</text>
  <rect x="130" y="34" width="76" height="72" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <path d="M 148 40 C 188 46, 148 58, 188 64 C 148 70, 188 82, 148 88 C 188 94, 152 100, 178 102" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="218" y="54" fill="#1e3a8a" font-size="8.5" font-weight="600">Capsid (capsomeres)</text>
  <text x="218" y="70" fill="#dc2626" font-size="8.5" font-weight="600">ssRNA (helical)</text>
  <text x="168" y="122" text-anchor="middle" fill="#475569" font-size="8">Plant virus: generally ssRNA</text>

  <line x1="340" y1="16" x2="340" y2="124" stroke="#cbd5e1" stroke-dasharray="4 3"/>

  <text x="510" y="24" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">Bacteriophage (T-type)</text>
  <polygon points="510,32 532,44 532,64 510,74 488,64 488,44" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <rect x="502" y="74" width="16" height="24" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/>
  <line x1="502" y1="98" x2="480" y2="112" stroke="#15803d" stroke-width="1.5"/>
  <line x1="518" y1="98" x2="540" y2="112" stroke="#15803d" stroke-width="1.5"/>
  <line x1="504" y1="98" x2="492" y2="114" stroke="#15803d" stroke-width="1.3"/>
  <line x1="516" y1="98" x2="528" y2="114" stroke="#15803d" stroke-width="1.3"/>
  <text x="546" y="48" fill="#14532d" font-size="8.5" font-weight="600">Head (dsDNA)</text>
  <text x="546" y="88" fill="#14532d" font-size="8.5" font-weight="600">Sheath &amp; Collar</text>
  <text x="546" y="106" fill="#14532d" font-size="8.5" font-weight="600">Tail fibres</text>
  <text x="510" y="128" text-anchor="middle" fill="#475569" font-size="8">Bacterial virus: generally dsDNA</text>
</svg>
</div>
${T(
  ['Agent', 'Discovered By / Year', 'Composition', 'Key Disease / Fact'],
  [
    ['<strong>Virus</strong>', 'D.J. Ivanowsky (1892), Beijerinck (1898), W.M. Stanley (1935)', 'Nucleoprotein: protein coat (<strong>capsid</strong>) + genetic material (<strong>RNA OR DNA</strong>, never both)', '<em>Contagium vivum fluidum</em>; Mumps, small pox, herpes, AIDS, mosaic, leaf rolling'],
    ['<strong>Viroid</strong>', 'T.O. Diener (1971)', '<strong>Free RNA only</strong> — lacks protein coat; low molecular weight', 'Causes <strong>Potato spindle tuber disease</strong> (NEET 2020 PYQ)'],
    ['<strong>Prion</strong>', '—', '<strong>Abnormally folded protein</strong> (similar in size to viruses)', '<strong>BSE</strong> (mad cow disease) &amp; <strong>CJD</strong> (human analogue)'],
    ['<strong>Lichen</strong>', '—', 'Symbiotic association: <strong>Phycobiont</strong> (algae, autotrophic) + <strong>Mycobiont</strong> (fungi, heterotrophic)', 'Very good <strong>SO₂ pollution indicators</strong> (do not grow in polluted areas)'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Whittaker Complexity Order (NEET 2025 Q132)',
  'Arrange in increasing order of complexity of body organisation: A. Multicellular heterotrophs with chitin wall (Fungi), B. Heterotrophs with tissue/organ/organ system (Animalia), C. Prokaryotes with polysaccharide + amino acid wall (Monera).',
  'Monera (prokaryotic, cellular) &lt; Fungi (multicellular / loose tissue) &lt; Animalia (tissue / organ / organ system). Order: <strong>C → A → B</strong>.'
)}
${ex(
  '2. Fungal Classification Criteria (NEET 2024 Q125)',
  'Which one of the following is <u>not</u> a criterion for classification of fungi?',
  'NCERT lists <strong>3 criteria</strong>: morphology of mycelium, mode of spore formation, and fruiting bodies. Features like <em>mode of nutrition</em> or <em>cell wall composition</em> are NOT used to divide Fungi into its 4 classes.'
)}
${ex(
  '3. Match Fungi Common Names (NEET 2024 Q110)',
  'Match: A. <em>Rhizopus</em>, B. <em>Ustilago</em>, C. <em>Puccinia</em>, D. <em>Agaricus</em>.',
  '<strong>A-III</strong> (Bread mould), <strong>B-II</strong> (Smut fungus), <strong>C-IV</strong> (Rust fungus), <strong>D-I</strong> (Mushroom).'
)}
${ex(
  '4. Mycoplasma Statement Question (NEET 2022 Q168)',
  'Statement I: Mycoplasma can pass through less than 1 micron filter size. Statement II: Mycoplasma are bacteria with cell wall.',
  '<strong>Statement I is correct</strong> (smallest living cells, &lt;1 μm). <strong>Statement II is incorrect</strong> (Mycoplasma completely lack a cell wall).'
)}
${ex(
  '5. Viroids (NEET 2020 Q57)',
  'Which of the following is correct about viroids?',
  'They have <strong>free RNA without a protein coat</strong> (discovered by T.O. Diener, 1971; low molecular weight RNA causing potato spindle tuber disease).'
)}
${ex(
  '6. Chief Producers in Oceans (NEET 2018 Q152)',
  'Which of the following organisms are known as chief producers in the oceans?',
  '<strong>Diatoms</strong> (Chrysophytes). Their siliceous cell walls form diatomaceous earth over billions of years.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam, verify these 8 high-yield facts', [
  '<strong>Whittaker’s 5 criteria:</strong> cell structure, body organisation, mode of nutrition, reproduction, phylogenetic relationships.',
  '<strong>Archaebacteria:</strong> special cell wall structure; methanogens live in gut of ruminants &amp; produce methane (biogas).',
  '<strong>Heterocysts:</strong> thick-walled cells in <em>Nostoc</em> &amp; <em>Anabaena</em> for N₂ fixation.',
  '<strong>Mycoplasma:</strong> smallest living cells, <em>no cell wall</em>, survive without oxygen.',
  '<strong>Diatoms</strong> = chief producers in oceans; <em>Gonyaulax</em> = red tides; <em>Euglena</em> = pellicle + mixotrophic.',
  '<strong>Ciliates</strong> (<em>Paramecium</em>) differ from all other protozoans by having <strong>two types of nuclei</strong>.',
  '<strong>Fungi dikaryophase (n + n):</strong> seen in Ascomycetes &amp; Basidiomycetes; <em>Trichoderma/Alternaria/Colletotrichum</em> = Deuteromycetes.',
  '<strong>Viroids</strong> = free low-MW RNA (no protein coat); <strong>Prions</strong> = abnormally folded proteins (BSE/CJD); <strong>Lichens</strong> = SO₂ pollution indicators.',
])}
{{CTA}}`
