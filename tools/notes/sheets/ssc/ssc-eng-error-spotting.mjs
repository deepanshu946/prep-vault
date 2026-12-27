import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL Error Spotting with the 6-scan grammar protocol: Subject-Verb Agreement, Tenses & Conditionals, Prepositions, Pronouns, Articles, and Uncountable/Redundancy traps.',
  refs: ['Wren & Martin High School English Grammar', 'SP Bakshi Objective General English', 'SSC CGL PYQs 2017–2026 (817 tagged)'],
  scope: 'Subject-Verb Agreement (764 PYQs), Tenses (32 PYQs), Prepositions (13 PYQs), Pronouns (5 PYQs), Articles (2 PYQs), No Error (1 PYQ), Uncountable Nouns, Parallelism & Redundancy',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '817 total (2017–2026). Subject-Verb Agreement dominates (764 PYQs), followed by Tenses (32), Prepositions (13), Pronouns (5), Articles (2).'],
  ['Focus', 'Scan in strict order: Subject-Verb link → Tense/Conditional → Fixed Preposition → Uncountable Noun/Redundancy → Pronoun/Article.'],
  ['Traps', 'Intervening prepositional phrases, plural-looking uncountables (advices, evidences), double comparatives/redundancy (adequate enough), and broken parallelism.'],
])}

${MAP('6-Scan Error Spotting Protocol', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Six-step error spotting scan order">
  <defs>
    <marker id="es-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="94" height="62" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="55" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. S–V</text>
  <text x="55" y="64" text-anchor="middle" font-size="9.5" fill="#334155">Head noun</text>
  <text x="55" y="76" text-anchor="middle" font-size="9.5" fill="#334155">vs verb</text>
  <line x1="102" y1="55" x2="118" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#es-arr)"/>

  <rect x="122" y="24" width="94" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="169" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">2. Tense</text>
  <text x="169" y="64" text-anchor="middle" font-size="9.5" fill="#334155">Time cue &amp;</text>
  <text x="169" y="76" text-anchor="middle" font-size="9.5" fill="#334155">conditionals</text>
  <line x1="216" y1="55" x2="232" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#es-arr)"/>

  <rect x="236" y="24" width="94" height="62" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="283" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">3. Prep.</text>
  <text x="283" y="64" text-anchor="middle" font-size="9.5" fill="#334155">Fixed idiom</text>
  <text x="283" y="76" text-anchor="middle" font-size="9.5" fill="#334155">collocation</text>
  <line x1="330" y1="55" x2="346" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#es-arr)"/>

  <rect x="350" y="24" width="94" height="62" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="397" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">4. Noun</text>
  <text x="397" y="64" text-anchor="middle" font-size="9.5" fill="#334155">Uncountable</text>
  <text x="397" y="76" text-anchor="middle" font-size="9.5" fill="#334155">&amp; form</text>
  <line x1="444" y1="55" x2="460" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#es-arr)"/>

  <rect x="464" y="24" width="94" height="62" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="511" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">5. Pron/Art</text>
  <text x="511" y="64" text-anchor="middle" font-size="9.5" fill="#334155">Case, ref &amp;</text>
  <text x="511" y="76" text-anchor="middle" font-size="9.5" fill="#334155">a / an / the</text>
  <line x1="558" y1="55" x2="574" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#es-arr)"/>

  <rect x="578" y="24" width="94" height="62" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="625" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">6. Parallel</text>
  <text x="625" y="64" text-anchor="middle" font-size="9.5" fill="#334155">Redundancy</text>
  <text x="625" y="76" text-anchor="middle" font-size="9.5" fill="#334155">or No Error</text>
  <text x="340" y="108" text-anchor="middle" font-size="10" fill="#64748b">Read the whole sentence once; locate the finite verb first, then trace left to the true subject.</text>
</svg>`, 'High-speed scan sequence tuned to SSC CGL PYQ frequency.')}

<h3 data-sec="Subject-Verb Agreement">1. Subject-Verb Agreement (High Yield: 764 PYQs)</h3>
${C('Always strip out intervening phrases (<em>of ..., with ..., along with ..., together with ..., as well as ..., in addition to ..., besides ...</em>) to isolate the true head subject before matching the verb.')}

${MAP('Subject-Verb Matching Map', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Subject-Verb agreement branching">
  <rect x="12" y="42" width="128" height="44" rx="8" fill="#1e293b"/>
  <text x="76" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Find Connector</text>
  <text x="76" y="76" text-anchor="middle" font-size="9.5" fill="#cbd5e1">between S1 &amp; S2</text>

  <line x1="140" y1="54" x2="188" y2="26" stroke="#2563eb" stroke-width="1.5"/>
  <line x1="140" y1="64" x2="188" y2="64" stroke="#059669" stroke-width="1.5"/>
  <line x1="140" y1="74" x2="188" y2="102" stroke="#d97706" stroke-width="1.5"/>

  <rect x="188" y="6" width="248" height="36" rx="6" fill="#eff6ff" stroke="#2563eb"/>
  <text x="312" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">with, along with, as well as, besides</text>
  <text x="312" y="34" text-anchor="middle" font-size="9.5" fill="#334155">Verb agrees with FIRST subject (S1)</text>

  <rect x="188" y="46" width="248" height="36" rx="6" fill="#ecfdf5" stroke="#059669"/>
  <text x="312" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">either…or, neither…nor, not only…but also</text>
  <text x="312" y="74" text-anchor="middle" font-size="9.5" fill="#334155">Verb agrees with NEAREST subject (S2)</text>

  <rect x="188" y="86" width="248" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="312" y="101" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">S1 and S2 (distinct vs single idea)</text>
  <text x="312" y="114" text-anchor="middle" font-size="9.5" fill="#334155">Distinct = Plural | Single unit = Singular</text>

  <rect x="462" y="24" width="204" height="80" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="564" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Always Singular</text>
  <text x="564" y="61" text-anchor="middle" font-size="9.5" fill="#334155">Each, Every, Either, Neither</text>
  <text x="564" y="75" text-anchor="middle" font-size="9.5" fill="#334155">Everyone, Nobody, Someone</text>
  <text x="564" y="89" text-anchor="middle" font-size="9.5" fill="#334155">One of + plural N + sing. V</text>
</svg>`, 'Three core connector rules cover the majority of SSC S–V questions.')}

