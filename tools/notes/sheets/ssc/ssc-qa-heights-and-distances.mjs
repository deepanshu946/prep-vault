import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Heights and Distances is pure ratio geometry: replace trig equations with the 30–60–90 and 45–45–90 triangle templates to solve SSC CGL Tier-1 & Tier-2 questions in under 15 seconds.',
  refs: ['NCERT Class 10 Ch. 9 (Some Applications of Trigonometry)', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026 (72 tagged questions)'],
  scope: 'Angle of elevation & depression, standard right-triangle ratios, single-object problems (ladders, kites, ramps, shadows), two-point problems (same side & opposite sides), statue on pedestal, broken tree, and similar-triangle shadow shortcuts.',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '72 tagged (2017–2026), 100% MCQ — 1–2 direct questions per Tier-1 shift'],
  ['Focus', 'Angle of elevation (30°, 45°, 60°), two-point observer problems, shadows & ramps'],
  ['Traps', 'Adding vs subtracting cot values (same vs opposite side), height of statue vs pedestal, rationalizing √3 denominators'],
])}
${MAP('Chapter Roadmap: From Angles to Instant Ratios', `<svg id="hd-map" viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="hd-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="118" height="72" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="67" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">1. Core Setup</text>
  <text x="67" y="69" text-anchor="middle" font-size="9.5" fill="#4338ca">Elevation vs Depression</text>
  <text x="67" y="83" text-anchor="middle" font-size="9.5" fill="#4338ca">Line of Sight</text>

  <line x1="126" y1="60" x2="148" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#hd-map-arr)"/>

  <rect x="150" y="24" width="122" height="72" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="211" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#064e3b">2. Ratio Templates</text>
  <text x="211" y="69" text-anchor="middle" font-size="9.5" fill="#047857">30–60–90: 1 : √3 : 2</text>
  <text x="211" y="83" text-anchor="middle" font-size="9.5" fill="#047857">45–45–90: 1 : 1 : √2</text>

  <line x1="272" y1="60" x2="294" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#hd-map-arr)"/>

  <rect x="296" y="24" width="122" height="72" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>
  <text x="357" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">3. Single Triangle</text>
  <text x="357" y="69" text-anchor="middle" font-size="9.5" fill="#c2410c">Kite · Ladder · Ramp</text>
  <text x="357" y="83" text-anchor="middle" font-size="9.5" fill="#c2410c">Tower Shadow · Tree</text>

  <line x1="418" y1="60" x2="440" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#hd-map-arr)"/>

  <rect x="442" y="24" width="112" height="72" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="498" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">4. Two Points</text>
  <text x="498" y="69" text-anchor="middle" font-size="9.5" fill="#b91c1c">Same Side (cot−cot)</text>
  <text x="498" y="83" text-anchor="middle" font-size="9.5" fill="#b91c1c">Opp. Sides (cot+cot)</text>

  <line x1="554" y1="60" x2="576" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#hd-map-arr)"/>

  <rect x="578" y="24" width="94" height="72" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="625" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">5. Stacked</text>
  <text x="625" y="69" text-anchor="middle" font-size="9.5" fill="#6d28d9">Statue / Flag</text>
  <text x="625" y="83" text-anchor="middle" font-size="9.5" fill="#6d28d9">on Pedestal</text>
</svg>`, 'Master the two ratio templates and you can solve over 90% of SSC Heights & Distances MCQs without writing a single trig function.')}

<h3 data-sec="Angles of Elevation & Depression">1. Angles of Elevation &amp; Depression</h3>
${C('Every Heights &amp; Distances diagram starts with a <strong>horizontal reference line</strong> through the observer’s eye. The vertical height is always perpendicular to the ground (90°).')}
${DEF('Angle of Elevation vs Depression', '<strong>Elevation</strong> is measured <em>above</em> the horizontal when looking UP at an object. <strong>Depression</strong> is measured <em>below</em> the horizontal when looking DOWN at an object. By alternate interior angles between two parallel horizontals, the angle of depression from the top equals the angle of elevation from the bottom.')}

