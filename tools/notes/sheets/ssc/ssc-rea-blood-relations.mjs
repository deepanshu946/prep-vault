import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Fast family-tree decoding, pointing-to-photo chain reversal, and coded relation shortcuts for SSC Reasoning.',
  refs: ['RS Aggarwal Verbal Reasoning', 'SSC CGL Tier-I & Tier-II PYQs 2017–2026'],
  scope: 'Blood-relation statements, family tree notation, pointing-to-a-person puzzles, multi-generation chains, coded blood relations',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '339 tagged SSC CGL questions (2017–2026), all MCQ'],
  ['Focus', 'Statement chains, pointing-to-a-photo, family puzzles, coded symbols'],
  ['Traps', 'Unstated gender, reversed "how is X related to Y", only-son vs only-child'],
])}

${MAP(
  'Blood Relations Concept Map',
  `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="br-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="260" y="10" width="160" height="36" rx="8" fill="#1e293b"/>
    <text x="340" y="33" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Blood Relations</text>

    <line x1="290" y1="46" x2="105" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#br-arr)"/>
    <line x1="340" y1="46" x2="340" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#br-arr)"/>
    <line x1="390" y1="46" x2="575" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#br-arr)"/>

    <rect x="18" y="86" width="174" height="54" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="105" y="108" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">1. Statement Chains</text>
    <text x="105" y="126" text-anchor="middle" fill="#334155" font-size="10.5">Draw generation levels</text>

    <rect x="253" y="86" width="174" height="54" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="340" y="108" text-anchor="middle" fill="#854d0e" font-size="12" font-weight="700">2. Pointing Puzzles</text>
    <text x="340" y="126" text-anchor="middle" fill="#334155" font-size="10.5">Decode backwards from "my"</text>

    <rect x="488" y="86" width="174" height="54" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <text x="575" y="108" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">3. Coded Symbols</text>
    <text x="575" y="126" text-anchor="middle" fill="#334155" font-size="10.5">Replace codes with gen-gap</text>
  </svg>`,
  'Every SSC Blood Relations question reduces to one of these three fast visual templates.'
)}

<h3 data-sec="Family Tree Notation">1. Standard Family Tree Notation</h3>
${C('Never solve a 3-sentence blood relation question in your head. Use a fixed set of symbols so you can draw any family tree in under 10 seconds with zero confusion.')}

${MAP(
  'Universal Shorthand Symbols',
  `<svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <rect x="14" y="14" width="120" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="52" y="24" width="44" height="24" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
    <text x="74" y="40" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">A +</text>
    <text x="74" y="66" text-anchor="middle" fill="#334155" font-size="11">Male (box / +)</text>

    <rect x="148" y="14" width="120" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <circle cx="208" cy="36" r="14" fill="#fce7f3" stroke="#db2777" stroke-width="1.8"/>
    <text x="208" y="40" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700">B -</text>
    <text x="208" y="66" text-anchor="middle" fill="#334155" font-size="11">Female (circle / -)</text>

    <rect x="282" y="14" width="120" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="342" y="42" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="700">A = B</text>
    <text x="342" y="66" text-anchor="middle" fill="#334155" font-size="11">Married couple</text>

    <rect x="416" y="14" width="120" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="476" y="42" text-anchor="middle" fill="#0f172a" font-size="16" font-weight="700">A — B</text>
    <text x="476" y="66" text-anchor="middle" fill="#334155" font-size="11">Siblings (same row)</text>

    <rect x="550" y="14" width="116" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="608" y1="24" x2="608" y2="50" stroke="#475569" stroke-width="2"/>
    <text x="608" y="34" text-anchor="end" dx="-8" fill="#334155" font-size="10">Parent</text>
    <text x="608" y="48" text-anchor="end" dx="-8" fill="#334155" font-size="10">Child</text>
    <text x="608" y="66" text-anchor="middle" fill="#334155" font-size="11">Vertical = 1 gen</text>

    <rect x="14" y="92" width="652" height="64" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="34" y="114" fill="#0f172a" font-size="12" font-weight="700">Generation Levels (Top → Bottom):</text>
    <text x="34" y="136" fill="#334155" font-size="11.5">Gen +2: Grandparents  |  Gen +1: Parents, Uncle, Aunt, In-laws  |  Gen 0: Self, Siblings, Cousins, Spouse  |  Gen -1: Son, Daughter, Nephew, Niece</text>
  </svg>`,
  'Keep married couples (=) and siblings (—) strictly on the same horizontal line; drop a vertical line for every parent-to-child step.'
)}

