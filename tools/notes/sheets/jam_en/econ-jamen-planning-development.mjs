import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Planning & Development in India (1950–1990): Five-Year Plans (1st to 12th) with models & slogans (Harrod–Domar, Mahalanobis, Gadgil, Garibi Hatao, Plan Holidays 1966–69), IPR 1948 & 1956, Green Revolution & land reforms, occupational structure (1951–1991), 73rd & 74th Constitutional Amendments, and Planning Commission vs NITI Aayog.',
  refs: ['Uma Kapila — Indian Economy Since Independence', 'Datt & Sundharam — Indian Economy', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Five-Year Plans (1st–12th) models, objectives & slogans, Mahalanobis 2-sector/4-sector model, Plan Holidays (1966–69) & Rolling Plan (1978–80), Industrial Policy Resolutions 1948 & 1956 (Schedules A/B/C), MRTP Act 1969 & FERA 1973, Green Revolution & agrarian reforms, occupational structure & structural transformation (1951–1991), 73rd & 74th Constitutional Amendments, Planning Commission vs NITI Aayog',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '10 (8 MCQ · 2 MSQ · 0 NAT)'],
  ['Weightage', 'Highest-yield Indian Economy history unit (~4–5% of JAM EN)'],
  ['Top Subtopics', 'Five-Year Plan Models, Slogans & Plan Holidays (7) · Agriculture, Local Bodies & Occupational Structure (3)'],
  ['Frequent Traps', 'Plan Holiday = 1966–69 (3 Annual Plans) · 2nd FYP = Mahalanobis · 5th FYP = Garibi Hatao · 73rd/74th Amendments = 1992'],
])}

${MAP('Big-Picture Concept Map — Indian Economic Planning (1950–2017)', `<svg id="pl-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="pl-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="150" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="83" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. Early Plans (1st–3rd)</text>
  <text x="83" y="58" text-anchor="middle" font-size="8.8" fill="#0c4a6e">1st: Harrod–Domar (Agri)</text>
  <text x="83" y="74" text-anchor="middle" font-size="8.8" fill="#0c4a6e">2nd: Mahalanobis (Heavy)</text>
  <text x="83" y="90" text-anchor="middle" font-size="8.8" fill="#0c4a6e">IPR 1956 (Sched A/B/C)</text>
  <text x="83" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be123c">1966–69: Plan Holiday</text>

  <line x1="158" y1="74" x2="180" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#pl-arr)"/>

  <rect x="184" y="20" width="154" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="261" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">2. Poverty &amp; Green Rev.</text>
  <text x="261" y="58" text-anchor="middle" font-size="8.8" fill="#14532d">4th: Stability + Self-Rel.</text>
  <text x="261" y="74" text-anchor="middle" font-size="8.8" fill="#14532d">5th: Garibi Hatao (Dhar)</text>
  <text x="261" y="90" text-anchor="middle" font-size="8.8" fill="#14532d">HYV Seeds + MSP (1966+)</text>
  <text x="261" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">Rolling Plan (1978–80)</text>

  <line x1="338" y1="74" x2="360" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#pl-arr)"/>

  <rect x="364" y="20" width="150" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="439" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">3. Indicative Plans</text>
  <text x="439" y="58" text-anchor="middle" font-size="8.8" fill="#78350f">8th: Rao–Manmohan</text>
  <text x="439" y="74" text-anchor="middle" font-size="8.8" fill="#78350f">9th: Social Justice</text>
  <text x="439" y="90" text-anchor="middle" font-size="8.8" fill="#78350f">11th: Inclusive Growth</text>
  <text x="439" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">12th: Sustainable (2012–17)</text>

  <line x1="514" y1="74" x2="536" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#pl-arr)"/>

  <rect x="540" y="20" width="132" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="606" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">4. Institutions</text>
  <text x="606" y="58" text-anchor="middle" font-size="8.8" fill="#4c1d95">PC (1950) → NITI (2015)</text>
  <text x="606" y="74" text-anchor="middle" font-size="8.8" fill="#4c1d95">73rd: Panchayati Raj</text>
  <text x="606" y="90" text-anchor="middle" font-size="8.8" fill="#4c1d95">74th: Municipalities</text>
  <text x="606" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#5b21b6">Cooperative Federalism</text>
</svg>`, 'Evolution of Indian planning from centralized Mahalanobis industrialization to indicative post-1991 plans and NITI Aayog.')}

