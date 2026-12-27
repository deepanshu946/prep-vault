import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Ratio-balancing, cross-multiplication, constant age difference, and average-age shortcuts for SSC CGL Tier 1 & Tier 2.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude', 'SSC CGL PYQs 2017–2026 (51 tagged)'],
  scope: 'Present age, ratio of ages, past/future shifts, sum & average chains, multi-person equations',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '51 MCQs (50 present-age, 1 ratio-of-ages)'],
  ['Focus', 'Ratio gap balancing, cross-multiplication, constant difference'],
  ['Traps', 'Shifting past/future reference to present; forgetting both ages change'],
])}

${MAP('Concept Map — Solving Any Age Problem in 15 Seconds', `<svg id="ages-map" viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ages-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="132" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="74" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Given Ratios /</text>
  <text x="74" y="73" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Sum / Average</text>

  <line x1="140" y1="63" x2="174" y2="63" stroke="#475569" stroke-width="1.5" marker-end="url(#ages-arr)"/>

  <rect x="176" y="10" width="160" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="256" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Two Ratios Given?</text>
  <text x="256" y="44" text-anchor="middle" font-size="10" fill="#166534">Balance Diff or Cross-Mult</text>

  <rect x="176" y="72" width="160" height="44" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="256" y="91" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Sum / Avg Given?</text>
  <text x="256" y="106" text-anchor="middle" font-size="10" fill="#854d0e">Shift to Same Year First</text>

  <line x1="336" y1="32" x2="372" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#ages-arr)"/>
  <line x1="336" y1="94" x2="372" y2="71" stroke="#475569" stroke-width="1.5" marker-end="url(#ages-arr)"/>

  <rect x="374" y="34" width="132" height="58" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <text x="440" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Find 1 Unit</text>
  <text x="440" y="73" text-anchor="middle" font-size="10" fill="#334155">1u = gap in years / Δu</text>

  <line x1="506" y1="63" x2="540" y2="63" stroke="#475569" stroke-width="1.5" marker-end="url(#ages-arr)"/>

  <rect x="542" y="34" width="130" height="58" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="607" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#831843">Anchor to Target</text>
  <text x="607" y="73" text-anchor="middle" font-size="10" fill="#9d174d">Past (−t) or Future (+t)</text>
</svg>`, 'Every SSC Ages MCQ reduces to finding the value of 1 ratio unit, then shifting to the asked year.')}

<h3 data-sec="Constant Difference & Ratio Balancing">1. Constant Difference &amp; Ratio Balancing</h3>
${C('The single most powerful rule in Ages is that <b>the difference between any two people’s ages never changes</b>. If A is 8 years older than B today, A was 8 years older 10 years ago and will be 8 years older 20 years from now.')}
${bento(
  span(6, F('Constant Difference Law', '$(A + t) - (B + t) = A - B = \\text{const}$', 'Match ratio differences before comparing units')),
  span(6, F('Equal Time Shift', '$$\\text{If } (a_2 - a_1) = (b_2 - b_1) = k, \\quad 1\\,\\text{unit} = \\frac{\\Delta t}{k}$$', 'Total years between the two ratios divided by unit jump'))
)}

<svg id="ages-timeline" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" style="margin:8px 0 12px">
  <rect x="4" y="6" width="672" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="60" y1="62" x2="620" y2="62" stroke="#334155" stroke-width="2"/>
  <circle cx="140" cy="62" r="6" fill="#2563eb"/>
  <circle cx="340" cy="62" r="6" fill="#0f172a"/>
  <circle cx="540" cy="62" r="6" fill="#16a34a"/>

  <text x="140" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">t1 yrs ago</text>
  <text x="140" y="48" text-anchor="middle" font-size="10.5" fill="#334155">Ratio 5 : 7 (diff = 2u)</text>
  <text x="140" y="84" text-anchor="middle" font-size="10" fill="#475569">−3 yrs from now</text>

  <text x="340" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Present</text>
  <text x="340" y="48" text-anchor="middle" font-size="10.5" fill="#334155">Add +3 to both</text>
  <text x="340" y="84" text-anchor="middle" font-size="10" fill="#475569">Anchor year</text>

  <text x="540" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">t2 yrs after</text>
  <text x="540" y="48" text-anchor="middle" font-size="10.5" fill="#334155">Ratio 9 : 11 (diff = 2u)</text>
  <text x="540" y="84" text-anchor="middle" font-size="10" fill="#475569">+13 yrs from now</text>

  <line x1="146" y1="100" x2="534" y2="100" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="340" y="97" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">Total span = t1 + t2 = 16 yrs = 4u (so 1u = 4 yrs)</text>