${MAP('Alternate Interior Angles Rule', `<svg id="hd-elev" viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg">
  <line x1="60" y1="135" x2="560" y2="135" stroke="#334155" stroke-width="2"/>
  <line x1="160" y1="135" x2="160" y2="32" stroke="#1e293b" stroke-width="3"/>
  <line x1="160" y1="32" x2="360" y2="32" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
  <line x1="160" y1="32" x2="470" y2="135" stroke="#6366f1" stroke-width="2.2"/>
  <rect x="160" y="123" width="12" height="12" fill="none" stroke="#1e293b" stroke-width="1.2"/>
  <path d="M 220 32 A 60 60 0 0 1 216 51" fill="none" stroke="#ef4444" stroke-width="1.8"/>
  <path d="M 412 135 A 60 60 0 0 1 416 117" fill="none" stroke="#10b981" stroke-width="1.8"/>
  <text x="148" y="88" text-anchor="end" font-size="11" font-weight="700" fill="#1e293b">Height (h)</text>
  <text x="315" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Horizontal Ground (d)</text>
  <text x="275" y="25" text-anchor="middle" font-size="10" fill="#64748b">Horizontal at Top</text>
  <text x="242" y="48" font-size="10.5" font-weight="700" fill="#ef4444">θ (depression)</text>
  <text x="362" y="125" text-anchor="end" font-size="10.5" font-weight="700" fill="#10b981">θ (elevation)</text>
  <text x="338" y="75" font-size="10.5" font-weight="600" fill="#4338ca" transform="rotate(18 338 75)">Line of Sight (Hypotenuse)</text>
  <circle cx="160" cy="32" r="4" fill="#1e293b"/>
  <circle cx="470" cy="135" r="4" fill="#10b981"/>
  <text x="148" y="28" text-anchor="end" font-size="10" fill="#334155">Top</text>
  <text x="480" y="131" font-size="10" fill="#334155">Observer</text>
</svg>`, 'Always draw the angle with the HORIZONTAL, never with the vertical wall or tower.')}

${trap('If a problem mentions the <strong>height of the observer</strong> (e.g., a 1.5 m tall man), subtract it from the tower height before applying the ratio, then add it back if asked for total height.')}

<h3 data-sec="Golden Ratio Templates">2. Golden Ratio Templates (Speed Method)</h3>
${C('SSC CGL almost exclusively uses three angles: <strong>30°, 45°, and 60°</strong>. Instead of writing $\\tan\\theta = P/B$ every time, assign <strong>ratio units</strong> directly to the triangle sides.')}

${MAP('The Two Must-Memorize Right Triangles', `<svg id="hd-tri" viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg">
  <polygon points="45,140 245,140 45,32" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
  <rect x="45" y="128" width="12" height="12" fill="none" stroke="#4f46e5" stroke-width="1.3"/>
  <text x="32" y="90" text-anchor="end" font-size="12" font-weight="700" fill="#4f46e5">1</text>
  <text x="145" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#4f46e5">√3</text>
  <text x="155" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#1e1b4b">2</text>
  <text x="206" y="132" font-size="10.5" font-weight="700" fill="#4338ca">30°</text>
  <text x="54" y="64" font-size="10.5" font-weight="700" fill="#4338ca">60°</text>
  <text x="145" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#1e1b4b">30°–60°–90° Template</text>

  <polygon points="390,140 530,140 390,32" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <rect x="390" y="128" width="12" height="12" fill="none" stroke="#059669" stroke-width="1.3"/>
  <text x="377" y="90" text-anchor="end" font-size="12" font-weight="700" fill="#059669">1</text>
  <text x="460" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">1</text>
  <text x="476" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#064e3b">√2</text>
  <text x="492" y="132" font-size="10.5" font-weight="700" fill="#047857">45°</text>
  <text x="399" y="64" font-size="10.5" font-weight="700" fill="#047857">45°</text>
  <text x="460" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#064e3b">45°–45°–90° Template</text>
</svg>`, 'At 30°, opposite is 1 and adjacent is √3. At 60°, they swap: opposite is √3 and adjacent is 1. Hypotenuse is always 2.')}

