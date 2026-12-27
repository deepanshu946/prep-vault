import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL Fill in the Blanks (1,081 PYQs) with context-clue elimination, fixed prepositions, high-frequency collocations, and confusable word pairs.',
  refs: ['Wren & Martin High School English Grammar', 'Norman Lewis — Word Power Made Easy', 'SSC CGL Tier-I & II PYQs 2017–2026'],
  scope: 'Single-blank (936 PYQs), Words & usage / collocations (95 PYQs), Fixed prepositions (50 PYQs), Grammar & correlative structures, Confusable pairs',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '1,081 tagged MCQs (Single-blank: 936 · Words & usage: 95 · Prepositions: 50)'],
  ['Focus', 'Part-of-speech slot check → tone/polarity → collocation & fixed preposition'],
  ['Traps', 'Near-synonym shades, wrong preposition after adjectives/verbs, false homophones'],
])}

${MAP('The 4-Step Blank-Solving Funnel', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4-step funnel for solving Fill in the Blanks">
  <defs>
    <marker id="fib-arr1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#1e40af"/>
    </marker>
  </defs>
  <rect x="10" y="20" width="142" height="72" rx="8" fill="#eff6ff" stroke="#1e40af" stroke-width="1.5"/>
  <text x="81" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. POS SLOT</text>
  <text x="81" y="62" text-anchor="middle" font-size="10" fill="#334155">Noun / Verb / Adj /</text>
  <text x="81" y="76" text-anchor="middle" font-size="10" fill="#334155">Adv / Prep / Conj?</text>

  <line x1="152" y1="56" x2="178" y2="56" stroke="#1e40af" stroke-width="1.5" marker-end="url(#fib-arr1)"/>

  <rect x="180" y="20" width="142" height="72" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5"/>
  <text x="251" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2. TONE &amp; CLUE</text>
  <text x="251" y="62" text-anchor="middle" font-size="10" fill="#334155">+ / - polarity from</text>
  <text x="251" y="76" text-anchor="middle" font-size="10" fill="#334155">although, yet, hence</text>

  <line x1="322" y1="56" x2="348" y2="56" stroke="#1e40af" stroke-width="1.5" marker-end="url(#fib-arr1)"/>

  <rect x="350" y="20" width="142" height="72" rx="8" fill="#fefce8" stroke="#a16207" stroke-width="1.5"/>
  <text x="421" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">3. COLLOCATION</text>
  <text x="421" y="62" text-anchor="middle" font-size="10" fill="#334155">Natural pairing &amp;</text>
  <text x="421" y="76" text-anchor="middle" font-size="10" fill="#334155">fixed preposition</text>

  <line x1="492" y1="56" x2="518" y2="56" stroke="#1e40af" stroke-width="1.5" marker-end="url(#fib-arr1)"/>

  <rect x="520" y="20" width="150" height="72" rx="8" fill="#fdf2f8" stroke="#be185d" stroke-width="1.5"/>
  <text x="595" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">4. RE-READ CHECK</text>
  <text x="595" y="62" text-anchor="middle" font-size="10" fill="#334155">Tense, number,</text>
  <text x="595" y="76" text-anchor="middle" font-size="10" fill="#334155">agreement &amp; register</text>

  <text x="340" y="114" text-anchor="middle" font-size="10" fill="#64748b">Eliminate 2 options at Step 1–2 in under 5 seconds; decide the final pair at Step 3–4.</text>
</svg>`, 'Every SSC blank—simple or abstract Tier-II prose—yields to this four-stage elimination order.')}

<h3 data-sec="Context Clues & Signal Words">1. Context Clues &amp; Signal Words</h3>
${C('SSC single-blank questions (87% of all PYQs) hide the exact answer inside <b>hinge words</b>. Read the sentence once, mark the hinge, and predict the blank’s <b>polarity (+ / − / neutral)</b> before glancing at the four options.')}

${MAP('Signal-Word Polarity Compass', `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contrast, cause-effect, and reinforcement signal words">
  <rect x="12" y="14" width="206" height="104" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="115" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">CONTRAST (FLIP SIGN)</text>
  <text x="115" y="56" text-anchor="middle" font-size="10" fill="#334155">although · though · despite</text>
  <text x="115" y="72" text-anchor="middle" font-size="10" fill="#334155">however · yet · whereas</text>
  <text x="115" y="88" text-anchor="middle" font-size="10" fill="#334155">nevertheless · rather than</text>
  <text x="115" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#b91c1c">(+) before → (−) after</text>

  <rect x="237" y="14" width="206" height="104" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5"/>
  <text x="340" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">SUPPORT (KEEP SIGN)</text>
  <text x="340" y="56" text-anchor="middle" font-size="10" fill="#334155">moreover · furthermore</text>
  <text x="340" y="72" text-anchor="middle" font-size="10" fill="#334155">and · similarly · likewise</text>
  <text x="340" y="88" text-anchor="middle" font-size="10" fill="#334155">in addition · not only…but also</text>
  <text x="340" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#15803d">(+) before → (+) after</text>

  <rect x="462" y="14" width="206" height="104" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="565" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">CAUSE → EFFECT</text>
  <text x="565" y="56" text-anchor="middle" font-size="10" fill="#334155">therefore · hence · thus</text>
  <text x="565" y="72" text-anchor="middle" font-size="10" fill="#334155">consequently · because · since</text>
  <text x="565" y="88" text-anchor="middle" font-size="10" fill="#334155">owing to · as a result</text>
  <text x="565" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1d4ed8">Match logic direction</text>
</svg>`, 'Always circle contrast hinges first—SSC frequently places a positive distractor right after “although” or “despite”.')}

${bento(
  span(6, F('Definition / Restatement Clue', 'Blank = synonym of phrase after comma, dash (—), or colon (:)', 'Look for “that is”, “namely”, “in other words”, or appositives.')),
  span(6, F('Example / Evidence Clue', 'Blank = category summarizing “such as / including / for instance”', 'Verify that every listed example fits the option’s scope.'))
)}

${key('In long Tier-II single-blank passages, ignore unfamiliar jargon until you isolate the <b>subject + blank verb/noun + object</b> skeleton.')}

<h3 data-sec="Grammar Slot & Structural Rules">2. Grammar Slot &amp; Structural Rules</h3>
${C('Before reading meanings, check the <b>word directly before and after the blank</b>. A single article, auxiliary, or comparative often knocks out 2–3 choices instantly.')}

${T(
  ['Immediate Context', 'Required Slot / Form', 'High-Yield Example'],
  [
    ['<b>a / an / the</b> + ___ + prep/verb', 'Noun (check singular/plural)', 'a strong <b>sense</b> of responsibility'],
    ['<b>a / an / the</b> + ___ + noun', 'Adjective (note a vs an sound!)', 'an <b>honest</b> mistake · <b>tiny</b> deer'],
    ['verb + ___ / ___ + adj', 'Adverb (-ly) or intensifier', 'spoke <b>fluently</b> · <b>deeply</b> moved'],
    ['<b>has / have / had</b> + ___', 'Past participle (V3)', 'has <b>risen</b> · had <b>written</b>'],
    ['<b>to</b> (infinitive) + ___', 'Base verb (V1)', 'decided to <b>postpone</b>'],
    ['<b>look forward to / addicted to / used to</b> + ___', 'Gerund (V-ing)', 'look forward to <b>meeting</b> you'],
    ['<b>prefer / superior / senior / junior</b> + ___', '<b>to</b> (never “than”)', 'superior <b>to</b> the older model'],
    ['<b>rather / other / no sooner</b> + ___', '<b>than</b> (never “then”)', 'replacing <b>rather than</b> repairing'],
  ]
)}

${bento(
  span(6, T(
    ['Correlative Pair', 'Strict Partner'],
    [
      ['Not only', 'but also'],
      ['Either / Neither', 'or / nor'],
      ['Both', 'and (never “as well as”)'],
      ['Scarcely / Hardly', 'when / before (not “than”)'],
      ['No sooner', 'than (not “when”)'],
      ['Lest', 'should (no “not” inside)'],
    ]
  )),
  span(6, T(
    ['Conditional Type', 'Tense Pair'],
    [
      ['Zero (universal fact)', 'If + V1 → V1'],
      ['First (likely future)', 'If + V1 → will + V1'],
      ['Second (unreal present)', 'If + were / V2 → would + V1'],
      ['Third (unreal past)', 'If + had + V3 → would have + V3'],
    ]
  ))
)}

${trap('<b>Than vs Then:</b> <i>than</i> marks comparison (“rather than repairing”). <i>then</i> marks time/sequence. Also watch <b>Subject-Verb Agreement</b> with “one of the + plural noun + <b>singular verb</b>”.')}

<h3 data-sec="Fixed Prepositions & Phrasal Verbs">3. Fixed Prepositions &amp; Phrasal Verbs</h3>
${C('Preposition blanks (50 PYQs directly + embedded in single-blank stems) are pure memory gold. Learn them in <b>spatial/logical clusters</b> instead of isolated lists.')}

${MAP('Core Spatial Preposition Anchors', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Time and space precision triangle for at, on, in">
  <rect x="20" y="16" width="190" height="84" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="115" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">AT (POINT)</text>
  <text x="115" y="60" text-anchor="middle" font-size="10" fill="#334155">Time: at 5 pm · at dawn</text>
  <text x="115" y="76" text-anchor="middle" font-size="10" fill="#334155">Place: at the gate · at home</text>
  <text x="115" y="92" text-anchor="middle" font-size="9.5" fill="#64748b">Skill: good at · laugh at</text>

  <rect x="245" y="16" width="190" height="84" rx="8" fill="#fefce8" stroke="#a16207" stroke-width="1.5"/>
  <text x="340" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#713f12">ON (SURFACE / DAY)</text>
  <text x="340" y="60" text-anchor="middle" font-size="10" fill="#334155">Time: on Monday · on 5 June</text>
  <text x="340" y="76" text-anchor="middle" font-size="10" fill="#334155">Place: on the table · on a bus</text>
  <text x="340" y="92" text-anchor="middle" font-size="9.5" fill="#64748b">Topic: insist on · rely on</text>

  <rect x="470" y="16" width="190" height="84" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="565" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">IN (ENCLOSED / SPAN)</text>
  <text x="565" y="60" text-anchor="middle" font-size="10" fill="#334155">Time: in 2026 · in July</text>
  <text x="565" y="76" text-anchor="middle" font-size="10" fill="#334155">Place: in Delhi · in a car</text>
  <text x="565" y="92" text-anchor="middle" font-size="9.5" fill="#64748b">State: interested in · believe in</text>
</svg>`, 'Precision shrinks from IN (broad enclosure/span) → ON (surface/date) → AT (exact point).')}

