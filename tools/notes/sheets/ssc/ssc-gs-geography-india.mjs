import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL revision for Indian Geography: physiographic divisions, Himalayan & Peninsular rivers, soils, monsoon, passes, crops, minerals, and transport.',
  refs: ['NCERT Class IX & XI: Contemporary India / India: Physical Environment', 'SSC PYQs 2017–2026 (540 questions)'],
  scope: 'Physiography, Rivers & Drainage, Soils & Vegetation, Climate & Monsoon, Agriculture & Resources, Transport & Industries',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '540 total (2017–2026): Physiography 442 · Transport & Industries 38 · Agriculture 31 · Soils 11 · Rivers 10 · Climate 8'],
  ['Focus', 'Mountain passes, river origins/tributaries, mineral-state pairs, monsoon mechanism, soil types, railway gauges & Census 2011'],
  ['Traps', 'Shipki La (HP, not Arunachal); Zoji La vs Banihal; Peninsular east vs west rivers; road density NE vs South; Singi Khamban = Indus'],
])}

${MAP(
  'Concept Map — Indian Geography at a Glance',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of Indian Geography">
    <defs>
      <marker id="geo-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="245" y="10" width="190" height="32" rx="6" fill="#0f172a"/>
    <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="13" font-weight="700">GEOGRAPHY OF INDIA</text>

    <line x1="270" y1="42" x2="75" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#geo-map-arr)"/>
    <line x1="305" y1="42" x2="205" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#geo-map-arr)"/>
    <line x1="340" y1="42" x2="340" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#geo-map-arr)"/>
    <line x1="375" y1="42" x2="475" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#geo-map-arr)"/>
    <line x1="410" y1="42" x2="605" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#geo-map-arr)"/>

    <rect x="12" y="72" width="126" height="68" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
    <text x="75" y="92" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Physiography</text>
    <text x="75" y="109" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Himalayas &amp; Passes</text>
    <text x="75" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Plains, Plateau, Coasts</text>

    <rect x="148" y="72" width="114" height="68" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
    <text x="205" y="92" text-anchor="middle" fill="#14532d" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Rivers &amp; Dams</text>
    <text x="205" y="109" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Indus, Ganga, B'putra</text>
    <text x="205" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">East vs West Flowing</text>

    <rect x="272" y="72" width="136" height="68" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
    <text x="340" y="92" text-anchor="middle" fill="#713f12" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Climate &amp; Soils</text>
    <text x="340" y="109" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">SW &amp; NE Monsoon</text>
    <text x="340" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Alluvial, Black, Red</text>

    <rect x="418" y="72" width="114" height="68" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.2"/>
    <text x="475" y="92" text-anchor="middle" fill="#7c2d12" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Agri &amp; Minerals</text>
    <text x="475" y="109" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Kharif, Rabi, Zaid</text>
    <text x="475" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Coal, Iron, Mica, Oil</text>

    <rect x="542" y="72" width="126" height="68" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
    <text x="605" y="92" text-anchor="middle" fill="#831843" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Transport &amp; Pop</text>
    <text x="605" y="109" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Railways, Roads, Ports</text>
    <text x="605" y="124" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Census 2011 Data</text>
  </svg>`,
  'Five high-yield pillars covering all 540 SSC CGL Indian Geography PYQs (2017–2026).'
)}

<h3 data-sec="Physiographic Divisions">1. Physiographic Divisions &amp; Location</h3>
${C('India lies entirely in the Northern &amp; Eastern Hemispheres (<b>8°4\'N to 37°6\'N</b>, <b>68°7\'E to 97°25\'E</b>). The Standard Meridian is <b>82°30\'E</b> (Mirzapur, UP; IST = UTC + 5:30). The Tropic of Cancer (<b>23°30\'N</b>) passes through <b>8 states</b>: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram.')}

${bento(
  span(6, F('Extremes &amp; Borders', 'N: Indira Col · S: Indira Point · Mainland S: Kanyakumari', 'W: Guhar Moti (GJ) · E: Kibithu (AR) · Coastline: 7,516.6 km')),
  span(6, F('Longest Land Border', 'Bangladesh (4,096.7 km) &gt; China &gt; Pakistan', 'Shortest: Afghanistan (106 km) · Area: 3.287M km² (7th)')),
)}

${MAP(
  'Himalayan Ranges — North to South Cross-Section',
  `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="North to South cross-section of Himalayan ranges">
    <line x1="25" y1="138" x2="655" y2="138" stroke="#64748b" stroke-width="1.5"/>
    <text x="35" y="153" fill="#475569" font-family="system-ui, sans-serif" font-size="10" font-weight="600">NORTH (Tibet)</text>
    <text x="580" y="153" fill="#475569" font-family="system-ui, sans-serif" font-size="10" font-weight="600">SOUTH (Plains)</text>

    <!-- Trans-Himalayas -->
    <polygon points="45,138 115,62 185,138" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
    <text x="115" y="34" text-anchor="middle" fill="#0f172a" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700">Trans-Himalayas</text>
    <text x="115" y="48" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9">Karakoram, Ladakh, Zaskar</text>
    <text x="115" y="125" text-anchor="middle" fill="#1e293b" font-family="system-ui, sans-serif" font-size="9" font-weight="600">K2 (8611m)</text>

    <!-- Himadri -->
    <polygon points="165,138 265,30 365,138" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.3"/>
    <text x="265" y="18" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700">Greater Himalayas (Himadri)</text>
    <text x="265" y="102" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="9" font-weight="600">Avg 6000m · Granite</text>
    <text x="265" y="116" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="8.5">Everest, Kanchenjunga</text>

    <!-- Himachal -->
    <polygon points="340,138 425,74 510,138" fill="#86efac" stroke="#15803d" stroke-width="1.2"/>
    <text x="425" y="54" text-anchor="middle" fill="#14532d" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700">Lesser (Himachal)</text>
    <text x="425" y="67" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="8.5">Pir Panjal, Dhauladhar</text>
    <text x="425" y="125" text-anchor="middle" fill="#14532d" font-family="system-ui, sans-serif" font-size="8.5">Avg 3700-4500m</text>

    <!-- Shiwaliks -->
    <polygon points="485,138 545,104 605,138" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/>
    <text x="545" y="84" text-anchor="middle" fill="#92400e" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700">Shiwaliks</text>
    <text x="545" y="96" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="8.5">Outer · Duns (Dehradun)</text>

    <!-- Plains -->
    <rect x="605" y="126" width="50" height="12" fill="#d9f99d" stroke="#65a30d" stroke-width="1"/>
    <text x="630" y="118" text-anchor="middle" fill="#3f6212" font-family="system-ui, sans-serif" font-size="9" font-weight="600">Plains</text>
  </svg>`,
  'Note: Kashmir Valley lies between Himadri (Great Himalayas) and Pir Panjal (Lesser Himalayas). Duns are longitudinal valleys between Himachal and Shiwaliks.'
)}

${T(
  ['Division', 'Key Sub-units / Peaks', 'Signature SSC Facts'],
  [
    ['<b>Northern Plains</b>', 'Bhabar → Terai → Bhangar → Khadar', '<b>Bhabar</b>: pebbles (streams disappear); <b>Terai</b>: marshy; <b>Bhangar</b>: old alluvium; <b>Khadar</b>: new fertile alluvium'],
    ['<b>Peninsular Plateau</b>', 'Aravalli, Vindhya, Satpura, Western &amp; Eastern Ghats', 'Highest peak of Western Ghats: <b>Anaimudi</b> (2,695 m, Kerala); Eastern Ghats: <b>Jindhagada / Mahendragiri</b>; Nilgiri: <b>Doda Betta</b> (2,637 m)'],
    ['<b>Coastal Plains</b>', 'West: Konkan, Kanara, Malabar · East: Northern Circars, Coromandel', 'West coast is narrow &amp; has <b>estuaries</b> (Narmada, Tapi); East coast is wide &amp; has <b>deltas</b> (Mahanadi, Godavari, Krishna, Kaveri)'],
    ['<b>Islands</b>', 'Lakshadweep (Arabian Sea) · Andaman &amp; Nicobar (Bay of Bengal)', '<b>Lakshadweep</b>: coral (atolls). <b>Ten Degree Channel</b> separates Andaman &amp; Nicobar. <b>Barren Island</b>: only active volcano in India'],
    ['<b>Indian Desert</b>', 'Thar Desert (Rajasthan)', '<b>Luni</b> is the only large seasonal river (inland drainage). Crescent-shaped dunes = <b>Barchans</b>'],
  ]
)}

${key('<b>Western vs Eastern Ghats meeting point:</b> Nilgiri Hills (Tamil Nadu). <b>Satpura</b> lies between Narmada (north) and Tapi (south) — both flow through rift valleys into the Arabian Sea.')}

<h3 data-sec="Mountain Passes">2. Important Mountain Passes (Very High Yield)</h3>
${MATRIX(
  ['State / UT', 'Passes', 'Connects / Key Fact'],
  [
    ['<b>Ladakh</b>', 'Karakoram, Khardung La, Chang La', 'Khardung La: gateway to Shyok &amp; Nubra valleys'],
    ['<b>Jammu &amp; Kashmir</b>', 'Zoji La, Banihal, Pir Panjal, Burzil', '<b>Zoji La</b>: Srinagar–Leh (Great Himalayas). <b>Banihal</b>: Jawahar Tunnel (Jammu–Srinagar)'],
    ['<b>Himachal Pradesh</b>', 'Shipki La, Rohtang, Bara Lacha La', '<b>Shipki La</b>: HP–Tibet (Satluj enters India). <b>Rohtang</b>: Kullu–Lahaul &amp; Spiti (Atal Tunnel)'],
    ['<b>Uttarakhand</b>', 'Lipulekh, Mana, Niti', 'Lipulekh: used for Kailash Mansarovar Yatra (India–China–Nepal tri-junction)'],
    ['<b>Sikkim</b>', 'Nathu La, Jelep La', 'Connects Sikkim with Tibet (Chumbi Valley); Nathu La reopened for trade in 2006'],
    ['<b>Arunachal Pradesh</b>', 'Bomdi La, Dihang, Diphu', '<b>Diphu</b>: tri-junction of India, China, Myanmar'],
    ['<b>Western Ghats</b>', 'Thal Ghat, Bhor Ghat, Pal Ghat', 'Thal (Mumbai–Nashik), Bhor (Mumbai–Pune), Pal Ghat (Kerala–Tamil Nadu)'],
  ]
)}
${trap('SSC frequently swaps <b>Shipki La</b> into Arunachal Pradesh or <b>Nathu La</b> into HP. Lock: <b>Shipki La = Himachal Pradesh</b> (Satluj), <b>Nathu La / Jelep La = Sikkim</b>, <b>Bomdi La / Diphu = Arunachal Pradesh</b>.')}

<h3 data-sec="Rivers and Drainage">3. Rivers, Tributaries &amp; Major Dams</h3>
${MAP(
  'Himalayan vs Peninsular Rivers — Key Comparison',
  `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of Himalayan and Peninsular river systems">
    <rect x="14" y="14" width="318" height="120" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
    <text x="173" y="36" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="12" font-weight="700">HIMALAYAN RIVERS (Perennial)</text>
    <line x1="34" y1="45" x2="312" y2="45" stroke="#93c5fd" stroke-width="1"/>
    <text x="28" y="65" fill="#1e293b" font-family="system-ui, sans-serif" font-size="10.2">• Source: Glaciers + rainfall (snow-fed)</text>
    <text x="28" y="84" fill="#1e293b" font-family="system-ui, sans-serif" font-size="10.2">• Stage: Youthful (V-shaped gorges, meanders)</text>
    <text x="28" y="103" fill="#1e293b" font-family="system-ui, sans-serif" font-size="10.2">• Drainage: Large basins, huge silt, big deltas</text>
    <text x="28" y="122" fill="#1d4ed8" font-family="system-ui, sans-serif" font-size="10" font-weight="700">Indus · Ganga · Brahmaputra</text>

    <rect x="348" y="14" width="318" height="120" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.3"/>
    <text x="507" y="36" text-anchor="middle" fill="#9a3412" font-family="system-ui, sans-serif" font-size="12" font-weight="700">PENINSULAR RIVERS (Seasonal)</text>
    <line x1="368" y1="45" x2="646" y2="45" stroke="#fdba74" stroke-width="1"/>
    <text x="362" y="65" fill="#1e293b" font-family="system-ui, sans-serif" font-size="10.2">• Source: Rainfall only (rain-fed)</text>
    <text x="362" y="84" fill="#1e293b" font-family="system-ui, sans-serif" font-size="10.2">• Stage: Mature/old (broad shallow valleys)</text>
    <text x="362" y="103" fill="#1e293b" font-family="system-ui, sans-serif" font-size="10.2">• East → Delta (Bay) | West → Estuary (Arabian)</text>
    <text x="362" y="122" fill="#c2410c" font-family="system-ui, sans-serif" font-size="10" font-weight="700">Godavari · Krishna · Kaveri | Narmada · Tapi</text>
  </svg>`,
  'Only Narmada and Tapi are major west-flowing peninsular rivers that form estuaries in rift valleys.'
)}

${T(
  ['River', 'Origin', 'Key Tributaries / Special SSC Facts'],
  [
    ['<b>Indus</b>', 'Bokhar Chu (Tibet)', 'Called <b>Singi Khamban</b> (Lion\'s Mouth) in Tibet; flows between Ladakh &amp; Zaskar; cuts gorge near Gilgit (Nanga Parbat). Left: Jhelum, Chenab, Ravi, Beas, Satluj'],
    ['<b>Ganga</b>', 'Gangotri (Bhagirathi)', 'Meets Alaknanda at <b>Devprayag</b>. Longest river in India (2,525 km). Tributaries: Yamuna, Ramganga, Ghaghara, Gandak, Kosi, Son'],
    ['<b>Brahmaputra</b>', 'Chemayungdung (Tibet)', 'Called <b>Tsangpo</b> (Tibet), <b>Dihang</b> (Arunachal), <b>Jamuna</b> (Bangladesh). Forms <b>Majuli</b> (largest river island, Assam)'],
    ['<b>Godavari</b>', 'Trimbakeshwar (MH)', '<b>Dakshin Ganga</b> (longest Peninsular river, 1,465 km). Tributaries: Indravati, Pranhita, Manjira, Penganga'],
    ['<b>Krishna</b>', 'Mahabaleshwar (MH)', 'Tributaries: Tungabhadra, Bhima, Koyna, Musi, Ghataprabha'],
    ['<b>Kaveri</b>', 'Talakaveri (KA)', 'Receives both SW &amp; NE monsoon. Tributaries: Kabini, Bhavani, Hemavati, Arkavathi'],
    ['<b>Narmada &amp; Tapi</b>', 'Amarkantak / Multai (MP)', 'West-flowing rift valley rivers → form <b>estuaries</b> (Arabian Sea). Dhuandhar Falls on Narmada'],
  ]
)}

${bento(
  span(6, F('Top Dams (SSC Favorites)', 'Tehri (Bhagirathi, UK) — Highest · Hirakud (Mahanadi, OD) — Longest', 'Bhakra Nangal (Satluj, HP/PB) · Sardar Sarovar (Narmada, GJ)')),
  span(6, F('Lakes to Remember', 'Chilika (OD) — Largest lagoon · Wular (J&K) — Largest freshwater', 'Loktak (MN) — Keibul Lamjao (floating NP) · Sambhar (RJ) — Saline')),
)}

<h3 data-sec="Climate and Monsoon">4. Climate, Seasons &amp; Indian Monsoon</h3>
${C('India has a <b>Tropical Monsoon</b> climate. Southern India (tropical zone) has a <b>small annual temperature range</b>, while Northern India (sub-tropical/continental) experiences extreme summers and winters. The Himalayas block cold Central Asian winds in winter and trap moist monsoon winds in summer.')}

${MAP(
  'Indian Monsoon — Southwest (Summer) vs Northeast (Winter)',
  `<svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Indian monsoon wind branches">
    <defs>
      <marker id="geo-mon-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
      </marker>
      <marker id="geo-mon-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
      </marker>
    </defs>
    <!-- SW Box -->
    <rect x="14" y="12" width="318" height="118" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.2"/>
    <text x="173" y="32" text-anchor="middle" fill="#0c4a6e" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">SW Monsoon (June–Sept) · 75% Rain</text>
    <line x1="40" y1="78" x2="120" y2="54" stroke="#1d4ed8" stroke-width="2" marker-end="url(#geo-mon-arr)"/>
    <text x="42" y="96" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600">Arabian Sea Branch</text>
    <text x="42" y="110" fill="#334155" font-family="system-ui, sans-serif" font-size="9">Hits Western Ghats (heavy rain)</text>

    <line x1="185" y1="78" x2="265" y2="54" stroke="#1d4ed8" stroke-width="2" marker-end="url(#geo-mon-arr)"/>
    <text x="185" y="96" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600">Bay of Bengal Branch</text>
    <text x="185" y="110" fill="#334155" font-family="system-ui, sans-serif" font-size="9">Mawsynram (wettest), NE &amp; Ganga</text>

    <!-- NE Box -->
    <rect x="348" y="12" width="318" height="118" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.2"/>
    <text x="507" y="32" text-anchor="middle" fill="#78350f" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">NE / Retreating Monsoon (Oct–Dec)</text>
    <line x1="560" y1="54" x2="465" y2="78" stroke="#b45309" stroke-width="2" marker-end="url(#geo-mon-arr2)"/>
    <text x="368" y="96" fill="#92400e" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600">Dry over land → picks moisture in Bay</text>
    <text x="368" y="110" fill="#334155" font-family="system-ui, sans-serif" font-size="9">Coromandel Coast (Tamil Nadu) winter rain</text>
  </svg>`,
  'Western Disturbances (from Mediterranean Sea) bring winter rainfall to NW India (Punjab/Haryana) — vital for Rabi wheat.'
)}

${PTS('Local Pre-Monsoon Winds', [
  '<b>Loo</b>: Hot, dry afternoon wind over NW India (Punjab–UP–Bihar) in May–June.',
  '<b>Norwesters / Kal Baisakhi</b>: Evening thunderstorms in West Bengal &amp; Assam (good for tea, jute, rice).',
  '<b>Mango Showers</b>: Kerala &amp; coastal Karnataka (help ripen mangoes).',
  '<b>Blossom Showers</b>: Kerala (help coffee flowers blossom).',
])}

<h3 data-sec="Soils and Vegetation">5. Soils &amp; Natural Vegetation</h3>
${MAP(
  'Major Soil Share &amp; Properties in India',
  `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Major Indian soil types distribution bar">
    <text x="16" y="24" fill="#0f172a" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Approximate Share of India's Total Area (ICAR Classification)</text>
    <rect x="16" y="38" width="260" height="34" rx="4" fill="#86efac" stroke="#15803d" stroke-width="1"/>
    <text x="146" y="59" text-anchor="middle" fill="#14532d" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Alluvial ~40%</text>

    <rect x="280" y="38" width="120" height="34" rx="4" fill="#fca5a5" stroke="#b91c1c" stroke-width="1"/>
    <text x="340" y="59" text-anchor="middle" fill="#7f1d1d" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700">Red ~18%</text>

    <rect x="404" y="38" width="102" height="34" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="1"/>
    <text x="455" y="59" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700">Black ~15%</text>

    <rect x="510" y="38" width="70" height="34" rx="4" fill="#fdba74" stroke="#c2410c" stroke-width="1"/>
    <text x="545" y="59" text-anchor="middle" fill="#7c2d12" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700">Laterite</text>

    <rect x="584" y="38" width="80" height="34" rx="4" fill="#fde68a" stroke="#a16207" stroke-width="1"/>
    <text x="624" y="59" text-anchor="middle" fill="#713f12" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700">Arid/Forest</text>

    <text x="146" y="92" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Rich: Potash · Poor: N, P</text>
    <text x="340" y="92" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Iron oxide (red colour)</text>
    <text x="455" y="92" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Regur · Self-ploughing</text>
    <text x="545" y="92" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Leached · Bricks</text>
    <text x="624" y="92" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Sandy / Humus-rich</text>
  </svg>`,
  'Black (Regur) soil forms from Deccan basalt lava, retains high moisture, and is ideal for cotton.'
)}

${T(
  ['Forest Type', 'Rainfall', 'Regions &amp; Key Trees'],
  [
    ['<b>Tropical Evergreen</b>', '&gt;200 cm', 'Western Ghats, NE India, A&amp;N · Ebony, Mahogany, Rosewood'],
    ['<b>Tropical Deciduous</b>', '70–200 cm', '<b>Most widespread</b> in India · Teak, Sal, Shisham, Sandalwood'],
    ['<b>Thorn &amp; Scrub</b>', '&lt;70 cm', 'Rajasthan, Gujarat · Acacia, Cactus, Babul'],
    ['<b>Mangrove / Tidal</b>', 'Coastal deltas', 'Sundarbans (WB), Mahanadi, Godavari · <b>Sundari</b> tree'],
  ]
)}

<h3 data-sec="Agriculture and Minerals">6. Agriculture, Crops &amp; Mineral Belts</h3>
${VS(
  'Kharif vs Rabi vs Zaid',
  '<b>Kharif</b> (Jun–Oct, monsoon): Rice, Maize, Jowar, Bajra, Cotton, Jute, Groundnut, Soybean.',
  '<b>Rabi</b> (Nov–Apr, winter): Wheat, Barley, Gram, Peas, Mustard. &nbsp;<b>Zaid</b> (Mar–Jun): Watermelon, Cucumber, Muskmelon.'
)}

${T(
  ['Mineral / Resource', 'Leading Producing State / Belt', 'Famous Mines / SSC Fact'],
  [
    ['<b>Iron Ore</b>', 'Odisha (50%+), Chhattisgarh, Karnataka', 'Bailadila (CG), Kudremukh (KA), Mayurbhanj (OD)'],
    ['<b>Coal</b>', 'Jharkhand, Odisha, Chhattisgarh', 'Jharia, Bokaro, Raniganj (oldest). <b>Gondwana</b> = 98% of reserves'],
    ['<b>Mica</b>', 'Andhra Pradesh (Nellore), Jharkhand, RJ', 'Koderma (JH) — Mica Capital of India'],
    ['<b>Copper &amp; Zinc</b>', 'MP (Malanjkhand), Rajasthan (Khetri)', 'Himalayan belt also has Cu, Zn, Co, Pb'],
    ['<b>Bauxite (Al)</b>', 'Odisha, Gujarat, Jharkhand', 'Koraput / Panchpatmali (OD)'],
    ['<b>Building Stones</b>', 'Rajasthan', 'Granite, marble (Makrana), gypsum, limestone'],
    ['<b>Petroleum</b>', 'Mumbai High (offshore), Gujarat, Assam', '<b>Digboi</b> (Assam) — oldest oil refinery in India (1901)'],
  ]
)}

<h3 data-sec="Transport and Census 2011">7. Transport, Industries &amp; Census 2011</h3>
${PTS('High-Yield Transport Facts (SSC PYQs)', [
  '<b>Indian Railways</b>: First line started in <b>1853 (Bombay to Thane, 34 km)</b>. <b>Broad gauge (1.676 m)</b> covers the highest proportion of tracks.',
  '<b>Road Density</b>: Driven by economic development and terrain — <b>higher in Southern states (e.g. Kerala)</b> and <b>lower in North-Eastern states</b> due to hilly terrain.',
  '<b>Golden Quadrilateral</b>: Connects Delhi–Mumbai–Chennai–Kolkata (5,846 km). <b>NH-44</b>: Longest NH (Srinagar to Kanyakumari).',
  '<b>Major Ports</b>: West (Kandla/Deendayal—tidal, Mumbai—busiest, JNPT, Mormugao, New Mangalore, Kochi); East (Kolkata—riverine, Paradip, Visakhapatnam—deepest landlocked, Chennai, Ennore, Tuticorin).',
])}

${bento(
  span(4, F('Census 2011: Population', '1.21 Billion · Density: 382/km²', 'Juvenile (0–14 yrs): ~30.8% (approx 31%)')),
  span(4, F('Literacy Rate (2011)', '74.04% (M: 82.14%, F: 65.46%)', 'Highest: Kerala (94%) · Lowest: Bihar (61.8%)')),
  span(4, F('Sex Ratio (2011)', '943 females / 1000 males', 'Highest: Kerala (1084) · Lowest: Haryana (879)')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Mountain Passes (SSC CGL 2026)',
  'Statement I: Zoji La links Kashmir Valley and Ladakh across the Great Himalayan Range. Statement II: Shipki La is located in Arunachal Pradesh. Which is correct?',
  '<b>Only Statement I is correct.</b> Zoji La connects Srinagar to Leh across the Great Himalayas. <b>Shipki La</b> is in <b>Himachal Pradesh</b> (not Arunachal Pradesh), where the Satluj enters India from Tibet.'
)}
${ex(
  '2. River Origin &amp; Nickname (SSC CGL 2025)',
  'Which river, called the Lion\'s Mouth (Singi Khamban) in Tibet, flows northwest between Ladakh and Zaskar, cuts a gorge near Gilgit, and enters Pakistan near Nanga Parbat?',
  '<b>Indus River.</b> It originates near Bokhar Chu glacier (Tibetan plateau) and flows between the Ladakh and Zaskar ranges before turning south around Nanga Parbat.'
)}
${ex(
  '3. Road Density Determinant (SSC CGL 2025)',
  'Which statement is INCORRECT: (A) Level of economic development and terrain determine road density. (B) Road density is higher in North-Eastern states than in Southern states.',
  '<b>Statement (B) is incorrect.</b> Difficult hilly terrain reduces road density in the NE states; Southern states (like Kerala) have much higher road density.'
)}
${ex(
  '4. Indian Railways Basics (SSC CGL 2025)',
  'Statement 1: First railway line started in 1853 from Bombay to Thane. Statement 2: Broad gauge covers the highest proportion of Indian Railway tracks.',
  '<b>Both statements are correct.</b> The 1853 line ran 34 km from Bori Bunder (Bombay) to Thane, and Broad Gauge (1.676 m) dominates the Indian network.'
)}
${ex(
  '5. Mineral Belts (SSC CGL 2025)',
  'Statement 1: The Himalayan belt consists of copper, zinc, cobalt, and lead. Statement 2: Building stones like granite, marble, and gypsum are mainly found in Rajasthan.',
  '<b>Both statements are correct.</b> Rajasthan is India\'s leading hub for marble (Makrana), granite, gypsum, and sandstone; the Himalayan belt contains non-ferrous metallic deposits.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  'Tropic of Cancer passes through <b>8 states</b> (GJ, RJ, MP, CG, JH, WB, TR, MZ); IST = <b>82°30\'E</b>.',
  'Passes: <b>Shipki La</b> (HP), <b>Zoji La / Banihal</b> (J&amp;K), <b>Nathu La / Jelep La</b> (SK), <b>Diphu / Bomdi La</b> (AR).',
  '<b>Indus</b> = Singi Khamban; <b>Godavari</b> = Dakshin Ganga; <b>Narmada &amp; Tapi</b> = west-flowing estuaries.',
  '<b>Alluvial</b> (~40%, potash-rich) · <b>Black/Regur</b> (cotton, basalt) · <b>Coromandel Coast</b> gets NE winter rain.',
  '<b>1853</b> Bombay–Thane railway; <b>Broad gauge</b> largest share; Census 2011: <b>74.04%</b> literacy, <b>943</b> sex ratio, <b>382/km²</b> density.',
])}
{{CTA}}`
