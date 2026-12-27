import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-speed SSC CGL guide to Cloze Tests (49% of RC PYQs), Factual Passages, Inference, Vocabulary-in-Context, and Narrative Passages.',
  refs: ['SSC CGL Tier-I & Tier-II English Syllabus', 'SSC PYQs 2017–2026 (1,303 RC questions)'],
  scope: 'cloze-test (639) · factual-passage (487) · inference (99) · vocabulary-in-context (53) · narrative-passage (25)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '1,303 MCQs: Cloze Test (639), Factual (487), Inference (99), Vocab-in-Context (53), Narrative (25).'],
  ['Core Focus', '40–60 sec per passage question using Question-First scanning, collocation clues, and tone polarity.'],
  ['Top Traps', 'Outside knowledge in factual/inference Qs, extreme modifiers (only/always/never), and near-synonym collocation errors in cloze tests.'],
])}
${MAP(
  'Reading Comprehension Strategy Map',
  `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reading Comprehension Strategy Map">
    <defs>
      <marker id="rcm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="8" y="42" width="118" height="44" rx="8" fill="#1e293b"/>
    <text x="67" y="61" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="system-ui,sans-serif">SSC RC</text>
    <text x="67" y="76" text-anchor="middle" fill="#cbd5e1" font-size="9" font-family="system-ui,sans-serif">1,303 PYQs</text>

    <line x1="126" y1="64" x2="154" y2="28" stroke="#475569" stroke-width="1.5" marker-end="url(#rcm-arr)"/>
    <line x1="126" y1="64" x2="154" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#rcm-arr)"/>
    <line x1="126" y1="64" x2="154" y2="100" stroke="#475569" stroke-width="1.5" marker-end="url(#rcm-arr)"/>

    <rect x="158" y="8" width="150" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="233" y="24" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Cloze Test (49%)</text>
    <text x="233" y="37" text-anchor="middle" fill="#1e3a8a" font-size="8.5" font-family="system-ui,sans-serif">Grammar + Collocation</text>

    <rect x="158" y="48" width="150" height="36" rx="6" fill="#f0fdf4" stroke="#22c55e"/>
    <text x="233" y="64" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Factual Passage (37%)</text>
    <text x="233" y="77" text-anchor="middle" fill="#14532d" font-size="8.5" font-family="system-ui,sans-serif">Keyword Scan + Verify</text>

    <rect x="158" y="88" width="150" height="36" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="233" y="104" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Inference &amp; Vocab (12%)</text>
    <text x="233" y="117" text-anchor="middle" fill="#78350f" font-size="8.5" font-family="system-ui,sans-serif">Tone + Local Context</text>

    <line x1="308" y1="26" x2="342" y2="26" stroke="#475569" stroke-width="1.5" marker-end="url(#rcm-arr)"/>
    <line x1="308" y1="66" x2="342" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#rcm-arr)"/>
    <line x1="308" y1="106" x2="342" y2="106" stroke="#475569" stroke-width="1.5" marker-end="url(#rcm-arr)"/>

    <rect x="346" y="8" width="160" height="36" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="426" y="24" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">POS &amp; Fixed Prepositions</text>
    <text x="426" y="37" text-anchor="middle" fill="#475569" font-size="8.5" font-family="system-ui,sans-serif">Read before + after blank</text>

    <rect x="346" y="48" width="160" height="36" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="426" y="64" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Match Paraphrase</text>
    <text x="426" y="77" text-anchor="middle" fill="#475569" font-size="8.5" font-family="system-ui,sans-serif">Reject outside facts</text>

    <rect x="346" y="88" width="160" height="36" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
    <text x="426" y="104" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Scope &amp; Polarity Check</text>
    <text x="426" y="117" text-anchor="middle" fill="#475569" font-size="8.5" font-family="system-ui,sans-serif">Avoid extreme words</text>

    <line x1="506" y1="64" x2="534" y2="64" stroke="#475569" stroke-width="1.5" marker-end="url(#rcm-arr)"/>
    <rect x="538" y="36" width="134" height="56" rx="8" fill="#0f766e"/>
    <text x="605" y="59" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">Narrative (2%)</text>
    <text x="605" y="74" text-anchor="middle" fill="#ccfbf1" font-size="8.5" font-family="system-ui,sans-serif">Track character,</text>
    <text x="605" y="85" text-anchor="middle" fill="#ccfbf1" font-size="8.5" font-family="system-ui,sans-serif">sequence &amp; moral</text>
  </svg>`,
  'Nearly 86% of SSC CGL Reading Comprehension PYQs come from just two formats: Cloze Tests and Factual Passages.'
)}