${T(
  ['Preposition', 'High-Frequency SSC Fixed Pairings'],
  [
    ['<b>of</b>', 'accused of · afraid of · aware of · capable of · deprived of · fond of · guilty of · jealous of · proud of · tired of'],
    ['<b>to</b>', 'accustomed to · addicted to · adhere to · committed to · prone to · sensitive to · similar to · indifferent to · averse to'],
    ['<b>with</b>', 'acquainted with · angry with (person) · comply with · content with · cope with · endowed with · familiar with · obsessed with'],
    ['<b>for</b>', 'eligible for · famous for · grateful for (thing) · liable for · notorious for · responsible for · substitute for · yearn for'],
    ['<b>from</b>', 'abstain from · prevent from · refrain from · recover from · suffer from · exempt from · different from · prohibit from'],
    ['<b>on / upon</b>', 'congratulate on · depend on · embark on · insist on · rely on · impose on · bent on · encroach upon'],
    ['<b>in / into</b>', 'absorbed in · deficient in · proficient in · succeed in · delve into · break into · burst into (motion/change)'],
    ['<b>over / by</b>', 'preside over · brood over · control over · abide by · accompanied by · alarmed by · bound by'],
  ]
)}

${VS(
  'No Preposition Needed (Transitive Traps)',
  'Discuss, describe, emphasize, enter (place), attack, comprise, resemble, sign, marry, order, request, await — take NO preposition in active voice.',
  'Wrong vs Right Examples',
  '✗ discuss <i>about</i> the plan → ✓ discuss the plan<br>✗ enter <i>into</i> the room → ✓ enter the room<br>✗ comprise <i>of</i> five parts → ✓ comprise five parts<br>✗ order <i>for</i> tea → ✓ order tea'
)}