${T(['Rule / Trigger', 'Verb Number', 'SSC Example / Pattern'], [
  ['<strong>One of / Each of / Neither of</strong> + plural noun', 'Singular', 'One of the <em>students</em> <strong>has</strong> (not have) passed.'],
  ['<strong>A number of</strong> + plural noun', 'Plural', 'A number of issues <strong>were</strong> raised.'],
  ['<strong>The number of</strong> + plural noun', 'Singular', 'The number of applicants <strong>is</strong> rising.'],
  ['<strong>More than one</strong> + singular noun', 'Singular', 'More than one officer <strong>was</strong> present.'],
  ['<strong>More + plural noun + than one</strong>', 'Plural', 'More officers than one <strong>were</strong> present.'],
  ['<strong>Collective noun</strong> (committee, jury, team)', 'Sing. (unit) / Pl. (divided)', 'The jury <strong>was</strong> unanimous; the jury <strong>were</strong> divided.'],
  ['<strong>Many a / an</strong> + singular noun', 'Singular', 'Many a soldier <strong>has</strong> sacrificed his life.'],
  ['<strong>Percentage / fraction / half of</strong>', 'Matches noun after <em>of</em>', 'Half of the <em>milk</em> <strong>is</strong> gone; half of the <em>apples</em> <strong>are</strong> bad.'],
])}

${bento(
  span(6, key('<strong>Article trick with "and":</strong> <em>The director and producer <strong>is</strong></em> (1 person) vs <em>The director and <strong>the</strong> producer <strong>are</strong></em> (2 persons).')),
  span(6, trap('<strong>Relative pronoun trap:</strong> <em>He is one of the players who <strong>have</strong></em> (verb matches <em>players</em>). <em>He is the <strong>only</strong> one of the players who <strong>has</strong></em>.'))
)}

<h3 data-sec="Uncountable Nouns & Word Form">2. Uncountable Nouns, Word Form &amp; Redundancy</h3>
${C('Recent SSC CGL Tier-1/2 papers heavily test pluralised uncountable nouns, awkward noun suffixes, and redundant modifiers inside S–V error-spotting slots.')}

${T(['Wrong (SSC Trap)', 'Correct Usage', 'Rule'], [
  ['advices / evidences / informations', 'advice / evidence / information', 'Uncountable nouns take <strong>no -s</strong> and use <em>pieces of</em> if counted.'],
  ['sceneries / furnitures / luggages', 'scenery / furniture / luggage', 'Always singular uncountable; verb stays singular.'],
  ['greater <strong>accurateness</strong>', 'greater <strong>accuracy</strong>', 'Prefer standard established noun form over coined <em>-ness</em>.'],
  ['<strong>adequate enough</strong> / return back', '<strong>adequate</strong> / return', 'Remove redundant words repeating the same meaning.'],
  ['invest <strong>more</strong> six hundred crores', 'invest <strong>more than</strong> six hundred crores', 'Comparative <em>more</em> requires <em>than</em> before a quantity.'],
])}