${T(
  ['Symbol / Phrase', 'Meaning in Family Tree', 'Gender Implied?'],
  [
    ['A is the father of B', 'A sits 1 row above B with vertical line', 'A = Male; B = Unknown'],
    ['A is the wife of B', 'A = B on same row', 'A = Female; B = Male'],
    ['A is the brother of B', 'A — B on same row', 'A = Male; B = Unknown'],
    ['A and B are siblings', 'A — B on same row', 'Both Unknown'],
    ['Only son of my father', 'Speaker (if male) OR speaker\'s sole brother', 'Depends on speaker\'s gender'],
    ['Only child of my father', 'Always the speaker themselves', 'No extra sibling possible'],
  ]
)}

${trap('<strong>Unstated gender trap:</strong> "P is the father of Q and R" tells you P is male, but does <em>not</em> tell you Q or R is male/female. Q and R are simply siblings unless another clue fixes their gender. Similarly, "A is the brother of B" never implies B is a brother — B could be a sister.')}

<h3 data-sec="Core Relation Matrix">2. Core Relation Matrix &amp; In-Laws</h3>
${C('SSC loves testing paternal vs. maternal distinctions and in-law relations. Memorise the exact equivalence table below.')}

${T(
  ['Chain of Relations', 'Exact SSC Term', 'Gen Gap'],
  [
    ['Father\'s father / mother', 'Paternal grandfather / grandmother', '+2'],
    ['Mother\'s father / mother', 'Maternal grandfather / grandmother', '+2'],
    ['Father\'s brother / sister', 'Paternal uncle / aunt', '+1'],
    ['Mother\'s brother / sister', 'Maternal uncle / aunt', '+1'],
    ['Brother\'s or sister\'s son', 'Nephew', '-1'],
    ['Brother\'s or sister\'s daughter', 'Niece', '-1'],
    ['Uncle\'s or aunt\'s son / daughter', 'Cousin (gender neutral in SSC)', '0'],
    ['Spouse\'s father / mother', 'Father-in-law / Mother-in-law', '+1'],
    ['Spouse\'s brother / sister', 'Brother-in-law / Sister-in-law', '0'],
    ['Brother\'s wife / Sister\'s husband', 'Sister-in-law / Brother-in-law', '0'],
    ['Son\'s wife / Daughter\'s husband', 'Daughter-in-law / Son-in-law', '-1'],
  ]
)}

${bento(
  span(6, F('Same-Side vs Opposite-Side', 'Paternal = Father\'s side \\quad|\\quad Maternal = Mother\'s side', 'If an option simply says "Grandfather" with no split, both paternal and maternal fit.')),
  span(6, F('Only-Child Shortcut', '\\text{Only daughter of } F = \\text{Mother (if } F \\text{ is maternal GF)}', 'Always check whether the speaker is male or female before replacing "only son".'))
)}

<h3 data-sec="Pointing-to-a-Person">3. Pointing-to-a-Photo / Person Method</h3>
${C('For every "Pointing to X, Y said..." question, never read left-to-right. Start at the word <strong>"my"</strong> (which is the speaker Y) and work backwards piece by piece.')}

${MAP(
  'Backwards Decoding Pipeline',
  `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="br-arr2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 z" fill="#2563eb"/>
      </marker>
    </defs>
    <rect x="14" y="24" width="142" height="72" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="85" y="48" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">Step 1: Anchor</text>
    <text x="85" y="66" text-anchor="middle" fill="#1e293b" font-size="10.5">Replace "my" with</text>
    <text x="85" y="81" text-anchor="middle" fill="#1e293b" font-size="10.5">the speaker's name</text>

    <line x1="156" y1="60" x2="182" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#br-arr2)"/>

    <rect x="186" y="24" width="142" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="257" y="48" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">Step 2: Simplify</text>
    <text x="257" y="66" text-anchor="middle" fill="#1e293b" font-size="10.5">Resolve each "of"</text>
    <text x="257" y="81" text-anchor="middle" fill="#1e293b" font-size="10.5">phrase right-to-left</text>

    <line x1="328" y1="60" x2="354" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#br-arr2)"/>

    <rect x="358" y="24" width="142" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="429" y="48" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Step 3: Label X</text>
    <text x="429" y="66" text-anchor="middle" fill="#1e293b" font-size="10.5">Connect final node</text>
    <text x="429" y="81" text-anchor="middle" fill="#1e293b" font-size="10.5">to pointed person X</text>

    <line x1="500" y1="60" x2="526" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#br-arr2)"/>

    <rect x="530" y="24" width="136" height="72" rx="8" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.5"/>
    <text x="598" y="48" text-anchor="middle" fill="#6b21a8" font-size="11.5" font-weight="700">Step 4: Direction</text>
    <text x="598" y="66" text-anchor="middle" fill="#1e293b" font-size="10.5">Check "X to Y" vs</text>
    <text x="598" y="81" text-anchor="middle" fill="#1e293b" font-size="10.5">"Y to X" carefully!</text>
  </svg>`,
  'Always read the final question word-for-word: "How is X related to Y?" asks for X\'s role from Y\'s point of view.'
)}

