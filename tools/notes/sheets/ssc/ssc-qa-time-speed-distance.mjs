import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-speed revision of Time, Speed & Distance for SSC CGL: unit conversions, harmonic-mean average speed, ratio shortcuts, relative speed, and circular-track races.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'speed-and-distance (404 PYQs) · races-and-circular-tracks (1 PYQ)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '405 total (404 speed & distance, 1 races & circular tracks) — guaranteed 1–3 questions per shift'],
  ['Focus', 'km/h ↔ m/s conversions, average speed for equal distances, ratio/inverse-time shortcuts, late–early distance formula'],
  ['Traps', 'Using arithmetic mean instead of harmonic mean, forgetting to convert minutes/seconds to hours, wrong relative-speed sign'],
])}
${MAP('Time, Speed & Distance Concept Map', `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Time Speed Distance Concept Map">
  <defs>
    <marker id="tsd-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="6" width="200" height="34" rx="8" fill="#1e293b"/>
  <text x="340" y="27" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="sans-serif">D = S × T</text>
  <line x1="270" y1="40" x2="88" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#tsd-map-arr)"/>
  <line x1="315" y1="40" x2="256" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#tsd-map-arr)"/>
  <line x1="365" y1="40" x2="424" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#tsd-map-arr)"/>
  <line x1="410" y1="40" x2="592" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#tsd-map-arr)"/>
  <rect x="8" y="68" width="160" height="54" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="88" y="90" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700" font-family="sans-serif">Unit Conversion</text>
  <text x="88" y="108" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">km/h × 5/18 = m/s</text>
  <rect x="176" y="68" width="160" height="54" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="256" y="90" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700" font-family="sans-serif">Average Speed</text>
  <text x="256" y="108" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Equal D → Harmonic Mean</text>
  <rect x="344" y="68" width="160" height="54" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="424" y="90" text-anchor="middle" fill="#713f12" font-size="11.5" font-weight="700" font-family="sans-serif">Ratio &amp; Late–Early</text>
  <text x="424" y="108" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Fixed D ⇒ S ∝ 1/T</text>
  <rect x="512" y="68" width="160" height="54" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="592" y="90" text-anchor="middle" fill="#831843" font-size="11.5" font-weight="700" font-family="sans-serif">Relative &amp; Races</text>
  <text x="592" y="108" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Same (S1−S2) · Opp (S1+S2)</text>
</svg>`, 'Every SSC Time, Speed & Distance problem reduces to one of these four pillars.')}