<h3 data-sec="Weightage &amp; Exam Pattern">1. Weightage &amp; Exam Pattern</h3>
${C('SSC CGL Tier-I typically asks one 5-blank Cloze Test (10 marks). Tier-II combines one Cloze Test with two or three Reading Passages (factual, analytical, or narrative), making RC the single highest-scoring block in English.')}
${MAP(
  'PYQ Distribution (2017–2026, n = 1,303)',
  `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PYQ Distribution Bar Chart">
    <text x="10" y="24" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Cloze Test</text>
    <rect x="145" y="12" width="440" height="16" rx="4" fill="#2563eb"/>
    <text x="595" y="24" fill="#1e40af" font-size="10" font-weight="700" font-family="system-ui,sans-serif">639 (49.0%)</text>

    <text x="10" y="47" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Factual Passage</text>
    <rect x="145" y="35" width="335" height="16" rx="4" fill="#16a34a"/>
    <text x="490" y="47" fill="#166534" font-size="10" font-weight="700" font-family="system-ui,sans-serif">487 (37.4%)</text>

    <text x="10" y="70" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Inference</text>
    <rect x="145" y="58" width="68" height="16" rx="4" fill="#d97706"/>
    <text x="223" y="70" fill="#92400e" font-size="10" font-weight="700" font-family="system-ui,sans-serif">99 (7.6%)</text>

    <text x="10" y="93" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Vocab in Context</text>
    <rect x="145" y="81" width="36" height="16" rx="4" fill="#7c3aed"/>
    <text x="191" y="93" fill="#5b21b6" font-size="10" font-weight="700" font-family="system-ui,sans-serif">53 (4.1%)</text>

    <text x="10" y="114" fill="#0f172a" font-size="10" font-weight="600" font-family="system-ui,sans-serif">Narrative Passage</text>
    <rect x="145" y="102" width="18" height="16" rx="4" fill="#0d9488"/>
    <text x="173" y="114" fill="#115e59" font-size="10" font-weight="700" font-family="system-ui,sans-serif">25 (1.9%)</text>
  </svg>`,
  'Bar lengths scaled proportionally to tagged SSC CGL PYQ counts.'
)}