${T(
  ['Phrasal Verb', 'Exam Meaning', 'Phrasal Verb', 'Exam Meaning'],
  [
    ['call <b>off</b>', 'cancel', 'call <b>on</b>', 'visit formally'],
    ['give <b>up</b>', 'quit / surrender', 'give <b>in</b>', 'yield reluctantly'],
    ['look <b>after</b>', 'take care of', 'look <b>into</b>', 'investigate'],
    ['put <b>off</b>', 'postpone', 'put <b>up with</b>', 'tolerate'],
    ['run <b>out of</b>', 'exhaust supply', 'turn <b>down</b>', 'reject / refuse'],
    ['break <b>out</b>', 'start suddenly (war/fire)', 'set <b>aside</b>', 'reserve / discard'],
  ]
)}

<h3 data-sec="Collocations & Register">4. High-Yield Collocations &amp; Register</h3>
${C('Words &amp; usage PYQs (95 items) test <b>which words naturally live together</b>—even when two options share the same dictionary meaning.')}

${MATRIX(
  'Common Verb + Noun Collocations',
  ['Verb', 'Natural SSC Collocations', 'Wrong Partner Trap'],
  [
    ['<b>make</b>', 'a mistake · a decision · progress · an effort · peace', '✗ do a mistake'],
    ['<b>do</b>', 'justice · homework · research · a favour · business', '✗ make research'],
    ['<b>take</b>', 'measures · precautions · pride · offence · effect', '✗ give a precaution'],
    ['<b>pay</b>', 'attention · tribute · a visit · heed · respect', '✗ give attention'],
    ['<b>commit</b>', 'a crime · suicide · a blunder · perjury · funds', '✗ do a crime'],
    ['<b>break</b>', 'a record · a promise · silence · the ice · news', '✗ cut a promise'],
    ['<b>reach / strike</b>', 'a consensus · a verdict · a compromise · a chord', '✗ arrive a consensus'],
  ]
)}