<h3 data-sec="1. Master Table of India's Five-Year Plans (1951–2017)">1. Master Table of Five-Year Plans (High-Yield Match-the-List!)</h3>
${MATRIX(['Plan &amp; Period', 'Model / Architect', 'Core Objective / Slogan', 'Key Milestones &amp; Events'], [
  ['<b>1st FYP</b> (1951–56)', 'Harrod–Domar', 'Agriculture, irrigation, price stability', 'Bhakra-Nangal, Hirakud, Community Dev. Prog. (1952); target 2.1%, actual 3.6%.'],
  ['<b>2nd FYP</b> (1956–61)', '<b>P.C. Mahalanobis</b>', 'Rapid industrialization (heavy &amp; basic industries); <b>Socialistic pattern of society</b>', 'IPR 1956; Steel plants at Bhilai (USSR), Durgapur (UK), Rourkela (W. Germany).'],
  ['<b>3rd FYP</b> (1961–66)', 'Gadgil / Sukhamoy Chakravarty', 'Self-reliant &amp; self-generating economy', 'Hit by 1962 China war, 1965 Pak war, severe droughts → triggered Plan Holiday.'],
  ['<b>Plan Holiday</b> (1966–69)', '3 Annual Plans', 'Stabilize food supply &amp; prices', '<b>1966 Rupee devaluation</b>; <b>Green Revolution</b> (HYV seeds) launched.'],
  ['<b>4th FYP</b> (1969–74)', 'Alan Manne &amp; Ashok Rudra / Gadgil formula', '<b>Growth with stability</b> &amp; progressive self-reliance', '14 banks nationalised (1969); MRTP Act (1969); FERA (1973); 1971 war.'],
  ['<b>5th FYP</b> (1974–79)', 'D.P. Dhar', '<b>Garibi Hatao</b> (Removal of poverty) &amp; attainment of self-reliance', 'Minimum Needs Programme; terminated 1 yr early (1978) by Janata Govt → <b>Rolling Plan (1978–80)</b>.'],
  ['<b>6th FYP</b> (1980–85)', 'Input–Output', 'Poverty alleviation &amp; tech self-reliance', 'IRDP, NREP, NABARD (1982); 6 more banks nationalised (1980).'],
  ['<b>7th FYP</b> (1985–90)', 'Wage-goods shift', '<b>Food, work &amp; productivity</b>', 'Jawahar Rozgar Yojana (1989); 1990–92 had 2 Annual Plans (BoP crisis).'],
  ['<b>8th FYP</b> (1992–97)', 'Rao–Manmohan (Indicative)', 'Human resource development &amp; LPG reforms', 'First post-1991 indicative plan; WTO entry (1995); PMRY.'],
  ['<b>9th FYP</b> (1997–2002)', 'Indicative', '<b>Growth with social justice &amp; equity</b>', 'Focus on basic minimum services; 1997 Asian crisis, Kargil war.'],
  ['<b>10th FYP</b> (2002–07)', 'Indicative', 'Monitorable state-wise targets; double PCI in 10 yrs', 'FRBM Act (2003); MGNREGA (2005); high growth (~7.6%).'],
  ['<b>11th FYP</b> (2007–12)', 'C. Rangarajan', '<b>Towards Faster and More Inclusive Growth</b>', 'Highest achieved growth (~8%); RTE Act (2009); global financial crisis (2008).'],
  ['<b>12th FYP</b> (2012–17)', 'Montek Singh Ahluwalia', '<b>Faster, More Inclusive and Sustainable Growth</b>', 'Last Five-Year Plan; Planning Commission replaced by NITI Aayog (Jan 1, 2015).'],
])}

<div style="margin:10px 0;">
<svg id="pl-mahalanobis" viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Mahalanobis Two-Sector Closed-Economy Model (Basis of 2nd Five-Year Plan, 1956–61)</text>
  <rect x="24" y="38" width="206" height="66" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="127" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">Sector K: Capital Goods</text>
  <text x="127" y="72" text-anchor="middle" font-size="8.4" fill="#0c4a6e">Investment share λk · Output-cap βk</text>
  <text x="127" y="88" text-anchor="middle" font-size="8.4" fill="#0c4a6e">Builds machines to make machines</text>

  <rect x="248" y="38" width="206" height="66" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="351" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">Sector C: Consumer Goods</text>
  <text x="351" y="72" text-anchor="middle" font-size="8.4" fill="#14532d">Investment share λc = 1 − λk</text>
  <text x="351" y="88" text-anchor="middle" font-size="8.4" fill="#14532d">Higher βc (quick output, low LR g)</text>

  <rect x="472" y="38" width="184" height="66" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="564" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">Core Trade-Off</text>
  <text x="564" y="72" text-anchor="middle" font-size="8.4" fill="#78350f">Higher λk ⇒ slower SR consumption</text>
  <text x="564" y="88" text-anchor="middle" font-size="8.4" font-weight="700" fill="#be123c">but HIGHER long-run growth λk·βk!</text>
