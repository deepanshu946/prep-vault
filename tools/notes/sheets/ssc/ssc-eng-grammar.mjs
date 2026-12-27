import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield SSC CGL Grammar revision sheet covering tenses, subject-verb agreement, modals, pronouns, adjectives, adverbs, conjunctions, prepositions, articles, and nouns with exam-day speed rules.',
  refs: ['Wren & Martin High School English Grammar', 'SP Bakshi Objective General English', 'SSC CGL PYQs 2017–2026 (575 tagged)'],
  scope: 'Tenses · Verbs & Modals · Adjectives & Adverbs · Conjunctions · Pronouns · Prepositions · Articles · Subject-Verb Agreement · Nouns',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '575 MCQs (Tenses: 355, Verbs & Modals: 43, Adj/Adv: 39, Conjunctions: 34, Pronouns: 32, Prepositions: 29)'],
  ['Focus', 'Error spotting, sentence improvement, fill-in-the-blanks, and cloze-test grammar cues'],
  ['Traps', 'No sooner...than vs hardly...when, since vs for, fewer vs less, who vs whom, collective noun agreement'],
])}

${MAP('SSC Grammar Concept Map', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="grm-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="38" width="110" height="44" rx="8" fill="#1e293b"/>
  <text x="65" y="57" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">GRAMMAR</text>
  <text x="65" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9">575 PYQs</text>

  <line x1="120" y1="50" x2="152" y2="26" stroke="#475569" stroke-width="1.5" marker-end="url(#grm-arr)"/>
  <line x1="120" y1="60" x2="152" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#grm-arr)"/>
  <line x1="120" y1="70" x2="152" y2="94" stroke="#475569" stroke-width="1.5" marker-end="url(#grm-arr)"/>

  <rect x="155" y="8" width="155" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="232" y="28" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="600">Tenses &amp; Modals (398)</text>

  <rect x="155" y="44" width="155" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="232" y="64" text-anchor="middle" fill="#14532d" font-size="10" font-weight="600">Core Structure (59)</text>

  <rect x="155" y="80" width="155" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="232" y="100" text-anchor="middle" fill="#78350f" font-size="10" font-weight="600">Modifiers &amp; Links (118)</text>

  <line x1="310" y1="24" x2="345" y2="24" stroke="#475569" stroke-width="1.2" marker-end="url(#grm-arr)"/>
  <line x1="310" y1="60" x2="345" y2="60" stroke="#475569" stroke-width="1.2" marker-end="url(#grm-arr)"/>
  <line x1="310" y1="96" x2="345" y2="96" stroke="#475569" stroke-width="1.2" marker-end="url(#grm-arr)"/>

  <rect x="348" y="8" width="320" height="32" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="508" y="28" text-anchor="middle" fill="#334155" font-size="9.5">12 Tenses · Conditionals · Sequence of Tenses · Modals · Infinitive/Gerund</text>

  <rect x="348" y="44" width="320" height="32" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="508" y="64" text-anchor="middle" fill="#334155" font-size="9.5">Nouns · Pronouns · Subject-Verb Agreement (SVA)</text>

  <rect x="348" y="80" width="320" height="32" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="508" y="100" text-anchor="middle" fill="#334155" font-size="9.5">Articles · Adjectives · Adverbs · Prepositions · Conjunctions</text>
</svg>`, 'Weightage reflects SSC CGL 2017–2026 tagged PYQs (575 total). Tenses alone account for over 61% of grammar items.')}

<h3 data-sec="Tenses">1. Tenses (355 PYQs — Highest Yield)</h3>
${C('SSC tests <b>time-marker recognition</b> and <b>sequence of tenses</b> more than definitions. Match the adverbial cue in the stem to the exact aspect immediately.')}

${MAP('Tense Timeline', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="grm-tl" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#334155"/>
    </marker>
  </defs>
  <line x1="28" y1="68" x2="652" y2="68" stroke="#334155" stroke-width="2.5" marker-end="url(#grm-tl)"/>
  <circle cx="130" cy="68" r="6" fill="#2563eb"/>
  <circle cx="265" cy="68" r="6" fill="#7c3aed"/>
  <circle cx="380" cy="68" r="6" fill="#16a34a"/>
  <circle cx="545" cy="68" r="6" fill="#ea580c"/>

  <text x="130" y="24" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Past Perfect</text>
  <text x="130" y="38" text-anchor="middle" fill="#475569" font-size="9">had + V3 (earlier past)</text>
  <line x1="130" y1="44" x2="130" y2="60" stroke="#2563eb" stroke-dasharray="3,2"/>

  <text x="265" y="24" text-anchor="middle" fill="#5b21b6" font-size="10" font-weight="700">Simple Past</text>
  <text x="265" y="38" text-anchor="middle" fill="#475569" font-size="9">V2 (yesterday, ago, in 1999)</text>
  <line x1="265" y1="44" x2="265" y2="60" stroke="#7c3aed" stroke-dasharray="3,2"/>

  <text x="380" y="96" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">Present Perfect</text>
  <text x="380" y="110" text-anchor="middle" fill="#475569" font-size="9">has/have + V3 (since/for, yet)</text>
  <line x1="380" y1="76" x2="380" y2="84" stroke="#16a34a" stroke-dasharray="3,2"/>

  <text x="545" y="96" text-anchor="middle" fill="#9a3412" font-size="10" font-weight="700">Future Perfect</text>
  <text x="545" y="110" text-anchor="middle" fill="#475569" font-size="9">will have + V3 (by next year)</text>
  <line x1="545" y1="76" x2="545" y2="84" stroke="#ea580c" stroke-dasharray="3,2"/>

  <rect x="366" y="42" width="28" height="16" rx="4" fill="#16a34a"/>
  <text x="380" y="53" text-anchor="middle" fill="#fff" font-size="8" font-weight="700">NOW</text>
  <path d="M 136 68 Q 198 48 259 68" fill="none" stroke="#2563eb" stroke-width="1.4"/>
  <text x="198" y="54" text-anchor="middle" fill="#1e40af" font-size="8">1st action → 2nd</text>
</svg>`, 'Always anchor the earlier of two past actions in Past Perfect (had + V3) and the later in Simple Past (V2).')}

