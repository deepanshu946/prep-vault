// GATE XL General Aptitude Ch 03: Verbal Aptitude
// Build and lint: node tools/notes/build_sheet.mjs apt/verbal --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/apt-verbal.mjs'

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete high-yield revision for GATE XL General Aptitude Verbal Aptitude: subject–verb agreement, tenses, conditionals, modifiers, prepositions, articles, voice, speech, vocabulary, analogies, idioms, para-jumbles, and reading comprehension.',
  refs: ['GATE GA Syllabus · Verbal Aptitude', 'GATE XL PYQs (2016–2026)'],
  scope: 'grammar & usage · tenses & conditionals · voice & speech · vocabulary & analogies · reading comprehension.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (2–3 Qs / paper)'],
  ['PYQ Split', 'Grammar & Vocab 74% (17) · Comprehension 26% (6)'],
  ['Format', '100% MCQ (1-mark & 2-mark)'],
  ['Syllabus', 'GATE GA · Verbal Aptitude'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Strong grammar rules anchor sentence correction, precise vocabulary drives analogies and blanks, and scope checks solve reading comprehension.')}

${h3(1, 'Subject–Verb Agreement (SVA)')}
${C(`<p>A verb must agree with its <b>true grammatical subject</b> in number and person — never with a noun trapped inside a modifying phrase between them.</p>`)}
${DEF('Core SVA Principle', `Strip away parenthetical phrases introduced by <i>along with, together with, as well as, in addition to, accompanied by, besides</i>. The verb always matches the <b>first subject</b>.`)}
${T('High-Frequency SVA Rules & Traps',
  ['Pattern', 'Verb Number', 'GATE-Style Example'],
  [
    ['<b>A, along with / as well as B</b>', 'Matches <b>A</b>', 'The President, along with the ministers, <b>is</b> visiting.'],
    ['<b>Either A or B / Neither A nor B</b>', 'Matches <b>nearest (B)</b>', 'Neither the teacher nor the students <b>were</b> present.'],
    ['<b>Each / Every / Anyone / Nobody</b>', 'Always <b>singular</b>', 'Each of the samples <b>has</b> been labelled.'],
    ['<b>A number of + plural noun</b>', '<b>Plural</b> verb', 'A number of genes <b>are</b> expressed.'],
    ['<b>The number of + plural noun</b>', '<b>Singular</b> verb', 'The number of errors <b>is</b> small.'],
    ['<b>Collective noun</b> (team, jury)', 'Singular (unit) / Plural (split)', 'The committee <b>has</b> submitted its report.'],
    ['<b>Measurements / Sums / Titles</b>', 'Always <b>singular</b>', 'Five kilometres <b>is</b> a long walk.'],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Inverted Sentences', `<p>In sentences starting with <b>There is/are</b> or <b>Here comes/come</b>, look <b>after</b> the verb to find the real subject: <i>There <b>are</b> several caveats in this study.</i></p>`),
  box('trap', 'Trap — One of the + Plural', `<p><i>One of the researchers who <b>have</b> won…</i> — the verb inside the <i>who</i>-clause agrees with <b>researchers</b> (plural), while the main verb agrees with <b>one</b> (singular).</p>`),
)}

${h3(2, 'Tenses, Conditionals & Modifiers')}
${C(`<p>Tense places an action in time (Past, Present, Future); aspect shows whether it is simple, ongoing (continuous), completed (perfect), or ongoing until a reference point (perfect continuous).</p>`)}
${G.tenseTimeline}
${bento(
  span(6, C(`<p><b>Simple vs. Perfect:</b> Use <b>Past Perfect (had + V₃)</b> only when two past actions occur and one clearly precedes the other. <i>e.g. The train <b>had left</b> before we <b>reached</b>.</i></p>`)),
  span(6, C(`<p><b>Since vs. For:</b> <b>Since</b> + point of time (2020, Monday, morning). <b>For</b> + duration (three years, two hours). Pairs with Perfect Continuous.</p>`)),
  span(6, C(`<p><b>Stative Verbs (No -ing):</b> Avoid continuous forms for states: <i>know, believe, own, seem, contain, prefer</i>. Say “I <b>know</b>,” not “I am knowing.”</p>`)),
  span(6, C(`<p><b>Parallelism:</b> Items in a list or joined by <i>and / but / either…or / not only…but also</i> must share the same form (<i>reading, writing, and editing</i>).</p>`)),
)}
${MATRIX('The Four Conditional Types',
  ['Type', 'If-Clause', 'Main Clause', 'Meaning / Example'],
  [
    ['<b>Zero</b>', 'Present Simple', 'Present Simple', 'General truth: If you <i>heat</i> ice, it <i>melts</i>.'],
    ['<b>First</b>', 'Present Simple', 'will + V₁', 'Real future possibility: If it <i>rains</i>, we <i>will stay</i>.'],
    ['<b>Second</b>', 'Past Simple (<i>were</i>)', 'would + V₁', 'Hypothetical present: If I <i>were</i> you, I <i>would wait</i>.'],
    ['<b>Third</b>', 'Past Perfect (<i>had V₃</i>)', 'would have + V₃', 'Unreal past regret: If she <i>had studied</i>, she <i>would have passed</i>.'],
  ],
)}
${grid(2,
  box('trap', 'Trap — Dangling Modifiers', `<p>An opening participial phrase must modify the <b>subject immediately after the comma</b>. Wrong: <i>Walking to the lab, the door was locked.</i> Right: <i>Walking to the lab, <b>I</b> found the door locked.</i></p>`),
  box('key', 'Key Idea — Misplaced Modifiers', `<p>Place <i>only, nearly, almost, just</i> directly before the word they restrict. Compare: <i>She <b>only</b> ate bread</i> vs. <i>She ate <b>only</b> bread.</i></p>`),
)}

${h3(3, 'Prepositions, Articles & Conjunctions')}
${C(`<p>Function words carry precise spatial, temporal, and logical relationships. In GATE fill-in-the-blank items, one preposition or article often distinguishes the exact right option.</p>`)}
${T('Prepositions of Time, Place & Precision',
  ['Preposition', 'Primary Use', 'High-Yield Fixed Pairings'],
  [
    ['<b>at</b>', 'Exact time / point location', 'at 5 pm, at noon, good <i>at</i>, laugh <i>at</i>, amazed <i>at</i>'],
    ['<b>on</b>', 'Days, dates / surfaces', 'on Monday, on 5 June, rely <i>on</i>, insist <i>on</i>, focus <i>on</i>'],
    ['<b>in</b>', 'Months, years / enclosed spaces', 'in July, in 2026, interested <i>in</i>, succeed <i>in</i>, believe <i>in</i>'],
    ['<b>between</b>', 'Two distinct entities (or each pair)', 'nestled <i>between</i> the ocean and the hills'],
    ['<b>among</b>', 'Three or more in a group', 'shared <i>among</i> the team members'],
    ['<b>beside / besides</b>', 'Next to / in addition to', 'sat <i>beside</i> me · <i>besides</i> physics, she loves math'],
  ],
)}
${bento(
  span(4, C(`<p><b>Article “a”:</b> Before a singular countable noun with a <b>consonant sound</b> (<i>a university, a European, a one-rupee note</i>).</p>`)),
  span(4, C(`<p><b>Article “an”:</b> Before a singular countable noun with a <b>vowel sound</b> (<i>an hour, an honest man, an M.Sc., an FIR</i>).</p>`)),
  span(4, C(`<p><b>Article “the”:</b> Specific/unique nouns, superlatives, rivers, mountain ranges, ordinals (<i>the Himalayas, the first, the best</i>).</p>`)),
)}
${MATRIX('Conjunctions & Correlative Pairs',
  ['Pair / Connector', 'Function', 'Common Error to Avoid'],
  [
    ['<b>Although / Though … ,</b>', 'Contrast', 'Never pair with <i>but</i>; use a comma or <i>yet</i>.'],
    ['<b>No sooner … than</b>', 'Immediate sequence', 'Use <i>than</i>, never <i>when</i>; invert auxiliary (<i>No sooner had he…</i>).'],
    ['<b>Hardly / Scarcely … when</b>', 'Immediate sequence', 'Use <i>when</i> (or <i>before</i>), never <i>than</i>.'],
    ['<b>Both … and</b>', 'Addition', 'Never use <i>both … as well as</i>.'],
    ['<b>Unless</b>', 'Negative condition (= if not)', 'Never add <i>not</i> in the unless-clause.'],
    ['<b>Because vs. Due to</b>', 'Cause', '<i>Because</i> + clause; <i>due to</i> modifies a noun.'],
  ],
)}

${h3(4, 'Active–Passive Voice & Direct–Indirect Speech')}
${C(`<p>GATE regularly tests mechanical conversion between voices and narration styles. Check three anchors: <b>tense</b>, <b>pronouns</b>, and <b>time/place markers</b>.</p>`)}
${T('Active to Passive Voice Conversion',
  ['Tense', 'Active Structure', 'Passive Structure'],
  [
    ['Simple Present', 'S + V₁/V₁s + O', 'O + <b>is/am/are + V₃</b> + by S'],
    ['Present Continuous', 'S + is/am/are + V-ing + O', 'O + <b>is/am/are + being + V₃</b> + by S'],
    ['Present Perfect', 'S + has/have + V₃ + O', 'O + <b>has/have + been + V₃</b> + by S'],
    ['Simple Past', 'S + V₂ + O', 'O + <b>was/were + V₃</b> + by S'],
    ['Past Continuous', 'S + was/were + V-ing + O', 'O + <b>was/were + being + V₃</b> + by S'],
    ['Simple Future / Modals', 'S + will/can/must + V₁ + O', 'O + <b>will/can/must + be + V₃</b> + by S'],
  ],
)}
${grid(2,
  box('key', 'Direct → Indirect: Backshift Rules', `<ul class="pts">
    <li>Simple Present → <b>Simple Past</b></li>
    <li>Present Continuous → <b>Past Continuous</b></li>
    <li>Present Perfect → <b>Past Perfect</b></li>
    <li>Simple Past → <b>Past Perfect</b> (<i>did → had done</i>)</li>
    <li>will / can / may → <b>would / could / might</b></li>
    <li>Universal truths / present reporting verb → <b>NO backshift</b></li>
  </ul>`),
  T('Time & Place Marker Shifts',
    ['Direct Speech', 'Indirect Speech'],
    [
      ['now', 'then'],
      ['today', 'that day'],
      ['yesterday', '<b>the day before / the previous day</b>'],
      ['tomorrow', 'the next day / the following day'],
      ['this / these', 'that / those'],
      ['here', 'there'],
    ],
  ),
)}
${box('trap', 'Trap — Indirect Questions & Commands', `<p>In indirect questions, change word order back to <b>statement order (S + V)</b> and drop the question mark: <i>He asked where I <b>lived</b></i> (not <i>where did I live</i>). Use <i>if / whether</i> for yes/no questions.</p>`)}

${h3(5, 'Vocabulary, Roots, Confusable Pairs & Idioms')}
${C(`<p>Even unfamiliar words yield to <b>root/prefix/suffix decomposition</b>. Pair root decoding with a quick review of classic GATE confusable pairs and idioms.</p>`)}
${T('High-Yield Roots, Prefixes & Suffixes',
  ['Root / Affix', 'Meaning', 'Examples'],
  [
    ['<b>bene- / mal-</b>', 'good / bad', 'benevolent, beneficial · malevolent, malice'],
    ['<b>eu- / dys-</b>', 'well / difficult or bad', 'euphemism, euphoria · dysfunctional, dystopia'],
    ['<b>chron / temp</b>', 'time', 'chronological, anachronism · contemporary, temporary'],
    ['<b>luc / lum</b>', 'light, clear', 'lucid, elucidate · illuminate, luminous'],
    ['<b>loqu / loc</b>', 'speak', 'eloquent, loquacious · soliloquy, colloquial'],
    ['<b>mit / miss</b>', 'send', 'mitigate, transmit · omit, emissary'],
    ['<b>acer / acri</b>', 'sharp, bitter', 'exacerbate, acrimony · acerbic'],
    ['<b>-phobia / -phile</b>', 'fear / love of', 'claustrophobia · bibliophile, hydrophilic'],
  ],
)}
${MATRIX('Frequently Confused Word Pairs',
  ['Pair', 'First Word', 'Second Word'],
  [
    ['<b>affect / effect</b>', 'verb: to influence', 'noun: result (verb: to bring about)'],
    ['<b>complement / compliment</b>', 'completes or enhances', 'praise or polite remark'],
    ['<b>principal / principle</b>', 'head of school / main', 'fundamental rule or belief'],
    ['<b>stationary / stationery</b>', 'not moving, fixed', 'writing materials (paper, pens)'],
    ['<b>imply / infer</b>', 'speaker hints / suggests', 'listener concludes / deduces'],
    ['<b>allusion / illusion</b>', 'indirect reference', 'false perception or mirage'],
    ['<b>mitigate / exacerbate</b>', 'make less severe / soothe', 'make worse / intensify'],
    ['<b>disinterested / uninterested</b>', 'impartial, unbiased', 'bored, lacking interest'],
  ],
)}
${grid(2,
  box('key', 'Essential Idioms & Phrasal Verbs', `<ul class="pts">
    <li><b>back out</b> — withdraw from a commitment at the last moment</li>
    <li><b>bite the bullet</b> — endure a difficult situation bravely</li>
    <li><b>break the ice</b> — initiate conversation in a tense setting</li>
    <li><b>call it a day</b> — stop working for the day</li>
    <li><b>hit the nail on the head</b> — describe something precisely</li>
    <li><b>under the weather</b> — feeling slightly ill</li>
  </ul>`),
  box('key', 'Word Analogy Relationships', `<ul class="pts">
    <li><b>Antonyms:</b> Exacerbate : Mitigate :: Aggravate : Alleviate</li>
    <li><b>Intensity scale:</b> walk → jog → sprint :: bothered → <i>anxious</i> → daunted</li>
    <li><b>Action → Expression:</b> Disagree : Protest :: Agree : <i>Endorse / Acclaim</i></li>
    <li><b>Part : Whole:</b> Petal : Flower :: Chapter : Book</li>
    <li><b>Cause : Effect:</b> Drought : Famine :: Friction : Heat</li>
    <li><b>Tool : User:</b> Scalpel : Surgeon :: Chisel : Sculptor</li>
  </ul>`),
)}

${h3(6, 'Reading Comprehension, Inference & Para-Jumbles')}
${C(`<p>GATE comprehension passages are concise and dense. Do not rely on outside knowledge: every correct answer must be <b>directly supported by or strictly entailed by the text</b>.</p>`)}
${MAP('4-Step Reading Comprehension Strategy', G.rcEliminationFlow, 'Anchor every option to the passage’s main idea, tone, and exact scope before eliminating distractors.')}
${bento(
  span(4, C(`<p><b>Factual / Detail:</b> Ask what the passage <b>explicitly states</b>. Locate keywords; avoid paraphrased reversals.</p>`)),
  span(4, C(`<p><b>Inference:</b> A conclusion that <b>must follow</b> from the facts given. Avoid wild leaps or “could possibly” guesses.</p>`)),
  span(4, C(`<p><b>Author’s Tone:</b> Check adjectives and hedges (<i>perhaps, clearly, unfortunately</i>). Common: objective, cautious, critical.</p>`)),
)}
${grid(2,
  STEPS('Para-Jumble (Sentence Sequencing) Steps', [
    `<b>Find the opening sentence:</b> usually introduces a topic, term, or context with no dangling pronouns (<i>this, these, thus, however</i>).`,
    `<b>Link mandatory pairs:</b> match noun → pronoun (<i>Himalayas → this feature</i>), cause → effect, or question → answer.`,
    `<b>Spot transition words:</b> <i>Therefore, Thus, Consequently</i> pull toward the conclusion; <i>However, Yet</i> signal contrast.`,
  ]),
  box('trap', 'Trap — 4 Classic RC Distractors', `<ul class="pts">
    <li><b>Extreme language:</b> <i>always, never, all, completely, only</i>.</li>
    <li><b>Out-of-scope:</b> true in the real world, but never mentioned.</li>
    <li><b>Half-true / Distortion:</b> right words, wrong relationship or cause.</li>
    <li><b>Reversal:</b> directly contradicts a sentence in the passage.</li>
  </ul>`),
)}

${h3(7, 'Worked Examples (GATE GA PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Indirect Speech (GATE XL 2026-q01)', `<p>Suresh said, “I did it yesterday.” Choose the correct indirect speech form.</p><p><b>Thought process:</b> Simple Past (<i>did</i>) backshifts to Past Perfect (<i>had done</i>). First-person pronoun <i>I</i> becomes <i>he</i>. Time marker <i>yesterday</i> becomes <i>the previous day</i> (or <i>the day before</i>).</p>`, `Answer: <b>Suresh said that he had done it the previous day.</b>`),
  ex('Example 2 · Subject–Verb Agreement (GATE XL 2025-q02)', `<p>The President, along with the Council of Ministers, ___________ to visit India next week.</p><p><b>Thought process:</b> Ignore the parenthetical phrase <i>along with the Council of Ministers</i>. The true subject is <i>The President</i> (singular). The fixed future-plan construction is <i>is + to + V₁</i>.</p>`, `Answer: <b>is</b>`),
)}
${grid(2,
  ex('Example 3 · Analogy — Antonyms (GATE XL 2026-q06)', `<p>Exacerbate : Mitigate :: ___________ Choose the pair with the same relationship.</p><p><b>Thought process:</b> <i>Exacerbate</i> means to make worse; <i>mitigate</i> means to make less severe. The relationship is a direct <b>antonym pair</b> (worsen ↔ soften). Look for the exact antonym pair with the same part of speech (verb : verb).</p>`, `Answer: <b>Aggravate : Alleviate</b> (or equivalent antonym verb pair)`),
  ex('Example 4 · Analogy — Intensity (GATE XL 2024-q01)', `<p>If ‘→’ denotes increasing intensity, [walk → jog → sprint] is analogous to [bothered → ________ → daunted].</p><p><b>Thought process:</b> The middle term must be stronger than <i>bothered</i> (mild unease) and weaker than <i>daunted</i> (overwhelmed/intimidated). Words like <i>worried / anxious / troubled</i> sit cleanly in the middle.</p>`, `Answer: <b>worried / anxious</b>`),
)}
${ex('Example 5 · Preposition & RC Inference (GATE XL 2023-q01 & 2021-q06)', `<p><b>(a) Preposition:</b> “The village was nestled in a green spot, _______ the ocean and the hills.”<br>Since there are exactly <b>two</b> entities (<i>the ocean</i> and <i>the hills</i>), use <b>between</b> (never <i>among</i>).</p><p><b>(b) RC Inference:</b> A passage notes: “Listening to music during exercise improves performance. Research on studying with music was inconclusive: students who needed external stimulation fared worse, while those who did not benefited.”<br><b>Thought process:</b> Eliminate any option claiming music <i>always</i> helps or <i>always</i> hurts studying. The passage supports that the effect of music while studying <b>depends on individual traits (need for external stimulation)</b>.</p>`, `Answer: (a) <b>between</b> · (b) <b>Effect varies by whether a student needs external stimulation</b>`)}

${h3(8, 'Last-Minute Exam Checklist')}
${PTS('Before Marking Any Verbal MCQ', [
  `<b>SVA:</b> Cross out <i>along with / as well as / together with</i> phrases; match the verb to the true subject.`,
  `<b>Tenses & Conditionals:</b> Check <i>had + V₃</i> for the earlier of two past events; verify <i>If + Past Perf → would have + V₃</i>.`,
  `<b>Modifiers & Parallelism:</b> Ensure an opening participial phrase describes the subject right after the comma.`,
  `<b>Voice & Speech:</b> Backshift tense and convert <i>yesterday → the previous day</i>, <i>today → that day</i>, <i>now → then</i>.`,
  `<b>Prepositions & Articles:</b> Match articles to <b>sound</b> (<i>an hour, a university</i>); use <i>between</i> for 2, <i>among</i> for 3+.`,
  `<b>RC & Analogies:</b> Define the exact word relationship first; eliminate extreme, reversal, and out-of-scope passage options.`,
])}
{{CTA}}`