<h3 data-sec="Cloze Test Mastery">2. Cloze Test Mastery (639 PYQs)</h3>
${C('Never solve a cloze blank sentence-by-sentence in isolation. Skim the full paragraph in 15–20 seconds first to lock in <strong>tense</strong> (past/present/future) and <strong>tone</strong> (positive/negative/neutral). Then solve each blank using the 4-filter elimination funnel.')}
${MAP(
  'The 4-Filter Cloze Elimination Funnel',
  `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4-Filter Cloze Elimination Funnel">
    <defs>
      <marker id="rcc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="10" y="18" width="145" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="82" y="39" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">1. Part of Speech</text>
    <text x="82" y="54" text-anchor="middle" fill="#1e3a8a" font-size="8.5" font-family="system-ui,sans-serif">Noun / Verb / Adj / Adv</text>
    <text x="82" y="66" text-anchor="middle" fill="#475569" font-size="8" font-family="system-ui,sans-serif">Eliminates 1–2 options</text>

    <line x1="155" y1="47" x2="177" y2="47" stroke="#475569" stroke-width="1.5" marker-end="url(#rcc-arr)"/>

    <rect x="181" y="18" width="145" height="58" rx="8" fill="#f0fdf4" stroke="#22c55e"/>
    <text x="253" y="39" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">2. Grammar &amp; Prep</text>
    <text x="253" y="54" text-anchor="middle" fill="#14532d" font-size="8.5" font-family="system-ui,sans-serif">Tense, SVA, Articles</text>
    <text x="253" y="66" text-anchor="middle" fill="#475569" font-size="8" font-family="system-ui,sans-serif">Fixed prepositions</text>

    <line x1="326" y1="47" x2="348" y2="47" stroke="#475569" stroke-width="1.5" marker-end="url(#rcc-arr)"/>

    <rect x="352" y="18" width="145" height="58" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="424" y="39" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">3. Tone &amp; Connector</text>
    <text x="424" y="54" text-anchor="middle" fill="#78350f" font-size="8.5" font-family="system-ui,sans-serif">Positive vs Negative</text>
    <text x="424" y="66" text-anchor="middle" fill="#475569" font-size="8" font-family="system-ui,sans-serif">but / yet / therefore</text>

    <line x1="497" y1="47" x2="519" y2="47" stroke="#475569" stroke-width="1.5" marker-end="url(#rcc-arr)"/>

    <rect x="523" y="18" width="145" height="58" rx="8" fill="#f3e8ff" stroke="#9333ea"/>
    <text x="595" y="39" text-anchor="middle" fill="#6b21a8" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">4. Collocation</text>
    <text x="595" y="54" text-anchor="middle" fill="#581c87" font-size="8.5" font-family="system-ui,sans-serif">Natural word pairing</text>
    <text x="595" y="66" text-anchor="middle" fill="#475569" font-size="8" font-family="system-ui,sans-serif">Verify next sentence</text>
  </svg>`,
  'Run filters in order: grammar eliminates faster than pure meaning.'
)}
${T(
  ['Cloze Signal Word', 'Logical Relation', 'Expected Blank Direction'],
  [
    ['and, also, moreover, furthermore', 'Addition / Continuation', 'Same polarity (pos + pos, neg + neg)'],
    ['but, yet, however, although, despite', 'Contrast / Reversal', 'Opposite polarity (pos → neg or neg → pos)'],
    ['because, since, as, due to', 'Cause / Reason', 'Explains the preceding or following result'],
    ['therefore, thus, hence, consequently', 'Result / Effect', 'Logical consequence of the prior clause'],
    ['for instance, such as, namely', 'Illustration', 'Specific example of the general noun'],
  ]
)}
${bento(
  span(6, key('<strong>High-frequency SSC collocations:</strong> <em>falling consistently <strong>against</strong></em> a currency; <em>comply <strong>with</strong></em> norms; <em>raise concerns <strong>about</strong></em>; <em>pose a threat <strong>to</strong></em>; <em>cope <strong>with</strong></em> stress; <em>result <strong>in</strong></em> failure; <em>refrain <strong>from</strong></em>; <em>adhere <strong>to</strong></em>.')),
  span(6, trap('When two options are close synonyms (e.g., <em>make</em> vs <em>do</em>, <em>say</em> vs <em>tell</em>, <em>rise</em> vs <em>raise</em>), check <strong>transitivity</strong> (direct object present or not) and the <strong>preposition immediately after the blank</strong>.'))
)}

<h3 data-sec="Factual Passages">3. Factual Passages (487 PYQs)</h3>
${C('Factual passages are usually excerpted from banking reports, policy acts, science news, or economics editorials. Every correct answer is <strong>explicitly stated or tightly paraphrased</strong> in the text—never rely on outside current-affairs knowledge.')}
${STEPS('Question-First Scanning Protocol (45 sec/Q)', [
  'Read the <strong>question stem</strong> first and underline unique anchors: proper nouns (e.g., <em>Credit Suisse</em>, <em>SVB</em>), years, percentages, or technical terms.',
  'Scan the passage rapidly for that anchor word; do <strong>not</strong> read every sentence word-for-word.',
  'Read the <strong>target sentence plus 1 sentence before and after</strong> to catch reversals (<em>however, replaced by, except</em>).',
  'Match the meaning to the options using <strong>paraphrase detection</strong>; discard options that reuse passage words with a flipped subject or cause-effect.',
])}
${VS(
  'True Factual Paraphrase (Correct)',
  ['Same actor–action–object relationship', 'Replaces wording with accurate synonyms', 'Preserves qualifiers like <em>may, some, primarily</em>', 'Supported by a specific line in the passage'],
  'Common SSC Distractor (Wrong)',
  ['Swaps subject and object or reverses cause/effect', 'Uses exact keywords from the text in a false claim', 'Adds extreme words: <em>only, all, always, never, solely</em>', 'Imports true-sounding outside facts not in the text']
)}