${T(
  ['Tense / Structure', 'Key Time Markers', 'SSC Rule / Formula'],
  [
    ['Simple Present', 'always, daily, usually, often, rarely', 'Sub + V1/V5 (universal truths, habits, timetables)'],
    ['Present Continuous', 'now, at present, currently, look!', 'is/am/are + V-ing (never with stative verbs: know, own, love)'],
    ['Present Perfect', 'just, already, yet, ever, so far, recently', 'has/have + V3 (no definite past time word like yesterday)'],
    ['Present Perf. Cont.', 'since + point, for + duration (ongoing)', 'has/have been + V-ing (for stative verbs use has/have + V3)'],
    ['Simple Past', 'yesterday, last night, ago, in 2015', 'Sub + V2 (also after: It is high time + Sub + V2)'],
    ['Past Perfect', 'before, after, by the time (2 past events)', 'had + V3 for earlier action; V2 for later action'],
    ['Future Perfect', 'by next year, by tomorrow, by 5 PM', 'will/shall + have + V3'],
  ]
)}

${bento(
  span(6, F('Conditionals (Type 1, 2, 3)', 'Type 1: If + V1 → will + V1<br/>Type 2: If + were/V2 → would + V1<br/>Type 3: If + had + V3 → would have + V3', 'Never put will/would inside the if-clause.')),
  span(6, F('Since vs For', '<b>Since</b> = point of time (2020, Monday, childhood)<br/><b>For</b> = duration (3 years, two hours, a long time)', 'Since + Simple Past clause is paired with Present Perfect.'))
)}

${key('<b>Stative verbs</b> (know, believe, understand, belong, seem, hate, love, possess) do not normally take the continuous <i>-ing</i> form. Write <i>"I have known him since 2020"</i>, not <i>"I have been knowing him"</i>.')}
${trap('<b>"It is time / It is high time / It is about time"</b> takes <b>Simple Past (V2)</b>, e.g., <i>"It is high time we started preparing"</i> — NOT <i>"should start"</i> or <i>"start"</i>.')}