</svg>
</div>

<h3 data-sec="2. Industrial Policy (IPR 1948 & 1956) & Licensing">2. Industrial Policy Resolutions &amp; Public Sector</h3>
${bento(
  span(6, F('IPR 1956: "Economic Constitution of India"', '<b>Schedule A (17)</b>: Exclusive State · <b>Schedule B (12)</b>: Progressive State · <b>Schedule C</b>: Private (licensed)', 'Institutionalized the "commanding heights" of the public sector')),
  span(6, F('Control Architecture (1951–1990)', '<b>IDRA 1951</b> (licensing) · <b>MRTP Act 1969</b> (monopoly curb) · <b>FERA 1973</b> (forex control)', 'Created License–Permit–Quota Raj; dismantled in July 1991'))
)}

<h3 data-sec="3. Agriculture, Green Revolution & Occupational Structure">3. Agriculture, Green Revolution &amp; Structural Change</h3>
${STEPS('Green Revolution (1966–67 Onwards) — Key JAM EN Facts', [
  '<b>Package:</b> High-Yielding Variety (HYV) seeds (Norman Borlaug &amp; M.S. Swaminathan) + assured irrigation + chemical fertilizers + institutional credit + Minimum Support Price (MSP) via CACP (set up 1965 as APC) &amp; FCI (1965).',
  '<b>Phase 1 (mid-1960s–mid-1970s):</b> Concentrated in <b>wheat</b> in Punjab, Haryana, Western UP — achieved foodgrain self-sufficiency and ended PL-480 imports.',
  '<b>Limitations:</b> Bypassed pulses, oilseeds, coarse cereals, and rainfed eastern/central regions initially; widened inter-regional &amp; inter-class inequality; caused groundwater depletion &amp; soil salinity.',
  '<b>Land Reforms:</b> Zamindari abolition succeeded broadly, but <b>tenancy reforms</b> and <b>land ceilings</b> were weakly implemented outside West Bengal (Operation Barga), Kerala, and Jammu &amp; Kashmir.',
])}

<div style="margin:10px 0;">
<svg id="pl-occ" viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">India's Structural Paradox (1951–1991): GDP Share vs Workforce Share of Agriculture</text>
  <!-- 1951 bars -->
  <text x="58" y="54" font-size="9" font-weight="700" fill="#0f172a">1951</text>
  <rect x="102" y="42" width="160" height="16" rx="3" fill="#0284c7"/>
  <text x="268" y="54" font-size="8.5" fill="#0369a1">GDP Share: ~52%</text>
  <rect x="102" y="62" width="222" height="16" rx="3" fill="#d97706"/>
  <text x="330" y="74" font-size="8.5" fill="#92400e">Workforce Share: ~72%</text>
  <!-- 1991 bars -->
  <text x="394" y="54" font-size="9" font-weight="700" fill="#0f172a">1991</text>
  <rect x="438" y="42" width="94" height="16" rx="3" fill="#0284c7"/>
  <text x="538" y="54" font-size="8.5" fill="#0369a1">GDP: ~30% (Sharp fall!)</text>
  <rect x="438" y="62" width="204" height="16" rx="3" fill="#d97706"/>
  <text x="646" y="74" font-size="8.5" fill="#92400e" text-anchor="end">~67%</text>
  <text x="340" y="102" text-anchor="middle" font-size="8.8" font-weight="700" fill="#be123c">Key JAM Fact: Agriculture's GDP share fell sharply (52% → 30%), but workforce share barely fell (72% → 67%)!</text>
</svg>
</div>

<h3 data-sec="4. Decentralisation (73rd & 74th Amendments) & NITI Aayog">4. Local Bodies (73rd &amp; 74th Amendments) &amp; NITI Aayog</h3>
${VS(
  'Planning Commission (1950–2014)',
  ['Extra-constitutional body created by Cabinet resolution (March 1950); chaired by PM.', 'Top-down centralized planning; allocated Plan funds to states via <b>Gadgil–Mukherjee formula</b>.', 'Drafted 12 Five-Year Plans; NDC (National Development Council) gave final approval.'],
  'NITI Aayog (Jan 1, 2015 – Present)',
  ['Executive policy think tank (also non-constitutional); PM is Chairperson; Governing Council includes all CMs &amp; LGs.', '<b>Bottom-up cooperative &amp; competitive federalism</b>; NO fund-allocation power (Finance Commission &amp; Finance Ministry handle transfers).', 'Publishes SDG India Index, National MPI, Aspirational Districts Programme.']
)}

