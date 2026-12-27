import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL revision guide to idioms, phrasal verbs, and proverbs — grouped by anchor words, prepositions, and elimination traps.',
  refs: ['Objective General English (S.P. Bakshi)', 'Word Power Made Easy', 'SSC CGL PYQs 2017–2026'],
  scope: 'Idioms (657 PYQs), Phrasal Verbs (24 PYQs), Proverbs (1 PYQ)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '682 tagged MCQs (2017–2026): Idioms 657, Phrasal Verbs 24, Proverbs 1'],
  ['Focus', 'Figurative meaning, preposition swap in phrasal verbs, and context-based clues'],
  ['Traps', 'Literal distractors, opposite polarity, and near-synonym verb + particle pairs'],
])}
${MAP('Concept Map — Idioms, Phrasal Verbs & Proverbs', `<svg id="ip-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ip-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="sans-serif">Idioms &amp; Phrases (682 PYQs)</text>
  <line x1="280" y1="46" x2="115" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#ip-arr)"/>
  <line x1="340" y1="46" x2="340" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#ip-arr)"/>
  <line x1="400" y1="46" x2="565" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#ip-arr)"/>
  <rect x="20" y="80" width="190" height="62" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="115" y="101" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700" font-family="sans-serif">Idioms (657)</text>
  <text x="115" y="119" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Body, Animal, Colour, Action</text>
  <text x="115" y="133" text-anchor="middle" fill="#64748b" font-size="10" font-family="sans-serif">Figurative &gt; Literal meaning</text>
  <rect x="245" y="80" width="190" height="62" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="340" y="101" text-anchor="middle" fill="#166534" font-size="12" font-weight="700" font-family="sans-serif">Phrasal Verbs (24)</text>
  <text x="340" y="119" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Verb + Particle (up/out/off/in)</text>
  <text x="340" y="133" text-anchor="middle" fill="#64748b" font-size="10" font-family="sans-serif">One preposition flips meaning</text>
  <rect x="470" y="80" width="190" height="62" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="565" y="101" text-anchor="middle" fill="#854d0e" font-size="12" font-weight="700" font-family="sans-serif">Proverbs (1)</text>
  <text x="565" y="119" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Fixed moral / practical advice</text>
  <text x="565" y="133" text-anchor="middle" fill="#64748b" font-size="10" font-family="sans-serif">Timeless truth, direct takeaway</text>
</svg>`, 'Idioms dominate SSC CGL English (96% of this chapter); phrasal verbs test exact verb–particle pairing.')}

