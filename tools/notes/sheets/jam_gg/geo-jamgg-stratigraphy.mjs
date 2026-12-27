import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM GG revision sheet covering stratigraphic principles, litho/bio/chronostratigraphic classification, the Geological Time Scale, and Indian Precambrian-to-Quaternary successions.',
  refs: ['M.S. Krishnan — Geology of India & Burma', 'Ramakrishnan & Vaidyanadhan — Geology of India (Vol. 1 & 2)', 'Boggs — Principles of Sedimentology & Stratigraphy', 'IIT JAM GG PYQs (2016–2026)'],
  scope: 'Principles of stratigraphy, unconformities, correlation & Walther\'s law, litho/bio/chronostratigraphy, GTS & global boundaries, Indian Archean cratons, Dharwar, Cuddapah, Vindhyan, Gondwana, Deccan Traps, Siwalik, Karewa.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '38 total · 28 MCQ, 6 MSQ, 4 NAT'],
  ['Weightage', 'Principles (15) · Phanerozoic India (14) · Precambrian India (9)'],
  ['Core Focus', 'Steno\'s laws, stratigraphic hierarchy, unconformities, age-matching'],
  ['Top Traps', 'Member vs Bed, Gondwana flora/fauna, Craton-to-Group matching, Eparchean interval'],
])}

