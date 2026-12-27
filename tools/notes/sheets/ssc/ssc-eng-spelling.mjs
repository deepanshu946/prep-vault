import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC spelling rules: double-consonant traps, silent letters, ie/ei order, suffixes, and Greek/Latin roots to spot errors in under 10 seconds.',
  refs: ['Standard English Orthography & Morphology', 'SSC CGL PYQs 2017–2026 (556 questions)'],
  scope: 'Correct spelling (480 PYQs) · Misspelt word (76 PYQs) · Context-based & definition-based spelling MCQs',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '556 tagged (480 correct-spelling, 76 misspelt-word) across CGL Tier-1 & Tier-2 (2017–2026)'],
  ['Focus', 'Double consonants, ie vs ei, -able/-ible, -ance/-ence, silent letters, Greek/Latin scientific & literary terms'],
  ['Traps', 'One-letter swaps, British vs American drift, adding/dropping silent e, doubling before vowel suffixes'],
])}
${MAP('Spelling Error Triage Pipeline', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spelling error triage pipeline">
  <defs>
    <marker id="sp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="8" y="22" width="120" height="68" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="68" y="48" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#1e1b4b">1. Root Split</text>
  <text x="68" y="65" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">Prefix + Root</text>
  <text x="68" y="79" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">+ Suffix</text>

  <line x1="128" y1="56" x2="152" y2="56" stroke="#334155" stroke-width="1.5" marker-end="url(#sp-arr)"/>

  <rect x="156" y="22" width="120" height="68" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="216" y="48" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#064e3b">2. Vowels</text>
  <text x="216" y="65" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">ie / ei order</text>
  <text x="216" y="79" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">a / e / i / o swap</text>

  <line x1="276" y1="56" x2="300" y2="56" stroke="#334155" stroke-width="1.5" marker-end="url(#sp-arr)"/>

  <rect x="304" y="22" width="120" height="68" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="364" y="48" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#78350f">3. Consonants</text>
  <text x="364" y="65" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">Double vs single</text>
  <text x="364" y="79" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">Silent letters</text>

  <line x1="424" y1="56" x2="448" y2="56" stroke="#334155" stroke-width="1.5" marker-end="url(#sp-arr)"/>

  <rect x="452" y="22" width="120" height="68" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="512" y="48" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#7f1d1d">4. Suffix Rule</text>
  <text x="512" y="65" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">-able / -ible</text>
  <text x="512" y="79" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">-ance / -ence</text>

  <line x1="572" y1="56" x2="594" y2="56" stroke="#334155" stroke-width="1.5" marker-end="url(#sp-arr)"/>

  <rect x="598" y="22" width="74" height="68" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="635" y="51" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#0f172a">5. Verify</text>
  <text x="635" y="68" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#334155">Say syllables</text>
  <text x="635" y="80" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#334155">Match meaning</text>

  <text x="340" y="109" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#64748b">Do not read the whole word blindly — break it into morphemes and inspect the seam.</text>
</svg>`, 'Break every long SSC word at prefix/root/suffix seams to catch single-letter swaps immediately.')}

<h3 data-sec="Core SSC Spelling Patterns">1. Core SSC Spelling Patterns</h3>
${C('SSC spelling questions come in three formats: <b>Select the correctly spelt word</b>, <b>Select the wrongly spelt word</b>, and <b>Fill in the blank / definition clue</b> (very common in 2025–2026 Tier-1 shifts, e.g., <i>thermodynamics</i>, <i>pensive</i>, <i>autonomy</i>, <i>mitigate</i>). The fastest way to eliminate options is to group them by their exact visual difference instead of reading each option from scratch.')}
${bento(
  span(6, F('Prefix-Root Seam Rule', 'Prefix + Root = Keep ALL letters', '<b>mis</b>+spell → mi<b>ss</b>pell · <b>dis</b>+satisfy → di<b>ss</b>atisfy · <b>un</b>+necessary → u<b>nn</b>ecessary')),
  span(6, F('Final Silent-e Rule', 'Drop e before vowel suffix; keep before consonant', 'arg<b>u</b>e + ment → arg<b>u</b>ment · change + able → chang<b>ea</b>ble (soft c/g keeps e)')),
)}
${key('In 2025–2026 SSC CGL, definition-based spelling prompts test <b>both vocabulary and orthography</b>. Always match the meaning first (e.g., "heat-energy physics" → <i>thermodynamics</i>, "make less severe" → <i>mitigate</i>), then run the letter-by-letter check on the surviving options.')}

<h3 data-sec="The ie vs ei Rule & Exceptions">2. The ie vs ei Rule &amp; Exceptions</h3>
${C('The classic rule <b>"i before e, except after c"</b> handles most words, provided the vowel sound is a long <b>/ee/</b>. Whenever the sound is <b>/ay/</b> or <b>/ih/</b>, the order usually flips to <b>ei</b>.')}
${MAP('Decision Tree for ie vs ei', `<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision tree for ie vs ei">
  <defs>
    <marker id="ie-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="230" y="8" width="220" height="34" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="340" y="29" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#1e1b4b">Does it make the long /ee/ sound?</text>

  <line x1="275" y1="42" x2="170" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#ie-arr)"/>
  <text x="208" y="54" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#059669">YES</text>

  <line x1="405" y1="42" x2="515" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#ie-arr)"/>
  <text x="476" y="54" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#dc2626">NO (/ay/ or /i/)</text>

  <rect x="65" y="72" width="210" height="32" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="170" y="92" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700" fill="#064e3b">Comes after the letter C?</text>

  <line x1="115" y1="104" x2="72" y2="118" stroke="#475569" stroke-width="1.2" marker-end="url(#ie-arr)"/>
  <line x1="225" y1="104" x2="268" y2="118" stroke="#475569" stroke-width="1.2" marker-end="url(#ie-arr)"/>

  <rect x="10" y="118" width="128" height="26" rx="5" fill="#fffbeb" stroke="#d97706" stroke-width="1.2"/>
  <text x="74" y="135" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#78350f">YES: ei (receive, ceiling)</text>

  <rect x="196" y="118" width="144" height="26" rx="5" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.2"/>
  <text x="268" y="135" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#1e1b4b">NO: ie (believe, achieve)</text>

  <rect x="398" y="72" width="256" height="54" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="526" y="92" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700" fill="#7f1d1d">Use ei (most non-/ee/ cases)</text>
  <text x="526" y="109" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">neighbour, weigh, freight, height,</text>
  <text x="526" y="121" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">foreign, sovereign, counterfeit, leisure</text>
</svg>`, 'Always check the sound first, then check whether the letter c precedes the vowel pair.')}
${T(
  ['Category', 'Correct Spellings (Memorize)', 'Common SSC Trap'],
  [
    ['<b>ie</b> (standard /ee/)', 'believe, achieve, brief, grief, chief, hygiene, piece, shield, yield', 'beleive, acheive, hygeine'],
    ['<b>ei</b> (after c, /ee/)', 'receive, deceive, perceive, conceive, ceiling, receipt, conceit', 'recieve, decieve, cieling'],
    ['<b>ei</b> (exceptions /ee/)', 'seize, weird, leisure, either, neither, caffeine, protein', 'sieze, wierd, liesure'],
    ['<b>ie</b> (after c, /sh/ or /s/)', 'ancient, efficient, sufficient, conscience, species, glacier', 'anceint, efficeint, consceince'],
    ['<b>ei</b> (non-/ee/ sound)', 'foreign, sovereign, forfeit, counterfeit, height, weight', 'foriegn, soveriegn, hieght'],
  ]
)}
${trap('<b>Conscience</b> (con + science) and <b>efficient</b> have <b>c-i-e</b>, NOT c-e-i, because the "c" makes a /sh/ sound, not a hard /s/ before long /ee/.')}

<h3 data-sec="Double Consonant Traps">3. Double Consonant Traps</h3>
${C('More than a third of SSC misspelt-word questions test whether a consonant is doubled or single. Use the <b>CVC Stress Rule</b> to decide automatically for inflected verbs and adjectives.')}
${bento(
  span(6, F('1-1-1 CVC Rule (Double)', '1 syllable · 1 vowel · 1 final consonant', 'run → ru<b>nn</b>ing · stop → sto<b>pp</b>ed · big → bi<b>gg</b>er')),
  span(6, F('Multi-Syllable Stress Rule', 'Double ONLY if last syllable is stressed', 'be<b>GIN</b> → begi<b>nn</b>ing · o<b>MIT</b> → omi<b>tt</b>ed · <b>BEN</b>efit → bene<b>f</b>ited')),
)}
${MAP('High-Frequency SSC Double-Consonant Matrix', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Double consonant matrix">
  <rect x="8" y="8" width="212" height="110" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/>
  <text x="114" y="29" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#1e1b4b">TWO Doubles (2 + 2)</text>
  <line x1="22" y1="38" x2="206" y2="38" stroke="#c7d2fe" stroke-width="1"/>
  <text x="114" y="56" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">aCCoMModate (cc + mm)</text>
  <text x="114" y="72" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">eMBarraSS (rr + ss)</text>
  <text x="114" y="88" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">coMMiTTee (mm + tt + ee)</text>
  <text x="114" y="104" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">aSSaSSin · miLLeNNium</text>

  <rect x="234" y="8" width="212" height="110" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="340" y="29" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#064e3b">ONE Double, ONE Single</text>
  <line x1="248" y1="38" x2="432" y2="38" stroke="#a7f3d0" stroke-width="1"/>
  <text x="340" y="56" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">oCCuRence → oCCuRRence (cc+rr)</text>
  <text x="340" y="72" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">reCoMMend (1 c, 2 m)</text>
  <text x="340" y="88" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">oCCaSion (2 c, 1 s)</text>
  <text x="340" y="104" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">neCeSSary (1 c, 2 s)</text>

  <rect x="460" y="8" width="212" height="110" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
  <text x="566" y="29" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#78350f">Mnemonic Anchors</text>
  <line x1="474" y1="38" x2="658" y2="38" stroke="#fde68a" stroke-width="1"/>
  <text x="566" y="56" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">neCeSSary: 1 Collar, 2 Sleeves</text>
  <text x="566" y1="72" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">profeSSor: 1 f, 2 s</text>
  <text x="566" y="88" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">aGGreSSive: 2 g, 2 s</text>
  <text x="566" y="104" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e293b">harrass (wrong) → haRaSS (1 r, 2 s)</text>
</svg>`, 'Group SSC repeat-offenders by double-letter count so your eye instantly spots a missing or extra letter.')}
${trap('<b>Until</b> has ONE <b>l</b> (not untill), <b>fulfil</b> / <b>fulfill</b>: British SSC standard uses single <b>l</b> in <i>fulfil</i>, <i>skilful</i>, <i>wilful</i>, <i>enrol</i>, but double <b>l</b> in <i>fulfilled</i>, <i>enrolling</i>.')}

