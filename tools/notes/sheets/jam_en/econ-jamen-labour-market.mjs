import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Labour Market & Employment in India: Core labour metrics (LFPR, WPR, Unemployment Rate u = U/(E+U), working-age population), NSSO / PLFS measurement approaches (Usual Principal Status UPS 365d, Usual Subsidiary Status USS ≥30d, Current Weekly Status CWS 7d, Current Daily Status CDS), types of unemployment (disguised, seasonal, frictional, structural, cyclical), Indian labour market trends since 2000 (informality, female LFPR, self-employment), and Economic Survey 2024–25 Skill Development highlights.',
  refs: ['MoSPI Periodic Labour Force Survey (PLFS) Concepts & Reports', 'Economic Survey 2024–25 (Employment & Skill Development)', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Labour force, LFPR, WPR, unemployment rate & algebraic relationships, working-age population (15–59 / 15+) growth calculations, NSSO & PLFS reference periods (UPS 365 days, USS 30 days, CWS 7 days, CDS daily), types of unemployment (disguised, seasonal, structural, frictional, cyclical, educated), Indian labour market structural features since 2000 (informality, feminisation/U-shaped FLFPR, gig/self-employment, agriculture-to-construction shift), Economic Survey 2024–25 skill development & formal vs informal vocational training',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '8 (2 MCQ · 4 MSQ · 2 NAT)'],
  ['Weightage', 'High-frequency MSQ + NAT Indian Economy chapter (~3–4% of JAM EN)'],
  ['Top Subtopics', 'LFPR/WPR/Unemployment Rate Math (4) · NSSO/PLFS Reference Periods (2) · Post-2000 Trends & Skill Dev (2)'],
  ['Frequent Traps', 'u = U / (E + U) (NOT U / Total Pop!) · USS = ≥30 days in reference year · If E rises at fixed Pop, u can fall OR behave differently if U changes'],
])}

${MAP('Big-Picture Concept Map — Labour Force Metrics, NSSO/PLFS & Indian Labour Market', `<svg id="lm-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="lm-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="154" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="85" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. Core Ratios (NAT)</text>
  <text x="85" y="58" text-anchor="middle" font-size="8.6" fill="#0c4a6e">LF = E + U</text>
  <text x="85" y="74" text-anchor="middle" font-size="8.6" fill="#0c4a6e">LFPR = (E+U) / Pop</text>
  <text x="85" y="90" text-anchor="middle" font-size="8.6" fill="#0c4a6e">WPR = E / Pop</text>
  <text x="85" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">u = U / (E + U)</text>

  <line x1="162" y1="74" x2="184" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#lm-arr)"/>

  <rect x="188" y="20" width="156" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="266" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">2. NSSO / PLFS Status</text>
  <text x="266" y="58" text-anchor="middle" font-size="8.6" fill="#14532d">UPS: 365 days (maj. time)</text>
  <text x="266" y="74" text-anchor="middle" font-size="8.6" fill="#14532d">USS: ≥30 days in 365d</text>
  <text x="266" y="90" text-anchor="middle" font-size="8.6" fill="#14532d">CWS: 7 days (≥1 hr)</text>
  <text x="266" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">CDS: Each day of 7d</text>

  <line x1="344" y1="74" x2="366" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#lm-arr)"/>

  <rect x="370" y="20" width="148" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="444" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">3. Post-2000 India</text>
  <text x="444" y="58" text-anchor="middle" font-size="8.6" fill="#78350f">~80–90% Informal</text>
  <text x="444" y="74" text-anchor="middle" font-size="8.6" fill="#78350f">Self-emp &gt; 55% share</text>
  <text x="444" y="90" text-anchor="middle" font-size="8.6" fill="#78350f">Agri → Construction</text>
  <text x="444" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">U-shaped Female LFPR</text>

  <line x1="518" y1="74" x2="540" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#lm-arr)"/>

  <rect x="544" y="20" width="128" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="608" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">4. Skill Dev.</text>
  <text x="608" y="58" text-anchor="middle" font-size="8.6" fill="#4c1d95">Low formal skilling</text>
  <text x="608" y="74" text-anchor="middle" font-size="8.6" fill="#4c1d95">PMKVY · NAPS · ITIs</text>
  <text x="608" y="90" text-anchor="middle" font-size="8.6" fill="#4c1d95">Educated youth u ↑</text>
  <text x="608" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#5b21b6">Econ Survey 24–25</text>
</svg>`, 'Complete pipeline of labour-force identities, NSSO/PLFS survey definitions, and structural realities of the Indian workforce.')}