${MAP('Big-Picture Stratigraphy Concept Map', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stratigraphy concept map">
  <defs>
    <marker id="strat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="122" height="52" rx="8" fill="#0f172a"/>
  <text x="69" y="70" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">STRATIGRAPHY</text>
  <text x="69" y="86" text-anchor="middle" fill="#94a3b8" font-size="9">Time + Rock + Life</text>

  <line x1="130" y1="60" x2="174" y2="28" stroke="#475569" stroke-width="1.5" marker-end="url(#strat-arr)"/>
  <line x1="130" y1="74" x2="174" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#strat-arr)"/>
  <line x1="130" y1="88" x2="174" y2="120" stroke="#475569" stroke-width="1.5" marker-end="url(#strat-arr)"/>

  <rect x="178" y="8" width="152" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="254" y="23" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Principles &amp; Laws</text>
  <text x="254" y="36" text-anchor="middle" fill="#1d4ed8" font-size="8.5">Steno · Cross-cut · Walther</text>

  <rect x="178" y="56" width="152" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="254" y="71" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">Classification</text>
  <text x="254" y="84" text-anchor="middle" fill="#15803d" font-size="8.5">Litho · Bio · Chrono · Magneto</text>

  <rect x="178" y="104" width="152" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="254" y="119" text-anchor="middle" fill="#78350f" font-size="10" font-weight="700">Geological Time Scale</text>
  <text x="254" y="132" text-anchor="middle" fill="#b45309" font-size="8.5">Eon → Era → Period → Epoch</text>

  <line x1="330" y1="26" x2="368" y2="26" stroke="#475569" stroke-width="1.4" marker-end="url(#strat-arr)"/>
  <line x1="330" y1="74" x2="368" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#strat-arr)"/>
  <line x1="330" y1="122" x2="368" y2="122" stroke="#475569" stroke-width="1.4" marker-end="url(#strat-arr)"/>

  <rect x="372" y="8" width="142" height="36" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
  <text x="443" y="23" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Unconformities</text>
  <text x="443" y="36" text-anchor="middle" fill="#475569" font-size="8.5">Hiatus · Missing Time</text>

  <rect x="372" y="56" width="142" height="36" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
  <text x="443" y="71" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Correlation &amp; Zones</text>
  <text x="443" y="84" text-anchor="middle" fill="#475569" font-size="8.5">Index Fossils · Ash Beds</text>

  <rect x="372" y="104" width="142" height="36" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1"/>
  <text x="443" y="119" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Global Boundaries</text>
  <text x="443" y="132" text-anchor="middle" fill="#475569" font-size="8.5">GSSP · P-T · K-Pg (Ir)</text>

  <line x1="514" y1="74" x2="544" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#strat-arr)"/>

  <rect x="548" y="26" width="124" height="96" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.3"/>
  <text x="610" y="45" text-anchor="middle" fill="#881337" font-size="10" font-weight="700">Indian Stratigraphy</text>
  <text x="610" y="61" text-anchor="middle" fill="#9f1239" font-size="8.5">Dharwar · Cratons</text>
  <text x="610" y="75" text-anchor="middle" fill="#9f1239" font-size="8.5">Cuddapah · Vindhyan</text>
  <text x="610" y="89" text-anchor="middle" fill="#9f1239" font-size="8.5">Gondwana · Deccan</text>
  <text x="610" y="103" text-anchor="middle" fill="#9f1239" font-size="8.5">Siwalik · Karewa</text>
</svg>`, 'Flow from fundamental principles through formal classification and global time scale to Indian stratigraphic successions.')}

<h3 data-sec="Principles of Stratigraphy">1. Fundamental Principles of Stratigraphy</h3>
${C('Stratigraphy reads Earth history from layered rock sequences (strata). Six foundational principles establish relative age ordering before any radiometric dating is applied.')}

${DEF('Steno\'s Three Principles (1669)', 'In an undisturbed sedimentary sequence: (1) <b>Superposition</b> — younger beds overlie older beds; (2) <b>Original Horizontality</b> — water-laid sediments are deposited essentially flat; (3) <b>Lateral Continuity</b> — strata extend laterally until they thin out, pinch out, or meet a basin margin.')}

${T(['Principle', 'Proposer / Year', 'Core Statement', 'Primary Caveat / Exception'], [
  ['<b>Superposition</b>', 'Nicolas Steno (1669)', 'Younger strata rest on top of older strata in an undeformed sequence.', 'Fails in overturned folds, thrust sheets, or cross-bedded foresets.'],
  ['<b>Original Horizontality</b>', 'Nicolas Steno (1669)', 'Sedimentary layers are originally deposited horizontally under gravity.', 'Cross-bedding, delta foresets, and alluvial fans have primary dip.'],
  ['<b>Lateral Continuity</b>', 'Nicolas Steno (1669)', 'Beds extend continuously in all directions until basin edge or facies change.', 'Erosional truncation by rivers/valleys breaks continuity.'],
  ['<b>Cross-Cutting Relationships</b>', 'Hutton / Lyell', 'A fault, igneous intrusion, or unconformity is younger than every rock unit it cuts.', 'Check whether the upper bed is cut or deposited unconformably on top.'],
  ['<b>Included Fragments (Inclusions)</b>', 'Charles Lyell (1830)', 'A rock fragment (clast/xenolith) inside another rock is older than the host rock.', 'Distinguish xenolith (older) from later baked margin or sill.'],
  ['<b>Faunal Succession</b>', 'William Smith (1796)', 'Fossil assemblages succeed one another vertically in a definite, recognizable order.', 'Reworked fossils can make a younger bed appear older.'],
  ['<b>Uniformitarianism</b>', 'James Hutton (1785)', 'The same physical laws operated in the past as today ("present is the key to the past").', 'Rates and intensities (e.g., meteorite impacts, O₂ level) varied.'],
  ['<b>Walther\'s Law of Facies</b>', 'Johannes Walther (1894)', 'Facies deposited adjacent laterally appear stacked vertically in conformable succession.', 'Applies <b>only</b> to conformable sequences (no unconformity!).'],
])}

${MAP('Cross-Cutting Relationships &amp; Relative Age Ordering', `<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-cutting relationships diagram">
  <rect x="20" y="18" width="290" height="122" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <!-- Tilted lower beds -->
  <polygon points="20,140 20,104 190,64 190,140" fill="#cbd5e1" stroke="#475569" stroke-width="0.8"/>
  <polygon points="20,104 20,76 190,36 190,64" fill="#94a3b8" stroke="#475569" stroke-width="0.8"/>
  <!-- Fault line -->
  <line x1="190" y1="36" x2="190" y2="140" stroke="#dc2626" stroke-width="2.5"/>
  <!-- Right side downthrown -->
  <polygon points="190,140 190,82 310,54 310,140" fill="#cbd5e1" stroke="#475569" stroke-width="0.8"/>
  <polygon points="190,82 190,54 310,26 310,54" fill="#94a3b8" stroke="#475569" stroke-width="0.8"/>
  <!-- Erosional unconformity -->
  <path d="M 20 56 Q 90 48 160 56 Q 235 64 310 54" fill="none" stroke="#1d4ed8" stroke-width="2.2" stroke-dasharray="6,3"/>
  <!-- Flat upper beds -->
  <rect x="20" y="34" width="290" height="20" fill="#fde68a" fill-opacity="0.85" stroke="#b45309" stroke-width="0.8"/>
  <rect x="20" y="18" width="290" height="16" fill="#fef3c7" stroke="#b45309" stroke-width="0.8"/>
  <!-- Dike cutting everything except top bed -->
  <polygon points="118,140 132,140 144,34 130,34" fill="#7f1d1d" stroke="#450a0a" stroke-width="1"/>
  <text x="68" y="122" fill="#0f172a" font-size="11" font-weight="700">A</text>
  <text x="68" y="88" fill="#0f172a" font-size="11" font-weight="700">B</text>
  <text x="204" y="114" fill="#dc2626" font-size="10" font-weight="700">Fault F</text>
  <text x="255" y="48" fill="#92400e" font-size="10" font-weight="700">C</text>
  <text x="255" y="30" fill="#92400e" font-size="10" font-weight="700">D</text>
  <text x="148" y="96" fill="#7f1d1d" font-size="10" font-weight="700">Dike E</text>

  <rect x="336" y="18" width="324" height="122" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1"/>
  <text x="352" y="38" fill="#1e3a8a" font-size="11" font-weight="700">Relative Age Sequence (Oldest → Youngest):</text>
  <text x="352" y="58" fill="#0f172a" font-size="10">1. Deposition of A, then B (Superposition)</text>
  <text x="352" y="74" fill="#0f172a" font-size="10">2. Tilting of A &amp; B (Original Horizontality)</text>
  <text x="352" y="90" fill="#0f172a" font-size="10">3. Faulting F cuts A &amp; B (Cross-cutting)</text>
  <text x="352" y="106" fill="#0f172a" font-size="10">4. Erosion → Angular Unconformity (dashed blue)</text>
  <text x="352" y="122" fill="#0f172a" font-size="10">5. Deposition of C → Dike E cuts C → Bed D covers E</text>
</svg>`, 'Note how Dike E is younger than C (it cuts C) but older than D (D rests undisturbed across the eroded top of E).')}

${key('<b>Walther\'s Law</b> links horizontal depositional environments (transgression = fining-upward; regression = coarsening-upward) to vertical rock columns. It breaks down immediately across any <b>unconformity</b>.')}
${trap('In JAM GG <b>2024 Q06</b>, the statement "younger rocks overlie older rocks in an undeformed sedimentary sequence" is strictly <b>Principle of Superposition</b> — not original horizontality or uniformitarianism.')}

<h3 data-sec="Unconformities &amp; Hiatus">2. Unconformities &amp; Stratigraphic Breaks</h3>
${C('An <b>unconformity</b> is a buried surface of erosion or non-deposition separating younger strata from older rocks. The missing rock record represents a <b>vacuity</b>, and the missing interval of geologic time is a <b>hiatus</b>.')}

${MAP('Four Principal Types of Unconformities', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four types of unconformities">
  <!-- 1. Disconformity -->
  <g transform="translate(8,8)">
    <rect x="0" y="0" width="156" height="84" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <rect x="0" y="48" width="156" height="18" fill="#cbd5e1" stroke="#64748b" stroke-width="0.6"/>
    <rect x="0" y="66" width="156" height="18" fill="#94a3b8" stroke="#64748b" stroke-width="0.6"/>
    <path d="M 0 44 Q 26 38 52 46 Q 78 52 104 42 Q 130 38 156 46" fill="none" stroke="#dc2626" stroke-width="2"/>
    <rect x="0" y="22" width="156" height="22" fill="#fde68a" fill-opacity="0.7" stroke="#b45309" stroke-width="0.6"/>
    <rect x="0" y="0" width="156" height="22" fill="#fef3c7" fill-opacity="0.8" stroke="#b45309" stroke-width="0.6"/>
    <text x="78" y="100" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Disconformity</text>
    <text x="78" y="113" text-anchor="middle" fill="#475569" font-size="8.2">Parallel beds + wavy erosion</text>
  </g>
  <!-- 2. Angular Unconformity -->
  <g transform="translate(177,8)">
    <rect x="0" y="0" width="156" height="84" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <polygon points="0,84 0,62 90,38 156,84" fill="#cbd5e1" stroke="#64748b" stroke-width="0.6"/>
    <polygon points="0,62 0,38 62,38" fill="#94a3b8" stroke="#64748b" stroke-width="0.6"/>
    <line x1="0" y1="38" x2="156" y2="38" stroke="#dc2626" stroke-width="2"/>
    <rect x="0" y="18" width="156" height="20" fill="#fde68a" fill-opacity="0.7" stroke="#b45309" stroke-width="0.6"/>
    <rect x="0" y="0" width="156" height="18" fill="#fef3c7" fill-opacity="0.8" stroke="#b45309" stroke-width="0.6"/>
    <text x="78" y="100" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Angular Unconformity</text>
    <text x="78" y="113" text-anchor="middle" fill="#475569" font-size="8.2">Tilted/folded below, flat above</text>
  </g>
  <!-- 3. Nonconformity -->
  <g transform="translate(346,8)">
    <rect x="0" y="0" width="156" height="84" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <rect x="0" y="42" width="156" height="42" fill="#e2e8f0" stroke="#64748b" stroke-width="0.6"/>
    <text x="28" y="58" fill="#475569" font-size="11">+</text>
    <text x="68" y="72" fill="#475569" font-size="11">+</text>
    <text x="112" y="56" fill="#475569" font-size="11">+</text>
    <text x="134" y="75" fill="#475569" font-size="11">+</text>
    <path d="M 0 42 Q 40 36 80 43 Q 120 48 156 41" fill="none" stroke="#dc2626" stroke-width="2"/>
    <rect x="0" y="20" width="156" height="22" fill="#fde68a" fill-opacity="0.7" stroke="#b45309" stroke-width="0.6"/>
    <rect x="0" y="0" width="156" height="20" fill="#fef3c7" fill-opacity="0.8" stroke="#b45309" stroke-width="0.6"/>
    <text x="78" y="100" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Nonconformity</text>
    <text x="78" y="113" text-anchor="middle" fill="#475569" font-size="8.2">Sedimentary over igneous/meta.</text>
  </g>
  <!-- 4. Paraconformity -->
  <g transform="translate(515,8)">
    <rect x="0" y="0" width="156" height="84" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <rect x="0" y="42" width="156" height="21" fill="#cbd5e1" stroke="#64748b" stroke-width="0.6"/>
    <rect x="0" y="63" width="156" height="21" fill="#94a3b8" stroke="#64748b" stroke-width="0.6"/>
    <line x1="0" y1="42" x2="156" y2="42" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3"/>
    <rect x="0" y="21" width="156" height="21" fill="#fde68a" fill-opacity="0.7" stroke="#b45309" stroke-width="0.6"/>
    <rect x="0" y="0" width="156" height="21" fill="#fef3c7" fill-opacity="0.8" stroke="#b45309" stroke-width="0.6"/>
    <text x="78" y="100" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Paraconformity</text>
    <text x="78" y="113" text-anchor="middle" fill="#475569" font-size="8.2">Parallel, flat; fossil gap only</text>
  </g>
</svg>`, 'Recognize paraconformities by missing biozones; on a biostratigraphic correlation diagram (S1 vs S2), a horizontal segment on the correlation curve indicates a hiatus/unconformity.')}

