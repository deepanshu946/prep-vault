import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC Sentence Improvement (546 PYQs) by spotting the 8 recurring grammar-and-usage traps in under 15 seconds — from Latin comparatives and redundant prepositions to conditionals, modals, and correlative pairs.',
  refs: ['Wren & Martin – High School English Grammar', 'SP Bakshi – Objective General English', 'SSC CGL PYQs 2017–2026'],
  scope: 'Phrase replacement (524), Sentence correction (17), Selecting the correct sentence (5)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '546 total — Phrase replacement (524), Sentence correction (17), Correct sentence (5).'],
  ['High-Yield Focus', 'Preposition/adverb traps, comparative degree, redundant words, verb patterns, conditionals, and fixed idioms.'],
  ['#1 Exam Trap', 'Choosing an option that sounds "natural" in speech but breaks a strict rule (e.g., <i>junior than</i>, <i>discussed about</i>, <i>more better</i>).'],
])}

${MAP('Sentence Improvement Blueprint — 4 Error Families', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="si-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Sentence Improvement</text>

  <line x1="270" y1="46" x2="85" y2="78" stroke="#475569" stroke-width="1.6" marker-end="url(#si-arr)"/>
  <line x1="315" y1="46" x2="255" y2="78" stroke="#475569" stroke-width="1.6" marker-end="url(#si-arr)"/>
  <line x1="365" y1="46" x2="425" y2="78" stroke="#475569" stroke-width="1.6" marker-end="url(#si-arr)"/>
  <line x1="410" y1="46" x2="595" y2="78" stroke="#475569" stroke-width="1.6" marker-end="url(#si-arr)"/>

  <rect x="10" y="80" width="150" height="62" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="85" y="102" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">1. Grammar Core</text>
  <text x="85" y="119" text-anchor="middle" fill="#334155" font-size="10">Tenses, Conditionals</text>
  <text x="85" y="133" text-anchor="middle" fill="#334155" font-size="10">Modals, S–V Agreement</text>

  <rect x="180" y="80" width="150" height="62" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="255" y="102" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">2. Word &amp; Preposition</text>
  <text x="255" y="119" text-anchor="middle" fill="#334155" font-size="10">Fixed Prepositions</text>
  <text x="255" y="133" text-anchor="middle" fill="#334155" font-size="10">No-Preposition Verbs</text>

  <rect x="350" y="80" width="150" height="62" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="425" y="102" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">3. Modifiers &amp; Degree</text>
  <text x="425" y="119" text-anchor="middle" fill="#334155" font-size="10">Comparatives, Latin -ior</text>
  <text x="425" y="133" text-anchor="middle" fill="#334155" font-size="10">too...to vs so...that</text>

  <rect x="520" y="80" width="150" height="62" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="595" y="102" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="700">4. Style &amp; Concision</text>
  <text x="595" y="119" text-anchor="middle" fill="#334155" font-size="10">Redundancy, Nouns</text>
  <text x="595" y="133" text-anchor="middle" fill="#334155" font-size="10">Parallelism &amp; Idioms</text>
</svg>`, 'Every SSC CGL Sentence Improvement question targets one of these four pillars. Scan the underlined segment left-to-right against them.')}

<h3 data-sec="1. 15-Second Elimination Protocol">1. 15-Second Elimination Protocol</h3>
${C('Never substitute all four options into the sentence one by one blindly. First diagnose <b>what part of speech or clause</b> is highlighted, then eliminate grammatically broken options before checking meaning.')}
${STEPS('Fast-Track Method', [
  ['Read the whole sentence once', 'Flag the <b>tense</b> of the surrounding clause, the <b>subject number</b>, and any <b>trigger words</b> (<i>than, to, if, since, although, neither</i>).'],
  ['Check the "No Improvement" baseline', 'Ask: is there a genuine grammar/usage error, or only a stylistic preference? Do <b>not</b> over-correct a valid sentence.'],
  ['Hunt the 4 classic culprits', 'Redundant words (<i>discuss about</i>), wrong preposition (<i>junior than</i>), double degree (<i>more better</i>), modal + <i>to</i> (<i>should to leave</i>).'],
  ['Compare remaining 2 options', 'Pick the option that is <b>grammatically exact, concise, and preserves original meaning</b>. Avoid unnecessary wordiness or tense shifts.'],
])}

${MAP('Option-Elimination Decision Flow', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="si-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="118" height="52" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
  <text x="67" y="56" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">1. Trigger Word?</text>
  <text x="67" y="72" text-anchor="middle" fill="#475569" font-size="9.5">if / than / prefer / too</text>
  <line x1="126" y1="60" x2="148" y2="60" stroke="#64748b" stroke-width="1.5" marker-end="url(#si-fl)"/>

  <rect x="150" y="34" width="118" height="52" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="209" y="56" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">2. Verb + Prep?</text>
  <text x="209" y="72" text-anchor="middle" fill="#475569" font-size="9.5">Check redundancy</text>
  <line x1="268" y1="60" x2="290" y2="60" stroke="#64748b" stroke-width="1.5" marker-end="url(#si-fl)"/>

  <rect x="292" y="34" width="118" height="52" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
  <text x="351" y="56" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">3. Tense &amp; Modal?</text>
  <text x="351" y="72" text-anchor="middle" fill="#475569" font-size="9.5">No modal + to/V-ed</text>
  <line x1="410" y1="60" x2="432" y2="60" stroke="#64748b" stroke-width="1.5" marker-end="url(#si-fl)"/>

  <rect x="434" y="34" width="118" height="52" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="493" y="56" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">4. Noun &amp; Degree?</text>
  <text x="493" y="72" text-anchor="middle" fill="#475569" font-size="9.5">Countable / no double</text>
  <line x1="552" y1="60" x2="574" y2="60" stroke="#64748b" stroke-width="1.5" marker-end="url(#si-fl)"/>

  <rect x="576" y="34" width="96" height="52" rx="8" fill="#1e293b"/>
  <text x="624" y="56" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Pick Best</text>
  <text x="624" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">or No Improv.</text>
</svg>`, 'Walk left-to-right through these four checks; most SSC questions fall at Step 1 or Step 2.')}

