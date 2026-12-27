import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC General Awareness revision sheet covering classical & folk dances, Hindustani/Carnatic music, festivals, temple architecture, UNESCO sites, classical languages, and famous books.',
  refs: ['Nitin Singhania — Indian Art and Culture', 'CCRT India & Sangeet Natak Akademi', 'SSC CGL PYQs 2017–2026 (738 tagged)'],
  scope: 'Dance & Music · Festivals & Fairs · Painting & Architecture · UNESCO World Heritage · Languages & Literature · Books & Authors',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '738 tagged (2017–2026): Dance & Music dominates with 525 PYQs (71%), Festivals & Fairs 135 (18%), Painting & Architecture 61 (8%).'],
  ['Focus', 'State–dance matching, maestros & instruments, gharanas, harvest/New Year festivals, Nagara vs Dravida terms, monasteries, and award-winning books.'],
  ['Traps', 'Jhumar (Jharkhand/Haryana/Punjab) vs Ghoomar (Rajasthan); Rumtek vs Hemis monastery; Vimana vs Shikhara; Nagara vs Dravida mandapa & gopuram; Parsi vs Islamic New Year (Navroz).'],
])}

${MAP('Art & Culture Exam Weightage & Topic Map (738 PYQs)', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:system-ui,sans-serif">
  <defs>
    <marker id="ac-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="46" width="128" height="48" rx="8" fill="#0f172a"/>
  <text x="72" y="67" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">SSC Art &amp; Culture</text>
  <text x="72" y="83" text-anchor="middle" fill="#94a3b8" font-size="9.5">738 PYQs total</text>

  <line x1="136" y1="58" x2="180" y2="28" stroke="#475569" stroke-width="1.3" marker-end="url(#ac-arr)"/>
  <line x1="136" y1="70" x2="180" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#ac-arr)"/>
  <line x1="136" y1="82" x2="180" y2="112" stroke="#475569" stroke-width="1.3" marker-end="url(#ac-arr)"/>

  <rect x="184" y="10" width="186" height="34" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="277" y="25" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Dance &amp; Music (525)</text>
  <text x="277" y="38" text-anchor="middle" fill="#1e40af" font-size="8.8">Classical · Folk · Gharanas · Maestros</text>

  <rect x="184" y="53" width="186" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="277" y="68" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="700">Festivals &amp; Fairs (135)</text>
  <text x="277" y="81" text-anchor="middle" fill="#92400e" font-size="8.8">Harvest · New Year · Tribal · NE</text>

  <rect x="184" y="96" width="186" height="34" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="277" y="111" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Architecture &amp; Art (61)</text>
  <text x="277" y="124" text-anchor="middle" fill="#166534" font-size="8.8">Nagara · Dravida · Caves · Paintings</text>

  <line x1="370" y1="27" x2="412" y2="27" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="370" y1="70" x2="412" y2="70" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="370" y1="113" x2="412" y2="113" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>

  <rect x="414" y="10" width="256" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="542" y="25" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Books &amp; Authors (6 PYQs)</text>
  <text x="542" y="38" text-anchor="middle" fill="#475569" font-size="8.5">Booker · Pulitzer · Jnanpith · History</text>

  <rect x="414" y="53" width="256" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="542" y="68" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Languages &amp; Literature (6 PYQs)</text>
  <text x="542" y="81" text-anchor="middle" fill="#475569" font-size="8.5">Classical Languages · 8th Schedule</text>

  <rect x="414" y="96" width="256" height="34" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="542" y="111" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">UNESCO World Heritage (5 PYQs)</text>
  <text x="542" y="124" text-anchor="middle" fill="#475569" font-size="8.5">Cultural · Natural · Mixed (Khangchendzonga)</text>
</svg>`, 'Dance & Music alone accounts for over 70% of SSC CGL Art & Culture questions.')}

<h3 data-sec="Classical Dances & Music">1. Classical Dances &amp; Music</h3>
${C('The <strong>Sangeet Natak Akademi</strong> recognises <strong>8 classical dance forms</strong> (Ministry of Culture additionally recognises <strong>Chhau</strong> as a 9th semi-classical form). Every classical dance traces its grammar to Bharata Muni’s <em>Natya Shastra</em> and Nandikeshvara’s <em>Abhinaya Darpana</em>.')}

${T(
  ['Classical Dance', 'Origin State', 'Key Exponents', 'Signature Feature'],
  [
    ['<strong>Bharatanatyam</strong>', 'Tamil Nadu', 'Rukmini Devi Arundale, Yamini Krishnamurthy, Padma Subrahmanyam', 'Oldest; Alarippu to Tillana; temple sculpture poses'],
    ['<strong>Kathak</strong>', 'Uttar Pradesh (North)', 'Birju Maharaj, Lachhu Maharaj, Sitara Devi, Shovana Narayan', 'Footwork (tatkar), spins (chakkars), Lucknow/Jaipur/Banaras gharanas'],
    ['<strong>Kathakali</strong>', 'Kerala', 'Kalamandalam Krishnan Nair, Kottakal Sivaraman', 'Elaborate green/red face makeup (Vesham); all-male tradition'],
    ['<strong>Mohiniyattam</strong>', 'Kerala', 'Kalamandalam Kalyanikutty Amma, Sunanda Nair', 'Graceful <em>lasya</em> style; white &amp; gold kasavu sari'],
    ['<strong>Kuchipudi</strong>', 'Andhra Pradesh', 'Vempati Chinna Satyam, Raja &amp; Radha Reddy', 'Tarangam (dancing on brass plate rim with pot on head)'],
    ['<strong>Odissi</strong>', 'Odisha', 'Kelucharan Mohapatra, Sonal Mansingh, Sanjukta Panigrahi', 'Tribhanga (3-bend) posture; Jagannath temple motifs'],
    ['<strong>Manipuri</strong>', 'Manipur', 'Jhaveri Sisters, Guru Bipin Singh', 'Ras Leela theme; cylindrical stiff skirt (kumil); soft movements'],
    ['<strong>Sattriya</strong>', 'Assam', 'Srimanta Sankardeva (founder), Jatin Goswami', 'Recognised in 2000; performed in Vaishnava monasteries (Satras)'],
  ]
)}

${VS(
  'Hindustani Music (North India)',
  [
    'Absorbed Persian &amp; Mughal influences',
    'Major forms: <strong>Dhrupad</strong> (oldest), <strong>Khayal</strong>, Thumri, Tappa, Tarana',
    'Strong <strong>Gharana</strong> system (Gwalior, Agra, Kirana, Patiala, Jaipur-Atrauli)',
    'Instruments: Sitar, Sarod, Tabla, Shehnai, Bansuri, Santoor',
  ],
  'Carnatic Music (South India)',
  [
    'Remained largely indigenous &amp; devotional (Purandara Dasa = father)',
    'Major forms: <strong>Kriti</strong> (Pallavi, Anupallavi, Charanam), Varnam, Tillana',
    'No gharana system; <strong>Trinity</strong>: Tyagaraja, Muthuswami Dikshitar, Syama Sastri',
    'Instruments: Veena, Mridangam, Ghatam, Nadaswaram, Violin',
  ]
)}

${T(
  ['Gharana / Instrument', 'Key Maestros &amp; High-Yield Fact'],
  [
    ['<strong>Gwalior Gharana</strong>', 'Oldest khayal gharana; directly influenced by <strong>Dhrupad</strong> tradition; founded by Nathan Peerbaksh / Haddu-Hassu Khan'],
    ['<strong>Agra Gharana</strong>', 'Founded by Haji Sujan Khan; famous for bold voice &amp; Nom-Tom alap (Faiyaz Khan)'],
    ['<strong>Kirana Gharana</strong>', 'Focus on swara (melody); Pt. Bhimsen Joshi, Gangubai Hangal, Abdul Karim Khan'],
    ['<strong>Sitar / Sarod</strong>', 'Sitar: Ravi Shankar, Vilayat Khan, Nikhil Banerjee · Sarod: Amjad Ali Khan, Ali Akbar Khan'],
    ['<strong>Shehnai / Bansuri</strong>', 'Shehnai: Bismillah Khan (Bharat Ratna 2001) · Bansuri: Hariprasad Chaurasia, Pannalal Ghosh'],
    ['<strong>Santoor / Tabla</strong>', 'Santoor: Shivkumar Sharma, Bhajan Sopori · Tabla: Zakir Hussain, Alla Rakha, Kishan Maharaj'],
  ]
)}

${MAP('Classical Dances & Musical Traditions — Quick Locator', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:system-ui,sans-serif">
  <rect x="8" y="10" width="154" height="98" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="85" y="29" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">North &amp; Central</text>
  <text x="85" y="48" text-anchor="middle" fill="#1e293b" font-size="9.5">UP: Kathak</text>
  <text x="85" y="64" text-anchor="middle" fill="#1e293b" font-size="9.5">Music: Hindustani</text>
  <text x="85" y="80" text-anchor="middle" fill="#475569" font-size="8.6">Dhrupad · Khayal · Thumri</text>
  <text x="85" y="96" text-anchor="middle" fill="#475569" font-size="8.4">Gwalior · Kirana · Agra</text>

  <rect x="176" y="10" width="154" height="98" rx="7" fill="#f0fdf4" stroke="#22c55e"/>
  <text x="253" y="29" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">East &amp; Northeast</text>
  <text x="253" y="48" text-anchor="middle" fill="#1e293b" font-size="9.5">Odisha: Odissi</text>
  <text x="253" y="64" text-anchor="middle" fill="#1e293b" font-size="9.5">Assam: Sattriya (2000)</text>
  <text x="253" y="80" text-anchor="middle" fill="#1e293b" font-size="9.5">Manipur: Manipuri</text>
  <text x="253" y="96" text-anchor="middle" fill="#475569" font-size="8.4">Chhau: WB / JH / OD</text>

  <rect x="344" y="10" width="154" height="98" rx="7" fill="#fefce8" stroke="#eab308"/>
  <text x="421" y="29" text-anchor="middle" fill="#a16207" font-size="10.5" font-weight="700">South (Carnatic)</text>
  <text x="421" y="48" text-anchor="middle" fill="#1e293b" font-size="9.5">TN: Bharatanatyam</text>
  <text x="421" y="64" text-anchor="middle" fill="#1e293b" font-size="9.5">AP: Kuchipudi</text>
  <text x="421" y="80" text-anchor="middle" fill="#1e293b" font-size="9.5">Kerala: Kathakali,</text>
  <text x="421" y="94" text-anchor="middle" fill="#1e293b" font-size="9.5">Mohiniyattam</text>

  <rect x="512" y="10" width="160" height="98" rx="7" fill="#fdf2f8" stroke="#ec4899"/>
  <text x="592" y="29" text-anchor="middle" fill="#be185d" font-size="10.5" font-weight="700">Instrument Families</text>
  <text x="592" y="48" text-anchor="middle" fill="#1e293b" font-size="9.2">Tat (String): Sitar, Veena</text>
  <text x="592" y="64" text-anchor="middle" fill="#1e293b" font-size="9.2">Sushira (Wind): Flute, Shehnai</text>
  <text x="592" y="80" text-anchor="middle" fill="#1e293b" font-size="9.2">Avanaddha (Drum): Tabla</text>
  <text x="592" y="96" text-anchor="middle" fill="#1e293b" font-size="9.2">Ghana (Metal): Manjira, Ghatam</text>
</svg>`, 'Natya Shastra classifies Indian instruments into 4 types: Tat, Sushira, Avanaddha, and Ghana.')}