<h3 data-sec="Suffixes: -able/-ible, -ance/-ence, -ize/-ise">4. Suffixes: -able/-ible, -ance/-ence, -ize/-ise</h3>
${C('When a word ends in a weak, unstressed vowel sound (schwa), pronunciation will not help you. Rely on <b>word-root completeness</b> and <b>base-word pairs</b>.')}
${T(
  ['Suffix Pair', 'Quick Diagnostic Rule', 'High-Yield SSC Examples'],
  [
    ['<b>-able</b> vs <b>-ible</b>', 'Drop the suffix. If a <b>complete English word</b> remains, use <b>-able</b>. If a bound Latin root remains, use <b>-ible</b>.', '<b>-able:</b> acceptable, believable, desirable, noticeable, manageable<br><b>-ible:</b> visible, audible, legible, eligible, negligible, irresistible'],
    ['<b>-ance / -ant</b> vs <b>-ence / -ent</b>', 'Hard <b>c/g</b> takes <b>-ance/-ant</b>; soft <b>c/g</b> (and -id, -qu, -ir) takes <b>-ence/-ent</b>. Words from <b>-ate</b> verbs take <b>-ant/-ance</b>.', '<b>-ance:</b> arrogance, significance, elegance, tolerance, nuisance<br><b>-ence:</b> innocence, intelligence, independence, occurrence, persistence'],
    ['<b>-tion / -sion / -cian</b>', 'People/professions take <b>-cian</b>. Most action nouns take <b>-tion</b>. After <b>-d, -de, -se, -ss, -mit</b>, use <b>-sion</b>.', '<b>-cian:</b> physician, magician, politician, electrician<br><b>-sion:</b> decision, permission, omission, tension, expansion'],
    ['<b>-ery / -ary / -ory</b>', 'No strict sound clue — anchor by meaning: <b>-ary</b> (place/person/adj), <b>-ery</b> (craft/goods), <b>-ory</b> (place/adj).', '<b>stationery</b> (paper/pens: <b>e</b> for envelopes) vs <b>stationary</b> (still: <b>a</b> for at rest); cemetery, dictionary, laboratory'],
    ['<b>-our / -or</b> (British)', 'SSC generally follows British English (<b>-our, -re, -ence</b>), though both appear occasionally — stick to the odd-one-out option.', 'colour, honour, favour, labour · centre, theatre, metre · licence (noun), defence, offence'],
  ]
)}
${key('<b>Quick -able trap:</b> Words ending in <b>-ce</b> or <b>-ge</b> keep the silent <b>e</b> before <b>-able</b> and <b>-ous</b> to preserve the soft sound: <i>noticeable, manageable, serviceable, courageous, advantageous</i>.')}

