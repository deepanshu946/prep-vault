import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master clock angles, special hand positions, mirror/water times, calendar odd days, leap-year rules, and the 2025 SSC CGL relative-date scheduling puzzles.',
  refs: ['R.S. Aggarwal Verbal & Non-Verbal Reasoning', 'SSC CGL / CHSL / CPO PYQs 2017–2026'],
  scope: 'Clock angles, hand coincidence/opposite/right-angle, mirror & water image, faulty clocks, odd days, leap years, calendar repetition, relative-date & scheduling puzzles',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '62 tagged (MCQ)'],
  ['Focus', 'Clock angles · Odd days · Date scheduling puzzles (2025 trend)'],
  ['Traps', 'Reflex vs acute angle · Century leap years · "After" vs "Between" dates'],
])}

${MAP('Clock & Calendar Concept Map', `<svg viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="cc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="8" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Clock &amp; Calendar</text>
  <line x1="290" y1="40" x2="115" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#cc-arr)"/>
  <line x1="340" y1="40" x2="340" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#cc-arr)"/>
  <line x1="390" y1="40" x2="565" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#cc-arr)"/>
  <rect x="18" y="72" width="194" height="52" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="115" y="92" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">1. Clock Geometry</text>
  <text x="115" y="109" text-anchor="middle" fill="#334155" font-size="10">Angles · 0°/90°/180° · Mirror</text>
  <rect x="243" y="72" width="194" height="52" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="340" y="92" text-anchor="middle" fill="#14532d" font-size="12" font-weight="700">2. Calendar &amp; Odd Days</text>
  <text x="340" y="109" text-anchor="middle" fill="#334155" font-size="10">Leap year · Century code · Repeat</text>
  <rect x="468" y="72" width="194" height="52" rx="6" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="565" y="92" text-anchor="middle" fill="#713f12" font-size="12" font-weight="700">3. Date Scheduling</text>
  <text x="565" y="109" text-anchor="middle" fill="#334155" font-size="10">Relative offsets · Order constraints</text>
</svg>`, 'Three high-yield pillars tested across SSC CGL Tier-I & Tier-II.')}

<h3 data-sec="Clock angles & hand speeds">1. Clock angles &amp; hand speeds</h3>
${C('A circular dial covers $360^\\circ$ divided into $12$ hour spaces ($30^\\circ$ each) and $60$ minute spaces ($6^\\circ$ each). Both hands move clockwise at constant speeds, creating a fixed relative speed.')}

${bento(
  span(6, F('Angle Between Hands', '$\\theta = \\left| 30H - \\frac{11}{2}M \\right|$', 'If θ > 180°, subtract from 360° for the smaller angle.')),
  span(6, F('Relative Speed', '$6^\\circ - 0.5^\\circ = 5.5^\\circ/\\text{min} = \\frac{11}{2}^\\circ/\\text{min}$', 'Minute hand gains 55 min-spaces per 60 min.'))
)}

${T(
  ['Clock Hand', 'Full Circle (360°)', 'Speed per Hour', 'Speed per Minute'],
  [
    ['Hour hand', '12 hours', '30° / hr', '0.5° / min'],
    ['Minute hand', '60 minutes', '360° / hr', '6° / min'],
    ['Relative (M − H)', '—', '330° / hr', '5.5° / min (11/2°/min)'],
  ]
)}

