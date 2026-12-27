import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Odd-one-out mastery across letter clusters, whole-number rules, and GK word groups — 500 SSC CGL PYQs distilled into fast elimination heuristics.',
  refs: ['R.S. Aggarwal Verbal Reasoning', 'SSC CGL PYQs 2017–2026 (500 tagged)'],
  scope: 'Letter classification (163), number classification (166), word classification (171)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '500 total — Word (171), Number (166), Letter (163)'],
  ['Focus', 'Find the 3 that share a strict rule; eliminate the 1 outlier'],
  ['Traps', 'Whole-number-only note in CGL; non-capital cities; vowel traps'],
])}

${MAP('Classification Concept Map', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Classification concept map">
  <defs>
    <marker id="clf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="system-ui, sans-serif">CLASSIFICATION (500 PYQs)</text>
  <line x1="280" y1="46" x2="115" y2="78" stroke="#475569" stroke-width="1.6" marker-end="url(#clf-arr)"/>
  <line x1="340" y1="46" x2="340" y2="78" stroke="#475569" stroke-width="1.6" marker-end="url(#clf-arr)"/>
  <line x1="400" y1="46" x2="565" y2="78" stroke="#475569" stroke-width="1.6" marker-end="url(#clf-arr)"/>
  <rect x="20" y="80" width="190" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="115" y="100" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Letter Clusters (163)</text>
  <text x="115" y="116" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Gaps · Opposite pairs · Vowels</text>
  <text x="115" y="130" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">EJOTY positions · Mirror symmetry</text>
  <rect x="245" y="80" width="190" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="100" text-anchor="middle" fill="#166534" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Numbers (166)</text>
  <text x="340" y="116" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Primes · Squares/Cubes ± k</text>
  <text x="340" y="130" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Divisibility · Whole-number ops</text>
  <rect x="470" y="80" width="190" height="58" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="565" y="100" text-anchor="middle" fill="#854d0e" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Words / GK (171)</text>
  <text x="565" y="116" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Capitals · Rivers · Peaks</text>
  <text x="565" y="130" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">Landmarks · Science · Vocabulary</text>
</svg>`, 'All three SSC Classification tracks test one skill: identify the invariant shared by 3 (or n − 1) options.')}

<h3 data-sec="Letter Classification">1. Letter Classification (163 PYQs)</h3>
${C('Convert letters to positions (1–26) immediately. Over 80% of SSC CGL letter-cluster odd-one-out questions break in under 15 seconds once you check positional gaps, opposite pairs, or vowel counts.')}
${bento(
  span(6, F('Forward & Reverse Rank', '$\\text{Forward} + \\text{Reverse} = 27$', 'e.g., A=1 ↔ Z=26, G=7 ↔ T=20')),
  span(6, F('Circular Wrap-around', '$\\text{Next}(26) = 1,\\quad \\text{Prev}(1) = 26$', 'Z + 2 = B; B − 3 = Y'))
)}
${T(['Pattern Type', 'What to Check', 'Fast Example (Odd in bold)'], [
  ['Constant Gap', 'Differences between consecutive ranks', 'ACE (+2,+2), BDF (+2,+2), <b>CEH (+2,+3)</b>'],
  ['Opposite Pairs', 'Sum of pair ranks equals 27', 'AZ, BY, CX, <b>DW→23+4=27 ok, GT ok, KP ok, MN ok, JQ ok, IR ok, EV ok, FU ok, HS ok, LO ok</b>'],
  ['Vowel / Consonant', 'Presence or count of A, E, I, O, U', 'AEIO (4 vowels), <b>BFGK (0 vowels)</b>'],
  ['Positional Sum', 'Sum of all letter ranks (odd/even/prime/mult.)', 'ACE (9), BDG (11), <b>CEI (17)</b> vs composite'],
  ['Mirror / Water Symmetry', 'Letters symmetric vertically: A,H,I,M,O,T,U,V,W,X,Y', 'A, M, T, <b>F</b>'],
])}
<svg viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EJOTY and opposite pair anchors" style="width:100%;max-width:680px;display:block;margin:10px auto;">
  <rect x="8" y="8" width="664" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="27" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">EJOTY Anchors (Multiples of 5) &amp; Sum-to-27 Opposite Pairs</text>
  <rect x="24" y="38" width="52" height="36" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="50" y="54" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700" font-family="system-ui, sans-serif">E = 5</text>
  <text x="50" y="68" text-anchor="middle" fill="#475569" font-size="9.5" font-family="system-ui, sans-serif">opp V(22)</text>
  <rect x="92" y="38" width="52" height="36" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="118" y="54" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700" font-family="system-ui, sans-serif">J = 10</text>
  <text x="118" y="68" text-anchor="middle" fill="#475569" font-size="9.5" font-family="system-ui, sans-serif">opp Q(17)</text>
  <rect x="160" y="38" width="52" height="36" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="186" y="54" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700" font-family="system-ui, sans-serif">O = 15</text>
  <text x="186" y="68" text-anchor="middle" fill="#475569" font-size="9.5" font-family="system-ui, sans-serif">opp L(12)</text>
  <rect x="228" y="38" width="52" height="36" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="254" y="54" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700" font-family="system-ui, sans-serif">T = 20</text>
  <text x="254" y="68" text-anchor="middle" fill="#475569" font-size="9.5" font-family="system-ui, sans-serif">opp G(7)</text>
  <rect x="296" y="38" width="52" height="36" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="322" y="54" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Y = 25</text>
  <text x="322" y="68" text-anchor="middle" fill="#475569" font-size="9.5" font-family="system-ui, sans-serif">opp B(2)</text>
  <line x1="366" y1="36" x2="366" y2="76" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="518" y="51" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600" font-family="system-ui, sans-serif">Mnemonics: AZ (A-Z) · BY · CX · DW</text>
  <text x="518" y="68" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="600" font-family="system-ui, sans-serif">EV · FU · GT · HS · IR · JQ · KP · LO · MN</text>
</svg>
${key('Check <b>gap pattern first</b>, then <b>opposite pairs</b>, then <b>vowels/consonants</b>. Only compute letter-rank sums if all three fail.')}

<h3 data-sec="Number Classification">2. Number Classification (166 PYQs)</h3>
${C('Modern SSC CGL questions include the explicit note: <i>operations must be performed on whole numbers, without breaking them into constituent digits</i>. Always scan for whole-number invariants before digit sums.')}
${bento(
  span(6, F('Square / Cube Near-Miss', '$n^2 \\pm k,\\quad n^3 \\pm k$', 'Memorize squares to 30, cubes to 15')),
  span(6, F('Pair / Triad Linear Rule', '$b = a \\cdot m \\pm c$', 'Check first-to-second ratio & offset'))
)}
<svg viewBox="0 0 680 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number classification decision flow" style="width:100%;max-width:680px;display:block;margin:10px auto;">
  <defs>
    <marker id="clf-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="10" y="34" width="112" height="52" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="66" y="55" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui, sans-serif">1. Prime /</text>
  <text x="66" y="70" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Composite</text>
  <line x1="122" y1="60" x2="144" y2="60" stroke="#16a34a" stroke-width="1.6" marker-end="url(#clf-n)"/>
  <rect x="148" y="34" width="118" height="52" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="207" y="55" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui, sans-serif">2. Square /</text>
  <text x="207" y="70" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Cube ± k</text>
  <line x1="266" y1="60" x2="288" y2="60" stroke="#16a34a" stroke-width="1.6" marker-end="url(#clf-n)"/>
  <rect x="292" y="34" width="118" height="52" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="351" y="55" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui, sans-serif">3. Divisibility</text>
  <text x="351" y="70" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui, sans-serif">by 3, 5, 7, 9, 11</text>
  <line x1="410" y1="60" x2="432" y2="60" stroke="#16a34a" stroke-width="1.6" marker-end="url(#clf-n)"/>
  <rect x="436" y="34" width="112" height="52" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="492" y="55" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui, sans-serif">4. Whole-No.</text>
  <text x="492" y="70" text-anchor="middle" fill="#166534" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Ratio / Diff</text>
  <line x1="548" y1="60" x2="570" y2="60" stroke="#16a34a" stroke-width="1.6" marker-end="url(#clf-n)"/>
  <rect x="574" y="34" width="96" height="52" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="622" y="55" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="system-ui, sans-serif">5. Parity /</text>
  <text x="622" y="70" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Mod (last)</text>
  <text x="340" y="108" text-anchor="middle" fill="#475569" font-size="10.5" font-family="system-ui, sans-serif">SSC Priority Order: stronger structural rules (1–3) always override weak rules like odd/even (5).</text>
</svg>
${T(['Divisor', 'Instant Test', 'Example'], [
  ['3 / 9', 'Digit sum divisible by 3 / 9', '45 → 4+5=9 (div by 9)'],
  ['5', 'Last digit is 0 or 5', 'Both 5 & 9 ⇒ divisible by 45'],
  ['7', 'Double last digit & subtract from rest', '343 → 34 − 6 = 28 (div by 7)'],
  ['11', '|Sum(odd places) − Sum(even places)| = 0 or 11k', '1331 → (1+3) − (3+1) = 0'],
  ['13', '4 × last digit + rest divisible by 13', '169 → 16 + 36 = 52 (div by 13)'],
])}
${trap('If the prompt states <i>“without breaking down into constituent digits”</i>, do NOT use digit-sum or digit-product rules to pick your answer — stick to whole-number arithmetic (powers, factors, multiples, differences).')}

<h3 data-sec="Word Classification">3. Word Classification (171 PYQs)</h3>
${C('Word classification is the highest-frequency subtopic (171 PYQs). SSC CGL leans heavily on Indian geography, world capitals, iconic landmarks, science categories, and vocabulary groups.')}
${MATRIX('High-Yield SSC Word Categories', [
  ['Indian Cities & States', 'State capitals vs non-capitals (e.g., Patna, Jaipur, Raipur, Chennai vs Surat). Same-state grouping (UP cities vs Jaipur).'],
  ['Rivers & Peaks', 'Indian rivers vs foreign rivers (Ganga, Yamuna, Brahmaputra, Godavari vs Amazon). Himalayan peaks vs Nilgiri peak (Doddabetta).'],
  ['World Capitals & Landmarks', 'European capitals vs non-capital/African city (Paris, Rome, Berlin, Madrid, Vienna, Brussels, Amsterdam vs Alexandria). Statues vs clock tower (Big Ben).'],
  ['Science & Everyday Sets', 'Metals vs non-metals, mammals vs reptiles, organs vs glands, instruments vs tools, synonyms vs antonyms.'],
])}
${key('When two options look unfamiliar, classify by <b>broadest concrete property</b> first: Continent → Country → Capital → River/Mountain/Landmark → Type of object.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Indian Cities (SSC CGL 2025)', 'Find the odd one out: Lucknow, Kanpur, Varanasi, Jaipur, Agra.', '<b>Jaipur</b> — Lucknow, Kanpur, Varanasi, and Agra are all cities in <b>Uttar Pradesh</b>; Jaipur is the capital of <b>Rajasthan</b>.')}
${ex('2. Capitals vs Non-Capital (SSC CGL 2025)', 'Find the odd one out: Patna, Jaipur, Surat, Raipur, Chennai.', '<b>Surat</b> — Patna (Bihar), Jaipur (Rajasthan), Raipur (Chhattisgarh), and Chennai (Tamil Nadu) are <b>state capitals</b>; Surat is not.')}
${ex('3. World Capitals (SSC CGL 2025)', 'Find the odd one out: Paris, Rome, Berlin, Madrid, Vienna, Brussels, Alexandria, Amsterdam.', '<b>Alexandria</b> — All others are <b>European capital cities</b>; Alexandria is a port city in Egypt (and not its capital).')}
${ex('4. Divisibility Rule (SSC CGL 2025)', 'A number is divisible by both 5 and 9. Which property must it satisfy?', 'Since $\\gcd(5, 9) = 1$, it must be divisible by $5 \\times 9 = 45$ — i.e., end in <b>0 or 5</b> AND have a <b>digit sum divisible by 9</b> (e.g., 45, 90, 135, 180).')}
${ex('5. Rivers & Peaks (SSC CGL 2025)', 'Find the odd one out in each set: (a) Ganga, Brahmaputra, Amazon, Yamuna, Godavari. (b) K2, Kangchenjunga, Nanda Devi, Doddabetta, Nanga Parbat.', '(a) <b>Amazon</b> — only non-Indian / South American river.<br>(b) <b>Doddabetta</b> — located in the Nilgiris (Western Ghats, Tamil Nadu); all others are <b>Himalayan / Karakoram</b> peaks.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('30-second exam protocol', [
  'Read the prompt carefully for the <b>whole-number-only</b> restriction before testing digit sums.',
  'For <b>letters</b>: check gaps → opposite pairs (sum = 27) → vowel count → rank sum.',
  'For <b>numbers</b>: check prime/composite → squares/cubes ± k → divisibility (3, 5, 7, 9, 11) → pair/triad ratio.',
  'For <b>words</b>: verify capital vs non-capital, Indian vs foreign, Himalayan vs Peninsular, and same-state vs outlier.',
  'Confirm your chosen rule explains <b>all 3 (or n − 1) remaining options</b> without exception.',
])}
{{CTA}}`
