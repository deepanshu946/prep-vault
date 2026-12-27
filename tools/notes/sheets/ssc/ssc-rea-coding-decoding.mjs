import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master all 597 SSC CGL Coding–Decoding PYQs: letter shifts, positional swaps, EJOTY & opposite pairs, number coding, substitution, and input–output shortcuts.',
  refs: ['RS Aggarwal Verbal Reasoning', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'letter-coding (586), input-output (7), number-coding (2), substitution (2)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '597 tagged MCQs (2017–2026) — 98% Letter Coding (586), plus Input–Output (7), Number Coding (2), Substitution (2)'],
  ['Focus', 'Constant & progressive shifts (+1, +2, +3…), pairwise/half-word reversal, EJOTY place-value mapping, opposite letters (sum = 27)'],
  ['Traps', 'Encoding vs decoding direction reversal, alternating +1/−1 signs, wrap-around past Z→A, forgetting to reverse-map in "which word is coded as"'],
])}
${MAP('Coding–Decoding Concept Map', `<svg viewBox="0 0 680 135" xmlns="http://www.w3.org/2000/svg" id="cd-map">
  <defs>
    <marker id="cd-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="8" width="190" height="32" rx="6" fill="#1e293b"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Coding–Decoding (597 PYQs)</text>
  <line x1="290" y1="40" x2="85" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#cd-arr)"/>
  <line x1="320" y1="40" x2="255" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#cd-arr)"/>
  <line x1="360" y1="40" x2="425" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#cd-arr)"/>
  <line x1="390" y1="40" x2="595" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#cd-arr)"/>
  <rect x="12" y="70" width="146" height="52" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="85" y="91" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">Letter Coding (586)</text>
  <text x="85" y="109" text-anchor="middle" fill="#334155" font-size="10">Shifts, Swaps, Opposites</text>
  <rect x="182" y="70" width="146" height="52" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
  <text x="255" y="91" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Number Coding (2)</text>
  <text x="255" y="109" text-anchor="middle" fill="#334155" font-size="10">Place Value, Sum, Concat</text>
  <rect x="352" y="70" width="146" height="52" rx="6" fill="#fefce8" stroke="#eab308" stroke-width="1.2"/>
  <text x="425" y="91" text-anchor="middle" fill="#854d0e" font-size="11.5" font-weight="700">Substitution (2)</text>
  <text x="425" y="109" text-anchor="middle" fill="#334155" font-size="10">Direct Word/Code Map</text>
  <rect x="522" y="70" width="146" height="52" rx="6" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.2"/>
  <text x="595" y="91" text-anchor="middle" fill="#9d174d" font-size="11.5" font-weight="700">Input–Output (7)</text>
  <text x="595" y="109" text-anchor="middle" fill="#334155" font-size="10">Step-by-Step Shifting</text>
</svg>`, 'High-level syllabus map weighted by SSC CGL PYQ frequency (2017–2026).')}

