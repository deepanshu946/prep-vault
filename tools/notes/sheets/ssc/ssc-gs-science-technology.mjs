import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL revision for ISRO missions & launch vehicles, DRDO missiles, nuclear reactors, biotech/vaccines, IT, and Nobel inventions & discoveries.',
  refs: ['ISRO & DRDO Official Briefs', 'NCERT Science & Tech', 'SSC CGL PYQs 2017–2026'],
  scope: 'Space programme (134 PYQs), information technology (36 PYQs), inventions & discoveries (23 PYQs), nuclear programme (2 PYQs), defence (1 PYQ).',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '196 MCQs total: Space Programme dominates (134), followed by IT (36), Inventions & Discoveries (23), Nuclear (2), Defence (1).'],
  ['High-Yield Focus', 'Chandrayaan-3 payloads, Aditya-L1 & L1 halo orbit, SSLV vs PSLV vs LVM3, NISAR, DRDO IGMDP missiles, 3-stage nuclear cycle, mRNA/viral-vector vaccines.'],
  ['Classic Traps', 'Confusing GSLV Mk-II vs LVM3 (Mk-III), mixing up Mars Orbiter Mission payloads (MCC vs TIS), and misreading SSLV solid-fuel stages.'],
])}

${MAP(
  'Science & Technology Concept Map',
  `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Science and Technology Concept Map">
    <defs>
      <marker id="st-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="255" y="10" width="170" height="32" rx="6" fill="#0f172a"/>
    <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Science &amp; Tech (196 PYQs)</text>
    <line x1="340" y1="42" x2="340" y2="62" stroke="#475569" stroke-width="1.5"/>
    <line x1="70" y1="62" x2="610" y2="62" stroke="#475569" stroke-width="1.5"/>
    <line x1="70" y1="62" x2="70" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#st-map-arr)"/>
    <line x1="205" y1="62" x2="205" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#st-map-arr)"/>
    <line x1="340" y1="62" x2="340" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#st-map-arr)"/>
    <line x1="475" y1="62" x2="475" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#st-map-arr)"/>
    <line x1="610" y1="62" x2="610" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#st-map-arr)"/>

    <rect x="10" y="84" width="120" height="54" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
    <text x="70" y="103" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">ISRO &amp; Space</text>
    <text x="70" y="119" text-anchor="middle" fill="#334155" font-size="9.5">134 PYQs · Orbits</text>
    <text x="70" y="131" text-anchor="middle" fill="#334155" font-size="9.5">PSLV · LVM3 · Aditya</text>

    <rect x="145" y="84" width="120" height="54" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
    <text x="205" y="103" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">DRDO &amp; Defence</text>
    <text x="205" y="119" text-anchor="middle" fill="#334155" font-size="9.5">IGMDP · Agni · Prithvi</text>
    <text x="205" y="131" text-anchor="middle" fill="#334155" font-size="9.5">BrahMos · S-400</text>

    <rect x="280" y="84" width="120" height="54" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <text x="340" y="103" text-anchor="middle" fill="#78350f" font-size="11" font-weight="700">Nuclear Programme</text>
    <text x="340" y="119" text-anchor="middle" fill="#334155" font-size="9.5">3-Stage Cycle</text>
    <text x="340" y="131" text-anchor="middle" fill="#334155" font-size="9.5">PHWR · PFBR · Thorium</text>

    <rect x="415" y="84" width="120" height="54" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
    <text x="475" y="103" text-anchor="middle" fill="#831843" font-size="11" font-weight="700">IT &amp; Biotech</text>
    <text x="475" y="119" text-anchor="middle" fill="#334155" font-size="9.5">36 PYQs · AI · 5G</text>
    <text x="475" y="131" text-anchor="middle" fill="#334155" font-size="9.5">Vaccines · CRISPR</text>

    <rect x="550" y="84" width="120" height="54" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.2"/>
    <text x="610" y="103" text-anchor="middle" fill="#4c1d95" font-size="11" font-weight="700">Inventions &amp; Nobel</text>
    <text x="610" y="119" text-anchor="middle" fill="#334155" font-size="9.5">23 PYQs · SI Units</text>
    <text x="610" y="131" text-anchor="middle" fill="#334155" font-size="9.5">Classic Discoveries</text>
  </svg>`,
  'Weightage mirrors SSC CGL 2017–2026: space missions & launch vehicles account for over two-thirds of all questions.'
)}

