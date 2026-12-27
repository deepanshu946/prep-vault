import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'LCM method, efficiency ratios, joining/leaving timelines, alternate days, MDH chain rule, pipes & cisterns, and wages — built for 30-second SSC CGL solves.',
  refs: ['Quantitative Aptitude — R.S. Aggarwal', 'SSC CGL Tier-I & Tier-II PYQs 2017–2026'],
  scope: 'work-and-efficiency (436 PYQs) · wages (3 PYQs) · pipes & cisterns · MDH chain rule',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '439 tagged PYQs (2017–2026) — 436 on work & efficiency, 3 on wages. Guaranteed 1–3 questions per Tier-I/II shift.'],
  ['Focus', 'LCM total-work method, mid-task joining/leaving/replacement, efficiency ratios, MDH chain rule, and fill/empty pipes.'],
  ['Traps', 'Forgetting to subtract already-completed work, mixing up "ratio of days" with "ratio of efficiency", and ignoring the final positive cycle on alternate days.'],
])}

${MAP('Concept Map — Time & Work', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Time and Work concept map">
  <defs>
    <marker id="tw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="38" width="118" height="52" rx="8" fill="#0f172a"/>
  <text x="67" y="60" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700" font-family="sans-serif">Total Work = LCM</text>
  <text x="67" y="76" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="sans-serif">W = Eff × Time</text>

  <line x1="126" y1="64" x2="156" y2="30" stroke="#475569" stroke-width="1.4" marker-end="url(#tw-arr)"/>
  <line x1="126" y1="64" x2="156" y2="64" stroke="#475569" stroke-width="1.4" marker-end="url(#tw-arr)"/>
  <line x1="126" y1="64" x2="156" y2="98" stroke="#475569" stroke-width="1.4" marker-end="url(#tw-arr)"/>

  <rect x="160" y="10" width="142" height="34" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="231" y="31" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="600" font-family="sans-serif">Efficiency Ratio (E ∝ 1/T)</text>

  <rect x="160" y="48" width="142" height="32" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="231" y="68" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="600" font-family="sans-serif">Join / Leave / Replace</text>

  <rect x="160" y="84" width="142" height="34" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="231" y="105" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="600" font-family="sans-serif">Alternate Days &amp; Pipes</text>

  <line x1="302" y1="27" x2="342" y2="27" stroke="#475569" stroke-width="1.3" marker-end="url(#tw-arr)"/>
  <line x1="302" y1="64" x2="342" y2="64" stroke="#475569" stroke-width="1.3" marker-end="url(#tw-arr)"/>
  <line x1="302" y1="101" x2="342" y2="101" stroke="#475569" stroke-width="1.3" marker-end="url(#tw-arr)"/>

  <rect x="346" y="10" width="146" height="34" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="419" y="31" text-anchor="middle" fill="#831843" font-size="10.5" font-weight="600" font-family="sans-serif">Work &amp; Wages (Share ∝ W)</text>

  <rect x="346" y="48" width="146" height="32" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="419" y="68" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="600" font-family="sans-serif">MDH Chain Rule</text>

  <rect x="346" y="84" width="146" height="34" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="419" y="105" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="600" font-family="sans-serif">Net Rate (Inlet − Outlet)</text>

  <line x1="492" y1="27" x2="528" y2="60" stroke="#475569" stroke-width="1.2" marker-end="url(#tw-arr)"/>
  <line x1="492" y1="64" x2="528" y2="64" stroke="#475569" stroke-width="1.2" marker-end="url(#tw-arr)"/>
  <line x1="492" y1="101" x2="528" y2="68" stroke="#475569" stroke-width="1.2" marker-end="url(#tw-arr)"/>

  <rect x="532" y="38" width="138" height="52" rx="8" fill="#1e293b"/>
  <text x="601" y="60" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">Speed Target</text>
  <text x="601" y="76" text-anchor="middle" fill="#93c5fd" font-size="9.5" font-family="sans-serif">&lt; 30 s per MCQ</text>
</svg>`, 'Every SSC Time & Work question collapses to one identity: Total Work = Efficiency × Time.')}

<h3 data-sec="1. LCM Method & Core Rate Identity">1. LCM Method & Core Rate Identity</h3>
${C('Skip fractions completely. Assign <b>Total Work = LCM of all given days</b> so every worker has an integer daily output (efficiency).')}
${bento(
  span(6, F('Fundamental Identity', '$W = E \\times T \\implies T = \\frac{W}{E}$', 'E = units/day, T = days')),
  span(6, F('Two Workers Together', '$T_{A+B} = \\frac{a \\cdot b}{a + b}$', 'A takes a days, B takes b days'))
)}
${bento(
  span(6, F('Difference / Alone Time', '$T_B = \\frac{a \\cdot t}{a - t}$', 'A alone = a days, A+B = t days')),
  span(6, F('Three Workers Together', '$\\frac{1}{T} = \\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}$', 'Use LCM instead of adding fractions'))
)}
${DEF('Work-Unit Method', 'If A takes 15 days and B takes 20 days, set Total Work = LCM(15, 20) = 60 units. Then E(A) = 4 units/day, E(B) = 3 units/day, E(A+B) = 7 units/day, so Time = 60/7 days.')}

<div class="fig-wrap">
  <svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LCM work bar visual">
    <text x="12" y="20" fill="#0f172a" font-size="11" font-weight="700" font-family="sans-serif">LCM Bar Example: Total Work = 60 units (A = 15 days, B = 20 days)</text>
    <rect x="12" y="30" width="656" height="24" rx="5" fill="#e2e8f0"/>
    <rect x="12" y="30" width="375" height="24" rx="5" fill="#3b82f6"/>
    <rect x="387" y="30" width="281" height="24" rx="5" fill="#10b981"/>
    <text x="199" y="46" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="sans-serif">A: 4 units/day × (60/7) days ≈ 34.3 u</text>
    <text x="527" y="46" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="sans-serif">B: 3 units/day × (60/7) days ≈ 25.7 u</text>
    <text x="12" y="76" fill="#475569" font-size="10" font-family="sans-serif">Combined rate = 4 + 3 = 7 units/day → Together time = 60 ÷ 7 = 8 4/7 days (zero fractions needed during setup!)</text>
  </svg>
</div>

${key('If a question gives <b>page-copying or item rates</b> (e.g., 50 pages in 10 hours), divide directly to get rate in pages/hour — no LCM required.')}

<h3 data-sec="2. Efficiency Ratio & Inverse Law">2. Efficiency Ratio & Inverse Law</h3>
${C('For a fixed amount of work, <b>Efficiency is inversely proportional to Time</b>. SSC loves disguising simple ratio questions as percentage-more-efficient statements.')}
${bento(
  span(6, F('Two Workers', '$E_A : E_B = x : y \\implies T_A : T_B = y : x$', 'Flip the pair')),
  span(6, F('Three Workers', '$E_A : E_B : E_C = x : y : z \\implies T_A : T_B : T_C = \\frac{1}{x} : \\frac{1}{y} : \\frac{1}{z}$', 'Multiply by LCM(x, y, z)'))
)}
${T(['Statement', 'Efficiency Ratio (A : B)', 'Time Ratio (A : B)', 'Quick Check'], [
  ['A is 50% more efficient than B', '150 : 100 = 3 : 2', '2 : 3', 'A takes 2/3 of B’s time'],
  ['A is 25% less efficient than B', '75 : 100 = 3 : 4', '4 : 3', 'A takes 4/3 of B’s time'],
  ['A is twice as good as B', '2 : 1', '1 : 2', 'A+B = 3 units/day'],
  ['A is thrice as fast as B', '3 : 1', '1 : 3', 'Diff in time = 2 parts'],
])}
${trap('When "A is 20% more efficient than B", write <b>A = 1.2B</b> (6 : 5), NOT B = 0.8A (5 : 4). That sign flip is the #1 efficiency error.')}

<h3 data-sec="3. Joining, Leaving & Replacement">3. Joining, Leaving & Replacement</h3>
${C('Draw a quick horizontal timeline, compute the exact units done in the known phase, subtract from Total Work, and divide the remaining work by the active team’s combined efficiency.')}

<div class="fig-wrap">
  <svg viewBox="0 0 680 98" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Joining and replacement timeline">
    <text x="12" y="18" fill="#0f172a" font-size="11" font-weight="700" font-family="sans-serif">Timeline Trick (P = 20d, Q = 30d → LCM = 60 u: E(P)=3, E(Q)=2)</text>
    <line x1="20" y1="54" x2="660" y2="54" stroke="#94a3b8" stroke-width="2"/>
    <rect x="20" y="34" width="240" height="40" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
    <text x="140" y="51" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="sans-serif">Phase 1: P + Q for 6 days</text>
    <text x="140" y="66" text-anchor="middle" fill="#1e40af" font-size="9.5" font-family="sans-serif">(3 + 2) × 6 = 30 units done</text>

    <rect x="268" y="34" width="388" height="40" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
    <text x="462" y="51" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700" font-family="sans-serif">Phase 2: P + R for 8 days (Q replaced by R)</text>
    <text x="462" y="66" text-anchor="middle" fill="#166534" font-size="9.5" font-family="sans-serif">Rem = 30 u → E(P+R) = 30/8 = 3.75 → E(R) = 0.75 u/d</text>
    <text x="20" y="90" fill="#475569" font-size="9.5" font-family="sans-serif">Time for R alone to do 60% work (= 36 u) = 36 ÷ 0.75 = 48 days.</text>
  </svg>
</div>

${VS(
  'Leaves AFTER x days from start',
  'Subtract x days of that worker’s output from Total Work, then divide remaining work by remaining workers.',
  'Leaves x days BEFORE completion',
  '<b>Add</b> x days of that worker’s output to Total Work, then divide the boosted work by <b>all</b> workers together!'
)}
${key('The "Before Completion" add-back shortcut avoids setting up equations: <i>Pretend the leaver stayed until the end</i> by adding their missing work to the total.')}

<h3 data-sec="4. Alternate Days & Pipes/Cisterns">4. Alternate Days & Pipes/Cisterns</h3>
${C('Group one complete repeating cycle of days (e.g., Day 1: A, Day 2: B). Multiply cycles to get just <b>below</b> Total Work, then simulate the last 1–2 days manually.')}

<div class="fig-wrap">
  <svg viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alternate day cycle diagram">
    <text x="12" y="18" fill="#0f172a" font-size="11" font-weight="700" font-family="sans-serif">Cycle Rule for Negative Work (Inlet +4 u/min, Outlet −3 u/min, Tank = 12 u)</text>
    <rect x="12" y="30" width="90" height="32" rx="5" fill="#bbf7d0" stroke="#16a34a"/>
    <text x="57" y="50" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700" font-family="sans-serif">Min 1: +4</text>
    <rect x="108" y="30" width="90" height="32" rx="5" fill="#fecaca" stroke="#dc2626"/>
    <text x="153" y="50" text-anchor="middle" fill="#7f1d1d" font-size="10" font-weight="700" font-family="sans-serif">Min 2: −3</text>
    <text x="214" y="50" fill="#475569" font-size="11" font-weight="700" font-family="sans-serif">→</text>
    <rect x="232" y="30" width="144" height="32" rx="5" fill="#fef3c7" stroke="#d97706"/>
    <text x="304" y="50" text-anchor="middle" fill="#78350f" font-size="10" font-weight="700" font-family="sans-serif">1 cycle (2 min) = +1 net</text>
    <text x="392" y="50" fill="#475569" font-size="11" font-weight="700" font-family="sans-serif">→</text>
    <rect x="410" y="30" width="256" height="32" rx="5" fill="#e0e7ff" stroke="#4f46e5"/>
    <text x="538" y="50" text-anchor="middle" fill="#1e1b4b" font-size="10" font-weight="700" font-family="sans-serif">Target 12 − 4 = 8 u → 8 cycles = 16 min + 1 min = 17</text>
    <text x="12" y="82" fill="#475569" font-size="9.5" font-family="sans-serif">Stop cycles at (Capacity − last positive fill) so the tank doesn’t over-cycle past full!</text>
  </svg>
</div>

${bento(
  span(6, F('Inlet & Outlet Together', '$R_{\\text{net}} = \\sum R_{\\text{in}} - \\sum R_{\\text{out}}$', 'Positive = fills · Negative = empties')),
  span(6, F('Two Pipes + Leak', '$\\frac{1}{T_{\\text{leak}}} = \\frac{1}{T_{\\text{without}}} - \\frac{1}{T_{\\text{with}}}$', 'Leak increases total filling time'))
)}
${trap('On alternate-day inlet/outlet problems, <b>never</b> divide Total Capacity directly by the net cycle output. Always reserve the final positive fill first.')}

<h3 data-sec="5. MDH Chain Rule & Group Work">5. MDH Chain Rule & Group Work</h3>
${C('When identical workers (men, women, boys) do a task, equate the work-per-unit-effort ratio using the MDH formula.')}
${bento(
  span(12, F('Universal MDH Formula', '$\\frac{M_1 \\cdot D_1 \\cdot H_1 \\cdot E_1}{W_1} = \\frac{M_2 \\cdot D_2 \\cdot H_2 \\cdot E_2}{W_2}$', 'M = workers, D = days, H = hours/day, E = efficiency, W = work done'))
)}
${STEPS('Solving "m Men OR w Women" vs "m Men AND w Women"', [
  '<b>OR type:</b> Equate total man-days to total woman-days: $m_1 D_1 M = w_1 D_1 W \\implies M : W$ ratio.',
  '<b>AND type:</b> Convert every group into a single unit (e.g., all women or all efficiency units) and plug into $M_1 D_1 = M_2 D_2$.',
  '<b>Shortcut for OR→AND:</b> For 1 task, $\\text{Days} = \\frac{D}{\\frac{M_2}{M_1} + \\frac{W_2}{W_1}}$ where $M_1$ or $W_1$ alone finish in $D$ days.',
])}
${key('In questions like "66 women take 79 days; how many days for 6 women to do 1/11th work?", cancel directly: $\\frac{66 \\times 79}{1} = \\frac{6 \\times D}{1/11} \\implies D = 79$ days!')}

<h3 data-sec="6. Work & Wages">6. Work & Wages</h3>
${C('Money is always paid strictly in proportion to the <b>actual work completed</b> by each person — never merely the time spent.')}
${bento(
  span(6, F('Same Time Worked', '$\\text{Wage}_A : \\text{Wage}_B = E_A : E_B = T_B : T_A$', 'When everyone works all days')),
  span(6, F('Different Time Worked', '$\\text{Wage}_A : \\text{Wage}_B = (E_A t_A) : (E_B t_B)$', 'Multiply efficiency by actual days'))
)}
${trap('If A, B, and C work for 2, 3, and 5 days respectively, do <b>not</b> divide wages by their alone-times alone. Always compute $(E \\times t)$ for each worker.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Replacement Mid-Task (SSC CGL Tier-II 2026)', 'P and Q can do a piece of work in 20 days and 30 days, respectively. They work together for 6 days, and then Q is replaced by R. If the rest of the work is completed by P and R in 8 more days, in how many days can R alone complete 60% of the work?', 'LCM(20, 30) = 60 u → E(P) = 3, E(Q) = 2.<br/>In 6 days, P+Q do $(3+2)\\times 6 = 30$ u. Remaining = 30 u.<br/>In 8 days, P+R do 30 u → $E(P+R) = 30/8 = 3.75$ u/day → $E(R) = 3.75 - 3 = 0.75$ u/day.<br/>60% of work = 36 u → Time for R = $36 / 0.75 = \\mathbf{48\\text{ days}}$.')}
${ex('2. Efficiency Ratio + Leaving (SSC CGL Tier-I 2025)', 'The efficiency of A, B, and C is 2 : 3 : 5. A alone can complete the work in 40 days. They all worked together for 5 days and then C left. In how many days can A and B together complete the remaining work?', 'Total Work = $E_A \\times 40 = 2 \\times 40 = 80$ u.<br/>Together for 5 days: $(2+3+5)\\times 5 = 50$ u done. Remaining = 30 u.<br/>A+B rate = $2+3 = 5$ u/day → Time = $30 / 5 = \\mathbf{6\\text{ days}}$.')}
${ex('3. MDH Fractional Work (SSC CGL Tier-I 2025)', '66 women can do a piece of work in 79 days. Find the number of days required by 6 women to complete 1/11th of the work.', '$\\frac{66 \\times 79}{1} = \\frac{6 \\times D}{1/11} \\implies 66 \\times 79 = 66 D \\implies D = \\mathbf{79\\text{ days}}$.')}
${ex('4. Page-Copying Rate (SSC CGL Tier-I 2025)', 'Sudarshan can copy 50 pages in 10 hours; Sudarshan and Prakash together can copy 300 pages in 40 hours. In how much time can Prakash copy 25 pages?', 'Rate(S) = $50/10 = 5$ pages/hr. Rate(S+P) = $300/40 = 7.5$ pages/hr.<br/>Rate(P) = $7.5 - 5 = 2.5$ pages/hr.<br/>Time for 25 pages = $25 / 2.5 = \\mathbf{10\\text{ hours}}$.')}
${ex('5. Pipes & Cisterns (SSC CGL Tier-I 2025)', 'Two taps can fill a tub in 6 minutes and 4 minutes, respectively. A pipe can empty it in 3 minutes. If all three are kept open simultaneously, when will the tub be full?', 'LCM(6, 4, 3) = 12 u → Inlet 1 = +2, Inlet 2 = +3, Outlet = −4 u/min.<br/>Net rate = $2 + 3 - 4 = +1$ u/min.<br/>Time to fill = $12 / 1 = \\mathbf{12\\text{ minutes}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('30-Second Pre-Exam Scan', [
  '<b>LCM first</b> — always pick total work = LCM of days so rates stay integers.',
  '<b>Efficiency vs Time</b> — if $E_A : E_B = 3 : 2$, then $T_A : T_B = 2 : 3$.',
  '<b>Left before end?</b> Add their missed work to total work and divide by everyone.',
  '<b>Alternate days + leak?</b> Reserve the last positive fill before counting full cycles.',
  '<b>MDH denominator</b> — work done ($W$) always goes in the <i>denominator</i>; M, D, H, E stay on top.',
  '<b>Wages rule</b> — divide money by actual work done ($E \\times t$), not by raw days alone.',
])}
{{CTA}}`
