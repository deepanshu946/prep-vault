import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield SSC Static GK revision sheet covering International Orgs, Sports, Awards, Books, Days, Dances, Superlatives, Capitals & Currencies, National Symbols, and Sobriquets.',
  refs: ['Lucent General Knowledge', 'NCERT Arts & Culture', 'SSC CGL/CHSL/MTS PYQs 2017–2026'],
  scope: 'abbreviations, awards-and-honours, books-and-authors, countries-capitals-and-currencies, first-in-india-world, important-days-and-dates, national-symbols, organisations-and-headquarters, sobriquets-and-epithets, sports',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '929 tagged PYQs (2017–2026) — single highest-volume chapter in General Awareness'],
  ['Focus', 'First in India/World (721), Sports & Rules (107), Important Days (25), Orgs & HQs (20), Awards (18), Books (18)'],
  ['Traps', 'Geneva vs Vienna vs Paris HQs; FIBA (4×10 min) vs NBA (4×12 min); Bharat Ratna vs Padma order; Classical vs Folk dances'],
])}

${MAP('Static GK High-Yield Map', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="sgk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="255" y="10" width="170" height="32" rx="6" fill="#4f46e5"/>
  <text x="340" y="30" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">STATIC GK (929 PYQs)</text>
  <line x1="340" y1="42" x2="340" y2="58" stroke="#4f46e5" stroke-width="1.5"/>
  <line x1="65" y1="58" x2="615" y2="58" stroke="#4f46e5" stroke-width="1.5"/>
  <line x1="65" y1="58" x2="65" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#sgk-arr)"/>
  <line x1="202" y1="58" x2="202" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#sgk-arr)"/>
  <line x1="340" y1="58" x2="340" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#sgk-arr)"/>
  <line x1="477" y1="58" x2="477" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#sgk-arr)"/>
  <line x1="615" y1="58" x2="615" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#sgk-arr)"/>
  <rect x="10" y="75" width="110" height="62" rx="5" fill="#eef2ff" stroke="#6366f1"/>
  <text x="65" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">Firsts &amp; Superlatives</text>
  <text x="65" y="112" text-anchor="middle" font-size="9.5" fill="#4338ca">721 PYQs</text>
  <text x="65" y="126" text-anchor="middle" font-size="9" fill="#475569">India &amp; World</text>
  <rect x="147" y="75" width="110" height="62" rx="5" fill="#ecfdf5" stroke="#10b981"/>
  <text x="202" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Sports &amp; Rules</text>
  <text x="202" y="112" text-anchor="middle" font-size="9.5" fill="#047857">107 PYQs</text>
  <text x="202" y="126" text-anchor="middle" font-size="9" fill="#475569">Trophies &amp; Terms</text>
  <rect x="285" y="75" width="110" height="62" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="340" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Orgs &amp; Days</text>
  <text x="340" y="112" text-anchor="middle" font-size="9.5" fill="#b45309">45 PYQs</text>
  <text x="340" y="126" text-anchor="middle" font-size="9" fill="#475569">HQs &amp; Dates</text>
  <rect x="422" y="75" width="110" height="62" rx="5" fill="#fce7f3" stroke="#ec4899"/>
  <text x="477" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9d174d">Awards &amp; Books</text>
  <text x="477" y="112" text-anchor="middle" font-size="9.5" fill="#be185d">36 PYQs</text>
  <text x="477" y="126" text-anchor="middle" font-size="9" fill="#475569">Authors &amp; Prizes</text>
  <rect x="560" y="75" width="110" height="62" rx="5" fill="#f1f5f9" stroke="#64748b"/>
  <text x="615" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Culture &amp; Symbols</text>
  <text x="615" y="112" text-anchor="middle" font-size="9.5" fill="#334155">20 PYQs</text>
  <text x="615" y="126" text-anchor="middle" font-size="9" fill="#475569">Capitals, Epithets</text>
</svg>`, 'PYQ weightage across SSC Static GK subtopics (2017–2026).')}

<h3 data-sec="International Organisations &amp; HQs">1. International Organisations &amp; HQs</h3>
${C('Group headquarters by <b>city</b> instead of memorising one by one. Geneva hosts trade, health, labour, and telecom; Vienna hosts atomic, industrial, and oil; Paris hosts education &amp; culture; Washington D.C. hosts global finance.')}

${MAP('HQ City Cluster Visual', `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="8" y="8" width="160" height="116" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="88" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">GENEVA, SWITZERLAND</text>
  <text x="88" y="48" text-anchor="middle" font-size="9.5" fill="#1e3a8a">WHO · ILO · WTO</text>
  <text x="88" y="64" text-anchor="middle" font-size="9.5" fill="#1e3a8a">WMO · WIPO · ITU</text>
  <text x="88" y="80" text-anchor="middle" font-size="9.5" fill="#1e3a8a">UNHCR · Red Cross</text>
  <text x="88" y="96" text-anchor="middle" font-size="9.5" fill="#1e3a8a">WEF · UNCTAD</text>
  <text x="88" y="114" text-anchor="middle" font-size="8.5" fill="#3b82f6" font-weight="600">Rule: Health / Labour / Trade</text>

  <rect x="176" y="8" width="160" height="116" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="256" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">VIENNA, AUSTRIA</text>
  <text x="256" y="50" text-anchor="middle" font-size="9.5" fill="#78350f">IAEA (Atomic Energy)</text>
  <text x="256" y="68" text-anchor="middle" font-size="9.5" fill="#78350f">UNIDO (Industrial Dev.)</text>
  <text x="256" y="86" text-anchor="middle" font-size="9.5" fill="#78350f">OPEC (Petroleum)</text>
  <text x="256" y="114" text-anchor="middle" font-size="8.5" fill="#d97706" font-weight="600">Rule: Energy / Industry / Oil</text>

  <rect x="344" y="8" width="160" height="116" rx="6" fill="#fdf2f8" stroke="#ec4899"/>
  <text x="424" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">NEW YORK &amp; DC (USA)</text>
  <text x="424" y="48" text-anchor="middle" font-size="9.5" fill="#831843">NY: UN · UNICEF · UNDP</text>
  <text x="424" y="64" text-anchor="middle" font-size="9.5" fill="#831843">NY: UNFPA · UN Women</text>
  <text x="424" y="82" text-anchor="middle" font-size="9.5" fill="#831843">DC: World Bank · IMF</text>
  <text x="424" y="98" text-anchor="middle" font-size="9.5" fill="#831843">DC: IFC · MIGA · ICSID</text>
  <text x="424" y="114" text-anchor="middle" font-size="8.5" fill="#db2777" font-weight="600">Rule: UN (NY) / Finance (DC)</text>

  <rect x="512" y="8" width="160" height="116" rx="6" fill="#ecfdf5" stroke="#10b981"/>
  <text x="592" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">PARIS / ROME / LONDON</text>
  <text x="592" y="48" text-anchor="middle" font-size="9.5" fill="#064e3b">Paris: UNESCO · OECD</text>
  <text x="592" y="64" text-anchor="middle" font-size="9.5" fill="#064e3b">Paris: FATF · IEA</text>
  <text x="592" y="82" text-anchor="middle" font-size="9.5" fill="#064e3b">Rome: FAO · WFP · IFAD</text>
  <text x="592" y="98" text-anchor="middle" font-size="9.5" fill="#064e3b">London: IMO · Amnesty</text>
  <text x="592" y="114" text-anchor="middle" font-size="8.5" fill="#059669" font-weight="600">Rule: Food = Rome</text>
</svg>`, 'Memory clusters for International Organisations &amp; Headquarters.')}

${T(['Organisation', 'Founded', 'Headquarters', 'Key Fact / SSC Angle'], [
  ['United Nations (UN)', '24 Oct 1945', 'New York, USA', '193 members; 6 organs; ICJ at The Hague'],
  ['WHO (World Health Org.)', '7 Apr 1948', 'Geneva, Switzerland', '7 April = World Health Day'],
  ['ILO (Labour Org.)', '1919', 'Geneva, Switzerland', 'Oldest UN specialised agency; Nobel Peace 1969'],
  ['WTO (Trade Org.)', '1 Jan 1995', 'Geneva, Switzerland', 'Replaced GATT (1947); Marrakesh Agreement'],
  ['IMF / World Bank', '1944 / 1945', 'Washington D.C., USA', 'Bretton Woods Twins (1944)'],
  ['UNESCO', '16 Nov 1945', 'Paris, France', 'World Heritage Sites &amp; Education'],
  ['FAO / WFP', '1945 / 1961', 'Rome, Italy', 'WFP won 2020 Nobel Peace Prize'],
  ['UNICEF', '11 Dec 1946', 'New York, USA', 'Children’s emergency fund'],
  ['ICJ (World Court)', '1945', 'The Hague, Netherlands', '15 judges, 9-year term'],
  ['ADB (Asian Dev. Bank)', '1966', 'Mandaluyong (Manila), Philippines', 'India is a founding member'],
  ['NDB (BRICS Bank)', '2014', 'Shanghai, China', 'First President: K. V. Kamath'],
  ['SAARC', '8 Dec 1985', 'Kathmandu, Nepal', '8 members; Dhaka Charter'],
  ['ASEAN', '8 Aug 1967', 'Jakarta, Indonesia', '10 members; Bangkok Declaration'],
  ['NATO', '4 Apr 1949', 'Brussels, Belgium', 'Collective defence alliance (Art. 5)'],
  ['WADA / NADA', '1999 / 2005', 'Montreal / New Delhi', 'NADA formed 24 Nov 2005 under Societies Act'],
  ['ISA (Int. Solar Alliance)', '2015', 'Gurugram, India', 'Only major intl. org HQ in India'],
])}

${trap('<b>NADA vs WADA:</b> WADA (World Anti-Doping Agency) = 1999, Montreal. <b>NADA (National Anti-Doping Agency, India) = 24 Nov 2005, New Delhi.</b> SSC CGL 2025 directly asked NADA’s founding year.')}

<h3 data-sec="Important Days &amp; Dates">2. Important Days &amp; Dates</h3>
${T(['Month', 'Date', 'Day / Observance', 'Theme / Origin'], [
  ['Jan', '9 Jan', 'Pravasi Bharatiya Divas', 'Gandhi returned from S. Africa (1915)'],
  ['Jan', '12 / 25 Jan', 'National Youth Day / Voters’ Day', 'Swami Vivekananda / ECI founded (1950)'],
  ['Feb', '2 / 28 Feb', 'World Wetlands Day / National Science Day', 'Ramsar 1971 / Raman Effect (1928)'],
  ['Mar', '8 / 22 Mar', 'Int. Women’s Day / World Water Day', 'UN observance / Water conservation'],
  ['Apr', '7 / 22 Apr', 'World Health Day / Earth Day', 'WHO founded / Environmental protection'],
  ['May', '1 / 31 May', 'Int. Labour Day / Anti-Tobacco Day', 'Workers’ rights / No Tobacco'],
  ['Jun', '5 / 21 Jun', 'World Environment Day / Int. Yoga Day', 'UNEP (1972) / Proposed by India (2014)'],
  ['Jul', '11 / 26 Jul', 'World Population Day / Kargil Vijay Divas', '5 billion mark (1987) / 1999 victory'],
  ['Aug', '7 / 29 Aug', 'National Javelin Day / National Sports Day', 'Neeraj Chopra gold / Major Dhyan Chand'],
  ['Sep', '5 / 16 Sep', 'Teachers’ Day / World Ozone Day', 'Dr. S. Radhakrishnan / Montreal Protocol'],
  ['Oct', '2 / 16 / 24 Oct', 'Non-Violence / Food / UN Day', 'Gandhi / FAO / UN Charter'],
  ['Nov', '14 / 26 Nov', 'Children’s Day / Constitution Day', 'J. Nehru / Constitution adopted (1949)'],
  ['Dec', '1 / 10 / 23 Dec', 'World AIDS / Human Rights / Kisan Divas', 'UNAIDS / UDHR 1948 / Ch. Charan Singh'],
])}

<h3 data-sec="Books &amp; Authors">3. Books &amp; Authors (Ancient, Modern &amp; Autobiographies)</h3>
${T(['Book / Work', 'Author', 'Category / Note'], [
  ['Arthashastra', 'Chanakya (Kautilya)', 'Ancient statecraft &amp; economics'],
  ['Indica', 'Megasthenes', 'Greek ambassador at Chandragupta’s court'],
  ['Rajatarangini', 'Kalhana', 'History of Kashmir (Sanskrit)'],
  ['Harshacharita / Kadambari', 'Banabhatta', 'Court poet of Harshavardhana'],
  ['Akbarnama / Ain-i-Akbari', 'Abul Fazl', 'Mughal administration (Persian)'],
  ['Discovery of India', 'Jawaharlal Nehru', 'Written at Ahmednagar Fort (1942–46)'],
  ['My Experiments with Truth', 'Mahatma Gandhi', 'Autobiography (orig. Gujarati)'],
  ['Wings of Fire / Ignited Minds', 'A. P. J. Abdul Kalam', 'Autobiography (co-authored with Arun Tiwari)'],
  ['India Wins Freedom', 'Maulana Abul Kalam Azad', 'Partition &amp; independence memoirs'],
  ['Playing It My Way', 'Sachin Tendulkar', 'Autobiography (with Boria Majumdar)'],
  ['The Race of My Life', 'Milkha Singh', 'Autobiography (co-authored with Sonia Sanwalka)'],
  ['A Suitable Boy / Train to Pakistan', 'Vikram Seth / Khushwant Singh', 'Classic Indian English fiction'],
  ['God of Small Things', 'Arundhati Roy', 'Booker Prize 1997'],
  ['Midnight’s Children', 'Salman Rushdie', 'Booker Prize 1981 (Booker of Bookers)'],
  ['Unfinished / Straight from the Heart', 'Priyanka Chopra / Kapil Dev', 'Modern autobiographies'],
])}

<h3 data-sec="Awards &amp; Honours">4. Awards &amp; Honours</h3>
${MAP('Indian Civilian &amp; Gallantry Award Hierarchy', `<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <text x="170" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">CIVILIAN AWARDS (1954)</text>
  <rect x="16" y="28" width="144" height="28" rx="4" fill="#4f46e5"/>
  <text x="88" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">1. Bharat Ratna</text>
  <rect x="172" y="28" width="144" height="28" rx="4" fill="#6366f1"/>
  <text x="244" y="46" text-anchor="middle" font-size="10" font-weight="600" fill="#fff">2. Padma Vibhushan</text>
  <rect x="16" y="64" width="144" height="28" rx="4" fill="#818cf8"/>
  <text x="88" y="82" text-anchor="middle" font-size="10" font-weight="600" fill="#fff">3. Padma Bhushan</text>
  <rect x="172" y="64" width="144" height="28" rx="4" fill="#a5b4fc"/>
  <text x="244" y="82" text-anchor="middle" font-size="10" font-weight="600" fill="#1e1b4b">4. Padma Shri</text>

  <line x1="340" y1="12" x2="340" y2="100" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>

  <text x="510" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">WARTIME GALLANTRY</text>
  <rect x="364" y="28" width="136" height="28" rx="4" fill="#b91c1c"/>
  <text x="432" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">1. Param Vir Chakra</text>
  <rect x="512" y="28" width="136" height="28" rx="4" fill="#dc2626"/>
  <text x="580" y="46" text-anchor="middle" font-size="10" font-weight="600" fill="#fff">2. Maha Vir Chakra</text>
  <rect x="364" y="64" width="136" height="28" rx="4" fill="#ef4444"/>
  <text x="432" y="82" text-anchor="middle" font-size="10" font-weight="600" fill="#fff">3. Vir Chakra</text>
  <rect x="512" y="64" width="136" height="28" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="580" y="82" text-anchor="middle" font-size="9.2" font-weight="600" fill="#991b1b">Peacetime: Ashoka Chakra</text>
</svg>`, 'Order of precedence: Civilian (Art. 18 compatible) and Wartime Gallantry awards.')}

${T(['Award', 'Field', 'Instituted', 'Key SSC Fact'], [
  ['Bharat Ratna', 'Highest Civilian', '1954', 'First: C. Rajagopalachari, S. Radhakrishnan, C. V. Raman'],
  ['Dada Saheb Phalke', 'Indian Cinema', '1969', 'First recipient: Devika Rani'],
  ['Jnanpith Award', 'Indian Literature', '1961', 'First: G. Sankara Kurup (Malayalam, 1965)'],
  ['Major Dhyan Chand Khel Ratna', 'Highest Sports Honour', '1991–92', 'Renamed 2021; First: Viswanathan Anand'],
  ['Arjuna / Dronacharya', 'Sports / Coaches', '1961 / 1985', 'Arjuna = athletes; Dronacharya = coaches'],
  ['Nobel Prize', '6 Fields (Peace in Oslo)', '1901', 'First Indian: Rabindranath Tagore (1913, Gitanjali)'],
  ['Magsaysay Award', 'Asia’s Nobel Prize', '1957', 'First Indian: Vinoba Bhave (1958)'],
  ['Booker Prize', 'English Fiction (UK)', '1969', 'Arundhati Roy, Kiran Desai, Aravind Adiga, Geetanjali Shree (Int.)'],
  ['Pulitzer Prize', 'Journalism &amp; Letters (US)', '1917', 'Administered by Columbia University'],
])}

<h3 data-sec="Sports: Trophies, Rules &amp; Milestones">5. Sports: Trophies, Rules &amp; Milestones</h3>
${T(['Sport', 'Major Trophies / Cups', 'Key Terminology', 'Core Rules / Dimensions'], [
  ['Basketball', 'William Jones, Federation Cup', 'Swish, Dunk, Layup, Pivot, Airball', 'FIBA: 4×10 min quarters; 24-s shot clock; 5 fouls = foul out'],
  ['Hockey', 'Dhyan Chand, Aga Khan, Sultan Azlan Shah', 'Bully, Scoop, Penalty Corner, Flick', '11 players; 4×15 min quarters; 2025 Jr WC in Chennai/Madurai'],
  ['Cricket', 'Ranji, Duleep, Deodhar, Irani, Ashes', 'LBW, Silly Point, Yorker, Chinaman', 'Pitch = 22 yards (20.12 m); 11 players'],
  ['Football', 'Santosh, Durand, Subroto, Rovers', 'Offside, Dribble, Free Kick, Header', '90 min (2×45); 11 players; Durand = oldest in Asia'],
  ['Badminton', 'Thomas (Men), Uber (Women), Sudirman', 'Smash, Drop, Let, Deuce, Rally', '21 pts best of 3 games; 13.4 × 6.1 m court'],
  ['Tennis', 'Davis (Men), Billie Jean King (Women)', 'Ace, Deuce, Love, Fault, Grand Slam', '4 Slams: Aus, French, Wimbledon, US Open'],
  ['Chess', 'World Cup, Olympiad', 'Checkmate, Stalemate, Gambit, Castling', '64 squares; FIDE HQ in Lausanne'],
  ['Wrestling / Boxing', 'World Championships', 'Pinfall, Takedown / Jab, Hook, Knock-out', 'Aman Sehrawat: Paris 2024 bronze (57 kg, youngest Indian)'],
])}

${MAP('Olympic &amp; Games Timeline (Recent SSC High-Yield)', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="36" y1="44" x2="644" y2="44" stroke="#0f172a" stroke-width="2"/>
  <circle cx="80" cy="44" r="6" fill="#2563eb"/>
  <text x="80" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">2022 CWG</text>
  <text x="80" y="64" text-anchor="middle" font-size="9" fill="#334155">Birmingham</text>
  <text x="80" y="77" text-anchor="middle" font-size="8.2" fill="#64748b">Eldhose Paul (Triple Jump)</text>

  <circle cx="250" cy="44" r="6" fill="#10b981"/>
  <text x="250" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">2022 Nat. Games</text>
  <text x="250" y="64" text-anchor="middle" font-size="9" fill="#334155">36th · Gujarat</text>
  <text x="250" y="77" text-anchor="middle" font-size="8.2" fill="#64748b">6 cities hosted</text>

  <circle cx="425" cy="44" r="6" fill="#d97706"/>
  <text x="425" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">2024 Olympics</text>
  <text x="425" y="64" text-anchor="middle" font-size="9" fill="#334155">Paris (33rd)</text>
  <text x="425" y="77" text-anchor="middle" font-size="8.2" fill="#64748b">Aman Sehrawat (57kg)</text>

  <circle cx="595" cy="44" r="6" fill="#dc2626"/>
  <text x="595" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">2025 Jr Hockey WC</text>
  <text x="595" y="64" text-anchor="middle" font-size="9" fill="#334155">Tamil Nadu, India</text>
  <text x="595" y="77" text-anchor="middle" font-size="8.2" fill="#64748b">Chennai &amp; Madurai</text>
</svg>`, 'High-yield sporting events repeatedly tested in SSC CGL 2024–2026.')}

