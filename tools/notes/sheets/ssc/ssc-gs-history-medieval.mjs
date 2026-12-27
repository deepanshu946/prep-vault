import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield Medieval India revision covering Delhi Sultanate, Mughal Empire, Vijayanagara & Bahmani, Bhakti–Sufi movements, Marathas, decisive battles, and monuments.',
  refs: ['NCERT Class VII (Our Pasts II)', 'R.S. Sharma / Satish Chandra', 'SSC CGL PYQs 2017–2026'],
  scope: 'Delhi Sultanate (215 PYQs), Mughal Empire (12), Vijayanagara & Bahmani (12), Bhakti & Sufi (10), Marathas (6)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '255 total (2017–2026); Delhi Sultanate tag dominates (215 PYQs, often bundles Mughal & Medieval terms too).'],
  ['Focus', 'Dynasty order, administrative terms (Iqta, Khums, Zawabit, Mansabdari), decisive battles, monuments & foreign travelers.'],
  ['Traps', 'Confusing First vs Second Battle of Tarain/Panipat, mixing Alauddin Khilji with Muhammad bin Tughlaq reforms, and Mughal architectural origins.'],
])}
${MAP(
  'Medieval India Concept Map (1206–1761 CE)',
  `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
    <defs>
      <marker id="hm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="245" y="10" width="190" height="34" rx="7" fill="#1e293b"/>
    <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Medieval India (1206–1761)</text>
    <line x1="280" y1="44" x2="80" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#hm-arr)"/>
    <line x1="310" y1="44" x2="210" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#hm-arr)"/>
    <line x1="340" y1="44" x2="340" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#hm-arr)"/>
    <line x1="370" y1="44" x2="470" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#hm-arr)"/>
    <line x1="400" y1="44" x2="600" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#hm-arr)"/>
    <rect x="15" y="80" width="130" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
    <text x="80" y="99" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">Delhi Sultanate</text>
    <text x="80" y="114" text-anchor="middle" fill="#334155" font-size="9.5">1206–1526 CE</text>
    <text x="80" y="128" text-anchor="middle" fill="#475569" font-size="9">5 Dynasties</text>
    <rect x="155" y="80" width="110" height="58" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <text x="210" y="99" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">Vijayanagara</text>
    <text x="210" y="114" text-anchor="middle" fill="#334155" font-size="9.5">1336–1646 CE</text>
    <text x="210" y="128" text-anchor="middle" fill="#475569" font-size="9">Bahmani (1347)</text>
    <rect x="275" y="80" width="130" height="58" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
    <text x="340" y="99" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">Mughal Empire</text>
    <text x="340" y="114" text-anchor="middle" fill="#334155" font-size="9.5">1526–1707 CE</text>
    <text x="340" y="128" text-anchor="middle" fill="#475569" font-size="9">Babur to Aurangzeb</text>
    <rect x="415" y="80" width="110" height="58" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
    <text x="470" y="99" text-anchor="middle" fill="#9d174d" font-size="11" font-weight="700">Bhakti &amp; Sufi</text>
    <text x="470" y="114" text-anchor="middle" fill="#334155" font-size="9.5">12th–17th C</text>
    <text x="470" y="128" text-anchor="middle" fill="#475569" font-size="9">Nirguna / Saguna</text>
    <rect x="535" y="80" width="130" height="58" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
    <text x="600" y="99" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="700">Maratha Power</text>
    <text x="600" y="114" text-anchor="middle" fill="#334155" font-size="9.5">1674–1761 CE</text>
    <text x="600" y="128" text-anchor="middle" fill="#475569" font-size="9">Shivaji &amp; Peshwas</text>
  </svg>`,
  'Five core pillars of SSC Medieval History with exact chronological spans.'
)}

<h3 data-sec="Master Timeline">1. Master Medieval Timeline</h3>
${TIMELINE([
  ['1191–92', 'Battles of Tarain', 'Prithviraj Chauhan won 1st (1191); Muhammad Ghori won 2nd (1192).'],
  ['1206', 'Delhi Sultanate Begins', 'Qutb-ud-din Aibak founds Slave (Mamluk) Dynasty.'],
  ['1336', 'Vijayanagara Founded', 'Harihara I & Bukka I establish Sangama Dynasty on Tungabhadra.'],
  ['1347', 'Bahmani Sultanate', 'Ala-ud-din Bahman Shah (Hasan Gangu) breaks from Delhi.'],
  ['1526', '1st Battle of Panipat', 'Babur defeats Ibrahim Lodi using artillery & Tulughma tactic.'],
  ['1556', '2nd Battle of Panipat', 'Akbar (Bairam Khan) defeats Hemu.'],
  ['1565', 'Battle of Talikota', 'Deccan Sultanates crush Vijayanagara (Rama Raya killed).'],
  ['1674', 'Shivaji Coronation', 'Chhatrapati crowned at Raigad Fort.'],
  ['1707', 'Aurangzeb Dies', 'Decline of Mughals; rise of Peshwas in Maratha state.'],
  ['1761', '3rd Battle of Panipat', 'Ahmad Shah Abdali defeats Marathas.'],
])}

