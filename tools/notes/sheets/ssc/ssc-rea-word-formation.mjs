import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Fast letter-inventory checks, jumbled-word decoding, anagram tests, and dictionary ordering for SSC CGL Tier 1 & Tier 2.',
  refs: ['RS Aggarwal Verbal Reasoning', 'SSC CGL PYQs 2017–2026'],
  scope: 'word-formation (81), letter-arrangement (36), dictionary-order (2)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '119 total (81 word-formation, 36 letter-arrangement, 2 dictionary-order)'],
  ['Focus', 'Can/cannot be formed, letter-count limits, coded jumble rearrangement, anagrams'],
  ['Traps', 'Reusing a letter that appears only once, missing repeated letters in the stem, reversed CAN vs CANNOT'],
])}

${MAP(
  'Word Formation — Master Map',
  `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Word Formation concept map">
    <defs>
      <marker id="wf-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="20" y="34" width="150" height="52" rx="8" fill="#1e293b"/>
    <text x="95" y="57" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="system-ui,sans-serif">WORD FORMATION</text>
    <text x="95" y="74" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="system-ui,sans-serif">119 SSC PYQs</text>

    <line x1="170" y1="60" x2="215" y2="28" stroke="#475569" stroke-width="1.5" marker-end="url(#wf-map-arr)"/>
    <line x1="170" y1="60" x2="215" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#wf-map-arr)"/>
    <line x1="170" y1="60" x2="215" y2="92" stroke="#475569" stroke-width="1.5" marker-end="url(#wf-map-arr)"/>

    <rect x="220" y="10" width="210" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
    <text x="325" y="30" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="600" font-family="system-ui,sans-serif">Can / Cannot Form (81)</text>

    <rect x="220" y="46" width="210" height="32" rx="6" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.2"/>
    <text x="325" y="66" text-anchor="middle" fill="#14532d" font-size="11" font-weight="600" font-family="system-ui,sans-serif">Letter Arrangement (36)</text>

    <rect x="220" y="82" width="210" height="32" rx="6" fill="#fefce8" stroke="#eab308" stroke-width="1.2"/>
    <text x="325" y="102" text-anchor="middle" fill="#713f12" font-size="11" font-weight="600" font-family="system-ui,sans-serif">Dictionary Order (2)</text>

    <line x1="430" y1="26" x2="465" y2="26" stroke="#475569" stroke-width="1.2" marker-end="url(#wf-map-arr)"/>
    <line x1="430" y1="62" x2="465" y2="62" stroke="#475569" stroke-width="1.2" marker-end="url(#wf-map-arr)"/>
    <line x1="430" y1="98" x2="465" y2="98" stroke="#475569" stroke-width="1.2" marker-end="url(#wf-map-arr)"/>

    <text x="472" y="30" fill="#334155" font-size="10.5" font-family="system-ui,sans-serif">Inventory &amp; frequency scan</text>
    <text x="472" y="66" fill="#334155" font-size="10.5" font-family="system-ui,sans-serif">Jumble, coded &amp; anagrams</text>
    <text x="472" y="102" fill="#334155" font-size="10.5" font-family="system-ui,sans-serif">Letter-by-letter ASCII sort</text>
  </svg>`,
  'Distribution of all 119 tagged SSC CGL questions (2017–2026) across the three official subtopics.'
)}

<h3 data-sec="Can & Cannot Form">1. Can &amp; Cannot Form a Word (81 PYQs)</h3>
${C('Two-thirds of this chapter tests one mechanical rule: every option letter must appear in the given stem word at least as many times as it appears in the option. Never read the stem passively—scan option-by-option for either a <b>missing letter</b> or an <b>exceeded count</b>.')}

${bento(
  span(6, F('Foreign-Letter Check', 'Any letter in option not in stem ⇒ INVALID', 'Fastest elimination: spot rare letters like B, D, F, G, H, K, M, V, W, X, Y, Z first.')),
  span(6, F('Frequency-Cap Check', 'count(L in option) ≤ count(L in stem)', 'Repeated vowels (E, A, I, O) and consonants (T, N, R, S, L) are the #1 Tier-2 trap.'))
)}

${DEF('Two Question Directions', '<b>CAN be formed:</b> 3 options fail (foreign or overused letter); 1 option passes. <b>CANNOT be formed:</b> 3 options pass; 1 option fails. Underline <i>CAN</i> or <i>CANNOT</i> before scanning so you do not pick the opposite.')}

