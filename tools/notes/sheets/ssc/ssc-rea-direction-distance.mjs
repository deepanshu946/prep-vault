import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master cardinal turns, shortest-distance Pythagoras, morning/evening shadow logic, and SSC 2025 speed-distance crossover PYQs.',
  refs: ['R.S. Aggarwal Verbal & Non-Verbal Reasoning', 'SSC CGL PYQs 2017–2026'],
  scope: 'Direction sense, turns & net displacement, angles & rotation, shadows, shortest distance (Pythagoras), trains/boats/average speed crossover',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '41 tagged PYQs (100% MCQ) across SSC CGL Tier-1'],
  ['Focus', 'Direction sense, net N-S/E-W cancellation, shadows, diagonal/Pythagoras, trains & boats'],
  ['Traps', 'Left vs right after South/West turns; confusing facing direction with shadow direction; km/h vs m/s conversion'],
])}
${MAP('Chapter Concept Map', `<svg viewBox="0 0 680 120" width="100%" height="120" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="dd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="118" height="52" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="67" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Direction Sense</text>
  <text x="67" y="72" text-anchor="middle" font-size="9" fill="#475569">41 SSC PYQs</text>

  <line x1="126" y1="60" x2="152" y2="26" stroke="#475569" stroke-width="1.3" marker-end="url(#dd-arr)"/>
  <line x1="126" y1="60" x2="152" y2="60" stroke="#475569" stroke-width="1.3" marker-end="url(#dd-arr)"/>
  <line x1="126" y1="60" x2="152" y2="94" stroke="#475569" stroke-width="1.3" marker-end="url(#dd-arr)"/>

  <rect x="156" y="6" width="150" height="32" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="231" y="26" text-anchor="middle" font-size="10" font-weight="600" fill="#14532d">Compass &amp; Turns</text>

  <rect x="156" y="44" width="150" height="32" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.2"/>
  <text x="231" y="64" text-anchor="middle" font-size="10" font-weight="600" fill="#7c2d12">Shadows (AM / PM)</text>

  <rect x="156" y="82" width="150" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="231" y="102" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">Net Displacement</text>

  <line x1="306" y1="22" x2="342" y2="46" stroke="#475569" stroke-width="1.3" marker-end="url(#dd-arr)"/>
  <line x1="306" y1="98" x2="342" y2="74" stroke="#475569" stroke-width="1.3" marker-end="url(#dd-arr)"/>

  <rect x="346" y="34" width="144" height="52" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="418" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">Pythagoras &amp; Diagonals</text>
  <text x="418" y="72" text-anchor="middle" font-size="9" fill="#475569">Shortest distance</text>

  <line x1="490" y1="60" x2="518" y2="60" stroke="#475569" stroke-width="1.3" marker-end="url(#dd-arr)"/>

  <rect x="522" y="24" width="150" height="72" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="597" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">2025 Crossover</text>
  <text x="597" y="63" text-anchor="middle" font-size="9" fill="#475569">Trains (5/18 rule)</text>
  <text x="597" y="78" text-anchor="middle" font-size="9" fill="#475569">Avg Speed &amp; Boats</text>
</svg>`, 'Flow from core compass logic to displacement, Pythagoras, and SSC 2025 speed-distance questions.')}

<h3 data-sec="Compass Grid &amp; Turns">1. Compass Grid &amp; Turns</h3>
${C('Always fix the standard map orientation: <b>North</b> is up, <b>South</b> is down, <b>East</b> is right, and <b>West</b> is left. Every <b>right turn (R)</b> is a <b>90° clockwise</b> rotation; every <b>left turn (L)</b> is a <b>90° anticlockwise</b> rotation.')}
${bento(
  span(6, `<svg viewBox="0 0 260 220" width="100%" height="200" xmlns="http://www.w3.org/2000/svg">
    <line x1="130" y1="24" x2="130" y2="196" stroke="#334155" stroke-width="2"/>
    <line x1="40" y1="110" x2="220" y2="110" stroke="#334155" stroke-width="2"/>
    <line x1="68" y1="48" x2="192" y2="172" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="192" y1="48" x2="68" y2="172" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <circle cx="130" cy="110" r="4" fill="#4f46e5"/>
    <text x="130" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#1e1b4b">N (0°)</text>
    <text x="130" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#1e1b4b">S (180°)</text>
    <text x="230" y="114" text-anchor="start" font-size="12" font-weight="700" fill="#1e1b4b">E</text>
    <text x="30" y="114" text-anchor="end" font-size="12" font-weight="700" fill="#1e1b4b">W</text>
    <text x="198" y="42" text-anchor="start" font-size="10" font-weight="600" fill="#475569">NE (45°)</text>
    <text x="62" y="42" text-anchor="end" font-size="10" font-weight="600" fill="#475569">NW (315°)</text>
    <text x="198" y="182" text-anchor="start" font-size="10" font-weight="600" fill="#475569">SE (135°)</text>
    <text x="62" y="182" text-anchor="end" font-size="10" font-weight="600" fill="#475569">SW (225°)</text>
  </svg>`),
  span(6, T(['Facing', 'Left (90° ACW)', 'Right (90° CW)', 'Opposite (180°)'], [
    ['North', 'West', 'East', 'South'],
    ['East', 'North', 'South', 'West'],
    ['South', 'East', 'West', 'North'],
    ['West', 'South', 'North', 'East'],
  ]))
)}
${bento(
  span(6, F('Cancel Opposite Turns', '$1\\text{L} + 1\\text{R} = 0^\\circ$', 'No change in direction')),
  span(6, F('4 Same Turns / 2 Same Turns', '$4\\text{R} = 4\\text{L} = 0^\\circ,\\; 2\\text{R} = 2\\text{L} = 180^\\circ$', '3R = 1L and 3L = 1R'))
)}
${key('For <b>final direction only</b> questions (no distance asked), ignore step lengths completely. Count net turns: cancel every L with an R, reduce modulo 4, and rotate once from the starting direction.')}