${MAP('Clock Dial & Angle at 3:30', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <circle cx="150" cy="78" r="60" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5"/>
  <circle cx="150" cy="78" r="3" fill="#0f172a"/>
  <text x="150" y="30" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">12</text>
  <text x="198" y="82" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">3</text>
  <text x="150" y="131" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">6</text>
  <text x="102" y="82" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">9</text>
  <!-- Hour hand at 3:30 (105 deg from 12 = 15 deg below horizontal right) -->
  <line x1="150" y1="78" x2="184" y2="87" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>
  <!-- Minute hand at 3:30 (180 deg = straight down) -->
  <line x1="150" y1="78" x2="150" y2="122" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
  <!-- Angle arc -->
  <path d="M 169 83 A 20 20 0 0 1 150 98" fill="none" stroke="#16a34a" stroke-width="2"/>
  <text x="169" y="106" fill="#16a34a" font-size="10" font-weight="700">75°</text>
  <!-- Legend / breakdown -->
  <rect x="260" y="24" width="390" height="106" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
  <text x="280" y="48" fill="#0f172a" font-size="12" font-weight="700">Example Breakdown: Time = 3:30</text>
  <text x="280" y="70" fill="#dc2626" font-size="11" font-weight="600">Hour hand: 3 × 30° + 30 × 0.5° = 105° from 12</text>
  <text x="280" y="90" fill="#2563eb" font-size="11" font-weight="600">Minute hand: 30 × 6° = 180° from 12</text>
  <text x="280" y="112" fill="#16a34a" font-size="11" font-weight="700">Angle = |180° − 105°| = 75° (Reflex = 285°)</text>
</svg>`, 'At 3:30, the hour hand is halfway between 3 and 4, not directly on 3.')}

${trap('Always check whether the question asks for the <strong>smaller (interior) angle</strong> or the <strong>reflex angle</strong> ($> 180^\\circ$). The formula gives one of them; the other is $360^\\circ - \\theta$.')}

<h3 data-sec="Special positions & faulty clocks">2. Special positions &amp; faulty clocks</h3>
${C('SSC frequently asks how many times hands coincide ($0^\\circ$), are opposite ($180^\\circ$), or form a right angle ($90^\\circ$) in $12$ or $24$ hours, plus the exact time of occurrence between $H$ and $H+1$.')}

${T(
  ['Hand Position', 'Angle', 'In 12 Hours', 'In 24 Hours', 'Exception Window'],
  [
    ['Coincide (together)', '0°', '11 times', '22 times', 'Between 11 and 1 (only at 12:00)'],
    ['Opposite (straight line)', '180°', '11 times', '22 times', 'Between 5 and 7 (only at 6:00)'],
    ['Straight line (0° or 180°)', '0° / 180°', '22 times', '44 times', 'Sum of both above'],
    ['Right angle (perpendicular)', '90°', '22 times', '44 times', 'Between 2–4 and 8–10 (3 each, not 4)'],
  ]
)}

${bento(
  span(6, F('Exact Time for Angle θ', '$M = \\frac{2}{11}(30H \\pm \\theta)$', 'Between H and H+1; keep 0 ≤ M < 60.')),
  span(6, F('Faulty Clock Gain/Loss', '$\\text{Time} = \\frac{65\\frac{5}{11} - x}{x} \\times \\text{Total}$', 'True clock hands coincide every 65(5/11) min.'))
)}

${key('<strong>Shortcut for coinciding hands ($0^\\circ$):</strong> Multiply hour $H$ by $\\frac{60}{11}$. For example, between 4 and 5, hands coincide at $4 \\times \\frac{60}{11} = \\frac{240}{11} = 21\\frac{9}{11}$ min past 4.')}

<h3 data-sec="Mirror & water image of clocks">3. Mirror &amp; water image of clocks</h3>
${C('For mirror and water images, never draw the dial—use the direct subtraction shortcuts below.')}

${VS(
  'Mirror Image (Vertical Mirror)',
  ['Subtract given time from <strong>11:60</strong> (for 1:00–11:59)', 'Subtract from <strong>23:60</strong> (for 12:00–12:59 or 24-hr clock)', 'Example: 4:20 → 11:60 − 4:20 = <strong>7:40</strong>'],
  'Water Image (Horizontal Mirror)',
  ['Subtract given time from <strong>18:30</strong> (if min ≤ 30)', 'Subtract from <strong>17:90</strong> (if min > 30)', 'Example: 4:20 → 18:30 − 4:20 = <strong>14:10 (2:10)</strong>']
)}

${MAP('Mirror Reflection Rule (11:60 Shortcut)', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <circle cx="170" cy="60" r="46" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
  <line x1="170" y1="60" x2="170" y2="24" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="170" y1="60" x2="202" y2="60" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
  <text x="170" y="116" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Actual: 3:00</text>
  <line x1="340" y1="12" x2="340" y2="108" stroke="#64748b" stroke-width="2" stroke-dasharray="5,4"/>
  <text x="340" y="118" text-anchor="middle" fill="#64748b" font-size="10">Mirror</text>
  <circle cx="510" cy="60" r="46" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
  <line x1="510" y1="60" x2="510" y2="24" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="510" y1="60" x2="478" y2="60" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
  <text x="510" y="116" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Mirror: 9:00</text>
  <text x="340" y="54" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">11:60 − 3:00</text>
  <text x="340" y="70" text-anchor="middle" fill="#16a34a" font-size="11" font-weight="700">= 8:60 → 9:00</text>
</svg>`, 'Left–right flip preserves 12 and 6 while swapping 3↔9, 2↔10, 1↔11.')}

