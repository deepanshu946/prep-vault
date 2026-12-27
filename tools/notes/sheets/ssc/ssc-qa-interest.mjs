import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master Simple Interest, Compound Interest, CI–SI differences, compounding frequencies, and instalments using ratio multipliers, tree/slab methods, and effective-rate shortcuts.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude', 'Kiran SSC Mathematics Chapterwise', 'SSC CGL PYQs 2017–2026'],
  scope: 'Simple Interest, Compound Interest, Compounding Frequency (half-yearly/quarterly), CI–SI Difference, SI & CI Instalments, Growth & Depreciation',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '388 tagged MCQs (2017–2026); 1–2 Qs per Tier-I shift, 1–2 Qs in Tier-II'],
  ['Focus', 'Effective CI rates, half-yearly/quarterly compounding, CI–SI diff, SI ratio scaling, equal instalments'],
  ['Traps', 'Confusing amount (A) with interest (CI), forgetting to halve R / double T for half-yearly, SI vs CI instalment bases'],
])}
${MAP('Interest Concept Map', `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interest concept map">
  <defs>
    <marker id="int-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="42" width="110" height="48" rx="8" fill="#0f172a"/>
  <text x="65" y="63" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">INTEREST</text>
  <text x="65" y="80" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui,sans-serif">P, R%, T yrs</text>

  <line x1="120" y1="54" x2="168" y2="28" stroke="#475569" stroke-width="1.5" marker-end="url(#int-map-arr)"/>
  <line x1="120" y1="66" x2="168" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#int-map-arr)"/>
  <line x1="120" y1="78" x2="168" y2="104" stroke="#475569" stroke-width="1.5" marker-end="url(#int-map-arr)"/>

  <rect x="172" y="8" width="150" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="247" y="24" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Simple Interest (SI)</text>
  <text x="247" y="38" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Linear: R × T % of P</text>

  <rect x="172" y="48" width="150" height="36" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="247" y="64" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Compound Interest (CI)</text>
  <text x="247" y="78" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Successive: P(1 + R/100)ⁿ</text>

  <rect x="172" y="88" width="150" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="247" y="104" text-anchor="middle" fill="#78350f" font-size="11" font-weight="700" font-family="system-ui,sans-serif">Instalments</text>
  <text x="247" y="118" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">Equal periodic payments</text>

  <line x1="322" y1="26" x2="368" y2="26" stroke="#475569" stroke-width="1.5" marker-end="url(#int-map-arr)"/>
  <line x1="322" y1="66" x2="368" y2="54" stroke="#475569" stroke-width="1.5" marker-end="url(#int-map-arr)"/>
  <line x1="322" y1="66" x2="368" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#int-map-arr)"/>
  <line x1="322" y1="106" x2="368" y2="108" stroke="#475569" stroke-width="1.5" marker-end="url(#int-map-arr)"/>

  <rect x="372" y="8" width="142" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="443" y="28" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Ratio Scaling &amp; Multiples</text>

  <rect x="372" y="42" width="142" height="28" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="443" y="60" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Half-Yearly / Quarterly</text>

  <rect x="372" y="72" width="142" height="28" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="443" y="90" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">CI − SI Diff (2 yr &amp; 3 yr)</text>

  <rect x="372" y="102" width="142" height="24" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="443" y="118" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Present Value Method</text>

  <line x1="514" y1="24" x2="546" y2="60" stroke="#475569" stroke-width="1.2" marker-end="url(#int-map-arr)"/>
  <line x1="514" y1="56" x2="546" y2="64" stroke="#475569" stroke-width="1.2" marker-end="url(#int-map-arr)"/>
  <line x1="514" y1="86" x2="546" y2="68" stroke="#475569" stroke-width="1.2" marker-end="url(#int-map-arr)"/>
  <line x1="514" y1="114" x2="546" y2="74" stroke="#475569" stroke-width="1.2" marker-end="url(#int-map-arr)"/>

  <rect x="550" y="42" width="120" height="48" rx="8" fill="#1e293b"/>
  <text x="610" y="62" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">EXAM SPEED</text>
  <text x="610" y="78" text-anchor="middle" fill="#e2e8f0" font-size="9.5" font-family="system-ui,sans-serif">25–40 sec / Q</text>
</svg>`, 'Every SSC interest problem reduces to either linear percentage addition (SI), successive percentage multiplication (CI), or equating present values (instalments).')}

