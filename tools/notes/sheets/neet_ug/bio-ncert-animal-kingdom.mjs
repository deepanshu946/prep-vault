import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 11 Zoology revision of Animal Kingdom: basis of classification, all non-chordate phyla (Porifera to Hemichordata), and Chordata through Mammalia with exact examples and PYQ traps.',
  refs: ['NCERT Class 11 Biology, Ch. 4 — Animal Kingdom', 'NEET UG PYQs (2017–2025)'],
  scope: 'Basis of classification (symmetry, germ layers, coelom, segmentation, notochord), Porifera, Cnidaria, Ctenophora, Platyhelminthes, Aschelminthes, Annelida, Arthropoda, Mollusca, Echinodermata, Hemichordata, Chordata (Urochordata, Cephalochordata, Vertebrata: Cyclostomata, Chondrichthyes, Osteichthyes, Amphibia, Reptilia, Aves, Mammalia)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '27 MCQs (~3 Qs / year)'],
  ['Weightage', 'Chordates 15 · Non-chordates 10 · Basis 2'],
  ['Focus', 'Match-the-column (scientific ↔ common name), Assertion-Reason, distinctive features'],
  ['Top Traps', 'Pseudocoelom vs acoelom · Notochord vs vertebral column · Adult echinoderm symmetry · Ctenophore comb plates'],
])}

