import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-speed deviation, inclusion-exclusion, replacement, and weighted-average shortcuts for SSC CGL Tier 1 & Tier 2 (321 PYQs, 2017–2026).',
  refs: ['R.S. Aggarwal Quantitative Aptitude', 'Rakesh Yadav SSC Class Notes', 'SSC CGL PYQs 2017–2026'],
  scope: 'Simple average, deviation method, consecutive series, member added/removed/replaced, batting & bowling averages, weighted average & alligation, error correction, central tendency & dispersion traps',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '321 MCQs (320 simple-average, 1 weighted-average). Among the top-scoring arithmetic chapters in Tier 1 & Tier 2.'],
  ['Core Focus', 'Inclusion/exclusion of members, batsman innings, subgroup splits, weighted average, and deviation-based mental math.'],
  ['Recurring Traps', 'Confusing old vs new count (n vs n+1 or n−1), dividing total change by wrong group size, and mixing up mean/median/SD shift rules.'],
])}

${MAP('Average Concept & Speed Map', `<svg id="avg-map" viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="avg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">AVERAGE = Sum / Count</text>

  <line x1="270" y1="46" x2="90" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#avg-arr)"/>
  <line x1="315" y1="46" x2="255" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#avg-arr)"/>
  <line x1="365" y1="46" x2="425" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#avg-arr)"/>
  <line x1="410" y1="46" x2="590" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#avg-arr)"/>

  <rect x="10" y="84" width="155" height="54" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="87" y="106" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">Assumed Mean</text>
  <text x="87" y="124" text-anchor="middle" fill="#334155" font-size="10">Base + Sum(dev) / n</text>

  <rect x="178" y="84" width="155" height="54" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="255" y="106" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">Series &amp; AP</text>
  <text x="255" y="124" text-anchor="middle" fill="#334155" font-size="10">(First + Last) / 2</text>

  <rect x="347" y="84" width="155" height="54" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="424" y="106" text-anchor="middle" fill="#713f12" font-size="11.5" font-weight="700">Add / Remove / Swap</text>
  <text x="424" y="124" text-anchor="middle" fill="#334155" font-size="10">Equal-share balance</text>

  <rect x="515" y="84" width="155" height="54" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="592" y="106" text-anchor="middle" fill="#831843" font-size="11.5" font-weight="700">Weighted &amp; Alligation</text>
  <text x="592" y="124" text-anchor="middle" fill="#334155" font-size="10">Ratio of weights = n1 : n2</text>
</svg>`, 'Every SSC Average problem reduces to one of these four fast frameworks—avoid multiplying large totals whenever deviation works.')}

<h3 data-sec="Core Definition & Linear Properties">1. Core Definition &amp; Linear Properties</h3>
${C('The <strong>average (arithmetic mean)</strong> is the equal share each observation would receive if the total sum were distributed evenly. Thinking of average as an <em>equal-share level</em> lets you solve most SSC CGL questions mentally without computing big products.')}
${bento(
  span(6, F('Fundamental Formula', '$\\text{Avg} = \\frac{x_1 + x_2 + \\dots + x_n}{n} = \\frac{\\text{Sum}}{n}$', 'Equivalently, $\\text{Sum} = \\text{Avg} \\times n$.')),
  span(6, F('Assumed Mean (Deviation)', '$\\text{Avg} = A + \\frac{\\sum (x_i - A)}{n}$', 'Pick a convenient base $A$; sum only tiny signed differences.')),
)}
${T(
  ['Operation on EVERY observation $x_i$', 'Effect on Mean ($\\bar{x}$)', 'Effect on Median', 'Effect on SD ($\\sigma$)'],
  [
    ['Add $k$ ($x_i + k$)', '$\\bar{x} + k$', 'Median $+ k$', 'Unchanged ($\\sigma$)'],
    ['Subtract $k$ ($x_i - k$)', '$\\bar{x} - k$', 'Median $- k$', 'Unchanged ($\\sigma$)'],
    ['Multiply by $k$ ($k x_i$)', '$k \\bar{x}$', '$k \\times \\text{Median}$', '$|k| \\sigma$'],
    ['Divide by $k$ ($x_i / k$, $k\\neq 0$)', '$\\bar{x} / k$', 'Median $/ k$', '$\\sigma / |k|$'],
  ],
)}
${key('The sum of deviations from the true mean is <strong>always zero</strong>: $\\sum (x_i - \\bar{x}) = 0$. This single identity is the engine behind every shortcut below.')}
${trap('In SSC CGL 2026 Tier 2, questions on <strong>standard deviation shift</strong> ($X_i - 7$) appeared under Average. Remember: shifting data by a constant changes the mean and median, but <strong>never changes SD, variance, or range</strong>.')}