<h3 data-sec="Inference &amp; Tone Questions">4. Inference &amp; Tone Questions (99 PYQs)</h3>
${C('An inference is <strong>NOT</strong> a wild guess or a future prediction. In SSC exams, a valid inference is a conclusion that is <strong>necessarily true or strongly implied</strong> if the passage is taken at face value.')}
${MAP(
  'Valid Inference vs Over-reach',
  `<svg viewBox="0 0 680 92" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inference Scope Diagram">
    <rect x="16" y="16" width="198" height="60" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="115" y="38" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">DIRECT FACT</text>
    <text x="115" y="54" text-anchor="middle" fill="#14532d" font-size="9" font-family="system-ui,sans-serif">Stated explicitly</text>
    <text x="115" y="67" text-anchor="middle" fill="#14532d" font-size="8.5" font-family="system-ui,sans-serif">e.g. X failed due to weak oversight</text>

    <rect x="241" y="16" width="198" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="340" y="38" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">VALID INFERENCE (Pick)</text>
    <text x="340" y="54" text-anchor="middle" fill="#78350f" font-size="9" font-family="system-ui,sans-serif">1 logical step away</text>
    <text x="340" y="67" text-anchor="middle" fill="#78350f" font-size="8.5" font-family="system-ui,sans-serif">Stronger oversight lowers risk</text>

    <rect x="466" y="16" width="198" height="60" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="565" y="38" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">EXTREME / TRAP (Skip)</text>
    <text x="565" y="54" text-anchor="middle" fill="#7f1d1d" font-size="9" font-family="system-ui,sans-serif">2+ leaps / absolute</text>
    <text x="565" y="67" text-anchor="middle" fill="#7f1d1d" font-size="8.5" font-family="system-ui,sans-serif">All banks will collapse next year</text>
  </svg>`,
  'Always stay within one logical step of the stated evidence.'
)}
${T(
  ['Author Tone', 'Key Verbal Clues in Passage'],
  [
    ['Analytical / Objective', 'Data, case studies, balanced pros &amp; cons, neutral verbs (<em>highlights, indicates, notes</em>)'],
    ['Critical / Concerned', '<em>Deficiencies, serious concerns, failed to, flawed, undermines, alarming</em>'],
    ['Optimistic / Laudatory', '<em>Breakthrough, promising, resilient, commendable, paved the way</em>'],
    ['Cautious / Pragmatic', '<em>Requires careful balancing, subject to, may succeed if, challenges remain</em>'],
    ['Skeptical / Cynical', '<em>Supposed, dubious, rhetoric without action, questionable claims</em>'],
  ]
)}

<h3 data-sec="Vocabulary in Context">5. Vocabulary in Context (53 PYQs)</h3>
${C('Never pick the dictionary’s <em>first</em> meaning blindly. SSC often tests a <strong>secondary, contextual meaning</strong> (e.g., <em>address</em> = tackle, not postal location; <em>sound</em> = financially healthy, not noise; <em>arrest</em> = halt, not police custody).')}
${DEF('Substitution Test', 'Replace the highlighted word in the original sentence with each option one by one. The correct option must preserve <strong>(1) exact part of speech</strong>, <strong>(2) positive/negative charge</strong>, and <strong>(3) grammatical flow</strong>.')}
${trap('Watch out for <strong>antonym traps</strong>: verify whether the question asks for <em>closest in meaning (synonym)</em> or <em>most opposite (antonym)</em> before locking your answer.')}

