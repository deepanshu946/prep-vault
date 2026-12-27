import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, VS, PTS, MAP, PATTERN, MATRIX } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL Syllogism using minimum-overlap Venn diagrams, the 100–50 speed method, Either–Or rules, and Only / Only-a-few edge cases.',
  refs: ['R.S. Aggarwal — Modern Approach to Verbal Reasoning', 'SSC CGL PYQs 2017–2026 (274 questions)'],
  scope: 'Statements & Conclusions (Venn Method), 100–50 Rule, Complementary Pairs (Either–Or), Negative & Possibility Cases',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '274 questions (2017–2026), almost every Tier-1 & Tier-2 shift asks 1–2 MCQs.'],
  ['Focus', 'Definite conclusions from 2–3 statements (All, Some, No, Some not) using minimum-overlap Venn diagrams.'],
  ['Traps', 'Converting "Some A are B" into "Some A are not B", treating "All A are B" as reversible, and missing "Either–Or" complementary pairs.'],
])}

${MAP('Syllogism Solving Architecture', `<svg id="syl-map" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="syl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="28" width="136" height="64" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="76" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. Read Statements</text>
  <text x="76" y="72" text-anchor="middle" font-size="10" fill="#334155">All / Some / No / Some not</text>

  <line x1="144" y1="60" x2="176" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#syl-arr)"/>

  <rect x="180" y="28" width="144" height="64" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="252" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">2. Draw / Score</text>
  <text x="252" y="72" text-anchor="middle" font-size="10" fill="#334155">Min-overlap Venn or 100-50</text>

  <line x1="324" y1="60" x2="356" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#syl-arr)"/>

  <rect x="360" y="28" width="144" height="64" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="432" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">3. Test Conclusions</text>
  <text x="432" y="72" text-anchor="middle" font-size="10" fill="#334155">Definite vs Possibility</text>

  <line x1="504" y1="60" x2="536" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#syl-arr)"/>

  <rect x="540" y="28" width="132" height="64" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="606" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#831843">4. Check Either–Or</text>
  <text x="606" y="72" text-anchor="middle" font-size="10" fill="#334155">Only if both fail</text>
</svg>`, 'Every SSC syllogism resolves in 15–25 seconds using this four-step pipeline.')}

<h3 data-sec="Four Standard Statement Types">1. Four Standard Statement Types</h3>
${C('Always assume the given statements are <b>100% true</b>, even if they contradict real-world facts (e.g., "All dogs are cats"). Never bring outside knowledge into a syllogism.')}

${T(['Type', 'Statement', 'Code', 'Venn Picture', 'Immediate Valid Conversions'], [
  ['Universal Positive', 'All A are B', 'A', 'Circle A completely inside B', 'Some A are B; Some B are A'],
  ['Universal Negative', 'No A is B', 'E', 'Circles A and B completely disjoint', 'No B is A; Some A are not B; Some B are not A'],
  ['Particular Positive', 'Some A are B', 'I', 'Circles A and B overlap partially', 'Some B are A'],
  ['Particular Negative', 'Some A are not B', 'O', 'Part of A lies strictly outside B', '<b>None</b> (not reversible!)'],
])}

${MAP('Standard Venn Diagrams (Minimum Overlap)', `<svg id="syl-venn" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- All A are B -->
  <rect x="6" y="6" width="158" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="85" cy="64" r="40" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="85" cy="68" r="21" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="85" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">A</text>
  <text x="85" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">B</text>
  <text x="85" y="122" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">All A are B</text>

  <!-- Some A are B -->
  <rect x="176" y="6" width="158" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="236" cy="64" r="30" fill="#dcfce7" fill-opacity="0.7" stroke="#16a34a" stroke-width="1.5"/>
  <circle cx="274" cy="64" r="30" fill="#fef08a" fill-opacity="0.6" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="224" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">A</text>
  <text x="286" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">B</text>
  <text x="255" y="122" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Some A are B</text>

  <!-- No A is B -->
  <rect x="346" y="6" width="158" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="390" cy="64" r="27" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <circle cx="460" cy="64" r="27" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="417" y1="64" x2="433" y2="64" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="390" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">A</text>
  <text x="460" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">B</text>
  <text x="425" y="122" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">No A is B</text>

  <!-- Some A are not B -->
  <rect x="516" y="6" width="158" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <circle cx="562" cy="64" r="29" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="626" cy="64" r="29" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <circle cx="550" cy="64" r="6" fill="#0369a1"/>
  <line x1="556" y1="64" x2="597" y2="64" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="562" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">A</text>
  <text x="626" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">B</text>
  <text x="595" y="122" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Some A are not B</text>
</svg>`, 'Always draw the minimum-overlap diagram: if a definite conclusion fails in even one valid diagram, it is FALSE.')}

${trap('<b>Do NOT over-infer:</b> From "Some A are B", you <b>cannot</b> conclude "Some A are not B". From "All A are B", you <b>cannot</b> conclude "All B are A" or "Some B are not A".')}