<h3 data-sec="Series & Consecutive Numbers">2. Series &amp; Consecutive Numbers</h3>
${C('Whenever numbers are in an <strong>Arithmetic Progression (AP)</strong>—consecutive integers, even, odd, or multiples of any number—the average is simply the exact middle term.')}
${bento(
  span(6, F('Any AP Series', '$\\text{Avg} = \\frac{\\text{First} + \\text{Last}}{2}$', 'If $n$ is odd, $\\text{Avg} =$ middle term. If $n$ is even, $\\text{Avg} =$ average of middle pair.')),
  span(6, F('Natural / Odd / Even', '$\\text{Nat: }\\frac{n+1}{2} \\quad \\text{Even: } n+1 \\quad \\text{Odd: } n$', 'For the first $n$ positive terms of each sequence.')),
  span(6, F('Squares of first $n$ naturals', '$\\frac{(n+1)(2n+1)}{6}$', 'Derived by dividing $\\frac{n(n+1)(2n+1)}{6}$ by $n$.')),
  span(6, F('Cubes of first $n$ naturals', '$\\frac{n(n+1)^2}{4}$', 'Derived by dividing $\\left[\\frac{n(n+1)}{2}\\right]^2$ by $n$.')),
)}
${key('<strong>Consecutive shift trick:</strong> If the average of $n$ consecutive integers is $A$, adding the next $k$ consecutive integers raises the average by $\\mathbf{k/2}$. For consecutive even or odd numbers, adding the next $k$ terms raises the average by $\\mathbf{k}$.')}

<h3 data-sec="Inclusion, Exclusion & Replacement">3. Inclusion, Exclusion &amp; Replacement</h3>
${C('Over 60% of SSC CGL Tier 1 Average PYQs involve a member joining, leaving, or being replaced. Use the <strong>equal-share balance</strong> model instead of writing two total equations.')}
${MAP('Balance Beam Intuition: Member Added or Replaced', `<svg id="avg-balance" viewBox="0 0 680 125" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="20" y="18" width="190" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="115" y="37" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">New Member Joins (n → n+1)</text>
  <text x="115" y="53" text-anchor="middle" fill="#334155" font-size="10.5">Avg ↑ by d ⇒ extra = d(n+1)</text>

  <rect x="245" y="18" width="190" height="44" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="340" y="37" text-anchor="middle" fill="#7f1d1d" font-size="11.5" font-weight="700">Member Leaves (n → n−1)</text>
  <text x="340" y="53" text-anchor="middle" fill="#334155" font-size="10.5">Avg ↓ by d ⇒ left = Old + d(n−1)</text>

  <rect x="470" y="18" width="190" height="44" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="565" y="37" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">Replacement (n stays n)</text>
  <text x="565" y="53" text-anchor="middle" fill="#334155" font-size="10.5">New = Old ± (n × d)</text>

  <rect x="20" y="76" width="640" height="36" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="340" y="99" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="600">Rule of thumb: Multiply the change in average (d) by the FINAL group size (n+1, n−1, or n).</text>
</svg>`, 'Using the final group size eliminates sign errors when solving joining, leaving, and replacement problems in under 10 seconds.')}
${bento(
  span(4, F('1 Member Joins', '$x_{\\text{new}} = A_{\\text{old}} + (n+1)\\Delta A$', 'If average rises by $\\Delta A$.')),
  span(4, F('1 Member Leaves', '$x_{\\text{left}} = A_{\\text{old}} - (n-1)\\Delta A$', '$\\Delta A = A_{\\text{new}} - A_{\\text{old}}$ (signed).')),
  span(4, F('1 Member Replaced', '$x_{\\text{new}} = x_{\\text{old}} + n\\,\\Delta A$', 'Count $n$ remains unchanged.')),
)}
${F('General $k$ Members Added', '$\\text{Sum of } k \\text{ new} = k \\cdot A_{\\text{old}} + (n + k)\\,\\Delta A \\implies A_k = A_{\\text{old}} + \\frac{n+k}{k}\\,\\Delta A$', 'Works equally for $k$ removed by using $n - k$ and flipping the sign of $\\Delta A$.')}
${trap('Never multiply $\\Delta A$ by the old count $n$ when someone joins! A teacher joining 10 students makes <strong>11</strong> people total, so the average rise applies to all 11.')}