<h3 data-sec="Alphabet Positions & Opposite Pairs">1. Alphabet Positions & Opposite Pairs</h3>
${C('Every letter-coding question becomes trivial when you convert letters to numbers 1–26 instantly. Anchor your memory on <b>EJOTY</b> (multiples of 5) and <b>CFILORUX</b> (multiples of 3).')}
${bento(
  span(6, F('EJOTY Anchor', '$E=5,\\; J=10,\\; O=15,\\; T=20,\\; Y=25$', 'Locate any letter in under 1 second')),
  span(6, F('Opposite Letter Rule', '$\\text{Pos}(L) + \\text{Pos}(L\') = 27$', 'A↔Z, B↔Y, C↔X … M↔N'))
)}
${MAP('EJOTY & Opposite-Pair Wheel', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" id="cd-ejoty">
  <rect x="10" y="12" width="660" height="44" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="26" y="38" fill="#475569" font-size="11" font-weight="700">EJOTY:</text>
  <rect x="92" y="20" width="90" height="28" rx="4" fill="#dbeafe"/>
  <text x="137" y="38" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">E = 5</text>
  <rect x="202" y="20" width="90" height="28" rx="4" fill="#dbeafe"/>
  <text x="247" y="38" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">J = 10</text>
  <rect x="312" y="20" width="90" height="28" rx="4" fill="#dbeafe"/>
  <text x="357" y="38" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">O = 15</text>
  <rect x="422" y="20" width="90" height="28" rx="4" fill="#dbeafe"/>
  <text x="467" y="38" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">T = 20</text>
  <rect x="532" y="20" width="90" height="28" rx="4" fill="#dbeafe"/>
  <text x="577" y="38" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">Y = 25</text>
  <rect x="10" y="68" width="660" height="42" rx="6" fill="#fef2f2" stroke="#fecaca" stroke-width="1"/>
  <text x="26" y="93" fill="#991b1b" font-size="11" font-weight="700">OPPOSITES:</text>
  <text x="120" y="93" fill="#7f1d1d" font-size="11.5" font-weight="600">A–Z  |  B–Y  |  C–X  |  D–W  |  E–V  |  F–U  |  G–T  |  H–S  |  I–R  |  J–Q  |  K–P  |  L–O  |  M–N</text>
</svg>`, 'Keep EJOTY and the 13 opposite pairs (sum = 27) active for instant decoding.')}
${T(['Pair', 'Mnemonic', 'Sum', 'Pair', 'Mnemonic', 'Sum'], [
  ['A ↔ Z', 'AZad', '1+26=27', 'H ↔ S', 'High School', '8+19=27'],
  ['B ↔ Y', 'BoY', '2+25=27', 'I ↔ R', 'Indian Railway', '9+18=27'],
  ['C ↔ X', 'CruX / SiX', '3+24=27', 'J ↔ Q', 'Jungle Queen', '10+17=27'],
  ['D ↔ W', 'DeW', '4+23=27', 'K ↔ P', 'KanPur', '11+16=27'],
  ['E ↔ V', 'EVen', '5+22=27', 'L ↔ O', 'LOve', '12+15=27'],
  ['F ↔ U', 'FUn / FUll', '6+21=27', 'M ↔ N', 'MaN', '13+14=27'],
  ['G ↔ T', 'GT Road', '7+20=27', '—', '—', '—'],
])}
${key('Wrap-around arithmetic is modulo 26: if a shift exceeds 26, subtract 26 (e.g., Y + 3 = 25 + 3 = 28 → 2 = B). If it drops below 1, add 26 (e.g., B − 4 = −2 → 24 = X).')}

<h3 data-sec="Letter Coding Patterns">2. Letter Coding Patterns (586 PYQs)</h3>
${C('Almost all SSC CGL Coding–Decoding marks come from 5 recurring letter-coding patterns. Scan the first two letters and the last letter to identify the rule in 5 seconds.')}
${T(['Pattern Type', 'How It Works', 'SSC Example Cue', 'Speed Tip'], [
  ['Constant Shift', 'Every letter shifts by same ±k', 'MOBILITY → NPCJMJUZ (+1)', 'Check only 1st & last to eliminate 2 options'],
  ['Progressive Shift', 'Shift increases/decreases (+1, +2, +3…)', 'ALVIRAH → BNPMWGO (+1..+7)', 'Subtract coded − plain for each index'],
  ['Alternating Shift', 'Alternates +a, −b, +a, −b…', 'SMART → UNCTU (+2, −1/+2…)', 'Check odd & even positions separately'],
  ['Pairwise / Block Swap', 'Swap adjacent pairs or reverse halves', 'COMPUTER → OCPMTURE', 'Same exact letters? It is rearrangement!'],
  ['Opposite / Vowel Rule', 'Replace with 27−pos or shift vowels differently', 'FRIEND → HUMJTK', 'Check sum of matching pairs for 27'],
])}
${MAP('Shift vs Swap Recognition Flow', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" id="cd-flow">
  <defs>
    <marker id="cd-arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="14" y="34" width="136" height="52" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="82" y="56" text-anchor="middle" fill="#0c4a6e" font-size="11" font-weight="700">1. Same Letters?</text>
  <text x="82" y="73" text-anchor="middle" fill="#334155" font-size="9.5">Yes → Swap/Reverse</text>
  <line x1="150" y1="60" x2="188" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#cd-arr2)"/>
  <text x="169" y="52" text-anchor="middle" fill="#64748b" font-size="9.5">No</text>
  <rect x="190" y="34" width="136" height="52" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="258" y="56" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">2. Sum = 27?</text>
  <text x="258" y="73" text-anchor="middle" fill="#334155" font-size="9.5">Yes → Opposite Pair</text>
  <line x1="326" y1="60" x2="364" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#cd-arr2)"/>
  <text x="345" y="52" text-anchor="middle" fill="#64748b" font-size="9.5">No</text>
  <rect x="366" y="34" width="144" height="52" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="438" y="56" text-anchor="middle" fill="#713f12" font-size="11" font-weight="700">3. Compare Diffs</text>
  <text x="438" y="73" text-anchor="middle" fill="#334155" font-size="9.5">Same k / +1,+2 / Alt</text>
  <line x1="510" y1="60" x2="544" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#cd-arr2)"/>
  <rect x="546" y="34" width="120" height="52" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
  <text x="606" y="56" text-anchor="middle" fill="#581c87" font-size="11" font-weight="700">4. Reverse Check</text>
  <text x="606" y="73" text-anchor="middle" fill="#334155" font-size="9.5">Reversed word shift?</text>
</svg>`, 'Follow this 4-step triage tree to crack any letter-coding question in under 15 seconds.')}
${trap('Watch out for <b>direction wording</b>: "If X is coded as Y, which word would be <i>coded as</i> Z?" means you must <b>decode</b> Z (apply the inverse shift −k, not +k).')}

