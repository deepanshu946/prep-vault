import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL revision sheet for Direct & Indirect Speech (Narration): tense backshift, SON pronoun rule, time/place shifts, questions, commands, and fast option elimination.',
  refs: ['Wren & Martin — High School English Grammar', 'SP Bakshi — Objective General English', 'SSC CGL PYQs 2017–2026 (631 tagged)'],
  scope: 'Statements (624 PYQs), Questions & Commands (7 PYQs), Exclamatory/Optative & Reverse Conversion',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '631 tagged (2017–2026) · Statements: 624 · Questions & Commands: 7'],
  ['Focus', 'Tense backshift, SON pronoun change, time/place adverbs, reporting verb choice, reverse conversion'],
  ['Traps', 'Shifting tense for universal truths, keeping inverted Q-order in indirect speech, forgetting would/could/had been'],
])}
${MAP('Narration Conversion Pipeline', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Narration Conversion Pipeline">
  <defs>
    <marker id="di-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="6" y="18" width="116" height="68" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="64" y="42" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#1e3a8a">1. Reporting Verb</text>
  <text x="64" y="59" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">said to → told</text>
  <text x="64" y="73" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">asked / ordered</text>
  <line x1="122" y1="52" x2="140" y2="52" stroke="#475569" stroke-width="1.5" marker-end="url(#di-arr)"/>
  <rect x="142" y="18" width="116" height="68" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="200" y="42" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#14532d">2. Connector</text>
  <text x="200" y="59" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">that / if / whether</text>
  <text x="200" y="73" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">wh-word / to</text>
  <line x1="258" y1="52" x2="276" y2="52" stroke="#475569" stroke-width="1.5" marker-end="url(#di-arr)"/>
  <rect x="278" y="18" width="116" height="68" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="336" y="42" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#713f12">3. Pronouns</text>
  <text x="336" y="59" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">SON Rule</text>
  <text x="336" y="73" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">1→S, 2→O, 3→N</text>
  <line x1="394" y1="52" x2="412" y2="52" stroke="#475569" stroke-width="1.5" marker-end="url(#di-arr)"/>
  <rect x="414" y="18" width="122" height="68" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="475" y="42" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#831843">4. Tense Shift</text>
  <text x="475" y="59" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">Backshift 1 step</text>
  <text x="475" y="73" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">if RV is past</text>
  <line x1="536" y1="52" x2="554" y2="52" stroke="#475569" stroke-width="1.5" marker-end="url(#di-arr)"/>
  <rect x="556" y="18" width="118" height="68" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="615" y="42" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#4c1d95">5. Time &amp; Place</text>
  <text x="615" y="59" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">now → then</text>
  <text x="615" y="73" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">yesterday → prev.</text>
  <text x="340" y="110" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#64748b">Check these 5 checkpoints in exact order to eliminate 3 wrong SSC options in under 12 seconds.</text>
</svg>`, 'Five-step conversion order for Direct → Indirect (and reverse for Indirect → Direct).')}

<h3 data-sec="Core Rules & Sentence Structure">1. Core Rules &amp; Sentence Structure</h3>
${C('Every Direct Speech sentence has two parts: the <strong>Reporting Verb (RV)</strong> outside quotes (<em>She said to me</em>) and the <strong>Reported Speech (RS)</strong> inside quotes (<em>"I am ready."</em>). Converting to Indirect Speech removes quotation marks and integrates RS as a subordinate clause.')}
${bento(
  span(6, DEF('Direct Speech', 'Quotes the speaker’s exact words inside inverted commas. <em>John said, "I shall return soon."</em>')),
  span(6, DEF('Indirect Speech', 'Reports the speaker’s meaning without quotes, adjusting verb, pronoun, tense, and adverbs. <em>John said that he would return soon.</em>')),
)}
${T(
  ['Sentence Type', 'Reporting Verb', 'Connector', 'Final Punctuation'],
  [
    ['Assertive (Statement)', 'said / told (+ object)', 'that', 'Full stop (.)'],
    ['Interrogative (Yes/No)', 'asked / inquired / wondered', 'if / whether', 'Full stop (.)'],
    ['Interrogative (Wh-)', 'asked / inquired', 'same Wh-word', 'Full stop (.)'],
    ['Imperative (Command/Req.)', 'ordered / requested / advised / warned', 'to / not to', 'Full stop (.)'],
    ['Exclamatory', 'exclaimed with joy/sorrow/wonder', 'that', 'Full stop (.)'],
    ['Optative (Wish/Prayer)', 'wished / prayed / blessed / cursed', 'that', 'Full stop (.)'],
  ]
)}
${key('In SSC MCQs, <strong>told</strong> always takes an object (<em>told me</em>, never <em>told that</em>), while <strong>said</strong> takes <em>to</em> before an object (<em>said to me</em> → <em>told me</em>).')}

<h3 data-sec="Tense Backshift Rules">2. Tense Backshift Rules &amp; Exceptions</h3>
${C('When the Reporting Verb is in the <strong>past tense</strong> (<em>said, asked, told, sighed, argued</em>), every tense inside quotes shifts <strong>one step back</strong> into the past. Present becomes past; past simple becomes past perfect.')}
${MAP('One-Step Tense Backshift Diagram', `<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tense Backshift Flow">
  <defs>
    <marker id="tb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="12" y="14" width="176" height="32" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="100" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#1e3a8a">Simple Present (V1 / do)</text>
  <line x1="188" y1="30" x2="236" y2="30" stroke="#2563eb" stroke-width="1.5" marker-end="url(#tb-arr)"/>
  <rect x="240" y="14" width="176" height="32" rx="6" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="328" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#1e3a8a">Simple Past (V2 / did)</text>
  <line x1="416" y1="30" x2="464" y2="30" stroke="#2563eb" stroke-width="1.5" marker-end="url(#tb-arr)"/>
  <rect x="468" y="14" width="200" height="32" rx="6" fill="#bfdbfe" stroke="#1d4ed8"/>
  <text x="568" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#1e3a8a">Past Perfect (had + V3)</text>

  <rect x="12" y="60" width="176" height="32" rx="6" fill="#f0fdf4" stroke="#86efac"/>
  <text x="100" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#14532d">Present Cont. (is/am/are)</text>
  <line x1="188" y1="76" x2="236" y2="76" stroke="#2563eb" stroke-width="1.5" marker-end="url(#tb-arr)"/>
  <rect x="240" y="60" width="176" height="32" rx="6" fill="#dcfce7" stroke="#22c55e"/>
  <text x="328" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#14532d">Past Cont. (was/were)</text>
  <line x1="416" y1="76" x2="464" y2="76" stroke="#2563eb" stroke-width="1.5" marker-end="url(#tb-arr)"/>
  <rect x="468" y="60" width="200" height="32" rx="6" fill="#bbf7d0" stroke="#15803d"/>
  <text x="568" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#14532d">Past Perf. Cont. (had been)</text>

  <rect x="12" y="106" width="176" height="32" rx="6" fill="#fefce8" stroke="#fde047"/>
  <text x="100" y="126" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#713f12">Present Perf. (has/have)</text>
  <line x1="188" y1="122" x2="464" y2="122" stroke="#2563eb" stroke-width="1.5" marker-end="url(#tb-arr)"/>
  <rect x="468" y="106" width="200" height="32" rx="6" fill="#fef08a" stroke="#ca8a04"/>
  <text x="568" y="126" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#713f12">Past Perfect (had + V3) — STOP</text>
</svg>`, 'Past Perfect (had + V3) and Past Perfect Continuous (had been + V-ing) do not backshift further.')}
${T(
  ['Direct Speech Modal / Verb', 'Indirect Speech', 'Quick Example'],
  [
    ['will / shall', 'would (should for duty/suggestion)', '"I shall return" → he would return'],
    ['can / may', 'could / might', '"It may rain" → it might rain'],
    ['must (present obligation)', 'had to / must', '"I must go" → he had to go'],
    ['was / were (state)', 'had been', '"I was very tired" → she had been very tired'],
    ['would / could / might / ought to', 'NO CHANGE', '"He would come" → he would come'],
  ]
)}
${trap('<strong>No Backshift Exceptions (3 high-frequency SSC traps):</strong> (1) RV is in <strong>present/future</strong> (<em>says, will say, has said</em>). (2) RS states a <strong>universal truth / scientific fact / proverb</strong> (<em>"The Earth revolves around the Sun."</em>). (3) Historical fact with fixed date or habitual truth still valid.')}

<h3 data-sec="Pronouns (SON) & Time/Place Shifts">3. Pronouns (SON Rule) &amp; Time/Place Shifts</h3>
${C('Pronouns inside quotes shift according to the <strong>SON Rule</strong>: <strong>1st person</strong> follows the <strong>S</strong>ubject, <strong>2nd person</strong> follows the <strong>O</strong>bject, and <strong>3rd person</strong> makes <strong>N</strong>o change.')}
${MAP('SON Pronoun Rule Matrix', `<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SON Pronoun Rule">
  <rect x="16" y="14" width="204" height="82" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="118" y="38" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">1 → S (Subject)</text>
  <text x="118" y="58" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#334155">I, me, my, mine, we, us, our</text>
  <text x="118" y="76" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#475569">Follows Reporting Subject</text>

  <rect x="238" y="14" width="204" height="82" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="38" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="800" fill="#14532d">2 → O (Object)</text>
  <text x="340" y="58" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#334155">you, your, yours</text>
  <text x="340" y="76" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#475569">Follows Reporting Object</text>

  <rect x="460" y="14" width="204" height="82" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <text x="562" y="38" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="800" fill="#0f172a">3 → N (No Change)</text>
  <text x="562" y="58" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#334155">he, she, it, they, him, her, their</text>
  <text x="562" y="76" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#475569">Remains Unchanged</text>
</svg>`, 'Always preserve the case (nominative, objective, possessive) when replacing a pronoun.')}
${T(
  ['Direct Adverb / Demonstrative', 'Indirect Equivalent', 'Direct Adverb', 'Indirect Equivalent'],
  [
    ['now / just', 'then', 'today / tonight', 'that day / that night'],
    ['yesterday', 'the previous day / the day before', 'tomorrow', 'the next day / the following day'],
    ['last night / week', 'the previous night / week', 'next week / year', 'the following week / year'],
    ['this / these', 'that / those', 'here / ago', 'there / before'],
    ['come (context-based)', 'go (when moving away)', 'hence / thus', 'thence / so'],
  ]
)}
${trap('Do <strong>not</strong> shift <em>this, here, now</em> if the speaker is still pointing at the same object, place, or time while reporting. SSC tests standard written shifts (<em>yesterday → the previous day</em>) in 95% of items.')}

<h3 data-sec="Questions (Interrogative Sentences)">4. Questions (Interrogative Sentences)</h3>
${C('The single most tested rule in SSC questions is <strong>word-order reversal</strong>: indirect questions always become <strong>assertive (Subject + Verb)</strong>, never inverted (Verb + Subject), and drop the question mark.')}
${VS(
  'Yes / No Question (Auxiliary Start)',
  'Connector: <strong>if</strong> or <strong>whether</strong>.<br><em>"Do you suppose you know better?"</em><br>→ <em>asked whether he supposed he knew better.</em><br>(Drop <em>do/does/did</em>; shift main verb.)',
  'Wh- Question (What / Where / Why / How)',
  'Connector: <strong>the Wh-word itself</strong> (no <em>that</em>, no <em>if</em>).<br><em>"Where do you live?"</em><br>→ <em>asked where I lived.</em><br>(Subject comes before verb.)'
)}
${trap('Never write <strong>"asked that where..."</strong> or <strong>"inquired that whether..."</strong>. Two connectors together are always wrong in SSC. Also prefer <strong>whether</strong> when <em>or not</em> is present or implied.')}

<h3 data-sec="Commands, Requests & Let">5. Commands, Requests &amp; <em>Let</em></h3>
${C('Imperative sentences have no explicit subject (<em>you</em> is implied). Replace the verb with <strong>to + V1</strong> (positive) or <strong>not to + V1</strong> (negative).')}
${T(
  ['Direct Pattern', 'Reporting Verb', 'Indirect Pattern', 'Example'],
  [
    ['Order / Command', 'ordered / commanded / told', 'RV + obj + to + V1', '"Call the first witness." → ordered to call the first witness.'],
    ['Request (please / kindly)', 'requested', 'RV + obj + to + V1', '"Please help me." → requested me to help him. (Drop please)'],
    ['Negative (Don’t + V1)', 'told / warned / forbade', 'not to + V1  OR  forbade + to + V1', '"Don’t speak loudly." → told not to speak loudly.'],
    ['Suggestion (Let us...)', 'suggested / proposed', 'that + we/they + should + V1', '"Let us go." → suggested that they should go.'],
    ['Permission (Let him...)', 'requested / wished / asked', 'to let + him + V1 / that he might', '"Let me in." → requested to let him in.'],
  ]
)}
${trap('With <strong>forbade</strong>, never use <em>not</em>: <em>"forbade him not to speak"</em> is a double-negative error. Correct: <em>"forbade him to speak"</em> or <em>"advised him not to speak"</em>.')}

<h3 data-sec="Exclamatory, Optative & Reverse Conversion">6. Exclamatory, Optative &amp; Reverse Conversion</h3>
${C('In recent SSC CGL Tier-1 and Tier-2 papers (2025–2026), nearly half the questions ask for <strong>Indirect → Direct</strong> reverse conversion with formal vocabulary (<em>languishing, entropic isolation, germinated</em>). Use the exact inverse backshift.')}
${MAP('Exclamatory &amp; Reverse-Check Shortcuts', `<svg viewBox="0 0 680 100" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exclamatory and Reverse Conversion">
  <rect x="10" y="12" width="210" height="74" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="115" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#991b1b">Exclamatory Clues</text>
  <text x="115" y="51" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">Hurrah! → with joy</text>
  <text x="115" y="65" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">Alas! → with sorrow</text>
  <text x="115" y="79" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">What a / How → very</text>

  <rect x="235" y="12" width="210" height="74" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.3"/>
  <text x="340" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#075985">Optative Clues</text>
  <text x="340" y="51" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">May God...! → prayed that</text>
  <text x="340" y="65" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">Long live...! → wished that</text>
  <text x="340" y="79" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">Good morning! → wished</text>

  <rect x="460" y="12" width="210" height="74" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="565" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#4c1d95">Indirect → Direct Scan</text>
  <text x="565" y="51" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">had + V3 → V2 / has+V3</text>
  <text x="565" y="65" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">were → are (if ongoing)</text>
  <text x="565" y="79" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" fill="#334155">could → can (modal shift)</text>
</svg>`, 'For Indirect → Direct, check whether the direct verb properly backshifts into the given indirect sentence.')}
${key('<strong>Fastest elimination trick:</strong> Never read all four options word-by-word. First scan ONLY the <strong>verb tense</strong> and <strong>time adverb</strong>. In 80% of SSC PYQs, that alone leaves 1 or 2 options.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Interrogative Reverse Conversion (SSC CGL Tier-2 2026)',
  'Convert to Direct Speech: <em>He inquired whether the boy’s name was Ahmed.</em>',
  '<em>whether</em> → Yes/No question; <em>was</em> → <em>is</em> (backshift reversed). Subject–verb inverts back to question order.<br><strong>Answer:</strong> He said, "Is the boy’s name Ahmed?"'
)}
${ex(
  '2. Imperative Command (SSC CGL Tier-2 2026)',
  'Convert to Indirect Speech: <em>"Call the first witness," said the judge.</em>',
  'Judicial command → reporting verb <em>commanded / ordered</em>; bare imperative <em>Call</em> → infinitive <em>to call</em>.<br><strong>Answer:</strong> The judge commanded them to call the first witness.'
)}
${ex(
  '3. Past Simple + Time Adverb (SSC CGL Tier-1 2025)',
  'Convert to Indirect Speech: <em>She said, "I was very tired yesterday."</em>',
  '1st person <em>I</em> → <em>she</em> (SON: Subject). <em>was</em> → <em>had been</em> (Past Simple to Past Perfect). <em>yesterday</em> → <em>the previous day / the day before</em>.<br><strong>Answer:</strong> She said that she had been very tired the previous day.'
)}
${ex(
  '4. Negative Imperative (SSC CGL Tier-1 2025)',
  'Convert to Indirect Speech: <em>Father said, "Don’t speak loudly."</em>',
  'Negative command → <em>not to + V1</em> (or <em>forbade + to + V1</em> without <em>not</em>).<br><strong>Answer:</strong> Father ordered/advised me not to speak loudly.'
)}
${ex(
  '5. Future Modal Statement (SSC CGL Tier-1 2025)',
  'Convert to Indirect Speech: <em>John said, "I shall return soon."</em>',
  'RV is past (<em>said</em>), so <em>I</em> → <em>he</em> and <em>shall</em> → <em>would</em> (not <em>should</em>, because it expresses simple future, not duty).<br><strong>Answer:</strong> John said that he would return soon.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Pre-Exam 60-Second Scan', [
  'Check Reporting Verb tense first: present/future RV = NO tense backshift.',
  'Universal truths, scientific facts, and proverbs keep simple present tense.',
  'Verify SON rule: 1st → Subject, 2nd → Object, 3rd → No change (preserve case).',
  'Backshift Past Simple (was/V2) → Past Perfect (had been/had+V3); stop at Past Perfect.',
  'Change <em>now→then, today→that day, yesterday→the previous day, tomorrow→the next day, this→that, here→there</em>.',
  'In indirect questions, force assertive order (<em>Subject + Verb</em>) and drop <em>do/does/did</em> and the question mark.',
  'Never pair two connectors (no <em>that whether</em>, no <em>that where</em>).',
  'With <em>forbade</em>, omit <em>not</em> (write <em>forbade to speak</em>).',
  'In Indirect → Direct, double-check by converting your chosen option back to indirect.',
])}
{{CTA}}`