<h3 data-sec="Weighted Average & Subgroup Splits">4. Weighted Average &amp; Subgroup Splits</h3>
${C('When two or more groups of different sizes $n_1, n_2$ have averages $A_1, A_2$, the combined average is pulled closer to the larger group. <strong>Alligation</strong> turns the weight ratio into a 3-second cross-difference.')}
${bento(
  span(6, F('Weighted Average', '$A_w = \\frac{n_1 A_1 + n_2 A_2 + \\dots + n_k A_k}{n_1 + n_2 + \\dots + n_k}$', 'When only the ratio $n_1 : n_2$ is given, plug the ratio directly.')),
  span(6, F('Alligation Ratio', '$\\frac{n_1}{n_2} = \\frac{A_2 - A_w}{A_w - A_1}$', 'Where $A_1 < A_w < A_2$.')),
)}
${MAP('Alligation Cross Diagram', `<svg id="avg-allig" viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <rect x="115" y="14" width="130" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="180" y="34" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">Group 1: A1</text>

  <rect x="435" y="14" width="130" height="32" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="500" y="34" text-anchor="middle" fill="#831843" font-size="12" font-weight="700">Group 2: A2</text>

  <rect x="270" y="54" width="140" height="32" rx="6" fill="#1e293b"/>
  <text x="340" y="74" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Combined: Aw</text>

  <line x1="210" y1="46" x2="290" y2="54" stroke="#64748b" stroke-width="1.5"/>
  <line x1="470" y1="46" x2="390" y2="54" stroke="#64748b" stroke-width="1.5"/>
  <line x1="290" y1="86" x2="210" y2="96" stroke="#64748b" stroke-width="1.5"/>
  <line x1="390" y1="86" x2="470" y2="96" stroke="#64748b" stroke-width="1.5"/>

  <rect x="115" y="96" width="130" height="30" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="180" y="115" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">n1 ~ |A2 − Aw|</text>

  <rect x="435" y="96" width="130" height="30" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="500" y="115" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">n2 ~ |Aw − A1|</text>
</svg>`, 'Alligation gives the ratio of counts (n1 : n2) directly. Check that the combined average Aw lies strictly between A1 and A2.')}
${key('<strong>Overlapping subgroup trick:</strong> If the average of $n$ numbers is $A$, the first $p$ numbers have average $A_1$, and the last $q$ numbers have average $A_2$: <br>• When $p + q = n + 1$ (middle term counted twice): $\\text{Middle} = A + p(A_1 - A) + q(A_2 - A)$. <br>• When $p + q = n - 1$ (middle term omitted): $\\text{Middle} = A - p(A_1 - A) - q(A_2 - A)$.')}

<h3 data-sec="Batting, Bowling & Error Correction">5. Batting, Bowling &amp; Error Correction</h3>
${T(
  ['Archetype', 'Fast Formula / Mental Model', 'Key Watch-out'],
  [
    ['Batsman $n$-th inning', '$\\text{Score}_n = A_{\\text{new}} + (n-1)\\Delta A$', 'Always uses total innings $n$ after the match.'],
    ['Exclude highest &amp; lowest', '$H + L = 2A_{\\text{old}} + (n-2)(A_{\\text{old}} - A_{\\text{new}})$', 'If $H - L$ is also given, solve $H, L$ in one line.'],
    ['Bowling average', '$\\text{Bowl Avg} = \\frac{\\text{Runs conceded}}{\\text{Wickets taken}}$', 'Lower is better! A decrease ($\\Delta A < 0$) means improvement.'],
    ['Wrongly read value', '$A_{\\text{correct}} = A_{\\text{wrong}} + \\frac{\\text{Correct} - \\text{Wrong}}{n}$', 'Sign matters: $\\text{Correct} - \\text{Wrong}$.'],
    ['Average speed (equal dist.)', '$v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2}$', 'Harmonic mean—never take $(v_1 + v_2)/2$!'],
  ],
)}
${trap('For <strong>bowling average</strong> questions (e.g., takes 5 wickets for 26 runs and average decreases by 0.4), always use alligation between old bowling average and current match average ($26/5 = 5.2$) to get the ratio of old wickets to new wickets.')}

