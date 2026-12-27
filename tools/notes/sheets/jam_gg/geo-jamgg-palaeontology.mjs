import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM GG revision sheet for Palaeontology: fossilisation modes, biostratigraphy and index fossils, morphology and geological ranges of major invertebrate phyla, Gondwana flora, Siwalik vertebrates, and Foraminifera microfossils.',
  refs: ['Clarkson — Invertebrate Palaeontology & Evolution', 'Bignot — Elements of Micropalaeontology', 'IIT JAM Geology (GG) PYQs 2016–2026'],
  scope: 'Evolution & Fossils · Index Fossils & Biostratigraphy · Brachiopods · Bivalves · Gastropods · Cephalopods & Sutures · Trilobites · Echinoids · Corals · Graptolites · Gondwana Flora · Siwalik Vertebrates · Microfossils (Foraminifera)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '37 (2016–2026)'],
  ['Mix', '26 MCQ · 10 MSQ · 1 NAT'],
  ['Top Focus', 'Invertebrates (19) · Flora/Vertebrates (10)'],
  ['Traps', 'Symmetry · Suture types · Sinistral/Dextral'],
])}

${MAP('Big-Picture Palaeontology Concept Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pal-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="260" y="10" width="160" height="30" rx="6" fill="#0f172a"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">PALAEONTOLOGY</text>

  <line x1="290" y1="40" x2="90" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#pal-arr)"/>
  <line x1="320" y1="40" x2="255" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#pal-arr)"/>
  <line x1="360" y1="40" x2="425" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#pal-arr)"/>
  <line x1="390" y1="40" x2="590" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#pal-arr)"/>

  <rect x="14" y="70" width="152" height="72" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
  <text x="90" y="88" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Fossilisation &amp; Time</text>
  <text x="90" y="104" text-anchor="middle" fill="#334155" font-size="9.2">Body vs Trace (Ichnology)</text>
  <text x="90" y="118" text-anchor="middle" fill="#334155" font-size="9.2">Permineralisation · Mould/Cast</text>
  <text x="90" y="132" text-anchor="middle" fill="#334155" font-size="9.2">Index Fossils · Biozones</text>

  <rect x="180" y="70" width="152" height="72" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1"/>
  <text x="256" y="88" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Invertebrates (51%)</text>
  <text x="256" y="104" text-anchor="middle" fill="#1e40af" font-size="9.2">Brachiopods · Bivalves</text>
  <text x="256" y="118" text-anchor="middle" fill="#1e40af" font-size="9.2">Gastropods · Cephalopods</text>
  <text x="256" y="132" text-anchor="middle" fill="#1e40af" font-size="9.2">Trilobites · Echinoids · Corals</text>

  <rect x="348" y="70" width="152" height="72" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1"/>
  <text x="424" y="88" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Flora &amp; Vertebrates (27%)</text>
  <text x="424" y="104" text-anchor="middle" fill="#166534" font-size="9.2">Gondwana: Glossopteris</text>
  <text x="424" y="118" text-anchor="middle" fill="#166534" font-size="9.2">Upper: Ptilophyllum</text>
  <text x="424" y="132" text-anchor="middle" fill="#166534" font-size="9.2">Siwalik: Proboscidea, Equids</text>

  <rect x="514" y="70" width="152" height="72" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1"/>
  <text x="590" y="88" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="700">Microfossils</text>
  <text x="590" y="104" text-anchor="middle" fill="#854d0e" font-size="9.2">Foraminifera (Test walls)</text>
  <text x="590" y="118" text-anchor="middle" fill="#854d0e" font-size="9.2">Planktic vs Benthic</text>
  <text x="590" y="132" text-anchor="middle" fill="#854d0e" font-size="9.2">Palaeoclimate &amp; Age</text>
</svg>`, 'High-yield roadmap linking JAM GG syllabus weights to core testable concepts.')}

<h3 data-sec="Fossilisation & Ichnology">1. Modes of Fossilisation, Body vs Trace Fossils</h3>
${C('<strong>Fossilisation</strong> requires rapid burial, anoxic/low-energy conditions, and presence of hard parts (calcite, aragonite, silica, chitin, phosphate, bone). Taphonomy covers everything from death (necrology) to burial (biostratinomy) and post-burial alteration (diagenesis).')}

${T(
  ['Mode', 'Process', 'Typical Example / Material'],
  [
    ['Permineralisation', 'Minerals (SiO₂, CaCO₃, pyrite) precipitate inside pores of original skeleton/wood', 'Petrified wood, dinosaur bone'],
    ['Replacement', 'Original shell/tissue dissolves atom-by-atom and is replaced by another mineral', 'Pyritised ammonites, silicified brachiopods'],
    ['Recrystallisation', 'Mineralogy stays same chemically (CaCO₃) but crystal size/polymorph changes (aragonite → calcite)', 'Mollusc shells, corals'],
    ['Mould & Cast', 'Shell dissolves leaving hollow cavity (external/internal mould); later filled to form a cast', 'Steinkern (internal mould) of bivalves'],
    ['Carbonisation', 'Volatile elements escape leaving thin dark carbon film', 'Graptolites, plant leaves (Glossopteris)'],
    ['Unaltered Preservation', 'Original soft/hard parts preserved in amber, ice, tar pits, or dry caves', 'Insects in amber, woolly mammoth'],
  ]
)}

${VS(
  'Body Fossils (Morphological remains)',
  ['Actual hard parts (shells, bones, teeth, tests)', 'Moulds, casts, petrified wood, pollen/spores', 'Coprolites? <strong>NO</strong> — coprolites are trace fossils'],
  'Trace Fossils / Ichnofossils (Ichnology)',
  ['Evidence of organism behaviour / activity', 'Tracks, trails, burrows, borings, feeding marks', 'Coprolites (fossil faeces), gastroliths, nests']
)}

${trap('<strong>JAM GG 2023 &amp; 2024 trap:</strong> Ichnology studies <em>trace fossils</em> (burrows, tracks, trails, borings, coprolites). Teeth, bones, shells, and internal moulds (steinkerns) are <strong>body fossils</strong>, NOT trace fossils.')}

<h3 data-sec="Index Fossils & Biostratigraphy">2. Index Fossils &amp; Biostratigraphic Principles</h3>
${C('An <strong>index (zone) fossil</strong> defines a narrow interval of geological time and enables correlation across distant regions. Not every fossil makes a good index fossil — long-ranging or facies-bound organisms are poor time markers.')}

${bento(
  span(6, DEF('5 Criteria for an Ideal Index Fossil', '1. <strong>Short vertical (stratigraphic) range</strong> (rapid evolution)<br>2. <strong>Wide geographic distribution</strong> (often planktic/nektonic)<br>3. <strong>Facies independence</strong> (lives in many environments)<br>4. <strong>Abundant</strong> and easy to preserve<br>5. <strong>Easily identifiable</strong> morphology')),
  span(6, DEF('Key Biozone Types (ISSC)', '<strong>Taxon-range zone:</strong> total vertical range of a single taxon.<br><strong>Concurrent-range zone:</strong> overlapping range of two taxa.<br><strong>Interval zone:</strong> between two biohorizons (FAD/LAD).<br><strong>Acme / Abundance zone:</strong> peak abundance of a taxon.<br><strong>Assemblage zone:</strong> natural association of ≥3 taxa.'))
)}

${key('<strong>FAD</strong> (First Appearance Datum) and <strong>LAD</strong> (Last Appearance Datum) are the primary tie-points used in chronostratigraphic correlation. Ammonoids (Mesozoic), graptolites (Lower Palaeozoic), conodonts (Cambrian–Triassic), and planktic foraminifera (Cretaceous–Cenozoic) are classic index fossils.')}

<h3 data-sec="Brachiopods vs Bivalves">3. Brachiopods vs Bivalves (Pelecypods)</h3>
${C('Brachiopods and Bivalves are both bivalved marine invertebrates, but they belong to completely different phyla and have <strong>perpendicular planes of symmetry</strong>. This symmetry distinction is one of the most repeated IIT JAM GG questions.')}

<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Brachiopod panel -->
  <rect x="14" y="10" width="318" height="155" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="173" y="30" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Brachiopoda (Inequivalve, Equilateral)</text>
  <text x="173" y="45" text-anchor="middle" fill="#475569" font-size="9">Symmetry plane cuts THROUGH both valves</text>

  <!-- Dorsal/Ventral view -->
  <ellipse cx="115" cy="100" rx="52" ry="38" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
  <line x1="115" y1="54" x2="115" y2="146" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="115" y="156" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="600">Plane of Symmetry</text>
  <circle cx="115" cy="65" r="4" fill="#1d4ed8"/>
  <text x="150" y="67" fill="#1e3a8a" font-size="8.5">Pedicle foramen</text>

  <!-- Side profile -->
  <path d="M 235 66 Q 278 96 235 134" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
  <path d="M 235 66 Q 214 96 235 134" fill="#93c5fd" stroke="#1e40af" stroke-width="1.5"/>
  <text x="274" y="88" fill="#1e3a8a" font-size="8.5">Pedicle (ventral)</text>
  <text x="274" y="99" fill="#1e3a8a" font-size="8.5">valve (larger)</text>
  <text x="200" y="120" text-anchor="end" fill="#1e40af" font-size="8.5">Brachial</text>
  <text x="200" y="131" text-anchor="end" fill="#1e40af" font-size="8.5">(dorsal)</text>

  <!-- Bivalve panel -->
  <rect x="348" y="10" width="318" height="155" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="507" y="30" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Bivalvia (Equivalve, Inequilateral)</text>
  <text x="507" y="45" text-anchor="middle" fill="#475569" font-size="9">Symmetry plane runs BETWEEN the two valves</text>

  <!-- Lateral view -->
  <path d="M 412 72 Q 465 56 490 98 Q 478 138 422 132 Q 388 122 412 72 Z" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
  <circle cx="430" cy="68" r="3" fill="#15803d"/>
  <text x="430" y="61" text-anchor="middle" fill="#14532d" font-size="8.5">Umbo</text>
  <text x="444" y="105" text-anchor="middle" fill="#166534" font-size="8.5">Right / Left valve</text>
  <text x="444" y="117" text-anchor="middle" fill="#166534" font-size="8">Pallial line + sinus</text>

  <!-- End profile -->
  <path d="M 580 68 Q 612 100 580 132" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
  <path d="M 580 68 Q 548 100 580 132" fill="#bbf7d0" stroke="#15803d" stroke-width="1.5"/>
  <line x1="580" y1="54" x2="580" y2="146" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="580" y="156" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="600">Plane of Symmetry</text>
</svg>
</div>

${T(
  ['Feature', 'Brachiopoda', 'Bivalvia (Pelecypoda)'],
  [
    ['Valve designation', '<strong>Pedicle (ventral)</strong> &amp; <strong>Brachial (dorsal)</strong>', '<strong>Left</strong> &amp; <strong>Right</strong> valves'],
    ['Equivalve / Equilateral', 'Inequivalve, <strong>equilateral</strong>', '<strong>Equivalve</strong>, inequilateral'],
    ['Plane of symmetry', 'Bisects each valve (perpendicular to commissure)', 'Between the two valves (along commissure)'],
    ['Key internal structures', '<strong>Lophophore</strong>, brachidium (loop/spire), delthyrium, pedicle foramen, cardinal process', 'Hinge teeth &amp; sockets (taxodont, heterodont, dysodont), adductor scars, pallial line &amp; sinus'],
    ['Shell mineralogy', 'Low-Mg calcite (articulate); calcium phosphate (inarticulate, e.g. Lingula)', 'Aragonite and/or calcite'],
    ['Life mode', 'Exclusively marine, sessile benthic', 'Marine &amp; freshwater; benthic, burrowing, boring (Pholas), or <strong>nektic/swimming (Pecten)</strong>'],
    ['Geological peak', 'Palaeozoic (Ordovician–Permian)', 'Mesozoic–Cenozoic (still diverse)'],
  ]
)}

${key('<strong>Classic JAM GG PYQ facts:</strong> <strong>Delthyrium</strong> = triangular opening beneath the umbo of the pedicle valve in Brachiopods. <strong>Pecten</strong> (scallop) is a classic <em>nektic/swimming</em> bivalve that claps its valves to jet away from predators. <strong>Boring bivalves</strong> (e.g. <em>Pholas</em>, <em>Lithophaga</em>) inhabit rocky intertidal / littoral zones.')}

<h3 data-sec="Gastropods & Cephalopods">4. Gastropods &amp; Cephalopods (Ammonoids &amp; Sutures)</h3>
${C('<strong>Gastropods</strong> have a single univalve, typically helically coiled shell (no chambers). They range from Cambrian to Recent and include marine, freshwater, and terrestrial forms. <strong>Dextral vs sinistral coiling</strong> is tested by holding the shell with the apex pointing <strong>up</strong> and the aperture facing <strong>you</strong>.')}

<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Gastropod coiling -->
  <rect x="14" y="8" width="210" height="124" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="119" y="25" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Gastropod Coiling (Apex UP)</text>
  <!-- Dextral -->
  <polygon points="64,38 50,62 78,62" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>
  <rect x="44" y="62" width="40" height="16" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
  <ellipse cx="78" cy="96" rx="13" ry="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <text x="66" y="125" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="700">Dextral (Right)</text>
  <!-- Sinistral -->
  <polygon points="170,38 156,62 184,62" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>
  <rect x="150" y="62" width="40" height="16" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
  <ellipse cx="156" cy="96" rx="13" ry="18" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="168" y="125" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="700">Sinistral (Left)</text>

  <!-- Cephalopod sutures -->
  <rect x="238" y="8" width="428" height="124" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="452" y="25" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Cephalopod Suture Patterns (Arrow → Aperture / Anterior)</text>

  <!-- Orthoceratitic -->
  <text x="252" y="47" fill="#334155" font-size="9" font-weight="700">Orthoceratitic (Nautiloid)</text>
  <path d="M 380 44 Q 440 38 500 44 Q 560 50 620 44" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <text x="632" y="47" fill="#64748b" font-size="8.2">Simple</text>

  <!-- Goniatitic -->
  <text x="252" y="70" fill="#1e3a8a" font-size="9" font-weight="700">Goniatitic (Dev–Perm)</text>
  <path d="M 380 67 L 405 58 L 430 76 L 455 58 L 480 76 L 505 58 L 530 76 L 555 58 L 580 76 L 620 67" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="632" y="70" fill="#64748b" font-size="8.2">Zig-zag</text>

  <!-- Ceratitic -->
  <text x="252" y="94" fill="#15803d" font-size="9" font-weight="700">Ceratitic (Perm–Trias)</text>
  <path d="M 380 91 C 395 79, 415 79, 430 91 C 434 100, 440 96, 444 102 C 448 96, 454 100, 458 91 C 473 79, 493 79, 508 91 C 512 100, 518 96, 522 102 C 526 96, 532 100, 536 91 C 551 79, 571 79, 586 91" fill="none" stroke="#15803d" stroke-width="1.6"/>
  <text x="596" y="94" fill="#15803d" font-size="7.8">Smooth saddle,</text>
  <text x="596" y="103" fill="#15803d" font-size="7.8">frilled lobe</text>

  <!-- Ammonitic -->
  <text x="252" y="118" fill="#b45309" font-size="9" font-weight="700">Ammonitic (Jur–Cret)</text>
  <path d="M 380 116 c 8,-10 10,-4 16,-12 c 6,8 8,2 16,12 c 6,9 10,4 16,12 c 6,-8 10,-3 16,-12 c 8,-10 10,-4 16,-12 c 6,8 8,2 16,12 c 6,9 10,4 16,12 c 6,-8 10,-3 16,-12 c 8,-10 10,-4 16,-12 c 6,8 8,2 16,12 c 6,9 10,4 16,12" fill="none" stroke="#b45309" stroke-width="1.5"/>
  <text x="596" y="118" fill="#b45309" font-size="7.8">Both frilled</text>
  <text x="596" y="127" fill="#b45309" font-size="7.8">(complex)</text>
</svg>
</div>

${bento(
  span(6, DEF('Gastropod Coiling Rule', 'Hold apex <strong>UP</strong>, aperture facing <strong>you</strong>:<br>• Aperture on <strong>RIGHT</strong> → <strong>Dextral</strong> (~90% of genera: <em>Turritella, Conus, Murex</em>).<br>• Aperture on <strong>LEFT</strong> → <strong>Sinistral</strong> (classic PYQ genus: <strong><em>Physa</em></strong>, also <em>Busycon perversum</em>, <em>Planorbis</em> pseudo-sinistral).')),
  span(6, DEF('Cephalopod Suture Definitions', '• <strong>Saddle:</strong> flexure pointing <em>towards</em> the aperture (anterior).<br>• <strong>Lobe:</strong> flexure pointing <em>away</em> from the aperture (posterior).<br>• <strong>Nautiloid</strong> vs <strong>Ammonoid</strong>: Nautiloids have central siphuncle + simple sutures; Ammonoids have marginal/ventral siphuncle + folded sutures.'))
)}

<h3 data-sec="Trilobites, Echinoids, Corals & Graptolites">5. Trilobites, Echinoids, Corals &amp; Graptolites</h3>

<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Trilobite schematic -->
  <rect x="14" y="8" width="290" height="139" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="159" y="25" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Trilobite Dorsal Morphology</text>
  <!-- Cephalon -->
  <path d="M 96 66 Q 159 30 222 66 L 210 72 L 108 72 Z" fill="#e0e7ff" stroke="#3730a3" stroke-width="1.3"/>
  <ellipse cx="159" cy="54" rx="18" ry="15" fill="#c7d2fe" stroke="#3730a3" stroke-width="1.2"/>
  <text x="159" y="57" text-anchor="middle" fill="#1e1b4b" font-size="7.5" font-weight="700">Glabella</text>
  <!-- Thorax -->
  <rect x="112" y="72" width="94" height="36" fill="#ede9fe" stroke="#5b21b6" stroke-width="1.2"/>
  <line x1="142" y1="72" x2="142" y2="108" stroke="#5b21b6" stroke-width="1"/>
  <line x1="176" y1="72" x2="176" y2="108" stroke="#5b21b6" stroke-width="1"/>
  <line x1="112" y1="84" x2="206" y2="84" stroke="#5b21b6" stroke-width="0.9"/>
  <line x1="112" y1="96" x2="206" y2="96" stroke="#5b21b6" stroke-width="0.9"/>
  <!-- Pygidium -->
  <path d="M 116 108 L 202 108 Q 159 140 116 108 Z" fill="#ddd6fe" stroke="#5b21b6" stroke-width="1.3"/>
  <text x="159" y="120" text-anchor="middle" fill="#3b0764" font-size="7.5" font-weight="700">Pygidium</text>
  <!-- Labels -->
  <text x="72" y="56" text-anchor="end" fill="#3730a3" font-size="8.2" font-weight="600">Cephalon</text>
  <text x="72" y="93" text-anchor="end" fill="#5b21b6" font-size="8.2" font-weight="600">Thorax</text>
  <text x="72" y="118" text-anchor="end" fill="#5b21b6" font-size="8.2" font-weight="600">Pygidium</text>
  <text x="234" y="56" fill="#3730a3" font-size="8">Facial suture</text>
  <text x="234" y="93" fill="#5b21b6" font-size="8">Axial + 2 pleural</text>
  <text x="234" y="103" fill="#5b21b6" font-size="8">lobes (3-fold)</text>

  <!-- Key morphological terms card -->
  <rect x="320" y="8" width="346" height="139" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="493" y="25" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">High-Yield Diagnostic Terms (PYQ Match-List)</text>
  <text x="336" y="47" fill="#0f172a" font-size="9" font-weight="700">• Dissepiment</text><text x="435" y="47" fill="#334155" font-size="9">→ Anthozoa (Corals) — curved vesicle plates</text>
  <text x="336" y="65" fill="#0f172a" font-size="9" font-weight="700">• Delthyrium</text><text x="435" y="65" fill="#334155" font-size="9">→ Brachiopoda — pedicle valve opening</text>
  <text x="336" y="83" fill="#0f172a" font-size="9" font-weight="700">• Pygidium</text><text x="435" y="83" fill="#334155" font-size="9">→ Trilobita — fused posterior tail shield</text>
  <text x="336" y="101" fill="#0f172a" font-size="9" font-weight="700">• Ambulacrum</text><text x="435" y="101" fill="#334155" font-size="9">→ Echinodermata — tube-feet pore rows</text>
  <text x="336" y="119" fill="#0f172a" font-size="9" font-weight="700">• Theca / Rhabdosome</text><text x="435" y="119" fill="#334155" font-size="9">→ Graptolites — colonial housing cups</text>
  <text x="336" y="137" fill="#0f172a" font-size="9" font-weight="700">• Glabella / Librigena</text><text x="435" y="137" fill="#334155" font-size="9">→ Trilobita — axial lobe / free cheek</text>
</svg>
</div>

${T(
  ['Group', 'Key Symmetry &amp; Morphology', 'Geological Range / Peak'],
  [
    ['Trilobites', '3-fold transverse (cephalon, thorax, pygidium) &amp; longitudinal (axial, 2 pleural). Calcitic exoskeleton; compound eyes (schizochroal/holochroal); facial sutures (proparian, gonatoparian, opisthoparian).', '<strong>Cambrian – Permian</strong> (extinct at P–T boundary)'],
    ['Echinoids', '<strong>Pentameral (5-fold)</strong> symmetry; 5 ambulacral + 5 interambulacral plates. <strong>Regular</strong> (circular, epifaunal, central anus) vs <strong>Irregular</strong> (bilateral overprint, infaunal/burrowing, offset periproct).', 'Ordovician – Recent (peak Jur–Cret)'],
    ['Corals (Anthozoa)', '<strong>Rugose:</strong> solitary/colonial, 4-fold septa, extinct P–T. <strong>Tabulate:</strong> colonial, strong tabulae, weak/no septa, extinct P–T. <strong>Scleractinian:</strong> 6-fold septa, aragonitic, reef-builders.', 'Rugose &amp; Tabulate: Ord–Perm; Scleractinian: Trias–Recent'],
    ['Graptolites', 'Colonial, organic (collagenous) rhabdosome with thecae. <strong>Dendroids</strong> (benthic, multi-branched) vs <strong>Graptoloids</strong> (planktic, fewer stipes; classic black-shale index fossils).', 'Cambrian – Carb (Graptoloids peak <strong>Ord–Sil</strong>)'],
  ]
)}

<h3 data-sec="Geological Ranges Overview">6. Stratigraphic Range Summary Chart</h3>

<div class="svg-wrap" style="margin:8px 0">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Header axis -->
  <rect x="135" y="10" width="530" height="22" rx="3" fill="#0f172a"/>
  <text x="165" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Cm</text>
  <text x="215" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Ord</text>
  <text x="265" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Sil</text>
  <text x="315" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Dev</text>
  <text x="365" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Carb</text>
  <text x="415" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Perm</text>
  <text x="465" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Trias</text>
  <text x="515" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Jur</text>
  <text x="565" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Cret</text>
  <text x="625" y="25" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Cz</text>

  <!-- Vertical gridlines -->
  <line x1="440" y1="32" x2="440" y2="176" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>
  <line x1="590" y1="32" x2="590" y2="176" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="440" y="183" text-anchor="middle" fill="#dc2626" font-size="7.5" font-weight="700">P–T (252 Ma)</text>
  <text x="590" y="183" text-anchor="middle" fill="#dc2626" font-size="7.5" font-weight="700">K–Pg (66 Ma)</text>

  <!-- Bars -->
  <text x="126" y="48" text-anchor="end" fill="#0f172a" font-size="9" font-weight="600">Trilobites</text>
  <rect x="140" y="39" width="300" height="12" rx="3" fill="#4f46e5"/>

  <text x="126" y="68" text-anchor="end" fill="#0f172a" font-size="9" font-weight="600">Graptoloids</text>
  <rect x="190" y="59" width="140" height="12" rx="3" fill="#0284c7"/>

  <text x="126" y="88" text-anchor="end" fill="#0f172a" font-size="9" font-weight="600">Rugose &amp; Tabulate</text>
  <rect x="190" y="79" width="250" height="12" rx="3" fill="#0d9488"/>

  <text x="126" y="108" text-anchor="end" fill="#0f172a" font-size="9" font-weight="600">Scleractinian</text>
  <rect x="440" y="99" width="220" height="12" rx="3" fill="#16a34a"/>

  <text x="126" y="128" text-anchor="end" fill="#0f172a" font-size="9" font-weight="600">Ammonoids</text>
  <rect x="290" y="119" width="300" height="12" rx="3" fill="#d97706"/>

  <text x="126" y="148" text-anchor="end" fill="#0f172a" font-size="9" font-weight="600">Brachiopods</text>
  <rect x="140" y="139" width="520" height="12" rx="3" fill="#2563eb"/>

  <text x="126" y="168" text-anchor="end" fill="#0f172a" font-size="9" font-weight="600">Foraminifera</text>
  <rect x="140" y="159" width="520" height="12" rx="3" fill="#ca8a04"/>
</svg>
</div>

<h3 data-sec="Gondwana Flora & Siwalik Vertebrates">7. Gondwana Flora, Palaeozoic Plants &amp; Siwalik Vertebrates</h3>
${C('Indian stratigraphy and palaeontology heavily test the distinction between <strong>Lower Gondwana</strong> (<em>Glossopteris</em> flora) and <strong>Upper Gondwana</strong> (<em>Ptilophyllum</em> flora), as well as <strong>Siwalik Group</strong> mammalian fauna.')}

${T(
  ['Division / Age', 'Diagnostic Taxa', 'Notes / Environment'],
  [
    ['Lower Palaeozoic Flora', '<em>Cooksonia</em> (Silurian), <em>Rhynia</em>, <em>Lepidodendron</em>, <em>Sigillaria</em>, <em>Calamites</em> (Carb)', 'Earliest vascular plants → coal-swamp lycopods &amp; horsetails'],
    ['Lower Gondwana (Perm–Early Trias)', '<strong><em>Glossopteris</em></strong>, <strong><em>Gangamopteris</em></strong>, <em>Vertebraria</em> (roots), <em>Schizoneura</em>', 'Tongue-shaped leaves; cold/glacial-to-temperate swamp coal basins'],
    ['Middle Gondwana (Trias)', '<strong><em>Dicroidium</em></strong> (seed fern), <em>Thinnfeldia</em>', 'Drier, warmer climate transition'],
    ['Upper Gondwana (Jur–Early Cret)', '<strong><em>Ptilophyllum</em></strong>, <em>Nilssonia</em>, <em>Otozamites</em>, <em>Williamsonia</em>', 'Cycadophyte flora; warm tropical/subtropical'],
    ['Siwalik Group (Mid Mio–Plio/Pleist)', '<strong>Proboscidea</strong> (<em>Deinotherium, Stegodon, Elephas</em>), <strong>Equids</strong> (<em>Hipparion, Equus</em>), <strong>Bovids</strong>, <strong>Suids</strong>, <em>Sivapithecus</em>', 'Foreland basin fluvial sediments; rich Neogene vertebrate record'],
  ]
)}

<h3 data-sec="Microfossils: Foraminifera">8. Microfossils — Foraminifera</h3>
${C('<strong>Foraminifera</strong> are marine, single-celled protists (Cambrian–Recent) that secrete a chambered <strong>test</strong>. They are the single most important microfossil group in petroleum geology, biostratigraphy, and palaeoceanography.')}

${bento(
  span(6, DEF('Test Wall Types', '• <strong>Agglutinated:</strong> sand/silt grains cemented together (e.g. <em>Textularia</em>).<br>• <strong>Porcelaneous:</strong> imperforate high-Mg calcite, milky appearance (e.g. <em>Miliola</em>).<br>• <strong>Hyaline:</strong> perforate low-Mg calcite, glassy (e.g. <em>Globigerina, Nummulites</em>).')),
  span(6, DEF('Benthic vs Planktic Foraminifera', '• <strong>Planktic</strong> (e.g. <em>Globigerina, Globotruncana</em>): appear in Jurassic, bloom in Cret–Cz. Best for <strong>biostratigraphy &amp; SST</strong> (δ¹⁸O).<br>• <strong>Benthic</strong> (e.g. <em>Nummulites, Fusulina</em>): record <strong>water depth, bathymetry &amp; bottom-water oxygenation</strong>.'))
)}

${key('<strong>Large Benthic Foraminifera (LBF) age markers:</strong> <em>Fusulina</em> = Carboniferous–Permian · <em>Orbitolina</em> = Cretaceous · <em>Nummulites</em> = Palaeogene (Eocene–Oligocene) · <em>Discocyclina</em> = Palaeocene–Eocene.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. [JAM GG 2024 Q13] Cephalopod Suture Pattern',
  'The suture of a cephalopod having smooth saddles and crenulated lobes is called:',
  '<strong>Answer: Ceratitic.</strong><br>• <em>Orthoceratitic</em>: smooth saddles &amp; smooth lobes (Nautiloids).<br>• <em>Goniatitic</em>: angular/zig-zag saddles &amp; lobes.<br>• <em>Ceratitic</em>: <strong>smooth saddles, crenulated/frilled lobes</strong> (Triassic peak).<br>• <em>Ammonitic</em>: both saddles &amp; lobes intricately frilled (Jurassic–Cretaceous).')}

${ex('2. [JAM GG 2024 Q15] Morphological Feature Matching',
  'Match Group I with Group II: P. Dissepiment, Q. Delthyrium, R. Pygidium, S. Ambulacrum — 1. Echinodermata, 2. Trilobita, 3. Brachiopoda, 4. Anthozoa.',
  '<strong>Answer: P–4, Q–3, R–2, S–1.</strong><br>Dissepiment (vesicular plate in corals/Anthozoa), Delthyrium (pedicle opening in Brachiopoda), Pygidium (tail shield in Trilobita), Ambulacrum (tube-feet zone in Echinodermata).')}

${ex('3. [JAM GG 2023 Q20] Gastropod Coiling',
  'Which gastropod genus displays sinistral coiling?',
  '<strong>Answer: <em>Physa</em>.</strong><br>Hold the shell with apex UP and aperture facing you. In <em>Physa</em>, the aperture opens on the <strong>left</strong> (sinistral). Most common genera (<em>Turritella, Conus, Murex</em>) are dextral (aperture on right).')}

${ex('4. [JAM GG 2025 Q37 | MSQ] Biostratigraphic Index Fossils',
  'Which characteristics of fossils are necessary for biostratigraphic applications? (Short stratigraphic range / Restricted geographic distribution / Wide geographic distribution / Facies-specific)',
  '<strong>Answer: Short stratigraphic range &amp; Wide geographic distribution.</strong><br>Index fossils must evolve rapidly (short vertical range) and disperse widely (wide geographic range, facies-independent).')}

${ex('5. [JAM GG 2024 Q32 | MSQ] Siwalik Group Fossils',
  'Which fossil groups are well-known from the Siwalik Group of India?',
  '<strong>Answer: Proboscidea (<em>Stegodon, Deinotherium</em>), Equids (<em>Hipparion, Equus</em>), and Bovids/Suids.</strong><br>The Neogene Siwalik Group is world-famous for fluvial vertebrate remains, NOT marine Palaeozoic invertebrates like trilobites or graptolites.')}

${ex('6. [JAM GG 2023 Q34 | MSQ] Ichnology',
  'What types of fossil remains are studied in ichnology?',
  '<strong>Answer: Burrows, tracks/trails, borings, and coprolites (trace fossils).</strong><br>Body fossils (shells, bones, teeth, internal moulds/steinkerns) are excluded from ichnology.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Brachiopod symmetry cuts <strong>through</strong> valves (equilateral, inequivalve); Bivalve symmetry runs <strong>between</strong> valves (equivalve, inequilateral).',
  'Remember the 4 cephalopod sutures in order: Orthoceratitic → Goniatitic → Ceratitic (smooth saddle, frilled lobe) → Ammonitic (both frilled).',
  'Sinistral gastropod = aperture on <strong>left</strong> with apex up (<em>Physa</em>).',
  'P–T extinction wiped out <strong>Trilobites, Rugose corals, Tabulate corals</strong>; K–Pg wiped out <strong>Ammonoids</strong>.',
  'Gondwana flora order: Lower = <em>Glossopteris / Gangamopteris</em> → Middle = <em>Dicroidium</em> → Upper = <em>Ptilophyllum</em>.',
  'Ichnology = trace fossils (burrows, tracks, borings, coprolites), NOT body fossils.',
  '<em>Pecten</em> = nektic (swimming) bivalve; <em>Pholas</em> = boring bivalve in rocky intertidal habitats.',
])}
{{CTA}}`