<h3 data-sec="Delhi Sultanate Dynasties">2. Delhi Sultanate (1206–1526 CE)</h3>
${C('Memory mnemonic for the 5 dynasties in order: <b>G K T S L</b> — <b>G</b>hulam (Slave), <b>K</b>hilji, <b>T</b>ughlaq, <b>S</b>ayyid, <b>L</b>odi. Longest reign: <b>Tughlaq</b> (94 yrs). Shortest reign: <b>Khilji</b> (30 yrs).')}
${MAP(
  'Delhi Sultanate Dynasty Timeline (320 Years)',
  `<svg viewBox="0 0 680 108" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
    <rect x="20" y="34" width="178" height="36" rx="5" fill="#1d4ed8"/>
    <text x="109" y="51" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Slave (Mamluk)</text>
    <text x="109" y="64" text-anchor="middle" fill="#dbeafe" font-size="9">1206–1290 (84 yrs)</text>
    <rect x="202" y="34" width="84" height="36" rx="5" fill="#0f766e"/>
    <text x="244" y="51" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Khilji</text>
    <text x="244" y="64" text-anchor="middle" fill="#ccfbf1" font-size="9">1290–1320 (30y)</text>
    <rect x="290" y="34" width="194" height="36" rx="5" fill="#b45309"/>
    <text x="387" y="51" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Tughlaq (Longest)</text>
    <text x="387" y="64" text-anchor="middle" fill="#fef3c7" font-size="9">1320–1414 (94 yrs)</text>
    <rect x="488" y="34" width="76" height="36" rx="5" fill="#7c3aed"/>
    <text x="526" y="51" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Sayyid</text>
    <text x="526" y="64" text-anchor="middle" fill="#ede9fe" font-size="9">1414–51 (37y)</text>
    <rect x="568" y="34" width="92" height="36" rx="5" fill="#be123c"/>
    <text x="614" y="51" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Lodi</text>
    <text x="614" y="64" text-anchor="middle" fill="#ffe4e6" font-size="9">1451–1526 (75y)</text>
    <line x1="20" y1="86" x2="660" y2="86" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="20" y="99" fill="#475569" font-size="9">1206</text>
    <text x="198" y="99" text-anchor="middle" fill="#475569" font-size="9">1290</text>
    <text x="288" y="99" text-anchor="middle" fill="#475569" font-size="9">1320</text>
    <text x="486" y="99" text-anchor="middle" fill="#475569" font-size="9">1414</text>
    <text x="566" y="99" text-anchor="middle" fill="#475569" font-size="9">1451</text>
    <text x="660" y="99" text-anchor="end" fill="#475569" font-size="9">1526</text>
    <text x="340" y="20" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Proportional Span of the 5 Delhi Sultanate Dynasties</text>
  </svg>`,
  'Khilji is shortest (30 yrs); Tughlaq is longest (94 yrs). Lodi was the only Afghan dynasty.'
)}
${T(
  ['Dynasty & Span', 'Founder', 'Key Rulers & High-Yield PYQ Facts'],
  [
    ['<b>Slave (Mamluk)</b><br>1206–1290', 'Qutb-ud-din Aibak', '<b>Aibak:</b> Lakh Baksh, started Qutub Minar, died playing Chaugan. <b>Iltutmish:</b> Real founder, Iqta system, Chahalgani (40 nobles), Tanka (silver) & Jital (copper). <b>Razia Sultan:</b> Only female Sultan. <b>Balban:</b> Blood & Iron, Sijda & Paibos, Nauroz, ended Chahalgani.'],
    ['<b>Khilji</b><br>1290–1320', 'Jalal-ud-din Khilji', '<b>Alauddin Khilji:</b> Market control (<i>Zawabit</i> / <i>Shahna-i-Mandi</i>) to maintain a huge standing army at low pay; <i>Dagh</i> (branding horses) & <i>Chehra</i> (roll call); Alai Darwaza; Siri Fort; Malik Kafur Deccan raids.'],
    ['<b>Tughlaq</b><br>1320–1414', 'Ghiyas-ud-din Tughlaq', '<b>Muhammad bin Tughlaq:</b> Capital Delhi → Daulatabad, token bronze currency, Khurasan expedition, Doab tax, <i>Diwan-i-Kohi</i> (agri dept), Ibn Battuta visited. <b>Firoz Shah Tughlaq:</b> Canals, <i>Diwan-i-Khairat</i>, <i>Diwan-i-Bandagan</i>, Jizya on Brahmins, repaired Qutub Minar.'],
    ['<b>Sayyid</b><br>1414–1451', 'Khizr Khan', 'Ruled as deputy of Timur; shortest political impact. Last ruler: Alam Shah.'],
    ['<b>Lodi</b><br>1451–1526', 'Bahlul Lodi', 'First <b>Afghan</b> dynasty. <b>Sikandar Lodi:</b> Founded Agra (1504), introduced <i>Gaz-i-Sikandari</i>. <b>Ibrahim Lodi:</b> Defeated by Babur at Panipat (1526).'],
  ]
)}