<h3 data-sec="The 100–50 Speed Method">2. The 100–50 Speed Method</h3>
${C('The <b>100–50 method</b> replaces drawing diagrams for 2- and 3-statement questions. Assign income values (100 or 50) to the Subject and Predicate of each statement, then check if every conclusion spends no more than the income earned.')}

${T(['Statement', 'Subject Value', 'Predicate Value', 'Polarity'], [
  ['All A are B', '100', '50', 'Positive (+)'],
  ['Some A are B', '50', '50', 'Positive (+)'],
  ['No A is B', '100', '100', 'Negative (−)'],
  ['Some A are not B', '50', '100', 'Negative (−)'],
])}

${bento(
  span(6, F('Sign Rule', '$+\\text{ and }+ \\to + \\qquad +\\text{ and }- \\to - \\qquad -\\text{ and }- \\to \\text{No link}$', 'Two negative statements never yield a definite conclusion.')),
  span(6, F('Linking Rule', '$\\text{Common term must be } \\ge 100 \\text{ in at least one statement}$', 'If both occurrences are 50–50, no definite link exists.')),
)}

${key('<b>Income–Expense Rule:</b> A term with <b>100</b> in the statement can become 100 or 50 in the conclusion. A term with <b>50</b> can <i>only</i> remain 50 — never 100.')}

<h3 data-sec="Chained Patterns & No-Link Traps">3. Chained Patterns & No-Link Traps</h3>
${C('SSC loves testing whether you falsely link two outer circles through a middle circle. Memorize the exact outcomes for the three most-repeated 2-statement chains:')}

${MAP('Three Most-Asked SSC Chains', `<svg id="syl-chains" viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Chain 1: Some + All -->
  <rect x="6" y="8" width="212" height="112" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="112" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Some A are B + All B are C</text>
  <circle cx="72" cy="70" r="24" fill="#bbf7d0" fill-opacity="0.7" stroke="#16a34a" stroke-width="1.3"/>
  <circle cx="122" cy="70" r="30" fill="#dbeafe" fill-opacity="0.6" stroke="#2563eb" stroke-width="1.3"/>
  <circle cx="112" cy="70" r="16" fill="#fef08a" fill-opacity="0.8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="64" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">A</text>
  <text x="112" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#713f12">B</text>
  <text x="140" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">C</text>
  <text x="112" y="111" text-anchor="middle" font-size="10" font-weight="600" fill="#166534">Valid: Some A are C</text>

  <!-- Chain 2: All + Some (NO LINK) -->
  <rect x="234" y="8" width="212" height="112" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="340" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">All A are B + Some B are C</text>
  <circle cx="318" cy="70" r="28" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.3"/>
  <circle cx="308" cy="70" r="14" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.3"/>
  <circle cx="364" cy="70" r="24" fill="#fed7aa" fill-opacity="0.7" stroke="#ea580c" stroke-width="1.3"/>
  <text x="308" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">A</text>
  <text x="331" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">B</text>
  <text x="372" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">C</text>
  <text x="340" y="111" text-anchor="middle" font-size="10" font-weight="600" fill="#991b1b">NO definite link (A ↔ C)</text>

  <!-- Chain 3: All + No -->
  <rect x="462" y="8" width="212" height="112" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="568" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">All A are B + No B is C</text>
  <circle cx="530" cy="70" r="28" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
  <circle cx="530" cy="70" r="14" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.3"/>
  <circle cx="614" cy="70" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <line x1="558" y1="70" x2="590" y2="70" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="530" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">A</text>
  <text x="530" y="53" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">B</text>
  <text x="614" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">C</text>
  <text x="568" y="111" text-anchor="middle" font-size="10" font-weight="600" fill="#1e40af">Valid: No A is C</text>
</svg>`, 'In Chain 2, middle term B is 50 in both statements, so A and C have no definite relationship.')}

${VS('Valid Chain vs False Chain', [
  ['Some A are B + Some B are C', 'Middle term B is 50 + 50 → <b>No definite conclusion</b> between A and C.'],
  ['No A is B + Some B are C', 'Middle term B is 100 + 50 → <b>Some C are not A</b> is DEFINITE. (Do NOT say "Some A are not C"!)'],
])}

<h3 data-sec="Either–Or (Complementary Pairs)">4. Either–Or (Complementary Pairs)</h3>
${C('When <b>neither</b> conclusion is definitely true on its own, check whether the two conclusions form a complementary pair. All three conditions below must hold simultaneously:')}

${STEPS('3 Conditions for Either–Or', [
  '<b>Both conclusions are individually FALSE</b> (cannot be definitely proved from the statements).',
  '<b>Same two terms</b> appear in both conclusions (subject/predicate order can swap for Some–No and Some–Some not).',
  '<b>One is positive (+) and one is negative (−)</b>, forming one of the three valid pairs below.',
])}

${T(['Complementary Pair', 'Valid for Either–Or?', 'Note'], [
  ['Some A are B  +  No A is B', '<b>YES</b>', 'Most frequent SSC CGL Either–Or pair.'],
  ['Some A are B  +  Some A are not B', '<b>YES</b>', 'Terms must match; watch order in "Some not".'],
  ['All A are B  +  Some A are not B', '<b>YES</b>', 'Strict order required: same subject A in both.'],
  ['All A are B  +  No A is B', '<b>NO</b>', 'Both can be FALSE together (when Some A are B).'],
])}