<h3 data-sec="Silent Letters & Confusing Pairs">5. Silent Letters &amp; Confusing Pairs</h3>
${C('English retains silent letters from Old English, French, and Greek origins. SSC examiners routinely drop or move a single silent letter in one option.')}
${bento(
  span(4, box('def', 'Silent b / g / k', 'debt, doubt, subtle, plumber, tomb<br>gnaw, resign, campaign, paradigm, foreign<br>knight, knock, knuckle, knowledge')),
  span(4, box('def', 'Silent p / s / t', 'psychology, pneumonia, receipt, corps, coup<br>island, aisle, debris, viscount<br>castle, whistle, wrestle, mortgage, ballet')),
  span(4, box('def', 'Silent h / w / c', 'honest, honour, rhythm, rhetoric, exhaust<br>write, wriggle, wrestle, sword, answer<br>scissors, scent, muscle, ascend, fascinate')),
)}
${VS(
  'Confusing Homophones (Context Blanks)',
  [
    ['<b>Principal</b> vs <b>Principle</b>', '<i>Principal</i> = head / main; <i>Principle</i> = rule / moral law'],
    ['<b>Compliment</b> vs <b>Complement</b>', '<i>Compliment</i> = praise (<b>i</b> = I like it); <i>Complement</i> = completes'],
    ['<b>Emigrate</b> vs <b>Immigrate</b>', '<i>Emigrate</i> = exit/leave country; <i>Immigrate</i> = enter/in'],
    ['<b>Discrete</b> vs <b>Discreet</b>', '<i>Discrete</i> = separate; <i>Discreet</i> = careful / tactful'],
    ['<b>Advice</b> vs <b>Advise</b>', '<i>Advice</i> = noun (c); <i>Advise</i> = verb (s)'],
  ]
)}