<h3 data-sec="Verbs & Modals">2. Verbs &amp; Modals (43 PYQs)</h3>
${C('Master bare infinitive triggers, gerund triggers, and modal perfects. These dominate both error-spotting and cloze-test blanks.')}

${T(
  ['Category', 'Rule', 'Exam Examples'],
  [
    ['Bare Infinitive (V1)', 'After let, make (active), bid, see, hear, watch, had better, would rather', 'She made him <b>cry</b>. / You had better <b>leave</b> now.'],
    ['To + V1 (Full Infinitive)', 'After passive make, want, agree, decide, promise, refuse, manage', 'He was made <b>to wait</b>.'],
    ['Gerund (V-ing)', 'After enjoy, avoid, mind, finish, suggest, admit, deny, look forward to, used to (be used to)', 'I am looking forward to <b>meeting</b> you.'],
    ['Modal + have + V3', 'Past deduction / regret / unfulfilled ability', 'He <b>should have told</b> me. / She <b>must have missed</b> the train.'],
    ['Needn’t / Dare not', 'As modals: take bare V1, no -s in 3rd person singular', 'He <b>need not worry</b>. (NOT needs not)'],
  ]
)}

${trap('<b>Confusing verb pairs:</b> <i>lie (recline) – lay – lain</i> vs <i>lay (place) – laid – laid</i>; <i>rise (go up) – rose – risen</i> vs <i>raise (lift) – raised – raised</i>; <i>hang (execute) – hanged – hanged</i> vs <i>hang (suspend) – hung – hung</i>.')}

<h3 data-sec="Subject-Verb Agreement">3. Subject-Verb Agreement (14 PYQs)</h3>
${C('A verb must agree with its <b>true grammatical subject</b>, never with the nearest noun inside a prepositional phrase or parenthetical modifier.')}

${MAP('SVA Proximity vs First-Subject Rule', `<svg viewBox="0 0 680 104" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="12" y="12" width="318" height="80" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="171" y="32" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">1st Subject Controls Verb</text>
  <text x="171" y="51" text-anchor="middle" fill="#334155" font-size="9.5">as well as · along with · together with</text>
  <text x="171" y="66" text-anchor="middle" fill="#334155" font-size="9.5">in addition to · accompanied by · besides</text>
  <text x="171" y="82" text-anchor="middle" fill="#1d4ed8" font-size="9" font-weight="600">The captain, with his crew, IS ready.</text>

  <rect x="350" y="12" width="318" height="80" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="509" y="32" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">Nearest Subject Controls Verb</text>
  <text x="509" y="51" text-anchor="middle" fill="#334155" font-size="9.5">neither...nor · either...or</text>
  <text x="509" y="66" text-anchor="middle" fill="#334155" font-size="9.5">not only...but also · or / nor</text>
  <text x="509" y="82" text-anchor="middle" fill="#b91c1c" font-size="9" font-weight="600">Neither the teacher nor the students ARE here.</text>
</svg>`, 'Two rules solve over 70% of SSC subject-verb agreement questions.')}

${PTS('High-Yield SVA Rules', [
  '<b>Each, every, either, neither, everyone, someone, nobody, much, one of the + plural noun</b> → always take a <b>singular verb</b>.',
  '<b>A number of</b> + plural noun → <b>plural verb</b>; <b>The number of</b> + plural noun → <b>singular verb</b>.',
  '<b>Many a</b> + singular noun → <b>singular verb</b>; <b>A great many</b> + plural noun → <b>plural verb</b>.',
  '<b>Collective nouns</b> (jury, committee, team): singular when acting as one unit; plural when divided in opinion.',
])}

