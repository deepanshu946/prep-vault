import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Indian Economy Before 1950: Colonial land revenue systems (Zamindari / Permanent Settlement 1793, Ryotwari, Mahalwari), Drain of Wealth (Dadabhai Naoroji, R.C. Dutt), Deindustrialisation, commercialization of agriculture, railways & foreign trade, early national income estimates (Naoroji, V.K.R.V. Rao), and demographic transition (1921 Great Divide).',
  refs: ['Tirthankar Roy — The Economic History of India 1857–2010', 'Uma Kapila — Indian Economy Since Independence', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Colonial economy, Permanent Settlement Act 1793 (Zamindari), Ryotwari & Mahalwari land tenures, Drain of Wealth & Home Charges, deindustrialisation & artisan decline, commercialization of agriculture & famines, railways (Old Guarantee System) & export-import structure, early national income estimates (Naoroji, Findlay Shirras, V.K.R.V. Rao), demographic profile & 1921 Year of Great Divide, managing agency system & early modern industries',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '3 (2 MCQ · 1 MSQ · 0 NAT)'],
  ['Weightage', 'High-accuracy factual Indian Economy unit (~1–2% of JAM EN)'],
  ['Top Subtopics', 'Colonial Economy: Land Tenures, Drain of Wealth, Deindustrialisation, Demographics (3)'],
  ['Frequent Traps', 'Permanent Settlement 1793 (Cornwallis, Bengal) vs Ryotwari (Munro, Madras) · 1921 Great Divide · V.K.R.V. Rao first scientific NI'],
])}

${MAP('Big-Picture Concept Map — Colonial Indian Economy (1757–1947)', `<svg id="ib50-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ib50-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="148" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="82" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">1. Agrarian Structure</text>
  <text x="82" y="58" text-anchor="middle" font-size="8.8" fill="#78350f">Zamindari (1793, 19%)</text>
  <text x="82" y="74" text-anchor="middle" font-size="8.8" fill="#78350f">Ryotwari (1820, 51%)</text>
  <text x="82" y="90" text-anchor="middle" font-size="8.8" fill="#78350f">Mahalwari (1822, 30%)</text>
  <text x="82" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be123c">Commercialization</text>

  <line x1="156" y1="74" x2="178" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ib50-arr)"/>

  <rect x="182" y="20" width="154" height="108" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="259" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">2. Deindustrialisation</text>
  <text x="259" y="58" text-anchor="middle" font-size="8.8" fill="#881337">Charter Act 1813</text>
  <text x="259" y="74" text-anchor="middle" font-size="8.8" fill="#881337">One-way free trade</text>
  <text x="259" y="90" text-anchor="middle" font-size="8.8" fill="#881337">Handicrafts collapse</text>
  <text x="259" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#9f1239">Labour pushed to land</text>

  <line x1="336" y1="74" x2="358" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ib50-arr)"/>

  <rect x="362" y="20" width="150" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="437" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">3. Drain &amp; Railways</text>
  <text x="437" y="58" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Naoroji (1867, 1901)</text>
  <text x="437" y="74" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Export surplus → UK</text>
  <text x="437" y="90" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Home Charges &amp; 5% guar.</text>
  <text x="437" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">Railways (1853)</text>

  <line x1="512" y1="74" x2="534" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ib50-arr)"/>

  <rect x="538" y="20" width="134" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="605" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">4. Macro &amp; Demog.</text>
  <text x="605" y="58" text-anchor="middle" font-size="8.8" fill="#14532d">1921: Great Divide</text>
  <text x="605" y="74" text-anchor="middle" font-size="8.8" fill="#14532d">Stagnant PCI (&lt;0.5%)</text>
  <text x="605" y="90" text-anchor="middle" font-size="8.8" fill="#14532d">Rao (1931–32) NI</text>
  <text x="605" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">Literacy ~16% (1947)</text>
</svg>`, 'Structural transformation of colonial India: land revenue extraction, handicraft decline, external drain, and stagnant per-capita output.')}

<h3 data-sec="1. Colonial Land Revenue Systems">1. Colonial Land Revenue Systems</h3>
${C('British land revenue policy converted land into a saleable private asset and maximized fiscal extraction for the East India Company and later the Crown. Three distinct tenure systems covered British India:')}