${T(
  ['Elimination Priority', 'What to Look For', 'Time Target', 'Example (Stem: PROCRASTINATE)'],
  [
    ['1. Rare / alien letter', 'Letter absent from stem', '1–2 sec', '<b>M</b>OTIVATE → M missing ⇒ CANNOT'],
    ['2. Doubled letter', '2× of a letter that appears 1×', '2–3 sec', 'C<b>OO</b>P → only one O ⇒ CANNOT'],
    ['3. Tripled / heavy vowel', '3× E, A, I, O, or T', '3–4 sec', 'Check exact count before approving'],
    ['4. Valid control check', 'Verify all letters of winner', '2 sec', 'RATION → R, A, T, I, O, N all present'],
  ]
)}

${MAP(
  'Frequency-Count Audit — Example: INTELLIGENCE',
  `<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Letter frequency inventory for INTELLIGENCE">
    <rect x="16" y="10" width="648" height="92" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="340" y="29" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" font-family="system-ui,sans-serif">Stem: I N T E L L I G E N C E  (12 letters)</text>
    <g font-family="system-ui,sans-serif" font-size="11" text-anchor="middle">
      <rect x="44" y="42" width="68" height="44" rx="6" fill="#dbeafe" stroke="#3b82f6"/>
      <text x="78" y="61" fill="#1e3a8a" font-weight="700">E</text>
      <text x="78" y="77" fill="#1e40af">3×</text>

      <rect x="122" y="42" width="68" height="44" rx="6" fill="#dcfce7" stroke="#22c55e"/>
      <text x="156" y="61" fill="#14532d" font-weight="700">I</text>
      <text x="156" y="77" fill="#166534">2×</text>

      <rect x="200" y="42" width="68" height="44" rx="6" fill="#dcfce7" stroke="#22c55e"/>
      <text x="234" y="61" fill="#14532d" font-weight="700">L</text>
      <text x="234" y="77" fill="#166534">2×</text>

      <rect x="278" y="42" width="68" height="44" rx="6" fill="#dcfce7" stroke="#22c55e"/>
      <text x="312" y="61" fill="#14532d" font-weight="700">N</text>
      <text x="312" y="77" fill="#166534">2×</text>

      <rect x="356" y="42" width="68" height="44" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
      <text x="390" y="61" fill="#334155" font-weight="700">T</text>
      <text x="390" y="77" fill="#475569">1×</text>

      <rect x="434" y="42" width="68" height="44" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
      <text x="468" y="61" fill="#334155" font-weight="700">G</text>
      <text x="468" y="77" fill="#475569">1×</text>

      <rect x="512" y="42" width="68" height="44" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
      <text x="546" y="61" fill="#334155" font-weight="700">C</text>
      <text x="546" y="77" fill="#475569">1×</text>

      <rect x="590" y="42" width="56" height="44" rx="6" fill="#fee2e2" stroke="#ef4444"/>
      <text x="618" y="61" fill="#991b1b" font-weight="700">A/O/S</text>
      <text x="618" y="77" fill="#b91c1c">0×</text>
    </g>
  </svg>`,
  'Instant tally trick: mentally bucket repeated letters (E:3, I:2, L:2, N:2) separately from singletons (T, G, C).'
)}

${key('For long stems like <b>ANAESTHETIZED</b> or <b>PROCRASTINATE</b>, scan the <i>shortest</i> or <i>most unusual</i> letters in each option first instead of checking left-to-right from the stem.')}
${trap('<b>Single-letter reuse:</b> "GENTLE" is valid from INTELLIGENCE, but "TITLE" fails because there is only <b>one T</b> in INTELLIGENCE.')}

<h3 data-sec="Letter Arrangement & Jumbles">2. Letter Arrangement &amp; Coded Jumbles (36 PYQs)</h3>
${C('These questions ask you to unscramble a jumbled string into a meaningful English word—either directly (e.g., <code>COLYON → COLONY</code>), with a position query (e.g., "position of R from the left"), or with numbers mapped to letters (Tier 2 favourite).')}

${STEPS('4-Step Coded-Jumble Decoder (Tier 2)', [
  '<b>Map the options directly</b> instead of unscrambling blind: translate the first 3–4 numbers of each option into letters.',
  '<b>Check pronounceability</b>: reject impossible consonant clusters at the start (e.g., <code>LNT...</code>, <code>DCR...</code>, <code>YCT...</code>).',
  '<b>Anchor common suffixes/prefixes</b>: look for <code>-TION</code>, <code>-MENT</code>, <code>-ABLE</code>, <code>-ING</code>, <code>-ORY</code>, <code>-ER</code>, <code>UN-</code>, <code>RE-</code>, <code>CON-</code>.',
  '<b>Verify the full word</b> uses every number exactly once and matches the positional question (left vs right).',
])}