<h3 data-sec="Simple Interest (SI)">1. Simple Interest (SI)</h3>
${C('In Simple Interest, the principal <strong>P</strong> never changes—interest is calculated strictly on the original sum every year. Think of SI as a single flat percentage <strong>(R × T)%</strong> of <strong>P</strong>.')}
${bento(
  span(4, F('Simple Interest', '$SI = \\frac{P \\times R \\times T}{100}$', 'Flat $(R \\times T)\\%$ of $P$')),
  span(4, F('Final Amount', '$A = P + SI = P\\left(1 + \\frac{RT}{100}\\right)$', 'Direct multiplier')),
  span(4, F('Ratio Scaling', '$\\frac{SI_1}{SI_2} = \\frac{P_1 R_1 T_1}{P_2 R_2 T_2}$', 'Same $P \\Rightarrow SI \\propto R\\cdot T$'))
)}
${bento(
  span(6, F('Sum becomes n times (SI)', '$(n - 1) \\times 100 = R \\times T$', 'Doubles ($n=2$): $RT = 100$. Triples ($n=3$): $RT = 200$.')),
  span(6, F('Different rates across years', '$SI = P \\cdot \\frac{R_1T_1 + R_2T_2 + \\dots}{100}$', 'Add all $(R_i T_i)$ products first, apply to $P$ once.'))
)}
${key('If a sum becomes $n_1$ times in $T_1$ years at SI, to become $n_2$ times it takes $T_2 = T_1 \\times \\dfrac{n_2 - 1}{n_1 - 1}$ years. Never use $n_2/n_1$!')}
${trap('Always check whether the question asks for <strong>Interest (SI)</strong> or <strong>Amount (A = P + SI)</strong>. Also convert months to years by dividing by 12, and days by 365.')}

<h3 data-sec="Compound Interest (CI)">2. Compound Interest (CI)</h3>
${C('In Compound Interest, interest earned each period is added to the principal to earn interest in the next period. Use the <strong>ratio/fraction method</strong> when $R$ gives a clean fraction (e.g., $5\\% = 1/20$, $10\\% = 1/10$, $12.5\\% = 1/8$, $20\\% = 1/5$), and the <strong>effective percentage method</strong> for 2 or 3 years.')}
${bento(
  span(6, F('Compound Amount & CI', '$A = P\\left(1 + \\frac{R}{100}\\right)^n, \\quad CI = A - P$', '$n$ = number of compounding periods')),
  span(6, F('2-Year Effective CI Rate', '$R_{\\text{eff}} = 2R + \\frac{R^2}{100}\\%$', 'For unequal rates $x,y$: $x + y + \\frac{xy}{100}\\%$'))
)}
${bento(
  span(6, F('3-Year Effective CI Rate', '$R_{\\text{eff}} = 3R + \\frac{3R^2}{100} + \\frac{R^3}{10000}\\%$', 'Memorise $5\\% \\to 15.7625\\%$, $10\\% \\to 33.1\\%$')),
  span(6, F('Successive Years Amounts', '$R = \\frac{A_{t+1} - A_t}{A_t} \\times 100\\%$', 'Consecutive amounts form a GP with ratio $1 + R/100$'))
)}
${T(
  ['Rate (R)', 'Fraction', 'Ratio (P : A)', '2-Yr Effective CI', '3-Yr Effective CI'],
  [
    ['$4\\%$', '$1/25$', '$25 : 26$', '$8.16\\%$', '$12.4864\\%$'],
    ['$5\\%$', '$1/20$', '$20 : 21$', '$10.25\\%$', '$15.7625\\%$'],
    ['$8\\%$', '$2/25$', '$25 : 27$', '$16.64\\%$', '$25.9712\\%$'],
    ['$10\\%$', '$1/10$', '$10 : 11$', '$21\\%$', '$33.1\\%$'],
    ['$12.5\\%$', '$1/8$', '$8 : 9$', '$26.5625\\%$', '$42.3828\\%$'],
    ['$15\\%$', '$3/20$', '$20 : 23$', '$32.25\\%$', '$52.0875\\%$'],
    ['$20\\%$', '$1/5$', '$5 : 6$', '$44\\%$', '$72.8\\%$'],
  ]
)}
${C('<strong>Sum Multiplication Rule (CI):</strong> If a sum becomes $k$ times in $T$ years, it becomes $k^m$ times in $m \\cdot T$ years. Example: doubles in 4 yrs $\\Rightarrow$ 8 times ($2^3$) in $3 \\times 4 = 12$ yrs.')}