<h3 data-sec="Sultanate Taxation & Terms">3. Sultanate Administration &amp; Taxation</h3>
${bento(
  span(6, T(
    ['Tax Term', 'Meaning (High-Yield PYQ)'],
    [
      ['<b>Khums</b>', '1/5th (20%) share of war booty / mines paid to state.'],
      ['<b>Kharaj</b>', 'Land tax (generally 1/3rd to 1/2 of produce).'],
      ['<b>Zakat</b>', '2.5% religious tax paid by wealthy Muslims.'],
      ['<b>Jizya</b>', 'Poll tax levied on non-Muslims (protected <i>Zimmis</i>).'],
    ]
  )),
  span(6, T(
    ['Department', 'Function & Sultan'],
    [
      ['<b>Diwan-i-Arz</b>', 'Military department (Balban).'],
      ['<b>Diwan-i-Riyasat</b>', 'Market control & trade (Alauddin Khilji).'],
      ['<b>Diwan-i-Kohi</b>', 'Agriculture department (M. bin Tughlaq).'],
      ['<b>Diwan-i-Bandagan</b>', 'Department of slaves (Firoz Shah Tughlaq).'],
    ]
  ))
)}
${key('<b>Alauddin Khilji’s Market Control (Zawabit):</b> Fixed low prices of grain, cloth, and horses strictly to keep soldiers’ salaries affordable while maintaining a massive permanent army against Mongol invasions.')}
${trap('<b>Iqta vs Mansab:</b> <i>Iqta</i> (Iltutmish, Sultanate) was a territorial revenue assignment for military service. <i>Mansab</i> (Akbar, Mughal) was a numerical rank (<i>Zat</i> = personal rank/pay, <i>Sawar</i> = cavalry count).')}