<h3 data-sec="2. Redundancy &amp; Transitive Verb Traps">2. Redundancy &amp; Transitive Verb Traps</h3>
${C('SSC loves inserting an unnecessary preposition after a <b>direct transitive verb</b> or doubling a meaning inside a phrase. Memorize the exact "zero-preposition" verb list and classic redundant phrases.')}
${T(['Wrong (Redundant)', 'Correct (Crisp)', 'Rule / Note'], [
  ['<b>discussed about</b> the issue', '<b>discussed</b> the issue', '<i>Discuss</i> is transitive — never takes <i>about</i>'],
  ['<b>described about</b> the scene', '<b>described</b> the scene', 'No <i>about</i> after <i>describe</i>'],
  ['<b>ordered for</b> a cup of tea', '<b>ordered</b> a cup of tea', 'As a verb, <i>order</i> takes no <i>for</i> (but <i>place an order for</i>)'],
  ['<b>entered into</b> the room', '<b>entered</b> the room', 'Physical entry = no <i>into</i> (<i>enter into an agreement</i> is valid)'],
  ['<b>comprises of</b> five chapters', '<b>comprises</b> five chapters', '<i>Consists of</i> = <i>comprises</i> (no <i>of</i>)'],
  ['<b>resembles to / with</b> his father', '<b>resembles</b> his father', 'Zero preposition after <i>resemble</i>'],
  ['<b>return back</b> / <b>repeat again</b>', '<b>return</b> / <b>repeat</b>', 'Prefix <i>re-</i> already means <i>back / again</i>'],
  ['<b>in details</b>', '<b>in detail</b>', 'Fixed idiom — singular <i>detail</i>'],
  ['heavy <b>rain falls</b>', 'heavy <b>rainfall</b>', 'Standard compound uncountable noun'],
  ['<b>cousin brother / sister</b>', '<b>cousin</b>', '<i>Cousin</i> never takes <i>brother</i> or <i>sister</i>'],
])}
${trap('In <i>They discussed the problem in details</i>, the error is NOT the verb — it is the plural <b>details</b>. Always read to the very end of the underlined phrase.')}