<h3 data-sec="1. Core Labour Force Identities & Definitions">1. Core Labour Force Ratios &amp; Algebra</h3>
${bento(
  span(6, F('Labour Force &amp; LFPR', '$\\mathrm{LF} = E + U \\quad;\\quad \\mathrm{LFPR} = \\frac{E + U}{P} \\times 100$', 'Excludes "Not in Labour Force" (students, homemakers, retired, discouraged)')),
  span(6, F('Workforce Participation Rate (WPR)', '$\\mathrm{WPR} = \\frac{E}{P} \\times 100$', 'Also called Worker Population Ratio (WPR) in PLFS')),
  span(6, F('Unemployment Rate (u)', '$u = \\frac{U}{\\mathrm{LF}} \\times 100 = \\frac{U}{E + U} \\times 100$', 'Denominator is <b>Labour Force (E + U)</b>, NEVER total population P!')),
  span(6, F('Exact Identity Linking LFPR, WPR &amp; u', '$u = 1 - \\frac{\\mathrm{WPR}}{\\mathrm{LFPR}} \\iff \\mathrm{WPR} = \\mathrm{LFPR}\\cdot(1 - u)$', 'Instant shortcut when WPR and LFPR are given in tables!'))
)}

<div style="margin:10px 0;">
<svg id="lm-tree" viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Decomposition of Working-Age Population (Age 15+ in PLFS)</text>
  <!-- Top bar -->
  <rect x="30" y="36" width="620" height="24" rx="4" fill="#e2e8f0" stroke="#64748b"/>
  <text x="340" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f172a">Working-Age Population (P) = Employed (E) + Unemployed (U) + Out of Labour Force (OLF)</text>
  <!-- Split bar -->
  <rect x="30" y="68" width="380" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="220" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Employed (E) — WPR = E / P</text>
  <rect x="410" y="68" width="70" height="32" rx="4" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.3"/>
  <text x="445" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#9f1239">U</text>
  <rect x="480" y="68" width="170" height="32" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1.3"/>
  <text x="565" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Not in LF (OLF)</text>
  <!-- Bracket label for LF -->
  <text x="255" y="112" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0369a1">←——————— Labour Force (LF = E + U) ———————→</text>
</svg>
</div>

${trap('<b>Discouraged Worker &amp; Employment Change Paradox (JAM EN 2021 Q39 — MSQ):</b> Suppose $E$ increases while total population $P$ is constant:<br/>• If the newly employed came from $U$ (so $E\\uparrow, U\\downarrow$, $LF$ unchanged), then $u = U/LF$ <b>decreases</b>.<br/>• If the newly employed came from OLF (so $E\\uparrow$, $U$ unchanged, $LF\\uparrow$), then $u = U/(E+U)$ <b>STILL decreases</b>!<br/>• However, if $E$ rises while even MORE people move from OLF into $U$ (seeking jobs), $u$ can <b>increase</b> or stay <b>unchanged</b>! Always check whether $U$ or $LF$ is held constant.')}

<h3 data-sec="2. NSSO & PLFS Employment Measurement Approaches">2. NSSO &amp; PLFS Reference Periods (High-Yield!)</h3>
${MATRIX(['NSSO / PLFS Approach', 'Reference Period', 'Classification Rule', 'What It Captures Best'], [
  ['<b>Usual Principal Status (UPS / PS)</b>', '<b>365 days</b> (1 year)', 'Activity on which person spent <b>relatively longer time</b> (majority time criterion).', 'Chronic / open long-term unemployment (lowest $u$).'],
  ['<b>Usual Subsidiary Status (USS / SS)</b><br/><i>(JAM EN 2024 Q20!)</i>', '<b>365 days</b> (≥ 30 days)', 'Person unemployed or OLF under UPS who worked for <b>at least 30 days</b> during the reference year.', 'Captures secondary/seasonal/part-time work; combined = <b>Usual Status (PS+SS)</b>.'],
  ['<b>Current Weekly Status (CWS)</b>', '<b>7 days</b> (1 week)', 'Employed if worked for <b>at least 1 hour on any 1 day</b> during the reference week.', 'Short-term &amp; seasonal unemployment (higher than PS+SS).'],
  ['<b>Current Daily Status (CDS)</b>', '<b>Each day of 7-day week</b>', 'Measured in <b>person-days</b> (half-day = 1–4 hrs, full-day = ≥4 hrs).', 'Broadest measure; captures <b>underemployment &amp; disguised unemployment</b> (highest $u$).'],
])}

