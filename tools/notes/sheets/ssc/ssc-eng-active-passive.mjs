import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Active & Passive Voice revision: tense conversion matrix, continuous/perfect triggers, modals, imperatives, interrogatives, and 5-second elimination.',
  refs: ['Wren & Martin — Active and Passive Voice', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'Simple tenses, continuous & perfect tenses, modals & imperatives, interrogative sentences, infinitives & special structures',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '777 tagged PYQs (2017–2026) — one of the highest-weightage SSC English topics.'],
  ['Focus', 'Simple tenses (760), perfect & continuous (11), modals & imperatives (4), interrogatives (2).'],
  ['Traps', 'Tense shifts, missing "being"/"been", Who → By whom errors, and double-passive clauses.'],
])}
${MAP('Active-Passive Concept Map', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" id="ap-map">
  <defs>
    <marker id="ap-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="20" y="50" width="130" height="50" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="85" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e1b4b">Active Voice</text>
  <text x="85" y="88" text-anchor="middle" font-size="10" fill="#4338ca">Subject + Verb + Object</text>

  <line x1="150" y1="75" x2="212" y2="75" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#ap-arr)"/>
  <text x="181" y="66" text-anchor="middle" font-size="9" font-weight="600" fill="#4f46e5">Swap S &amp; O</text>

  <rect x="216" y="42" width="150" height="66" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="291" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#064e3b">Passive Formula</text>
  <text x="291" y="80" text-anchor="middle" font-size="10" fill="#047857">Obj + be + V3 + by + Sub</text>
  <text x="291" y="96" text-anchor="middle" font-size="9" fill="#065f46">Tense NEVER changes</text>

  <line x1="366" y1="75" x2="418" y2="30" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#ap-arr)"/>
  <line x1="366" y1="75" x2="418" y2="75" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#ap-arr)"/>
  <line x1="366" y1="75" x2="418" y2="120" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#ap-arr)"/>

  <rect x="422" y="10" width="238" height="36" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="541" y="32" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Simple / Continuous / Perfect Tenses</text>

  <rect x="422" y="57" width="238" height="36" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="541" y="79" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Modals, Infinitives &amp; Imperatives</text>

  <rect x="422" y="104" width="238" height="36" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="541" y="126" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Interrogatives &amp; Special Verbs</text>
</svg>`, 'Core transformation: swap Subject and Object, insert the matching "be" form, and always use V3 (past participle).')}

<h3 data-sec="Core Rule & Pronoun Shift">1. Core Rule &amp; Pronoun Shift</h3>
${C('Every voice conversion obeys three laws: (1) Object becomes the new Subject, (2) Main verb becomes <b>be + V3</b> keeping the exact same tense, and (3) Old Subject moves after <b>by</b> (or is dropped when vague: <i>someone, people, they, police</i>).')}
${bento(
  span(6, F('Active → Passive Skeleton', 'S + V + O  →  O + be-form + V3 + (by + S)', 'Always match the new helping verb to the NEW subject.')),
  span(6, F('5-Second Elimination', 'Check: (1) Tense  (2) being/been  (3) S-V agreement', '80% of SSC options die on tense or helping-verb mismatch.'))
)}
${T(['Subject Pronoun', 'Object Pronoun (after by)', 'Example (Active → Passive)'], [
  ['I', 'me', 'I wrote it → It was written <b>by me</b>.'],
  ['We', 'us', 'We saw him → He was seen <b>by us</b>.'],
  ['You', 'you', 'You did this → This was done <b>by you</b>.'],
  ['He / She', 'him / her', 'She helps us → We are helped <b>by her</b>.'],
  ['They / It', 'them / it', 'They sent invites → Invites were sent <b>by them</b>.'],
])}
${key('In passive voice, the verb is <b>always</b> in V3 (past participle). Never change the tense—only change the voice.')}
${trap('<b>Double-check vague agents:</b> Sentences like <i>"Someone stole my bag"</i> drop <i>"by someone"</i> in standard SSC answers → <i>"My bag was stolen."</i>')}

<h3 data-sec="Simple Tenses (760 PYQs)">2. Simple Tenses — Master Conversion Table</h3>
${C('Simple Present, Simple Past, and Simple Future account for the vast majority of SSC CGL voice questions. Memorize the exact <b>be-form</b> injected in each tense.')}
${T(['Tense', 'Active Structure', 'Passive Structure', 'Quick Trigger'], [
  ['Simple Present', 'S + V1 (s/es) + O', 'O + is/am/are + V3 + by S', 'do/does → is/am/are'],
  ['Simple Past', 'S + V2 + O', 'O + was/were + V3 + by S', 'did → was/were'],
  ['Simple Future', 'S + will/shall + V1 + O', 'O + will/shall + be + V3 + by S', 'will → will be'],
])}
${MAP('Helping-Verb Bridge Diagram', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" id="ap-tense">
  <rect x="20" y="18" width="190" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="115" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Simple Present</text>
  <text x="115" y="64" text-anchor="middle" font-size="10.5" fill="#78350f">V1 / do / does</text>
  <text x="115" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">→ is / am / are + V3</text>

  <rect x="245" y="18" width="190" height="84" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="340" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">Simple Past</text>
  <text x="340" y="64" text-anchor="middle" font-size="10.5" fill="#3730a3">V2 / did</text>
  <text x="340" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">→ was / were + V3</text>

  <rect x="470" y="18" width="190" height="84" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="565" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Simple Future</text>
  <text x="565" y="64" text-anchor="middle" font-size="10.5" fill="#166534">will / shall + V1</text>
  <text x="565" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">→ will/shall + be + V3</text>
</svg>`, 'Look only at the verb cluster first: V1 → is/am/are, V2 → was/were, will V1 → will be V3.')}
${trap('In compound sentences with two clauses (e.g., <i>"The burglar destroyed several items. Even the carpet has been torn."</i>), check <b>both</b> clauses—SSC often flips Active→Passive in one clause and leaves Passive→Active or keeps tense intact in the other.')}