${STEPS('Applying the shortcut to a classic SSC chain', [
  ['Start at "my"', 'Sentence: "She is the daughter of the brother of the son of my wife."'],
  ['Step 1', '"son of my wife" = my son.'],
  ['Step 2', '"brother of my son" = my son (another son of mine).'],
  ['Step 3', '"daughter of my son" = my granddaughter (Sakshi).'],
  ['Step 4', 'Question asks "How am I related to Sakshi?" → I am her Grandfather.'],
])}

${key('<strong>Golden rule:</strong> Never assume the speaker is the person in the photograph. Only equate them when the phrase unambiguously narrows to a single person (like "only child of my mother").')}

<h3 data-sec="Coded Blood Relations">4. Coded Blood Relations &amp; Generation-Gap Elimination</h3>
${C('When SSC uses symbols like <code>A + B</code> ("A is father of B") or <code>A × B</code> ("A is sister of B"), use the <strong>Generation-Gap + Gender Filter</strong> to eliminate 2–3 wrong options in 5 seconds without drawing every option.')}

${T(
  ['Relation in Code', 'Generation Delta', 'Gender of First Term'],
  [
    ['Father / Mother', '+1', 'Male (+) / Female (-)'],
    ['Grandfather / Grandmother', '+2', 'Male (+) / Female (-)'],
    ['Brother / Sister / Spouse', '0', 'Male (+) / Female (-)'],
    ['Son / Daughter', '-1', 'Male (+) / Female (-)'],
    ['Grandson / Granddaughter', '-2', 'Male (+) / Female (-)'],
  ]
)}

${bento(
  span(6, key('<strong>Filter 1 — Gender:</strong> If the question asks "P is the maternal uncle of Q", P must be <strong>Male (+)</strong>. Immediately drop any option where P carries a female symbol or has no gender clue.')),
  span(6, key('<strong>Filter 2 — Gen Gap:</strong> Sum the generation deltas from P to Q. For "uncle", total delta MUST be <strong>+1</strong>. Drop any option summing to 0, -1, or +2.'))
)}

<h3 data-sec="Direction & Gender Traps">5. Common SSC Direction &amp; Gender Traps</h3>
${VS(
  'How is A related to B?',
  'Answer is <strong>A\'s label</strong> when B calls A.<br>Example: If A is father of B, answer = <strong>Father</strong>.',
  'How is B related to A?',
  'Answer is <strong>B\'s label</strong> when A calls B.<br>Example: If A is father of B, answer = <strong>Son / Daughter</strong> (or Cannot be determined if gender unknown).'
)}