${key('<strong>Sattriya</strong> (Assam) was the last dance form to be recognised as classical by Sangeet Natak Akademi (in <strong>2000</strong>).')}
${trap('Do not confuse <strong>Kathak</strong> (North India, spins &amp; gharanas) with <strong>Kathakali</strong> (Kerala, dance-drama with heavy face makeup).')}

<h3 data-sec="Folk Dances of India">2. Folk Dances of India</h3>
${C('SSC frequently asks direct state–folk dance matching. Memorise the high-repeat regional clusters below:')}

${T(
  ['State / UT', 'High-Yield Folk Dances'],
  [
    ['<strong>Karnataka</strong>', '<strong>Yakshagana</strong> (dance-drama), Dollu Kunitha, Veeragase, Bhuta Aradhane'],
    ['<strong>Rajasthan</strong>', '<strong>Ghoomar</strong>, Kalbelia (UNESCO intangible), Bhavai, Terah Taali, Chari'],
    ['<strong>Gujarat</strong>', 'Garba, Dandiya Raas, Tippani, Bhavai, Siddi Dhamal'],
    ['<strong>Punjab / Haryana</strong>', 'Punjab: Bhangra, Giddha, <strong>Jhumar</strong> · Haryana: Phag, Dhamal, Khoria, Gugga'],
    ['<strong>Jharkhand / Bihar</strong>', 'Jharkhand: <strong>Jhumar</strong>, Chhau (Seraikela), Karma, Paika · Bihar: Jat-Jatin, Bidesia, Jhijhiya'],
    ['<strong>Maharashtra / Goa</strong>', 'MH: Lavani, Tamasha, Koli, Powada · Goa: Fugdi, Dhalo, Dekhni'],
    ['<strong>West Bengal / Odisha</strong>', 'WB: Chhau (Purulia), Gambhira, Baul · Odisha: Goti Pua, Dalkhai, Chhau (Mayurbhanj)'],
    ['<strong>Assam / Northeast</strong>', 'Assam: Bihu, Bagurumba, Bhortal · Nagaland: Bamboo/War dance · Mizoram: Cheraw (bamboo) · Meghalaya: Nongkrem, Wangala'],
    ['<strong>Jammu &amp; Kashmir / HP</strong>', 'J&amp;K: Rouf, Dumhal, Hafiza · HP: Nati, Chham, Kinnauri'],
    ['<strong>South (TN / AP / KL)</strong>', 'TN: Karagattam, Kummi, Kavadi · AP: Kuchipudi, Lambadi, Dhimsa · KL: Theyyam, Ottamthullal, Kaikottikali'],
  ]
)}