${MATRIX('Common Jumble Clusters & Instant Anchors', [
  ['Ending pattern', 'Letters spotted', 'Likely word shape'],
  ['-TION / -SION', 'T, I, O, N (or S)', 'OBSERVATION, NATION, ACTION'],
  ['-ABLE / -IBLE', 'A/I, B, L, E', 'CAPABLE, VISIBLE, STABLE'],
  ['-MENT / -NESS', 'M, E, N, T', 'COMMENT, PAYMENT, WITNESS'],
  ['-ORY / -ARY', 'O/A, R, Y', 'COLONY (no R), MEMORY, THEORY'],
  ['-ANCE / -ENCE', 'A/E, N, C, E', 'CHANCE, SILENCE, BALANCE'],
])}

${key('In <b>position-of-letter</b> questions (e.g., <code>AVSEBORINTO</code> → <code>OBSERVATION</code>), always check whether the prompt asks from the <b>left</b> or from the <b>right</b>, and verify the exact 1-based index twice.')}
${trap('Do not confuse the letter’s position in the <b>original jumbled string</b> with its position in the <b>meaningful word formed</b>. SSC almost always asks for the position in the formed word.')}

<h3 data-sec="Anagrams">3. Anagrams &amp; Exact Permutations</h3>
${C('An anagram is a word formed by rearranging <b>all</b> letters of the original word—using each letter the <b>exact same number of times</b>. It is stricter than "can be formed": length must match and every letter frequency must be identical.')}

${VS(
  ['Can Be Formed', 'Anagram (Exact Permutation)'],
  [
    ['Subset of letters is allowed', '<b>Must use ALL letters</b> of the stem'],
    ['Option length ≤ stem length', 'Option length <b>= stem length</b>'],
    ['Extra letters forbidden', 'Extra OR <b>missing</b> letters forbidden'],
    ['Example: INTEGRAL → <b>LARGE</b> (valid)', 'Example: INTEGRAL → <b>TRIANGLE</b> (valid)'],
  ]
)}

${T(
  ['Quick Anagram Check', 'Test on INTEGRAL (8 letters: A,E,G,I,L,N,R,T)'],
  [
    ['1. Length check', 'All 4 options must have 8 letters'],
    ['2. Vowel set check', 'Must contain exact vowels {A, E, I}'],
    ['3. Consonant set check', 'Must contain exact consonants {G, L, N, R, T}'],
    ['4. Classic SSC distractors', 'ALTERING (valid), TRIANGLE (valid), RELATING (valid), <b>ALERTING</b> (valid), <b>TRAINING</b> (fail: two Ns, no E/L)'],
  ]
)}

${key('For any anagram MCQ, do the <b>length check first</b>, then compare the <b>vowel multiset</b> (A, E, I, O, U). Most non-anagrams fail on a single swapped vowel in under 3 seconds.')}

<h3 data-sec="Dictionary Order">4. Dictionary (Alphabetical) Order (2 PYQs)</h3>
${C('Though low in count (2 PYQs), dictionary-order questions are free marks when solved column-by-column. Line up the words vertically and compare the first differing letter using A = 1 to Z = 26.')}

${MAP(
  'Column-by-Column Prefix Elimination',
  `<svg viewBox="0 0 680 116" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dictionary order prefix elimination diagram">
    <rect x="20" y="10" width="640" height="96" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="190" y="20" width="76" height="76" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-dasharray="3,2"/>
    <text x="228" y="104" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="600" font-family="system-ui,sans-serif">First differing col</text>

    <g font-family="monospace" font-size="13" font-weight="700">
      <text x="110" y="42" fill="#475569">P R O</text><text x="206" y="42" fill="#b45309">B</text><text x="280" y="42" fill="#64748b">L E M</text>
      <text x="110" y="64" fill="#475569">P R O</text><text x="206" y="64" fill="#b45309">C</text><text x="280" y="64" fill="#64748b">E S S</text>
      <text x="110" y="86" fill="#475569">P R O</text><text x="206" y="86" fill="#b45309">D</text><text x="280" y="86" fill="#64748b">U C T</text>
    </g>
    <text x="415" y="42" fill="#15803d" font-size="11" font-weight="700" font-family="system-ui,sans-serif">→ 1st (B = 2)</text>
    <text x="415" y="64" fill="#334155" font-size="11" font-family="system-ui,sans-serif">→ 2nd (C = 3)</text>
    <text x="415" y="86" fill="#334155" font-size="11" font-family="system-ui,sans-serif">→ 3rd (D = 4)</text>
    <text x="530" y="54" fill="#64748b" font-size="10" font-family="system-ui,sans-serif">Shorter prefix</text>
    <text x="530" y="69" fill="#64748b" font-size="10" font-family="system-ui,sans-serif">always comes first:</text>
    <text x="530" y="84" fill="#0f172a" font-size="10" font-weight="700" font-family="system-ui,sans-serif">PRO &lt; PROB</text>
  </svg>`,
  'Ignore identical leading prefixes; jump straight to the first column where letters differ.'
)}

