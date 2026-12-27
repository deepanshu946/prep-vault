import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield SSC revision for Modern Indian History (1757–1947): European arrival, Acts, Governors-General, 1857, reforms, tribal revolts, INC, Gandhian era, revolutionaries & press.',
  refs: ['Spectrum: A Brief History of Modern India', 'NCERT Class VIII & XII Themes in Indian History', 'SSC CGL/CHSL PYQs 2017–2026'],
  scope: 'European arrival · Constitutional developments (1773–1947) · Governors-General & Viceroys · Revolt of 1857 · Socio-religious reforms · Tribal & peasant revolts · INC sessions · Gandhian era · Revolutionary groups · Newspapers & journals',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '451 total · european-arrival (379), reform-movements (23), constitutional-developments (22), gandhian-era (12), indian-national-congress (9), revolt-of-1857 (6)'],
  ['High-yield focus', 'Tribal & regional revolts (Kol, Rampa, Tana Bhagat, Naga/Gaidinliu), Subsidiary Alliance, Curzon reforms, Acts 1773–1947, INC sessions, newspapers'],
  ['Frequent traps', 'Confusing Governor-General of Bengal vs India vs Viceroy; mixing up 1909/1919/1935 Act provisions; misattributing reform founders & newspapers'],
])}

${MAP(
  'Modern Indian History Concept Map (1757–1947)',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Modern Indian History Concept Map">
    <defs>
      <marker id="hm-arrow1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="8" y="20" width="120" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
    <text x="68" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">1. Expansion</text>
    <text x="68" y="58" text-anchor="middle" font-size="9.5" fill="#0369a1">1757–1856</text>

    <rect x="148" y="20" width="120" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="208" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">2. 1857 Revolt</text>
    <text x="208" y="58" text-anchor="middle" font-size="9.5" fill="#991b1b">Crown Rule 1858</text>

    <rect x="288" y="20" width="120" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="348" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">3. Awakening</text>
    <text x="348" y="58" text-anchor="middle" font-size="9.5" fill="#92400e">Reforms · INC 1885</text>

    <rect x="428" y="20" width="120" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="488" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">4. Mass Era</text>
    <text x="488" y="58" text-anchor="middle" font-size="9.5" fill="#166534">1915–1942</text>

    <rect x="568" y="20" width="104" height="52" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="620" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">5. Freedom</text>
    <text x="620" y="58" text-anchor="middle" font-size="9.5" fill="#5b21b6">1945–1947</text>

    <line x1="128" y1="46" x2="146" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#hm-arrow1)"/>
    <line x1="268" y1="46" x2="286" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#hm-arrow1)"/>
    <line x1="408" y1="46" x2="426" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#hm-arrow1)"/>
    <line x1="548" y1="46" x2="566" y2="46" stroke="#475569" stroke-width="1.5" marker-end="url(#hm-arrow1)"/>

    <rect x="40" y="96" width="185" height="44" rx="7" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
    <text x="132" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Constitutional Acts</text>
    <text x="132" y="129" text-anchor="middle" font-size="9" fill="#475569">1773 · 1833 · 1858 · 1909 · 1919 · 1935</text>

    <rect x="248" y="96" width="185" height="44" rx="7" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
    <text x="340" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Tribal &amp; Peasant Uprisings</text>
    <text x="340" y="129" text-anchor="middle" font-size="9" fill="#475569">Kol · Santhal · Munda · Rampa · Tana</text>

    <rect x="456" y="96" width="185" height="44" rx="7" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
    <text x="548" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Revolutionaries &amp; Press</text>
    <text x="548" y="129" text-anchor="middle" font-size="9" fill="#475569">HRA · HSRA · Ghadar · INA · Journals</text>
  </svg>`,
  'Five chronological pillars plus three cross-cutting themes tested heavily across SSC CGL & CHSL.'
)}

<h3 data-sec="European Arrival & British Expansion">1. European Arrival & British Expansion (1498–1856)</h3>
${C('European trading companies arrived in the exact order: <strong>Portuguese (1498) → Dutch (1602) → British (1600 charter, 1608 Surat) → Danes (1616) → French (1664)</strong>. The British defeated the French in the three Carnatic Wars (1746–63), especially <strong>Battle of Wandiwash (1760)</strong>, and secured Bengal via <strong>Plassey (1757)</strong> and <strong>Buxar (1764)</strong>.')}
${T(
  ['Event / Battle', 'Year', 'Key Parties', 'Outcome / Significance'],
  [
    ['Vasco da Gama at Calicut', '1498', 'Portuguese · Zamorin', 'First direct sea route from Europe to India'],
    ['Battle of Plassey', '1757', 'Clive vs Siraj-ud-Daulah', 'Mir Jafar betrayed Nawab; British political foothold in Bengal'],
    ['Battle of Wandiwash', '1760', 'Eyre Coote vs Lally', 'Ended French political ambitions in India'],
    ['Battle of Buxar', '1764', 'Munro vs Mir Qasim + Shuja + Shah Alam II', 'Treaty of Allahabad (1765) granted Diwani rights of Bengal, Bihar, Odisha'],
    ['Third Battle of Panipat', '1761', 'Marathas vs Ahmad Shah Abdali', 'Shattered Maratha supremacy; paved way for British expansion'],
    ['Anglo-Mysore Wars (4)', '1767–99', 'Haider Ali / Tipu Sultan vs British', 'Tipu died at Seringapatam (1799) under Wellesley'],
    ['Subsidiary Alliance', '1798', 'Lord Wellesley', 'First state: Hyderabad (1798); Mysore, Tanjore, Awadh, Peshwa followed'],
    ['Doctrine of Lapse', '1848–56', 'Lord Dalhousie', 'First: Satara (1848); Sambalpur, Jhansi (1853), Nagpur (1854)'],
  ]
)}
${key('<strong>Subsidiary Alliance conditions:</strong> (1) Allied ruler keeps a British contingent at his own expense; (2) Accepts a British Resident at court; (3) Cannot negotiate or ally with any other European/Indian power without British consent; (4) British promise protection against external/internal threats. <strong>Note:</strong> British did <em>not</em> demand formal annexation under Subsidiary Alliance (unlike Doctrine of Lapse).')}

<h3 data-sec="Constitutional Developments (1773–1947)">2. Constitutional Developments (1773–1947)</h3>
${C('SSC repeatedly asks which Act created a specific office, court, or electoral system. Memorise the exact ladder of transitions: <strong>Governor of Bengal → Governor-General of Bengal (1773) → Governor-General of India (1833) → Viceroy of India (1858)</strong>.')}
${T(
  ['Act / Plan', 'Year', 'Key Provisions (High-Yield for SSC)'],
  [
    ['Regulating Act', '1773', 'First Parliamentary control; Governor-General of Bengal (Warren Hastings); Supreme Court at Calcutta (1774)'],
    ['Pitt’s India Act', '1784', 'Dual control: Board of Control (political) + Court of Directors (commercial); British possessions called "British India"'],
    ['Charter Act', '1813', 'Ended EIC trade monopoly (except tea & China); ₹1 lakh/yr for Indian education; Christian missionaries allowed'],
    ['Charter Act', '1833', 'Centralisation peak: Governor-General of India (Lord William Bentinck); ended EIC commercial role completely'],
    ['Charter Act', '1853', 'Open competition for ICS (Macaulay Committee 1854); separated legislative & executive functions'],
    ['Govt of India Act', '1858', 'End of EIC rule; Crown Rule; Secretary of State for India (cabinet); Viceroy of India (Lord Canning)'],
    ['Indian Councils Act', '1861', 'Portfolio system (Canning); restored legislative powers to Bombay & Madras; Ordinance power to Viceroy'],
    ['Indian Councils Act (Morley–Minto)', '1909', '<strong>Separate electorates</strong> for Muslims; Satyendra Prasad Sinha first Indian on Viceroy’s Executive Council'],
    ['Govt of India Act (Montagu–Chelmsford)', '1919', '<strong>Dyarchy in Provinces</strong> (transferred vs reserved); bicameralism at Centre; Public Service Commission (1926)'],
    ['Govt of India Act', '1935', 'Abolished provincial dyarchy, introduced <strong>provincial autonomy</strong>; dyarchy at Centre; Federal Court (1937); RBI (1935); All-India Federation (proposed)'],
    ['Cabinet Mission Plan', '1946', '3-tier grouping (A, B, C); Constituent Assembly formed; <strong>Gopinath Bordoloi</strong> opposed Group C grouping to keep Assam in India'],
    ['Indian Independence Act', '1947', 'Partition into India & Pakistan (15 Aug 1947); ended British paramountcy; Constituent Assembly became sovereign'],
  ]
)}
${trap('Do NOT confuse <strong>Dyarchy in Provinces (1919 Act)</strong> with <strong>Provincial Autonomy + Dyarchy at Centre (1935 Act)</strong>. Also remember: <strong>1909 = separate electorates for Muslims</strong>; 1919 extended it to Sikhs, Anglo-Indians, Indian Christians & Europeans.')}

${MAP(
  'Constitutional Ladder: 1773 → 1947',
  `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Constitutional Evolution Timeline">
    <line x1="30" y1="60" x2="650" y2="60" stroke="#334155" stroke-width="3"/>
    <circle cx="55" cy="60" r="8" fill="#0284c7"/>
    <text x="55" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">1773</text>
    <text x="55" y="84" text-anchor="middle" font-size="9" fill="#334155">GG Bengal</text>
    <text x="55" y="96" text-anchor="middle" font-size="8.5" fill="#64748b">SC Calcutta</text>

    <circle cx="155" cy="60" r="8" fill="#0284c7"/>
    <text x="155" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">1833</text>
    <text x="155" y="84" text-anchor="middle" font-size="9" fill="#334155">GG India</text>
    <text x="155" y="96" text-anchor="middle" font-size="8.5" fill="#64748b">Bentinck</text>

    <circle cx="255" cy="60" r="8" fill="#dc2626"/>
    <text x="255" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">1858</text>
    <text x="255" y="84" text-anchor="middle" font-size="9" fill="#334155">Viceroy</text>
    <text x="255" y="96" text-anchor="middle" font-size="8.5" fill="#64748b">Crown Rule</text>

    <circle cx="355" cy="60" r="8" fill="#d97706"/>
    <text x="355" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">1909</text>
    <text x="355" y="84" text-anchor="middle" font-size="9" fill="#334155">Morley-Minto</text>
    <text x="355" y="96" text-anchor="middle" font-size="8.5" fill="#64748b">Sep. Elect.</text>

    <circle cx="455" cy="60" r="8" fill="#d97706"/>
    <text x="455" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">1919</text>
    <text x="455" y="84" text-anchor="middle" font-size="9" fill="#334155">Mont-Ford</text>
    <text x="455" y="96" text-anchor="middle" font-size="8.5" fill="#64748b">Prov. Dyarchy</text>

    <circle cx="550" cy="60" r="8" fill="#16a34a"/>
    <text x="550" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">1935</text>
    <text x="550" y="84" text-anchor="middle" font-size="9" fill="#334155">GOI Act</text>
    <text x="550" y="96" text-anchor="middle" font-size="8.5" fill="#64748b">Prov. Auton.</text>

    <circle cx="630" cy="60" r="8" fill="#7c3aed"/>
    <text x="630" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">1947</text>
    <text x="630" y="84" text-anchor="middle" font-size="9" fill="#334155">Indep. Act</text>
    <text x="630" y="96" text-anchor="middle" font-size="8.5" fill="#64748b">Sovereign</text>
  </svg>`,
  'Milestone Acts from East India Company regulation to complete independence.'
)}

<h3 data-sec="Governors-General & Viceroys">3. Key Governors-General & Viceroys</h3>
${MATRIX(
  ['Title & Name', 'Tenure', 'Signature Policies / Events'],
  [
    ['Warren Hastings (GG Bengal)', '1773–85', 'Abolished Dual Govt; Regulating Act 1773; Asiatic Society of Bengal (1784); First Anglo-Maratha War'],
    ['Lord Cornwallis', '1786–93', 'Permanent Settlement (Bengal, 1793); Father of Civil Services in India; Cornwallis Code'],
    ['Lord Wellesley', '1798–1805', 'Subsidiary Alliance (1798); Fort William College (1800); defeat of Tipu Sultan (1799)'],
    ['Lord William Bentinck', '1828–35', 'First GG of India (1833); Abolition of Sati (1829); suppression of Thuggee; Macaulay’s Minute (1835)'],
    ['Lord Dalhousie', '1848–56', 'Doctrine of Lapse; First Railway (1853, Bombay–Thane); Telegraph; Wood’s Despatch (1854); PWD'],
    ['Lord Canning', '1856–62', 'Revolt of 1857; First Viceroy of India (1858); Portfolio System; Indian Penal Code (1860)'],
    ['Lord Lytton', '1876–80', 'Vernacular Press Act (1878); Arms Act (1878); Delhi Durbar (1877); Second Afghan War'],
    ['Lord Ripon', '1880–84', 'Father of Local Self-Govt (1882); repealed Vernacular Press Act; First regular Census (1881); Ilbert Bill controversy'],
    ['Lord Curzon', '1899–1905', '<strong>Partition of Bengal (1905)</strong>; Indian Universities Act (1904); Official Secrets Act (1904); ASI expansion'],
    ['Lord Hardinge II', '1910–16', 'Annulment of Bengal Partition (1911); Capital shifted Calcutta → Delhi (1911); BHU founded (1916)'],
    ['Lord Chelmsford', '1916–21', 'Rowlatt Act (1919); Jallianwala Bagh (1919); Mont-Ford Reforms (1919); Non-Cooperation launch'],
    ['Lord Irwin', '1926–31', 'Simon Commission (1928); Lahore Session (1929); Dandi March (1930); Gandhi–Irwin Pact (1931)'],
    ['Lord Mountbatten', '1947–48', 'Last Viceroy; 3 June Plan (Partition); first Governor-General of independent India (C. Rajagopalachari = first Indian)'],
  ]
)}

<h3 data-sec="Revolt of 1857">4. Revolt of 1857 (First War of Independence)</h3>
${C('Triggered by the greased Enfield rifle cartridges (Mangal Pandey at Barrackpore, 29 March 1857), the mutiny began at <strong>Meerut on 10 May 1857</strong> and proclaimed Mughal emperor <strong>Bahadur Shah II</strong> at Delhi.')}
${T(
  ['Center', 'Indian Leader(s)', 'British Suppressor'],
  [
    ['Delhi', 'Bahadur Shah II · Bakht Khan', 'John Nicholson · Hudson'],
    ['Kanpur', 'Nana Saheb · Tantia Tope', 'Sir Colin Campbell'],
    ['Lucknow', 'Begum Hazrat Mahal · Birjis Qadir', 'Sir Colin Campbell · Henry Lawrence'],
    ['Jhansi / Gwalior', 'Rani Lakshmibai · Tantia Tope', 'Hugh Rose'],
    ['Bihar (Jagdishpur)', 'Kunwar Singh', 'William Taylor · Vincent Eyre'],
    ['Bareilly', 'Khan Bahadur Khan', 'Sir Colin Campbell'],
    ['Allahabad', 'Liaquat Ali', 'Colonel Neill'],
  ]
)}
${key('<strong>Consequences:</strong> GOI Act 1858 abolished EIC rule; Queen’s Proclamation promised no further annexations; Peel Commission restructured army (higher European-to-Indian ratio); British shifted to "Divide and Rule".')}

<h3 data-sec="Socio-Religious Reform Movements">5. Socio-Religious Reform Movements</h3>
${T(
  ['Organisation / Movement', 'Year', 'Founder(s)', 'Core Idea / Key Fact'],
  [
    ['Atmiya Sabha / Brahmo Samaj', '1815 / 1828', 'Raja Ram Mohan Roy', 'Monotheism; anti-Sati (1829); anti-idol worship; father of Indian Renaissance'],
    ['Tattvabodhini Sabha', '1839', 'Debendranath Tagore', 'Propagated Ram Mohan Roy’s ideas'],
    ['Arya Samaj', '1875 (Bombay)', 'Swami Dayananda Saraswati', '"Go back to the Vedas"; Shuddhi movement; <em>Satyarth Prakash</em>'],
    ['Prarthana Samaj', '1867 (Bombay)', 'Atmaram Pandurang (M.G. Ranade)', 'Monotheism, caste reform, widow remarriage'],
    ['Satyashodhak Samaj', '1873 (Pune)', 'Jyotirao Phule', 'Anti-caste movement; <em>Gulamgiri</em>; first girls’ school in Pune (1848)'],
    ['Ramakrishna Mission', '1897', 'Swami Vivekananda', 'Service to humanity; Chicago Parliament of Religions (1893)'],
    ['Theosophical Society', '1875 (NY) / 1882 (Adyar)', 'Blavatsky & Olcott (Annie Besant)', 'Universal brotherhood; revival of ancient Indian wisdom'],
    ['Aligarh Movement', '1875', 'Sir Syed Ahmad Khan', 'MAO College (1875 → AMU 1920); modern education for Muslims'],
    ['Self-Respect Movement', '1925 (Tamil Nadu)', 'E.V. Ramasamy (Periyar)', 'Anti-Brahmin, rationalist, social equality'],
    ['Young Bengal Movement', '1820s', 'Henry Vivian Derozio', 'Radical rationalism & free thinking at Hindu College, Calcutta'],
  ]
)}

<h3 data-sec="Tribal & Peasant Revolts">6. Tribal & Peasant Revolts (High-Yield PYQ Zone)</h3>
${C('SSC 2024–2026 papers heavily test regional tribal leaders and their modern-day states. Keep this exact mapping locked in memory.')}
${T(
  ['Revolt / Movement', 'Period', 'Region / Modern State', 'Key Leader(s)'],
  [
    ['Sanyasi Rebellion', '1763–1800', 'Bengal', 'Majnu Shah · Debi Chaudhurani (<em>Anandamath</em>)'],
    ['Kol Revolt', '1831–32', 'Chotanagpur (Jharkhand)', '<strong>Buddhu Bhagat</strong> · Joa Bhagat'],
    ['Santhal Rebellion (Hul)', '1855–56', 'Rajmahal Hills (Jharkhand/Bihar)', '<strong>Sidhu & Kanhu</strong> Murmu'],
    ['Munda Ulgulan', '1899–1900', 'Chotanagpur (Jharkhand)', '<strong>Birsa Munda</strong> (Dharti Aaba)'],
    ['Tana Bhagat Movement', '1914', 'Chotanagpur (Jharkhand)', '<strong>Jatra Bhagat</strong> (Oraon tribe · non-violent)'],
    ['Rampa Rebellion', '1922–24', '<strong>Andhra Pradesh</strong> (Godavari)', '<strong>Alluri Sitarama Raju</strong>'],
    ['Heraka / Naga Rebellion', '1930s', 'Northeast (<strong>Manipur / Nagaland</strong>)', '<strong>Rani Gaidinliu</strong> · Haipou Jadonang'],
    ['Indigo Revolt', '1859–60', 'Bengal (Nadia)', 'Digambar & Bishnu Biswas (<em>Nil Darpan</em>)'],
    ['Champaran / Kheda / Bardoli', '1917 / 1918 / 1928', 'Bihar / Gujarat / Gujarat', 'Gandhi / Gandhi & Patel / Vallabhbhai Patel'],
  ]
)}

<h3 data-sec="INC Sessions (1885–1946)">7. Important Indian National Congress Sessions</h3>
${C('INC was founded in <strong>December 1885 at Bombay</strong> by retired ICS officer <strong>A.O. Hume</strong>, with <strong>W.C. Bonnerjee</strong> presiding over 72 delegates.')}
${T(
  ['Year', 'Place', 'President', 'Landmark Decision / First'],
  [
    ['1885', 'Bombay', 'W.C. Bonnerjee', 'First session (72 delegates)'],
    ['1886', 'Calcutta', 'Dadabhai Naoroji', 'First Parsi president (also 1893, 1906)'],
    ['1887', 'Madras', 'Badruddin Tyabji', 'First <strong>Muslim</strong> president'],
    ['1888', 'Allahabad', 'George Yule', 'First <strong>European/British</strong> president'],
    ['1906', 'Calcutta', 'Dadabhai Naoroji', 'First use of word <strong>"Swaraj"</strong>'],
    ['1907', 'Surat', 'Rash Behari Ghosh', '<strong>Surat Split</strong> (Moderates vs Extremists)'],
    ['1916', 'Lucknow', 'A.C. Mazumdar', '<strong>Lucknow Pact</strong> (INC–Muslim League); Extremists rejoined'],
    ['1917', 'Calcutta', 'Annie Besant', 'First <strong>woman</strong> president'],
    ['1924', 'Belgaum', 'Mahatma Gandhi', '<strong>Only session</strong> presided by Gandhi'],
    ['1925', 'Kanpur', 'Sarojini Naidu', 'First <strong>Indian woman</strong> president'],
    ['1929', 'Lahore', 'Jawaharlal Nehru', '<strong>Purna Swaraj</strong> resolution; 26 Jan 1930 Independence Day'],
    ['1931', 'Karachi', 'Vallabhbhai Patel', 'Fundamental Rights & National Economic Programme'],
    ['1938', 'Haripura', 'Subhas Chandra Bose', 'National Planning Committee formed'],
  ]
)}

<h3 data-sec="Gandhian Era (1915–1942)">8. Gandhian Era & Mass Movements</h3>
${TIMELINE([
  ['1915', 'Return from South Africa', '9 Jan celebrated as Pravasi Bharatiya Divas.'],
  ['1917–18', 'Champaran · Ahmedabad · Kheda', 'First Civil Disobedience (1917), Hunger Strike (1918), Non-Cooperation (1918).'],
  ['1919', 'Rowlatt Satyagraha & Jallianwala Bagh', '13 April 1919 (General Dyer); Gandhi returned Kaiser-i-Hind medal.'],
  ['1920–22', 'Non-Cooperation & Khilafat', 'Called off after <strong>Chauri Chaura (4 Feb 1922)</strong> violence in Gorakhpur.'],
  ['1930–34', 'Civil Disobedience & Dandi March', '12 Mar–6 Apr 1930 (78 followers, 240 miles); Gandhi–Irwin Pact (1931); Poona Pact (1932).'],
  ['1942', 'Quit India Movement (August Kranti)', '8 Aug 1942, Bombay: "Do or Die". <strong>Matangini Hazra</strong> (73, Tamluk, Bengal) shot dead holding the tricolour.'],
])}

${MAP(
  'Freedom Struggle Mass Phase Flow (1919–1947)',
  `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gandhian Mass Phase Flow">
    <defs>
      <marker id="hm-arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
      </marker>
    </defs>
    <rect x="8" y="16" width="100" height="46" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
    <text x="58" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">1919</text>
    <text x="58" y="51" text-anchor="middle" font-size="9" fill="#166534">Rowlatt / Bagh</text>

    <rect x="122" y="16" width="100" height="46" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
    <text x="172" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">1920–22</text>
    <text x="172" y="51" text-anchor="middle" font-size="9" fill="#166534">NCM / Khilafat</text>

    <rect x="236" y="16" width="100" height="46" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <text x="286" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">1928–29</text>
    <text x="286" y="51" text-anchor="middle" font-size="9" fill="#92400e">Simon · Lahore</text>

    <rect x="350" y="16" width="100" height="46" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
    <text x="400" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">1930–34</text>
    <text x="400" y="51" text-anchor="middle" font-size="9" fill="#0369a1">Dandi / CDM</text>

    <rect x="464" y="16" width="100" height="46" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
    <text x="514" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">1942</text>
    <text x="514" y="51" text-anchor="middle" font-size="9" fill="#991b1b">Quit India</text>

    <rect x="578" y="16" width="94" height="46" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
    <text x="625" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">1946–47</text>
    <text x="625" y="51" text-anchor="middle" font-size="9" fill="#5b21b6">Cabinet / Indep.</text>

    <line x1="108" y1="39" x2="120" y2="39" stroke="#15803d" stroke-width="1.4" marker-end="url(#hm-arrow2)"/>
    <line x1="222" y1="39" x2="234" y2="39" stroke="#15803d" stroke-width="1.4" marker-end="url(#hm-arrow2)"/>
    <line x1="336" y1="39" x2="348" y2="39" stroke="#15803d" stroke-width="1.4" marker-end="url(#hm-arrow2)"/>
    <line x1="450" y1="39" x2="462" y2="39" stroke="#15803d" stroke-width="1.4" marker-end="url(#hm-arrow2)"/>
    <line x1="564" y1="39" x2="576" y2="39" stroke="#15803d" stroke-width="1.4" marker-end="url(#hm-arrow2)"/>

    <rect x="90" y="78" width="500" height="36" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1"/>
    <text x="340" y="99" text-anchor="middle" font-size="9.5" fill="#1e293b">Key Pacts: Lucknow (1916) · Gandhi-Irwin (1931) · Poona (1932) · Simla (1945) · 3 June Plan (1947)</text>
  </svg>`,
  'Chronological flow of the mass national movement and major constitutional pacts.'
)}

<h3 data-sec="Revolutionary Groups & Press">9. Revolutionary Groups & Key Newspapers</h3>
${bento(
  span(6, T(
    ['Organisation', 'Year / Place', 'Founder(s)'],
    [
      ['Abhinav Bharat', '1904 · Pune', 'V.D. Savarkar'],
      ['Anushilan Samiti', '1902 · Bengal', 'P. Mitra · Barindra Ghosh'],
      ['Ghadar Party', '1913 · San Francisco', 'Lala Hardayal · Sohan Singh Bhakna'],
      ['HRA', '1924 · Kanpur', 'Sachin Sanyal · Ram Prasad Bismil'],
      ['HSRA', '1928 · Delhi', 'Bhagat Singh · Chandrashekhar Azad'],
      ['Forward Bloc / INA', '1939 / 1942–43', 'Subhas Chandra Bose (Azad Hind)'],
    ]
  )),
  span(6, T(
    ['Newspaper / Journal', 'Editor / Founder'],
    [
      ['Bengal Gazette (1780)', 'James Augustus Hicky (1st in India)'],
      ['Samvad Kaumudi / Mirat-ul-Akbar', 'Raja Ram Mohan Roy'],
      ['Kesari (Marathi) & Mahratta (Eng.)', 'Bal Gangadhar Tilak'],
      ['Young India & Harijan', 'Mahatma Gandhi'],
      ['Al-Hilal', 'Maulana Abul Kalam Azad'],
      ['New India & Commonweal', 'Annie Besant'],
    ]
  ))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Subsidiary Alliance (SSC CGL 2026 Tier-II)',
  'Which of the following was NOT a condition of Lord Wellesley’s Subsidiary Alliance system (1798–1805)?',
  'Allied rulers had to maintain a British armed contingent at their own expense, accept a British Resident, and surrender foreign relations to the Company. The British <strong>did not</strong> formally annex the state’s territory under this system — direct annexation on failure of a natural heir was <strong>Doctrine of Lapse</strong> (Dalhousie, 1848).'
)}
${ex(
  '2. Tribal & Regional Leaders (SSC CGL 2025 Tier-I)',
  'Match the leader to the revolt and modern-day state: (a) Buddhu Bhagat, (b) Alluri Sitarama Raju, (c) Jatra Bhagat, (d) Rani Gaidinliu.',
  '<strong>(a) Buddhu Bhagat</strong> → Kol Revolt (1831–32), Jharkhand · <strong>(b) Alluri Sitarama Raju</strong> → Rampa Rebellion (1922–24), Andhra Pradesh · <strong>(c) Jatra Bhagat</strong> → Tana Bhagat Movement (1914, Oraon), Jharkhand · <strong>(d) Rani Gaidinliu</strong> → Heraka/Naga Rebellion (1930s), Manipur/Nagaland.'
)}
${ex(
  '3. Lord Curzon’s Policies (SSC CGL 2025 Tier-I)',
  'Which policy of Lord Curzon (1899–1905) was primarily intended to strengthen British political control rather than reform?',
  '<strong>Partition of Bengal (1905)</strong> — officially justified as administrative convenience, it was actually aimed at weakening the nationalist hub of Bengal along communal lines. (His other control-heavy measures: Official Secrets Act 1904, Indian Universities Act 1904.)'
)}
${ex(
  '4. Gandhian Era Heroines (SSC CGL 2025 Tier-I)',
  'Why is Matangini Hazra remembered in Indian history?',
  'During the <strong>Quit India Movement (1942)</strong>, 73-year-old Matangini Hazra led a procession in <strong>Tamluk (Midnapore, Bengal)</strong> to capture the local police station. She was shot multiple times by British police yet kept holding the Indian tricolour aloft chanting <em>Vande Mataram</em>.'
)}
${ex(
  '5. Cabinet Mission Plan & Assam (SSC CGL 2025 Tier-I)',
  'How did Lokpriya Gopinath Bordoloi prevent Assam from being merged into East Pakistan under the Cabinet Mission Plan (1946)?',
  'He strongly opposed the Cabinet Mission’s <strong>compulsory grouping scheme (Group C: Bengal + Assam)</strong>, securing Mahatma Gandhi’s support and passing a resolution in the Assam Legislative Assembly insisting on provincial opt-out rights, keeping Assam in India.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Must-recall facts before the exam', [
  'European arrival order: Portuguese (1498) → Dutch → British → Danes → French.',
  'Transition ladder: GG Bengal (1773, Hastings) → GG India (1833, Bentinck) → Viceroy (1858, Canning) → last Viceroy (Mountbatten).',
  'Acts quick check: 1909 = Muslim separate electorates · 1919 = Provincial dyarchy · 1935 = Provincial autonomy + RBI + Federal Court.',
  '1857 centers: Delhi (Bahadur Shah II), Kanpur (Nana Saheb), Lucknow (Begum Hazrat Mahal), Jhansi (Rani Lakshmibai), Bihar (Kunwar Singh).',
  'Tribal quartet: Kol = Buddhu Bhagat · Santhal = Sidhu–Kanhu · Munda = Birsa · Rampa = Alluri Sitarama Raju (AP) · Tana Bhagat = Oraon (Jharkhand).',
  'INC firsts: 1st Muslim (Tyabji, 1887) · 1st British (George Yule, 1888) · 1st Woman (Annie Besant, 1917) · 1st Indian Woman (Sarojini Naidu, 1925) · Gandhi only (Belgaum, 1924).',
  'Key dates: Partition of Bengal 1905 · Surat Split 1907 · Jallianwala Bagh 13 Apr 1919 · Chauri Chaura 4 Feb 1922 · Dandi March 12 Mar 1930 · Quit India 8 Aug 1942.',
])}
{{CTA}}`
