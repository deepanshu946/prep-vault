import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Evergreen framework for SSC Current Affairs: 694 PYQs decoded across schemes, appointments, indices, summits, awards, sports, and defence/space.',
  refs: ['PIB & Union Budget Releases', 'ISRO / DRDO Official Bulletins', 'SSC CGL PYQs 2017–2026'],
  scope: 'government-schemes (402 PYQs), recent-events (115 PYQs), appointments (86 PYQs), reports-and-indices (56 PYQs), summits-and-agreements (35 PYQs)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '694 total (2017–2026) · Government Schemes dominate at ~58% (402 PYQs).'],
  ['Focus', 'Static anchor + dynamic twist: publisher of index, launch year/ministry of scheme, host/outcome of summit.'],
  ['Traps', 'Confusing similar-sounding schemes, constitutional vs statutory appointments, and headquarters/publishers of global indices.'],
])}

${MAP('Evergreen Current Affairs Weightage & Revision Architecture', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" id="ca-map-svg">
  <rect x="0" y="0" width="680" height="155" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">SSC CGL Current Affairs PYQ Distribution (n = 694)</text>
  <rect x="20" y="38" width="370" height="32" rx="5" fill="#1d4ed8"/>
  <text x="205" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Govt Schemes &amp; Missions (402 · 58%)</text>
  <rect x="396" y="38" width="106" height="32" rx="5" fill="#0284c7"/>
  <text x="449" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Recent (115 · 17%)</text>
  <rect x="508" y="38" width="80" height="32" rx="5" fill="#0d9488"/>
  <text x="548" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Appt (86 · 12%)</text>
  <rect x="594" y="38" width="66" height="32" rx="5" fill="#d97706"/>
  <text x="627" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Idx+Sum (91)</text>
  <rect x="20" y="88" width="120" height="48" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="80" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">1. Schemes</text>
  <text x="80" y="124" text-anchor="middle" font-size="9" fill="#475569">Year, Ministry, Target</text>
  <rect x="150" y="88" width="120" height="48" rx="6" fill="#f0fdf4" stroke="#86efac"/>
  <text x="210" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">2. Appointments</text>
  <text x="210" y="124" text-anchor="middle" font-size="9" fill="#475569">Tenure, Article, Head</text>
  <rect x="280" y="88" width="120" height="48" rx="6" fill="#fefce8" stroke="#fde047"/>
  <text x="340" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#713f12">3. Indices</text>
  <text x="340" y="124" text-anchor="middle" font-size="9" fill="#475569">Publisher, Pillars</text>
  <rect x="410" y="88" width="120" height="48" rx="6" fill="#faf5ff" stroke="#d8b4fe"/>
  <text x="470" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#581c87">4. Summits</text>
  <text x="470" y="124" text-anchor="middle" font-size="9" fill="#475569">Host, Declaration, HQ</text>
  <rect x="540" y="88" width="120" height="48" rx="6" fill="#fff1f2" stroke="#fda4af"/>
  <text x="600" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">5. Events &amp; Sci</text>
  <text x="600" y="124" text-anchor="middle" font-size="9" fill="#475569">Awards, Sports, ISRO</text>
</svg>`, 'Schemes account for more than half of all SSC CGL Current Affairs questions; always pair dynamic news with its static anchor.')}

<h3 data-sec="Government Schemes & Missions">1. Government Schemes &amp; Missions (402 PYQs)</h3>
${C('SSC repeatedly tests <b>launch year, nodal ministry, primary objective, and target beneficiary/deadline</b>. Memorise flagship schemes in clusters rather than isolated dates.')}
${T(
  ['Scheme / Mission', 'Year', 'Nodal Ministry', 'Core Objective &amp; Target'],
  [
    ['<b>PM Jan Dhan Yojana (PMJDY)</b>', '2014', 'Finance', 'Financial inclusion; zero-balance bank account, RuPay debit card, overdraft facility.'],
    ['<b>Swachh Bharat Mission (SBM)</b>', '2014', 'Jal Shakti / MoHUA', 'Open Defecation Free (ODF) India; SBM-G (rural) and SBM-U (urban) sanitation.'],
    ['<b>Beti Bachao Beti Padhao (BBBP)</b>', '2015', 'WCD (with MoHFW, MoE)', 'Improve Child Sex Ratio (CSR) and promote girl-child education.'],
    ['<b>PM Awas Yojana (PMAY)</b>', '2015', 'MoHUA (U) / MoRD (G)', 'Housing for All; interest subsidy / direct grant for pucca house construction.'],
    ['<b>Ayushman Bharat (PM-JAY)</b>', '2018', 'Health &amp; Family Welfare', 'Health cover of ₹5 lakh/family/year for secondary &amp; tertiary care.'],
    ['<b>PM-KISAN</b>', '2019', 'Agriculture &amp; FW', '₹6,000/year income support to landholding farmer families in 3 equal instalments.'],
    ['<b>Jal Jeevan Mission (JJM)</b>', '2019', 'Jal Shakti', 'Functional Household Tap Connection (FHTC) — 55 lpcd potable water to every rural home.'],
    ['<b>PM SVANidhi</b>', '2020', 'MoHUA', 'Collateral-free working capital micro-loan for urban street vendors.'],
    ['<b>PM Vishwakarma</b>', '2023', 'MSME', 'End-to-end support (toolkit, skill, credit at 5%) for 18 traditional artisan trades.'],
    ['<b>Lakhpati Didi / DAY-NRLM</b>', '2011 / 2023', 'Rural Development', 'Empower women Self-Help Groups (SHGs) to earn ≥₹1 lakh/year sustainably.'],
    ['<b>PM Surya Ghar: Muft Bijli</b>', '2024', 'New &amp; Renewable Energy', 'Up to 300 units free electricity/month via rooftop solar for 1 crore households.'],
    ['<b>Gyan Bharatam Mission</b>', '2025', 'Culture / MoE', 'Survey, documentation, and conservation of India’s vast manuscript heritage.'],
  ]
)}
${bento(
  span(6, key('<b>4-Point Scheme Recall Rule:</b> For every scheme in the news, write <b>(1) Year, (2) Ministry, (3) Funding Split</b> (e.g., 60:40 Centre:State, 90:10 NE/Hilly), and <b>(4) One measurable target</b>.')),
  span(6, trap('SSC loves swapping <b>MoHUA</b> (urban) vs <b>MoRD</b> (rural), and testing <b>which scheme is NOT under</b> a given ministry. Double-check BBBP (tri-ministerial) and PM Vishwakarma (MSME, not Culture).'))
)}

<h3 data-sec="Flagship Timeline (2014–2026)">2. Flagship Policy &amp; Mission Timeline</h3>
${TIMELINE([
  ['2014', 'PMJDY, Make in India, Swachh Bharat Mission, Namami Gange, BRICS Fortaleza Declaration (NDB founded).'],
  ['2015', 'NITI Aayog replaces Planning Commission, BBBP, MUDRA, Digital India, Skill India, Smart Cities, PMAY.'],
  ['2016', 'Startup India, PM Ujjwala Yojana (LPG), PMFBY (crop insurance), GST 101st Amendment Act.'],
  ['2018–19', 'Ayushman Bharat PM-JAY, PM-KISAN, Jal Jeevan Mission, Chandrayaan-2, Fit India Movement.'],
  ['2020–21', 'NEP 2020, PM SVANidhi, Atmanirbhar Bharat, Production Linked Incentive (PLI), PM Gati Shakti.'],
  ['2023–24', 'Chandrayaan-3 (Shiv Shakti Point), Aditya-L1, PM Vishwakarma, PM Surya Ghar, Gaganyaan prep.'],
  ['2025–26', 'Gyan Bharatam Mission (manuscripts), Bharatiya Antariksh Station (BAS) roadmap, Shukrayaan-1 (Venus) approval.'],
])}

<h3 data-sec="Reports & Global Indices">3. Reports &amp; Global Indices (56 PYQs)</h3>
${C('SSC rarely asks exact fractional scores; it tests <b>(a) Publisher organisation</b>, <b>(b) Pillars / dimensions measured</b>, and <b>(c) India’s broad rank bracket</b>.')}
${T(
  ['Index / Report', 'Published By', 'HQ', 'What It Measures (Static Anchor)'],
  [
    ['<b>Logistics Performance Index (LPI)</b>', 'World Bank', 'Washington D.C.', 'Customs, infrastructure, international shipments, tracking &amp; timeliness.'],
    ['<b>Human Development Index (HDI)</b>', 'UNDP', 'New York', 'Life expectancy, education (mean/expected years), GNI per capita (PPP).'],
    ['<b>Global Hunger Index (GHI)</b>', 'Concern Worldwide &amp; Welthungerhilfe', 'Dublin / Bonn', 'Undernourishment, child stunting, child wasting, child mortality.'],
    ['<b>Global Innovation Index (GII)</b>', 'WIPO', 'Geneva', 'Institutions, human capital, infrastructure, knowledge &amp; creative outputs.'],
    ['<b>Global Gender Gap Report</b>', 'World Economic Forum (WEF)', 'Cologny, Geneva', 'Economic participation, education, health &amp; survival, political empowerment.'],
    ['<b>Corruption Perceptions Index (CPI)</b>', 'Transparency International', 'Berlin', 'Perceived public-sector corruption (0 = highly corrupt, 100 = very clean).'],
    ['<b>World Press Freedom Index</b>', 'Reporters Without Borders (RSF)', 'Paris', 'Political, economic, legislative, social &amp; security freedom of journalists.'],
    ['<b>World Happiness Report</b>', 'UN SDSN / Oxford Wellbeing', 'New York', 'GDP per capita, social support, life expectancy, freedom, generosity.'],
    ['<b>Global Peace Index (GPI)</b>', 'Institute for Economics &amp; Peace', 'Sydney', 'Ongoing conflict, societal safety &amp; security, militarisation.'],
    ['<b>SDG India Index</b>', 'NITI Aayog', 'New Delhi', 'State/UT performance across UN Sustainable Development Goals.'],
  ]
)}

${MAP('Geneva vs Washington vs Paris: Quick HQ Cluster Diagram', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" id="ca-hq-svg">
  <rect x="0" y="0" width="680" height="120" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <rect x="18" y="16" width="150" height="88" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="93" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Geneva (CH)</text>
  <text x="93" y="54" text-anchor="middle" font-size="9.5" fill="#1e293b">WHO · WTO · ILO</text>
  <text x="93" y="70" text-anchor="middle" font-size="9.5" fill="#1e293b">WIPO · WEF · ITU</text>
  <text x="93" y="86" text-anchor="middle" font-size="9.5" fill="#1e293b">WMO · UNHRC</text>
  <rect x="182" y="16" width="150" height="88" rx="6" fill="#f0fdf4" stroke="#22c55e"/>
  <text x="257" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">Washington D.C.</text>
  <text x="257" y="56" text-anchor="middle" font-size="9.5" fill="#1e293b">World Bank (IBRD/IDA)</text>
  <text x="257" y="74" text-anchor="middle" font-size="9.5" fill="#1e293b">IMF (Bretton Woods)</text>
  <text x="257" y="92" text-anchor="middle" font-size="9.5" fill="#1e293b">LPI · WEO · GFSR</text>
  <rect x="346" y="16" width="150" height="88" rx="6" fill="#fefce8" stroke="#eab308"/>
  <text x="421" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#a16207">New York (USA)</text>
  <text x="421" y="56" text-anchor="middle" font-size="9.5" fill="#1e293b">UN HQ · UNDP (HDI)</text>
  <text x="421" y="74" text-anchor="middle" font-size="9.5" fill="#1e293b">UNICEF · UNFPA</text>
  <text x="421" y="92" text-anchor="middle" font-size="9.5" fill="#1e293b">UN SDSN (Happiness)</text>
  <rect x="510" y="16" width="152" height="88" rx="6" fill="#fff1f2" stroke="#f43f5e"/>
  <text x="586" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">Paris / Rome / Vienna</text>
  <text x="586" y="56" text-anchor="middle" font-size="9.5" fill="#1e293b">Paris: UNESCO, RSF, IEA</text>
  <text x="586" y="74" text-anchor="middle" font-size="9.5" fill="#1e293b">Rome: FAO, WFP</text>
  <text x="586" y="92" text-anchor="middle" font-size="9.5" fill="#1e293b">Vienna: IAEA, OPEC</text>
</svg>`, 'Grouping publishers by city eliminates 90% of HQ confusion in SSC MCQs.')}

