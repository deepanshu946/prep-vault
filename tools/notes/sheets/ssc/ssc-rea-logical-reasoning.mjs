import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL Logical Reasoning: syllogism speed rules (Venn + 100–50), ethical decision making, and zero-error exact address matching.',
  refs: ['R.S. Aggarwal Modern Approach to Verbal & Non-Verbal Reasoning', 'SSC CGL Tier-1 & Tier-2 PYQs 2017–2026'],
  scope: 'Critical reasoning (syllogisms, conclusions, assumptions), decision making, mixed reasoning (exact address & detail matching)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '120 total (64 mixed, 45 critical, 11 decision)'],
  ['Focus', 'Syllogisms, Either-Or, exact address matching'],
  ['Traps', 'Negative statements, commas/spaces, personal bias'],
])}

${MAP('Logical Reasoning Map', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <defs>
    <marker id="lr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#475569" stroke-width="1.5"/>
    </marker>
  </defs>
  <rect x="20" y="34" width="140" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="90" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">Logical Reasoning</text>
  <text x="90" y="73" text-anchor="middle" font-size="10" fill="#0369a1">120 SSC PYQs</text>

  <line x1="160" y1="60" x2="210" y2="26" stroke="#475569" stroke-width="1.3" marker-end="url(#lr-arr)"/>
  <line x1="160" y1="60" x2="210" y2="60" stroke="#475569" stroke-width="1.3" marker-end="url(#lr-arr)"/>
  <line x1="160" y1="60" x2="210" y2="94" stroke="#475569" stroke-width="1.3" marker-end="url(#lr-arr)"/>

  <rect x="216" y="8" width="190" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="311" y="28" text-anchor="middle" font-size="11" font-weight="600" fill="#78350f">Critical Reasoning (45)</text>

  <rect x="216" y="44" width="190" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="311" y="64" text-anchor="middle" font-size="11" font-weight="600" fill="#14532d">Decision Making (11)</text>

  <rect x="216" y="80" width="190" height="32" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
  <text x="311" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#581c87">Mixed Reasoning (64)</text>

  <line x1="406" y1="24" x2="438" y2="24" stroke="#475569" stroke-width="1.2" marker-end="url(#lr-arr)"/>
  <line x1="406" y1="60" x2="438" y2="60" stroke="#475569" stroke-width="1.2" marker-end="url(#lr-arr)"/>
  <line x1="406" y1="96" x2="438" y2="96" stroke="#475569" stroke-width="1.2" marker-end="url(#lr-arr)"/>

  <text x="446" y="28" font-size="10.5" fill="#334155">Syllogism, Venn, 100-50, Either-Or</text>
  <text x="446" y="64" font-size="10.5" fill="#334155">Ethics, autonomy, rule-based choice</text>
  <text x="446" y="100" font-size="10.5" fill="#334155">Exact address, PIN, spacing &amp; codes</text>
</svg>`, 'Weightage snapshot from SSC CGL 2017–2026 PYQs tagged under Logical Reasoning.')}

<h3 data-sec="Syllogisms: Venn & 100-50 Method">1. Syllogisms: Venn &amp; 100–50 Method</h3>
${C('Most SSC critical-reasoning questions are 2- or 3-statement syllogisms. Use <strong>Venn diagrams</strong> for visual certainty and the <strong>100–50 income/expense method</strong> to eliminate wrong conclusions in 10 seconds.')}

${T(['Statement Type', 'Subject Value', 'Predicate Value', 'Polarity', 'Immediate Reverse'], [
  ['All A are B (A)', '100', '50', 'Positive (+)', 'Some B are A'],
  ['Some A are B (I)', '50', '50', 'Positive (+)', 'Some B are A'],
  ['No A is B (E)', '100', '100', 'Negative (−)', 'No B is A; Some A/B are not B/A'],
  ['Some A are not B (O)', '50', '100', 'Negative (−)', 'None guaranteed'],
])}

${bento(
  span(6, F('Linking Rule (Chain)', 'Common term $\\ge 100$ in at least one statement', 'Otherwise no definite link between extreme terms')),
  span(6, F('Sign Rule', '$(+) + (+) \\to (+)$ &nbsp;|&nbsp; $(+) + (-) \\to (-)$', 'Two negative statements yield NO definite link')),
)}

${MAP('Standard Venn Relations', `<svg viewBox="0 0 680 125" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <!-- All A are B -->
  <circle cx="85" cy="60" r="42" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="85" cy="68" r="24" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5"/>
  <text x="85" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">B</text>
  <text x="85" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">A</text>
  <text x="85" y="116" text-anchor="middle" font-size="10.5" fill="#334155">All A are B</text>

  <!-- Some A are B -->
  <circle cx="240" cy="60" r="34" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="1.5"/>
  <circle cx="276" cy="60" r="34" fill="#fde68a" fill-opacity="0.7" stroke="#b45309" stroke-width="1.5"/>
  <text x="226" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">A</text>
  <text x="290" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">B</text>
  <text x="258" y="116" text-anchor="middle" font-size="10.5" fill="#334155">Some A are B</text>

  <!-- No A is B -->
  <circle cx="395" cy="60" r="30" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <circle cx="469" cy="60" r="30" fill="#fecaca" stroke="#b91c1c" stroke-width="1.5"/>
  <line x1="425" y1="60" x2="439" y2="60" stroke="#991b1b" stroke-width="2"/>
  <text x="432" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">x</text>
  <text x="395" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">A</text>
  <text x="469" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">B</text>
  <text x="432" y="116" text-anchor="middle" font-size="10.5" fill="#334155">No A is B</text>

  <!-- Some A are not B -->
  <circle cx="565" cy="60" r="32" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.5"/>
  <circle cx="628" cy="60" r="28" fill="#e9d5ff" stroke="#6b21a8" stroke-width="1.5"/>
  <circle cx="552" cy="60" r="5" fill="#581c87"/>
  <line x1="557" y1="60" x2="600" y2="60" stroke="#6b21a8" stroke-width="1.3" stroke-dasharray="3,3"/>
  <text x="565" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">A</text>
  <text x="628" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">B</text>
  <text x="594" y="116" text-anchor="middle" font-size="10.5" fill="#334155">Some A are not B</text>
</svg>', 'Draw the minimum-overlap (most restrictive) diagram first; test a conclusion only if it holds in ALL valid diagrams.')}

${key('<strong>Expense &le; Income rule:</strong> A term with value 100 in the statement can become 100 or 50 in the conclusion. A term with value 50 can <em>never</em> become 100. For example, from “Some stars are planets”, you cannot conclude “All stars are planets”.')}
${trap('<strong>Do not use real-world knowledge.</strong> Even if a statement says “All apples are blue” or “No planet is a comet”, treat it as 100% true inside the question.')}

<h3 data-sec="Either-Or & Special Syllogism Cases">2. Either–Or &amp; Special Syllogism Cases</h3>
${C('When two conclusions individually fail, check for a complementary pair (<strong>Either I or II follows</strong>) before selecting “Neither follows”.')}

${MAP('Either-Or Decision Flow', `<svg viewBox="0 0 680 100" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <defs>
    <marker id="lr-e-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#475569" stroke-width="1.5"/>
    </marker>
  </defs>
  <rect x="14" y="24" width="140" height="52" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.3"/>
  <text x="84" y="46" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">1. Both conclusions</text>
  <text x="84" y="62" text-anchor="middle" font-size="10.5" fill="#334155">individually FALSE?</text>

  <line x1="154" y1="50" x2="184" y2="50" stroke="#475569" stroke-width="1.3" marker-end="url(#lr-e-arr)"/>

  <rect x="188" y="24" width="140" height="52" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.3"/>
  <text x="258" y="46" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">2. Same subject</text>
  <text x="258" y="62" text-anchor="middle" font-size="10.5" fill="#334155">&amp; predicate terms?</text>

  <line x1="328" y1="50" x2="358" y2="50" stroke="#475569" stroke-width="1.3" marker-end="url(#lr-e-arr)"/>

  <rect x="362" y="24" width="144" height="52" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="434" y="46" text-anchor="middle" font-size="10.5" font-weight="600" fill="#78350f">3. Complementary pair</text>
  <text x="434" y="62" text-anchor="middle" font-size="10" fill="#92400e">Some+No | Some+Some not</text>

  <line x1="506" y1="50" x2="536" y2="50" stroke="#475569" stroke-width="1.3" marker-end="url(#lr-e-arr)"/>

  <rect x="540" y="24" width="126" height="52" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="603" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Either I or II</text>
  <text x="603" y="62" text-anchor="middle" font-size="10" fill="#166534">follows</text>
</svg>`, 'Note: “All + No” is NOT a complementary pair because both can be false simultaneously when only “Some” holds.')}

${VS('Valid Complementary Pairs', [
  '<strong>Some A are B</strong> + <strong>No A is B</strong> (I + E)',
  '<strong>Some A are B</strong> + <strong>Some A are not B</strong> (I + O)',
  '<strong>All A are B</strong> + <strong>Some A are not B</strong> (A + O, same order)',
], 'Invalid Pair (Trap)', [
  '<strong>All A are B</strong> + <strong>No A is B</strong> (both can be false)',
  'One conclusion already definitely true',
  'Different terms (e.g., A–B and A–C)',
])}

${key('<strong>Only a few A are B</strong> means <em>BOTH</em> “Some A are B” AND “Some A are not B”. Keep this shortcut ready for multi-statement SSC Tier-1/Tier-2 items.')}

<h3 data-sec="Decision Making & Situational Judgement">3. Decision Making &amp; Situational Judgement</h3>
${C('SSC decision-making questions (11 PYQs) test professional ethics, rule adherence, and balanced judgment. Always choose the option that is <strong>lawful, respectful of autonomy, practical, and non-extreme</strong>.')}

${T(['Scenario Type', 'Best Principle to Apply', 'Eliminate Immediately'], [
  ['Medical / patient refusal', 'Informed consent, respect autonomy, explain risks clearly', 'Forcing treatment, ignoring the patient, abandoning care'],
  ['Workplace / ethics conflict', 'Follow policy, report objectively, maintain fairness', 'Cover-up, personal bias, emotional confrontation'],
  ['Public / civic emergency', 'Prioritise human safety, escalate to proper authority', 'Panic, delaying action, vigilante measures'],
  ['Eligibility / rule-based', 'Check every criterion strictly (AND conditions, exceptions)', 'Assuming missing data or bending cutoffs'],
])}

${trap('<strong>Avoid extreme words</strong> like <em>always</em>, <em>immediately terminate</em>, <em>force</em>, or <em>completely ignore</em> unless a mandatory rule explicitly demands it.')}

<h3 data-sec="Mixed Reasoning: Exact Address Matching">4. Mixed Reasoning: Exact Address Matching</h3>
${C('Exact address matching is the single highest-share subtopic in Logical Reasoning (64 mixed PYQs). Questions are easy marks — <strong>never rush</strong>. Scan in 4 passes so one hidden comma, space, or swapped digit never costs you 2 marks.')}

${MAP('4-Pass Address Scan', `<svg viewBox="0 0 680 96" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="14" y="16" width="150" height="62" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="89" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Pass 1: PIN / Digits</text>
  <text x="89" y="55" text-anchor="middle" font-size="9.5" fill="#0369a1">House No., Flat, Room,</text>
  <text x="89" y="68" text-anchor="middle" font-size="9.5" fill="#0369a1">6-digit PIN code</text>

  <rect x="181" y="16" width="150" height="62" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="256" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Pass 2: Punctuation</text>
  <text x="256" y="55" text-anchor="middle" font-size="9.5" fill="#92400e">Commas, dots, hyphens,</text>
  <text x="256" y="68" text-anchor="middle" font-size="9.5" fill="#92400e">missing/extra spaces</text>

  <rect x="348" y="16" width="150" height="62" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.3"/>
  <text x="423" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">Pass 3: Spellings</text>
  <text x="423" y="55" text-anchor="middle" font-size="9.5" fill="#6b21a8">i/e, a/e, l/t swaps,</text>
  <text x="423" y="68" text-anchor="middle" font-size="9.5" fill="#6b21a8">city &amp; state names</text>

  <rect x="515" y="16" width="151" height="62" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="590" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Pass 4: Letter Case</text>
  <text x="590" y="55" text-anchor="middle" font-size="9.5" fill="#166534">Capital vs lowercase</text>
  <text x="590" y="68" text-anchor="middle" font-size="9.5" fill="#166534">(e.g. No. vs no.)</text>
</svg>`, 'Eliminate options right-to-left (PIN code first) because SSC frequently hides swaps in the last 6 digits.')}

${key('<strong>Look closely at comma-space anomalies!</strong> In real SSC 2025 questions like <em>“Pearl View,Salt Lake, Kolkata,West Bengal - 700091”</em>, a missing space after a comma is intentional — an option that “fixes” it is <strong>wrong</strong>.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. 3-Statement Syllogism (SSC CGL 2025)',
  'Statements: All poets are writers. Some writers are thinkers. All thinkers are critics.<br>Conclusions: I. Some poets are critics. II. Some writers are critics.',
  '<strong>Step 1 (Chain check):</strong> “Writers” is 50 in Statement 1 and 50 in Statement 2, so poets and thinkers/critics cannot be definitely linked. Conclusion I fails.<br><strong>Step 2:</strong> In Statements 2 &amp; 3, “thinkers” is 50 and 100 (link exists). Both statements are positive, giving <em>Some writers are critics</em>. <strong>Only II follows.</strong>')}

${ex('2. Negative Syllogism (SSC CGL 2025)',
  'Statements: Some stars are planets. No planet is a comet.<br>Conclusions: I. Some stars are not comets. II. All comets are planets.',
  '<strong>Solution:</strong> The portion of stars that are planets can never be comets, so <strong>I (Some stars are not comets)</strong> is definitely true. Statement 2 says <em>No planet is a comet</em>, so II is definitely false. <strong>Only I follows.</strong>')}

${ex('3. Universal Negative + Nested Set (SSC CGL 2025)',
  'Statements: No apple is blue. All oranges are apples.<br>Conclusions: I. No orange is blue. II. Some apples are oranges.',
  '<strong>Solution:</strong> Since all oranges lie inside apples and apples are completely disjoint from blue, <strong>No orange is blue (I)</strong> follows. Also, the direct reverse of “All oranges are apples” is <strong>Some apples are oranges (II)</strong>. <strong>Both I and II follow.</strong>')}

${ex('4. Medical Decision Making (SSC CGL 2025)',
  'A doctor is treating a patient who refuses to take life-saving medication due to personal beliefs. What should the doctor do?',
  '<strong>Solution:</strong> Respect patient autonomy and informed consent. The doctor should clearly explain the risks of refusing treatment, discuss available alternatives, and document the patient’s informed decision — without forcing medication or abandoning care.')}

${ex('5. Exact Address Matching Trap (SSC CGL 2025)',
  'Reference: <code>Flat No. 6A, Pearl View,Salt Lake, Kolkata,West Bengal - 700091</code><br>Option A: <code>Flat No. 6A, Pearl View, Salt Lake, Kolkata,West Bengal - 700091</code><br>Option B: <code>Flat No. 6A, Pearl View,Salt Lake, Kolkata,West Bengal - 700091</code>',
  '<strong>Solution:</strong> Option A adds an extra space after <code>View,</code> so it is <strong>NOT exact</strong>. <strong>Option B</strong> preserves every character, space, comma, hyphen, and digit identically.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before submitting', [
  'Syllogism: verify polarity (+/−) first, then middle-term value (at least one 100).',
  'Never let a 50-value term become 100 in a definite conclusion.',
  'Before picking “Neither follows”, test the 3 Either–Or conditions (both false, same terms, complementary pair).',
  'Decision making: pick the ethical, rule-based, balanced option; reject extreme wording.',
  'Exact address matching: verify PIN code, house/flat number, comma-spaces, spellings, and letter case.',
])}
{{CTA}}`
