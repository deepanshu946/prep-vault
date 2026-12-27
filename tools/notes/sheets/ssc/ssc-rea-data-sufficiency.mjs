import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Decide whether Statements I and II give enough data to reach ONE unique answer — never waste time computing the final value when sufficiency is already proven.',
  refs: ['SSC CGL Tier-I & Tier-II PYQs (2022–2025)', 'Standard Verbal & Logical Reasoning Compendium'],
  scope: 'Sufficiency Decision Tree · Standard Options · Seating & Ranking · Coding-Decoding · Arithmetic & Ratios · Eligibility Criteria · Common Traps',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '17 tagged (Tier-II heavy)'],
  ['Focus', 'Unique answer, not full solve'],
  ['Traps', 'Carryover bias & gender/sign'],
])}
${MAP(
  'Data Sufficiency Decision Flow',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="ds-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="10" y="55" width="110" height="44" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
    <text x="65" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Test Stmt I</text>
    <text x="65" y="89" text-anchor="middle" font-size="10" fill="#3730a3">ALONE</text>

    <line x1="120" y1="68" x2="178" y2="35" stroke="#475569" stroke-width="1.4" marker-end="url(#ds-arr)"/>
    <text x="142" y="42" font-size="9" font-weight="600" fill="#15803d">YES</text>

    <line x1="120" y1="86" x2="178" y2="118" stroke="#475569" stroke-width="1.4" marker-end="url(#ds-arr)"/>
    <text x="142" y="116" font-size="9" font-weight="600" fill="#b91c1c">NO</text>

    <rect x="180" y="12" width="130" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="245" y="31" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Test Stmt II</text>
    <text x="245" y="46" text-anchor="middle" font-size="10" fill="#166534">ALONE (forget I)</text>

    <rect x="180" y="96" width="130" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="245" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Test Stmt II</text>
    <text x="245" y="130" text-anchor="middle" font-size="10" fill="#92400e">ALONE (forget I)</text>

    <line x1="310" y1="26" x2="388" y2="20" stroke="#475569" stroke-width="1.4" marker-end="url(#ds-arr)"/>
    <text x="348" y="16" text-anchor="middle" font-size="9" font-weight="600" fill="#15803d">YES</text>

    <line x1="310" y1="44" x2="388" y2="54" stroke="#475569" stroke-width="1.4" marker-end="url(#ds-arr)"/>
    <text x="348" y="61" text-anchor="middle" font-size="9" font-weight="600" fill="#b91c1c">NO</text>

    <line x1="310" y1="108" x2="388" y2="92" stroke="#475569" stroke-width="1.4" marker-end="url(#ds-arr)"/>
    <text x="348" y="94" text-anchor="middle" font-size="9" font-weight="600" fill="#15803d">YES</text>

    <line x1="310" y1="128" x2="388" y2="132" stroke="#475569" stroke-width="1.4" marker-end="url(#ds-arr)"/>
    <text x="348" y="143" text-anchor="middle" font-size="9" font-weight="600" fill="#b91c1c">NO</text>

    <rect x="392" y="6" width="128" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
    <text x="456" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">EITHER I OR II</text>

    <rect x="392" y="42" width="128" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
    <text x="456" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">ONLY I</text>

    <rect x="392" y="78" width="128" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
    <text x="456" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">ONLY II</text>

    <rect x="392" y="114" width="128" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
    <text x="456" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Combine I + II</text>
    <text x="456" y="140" text-anchor="middle" font-size="9" fill="#7f1d1d">Both or Neither</text>

    <line x1="520" y1="124" x2="556" y2="112" stroke="#475569" stroke-width="1.3" marker-end="url(#ds-arr)"/>
    <line x1="520" y1="136" x2="556" y2="142" stroke="#475569" stroke-width="1.3" marker-end="url(#ds-arr)"/>

    <rect x="558" y="96" width="112" height="24" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
    <text x="614" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">YES: BOTH I &amp; II</text>

    <rect x="558" y="127" width="112" height="24" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
    <text x="614" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">NO: NEITHER</text>
  </svg>`,
  'Always isolate Statement I first, completely erase it from memory, then test Statement II alone. Combine them ONLY if neither works individually.'
)}

<h3 data-sec="Core Rules & Option Codes">1. Core Rules & Option Codes</h3>
${C('Data Sufficiency tests <strong>logical completeness</strong>, not arithmetic speed. A statement is sufficient if and only if it produces <strong>exactly one unambiguous answer</strong> to the question asked.')}
${bento(
  span(6, F('Uniqueness Test', '$\\text{Sufficient} \\iff |\\text{Possible Answers}| = 1$', '2 possible values (e.g., +5 or −5) = NOT sufficient')),
  span(6, F('Yes / No Questions', '$\\text{Definite YES or Definite NO} \\implies \\text{Sufficient}$', '“Could be Yes or No” = NOT sufficient'))
)}
${T(
  ['Outcome', 'Statement I', 'Statement II', 'Combined (I + II)', 'Standard Verdict'],
  [
    ['Case 1', 'Sufficient', 'Not Sufficient', 'Skip', 'Only Statement I is sufficient'],
    ['Case 2', 'Not Sufficient', 'Sufficient', 'Skip', 'Only Statement II is sufficient'],
    ['Case 3', 'Sufficient', 'Sufficient', 'Skip', 'Either I alone or II alone is sufficient'],
    ['Case 4', 'Not Sufficient', 'Not Sufficient', 'Sufficient', 'Both I and II together are necessary'],
    ['Case 5', 'Not Sufficient', 'Not Sufficient', 'Not Sufficient', 'Neither I nor II is sufficient'],
  ]
)}
${key('Read the exact option wording in SSC CGL! Sometimes Option (a) is “Neither” and Option (d) is “Both” — SSC shuffles option order aggressively.')}
${trap('Never carry over facts from Statement I while evaluating Statement II. Mentally draw a thick wall between them.')}

<h3 data-sec="High-Yield Archetypes">2. High-Yield SSC CGL Archetypes</h3>
${C('Recent SSC CGL Tier-II papers pull Data Sufficiency directly from five recurring reasoning & quant topics. Know the exact minimum condition needed for each.')}
${T(
  ['Archetype', 'Minimum Condition for Sufficiency', 'Fastest Elimination Check'],
  [
    ['Circular / Linear Seating', 'Every position linked to a fixed reference + facing direction (centre / outside)', 'Unlinked pair or unknown facing direction → NOT sufficient'],
    ['Coding-Decoding', 'Target word appears once alone OR overlaps uniquely across ≥ 2 sentences', 'Same code set for 2 unknown words → NOT sufficient'],
    ['Ranking / Houses / Order', 'Exact total N + relative gap from one end (or two distinct ends)', 'Missing total N or open-ended “better than” → NOT sufficient'],
    ['Percentages / Ratios', 'Ratio suffices for percentage; exact total needed for absolute count', '“What % of marbles are white?” needs ratio only, NOT total count!'],
    ['Eligibility Criteria', 'All mandatory rules checked against the candidate profile', 'If even ONE mandatory rule is unmentioned → Insufficient / Data Inadequate'],
  ]
)}

<h3 data-sec="Visualizing Seating & Coding">3. Visualizing Seating & Coding Sufficiency</h3>
${C('In 6-person circular seating questions (very frequent in CGL Tier-II), draw a quick wheel with 6 slots. In coding questions, cancel common words across phrases.')}
${MAP(
  'Circular Seating & Word-Code Elimination',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <text x="160" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Circular Seating (6 People)</text>
    <circle cx="160" cy="86" r="46" fill="#f8fafc" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
    <circle cx="160" cy="40" r="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.2"/>
    <text x="160" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">K</text>
    <circle cx="200" cy="63" r="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
    <text x="200" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">M</text>
    <circle cx="200" cy="109" r="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
    <text x="200" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">N</text>
    <circle cx="160" cy="132" r="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
    <text x="160" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">P</text>
    <circle cx="120" cy="109" r="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
    <text x="120" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Q</text>
    <circle cx="120" cy="63" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <text x="120" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">R</text>
    <text x="160" y="89" text-anchor="middle" font-size="9" fill="#64748b">Face Centre</text>
    <text x="160" y="152" text-anchor="middle" font-size="9" fill="#475569">Facing outside flips Left &amp; Right!</text>

    <line x1="320" y1="15" x2="320" y2="145" stroke="#cbd5e1" stroke-width="1.2"/>

    <text x="500" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Coding-Decoding Intersection</text>
    <rect x="355" y="34" width="135" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
    <text x="422" y="50" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">fire  in  mountain</text>
    <text x="422" y="63" text-anchor="middle" font-size="9.5" fill="#1d4ed8">si    ph    bo</text>

    <rect x="355" y="84" width="135" height="36" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
    <text x="422" y="100" text-anchor="middle" font-size="10" font-weight="600" fill="#713f12">mountain  is  tall</text>
    <text x="422" y="113" text-anchor="middle" font-size="9.5" fill="#854d0e">bo    lu    za</text>

    <line x1="490" y1="52" x2="532" y2="75" stroke="#475569" stroke-width="1.3"/>
    <line x1="490" y1="102" x2="532" y2="80" stroke="#475569" stroke-width="1.3"/>

    <rect x="534" y="56" width="128" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="598" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Common Word Only</text>
    <text x="598" y="91" text-anchor="middle" font-size="10" fill="#166534">mountain = bo</text>
    <text x="500" y="143" text-anchor="middle" font-size="9" fill="#475569">Non-common words stay ambiguous unless isolated.</text>
  </svg>`,
  'For coding questions, count common words between Question and Statement. Exactly 1 common word + 1 common code = UNIQUE match.'
)}