<h3 data-sec="Core Relation & Unit Conversions">1. Core Relation &amp; Unit Conversions</h3>
${C('Always align <strong>distance</strong> and <strong>time</strong> units before multiplying or dividing. Most silly errors in Tier-1 come from mixing km/h with metres or seconds.')}
${bento(
  span(4, F('Distance', '$D = S \\times T$', 'If $S$ is in km/h, $T$ must be in hours')),
  span(4, F('Speed', '$S = \\frac{D}{T}$', 'Scalar; always positive')),
  span(4, F('Time', '$T = \\frac{D}{S}$', 'Convert min ÷ 60, sec ÷ 3600'))
)}
${bento(
  span(6, F('km/h to m/s', '$1\\text{ km/h} = \\frac{5}{18}\\text{ m/s}$', 'Multiply km/h by $5/18$ (smaller unit → smaller factor)')),
  span(6, F('m/s to km/h', '$1\\text{ m/s} = \\frac{18}{5}\\text{ km/h}$', 'Multiply m/s by $18/5 = 3.6$'))
)}
${MAP('Instant Speed Conversion Ladder', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unit Conversion Ladder">
  <defs>
    <marker id="tsd-unit-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="tsd-unit-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="40" y="24" width="170" height="48" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="125" y="45" text-anchor="middle" fill="#1e40af" font-size="13" font-weight="700" font-family="sans-serif">km / hour</text>
  <text x="125" y="61" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">18 · 36 · 54 · 72 · 90</text>
  <line x1="216" y1="36" x2="464" y2="36" stroke="#2563eb" stroke-width="1.8" marker-end="url(#tsd-unit-arr)"/>
  <text x="340" y="28" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700" font-family="sans-serif">× 5 / 18</text>
  <line x1="464" y1="60" x2="216" y2="60" stroke="#dc2626" stroke-width="1.8" marker-end="url(#tsd-unit-arr2)"/>
  <text x="340" y="77" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="700" font-family="sans-serif">× 18 / 5</text>
  <rect x="470" y="24" width="170" height="48" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="555" y="45" text-anchor="middle" fill="#991b1b" font-size="13" font-weight="700" font-family="sans-serif">m / second</text>
  <text x="555" y="61" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">5 · 10 · 15 · 20 · 25</text>
</svg>`, 'Memorise multiples of 18 km/h = multiples of 5 m/s to solve Tier-1 unit questions mentally.')}
${T(
  ['km/h', '18', '30', '36', '45', '54', '60', '72', '90', '108'],
  [
    ['m/s', '5', '25/3', '10', '12.5', '15', '50/3', '20', '25', '30'],
    ['m/min', '300', '500', '600', '750', '900', '1000', '1200', '1500', '1800'],
  ]
)}
${trap('A classic PYQ gives distance in metres and time in minutes (e.g. 700 m in 5 min). First get speed in m/s ($700/300 = 7/3$), then multiply by $18/5$ to get km/h ($8.4$ km/h).')}

<h3 data-sec="Average Speed">2. Average Speed</h3>
${C('Average speed is <strong>never</strong> the simple average of speeds unless the <em>time</em> spent at each speed is equal. Always anchor to the fundamental definition.')}
${bento(
  span(6, F('Universal Formula', '$S_{\\text{avg}} = \\frac{\\text{Total Distance}}{\\text{Total Time}}$', 'Works in 100% of cases')),
  span(6, F('Equal Time Intervals', '$S_{\\text{avg}} = \\frac{S_1 + S_2 + \\dots + S_n}{n}$', 'Arithmetic Mean (rare in SSC)'))
)}
${bento(
  span(6, F('2 Equal Distances', '$S_{\\text{avg}} = \\frac{2 S_1 S_2}{S_1 + S_2}$', 'Harmonic Mean of $S_1, S_2$')),
  span(6, F('3 Equal Distances', '$S_{\\text{avg}} = \\frac{3 S_1 S_2 S_3}{S_1 S_2 + S_2 S_3 + S_3 S_1}$', 'Or assume each $D = \\text{LCM}(S_1, S_2, S_3)$'))
)}
${key('<strong>LCM Speed Shortcut (3 equal distances):</strong> For speeds $a, b, c$, take each leg $D = \\operatorname{LCM}(a,b,c)$. Then $S_{\\text{avg}} = \\dfrac{3D}{D/a + D/b + D/c}$. Zero messy fractions!')}
${VS(
  ['Equal Distance (HM)', ['Used when a trip goes & returns the same path', 'Always strictly <strong>less</strong> than $\\frac{S_1+S_2}{2}$ (if $S_1 \\ne S_2$)', 'Closer to the <strong>slower</strong> speed']],
  ['Equal Time (AM)', ['Used when someone drives $t$ hours at $S_1$ and $t$ hours at $S_2$', 'Equals the midpoint $\\frac{S_1+S_2}{2}$', 'Time weights are identical']]
)}
${trap('For $n$ equal distances at speeds in ratio $a:b:c$, the ratio of $S_{\\text{avg}}$ to the lowest speed does <strong>not</strong> depend on the actual distance—plug in $a, b, c$ directly using $D = \\operatorname{LCM}(a,b,c)$.')}

<h3 data-sec="Proportionality, Ratios & Late–Early">3. Proportionality, Ratios &amp; Late–Early</h3>
${C('Holding one quantity constant turns $D = S \\times T$ into an instant ratio shortcut. In SSC CGL, over 35% of TSD questions fall directly from $D = \\text{constant}$.')}
${T(
  ['Constant', 'Relation', 'Ratio Form', 'Mental Shortcut'],
  [
    ['Distance ($D$)', '$S \\propto \\frac{1}{T}$', '$S_1 : S_2 = T_2 : T_1$', 'Swap speed ratio to get time ratio'],
    ['Time ($T$)', '$D \\propto S$', '$D_1 : D_2 = S_1 : S_2$', 'Faster speed covers proportionally more'],
    ['Speed ($S$)', '$D \\propto T$', '$D_1 : D_2 = T_1 : T_2$', 'Direct proportion (e.g. 132 km in 1 h → 88 km in 2/3 h)'],
  ]
)}
${bento(
  span(6, F('Same Distance, Total Time $T$', '$D = \\frac{S_1 \\cdot S_2}{S_1 + S_2} \\times T$', 'e.g. going at $S_1$ and returning at $S_2$')),
  span(6, F('Same Distance, Time Diff $\\Delta T$', '$D = \\frac{S_1 \\cdot S_2}{|S_1 - S_2|} \\times \\Delta T$', 'Late–early or two-traveller difference'))
)}
${MAP('Late–Early Time Difference (ΔT)', `<svg viewBox="0 0 680 102" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Late Early Time Difference">
  <line x1="60" y1="52" x2="620" y2="52" stroke="#94a3b8" stroke-width="2"/>
  <line x1="340" y1="22" x2="340" y2="82" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="4 3"/>
  <text x="340" y="16" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="sans-serif">Scheduled Time</text>
  <circle cx="190" cy="52" r="6" fill="#16a34a"/>
  <text x="190" y="40" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700" font-family="sans-serif">Early by t1</text>
  <circle cx="490" cy="52" r="6" fill="#dc2626"/>
  <text x="490" y="40" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700" font-family="sans-serif">Late by t2</text>
  <path d="M 190 66 L 190 74 L 490 74 L 490 66" fill="none" stroke="#2563eb" stroke-width="1.6"/>
  <text x="340" y="92" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700" font-family="sans-serif">Early + Late ⇒ ΔT = t1 + t2   |   Both Late (or Both Early) ⇒ ΔT = |t1 − t2|</text>
</svg>`, 'Always convert ΔT from minutes to hours by dividing by 60 before multiplying by speeds in km/h.')}
${key('<strong>Stoppage Time Shortcut:</strong> If a bus runs at speed $S_{\\text{no-stop}}$ without stops and $S_{\\text{avg}}$ with stops, the minutes it stops per hour $= \\dfrac{S_{\\text{no-stop}} - S_{\\text{avg}}}{S_{\\text{no-stop}}} \\times 60$.')}

<h3 data-sec="Relative Speed & Trains">4. Relative Speed &amp; Trains</h3>
${C('Relative speed replaces two moving bodies with one body moving at their combined rate. Use <strong>sum</strong> when closing a gap from opposite ends, and <strong>difference</strong> when chasing.')}
${MAP('Relative Speed Direction Rules', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Relative Speed Rules">
  <defs>
    <marker id="tsd-rel-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="tsd-rel-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#be123c"/>
    </marker>
  </defs>
  <rect x="16" y="10" width="312" height="76" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="172" y="29" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700" font-family="sans-serif">Opposite Direction (ADD)</text>
  <line x1="60" y1="50" x2="155" y2="50" stroke="#1d4ed8" stroke-width="2" marker-end="url(#tsd-rel-r)"/>
  <line x1="284" y1="50" x2="189" y2="50" stroke="#be123c" stroke-width="2" marker-end="url(#tsd-rel-l)"/>
  <text x="172" y="72" text-anchor="middle" fill="#334155" font-size="11" font-weight="700" font-family="sans-serif">S rel = S1 + S2</text>
  <rect x="352" y="10" width="312" height="76" rx="8" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.2"/>
  <text x="508" y="29" text-anchor="middle" fill="#881337" font-size="11.5" font-weight="700" font-family="sans-serif">Same Direction (SUBTRACT)</text>
  <line x1="395" y1="45" x2="545" y2="45" stroke="#1d4ed8" stroke-width="2" marker-end="url(#tsd-rel-r)"/>
  <line x1="435" y1="57" x2="515" y2="57" stroke="#be123c" stroke-width="2" marker-end="url(#tsd-rel-l)"/>
  <text x="508" y="75" text-anchor="middle" fill="#334155" font-size="11" font-weight="700" font-family="sans-serif">S rel = |S1 − S2|</text>
</svg>`, 'For trains crossing platforms, bridges, or other trains, total distance is always the SUM of lengths.')}
${T(
  ['Passing Case', 'Distance Covered ($D$)', 'Effective Speed'],
  [
    ['Train crosses pole / tree / standing man', '$L_{\\text{train}}$', '$S_{\\text{train}}$'],
    ['Train crosses platform / bridge / tunnel', '$L_{\\text{train}} + L_{\\text{platform}}$', '$S_{\\text{train}}$'],
    ['Train crosses walking man', '$L_{\\text{train}}$', '$S_1 \\pm S_{\\text{man}}$'],
    ['Two trains cross each other', '$L_1 + L_2$', '$S_1 + S_2$ (opp) or $|S_1 - S_2|$ (same)'],
  ]
)}