${key('<b>Swish</b> = basketball shot passing cleanly through the hoop without touching rim or backboard. <b>FIBA</b> = 4 quarters × 10 min (total 40 min); <b>NBA</b> = 4 quarters × 12 min (total 48 min).')}

<h3 data-sec="Classical &amp; Folk Dances of India">6. Classical &amp; Folk Dances of India</h3>
${T(['Classical Dance (8 — Sangeet Natak Akademi)', 'State', 'Key Exponents / Feature'], [
  ['Bharatanatyam', 'Tamil Nadu', 'Rukmini Devi Arundale, Balasaraswati'],
  ['Kathak', 'North India (UP)', 'Birju Maharaj, Sitara Devi, Shambhu Maharaj'],
  ['Kathakali', 'Kerala', 'Elaborate green/red face makeup; all-male trad.'],
  ['Mohiniyattam', 'Kerala', 'Solo feminine dance; white &amp; gold kasavu sari'],
  ['Kuchipudi', 'Andhra Pradesh', 'Siddhendra Yogi; brass plate (Tarangam)'],
  ['Odissi', 'Odisha', 'Kelucharan Mohapatra; Tribhanga posture'],
  ['Manipuri', 'Manipur', 'Raas Leela; Pung drum'],
  ['Sattriya', 'Assam', 'Srimanta Sankardeva (15th c. Vaishnava); youngest (2000)'],
])}