<h3 data-sec="3. Preposition &amp; Confusable Word Traps">3. Preposition &amp; Confusable Word Traps</h3>
${C('A single letter (<i>beside</i> vs <i>besides</i>) or a wrong preposition (<i>junior than</i> vs <i>junior to</i>) accounts for over a quarter of phrase-replacement PYQs.')}
${VS('Beside vs Besides', '<b>Beside</b> = next to / at the side of.<br><i>Tom was standing <b>beside</b> the poster.</i>', '<b>Besides</b> = in addition to / apart from.<br><i><b>Besides</b> English, he speaks Hindi.</i>')}
${T(['Confusable Pair', 'Usage A', 'Usage B'], [
  ['<b>Between / Among</b>', '<b>Between</b>: two items (or distinct mutual relations)', '<b>Among</b>: more than two items'],
  ['<b>Since / For</b>', '<b>Since</b>: point of time (<i>since 2019, Monday</i>)', '<b>For</b>: duration (<i>for 5 years, two hours</i>)'],
  ['<b>In / Into</b>', '<b>In</b>: static position inside', '<b>Into</b>: motion from outside to inside'],
  ['<b>Prefer ... to / than</b>', '<b>Prefer X to Y</b> (nouns/gerunds)', '<b>Prefer to V1 rather than V1</b> (infinitives)'],
  ['<b>Die of / from</b>', '<b>Die of</b> a disease, hunger, grief', '<b>Die from</b> a wound, overwork, accident'],
  ['<b>Good at / in</b>', '<b>Good at</b> a skill/subject (<i>good at Maths</i>)', 'Never <i>good in</i> a subject'],
  ['<b>Prevent / Stop from</b>', '<i>prevent someone <b>from</b> doing</i>', 'Never <i>prevent someone to do</i>'],
  ['<b>Accused of / Charged with</b>', '<i>accused <b>of</b> theft</i>', '<i>charged <b>with</b> murder</i>'],
])}
${key('When comparing two gerunds, use <b>to</b>: <i>I prefer reading <b>to</b> watching TV.</i> When comparing two bare infinitives, use <b>rather than</b>: <i>I prefer to read <b>rather than</b> watch TV.</i>')}

<h3 data-sec="4. Comparatives, Latin -ior &amp; Degree Traps">4. Comparatives, Latin -ior &amp; Degree Traps</h3>
${C('SSC repeatedly tests three degree errors: <b>double comparatives</b>, <b>Latin adjectives ending in -ior</b>, and the <b>too...to vs so...that</b> substitution.')}
${bento(
  span(6, F('Latin Comparatives (-ior)', '$$\\text{junior, senior, superior, inferior, prior, anterior, posterior} + \\mathbf{to}$$', 'Never use <i>than</i> or <i>more/most</i> with these adjectives.')),
  span(6, F('Double Comparative Ban', '$$\\cancel{\\text{more better}} \\rightarrow \\mathbf{better},\\quad \\cancel{\\text{most tallest}} \\rightarrow \\mathbf{tallest}$$', 'Never stack <i>more/most</i> on top of <i>-er/-est</i>.'))
)}