<h3 data-sec="Solving Strategy & Elimination">1. Solving Strategy & Elimination</h3>
${C('Most SSC idiom questions can be solved in <strong>under 10 seconds</strong> without memorizing 2,000 entries by eliminating literal traps and matching tone (positive, negative, or neutral).')}
${STEPS('4-Step Speed Protocol', [
  '<b>Kill literal options first:</b> If an idiom names a gnat, camel, fence, or breast, the literal option is almost always wrong.',
  '<b>Check polarity (tone):</b> Decide whether the phrase feels positive, negative, or cautious. Eliminate opposite-tone options.',
  '<b>Use the sentence context:</b> In full-sentence PYQs, read the clause after the idiom to confirm the exact action or mood.',
  '<b>Anchor to the core image:</b> Translate the metaphor mentally (e.g., sitting on a fence = balanced between two sides = undecided).',
])}
${MAP('Elimination Funnel for Idiom MCQs', `<svg id="ip-funnel" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="22" width="145" height="72" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="92" y="47" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="700" font-family="sans-serif">1. Read 4 Options</text>
  <text x="92" y="65" text-anchor="middle" fill="#7f1d1d" font-size="10" font-family="sans-serif">Drop exact word</text>
  <text x="92" y="79" text-anchor="middle" fill="#7f1d1d" font-size="10" font-family="sans-serif">literal echoes</text>
  <path d="M 168 58 L 190 58" stroke="#475569" stroke-width="1.8"/>
  <polygon points="190,53 198,58 190,63" fill="#475569"/>
  <rect x="202" y="22" width="145" height="72" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>
  <text x="274" y="47" text-anchor="middle" fill="#9a3412" font-size="11.5" font-weight="700" font-family="sans-serif">2. Match Polarity</text>
  <text x="274" y="65" text-anchor="middle" fill="#7c2d12" font-size="10" font-family="sans-serif">Positive / Negative</text>
  <text x="274" y="79" text-anchor="middle" fill="#7c2d12" font-size="10" font-family="sans-serif">/ Neutral mood</text>
  <path d="M 350 58 L 372 58" stroke="#475569" stroke-width="1.8"/>
  <polygon points="372,53 380,58 372,63" fill="#475569"/>
  <rect x="384" y="22" width="145" height="72" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="456" y="47" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700" font-family="sans-serif">3. Core Metaphor</text>
  <text x="456" y="65" text-anchor="middle" fill="#1e3a8a" font-size="10" font-family="sans-serif">Visualize the</text>
  <text x="456" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10" font-family="sans-serif">real-life action</text>
  <path d="M 532 58 L 554 58" stroke="#475569" stroke-width="1.8"/>
  <polygon points="554,53 562,58 554,63" fill="#475569"/>
  <rect x="566" y="22" width="96" height="72" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="614" y="51" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" font-family="sans-serif">4. Lock</text>
  <text x="614" y="69" text-anchor="middle" fill="#15803d" font-size="10" font-family="sans-serif">Answer</text>
</svg>`, 'Eliminating literal traps and polarity mismatches usually reduces 4 choices to 2 instantly.')}
${trap('Examiners love putting a dictionary word from the idiom itself inside a wrong option (e.g., <i>fence</i>, <i>camel</i>, <i>breast</i>) to bait hasty readers.')}

<h3 data-sec="High-Frequency Idioms by Theme">2. High-Frequency Idioms by Theme</h3>
${C('Grouping idioms by anchor word speeds up recall dramatically. Revise these four highest-yield clusters first.')}
${T(['Idiom', 'Meaning', 'Anchor / Quick Memory'], [
  ['<b>Make a clean breast of it</b>', 'Confess completely without hiding anything', 'Clear chest = clear conscience'],
  ['<b>Sit on the fence</b>', 'Remain undecided / neutral between two sides', 'Between two yards, choosing neither'],
  ['<b>Rise to the occasion</b>', 'Perform exceptionally well in a difficult situation', 'Step up when the moment demands'],
  ['<b>Kick up a row</b>', 'Create a loud disturbance / start a quarrel', 'Row = noisy argument'],
  ['<b>No gainsaying</b>', 'Undeniable; cannot be contradicted', 'Gain (against) + saying'],
  ['<b>Bite the bullet</b>', 'Accept an unavoidable unpleasant task bravely', 'Endure pain calmly'],
  ['<b>Burn the midnight oil</b>', 'Work or study late into the night', 'Lamp oil burning after midnight'],
  ['<b>Break the ice</b>', 'Start a conversation to ease awkwardness', 'Crack the frozen silence'],
  ['<b>Beat around the bush</b>', 'Avoid the main point; talk indirectly', 'Never hitting the target'],
  ['<b>Cut corners</b>', 'Do something cheaply or carelessly to save time/money', 'Skipping edges of proper work'],
  ['<b>Cold feet</b>', 'Loss of courage at the last moment', 'Nervous hesitation before action'],
  ['<b>Turn a blind eye</b>', 'Deliberately ignore something wrong', 'Pretend not to see'],
])}