${C('<b>High-Yield Folk Dances:</b> <b>Bihu</b> (Assam) · <b>Garba / Dandiya</b> (Gujarat) · <b>Ghoomar / Kalbelia</b> (Rajasthan) · <b>Bhangra / Giddha</b> (Punjab) · <b>Lavani / Tamasha</b> (Maharashtra) · <b>Yakshagana</b> (Karnataka) · <b>Chhau</b> (Odisha/Jharkhand/WB) · <b>Rouf</b> (J&amp;K) · <b>Nati</b> (Himachal) · <b>Bidesia</b> (Bihar).')}

<h3 data-sec="Firsts &amp; Superlatives (India / World)">7. Firsts &amp; Superlatives (India / World)</h3>
${bento(
  span(6, T(['First in India (Men &amp; General)', 'Name'], [
    ['First President / PM', 'Dr. Rajendra Prasad / J. Nehru'],
    ['First Chief Justice of India', 'H. J. Kania'],
    ['First Bharat Ratna (1954)', 'C. Rajagopalachari (+2)'],
    ['First Indian in Space', 'Rakesh Sharma (1984)'],
    ['First Individual Olympic Gold', 'Abhinav Bindra (2008, Shooting)'],
    ['First Field Marshal', 'Sam Manekshaw (1973)'],
    ['First Governor-General (Indep.)', 'Lord Mountbatten / C. Rajagopalachari'],
  ])),
  span(6, T(['First in India (Women)', 'Name'], [
    ['First Woman PM / President', 'Indira Gandhi / Pratibha Patil'],
    ['First Woman Governor / CM', 'Sarojini Naidu / Sucheta Kripalani'],
    ['First Woman SC Judge', 'Fathima Beevi (1989)'],
    ['First Woman to climb Everest', 'Bachendri Pal (1984)'],
    ['First Woman Olympic Medallist', 'Karnam Malleswari (2000)'],
    ['First Woman IPS / IAS', 'Kiran Bedi / Anna Rajam Malhotra'],
    ['First Woman Nobel Laureate', 'Mother Teresa (1979)'],
  ]))
)}
${T(['Superlative', 'India', 'World'], [
  ['Highest Mountain Peak', 'K2 (Godwin Austen) / Kangchenjunga', 'Mt. Everest (8,848.86 m)'],
  ['Longest River', 'Ganga (2,525 km)', 'Nile (~6,650 km; Amazon by vol.)'],
  ['Largest Freshwater Lake', 'Wular Lake (J&amp;K)', 'Lake Superior (N. America)'],
  ['Largest Saltwater Lake', 'Chilika Lake (Odisha, lagoon)', 'Caspian Sea'],
  ['Largest Desert', 'Thar Desert (Rajasthan)', 'Sahara (hot) / Antarctica (cold)'],
  ['Highest Waterfall', 'Kunchikal Falls (Karnataka)', 'Angel Falls (Venezuela)'],
  ['Longest Dam', 'Hirakud Dam (Mahanadi, Odisha)', '—'],
])}