${MAP('Degree &amp; Correlative Pattern Map', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="10" y="14" width="210" height="98" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="115" y="36" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">too + Adj + to + V1</text>
  <text x="115" y="56" text-anchor="middle" fill="#334155" font-size="10.5">Negative result implied</text>
  <text x="115" y="76" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">He is too weak to lift it.</text>
  <text x="115" y="96" text-anchor="middle" fill="#dc2626" font-size="9.5">✗ so weak to lift it</text>

  <rect x="235" y="14" width="210" height="98" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
  <text x="340" y="36" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">so + Adj + that + Clause</text>
  <text x="340" y="56" text-anchor="middle" fill="#334155" font-size="10.5">Requires subject + verb</text>
  <text x="340" y="76" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">so weak that he cannot lift it</text>
  <text x="340" y="96" text-anchor="middle" fill="#166534" font-size="9.5">✓ matches negative meaning</text>

  <rect x="460" y="14" width="210" height="98" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="565" y="36" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">Adj + enough + to + V1</text>
  <text x="565" y="56" text-anchor="middle" fill="#334155" font-size="10.5">Positive sufficiency</text>
  <text x="565" y="76" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">strong enough to lift it</text>
  <text x="565" y="96" text-anchor="middle" fill="#dc2626" font-size="9.5">✗ enough strong to lift it</text>
</svg>`, 'Keep the three adjective-infinitive pairs straight: too...to (negative), so...that (clause), Adj + enough + to (positive).')}

${key('<b>Non-gradable adjectives</b> like <i>unique, perfect, ideal, complete, universal, eternal, dead, round</i> do NOT take <i>more, most,</i> or <i>very</i>. Write <i>unique</i>, not <i>more unique</i>.')}

<h3 data-sec="5. Modals, Infinitives, Conditionals &amp; Tense Sequence">5. Modals, Infinitives, Conditionals &amp; Tense Sequence</h3>
${C('Verb-form errors are usually instant giveaways once you spot a <b>modal auxiliary</b>, an <b>if-clause</b>, or a <b>time marker</b>.')}
${T(['Structure / Rule', 'Formula', 'Exam Example (Wrong → Right)'], [
  ['Modal + Bare Infinitive', '<b>modal + V1</b> (no <i>to</i>)', '<i>should to leave</i> → <b>should leave</b>'],
  ['Had better / Would rather', '<b>had better + V1</b> (no <i>to</i>)', '<i>had better to go</i> → <b>had better go</b>'],
  ['Type 1 Conditional', '<b>If + present, will + V1</b>', '<i>If you will run, you catch</i> → <b>If you run, you will catch</b>'],
  ['Type 2 Conditional', '<b>If + were/V2, would + V1</b>', '<i>If I was a bird, I would fly</i> → <b>If I were a bird...</b>'],
  ['Type 3 Conditional', '<b>If + had + V3, would have + V3</b>', '<i>If he would have studied...</i> → <b>If he had studied...</b>'],
  ['It is high time', '<b>It is high time + S + V2</b>', '<i>high time we start</i> → <b>high time we started</b>'],
  ['Lest ... should', '<b>lest + S + should + V1</b> (no <i>not</i>)', '<i>lest he should not fail</i> → <b>lest he should fail</b>'],
  ['Look forward to / Used to', '<b>be used to / look forward to + V-ing</b>', '<i>look forward to meet</i> → <b>look forward to meeting</b>'],
])}
${trap('In <i>Come quickly if you will catch the train</i>, the <b>if</b>-clause should never take <i>will</i> for simple future purpose. Replace with <b>if you want to catch</b> (or <i>if you are to catch</i>).')}

<h3 data-sec="6. Correlative Conjunctions &amp; Parallelism">6. Correlative Conjunctions &amp; Parallelism</h3>
${C('Paired conjunctions must appear with their exact partner and join <b>grammatically identical structures</b> (noun with noun, V-ing with V-ing, clause with clause).')}
${MATRIX([
  ['Not only ... but also', 'Join equal parts of speech; verb agrees with the <b>nearer subject</b>.'],
  ['No sooner ... than', 'Use <b>than</b> (NOT <i>when/then</i>). Inversion: <i>No sooner had he arrived than...</i>'],
  ['Hardly / Scarcely ... when', 'Use <b>when</b> (NOT <i>than</i>). Inversion: <i>Hardly had he left when...</i>'],
  ['Neither ... nor / Either ... or', 'Verb agrees with the <b>subject closer to the verb</b>.'],
  ['Although / Though ... yet', 'Use <b>yet</b> or a comma — <b>NEVER <i>but</i></b>.'],
  ['Both ... and', 'Always pair with <b>and</b> (never <i>as well as</i>); avoid with negatives.'],
])}

${MAP('Verb-Agreement Rule for Paired Subjects', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="12" y="14" width="320" height="68" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="172" y="36" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">Nearest-Subject Rule</text>
  <text x="172" y="54" text-anchor="middle" fill="#334155" font-size="10">Either...or, Neither...nor, Not only...but also</text>
  <text x="172" y="70" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Neither the teacher nor the students are here.</text>

  <rect x="348" y="14" width="320" height="68" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
  <text x="508" y="36" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">First-Subject Rule</text>
  <text x="508" y="54" text-anchor="middle" fill="#334155" font-size="10">as well as, along with, together with, besides</text>
  <text x="508" y="70" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">The teacher, along with the students, is here.</text>
</svg>`, 'Compare the two agreement rules side-by-side: correlative pairs look at the nearest subject; additive phrases look back at the first subject.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. SSC CGL 2026 — Confusable Prepositions (Sentence Correction)',
  'Tom was standing <b>besides</b> the schoolhouse poster, when the bell rang <b>towards</b> him.',
  '<b>Error:</b> <i>besides</i> means "in addition to", not "next to". Use <b>beside</b> for physical location. Also, a bell rings <i>around/near/for</i> someone, not <i>towards</i> him.<br><b>Answer:</b> Replace with <b>beside the schoolhouse poster, when the bell rang near/for him</b>.')}