<h3 data-sec="Calendar fundamentals & odd days">4. Calendar fundamentals &amp; odd days</h3>
${C('<strong>Odd days</strong> are the extra days left after dividing total days by $7$ (remainder mod 7). Every calendar problem reduces to counting odd days.')}

${bento(
  span(6, DEF('Ordinary vs Leap Year', '<strong>Ordinary year:</strong> 365 days = 52 weeks + <strong>1 odd day</strong>.<br><strong>Leap year:</strong> 366 days = 52 weeks + <strong>2 odd days</strong> (divisible by 4; century years must be divisible by 400).')),
  span(6, DEF('Century Odd Days', '<strong>100 yrs</strong> = 5 · <strong>200 yrs</strong> = 3 · <strong>300 yrs</strong> = 1 · <strong>400 yrs</strong> = 0 odd days.<br>Cycle repeats every 400 years (1600, 2000, 2400 → 0).'))
)}

${T(
  ['Month', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  [
    ['Days', '31', '28/29', '31', '30', '31', '30', '31', '31', '30', '31', '30', '31'],
    ['Odd Days', '3', '0/1', '3', '2', '3', '2', '3', '3', '2', '3', '2', '3'],
  ]
)}

${T(
  ['Odd Days (mod 7)', '0', '1', '2', '3', '4', '5', '6'],
  [
    ['Day of Week', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ]
)}

${key('<strong>Ordinary-year shortcut:</strong> The first day (1 Jan) and last day (31 Dec) of an ordinary year are the <strong>same</strong>. In a leap year, 31 Dec is <strong>+1 day</strong> ahead of 1 Jan.')}
${trap('1700, 1800, and 1900 are <strong>NOT</strong> leap years (divisible by 100, not by 400). Only 1600, 2000, and 2400 are century leap years.')}

<h3 data-sec="Calendar repetition rules">5. Calendar repetition rules</h3>
${C('To find when a calendar year repeats identically (same day for every date), add the fixed offset based on remainder when dividing the year by $4$ (valid away from non-leap century crossings).')}

${T(
  ['Year mod 4', 'Type', 'Add Years to Repeat', 'Example'],
  [
    ['0', 'Leap year', '+28 years', '2024 → 2052'],
    ['1', 'Leap + 1', '+6 years', '2025 → 2031'],
    ['2', 'Leap + 2', '+11 years', '2026 → 2037'],
    ['3', 'Leap + 3', '+11 years', '2023 → 2034'],
  ]
)}

<h3 data-sec="Date scheduling & relative-date puzzles">6. Date scheduling &amp; relative-date puzzles</h3>
${C('Recent <strong>SSC CGL 2025</strong> papers heavily featured short date-offset and seminar-scheduling questions under the Clock &amp; Calendar tag. Solve them cleanly on a horizontal date line.')}

${STEPS('3-Step Date-Line Method', [
  '<strong>Anchor the given date</strong> (e.g., "Indore was on 8th April").',
  '<strong>Translate offsets</strong>: "X days before" = subtract X; "X days after / later" = add X.',
  '<strong>Apply constraints</strong>: Watch for number-property clues (perfect cube, perfect square, prime) and negative clues ("not on 11th").',
])}

${TIMELINE([
  ['Step 1', 'Anchor known date', 'e.g., Indore = 8th Apr'],
  ['Step 2', 'Forward / backward shift', 'Surat = 8 + 3 = 11th Apr'],
  ['Step 3', 'Final target date', 'Nashik = 11 + 2 = 13th Apr'],
])}

${trap('Carefully distinguish <strong>"between 5th and 15th"</strong> (strictly 6th to 14th, excluding endpoints) from <strong>"from 5th to 15th"</strong> (inclusive). For example, the only perfect cube strictly between 5 and 15 is <strong>8</strong> ($2^3 = 8$).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Clock angle between hands (Classic SSC)',
  'What is the smaller angle between the hour and minute hands at <strong>7:20</strong>?',
  'Using $\\theta = |30H - \\frac{11}{2}M|$: $|30(7) - \\frac{11}{2}(20)| = |210 - 110| = \\mathbf{100^\\circ}$. Since $100^\\circ < 180^\\circ$, this is the smaller angle.'
)}
${ex(
  '2. Hands coinciding between two hours',
  'At what time between <strong>4 o\'clock and 5 o\'clock</strong> are the hands of a clock together ($0^\\circ$)?',
  'Using $M = \\frac{60}{11}H$: $M = \\frac{60 \\times 4}{11} = \\frac{240}{11} = 21\\frac{9}{11}$ min. Answer: <strong>4:$21\\frac{9}{11}$</strong>.'
)}
${ex(
  '3. Finding day of the week (Odd days)',
  'What day of the week was <strong>15th August 1947</strong>?',
  'Completed years = 1946 = 1600 (0) + 300 (1) + 46 yrs. In 46 yrs: 11 leap + 35 ord = $11(2)+35(1)=57 \\equiv 1$ odd day. Months in 1947 up to 15 Aug: Jan(3)+Feb(0)+Mar(3)+Apr(2)+May(3)+Jun(2)+Jul(3)+15(1) = $17 \\equiv 3$ odd days. Total = $0+1+1+3 = 5$ → <strong>Friday</strong>.'
)}
${ex(
  '4. Relative date offset (SSC CGL 2025 pattern)',
  'The seminar in Ranchi happened 3 days before Patna. Bhubaneswar happened 2 days after Patna. If Ranchi was on <strong>11th August</strong>, when was Bhubaneswar?',
  'Ranchi = 11 Aug → Patna = $11 + 3 = 14$ Aug → Bhubaneswar = $14 + 2 = \\mathbf{16\\text{th August}}$.'
)}
${ex(
  '5. Number-property date clue (SSC CGL 2025 pattern)',
  'Bengaluru event: 5th October, Hyderabad: 15th October. Chennai event date is a <strong>perfect cube between them</strong>. What is Chennai\'s date?',
  'Perfect cubes are $1, 8, 27, \\dots$. Strictly between 5 and 15 lies only $2^3 = 8$. Answer: <strong>8th October</strong>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before submitting', [
  'Angle formula: $|30H - \\frac{11}{2}M|$ — subtract from $360^\\circ$ if $> 180^\\circ$ for smaller angle.',
  'Coincide ($0^\\circ$) &amp; opposite ($180^\\circ$): <strong>11</strong> times in 12 hr, <strong>22</strong> in 24 hr. Right angle ($90^\\circ$): <strong>22</strong> in 12 hr, <strong>44</strong> in 24 hr.',
  'Mirror image: subtract from <strong>11:60</strong> (or 23:60). Water image: subtract from <strong>18:30</strong> (or 17:90).',
  'Century odd days: 100→5, 200→3, 300→1, 400→0. Century leap year must be divisible by <strong>400</strong>.',
  'Calendar repeat (mod 4): 0→+28, 1→+6, 2→+11, 3→+11 years.',
  'Date puzzles: build a quick timeline, shift left for "before" and right for "after", double-check "between" vs "from…to".',
])}
{{CTA}}`
