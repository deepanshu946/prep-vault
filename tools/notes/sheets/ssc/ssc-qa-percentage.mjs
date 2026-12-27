import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master percentage-to-fraction speed tables, successive change, price–consumption inverse ratios, and income–expenditure–savings shifts for SSC CGL.',
  refs: ['R.S. Aggarwal Quantitative Aptitude', 'Kiran SSC Mathematics Chapterwise', 'SSC PYQs 2017–2026'],
  scope: 'Basic Percentage, Fraction Equivalents, Successive Change, Price–Consumption & Income–Savings, Population & Depreciation, Exams & Venn Diagrams',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '350 tagged MCQs (2017–2026): 340 basic percentage, 9 successive change, 1 population & depreciation'],
  ['Focus', 'Fraction conversion, AB rule, price–consumption inverse ratio, income–expenditure–savings alligation'],
  ['Traps', 'Shifting the base value, adding successive % directly, confusing original vs reduced price'],
])}
${MAP('Percentage Concept Map', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <defs>
    <marker id="pct-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="118" height="52" rx="8" fill="#0f172a"/>
  <text x="67" y="56" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">PERCENTAGE</text>
  <text x="67" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">x% = x / 100</text>
  <line x1="126" y1="60" x2="152" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#pct-arr)"/>
  <line x1="140" y1="22" x2="140" y2="98" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="140" y1="22" x2="152" y2="22" stroke="#475569" stroke-width="1.2" marker-end="url(#pct-arr)"/>
  <line x1="140" y1="98" x2="152" y2="98" stroke="#475569" stroke-width="1.2" marker-end="url(#pct-arr)"/>
  <rect x="156" y="4" width="154" height="34" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="233" y="19" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Fraction Table</text>
  <text x="233" y="32" text-anchor="middle" fill="#3b82f6" font-size="9">1/2 to 1/20 speed math</text>
  <rect x="156" y="43" width="154" height="34" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="233" y="58" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Successive Change</text>
  <text x="233" y="71" text-anchor="middle" fill="#16a34a" font-size="9">a + b + ab/100</text>
  <rect x="156" y="82" width="154" height="34" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="233" y="97" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="700">Base Shift (AB Rule)</text>
  <text x="233" y="110" text-anchor="middle" fill="#b45309" font-size="9">Restore &amp; inverse ratio</text>
  <line x1="310" y1="21" x2="342" y2="21" stroke="#475569" stroke-width="1.2" marker-end="url(#pct-arr)"/>
  <line x1="310" y1="60" x2="342" y2="60" stroke="#475569" stroke-width="1.2" marker-end="url(#pct-arr)"/>
  <line x1="310" y1="99" x2="342" y2="99" stroke="#475569" stroke-width="1.2" marker-end="url(#pct-arr)"/>
  <rect x="346" y="4" width="154" height="34" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="423" y="19" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Income = Exp + Sav</text>
  <text x="423" y="32" text-anchor="middle" fill="#475569" font-size="9">Alligation / weighted avg</text>
  <rect x="346" y="43" width="154" height="34" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="423" y="58" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Population &amp; Dep.</text>
  <text x="423" y="71" text-anchor="middle" fill="#475569" font-size="9">P(1 ± r/100) to power n</text>
  <rect x="346" y="82" width="154" height="34" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="423" y="97" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Price × Qty = Exp</text>
  <text x="423" y="110" text-anchor="middle" fill="#475569" font-size="9">Constant spend → inverse</text>
  <line x1="500" y1="21" x2="528" y2="54" stroke="#475569" stroke-width="1.2" marker-end="url(#pct-arr)"/>
  <line x1="500" y1="60" x2="528" y2="60" stroke="#475569" stroke-width="1.2" marker-end="url(#pct-arr)"/>
  <line x1="500" y1="99" x2="528" y2="66" stroke="#475569" stroke-width="1.2" marker-end="url(#pct-arr)"/>
  <rect x="532" y="34" width="140" height="52" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
  <text x="602" y="55" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700">Exams &amp; Venn</text>
  <text x="602" y="71" text-anchor="middle" fill="#dc2626" font-size="9">Pass/fail &amp; grace marks</text>
</svg>`, 'High-yield SSC CGL percentage map linking core definitions to exam archetypes.')}

<h3 data-sec="Basic Percentage & Fraction Table">1. Basic Percentage & Fraction Table</h3>
${C('Converting percentages to fractions turns multi-step SSC arithmetic into 5-second mental math. Always memorize standard reciprocals from $\\frac{1}{2}$ to $\\frac{1}{20}$ and their key multiples.')}
${T(
  ['Fraction', 'Percentage', 'Fraction', 'Percentage', 'Fraction', 'Percentage'],
  [
    ['$\\frac{1}{2}$', '$50\\%$', '$\\frac{1}{7}$', '$14\\frac{2}{7}\\%$', '$\\frac{1}{12}$', '$8\\frac{1}{3}\\%$'],
    ['$\\frac{1}{3}$', '$33\\frac{1}{3}\\%$', '$\\frac{1}{8}$', '$12.5\\%$', '$\\frac{1}{14}$', '$7\\frac{1}{7}\\%$'],
    ['$\\frac{1}{4}$', '$25\\%$', '$\\frac{1}{9}$', '$11\\frac{1}{9}\\%$', '$\\frac{1}{15}$', '$6\\frac{2}{3}\\%$'],
    ['$\\frac{1}{5}$', '$20\\%$', '$\\frac{1}{10}$', '$10\\%$', '$\\frac{1}{16}$', '$6.25\\%$'],
    ['$\\frac{1}{6}$', '$16\\frac{2}{3}\\%$', '$\\frac{1}{11}$', '$9\\frac{1}{11}\\%$', '$\\frac{1}{20}$', '$5\\%$'],
  ]
)}
${bento(
  span(6, F('Percentage Value', '$x\\%\\text{ of }y = \\dfrac{x}{100}\\times y = y\\%\\text{ of }x$', 'Commutative swap saves time!')),
  span(6, F('Percentage Change', '$\\Delta\\% = \\dfrac{\\text{New} - \\text{Old}}{\\text{Old}}\\times 100$', 'Base is always the OLD value.'))
)}
${key('<strong>Swap Trick:</strong> Need $16\\%$ of $25$? Compute $25\\%$ of $16 = \\frac{1}{4}\\times 16 = 4$ instantly.')}

<h3 data-sec="Base Comparison & AB Rule">2. Base Comparison & AB Rule</h3>
${C('Whenever two quantities $A$ and $B$ are compared by percentage, the word after <strong>"than"</strong> or <strong>"of"</strong> is the denominator (base).')}
${bento(
  span(6, F('Restore Original Value', 'If $+x\\%$, then reduce by $\\dfrac{x}{100+x}\\times 100\\%$', 'And if $-x\\%$, increase by $\\dfrac{x}{100-x}\\times 100\\%$.')),
  span(6, F('More / Less Comparison', 'If $A$ is $r\\%$ more than $B$, $B$ is $\\dfrac{r}{100+r}\\times 100\\%$ less than $A$', 'Use fraction: $+\\frac{1}{n} \\leftrightarrow -\\frac{1}{n+1}$.'))
)}
${MAP('Fraction Step Ladder (AB Rule)', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <defs>
    <marker id="pct-ab" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="20" y="18" width="128" height="60" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="84" y="42" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Original = 100</text>
  <text x="84" y="60" text-anchor="middle" fill="#3b82f6" font-size="9.5">Base value</text>
  <line x1="148" y1="36" x2="262" y2="36" stroke="#2563eb" stroke-width="1.5" marker-end="url(#pct-ab)"/>
  <text x="205" y="28" text-anchor="middle" fill="#16a34a" font-size="10" font-weight="700">+25% (+1/4)</text>
  <line x1="262" y1="62" x2="148" y2="62" stroke="#dc2626" stroke-width="1.5" marker-end="url(#pct-ab)"/>
  <text x="205" y="78" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">-20% (-1/5)</text>
  <rect x="266" y="18" width="128" height="60" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="330" y="42" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">New = 125</text>
  <text x="330" y="60" text-anchor="middle" fill="#16a34a" font-size="9.5">Shifted base</text>
  <rect x="424" y="14" width="236" height="68" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="542" y="34" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Quick Reciprocal Pairs</text>
  <text x="542" y="51" text-anchor="middle" fill="#334155" font-size="9.5">+20% (+1/5)  &#8596;  -16.67% (-1/6)</text>
  <text x="542" y="67" text-anchor="middle" fill="#334155" font-size="9.5">+33.33% (+1/3)  &#8596;  -25% (-1/4)</text>
</svg>`, 'Increasing by 1/n requires decreasing by 1/(n+1) to return to the original value.')}
${trap('A $30\\%$ increase followed by a $30\\%$ decrease does <strong>NOT</strong> return to the original value; it gives a net <strong>$-9\\%$</strong> change.')}