<h3 data-sec="Narrative Passages">6. Narrative Passages (25 PYQs)</h3>
${C('Short stories, biographies, and historical anecdotes ask about <strong>chronology</strong> (what happened first/last), <strong>character motive</strong>, and <strong>central theme/title</strong>.')}
${bento(
  span(6, key('<strong>Main Idea / Title Rule:</strong> A good title is neither <em>too broad</em> (generic topic) nor <em>too narrow</em> (one minor paragraph detail). It must cover the <strong>arc of beginning → conflict → resolution</strong>.')),
  span(6, key('<strong>Chronology Anchor:</strong> Underline sequence markers (<em>initially, meanwhile, eventually, prior to, after</em>) so you never confuse flashback events with later outcomes.'))
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Cloze Test — Preposition &amp; Collocation',
  'After falling consistently _______ (1) the U.S. dollar for two weeks, the currency stabilized following central bank intervention.<br>(A) against &nbsp; (B) upon &nbsp; (C) beside &nbsp; (D) over',
  '<strong>(A) against.</strong> Currency depreciation relative to another currency uses the fixed collocation <em>fall against</em>.'
)}
${ex(
  '2. Factual Passage — Paraphrase Verification',
  'Passage excerpt: <em>"The case studies of Credit Suisse and Silicon Valley Bank highlight the deficiencies in supervisory systems rather than a mere lack of capital rules."</em><br>Q: According to the passage, what do the two bank failures primarily expose?<br>(A) Total absence of capital rules &nbsp; (B) Weaknesses in supervisory oversight &nbsp; (C) Global recession caused by tech firms &nbsp; (D) Complete failure of all central banks',
  '<strong>(B) Weaknesses in supervisory oversight.</strong> Matches <em>deficiencies in supervisory systems</em>. (A) contradicts <em>rather than</em>; (C) &amp; (D) add outside/extreme claims.'
)}
${ex(
  '3. Inference — Single Logical Step',
  'Using the excerpt above, which inference is most valid?<br>(A) Capital rules alone cannot prevent bank failures without effective supervision.<br>(B) All banks in the world should be nationalized.<br>(C) Credit Suisse and SVB had identical business models.<br>(D) Supervisory systems are impossible to reform.',
  '<strong>(A).</strong> One logical step from the text: highlighting supervisory deficiencies over mere capital rules implies rules alone are insufficient.'
)}
${ex(
  '4. Vocabulary in Context — Secondary Meaning',
  '<em>"The regulator moved swiftly to <strong>arrest</strong> the sharp decline in investor confidence."</em> Choose the synonym of <strong>arrest</strong>.<br>(A) detain &nbsp; (B) halt &nbsp; (C) prosecute &nbsp; (D) ignore',
  '<strong>(B) halt.</strong> Substituting <em>halt the sharp decline</em> fits the financial context; (A) and (C) are literal police-context traps.'
)}
${ex(
  '5. Cloze Test — Contrast Connector',
  'The policy aimed to boost rural employment; _______ , early implementation faced severe administrative delays.<br>(A) therefore &nbsp; (B) similarly &nbsp; (C) however &nbsp; (D) moreover',
  '<strong>(C) however.</strong> Clause 1 is positive (<em>boost employment</em>) and Clause 2 is negative (<em>administrative delays</em>), requiring a contrast connector.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before submitting any RC set', [
  'Cloze test: Skim the entire passage first to lock in <strong>tense + tone</strong> before filling Blank 1.',
  'Use the 4-filter order: <strong>POS → Grammar/Preposition → Tone/Connector → Collocation</strong>.',
  'Factual Qs: Read the question stem first, scan for proper nouns/numbers, and verify against the exact sentence.',
  'Inference Qs: Reject extreme modifiers (<em>only, all, always, never, solely</em>) and pick the 1-step conclusion.',
  'Vocab-in-context: Apply the <strong>substitution test</strong> and double-check synonym vs antonym wording.',
  'Narrative Qs: Pick titles covering the <strong>whole passage arc</strong>, not a single paragraph detail.',
])}
{{CTA}}`