${trap('<strong>Jhumar vs Ghoomar:</strong> <em>Jhumar</em> is a folk dance of <strong>Jharkhand / Punjab / Haryana / Chhattisgarh</strong> (harvest/group dance), whereas <em>Ghoomar</em> is the royal Bhil-origin folk dance of <strong>Rajasthan</strong>.')}

<h3 data-sec="Festivals & Fairs of India">3. Festivals &amp; Fairs of India</h3>
${C('Festivals &amp; Fairs is the second-largest SSC topic (135 PYQs). Questions target <strong>harvest festivals</strong>, <strong>regional New Years</strong>, <strong>Northeast tribal festivals</strong>, and <strong>cultural fairs</strong>.')}

${T(
  ['Festival / Fair', 'State / Community', 'Timing &amp; Key Fact'],
  [
    ['<strong>Navroz (Nowruz)</strong>', 'Parsi community', 'Iranian/Zoroastrian New Year; marks spring equinox (also celebrated in India as Jamshedi Navroz in Aug by Shenshai calendar)'],
    ['<strong>Hornbill Festival</strong>', 'Nagaland', 'Dec 1–10; “Festival of Festivals” at Kisama Heritage Village'],
    ['<strong>Losar</strong>', 'Ladakh, Sikkim, Arunachal', 'Tibetan Buddhist New Year'],
    ['<strong>Onam</strong>', 'Kerala', 'Harvest festival; Vallam Kali (boat race), Pookalam, King Mahabali'],
    ['<strong>Pongal</strong>', 'Tamil Nadu', '4-day harvest festival (Bhogi, Thai, Mattu, Kaanum); Jallikattu'],
    ['<strong>Bihu (3 types)</strong>', 'Assam', 'Bohag (Apr, New Year), Kati (Oct), Magh/Bhogali (Jan, harvest)'],
    ['<strong>Ugadi / Gudi Padwa</strong>', 'AP, TS, KA / Maharashtra', 'Lunar New Year (Chaitra Shukla Pratipada)'],
    ['<strong>Wangala / Nongkrem</strong>', 'Meghalaya', 'Wangala = Garo “100 drums” harvest festival; Nongkrem = Khasi'],
    ['<strong>Ambubachi Mela</strong>', 'Assam (Guwahati)', 'Kamakhya Temple annual fertility fair (June)'],
    ['<strong>Pushkar / Sonepur Fair</strong>', 'Rajasthan / Bihar', 'Pushkar = camel fair · Sonepur = Asia’s largest cattle fair'],
  ]
)}

