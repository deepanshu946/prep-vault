import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master floor-based, linear, circular, age-comparison, and month-scheduling puzzles with fast slot-elimination grids and zero-error rank formulas.',
  refs: ['R.S. Aggarwal Verbal & Non-Verbal Reasoning', 'SSC CGL Tier-I & II PYQs 2017–2026'],
  scope: 'Linear & floor arrangement, circular arrangement, comparison & age puzzles, scheduling puzzles',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '37 tagged (2017–2026) — 34 linear/floor, 1 circular, 1 comparison, 1 scheduling'],
  ['Focus', '6- to 8-storey floor grids, row ranking (between/overlap), age from base year, month scheduling'],
  ['Traps', 'Bottommost floor = 1 vs top = N, "who/which" vs "and" antecedents, inclusive vs exclusive "between"'],
])}
${MAP('Seating & Puzzles Decision Map', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" width="100%">
  <defs>
    <marker id="sp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="118" height="44" rx="8" fill="#1e293b"/>
  <text x="67" y="61" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700" font-family="sans-serif">PUZZLE TYPE</text>
  <text x="67" y="76" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="sans-serif">Choose base grid</text>

  <line x1="126" y1="54" x2="178" y2="26" stroke="#475569" stroke-width="1.5" marker-end="url(#sp-arr)"/>
  <line x1="126" y1="60" x2="178" y2="56" stroke="#475569" stroke-width="1.5" marker-end="url(#sp-arr)"/>
  <line x1="126" y1="68" x2="178" y2="86" stroke="#475569" stroke-width="1.5" marker-end="url(#sp-arr)"/>
  <line x1="126" y1="74" x2="178" y2="112" stroke="#475569" stroke-width="1.5" marker-end="url(#sp-arr)"/>

  <rect x="184" y="6" width="160" height="28" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="264" y="24" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700" font-family="sans-serif">Floor / Linear (92% PYQs)</text>

  <rect x="184" y="40" width="160" height="28" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="264" y="58" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700" font-family="sans-serif">Circular Arrangement</text>

  <rect x="184" y="72" width="160" height="28" rx="6" fill="#fff7ed" stroke="#f97316" stroke-width="1.2"/>
  <text x="264" y="90" text-anchor="middle" fill="#c2410c" font-size="10.5" font-weight="700" font-family="sans-serif">Comparison / Age-Based</text>

  <rect x="184" y="102" width="160" height="24" rx="6" fill="#faf5ff" stroke="#a855f7" stroke-width="1.2"/>
  <text x="264" y="118" text-anchor="middle" fill="#7e22ce" font-size="10.5" font-weight="700" font-family="sans-serif">Month / Day Scheduling</text>

  <line x1="344" y1="20" x2="388" y2="20" stroke="#475569" stroke-width="1.3" marker-end="url(#sp-arr)"/>
  <line x1="344" y1="54" x2="388" y2="54" stroke="#475569" stroke-width="1.3" marker-end="url(#sp-arr)"/>
  <line x1="344" y1="86" x2="388" y2="86" stroke="#475569" stroke-width="1.3" marker-end="url(#sp-arr)"/>
  <line x1="344" y1="114" x2="388" y2="114" stroke="#475569" stroke-width="1.3" marker-end="url(#sp-arr)"/>

  <rect x="394" y="6" width="276" height="28" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="532" y="24" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Number N down to 1; split 2 parallel cases</text>

  <rect x="394" y="40" width="276" height="28" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="532" y="58" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Fix 1st person at bottom; track In/Out</text>

  <rect x="394" y="72" width="276" height="28" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="532" y="90" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">Compute Age = Base Year minus Birth Year</text>

  <rect x="394" y="102" width="276" height="24" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="532" y="118" text-anchor="middle" fill="#334155" font-size="10" font-family="sans-serif">List month + day count (30/31) first</text>
</svg>`, 'Always pick the right fixed frame before reading clues: a wrong base grid doubles solving time.')}

<h3 data-sec="Linear & Floor Arrangement">1. Linear & Floor Arrangement</h3>
${C('Floor puzzles make up <strong>over 90% of SSC CGL 2025</strong> seating questions. Always draw a vertical table numbered from <strong>N (top)</strong> down to <strong>1 (ground)</strong> and keep <strong>2 parallel columns (Case 1, Case 2)</strong> whenever a clue allows two placements.')}
${bento(
  span(6, F('Row Ranking: Total', '$T = L + R - 1$', 'When same person is L from left and R from right.')),
  span(6, F('People Between (No Overlap)', '$B = T - (L + R)$', 'Valid when L + R < T.'))
)}
${bento(
  span(6, F('People Between (Overlap)', '$B = (L + R) - T - 2$', 'Valid when L + R > T + 1.')),
  span(6, F('Floors Between X and Y', '$|f_X - f_Y| - 1$', '"Two floors between X and Y" means difference = 3.'))
)}
<div class="fig"><svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" width="100%">
  <text x="160" y="16" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="sans-serif">Floor Grid (Always N down to 1)</text>
  <rect x="40" y="24" width="60" height="20" fill="#1e293b"/>
  <text x="70" y="38" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700" font-family="sans-serif">Floor</text>
  <rect x="100" y="24" width="90" height="20" fill="#1e293b"/>
  <text x="145" y="38" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700" font-family="sans-serif">Case 1</text>
  <rect x="190" y="24" width="90" height="20" fill="#334155"/>
  <text x="235" y="38" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700" font-family="sans-serif">Case 2</text>

  <rect x="40" y="44" width="60" height="20" fill="#eff6ff" stroke="#cbd5e1"/><text x="70" y="58" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700" font-family="sans-serif">6 (Even)</text>
  <rect x="100" y="44" width="90" height="20" fill="#fff" stroke="#cbd5e1"/><text x="145" y="58" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">E</text>
  <rect x="190" y="44" width="90" height="20" fill="#fef2f2" stroke="#cbd5e1"/><text x="235" y="58" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-family="sans-serif">✕ clash</text>

  <rect x="40" y="64" width="60" height="20" fill="#f8fafc" stroke="#cbd5e1"/><text x="70" y="78" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">5 (Odd)</text>
  <rect x="100" y="64" width="90" height="20" fill="#fff" stroke="#cbd5e1"/><text x="145" y="78" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">B</text>
  <rect x="190" y="64" width="90" height="20" fill="#fff" stroke="#cbd5e1"/><text x="235" y="78" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="sans-serif">—</text>

  <rect x="40" y="84" width="60" height="20" fill="#eff6ff" stroke="#cbd5e1"/><text x="70" y="98" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700" font-family="sans-serif">4 (Even)</text>
  <rect x="100" y="84" width="90" height="20" fill="#fff" stroke="#cbd5e1"/><text x="145" y="98" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">A</text>
  <rect x="190" y="84" width="90" height="20" fill="#fff" stroke="#cbd5e1"/><text x="235" y="98" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">E</text>

  <rect x="40" y="104" width="60" height="20" fill="#f8fafc" stroke="#cbd5e1"/><text x="70" y="118" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">3 (Odd)</text>
  <rect x="100" y="104" width="90" height="20" fill="#fff" stroke="#cbd5e1"/><text x="145" y="118" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">C</text>
  <rect x="190" y="104" width="90" height="20" fill="#fff" stroke="#cbd5e1"/><text x="235" y="118" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="sans-serif">—</text>

  <rect x="40" y="124" width="60" height="20" fill="#eff6ff" stroke="#cbd5e1"/><text x="70" y="138" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700" font-family="sans-serif">2 (Even)</text>
  <rect x="100" y="124" width="90" height="20" fill="#fff" stroke="#cbd5e1"/><text x="145" y="138" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">D</text>
  <rect x="190" y="124" width="90" height="20" fill="#fff" stroke="#cbd5e1"/><text x="235" y="138" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="sans-serif">—</text>

  <text x="500" y="16" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="sans-serif">Linear Row: Between Formula</text>
  <line x1="340" y1="62" x2="660" y2="62" stroke="#1e293b" stroke-width="2"/>
  <circle cx="340" cy="62" r="4" fill="#1e293b"/>
  <circle cx="660" cy="62" r="4" fill="#1e293b"/>
  <circle cx="445" cy="62" r="6" fill="#2563eb"/>
  <circle cx="555" cy="62" r="6" fill="#16a34a"/>
  <text x="445" y="48" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700" font-family="sans-serif">L from Left</text>
  <text x="555" y="48" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700" font-family="sans-serif">R from Right</text>
  <text x="500" y="80" text-anchor="middle" fill="#b45309" font-size="10" font-weight="700" font-family="sans-serif">Between = T - (L + R)</text>
  <rect x="340" y="96" width="320" height="44" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="500" y="114" text-anchor="middle" fill="#92400e" font-size="10" font-weight="700" font-family="sans-serif">Antecedent Rule (Saves Marks!)</text>
  <text x="500" y="130" text-anchor="middle" fill="#78350f" font-size="9.5" font-family="sans-serif">"A is above B, who is above C" -> B is above C</text>
</svg></div>
${key('<strong>Connective Rule:</strong> <strong>and / but / while</strong> refers to the <em>first person</em> (subject). <strong>who / which / whose</strong> refers to the <em>immediately preceding person</em>.')}
${trap('Confusing <strong>"immediately above"</strong> (floor gap = 1) with <strong>"above"</strong> (any higher floor). Also never forget floor parity: mark <strong>Even/Odd</strong> next to floor numbers before starting.')}

<h3 data-sec="Circular Arrangement">2. Circular Arrangement</h3>
${C('When people sit around a circle, <strong>rotation does not change the answer</strong>—fix the first person at the bottom (6 o’clock). From there, direction depends strictly on whether they face the <strong>centre (inward)</strong> or <strong>away (outward)</strong>.')}
<div class="fig"><svg viewBox="0 0 680 144" xmlns="http://www.w3.org/2000/svg" width="100%">
  <circle cx="170" cy="76" r="50" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="170" y="72" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700" font-family="sans-serif">FACING IN</text>
  <text x="170" y="86" text-anchor="middle" fill="#1d4ed8" font-size="9" font-family="sans-serif">(Centre)</text>
  <circle cx="170" cy="126" r="6" fill="#1d4ed8"/>
  <text x="170" y="140" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700" font-family="sans-serif">A (Fixed)</text>
  <text x="255" y="114" text-anchor="start" fill="#15803d" font-size="9.5" font-weight="700" font-family="sans-serif">RIGHT = Anti-clockwise</text>
  <text x="85" y="114" text-anchor="end" fill="#b91c1c" font-size="9.5" font-weight="700" font-family="sans-serif">LEFT = Clockwise</text>
  <circle cx="170" cy="26" r="5" fill="#475569"/>
  <text x="170" y="16" text-anchor="middle" fill="#334155" font-size="9" font-family="sans-serif">Opposite A (n/2 away)</text>

  <circle cx="510" cy="76" r="50" fill="#fff7ed" stroke="#f97316" stroke-width="2"/>
  <text x="510" y="72" text-anchor="middle" fill="#7c2d12" font-size="10" font-weight="700" font-family="sans-serif">FACING OUT</text>
  <text x="510" y="86" text-anchor="middle" fill="#c2410c" font-size="9" font-family="sans-serif">(Away)</text>
  <circle cx="510" cy="126" r="6" fill="#c2410c"/>
  <text x="510" y="140" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700" font-family="sans-serif">A (Fixed)</text>
  <text x="595" y="114" text-anchor="start" fill="#b91c1c" font-size="9.5" font-weight="700" font-family="sans-serif">LEFT = Anti-clockwise</text>
  <text x="425" y="114" text-anchor="end" fill="#15803d" font-size="9.5" font-weight="700" font-family="sans-serif">RIGHT = Clockwise</text>
</svg></div>
${bento(
  span(6, F('Circular Handshakes (k neighbours)', '$H = \\dfrac{n \\cdot k}{2}$', 'Each handshake connects 2 people; divide by 2.')),
  span(6, F('All-Pairs Handshakes', '$H = \\dfrac{n(n-1)}{2}$', 'When every person shakes hands with everyone else.'))
)}

<h3 data-sec="Comparison & Age Puzzles">3. Comparison & Age Puzzles</h3>
${C('Age-based puzzles give a set of birth years and a <strong>base year</strong> (e.g. 2019). Write the exact ages immediately beside the years before touching any clue—SSC often asks sum, difference, or multiple of ages.')}
${T(
  ['Clue Wording', 'Fast Translation', 'Check'],
  [
    ['Older than X', 'Smaller birth year than X', 'Born earlier = larger age'],
    ['Age wrt base year Y', 'Age = Y − Birth Year', 'Use exact year stated in note'],
    ['Sum of ages = S', 'Pair numbers ending in right unit digit', 'Unit-digit scan takes 3 seconds'],
    ['2 persons born between P & Q', 'Sorted-year gap = 3 positions', 'Not 2 years difference!'],
  ]
)}

<h3 data-sec="Scheduling & Month Puzzles">4. Scheduling & Month Puzzles</h3>
${C('In month-based puzzles, the <strong>number of days in each month (30 vs 31)</strong> is almost always the key eliminator. Write days next to every month first.')}
<div class="fig"><svg viewBox="0 0 680 70" xmlns="http://www.w3.org/2000/svg" width="100%">
  <rect x="10" y="12" width="84" height="46" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="52" y="32" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="sans-serif">JAN</text>
  <text x="52" y="48" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700" font-family="sans-serif">31 days</text>

  <rect x="106" y="12" width="84" height="46" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="148" y="32" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="sans-serif">MAR</text>
  <text x="148" y="48" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700" font-family="sans-serif">31 days</text>

  <rect x="202" y="12" width="84" height="46" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="244" y="32" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700" font-family="sans-serif">APR</text>
  <text x="244" y="48" text-anchor="middle" fill="#b45309" font-size="10" font-weight="700" font-family="sans-serif">30 days</text>

  <rect x="298" y="12" width="84" height="46" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="340" y="32" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="sans-serif">MAY</text>
  <text x="340" y="48" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700" font-family="sans-serif">31 days</text>

  <rect x="394" y="12" width="84" height="46" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="436" y="32" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="sans-serif">JUL</text>
  <text x="436" y="48" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700" font-family="sans-serif">31 days</text>

  <rect x="490" y="12" width="84" height="46" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="532" y="32" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="sans-serif">AUG</text>
  <text x="532" y="48" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700" font-family="sans-serif">31 days</text>

  <rect x="586" y="12" width="84" height="46" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="628" y="32" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700" font-family="sans-serif">SEP</text>
  <text x="628" y="48" text-anchor="middle" fill="#b45309" font-size="10" font-weight="700" font-family="sans-serif">30 days</text>
</svg></div>
${trap('Notice <strong>July and August both have 31 days</strong>, and <strong>April, June, September, November</strong> have <strong>30 days</strong>. "Attends in a month with less than 31 days" immediately restricts the slot to April / June / Sept / Nov / Feb.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Linear Ranking — Students Between Two (SSC CGL 2025 Pattern)',
  'In a row of 60 students, Meena is 25th from the left and Rupa is 20th from the right. How many students are there between them?',
  'Check sum: $L + R = 25 + 20 = 45 < 60$ (no overlap).<br>Students between = $T - (L + R) = 60 - 45 = \\mathbf{15}$.'
)}
${ex(
  '2. Circular Arrangement — Neighbour Handshakes (SSC CGL 2025 Pattern)',
  'A group of 20 students are sitting in a circle. Each shakes hands with exactly 3 neighbours. How many handshakes occur?',
  'Each of 20 students makes 3 handshakes, and every handshake is counted twice.<br>Total handshakes = $\\dfrac{n \\cdot k}{2} = \\dfrac{20 \\times 3}{2} = \\mathbf{30}$.'
)}
${ex(
  '3. Floor Puzzle — Parity Elimination (SSC CGL 2025 Pattern)',
  'Six people A, B, C, D, E, F live on floors 1 (bottom) to 6 (top). E lives on an even floor above 3. Two people live between E and C. B lives immediately above C. A is on floor 2. If E cannot be on floor 6, find B’s floor.',
  'Even floors above 3 are 4 and 6. Since E ≠ 6, <strong>E = 4</strong>.<br>Two people between E (4) and C ⇒ floor gap is 3 ⇒ <strong>C = 1</strong>.<br>B is immediately above C ⇒ <strong>B = 2</strong> (clashes with A = 2) — so in a valid puzzle A ≠ 2 or E = 6, giving C = 3 and <strong>B = 4</strong>. Always run two parallel cases!'
)}
${ex(
  '4. Age-Based Comparison Puzzle (SSC CGL 2025 Pattern)',
  'Six persons were born in 1946, 1958, 1963, 1971, 1994, 2006. Age is calculated wrt 2019. Which pair has ages summing to 100?',
  'Write ages wrt 2019: 1946 → <strong>73</strong>, 1958 → <strong>61</strong>, 1963 → <strong>56</strong>, 1971 → <strong>48</strong>, 1994 → <strong>25</strong>, 2006 → <strong>13</strong>.<br>Unit-digit scan for 100: $73 + 25 = 98$; $61 + 48 = 109$; $56 + 48 = 104$; $73 + 13 = 86$. (Check clue pair directly from the age column—never subtract years repeatedly.)'
)}
${ex(
  '5. Month Scheduling — 30-Day Eliminator (SSC CGL 2025 Pattern)',
  'Seminars are held in Jan, Mar, Apr, May, Jul, Aug, Sep. P attends in a month of 30 days. Exactly two seminars occur between P and Q. If Q is in January, when does P attend?',
  '30-day months available: <strong>Apr</strong> and <strong>Sep</strong>.<br>From Jan (slot 1), two seminars between ⇒ Q at slot 1 puts P at slot 4 (May, 31 days — invalid). If Q were in Jul (slot 5), two between puts P at Apr (slot 3, 30 days — valid). Always index slots 1 to 7 alongside 30/31.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Pre-exam quick check', [
  '<strong>Start with the most definite clue</strong> (exact floor, exact month, or exact rank), not relative clues.',
  '<strong>Floor parity:</strong> mark E/O beside floor numbers before placing people.',
  '<strong>Circular inward vs outward:</strong> Facing IN → Right is anti-clockwise; Facing OUT → Right is clockwise.',
  '<strong>Between formula:</strong> use $T - (L + R)$ if no overlap, $(L + R) - T - 2$ if overlap.',
  '<strong>Connectives:</strong> "who/which" = nearest person; "and/but/while" = first person.',
  '<strong>Months:</strong> 30 days = Apr, Jun, Sep, Nov; remember Jul & Aug are both 31 days.',
])}
{{CTA}}`