<h3 data-sec="Mughal Empire">4. The Mughal Empire (1526–1707 CE)</h3>
${C('Mnemonic: <b>B H A J S A</b> — <b>B</b>abur, <b>H</b>umayun, <b>A</b>kbar, <b>J</b>ahangir, <b>S</b>hah Jahan, <b>A</b>urangzeb. Interregnum: <b>Sher Shah Suri</b> (1540–45) introduced the silver <i>Rupiya</i>, Grand Trunk Road, and Patta–Qabuliyat system.')}
${MAP(
  'Mughal Succession & Key Architectural Legacy',
  `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
    <defs>
      <marker id="mg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#166534"/>
      </marker>
    </defs>
    <rect x="10" y="24" width="94" height="62" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
    <text x="57" y="42" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Babur</text>
    <text x="57" y="56" text-anchor="middle" fill="#334155" font-size="9">1526–1530</text>
    <text x="57" y="72" text-anchor="middle" fill="#475569" font-size="8.5">Panipat, Khanwa</text>
    <line x1="104" y1="55" x2="122" y2="55" stroke="#166534" stroke-width="1.4" marker-end="url(#mg-arr)"/>
    <rect x="125" y="24" width="94" height="62" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
    <text x="172" y="42" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Humayun</text>
    <text x="172" y="56" text-anchor="middle" fill="#334155" font-size="9">1530–40, 55–56</text>
    <text x="172" y="72" text-anchor="middle" fill="#475569" font-size="8.5">Humayun's Tomb</text>
    <line x1="219" y1="55" x2="237" y2="55" stroke="#166534" stroke-width="1.4" marker-end="url(#mg-arr)"/>
    <rect x="240" y="24" width="94" height="62" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
    <text x="287" y="42" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Akbar</text>
    <text x="287" y="56" text-anchor="middle" fill="#334155" font-size="9">1556–1605</text>
    <text x="287" y="72" text-anchor="middle" fill="#475569" font-size="8.5">Fatehpur Sikri</text>
    <line x1="334" y1="55" x2="352" y2="55" stroke="#166534" stroke-width="1.4" marker-end="url(#mg-arr)"/>
    <rect x="355" y="24" width="94" height="62" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
    <text x="402" y="42" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Jahangir</text>
    <text x="402" y="56" text-anchor="middle" fill="#334155" font-size="9">1605–1627</text>
    <text x="402" y="72" text-anchor="middle" fill="#475569" font-size="8.5">Painting Golden Age</text>
    <line x1="449" y1="55" x2="467" y2="55" stroke="#166534" stroke-width="1.4" marker-end="url(#mg-arr)"/>
    <rect x="470" y="24" width="94" height="62" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
    <text x="517" y="42" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Shah Jahan</text>
    <text x="517" y="56" text-anchor="middle" fill="#334155" font-size="9">1628–1658</text>
    <text x="517" y="72" text-anchor="middle" fill="#475569" font-size="8.5">Taj &amp; Red Fort</text>
    <line x1="564" y1="55" x2="582" y2="55" stroke="#166534" stroke-width="1.4" marker-end="url(#mg-arr)"/>
    <rect x="585" y="24" width="85" height="62" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
    <text x="627" y="42" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Aurangzeb</text>
    <text x="627" y="56" text-anchor="middle" fill="#334155" font-size="9">1658–1707</text>
    <text x="627" y="72" text-anchor="middle" fill="#475569" font-size="8.5">Bibi ka Maqbara</text>
  </svg>`,
  'Note: Red Fort (Delhi), Jama Masjid (Delhi), and Taj Mahal (inspired by Humayun’s Tomb) were all built by Shah Jahan.'
)}
${T(
  ['Emperor', 'Key Battles / Events', 'Administration, Culture & Architecture'],
  [
    ['<b>Babur</b>', 'Panipat (1526), Khanwa (1527 vs Rana Sanga), Chanderi (1528), Ghaghra (1529)', 'Wrote <i>Baburnama</i> (Tuzuk-i-Baburi) in Chagatai Turkic.'],
    ['<b>Humayun</b>', 'Lost Chausa (1539) & Kannauj (1540) to Sher Shah; returned 1555.', 'Tomb in Delhi (built by Haji Begum) — <b>inspiration for Taj Mahal</b>.'],
    ['<b>Akbar</b>', '2nd Panipat (1556 vs Hemu), Haldighati (1576 vs Maharana Pratap).', 'Abolished Jizya (1564); Mansabdari; <i>Zabt</i> / Dahsala (Todar Mal); Din-i-Ilahi; Sulh-i-Kul; Fatehpur Sikri & Buland Darwaza.'],
    ['<b>Jahangir</b>', 'Sir Thomas Roe & William Hawkins visited court.', 'Chain of Justice; Golden age of Mughal painting (Ustad Mansur); Itmad-ud-Daulah tomb (first Pietra Dura).'],
    ['<b>Shah Jahan</b>', 'War of succession (1657–58).', 'Golden age of Mughal architecture: <b>Taj Mahal</b>, <b>Red Fort (Delhi)</b>, Jama Masjid, Peacock Throne.'],
    ['<b>Aurangzeb</b>', 'Executed Guru Tegh Bahadur (1675); long Deccan campaign.', 'Reimposed Jizya (1679); banned court music; <i>Alamgir</i>; Bibi ka Maqbara (Aurangabad).'],
  ]
)}