${bento(
  span(6, T(
    ['Adjective + Noun', 'Common Meaning'],
    [
      ['strong <b>sense</b> of', 'responsibility / duty / humour'],
      ['<b>keen</b> interest', 'deep, eager curiosity'],
      ['<b>heavy</b> rain / traffic', 'intense (not “strong rain”)'],
      ['<b>utter</b> chaos / nonsense', 'complete, total'],
      ['<b>sheer</b> luck / coincidence', 'pure, absolute'],
      ['<b>heated</b> debate / argument', 'intense, angry'],
    ]
  )),
  span(6, T(
    ['Context / Animal / Tone', 'Natural Adjective'],
    [
      ['deer / fawn eyes', 'startled · wide-eyed · timid'],
      ['mentor in office', 'pulled strings · put in a word'],
      ['evidence / proof', 'irrefutable · conclusive · ample'],
      ['change / growth', 'drastic · exponential · steady'],
      ['apology / regret', 'sincere · heartfelt · profuse'],
      ['silence / void', 'deafening · eerie · absolute'],
    ]
  ))
)}

${key('<b>Register check:</b> Academic/legal stems prefer formal words (<i>obsolete, mitigate, unprecedented, exacerbate</i>) over casual verbs (<i>get rid of, make worse</i>).')}

<h3 data-sec="Confusable Word Pairs (Homophones & Paronyms)">5. Confusable Word Pairs</h3>
${C('SSC loves testing two options that look or sound nearly identical. Memorize the <b>single-letter anchor</b>.')}