<h3 data-sec="Successive Percentage Change">3. Successive Percentage Change</h3>
${C('When a value changes by $a\\%$ and then by $b\\%$ on the new value, use the net formula or the ratio multiplier method.')}
${bento(
  span(6, F('Two Successive Changes', '$\\text{Net}\\% = a + b + \\dfrac{ab}{100}$', 'Use negative sign for decrease.')),
  span(6, F('Equal Up & Down', 'If $+x\\%$ then $-x\\%$: $\\text{Net}\\% = -\\dfrac{x^2}{100}\\%$', 'Always a net loss/decrease.'))
)}
${STEPS('Ratio Multiplier Method (3+ changes or awkward fractions)', [
  'Convert each percentage change to a fraction: $+\\frac{p}{q} \\to \\frac{q+p}{q}$, $-\\frac{p}{q} \\to \\frac{q-p}{q}$.',
  'Multiply all initial denominators together to get the Initial unit, and all new numerators to get the Final unit.',
  'Cancel common factors across left and right before multiplying to keep numbers small.',
])}
${MAP('Successive Change Visual (Area Model: +20% then +10%)', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <rect x="24" y="16" width="120" height="64" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="84" y="44" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Initial: 100</text>
  <text x="84" y="61" text-anchor="middle" fill="#3b82f6" font-size="9.5">(10 × 10)</text>
  <text x="166" y="52" text-anchor="middle" fill="#475569" font-size="14" font-weight="700">&#8594;</text>
  <rect x="190" y="16" width="144" height="64" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="262" y="44" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">After +20%: 120</text>
  <text x="262" y="61" text-anchor="middle" fill="#16a34a" font-size="9.5">(12 × 10)</text>
  <text x="356" y="52" text-anchor="middle" fill="#475569" font-size="14" font-weight="700">&#8594;</text>
  <rect x="380" y="10" width="160" height="76" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="460" y="42" text-anchor="middle" fill="#78350f" font-size="11" font-weight="700">After +10%: 132</text>
  <text x="460" y="59" text-anchor="middle" fill="#b45309" font-size="9.5">20 + 10 + 2 = +32%</text>
  <rect x="560" y="20" width="102" height="56" rx="6" fill="#0f172a"/>
  <text x="611" y="44" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">Cross Term</text>
  <text x="611" y="60" text-anchor="middle" fill="#cbd5e1" font-size="9.5">ab/100 = +2%</text>
</svg>`, 'For +20% and +10%, the extra +2% comes from taking 10% of the already-added 20%.')}

<h3 data-sec="Price, Consumption & Expenditure">4. Price, Consumption & Expenditure</h3>
${C('This is one of the highest-frequency SSC CGL Tier-1 archetypes. Since $\\text{Expenditure} = \\text{Price} \\times \\text{Consumption}$, keeping expenditure constant makes price and consumption inversely proportional.')}
${bento(
  span(6, F('Inverse Ratio Rule', 'If $P_1 : P_2 = a : b$ and $E$ is constant, then $Q_1 : Q_2 = b : a$', 'Difference in units corresponds to extra kg bought.')),
  span(6, F('Reduced Price Shortcut', '$P_{\\text{new}} = \\dfrac{r\\%\\text{ of Budget}}{\\text{Extra Qty}}$', 'Then $P_{\\text{old}} = P_{\\text{new}}\\div(1 - \\frac{r}{100})$.'))
)}
${trap('In "reduction of $20\\%$ enables buying $5\\text{ kg}$ more for Rs. $200$", $20\\%$ of $200 = 40$ divided by $5 = \\text{Rs. }8/\\text{kg}$ is the <strong>NEW (reduced)</strong> price, NOT the original price ($\\text{Rs. }10/\\text{kg}$).')}

<h3 data-sec="Income, Expenditure & Savings">5. Income, Expenditure & Savings</h3>
${C('Since $\\text{Income} = \\text{Expenditure} + \\text{Savings}$, treat the ratio of Expenditure to Savings as weights on a 100-unit income scale.')}
${T(
  ['Archetype', 'Best Method', 'Formula / Setup'],
  [
    ['Spends $a\\%$ on rent, $b\\%$ on food (same base)', 'Direct subtraction', 'Savings $= (100 - a - b)\\%$ of Income'],
    ['Spends $a\\%$ on rent, $b\\%$ of <em>remaining</em> on food', 'Successive multiplier', 'Remaining $= I(1 - \\frac{a}{100})(1 - \\frac{b}{100})$'],
    ['Income $+i\\%$, Exp $+e\\%$, find Savings $\\Delta\\%$', '100-unit table', 'Compute new $I$, new $E$, then $\\text{New }S = I\' - E\'$'],
    ['Alligation shortcut', 'Weighted average', '$\\frac{E}{S} = \\frac{s - i}{i - e}$ (keep signs!)'],
  ]
)}
${key('Whenever percentages are taken <strong>"of the remaining"</strong>, never add them directly—always multiply the remaining fractions.')}

<h3 data-sec="Population & Depreciation">6. Population & Depreciation</h3>
${C('Compound population growth and machine depreciation follow the exact same multiplier pattern as successive percentage change.')}
${bento(
  span(6, F('Growth After n Years', '$P_n = P_0\\left(1 + \\dfrac{r}{100}\\right)^n$', 'For $n$ years ago, divide by $(1 + \\frac{r}{100})^n$.')),
  span(6, F('Depreciation After n Years', '$V_n = V_0\\left(1 - \\dfrac{r}{100}\\right)^n$', 'If rates differ: multiply $(1 - \\frac{r_1}{100})(1 - \\frac{r_2}{100})$.'))
)}
${MAP('3-Year Growth / Depreciation Timeline', `<svg viewBox="0 0 680 86" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <line x1="60" y1="44" x2="620" y2="44" stroke="#64748b" stroke-width="2"/>
  <circle cx="80" cy="44" r="10" fill="#0f172a"/>
  <text x="80" y="24" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Year 0</text>
  <text x="80" y="70" text-anchor="middle" fill="#334155" font-size="10">P (Present)</text>
  <circle cx="260" cy="44" r="10" fill="#2563eb"/>
  <text x="260" y="24" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Year 1</text>
  <text x="260" y="70" text-anchor="middle" fill="#334155" font-size="10">P × k</text>
  <circle cx="440" cy="44" r="10" fill="#2563eb"/>
  <text x="440" y="24" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Year 2</text>
  <text x="440" y="70" text-anchor="middle" fill="#334155" font-size="10">P × k²</text>
  <circle cx="600" cy="44" r="10" fill="#16a34a"/>
  <text x="600" y="24" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Year 3</text>
  <text x="600" y="70" text-anchor="middle" fill="#334155" font-size="10">P × k³</text>
  <text x="170" y="38" text-anchor="middle" fill="#475569" font-size="9.5">× k = (1 ± r/100)</text>
  <text x="350" y="38" text-anchor="middle" fill="#475569" font-size="9.5">× k</text>
  <text x="520" y="38" text-anchor="middle" fill="#475569" font-size="9.5">× k</text>
</svg>`, 'Each year multiplies the previous year value by the constant factor k = 1 ± r/100.')}

<h3 data-sec="Exams, Marks & Venn Diagrams">7. Exams, Marks & Venn Diagrams</h3>
${bento(
  span(6, F('Pass Marks Difference', '$\\text{Max Marks} = \\dfrac{\\text{Marks Gap}}{\\text{\\% Gap}}\\times 100$', 'Add shortfall to fail score; subtract excess from pass score.')),
  span(6, F('Two-Set Venn Rule', '$n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$', 'Fail in neither = $100\\% - n(A\\cup B)$.'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Savings from Same Base (SSC CGL 2025)', 'A man spends $30\\%$ of his salary on rent, $20\\%$ on groceries, and $25\\%$ on other expenses. If he saves Rs. $9{,}000$, what is his salary?', 'Total spent $= 30\\% + 20\\% + 25\\% = 75\\%$. So savings $= 25\\% = \\frac{1}{4}$ of salary. Since $\\frac{1}{4} = 9{,}000$, salary $= 9{,}000 \\times 4 = \\mathbf{Rs.\\ 36{,}000}$.')}
${ex('2. Price–Consumption Inverse Ratio (SSC CGL 2025)', 'A reduction of $20\\%$ in the price of sugar enables a person to buy $5\\text{ kg}$ more for Rs. $200$. What is the original price per kg?', 'Reduced (new) price $= \\frac{20\\%\\text{ of }200}{5} = \\frac{40}{5} = \\text{Rs. }8/\\text{kg}$. Since $20\\%$ off means $80\\% = \\frac{4}{5}$ of original, original price $= 8 \\times \\frac{5}{4} = \\mathbf{Rs.\\ 10/\\text{kg}}$.')}
${ex('3. Income–Expenditure–Savings Shift (SSC CGL 2025)', 'A man spends $70\\%$ of his income. His income increases by $10\\%$ and his expenditure by $5\\%$. What is the percentage increase in his savings?', 'Take Income $= 100$, Exp $= 70$, Savings $= 30$. New Income $= 110$, New Exp $= 70 + 5\\%(70) = 73.5$. New Savings $= 110 - 73.5 = 36.5$. Increase $= \\frac{36.5 - 30}{30}\\times 100 = \\frac{650}{30} = \\mathbf{21\\frac{2}{3}\\%}$.')}
${ex('4. Nested Attempt & Accuracy (SSC CGL 2025)', 'A candidate attempted $75\\%$ of the $200$ questions in an exam and got $80\\%$ of the attempted ones correct. How many did he get right?', 'Attempted $= 75\\%$ of $200 = 150$. Correct $= 80\\%$ of $150 = \\frac{4}{5}\\times 150 = \\mathbf{120}$.')}
${ex('5. Restoring Original Value (SSC CGL 2025)', 'A value is increased by $30\\%$ and then decreased by an unknown percentage to return to the original value. What is the percentage decrease required?', 'Required decrease $= \\frac{30}{100 + 30}\\times 100 = \\frac{300}{13} = \\mathbf{23\\frac{1}{13}\\%}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before submitting', [
  'Check the base word: value after "of" or "than" always goes in the denominator.',
  'Convert $12.5\\% = \\frac{1}{8}$, $16\\frac{2}{3}\\% = \\frac{1}{6}$, $14\\frac{2}{7}\\% = \\frac{1}{7}$, $8\\frac{1}{3}\\% = \\frac{1}{12}$ immediately.',
  'Use $a + b + \\frac{ab}{100}$ for two successive changes; use fraction multipliers for 3+ changes.',
  'In price–consumption problems, verify whether the stem asks for the <strong>original</strong> price or the <strong>reduced/new</strong> price.',
  'Distinguish direct expenses (add %) from "of the remaining" expenses (multiply remaining fractions).',
  'For income–expenditure–savings shifts, set Income $= 100$ and compute new values in 10 seconds.',
])}
{{CTA}}`