${MAP('India’s Major Harvest & New Year Festival Calendar', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:system-ui,sans-serif">
  <line x1="28" y1="48" x2="652" y2="48" stroke="#64748b" stroke-width="2"/>
  <circle cx="70" cy="48" r="6" fill="#2563eb"/>
  <text x="70" y="26" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">Jan (Winter)</text>
  <text x="70" y="72" text-anchor="middle" fill="#334155" font-size="8.5">Pongal · Lohri</text>
  <text x="70" y="84" text-anchor="middle" fill="#334155" font-size="8.5">Magh Bihu · Makar Sankranti</text>

  <circle cx="220" cy="48" r="6" fill="#16a34a"/>
  <text x="220" y="26" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700">Mar–Apr (Spring)</text>
  <text x="220" y="72" text-anchor="middle" fill="#334155" font-size="8.5">Ugadi · Gudi Padwa</text>
  <text x="220" y="84" text-anchor="middle" fill="#334155" font-size="8.5">Baisakhi · Vishu · Bohag Bihu</text>

  <circle cx="380" cy="48" r="6" fill="#d97706"/>
  <text x="380" y="26" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700">Aug–Sep (Monsoon)</text>
  <text x="380" y="72" text-anchor="middle" fill="#334155" font-size="8.5">Onam · Nuakhai</text>
  <text x="380" y="84" text-anchor="middle" fill="#334155" font-size="8.5">Jamshedi Navroz (Parsi)</text>

  <circle cx="540" cy="48" r="6" fill="#9333ea"/>
  <text x="540" y="26" text-anchor="middle" fill="#581c87" font-size="9.5" font-weight="700">Nov–Dec (Autumn)</text>
  <text x="540" y="72" text-anchor="middle" fill="#334155" font-size="8.5">Hornbill · Wangala</text>
  <text x="540" y="84" text-anchor="middle" fill="#334155" font-size="8.5">Pushkar · Sonepur Fair</text>
</svg>`, 'Spring New Years (Ugadi, Gudi Padwa, Vishu, Bohag Bihu) align with the solar/lunar Chaitra cycle.')}

<h3 data-sec="Temple Architecture & Paintings">4. Temple Architecture &amp; Paintings</h3>
${C('Indian temple evolution reflects regional adaptation of stone masonry from Gupta-era flat-roofed shrines to soaring medieval complexes. SSC tests the <strong>three main styles</strong> and specific architectural parts.')}

${MATRIX(
  ['Feature', 'Nagara (North)', 'Dravida (South)', 'Vesara (Deccan)'],
  [
    ['<strong>Spire / Tower</strong>', '<strong>Shikhara</strong> (curvilinear)', '<strong>Vimana</strong> (pyramidal/stepped)', 'Hybrid of both'],
    ['<strong>Top Element</strong>', 'Amalaka (disc) + Kalasha (pot)', 'Octagonal/domed Shikhara (stupi)', 'Mixed finial'],
    ['<strong>Gateway</strong>', 'Usually absent', 'Tall ornate <strong>Gopuram</strong>', 'Moderate entrance'],
    ['<strong>Boundary Wall</strong>', 'No compound wall', 'High enclosing wall + water tank', 'Low/optional wall'],
    ['<strong>Examples</strong>', 'Khajuraho, Konark, Puri, Modhera', 'Brihadeeswarar (Thanjavur), Meenakshi', 'Hoysaleswara, Pattadakal'],
  ]
)}

${MAP('Key Anatomy of a Traditional Indian Temple (Nagara Plan)', `<svg viewBox="0 0 680 125" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:system-ui,sans-serif">
  <!-- Platform Jagati -->
  <rect x="60" y="96" width="520" height="16" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
  <text x="320" y="108" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="600">Jagati (Raised Platform)</text>

  <!-- Mandapa -->
  <rect x="120" y="64" width="180" height="32" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <polygon points="115,64 210,36 305,64" fill="#93c5fd" stroke="#2563eb" stroke-width="1.2"/>
  <text x="210" y="84" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Mandapa</text>
  <text x="210" y="57" text-anchor="middle" fill="#1e40af" font-size="8.5">Assembly Hall</text>

  <!-- Antarala -->
  <rect x="300" y="70" width="56" height="26" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="328" y="86" text-anchor="middle" fill="#78350f" font-size="8" font-weight="600">Antarala</text>

  <!-- Garbhagriha -->
  <rect x="356" y="56" width="120" height="40" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="416" y="79" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">Garbhagriha</text>
  <text x="416" y="91" text-anchor="middle" fill="#166534" font-size="8">Sanctum (Deity)</text>

  <!-- Shikhara -->
  <path d="M356,56 Q372,18 416,12 Q460,18 476,56 Z" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
  <text x="416" y="42" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700">Shikhara</text>

  <!-- Amalaka & Kalasha -->
  <ellipse cx="416" cy="11" rx="14" ry="4" fill="#f59e0b" stroke="#b45309"/>
  <text x="530" y="15" text-anchor="start" fill="#b45309" font-size="9" font-weight="600">← Amalaka + Kalasha</text>
  <line x1="432" y1="12" x2="524" y2="12" stroke="#b45309" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="530" y="42" text-anchor="start" fill="#166534" font-size="8.5">Vimana in Dravida</text>
  <text x="530" y="78" text-anchor="start" fill="#475569" font-size="8.5">Vahana: facing shrine</text>
</svg>`, 'A mandapa is the pillared assembly hall/pavilion where devotees gather before the garbhagriha (sanctum sanctorum).')}

${T(
  ['Art Form / Monastery', 'Location &amp; Key Fact'],
  [
    ['<strong>Rumtek Monastery</strong>', '<strong>Sikkim</strong> (near Gangtok); largest &amp; most famous monastery in Sikkim; colourful murals &amp; mask dances (Karma Kagyu sect)'],
    ['<strong>Hemis / Tawang</strong>', 'Hemis = <strong>Ladakh</strong> (famous Cham mask dance) · Tawang = <strong>Arunachal Pradesh</strong> (largest monastery in India)'],
    ['<strong>Madhubani (Mithila)</strong>', '<strong>Bihar</strong>; geometric patterns, natural dyes, bamboo twigs; Ramayana/nature motifs'],
    ['<strong>Warli / Pattachitra</strong>', 'Warli = <strong>Maharashtra</strong> (white rice paste on red mud) · Pattachitra = <strong>Odisha / WB</strong> (cloth-based scroll)'],
    ['<strong>Ajanta &amp; Ellora Caves</strong>', 'Maharashtra; Ajanta (29 Buddhist caves, mural paintings) · Ellora (34 caves: Buddhist, Hindu, Jain; Kailasa temple by Rashtrakutas)'],
  ]
)}

<h3 data-sec="UNESCO Sites & Classical Languages">5. UNESCO World Heritage &amp; Classical Languages</h3>
${C('India has <strong>43+ UNESCO World Heritage Sites</strong> across Cultural, Natural, and Mixed categories. <strong>Khangchendzonga National Park</strong> (Sikkim, 2016) is India’s <strong>only Mixed</strong> heritage site.')}

${TIMELINE([
  ['2004–05', 'Tamil (2004) &amp; Sanskrit (2005) — first two languages declared Classical by Govt of India.'],
  ['2008', 'Kannada &amp; Telugu granted Classical Language status.'],
  ['2013–14', 'Malayalam (2013) &amp; Odia (2014) added.'],
  ['2024', 'Marathi, Pali, Prakrit, Assamese, and Bengali added (bringing total to 11 Classical Languages).'],
])}

${T(
  ['UNESCO Category', 'High-Yield Indian Examples'],
  [
    ['<strong>Cultural (Select)</strong>', 'Ajanta &amp; Ellora, Taj Mahal, Agra Fort, Konark Sun Temple, Hampi, Khajuraho, Brihadeeswarar (Great Living Chola Temples), Dholavira (Harappan), Santiniketan, Hoysala Temples, Moidams (Assam)'],
    ['<strong>Natural (Select)</strong>', 'Kaziranga (Assam), Manas (Assam), Keoladeo (Rajasthan), Sundarbans (WB), Nanda Devi &amp; Valley of Flowers (UK), Great Himalayan NP (HP), Western Ghats'],
    ['<strong>Mixed (Only 1)</strong>', '<strong>Khangchendzonga National Park</strong> (Sikkim, 2016)'],
  ]
)}

<h3 data-sec="Books, Authors & Literary Awards">6. Books, Authors &amp; Literary Awards</h3>
${T(
  ['Book / Work', 'Author', 'Award / Significance'],
  [
    ['<em>The Inheritance of Loss</em>', '<strong>Kiran Desai</strong>', 'Booker Prize (2006)'],
    ['<em>The God of Small Things</em>', 'Arundhati Roy', 'Booker Prize (1997)'],
    ['<em>Midnight’s Children</em>', 'Salman Rushdie', 'Booker Prize (1981)'],
    ['<em>Tomb of Sand (Ret Samadhi)</em>', 'Geetanjali Shree', 'International Booker Prize (2022)'],
    ['<em>James</em> (reimagining Jim from Huckleberry Finn)', '<strong>Percival Everett</strong>', 'Pulitzer Prize for Fiction (2025)'],
    ['<em>Jinnah: His Successes, Failures and Role in History</em>', '<strong>Ishtiaq Ahmed</strong>', 'Political biography (2020)'],
    ['<em>Gitanjali</em>', 'Rabindranath Tagore', 'Nobel Prize in Literature (1913)'],
    ['<em>Natya Shastra</em>', 'Bharata Muni', 'Ancient treatise on drama, dance &amp; music'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Folk Dance State Match (SSC CGL 2025 Archetype)',
  '"Yakshagana" is a traditional folk dance-drama from which Indian state?',
  '<strong>Karnataka.</strong> Yakshagana combines dance, music, dialogue, and elaborate headgear/makeup. Key Karnataka companion dances: Dollu Kunitha and Veeragase.'
)}
${ex(
  '2. Gharana &amp; Musical Tradition (SSC CGL 2025 Archetype)',
  'Which Hindustani gharana was most directly influenced by the ancient Dhrupad tradition?',
  '<strong>Gwalior Gharana.</strong> It is the oldest khayal gharana and retains Dhrupad’s bold, open-voiced structure and emphasis on slow alab/bandish.'
)}
${ex(
  '3. Temple Architecture Term (SSC CGL 2025 Archetype)',
  'What is a "mandapa" in traditional Indian temple architecture?',
  '<strong>A pillared assembly hall or pavilion</strong> situated in front of the <em>garbhagriha</em> (sanctum sanctorum) where devotees gather for prayers and rituals.'
)}
${ex(
  '4. Famous Monastery Match (SSC CGL 2025 Archetype)',
  'Which is the largest and most famous monastery in Sikkim, known for its colourful murals and mask dances?',
  '<strong>Rumtek Monastery</strong> (near Gangtok, Karma Kagyu sect). Trap: <em>Hemis</em> is in Ladakh; <em>Tawang</em> is in Arunachal Pradesh.'
)}
${ex(
  '5. Award-Winning Book (SSC CGL 2025/2026 Archetype)',
  '"The Inheritance of Loss" won the Booker Prize for which Indian author?',
  '<strong>Kiran Desai</strong> (2006). Remember: Arundhati Roy won for <em>The God of Small Things</em> (1997) and Arvind Adiga for <em>The White Tiger</em> (2008).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Must-Revise Before Exam Day', [
  'All <strong>8 classical dances</strong> + origin states + 2 flagship exponents each (especially Sattriya = Assam, 2000).',
  '<strong>Jhumar</strong> (JH/PB/HR) vs <strong>Ghoomar</strong> (RJ); <strong>Yakshagana</strong> (KA); <strong>Cheraw</strong> (Mizoram); <strong>Lavani</strong> (MH).',
  '<strong>Maestros &amp; instruments:</strong> Bismillah Khan (Shehnai), Ravi Shankar (Sitar), Amjad Ali Khan (Sarod), Shivkumar Sharma (Santoor), Hariprasad Chaurasia (Bansuri).',
  '<strong>Festivals:</strong> Navroz (Parsi New Year), Hornbill (Nagaland), Losar (Ladakh/Sikkim), Onam (KL), Pongal (TN), Wangala (Meghalaya), 3 Bihus (Assam).',
  '<strong>Temple terms:</strong> Garbhagriha (sanctum), Mandapa (hall), Shikhara (Nagara tower), Vimana (Dravida tower), Gopuram (Dravida gateway).',
  '<strong>UNESCO &amp; Languages:</strong> Khangchendzonga = only Mixed site; 11 Classical Languages (Tamil 2004 first; 5 added in 2024).',
])}
{{CTA}}`