<h3 data-sec="Nouns & Pronouns">4. Nouns &amp; Pronouns (45 PYQs)</h3>
${bento(
  span(6, VS(
    'Uncountable Nouns (Singular only)',
    ['Information, advice, furniture, luggage, baggage, scenery, poetry, machinery, equipment, traffic, news, bread.', 'No plural <i>-s</i>, no <i>a/an</i>. Use <i>a piece of advice / information</i>.'],
    'Always Plural Nouns',
    ['Scissors, trousers, spectacles, tongs, tweezers, savings, congratulations, proceeds, premises, assets.', 'Use <i>a pair of scissors IS</i> vs <i>scissors ARE</i>.']
  )),
  span(6, VS(
    'Pronoun Order',
    ['Good/neutral context: <b>2–3–1</b> (You, he, and I).', 'Negative/guilt/confession context: <b>1–2–3</b> (I, you, and he).'],
    'Relative Pronouns',
    ['<b>Who</b> = subject (he/she); <b>Whom</b> = object (him/her).', '<b>Which</b> = things/clauses; <b>That</b> = after superlatives, all, only, none, same.']
  ))
)}

${key('After <b>prepositions</b> (between, except, for, of) and <b>let</b>, always use the <b>objective case</b>: <i>"Between you and <b>me</b>"</i> (NOT <i>you and I</i>).')}

<h3 data-sec="Adjectives & Adverbs">5. Adjectives &amp; Adverbs (39 PYQs)</h3>
${T(
  ['Pair / Rule', 'Correct Usage', 'Exam Trap'],
  [
    ['Fewer vs Less', '<b>Fewer</b> = countable (fewer books); <b>Less</b> = uncountable (less water)', 'Use <i>less</i> for time/money/distance as a single unit.'],
    ['Elder vs Older', '<b>Elder/eldest</b> = family bloodline (never with <i>than</i>); <b>Older</b> = general age', 'My <i>older</i> brother is taller <i>than</i> me (or <i>elder</i> brother, no <i>than</i>).'],
    ['Farther vs Further', '<b>Farther</b> = physical distance; <b>Further</b> = additional / next', 'No <i>further</i> delay. / Delhi is <i>farther</i>.'],
    ['Latin Comparatives', 'senior, junior, superior, inferior, prior, prefer → take <b>to</b>', 'Never use <i>more senior</i> or <i>senior than</i>.'],
    ['Hard vs Hardly', '<b>Hard</b> = with effort; <b>Hardly/scarcely</b> = barely (already negative)', 'Never add <i>not</i> with hardly, seldom, rarely, barely.'],
    ['Inversion with Adverbs', 'Never / Seldom / Hardly / No sooner at start → <b>Aux + Sub + Verb</b>', '<i>Never have I</i> seen this. (NOT Never I have)'],
  ]
)}

<h3 data-sec="Conjunctions">6. Conjunctions (34 PYQs)</h3>
${C('SSC loves correlative conjunction pairs — always check both halves of the pair and parallelism of parts of speech.')}
${T(
  ['Correlative Pair', 'Structure / Note', 'Wrong Pair Trap'],
  [
    ['No sooner ... than', 'No sooner + <b>had/did</b> + Sub + V3/V1 ... <b>than</b>', 'Using <i>when</i> or <i>then</i> instead of <i>than</i>'],
    ['Hardly / Scarcely ... when', 'Hardly + <b>had</b> + Sub + V3 ... <b>when/before</b>', 'Using <i>than</i> instead of <i>when</i>'],
    ['Both ... and', 'Always positive; takes plural verb', 'Using <i>both ... as well as</i> or negative <i>not</i>'],
    ['Not only ... but also', 'Strictly parallel grammar on both sides', 'Misplacing <i>not only</i> before the verb'],
    ['Lest ... should', 'Always followed by <b>should</b> (no <i>not</i>)', 'Writing <i>lest ... will not</i>'],
    ['Although / Though ... yet', 'Followed by <b>yet</b> or a comma (never <i>but</i>)', 'Writing <i>although ... but</i>'],
  ]
)}