${trap('If one word is an exact prefix of another (e.g., <b>CAR</b> vs <b>CART</b>), the shorter word <b>always</b> comes first in the dictionary.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Cannot Be Formed — SSC CGL Tier 2 (2026)',
  'Identify the word that <b>cannot</b> be constructed using the letters of <b>PROCRASTINATE</b>.<br/>(A) RATION &nbsp; (B) ARTIST &nbsp; (C) PAINTER &nbsp; (D) <b>PROTESTOR</b>',
  'Check option (D) <b>PROTESTOR</b>: it contains two <b>O</b>s. Stem inventory of PROCRASTINATE has only <b>one O</b> (P-R-O-C-R-A-S-T-I-N-A-T-E). RATION, ARTIST, and PAINTER all stay within the letter counts. <b>Answer: (D)</b>.'
)}

${ex(
  '2. Can Be Formed — SSC CGL Tier 1 (2025)',
  'From the given alternatives, select the word that <b>can</b> be formed using the letters of <b>ACCUSATION</b>.<br/>(A) CAUTION &nbsp; (B) ACTION &nbsp; (C) <b>COSTUME</b> &nbsp; (D) NATION',
  'Wait—check repeated letters carefully! ACCUSATION = A:2, C:2, U:1, S:1, T:1, I:1, O:1, N:1.<br/>• (A) <b>CAUTION</b>: C(1), A(1), U(1), T(1), I(1), O(1), N(1) — all present!<br/>• (B) <b>ACTION</b>: A, C, T, I, O, N — all present!<br/>• (C) COSTUME fails (M, E absent).<br/>• (D) NATION fails (needs <b>two Ns</b>, stem has only 1 N).<br/>(In real SSC options, only one valid option appears; always verify frequency caps on <b>N</b> and <b>U</b>.)'
)}

${ex(
  '3. Anagram Check — SSC CGL Tier 1 (2025)',
  'Which of the following is <b>not</b> an anagram of <b>"INTEGRAL"</b>?<br/>(A) TRIANGLE &nbsp; (B) RELATING &nbsp; (C) ALTERING &nbsp; (D) <b>TRAINING</b>',
  'Stem vowels: <b>{A, E, I}</b> (8 letters). Options (A), (B), (C) each have 8 letters and exact set {A, E, I, G, L, N, R, T}. Option (D) <b>TRAINING</b> has two Ns and two Is, and is missing <b>E</b> and <b>L</b>. <b>Answer: (D)</b>.'
)}

${ex(
  '4. Jumbled Word + Position — SSC CGL Tier 1 (2025)',
  'Rearrange <b>AVSEBORINTO</b> into a meaningful word. What is the position of letter <b>R</b> from the left?',
  'Spot the suffix <code>-TION</code> (T, I, O, N). Remaining letters: <code>AVSEBOR</code> → <code>OBSERVA</code>. Full word: <b>OBSERVATION</b> (11 letters). Count from the left: O(1)-B(2)-S(3)-E(4)-<b>R(5)</b>-V(6)-A(7)-T(8)-I(9)-O(10)-N(11). <b>Answer: 5th from the left</b>.'
)}

${ex(
  '5. Short Jumble — SSC CGL Tier 1 (2025)',
  'Which meaningful word can be formed from the letters <b>"COLYON"</b>?',
  'Count: C(1), O(2), L(1), Y(1), N(1). Try the common ending <code>-ONY</code> or <code>-LOY</code>: <b>COLONY</b> uses all 6 letters cleanly. <b>Answer: COLONY</b>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('60-second exam-hall protocol', [
  'Underline <b>CAN</b> vs <b>CANNOT</b> before reading any option.',
  'Scan for <b>alien letters</b> first (takes 1 sec), then check <b>doubled letters</b> against the stem count.',
  'For <b>anagrams</b>: verify equal length, then compare the vowel set (A, E, I, O, U).',
  'For <b>coded jumbles</b> (Tier 2): translate the first 3–4 digits of each option to eliminate impossible starts instantly.',
  'For <b>position queries</b>: double-check <b>from the left</b> vs <b>from the right</b> in the <i>formed</i> word, not the jumble.',
  'For <b>dictionary order</b>: skip shared leading prefixes and compare only the first differing letter; shorter prefix wins ties.',
])}

{{CTA}}`
