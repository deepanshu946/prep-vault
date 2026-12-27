import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master homonyms, homophones, paronyms, and contextual word usage — built directly around SSC CGL 2017–2026 high-frequency sentence-based traps.',
  refs: ['Wren & Martin — High School English Grammar', 'Norman Lewis — Word Power Made Easy', 'SSC CGL PYQs 2017–2026'],
  scope: 'Homonyms & Homophones (64 PYQs), Word Usage (9 PYQs), Paronyms (1 PYQ)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '74 MCQs — 64 homonyms & homophones, 9 word usage, 1 paronyms'],
  ['Core format', 'Highlighted word in a stem → pick the option with a different meaning (homonym/homograph) or correct pair'],
  ['Top traps', 'Same meaning in a new tense, phonetic near-misses, noun vs verb stress shifts, and obscure scholarly nouns'],
])}
${MAP('Vocabulary Architecture — Same vs Similar Words', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map comparing homonyms, homophones, homographs, and paronyms">
  <defs>
    <marker id="evoc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="34" rx="7" fill="#1e293b"/>
  <text x="340" y="32" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="sans-serif">Confusable Word Families</text>

  <line x1="270" y1="44" x2="88" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#evoc-arr)"/>
  <line x1="315" y1="44" x2="256" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#evoc-arr)"/>
  <line x1="365" y1="44" x2="424" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#evoc-arr)"/>
  <line x1="410" y1="44" x2="592" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#evoc-arr)"/>

  <rect x="12" y="76" width="152" height="62" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="88" y="96" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700" font-family="sans-serif">Homonyms</text>
  <text x="88" y="113" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Same sound &amp; spelling</text>
  <text x="88" y="128" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">e.g. bank, current, watch</text>

  <rect x="180" y="76" width="152" height="62" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.4"/>
  <text x="256" y="96" text-anchor="middle" fill="#047857" font-size="12" font-weight="700" font-family="sans-serif">Homophones</text>
  <text x="256" y="113" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Same sound, diff spelling</text>
  <text x="256" y="128" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">e.g. principal / principle</text>

  <rect x="348" y="76" width="152" height="62" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="424" y="96" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700" font-family="sans-serif">Homographs</text>
  <text x="424" y="113" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Same spelling, diff sound</text>
  <text x="424" y="128" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">e.g. bass, lead, tear, bow</text>

  <rect x="516" y="76" width="152" height="62" rx="6" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.4"/>
  <text x="592" y="96" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700" font-family="sans-serif">Paronyms</text>
  <text x="592" y="113" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Same root, diff usage</text>
  <text x="592" y="128" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">e.g. historic / historical</text>
</svg>`, 'SSC uses “homonym” broadly to cover true homonyms, homographs, and polysemous words.')}

<h3 data-sec="Homonyms &amp; Polysemous Words">1. Homonyms &amp; Polysemous Words</h3>
${C('This single subtopic accounts for <b>64 of 74 PYQs (86%)</b>. In the 2025–2026 Tier-1 and Tier-2 pattern, SSC highlights a word inside a sentence and asks you to pick the option containing its <b>homonym</b> — a sentence that uses the <i>same spelling</i> (or exact same sound) with a <b>genuinely different meaning or part of speech</b>.')}
${T(['Highlighted word', 'Stem meaning (Sense A)', 'Homonym / different meaning (Sense B)', 'Exam note'], [
  ['<b>address</b>', 'home location (noun)', 'deliver a speech / tackle an issue (verb)', '2026 Tier-2 PYQ'],
  ['<b>current</b>', 'present-day, ongoing (adj)', 'flow of water or electricity (noun)', '2025 Tier-1 PYQ'],
  ['<b>dispatch</b>', 'speed / promptness (noun)', 'send off an official message / kill (verb)', '2025 Tier-1 PYQ'],
  ['<b>fine</b>', 'subtle, delicate (adj)', 'monetary penalty (noun) / good quality', '2025 Tier-1 PYQ'],
  ['<b>can</b>', 'metal container (noun)', 'be able to (modal verb)', '2025 Tier-1 PYQ'],
  ['<b>watch</b>', 'observe closely (verb)', 'wristwatch / period of guard duty (noun)', '2025 Tier-1 PYQ'],
  ['<b>bass</b>', 'deep, low-pitched voice (adj/noun)', 'a type of freshwater/sea fish (noun)', 'Homograph trap'],
  ['<b>gradual</b>', 'happening slowly by degrees (adj)', 'a liturgical book of chants (noun)', '2025 Tier-1 PYQ'],
  ['<b>bank</b>', 'financial institution (noun)', 'sloping side of a river / tilt a plane (verb)', 'Classic SSC'],
  ['<b>bark</b>', 'dog sound (noun/verb)', 'outer covering of a tree (noun)', 'Classic SSC'],
  ['<b>match</b>', 'contest or game (noun)', 'stick for lighting fire / be equal (verb)', 'Classic SSC'],
  ['<b>spring</b>', 'season after winter (noun)', 'coil of metal / water source / leap (verb)', 'Classic SSC'],
  ['<b>light</b>', 'illumination (noun)', 'not heavy / pale in shade (adj)', 'Classic SSC'],
  ['<b>pen</b>', 'writing instrument (noun)', 'small enclosure for animals (noun)', 'Classic SSC'],
  ['<b>bear</b>', 'large mammal (noun)', 'carry / tolerate / give birth (verb)', 'Classic SSC'],
])}
${key('When an option changes the <b>part of speech</b> (e.g., noun <i>watch</i> → verb <i>watch</i>, adj <i>current</i> → noun <i>current</i>), double-check that the core meaning actually shifts. Mere morphological inflection (e.g., <i>watch</i> vs <i>watched</i> with the same meaning) is a distractor.')}
${trap('In 2025 SSC papers, obscure words like <b>gradual</b> (liturgical book), <b>tonsure</b> (ritual shaving of the head), and <b>aporia</b> (logical impasse/doubt) appeared. If you do not know the secondary meaning, eliminate the three options that reuse the stem word in a synonymously close context.')}

<h3 data-sec="Homophones &amp; Confusable Pairs">2. Homophones &amp; Confusable Pairs</h3>
${C('Homophones sound identical (or nearly identical) but differ in spelling and meaning. They dominate error spotting, fill-in-the-blanks, and sentence improvement.')}
${T(['Pair', 'Word 1 → Meaning', 'Word 2 → Meaning'], [
  ['<b>accept / except</b>', 'accept = receive willingly', 'except = exclude / apart from'],
  ['<b>affect / effect</b>', 'affect = influence (usually verb)', 'effect = result (noun) / bring about (verb)'],
  ['<b>allusion / illusion</b>', 'allusion = indirect reference', 'illusion = false perception / mirage'],
  ['<b>ascent / assent</b>', 'ascent = upward climb', 'assent = official agreement'],
  ['<b>bare / bear</b>', 'bare = uncovered, naked', 'bear = animal / tolerate / carry'],
  ['<b>break / brake</b>', 'break = shatter / pause', 'brake = device to stop a vehicle'],
  ['<b>canvas / canvass</b>', 'canvas = heavy cloth', 'canvass = solicit votes or support'],
  ['<b>cite / site / sight</b>', 'cite = quote as evidence', 'site = location; sight = vision'],
  ['<b>complement / compliment</b>', 'complement = completes well', 'compliment = praise or flattery'],
  ['<b>council / counsel</b>', 'council = governing body', 'counsel = advice / lawyer'],
  ['<b>desert / dessert</b>', 'desert = arid land / abandon', 'dessert = sweet course after meal'],
  ['<b>elicit / illicit</b>', 'elicit = draw out (a response)', 'illicit = illegal / forbidden'],
  ['<b>emigrate / immigrate</b>', 'emigrate = leave one’s country', 'immigrate = enter a new country'],
  ['<b>eminent / imminent</b>', 'eminent = famous &amp; respected', 'imminent = about to happen soon'],
  ['<b>lose / loose</b>', 'lose = misplace / fail to win', 'loose = not tight / free'],
  ['<b>principal / principle</b>', 'principal = head / main / capital', 'principle = fundamental rule / value'],
  ['<b>stationary / stationery</b>', 'stationary = not moving', 'stationery = writing materials'],
  ['<b>weather / whether</b>', 'weather = atmospheric state', 'whether = introduces alternatives'],
])}
${bento(
  span(6, F('Mnemonic — Stationery', 'statio<b>nery</b> → <b>e</b> for <b>e</b>nvelope &amp; p<b>e</b>n', 'statio<b>nary</b> → <b>a</b> for p<b>a</b>rked (still)')),
  span(6, F('Mnemonic — Principal', 'princi<b>pal</b> → your <b>pal</b> (headmaster)', 'princi<b>ple</b> → ru<b>le</b> (ends in -le)'))
)}

<h3 data-sec="Homographs &amp; Stress Shifts">3. Homographs &amp; Stress Shifts</h3>
${C('Homographs share the <b>exact same spelling</b> but can differ in pronunciation (and meaning). In English, two-syllable noun/verb pairs often shift stress from the first syllable (noun) to the second (verb).')}
${MAP('Same Spelling — Different Meaning &amp; Pronunciation', `<svg viewBox="0 0 680 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Homograph stress shift diagram comparing noun and verb meanings">
  <rect x="14" y="14" width="150" height="44" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="89" y="34" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700" font-family="sans-serif">BASS</text>
  <text x="89" y="50" text-anchor="middle" fill="#475569" font-size="10.5" font-family="sans-serif">low pitch / a fish</text>

  <rect x="181" y="14" width="150" height="44" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="256" y="34" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700" font-family="sans-serif">LEAD</text>
  <text x="256" y="50" text-anchor="middle" fill="#475569" font-size="10.5" font-family="sans-serif">to guide / heavy metal</text>

  <rect x="348" y="14" width="150" height="44" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="423" y="34" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700" font-family="sans-serif">TEAR</text>
  <text x="423" y="50" text-anchor="middle" fill="#475569" font-size="10.5" font-family="sans-serif">drop from eye / rip</text>

  <rect x="515" y="14" width="150" height="44" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="590" y="34" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700" font-family="sans-serif">BOW</text>
  <text x="590" y="50" text-anchor="middle" fill="#475569" font-size="10.5" font-family="sans-serif">ribbon knot / bend down</text>

  <rect x="14" y="74" width="317" height="44" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="172" y="94" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700" font-family="sans-serif">Noun: Stress on 1st syllable</text>
  <text x="172" y="110" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">PREsent (gift) · REcord (album) · OBject (thing)</text>

  <rect x="348" y="74" width="317" height="44" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="506" y="94" text-anchor="middle" fill="#047857" font-size="12" font-weight="700" font-family="sans-serif">Verb: Stress on 2nd syllable</text>
  <text x="506" y="110" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">preSENT (show) · reCORD (capture) · obJECT (oppose)</text>
</svg>`, 'Common homographs that SSC frequently tests in homonym-identification MCQs.')}
${key('Other frequent homographs: <b>minute</b> (60 seconds vs tiny), <b>wound</b> (injury vs past tense of wind), <b>row</b> (line/argument vs paddle a boat), <b>content</b> (substance vs satisfied), <b>close</b> (near vs shut).')}

<h3 data-sec="Paronyms &amp; Near-Root Words">4. Paronyms &amp; Near-Root Words</h3>
${C('Paronyms are derived from the <b>same root</b> and look similar, so students confuse their shades of meaning (e.g., <i>economic</i> vs <i>economical</i>).')}
${T(['Paronym pair', 'Word 1', 'Word 2'], [
  ['<b>alternate / alternative</b>', 'alternate = every other / taking turns', 'alternative = one of two+ choices'],
  ['<b>amicable / amiable</b>', 'amicable = friendly agreement (things)', 'amiable = pleasant, lovable (people)'],
  ['<b>childish / childlike</b>', 'childish = immature (negative)', 'childlike = innocent, trusting (positive)'],
  ['<b>continual / continuous</b>', 'continual = repeated with breaks', 'continuous = nonstop, uninterrupted'],
  ['<b>economic / economical</b>', 'economic = related to the economy', 'economical = thrifty, cost-saving'],
  ['<b>historic / historical</b>', 'historic = famous/important in history', 'historical = connected to history'],
  ['<b>industrial / industrious</b>', 'industrial = related to industry', 'industrious = hardworking'],
  ['<b>judicial / judicious</b>', 'judicial = related to courts/judges', 'judicious = wise, showing good judgment'],
  ['<b>luxurious / luxuriant</b>', 'luxurious = lavish, very comfortable', 'luxuriant = lush, abundant growth'],
  ['<b>sensible / sensitive</b>', 'sensible = practical, having good sense', 'sensitive = easily affected or hurt'],
])}

<h3 data-sec="Contextual Word Usage">5. Contextual Word Usage</h3>
${C('In <b>word-usage PYQs (9/74)</b>, SSC tests whether a word fits grammatically and idiomatically in context. Use the <b>3-step elimination loop</b> below instead of guessing on “ear alone”.')}
${MAP('3-Step Elimination Loop for Sentence-Based Vocab', `<svg viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three step elimination process for SSC vocabulary MCQs">
  <defs>
    <marker id="evoc-step" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="14" y="16" width="194" height="62" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="111" y="38" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700" font-family="sans-serif">Step 1: Tag Stem Sense</text>
  <text x="111" y="55" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Identify part of speech</text>
  <text x="111" y="69" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">+ exact meaning in stem</text>

  <line x1="208" y1="47" x2="241" y2="47" stroke="#2563eb" stroke-width="1.8" marker-end="url(#evoc-step)"/>

  <rect x="243" y="16" width="194" height="62" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.4"/>
  <text x="340" y="38" text-anchor="middle" fill="#047857" font-size="12" font-weight="700" font-family="sans-serif">Step 2: Kill Same-Sense</text>
  <text x="340" y="55" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Drop options that merely</text>
  <text x="340" y="69" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">reuse the stem meaning</text>

  <line x1="437" y1="47" x2="470" y2="47" stroke="#2563eb" stroke-width="1.8" marker-end="url(#evoc-step)"/>

  <rect x="472" y="16" width="194" height="62" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="569" y="38" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700" font-family="sans-serif">Step 3: Check Fit</text>
  <text x="569" y="55" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Verify collocation, tense</text>
  <text x="569" y="69" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">&amp; distinct new meaning</text>
</svg>`, 'Always check collocations (e.g. <i>commit</i> a crime, <i>address</i> a concern, <i>raise</i> a question).')}
${trap('Do not confuse <b>collocation</b> with grammar. A sentence can be grammatically flawless yet wrong in word usage — e.g., “She <i>did</i> a mistake” (wrong) vs “She <i>made</i> a mistake” (correct).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. SSC CGL 2026 Tier-2 — Homonym of “address”',
  'Choose the option containing the homonym of the highlighted word: “Please make sure to write your full home <b>address</b>, including the apartment number and zip code, on the top of the application form.”<br/>(A) She updated her mailing address at the bank. &nbsp; (B) The courier lost the parcel due to a wrong address. &nbsp; (C) The minister will address the gathering tonight. &nbsp; (D) Write your address clearly in capital letters.',
  '<b>Answer: (C).</b> In the stem, <i>address</i> is a <b>noun</b> meaning physical location. Options (A), (B), and (D) keep that same noun meaning. Option (C) uses <i>address</i> as a <b>verb</b> meaning “speak to / deliver a speech to” — a distinct homonym.'
)}
${ex(
  '2. SSC CGL 2025 Tier-1 — Homonym of “current”',
  'Select the sentence containing the homonym of the highlighted word: “The <b>current</b> debate involves key economic issues.”<br/>(A) Swimmers were warned about the strong ocean current. &nbsp; (B) Current policies favour small businesses. &nbsp; (C) The current edition is out of stock. &nbsp; (D) Current trends show rising demand.',
  '<b>Answer: (A).</b> In the stem, <i>current</i> is an <b>adjective</b> meaning “present / ongoing”. Options (B)–(D) reuse that exact sense. Option (A) uses <i>current</i> as a <b>noun</b> meaning “a directional flow of water”.'
)}
${ex(
  '3. SSC CGL 2025 Tier-1 — Homonym of “fine”',
  'Select the sentence containing the homonym of the highlighted word: “He made a <b>fine</b> distinction between the two theories.”<br/>(A) She had to pay a fine for parking illegally. &nbsp; (B) The silk scarf had a fine weave. &nbsp; (C) He wrote with a fine-tipped pen. &nbsp; (D) That is a fine piece of craftsmanship.',
  '<b>Answer: (A).</b> Stem <i>fine</i> = subtle/delicate/high-quality (adjective). Option (A) uses <i>fine</i> as a <b>noun</b> meaning “monetary penalty”.'
)}
${ex(
  '4. SSC CGL 2025 Tier-1 — Homonym of “watch”',
  'Select the sentence containing the homonym of the highlighted word: “They had to <b>watch</b> the suspect all night.”<br/>(A) The guard watched the gate carefully. &nbsp; (B) He bought a new silver watch for his birthday. &nbsp; (C) Please watch the children while I cook. &nbsp; (D) She likes to watch documentaries.',
  '<b>Answer: (B).</b> Stem <i>watch</i> = observe closely (verb). Options (A), (C), and (D) keep that verb sense; (B) uses <i>watch</i> as a <b>noun</b> meaning “a timepiece worn on the wrist”.'
)}
${ex(
  '5. Paronym / Homophone Precision Check',
  'Fill in the blanks: “The ________ decision of the committee will ________ the entire industry for years.”<br/>(A) historic, affect &nbsp; (B) historical, effect &nbsp; (C) historic, effect &nbsp; (D) historical, affect',
  '<b>Answer: (A).</b> <i>Historic</i> means momentous/famous in history (not merely “related to history”, which is <i>historical</i>). The blank after “will” needs a verb meaning “influence” → <i>affect</i>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before locking an answer in English Vocabulary', [
  '<b>Homonym prompt:</b> confirm the option uses a <i>different meaning</i>, not just a different tense or plural of the same meaning.',
  '<b>Homograph check:</b> test whether pronunciation shifts (<i>bass, lead, tear, bow, minute, wound</i>).',
  '<b>Top homophone mnemonics:</b> <i>stationery</i> (e = envelope), <i>principal</i> (pal = head), <i>affect</i> (verb) vs <i>effect</i> (noun).',
  '<b>Paronym trap:</b> distinguish <i>historic/historical</i>, <i>economic/economical</i>, <i>continual/continuous</i>, <i>amicable/amiable</i>.',
  '<b>Unknown scholarly words:</b> if the stem word is rare (<i>gradual, tonsure, aporia</i>), eliminate options that match its stem context.',
])}
{{CTA}}`