<h3 data-sec="Net Displacement &amp; Pythagoras">2. Net Displacement &amp; Pythagoras</h3>
${C('Never draw a messy path when you only need the straight-line distance from start to end. Group movements into <b>East–West (x)</b> and <b>North–South (y)</b> components, cancel opposites, then apply Pythagoras.')}
${bento(
  span(7, F('Shortest Straight-Line Distance', '$d = \\sqrt{(E - W)^2 + (N - S)^2}$', 'Same formula gives rectangle diagonal $\\sqrt{l^2 + w^2}$')),
  span(5, `<svg viewBox="0 0 220 140" width="100%" height="130" xmlns="http://www.w3.org/2000/svg">
    <polygon points="30,115 170,115 170,30" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
    <rect x="158" y="103" width="12" height="12" fill="none" stroke="#4f46e5" stroke-width="1.2"/>
    <text x="100" y="132" text-anchor="middle" font-size="10" font-weight="600" fill="#1e1b4b">dx = E - W</text>
    <text x="178" y="75" text-anchor="start" font-size="10" font-weight="600" fill="#1e1b4b">dy</text>
    <text x="86" y="66" text-anchor="end" font-size="10.5" font-weight="700" fill="#4f46e5">d = sqrt(dx² + dy²)</text>
    <circle cx="30" cy="115" r="3.5" fill="#16a34a"/>
    <text x="24" y="128" text-anchor="end" font-size="9" fill="#16a34a">Start</text>
    <circle cx="170" cy="30" r="3.5" fill="#dc2626"/>
    <text x="176" y="28" text-anchor="start" font-size="9" fill="#dc2626">End</text>
  </svg>`)
)}
${T(['Pythagorean Triplet', 'Scaled Examples', 'Instant Use'], [
  ['3 – 4 – 5', '6–8–10, 9–12–15, 12–16–20', 'Most frequent SSC CGL triplet'],
  ['5 – 12 – 13', '10–24–26, 15–36–39', 'Common in 2-turn L-paths'],
  ['8 – 15 – 17', '16–30–34', 'Moderate-difficulty Tier-1'],
  ['7 – 24 – 25', '14–48–50', 'Speed check for large numbers'],
])}
${trap('Read the exact wording: <b>"How far is A from B?"</b> asks for distance; <b>"In which direction is A with respect to B?"</b> puts your origin at <b>B</b>, not at A.')}

<h3 data-sec="Morning &amp; Evening Shadows">3. Morning &amp; Evening Shadows</h3>
${C('A shadow always falls <b>directly opposite to the Sun</b>. In the <b>morning (sunrise)</b>, the Sun is in the <b>East</b>, so shadows fall <b>West</b>. In the <b>evening (sunset)</b>, the Sun is in the <b>West</b>, so shadows fall <b>East</b>. At <b>12:00 noon</b>, there is no directional shadow.')}
${bento(
  span(6, `<svg viewBox="0 0 280 120" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
    <circle cx="242" cy="34" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="242" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">Sun (East)</text>
    <line x1="140" y1="30" x2="140" y2="95" stroke="#1e293b" stroke-width="3"/>
    <circle cx="140" cy="24" r="7" fill="#334155"/>
    <line x1="140" y1="95" x2="48" y2="95" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
    <text x="94" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Shadow (West)</text>
    <text x="140" y="112" text-anchor="middle" font-size="9" font-weight="600" fill="#4f46e5">Morning</text>
  </svg>`),
  span(6, T(['Time', 'Shadow falls', 'If shadow is to your...', 'You are facing'], [
    ['Morning', 'West', 'Left', 'North'],
    ['Morning', 'West', 'Right', 'South'],
    ['Evening', 'East', 'Left', 'South'],
    ['Evening', 'East', 'Right', 'North'],
  ]))
)}
${key('If two people sit <b>facing each other</b> and the shadow of A falls to the <b>left of B</b>, ignore A’s shadow! Just use the table for <b>B</b>: in the morning, West is to B’s left → <b>B faces North</b>, so <b>A faces South</b>.')}