<h3 data-sec="Continuous & Perfect Tenses">3. Continuous &amp; Perfect Tenses</h3>
${C('These tenses are the easiest to spot because they carry a mandatory signature word: <b>being</b> for continuous tenses and <b>been</b> for perfect tenses.')}
${T(['Tense', 'Active Structure', 'Passive Structure', 'No Passive?'], [
  ['Present Continuous', 'is/am/are + V-ing', 'is/am/are + <b>being</b> + V3', '—'],
  ['Past Continuous', 'was/were + V-ing', 'was/were + <b>being</b> + V3', '—'],
  ['Future Continuous', 'will be + V-ing', '—', 'NO passive'],
  ['Present Perfect', 'has/have + V3', 'has/have + <b>been</b> + V3', '—'],
  ['Past Perfect', 'had + V3', 'had + <b>been</b> + V3', '—'],
  ['Future Perfect', 'will/shall have + V3', 'will/shall have + <b>been</b> + V3', '—'],
  ['All Perfect Continuous', 'has/have/had/will have been + V-ing', '—', 'NO passive'],
])}
${key('Instant memory hook: <b>-ing → being + V3</b> and <b>has/have/had + V3 → been + V3</b>. If an option drops <i>being</i> or <i>been</i>, eliminate it immediately.')}