<h3 data-sec="ISRO Launch Vehicles & Orbits">1. ISRO Launch Vehicles &amp; Orbits</h3>
${C('ISRO operates four main operational launch vehicle families. Memorise the <b>stage propellant order</b> (Solid = S, Liquid = L, Cryogenic = C), <b>payload capacity</b>, and <b>target orbit</b>.')}

${T(
  ['Vehicle', 'Stages (bottom → top)', 'Payload (LEO / GTO)', 'Key Role & Distinct Feature'],
  [
    ['<b>SSLV</b>', '3 Solid (S1, S2, S3) + Liquid VTM', '500 kg / — (SSO)', 'On-demand, low-cost, quick turnaround (72 hrs) for mini/nano/micro satellites.'],
    ['<b>PSLV</b>', '4 Stages: S – L – S – L', '1,750 kg / 1,425 kg', 'Workhorse of ISRO; launched Chandrayaan-1, MOM, Aditya-L1, and 104 satellites (C-37).'],
    ['<b>GSLV Mk-II</b>', '3 Stages: S – L – C (indigenous)', '6,000 kg / 2,250 kg', 'Uses indigenous CE-7.5 cryogenic upper stage (LH2 + LOX).'],
    ['<b>LVM3 (GSLV Mk-III)</b>', '3 Stages: 2×S200 – L110 – C25', '10,000 kg / 4,000 kg', 'Heaviest launcher ("Bahubali"); launched Chandrayaan-2, Chandrayaan-3, Gaganyaan.'],
  ]
)}

${MAP(
  'Earth Orbits & Launch Vehicle Zones',
  `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Earth Orbits and Launch Vehicle Zones">
    <defs>
      <radialGradient id="st-orb-earth" cx="40%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#0369a1"/>
      </radialGradient>
    </defs>
    <!-- GEO -->
    <ellipse cx="170" cy="95" rx="150" ry="78" fill="none" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="6,4"/>
    <text x="170" y="13" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="700">GEO / GTO (~35,786 km) · GSLV / LVM3</text>
    <!-- MEO -->
    <ellipse cx="170" cy="95" rx="102" ry="54" fill="none" stroke="#0891b2" stroke-width="1.4" stroke-dasharray="4,3"/>
    <text x="170" y="37" text-anchor="middle" fill="#0e7490" font-size="9.5" font-weight="600">MEO (2,000–35,786 km) · Navigation</text>
    <!-- LEO -->
    <ellipse cx="170" cy="95" rx="58" ry="32" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <text x="170" y="140" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="600">LEO (160–2,000 km) · SSLV / PSLV</text>
    <!-- Earth -->
    <circle cx="170" cy="95" r="22" fill="url(#st-orb-earth)"/>
    <text x="170" y="99" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">Earth</text>

    <!-- Satellites -->
    <circle cx="228" cy="95" r="4" fill="#16a34a"/>
    <circle cx="272" cy="95" r="4" fill="#0891b2"/>
    <circle cx="320" cy="95" r="4" fill="#7c3aed"/>

    <!-- Sun-Earth L1 strip -->
    <rect x="360" y="25" width="305" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="512" y="47" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Sun-Earth L1 Point (Aditya-L1)</text>
    <circle cx="412" cy="100" r="22" fill="#f59e0b"/>
    <text x="412" y="104" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">Sun</text>
    <line x1="436" y1="100" x2="604" y2="100" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
    <!-- L1 -->
    <circle cx="536" cy="100" r="5" fill="#dc2626"/>
    <ellipse cx="536" cy="100" rx="9" ry="20" fill="none" stroke="#dc2626" stroke-width="1.2"/>
    <text x="536" y="72" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">L1</text>
    <text x="536" y="135" text-anchor="middle" fill="#475569" font-size="9">Halo Orbit</text>
    <!-- Earth small -->
    <circle cx="618" cy="100" r="13" fill="#0284c7"/>
    <text x="618" y="104" text-anchor="middle" fill="#ffffff" font-size="8" font-weight="700">Earth</text>
    <text x="512" y="154" text-anchor="middle" fill="#334155" font-size="9.5">1.5 million km from Earth · 24/7 uninterrupted solar view</text>
  </svg>`,
  'PSLV/SSLV serve LEO & Sun-Synchronous Orbits (SSO); GSLV/LVM3 place heavy payloads into GTO/GEO. Aditya-L1 sits in a halo orbit around L1.'
)}