<h3 data-sec="Speed, Trains &amp; Boats (2025 Crossover)">4. Speed, Trains &amp; Boats (SSC 2025 Crossover)</h3>
${C('Recent SSC CGL Tier-1 shifts (Sep 2025) tagged basic <b>Speed–Distance–Time</b>, <b>train crossing a pole/man</b>, <b>average speed</b>, and <b>boat &amp; stream</b> problems inside this topic. Memorise these four one-line shortcuts.')}
${bento(
  span(6, F('Unit Conversion', '$1\\text{ km/h} = \\frac{5}{18}\\text{ m/s},\\quad 1\\text{ m/s} = \\frac{18}{5}\\text{ km/h}$', '54 km/h = 15 m/s; 72 km/h = 20 m/s')),
  span(6, F('Train Crossing Pole / Man', '$t = \\frac{L_{\\text{train}}}{S_{\\text{train}}}$', 'Object length is negligible'))
)}
${bento(
  span(6, F('Average Speed (Equal Distance)', '$S_{\\text{avg}} = \\frac{2 S_1 S_2}{S_1 + S_2} = \\frac{\\text{Total Distance}}{\\text{Total Time}}$', 'Never take arithmetic mean')),
  span(6, F('Boats &amp; Streams', '$B = \\frac{D + U}{2},\\quad S = \\frac{D - U}{2}$', 'D = downstream, U = upstream'))
)}
${trap('In <b>average speed</b> questions with equal distance (e.g. 5 km out in 1 h, 5 km back in 50 min), converting 50 min to $\\frac{5}{6}\\text{ h}$ first prevents unit errors: $\\frac{10}{1 + 5/6} = \\frac{60}{11}\\text{ km/h}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Net Displacement (SSC CGL 2022)', 'Srinija walked 9 km west from her home, turned south and walked 11 km, then walked 13 km east, and finally 4 km west. How far is she from her initial position?', 'East–West net: $+13 - 9 - 4 = 0\\text{ km}$.<br>North–South net: $-11\\text{ km}$ (South).<br>Distance $= \\sqrt{0^2 + 11^2} = \\mathbf{11\\text{ km}}$.')}
${ex('2. Morning Shadow (SSC CGL 2022)', 'One morning, Chitrashi and Ayaan sit facing each other. If the shadow of Ayaan falls to the left of Chitrashi, which direction is Ayaan facing?', 'Morning → Sun is in the East → every shadow falls to the <b>West</b>.<br>West is to the <b>left</b> of Chitrashi → Chitrashi faces <b>North</b>.<br>Since they face each other, Ayaan faces <b>South</b>.')}
${ex('3. Rectangular Diagonal (SSC CGL 2025)', 'A rectangular field has a length of 50 m and a width of 30 m. What is the length of its diagonal?', '$d = \\sqrt{50^2 + 30^2} = \\sqrt{2500 + 900} = \\sqrt{3400} = \\mathbf{10\\sqrt{34}\\text{ m}}$ ($\\approx 58.31\\text{ m}$).')}
${ex('4. Train Crossing a Pole (SSC CGL 2025)', 'A train 150 m long is running at 54 km/h. How long will it take to cross a pole?', 'Convert speed: $54 \\times \\frac{5}{18} = 15\\text{ m/s}$.<br>Time $= \\frac{150}{15} = \\mathbf{10\\text{ s}}$.')}
${ex('5. Boat &amp; Stream (SSC CGL 2025)', 'A boat travels 60 km upstream in 3 hours and 60 km downstream in 2 hours. Find the speed of the boat in still water.', 'Upstream $U = \\frac{60}{3} = 20\\text{ km/h}$; Downstream $D = \\frac{60}{2} = 30\\text{ km/h}$.<br>Still-water speed $B = \\frac{D + U}{2} = \\frac{30 + 20}{2} = \\mathbf{25\\text{ km/h}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before submitting', [
  'Direction-only question? Cancel L/R pairs and ignore all distances.',
  'Shortest distance? Separate (E − W) and (N − S), then use Pythagoras / triplets.',
  'Shadow question? Morning = shadow West; Evening = shadow East; solve for the person whose left/right is stated.',
  'Trains &amp; speed? Convert km/h to m/s with × 5/18, and minutes to hours with ÷ 60.',
  'Boats? Boat speed = (D + U)/2; stream speed = (D − U)/2.',
])}
{{CTA}}`