${T(
  ['Angle $\\theta$', 'Perpendicular ($P$)', 'Base ($B$)', 'Hypotenuse ($H$)', '$\\tan\\theta$', '$\\cot\\theta$'],
  [
    ['<strong>30°</strong>', '$1$', '$\\sqrt{3}$', '$2$', '$\\frac{1}{\\sqrt{3}}$', '$\\sqrt{3}$'],
    ['<strong>45°</strong>', '$1$', '$1$', '$\\sqrt{2}$', '$1$', '$1$'],
    ['<strong>60°</strong>', '$\\sqrt{3}$', '$1$', '$2$', '$\\sqrt{3}$', '$\\frac{1}{\\sqrt{3}}$'],
    ['<strong>15° / 75°</strong> (rare)', '$\\sqrt{3}-1$', '$\\sqrt{3}+1$', '$2\\sqrt{2}$', '$2-\\sqrt{3}$', '$2+\\sqrt{3}$'],
  ]
)}

${bento(
  span(6, F('Standard Decimal Approximations', '$\\sqrt{2} \\approx 1.414, \\quad \\sqrt{3} \\approx 1.732$', 'Memorize to 3 decimal places for "nearest whole number" MCQs')),
  span(6, F('Quick Rationalization', '$\\frac{1}{\\sqrt{3}-1} = \\frac{\\sqrt{3}+1}{2}, \\quad \\frac{1}{\\sqrt{3}+1} = \\frac{\\sqrt{3}-1}{2}$', 'Used constantly in 45°–60° and 30°–45° formulas'))
)}

<h3 data-sec="Two-Point Observer Shortcuts">3. Two-Point Observer Shortcuts</h3>
${C('The highest-yield SSC CGL archetype gives two angles of elevation ($\\theta_1$ and $\\theta_2$) to the top of a single tower/cliff of height $h$, with distance $d$ between the two points.')}

${MAP('Opposite Sides vs Same Side of a Tower', `<svg id="hd-two" viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg">
  <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">Case A: Opposite Sides (ADD cot)</text>
  <line x1="25" y1="132" x2="305" y2="132" stroke="#334155" stroke-width="1.8"/>
  <line x1="185" y1="132" x2="185" y2="38" stroke="#1e293b" stroke-width="2.8"/>
  <line x1="40" y1="132" x2="185" y2="38" stroke="#ef4444" stroke-width="1.8"/>
  <line x1="285" y1="132" x2="185" y2="38" stroke="#ef4444" stroke-width="1.8"/>
  <text x="193" y="88" font-size="11" font-weight="700" fill="#1e293b">h</text>
  <text x="68" y="126" font-size="10" font-weight="700" fill="#b91c1c">α</text>
  <text x="255" y="126" font-size="10" font-weight="700" fill="#b91c1c">β</text>
  <text x="112" y="148" text-anchor="middle" font-size="9.5" fill="#475569">h cot α</text>
  <text x="235" y="148" text-anchor="middle" font-size="9.5" fill="#475569">h cot β</text>

  <text x="515" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Case B: Same Side (SUBTRACT cot)</text>
  <line x1="365" y1="132" x2="650" y2="132" stroke="#334155" stroke-width="1.8"/>
  <line x1="615" y1="132" x2="615" y2="38" stroke="#1e293b" stroke-width="2.8"/>
  <line x1="385" y1="132" x2="615" y2="38" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="505" y1="132" x2="615" y2="38" stroke="#2563eb" stroke-width="1.8"/>
  <text x="623" y="88" font-size="11" font-weight="700" fill="#1e293b">h</text>
  <text x="415" y="126" font-size="10" font-weight="700" fill="#1d4ed8">α (small)</text>
  <text x="525" y="126" font-size="10" font-weight="700" fill="#1d4ed8">β (big)</text>
  <text x="445" y="148" text-anchor="middle" font-size="9.5" fill="#475569">d = h(cot α − cot β)</text>
  <text x="565" y="148" text-anchor="middle" font-size="9.5" fill="#475569">h cot β</text>
</svg>`, 'Closer to the tower = larger angle. Always put the smaller angle (α) farther away from the foot.')}