${MATRIX(['System', 'Introduced By &amp; Year', 'Region &amp; Area Share', 'Revenue Collector &amp; Mechanism'], [
  ['<b>Permanent Settlement (Zamindari)</b>', 'Lord Cornwallis (1793)', 'Bengal, Bihar, Odisha, Varanasi, N. Madras (~19%)', '<b>Zamindars</b> made hereditary landowners; revenue fixed permanently in cash (10/11 to EIC, 1/11 to zamindar); <b>Sunset Law</b> auctioned defaulting estates.'],
  ['<b>Ryotwari System</b>', 'Thomas Munro &amp; Alexander Read (1820)', 'Madras, Bombay, Assam, Coorg (~51%)', 'Direct settlement with individual peasant (<b>ryot</b>); no intermediary; revenue revised periodically (every 20–30 years) at high rates (45–55% of net produce).'],
  ['<b>Mahalwari System</b>', 'Holt Mackenzie (1822); revised by R.M. Bird (1833)', 'North-Western Provinces, Punjab, Central Provinces (~30%)', 'Collective assessment on the village estate (<b>mahal</b>); collected via village headman (<i>lambardar</i>); periodically revised.'],
])}

${key('<b>Permanent Settlement Act of 1793 (JAM EN 2026 Q09):</b> Primarily aimed at ensuring a <b>stable, predictable, and assured land revenue stream</b> for the East India Company while creating a loyal landed class (zamindars) — NOT peasant welfare. In practice, it bred absentee landlordism, sub-infeudation, and severe agrarian distress.')}

<div style="margin:10px 0;">
<svg id="ib50-tenure" viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Share of British Indian Cultivated Area by Land Revenue System (Mid-19th to Early 20th Century)</text>
  <!-- Horizontal stacked bar -->
  <rect x="30" y="42" width="316" height="32" rx="4" fill="#0284c7"/>
  <rect x="346" y="42" width="186" height="32" fill="#16a34a"/>
  <rect x="532" y="42" width="118" height="32" rx="4" fill="#d97706"/>
  <text x="188" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Ryotwari (~51%)</text>
  <text x="439" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Mahalwari (~30%)</text>
  <text x="591" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Zamindari (~19%)</text>
  <text x="188" y="96" text-anchor="middle" font-size="8.6" fill="#0369a1">Direct peasant · Revised 20–30 yr</text>
  <text x="439" y="96" text-anchor="middle" font-size="8.6" fill="#166534">Village mahal · Lambardar</text>
  <text x="591" y="96" text-anchor="middle" font-size="8.6" fill="#92400e">Fixed 1793 · Absenteeism</text>
</svg>
</div>

<h3 data-sec="2. Deindustrialisation & Commercialization of Agriculture">2. Deindustrialisation &amp; Commercialization of Agriculture</h3>
${VS(
  'Deindustrialisation (Decline of Traditional Handicrafts)',
  ['<b>Charter Act of 1813</b> ended East India Company\'s trade monopoly, flooding India with cheap machine-made Lancashire textiles.', '<b>One-way free trade:</b> British manufactures entered India at near-zero duty while Indian textiles faced steep tariffs in Britain.', 'Loss of royal/princely patronage and railway expansion into the interior displaced urban &amp; rural artisans, causing <b>ruralisation</b> (overcrowding of agriculture).'],
  'Commercialization of Agriculture (Post-1850s)',
  ['Shift from food crops to cash crops: <b>cotton</b> (American Civil War boom, 1861–65), <b>jute</b> (Bengal), <b>indigo</b> (Tinkathia), <b>tea</b> (Assam), <b>opium</b> (China trade).', 'Driven by cash revenue demands and railways — NOT rising productivity or farmer prosperity.', 'Exposed peasants to global price volatility, moneylender debt traps, and recurrent <b>famines</b> (e.g., 1876–78 Deccan, 1943 Bengal Famine).']
)}

<h3 data-sec="3. Drain of Wealth, Railways & Foreign Trade">3. Drain of Wealth, Railways &amp; Foreign Trade</h3>
${DEF('Drain of Wealth Theory', 'Articulated by <b>Dadabhai Naoroji</b> in <i>Poverty and Un-British Rule in India</i> (1901; first paper 1867) and elaborated by <b>R.C. Dutt</b> (<i>Economic History of India</i>, 1902) and M.G. Ranade. It refers to the unilateral transfer of Indian national product to Britain without any equivalent economic, commercial, or material return.')}

${bento(
  span(6, F('Mechanism of External Drain', '$\\text{Export Surplus} = X - M > 0 \\;\\longrightarrow\\; \\text{Council Bills} \\;\\longrightarrow\\; \\text{Home Charges}$', 'India ran a chronic merchandise trade surplus used to pay UK claims')),
  span(6, F('Components of Home Charges', '$\\text{Home Charges} = \\text{Pensions} + \\text{Interest on Debt} + \\text{5\\% Rail Guarantee} + \\text{India Office}$', 'Estimated at ~2–3% of Indian GDP (or ~1/3 of net savings)'))
)}