<h3 data-sec="Vijayanagara & Bahmani">5. Vijayanagara &amp; Bahmani Kingdoms</h3>
${bento(
  span(6, T(
    ['Vijayanagara Dynasty', 'Founder / Key Ruler'],
    [
      ['<b>Sangama</b> (1336–1485)', 'Harihara I & Bukka I'],
      ['<b>Saluva</b> (1485–1505)', 'Saluva Narasimha'],
      ['<b>Tuluva</b> (1505–1570)', '<b>Krishnadevaraya</b> (1509–29)'],
      ['<b>Aravidu</b> (1570–1646)', 'Tirumala Deva Raya'],
    ]
  )),
  span(6, T(
    ['Foreign Traveler', 'Visited Court Of'],
    [
      ['<b>Ibn Battuta</b> (Morocco)', 'Muhammad bin Tughlaq'],
      ['<b>Nicolo Conti</b> (Italy)', 'Deva Raya I (Vijayanagara)'],
      ['<b>Abdur Razzaq</b> (Persia)', 'Deva Raya II (Vijayanagara)'],
      ['<b>Domingo Paes</b> (Portugal)', 'Krishnadevaraya (Vijayanagara)'],
    ]
  ))
)}
${key('<b>Krishnadevaraya (Tuluva):</b> Wrote <i>Amuktamalyada</i> (Telugu) & <i>Jambavati Kalyanam</i> (Sanskrit). Court had 8 Telugu poets (<b>Ashtadiggajas</b>), including Tenali Ramakrishna. <b>Battle of Talikota (1565)</b> led to the fall of Hampi.')}
${C('<b>Bahmani Sultanate (1347):</b> Founded by Hasan Gangu (Ala-ud-din Bahman Shah). Later split into 5 Deccan Sultanates — <b>Bijapur</b> (Gol Gumbaz), <b>Golconda</b> (Charminar, Qutb Shahi), <b>Ahmadnagar</b>, <b>Berar</b>, and <b>Bidar</b>.')}

<h3 data-sec="Bhakti & Sufi Movements">6. Bhakti &amp; Sufi Movements</h3>
${MAP(
  'Two Streams of the Bhakti Movement',
  `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
    <rect x="240" y="8" width="200" height="30" rx="6" fill="#831843"/>
    <text x="340" y="27" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">Bhakti Movement (Devotion)</text>
    <line x1="290" y1="38" x2="175" y2="60" stroke="#9d174d" stroke-width="1.5"/>
    <line x1="390" y1="38" x2="505" y2="60" stroke="#9d174d" stroke-width="1.5"/>
    <rect x="30" y="60" width="290" height="50" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
    <text x="175" y="79" text-anchor="middle" fill="#9d174d" font-size="11" font-weight="700">Nirguna (Formless God)</text>
    <text x="175" y="96" text-anchor="middle" fill="#334155" font-size="9.5">Kabir, Guru Nanak, Ravidas, Dadu Dayal</text>
    <rect x="360" y="60" width="290" height="50" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/>
    <text x="505" y="79" text-anchor="middle" fill="#9f1239" font-size="11" font-weight="700">Saguna (God with Form)</text>
    <text x="505" y="96" text-anchor="middle" fill="#334155" font-size="9.5">Tulsidas, Surdas, Mirabai, Chaitanya, Ramanuja</text>
  </svg>`,
  'Early South Indian Bhakti: Alvars (Vishnu devotees, 12) and Nayanars (Shiva devotees, 63).'
)}
${VS(
  'Chishti Sufi Order',
  'Suhrawardi Sufi Order',
  [
    ['<b>Founder in India:</b> Khwaja Moinuddin Chishti (Ajmer).', '<b>Founder in India:</b> Bahauddin Zakariya (Multan).'],
    ['<b>Key Saints:</b> Nizamuddin Auliya (Delhi), Baba Farid, Amir Khusrau.', '<b>Key Trait:</b> Accepted royal patronage &amp; wealth.'],
    ['<b>Key Trait:</b> Avoided state patronage; emphasized Sama (music) &amp; Langar.', '<b>Relation to State:</b> Closely allied with Delhi Sultans.'],
  ]
)}