<h3 data-sec="Greek, Latin & Academic High-Yield Words">6. Greek, Latin &amp; Academic High-Yield Words</h3>
${C('Recent SSC CGL shifts (2025–2026) heavily favor polysyllabic scientific, psychological, and literary words derived from Greek and Latin roots. Memorize the root spelling once and unlock dozens of words.')}
${MAP('Greek & Latin Root Anchors', `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Greek and Latin root anchors">
  <rect x="8" y="10" width="158" height="92" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/>
  <text x="87" y="30" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#1e1b4b">ph / rh / th (Greek)</text>
  <text x="87" y="48" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">thermodynamics</text>
  <text x="87" y="63" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">hemorrhage, rhythm</text>
  <text x="87" y="78" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">phenomenon, rhetoric</text>
  <text x="87" y="93" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">philanthropy, pharmacy</text>

  <rect x="176" y="10" width="158" height="92" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="255" y="30" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#064e3b">psy / sch / ch (Greek)</text>
  <text x="255" y="48" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">schizotypal, psychology</text>
  <text x="255" y="63" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">psychiatry, schema</text>
  <text x="255" y="78" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">chronology, chaos</text>
  <text x="255" y="93" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">chameleon, synchronize</text>

  <rect x="344" y="10" width="158" height="92" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/>
  <text x="423" y="30" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#78350f">auto / bio / geo (Greek)</text>
  <text x="423" y="48" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">autonomy, autobiography</text>
  <text x="423" y="63" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">biochemistry, biopsy</text>
  <text x="423" y="78" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">entrepreneur, bureau</text>
  <text x="423" y="93" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">lieutenant, questionnaire</text>

  <rect x="512" y="10" width="160" height="92" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="592" y="30" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#7f1d1d">Classic SSC Favorites</text>
  <text x="592" y="48" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">separate (a-r-a-t-e)</text>
  <text x="592" y="63" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">definitely (finite)</text>
  <text x="592" y="78" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">privilege (i-v-i-l-e-g-e)</text>
  <text x="592" y="93" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#334155">miscellaneous, liaison</text>
</svg>`, 'Recognize Greek consonant clusters (ph, rh, sch, psy) and French vowel runs (eau, iou, aire).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Definition-based Spelling (SSC CGL 2025 T1)',
  'Select the correctly spelt word meaning "heat-energy physics": (A) thermodinamics (B) thermodynemics (C) <b>thermodynamics</b> (D) thermodynemicks',
  'Split at roots: <b>thermo</b> (heat) + <b>dynamics</b> (force/motion, with <b>y</b> and <b>a</b>, ending in <b>-ics</b>). Only <b>(C) thermodynamics</b> matches.'
)}
${ex('2. Meaning + Spelling Clue (SSC CGL 2025 T1)',
  'Select the correct spelling of a word meaning "to make less severe or intense": (A) <b>mitigate</b> (B) mitagate (C) mitiget (D) mittegate',
  'Single <b>t</b>, vowel <b>i</b> before <b>g</b>, verb suffix <b>-ate</b>. Answer: <b>(A) mitigate</b>.'
)}
${ex('3. Classic Double-Consonant Trap (SSC CGL T1/T2)',
  'Select the correctly spelt word: (A) accomodate (B) acommodate (C) <b>accommodate</b> (D) acomodate',
  '<i>Accommodate</i> is a 2+2 word: double <b>c</b> AND double <b>m</b>. Answer: <b>(C) accommodate</b>.'
)}
${ex('4. Wrongly Spelt Word (SSC CGL 2026 T2)',
  'Select the wrongly spelt word: (A) conscience (B) <b>recieve</b> (C) independent (D) privilege',
  'Apply "i before e except after c" for long /ee/: after <b>c</b>, it must be <b>ei</b> → <i>receive</i>. Answer: <b>(B) recieve</b>.'
)}
${ex('5. Suffix &amp; Silent-e Trap (SSC CGL T1)',
  'Select the wrongly spelt word: (A) noticeable (B) courageous (C) <b>noticable</b> (D) manageable',
  'Words ending in <b>-ce</b> or <b>-ge</b> keep the silent <b>e</b> before <b>-able/-ous</b>. <i>Noticable</i> drops the <b>e</b> wrongly. Answer: <b>(C) noticable</b>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('10-Second Spelling Audit Before Marking', [
  'Read the prompt carefully: is it asking for the <b>correctly spelt</b> word or the <b>misspelt / wrongly spelt</b> word?',
  'For definition clues, lock in the exact word meaning first before checking letter sequences.',
  'Split long words at prefix/root/suffix seams (mis+spell, dis+satisfy, un+necessary, thermo+dynamics).',
  'Check <b>ie / ei</b>: after <b>c</b> with /ee/ sound → <b>ei</b> (receive); exceptions → seize, weird, leisure, foreign, height.',
  'Check classic double-consonant traps: a<b>cc</b>o<b>mm</b>odate, e<b>m</b>ba<b>rr</b>a<b>ss</b>, o<b>cc</b>u<b>rr</b>ence, reco<b>mm</b>end, ne<b>c</b>e<b>ss</b>ary, o<b>cc</b>a<b>s</b>ion, ha<b>r</b>a<b>ss</b>.',
  'Check <b>-able/-ible</b>, <b>-ance/-ence</b>, and silent-<b>e</b> retention after soft c/g (noticeable, manageable, courageous).',
  'Watch one-letter vowel swaps: sep<b>a</b>rate (not seperate), defin<b>i</b>tely (not definately), priv<b>i</b>lege (not privelege).',
])}
{{CTA}}`