<div style="margin:10px 0;">
<svg id="ib50-drain" viewBox="0 0 680 122" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ib50-arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#be123c"/>
    </marker>
  </defs>
  <rect x="10" y="14" width="146" height="92" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="83" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Indian Taxpayers</text>
  <text x="83" y="54" text-anchor="middle" font-size="8.6" fill="#78350f">Land Revenue &amp; Salt Tax</text>
  <text x="83" y="70" text-anchor="middle" font-size="8.6" fill="#78350f">collected in Rupees</text>
  <text x="83" y="88" text-anchor="middle" font-size="8.4" fill="#92400e">→ Budget Surplus</text>

  <line x1="156" y1="60" x2="184" y2="60" stroke="#be123c" stroke-width="1.6" marker-end="url(#ib50-arr2)"/>

  <rect x="188" y="14" width="166" height="92" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="271" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Merchandise Export Surplus</text>
  <text x="271" y="54" text-anchor="middle" font-size="8.6" fill="#0c4a6e">Raw cotton, jute, tea, indigo,</text>
  <text x="271" y="70" text-anchor="middle" font-size="8.6" fill="#0c4a6e">opium, hides exported &gt; imports</text>
  <text x="271" y="88" text-anchor="middle" font-size="8.4" fill="#0369a1">Settled via Council Bills</text>

  <line x1="354" y1="60" x2="382" y2="60" stroke="#be123c" stroke-width="1.6" marker-end="url(#ib50-arr2)"/>

  <rect x="386" y="14" width="142" height="92" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.4"/>
  <text x="457" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">Home Charges (UK)</text>
  <text x="457" y="54" text-anchor="middle" font-size="8.6" fill="#881337">Secretary of State office</text>
  <text x="457" y="70" text-anchor="middle" font-size="8.6" fill="#881337">Civil/Military pensions</text>
  <text x="457" y="88" text-anchor="middle" font-size="8.4" fill="#9f1239">Guaranteed rail interest</text>

  <line x1="528" y1="60" x2="554" y2="60" stroke="#be123c" stroke-width="1.6" marker-end="url(#ib50-arr2)"/>

  <rect x="558" y="14" width="112" height="92" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
  <text x="614" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Net Result</text>
  <text x="614" y="58" text-anchor="middle" font-size="8.6" fill="#334155">Unrequited</text>
  <text x="614" y="74" text-anchor="middle" font-size="8.6" fill="#334155">transfer; low</text>
  <text x="614" y="90" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be123c">domestic capital</text>
</svg>
</div>

${T(['Colonial Infrastructure &amp; Modern Industry Milestone', 'Year / Key Fact', 'Economic Impact'], [
  ['<b>First Railway Line</b> (Bombay to Thane)', '1853 (Lord Dalhousie)', 'Built under <b>Old Guarantee System</b> (5% guaranteed return on British private capital paid by Indian taxpayers); oriented ports-to-hinterland for raw material export.'],
  ['<b>Suez Canal Opening</b>', '1869', 'Slashed shipping distance/cost to Europe, accelerating raw material exports and British import penetration.'],
  ['<b>First Cotton &amp; Jute Mills</b>', '1854 (Bombay, C.N. Davar) · 1855 (Rishra, Bengal)', 'Cotton largely Indian-owned (Bombay/Ahmedabad); Jute overwhelmingly British-owned (Calcutta) via <b>Managing Agency System</b>.'],
  ['<b>TISCO (Tata Iron &amp; Steel Co.)</b>', '1907 (Jamshedpur)', 'First major indigenous heavy industry; benefited from WWI demand and <b>Discriminating Protection (1923)</b> recommended by Indian Fiscal Commission.'],
])}

<h3 data-sec="4. Early National Income & Demographic Profile">4. National Income Estimates &amp; Demographic Transition</h3>
${T(['Estimator', 'Reference Year', 'Per Capita Income (₹)', 'Significance'], [
  ['<b>Dadabhai Naoroji</b>', '1867–68', '₹20', 'First-ever estimate of India\'s national income (output method; excluded services).'],
  ['<b>William Digby</b>', '1899', '₹18', 'Highlighted rural poverty and famine distress.'],
  ['<b>Findlay Shirras</b>', '1911 / 1921', '₹49 / ₹107', 'Official-leaning estimate; higher figures debated by nationalists.'],
  ['<b>V.K.R.V. Rao</b>', '1931–32', '₹62 (₹65 revised)', '<b>First scientific estimate</b> combining product method (agriculture) and income method (services).'],
  ['<b>R.C. Desai</b>', '1931–40', 'Consumer exp. basis', 'Estimated household consumer expenditure across British India &amp; princely states.'],
])}