<h3 data-sec="Stratigraphic Classification">3. Litho-, Bio- &amp; Chronostratigraphic Classification</h3>
${C('Modern stratigraphy separates rock bodies into independent formal categories defined by the International Stratigraphic Guide (ISG). Never mix a lithostratigraphic term (e.g., <i>Formation</i>) with a chronostratigraphic term (e.g., <i>System</i>).')}

${MATRIX(['Rank Level', 'Lithostratigraphy (Rock)', 'Chronostratigraphy (Time-Rock)', 'Geochronology (Pure Time)', 'Biostratigraphy (Fossil)'], [
  ['1 (Largest)', '<b>Supergroup</b>', '<b>Eonothem</b>', '<b>Eon</b> (e.g. Phanerozoic)', '—'],
  ['2', '<b>Group</b>', '<b>Erathem</b>', '<b>Era</b> (e.g. Mesozoic)', '—'],
  ['3', '<b>Formation</b> (basic mappable)', '<b>System</b>', '<b>Period</b> (e.g. Cretaceous)', '—'],
  ['4', '<b>Member</b>', '<b>Series</b>', '<b>Epoch</b> (e.g. Eocene)', '<b>Biozone</b> (basic unit)'],
  ['5 (Smallest)', '<b>Bed</b> (or Flow)', '<b>Stage</b>', '<b>Age</b> (e.g. Maastrichtian)', 'Subzone / Zonule'],
])}