<div style="margin:10px 0;">
<svg id="lm-nsso" viewBox="0 0 680 100" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="88" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">Ordering of Measured Unemployment Rates Across NSSO / PLFS Reference Periods</text>
  <rect x="26" y="34" width="142" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="97" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">Usual (PS+SS)</text><text x="97" y="67" text-anchor="middle" font-size="8.2" fill="#14532d">Lowest u (365d + 30d)</text>
  <text x="184" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">≤</text>
  <rect x="198" y="34" width="136" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="266" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">UPS (PS only)</text><text x="266" y="67" text-anchor="middle" font-size="8.2" fill="#0c4a6e">365d majority time</text>
  <text x="350" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">&lt;</text>
  <rect x="364" y="34" width="136" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="432" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">CWS (Weekly)</text><text x="432" y="67" text-anchor="middle" font-size="8.2" fill="#78350f">7 days (≥1 hr)</text>
  <text x="516" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">&lt;</text>
  <rect x="530" y="34" width="124" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48"/><text x="592" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">CDS (Daily)</text><text x="592" y="67" text-anchor="middle" font-size="8.2" fill="#881337">Highest (person-days)</text>
</svg>
</div>

<h3 data-sec="3. Indian Labour Market Features Since 2000 & Skill Development">3. Structural Features Since 2000 &amp; Economic Survey 2024–25</h3>
${STEPS('Key Stylised Facts of India\'s Labour Market Since 2000 (JAM EN 2026 Q38)', [
  '<b>Persistent Informality:</b> Roughly <b>80–90%</b> of India\'s total workforce is in informal employment (lacking written contracts, paid leave, or social security); even formal enterprises increasingly hire informal/contract workers.',
  '<b>Dominance of Self-Employment:</b> Over <b>55%</b> of Indian workers (PLFS 2023–24: ~58%) are self-employed (own-account workers + unpaid family helpers), compared to ~21% regular salaried and ~20% casual wage labourers.',
  '<b>Agriculture-to-Construction Shift (Bypassing Manufacturing):</b> Workers exiting agriculture moved predominantly into <b>construction and low-skill services</b> rather than formal manufacturing (whose employment share stagnated around ~11–12%).',
  '<b>Female LFPR Trajectory:</b> Declined sharply between 2004–05 and 2017–18 (income effect + higher female schooling + measurement issues), then <b>rebounded strongly post-2018</b> (PLFS 2023–24 FLFPR ~41.7% for age 15+), driven mostly by rural self-employment / unpaid helpers.',
  '<b>Educated Youth Unemployment:</b> Unemployment rates are significantly <b>higher among graduates and secondary-educated youth</b> than among illiterate/unskilled workers (skill mismatch &amp; reservation wage).',
])}