${ex('2. SSC CGL 2025 — Double Comparative',
  'The book is <b>more better than</b> the previous one.',
  '<b>Error:</b> <i>better</i> is already the comparative form of <i>good</i>. Adding <i>more</i> creates a double comparative.<br><b>Answer:</b> <b>better than</b>.')}

${ex('3. SSC CGL 2025 — Modal + Bare Infinitive',
  'He suggested that we <b>should to leave early.</b>',
  '<b>Error:</b> A modal auxiliary (<i>should, must, can, may</i>) is always followed by the bare infinitive (<b>V1</b>) without <i>to</i>.<br><b>Answer:</b> <b>should leave early.</b>')}

${ex('4. SSC CGL 2025 — Latin Comparative &amp; Prefer',
  '(a) He is <b>junior than</b> me in service.<br>(b) He prefers <b>tea than coffee in the morning</b>.',
  '<b>Error:</b> Both <i>junior</i> (Latin <i>-ior</i> adjective) and <i>prefer</i> (comparing two nouns) take the preposition <b>to</b>, never <i>than</i>.<br><b>Answer:</b> (a) <b>junior to</b> me &nbsp;|&nbsp; (b) <b>tea to coffee in the morning</b>.')}

${ex('5. SSC CGL 2025 — Redundant Preposition &amp; Noun Idiom',
  '(a) They <b>discussed about</b> the issue for hours.<br>(b) They <b>discussed the problem in details.</b>',
  '<b>Error:</b> (a) <i>discuss</i> is a transitive verb and never takes <i>about</i>. (b) The fixed prepositional idiom is <b>in detail</b> (singular).<br><b>Answer:</b> (a) <b>discussed</b> the issue &nbsp;|&nbsp; (b) <b>discussed the problem in detail.</b>')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Final 60-Second Exam Scan', [
  '<b>Transitive verbs (no prep):</b> discuss, describe, order, enter, comprise, resemble, reach, await, stress, emphasize.',
  '<b>Latin comparatives + prefer:</b> junior/senior/superior/inferior/prior/prefer → always <b>to</b> (never <i>than</i>).',
  '<b>Degree bans:</b> no double comparative (<i>more better</i>), no grading of absolutes (<i>more unique, very perfect</i>).',
  '<b>Modals &amp; bare infinitive:</b> never put <i>to</i> after <i>should, must, can, may, had better, would rather</i>.',
  '<b>Conditionals:</b> never put <i>will/would</i> inside the <i>if</i>-clause for standard Type 1/2/3 sentences.',
  '<b>Correlative pairs:</b> <i>no sooner...than</i>, <i>hardly...when</i>, <i>although...yet</i>, <i>lest...should</i> (no <i>not</i>).',
  '<b>Fixed idioms:</b> <i>in detail</i> (not details), <i>rainfall</i> (not rain falls), <i>too weak to</i> / <i>so weak that</i>.',
  '<b>No Improvement check:</b> never change a grammatically sound sentence just to make it sound fancier.',
])}
{{CTA}}`