<h3 data-sec="Compounding Frequency">3. Compounding Frequency &amp; Fractional Time</h3>
${C('When interest is compounded more than once a year, adjust both the rate <strong>R</strong> and the number of periods <strong>n</strong> before applying any formula or ratio.')}
${T(
  ['Compounding Frequency', 'Periods per Year', 'Effective Rate / Period', 'Number of Periods (n) for T yrs', 'Formula'],
  [
    ['Annually', '1', '$R\\%$', '$T$', '$P(1 + R/100)^T$'],
    ['Half-Yearly (Semi-annual)', '2', '$R/2\\%$', '$2T$', '$P(1 + R/200)^{2T}$'],
    ['Quarterly', '4', '$R/4\\%$', '$4T$', '$P(1 + R/400)^{4T}$'],
    ['Every 8 months', '1.5', '$2R/3\\%$', '$3T/2$', '$P(1 + 2R/300)^{3T/2}$'],
    ['Fractional $T = a + b/c$', '—', '$R\\%$ then $\\frac{b}{c}R\\%$', '$a$ full + 1 part', '$P(1 + \\frac{R}{100})^a (1 + \\frac{bR}{100c})$'],
  ]
)}
${key('For finding $R$ when $P$, $A$, and $n$ are given: reduce $A/P$ to lowest terms and take the <strong>$n$-th root</strong>. Example: $15625 : 19683$ over $n=3$ half-years $\\Rightarrow \\sqrt[3]{15625} : \\sqrt[3]{19683} = 25 : 27 \\Rightarrow 2/25 = 8\\%$ per half-year $= 16\\%$ p.a.')}
${trap('After finding the half-yearly rate from $\\sqrt[n]{A/P}$, <strong>multiply by 2</strong> to get the per-annum rate (and by 4 for quarterly). Options always include the un-multiplied trap value!')}