<h3 data-sec="Animal, Colour & Action Idioms">3. Animal, Colour & Action Idioms</h3>
${bento(
  span(6, F('Animal Idioms', '<b>Strain at a gnat and swallow a camel</b> — fuss over tiny faults while ignoring huge ones.<br><b>Let the cat out of the bag</b> — reveal a secret accidentally.<br><b>A dark horse</b> — an unexpected winner.<br><b>Crocodile tears</b> — fake, insincere sorrow.<br><b>Wild goose chase</b> — a hopeless, futile search.', 'High-frequency SSC favorites')),
  span(6, F('Colour & Object Idioms', '<b>Once in a blue moon</b> — very rarely.<br><b>Out of the blue</b> — unexpectedly.<br><b>Red-letter day</b> — a memorable, joyful day.<br><b>White elephant</b> — an expensive but useless possession.<br><b>Bolt from the blue</b> — a sudden shock or misfortune.', 'Notice how blue = rare/sudden'))
)}
${VS('Commonly Confused Idiom Pairs',
  ['<b>At the eleventh hour</b> = at the very last moment', '<b>Call it a day</b> = stop working for the day', '<b>In hot water</b> = in serious trouble', '<b>To face the music</b> = accept punishment/consequences'],
  ['<b>Round the clock</b> = continuously, 24 hours', '<b>Hit the sack</b> = go to sleep', '<b>In the pink</b> = in very good health', '<b>To blow one’s own trumpet</b> = boast about oneself']
)}
${key('Whenever an idiom pairs a tiny object with a huge one (like <b>gnat vs. camel</b>), the meaning is almost always about <b>disproportionate judgment or hypocrisy</b>.')}

<h3 data-sec="Phrasal Verbs — Particle Logic">4. Phrasal Verbs — Particle Logic</h3>
${C('SSC phrasal-verb questions (24 PYQs) test whether you know how the <strong>particle</strong> (up, out, off, away, into, through) transforms the base verb. Think of particles geometrically before memorizing individual pairs.')}
${MAP('Particle Direction Map', `<svg id="ip-part" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="18" width="150" height="104" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="95" y="42" text-anchor="middle" fill="#1e40af" font-size="13" font-weight="700" font-family="sans-serif">UP</text>
  <text x="95" y="62" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Complete / Increase</text>
  <text x="95" y="81" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">give up = quit</text>
  <text x="95" y="96" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">bring up = raise</text>
  <text x="95" y="111" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">wrap up = finish</text>

  <rect x="184" y="18" width="150" height="104" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="259" y="42" text-anchor="middle" fill="#166534" font-size="13" font-weight="700" font-family="sans-serif">OUT</text>
  <text x="259" y="62" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Emit / Exhaust / End</text>
  <text x="259" y="81" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">give out = emit</text>
  <text x="259" y="96" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">carry out = execute</text>
  <text x="259" y="111" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">rule out = exclude</text>

  <rect x="348" y="18" width="150" height="104" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="423" y="42" text-anchor="middle" fill="#854d0e" font-size="13" font-weight="700" font-family="sans-serif">OFF</text>
  <text x="423" y="62" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Cancel / Delay / Leave</text>
  <text x="423" y="81" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">call off = cancel</text>
  <text x="423" y="96" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">put off = postpone</text>
  <text x="423" y="111" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">take off = depart</text>

  <rect x="512" y="18" width="148" height="104" rx="8" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.5"/>
  <text x="586" y="42" text-anchor="middle" fill="#9d174d" font-size="13" font-weight="700" font-family="sans-serif">AWAY / DOWN</text>
  <text x="586" y="62" text-anchor="middle" fill="#334155" font-size="10.5" font-family="sans-serif">Remove / Abolish / Reduce</text>
  <text x="586" y="81" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">do away with = abolish</text>
  <text x="586" y="96" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">turn down = reject</text>
  <text x="586" y="111" text-anchor="middle" fill="#475569" font-size="10" font-family="sans-serif">break down = fail</text>
</svg>`, 'Core particle meanings unlock dozens of phrasal verbs at once.')}
${T(['Base Verb', 'High-Yield Phrasal Verbs & Meanings'], [
  ['<b>Give</b>', '<b>give out</b> (emit / distribute / become exhausted) · <b>give up</b> (quit) · <b>give in</b> (surrender) · <b>give away</b> (reveal / donate)'],
  ['<b>Arrive / Reach</b>', '<b>arrive at</b> (a decision / agreement / conclusion) · <b>arrive in</b> (a city/country) · <b>come to</b> (reach a total / regain consciousness)'],
  ['<b>Do</b>', '<b>do away with</b> (abolish / scrap outdated rules) · <b>do up</b> (renovate / fasten) · <b>do without</b> (manage without)'],
  ['<b>Put</b>', '<b>put off</b> (postpone) · <b>put out</b> (extinguish) · <b>put up with</b> (tolerate) · <b>put aside</b> (save for later)'],
  ['<b>Call</b>', '<b>call off</b> (cancel) · <b>call on</b> (visit a person) · <b>call for</b> (demand / require) · <b>call in</b> (summon)'],
  ['<b>Look</b>', '<b>look into</b> (investigate) · <b>look up to</b> (admire) · <b>look down upon</b> (despise) · <b>look after</b> (take care of)'],
])}
${trap('<b>Arrive at</b> is used for abstract targets (<i>an agreement, a decision, a conclusion</i>). <b>Do away with</b> requires all three words (<i>do + away + with</i>).')}