<div style="margin:10px 0;">
<svg id="pl-local" viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="322" height="84" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="171" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">73rd Constitutional Amendment Act (1992)</text>
  <text x="171" y="44" text-anchor="middle" font-size="8.8" fill="#14532d">Rural Local Bodies: 3-tier Panchayati Raj (Part IX)</text>
  <text x="171" y="60" text-anchor="middle" font-size="8.6" fill="#14532d">11th Schedule (29 subjects) · Gram Sabha · 1/3rd Women</text>
  <text x="171" y="76" text-anchor="middle" font-size="8.4" font-weight="700" fill="#166534">Effective: April 24, 1993 (State Finance Comm.)</text>

  <rect x="348" y="6" width="322" height="84" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="509" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">74th Constitutional Amendment Act (1992)</text>
  <text x="509" y="44" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Urban Local Bodies: Municipalities (Part IX-A)</text>
  <text x="509" y="60" text-anchor="middle" font-size="8.6" fill="#0c4a6e">12th Schedule (18 subjects) · District Planning Comm.</text>
  <text x="509" y="76" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0369a1">Effective: June 1, 1993 (Regular 5-yr elections)</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Plan Holiday &amp; Second Five-Year Plan Model (JAM EN 2026 Q04 &amp; Q25)',
  '(a) In India, Plan Holiday was declared between which years? (b) India\'s Second Five-Year Plan (1956–61) was developed based on which model?',
  '(a) After the 3rd FYP (1961–66) was disrupted by two wars and severe droughts, <b>Plan Holiday</b> was declared for <b>1966–1969</b> (three Annual Plans).<br/>(b) The 2nd FYP (1956–61) was based on the <b>P.C. Mahalanobis model</b> (rapid heavy industrialization &amp; socialistic pattern of society).')}

${ex('2. "Garibi Hatao" &amp; Match-the-FYP Objectives (JAM EN 2025 Q09 &amp; 2022 Q12)',
  'Match: (a) 2nd FYP (1956–61), (b) 4th FYP (1969–74), (c) 5th FYP (1974–79), (d) 11th FYP (2007–12) with their themes.',
  '• <b>2nd FYP:</b> Rapid Industrialization — Heavy &amp; Basic Industries.<br/>• <b>4th FYP:</b> Growth with Stability &amp; Progressive Self-Reliance.<br/>• <b>5th FYP:</b> <b>Garibi Hatao</b> (Removal of Poverty) &amp; Attainment of Self-Reliance (also associated with Growth with Justice).<br/>• <b>11th FYP:</b> Towards Faster and More Inclusive Growth.')}

${ex('3. Constitutional Status to Local Bodies (JAM EN 2022 Q05)',
  'Which amendments to the Constitution provided constitutional status to rural and urban local bodies in India?',
  'The <b>73rd Amendment Act, 1992</b> (rural Panchayati Raj, Part IX, 11th Schedule) and the <b>74th Amendment Act, 1992</b> (urban Municipalities, Part IX-A, 12th Schedule).')}

${ex('4. Occupational Structure Between 1951 and 1991 (JAM EN 2021 Q19)',
  'Which statement is NOT correct regarding India\'s workforce occupational structure between 1951 and 1991? (A) The share of agriculture in GDP declined substantially, (B) The share of workforce in agriculture remained stubbornly high (~65–72%), (C) India experienced a rapid Lewis-type shift of labour out of agriculture into manufacturing, (D) Services grew faster than manufacturing in GDP share.',
  'Unlike classic East Asian industrialization, India\'s agricultural workforce share barely budged between 1951 (~72%) and 1991 (~67%). Hence <b>(C) is NOT correct</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>1st FYP</b> = Harrod–Domar (Agri); <b>2nd FYP</b> = Mahalanobis (Heavy Industry + Socialistic Pattern); <b>4th</b> = Growth with Stability; <b>5th</b> = Garibi Hatao; <b>11th</b> = Faster &amp; More Inclusive; <b>12th</b> = Faster, More Inclusive &amp; Sustainable.',
  '<b>Plan Holiday:</b> <b>1966–69</b> (3 Annual Plans); <b>Rolling Plan:</b> <b>1978–80</b> (Janata Govt, Gunnar Myrdal concept); <b>1990–92:</b> 2 Annual Plans due to BoP crisis.',
  '<b>73rd &amp; 74th Amendments (1992):</b> Rural Panchayats (11th Schedule, 29 items) &amp; Urban Municipalities (12th Schedule, 18 items).',
  '<b>Structural Paradox (1951–91):</b> Agriculture\'s GDP share fell sharply (~52% → ~30%), but its employment share remained stuck near ~67%.',
  '<b>NITI Aayog (Jan 1, 2015):</b> Replaced Planning Commission; non-constitutional advisory body with NO financial allocation power.',
])}
{{CTA}}`
