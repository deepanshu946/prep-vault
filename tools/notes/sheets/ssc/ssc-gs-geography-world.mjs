import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL/CHSL revision covering Earth & universe, interior discontinuities, landforms, atmosphere, planetary winds, ocean currents, straits, deserts, and continents.',
  refs: ['NCERT Class XI Fundamentals of Physical Geography', 'SSC CGL/CHSL PYQs 2017–2026'],
  scope: 'Earth & universe · Latitudes & longitudes · Interior & rocks · Landforms · Atmosphere & winds · Oceanography · Continents, straits, deserts & grasslands',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '239 tagged PYQs (2017–2026): Earth & universe (170), Climatology (22), Continents & countries (22), Geomorphology (18), Oceanography (7).'],
  ['Focus', 'Discontinuities, atmosphere layers & gases, pressure belts, warm vs cold currents, straits/canals, desert & grassland names, and country sobriquets.'],
  ['Traps', 'Sial/Sima vs Crust/Mantle, auroras (solar wind + magnetosphere), geostationary period (24 h), mushroom rock (wind erosion, not water), and warm vs cold currents.'],
])}

${MAP('World Geography Concept Map', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="gw-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="112" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="64" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Earth &amp; Space</text>
  <text x="64" y="72" text-anchor="middle" font-size="9.5" fill="#334155">Motions · Grid · Time</text>

  <line x1="120" y1="60" x2="144" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#gw-map-arr)"/>

  <rect x="146" y="34" width="112" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="202" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Lithosphere</text>
  <text x="202" y="72" text-anchor="middle" font-size="9.5" fill="#334155">Interior · Rocks · Relief</text>

  <line x1="258" y1="60" x2="282" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#gw-map-arr)"/>

  <rect x="284" y="34" width="112" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Atmosphere</text>
  <text x="340" y="72" text-anchor="middle" font-size="9.5" fill="#334155">Layers · Belts · Winds</text>

  <line x1="396" y1="60" x2="420" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#gw-map-arr)"/>

  <rect x="422" y="34" width="112" height="52" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="478" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#155e75">Hydrosphere</text>
  <text x="478" y="72" text-anchor="middle" font-size="9.5" fill="#334155">Tides · Currents · AMOC</text>

  <line x1="534" y1="60" x2="558" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#gw-map-arr)"/>

  <rect x="560" y="34" width="112" height="52" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="616" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">World Map</text>
  <text x="616" y="72" text-anchor="middle" font-size="9.5" fill="#334155">Straits · Deserts · Nations</text>
</svg>`, 'Five interconnected pillars accounting for all 239 SSC world geography PYQs.')}

<h3 data-sec="Earth, Solar System &amp; Motions">1. Earth, Solar System &amp; Motions</h3>
${C('Earth is the third planet from the Sun, largest terrestrial planet, and tilts <b>23.5°</b> on its axis (66.5° to the orbital plane). Axial tilt plus revolution drives seasons; rotation (west to east) drives day/night and the Coriolis force.')}
${T(
  ['Fact / Phenomenon', 'Key Value / Date', 'Exam Note'],
  [
    ['Perihelion / Aphelion', '3 Jan (147 M km) / 4 Jul (152 M km)', 'Closest / farthest from Sun'],
    ['Summer / Winter Solstice', '21 Jun / 22 Dec', 'Sun overhead at Cancer / Capricorn'],
    ['Vernal / Autumnal Equinox', '21 Mar / 23 Sep', 'Equal day & night worldwide'],
    ['Geostationary Satellite', 'Period 24 h · ~35,786 km altitude', 'Appears fixed over equator'],
    ['Auroras (Borealis / Australis)', 'Polar thermosphere', 'Solar wind hits magnetosphere'],
    ['Solar / Lunar Eclipse', 'New Moon / Full Moon', 'Moon between / Earth between'],
  ]
)}
${key('Earth rotates <b>360° in 24 h</b> → <b>15° per hour</b> → <b>4 minutes per 1° longitude</b>. India Standard Time (IST, 82.5° E) is <b>+5 h 30 min</b> ahead of GMT.')}
${trap('<b>International Date Line (180°):</b> Crossing east → west <b>adds</b> a day (Monday → Tuesday); west → east <b>subtracts</b> a day. It zigzags to avoid splitting land masses.')}

<h3 data-sec="Earth's Interior, Rocks &amp; Discontinuities">2. Earth's Interior, Rocks &amp; Discontinuities</h3>
${C('Earth is divided chemically into Crust, Mantle, and Core. Seismic waves reveal sharp density jumps called discontinuities: <b>P-waves</b> travel through solids and liquids, while <b>S-waves</b> cannot pass through the liquid outer core (shadow zone 103°–142°).')}
${MAP("Earth's Interior &amp; Seismic Discontinuities", `<svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="20" y="18" width="140" height="28" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="90" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Crust (SIAL / SIMA)</text>
  <text x="175" y="36" font-size="9.5" fill="#334155">0–35 km (cont.) · 5–10 km (ocean) · Conrad between upper/lower</text>

  <line x1="20" y1="50" x2="160" y2="50" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
  <text x="175" y="54" font-size="9.5" font-weight="700" fill="#b91c1c">Mohorovicic (Moho) Discontinuity: Crust / Mantle</text>

  <rect x="20" y="56" width="140" height="44" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="90" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Mantle (SIMA)</text>
  <text x="90" y="90" text-anchor="middle" font-size="9" fill="#78350f">~2900 km · 84% volume</text>
  <text x="175" y="78" font-size="9.5" fill="#334155">Repetti between upper &amp; lower mantle · Asthenosphere drives plates</text>

  <line x1="20" y1="104" x2="160" y2="104" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
  <text x="175" y="108" font-size="9.5" font-weight="700" fill="#b91c1c">Gutenberg Discontinuity: Mantle / Outer Core (2900 km)</text>

  <rect x="20" y="110" width="140" height="28" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2"/>
  <text x="90" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">Outer Core (Liquid)</text>
  <text x="175" y="128" font-size="9.5" fill="#334155">2900–5150 km · NIFE · blocks S-waves · generates magnetic field</text>

  <line x1="20" y1="142" x2="160" y2="142" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
  <text x="175" y="146" font-size="9.5" font-weight="700" fill="#b91c1c">Lehmann Discontinuity: Outer / Inner Core (5150 km)</text>

  <rect x="20" y="148" width="140" height="24" rx="4" fill="#fecaca" stroke="#b91c1c" stroke-width="1.2"/>
  <text x="90" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Inner Core (Solid)</text>
  <text x="175" y="164" font-size="9.5" fill="#334155">5150–6371 km · Solid Iron + Nickel under extreme pressure</text>
</svg>`, 'Mnemonic for discontinuities (top down): C–M–R–G–L (Conrad, Moho, Repetti, Gutenberg, Lehmann).')}
${T(
  ['Rock Type', 'Formation', 'Examples'],
  [
    ['Igneous (Primary)', 'Solidified magma/lava', 'Granite (intrusive), Basalt, Obsidian, Gabbro (extrusive)'],
    ['Sedimentary', 'Compaction of sediments; holds fossils', 'Sandstone, Limestone, Shale, Coal, Chalk'],
    ['Metamorphic', 'Heat/pressure transformation', 'Marble (← limestone), Slate (← shale), Gneiss (← granite), Quartzite (← sandstone)'],
  ]
)}

<h3 data-sec="Geomorphology &amp; Landforms">3. Geomorphology &amp; Landforms</h3>
${C('Endogenic forces (plate tectonics, volcanoes, earthquakes) build relief; exogenic agents (rivers, wind, glaciers, groundwater, waves) erode and deposit it.')}
${MATRIX(
  'Landforms by Geomorphic Agent',
  ['Agent', 'Erosional Landforms', 'Depositional Landforms'],
  [
    ['River (Fluvial)', 'V-shaped valley, gorge, canyon, waterfall, plunge pool', 'Alluvial fan, delta, levee, ox-bow lake (cutoff meander)'],
    ['Wind (Aeolian / Desert)', 'Mushroom rock (pedestal), yardang, zeugen, deflation hollow', 'Sand dunes (barchan, seif), loess plains'],
    ['Glacier', 'U-shaped valley, cirque, arête, horn, fjord, hanging valley', 'Moraines, drumlins, eskers, outwash plain'],
    ['Groundwater (Karst)', 'Sinkhole, doline, uvala, lapies, limestone cave', 'Stalactite (ceiling), stalagmite (floor), pillar/column'],
  ]
)}
${trap('<b>Mushroom rock / Table rock:</b> Formed by <b>wind abrasion</b> (aeolian) in arid deserts, NOT by water or glacial erosion. The base erodes faster because wind-blown sand stays near the ground.')}

<h3 data-sec="Atmosphere Composition &amp; Layers">4. Atmosphere Composition &amp; Layers</h3>
${C('Dry air near Earth’s surface is dominated by <b>Nitrogen (78.08%)</b> and <b>Oxygen (20.95%)</b>, followed by Argon (0.93%) and CO₂ (0.04%). Nearly all weather and water vapour stay inside the lowest layer — the troposphere.')}
${MAP('Vertical Structure of the Atmosphere', `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="20" y="14" width="165" height="30" rx="4" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.2"/>
  <text x="102" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">Exosphere (&gt;400 km)</text>
  <text x="200" y="33" font-size="9.5" fill="#334155">Light gases (H, He) escape to space · outer satellites</text>

  <rect x="20" y="48" width="165" height="30" rx="4" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
  <text x="102" y="67" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Thermosphere (80–400 km)</text>
  <text x="200" y="67" font-size="9.5" fill="#334155">Ionosphere (radio waves reflected) · Auroras · Temp rises sharply</text>

  <rect x="20" y="82" width="165" height="30" rx="4" fill="#cffafe" stroke="#0891b2" stroke-width="1.2"/>
  <text x="102" y="101" text-anchor="middle" font-size="10.5" font-weight="700" fill="#155e75">Mesosphere (50–80 km)</text>
  <text x="200" y="101" font-size="9.5" fill="#334155">Coldest layer (-90 °C) · Meteors burn up here</text>

  <rect x="20" y="116" width="165" height="30" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="102" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Stratosphere (12–50 km)</text>
  <text x="200" y="135" font-size="9.5" fill="#334155">Ozone layer (15–35 km) absorbs UV · Temp rises · Jet flights</text>

  <rect x="20" y="150" width="165" height="30" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="102" y="169" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Troposphere (0–12 km)</text>
  <text x="200" y="169" font-size="9.5" fill="#334155">All weather, clouds, rain · Lapse rate -6.5 °C / km (18 km at equator)</text>
</svg>`, 'Temperature alternates: falls (Troposphere) → rises (Stratosphere) → falls (Mesosphere) → rises (Thermosphere).')}

<h3 data-sec="Pressure Belts, Winds &amp; Cyclones">5. Pressure Belts, Winds &amp; Cyclones</h3>
${C('Winds blow from <b>High Pressure → Low Pressure</b> and are deflected by the <b>Coriolis force</b>: to the <b>right</b> in the Northern Hemisphere and to the <b>left</b> in the Southern Hemisphere.')}
${MAP('Global Pressure Belts &amp; Planetary Winds', `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="40" y="10" width="600" height="20" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <text x="340" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">90°N Polar High (HP)</text>

  <text x="340" y="42" text-anchor="middle" font-size="9.5" fill="#475569">↙ Polar Easterlies (NE → SW)</text>

  <rect x="40" y="46" width="600" height="20" rx="3" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="340" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">60°N Sub-Polar Low (LP) — Dynamic</text>

  <text x="340" y="78" text-anchor="middle" font-size="9.5" fill="#475569">↗ Westerlies (SW → NE) · Roaring 40s / Furious 50s in South</text>

  <rect x="40" y="82" width="600" height="20" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <text x="340" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">30°N Sub-Tropical High (HP) — Horse Latitudes</text>

  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#475569">↙ NE Trade Winds (to Equator)</text>

  <rect x="40" y="118" width="600" height="22" rx="3" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
  <text x="340" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">0° Equatorial Low (LP) — Doldrums / ITCZ (Thermal)</text>

  <text x="340" y="153" text-anchor="middle" font-size="9.5" fill="#475569">↖ SE Trade Winds (from 30°S Horse Latitudes)</text>
  <rect x="40" y="157" width="600" height="14" rx="2" fill="#e2e8f0"/>
  <text x="340" y="167" text-anchor="middle" font-size="8.5" fill="#334155">Southern Hemisphere mirrors: 30°S HP → 60°S LP → 90°S HP</text>
</svg>`, 'Thermal belts: Equatorial Low & Polar High. Dynamic belts: Sub-Tropical High (30°) & Sub-Polar Low (60°).')}
${T(
  ['Local Wind', 'Region', 'Nature'],
  [
    ['Chinook ("snow eater")', 'Rockies (USA/Canada)', 'Warm, dry downslope wind'],
    ['Foehn', 'Alps (Europe)', 'Warm, dry leeward wind'],
    ['Loo', 'Northern Plains (India)', 'Hot, dry summer wind'],
    ['Harmattan ("Doctor")', 'Sahara → West Africa', 'Dry, dusty NE wind'],
    ['Sirocco / Mistral', 'Sahara→Med / Alps→France', 'Warm, dusty / Cold, dry'],
  ]
)}

<h3 data-sec="Oceanography: Currents, Tides &amp; AMOC">6. Oceanography: Currents, Tides &amp; AMOC</h3>
${C('Average ocean salinity is <b>35‰</b> (parts per thousand). <b>Spring tides</b> occur at Full/New Moon (Sun, Moon, Earth aligned); <b>Neap tides</b> occur at quarter moons (90°). The <b>Atlantic Meridional Overturning Circulation (AMOC)</b> transports warm surface water north (Gulf Stream) and cold deep water south.')}
${VS(
  'Warm vs Cold Ocean Currents',
  [
    '<b>Warm:</b> Flow from equator → poles',
    'Gulf Stream, North Atlantic Drift (keeps W. Europe ice-free)',
    'Kuroshio (Japan), Agulhas, Brazilian, East Australian',
  ],
  [
    '<b>Cold:</b> Flow from poles → equator',
    'Labrador, Canary, Benguela (Namib desert), Falkland',
    'Humboldt/Peru (Atacama), California, Oyashio, West Australian',
  ]
)}
${key('Where warm &amp; cold currents meet, rich <b>fishing grounds</b> form (e.g. Grand Banks off Newfoundland: Gulf Stream + Labrador; Japan: Kuroshio + Oyashio).')}

<h3 data-sec="Continents, Straits, Canals, Deserts &amp; Grasslands">7. Continents, Straits, Canals, Deserts &amp; Grasslands</h3>
${T(
  ['Strait / Canal', 'Connects', 'Separates'],
  [
    ['Strait of Malacca', 'Andaman Sea ↔ South China Sea', 'Malay Peninsula & Sumatra (key Indian Ocean trade route)'],
    ['Strait of Hormuz', 'Persian Gulf ↔ Gulf of Oman', 'Iran & Oman/UAE'],
    ['Bab-el-Mandeb', 'Red Sea ↔ Gulf of Aden', 'Yemen & Djibouti/Eritrea'],
    ['Strait of Gibraltar', 'Atlantic Ocean ↔ Mediterranean Sea', 'Spain (Europe) & Morocco (Africa)'],
    ['Bering Strait', 'Arctic Ocean ↔ Pacific (Bering Sea)', 'Russia (Asia) & Alaska (N. America)'],
    ['Suez Canal / Panama Canal', 'Med ↔ Red Sea / Atlantic ↔ Pacific', 'Opened 1869 / Opened 1914'],
  ]
)}
${bento(
  span(6, T(
    ['Grassland', 'Region'],
    [
      ['Prairies', 'North America (USA/Canada)'],
      ['Pampas', 'South America (Argentina)'],
      ['Steppes', 'Eurasia (Russia/Ukraine)'],
      ['Veld / Downs', 'South Africa / Australia'],
      ['Savanna / Campos', 'Africa / Brazil (tropical)'],
    ]
  )),
  span(6, T(
    ['Desert / Sobriquet', 'Location / Country'],
    [
      ['Sahara / Atacama', 'N. Africa (largest hot) / Chile (driest)'],
      ['Gobi / Taklamakan', 'Mongolia-China (cold) / China'],
      ['Land of Thunder Dragon', 'Bhutan'],
      ['Land of Rising Sun', 'Japan'],
      ['Smallest Indian Ocean island', 'Maldives'],
    ]
  ))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Atmospheric Composition (SSC CGL 2025)', 'Which two gases dominate Earth’s surface atmosphere?', '<b>Nitrogen (~78%)</b> and <b>Oxygen (~21%)</b> together make up nearly 99% of dry air.')}
${ex('2. Geostationary Satellite (SSC CGL 2025)', 'What happens if a satellite orbits Earth with a 24-hour period above the equator?', 'It matches Earth’s rotation period, so it appears <b>stationary (fixed)</b> over the same spot on Earth — a geostationary satellite (~35,786 km altitude).')}
${ex('3. Desert Landform Trap (SSC CGL 2025)', 'Evaluate: (1) Mushroom rocks are formed by water erosion in glacial valleys. (2) Table rocks have a broad, flat top supported by a narrow base.', '<b>Only (2) is correct.</b> Mushroom rocks are formed by <b>wind (aeolian) abrasion</b> in arid deserts, not by water or glaciers.')}
${ex('4. Auroras &amp; Polar Atmosphere (SSC CGL 2025)', 'Which phenomenon is primarily responsible for auroras near Earth’s poles?', 'Charged particles from the <b>solar wind</b> interacting with Earth’s <b>magnetic field (magnetosphere)</b> and colliding with gases in the thermosphere.')}
${ex('5. Indian Ocean &amp; BRICS Facts (SSC CGL 2025)', 'Identify: (a) Smallest Indian Ocean island nation by area; (b) Country called "Land of the Thunder Dragon"; (c) BRICS country with the longest coastline.', '(a) <b>Maldives</b> (~298 km²). (b) <b>Bhutan</b>. (c) <b>Russia</b> (~37,653 km — followed by Canada globally, Russia among BRICS).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Must-Revise Before Exam', [
  'Discontinuities top-to-bottom: <b>Conrad → Moho → Repetti → Gutenberg → Lehmann</b>.',
  'Atmosphere gases: <b>N₂ 78%, O₂ 21%, Ar 0.93%, CO₂ 0.04%</b>; ozone lies in the <b>stratosphere</b>.',
  'Pressure belts: <b>Equatorial Low</b> (doldrums), <b>30° High</b> (horse latitudes), <b>60° Low</b>, <b>90° High</b>.',
  'Warm currents (Gulf Stream, Kuroshio, Agulhas) vs Cold currents (Labrador, Humboldt, Benguela, Canary).',
  'Straits: <b>Malacca</b> (Andaman–S. China), <b>Hormuz</b> (Persian Gulf), <b>Gibraltar</b> (Med–Atlantic), <b>Bering</b> (Asia–N. America).',
  'Grasslands: Prairies (N. America), Pampas (Argentina), Steppes (Eurasia), Veld (S. Africa), Downs (Australia).',
])}
{{CTA}}`