<h3 data-sec="Median & Dispersion (Tier 2 Bonus)">6. Median &amp; Dispersion (Tier 2 Bonus)</h3>
${C('SSC CGL Tier 2 occasionally mixes grouped-data <strong>median</strong> and <strong>standard deviation</strong> questions with Average. Keep these two formulas ready.')}
${bento(
  span(6, F('Grouped Data Median', '$M = L + \\left(\\frac{\\frac{N}{2} - cf}{f}\\right) \\times h$', '$L$ = lower limit of median class, $cf$ = cumulative freq. before it, $f$ = its freq., $h$ = class width.')),
  span(6, F('Mean-Median-Mode Relation', '$\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$', 'Standard empirical relation for moderately skewed distributions.')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. New Member Joins (SSC CGL 2025 Tier 1)',
  'The average age of 10 students in a class increases by 1 year when a 30-year-old teacher joins them. What was the original average age of the students?',
  '<strong>Deviation shortcut:</strong> After the teacher joins, there are $n + 1 = 11$ people. Each gains $1$ year, so total increase $= 11 \\times 1 = 11$ years.<br>Thus, $30 = A_{\\text{old}} + 11 \\implies A_{\\text{old}} = 30 - 11 = \\mathbf{19\\text{ years}}$.',
)}
${ex(
  '2. Adding $k$ New Students (SSC CGL 2025 Tier 1)',
  'A class of 60 students has an average score of 75. If 5 new students are added and the class average increases by 1, what is the average score of the 5 new students?',
  '<strong>Fast formula:</strong> $A_5 = A_{\\text{old}} + \\frac{n+k}{k}\\,\\Delta A = 75 + \\frac{60+5}{5} \\times 1 = 75 + 13 = \\mathbf{88}$.<br><em>Check:</em> Total jump across 65 students is $65$, split equally among 5 newcomers $= +13$ each above 75.',
)}
${ex(
  '3. Removing Numbers (SSC CGL 2025 Tier 1)',
  'The average of 8 numbers is 56. If two of them are removed and the new average becomes 54, what is the average of the two removed numbers?',
  '<strong>Balance method:</strong> Remaining 6 numbers each lost $2$, so total drop left behind $= 6 \\times 2 = 12$.<br>The 2 removed numbers carried away that extra $12$, i.e. $+6$ each above 56.<br>So their average $= 56 + 6 = \\mathbf{62}$.',
)}
${ex(
  '4. Subgroup Split (SSC CGL 2025 Tier 1)',
  'If the average of ten numbers is 50 and the average of the first six numbers is 45, what is the average of the last four numbers?',
  '<strong>Zero-sum deviation:</strong> First 6 numbers are each $-5$ below 50, so total deficit $= 6 \\times (-5) = -30$.<br>To balance to zero, the last 4 numbers must carry a surplus of $+30$, i.e. $+30/4 = +7.5$ each.<br>Average of last 4 $= 50 + 7.5 = \\mathbf{57.5}$.',
)}
${ex(
  '5. Excluding Highest Score (SSC CGL 2025 Tier 1)',
  'The average score of a batsman in 20 innings is 42. If his highest score of 120 is excluded, what is the new average?',
  '<strong>Excess redistribution:</strong> The excluded score of 120 is $120 - 42 = 78$ runs above the mean.<br>Removing that excess drops the remaining 19 innings by $\\frac{78}{19} \\approx 4.11$.<br>New average $= 42 - \\frac{78}{19} = \\mathbf{37.89}$ (approx. $37.9$).',
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before submitting any Average MCQ', [
  'Check whether the question asks for the <strong>original</strong> average or the <strong>new</strong> average.',
  'In add/remove/replace problems, multiply $\\Delta A$ by the <strong>final count</strong> ($n+k$, $n-k$, or $n$).',
  'Verify the sum of deviations from your assumed mean equals $n \\times (\\text{true mean} - A)$.',
  'For equal distances at different speeds, always use harmonic mean $\\frac{2v_1v_2}{v_1+v_2}$, never arithmetic mean.',
  'Adding/subtracting a constant $k$ shifts Mean and Median by $k$, but leaves <strong>SD and Variance unchanged</strong>.',
  'Use <strong>Alligation</strong> whenever two subgroup averages and the combined average are given to find the ratio of counts.',
])}
{{CTA}}`