<h3 data-sec="Quantitative & Ratio Shortcuts">4. Quantitative & Ratio Shortcuts</h3>
${C('When a Data Sufficiency question asks for a <strong>percentage, fraction, or ratio</strong>, you do NOT need the actual total amount — only the relative ratio between quantities.')}
${bento(
  span(6, F('Ratio to Percentage', '$\\frac{W}{B+G+W} \\times 100$', 'Knowing $B:G:W$ is sufficient without total count')),
  span(6, F('Income & Saving', '$\\text{Income} = \\frac{\\text{Saving}}{1 - \\text{Spend\\%}}$', 'Spend % + exact saving = unique income'))
)}
${MAP(
  'Sufficiency Rule: Absolute Value vs. Relative Value',
  `<svg viewBox="0 0 680 100" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <rect x="16" y="16" width="200" height="68" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
    <text x="116" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Asks for % / Ratio</text>
    <text x="116" y="55" text-anchor="middle" font-size="10" fill="#1e40af">e.g. % of white marbles</text>
    <text x="116" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#15803d">Ratio alone = SUFFICIENT</text>

    <rect x="240" y="16" width="200" height="68" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <text x="340" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Asks for Exact Count</text>
    <text x="340" y="55" text-anchor="middle" font-size="10" fill="#92400e">e.g. how many white marbles</text>
    <text x="340" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#b91c1c">Need Ratio + 1 exact number</text>

    <rect x="464" y="16" width="200" height="68" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
    <text x="564" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Quadratic / Even Power</text>
    <text x="564" y="55" text-anchor="middle" font-size="10" fill="#7f1d1d">e.g. x squared = 16</text>
    <text x="564" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#991b1b">x = +4 or -4 (NOT sufficient)</text>
  </svg>`,
  'Always check what the question asks BEFORE checking whether the numbers are big enough.'
)}