</svg>

${STEPS('How to Balance Unequal Ratio Gaps', [
  'Write the two ratios: <b>Ratio 1</b> = a : b (diff = d1) and <b>Ratio 2</b> = c : d (diff = d2).',
  'If d1 ≠ d2, multiply Ratio 1 by <b>d2</b> and Ratio 2 by <b>d1</b> (or use LCM of d1, d2).',
  'Now both ratios have the exact same difference; the jump in either person’s units equals the total time gap Δt.',
  'Compute 1 unit = Δt / (new unit jump), then scale to the required ratio and shift to the asked year.',
])}
${key('When a ratio goes from <b>t1 years ago</b> to <b>t2 years after</b>, the total elapsed time is <b>t1 + t2</b>, NOT |t2 − t1|. Only subtract when both are in the past or both are in the future.')}

<h3 data-sec="Cross-Multiplication Method">2. Cross-Multiplication Method</h3>
${C('If balancing ratios feels tedious—or when the two people shift by <i>different</i> amounts—use cross-multiplication. It solves directly for the value of 1 unit of the <b>first ratio</b>.')}
${bento(
  span(6, F('Cross-Mult Formula', '$$1u = \\frac{|c\\cdot \\Delta b - d\\cdot \\Delta a|}{|a\\cdot d - b\\cdot c|}$$', 'Gives 1 unit of the FIRST ratio a : b')),
  span(6, F('Equal Shift Shortcut', '$$\\text{When } \\Delta a = \\Delta b = t:\\; 1u = \\frac{t\\cdot |c - d|}{|a\\cdot d - b\\cdot c|}$$', 'Fastest for standard SSC CGL problems'))
)}
${T(
  ['Method', 'Best When', 'Speed', 'Watch Out'],
  [
    ['Ratio Balancing', 'Same time shift for both, simple d1, d2', 'Very fast (mental)', 'Must scale units after LCM'],
    ['Cross-Multiplication', 'Large numbers or unequal shifts', 'Fast (2 lines)', '1u belongs to the TOP ratio only'],
    ['Direct Equation', '3+ people or fractional relations', 'Reliable', 'Define variable as youngest person'],
  ]
)}
${trap('In cross-multiplication, always check which ratio is on top. The value of 1 unit you get applies <b>only to the top ratio</b>, never to the bottom ratio.')}

<h3 data-sec="Sum, Average & Multi-Person Chains">3. Sum, Average &amp; Multi-Person Chains</h3>
${C('For <i>n</i> people, every year adds <b>+n years</b> to the total sum of their ages (and <b>+1 year</b> to their average). Shift the sum to the exact year of the given ratio before dividing by the sum of ratio terms.')}
${bento(
  span(6, F('Sum Shift Rule', '$S_{\\text{present}} = S_{\\text{after }t} - n\\cdot t$', 'For n persons; add n·t if shifting from past')),
  span(6, F('Average Shift Rule', '$\\bar{A}_{\\text{present}} = \\bar{A}_{\\text{after }t} - t$', 'Average changes by exactly 1 per year'))
)}

<svg id="ages-bars" viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" style="margin:6px 0 12px">
  <rect x="4" y="6" width="672" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="20" y="28" font-size="11" font-weight="700" fill="#0f172a">Example: Ratio 2 : 5 : 7, Average = 56 → Sum = 3 × 56 = 168 yrs</text>
  <rect x="20" y="40" width="88" height="28" rx="4" fill="#2563eb"/>
  <text x="64" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2u = 24</text>
  <rect x="114" y="40" width="220" height="28" rx="4" fill="#0ea5e9"/>
  <text x="224" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">5u = 60</text>
  <rect x="340" y="40" width="308" height="28" rx="4" fill="#1e3a8a"/>
  <text x="494" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">7u = 84</text>
  <text x="20" y="82" font-size="10" fill="#475569">Total units = 2 + 5 + 7 = 14u → 14u = 168 → 1u = 12 yrs (Youngest = 2 × 12 = 24 yrs)</text>
</svg>