${key('Cryogenic engine uses <b>Liquid Hydrogen (LH2)</b> as fuel at −253°C and <b>Liquid Oxygen (LOX)</b> as oxidiser at −183°C.')}
${trap('<b>SSLV</b> is NOT a miniature PSLV with liquid middle stages — it uses <b>three solid stages</b> plus a small liquid Velocity Trimming Module (VTM) to put satellites into precise orbit.')}

<h3 data-sec="Flagship Space Missions">2. Flagship Space Missions &amp; Timeline</h3>
${TIMELINE([
  ['1975', 'Aryabhata', 'India’s first satellite, launched on a Soviet Kosmos-3M rocket from Kapustin Yar.'],
  ['2008', 'Chandrayaan-1', 'PSLV-C11; discovered water molecules on Moon (Moon Impact Probe).'],
  ['2013', 'Mangalyaan (MOM)', 'PSLV-C25; India first nation to reach Mars orbit on maiden attempt. Key payload: Mars Colour Camera (MCC).'],
  ['2019', 'Chandrayaan-2', 'LVM3-M1; orbiter still active; Vikram lander hard-landed.'],
  ['2023', 'Chandrayaan-3', 'LVM3-M4; soft-landed near lunar south pole (Shiv Shakti Point) on 23 Aug 2023 (National Space Day).'],
  ['2023', 'Aditya-L1', 'PSLV-C57; launched 2 Sep 2023, reached L1 halo orbit on 6 Jan 2024 (~126 days) to study solar corona & CMEs.'],
  ['2025', 'NISAR & Observatories', 'NASA-ISRO Synthetic Aperture Radar (L + S dual-band) for Earth observation; NASA SPHEREx; MACE telescope at Hanle, Ladakh.'],
])}

${T(
  ['Mission', 'Key Hardware / Payloads', 'Distinct SSC Fact'],
  [
    ['<b>Chandrayaan-3</b>', 'Vikram (lander), Pragyan (rover), <b>LHDAC</b>', 'Lander Hazard Detection & Avoidance Camera (LHDAC) guided safe touchdown.'],
    ['<b>MOM (Mangalyaan)</b>', '<b>MCC</b>, TIS, LAP, MSM, MENCA', 'Mars Colour Camera (MCC) captured full-disk colour images of Mars.'],
    ['<b>Aditya-L1</b>', 'VELC, SUIT, SoLEXS, HEL1OS, ASPEX, PAPA, MAG', '7 payloads; placed at Sun-Earth L1 (1.5M km) for continuous solar monitoring.'],
    ['<b>NISAR</b>', 'Dual-frequency SAR (NASA L-band + ISRO S-band)', 'Maps Earth land deformation, ice sheets, biomass & natural hazards every 12 days.'],
    ['<b>MACE Telescope</b>', '21 m gamma-ray telescope', 'Inaugurated at Hanle, Ladakh (world’s highest imaging Cherenkov telescope).'],
  ]
)}

${bento(
  span(6, DEF('<b>Gaganyaan</b>', 'ISRO’s human spaceflight mission: 3-member crew to 400 km LEO for 3 days using human-rated <b>HLVM3</b>. Female humanoid robot: <b>Vyommitra</b>.')),
  span(6, DEF('<b>NavIC (IRNSS)</b>', 'India’s regional satellite navigation system with <b>7 satellites</b> covering India + 1,500 km beyond its border (accurate to &lt;20 m).'))
)}