<h3 data-sec="Races & Circular Tracks">5. Races &amp; Circular Tracks</h3>
${C('On a circular track of length $L$, runners start together and meet again whenever the faster runner gains one full lap (same direction) or their combined distance equals one lap (opposite direction).')}
${MAP('Circular Track Meeting Formula', `<svg viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circular Track">
  <circle cx="130" cy="62" r="44" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>
  <circle cx="130" cy="18" r="5" fill="#16a34a"/>
  <text x="130" y="10" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700" font-family="sans-serif">Start</text>
  <text x="130" y="66" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="sans-serif">Track L</text>
  <rect x="215" y="16" width="215" height="92" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="322" y="38" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700" font-family="sans-serif">First Meeting Anywhere</text>
  <text x="322" y="61" text-anchor="middle" fill="#334155" font-size="11" font-family="sans-serif">Same dir: L / |S1 − S2|</text>
  <text x="322" y="81" text-anchor="middle" fill="#334155" font-size="11" font-family="sans-serif">Opp dir:  L / (S1 + S2)</text>
  <rect x="448" y="16" width="216" height="92" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="556" y="38" text-anchor="middle" fill="#713f12" font-size="11.5" font-weight="700" font-family="sans-serif">First Meeting at Start</text>
  <text x="556" y="61" text-anchor="middle" fill="#334155" font-size="11" font-family="sans-serif">LCM( L/S1, L/S2, ... )</text>
  <text x="556" y="81" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">(Independent of direction!)</text>
</svg>`, 'For linear races: "A beats B by x m" means when A finishes L, B has covered L − x.')}
${bento(
  span(6, F('Beat by Distance', '$\\frac{S_A}{S_B} = \\frac{L}{L - x}$', 'A covers $L$, B covers $L - x$')),
  span(6, F('Beat by Time $t$', '$S_B = \\frac{x}{t}$', 'If A beats B by $x$ m or $t$ s'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Three Equal Distances (SSC CGL 2025 T1)', 'A car covers three equal distances at speeds of $30\\text{ km/h}$, $45\\text{ km/h}$, and $90\\text{ km/h}$. What is the average speed?', 'Take each equal distance $D = \\operatorname{LCM}(30,45,90) = 90\\text{ km}$. Times: $3\\text{ h}, 2\\text{ h}, 1\\text{ h}$.<br/>$S_{\\text{avg}} = \\dfrac{3 \\times 90}{3+2+1} = \\dfrac{270}{6} = \\mathbf{45\\text{ km/h}}$.')}
${ex('2. Speed × Time Unit Conversion (SSC CGL 2025 T1)', 'Suraj travels at $30\\text{ km/h}$. Find the distance covered by him in $72\\text{ seconds}$.', 'Convert speed: $30 \\times \\frac{5}{18} = \\frac{25}{3}\\text{ m/s}$.<br/>$D = \\frac{25}{3} \\times 72 = 25 \\times 24 = \\mathbf{600\\text{ m}}$.')}
${ex('3. Average Speed Ratio (SSC CGL 2025 T1)', 'A train covers 3 equal distances at speeds in the ratio $4:5:6$. Find the ratio of average speed to the lowest speed.', 'Let speeds be $4, 5, 6$; take each $D = \\operatorname{LCM}(4,5,6) = 60$. Times: $15, 12, 10$.<br/>$S_{\\text{avg}} = \\frac{3\\times 60}{37} = \\frac{180}{37}$. Ratio to lowest ($4$): $\\frac{180}{37} : 4 = \\mathbf{45 : 37}$.')}
${ex('4. Round-Trip Total Time (SSC CGL 2025 T1)', 'Sahil travels a distance by bike at $25\\text{ km/h}$ and walks back at $4\\text{ km/h}$. If the whole journey took $5\\text{ h } 48\\text{ min}$, find the one-way distance.', '$5\\text{ h } 48\\text{ min} = 5\\frac{4}{5} = \\frac{29}{5}\\text{ h}$.<br/>$D = \\dfrac{25 \\times 4}{25 + 4} \\times \\dfrac{29}{5} = \\dfrac{100}{29} \\times \\dfrac{29}{5} = \\mathbf{20\\text{ km}}$.')}
${ex('5. Same Distance, Time Difference (SSC CGL 2025 T1)', 'Suman and Sujata travel the same distance at $10\\text{ km/h}$ and $12\\text{ km/h}$. Suman takes $36\\text{ min}$ more than Sujata. Find the distance.', '$\\Delta T = \\frac{36}{60} = \\frac{3}{5}\\text{ h}$.<br/>$D = \\dfrac{10 \\times 12}{12 - 10} \\times \\dfrac{3}{5} = 60 \\times \\dfrac{3}{5} = \\mathbf{36\\text{ km}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before locking your answer', [
  'Did I convert all times to hours (if speed is in km/h) or seconds (if speed is in m/s)?',
  'Did the question ask for one-way distance or total round-trip distance?',
  'For 2 or 3 equal distances, did I use Harmonic Mean / LCM instead of Arithmetic Mean?',
  'In late–early problems: opposite tags (early + late) ADD; same tags (late + late) SUBTRACT.',
  'In train problems, did I add the length of both the train and the platform/bridge/other train?',
  'In circular track problems: meeting <em>anywhere</em> uses relative speed; meeting <em>at start</em> uses LCM of lap times.',
])}
{{CTA}}`