<h3 data-sec="Summits & International Agreements">4. Summits &amp; International Agreements (35 PYQs)</h3>
${MATRIX(
  ['Grouping / Treaty', 'Members / Origin', 'Key Institutions / Landmark Declarations'],
  [
    ['<b>BRICS</b>', 'Originally Brazil, Russia, India, China, South Africa (expanded 2024+)', '<b>Fortaleza Declaration (2014)</b> established New Development Bank (NDB, HQ: Shanghai) &amp; Contingent Reserve Arrangement (CRA).'],
    ['<b>G20</b>', '19 countries + EU + African Union (joined 2023)', 'India hosted 18th Summit (New Delhi, 2023): theme <i>Vasudhaiva Kutumbakam</i>; Global Biofuel Alliance launched.'],
    ['<b>SCO</b>', 'Shanghai Cooperation Org (HQ: Beijing)', 'Security, counter-terrorism (RATS, Tashkent); India joined as full member in 2017.'],
    ['<b>QUAD</b>', 'India, USA, Japan, Australia', 'Indo-Pacific maritime security, critical tech, supply-chain resilience; Malabar exercise.'],
    ['<b>COP (UNFCCC)</b>', 'Annual Climate Conference', 'COP21 (2015) Paris Agreement (1.5°C goal); COP26 Panchamrit (India Net Zero 2070); COP28 Loss &amp; Damage Fund.'],
    ['<b>BIMSTEC</b>', '7 Bay of Bengal nations (HQ: Dhaka)', 'Bridge between South &amp; Southeast Asia; India, Bangladesh, Bhutan, Nepal, Sri Lanka, Myanmar, Thailand.'],
  ]
)}