<h3 data-sec="CI − SI Difference & Tree Method">4. CI − SI Difference &amp; Tree Method</h3>
${C('The difference between CI and SI arises purely from <strong>interest on previous interest</strong>. For 2 and 3 years, the direct formulas and the <strong>3-3-1 / 2-1 tree method</strong> save massive calculation time.')}
${MAP('CI Tree Method (2 Years vs 3 Years)', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CI tree method for 2 and 3 years">
  <rect x="14" y="10" width="310" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="169" y="30" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700" font-family="system-ui,sans-serif">2-Year Tree (Ratio 2 : 1)</text>
  <rect x="134" y="42" width="70" height="24" rx="5" fill="#0f172a"/>
  <text x="169" y="58" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="system-ui,sans-serif">P</text>
  <line x1="150" y1="66" x2="94" y2="86" stroke="#64748b" stroke-width="1.4"/>
  <line x1="188" y1="66" x2="244" y2="86" stroke="#64748b" stroke-width="1.4"/>
  <rect x="54" y="86" width="80" height="24" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="94" y="102" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">Yr 1: a</text>
  <rect x="204" y="86" width="80" height="24" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="244" y="102" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">Yr 2: a</text>
  <line x1="244" y1="110" x2="244" y2="117" stroke="#d97706" stroke-width="1.4"/>
  <rect x="196" y="114" width="96" height="20" rx="4" fill="#fef3c7" stroke="#d97706"/>
  <text x="244" y="128" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">b = a × R%</text>
  <text x="104" y="128" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">CI−SI = b</text>

  <rect x="356" y="10" width="310" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="511" y="30" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700" font-family="system-ui,sans-serif">3-Year Tree (Ratio 3 : 3 : 1)</text>
  <rect x="476" y="42" width="70" height="24" rx="5" fill="#0f172a"/>
  <text x="511" y="58" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="system-ui,sans-serif">P</text>
  <line x1="490" y1="66" x2="416" y2="86" stroke="#64748b" stroke-width="1.3"/>
  <line x1="511" y1="66" x2="511" y2="86" stroke="#64748b" stroke-width="1.3"/>
  <line x1="532" y1="66" x2="606" y2="86" stroke="#64748b" stroke-width="1.3"/>
  <rect x="380" y="86" width="72" height="22" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="416" y="101" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Yr 1: a</text>
  <rect x="475" y="86" width="72" height="22" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="511" y="101" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Yr 2: a</text>
  <rect x="570" y="86" width="72" height="22" rx="4" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="606" y="101" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Yr 3: a</text>
  <rect x="475" y="114" width="72" height="20" rx="4" fill="#fef3c7" stroke="#d97706"/>
  <text x="511" y="128" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">b</text>
  <rect x="562" y="114" width="88" height="20" rx="4" fill="#dcfce7" stroke="#16a34a"/>
  <text x="606" y="128" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700" font-family="system-ui,sans-serif">2b + c</text>
  <text x="416" y="128" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui,sans-serif">CI−SI = 3b+c</text>
</svg>`, 'Where a = P × R%, b = a × R%, and c = b × R%. Blue row = SI; yellow + green rows = CI − SI.')}
${bento(
  span(6, F('2-Year CI − SI Difference', '$CI - SI = P\\left(\\frac{R}{100}\\right)^2$', 'Also $\\frac{CI - SI}{SI} = \\frac{R}{200}$')),
  span(6, F('3-Year CI − SI Difference', '$CI - SI = P\\left(\\frac{R}{100}\\right)^2\\left(3 + \\frac{R}{100}\\right)$', 'Equals $3b + c$ in tree method'))
)}
${key('For 2-year problems when $CI$ and $SI$ are given: $R = \\dfrac{2(CI - SI)}{SI} \\times 100\\%$ and $P = \\dfrac{(SI_1)^2}{CI - SI}$, where $SI_1 = SI/2$ is 1-year interest.')}

<h3 data-sec="Instalments (SI & CI)">5. Instalments (SI &amp; CI)</h3>
${C('An instalment problem either repays a <strong>loan (present value $P$)</strong> or clears a <strong>future debt due after $n$ years ($D$)</strong> using equal periodic payments $x$.')}
${VS(
  'SI Instalment (Equal Payment x)',
  ['Each instalment $x$ earns SI for remaining years till maturity', 'Sum of matured instalments = Future debt $D$', '$D = n x + \\dfrac{R x}{100} \\cdot \\dfrac{n(n-1)}{2}$', 'Direct formula: $x = \\dfrac{100 D}{100n + \\frac{R n(n-1)}{2}}$'],
  'CI Instalment (Equal Payment x)',
  ['Discount each instalment back to present value $P$', 'Sum of present values = Loan amount $P$', '$P = \\dfrac{x}{(1 + r)} + \\dfrac{x}{(1 + r)^2} + \\dots + \\dfrac{x}{(1 + r)^n}$', '2-yr ratio: if $r = a/b$, set $P$ in $(b^2 + b(a+b)) : (a+b)^2$']
)}
${MAP('Instalment Timeline (n = 3 Equal Payments)', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Instalment timeline">
  <line x1="50" y1="48" x2="630" y2="48" stroke="#0f172a" stroke-width="2"/>
  <circle cx="80" cy="48" r="6" fill="#0f172a"/>
  <circle cx="255" cy="48" r="6" fill="#3b82f6"/>
  <circle cx="430" cy="48" r="6" fill="#3b82f6"/>
  <circle cx="605" cy="48" r="6" fill="#16a34a"/>
  <text x="80" y="32" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">t = 0</text>
  <text x="255" y="32" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">t = 1</text>
  <text x="430" y="32" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700" font-family="system-ui,sans-serif">t = 2</text>
  <text x="605" y="32" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700" font-family="system-ui,sans-serif">t = 3</text>
  <text x="80" y="70" text-anchor="middle" fill="#334155" font-size="10" font-family="system-ui,sans-serif">Loan P</text>
  <text x="255" y="70" text-anchor="middle" fill="#1e3a8a" font-size="10" font-family="system-ui,sans-serif">Pay x (2 yr left)</text>
  <text x="430" y="70" text-anchor="middle" fill="#1e3a8a" font-size="10" font-family="system-ui,sans-serif">Pay x (1 yr left)</text>
  <text x="605" y="70" text-anchor="middle" fill="#14532d" font-size="10" font-family="system-ui,sans-serif">Pay x (0 yr left)</text>
</svg>`, 'For SI instalments clearing a debt D due at t = 3: first x carries 2 yrs interest, second carries 1 yr, third carries 0 yrs.')}