<h3 data-sec="Prepositions & Articles">7. Prepositions &amp; Articles (45 PYQs)</h3>
${MAP('Preposition At / On / In Pyramid', `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <polygon points="160,12 40,100 280,100" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <line x1="120" y1="41" x2="200" y2="41" stroke="#0284c7" stroke-width="1"/>
  <line x1="80" y1="71" x2="240" y2="71" stroke="#0284c7" stroke-width="1"/>
  <text x="160" y="33" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">AT</text>
  <text x="160" y="61" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">ON</text>
  <text x="160" y="90" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="700">IN</text>

  <text x="310" y="33" fill="#1e293b" font-size="10"><tspan font-weight="700">AT (Point):</tspan> at 5 PM, at noon, at night, at the door, at the bus stop</text>
  <text x="310" y="61" fill="#1e293b" font-size="10"><tspan font-weight="700">ON (Surface / Day):</tspan> on Monday, on 15 Aug, on the table, on duty</text>
  <text x="310" y="90" fill="#1e293b" font-size="10"><tspan font-weight="700">IN (Enclosed / Period):</tspan> in May, in 2026, in the morning, in India</text>
</svg>`, 'Use beside (next to) vs besides (in addition to); between (two) vs among (three or more); across (from one side to the other) vs through (inside a tunnel/forest).')}

${bento(
  span(6, F('Fixed Prepositions (High Yield)', 'abide <b>by</b> · abstain <b>from</b> · accuse <b>of</b> · accustomed <b>to</b><br/>blind <b>in</b> (eye) / <b>to</b> (fault) · congratulate <b>on</b> · consist <b>of</b><br/>die <b>of</b> (disease) / <b>from</b> (cause) · good <b>at</b> · insist <b>on</b>', 'Zero preposition after: discuss, describe, comprise, order, enter (place), attack, resemble, await.')),
  span(6, F('Articles: A / An / The', '<b>Sound</b> decides a/an: <i>a university, an hour, an MLA, a one-eyed man</i>.<br/><b>The</b>: unique objects, superlatives, rivers/oceans, mountain ranges, newspapers, ordinal numbers (the first).', 'Zero article before: languages, sports, meals (general), abstract nouns (general), uncountable nouns (general).'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Correlative Conjunction (SSC CGL 2025 Pattern)', 'No sooner had the verdict been announced ___ the gallery erupted in applause.', '<b>than</b>. <i>No sooner</i> always pairs with <b>than</b> (never <i>when</i> or <i>then</i>). Notice the inverted past perfect: <i>had + subject + V3</i>.')}
${ex('2. Future Perfect Tense (SSC CGL 2025 Pattern)', 'By next year, she ___ completed her research.', '<b>will have</b>. The time marker <i>"By next year"</i> signals completion before a future point, which requires Future Perfect: <b>will have + V3</b>.')}
${ex('3. Relative Pronoun (SSC CGL 2025 Pattern)', 'The manuscript was replete with obscure references, many of ___ baffled reviewers.', '<b>which</b>. After a preposition (<i>of</i>) referring to things (<i>references</i>), use <b>which</b> (never <i>that</i> or <i>who</i>).')}
${ex('4. Articles (SSC CGL 2025 Pattern)', 'While ___ notion of progress remains central to modern discourse, ___ definition of what constitutes true advancement varies significantly.', '<b>the, the</b>. Both nouns are made specific/definite by the <i>of</i>-phrases following them (<i>notion of progress</i>, <i>definition of what constitutes...</i>).')}
${ex('5. Subject-Verb Agreement &amp; Error Spotting', 'Neither the manager nor his assistants (a) / was able to resolve (b) / the issue on time. (c) / No error (d)', 'Error in <b>(b)</b>. With <i>neither...nor</i>, the verb agrees with the nearer subject (<i>assistants</i>, plural) → replace <i>was</i> with <b>were</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before submitting any Grammar MCQ', [
  '<b>Scan time markers first</b> (yesterday, since, for, by next year, already, yet) to lock the tense.',
  '<b>Strip prepositional phrases</b> to expose the true subject for SVA.',
  '<b>Verify conjunction pairs</b> (no sooner–than, hardly–when, lest–should, although–yet, both–and).',
  '<b>Check article sound, not spelling</b> (a university, an hour, an honest man).',
  '<b>Watch for redundant prepositions</b> (never <i>discuss about</i>, <i>comprise of</i>, <i>return back</i>, <i>repeat again</i>).',
  '<b>Confirm inversion</b> after starting negative adverbs (<i>Never have I, Seldom does he, Hardly had we</i>).',
])}
{{CTA}}`