<h3 data-sec="Capitals, Currencies, Symbols &amp; Sobriquets">8. Capitals, Currencies, Symbols &amp; Sobriquets</h3>
${T(['Country', 'Capital', 'Currency', 'Country', 'Capital', 'Currency'], [
  ['Japan', 'Tokyo', 'Yen', 'South Korea', 'Seoul', 'Won'],
  ['Bangladesh', 'Dhaka', 'Taka', 'Myanmar', 'Naypyidaw', 'Kyat'],
  ['Thailand', 'Bangkok', 'Baht', 'Indonesia', 'Jakarta', 'Rupiah'],
  ['UAE', 'Abu Dhabi', 'Dirham', 'Saudi Arabia', 'Riyadh', 'Riyal'],
  ['UK', 'London', 'Pound', 'Russia', 'Moscow', 'Ruble'],
  ['Brazil', 'Brasilia', 'Real', 'South Africa', 'Pretoria / Cape Town', 'Rand'],
])}

${bento(
  span(6, DEF('National Symbols of India', '<b>Flag:</b> Tiranga (3:2; Pingali Venkayya) · <b>Emblem:</b> Lion Capital, Sarnath (adopted 26 Jan 1950) · <b>Anthem:</b> Jana Gana Mana (R. Tagore, 52 sec) · <b>Song:</b> Vande Mataram (Bankim C. Chatterjee) · <b>Animal:</b> Royal Bengal Tiger · <b>Bird:</b> Peacock · <b>Aquatic:</b> Gangetic Dolphin · <b>River:</b> Ganga.')),
  span(6, DEF('Top Sobriquets &amp; Epithets', '<b>Bard of Brahmaputra:</b> Dr. Bhupen Hazarika · <b>Iron Man:</b> Sardar Patel · <b>Nightingale of India:</b> Sarojini Naidu · <b>Punjab Kesari:</b> Lala Lajpat Rai · <b>Deshbandhu:</b> C. R. Das · <b>Missile Man:</b> A. P. J. Abdul Kalam · <b>Flying Sikh:</b> Milkha Singh · <b>Little Master:</b> Sunil Gavaskar.'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Sobriquet / Epithet (SSC CGL 2026)', 'Dr. Bhupen Hazarika is famously known by which title, reflecting his deep connection to Assam?', '<b>Bard of Brahmaputra (Sudhakantha).</b> He was a legendary Assamese singer, lyricist, and filmmaker honoured with the Bharat Ratna posthumously in 2019.')}
${ex('2. Basketball Rule (SSC CGL 2026)', 'In a standard FIBA international basketball game, how many quarters are played and how long is each quarter?', '<b>4 quarters of 10 minutes each</b> (40 minutes total, excluding overtime). Shot clock = 24 seconds; 5 personal fouls = foul out. Do not confuse with NBA (4 × 12 min).')}
${ex('3. Organisations &amp; Founding Year (SSC CGL 2025)', 'In which year was the National Anti-Doping Agency (NADA) of India formed?', '<b>2005</b> (24 November 2005), registered under the Societies Registration Act of 1860, HQ New Delhi. Contrast with WADA (1999, Montreal).')}
${ex('4. Sports Milestone (SSC CGL 2025)', 'Who won India’s first gold medal in athletics at the Commonwealth Games (CWG) 2022 in Birmingham?', '<b>Eldhose Paul</b> in Men’s Triple Jump (17.03 m). Abdulla Aboobacker won silver in the same event.')}
${ex('5. Sports Hosting (SSC CGL 2026)', 'Where did India host the 2025 Men’s FIH Hockey Junior World Cup?', '<b>Tamil Nadu (Chennai and Madurai)</b> in November–December 2025. Always track host cities and months for recent FIH/ICC/National Games events.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Rapid-fire SSC Static GK Check', [
  'HQ clusters mastered: Geneva (WHO/ILO/WTO), Vienna (IAEA/OPEC/UNIDO), Rome (FAO/WFP), Paris (UNESCO/OECD), DC (IMF/WB).',
  'Distinguish NADA (2005, New Delhi) vs WADA (1999, Montreal) and FIBA (4×10 min) vs NBA (4×12 min).',
  'All 8 classical dances paired with states + 10 major folk dances.',
  'Bharat Ratna hierarchy (1954) &amp; wartime gallantry (PVC → MVC → VC) verified.',
  'Key Indian &amp; world superlatives (Hirakud, Wular, Chilika, Kunchikal, Angel Falls) locked in.',
  'Top sobriquets checked: Bhupen Hazarika = Bard of Brahmaputra; C. R. Das = Deshbandhu.',
])}
{{CTA}}`