<h3 data-sec="Proverbs & Fixed Sayings">5. Proverbs & Fixed Sayings</h3>
${C('Proverbs rarely appear alone (1 PYQ) but are tested with the exact same MCQ format as idioms. Focus on the <b>practical moral</b>, not the literal craft or animal named.')}
${T(['Proverb', 'Core Meaning'], [
  ['<b>A stitch in time saves nine</b>', 'Fix a small problem immediately to prevent it from becoming much bigger later'],
  ['<b>Actions speak louder than words</b>', 'What you do matters more than what you promise to do'],
  ['<b>Every cloud has a silver lining</b>', 'Even difficult situations carry some hope or positive side'],
  ['<b>Make hay while the sun shines</b>', 'Take advantage of a favourable opportunity while it lasts'],
  ['<b>Too many cooks spoil the broth</b>', 'Too many people controlling a task ruin the outcome'],
  ['<b>Prevention is better than cure</b>', 'Stopping a problem beforehand is better than fixing it afterward'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Idiom — Disproportionate Judgment (SSC CGL 2026 T2)', 'Choose the meaning of: <b>To strain at a gnat and swallow a camel</b>', '<b>Answer:</b> To object to minor/trivial faults while accepting major/serious ones.<br><i>Tip:</i> Gnat = tiny, camel = huge. Eliminate literal insect/animal options immediately.')}
${ex('2. Proverb — Timely Action (SSC CGL 2026 T2)', 'Choose the meaning of: <b>A stitch in time saves nine</b>', '<b>Answer:</b> A timely effort or early fix prevents a much larger problem later.<br><i>Tip:</i> Ignore literal tailoring options; pick the preventive-action takeaway.')}
${ex('3. Phrasal Verb — Emit (SSC CGL 2026 T2)', 'Radium ________ rays that can damage the eyes. (gives up / gives in / <b>gives out</b> / gives off)', '<b>Answer:</b> <b>gives out</b> (emits / releases; note: SSC PYQ answer key marks <i>gives out</i> here — eliminate <i>gives up</i> = quits and <i>gives in</i> = surrenders).')}
${ex('4. Phrasal Verb — Agreement (SSC CGL 2025 T1)', 'After months of negotiation, the two sides finally ________ an agreement acceptable to both parties.', '<b>Answer:</b> <b>arrived at</b> (used with abstract outcomes like <i>agreement</i>, <i>decision</i>, or <i>conclusion</i>).')}
${ex('5. Idiom — Full Confession (SSC CGL 2025 T1)', 'Choose the meaning of: <b>Make a clean breast of it</b>', '<b>Answer:</b> Confess openly and completely without holding anything back.<br><i>Quick pair:</i> <b>Kick up a row</b> = create a loud fuss/quarrel; <b>Sitting on the fence</b> = undecided; <b>Rising to the occasion</b> = performing well under pressure.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-hall quick check', [
  'Eliminate any option that repeats a literal noun from the idiom (camel, gnat, fence, stitch, breast).',
  'Verify polarity: does the phrase carry positive, negative, or neutral tone?',
  'Check exact prepositions in phrasal verbs: <b>give out</b> (emit), <b>arrive at</b> (agreement), <b>do away with</b> (abolish), <b>call off</b> (cancel), <b>put off</b> (postpone).',
  'Distinguish <b>no gainsaying</b> (undeniable) from negative literal readings of “gain”.',
  'For proverbs, pick the general life lesson — never the literal story.',
  'Read the full sentence stem in context questions before locking your choice.',
])}
{{CTA}}`