<h3 data-sec="Classic SSC Traps">5. Classic SSC Traps</h3>
${VS(
  'Valid Deduction',
  'Using ONLY explicit rules in the question + the active statement(s)',
  'Invalid Assumption',
  'Guessing gender from Indian names, assuming natural numbers, or assuming “centre” facing'
)}
${trap('<strong>Gender from Names:</strong> “Shourya”, “Kiran”, “Arvind” — never assume gender unless the statement says “he/she”, “brother/sister”, “father/mother”.')}
${trap('<strong>Redundant Data:</strong> If Statement I gives $x = 5$ and Statement II says $2x = 10$, the answer is <strong>Either I or II</strong> — NOT “Both”.')}
${trap('<strong>Eligibility Decisions:</strong> Do not assume a candidate satisfies a criterion just because it is “usually true”. Missing data ≠ Fail unless options explicitly separate them.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Percentage & Saving (SSC CGL 2025 Tier-I)',
  'A person spends 80% of his income and saves ₹2000. What is his income?',
  'Saving % = $100\\% - 80\\% = 20\\%$. Since $20\\% = ₹2000$, $100\\% = \\frac{2000}{20} \\times 100 = ₹10{,}000$. Both percentage and one exact rupee amount are present → <strong>Unique answer: ₹10,000</strong>.'
)}
${ex(
  '2. Marbles Percentage Ratio (SSC CGL 2025 Tier-II)',
  'Arvind has blue, green and white marbles. What is the percentage of white marbles out of all marbles?<br><strong>I:</strong> The ratio of blue : green : white marbles is 2 : 3 : 5.<br><strong>II:</strong> Total number of marbles is 40.',
  'Test <strong>I alone</strong>: $\\text{White\\%} = \\frac{5}{2+3+5} \\times 100 = 50\\%$. Unique! Test <strong>II alone</strong>: Total = 40 tells us nothing about how many are white. Verdict: <strong>Only Statement I is sufficient</strong>.'
)}
${ex(
  '3. Coding-Decoding Intersection (SSC CGL 2025 Tier-II)',
  'In a certain code language, “fire in mountain” is coded as “si ph bo”. What is the code for “mountain”?<br><strong>I:</strong> “mountain is tall” is coded as “bo lu za”.<br><strong>II:</strong> “fire is hot” is coded as “si lu me”.',
  'Test <strong>I alone</strong>: Common word with question is “mountain”; common code is “bo” → unique match! Test <strong>II alone</strong>: Common word is “fire” → “si”, leaving “in mountain” = “ph bo” ambiguous. Verdict: <strong>Only Statement I is sufficient</strong>.'
)}
${ex(
  '4. Circular Seating (SSC CGL 2023 Tier-II)',
  'Six people K, M, N, P, Q, R sit around a circular table facing the centre. Who sits second to the right of K?<br><strong>I:</strong> P sits opposite K, and N is to the immediate left of P.<br><strong>II:</strong> M sits second to the left of K, and Q sits opposite M.',
  'Test <strong>I alone</strong>: P is opposite K (3 slots away), N is immediate left of P → N is second to the right of K! (Verify clockwise: K → _ → N → P). Unique! Test <strong>II alone</strong>: Fixes M and Q, but leaves P, N, R floating in the remaining 3 seats (including 2nd right of K). Verdict: <strong>Only Statement I is sufficient</strong>.'
)}
${ex(
  '5. Eligibility Criteria Check (SSC CGL 2025 Tier-I)',
  '<strong>Criteria:</strong> (1) 12th ≥ 60%, (2) Typing ≥ 40 WPM, (3) Certificate in Typing/Data Entry, (4) Age 18–28 years.<br><strong>Case:</strong> Raj has 65% in 12th, 45 WPM typing speed, and is 22 years old. Is he eligible?',
  'Check rules one by one: (1) 65% ≥ 60% ✔, (2) 45 WPM ≥ 40 ✔, (3) Certificate — <strong>NOT mentioned</strong> ❓, (4) Age 22 in [18, 28] ✔. Since a mandatory condition is missing, we cannot say Yes or No → <strong>Data Inadequate</strong>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before marking your Data Sufficiency answer', [
  'Did I test Statement I completely ALONE before even reading Statement II?',
  'Did I erase Statement I from memory while testing Statement II alone?',
  'If the question asks for a percentage or ratio, did I remember that a ratio alone suffices (no total needed)?',
  'Did I avoid assuming gender from names, or sign from squared variables ($x^2 = k$ gives $\\pm\\sqrt{k}$)?',
  'Did I double-check the exact option label (A/B/C/D) — SSC often shuffles “Only I”, “Only II”, “Both”, and “Neither”?',
])}
{{CTA}}`