<div style="margin:10px 0;">
<svg id="ib50-demo" viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="112" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">India's Demographic Transition Timeline (1891–1951)</text>
  <line x1="40" y1="96" x2="640" y2="96" stroke="#475569" stroke-width="1.4"/>
  <!-- 1921 Great Divide vertical marker -->
  <line x1="330" y1="34" x2="330" y2="96" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2"/>
  <circle cx="330" cy="96" r="4" fill="#dc2626"/>
  <!-- Stage 1 box -->
  <rect x="44" y="38" width="268" height="48" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="178" y="55" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">Pre-1921: Stage I (Stagnant Population)</text>
  <text x="178" y="72" text-anchor="middle" font-size="8.4" fill="#78350f">High BR (~48) &amp; High DR (~47) · 1911–21 negative growth (−0.3%)</text>
  <!-- Stage 2 box -->
  <rect x="348" y="38" width="286" height="48" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="491" y="55" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">Post-1921: Stage II (Steady Growth Begins)</text>
  <text x="491" y="72" text-anchor="middle" font-size="8.4" fill="#14532d">High BR (~40–45) but DR falls sharply (famine/epidemic control)</text>
  <text x="330" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">1921: Year of Great Divide</text>
  <text x="58" y="112" font-size="8.4" fill="#475569">1881 (1st sync. census)</text>
  <text x="570" y="112" font-size="8.4" fill="#475569">1951 (36.1 cr)</text>
</svg>
</div>

${trap('<b>Macroeconomic Indicators at Independence (1947–51):</b> GDP growth during 1900–47 averaged barely <b>&lt;1% per year</b> (per-capita output virtually stagnant at ~0.1–0.5%); agriculture employed <b>~72%</b> of the workforce and contributed <b>&gt;50% of GDP</b>; overall literacy was <b>~16%</b> (female literacy ~7–8%); life expectancy at birth was <b>~32 years</b>; infant mortality rate (IMR) was <b>~218 per 1,000</b>.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Permanent Settlement Act of 1793 (JAM EN 2026 Q09)',
  'The Permanent Settlement Act of 1793 primarily aimed at: (A) granting land ownership directly to peasants, (B) abolishing zamindars, (C) securing a fixed, permanent land revenue for the East India Company through zamindars, (D) introducing collective village assessment.',
  'Lord Cornwallis introduced the Permanent Settlement in 1793 in Bengal, Bihar, and Odisha to fix land revenue permanently in cash and collect it via hereditary zamindars (10/11 to EIC). Direct peasant settlement was Ryotwari (1820); collective village assessment was Mahalwari (1822). Correct answer: <b>(C)</b>.')}

${ex('2. Features of Colonial Indian Economy (JAM EN 2021 Q33 — MSQ)',
  'Which of the following statements is/are correct about the Indian economy during the colonial period? (A) India became an exporter of primary products and importer of British manufactured goods, (B) Traditional handicraft industries declined due to discriminatory tariff policy, (C) India ran an export surplus that did not lead to gold/silver inflow because it financed Home Charges, (D) Demographic transition crossed the Year of Great Divide in 1921.',
  '<b>All four statements (A, B, C, D) are CORRECT.</b> Colonial trade turned India into a raw-material supplier and captive market; Charter Act 1813 + one-way tariffs caused deindustrialisation; export surplus financed Home Charges (Drain of Wealth); and 1921 marked the Year of Great Divide after the 1918–19 influenza epidemic.')}

${ex('3. Spotting False Colonial Economy Claims (JAM EN 2024 Q15)',
  'Identify which statement about colonial India is NOT CORRECT: (A) V.K.R.V. Rao made the first scientific estimate of India\'s national income (1931–32), (B) Railways were introduced in 1853, (C) British rule produced rapid capital-goods industrialization and high agricultural productivity growth, (D) Dadabhai Naoroji authored <i>Poverty and Un-British Rule in India</i>.',
  'British colonial India had virtually <b>no capital-goods industry</b> (except TISCO 1907) and suffered stagnant/falling agricultural productivity per acre. Hence <b>(C) is NOT CORRECT</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>Land Tenures:</b> Permanent Settlement / Zamindari = <b>1793, Cornwallis, Bengal (~19%)</b>; Ryotwari = <b>1820, Munro/Read, Madras &amp; Bombay (~51%)</b>; Mahalwari = <b>1822, Mackenzie, NW Provinces &amp; Punjab (~30%)</b>.',
  '<b>Drain of Wealth:</b> Dadabhai Naoroji (1867 paper; 1901 book <i>Poverty and Un-British Rule in India</i>) &amp; R.C. Dutt; financed via India\'s merchandise <b>export surplus</b> &amp; Council Bills.',
  '<b>National Income:</b> First estimate = <b>Dadabhai Naoroji (1867–68, ₹20)</b>; First scientific estimate = <b>V.K.R.V. Rao (1931–32, ₹62)</b>.',
  '<b>Demographics:</b> First synchronous census = <b>1881</b>; <b>1921 = Year of Great Divide</b> (1911–21 was the only census decade with negative population growth).',
  '<b>Milestones:</b> Charter Act 1813 (free trade), Railways 1853, Cotton mill 1854, Jute mill 1855, Suez Canal 1869, TISCO 1907, RBI 1935.',
])}
{{CTA}}`