<h3 data-sec="Modern Keywords & Possibility Rules">5. Modern Keywords & Possibility Rules</h3>
${MATRIX([
  ['Only A are B', 'Means <b>All B are A</b>, and B cannot connect to anything else (No B is C for any other term C).'],
  ['Only a few A are B', 'Means <b>BOTH</b> "Some A are B" <b>AND</b> "Some A are not B".'],
  ['At least / Many / Most / Few', 'All treated as <b>Some</b>. (Example: "Most pens are blue" = "Some pens are blue".)'],
  ['Every / Each / Any / 100%', 'All treated as <b>All</b>. ("None" = "No"; "Hardly / Seldom" = "Some not".)'],
])}

${key('<b>Possibility Rule:</b> Whenever two terms have <b>no definite relationship</b> (50–50 middle term, no blocking "No"), <i>every</i> possibility (All, Some, No, Some not) between them is <b>TRUE</b>. A possibility is FALSE only when it directly contradicts a definite fact.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Some + All Chain (SSC CGL 2025 T1)',
  '<b>Statements:</b> Some cats are dogs. All dogs are animals.<br><b>Conclusions:</b> I. Some cats are animals. &nbsp; II. All cats are animals.',
  '<b>100–50 check:</b> Cats(50) – Dogs(50) | Dogs(100) – Animals(50). Common term <i>dogs</i> has 100 → valid (+) link: <b>Cats(50) – Animals(50)</b>.<br>• Conclusion I ("Some cats are animals"): Cats 50≤50, Animals 50≤50 → <b>TRUE</b>.<br>• Conclusion II ("All cats are animals"): Cats needs 100, only has 50 → <b>FALSE</b>.<br><b>Answer: Only conclusion I follows.</b>')}

${ex('2. Three-Statement Negative Chain (SSC CGL 2025 T1)',
  '<b>Statements:</b> No cats are dogs. Some dogs are pets. All pets are friendly.<br><b>Conclusions:</b> I. Some pets are not cats. &nbsp; II. All dogs are friendly.',
  '<b>Chain 1 (No + Some):</b> Dogs is 100 in first statement and 50 in second → valid (−) link: <b>Some pets are not cats</b> → <b>I is TRUE</b>.<br><b>Chain 2 (Some + All):</b> Pets is 50–100 → only <i>Some dogs are friendly</i> follows, NOT All → <b>II is FALSE</b>.<br><b>Answer: Only conclusion I follows.</b>')}

${ex('3. All + Some No-Link Trap (SSC CGL 2025 T1)',
  '<b>Statements:</b> All dogs are cats. Some cats are rats.<br><b>Conclusions:</b> I. Some rats are dogs. &nbsp; II. All dogs are rats.',
  '<b>100–50 check:</b> Dogs(100) – Cats(50) | Cats(50) – Rats(50). Common term <i>cats</i> is <b>50 in both</b> → NO definite link between dogs and rats.<br>Neither I nor II can be definitely concluded, and both are positive (no Either–Or).<br><b>Answer: Neither conclusion I nor II follows.</b>')}

${ex('4. All + No Universal Negative (SSC CGL 2025 T1)',
  '<b>Statements:</b> All dancers are artists. No artist is lazy.<br><b>Conclusions:</b> I. No dancer is lazy. &nbsp; II. Some lazy are dancers.',
  '<b>100–50 check:</b> Dancers(100) – Artists(50) | Artists(100) – Lazy(100). Link is (−): <b>Dancers(100) – Lazy(100)</b>.<br>• I ("No dancer is lazy"): 100–100 (−) → <b>TRUE</b>.<br>• II ("Some lazy are dancers"): positive statement cannot follow from negative link → <b>FALSE</b>.<br><b>Answer: Only conclusion I follows.</b>')}

${ex('5. Some + Some No-Link Trap (SSC CGL 2025 T1)',
  '<b>Statements:</b> Some animals are carnivores. Some carnivores are wild.<br><b>Conclusions:</b> I. Some animals are wild. &nbsp; II. All wild are animals.',
  '<b>100–50 check:</b> Common term <i>carnivores</i> is 50–50 → NO definite link between animals and wild. Both conclusions are positive and cannot form Either–Or.<br><b>Answer: Neither conclusion I nor II follows.</b>')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before marking your answer', [
  'Did you ignore real-world truth and treat the given statements as 100% absolute?',
  'Is "Some A are not B" mistakenly reversed? (Never reverse an O-type statement.)',
  'Did you check the middle term value? Two 50s never connect — answer is usually "Neither" or "Either–Or".',
  'If both conclusions failed, did you check the 3 Either–Or pairs (Some+No, Some+Some not, All+Some not)?',
  'For "Only a few A are B", did you mark both "Some A are B" and "Some A are not B"?',
  'For a Possibility question, did you check whether the two terms are blocked by a definite "No"?',
])}
{{CTA}}`