<h3 data-sec="Tenses & Conditionals">3. Tenses &amp; Conditionals (32 PYQs)</h3>
${C('Look for time-marker adverbs first: <em>yesterday / ago / in 2020</em> lock Simple Past; <em>since / for / yet / already</em> lock Perfect; <em>by the time</em> locks Past/Future Perfect.')}

${MAP('Conditional Tense Ladder', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three conditional sentence types">
  <rect x="10" y="16" width="206" height="82" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="113" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Type 1 (Real / Likely)</text>
  <text x="113" y="58" text-anchor="middle" font-size="10" fill="#0f172a">If + Present Simple</text>
  <text x="113" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">will / shall / can + V1</text>

  <rect x="237" y="16" width="206" height="82" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="340" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Type 2 (Unreal Present)</text>
  <text x="340" y="58" text-anchor="middle" font-size="10" fill="#0f172a">If + V2 / were (all subjects)</text>
  <text x="340" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">would / could + V1</text>

  <rect x="464" y="16" width="206" height="82" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="567" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">Type 3 (Unreal Past)</text>
  <text x="567" y="58" text-anchor="middle" font-size="10" fill="#0f172a">If + had + V3  (or Had + S + V3)</text>
  <text x="567" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#be185d">would / might / could have + V3</text>

  <text x="340" y="112" text-anchor="middle" font-size="9.5" fill="#64748b">Never put "will" or "would" inside the if-clause; match parallel verbs after "or / and".</text>
</svg>`, 'Master the three conditional pairings and watch for inverted "Had + S + V3".')}

${bento(
  span(6, key('<strong>Two past actions:</strong> Earlier action = <strong>had + V3</strong>; later action = <strong>V2</strong>. Example: <em>The train <strong>had left</strong> before we <strong>reached</strong> the station.</em>')),
  span(6, trap('<strong>Parallelism after modals:</strong> <em>might have postponed or even <strong>cancel</strong></em> is WRONG → use <em><strong>cancelled</strong></em> (V3) to match <em>postponed</em>.'))
)}

<h3 data-sec="Prepositions & Fixed Collocations">4. Prepositions &amp; Fixed Collocations (13 PYQs)</h3>
${C('SSC loves testing exact idiomatic prepositions and verbs that take <strong>no preposition</strong> in active voice.')}

${T(['Correct Expression', 'Common Error', 'Quick Cue'], [
  ['peals <strong>of</strong> laughter', 'peals <em>for</em> laughter', 'Fixed idiom (burst into peals of laughter)'],
  ['senior / junior / superior / prefer <strong>to</strong>', '… <em>than</em>', 'Latin comparatives take <strong>to</strong>'],
  ['comply <strong>with</strong> / abide <strong>by</strong>', 'comply <em>to</em> / abide <em>with</em>', 'Fixed legal/official pairs'],
  ['consist <strong>of</strong> / comprise (no <em>of</em>)', 'comprise <em>of</em>', '<em>Comprise = consist of</em>'],
  ['enter / discuss / describe / order (no prep.)', 'discuss <em>about</em> / order <em>for</em>', 'Transitive verbs take direct object'],
  ['<strong>between</strong> A and B / <strong>among</strong> 3+', 'between 3+ items', 'Two vs more than two'],
  ['<strong>since</strong> (point) / <strong>for</strong> (duration)', 'since two hours', 'Since 2020; for two hours'],
])}

<h3 data-sec="Pronouns & Articles">5. Pronouns (5 PYQs) &amp; Articles (2 PYQs)</h3>
${bento(
  span(6, T(['Pronoun Rule', 'Correct Form'], [
    ['Good order (2-3-1)', 'You, he, and I <strong>are</strong> ready.'],
    ['Confession / guilt (1-2-3)', 'I, you, and he <strong>are</strong> to blame.'],
    ['After <em>It is / was</em>', 'It was <strong>he</strong> (subjective) who called.'],
    ['After <em>let / between / preposition</em>', 'Between you and <strong>me</strong> (objective).'],
    ['<em>Each other</em> vs <em>One another</em>', '2 = each other; 3+ = one another.'],
    ['Antecedent agreement', 'One must do <strong>one’s</strong> (not his) duty.'],
  ])),
  span(6, T(['Article Rule', 'Correct Form'], [
    ['Sound, not letter (a / an)', '<strong>an</strong> MLA, <strong>an</strong> honest man, <strong>a</strong> university.'],
    ['Unique / superlative / ordinals', '<strong>the</strong> sun, <strong>the</strong> best, <strong>the</strong> first.'],
    ['Abstract / uncountable (general)', 'No article: <em>Honesty is the best policy.</em>'],
    ['<em>The</em> + comparative pair', '<strong>The</strong> higher you go, <strong>the</strong> cooler it gets.'],
    ['Languages &amp; meals (general)', 'No article: <em>speak English; have lunch.</em>'],
    ['Specific reference', '<strong>The</strong> advice you gave was helpful.'],
  ]))
)}

<h3 data-sec="No Error & Exam Strategy">6. No Error Discipline &amp; Time Split</h3>
${MAP('Decision Flow for No Error', `<svg viewBox="0 0 680 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision flow for choosing No Error">
  <rect x="10" y="20" width="145" height="50" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="82" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Read full sentence</text>
  <text x="82" y="57" text-anchor="middle" font-size="9.5" fill="#475569">Ignore minor style</text>

  <line x1="155" y1="45" x2="185" y2="45" stroke="#475569" stroke-width="1.5"/>

  <rect x="185" y="20" width="155" height="50" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="262" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Run 6-Scan Checks</text>
  <text x="262" y="57" text-anchor="middle" font-size="9.5" fill="#334155">S-V, Tense, Prep, Noun</text>

  <line x1="340" y1="45" x2="370" y2="45" stroke="#475569" stroke-width="1.5"/>

  <rect x="370" y="20" width="145" height="50" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="442" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Found rule break?</text>
  <text x="442" y="57" text-anchor="middle" font-size="9.5" fill="#475569">Verify with a fix</text>

  <line x1="515" y1="45" x2="545" y2="45" stroke="#059669" stroke-width="1.5"/>

  <rect x="545" y="20" width="125" height="50" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="607" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">No fix needed?</text>
  <text x="607" y="57" text-anchor="middle" font-size="9.5" fill="#065f46">Pick "No Error"</text>
</svg>`, 'Never invent an error in a grammatically sound sentence just because the phrasing sounds formal.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Fixed Preposition Idiom (SSC CGL 2026 T2)', 'The whole family (A)/ would burst into (B)/ peals for laughter. (C)/ No Error (D)', '<strong>Answer: (C)</strong>. The fixed idiom is <em>peals <strong>of</strong> laughter</em>, not <em>for laughter</em>.')}
${ex('2. Uncountable Noun Trap (SSC CGL 2025 T1)', 'The workshop aims at providing entrepreneurs (1)/ with practical advices (2)/ on scaling operations (3)/ in emerging markets. (4)', '<strong>Answer: (2)</strong>. <em>Advice</em> is uncountable; replace <em>advices</em> with <strong>advice</strong> (or <em>pieces of advice</em>).')}
${ex('3. Uncountable + S–V Context (SSC CGL 2025 T1)', 'Several of the evidences (1)/ presented during the hearing (2)/ were considered circumstantial at best (3)/ and irrelevant at worst. (4)', '<strong>Answer: (1)</strong>. <em>Evidence</em> is uncountable and cannot take <em>-s</em>. Use <em>Several pieces of evidence</em>.')}
${ex('4. Parallelism in Conditional (SSC CGL 2025 T1)', 'Had the memorandum been clearer, (1)/ the committee might have postponed (2)/ or even cancel (3)/ the meeting for further deliberation. (4)', '<strong>Answer: (3)</strong>. Both verbs follow <em>might have</em>, so use V3: <strong>cancelled</strong> instead of <em>cancel</em>.')}
${ex('5. Redundancy Trap (SSC CGL 2025 T1)', 'The committee debated (1)/ whether the proposed measures (2)/ were adequate enough (3)/ to meet long-term energy goals. (4)', '<strong>Answer: (3)</strong>. <em>Adequate enough</em> is redundant; drop <em>enough</em> (keep <strong>adequate</strong>).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before locking your answer', [
  'Locate the <strong>finite verb</strong> first and trace back to the true head subject (ignore <em>of / with / as well as</em> phrases).',
  'Verify <strong>a number of</strong> (plural verb) vs <strong>the number of</strong> (singular verb), and <strong>one of + plural N + singular V</strong>.',
  'Check Type 3 conditionals: <em>Had + S + V3 → would/might/could have + V3</em>; keep verbs after <em>and/or</em> parallel.',
  'Flag pluralised uncountables: <em>advices, evidences, informations, furnitures, sceneries, luggages</em>.',
  'Spot redundancy immediately: <em>adequate enough, return back, repeat again, more</em> without <em>than</em>.',
  'Confirm fixed prepositions: <em>peals of laughter, senior to, comply with, abide by, consist of</em> (no <em>of</em> after <em>comprise</em>).',
  'Check pronoun case &amp; article sound: <em>between you and me</em>, <em>one’s duty</em>, <em>an MLA</em>, <em>a university</em>.',
])}
{{CTA}}`