${MAP('Big-Picture Concept Map — Animal Kingdom', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="ak-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="260" y="6" width="160" height="30" rx="6" fill="#0f172a"/>
  <text x="340" y="25" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">KINGDOM ANIMALIA</text>

  <line x1="300" y1="36" x2="170" y2="58" stroke="#475569" stroke-width="1.3" marker-end="url(#ak-arr)"/>
  <line x1="380" y1="36" x2="510" y2="58" stroke="#475569" stroke-width="1.3" marker-end="url(#ak-arr)"/>

  <rect x="55" y="60" width="230" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="170" y="78" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="700">Non-Chordates (10 Phyla)</text>

  <rect x="395" y="60" width="230" height="28" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="510" y="78" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">Chordates (1 Phylum · 3 Subphyla)</text>

  <line x1="115" y1="88" x2="80" y2="108" stroke="#475569" stroke-width="1.1" marker-end="url(#ak-arr)"/>
  <line x1="170" y1="88" x2="170" y2="108" stroke="#475569" stroke-width="1.1" marker-end="url(#ak-arr)"/>
  <line x1="225" y1="88" x2="265" y2="108" stroke="#475569" stroke-width="1.1" marker-end="url(#ak-arr)"/>

  <rect x="10" y="110" width="105" height="32" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="62" y="124" text-anchor="middle" fill="#334155" font-size="8.5" font-weight="700">Lower (Acoelom)</text>
  <text x="62" y="136" text-anchor="middle" fill="#475569" font-size="7.5">Porifera · Cnidaria · Cten.</text>

  <rect x="122" y="110" width="100" height="32" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="172" y="124" text-anchor="middle" fill="#334155" font-size="8.5" font-weight="700">Worms</text>
  <text x="172" y="136" text-anchor="middle" fill="#475569" font-size="7.5">Platy · Aschel · Annelida</text>

  <rect x="229" y="110" width="115" height="32" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="286" y="124" text-anchor="middle" fill="#334155" font-size="8.5" font-weight="700">Higher Coelomates</text>
  <text x="286" y="136" text-anchor="middle" fill="#475569" font-size="7.5">Arthro · Moll · Echino · Hemi</text>

  <line x1="455" y1="88" x2="425" y2="108" stroke="#475569" stroke-width="1.1" marker-end="url(#ak-arr)"/>
  <line x1="565" y1="88" x2="575" y2="108" stroke="#475569" stroke-width="1.1" marker-end="url(#ak-arr)"/>

  <rect x="360" y="110" width="130" height="32" rx="5" fill="#f0fdf4" stroke="#86efac"/>
  <text x="425" y="124" text-anchor="middle" fill="#166534" font-size="8.5" font-weight="700">Protochordata (Acraniata)</text>
  <text x="425" y="136" text-anchor="middle" fill="#15803d" font-size="7.5">Urochordata · Cephalochordata</text>

  <rect x="500" y="110" width="170" height="32" rx="5" fill="#f0fdf4" stroke="#86efac"/>
  <text x="585" y="124" text-anchor="middle" fill="#166534" font-size="8.5" font-weight="700">Vertebrata (Craniata)</text>
  <text x="585" y="136" text-anchor="middle" fill="#15803d" font-size="7.5">Cyclo · Pisces · Amph · Rept · Aves · Mam</text>
</svg>`, 'High-level roadmap: 10 non-chordate phyla + 1 chordate phylum (11 phyla total in NCERT Class 11).')}

<h3 data-sec="Basis of Classification">1. Basis of Classification</h3>
${C('Animals are classified on fundamental features that persist across diverse forms: level of organisation, symmetry, diploblastic/triploblastic organisation, nature of coelom, segmentation (metamerism), and notochord.')}

${T(['Feature', 'Type / Grade', 'Key Definition', 'NCERT Phylum Example'], [
  ['Levels of Organisation', 'Cellular', 'Loose cell aggregates; some division of labour', 'Porifera (Sponges)'],
  ['', 'Tissue', 'Similar cells form tissues', 'Coelenterata, Ctenophora'],
  ['', 'Organ', 'Tissues grouped into organs (specialised function)', 'Platyhelminthes'],
  ['', 'Organ-system', 'Organs form functional systems', 'Aschelminthes to Chordata'],
  ['Digestive System', 'Incomplete', 'Single opening serves as both mouth & anus', 'Platyhelminthes (also Coelenterata, Ctenophora)'],
  ['', 'Complete', 'Two separate openings: mouth and anus', 'Aschelminthes to Chordata'],
  ['Circulatory System', 'Open', 'Blood pumped out of heart; cells bathed directly', 'Arthropoda, Mollusca (most), Hemichordata'],
  ['', 'Closed', 'Blood circulates inside arteries, veins, capillaries', 'Annelida, Chordata, Cephalopods'],
  ['Symmetry', 'Asymmetrical', 'No plane divides body into equal halves', 'Sponges (mostly)'],
  ['', 'Radial', 'Any plane through central axis gives identical halves', 'Coelenterates, Ctenophores, adult Echinoderms'],
  ['', 'Bilateral', 'Only one plane gives identical left & right halves', 'Annelids, Arthropods, Chordates, etc.'],
  ['Germ Layers', 'Diploblastic', '2 layers: ectoderm + endoderm (mesoglea between)', 'Coelenterates, Ctenophores'],
  ['', 'Triploblastic', '3 layers: ectoderm, mesoderm, endoderm', 'Platyhelminthes to Chordata'],
  ['Segmentation', 'Metameric', 'True external + internal serial repetition of organs', 'Earthworm (Annelida), Arthropoda, Chordata'],
  ['Notochord', 'Present / Absent', 'Mesodermally derived rod on dorsal side in embryo', 'Chordates (present) vs Non-chordates (absent)'],
])}

<div class="fig">
  <svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <text x="165" y="14" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Body Symmetry</text>
    <!-- Radial -->
    <circle cx="85" cy="64" r="34" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
    <line x1="85" y1="24" x2="85" y2="104" stroke="#0284c7" stroke-dasharray="3,2" stroke-width="1.1"/>
    <line x1="45" y1="64" x2="125" y2="64" stroke="#0284c7" stroke-dasharray="3,2" stroke-width="1.1"/>
    <line x1="57" y1="36" x2="113" y2="92" stroke="#0284c7" stroke-dasharray="3,2" stroke-width="1.1"/>
    <text x="85" y="114" text-anchor="middle" fill="#334155" font-size="8.5" font-weight="600">Radial (multiple planes)</text>
    <!-- Bilateral -->
    <ellipse cx="235" cy="64" rx="28" ry="34" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <line x1="235" y1="24" x2="235" y2="104" stroke="#15803d" stroke-dasharray="3,2" stroke-width="1.4"/>
    <circle cx="225" cy="48" r="3" fill="#15803d"/>
    <circle cx="245" cy="48" r="3" fill="#15803d"/>
    <text x="235" y="114" text-anchor="middle" fill="#334155" font-size="8.5" font-weight="600">Bilateral (single plane)</text>

    <line x1="330" y1="10" x2="330" y2="118" stroke="#cbd5e1" stroke-width="1"/>
    <text x="505" y="14" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Embryonic Germ Layers</text>
    <!-- Diploblastic -->
    <circle cx="425" cy="64" r="34" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
    <circle cx="425" cy="64" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
    <circle cx="425" cy="64" r="14" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>
    <text x="425" y="67" text-anchor="middle" fill="#475569" font-size="7">Gut</text>
    <text x="425" y="114" text-anchor="middle" fill="#334155" font-size="8.5" font-weight="600">Diploblastic (mesoglea)</text>
    <!-- Triploblastic -->
    <circle cx="585" cy="64" r="34" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
    <circle cx="585" cy="64" r="25" fill="#fca5a5" stroke="#dc2626" stroke-width="1.2"/>
    <circle cx="585" cy="64" r="15" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>
    <circle cx="585" cy="64" r="8" fill="#ffffff" stroke="#475569" stroke-width="1"/>
    <text x="585" y="114" text-anchor="middle" fill="#334155" font-size="8.5" font-weight="600">Triploblastic (mesoderm)</text>
  </svg>
  <div class="fig-cap">Fig 1. Radial vs bilateral symmetry and diploblastic (outer ectoderm, mesoglea, inner endoderm) vs triploblastic (adds true mesoderm).</div>
</div>

<div class="fig">
  <svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <!-- Coelomate -->
    <circle cx="115" cy="64" r="42" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
    <circle cx="115" cy="64" r="34" fill="#fca5a5" stroke="#dc2626" stroke-width="1.1"/>
    <circle cx="115" cy="64" r="27" fill="#ffffff" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,1"/>
    <circle cx="115" cy="64" r="15" fill="#fca5a5" stroke="#dc2626" stroke-width="1.1"/>
    <circle cx="115" cy="64" r="9" fill="#fde68a" stroke="#d97706" stroke-width="1"/>
    <text x="115" y="122" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Coelomate (True Coelom)</text>
    <text x="115" y="134" text-anchor="middle" fill="#475569" font-size="7.5">Annelida to Chordata</text>

    <!-- Pseudocoelomate -->
    <circle cx="340" cy="64" r="42" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
    <circle cx="340" cy="64" r="34" fill="#ffffff" stroke="#475569" stroke-width="1"/>
    <circle cx="318" cy="48" r="5" fill="#fca5a5" stroke="#dc2626" stroke-width="0.9"/>
    <circle cx="362" cy="48" r="5" fill="#fca5a5" stroke="#dc2626" stroke-width="0.9"/>
    <circle cx="318" cy="80" r="5" fill="#fca5a5" stroke="#dc2626" stroke-width="0.9"/>
    <circle cx="362" cy="80" r="5" fill="#fca5a5" stroke="#dc2626" stroke-width="0.9"/>
    <circle cx="340" cy="64" r="12" fill="#fde68a" stroke="#d97706" stroke-width="1.1"/>
    <text x="340" y="122" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Pseudocoelomate</text>
    <text x="340" y="134" text-anchor="middle" fill="#475569" font-size="7.5">Aschelminthes (scattered pouches)</text>

    <!-- Acoelomate -->
    <circle cx="565" cy="64" r="42" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
    <circle cx="565" cy="64" r="34" fill="#fca5a5" stroke="#dc2626" stroke-width="1.1"/>
    <circle cx="565" cy="64" r="12" fill="#fde68a" stroke="#d97706" stroke-width="1.1"/>
    <text x="565" y="122" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Acoelomate (No Cavity)</text>
    <text x="565" y="134" text-anchor="middle" fill="#475569" font-size="7.5">Platyhelminthes</text>
  </svg>
  <div class="fig-cap">Fig 2. Coelom types (blue = ectoderm, red = mesoderm, yellow = endoderm, white = body cavity). In pseudocoelomates, mesoderm appears as scattered pouches between ectoderm and endoderm.</div>
</div>

<div class="fig">
  <svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="ak-a2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#64748b"/>
      </marker>
    </defs>
    <rect x="25" y="12" width="110" height="26" rx="5" fill="#0f172a"/>
    <text x="80" y="29" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">Cellular Level</text>
    <line x1="80" y1="38" x2="80" y2="56" stroke="#64748b" marker-end="url(#ak-a2)"/>
    <rect x="25" y="58" width="110" height="24" rx="5" fill="#f1f5f9" stroke="#64748b"/>
    <text x="80" y="74" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="700">Porifera</text>

    <line x1="135" y1="25" x2="180" y2="25" stroke="#64748b" marker-end="url(#ak-a2)"/>
    <rect x="182" y="12" width="175" height="26" rx="5" fill="#0369a1"/>
    <text x="270" y="29" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">Tissue / Organ / Organ-System</text>

    <line x1="230" y1="38" x2="205" y2="56" stroke="#64748b" marker-end="url(#ak-a2)"/>
    <line x1="310" y1="38" x2="430" y2="56" stroke="#64748b" marker-end="url(#ak-a2)"/>

    <rect x="150" y="58" width="120" height="26" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="210" y="75" text-anchor="middle" fill="#0369a1" font-size="8.5" font-weight="700">Radial Symmetry</text>
    <text x="210" y="100" text-anchor="middle" fill="#334155" font-size="8">Coelenterata</text>
    <text x="210" y="113" text-anchor="middle" fill="#334155" font-size="8">Ctenophora</text>

    <rect x="310" y="58" width="250" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
    <text x="435" y="75" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="700">Bilateral Symmetry (Triploblastic)</text>

    <line x1="355" y1="84" x2="335" y2="104" stroke="#64748b" marker-end="url(#ak-a2)"/>
    <line x1="435" y1="84" x2="435" y2="104" stroke="#64748b" marker-end="url(#ak-a2)"/>
    <line x1="515" y1="84" x2="560" y2="104" stroke="#64748b" marker-end="url(#ak-a2)"/>

    <rect x="285" y="106" width="100" height="36" rx="5" fill="#fef2f2" stroke="#dc2626"/>
    <text x="335" y="121" text-anchor="middle" fill="#991b1b" font-size="8" font-weight="700">Acoelomates</text>
    <text x="335" y="134" text-anchor="middle" fill="#7f1d1d" font-size="7.5">Platyhelminthes</text>

    <rect x="392" y="106" width="105" height="36" rx="5" fill="#fefce8" stroke="#ca8a04"/>
    <text x="444" y="121" text-anchor="middle" fill="#854d0e" font-size="8" font-weight="700">Pseudocoelomates</text>
    <text x="444" y="134" text-anchor="middle" fill="#713f12" font-size="7.5">Aschelminthes</text>

    <rect x="504" y="106" width="166" height="36" rx="5" fill="#f0fdf4" stroke="#16a34a"/>
    <text x="587" y="121" text-anchor="middle" fill="#166534" font-size="8" font-weight="700">Coelomates (Eucoelom)</text>
    <text x="587" y="134" text-anchor="middle" fill="#15803d" font-size="7.2">Annelida · Arthro · Moll · Echino · Hemi · Chord</text>
  </svg>
  <div class="fig-cap">Fig 3. NCERT Broad Classification of Kingdom Animalia (based on fundamental features).</div>
</div>

${NCERT('Notochord is a mesodermally derived rod-like structure formed on the dorsal side during embryonic development in some animals (Chordates).')}
${trap('<b>Echinoderm symmetry trap:</b> Adult echinoderms exhibit <b>radial symmetry</b>, while their <b>larvae</b> exhibit <b>bilateral symmetry</b>. Also, <b>pseudocoelom</b> has mesoderm as scattered pouches (Aschelminthes only) — NOT a cavity lined solely by mesoderm on one side.')}

<h3 data-sec="Non-Chordates: Lower Phyla (Porifera to Platyhelminthes)">2. Non-Chordates: Porifera to Platyhelminthes</h3>
${C('These four phyla represent the transition from cellular aggregates (sponges) to tissue-grade diploblasts (cnidarians, ctenophores) and finally triploblastic, organ-level acoelomates (flatworms).')}

${T(['Phylum', 'Unique / Diagnostic Features', 'Digestion / Repro / Dev', 'Exact NCERT Examples'], [
  ['1. Porifera\n(Sponges)', 'Mostly marine, asymmetrical, cellular level. <b>Water canal system</b>: Ostia → Spongocoel → Osculum. Lined by <b>choanocytes</b> (collar cells). Skeleton of spicules or spongin fibres.', 'Intracellular digestion. Hermaphrodite; internal fertilisation, indirect development (larva morphologically distinct).', '<i>Sycon</i> (Scypha), <i>Spongilla</i> (freshwater sponge), <i>Euspongia</i> (bath sponge)'],
  ['2. Coelenterata\n(Cnidaria)', 'Aquatic (mostly marine), radial, diploblastic, tissue level. <b>Cnidoblasts / cnidocytes</b> (nematocysts) on tentacles for anchorage, defence & prey capture. Gastro-vascular cavity with hypostome. Skeleton of CaCO₃ in corals. Two forms: <b>Polyp</b> (sessile, cylindrical — <i>Hydra, Adamsia</i>) & <b>Medusa</b> (free-swimming, umbrella — <i>Aurelia</i>).', 'Extracellular + intracellular digestion. <b>Metagenesis</b> (alternation of generation): Polyps → Medusae (asexually); Medusae → Polyps (sexually) e.g. <i>Obelia</i>.', '<i>Physalia</i> (Portuguese man-of-war), <i>Adamsia</i> (sea anemone), <i>Pennatula</i> (sea-pen), <i>Gorgonia</i> (sea-fan), <i>Meandrina</i> (brain coral), <i>Aurelia</i> (jellyfish), <i>Obelia</i>'],
  ['3. Ctenophora\n(Sea walnuts / Comb jellies)', 'Exclusively marine, radial, diploblastic, tissue level. 8 external rows of ciliated <b>comb plates</b> (for <b>locomotion</b>). Prominent <b>bioluminescence</b> (emit light).', 'Extracellular + intracellular digestion. Only <b>sexual</b> reproduction. Hermaphrodite, external fertilisation, indirect development.', '<i>Pleurobrachia</i>, <i>Ctenoplana</i>'],
  ['4. Platyhelminthes\n(Flatworms)', 'Dorso-ventrally flattened, bilateral, triploblastic, <b>acoelomate</b>, organ level. Mostly endoparasites with hooks & suckers. <b>Flame cells</b> for osmoregulation & excretion.', 'Digestive system incomplete (absent in tapeworm — absorbs directly). Internal fertilisation, many larval stages. High regeneration in <i>Planaria</i>.', '<i>Taenia</i> (tapeworm), <i>Fasciola</i> (liver fluke), <i>Planaria</i>'],
])}

${trap('<b>Ctenophore comb plates trap (NEET 2021):</b> Comb plates help in <b>locomotion</b>, NOT digestion! Also, <b>metagenesis</b> is seen in Cnidaria (<i>Obelia</i>), NOT in Helminths.')}

<h3 data-sec="Non-Chordates: Higher Phyla (Aschelminthes to Hemichordata)">3. Non-Chordates: Aschelminthes to Hemichordata</h3>
${C('From Aschelminthes onward, animals show organ-system level of organisation and a complete alimentary canal (mouth + anus).')}

${T(['Phylum', 'Unique / Diagnostic Features', 'Organ Systems & Repro', 'Exact NCERT Examples'], [
  ['5. Aschelminthes\n(Roundworms)', 'Circular in cross-section; bilateral, triploblastic, <b>pseudocoelomate</b>. Free-living, aquatic/terrestrial or parasitic.', 'Complete alimentary canal with <b>well-developed muscular pharynx</b>. Excretory tube removes waste via excretory pore. <b>Dioecious</b> (females longer than males); internal fertilisation; direct/indirect.', '<i>Ascaris</i> (roundworm), <i>Wuchereria</i> (filaria worm), <i>Ancylostoma</i> (hookworm)'],
  ['6. Annelida', '<b>Metameric segmentation</b> (annuli/metameres). Longitudinal + circular muscles; <b>parapodia</b> in <i>Nereis</i> for swimming. Bilateral, triploblastic, <b>true coelomate</b>.', '<b>Closed</b> circulatory system. <b>Nephridia</b> for osmoregulation & excretion. Paired ganglia + double ventral nerve cord. <i>Nereis</i> dioecious; earthworms & leeches monoecious.', '<i>Nereis</i>, <i>Pheretima</i> (earthworm), <i>Hirudinaria</i> (blood sucking leech)'],
  ['7. Arthropoda\n(Largest Phylum)', 'Over 2/3rds of all named species! <b>Chitinous exoskeleton</b>, body divided into head, thorax & abdomen. <b>Jointed appendages</b>. Bilateral, triploblastic, coelomate, segmented.', 'Resp: gills, book gills, book lungs, or tracheal system. <b>Open</b> circulatory system. Excretion: <b>Malpighian tubules</b>. Sensory: antennae, compound/simple eyes, statocysts. Mostly dioecious, oviparous.', 'Econ: <i>Apis</i> (honey bee), <i>Bombyx</i> (silkworm), <i>Laccifer</i> (lac insect). Vectors: <i>Anopheles, Culex, Aedes</i>. Gregarious pest: <i>Locusta</i>. Living fossil: <i>Limulus</i> (king crab).'],
  ['8. Mollusca\n(2nd Largest)', 'Soft unsegmented body covered by calcareous shell. Head, muscular foot & <b>visceral hump</b>. Skin fold forms <b>mantle</b>; space between hump & mantle = <b>mantle cavity</b> with feather-like gills.', '<b>Radula</b> (file-like rasping organ) in mouth for feeding. Usually dioecious, oviparous, indirect development.', '<i>Pila</i> (apple snail), <i>Pinctada</i> (pearl oyster), <i>Sepia</i> (cuttlefish), <i>Loligo</i> (squid), <i>Octopus</i> (devil fish), <i>Aplysia</i> (sea-hare), <i>Dentalium</i> (tusk shell), <i>Chaetopleura</i> (chiton)'],
  ['9. Echinodermata', 'Endoskeleton of <b>calcareous ossicles</b> (spiny bodied). All marine. <b>Adults radial</b>, <b>larvae bilateral</b>. Triploblastic, coelomate. Most distinctive: <b>water vascular system</b> (locomotion, capture/transport of food, respiration).', 'Digestive system complete (mouth on ventral/lower side, anus on dorsal/upper side). <b>Excretory system absent</b>. Dioecious, external fertilisation, indirect development (free-swimming larva).', '<i>Asterias</i> (star fish), <i>Echinus</i> (sea urchin), <i>Antedon</i> (sea lily), <i>Cucumaria</i> (sea cucumber), <i>Ophiura</i> (brittle star)'],
  ['10. Hemichordata', 'Earlier a subphylum of Chordata; now a separate phylum. Small marine worm-like animals. Body = <b>proboscis + collar + trunk</b>. Rudimentary structure in collar: <b>stomochord</b> (similar to notochord).', '<b>Open</b> circulatory system. Respiration via gills. Excretion via <b>proboscis gland</b>. Dioecious, external fertilisation, indirect development.', '<i>Balanoglossus</i>, <i>Saccoglossus</i>'],
])}

${key('<b>Three "Water" Systems — Never Confuse:</b> <b>Water canal system</b> = Porifera (sponges) · <b>Water vascular system</b> = Echinodermata (starfish) · <b>Gastro-vascular cavity</b> = Coelenterata (Cnidaria).')}

<h3 data-sec="Phylum Chordata & Fundamental Features">4. Phylum Chordata vs Non-Chordata</h3>
${C('All chordates share three fundamental diagnostic characters (plus a post-anal tail and ventral heart): (1) <b>Notochord</b>, (2) <b>Dorsal hollow nerve cord</b>, and (3) <b>Paired pharyngeal gill slits</b>.')}

<div class="fig">
  <svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <!-- Body outline -->
    <path d="M55,58 C55,28 180,22 390,30 C510,34 575,46 625,58 C575,70 510,82 390,86 C180,94 55,88 55,58 Z" fill="#f0fdf4" stroke="#15803d" stroke-width="1.6"/>
    <!-- Dorsal hollow nerve cord -->
    <rect x="85" y="34" width="465" height="9" rx="4" fill="#3b82f6"/>
    <text x="315" y="21" text-anchor="middle" fill="#1d4ed8" font-size="9" font-weight="700">Dorsal hollow nerve cord (single)</text>
    <line x1="315" y1="24" x2="315" y2="34" stroke="#1d4ed8" stroke-width="1"/>
    <!-- Notochord -->
    <rect x="85" y="48" width="465" height="10" rx="4" fill="#f59e0b"/>
    <text x="190" y="108" text-anchor="middle" fill="#b45309" font-size="9" font-weight="700">Notochord (rod-like, mesodermal)</text>
    <line x1="190" y1="98" x2="190" y2="58" stroke="#b45309" stroke-width="1" stroke-dasharray="2,2"/>
    <!-- Pharyngeal gill slits -->
    <line x1="130" y1="66" x2="130" y2="82" stroke="#dc2626" stroke-width="3"/>
    <line x1="145" y1="66" x2="145" y2="82" stroke="#dc2626" stroke-width="3"/>
    <line x1="160" y1="66" x2="160" y2="82" stroke="#dc2626" stroke-width="3"/>
    <line x1="175" y1="66" x2="175" y2="82" stroke="#dc2626" stroke-width="3"/>
    <text x="80" y="108" text-anchor="middle" fill="#b91c1c" font-size="8.5" font-weight="700">Gill slits</text>
    <line x1="100" y1="98" x2="142" y2="82" stroke="#b91c1c" stroke-width="1"/>
    <!-- Post-anal tail -->
    <text x="580" y="108" text-anchor="middle" fill="#15803d" font-size="9" font-weight="700">Post-anal tail</text>
    <line x1="580" y1="98" x2="585" y2="68" stroke="#15803d" stroke-width="1"/>
    <text x="530" y="88" fill="#475569" font-size="7.5">Anus</text>
    <circle cx="515" cy="79" r="3" fill="#475569"/>
  </svg>
  <div class="fig-cap">Fig 4. Generalized Chordate body plan (adapted from NCERT Fig. 4.16). All chordates are bilaterally symmetrical, triploblastic, coelomate with closed circulatory system.</div>
</div>

${VS('Chordates vs Non-Chordates (NEET Classic)',
  [
    'Notochord: <b>Present</b>',
    'CNS: <b>Dorsal, hollow and single</b>',
    'Pharynx: <b>Perforated by gill slits</b>',
    'Heart: <b>Ventral</b>',
    'Post-anal part (tail): <b>Present</b>',
  ],
  [
    'Notochord: <b>Absent</b>',
    'CNS: <b>Ventral, solid and double</b>',
    'Gill slits: <b>Absent</b>',
    'Heart: <b>Dorsal</b> (if present)',
    'Post-anal tail: <b>Absent</b>',
  ]
)}

${bento(
  span(4, F('Urochordata (Tunicata)', 'Notochord in larval tail ONLY', 'Exclusively marine. Ex: Ascidia, Salpa, Doliolum')),
  span(4, F('Cephalochordata', 'Notochord head → tail, persistent', 'Throughout life. Ex: Branchiostoma (Amphioxus / Lancelet)')),
  span(4, F('Vertebrata (Craniata)', 'Notochord → Vertebral column', 'In adults (cartilaginous/bony). Ventral muscular heart (2/3/4 chambered)')),
)}

${NCERT('All vertebrates are chordates but all chordates are not vertebrates. (Asked verbatim in NEET 2022 AND NEET 2025!)')}

<h3 data-sec="Vertebrata: Cyclostomata & Pisces">5. Vertebrata Classification: Cyclostomata & Fishes</h3>
<div class="fig">
  <svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="ak-a3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="270" y="6" width="140" height="24" rx="5" fill="#0f172a"/>
    <text x="340" y="22" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700">VERTEBRATA</text>

    <line x1="305" y1="30" x2="120" y2="50" stroke="#475569" marker-end="url(#ak-a3)"/>
    <line x1="375" y1="30" x2="465" y2="50" stroke="#475569" marker-end="url(#ak-a3)"/>

    <rect x="30" y="52" width="180" height="24" rx="5" fill="#fef3c7" stroke="#d97706"/>
    <text x="120" y="68" text-anchor="middle" fill="#92400e" font-size="8.5" font-weight="700">Division: Agnatha (lacks jaw)</text>
    <line x1="120" y1="76" x2="120" y2="96" stroke="#475569" marker-end="url(#ak-a3)"/>
    <rect x="45" y="98" width="150" height="32" rx="5" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="120" y="112" text-anchor="middle" fill="#78350f" font-size="8.5" font-weight="700">Class: Cyclostomata</text>
    <text x="120" y="124" text-anchor="middle" fill="#92400e" font-size="7.5">Petromyzon · Myxine</text>

    <rect x="315" y="52" width="300" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/>
    <text x="465" y="68" text-anchor="middle" fill="#166534" font-size="8.5" font-weight="700">Division: Gnathostomata (bears jaw)</text>
    <line x1="395" y1="76" x2="335" y2="96" stroke="#475569" marker-end="url(#ak-a3)"/>
    <line x1="535" y1="76" x2="555" y2="96" stroke="#475569" marker-end="url(#ak-a3)"/>

    <rect x="240" y="98" width="190" height="32" rx="5" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="335" y="112" text-anchor="middle" fill="#0369a1" font-size="8.5" font-weight="700">Super Class: Pisces (fins)</text>
    <text x="335" y="124" text-anchor="middle" fill="#0284c7" font-size="7.5">Chondrichthyes · Osteichthyes</text>

    <rect x="445" y="98" width="220" height="32" rx="5" fill="#f0fdf4" stroke="#16a34a"/>
    <text x="555" y="112" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="700">Super Class: Tetrapoda (limbs)</text>
    <text x="555" y="124" text-anchor="middle" fill="#166534" font-size="7.5">Amphibia · Reptilia · Aves · Mammalia</text>
  </svg>
  <div class="fig-cap">Fig 5. Vertebrata classification into Agnatha (jawless) and Gnathostomata (jawed).</div>
</div>

${C('<b>Class Cyclostomata:</b> All living members are <b>ectoparasites</b> on some fishes. Elongated body with <b>6–15 pairs of gill slits</b>. Sucking and circular mouth <b>without jaws</b>. Body devoid of scales and paired fins. Cranium & vertebral column cartilaginous. Marine, but migrate for spawning to <b>fresh water</b>; after spawning they die within a few days; larvae return to ocean after metamorphosis. Examples: <i>Petromyzon</i> (Lamprey), <i>Myxine</i> (Hagfish).')}

${T(['Feature', 'Chondrichthyes (Cartilaginous)', 'Osteichthyes (Bony)'], [
  ['Habitat', 'Marine only', 'Both marine and fresh water'],
  ['Endoskeleton', 'Cartilaginous', 'Bony'],
  ['Mouth', 'Ventral', 'Mostly terminal'],
  ['Gill slits / Operculum', 'Separate, <b>NO operculum</b> (gill cover)', '4 pairs of gills, covered by <b>operculum</b>'],
  ['Scales', '<b>Placoid</b> (teeth are modified placoid scales)', '<b>Cycloid / Ctenoid</b>'],
  ['Air bladder', '<b>Absent</b> (must swim constantly to avoid sinking)', '<b>Present</b> (regulates buoyancy)'],
  ['Heart', '2-chambered (1 auricle, 1 ventricle); cold-blooded', '2-chambered; cold-blooded (poikilotherms)'],
  ['Fertilisation / Parity', 'Internal; many are <b>viviparous</b>. Males: pelvic fins bear <b>claspers</b>', 'Usually external; mostly <b>oviparous</b>'],
  ['Exact NCERT Examples', '<i>Scoliodon</i> (dog fish), <i>Pristis</i> (saw fish), <i>Carcharodon</i> (great white shark), <i>Trygon</i> (sting ray — poison sting); <i>Torpedo</i> (electric organ)', 'Marine: <i>Exocoetus</i> (flying fish), <i>Hippocampus</i> (sea horse). Freshwater: <i>Labeo</i> (rohu), <i>Catla</i>, <i>Clarias</i> (magur). Aquarium: <i>Betta</i> (fighting fish), <i>Pterophyllum</i> (angel fish)'],
])}

<h3 data-sec="Tetrapoda: Amphibia, Reptilia, Aves & Mammalia">6. Tetrapoda: Amphibia, Reptilia, Aves & Mammalia</h3>
${T(['Feature', 'Amphibia', 'Reptilia', 'Aves (Birds)', 'Mammalia'], [
  ['Habitat', 'Aquatic + terrestrial (dual life)', 'Mostly terrestrial; creeping/crawling', 'Aerial (mostly); forelimbs → wings', 'Diverse habitats (polar, desert, aquatic, flying)'],
  ['Body covering / Skin', 'Moist skin <b>without scales</b>', 'Dry, cornified skin, epidermal <b>scales / scutes</b>', '<b>Feathers</b>; skin dry, no glands except <b>oil gland</b> at tail base', '<b>Hair</b> on skin; <b>mammary glands</b> (milk) — unique!'],
  ['Heart & Temp', '<b>3-chambered</b> (2A, 1V) · Poikilotherm', '<b>3-chambered</b> (<b>4 in crocodile</b>) · Poikilotherm', '<b>4-chambered</b> · Homoiotherm (warm-blooded)', '<b>4-chambered</b> · Homoiotherm'],
  ['Respiration', 'Gills, lungs & skin', 'Lungs', 'Lungs + <b>air sacs</b> (supplement)', 'Lungs'],
  ['Special Features', 'Eyes with eyelids; <b>tympanum</b> = ear. Alimentary, urinary & repro open into <b>cloaca</b>.', 'No external ear openings (tympanum). Snakes & lizards shed scales as skin cast.', 'Beak present. Endoskeleton ossified, long bones hollow with air cavities (<b>pneumatic</b>). Crop & gizzard in digestive tract.', '<b>External ears (pinnae)</b>; heterodont dentition; diaphragm (implied).'],
  ['Fertilisation / Parity', 'External; <b>oviparous</b>; indirect dev', 'Internal; <b>oviparous</b>; direct dev', 'Internal; <b>oviparous</b>; direct dev', 'Internal; <b>viviparous</b> (except <i>Ornithorhynchus</i>)'],
  ['Exact NCERT Examples', '<i>Bufo</i> (toad), <i>Rana</i> (frog), <i>Hyla</i> (tree frog), <i>Salamandra</i> (salamander), <i>Ichthyophis</i> (limbless amphibia)', '<i>Chelone</i> (turtle), <i>Testudo</i> (tortoise), <i>Chameleon</i> (tree lizard), <i>Calotes</i> (garden lizard), <i>Crocodilus</i>, <i>Alligator</i>, <i>Hemidactylus</i> (wall lizard). Poisonous snakes: <i>Naja</i> (cobra), <i>Bangarus</i> (krait), <i>Vipera</i> (viper)', '<i>Corvus</i> (crow), <i>Columba</i> (pigeon), <i>Psittacula</i> (parrot), <i>Struthio</i> (ostrich — flightless), <i>Pavo</i> (peacock), <i>Aptenodytes</i> (penguin), <i>Neophron</i> (vulture)', 'Oviparous: <i>Ornithorhynchus</i> (platypus). Viviparous: <i>Macropus</i> (kangaroo), <i>Pteropus</i> (flying fox), <i>Camelus</i>, <i>Macaca</i> (monkey), <i>Rattus</i>, <i>Canis</i>, <i>Felis</i>, <i>Elephas</i>, <i>Equus</i>, <i>Delphinus</i> (dolphin), <i>Balaenoptera</i> (blue whale), <i>Panthera tigris</i>, <i>P. leo</i>'],
])}

${trap('<b>Unique Mammalian Features (NEET 2023):</b> Presence of <b>hair, pinnae (external ears), and mammary glands</b>. Do NOT confuse with 4-chambered heart (also in Aves & Crocodiles) or viviparity (also in some sharks & absent in Platypus).')}

<h3 data-sec="Master Phyla Summary Matrix">7. Master Phyla Summary Matrix</h3>
${MATRIX(['Phylum', 'Level', 'Symmetry', 'Coelom', 'Segmentation', 'Digestive / Circ', 'Distinctive Feature'], [
  ['Porifera', 'Cellular', 'Asymmetrical', '—', 'Absent', 'Intracellular / —', 'Canal system, choanocytes'],
  ['Coelenterata', 'Tissue', 'Radial', '—', 'Absent', 'Incomplete / —', 'Cnidoblasts, metagenesis'],
  ['Ctenophora', 'Tissue', 'Radial', '—', 'Absent', 'Incomplete / —', '8 comb plates, bioluminescence'],
  ['Platyhelminthes', 'Organ', 'Bilateral', 'Acoelomate', 'Absent', 'Incomplete / —', 'Flame cells, flat body'],
  ['Aschelminthes', 'Organ-sys', 'Bilateral', 'Pseudocoelom', 'Absent', 'Complete / —', 'Muscular pharynx, round body'],
  ['Annelida', 'Organ-sys', 'Bilateral', 'Coelomate', 'Present', 'Complete / Closed', 'Metamerism, nephridia'],
  ['Arthropoda', 'Organ-sys', 'Bilateral', 'Coelomate', 'Present', 'Complete / Open', 'Chitin exoskeleton, jointed legs'],
  ['Mollusca', 'Organ-sys', 'Bilateral', 'Coelomate', 'Absent', 'Complete / Open', 'Mantle, radula, calcareous shell'],
  ['Echinodermata', 'Organ-sys', 'Radial (adult)', 'Coelomate', 'Absent', 'Complete / —', 'Water vascular system, no excretion'],
  ['Hemichordata', 'Organ-sys', 'Bilateral', 'Coelomate', 'Absent', 'Complete / Open', 'Stomochord, proboscis gland'],
  ['Chordata', 'Organ-sys', 'Bilateral', 'Coelomate', 'Present', 'Complete / Closed', 'Notochord, dorsal hollow nerve cord'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. NEET 2025 — Assertion-Reason (Chordates vs Vertebrates)',
  'Assertion (A): All vertebrates are chordates but all chordates are not vertebrates. Reason (R): The members of subphylum vertebrata possess notochord during the embryonic period; the notochord is replaced by cartilaginous or bony vertebral column in the adult.',
  '<b>Both A and R are true, and R is the correct explanation of A.</b> Protochordates (Urochordata, Cephalochordata) are chordates without a vertebral column, so not all chordates are vertebrates.')}

${ex('2. NEET 2025 — Coelom Histology Identification',
  'While examining the histology of an adult animal, a researcher observes a body cavity with mesodermal tissue present towards the body wall, but no mesodermal tissue towards the alimentary canal. What is the coelom type?',
  '<b>Pseudocoelom (Pseudocoelomate).</b> In pseudocoelomates (Aschelminthes), the body cavity is not completely lined by mesoderm; mesoderm is present as scattered pouches between the ectoderm and endoderm.')}

${ex('3. NEET 2024 — Match List-I with List-II (Non-Chordates & Pisces)',
  'Match: (A) <i>Pleurobrachia</i> · (B) Radula · (C) Stomochord · (D) Air bladder with (I) Mollusca · (II) Ctenophora · (III) Osteichthyes · (IV) Hemichordata.',
  '<b>A–II, B–I, C–IV, D–III.</b> <i>Pleurobrachia</i> = Ctenophora; Radula (rasping organ) = Mollusca; Stomochord = Hemichordata; Air bladder (buoyancy) = Osteichthyes.')}

${ex('4. NEET 2024 — Match List-I with List-II (Fishes)',
  'Match: (A) <i>Pterophyllum</i> · (B) <i>Myxine</i> · (C) <i>Pristis</i> · (D) <i>Exocoetus</i> with (I) Hagfish · (II) Sawfish · (III) Angelfish · (IV) Flying fish.',
  '<b>A–III, B–I, C–II, D–IV.</b> Classic NCERT common-name recall: <i>Pterophyllum</i> = angel fish (aquarium), <i>Myxine</i> = hagfish (Cyclostomata), <i>Pristis</i> = saw fish (Chondrichthyes), <i>Exocoetus</i> = flying fish (Osteichthyes).')}

${ex('5. NEET 2023 — Chordate Diagnostic Statements',
  'Select the correct statements for chordates: A. Mid-dorsal, solid and double nerve cord · B. Closed circulatory system · C. Paired pharyngeal gill slits · D. Dorsal heart · E. Triploblastic pseudocoelomate.',
  '<b>B and C only.</b> Nerve cord in chordates is dorsal, <b>hollow, and single</b> (A wrong). Heart is <b>ventral</b> (D wrong). Chordates are <b>coelomates</b>, not pseudocoelomates (E wrong).')}

${ex('6. NEET 2021 — Match List-I with List-II (Distinctive Features)',
  'Match: (a) Metamerism · (b) Canal system · (c) Comb plates · (d) Cnidoblasts with (i) Coelenterata · (ii) Ctenophora · (iii) Annelida · (iv) Porifera.',
  '<b>(a)–(iii), (b)–(iv), (c)–(ii), (d)–(i).</b> Direct definition match: Metamerism = Annelida, Water canal system = Porifera, Comb plates = Ctenophora, Cnidoblasts = Coelenterata.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam — verify every high-yield line', [
  '<b>Exact NCERT counts:</b> 10 non-chordate phyla + Chordata. Arthropoda is the largest; Mollusca is the second largest.',
  '<b>Coelom check:</b> Acoelomate = Platyhelminthes · Pseudocoelomate = Aschelminthes · True coelomate = Annelida to Chordata.',
  '<b>Adult vs Larva symmetry:</b> Echinoderms are radial as adults, bilateral as larvae. Ctenophores & Coelenterates are radial.',
  '<b>Exoskeleton of arthropods:</b> Chitinous (asked directly in NEET 2022).',
  '<b>3 Excretory structures:</b> Flame cells (Platyhelminthes) · Nephridia (Annelida) · Malpighian tubules (Arthropoda) · Proboscis gland (Hemichordata) · Absent (Echinodermata).',
  '<b>Fish split:</b> Placoid scales + no operculum + no air bladder + ventral mouth = Chondrichthyes. Cycloid/ctenoid + operculum + air bladder + terminal mouth = Osteichthyes.',
  '<b>Warm-blooded (homoiotherms):</b> Only Aves and Mammalia. 4-chambered heart: Aves, Mammalia, and Crocodile.',
  '<b>Oviparous mammal:</b> <i>Ornithorhynchus</i> (Platypus). Limbless amphibian: <i>Ichthyophis</i>. Flightless bird: <i>Struthio</i> (Ostrich).',
])}
{{CTA}}`