<h3 data-sec="Maratha Empire">7. Maratha Empire &amp; Peshwas</h3>
${MAP(
  'Maratha Power Shift After Shivaji (1680–1761)',
  `<svg viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
    <defs>
      <marker id="mr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#9a3412"/>
      </marker>
    </defs>
    <rect x="20" y="20" width="145" height="54" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
    <text x="92" y="40" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="700">Chhatrapati Shivaji</text>
    <text x="92" y="56" text-anchor="middle" fill="#334155" font-size="9">Ashtapradhan Council</text>
    <line x1="165" y1="47" x2="188" y2="47" stroke="#9a3412" stroke-width="1.5" marker-end="url(#mr-arr)"/>
    <rect x="192" y="20" width="145" height="54" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
    <text x="264" y="40" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="700">Peshwa Dominance</text>
    <text x="264" y="56" text-anchor="middle" fill="#334155" font-size="9">Balaji Vishwanath (1713)</text>
    <line x1="337" y1="47" x2="360" y2="47" stroke="#9a3412" stroke-width="1.5" marker-end="url(#mr-arr)"/>
    <rect x="364" y="20" width="145" height="54" rx="6" fill="#fed7aa" stroke="#c2410c" stroke-width="1.4"/>
    <text x="436" y="40" text-anchor="middle" fill="#7c2d12" font-size="11" font-weight="700">Baji Rao I (1720–40)</text>
    <text x="436" y="56" text-anchor="middle" fill="#334155" font-size="9">Warrior Peshwa</text>
    <line x1="509" y1="47" x2="532" y2="47" stroke="#9a3412" stroke-width="1.5" marker-end="url(#mr-arr)"/>
    <rect x="536" y="20" width="124" height="54" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.4"/>
    <text x="598" y="40" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">3rd Panipat (1761)</text>
    <text x="598" y="56" text-anchor="middle" fill="#334155" font-size="9">Defeat by Abdali</text>
  </svg>`,
  'After Shivaji’s death (1680), effective political power shifted to the hereditary Peshwas (Prime Ministers) based in Poona.'
)}
${T(
  ['Term / Figure', 'High-Yield Fact'],
  [
    ['<b>Ashtapradhan</b>', 'Shivaji’s 8-minister council; <i>Peshwa</i> (PM), <i>Amatya</i> (Finance), <i>Sumant</i> (Foreign).'],
    ['<b>Chauth &amp; Sardeshmukhi</b>', '<b>Chauth</b> = 1/4 (25%) tax on non-Maratha territories; <b>Sardeshmukhi</b> = additional 1/10 (10%) levy.'],
    ['<b>Kunbis</b>', 'Peasant-pastoralist communities of Maharashtra who formed the backbone of Shivaji’s army.'],
    ['<b>Baji Rao I</b>', 'Popularly known as the <b>“Warrior Peshwa”</b>; never lost a single battle (41 fought).'],
    ['<b>Old Goa Churches</b>', 'Built predominantly in the <b>Baroque</b> (Portuguese colonial) architectural style (e.g. Basilica of Bom Jesus).'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Market Control (SSC CGL 2026)', 'Which was a primary objective of Alauddin Khilji’s <i>Market Control (Zawabit)</i> regulations?', 'To <b>maintain a large standing army at fixed low salaries</b> by keeping prices of essential goods strictly controlled via <i>Shahna-i-Mandi</i>.')}
${ex('2. Medieval Islamic Taxation (SSC CGL 2025)', 'In medieval Islamic taxation, what did <b>Khums</b> refer to?', '<b>One-fifth (20%) of war booty</b> (or mine/treasure produce) claimed by the state.')}
${ex('3. Maratha Society (SSC CGL 2025)', 'What does the term <b>Kunbis</b> refer to in Maratha society?', '<b>Peasant-pastoralist communities</b> of Maharashtra who provided the main military manpower for Shivaji.')}
${ex('4. Mughal Architecture (SSC CGL 2025)', 'The <b>Taj Mahal</b> was built by Shah Jahan and inspired by which famous monument?', '<b>Humayun’s Tomb</b> (Delhi), which introduced the double-dome Charbagh garden-tomb layout to Mughal India.')}
${ex('5. First Battle of Panipat (SSC CGL 2025)', 'In which year did Babur defeat Ibrahim Lodi in the First Battle of Panipat?', '<b>1526 CE</b> — marking the end of the Delhi Sultanate and the founding of the Mughal Empire.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  '<b>GKTSL:</b> Slave (1206), Khilji (1290), Tughlaq (1320), Sayyid (1414), Lodi (1451–1526).',
  '<b>3 Battles of Panipat:</b> 1526 (Babur vs Ibrahim Lodi), 1556 (Akbar vs Hemu), 1761 (Abdali vs Marathas).',
  '<b>Taxes:</b> Khums (1/5 booty), Kharaj (land tax), Zakat (2.5% Muslims), Jizya (poll tax non-Muslims), Chauth (25%), Sardeshmukhi (10%).',
  '<b>BHAJSA:</b> Babur → Humayun → Akbar → Jahangir → Shah Jahan (Taj, Red Fort, Jama Masjid) → Aurangzeb.',
  '<b>Vijayanagara:</b> Sangama–Saluva–Tuluva (Krishnadevaraya)–Aravidu; Battle of Talikota (1565).',
  '<b>Marathas:</b> Peshwas held effective power post-Shivaji; Kunbis = peasant-pastoralists; Baji Rao I = Warrior Peshwa.',
])}
{{CTA}}`