${bento(
  span(6, F('Opposite Sides Formula', '$d = h(\\cot\\alpha + \\cot\\beta)$', 'Sum of the two horizontal bases')),
  span(6, F('Same Side Formula', '$d = h(\\cot\\alpha - \\cot\\beta)$', 'Difference of the two horizontal bases ($\\alpha < \\beta$)'))
)}

${T(
  ['Angle Pair $(\\alpha, \\beta)$', 'Opposite Sides ($d$)', 'Same Side ($d$)', 'Ratio Note (Same Side)'],
  [
    ['<strong>30° &amp; 45°</strong>', '$d = h(\\sqrt{3}+1)$', '$d = h(\\sqrt{3}-1)$', 'Height = $\\frac{d(\\sqrt{3}+1)}{2}$'],
    ['<strong>45° &amp; 60°</strong>', '$d = h\\left(1 + \\frac{1}{\\sqrt{3}}\\right)$', '$d = h\\left(1 - \\frac{1}{\\sqrt{3}}\\right)$', 'Height = $\\frac{d\\sqrt{3}(\\sqrt{3}+1)}{2}$'],
    ['<strong>30° &amp; 60°</strong>', '$d = h\\left(\\sqrt{3} + \\frac{1}{\\sqrt{3}}\\right) = \\frac{4h}{\\sqrt{3}}$', '$d = h\\left(\\sqrt{3} - \\frac{1}{\\sqrt{3}}\\right) = \\frac{2h}{\\sqrt{3}}$', 'Outer : Inner base = <strong>3 : 1</strong> ($d = 2x$)'],
  ]
)}

${key('<strong>Golden 30°–60° Ratio:</strong> When the angle changes from 30° to 60° on the same side, the point moves <strong>2/3</strong> of the way to the foot of the tower (outer segment : inner segment = <strong>2 : 1</strong>). The total distance from point A to the foot is <strong>3×</strong> the distance from point B to the foot.')}

<h3 data-sec="Stacked Objects & Special Archetypes">4. Stacked Objects &amp; Special Archetypes</h3>
${C('Several classic PYQs stack a <strong>statue or flagstaff</strong> on a pedestal, or ask about <strong>shadows, broken trees, and complementary angles</strong>.')}

${VS(
  'Statue on Pedestal (height $s$ on base $p$)',
  'Both angles ($\\alpha < \\beta$) are measured from the <strong>same ground point</strong> at distance $x$ from the foot.<br/>• $\\tan\\alpha = \\frac{p}{x}$ and $\\tan\\beta = \\frac{p+s}{x}$<br/>• Since $x$ is common: $p + s = p\\cdot\\frac{\\tan\\beta}{\\tan\\alpha}$<br/>• For <strong>45° &amp; 60°</strong>: $x = p$, so $p + s = p\\sqrt{3} \\implies p = \\frac{s}{\\sqrt{3}-1} = \\frac{s(\\sqrt{3}+1)}{2}$',
  'Complementary Angles ($\\alpha + \\beta = 90^\\circ$)',
  'If two points at distances $a$ and $b$ from the foot of a tower give complementary angles of elevation:<br/>• $\\tan\\alpha = \\frac{h}{a}$ and $\\cot\\alpha = \\tan\\beta = \\frac{h}{b}$<br/>• Multiply them: $1 = \\frac{h^2}{ab}$<br/>• <strong>Instant Formula:</strong> $h = \\sqrt{ab}$ (geometric mean of the two distances!)'
)}