${MAP(
  'Quick Visual Tree: Multi-Generation Puzzle',
  `<svg viewBox="0 0 680 165" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <text x="20" y="26" fill="#64748b" font-size="10.5" font-weight="700">GEN +1</text>
    <rect x="130" y="10" width="76" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
    <text x="168" y="30" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">P (+)</text>
    <text x="225" y="30" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">=</text>
    <circle cx="268" cy="26" r="18" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
    <text x="268" y="30" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700">M (-)</text>

    <line x1="206" y1="26" x2="215" y2="26" stroke="none"/>
    <line x1="130" y1="26" x2="365" y2="26" stroke="none"/>
    <text x="348" y="30" text-anchor="middle" fill="#475569" font-size="11">sibling —</text>
    <circle cx="408" cy="26" r="18" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
    <text x="408" y="30" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700">A (-)</text>

    <line x1="218" y1="26" x2="218" y2="76" stroke="#475569" stroke-width="1.6"/>
    <line x1="408" y1="44" x2="408" y2="76" stroke="#475569" stroke-width="1.6"/>

    <text x="20" y="96" fill="#64748b" font-size="10.5" font-weight="700">GEN 0</text>
    <rect x="180" y="76" width="76" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
    <text x="218" y="96" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">S (+)</text>
    <text x="275" y="96" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">=</text>
    <circle cx="318" cy="92" r="18" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
    <text x="318" y="96" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700">W (-)</text>

    <circle cx="408" cy="94" r="18" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
    <text x="408" y="98" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700">G (-)</text>

    <rect x="480" y="54" width="184" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
    <text x="572" y="76" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Instant Readout</text>
    <text x="572" y="96" text-anchor="middle" fill="#1e293b" font-size="11">P is S's father, W is S's wife</text>
    <text x="572" y="109" text-anchor="middle" fill="#1e293b" font-size="10.5">→ P is W's Father-in-law</text>

    <text x="340" y="148" text-anchor="middle" fill="#475569" font-size="10.5">SSC CGL 2026 Tier-II example: P = M (S is their son), S = W (married), A is P's sister, G is A's daughter.</text>
  </svg>`,
  'Drawing Gen +1 and Gen 0 on separate horizontal tracks makes "P is father-in-law of W" visible at a glance.'
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Pointing-to-a-Person Chain (SSC CGL Tier-II 2026)',
  'Pointing to Sakshi, I said, "She is the daughter of the brother of the son of my wife." How am I related to Sakshi?',
  'Work backwards from "my wife": son of my wife = my son. Brother of my son = my son. Daughter of my son = my granddaughter (Sakshi). Since Sakshi is my granddaughter, I am her <strong>Grandfather</strong>.'
)}
${ex(
  '2. Multi-Generation Marriage Puzzle (SSC CGL Tier-II 2026)',
  'P is married to M. W is the wife of S. G is the daughter of A. M is the mother of S. A is the sister of P. How is P related to W?',
  'M is the mother of S and is married to P → P is the father of S (since M is female, P is male). W is the wife of S. Therefore, P is the husband\'s father of W = <strong>Father-in-law</strong>.'
)}
${ex(
  '3. Only-Daughter Shortcut (SSC CGL Tier-I 2025)',
  'Pointing to a photograph, Rohan said, "He is the only son of my father\'s only daughter." How is the person in the photograph related to Rohan?',
  'Start at "my father": Rohan\'s father\'s only daughter = Rohan\'s sister (since Rohan is a male name in SSC). The only son of Rohan\'s sister is Rohan\'s <strong>Nephew</strong>.'
)}
${ex(
  '4. Six-Member Family Puzzle (SSC CGL Tier-I 2025)',
  'A, B, C, D, E, and F are six members of a family. A is the male member of a married pair, A and B. C is A\'s brother, and D is his only son. D has a sister named E. F\'s husband has passed away, and B is her daughter-in-law. What connection does E have to C?',
  'F is A\'s mother (B is F\'s daughter-in-law, A is married to B). C is A\'s brother, and "his only son" refers to A\'s/C\'s father-line — here D is A\'s only son and E is D\'s sister (A\'s daughter). So E is C\'s <strong>Niece</strong>.'
)}
${ex(
  '5. Short Sibling-Parent Chain (SSC CGL Tier-I 2025)',
  'P is the daughter of Q. Q is the son of R. How is P related to R?',
  'Draw vertically: R (top, Gen +2) → Q (middle, male, Gen +1) → P (bottom, female, Gen 0). P is R\'s son\'s daughter = <strong>Granddaughter</strong>. Notice R\'s gender is unstated, yet P\'s relation to R is fully fixed.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before clicking your answer in SSC', [
  'Always mark gender (+ / -) only when the statement explicitly guarantees it — never guess from a name unless the question forces it.',
  'In pointing-to-a-photo questions, anchor at "my" and simplify strictly right-to-left.',
  'Keep married couples (=) and siblings (—) on the same horizontal generation line; drop vertically for parent→child.',
  'Double-check question direction: "How is A related to B?" asks for A\'s role, NOT B\'s.',
  'In coded blood relations, filter options first by Gender (+ / -) and Generation Gap (delta sum) before drawing.',
])}
{{CTA}}`