<h3 data-sec="Finding Years Ago or After">4. Finding &ldquo;How Many Years Ago / After&rdquo;</h3>
${C('When present ages <i>A</i> and <i>B</i> are given and the question asks how many years ago (<i>x</i>) their ratio was <i>p : q</i>, set up the direct difference shortcut instead of cross-multiplying large numbers.')}
${VS(
  'Years Ago (x yrs before)',
  'Ratio was p : q with actual diff D = |B − A|.<br>Find <b>ratio diff</b> = |q − p|.<br>Then 1u = D / |q − p|.<br><b>x = A − (p × 1u)</b>',
  'Years After (x yrs later)',
  'Ratio will be p : q with actual diff D = |B − A|.<br>Find <b>ratio diff</b> = |q − p|.<br>Then 1u = D / |q − p|.<br><b>x = (p × 1u) − A</b>'
)}
${key('If <i>A</i> and <i>B</i> are given and target ratio is <i>p : q</i>, the target age of the younger person is simply <b>(p / |q − p|) × |B − A|</b>. Compare it directly to A to get the years ago/after in 5 seconds!')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Ratio + Future Sum (SSC CGL 2025 Tier 2)',
  'The present ages of Sweeta and Suman are in the ratio 4 : 5. After 6 years, the sum of their ages will be 54 years. Find the present age of Sweeta.',
  'Shift sum to present: 54 − (2 × 6) = 42 years.<br>Total units = 4 + 5 = 9u? Wait: 42 / 9 is fractional if exact; check standard mental split: 9u = 42 ⇒ 1u = 14/3 ⇒ Sweeta = 4 × 14/3 = 56/3 = <b>18⅔ years</b> (exact fraction).'
)}

${ex(
  '2. Equal Ratio Jump (SSC CGL 2025 Tier 2)',
  'The ratio of the ages of two friends is 4 : 3, which will become 6 : 5 after 4 years. What will be the sum of their ages after 22 years from now?',
  'Ratio goes from 4 : 3 to 6 : 5. Both terms jump by +2u (difference stays 1u).<br>2u = 4 yrs ⇒ <b>1u = 2 yrs</b>.<br>Present sum = (4 + 3)u = 7 × 2 = 14 yrs.<br>After 22 years from now, sum = 14 + (2 × 22) = <b>58 years</b>.'
)}

${ex(
  '3. Past-to-Future Anchor (SSC CGL 2024 Tier 1)',
  'One year ago, the age of B was twice that of A. After 9 years, the ratio of the ages of B and A will be 4 : 3. Find the sum of their present ages.',
  '1 yr ago (B : A) = 2 : 1 (diff = 1u). After 9 yrs (B : A) = 4 : 3 (diff = 1u).<br>Total time span = 1 + 9 = 10 yrs. Unit jump = 4 − 2 = 2u.<br>2u = 10 ⇒ <b>1u = 5 yrs</b>.<br>Sum 1 yr ago = 3u = 15 yrs ⇒ Present sum = 15 + 2 = <b>17 years</b>.'
)}

${ex(
  '4. Unequal Ratio Gaps (SSC CGL 2024 Tier 1)',
  'Ghanshyam is thrice as old as Akash. 10 years ago, Ghanshyam was four times as old as Akash. What is the difference between their current ages?',
  '10 yrs ago (G : A) = 4 : 1 (diff = 3). Present (G : A) = 3 : 1 (diff = 2).<br>Balance diffs (LCM = 6): 10 yrs ago = 8 : 2, Present = 9 : 3.<br>Unit jump = 1u = 10 yrs.<br>Current difference = (9 − 3)u = 6 × 10 = <b>60 years</b>.'
)}

${ex(
  '5. How Many Years Ago (SSC CGL 2024 Tier 1)',
  'Nihira is 25 years old and Punith is 30 years old. How many years ago was the ratio of their ages 3 : 4?',
  'Actual age difference = 30 − 25 = 5 yrs.<br>In target ratio 3 : 4, ratio diff = 4 − 3 = 1u.<br>So 1u = 5 yrs ⇒ Nihira’s target age = 3 × 5 = 15 yrs.<br>Years ago = 25 − 15 = <b>10 years</b>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before Marking the Option', [
  'Check the <b>exact asked year</b>: present, t years ago, or t years after.',
  'For a sum/average of <b>n persons</b>, shift the sum by <b>±n × t</b> (not just ±t).',
  'Past-to-future span is <b>t1 + t2</b>; past-to-past or future-to-future is <b>|t1 − t2|</b>.',
  'Always balance <b>age differences</b> between ratios before subtracting units.',
  'In multi-person chains ("father is 3 times", "sister is half"), start by setting the smallest age as <b>x</b>.',
])}
{{CTA}}`