<h3 data-sec="Modals, Infinitives & Imperatives">4. Modals, Infinitives &amp; Imperatives</h3>
${C('Modals (<i>can, could, may, might, must, should, ought to, would</i>) take <b>be + V3</b> in simple form and <b>have been + V3</b> in perfect form.')}
${T(['Type', 'Active Structure', 'Passive Structure'], [
  ['Simple Modal', 'Modal + V1', 'Modal + <b>be</b> + V3'],
  ['Perfect Modal', 'Modal + have + V3', 'Modal + have + <b>been</b> + V3'],
  ['Infinitive (to + V1)', 'to + V1', 'to + <b>be</b> + V3'],
  ['Perfect Infinitive', 'to have + V3', 'to have + <b>been</b> + V3'],
  ['Imperative (Order)', 'V1 + O (Open the door)', '<b>Let</b> + O + <b>be</b> + V3'],
  ['Imperative (Request)', 'Please / Kindly + V1', 'You are <b>requested to</b> + V1'],
  ['Imperative (Advice)', 'V1 + O (Help the poor)', 'O + <b>should be</b> + V3 / You are advised to…'],
])}
${MAP('Imperative Decision Tree', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" id="ap-imp">
  <defs>
    <marker id="ap-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="20" y="38" width="145" height="44" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
  <text x="92" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Imperative Sentence</text>

  <line x1="165" y1="60" x2="218" y2="26" stroke="#64748b" stroke-width="1.4" marker-end="url(#ap-arr2)"/>
  <line x1="165" y1="60" x2="218" y2="60" stroke="#64748b" stroke-width="1.4" marker-end="url(#ap-arr2)"/>
  <line x1="165" y1="60" x2="218" y2="94" stroke="#64748b" stroke-width="1.4" marker-end="url(#ap-arr2)"/>

  <rect x="222" y="8" width="438" height="30" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.2"/>
  <text x="441" y="27" text-anchor="middle" font-size="10.5" fill="#1e1b4b">Order / Command  →  Let + Object + be + V3  (e.g., Let it be done.)</text>

  <rect x="222" y="45" width="438" height="30" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
  <text x="441" y="64" text-anchor="middle" font-size="10.5" fill="#064e3b">Request (Please/Kindly)  →  You are requested to + V1</text>

  <rect x="222" y="82" width="438" height="30" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="441" y="101" text-anchor="middle" font-size="10.5" fill="#78350f">Moral / General Advice  →  Object + should be + V3</text>
</svg>`, 'Classify the tone first (order, request, advice) to pick the exact SSC passive opener.')}
${trap('In <i>"Please keep quiet"</i>, never keep <i>"please"</i> inside the passive form—it is already absorbed by <i>"You are requested to keep quiet."</i>')}

<h3 data-sec="Interrogative & Special Structures">5. Interrogative &amp; Special Structures</h3>
${C('For questions, keep the sentence in <b>question word order</b> (Helping Verb BEFORE Subject). Convert the question word first, then apply the normal tense rule.')}
${T(['Question Type', 'Active Example', 'Passive Form'], [
  ['Yes / No (do/does)', 'Do they play cricket?', 'Is cricket played by them?'],
  ['Yes / No (did)', 'Did he write the letter?', 'Was the letter written by him?'],
  ['WH-word (Why/When/Where)', 'Why did you break it?', 'Why was it broken by you?'],
  ['Who', 'Who wrote this book?', '<b>By whom</b> was this book written?'],
  ['Whom', 'Whom did you invite?', '<b>Who</b> was invited by you?'],
])}
${VS(
  'Fixed Prepositions (NOT "by")',
  '<b>Known to</b> (not by)<br><b>Surprised / Amazed / Astonished at</b><br><b>Pleased / Satisfied / Filled with</b><br><b>Interested / Contained in</b>',
  'Double-Object &amp; Complex Verbs',
  'With <i>give/send/tell</i>, either object can become subject.<br><i>"They know him to be honest"</i> → <i>"He is known to be honest."</i><br><i>"People believe that..."</i> → <i>"It is believed that..."</i>'
)}
${MAP('WH-Question Conversion Flow', `<svg viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg" id="ap-wh">
  <defs>
    <marker id="ap-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="20" y="24" width="140" height="48" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/>
  <text x="90" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">1. Keep WH-word</text>
  <text x="90" y="61" text-anchor="middle" font-size="9.5" fill="#4338ca">Who → By whom</text>

  <line x1="160" y1="48" x2="188" y2="48" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#ap-arr3)"/>

  <rect x="192" y="24" width="150" height="48" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>
  <text x="267" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2. Helping Verb</text>
  <text x="267" y="61" text-anchor="middle" font-size="9.5" fill="#334155">BEFORE new Subject</text>

  <line x1="342" y1="48" x2="370" y2="48" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#ap-arr3)"/>

  <rect x="374" y="24" width="140" height="48" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>
  <text x="444" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">3. New Subject</text>
  <text x="444" y="61" text-anchor="middle" font-size="9.5" fill="#334155">(Old Object)</text>

  <line x1="514" y1="48" x2="542" y2="48" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#ap-arr3)"/>

  <rect x="546" y="24" width="114" height="48" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="603" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#064e3b">4. V3 + by S?</text>
  <text x="603" y="61" text-anchor="middle" font-size="9.5" fill="#047857">Keep "?" sign</text>
</svg>`, 'Never revert an interrogative sentence into assertive order (e.g., avoid "Why such a letter was written?").')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Interrogative Passive → Active (SSC CGL Tier-2 2026)',
  'Select the correct active form: <i>"Why was such a letter written by your brother?"</i>',
  '<b>Answer:</b> <i>"Why did your brother write such a letter?"</i><br><b>Shortcut:</b> <i>was + V3</i> signals Simple Past. Keep <i>Why</i>, switch to <i>did + Subject + V1</i>.'
)}
${ex(
  '2. Past Continuous Passive → Active (SSC CGL Tier-2 2026)',
  'Select the correct active form: <i>"The massive exterior wall of the old mansion was being painted by the skilled laborers when it suddenly started raining heavily."</i>',
  '<b>Answer:</b> <i>"The skilled laborers were painting the massive exterior wall of the old mansion when it suddenly started raining heavily."</i><br><b>Shortcut:</b> <i>was being painted</i> → <i>were painting</i> (plural subject <i>laborers</i>). Leave the <i>when</i>-clause untouched.'
)}
${ex(
  '3. Past Perfect Active → Passive (SSC CGL Tier-1 2025)',
  'Change to passive: <i>"They had sent the invitations by courier."</i>',
  '<b>Answer:</b> <i>"The invitations had been sent by courier (by them)."</i><br><b>Shortcut:</b> <i>had + V3</i> → <i>had been + V3</i>. Agent <i>by them</i> is optional/omitted in standard SSC keys.'
)}
${ex(
  '4. Simple Present Negative (SSC CGL Tier-1 2025)',
  'Change to passive: <i>"They don’t allow smoking here."</i>',
  '<b>Answer:</b> <i>"Smoking is not allowed here."</i><br><b>Shortcut:</b> <i>don’t + V1</i> → <i>is/am/are + not + V3</i>. <i>Smoking</i> is singular uncountable → <i>is</i>.'
)}
${ex(
  '5. Passive with Perfect Infinitive (SSC CGL Tier-1 2025)',
  'Convert to active: <i>"The machinery was known to have been operated manually during the testing phase."</i>',
  '<b>Answer:</b> <i>"People knew that they had operated the machinery manually during the testing phase."</i> (or <i>"Someone/They knew the machinery had been operated…"</i>)<br><b>Shortcut:</b> Spot <i>to have been + V3</i> — it maps back to a Past Perfect / active perfect infinitive.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before clicking an option, verify these 6 points:', [
  '<b>Tense lock:</b> Active and passive must be in the exact same tense.',
  '<b>Signature word:</b> Continuous MUST have <i>being</i>; Perfect MUST have <i>been</i>.',
  '<b>Always V3:</b> Every passive main verb must be in the past participle (V3) form.',
  '<b>Pronoun case:</b> Change subject pronouns (<i>I/we/he/she/they</i>) to object pronouns after <i>by</i>.',
  '<b>Interrogative order:</b> Helping verb stays BEFORE the new subject; <i>Who → By whom</i>.',
  '<b>Fixed prepositions:</b> Use <i>known to</i>, <i>surprised at</i>, <i>pleased with</i>, <i>interested in</i> instead of <i>by</i>.',
])}
{{CTA}}`