${T(
  ['Word A', 'Meaning', 'Word B', 'Meaning'],
  [
    ['<b>affect</b> (v)', 'to influence', '<b>effect</b> (n)', 'result / outcome'],
    ['<b>accept</b> (v)', 'to receive / agree', '<b>except</b> (prep)', 'excluding'],
    ['<b>advice</b> (n)', 'suggestion (uncountable)', '<b>advise</b> (v)', 'to counsel'],
    ['<b>adapt</b> (v)', 'to adjust to', '<b>adopt</b> (v)', 'to take as one’s own'],
    ['<b>allusion</b> (n)', 'indirect reference', '<b>illusion</b> (n)', 'false perception'],
    ['<b>complement</b>', 'completes well', '<b>compliment</b>', 'praise'],
    ['<b>counsel</b> (n/v)', 'advice / advisor', '<b>council</b> (n)', 'committee / assembly'],
    ['<b>discreet</b> (adj)', 'careful / tactful', '<b>discrete</b> (adj)', 'separate / distinct'],
    ['<b>elicit</b> (v)', 'to draw out (a reply)', '<b>illicit</b> (adj)', 'illegal'],
    ['<b>eminent</b> (adj)', 'famous / respected', '<b>imminent</b> (adj)', 'about to happen'],
    ['<b>ensure</b> (v)', 'to make certain', '<b>insure</b> (v)', 'protect financially'],
    ['<b>lose</b> (v)', 'misplace / fail to win', '<b>loose</b> (adj)', 'not tight'],
    ['<b>principal</b>', 'head / main / sum', '<b>principle</b>', 'moral rule / law'],
    ['<b>stationary</b>', 'not moving (a = anchored)', '<b>stationery</b>', 'paper &amp; pens (e = envelope)'],
  ]
)}

${trap('<b>Mnemonic anchors:</b> <b>A</b>ffect is an <b>A</b>ction (verb); <b>E</b>ffect is an <b>E</b>nd-result (noun). Station<b>e</b>ry = <b>e</b>nvelope; station<b>a</b>ry = <b>a</b>t rest.')}

<h3 data-sec="Degree, Quantifiers & Tense Traps">6. Quantifiers, Articles &amp; Tense Traps</h3>
${bento(
  span(6, T(
    ['Quantifier', 'Usage Rule'],
    [
      ['<b>few / a few / the few</b>', 'Countable (none / some / all available)'],
      ['<b>little / a little / the little</b>', 'Uncountable (none / some / all available)'],
      ['<b>fewer / less</b>', 'fewer = countable · less = uncountable'],
      ['<b>between / among</b>', 'between = 2 (or distinct pairs) · among = 3+'],
      ['<b>since / for</b>', 'since = starting point · for = duration'],
      ['<b>each / every</b>', 'both take singular verb'],
    ]
  )),
  span(6, MAP('Few vs Little Polarity', `<svg viewBox="0 0 320 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scale for few, a few, the few">
    <line x1="20" y1="60" x2="300" y2="60" stroke="#94a3b8" stroke-width="2"/>
    <circle cx="55" cy="60" r="7" fill="#dc2626"/>
    <text x="55" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">few / little</text>
    <text x="55" y="84" text-anchor="middle" font-size="9.5" fill="#475569">almost none</text>
    <text x="55" y="98" text-anchor="middle" font-size="9" fill="#b91c1c">(negative)</text>

    <circle cx="160" cy="60" r="7" fill="#16a34a"/>
    <text x="160" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">a few / a little</text>
    <text x="160" y="84" text-anchor="middle" font-size="9.5" fill="#475569">some, enough</text>
    <text x="160" y="98" text-anchor="middle" font-size="9" fill="#15803d">(positive)</text>

    <circle cx="265" cy="60" r="7" fill="#2563eb"/>
    <text x="265" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">the few / little</text>
    <text x="265" y="84" text-anchor="middle" font-size="9.5" fill="#475569">all that exist</text>
    <text x="265" y="98" text-anchor="middle" font-size="9" fill="#1d4ed8">(specific)</text>
  </svg>`, 'Missing “a” flips a positive sentence into a negative one.'))
)}