<h3 data-sec="DRDO Missiles & Defence">3. DRDO Missiles &amp; Defence Systems</h3>
${C('Under the <b>Integrated Guided Missile Development Programme (IGMDP)</b> led by Dr. A.P.J. Abdul Kalam (1983–2008), India developed 5 core missiles — remembered by the mnemonic <b>PATNA</b>: Prithvi, Agni, Trishul, Nag, Akash.')}

${MAP(
  'DRDO Missile Range Spectrum (Ballistic vs Cruise)',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DRDO Missile Range Spectrum">
    <line x1="40" y1="95" x2="640" y2="95" stroke="#334155" stroke-width="2.5"/>
    <!-- Ticks -->
    <line x1="60" y1="88" x2="60" y2="102" stroke="#334155" stroke-width="2"/>
    <text x="60" y="118" text-anchor="middle" fill="#334155" font-size="9.5">4 km</text>
    <text x="60" y="132" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">Nag</text>
    <text x="60" y="144" text-anchor="middle" fill="#64748b" font-size="8.5">Anti-tank</text>

    <line x1="150" y1="88" x2="150" y2="102" stroke="#334155" stroke-width="2"/>
    <text x="150" y="118" text-anchor="middle" fill="#334155" font-size="9.5">25–30 km</text>
    <text x="150" y="132" text-anchor="middle" fill="#0891b2" font-size="9.5" font-weight="700">Akash</text>
    <text x="150" y="144" text-anchor="middle" fill="#64748b" font-size="8.5">SAM</text>

    <line x1="255" y1="88" x2="255" y2="102" stroke="#334155" stroke-width="2"/>
    <text x="255" y="118" text-anchor="middle" fill="#334155" font-size="9.5">150–350 km</text>
    <text x="255" y="132" text-anchor="middle" fill="#16a34a" font-size="9.5" font-weight="700">Prithvi</text>
    <text x="255" y="144" text-anchor="middle" fill="#64748b" font-size="8.5">SRBM</text>

    <line x1="365" y1="88" x2="365" y2="102" stroke="#334155" stroke-width="2"/>
    <text x="365" y="118" text-anchor="middle" fill="#334155" font-size="9.5">290–800 km</text>
    <text x="365" y="132" text-anchor="middle" fill="#7c3aed" font-size="9.5" font-weight="700">BrahMos</text>
    <text x="365" y="144" text-anchor="middle" fill="#64748b" font-size="8.5">Supersonic Cruise</text>

    <line x1="490" y1="88" x2="490" y2="102" stroke="#334155" stroke-width="2"/>
    <text x="490" y="118" text-anchor="middle" fill="#334155" font-size="9.5">700–3,500 km</text>
    <text x="490" y="132" text-anchor="middle" fill="#ea580c" font-size="9.5" font-weight="700">Agni I–IV</text>
    <text x="490" y="144" text-anchor="middle" fill="#64748b" font-size="8.5">MRBM / IRBM</text>

    <line x1="610" y1="88" x2="610" y2="102" stroke="#334155" stroke-width="2"/>
    <text x="610" y="118" text-anchor="middle" fill="#334155" font-size="9.5">5,000+ km</text>
    <text x="610" y="132" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="700">Agni-V</text>
    <text x="610" y="144" text-anchor="middle" fill="#64748b" font-size="8.5">ICBM (MIRV)</text>

    <!-- Ballistic arc -->
    <path d="M 255 82 Q 430 12 610 82" fill="none" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="5,3"/>
    <text x="432" y="28" text-anchor="middle" fill="#c2410c" font-size="10" font-weight="700">Ballistic Trajectory (high parabolic arc, gravity-driven)</text>
    <!-- Cruise flat -->
    <path d="M 260 66 L 365 66" fill="none" stroke="#7c3aed" stroke-width="2"/>
    <text x="312" y="59" text-anchor="middle" fill="#6d28d9" font-size="9.5" font-weight="700">Cruise (flat, low-altitude)</text>
  </svg>`,
  'BrahMos (India + Russia) travels at Mach 2.8–3.0; Agni-V (Mission Divyastra) features MIRV capability to strike multiple targets.'
)}

${VS(
  'Quick Defence Comparison',
  ['<b>BrahMos</b>: Supersonic cruise missile (Mach 2.8), joint venture of India (DRDO) + Russia (NPO Mashinostroyenia); named after Brahmaputra &amp; Moskva rivers.', '<b>Astra</b>: Indigenous Beyond-Visual-Range Air-to-Air Missile (BVRAAM), speed Mach 4.5.'],
  ['<b>S-400 Triumf</b>: Russian long-range mobile surface-to-air missile defence system (up to 400 km).', '<b>INS Vikrant (IAC-1)</b>: India’s first indigenously built aircraft carrier (Cochin Shipyard).']
)}

<h3 data-sec="India's Nuclear Programme">4. India’s Nuclear Programme</h3>
${C('Formulated by <b>Dr. Homi J. Bhabha</b>, India’s three-stage nuclear power programme leverages limited uranium reserves and vast coastal <b>monazite (Thorium-232)</b> reserves.')}

${MAP(
  'Three-Stage Nuclear Power Programme',
  `<svg viewBox="0 0 680 125" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-Stage Nuclear Power Programme">
    <defs>
      <marker id="st-nuc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
      </marker>
    </defs>
    <rect x="18" y="20" width="190" height="82" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <text x="113" y="42" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">Stage 1: PHWR</text>
    <text x="113" y="59" text-anchor="middle" fill="#334155" font-size="10">Fuel: Natural Uranium (U-235)</text>
    <text x="113" y="74" text-anchor="middle" fill="#334155" font-size="10">Moderator: Heavy Water (D2O)</text>
    <text x="113" y="90" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="600">By-product: Pu-239</text>

    <line x1="208" y1="61" x2="243" y2="61" stroke="#b45309" stroke-width="2" marker-end="url(#st-nuc-arr)"/>

    <rect x="245" y="20" width="190" height="82" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
    <text x="340" y="42" text-anchor="middle" fill="#9a3412" font-size="11.5" font-weight="700">Stage 2: PFBR (Kalpakkam)</text>
    <text x="340" y="59" text-anchor="middle" fill="#334155" font-size="10">Fuel: Pu-239 + U-238 (MOX)</text>
    <text x="340" y="74" text-anchor="middle" fill="#334155" font-size="10">Coolant: Liquid Sodium (no mod.)</text>
    <text x="340" y="90" text-anchor="middle" fill="#c2410c" font-size="9.5" font-weight="600">Breeds: U-233 from Th-232</text>

    <line x1="435" y1="61" x2="470" y2="61" stroke="#b45309" stroke-width="2" marker-end="url(#st-nuc-arr)"/>

    <rect x="472" y="20" width="190" height="82" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
    <text x="567" y="42" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Stage 3: AHWR</text>
    <text x="567" y="59" text-anchor="middle" fill="#334155" font-size="10">Fuel: Thorium-232 + U-233</text>
    <text x="567" y="74" text-anchor="middle" fill="#334155" font-size="10">Self-sustaining breeder cycle</text>
    <text x="567" y="90" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="600">Long-term energy security</text>
  </svg>`,
  'Major nuclear plants: Tarapur (MH, oldest), Kudankulam (TN, largest), Rawatbhata (RJ), Kaiga (KA), Narora (UP), Kakrapar (GJ), Kalpakkam (TN).'
)}

${key('<b>Apsara</b> (1956, Trombay) was India’s and Asia’s first research reactor. <b>Smiling Buddha</b> (Pokhran-I, 1974) and <b>Operation Shakti</b> (Pokhran-II, 1998) were India’s nuclear tests.')}

<h3 data-sec="IT, Biotech & Vaccines">5. Information Technology, Biotech &amp; Vaccines</h3>
${C('IT accounts for <b>36 PYQs</b> in SSC CGL: focus on supercomputers, networking protocols, memory hierarchy, 5G/AI basics, and vaccine platforms.')}

${MAP(
  'Biotech & Vaccine Platform Flow',
  `<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biotech and Vaccine Platform Flow">
    <rect x="15" y="16" width="150" height="80" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
    <text x="90" y="38" text-anchor="middle" fill="#9d174d" font-size="11" font-weight="700">Inactivated Virus</text>
    <text x="90" y="56" text-anchor="middle" fill="#334155" font-size="9.5">Killed pathogen</text>
    <text x="90" y="72" text-anchor="middle" fill="#334155" font-size="9.5">e.g. Covaxin</text>
    <text x="90" y="86" text-anchor="middle" fill="#831843" font-size="8.8">(Bharat Biotech)</text>

    <rect x="182" y="16" width="150" height="80" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
    <text x="257" y="38" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">Viral Vector</text>
    <text x="257" y="56" text-anchor="middle" fill="#334155" font-size="9.5">Harmless adenovirus</text>
    <text x="257" y="72" text-anchor="middle" fill="#334155" font-size="9.5">e.g. Covishield, Sputnik V</text>
    <text x="257" y="86" text-anchor="middle" fill="#1e3a8a" font-size="8.8">(SII / Oxford-AZ)</text>

    <rect x="349" y="16" width="150" height="80" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
    <text x="424" y="38" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">mRNA Platform</text>
    <text x="424" y="56" text-anchor="middle" fill="#334155" font-size="9.5">Encodes spike protein</text>
    <text x="424" y="72" text-anchor="middle" fill="#334155" font-size="9.5">e.g. Pfizer, Moderna</text>
    <text x="424" y="86" text-anchor="middle" fill="#14532d" font-size="8.8">GEMCOVAC (India)</text>

    <rect x="516" y="16" width="150" height="80" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
    <text x="591" y="38" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="700">DNA / Subunit</text>
    <text x="591" y="56" text-anchor="middle" fill="#334155" font-size="9.5">Plasmid DNA / protein</text>
    <text x="591" y="72" text-anchor="middle" fill="#334155" font-size="9.5">e.g. ZyCoV-D (DNA)</text>
    <text x="591" y="86" text-anchor="middle" fill="#4c1d95" font-size="8.8">Corbevax (subunit)</text>
  </svg>`,
  'Gene-editing tool: CRISPR-Cas9 acts as "molecular scissors" (2020 Chemistry Nobel: Charpentier & Doudna).'
)}

${T(
  ['IT Topic', 'Must-Know Fact for SSC CGL'],
  [
    ['<b>Supercomputers</b>', '<b>PARAM 8000</b> (1991, India’s first); <b>AIRAWAT</b> (AI supercomputer, C-DAC Pune); <b>Pratyush &amp; Mihir</b> (weather forecasting).'],
    ['<b>Memory Hierarchy</b>', 'Fastest → slowest: Registers → Cache → RAM (volatile) → SSD / HDD (non-volatile).'],
    ['<b>Key Protocols</b>', 'HTTP/HTTPS (web), SMTP (send mail), POP3/IMAP (receive mail), FTP (files), DNS (domain → IP).'],
    ['<b>Generations / Tech</b>', '5G uses mmWave &amp; low latency (&lt;1 ms); <b>Li-Fi</b> uses visible light; <b>Blockchain</b> is a decentralised immutable ledger.'],
  ]
)}

<h3 data-sec="Inventions, Discoveries & SI Units">6. Inventions, Discoveries &amp; Nobel Milestones</h3>
${MATRIX(
  'High-Yield Inventions &amp; Scientists',
  [
    ['<b>Penicillin</b>', 'Alexander Fleming (1928)', 'First true antibiotic; 1945 Nobel'],
    ['<b>Smallpox Vaccine</b>', 'Edward Jenner (1796)', 'First vaccine in medical history'],
    ['<b>Raman Effect</b>', 'C.V. Raman (1928)', '1930 Physics Nobel; 28 Feb = National Science Day'],
    ['<b>Electron / Proton / Neutron</b>', 'J.J. Thomson / Rutherford / Chadwick', 'Recall: e⁻ → Thomson, n⁰ → Chadwick'],
    ['<b>Radioactivity / Polonium</b>', 'Henri Becquerel / Marie Curie', 'Curie won Nobel in both Physics &amp; Chemistry'],
    ['<b>DNA Double Helix</b>', 'Watson &amp; Crick (1953)', 'X-ray diffraction clue by Rosalind Franklin'],
    ['<b>WWW / Email</b>', 'Tim Berners-Lee / Ray Tomlinson', 'HTML + HTTP + URL = World Wide Web'],
    ['<b>Telephone / Light Bulb</b>', 'Alexander Graham Bell / Thomas Edison', 'Classic SSC CGL 1-liners'],
  ]
)}

${bento(
  span(6, F('SI Base &amp; Derived Units', '$\text{Force} = \text{N}, \; \text{Energy} = \text{J}, \; \text{Power} = \text{W}$', 'Pressure = Pa · Frequency = Hz')),
  span(6, F('Electrical &amp; Radiation Units', '$\text{Charge} = \text{C}, \; \text{Resistance} = \Omega, \; \text{Mag. Flux} = \text{Wb}$', 'Radioactivity = Becquerel (Bq)'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Chandrayaan-3 Touchdown Technology (SSC CGL 2025)',
  'The Chandrayaan-3 lander, Vikram, used which advanced technology for hazard detection and avoidance during landing?',
  '<b>Lander Hazard Detection and Avoidance Camera (LHDAC)</b> — developed by SAC/ISRO, it detected boulders and craters during the final descent near the lunar south pole (Shiv Shakti Point).'
)}
${ex(
  '2. Mars Orbiter Mission Payload (SSC CGL 2025)',
  'Which payload on the Mars Orbiter Mission (MOM / Mangalyaan) captured full-disk colour images of Mars?',
  '<b>Mars Colour Camera (MCC)</b>. It operated in the visible spectrum to map Martian surface features and capture full-disk shots of Mars and its moons Phobos and Deimos.'
)}
${ex(
  '3. Aditya-L1 Transit Duration (SSC CGL 2025)',
  'Aditya-L1 took approximately how many days to reach the Sun-Earth L1 point?',
  '<b>~126 days</b> (launched 2 September 2023 on PSLV-C57; inserted into the L1 halo orbit on 6 January 2024, about 1.5 million km from Earth).'
)}
${ex(
  '4. SSLV vs PSLV &amp; GSLV (SSC CGL 2025)',
  'What makes the SSLV (Small Satellite Launch Vehicle) distinct from PSLV and GSLV?',
  '<b>Three solid-fuel stages + a liquid Velocity Trimming Module (VTM)</b>, enabling low-cost, on-demand launches with a rapid turnaround (~72 hours) for satellites up to 500 kg into LEO.'
)}
${ex(
  '5. NISAR &amp; MACE Telescope (SSC CGL 2026)',
  'Which statement correctly describes (1) NASA’s SPHEREx, (2) MACE telescope, and (3) NISAR?',
  '<b>All three are distinct landmarks:</b> SPHEREx maps the universe’s cosmic glow (infrared); <b>MACE</b> is a 21 m gamma-ray Cherenkov telescope at <b>Hanle, Ladakh</b>; and <b>NISAR</b> is a joint NASA–ISRO dual-band (L + S) Synthetic Aperture Radar Earth-observation mission.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Rapid Pre-Exam Recall', [
  '<b>PSLV</b> = S–L–S–L; <b>SSLV</b> = S–S–S + VTM; <b>LVM3</b> = 2×S200 + L110 + C25 (heaviest).',
  '<b>National Space Day</b> = 23 August (Chandrayaan-3 soft landing, 2023); <b>National Science Day</b> = 28 February (Raman Effect).',
  '<b>PATNA</b> (IGMDP missiles): Prithvi (SRBM), Agni (MRBM/ICBM), Trishul (SAM), Nag (anti-tank), Akash (SAM).',
  '<b>3-Stage Nuclear Cycle:</b> Stage 1 PHWR (Natural U + D2O) → Stage 2 PFBR (Pu-239 + liquid Na) → Stage 3 AHWR (Thorium-232 / U-233).',
  '<b>Vaccine platforms:</b> Covaxin = inactivated, Covishield = viral vector, Pfizer/Moderna = mRNA, ZyCoV-D = DNA.',
  '<b>Firsts:</b> Aryabhata (1975 satellite), Apsara (1956 reactor), PARAM 8000 (1991 supercomputer), INS Vikrant (indigenous carrier).',
])}
{{CTA}}`