<div style="margin:10px 0;">
<svg id="lm-skill" viewBox="0 0 680 108" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="92" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="340" y="26" text-anchor="middle" font-size="9.8" font-weight="700" fill="#5b21b6">Skill Development in India — Economic Survey 2024–25 Highlights (JAM EN 2026 Q36)</text>
  <text x="22" y="45" font-size="8.6" fill="#4c1d95">• <b>Formal vs Informal Training:</b> Only ~4–5% of India's workforce (age 15–59) has formal vocational training; ~30%+ relies on informal/on-the-job training.</text>
  <text x="22" y="62" font-size="8.6" fill="#4c1d95">• <b>Flagship Schemes:</b> PMKVY (Pradhan Mantri Kaushal Vikas Yojana 4.0), NAPS (National Apprenticeship Promotion Scheme), Skill India Digital Hub (SIDH).</text>
  <text x="22" y="79" font-size="8.6" fill="#4c1d95">• <b>Industry-Academia Alignment:</b> Hub-and-Spoke ITI upgradation (Union Budget 2024–25) &amp; PM Internship Scheme to bridge employability gap.</text>
  <text x="22" y="94" font-size="8.4" font-weight="700" fill="#5b21b6">• <b>Core Imperative:</b> Demographic dividend (~65% working age) requires ~78.5 lakh non-farm jobs/year + AI/green skilling.</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Unemployment Rate from Adult Population Composition (JAM EN 2025 Q46 — NAT)',
  'Adult population: Employed $= 140$ million, Unemployed $= 10$ million, Not in labour force $= 50$ million. Find the unemployment rate (in %, rounded to 2 decimal places).',
  'Labour Force $LF = E + U = 140 + 10 = 150$ million (ignore the $50$ million not in the labour force!).<br/>Unemployment rate $u = \\frac{10}{150} \\times 100 = 6.666\\dots\\% \\approx$ <b>6.67%</b>.')}

${ex('2. Unemployment Rate from WPR &amp; Population (JAM EN 2021 Q27)',
  'A country has WPR $= 60\\%$, total population $= 100$ million, and $6$ million unemployed persons. Find the unemployment rate.',
  'Employed $E = 60\\% \\times 100 = 60$ million. Unemployed $U = 6$ million.<br/>Labour Force $LF = 60 + 6 = 66$ million.<br/>Unemployment rate $u = \\frac{6}{66} \\times 100 = \\frac{100}{11}\\% \\approx$ <b>9.09%</b>.')}

${ex('3. NSSO Subsidiary Status Classification (JAM EN 2024 Q20 &amp; 2025 Q40)',
  '(a) Individuals unemployed or OLF who worked for at least 30 days over the reference year are included under which NSSO classification? (b) List all standard NSSO reference periods.',
  '(a) <b>Usual Subsidiary Status (USS)</b> (combined with UPS gives Usual Status PS+SS).<br/>(b) NSSO uses three reference periods: <b>One year / 365 days</b> (Usual Status: UPS &amp; USS), <b>One week / 7 days</b> (Current Weekly Status: CWS), and <b>Each day of the reference week</b> (Current Daily Status: CDS). Note: Monthly (30-day) is NOT an NSSO employment reference period!')}

${ex('4. Working-Age Population % Change from LF &amp; LFPR (JAM EN 2024 Q49 — NAT style)',
  'Suppose in 2010, Labour Force $= 450$M and $\\mathrm{LFPR} = 56.25\\%$; in 2020, Labour Force $= 481$M and $\\mathrm{LFPR} = 55.0\\%$. Find the percentage change in working-age population from 2010 to 2020.',
  'Use $P = \\frac{LF}{\\mathrm{LFPR}}$:<br/>$P_{2010} = \\frac{450}{0.5625} = 800$M; $P_{2020} = \\frac{481}{0.55} = 874.545$M.<br/>$\\%\\Delta P = \\frac{874.545 - 800}{800} \\times 100 = \\frac{74.545}{800} \\times 100 \\approx$ <b>9.32%</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>Never divide $U$ by total population!</b> Always $u = \\frac{U}{E + U}$, while $\\mathrm{WPR} = \\frac{E}{P}$ and $\\mathrm{LFPR} = \\frac{E+U}{P}$.',
  '<b>Shortcut:</b> $u = 1 - \\frac{\\mathrm{WPR}}{\\mathrm{LFPR}}$ and Working-Age Population $P = \\frac{\\mathrm{LF}}{\\mathrm{LFPR}} = \\frac{E}{\\mathrm{WPR}}$.',
  '<b>NSSO Reference Periods:</b> <b>365 days</b> (UPS + USS ≥30 days), <b>7 days</b> (CWS ≥1 hr), and <b>Each day</b> (CDS). There is NO 30-day/monthly NSSO unemployment status!',
  '<b>Disguised Unemployment:</b> Marginal productivity of labour $MP_L = 0$ (common in Indian agriculture; removing surplus workers leaves total output unchanged).',
  '<b>Post-2000 India:</b> High informality (~80–90%), self-employment &gt; 55%, construction absorbed rural labour exit, U-shaped female LFPR, high educated-youth unemployment.',
])}
{{CTA}}`