${STEPS('Fast 10-Second Elimination Routine', [
  ['Read the full sentence', 'Do not stop at the blank—the clue often sits in the final clause.'],
  ['Tag the slot &amp; polarity', 'Decide POS (noun/verb/adj/adv/prep) and tone (+ / −).'],
  ['Cross out grammar &amp; preposition misfits', 'Check <i>to vs than</i>, <i>V1 vs V-ing</i>, singular/plural agreement.'],
  ['Choose the tightest collocation', 'Pick the word native to the register and subject, not merely a loose synonym.'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Collocation (SSC CGL 2025 Tier-I)',
  'She has a strong ______ of responsibility. &nbsp; (A) feeling &nbsp; (B) thought &nbsp; (C) sense &nbsp; (D) notion',
  '<b>Step 1:</b> Slot after “a strong” and before “of” needs a singular abstract noun. All four fit grammatically.<br><b>Step 2:</b> Collocation check: the fixed English idiom is <b>“a strong sense of responsibility / duty / humour”</b>.<br><b>Answer: (C) sense.</b>'
)}
${ex(
  '2. Comparative / Conjunction (SSC CGL 2025 Tier-I)',
  'The chief engineer recommended replacing the obsolete part ______ than repairing it. &nbsp; (A) rather &nbsp; (B) then &nbsp; (C) better &nbsp; (D) more',
  '<b>Step 1:</b> Look immediately after the blank: <b>“than”</b> pairs with a comparative or preference word.<br><b>Step 2:</b> Between gerunds (“replacing ___ repairing”), the exact preference structure is <b>“rather than”</b>.<br><b>Answer: (A) rather.</b>'
)}
${ex(
  '3. Adjective Context &amp; Collocation (SSC CGL 2026 Tier-II)',
  'The tiny deer stood looking at them with ______ eyes. &nbsp; (A) startled &nbsp; (B) hostile &nbsp; (C) furious &nbsp; (D) cynical',
  '<b>Step 1:</b> Slot needs an adjective describing a “tiny deer”.<br><b>Step 2:</b> Polarity/character match: a tiny deer is vulnerable, not cynical, furious, or hostile. <b>“startled eyes”</b> matches both animal imagery and natural collocation.<br><b>Answer: (A) startled.</b>'
)}
${ex(
  '4. Fixed Preposition &amp; Gerund Trap',
  'Despite her busy schedule, she is committed ______ the project on time. &nbsp; (A) to finish &nbsp; (B) to finishing &nbsp; (C) in finishing &nbsp; (D) for finish',
  '<b>Step 1:</b> Fixed preposition: <b>committed to</b> (eliminates C and D).<br><b>Step 2:</b> Here “to” is a preposition, NOT an infinitive marker, so it takes a <b>gerund (V-ing)</b>.<br><b>Answer: (B) to finishing.</b>'
)}
${ex(
  '5. Confusable Pair &amp; Contrast Hinge',
  'Although the diplomat’s remarks were meant to be ______, they inadvertently ______ a storm of protest. &nbsp; (A) discrete, illicit &nbsp; (B) discreet, elicited &nbsp; (C) discreet, illicited &nbsp; (D) discrete, elicited',
  '<b>Step 1:</b> First blank describes tactful remarks → <b>discreet</b> (not <i>discrete</i> = separate).<br><b>Step 2:</b> Second blank is a past-tense verb meaning “drew out” → <b>elicited</b> (<i>illicit</i> is an adjective meaning illegal).<br><b>Answer: (B) discreet, elicited.</b>'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before locking an option on exam day', [
  'Did I circle every contrast hinge (<i>although, despite, however, yet, rather than</i>) and match polarity?',
  'Did I verify the exact part of speech required by the article, auxiliary, or preposition beside the blank?',
  'Did I check <b>to + V-ing</b> traps (<i>look forward to, addicted to, committed to, accustomed to, used to</i>)?',
  'Did I check zero-preposition verbs (<i>discuss, enter, comprise, resemble, order, marry, emphasize</i>)?',
  'Did I confirm correlative pairs (<i>no sooner…than, hardly…when, both…and, lest…should</i>)?',
  'Did I rule out homophone traps (<i>affect/effect, discreet/discrete, elicit/illicit, stationary/stationery</i>)?',
  'Did I re-read the completed sentence mentally for natural collocation, tense agreement, and register?',
])}
{{CTA}}`