${MAP('Four Principal Types of Biostratigraphic Zones (Biozones)', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biostratigraphic zones">
  <!-- Taxon-Range -->
  <g transform="translate(8,8)">
    <rect x="0" y="0" width="156" height="82" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <rect x="0" y="22" width="156" height="40" fill="#dbeafe" fill-opacity="0.7"/>
    <line x1="78" y1="22" x2="78" y2="62" stroke="#1d4ed8" stroke-width="3"/>
    <line x1="0" y1="22" x2="156" y2="22" stroke="#1d4ed8" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="0" y1="62" x2="156" y2="62" stroke="#1d4ed8" stroke-width="1" stroke-dasharray="3,2"/>
    <text x="90" y="45" fill="#1e3a8a" font-size="9">Taxon A</text>
    <text x="78" y="98" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Taxon-Range Zone</text>
    <text x="78" y="110" text-anchor="middle" fill="#475569" font-size="8">FAD to LAD of A</text>
  </g>
  <!-- Concurrent-Range -->
  <g transform="translate(177,8)">
    <rect x="0" y="0" width="156" height="82" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <rect x="0" y="28" width="156" height="24" fill="#dcfce7" fill-opacity="0.8"/>
    <line x1="56" y1="28" x2="56" y2="70" stroke="#15803d" stroke-width="3"/>
    <line x1="100" y1="12" x2="100" y2="52" stroke="#0f766e" stroke-width="3"/>
    <text x="44" y="66" text-anchor="end" fill="#14532d" font-size="8.5">A</text>
    <text x="112" y="22" fill="#0f766e" font-size="8.5">B</text>
    <text x="78" y="98" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Concurrent-Range</text>
    <text x="78" y="110" text-anchor="middle" fill="#475569" font-size="8">Overlap of A and B</text>
  </g>
  <!-- Interval Zone -->
  <g transform="translate(346,8)">
    <rect x="0" y="0" width="156" height="82" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <rect x="0" y="24" width="156" height="32" fill="#fef3c7" fill-opacity="0.8"/>
    <line x1="50" y1="56" x2="50" y2="76" stroke="#b45309" stroke-width="3"/>
    <line x1="106" y1="8" x2="106" y2="24" stroke="#b45309" stroke-width="3"/>
    <text x="40" y="70" text-anchor="end" fill="#92400e" font-size="8.5">A</text>
    <text x="116" y="18" fill="#92400e" font-size="8.5">B</text>
    <text x="78" y="98" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Interval Zone</text>
    <text x="78" y="110" text-anchor="middle" fill="#475569" font-size="8">Between two biohorizons</text>
  </g>
  <!-- Acme / Abundance Zone -->
  <g transform="translate(515,8)">
    <rect x="0" y="0" width="156" height="82" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <rect x="0" y="26" width="156" height="24" fill="#ffe4e6" fill-opacity="0.8"/>
    <path d="M 78 10 Q 98 38 78 72 Q 58 38 78 10 Z" fill="#e11d48" fill-opacity="0.45" stroke="#be123c" stroke-width="1.2"/>
    <text x="78" y="98" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Acme (Peak) Zone</text>
    <text x="78" y="110" text-anchor="middle" fill="#475569" font-size="8">Maximum abundance of A</text>
  </g>
</svg>`, 'FAD = First Appearance Datum (oldest); LAD = Last Appearance Datum (youngest). Ideal index fossils have short vertical range, wide geographic distribution, and facies independence.')}

${bento(
  span(6, F('Sedimentation Rate (Linear Interpolation)', '$r = \\frac{\\Delta h}{\\Delta t},\\quad t(h) = t_{\\text{base}} - \\frac{h}{r}$', 'Used in ash-bed bounded shale NAT problems (JAM GG 2025 Q56)')),
  span(6, F('Stratigraphic Thickness', '$T = d \\cdot \\sin(\\theta \\pm \\alpha)$', 'd = outcrop width, θ = true dip, α = slope angle'))
)}

<h3 data-sec="Geological Time Scale">4. Geological Time Scale &amp; Global Boundaries</h3>
${C('The Geological Time Scale (GTS) organizes 4.54 Ga of Earth history into Eons, Eras, Periods, and Epochs, anchored globally by <b>GSSP ("Golden Spike")</b> sections.')}

${MAP('Phanerozoic Time Scale &amp; Major Mass Extinction Boundaries', `<svg viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Geological time scale bar">
  <!-- Precambrian -->
  <rect x="10" y="28" width="120" height="44" rx="4" fill="#64748b"/>
  <text x="70" y="48" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="700">PRECAMBRIAN</text>
  <text x="70" y="62" text-anchor="middle" fill="#e2e8f0" font-size="8.2">4540 – 539 Ma (88%)</text>
  <!-- Paleozoic -->
  <rect x="134" y="28" width="234" height="44" rx="4" fill="#0d9488"/>
  <text x="251" y="45" text-anchor="middle" fill="#f0fdfa" font-size="10" font-weight="700">PALEOZOIC (539–252 Ma)</text>
  <text x="251" y="61" text-anchor="middle" fill="#ccfbf1" font-size="8.2">Є · O · S · D · C · P</text>
  <!-- Mesozoic -->
  <rect x="372" y="28" width="166" height="44" rx="4" fill="#2563eb"/>
  <text x="455" y="45" text-anchor="middle" fill="#eff6ff" font-size="10" font-weight="700">MESOZOIC (252–66 Ma)</text>
  <text x="455" y="61" text-anchor="middle" fill="#dbeafe" font-size="8.2">Triassic · Jurassic · Cretaceous</text>
  <!-- Cenozoic -->
  <rect x="542" y="28" width="128" height="44" rx="4" fill="#d97706"/>
  <text x="606" y="45" text-anchor="middle" fill="#fffbeb" font-size="10" font-weight="700">CENOZOIC (66–0)</text>
  <text x="606" y="61" text-anchor="middle" fill="#fef3c7" font-size="8.2">Pg · Ng · Q</text>
  <!-- Extinction spikes -->
  <line x1="212" y1="28" x2="212" y2="88" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="212" y="100" text-anchor="middle" fill="#991b1b" font-size="8" font-weight="700">End-O (444)</text>
  <line x1="368" y1="28" x2="368" y2="88" stroke="#dc2626" stroke-width="2"/>
  <text x="368" y="100" text-anchor="middle" fill="#991b1b" font-size="8.5" font-weight="700">P-T (252 Ma)</text>
  <text x="368" y="112" text-anchor="middle" fill="#b91c1c" font-size="7.5">Largest extinction</text>
  <line x1="538" y1="28" x2="538" y2="88" stroke="#dc2626" stroke-width="2"/>
  <text x="538" y="100" text-anchor="middle" fill="#991b1b" font-size="8.5" font-weight="700">K-Pg (66 Ma)</text>
  <text x="538" y="112" text-anchor="middle" fill="#b91c1c" font-size="7.5">Ir anomaly spike</text>
</svg>`, 'Not to linear time scale. The K-Pg (Cretaceous–Paleogene, 66 Ma) boundary is globally defined by an anomalous iridium (Ir)-rich clay layer linked to the Chicxulub impact.')}

${T(['Boundary', 'Age (Ma)', 'Global Defining Feature / Marker', 'Key Event'], [
  ['<b>Archean / Proterozoic</b>', '2500', 'Conventional chronometric boundary', 'Great Oxidation Event (GOE) follows (~2.4 Ga)'],
  ['<b>Ediacaran / Cambrian</b>', '539', 'FAD of trace fossil <i>Treptichnus pedum</i> (Newfoundland)', 'Cambrian explosion of shelly fauna'],
  ['<b>Permian / Triassic (P-T)</b>', '252', 'FAD of conodont <i>Hindeodus parvus</i> (Meishan, China)', 'Largest extinction (~96% marine species)'],
  ['<b>Cretaceous / Paleogene (K-Pg)</b>', '66', '<b>Iridium (Ir) anomaly</b>, shocked quartz, spherules (El Kef, Tunisia)', 'Extinction of non-avian dinosaurs &amp; ammonites'],
  ['<b>Pliocene / Pleistocene</b>', '2.58', 'Gauss–Matuyama geomagnetic reversal boundary', 'Onset of major Northern Hemisphere glaciation'],
])}

<h3 data-sec="Precambrian Stratigraphy of India">5. Precambrian Stratigraphy of India</h3>
${C('Peninsular India consists of five Archean cratons — <b>Dharwar</b>, <b>Bastar</b>, <b>Singhbhum</b>, <b>Bundelkhand</b>, and <b>Aravalli</b> — separated from younger flat-lying Purana basins (Cuddapah, Vindhyan) by the profound <b>Eparchean Unconformity</b>.')}

${T(['Archean Craton', 'Key Basement / Gneiss', 'Important Greenstone / Supracrustal Groups', 'Notable Marker'], [
  ['<b>Western Dharwar (WDC)</b>', 'Peninsular Gneiss (3.0–3.4 Ga), Sargur Group', '<b>Dharwar Supergroup</b>: Bababudan &amp; Chitradurga Groups', 'Komatiite, BIF (Kudremukh)'],
  ['<b>Eastern Dharwar (EDC)</b>', 'Closepet Granite (~2.5 Ga), Dharwar Batholith', '<b>Kolar, Hutti, Ramagiri</b> schist belts', 'Major Au mineralization'],
  ['<b>Singhbhum</b>', 'Older Metamorphic Group (OMG), Singhbhum Granite', 'Iron Ore Group (IOG), <b>Bonai</b>, Dhanjori, Dalma', '3.5 Ga TTG crust'],
  ['<b>Aravalli–Bundelkhand</b>', '<b>Banded Gneissic Complex (BGC-I &amp; II)</b>', 'Aravalli Supergroup, Delhi Supergroup', 'Zawar Pb-Zn, Great Boundary Fault'],
  ['<b>Bastar (Bhandara)</b>', 'Sukma / Amgaon Gneiss', 'Bailadila, Kotri-Dongargarh, Sausar', 'High-grade iron ore'],
])}

${VS('Cuddapah Supergroup vs. Vindhyan Supergroup (Purana Basins)', [
  ['<b>Age</b>', 'Mesoproterozoic (~1.7–1.3 Ga)', 'Meso–Neoproterozoic (~1.7–0.6 Ga)'],
  ['<b>Basin Shape</b>', 'Crescent-shaped (Andhra Pradesh / Telangana)', 'Sickle-shaped (MP, UP, Rajasthan, Bihar)'],
  ['<b>Groups (Old → Young)</b>', 'Papaghni → Chitravati → Nallamalai → Kurnool', 'Semri (Lower) → Kaimur → Rewa → Bhander (Upper)'],
  ['<b>Key Economic / Fossil</b>', 'Barite (Mangampeta), Uranium (Tummalapalle), asbestos', 'Diamond (Panna), limestone, <b>stromatolites</b>, Ediacaran fossils'],
  ['<b>Deformation</b>', 'Eastern margin folded/thrust (Nallamalai)', 'Mostly flat-lying, undeformed except Great Boundary Fault'],
])}

<h3 data-sec="Phanerozoic Stratigraphy of India">6. Phanerozoic Stratigraphy of India</h3>
${C('From the late Paleozoic Gondwana rift basins to the Cenozoic Himalayan foreland and intermontane basins, India preserves one of the world\'s finest continental Phanerozoic records.')}

${MAP('Indian Stratigraphic Column (Oldest → Youngest)', `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Indian stratigraphic column">
  <rect x="8" y="34" width="84" height="58" rx="4" fill="#475569"/>
  <text x="50" y="56" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="700">Dharwar</text>
  <text x="50" y="70" text-anchor="middle" fill="#cbd5e1" font-size="7.5">Archean</text>

  <line x1="94" y1="63" x2="104" y2="63" stroke="#dc2626" stroke-width="2" stroke-dasharray="2,2"/>

  <rect x="106" y="34" width="84" height="58" rx="4" fill="#7c3aed"/>
  <text x="148" y="56" text-anchor="middle" fill="#f5f3ff" font-size="9" font-weight="700">Cuddapah</text>
  <text x="148" y="70" text-anchor="middle" fill="#ddd6fe" font-size="7.5">Meso-Protero.</text>

  <rect x="196" y="34" width="84" height="58" rx="4" fill="#9333ea"/>
  <text x="238" y="56" text-anchor="middle" fill="#faf5ff" font-size="9" font-weight="700">Vindhyan</text>
  <text x="238" y="70" text-anchor="middle" fill="#e9d5ff" font-size="7.5">Meso-Neo Prot.</text>

  <rect x="286" y="34" width="90" height="58" rx="4" fill="#15803d"/>
  <text x="331" y="56" text-anchor="middle" fill="#f0fdf4" font-size="9" font-weight="700">Gondwana</text>
  <text x="331" y="70" text-anchor="middle" fill="#bbf7d0" font-size="7.5">U. Carb–L. Cret.</text>

  <rect x="382" y="34" width="92" height="58" rx="4" fill="#b91c1c"/>
  <text x="428" y="56" text-anchor="middle" fill="#fef2f2" font-size="9" font-weight="700">Deccan Traps</text>
  <text x="428" y="70" text-anchor="middle" fill="#fecaca" font-size="7.5">66 Ma (K-Pg)</text>

  <rect x="480" y="34" width="92" height="58" rx="4" fill="#d97706"/>
  <text x="526" y="56" text-anchor="middle" fill="#fffbeb" font-size="9" font-weight="700">Siwalik Grp</text>
  <text x="526" y="70" text-anchor="middle" fill="#fde68a" font-size="7.5">Mid Mio–Pleist.</text>

  <rect x="578" y="34" width="92" height="58" rx="4" fill="#0284c7"/>
  <text x="624" y="56" text-anchor="middle" fill="#f0f9ff" font-size="9" font-weight="700">Karewa Grp</text>
  <text x="624" y="70" text-anchor="middle" fill="#bae6fd" font-size="7.5">Plio–Pleist.</text>

  <text x="99" y="24" text-anchor="middle" fill="#b91c1c" font-size="7.5" font-weight="700">Eparchean</text>
  <line x1="99" y1="28" x2="99" y2="98" stroke="#b91c1c" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="340" y="114" text-anchor="middle" fill="#334155" font-size="9" font-weight="700">← OLDEST                                      TIME DIRECTION                                      YOUNGEST →</text>
</svg>`, 'Note the volcanic age sequence (oldest → youngest): Rajmahal Traps (~117 Ma, Early Cretaceous) → Deccan Traps (~66 Ma, K-Pg boundary).')}

${T(['Supergroup / Unit', 'Age', 'Key Subdivisions (Old → Young)', 'Diagnostic Fossils / Lithology'], [
  ['<b>Gondwana Supergroup</b>', 'U. Carboniferous – L. Cretaceous', '<b>Lower:</b> Talchir → Barakar → Barren Measures → Raniganj<br/><b>Upper:</b> Panchet → Mahadeva/Pachmarhi → Kota → Jabalpur', '<b>Talchir:</b> glacial tillite/boulder bed.<br/><b>Barakar/Raniganj:</b> coal + <i>Glossopteris</i>.<br/><b>Upper:</b> <i>Dicroidium</i>, <i>Ptilophyllum</i>, <i>Lystrosaurus</i>.'],
  ['<b>Deccan Traps</b>', 'Late Cretaceous – Paleocene (~66 Ma)', 'Ambenali, Poladpur, Mahabaleshwar, Bushe (flood basalt flows)', 'Tholeiitic basalt; intertrappean beds (<i>Physa</i>, frogs, dinosaurs).'],
  ['<b>Siwalik Group</b>', 'Mid Miocene – Early Pleistocene', 'Lower (Kamlial, Chinji) → Middle (Nagri, Dhok Pathan) → Upper (Tatrot, Pinjor, Boulder Conglomerate)', 'Fluvial molasse (sandstone-mudstone-conglomerate); rich vertebrate mammals (<i>Sivapithecus</i>, <i>Stegodon</i>).'],
  ['<b>Karewa Group</b>', 'Pliocene – Pleistocene', 'Lower Karewa (Hirpur) → Upper Karewa (Nagum, Dilpur loess)', 'Fluvio-lacustrine + glacial sediments in Kashmir Valley; saffron-growing paleosols.'],
])}

${NCERT('High-yield JAM GG facts: <b>Barakar</b> is the premier coal-bearing formation of Lower Gondwana; <b>Glossopteris</b> flora characterizes Lower Gondwana (Permian), whereas <b>Ptilophyllum</b> characterizes Upper Gondwana (Jurassic–Cretaceous). <b>Rajmahal Traps</b> (~117 Ma) are older than <b>Deccan Traps</b> (~66 Ma).')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Sedimentation Rate &amp; Age Interpolation (JAM GG 2025 Q56, NAT)',
  'A laminated shale succession is bounded by two volcanic ash beds: top bed = 96 Ma, basal bed = 110 Ma, separated by 182 m. Assuming constant sedimentation rate, find the age of a fossiliferous limestone bed 65 m above the basal ash bed.',
  '<b>Step 1:</b> Total duration = $110 - 96 = 14\\text{ Ma}$.<br/><b>Step 2:</b> Sedimentation rate $r = \\dfrac{182\\text{ m}}{14\\text{ Ma}} = 13\\text{ m/Ma}$.<br/><b>Step 3:</b> Time elapsed for 65 m above base = $\\dfrac{65}{13} = 5\\text{ Ma}$.<br/><b>Step 4:</b> Age of limestone bed = $110 - 5 = \\mathbf{105\\text{ Ma}}$.')}

${ex('2. K-Pg Global Boundary Marker (JAM GG 2026 Q25)',
  'Which feature is used globally to define the Cretaceous–Paleogene (K-Pg) boundary?',
  'An anomalous <b>iridium (Ir)-rich clay layer</b> (often accompanied by shocked quartz and impact spherules), deposited at ~66 Ma due to the Chicxulub bolide impact.')}

${ex('3. Biostratigraphic Correlation Unconformity (JAM GG 2026 Q14)',
  'In a correlation plot of stratigraphic sections S1 (y-axis) vs S2 (x-axis), a line segment runs completely horizontally (constant S1 thickness while S2 accumulates sediment). What does this segment represent?',
  'It represents an <b>unconformity (hiatus)</b> in section <b>S1</b>: time elapsed and sediment accumulated in S2, while zero net rock is preserved in S1.')}

${ex('4. Lithostratigraphic Hierarchy (JAM GG 2024 Q18)',
  'Arrange the following lithostratigraphic units from largest to smallest: Formation, Bed, Supergroup, Member, Group.',
  '<b>Supergroup &gt; Group &gt; Formation &gt; Member &gt; Bed.</b> Remember: <i>Formation</i> is the fundamental mappable lithostratigraphic unit.')}

${ex('5. Archean Craton Matching (JAM GG 2024 Q28)',
  'Match: (P) Bababudan Group, (Q) Banded Gneissic Complex-I, (R) Bonai Group with their corresponding cratons.',
  '• <b>Bababudan Group</b> → Western Dharwar Craton (lower part of Dharwar Supergroup).<br/>• <b>Banded Gneissic Complex-I (BGC-I)</b> → Aravalli Craton.<br/>• <b>Bonai Group</b> → Singhbhum Craton.')}

${ex('6. Gondwana Flora &amp; Succession (JAM GG 2024 Q05 &amp; Q33)',
  'In which formation is <i>Glossopteris</i> abundantly found, and what is the correct oldest-to-youngest order of Lower Gondwana formations?',
  '<i>Glossopteris</i> is the diagnostic tongue-fern flora of the <b>Lower Gondwana</b>, especially the <b>Barakar</b> and <b>Raniganj</b> formations.<br/>Oldest → Youngest: <b>Talchir → Barakar → Barren Measures → Raniganj</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM GG exam', [
  'Check every relative-age question for <b>tilted beds, faults, dikes, and inclusions</b> in strict chronological order.',
  'Never confuse <b>Formation / Group</b> (litho) with <b>System / Series</b> (chrono) or <b>Period / Epoch</b> (time).',
  'Memorize the 3 key global boundaries: <b>Ediacaran–Cambrian</b> (539 Ma, <i>Treptichnus pedum</i>), <b>P–T</b> (252 Ma), <b>K–Pg</b> (66 Ma, Iridium anomaly).',
  'Lock in Indian order: <b>Dharwar → Cuddapah → Vindhyan → Gondwana → Deccan Traps → Siwalik → Karewa</b>.',
  'Verify Gondwana coal + flora pairing: <b>Barakar / Raniganj</b> = Coal + <i>Glossopteris</i>; <b>Talchir</b> = Glacial tillite.',
])}
{{CTA}}`
