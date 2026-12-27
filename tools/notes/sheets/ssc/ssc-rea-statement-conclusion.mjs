import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master all five SSC CGL critical-reasoning formats—Statement & Conclusion, Assumption, Inference, Course of Action, and Cause & Effect—using strict text-boundary tests and extreme-word elimination.',
  refs: ['RS Aggarwal — Verbal & Non-Verbal Reasoning', 'SSC CGL Tier I & Tier II PYQs 2017–2026'],
  scope: 'Statement & Conclusion, Statement & Assumption, Inferences, Course of Action, Cause & Effect',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '86 tagged (2017–2026): 72 Statement & Conclusion, 6 Course of Action, 5 Inferences, 2 Cause & Effect, 1 Assumption.'],
  ['Focus', 'Separate what is hidden BEFORE the statement (Assumption), what follows strictly AFTER (Conclusion/Inference), and what is practical (Course of Action).'],
  ['Traps', 'Extreme words (all, only, never, always, must), outside GK/real-world knowledge, and drastic/punitive actions that create a new problem.'],
])}

${MAP('Critical Reasoning Concept Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Critical reasoning concept map">
  <defs>
    <marker id="sc-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="12" font-weight="700">STATEMENT (Given Truth)</text>

  <line x1="270" y1="46" x2="72" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#sc-map-arr)"/>
  <line x1="305" y1="46" x2="206" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#sc-map-arr)"/>
  <line x1="340" y1="46" x2="340" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#sc-map-arr)"/>
  <line x1="375" y1="46" x2="474" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#sc-map-arr)"/>
  <line x1="410" y1="46" x2="608" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#sc-map-arr)"/>

  <rect x="8" y="84" width="128" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="72" y="105" text-anchor="middle" fill="#1d4ed8" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Assumption</text>
  <text x="72" y="121" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Hidden premise</text>
  <text x="72" y="134" text-anchor="middle" fill="#64748b" font-family="system-ui, sans-serif" font-size="9">BEFORE statement</text>

  <rect x="142" y="84" width="128" height="58" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="206" y="105" text-anchor="middle" fill="#047857" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Conclusion</text>
  <text x="206" y="121" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Direct deduction</text>
  <text x="206" y="134" text-anchor="middle" fill="#64748b" font-family="system-ui, sans-serif" font-size="9">100% from text</text>

  <rect x="276" y="84" width="128" height="58" rx="6" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="340" y="105" text-anchor="middle" fill="#6d28d9" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Inference</text>
  <text x="340" y="121" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Strongly implied</text>
  <text x="340" y="134" text-anchor="middle" fill="#64748b" font-family="system-ui, sans-serif" font-size="9">Logical reading</text>

  <rect x="410" y="84" width="128" height="58" rx="6" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>
  <text x="474" y="105" text-anchor="middle" fill="#c2410c" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Course of Action</text>
  <text x="474" y="121" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Practical step</text>
  <text x="474" y="134" text-anchor="middle" fill="#64748b" font-family="system-ui, sans-serif" font-size="9">Solves, no new harm</text>

  <rect x="544" y="84" width="128" height="58" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="608" y="105" text-anchor="middle" fill="#b91c1c" font-family="system-ui, sans-serif" font-size="11" font-weight="700">Cause &amp; Effect</text>
  <text x="608" y="121" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="9.5">Event linkage</text>
  <text x="608" y="134" text-anchor="middle" fill="#64748b" font-family="system-ui, sans-serif" font-size="9">Time + logic order</text>
</svg>`, 'Every SSC CGL critical-reasoning question reduces to identifying which side of the Statement the option lives on.')}

<h3 data-sec="Core Comparison Matrix">1. Core Comparison Matrix</h3>
${C('SSC examiners treat the given statement as <strong>absolute truth</strong>, even if it contradicts real-world facts. Your first 5 seconds should classify the question stem—because an option that is a valid <em>assumption</em> is often invalid as a <em>conclusion</em>.')}
${T(
  ['Type', 'Time / Logic Position', 'Test Question', 'Reject If...'],
  [
    ['<b>Assumption</b>', 'Before statement (implicit)', 'Would the speaker believe this before speaking?', 'It restates the text, or contradicts the speaker’s intent.'],
    ['<b>Conclusion</b>', 'After statement (explicit/direct)', 'Must this be 100% true from the statement alone?', 'It needs outside GK, speculation, or "might/maybe" leaps.'],
    ['<b>Inference</b>', 'Reading between the lines', 'Does the statement strongly support this?', 'It over-generalises or reverses cause and effect.'],
    ['<b>Course of Action</b>', 'After problem (administrative)', 'Does it practically reduce/solve the problem?', 'It is extreme, drastic, illegal, or creates a bigger issue.'],
    ['<b>Cause &amp; Effect</b>', 'Between two statements A &amp; B', 'Did A happen first and directly trigger B?', 'Both stem from an independent or common third cause.'],
  ]
)}

${key('The <b>Negation Test</b> kills 90% of assumption errors: negate the option. If the original statement suddenly becomes absurd or pointless, the assumption is <b>implicit</b>.')}

<h3 data-sec="Statement and Conclusion">2. Statement &amp; Conclusion</h3>
${C('A conclusion is a <strong>strict logical consequence</strong> of the statement. Do not bring personal opinions, social norms, or general knowledge into the room—only what is locked inside the given sentence(s).')}
${bento(
  span(6, DEF('Valid Conclusion', 'Directly follows from the facts, qualifiers (<em>some, most, only</em>), and relationships stated in the text without introducing new entities.')),
  span(6, DEF('Invalid Conclusion', 'Uses broader scope (<em>all</em> from <em>some</em>), injects external facts, gives moral advice, or flips a one-way statement into a two-way one.'))
)}

<div class="diagram">
<svg viewBox="0 0 680 118" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Conclusion validity filter pipeline">
  <defs>
    <marker id="sc-flow-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="10" y="24" width="142" height="58" rx="7" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <text x="81" y="47" text-anchor="middle" fill="#0f172a" font-family="system-ui, sans-serif" font-size="11" font-weight="700">1. Read Literal Text</text>
  <text x="81" y="65" text-anchor="middle" fill="#475569" font-family="system-ui, sans-serif" font-size="9.5">Ignore outside facts</text>

  <line x1="152" y1="53" x2="178" y2="53" stroke="#334155" stroke-width="1.5" marker-end="url(#sc-flow-arr)"/>

  <rect x="180" y="24" width="146" height="58" rx="7" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="253" y="47" text-anchor="middle" fill="#b91c1c" font-family="system-ui, sans-serif" font-size="11" font-weight="700">2. Scan Extreme Words</text>
  <text x="253" y="65" text-anchor="middle" fill="#7f1d1d" font-family="system-ui, sans-serif" font-size="9.5">all · only · never · must</text>

  <line x1="326" y1="53" x2="352" y2="53" stroke="#334155" stroke-width="1.5" marker-end="url(#sc-flow-arr)"/>

  <rect x="354" y="24" width="150" height="58" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="429" y="47" text-anchor="middle" fill="#1d4ed8" font-family="system-ui, sans-serif" font-size="11" font-weight="700">3. Check Scope Match</text>
  <text x="429" y="65" text-anchor="middle" fill="#1e3a8a" font-family="system-ui, sans-serif" font-size="9.5">No new group or time</text>

  <line x1="504" y1="53" x2="530" y2="53" stroke="#334155" stroke-width="1.5" marker-end="url(#sc-flow-arr)"/>

  <rect x="532" y="24" width="138" height="58" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="601" y="47" text-anchor="middle" fill="#047857" font-family="system-ui, sans-serif" font-size="11" font-weight="700">4. Accept / Reject</text>
  <text x="601" y="65" text-anchor="middle" fill="#065f46" font-family="system-ui, sans-serif" font-size="9.5">100% certain = follows</text>

  <text x="340" y="104" text-anchor="middle" fill="#64748b" font-family="system-ui, sans-serif" font-size="10">Rule of thumb: A soft conclusion with "some" or "may" can follow a strong statement, never the reverse.</text>
</svg>
</div>

${T(
  ['Qualifier in Statement', 'Safe Conclusion', 'Trap Conclusion (Reject)'],
  [
    ['"Some A are B"', 'Some B are A', 'All A are B / Some A are not B'],
    ['"Most / Many A are B"', 'Not all A are necessarily B (if unstated)', 'All A are B / No A is B'],
    ['"Only A can do X"', 'Everyone doing X is A', 'All A do X'],
    ['"A causes B"', 'Reducing A may reduce B', 'B is caused ONLY by A'],
  ]
)}
${trap('A statement saying "Hard work leads to success" does <b>not</b> mean "Only hard work leads to success" or "Lazy people never succeed". Never invent the converse or inverse!')}

<h3 data-sec="Assumptions and Inferences">3. Statement &amp; Assumption + Inferences</h3>
${C('<strong>Assumptions</strong> are the unstated beliefs that the author takes for granted when making the statement (especially common in notices, circulars, and ads). <strong>Inferences</strong> are conclusions drawn carefully from what is explicitly said.')}
${bento(
  span(6, VS(
    'Implicit Assumption (Valid)',
    ['Matches speaker’s purpose', 'Appeals, warnings, notices expect readers to notice and obey', 'Survives the Negation Test'],
    'Explicit Trap (Invalid)',
    ['Directly paraphrases the statement', 'Introduces extreme words (everyone, always, only)', 'Mentions unrelated future events']
  )),
  span(6, PTS('Quick Notice / Circular Rules', [
    '<b>Prohibition</b> ("No mobile phones in class") → assumes students bring phones AND phones cause distraction.',
    '<b>Advertisement</b> ("Buy X for faster hair growth") → assumes people want faster hair growth.',
    '<b>Warning</b> ("Smoking kills") → assumes the warning has some persuasive/deterrent effect.',
    '<b>Suggestion</b> ("Use public transport to cut smog") → assumes people listen to advice and alternatives exist.',
  ]))
)}
${key('For <b>Inference</b> questions (frequently seen in SSC CGL Tier-2), remember: an inference is <em>not</em> a wild guess. Ask: "Can I defend this answer strictly by pointing at words inside the statement?" If yes, it follows.')}

<h3 data-sec="Course of Action">4. Course of Action (High-Yield 2025–26 Pattern)</h3>
${C('Recent SSC CGL papers (Tier-1 &amp; Tier-2) heavily test <strong>Course of Action</strong> and administrative decision-making: a problem statement is followed by 2 proposed actions. Judge each action on <strong>effectiveness</strong> and <strong>proportionality</strong>.')}

<div class="diagram">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Course of action evaluation checklist">
  <rect x="14" y="14" width="205" height="92" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="116" y="36" text-anchor="middle" fill="#047857" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">ACCEPT (Practical Action)</text>
  <text x="26" y="56" fill="#065f46" font-family="system-ui, sans-serif" font-size="10">• Directly targets the root cause</text>
  <text x="26" y="74" fill="#065f46" font-family="system-ui, sans-serif" font-size="10">• Balanced, legal, reversible step</text>
  <text x="26" y="92" fill="#065f46" font-family="system-ui, sans-serif" font-size="10">• Investigate / audit / train / warn</text>

  <rect x="238" y="14" width="205" height="92" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="340" y="36" text-anchor="middle" fill="#b91c1c" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">REJECT (Extreme Action)</text>
  <text x="250" y="56" fill="#7f1d1d" font-family="system-ui, sans-serif" font-size="10">• Total ban or shutting everything</text>
  <text x="250" y="74" fill="#7f1d1d" font-family="system-ui, sans-serif" font-size="10">• Instant firing / suspension</text>
  <text x="250" y="92" fill="#7f1d1d" font-family="system-ui, sans-serif" font-size="10">• Creates a bigger new problem</text>

  <rect x="462" y="14" width="204" height="92" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>
  <text x="564" y="36" text-anchor="middle" fill="#c2410c" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700">DUAL-ACTION RULE</text>
  <text x="474" y="56" fill="#7c2d12" font-family="system-ui, sans-serif" font-size="10">• 1. Short-term fix + 2. Audit</text>
  <text x="474" y="74" fill="#7c2d12" font-family="system-ui, sans-serif" font-size="10">• Both can follow simultaneously</text>
  <text x="474" y="92" fill="#7c2d12" font-family="system-ui, sans-serif" font-size="10">• Unless one replaces the other</text>
</svg>
</div>

${T(
  ['Problem in Statement', 'Follows (Balanced)', 'Does NOT Follow (Extreme / Unrelated)'],
  [
    ['Frequent data breaches', 'Hire a cybersecurity team; run audits', 'Shut down the entire IT infrastructure'],
    ['Rising online fraud', 'Mandatory cyber awareness training', 'Remove all online payment options'],
    ['Student skips assignments', 'Give extra time and counseling', 'Immediately suspend the student'],
    ['Quarterly report manipulation', 'Conduct internal audit + punish guilty', 'Ignore it or fire the whole department'],
  ]
)}
${trap('A harsh punishment is valid <b>only after</b> guilt is established (e.g., "take strict action against the guilty staff" after an internal audit). Instant blanket punishment without investigation is almost always wrong.')}

<h3 data-sec="Cause and Effect">5. Cause &amp; Effect</h3>
${C('Two statements (I) and (II) are given. First check <strong>temporal order</strong> (a cause must happen before its effect), then check whether a <strong>direct mechanism</strong> links them—or if both are effects of a third factor.')}

<div class="diagram">
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three cause and effect relationship patterns">
  <defs>
    <marker id="sc-ce-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Direct -->
  <rect x="12" y="12" width="208" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="116" y="32" text-anchor="middle" fill="#0f172a" font-family="system-ui, sans-serif" font-size="11" font-weight="700">1. Direct Link</text>
  <rect x="28" y="50" width="66" height="32" rx="5" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="61" y="70" text-anchor="middle" fill="#1d4ed8" font-family="system-ui, sans-serif" font-size="10" font-weight="700">Cause I</text>
  <line x1="94" y1="66" x2="132" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#sc-ce-arr)"/>
  <rect x="134" y="50" width="68" height="32" rx="5" fill="#dcfce7" stroke="#10b981"/>
  <text x="168" y="70" text-anchor="middle" fill="#047857" font-family="system-ui, sans-serif" font-size="10" font-weight="700">Effect II</text>
  <text x="116" y="102" text-anchor="middle" fill="#64748b" font-family="system-ui, sans-serif" font-size="9.5">Or reversed: II causes I</text>

  <!-- Common cause -->
  <rect x="236" y="12" width="208" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-family="system-ui, sans-serif" font-size="11" font-weight="700">2. Common Cause</text>
  <rect x="296" y="40" width="88" height="24" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="340" y="56" text-anchor="middle" fill="#92400e" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700">Hidden Cause C</text>
  <line x1="322" y1="64" x2="292" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#sc-ce-arr)"/>
  <line x1="358" y1="64" x2="388" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#sc-ce-arr)"/>
  <rect x="252" y="80" width="76" height="24" rx="5" fill="#dcfce7" stroke="#10b981"/>
  <text x="290" y="96" text-anchor="middle" fill="#047857" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700">Effect I</text>
  <rect x="352" y="80" width="76" height="24" rx="5" fill="#dcfce7" stroke="#10b981"/>
  <text x="390" y="96" text-anchor="middle" fill="#047857" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700">Effect II</text>

  <!-- Independent -->
  <rect x="460" y="12" width="208" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="564" y="32" text-anchor="middle" fill="#0f172a" font-family="system-ui, sans-serif" font-size="11" font-weight="700">3. Independent Causes</text>
  <rect x="478" y="50" width="72" height="32" rx="5" fill="#fee2e2" stroke="#ef4444"/>
  <text x="514" y="70" text-anchor="middle" fill="#b91c1c" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700">Cause X → I</text>
  <rect x="578" y="50" width="72" height="32" rx="5" fill="#fee2e2" stroke="#ef4444"/>
  <text x="614" y="70" text-anchor="middle" fill="#b91c1c" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700">Cause Y → II</text>
  <text x="564" y="102" text-anchor="middle" fill="#64748b" font-family="system-ui, sans-serif" font-size="9.5">Unrelated events, same theme</text>
</svg>
</div>

${STEPS('3-Step Cause & Effect Test', [
  ['Time check', 'Ask which event happens first. An effect can never precede its cause.'],
  ['Mechanism check', 'Say "Because of I, II happened." If it sounds forced or reversed, swap them.'],
  ['Common-cause check', 'If both are similar outcomes (e.g., prices of vegetables AND fuel both rose), test for a common hidden trigger like a transport strike or heavy rains.'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Course of Action — Data Breaches (SSC CGL 2025 Pattern)',
  '<b>Statement:</b> A company is facing frequent data breaches.<br><b>Course of Action:</b> 1. Hire a cybersecurity team. 2. Shut down the IT infrastructure.',
  '<b>Answer: Only Course of Action 1 follows.</b><br>Action 1 directly addresses the root cause (weak security) without crippling operations. Action 2 is extreme and creates a massive new problem (business stops).'
)}
${ex(
  '2. Statement &amp; Assumption — School Circular (SSC CGL 2025 Pattern)',
  '<b>Statement:</b> A school circular states: "Mobile phones are not allowed inside classrooms."<br><b>Assumptions:</b> I. Phones distract students. II. Students often bring phones to class.',
  '<b>Answer: Both I and II are implicit.</b><br>Apply the Negation Test: if phones did <em>not</em> distract students, or if students <em>never</em> brought phones to class, there would be no need to issue this circular.'
)}
${ex(
  '3. Inferences — Renewable Energy (SSC CGL 2025 Pattern)',
  '<b>Statement:</b> The company has decided to switch to renewable energy sources for its operations.<br><b>Inferences:</b> I. The company aims to reduce its carbon footprint. II. The company’s current energy sources are non-renewable.',
  '<b>Answer: Only II (or Both depending on strictness — check wording!).</b><br>Notice: switching <em>to</em> renewable energy logically implies current sources are non-renewable (II), unless already partially renewable. Always prefer the inference most directly tied to the verb ("switch to") over assumed motives when options are contrasted.'
)}
${ex(
  '4. Course of Action — Dual Action (SSC CGL 2025 Pattern)',
  '<b>Statement:</b> A manager finds data manipulation in quarterly reports.<br><b>Course of Action:</b> 1. Conduct an internal audit. 2. Take strict action against guilty staff.',
  '<b>Answer: Both 1 and 2 follow.</b><br>Action 1 investigates the scope and identifies who is responsible. Action 2 targets only the <em>guilty</em> staff (not the whole team), so it is balanced, legal, and proportional.'
)}
${ex(
  '5. Cause &amp; Effect — Common Cause Pattern',
  '<b>Statement I:</b> The local municipal body has increased water supply timings in all zones.<br><b>Statement II:</b> Residents reported reduced water shortage complaints over the past week.',
  '<b>Answer: Statement I is the cause and Statement II is its effect.</b><br>Increasing supply logically precedes and directly explains the drop in shortage complaints.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('60-Second Exam Hall Check', [
  '<b>Identify the label first:</b> Assumption (before), Conclusion/Inference (after), Course of Action (practical fix), or Cause &amp; Effect (link).',
  '<b>Flag extreme words instantly:</b> <em>all, only, always, never, every, must, completely, ban all</em> are almost always traps.',
  '<b>Run the Negation Test</b> on assumptions before locking "implicit".',
  '<b>Never add outside GK:</b> treat even bizarre statements as 100% true inside the question.',
  '<b>Course of Action proportionality:</b> prefer <em>audit, counsel, monitor, train, warn</em> over <em>shut down, fire all, suspend immediately</em>.',
  '<b>Cause &amp; Effect order:</b> verify both timeline (before/after) and direct link before ruling out a common third cause.',
])}
{{CTA}}`