<h3 data-sec="Appointments & Constitutional Posts">5. Appointments &amp; Constitutional Posts (86 PYQs)</h3>
${C('SSC frequently pairs a recent appointment with its <b>constitutional/statutory article, tenure, and appointing authority</b>. Always verify whether the office is constitutional or statutory.')}
${T(
  ['Post / Office', 'Basis / Article', 'Appointed By', 'Tenure / Retirement Age', 'Key SSC Note'],
  [
    ['<b>Chief Justice of India (CJI)</b>', 'Art. 124', 'President', 'Until age 65', 'Collegium convention; senior-most SC judge.'],
    ['<b>Attorney General of India (AGI)</b>', 'Art. 76', 'President', 'Pleasure of President', 'Highest law officer; can speak in Parliament without vote.'],
    ['<b>Solicitor General of India (SGI)</b>', 'Statutory (non-Const.)', 'Govt. of India (ACC)', '3 years (re-appointable)', 'Assists AGI; Tushar Mehta re-appointed in 2023.'],
    ['<b>CAG of India</b>', 'Art. 148', 'President', '6 years or age 65', 'Guardian of public purse; audits Centre &amp; States.'],
    ['<b>Chief Election Commissioner</b>', 'Art. 324', 'President (panel)', '6 years or age 65', 'Conducts Parliament, State &amp; President/VP elections.'],
    ['<b>CDS &amp; Service Chiefs</b>', 'Executive / Defence Act', 'President / ACC', '3 yrs (Chiefs: 62) / CDS: 65', 'Navy (CNS), Army (COAS), Air Force (CAS) Chiefs.'],
    ['<b>RBI Governor</b>', 'RBI Act, 1934', 'Central Govt.', '3 years (extendable)', 'Chairs Monetary Policy Committee (MPC, 6 members).'],
    ['<b>ISRO Chairman</b>', 'Dept. of Space', 'ACC', 'Typically 3 years', 'Also ex-officio Secretary, Department of Space.'],
  ]
)}
${trap('<b>AGI vs SGI:</b> Attorney General is a <b>constitutional</b> post (Article 76), whereas Solicitor General of India is a <b>statutory/non-constitutional</b> post assisting the AGI.')}