<h3 data-sec="Growth & Depreciation">6. Growth &amp; Depreciation</h3>
${C('Population growth, production rise, and asset depreciation use the exact same compounding formula as CI—just replace $A$ with Final Value and $P$ with Initial Value.')}
${bento(
  span(6, F('Growth at R% p.a.', '$V_n = V_0\\left(1 + \\frac{R}{100}\\right)^n$', 'Rate: $R = \\left[\\left(\\frac{V_n}{V_0}\\right)^{1/n} - 1\\right] \\times 100\\%$')),
  span(6, F('Depreciation at R% p.a.', '$V_n = V_0\\left(1 - \\frac{R}{100}\\right)^n$', 'Value $n$ years ago: $\\frac{V_0}{(1 - R/100)^n}$'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Half-Yearly CI Rate (SSC CGL 2026 Tier-II)',
  'At what rate of interest per annum will a sum of ₹15,625 amount to ₹19,683 in 1 year 6 months, if the interest is compounded half-yearly?',
  'Time $= 1.5$ yrs $= 3$ half-years ($n = 3$).<br/>$\\dfrac{A}{P} = \\dfrac{19683}{15625} = \\left(\\dfrac{27}{25}\\right)^3$.<br/>So $1 + \\dfrac{r}{100} = \\dfrac{27}{25} \\Rightarrow r = \\dfrac{2}{25} \\times 100 = 8\\%$ per half-year.<br/>Annual rate $R = 2 \\times 8\\% = \\mathbf{16\\%\\text{ p.a.}}$'
)}
${ex('2. SI Ratio Scaling (SSC CGL 2025 Tier-I)',
  'If the simple interest on a certain sum of money for 4 years at 5% per annum is ₹500, what would be the simple interest on the same sum for 6 years at 7% per annum?',
  'Since $P$ is same, $SI \\propto R \\times T$.<br/>$R_1 T_1 = 5 \\times 4 = 20\\% \\to ₹500 \\implies 1\\% = ₹25$.<br/>$R_2 T_2 = 7 \\times 6 = 42\\% \\to 42 \\times 25 = \\mathbf{₹1,050}$.'
)}
${ex('3. Consecutive Years CI Amount (SSC CGL 2025 Tier-I)',
  'A certain sum amounts to ₹1,600 in 2 years and to ₹2,000 in 3 years at compound interest compounded annually. Find the rate of interest.',
  'Consecutive CI amounts form a GP, so the 3rd-year interest is simply on ₹1,600.<br/>$R = \\dfrac{2000 - 1600}{1600} \\times 100\\% = \\dfrac{400}{1600} \\times 100\\% = \\mathbf{25\\%\\text{ p.a.}}$'
)}
${ex('4. Compound Interest Half-Yearly (SSC CGL 2025 Tier-I)',
  'Calculate the compound interest on ₹5,000 for 2 years at 20% per annum when compounded half-yearly.',
  'Half-yearly: $r = 20/2 = 10\\%$, $n = 2 \\times 2 = 4$ half-years.<br/>Ratio multiplier for $10\\%$ over 4 periods: $\\left(\\dfrac{11}{10}\\right)^4 = \\dfrac{14641}{10000} = 1.4641$.<br/>$A = 5000 \\times 1.4641 = ₹7,320.50 \\Rightarrow CI = 7320.50 - 5000 = \\mathbf{₹2,320.50}$.'
)}
${ex('5. Growth Rate / Production Rise (SSC CGL 2025 Tier-I)',
  'The production of bottles rose to 26,000 from 16,000 in 2 years. Find the rate of growth per annum (approx).',
  '$\\dfrac{V_2}{V_0} = \\dfrac{26000}{16000} = \\dfrac{13}{8} = 1.625$.<br/>$1 + \\dfrac{R}{100} = \\sqrt{1.625} \\approx 1.2748 \\Rightarrow R \\approx \\mathbf{27.5\\%\\text{ p.a.}}$'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before locking an option', [
  'Did the question ask for <strong>Interest (SI/CI)</strong> or <strong>Amount (A = P + I)</strong>?',
  'For half-yearly compounding, did you use <strong>R/2</strong> and <strong>2T</strong>—and double the rate at the end when solving for R?',
  'For quarterly compounding, did you use <strong>R/4</strong> and <strong>4T</strong>—and multiply by 4 at the end?',
  'For 2-year CI − SI difference, did you apply $P(R/100)^2$ directly?',
  'For SI sum-multiple problems, did you use $(n - 1)$ instead of $n$?',
  'For instalments, did you distinguish SI (future debt $D$) from CI (present value loan $P$)?',
])}
{{CTA}}`