${bento(
  span(4, F('Similar Shadows (Same Sun Time)', '$\\frac{h_1}{s_1} = \\frac{h_2}{s_2}$', 'No trig needed — direct proportion!')),
  span(4, F('Broken Tree', '$H_{\\text{orig}} = h + \\ell$', 'Vertical part + bent hypotenuse')),
  span(4, F('Speed / Time to Tower', '$t_2 = t_1 \\cdot \\frac{\\cot\\beta}{\\cot\\alpha - \\cot\\beta}$', 'Constant walking speed'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Opposite Sides of a Cliff (SSC CGL 2025 T1)', 'The angles of elevation of the top of a cliff from two points on the ground, $200\\text{ m}$ apart, and on opposite sides of the cliff, are $30^\\circ$ and $45^\\circ$. What is the height of the cliff?', '$d = h(\\cot 30^\\circ + \\cot 45^\\circ) = h(\\sqrt{3} + 1) = 200$.<br/>Therefore, $h = \\frac{200}{\\sqrt{3}+1} = \\frac{200(\\sqrt{3}-1)}{3-1} = 100(\\sqrt{3}-1)\\text{ m} \\approx \\mathbf{73.2\\text{ m}}$.')}

${ex('2. Walking Towards a Pole (SSC CGL 2025 T1)', 'A man observes the top of a pole with an angle of elevation of $45^\\circ$. He walks $15\\text{ m}$ towards the pole, and the angle of elevation becomes $60^\\circ$. What is the height of the pole?', 'Same side, $45^\\circ \\to 60^\\circ$: $d = h(\\cot 45^\\circ - \\cot 60^\\circ) = h\\left(1 - \\frac{1}{\\sqrt{3}}\\right) = 15$.<br/>$h = \\frac{15\\sqrt{3}}{\\sqrt{3}-1} = \\frac{15\\sqrt{3}(\\sqrt{3}+1)}{2} = \\mathbf{\\frac{15(3+\\sqrt{3})}{2}\\text{ m}}$ ($\\approx 35.49\\text{ m}$).')}

${ex('3. Kite String &amp; Ramp Ratio (SSC CGL 2025 T1)', 'A kite is soaring at an altitude of $75\\text{ m}$ above the ground with its taut string making an angle of $30^\\circ$ with the ground. What is the length of the string?', 'Use the $30^\\circ$–$60^\\circ$–$90^\\circ$ template: opposite ($P$) = $1$ unit, hypotenuse ($H$) = $2$ units.<br/>Here $1\\text{ unit} = 75\\text{ m}$, so string length $= 2\\text{ units} = \\mathbf{150\\text{ m}}$.')}

${ex('4. Similar Triangles Shadow (SSC CGL 2025 T1)', 'A $5$-foot person casts a $4$-foot shadow. At the same time, a tree casts a $20$-foot shadow. How tall is the tree?', 'At the same time of day, the sun’s elevation is identical: $\\frac{h_1}{s_1} = \\frac{h_2}{s_2} \\implies \\frac{5}{4} = \\frac{h}{20} \\implies h = \\mathbf{25\\text{ feet}}$.')}

${ex('5. Statue on a Pedestal (SSC CGL 2025 T1)', 'A statue $1.6\\text{ m}$ tall stands on a pedestal. From a point on the ground, the angles of elevation to the top of the statue and the top of the pedestal are $60^\\circ$ and $45^\\circ$ respectively. Find the height of the pedestal.', 'Let pedestal height = $p$. Since the base angle is $45^\\circ$, horizontal distance $x = p$.<br/>From the $60^\\circ$ triangle: $p + 1.6 = p\\sqrt{3} \\implies p(\\sqrt{3}-1) = 1.6$.<br/>Rationalizing: $p = \\frac{1.6(\\sqrt{3}+1)}{2} = \\mathbf{0.8(\\sqrt{3}+1)\\text{ m}}$ ($\\approx 2.19\\text{ m}$).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before you click Submit on a Heights & Distances MCQ', [
  'Check if the two observers are on the <strong>same side</strong> (subtract $\\cot$) or <strong>opposite sides</strong> (add $\\cot$).',
  'Verify which side the question asks for: <strong>height ($P$)</strong>, <strong>distance from foot ($B$)</strong>, or <strong>string/ladder/ramp length ($H$)</strong>.',
  'In a <strong>30°–60°</strong> same-side problem, remember the $2:1$ split of the base — outer segment is always double the inner segment.',
  'For <strong>complementary angles</strong> ($\\alpha + \\beta = 90^\\circ$), instantly take $h = \\sqrt{ab}$.',
  'For <strong>shadow problems</strong> at the same time of day, skip trig completely and set up a direct proportion $h_1/s_1 = h_2/s_2$.',
  'Know $\\sqrt{2} \\approx 1.414$ and $\\sqrt{3} \\approx 1.732$ for rounding to the nearest whole number.',
])}
{{CTA}}`