<h3 data-sec="Defence, Space & ISRO Missions">6. Defence, Space &amp; ISRO Missions</h3>
${MAP('India’s Space Roadmap (2023–2035)', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" id="ca-space-svg">
  <rect x="0" y="0" width="680" height="120" rx="8" fill="#0f172a"/>
  <line x1="50" y1="62" x2="630" y2="62" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6,4"/>
  <circle cx="80" cy="62" r="9" fill="#22c55e" stroke="#ffffff" stroke-width="2"/>
  <text x="80" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#86efac">Chandrayaan-3</text>
  <text x="80" y="48" text-anchor="middle" font-size="8.5" fill="#cbd5e1">2023 · Lunar S. Pole</text>
  <text x="80" y="88" text-anchor="middle" font-size="8.5" fill="#94a3b8">Shiv Shakti Point</text>
  <circle cx="215" cy="62" r="9" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
  <text x="215" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#fcd34d">Aditya-L1</text>
  <text x="215" y="48" text-anchor="middle" font-size="8.5" fill="#cbd5e1">2023 · Solar L1</text>
  <text x="215" y="88" text-anchor="middle" font-size="8.5" fill="#94a3b8">1.5M km from Earth</text>
  <circle cx="350" cy="62" r="9" fill="#38bdf8" stroke="#ffffff" stroke-width="2"/>
  <text x="350" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#7dd3fc">Gaganyaan</text>
  <text x="350" y="48" text-anchor="middle" font-size="8.5" fill="#cbd5e1">Human Spaceflight</text>
  <text x="350" y="88" text-anchor="middle" font-size="8.5" fill="#94a3b8">LVM3 · 400 km LEO</text>
  <circle cx="485" cy="62" r="9" fill="#e879f9" stroke="#ffffff" stroke-width="2"/>
  <text x="485" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#f0abfc">Shukrayaan-1</text>
  <text x="485" y="48" text-anchor="middle" font-size="8.5" fill="#cbd5e1">Venus Orbiter (VOM)</text>
  <text x="485" y="88" text-anchor="middle" font-size="8.5" fill="#94a3b8">Atmosphere &amp; Surface</text>
  <circle cx="610" cy="62" r="9" fill="#fb7185" stroke="#ffffff" stroke-width="2"/>
  <text x="610" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#fda4af">BAS Station</text>
  <text x="610" y="48" text-anchor="middle" font-size="8.5" fill="#cbd5e1">Target: 2035</text>
  <text x="610" y="88" text-anchor="middle" font-size="8.5" fill="#94a3b8">India’s Space Station</text>
</svg>`, 'Every recent SSC CGL cycle has featured at least one ISRO mission objective question.')}
${VS(
  ['Key Military Exercises (India + Partner)', 'Country / Format', 'Key Defence Platforms', 'Role'],
  [
    ['<b>Yudh Abhyas / Vajra Prahar</b>', 'USA (Army)', '<b>INS Vikrant</b>', 'First indigenous aircraft carrier (CSL)'],
    ['<b>Malabar</b>', 'QUAD (Navy)', '<b>S-400 Triumf</b>', 'Long-range air defence missile system'],
    ['<b>Garuda / Shakti / Varuna</b>', 'France (AF/Army/Navy)', '<b>Agni-V / Prithvi / BrahMos</b>', 'ICBM / SRBM / Supersonic cruise missile'],
    ['<b>Dharma Guardian / Veer Guardian</b>', 'Japan (Army/AF)', '<b>Tejas LCA</b>', 'Indigenous light combat aircraft (HAL)'],
    ['<b>Indra</b>', 'Russia (Tri-service)', '<b>Pinaka MBRL</b>', 'Indigenous multi-barrel rocket launcher'],
    ['<b>Surya Kiran</b>', 'Nepal (Army)', '<b>INS Arihant / Arighaat</b>', 'Nuclear-powered ballistic missile sub'],
  ]
)}

<h3 data-sec="Awards, Sports & Recent Events">7. Awards, Sports &amp; Recent Events (115 PYQs)</h3>
${T(
  ['Category', 'Prestigious Awards / Tournaments', 'Key Static Fact Tested by SSC'],
  [
    ['<b>Civilian Awards</b>', 'Bharat Ratna, Padma Vibhushan, Padma Bhushan, Padma Shri', 'Instituted 1954; max 3 Bharat Ratna normally/year; Padma announced on Republic Day eve.'],
    ['<b>Sports Honours</b>', 'Major Dhyan Chand Khel Ratna, Arjuna, Dronacharya', 'Khel Ratna is India’s highest sporting honour (₹25 lakh); Arjuna (₹15 lakh); Dronacharya (coaches).'],
    ['<b>Literary Awards</b>', 'Jnanpith, Sahitya Akademi, Saraswati Samman, Booker', 'Jnanpith covers 22 8th-Schedule languages + English; International Booker for translated fiction.'],
    ['<b>Film &amp; Global</b>', 'Dadasaheb Phalke, National Film Awards, Nobel, Oscar', 'Nobel in 6 fields (5 Stockholm, Peace in Oslo); first awarded 1901.'],
    ['<b>Major Sports</b>', 'Olympics, Asian Games, Commonwealth, ICC, Grand Slams', 'Grand Slam order: Australian (Hard) → French (Clay) → Wimbledon (Grass) → US (Hard).'],
  ]
)}

${MAP('6-Step Current Affairs Elimination & Recall Flow', `<svg viewBox="0 0 680 90" width="100%" xmlns="http://www.w3.org/2000/svg" id="ca-flow-svg">
  <rect x="0" y="0" width="680" height="90" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <rect x="14" y="22" width="96" height="46" rx="6" fill="#1e40af"/>
  <text x="62" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">1. Identify Type</text>
  <text x="62" y="57" text-anchor="middle" font-size="8.5" fill="#dbeafe">Scheme/Appt/Idx</text>
  <polygon points="116,45 124,40 124,50" fill="#64748b"/>
  <rect x="128" y="22" width="96" height="46" rx="6" fill="#0369a1"/>
  <text x="176" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">2. Match Ministry</text>
  <text x="176" y="57" text-anchor="middle" font-size="8.5" fill="#e0f2fe">Urban vs Rural</text>
  <polygon points="230,45 238,40 238,50" fill="#64748b"/>
  <rect x="242" y="22" width="96" height="46" rx="6" fill="#0f766e"/>
  <text x="290" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">3. Check HQ</text>
  <text x="290" y="57" text-anchor="middle" font-size="8.5" fill="#ccfbf1">Geneva/DC/NY</text>
  <polygon points="344,45 352,40 352,50" fill="#64748b"/>
  <rect x="356" y="22" width="96" height="46" rx="6" fill="#b45309"/>
  <text x="404" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">4. Era/Year</text>
  <text x="404" y="57" text-anchor="middle" font-size="8.5" fill="#fef3c7">2014–26 cluster</text>
  <polygon points="458,45 466,40 466,50" fill="#64748b"/>
  <rect x="470" y="22" width="96" height="46" rx="6" fill="#6d28d9"/>
  <text x="518" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">5. Static Link</text>
  <text x="518" y="57" text-anchor="middle" font-size="8.5" fill="#ede9fe">Article / Treaty</text>
  <polygon points="572,45 580,40 580,50" fill="#64748b"/>
  <rect x="584" y="22" width="82" height="46" rx="6" fill="#be123c"/>
  <text x="625" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">6. Eliminate</text>
  <text x="625" y="57" text-anchor="middle" font-size="8.5" fill="#ffe4e6">Drop outliers</text>
</svg>`, 'Use this 6-step mental filter on unfamiliar Current Affairs MCQs before guessing.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Government Schemes — Cultural Mission (SSC CGL 2026 Tier-II)',
  'What constitutes the primary objective of the Gyan Bharatam Mission?',
  'Survey, documentation, and conservation of India’s manuscript heritage. <b>Speed clue:</b> “Gyan Bharatam” signals ancient Indian knowledge systems &amp; manuscripts — eliminate generic literacy or telecom options.'
)}
${ex('2. Summits &amp; Agreements — BRICS Landmark (SSC CGL 2026 Tier-II)',
  'The “Fortaleza Declaration” of 2014 is most famous in BRICS history for the creation of which institution?',
  '<b>New Development Bank (NDB)</b> (HQ: Shanghai, China) along with the Contingent Reserve Arrangement (CRA). <b>Trap check:</b> AIIB is China-led (Beijing), not a BRICS Fortaleza body.'
)}
${ex('3. Reports &amp; Indices — Publisher Match (SSC CGL 2025 Tier-I)',
  'The Logistics Performance Index (LPI) is published by which international organisation?',
  '<b>World Bank</b> (HQ: Washington D.C.). Measures customs efficiency, infrastructure, international shipments, tracking, and timeliness across ~139 countries.'
)}
${ex('4. Appointments — Legal Officers (SSC CGL 2025 Tier-I)',
  'Who was the Solicitor General of India in 2024, who was re-appointed in 2023?',
  '<b>Tushar Mehta.</b> Static anchor: Solicitor General is a <b>statutory</b> (non-constitutional) office assisting the Attorney General of India (Article 76).'
)}
${ex('5. Space &amp; Science — ISRO Mission Goal (SSC CGL 2025 Tier-I)',
  'Which of the following is a main goal of the proposed Shukrayaan-1 mission by ISRO?',
  'To study the <b>atmosphere and surface of Venus</b> (Venus Orbiter Mission, VOM). Pair with Aditya-L1 (Sun) and Bharatiya Antariksh Station (India’s indigenous space station, target 2035).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick pre-exam CA sweep (last 12 months + evergreen static anchors)', [
  'Top 15 flagship schemes: launch year, nodal ministry, funding ratio, and one numeric target (e.g., ₹5 lakh PM-JAY, ₹6,000 PM-KISAN, 300 units PM Surya Ghar).',
  'Global indices table: publisher + HQ city (Geneva vs Washington D.C. vs New York vs Paris) + India’s broad rank.',
  'Summits: BRICS Fortaleza (NDB), G20 New Delhi (African Union + Biofuel Alliance), COP21/COP26/COP28.',
  'Key appointments: CJI, AGI (Art. 76), SGI (statutory), CAG (Art. 148), CEC (Art. 324), CDS &amp; 3 Service Chiefs, RBI Governor, ISRO Chairman.',
  'ISRO roadmap: Chandrayaan-3 (Shiv Shakti Point), Aditya-L1, Gaganyaan, Shukrayaan-1 (Venus), Bharatiya Antariksh Station (2035).',
  'Major awards &amp; sports: Bharat Ratna/Padma, Khel Ratna/Arjuna, Jnanpith/Booker, Nobel/Oscar, Grand Slam surfaces &amp; Olympics/Asian Games hosts.',
])}
{{CTA}}`