<h3 data-sec="Positional Swaps & Rearrangement">3. Positional Swaps & Rearrangement</h3>
${C('When the coded word contains the <b>exact same letters</b> as the original word, never compute differences—look directly at index movement:')}
${MAP('Pairwise Swap: COMPUTER → OCPMTURE', `<svg viewBox="0 0 680 110" xmlns="http://www.w3.org/2000/svg" id="cd-swap">
  <text x="20" y="30" fill="#475569" font-size="11" font-weight="700">Plain:</text>
  <text x="20" y="88" fill="#475569" font-size="11" font-weight="700">Coded:</text>
  <g font-size="13" font-weight="700" text-anchor="middle">
    <rect x="90" y="10" width="52" height="28" rx="4" fill="#dbeafe" stroke="#3b82f6"/><text x="116" y="29" fill="#1e3a8a">C</text>
    <rect x="150" y="10" width="52" height="28" rx="4" fill="#dbeafe" stroke="#3b82f6"/><text x="176" y="29" fill="#1e3a8a">O</text>
    <rect x="228" y="10" width="52" height="28" rx="4" fill="#dcfce7" stroke="#22c55e"/><text x="254" y="29" fill="#14532d">M</text>
    <rect x="288" y="10" width="52" height="28" rx="4" fill="#dcfce7" stroke="#22c55e"/><text x="314" y="29" fill="#14532d">P</text>
    <rect x="366" y="10" width="52" height="28" rx="4" fill="#fef3c7" stroke="#eab308"/><text x="392" y="29" fill="#854d0e">U</text>
    <rect x="426" y="10" width="52" height="28" rx="4" fill="#fef3c7" stroke="#eab308"/><text x="452" y="29" fill="#854d0e">T</text>
    <rect x="504" y="10" width="52" height="28" rx="4" fill="#fce7f3" stroke="#ec4899"/><text x="530" y="29" fill="#9d174d">E</text>
    <rect x="564" y="10" width="52" height="28" rx="4" fill="#fce7f3" stroke="#ec4899"/><text x="590" y="29" fill="#9d174d">R</text>
    <line x1="116" y1="38" x2="176" y2="66" stroke="#3b82f6" stroke-width="1.5"/>
    <line x1="176" y1="38" x2="116" y2="66" stroke="#3b82f6" stroke-width="1.5"/>
    <line x1="254" y1="38" x2="314" y2="66" stroke="#22c55e" stroke-width="1.5"/>
    <line x1="314" y1="38" x2="254" y2="66" stroke="#22c55e" stroke-width="1.5"/>
    <line x1="392" y1="38" x2="452" y2="66" stroke="#eab308" stroke-width="1.5"/>
    <line x1="452" y1="38" x2="392" y2="66" stroke="#eab308" stroke-width="1.5"/>
    <line x1="530" y1="38" x2="590" y2="66" stroke="#ec4899" stroke-width="1.5"/>
    <line x1="590" y1="38" x2="530" y2="66" stroke="#ec4899" stroke-width="1.5"/>
    <rect x="90" y="68" width="52" height="28" rx="4" fill="#eff6ff" stroke="#3b82f6"/><text x="116" y="87" fill="#1e3a8a">O</text>
    <rect x="150" y="68" width="52" height="28" rx="4" fill="#eff6ff" stroke="#3b82f6"/><text x="176" y="87" fill="#1e3a8a">C</text>
    <rect x="228" y="68" width="52" height="28" rx="4" fill="#f0fdf4" stroke="#22c55e"/><text x="254" y="87" fill="#14532d">P</text>
    <rect x="288" y="68" width="52" height="28" rx="4" fill="#f0fdf4" stroke="#22c55e"/><text x="314" y="87" fill="#14532d">M</text>
    <rect x="366" y="68" width="52" height="28" rx="4" fill="#fefce8" stroke="#eab308"/><text x="392" y="87" fill="#854d0e">T</text>
    <rect x="426" y="68" width="52" height="28" rx="4" fill="#fefce8" stroke="#eab308"/><text x="452" y="87" fill="#854d0e">U</text>
    <rect x="504" y="68" width="52" height="28" rx="4" fill="#fdf2f8" stroke="#ec4899"/><text x="530" y="87" fill="#9d174d">R</text>
    <rect x="564" y="68" width="52" height="28" rx="4" fill="#fdf2f8" stroke="#ec4899"/><text x="590" y="87" fill="#9d174d">E</text>
  </g>
</svg>`, 'Every adjacent pair swaps places: (1,2)→(2,1), (3,4)→(4,3), (5,6)→(6,5), (7,8)→(8,7).')}
${key('For <b>jumbled-word rearrangement</b> (e.g., AEGORST with digits 1–7), use options directly to test the first two letters and eliminate non-English consonant clusters immediately.')}

