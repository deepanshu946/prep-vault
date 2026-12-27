import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Fast, option-driven solving framework for SSC CGL Para Jumbles (PQRS / ABCD), Sentence Rearrangement, and Sentence Ordering — built on openers, mandatory pairs, pronoun-noun chains, and discourse connectors.',
  refs: ['Objective General English (S.P. Bakshi)', 'Plinth to Paramount (Neetu Singh)', 'SSC CGL Tier-1 & Tier-2 PYQs (2017–2026)'],
  scope: 'Para Jumbles (793 PYQs), Rearrangement of Sentences (35 PYQs), Sentence Ordering (19 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '847 tagged MCQs (2017–2026): Para Jumbles 793 · Rearrangement 35 · Sentence Ordering 19.'],
  ['Focus', 'Two formats: 4-sentence paragraph ordering (ABCD / 1–4) and 4-part single-sentence rearrangement (PQRS).'],
  ['Traps', 'Jumping to read the whole paragraph before checking option openers; pairing a pronoun with the wrong noun; ignoring contrast markers like However/But.'],
])}

${MAP('Para Jumble Solving Pipeline', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="pj-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="120" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="68" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. Scan Options</text>
  <text x="68" y="67" text-anchor="middle" font-size="9.5" fill="#334155">Check unique</text>
  <text x="68" y="80" text-anchor="middle" font-size="9.5" fill="#334155">openers &amp; closers</text>
  <line x1="128" y1="60" x2="148" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#pj-arr)"/>

  <rect x="150" y="24" width="120" height="72" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="210" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2. Find Opener</text>
  <text x="210" y="67" text-anchor="middle" font-size="9.5" fill="#334155">Independent idea,</text>
  <text x="210" y="80" text-anchor="middle" font-size="9.5" fill="#334155">full noun / topic</text>
  <line x1="270" y1="60" x2="290" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#pj-arr)"/>

  <rect x="292" y="24" width="120" height="72" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="352" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">3. Lock Pairs</text>
  <text x="352" y="67" text-anchor="middle" font-size="9.5" fill="#334155">Noun -&gt; Pronoun,</text>
  <text x="352" y="80" text-anchor="middle" font-size="9.5" fill="#334155">cause -&gt; effect</text>
  <line x1="412" y1="60" x2="432" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#pj-arr)"/>

  <rect x="434" y="24" width="120" height="72" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="494" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">4. Eliminate</text>
  <text x="494" y="67" text-anchor="middle" font-size="9.5" fill="#334155">Drop options</text>
  <text x="494" y="80" text-anchor="middle" font-size="9.5" fill="#334155">breaking any pair</text>
  <line x1="554" y1="60" x2="574" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#pj-arr)"/>

  <rect x="576" y="24" width="96" height="72" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
  <text x="624" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">5. Verify</text>
  <text x="624" y="67" text-anchor="middle" font-size="9.5" fill="#334155">Quick skim for</text>
  <text x="624" y="80" text-anchor="middle" font-size="9.5" fill="#334155">flow &amp; tense</text>
</svg>`, 'Never solve SSC para jumbles from scratch: options already eliminate 2–3 choices before you even finish reading.')}

<h3 data-sec="Identifying the Opener & Closer">1. Identifying the Opener &amp; Closer</h3>
${C('The <strong>opening sentence</strong> introduces the central subject, concept, time frame, or phenomenon independently—without relying on a prior sentence. The <strong>closing sentence</strong> summarizes, concludes, gives a final result, or states a future implication.')}

${T(
  ['Signal Type', 'Opener Clues (Usually FIRST)', 'Non-Opener Clues (Never FIRST unless fixed)', 'Closer Clues (Usually LAST)'],
  [
    ['<strong>Articles</strong>', '<code>A / An</code> introducing a new singular noun', '<code>The + noun</code> referring back to an earlier mention', '<code>The</code> summarizing the whole concept'],
    ['<strong>Nouns / Pronouns</strong>', 'Full name, organization, term definition', '<code>He, she, it, they, this, that, these, those, such</code>', 'Recap noun like <em>this discovery, this approach</em>'],
    ['<strong>Connectors</strong>', 'General statement, background, time anchor', '<code>However, But, Therefore, Thus, Also, Moreover, Then</code>', '<code>Finally, Thus, Therefore, Ultimately, In conclusion</code>'],
    ['<strong>Tone / Scope</strong>', 'Broad, universal, or definition-style claim', 'Specific example, statistic, exception, or contrast', 'Outcome, takeaway, strategic decision, or impact'],
  ]
)}

${bento(
  span(6, F('Full Name -> Abbreviation', 'First: "Indian Space Research Organisation"', 'Later: "ISRO" or "it" — always full form first.')),
  span(6, F('Indefinite -> Definite', 'First: "a report / a basic framework"', 'Later: "the report / the blueprint" — definite follows indefinite.'))
)}

${key('If <strong>two options</strong> start with <code>B</code> and two start with <code>C</code>, only read sentences <code>B</code> and <code>C</code> first to choose the opener. That instantly cuts your choices in half in under 10 seconds.')}
${trap('A sentence starting with <code>The</code> <em>can</em> be an opener if the noun is unique or universal (e.g., <em>"The unprecedented frequency of extreme weather events..."</em> or <em>"The Earth revolves..."</em>). Check whether it needs a previous sentence for meaning.')}

<h3 data-sec="Mandatory Pairs & Pronoun Chains">2. Mandatory Pairs &amp; Pronoun Chains</h3>
${C('A <strong>mandatory pair</strong> is two sentences (say <code>A -> B</code>) where <code>B</code> cannot logically stand without immediately following <code>A</code>. In SSC CGL, locking <strong>one</strong> mandatory pair usually leaves only one matching option.')}

${MAP('Noun-Pronoun &amp; Keyword Chain', `<svg viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="pj-ch" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="14" y="18" width="150" height="58" rx="8" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.5"/>
  <text x="89" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#134e4a">S1: Compile Data</text>
  <text x="89" y="57" text-anchor="middle" font-size="9.5" fill="#334155">"...data was compiled"</text>

  <rect x="184" y="18" width="150" height="58" rx="8" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.5"/>
  <text x="259" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#134e4a">S2: Analyze Data</text>
  <text x="259" y="57" text-anchor="middle" font-size="9.5" fill="#334155">"...to derive insights"</text>

  <rect x="354" y="18" width="150" height="58" rx="8" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.5"/>
  <text x="429" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#134e4a">S3: Use Insights</text>
  <text x="429" y="57" text-anchor="middle" font-size="9.5" fill="#334155">"...strategic decisions"</text>

  <rect x="524" y="18" width="142" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="595" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">S4: Final Output</text>
  <text x="595" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Report / Action</text>

  <line x1="164" y1="47" x2="182" y2="47" stroke="#0f766e" stroke-width="1.6" marker-end="url(#pj-ch)"/>
  <line x1="334" y1="47" x2="352" y2="47" stroke="#0f766e" stroke-width="1.6" marker-end="url(#pj-ch)"/>
  <line x1="504" y1="47" x2="522" y2="47" stroke="#0f766e" stroke-width="1.6" marker-end="url(#pj-ch)"/>

  <path d="M 110 76 Q 170 112 225 76" fill="none" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="167" y="114" text-anchor="middle" font-size="9.5" font-weight="600" fill="#b45309">keyword: data -&gt; the data</text>

  <path d="M 285 76 Q 345 112 400 76" fill="none" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="342" y="114" text-anchor="middle" font-size="9.5" font-weight="600" fill="#b45309">keyword: insights -&gt; the insights</text>
</svg>`, 'Tail-to-head linking: the new noun introduced at the end of sentence X becomes the subject at the start of sentence Y.')}

${PTS('6 High-Yield Mandatory Pair Types', [
  '<strong>Noun -> Pronoun:</strong> <em>"Scientists theorized gravitational waves."</em> -> <em>"They were eventually observed..."</em>',
  '<strong>Tail-to-Head Keyword Hook:</strong> End of S1 introduces <em>"logical insights"</em>; start of S2 says <em>"The insights were used..."</em>',
  '<strong>Question -> Answer:</strong> Direct or indirect question immediately precedes its explanation or answer.',
  '<strong>Cause -> Effect:</strong> Reason/action comes before <code>Therefore, Thus, Consequently, As a result</code>.',
  '<strong>General Claim -> Example:</strong> Rule/statement comes before <code>For example, For instance, Such as</code>.',
  '<strong>Problem -> Solution:</strong> <em>"core issues"</em> -> <em>"Solutions were proposed to resolve these issues."</em>',
])}

<h3 data-sec="Discourse Connectors &amp; Chronology">3. Discourse Connectors &amp; Chronology</h3>
${C('Transition words act like traffic signals telling you whether the next sentence <strong>continues</strong>, <strong>reverses</strong>, <strong>explains</strong>, or <strong>concludes</strong> the previous idea.')}

${T(
  ['Logical Role', 'Connector Words', 'Direction Rule'],
  [
    ['<strong>Addition / Support</strong>', 'Also, Moreover, Furthermore, In addition, Similarly, Likewise', 'Same polarity (positive -> positive or negative -> negative)'],
    ['<strong>Contrast / Shift</strong>', 'However, But, Yet, Although, Nevertheless, On the contrary, Instead', 'Polarity flip (e.g., high cost/scarcity -> preference/alternative)'],
    ['<strong>Cause &amp; Effect</strong>', 'Therefore, Thus, Hence, Consequently, So, As a result, Accordingly', 'Reason/trigger must immediately precede the connector'],
    ['<strong>Sequence / Process</strong>', 'First, Initially, Next, Then, Subsequently, After that, Finally', 'Strict chronological order (step 1 -> step 2 -> final)'],
    ['<strong>Example / Detail</strong>', 'For example, For instance, Specifically, Namely, In particular', 'Must follow a broader claim containing the category'],
    ['<strong>Place / Reference</strong>', 'Here, There, This, These, Those, Such', 'Must immediately follow the specific place/noun named'],
  ]
)}

${TIMELINE('Tense &amp; Process Flow Rule', [
  ['Past / Background', 'Historical fact, old theory, or initial problem (e.g., "had long theorized").'],
  ['Turning Point', 'Specific dated event or discovery (e.g., "eventually observed in 2015").'],
  ['Consequence', 'Immediate confirmation or result (e.g., "Their detection confirmed...").'],
  ['Present / Future', 'Ongoing impact, lesson, or final execution.'],
])}

${trap('Do not confuse <code>However</code> with <code>Therefore</code>. If sentence A says European manufacturers were forced to use woad due to scarce indigo, and sentence B starts with <em>"However, cloth dyers..."</em>, B <strong>must</strong> oppose A (preferring indigo or disliking woad).')}

<h3 data-sec="Single-Sentence Rearrangement (PQRS / ABCD)">4. Single-Sentence Rearrangement (PQRS / ABCD)</h3>
${C('When SSC splits <strong>one long sentence</strong> into four fragments (A/B/C/D or P/Q/R/S), treat it as a grammar puzzle—not a paragraph puzzle. Build the backbone: <strong>Subject + Verb + Object / Complement + Modifier</strong>.')}

${MAP('Grammar Backbone for Single-Sentence PQRS', `<svg viewBox="0 0 680 110" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="12" y="20" width="155" height="62" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="89" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Subject + Aux/Verb</text>
  <text x="89" y="63" text-anchor="middle" font-size="9.5" fill="#334155">the philosopher was</text>
  <text x="89" y="75" text-anchor="middle" font-size="9.5" fill="#334155">captivated (B)</text>

  <rect x="180" y="20" width="155" height="62" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="257" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Preposition Phrase</text>
  <text x="257" y="63" text-anchor="middle" font-size="9.5" fill="#334155">by the intricate</text>
  <text x="257" y="75" text-anchor="middle" font-size="9.5" fill="#334155">tapestry of (A)</text>

  <rect x="348" y="20" width="155" height="62" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="425" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Object Noun Phrase</text>
  <text x="425" y="63" text-anchor="middle" font-size="9.5" fill="#334155">moral and ethical</text>
  <text x="425" y="75" text-anchor="middle" font-size="9.5" fill="#334155">dilemmas (D)</text>

  <rect x="516" y="20" width="152" height="62" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="592" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">Relative Clause</text>
  <text x="592" y="63" text-anchor="middle" font-size="9.5" fill="#334155">that define human</text>
  <text x="592" y="75" text-anchor="middle" font-size="9.5" fill="#334155">existence (C)</text>
</svg>`, 'Prepositions (of, by, to, in, for) and conjunctions (that, which, who) at the end or start of a fragment give instant mandatory links.')}

${VS(
  ['Paragraph Ordering (4 Sentences)', [
    'Use <strong>idea flow</strong>: general -> specific -> example -> conclusion.',
    'Check <strong>pronouns &amp; articles</strong> (a/an -> the, noun -> he/they/it).',
    'Match <strong>connectors</strong> (However, Therefore, Finally).',
    'Eliminate via <strong>opener + mandatory pair</strong>.',
  ]],
  ['Single-Sentence PQRS (4 Parts)', [
    'Use <strong>syntax</strong>: Subject -> Verb -> Object -> Modifier.',
    'Never end a sentence with a dangling <strong>preposition/article</strong> (<code>of, to, the, a</code>).',
    'Match <strong>collocations</strong> (<em>attributed to, captivated by, rise in</em>).',
    'Place <strong>relative clauses</strong> (<code>who, which, that</code>) right after their noun.',
  ]]
)}

<h3 data-sec="Speed Elimination Matrix">5. Speed Elimination Matrix</h3>
${MATRIX(
  ['Situation', 'Fastest Move', 'Time Saved'],
  [
    ['4 options have 4 different openers', 'Only identify the single best opener; ignore the rest.', '15–20 sec'],
    ['2 options share the same opener', 'Compare the 2nd sentence (or closer) only between those 2.', '10–15 sec'],
    ['A pronoun starts 2 sentences', 'Find its exact antecedent noun -> lock the pair immediately.', '10 sec'],
    ['One part ends with <code>of / by / to / and</code>', 'Pair it with the fragment that grammatically completes it.', '5–8 sec'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Single-Sentence Rearrangement (SSC CGL Tier-2 2026)',
  'A) by the intricate tapestry of &nbsp; B) the philosopher was captivated &nbsp; C) that define human existence &nbsp; D) moral and ethical dilemmas',
  '<strong>Step 1 (Opener):</strong> Subject + passive verb is <code>B</code> (<em>"the philosopher was captivated"</em>).<br><strong>Step 2 (Preposition link):</strong> <em>captivated</em> takes <code>by</code> -> <code>B-A</code>.<br><strong>Step 3 (Completion of "of"):</strong> <em>tapestry of</em> -> <code>D</code> (<em>"moral and ethical dilemmas"</em>).<br><strong>Step 4 (Relative clause):</strong> <em>dilemmas that define human existence</em> -> <code>C</code>.<br><strong>Order: BADC.</strong>'
)}
${ex(
  '2. Single-Sentence Collocation Link (SSC CGL Tier-2 2026)',
  'A) has been attributed by many climate scientists &nbsp; B) the unprecedented frequency of extreme weather events &nbsp; C) to the steady rise in global atmospheric temperatures',
  '<strong>Step 1 (Subject):</strong> <code>B</code> is the complete subject noun phrase.<br><strong>Step 2 (Verb):</strong> <code>A</code> supplies the passive verb <em>"has been attributed..."</em> -> <code>B-A</code>.<br><strong>Step 3 (Fixed preposition):</strong> <em>attributed ... to</em> -> <code>C</code>.<br><strong>Order: BAC.</strong>'
)}
${ex(
  '3. Science Chronology &amp; Pronoun Chain (SSC CGL 2025)',
  '1. Scientists had long theorized the existence of gravitational waves. &nbsp; 2. Their detection confirmed a major prediction of Einstein\'s theory. &nbsp; 3. They were eventually observed by LIGO in 2015.',
  '<strong>Step 1 (Background):</strong> Past perfect <em>"had long theorized"</em> -> <code>1</code> opens.<br><strong>Step 2 (Pronoun "They"):</strong> <em>They</em> = gravitational waves, observed in 2015 -> <code>3</code>.<br><strong>Step 3 (Result):</strong> <em>"Their detection confirmed..."</em> refers to the 2015 observation -> <code>2</code>.<br><strong>Order: 1-3-2.</strong>'
)}
${ex(
  '4. Tail-to-Head Keyword Hook (SSC CGL 2025)',
  '1. Data from multiple sources was compiled for the report. &nbsp; 2. The data was analyzed to derive logical insights. &nbsp; 3. The insights were used to make strategic decisions.',
  '<strong>Chain:</strong> <code>Data</code> (1) -&gt; <code>The data ... insights</code> (2) -&gt; <code>The insights</code> (3).<br>Each sentence picks up the exact noun introduced at the end of the previous sentence.<br><strong>Order: 1-2-3.</strong>'
)}
${ex(
  '5. Explicit Process Sequence Markers (SSC CGL 2025)',
  '1. The blueprint is finalized after approval from stakeholders. &nbsp; 2. First, a basic framework is proposed. &nbsp; 3. Then revisions are made after discussions. &nbsp; 4. Finally, execution begins as per plan.',
  '<strong>Markers:</strong> <code>First</code> (2) -&gt; <code>Then</code> (3) -&gt; <code>finalized</code> (1) -&gt; <code>Finally</code> (4).<br><strong>Order: 2-3-1-4.</strong>'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('30-Second Pre-Exam Checklist', [
  'Always glance at the <strong>4 options first</strong> to see which openers are actually in play.',
  'Lock <strong>one mandatory pair</strong> (Noun -> Pronoun, <code>a/an -> the</code>, or fixed preposition) and eliminate every option that splits it.',
  'Never start a paragraph with a connector (<em>However, Therefore, Also, Thus</em>) or an unresolved pronoun (<em>He, She, It, They, This, These</em>).',
  'For <strong>PQRS single sentences</strong>, never leave a dangling preposition (<em>of, by, to, in</em>) at the end and always attach <em>who/which/that</em> directly to its antecedent.',
  'Verify polarity on <strong>contrast words</strong> (<em>However, But, Yet</em>) and tense chronology (past perfect -> simple past -> present/result).',
])}
{{CTA}}`