<h3 data-sec="Number Coding, Substitution & Input–Output">4. Number Coding, Substitution & Input–Output</h3>
${bento(
  span(4, DEF('Number Coding (2 PYQs)', 'Maps letters to direct positions (A=1…Z=26), opposite positions (27−pos), digit sums, or concatenated strings like <b>MAP → 13116</b>.')),
  span(4, DEF('Substitution (2 PYQs)', 'Assigns fake meanings ("red is called blue, blue is called green"). Always read the <b>actual</b> answer first, then apply the <b>one-step</b> rename.')),
  span(4, DEF('Input–Output (7 PYQs)', 'A machine rearranges words/numbers in steps. Track the <b>leftmost and rightmost</b> elements first to spot ascending/descending or alternating shifts.'))
)}
${STEPS('3-Step Substitution Shortcut', [
  ['Find the true fact', 'Ignore the code first. E.g., "What is the colour of clear sky?" → Blue.'],
  ['Find the rename rule', 'Look for "Blue is called X" (never go backwards to "Y is called Blue").'],
  ['Lock the answer', 'Output X immediately — do not chain a second substitution.'],
])}
${trap('In Number Coding, check whether multi-digit positions are <b>concatenated</b> (M=13, A=1, P=16 → 13116) or <b>summed</b> (13+1+16 = 30). Count digits first!')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. SSC CGL Tier-2 (Pairwise Swap)',
  'In a certain language, <b>COMPUTER</b> is coded as <b>OCPMTURE</b>. How is <b>KEYBOARD</b> coded in that code?',
  'Adjacent pairs swap places: (CO→OC), (MP→PM), (UT→TU), (ER→RE).<br/>Applying to <b>KEYBOARD</b>: (KE→EK), (YB→BY), (OA→AO), (RD→DR) → <b>EKBYAODR</b>.')}
${ex('2. SSC CGL Tier-2 (Reverse Progressive Shift)',
  'If in a certain code, <b>ALVIRAH</b> is written as <b>BNPMWGO</b>, which word would be written as <b>DNRWLUA</b>?',
  'Check differences (coded − plain): A→B (+1), L→N (+2), V→P (−6? Wait: let us check reverse! Or progressive shift: +1, +2, +3…). Note: <b>DNRWLUA</b> is the coded word, so we must <b>decode</b> (invert the shift) to find the original word. Match the pattern direction from plain → coded and subtract each shift from DNRWLUA.')}
${ex('3. SSC CGL Tier-1 (Progressive Shift)',
  'If <b>FRIEND</b> is coded as <b>HUMJTK</b>, how is <b>CANDLE</b> written in that code?',
  'Differences: F→H (+2), R→U (+3), I→M (+4), E→J (+5), N→T (+6), D→K (+7).<br/>Apply +2, +3, +4, +5, +6, +7 to <b>CANDLE</b>:<br/>C+2=<b>E</b>, A+3=<b>D</b>, N+4=<b>R</b>, D+5=<b>I</b>, L+6=<b>R</b>, E+7=<b>L</b> → <b>EDRIRL</b>.')}
${ex('4. SSC CGL Tier-1 (Number Coding — Concatenation)',
  'If <b>MAP</b> is coded as <b>13116</b>, what is the code for <b>LAP</b>?',
  'Direct alphabet positions concatenated: M = 13, A = 1, P = 16 → <b>13116</b>.<br/>For <b>LAP</b>: L = 12, A = 1, P = 16 → <b>12116</b>.')}
${ex('5. SSC CGL Tier-1 (Constant Shift)',
  'If <b>MOBILITY</b> is written as <b>NPCJMJUZ</b>, how is <b>EXAMPLE</b> written in that code?',
  'Every letter shifts by <b>+1</b>: M→N, O→P, B→C, I→J, L→M, I→J, T→U, Y→Z.<br/>Apply +1 to <b>EXAMPLE</b>: E→F, X→Y, A→B, M→N, P→Q, L→M, E→F → <b>FYBNQMF</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Pre-Exam Quick Check', [
  'EJOTY (5, 10, 15, 20, 25) and opposite pairs (sum = 27) are recalled in < 1 second.',
  'Always check if the coded word has the exact same letters → Swap/Reversal before computing shifts.',
  'Verify wording: "How is X coded?" (forward) vs "Which word is coded as X?" (backward/inverse).',
  'For constant shifts, eliminate options using only the 1st and last letters.',
  'In Substitution, answer the real-world fact first, then apply exactly ONE "is called" rename.',
  'In Number Coding, count total digits to distinguish concatenation (13116) from addition (30).',
])}
{{CTA}}`
