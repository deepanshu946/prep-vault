import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master all 4 SSC Analogy types—word, number, letter, and figure—with 10-second pattern recognition, exact shift rules, and GK/science relation tables.',
  refs: ['R.S. Aggarwal Verbal & Non-Verbal Reasoning', 'SSC CGL / CHSL / CPO PYQs 2017–2026'],
  scope: 'Word Analogy, Number Analogy, Letter Analogy, Figure Analogy',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '1,092 tagged (994 word, 61 number, 35 letter, 2 figure)'],
  ['Focus', 'Word-pair relations, square/cube number rules, letter shifts & reversals'],
  ['Traps', 'Multiple plausible rules—always pick the simplest exact relation; check all 3 pairs'],
])}

${MAP('Analogy Concept Map', `
<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" id="an-map">
  <rect x="255" y="10" width="170" height="32" rx="8" fill="#1e293b"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="system-ui, sans-serif">ANALOGY (A : B :: C : ?)</text>
  <line x1="340" y1="42" x2="340" y2="62" stroke="#64748b" stroke-width="1.5"/>
  <line x1="85" y1="62" x2="595" y2="62" stroke="#64748b" stroke-width="1.5"/>
  <line x1="85" y1="62" x2="85" y2="78" stroke="#64748b" stroke-width="1.5"/>
  <line x1="255" y1="62" x2="255" y2="78" stroke="#64748b" stroke-width="1.5"/>
  <line x1="425" y1="62" x2="425" y2="78" stroke="#64748b" stroke-width="1.5"/>
  <line x1="595" y1="62" x2="595" y2="78" stroke="#64748b" stroke-width="1.5"/>
  <rect x="15" y="78" width="140" height="50" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="85" y="99" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Word Analogy</text>
  <text x="85" y="116" text-anchor="middle" fill="#334155" font-size="10" font-family="system-ui, sans-serif">994 PYQs · GK &amp; meaning</text>
  <rect x="185" y="78" width="140" height="50" rx="7" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="255" y="99" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Number Analogy</text>
  <text x="255" y="116" text-anchor="middle" fill="#334155" font-size="10" font-family="system-ui, sans-serif">61 PYQs · Arithmetic rules</text>
  <rect x="355" y="78" width="140" height="50" rx="7" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="425" y="99" text-anchor="middle" fill="#a16207" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Letter Analogy</text>
  <text x="425" y="116" text-anchor="middle" fill="#334155" font-size="10" font-family="system-ui, sans-serif">35 PYQs · Shifts &amp; opposites</text>
  <rect x="525" y="78" width="140" height="50" rx="7" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.5"/>
  <text x="595" y="99" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Figure Analogy</text>
  <text x="595" y="116" text-anchor="middle" fill="#334155" font-size="10" font-family="system-ui, sans-serif">2 PYQs · Rotate &amp; mirror</text>
</svg>
`, 'Four SSC analogy families; Word Analogy accounts for 91% of tagged PYQs, though SSC often tags number/letter triads under word-analogy.')}

<h3 data-sec="Word Analogy">1. Word Analogy (Semantic &amp; GK Relations)</h3>
${C('Word analogy tests whether you can map the exact relationship between the first pair (A : B) onto the second pair (C : ?). Build a crisp one-sentence bridge: "A is the ___ of B." Keep direction strictly identical—never swap cause and effect or worker and tool.')}

${T(['Relation Type', 'Example Pair', 'Sentence Bridge / SSC Pattern'], [
  ['Country : Capital', 'Japan : Tokyo', 'Tokyo is the capital of Japan'],
  ['Country : Currency', 'Thailand : Baht', 'Baht is the currency of Thailand'],
  ['Instrument : Measure', 'Anemometer : Wind speed', 'Used to measure that physical quantity'],
  ['Study : Subject (-logy)', 'Ornithology : Birds', 'Branch of science studying the subject'],
  ['Worker : Tool', 'Mason : Trowel', 'Primary instrument used by the worker'],
  ['Worker : Workplace', 'Chef : Kitchen', 'Primary place of work'],
  ['Animal : Young One', 'Horse : Foal', 'Also common: Deer–Fawn, Frog–Tadpole'],
  ['Animal : Group', 'Lion : Pride', 'Also common: Wolf–Pack, Fish–School'],
  ['Cause : Effect', 'Virus : Disease', 'First triggers or produces the second'],
  ['Part : Whole', 'Petal : Flower', 'Component belonging to a larger whole'],
  ['Product : Raw Material', 'Wine : Grapes', 'Second is processed into the first'],
  ['Synonym / Antonym', 'Benevolent : Kind', 'Identical or opposite dictionary meaning'],
])}

${bento(
  span(6, DEF('Direction Check', 'If A : B is <em>Effect : Cause</em>, then C : D must also be <em>Effect : Cause</em>—never <em>Cause : Effect</em>.')),
  span(6, DEF('Odd-One-Out Variant', 'SSC also asks which word does NOT belong to a group (e.g., CAT, DOG, FOX, RAT, RAZ—meaningless token RAZ).'))
)}

${key('High-yield SSC static GK buckets: <strong>SI units</strong> (Pressure : Pascal, Power : Watt), <strong>State : Classical Dance</strong> (Kerala : Kathakali), <strong>Disease : Affected Organ</strong> (Jaundice : Liver), <strong>Invention : Inventor</strong> (Telephone : Bell), and <strong>Collective Nouns</strong>.')}
${trap('Do not over-think rare associations. If two options seem possible (e.g., two cities in a country), tighten the bridge from "city in" to "capital of" or "river bank city of."')}

<h3 data-sec="Number Analogy">2. Number Analogy (Triads &amp; Pairs)</h3>
${C('Number analogies appear as pairs ($A : B :: C : ?$) or triads ($A : B :: C : D :: E : ?$). Always test rules in strict speed order: squares/cubes first, then linear multiples, then digit operations, and finally primes.')}

${MAP('Number Analogy Priority Flowchart', `
<svg viewBox="0 0 680 110" xmlns="http://www.w3.org/2000/svg" id="an-num">
  <rect x="12" y="22" width="118" height="54" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="71" y="45" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700" font-family="system-ui, sans-serif">1. Squares / Cubes</text>
  <text x="71" y="61" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui, sans-serif">n² ± 1, n³ ± n, (n+k)²</text>
  <polygon points="134,49 144,44 144,54" fill="#64748b"/>
  <rect x="148" y="22" width="118" height="54" rx="7" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="207" y="45" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700" font-family="system-ui, sans-serif">2. Linear Rule</text>
  <text x="207" y="61" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui, sans-serif">a·n ± b (check diff)</text>
  <polygon points="270,49 280,44 280,54" fill="#64748b"/>
  <rect x="284" y="22" width="118" height="54" rx="7" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="343" y="45" text-anchor="middle" fill="#a16207" font-size="11" font-weight="700" font-family="system-ui, sans-serif">3. Ratio / Factor</text>
  <text x="343" y="61" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui, sans-serif">n(n+1), n(n+2), k·n</text>
  <polygon points="406,49 416,44 416,54" fill="#64748b"/>
  <rect x="420" y="22" width="118" height="54" rx="7" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.5"/>
  <text x="479" y="45" text-anchor="middle" fill="#be185d" font-size="11" font-weight="700" font-family="system-ui, sans-serif">4. Digit Ops</text>
  <text x="479" y="61" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui, sans-serif">Sum/prod of digits</text>
  <polygon points="542,49 552,44 552,54" fill="#64748b"/>
  <rect x="556" y="22" width="112" height="54" rx="7" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="612" y="45" text-anchor="middle" fill="#1e293b" font-size="11" font-weight="700" font-family="system-ui, sans-serif">5. Prime Jumps</text>
  <text x="612" y="61" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui, sans-serif">Next / skip prime</text>
  <text x="340" y="96" text-anchor="middle" fill="#475569" font-size="10" font-family="system-ui, sans-serif">Always verify your candidate rule on ALL given pairs before marking an option.</text>
</svg>
`, 'Test in left-to-right order: 80% of SSC CGL number analogies fall into boxes 1–3.')}

${bento(
  span(6, F('Square Family', '$n \\to n^2 \\pm k, \\; (n+k)^2, \\; n^2 \\pm n$', 'Example: 7 → 50, 8 → 65 (n² + 1)')),
  span(6, F('Cube Family', '$n \\to n^3 \\pm k, \\; n^3 \\pm n, \\; n^3 \\pm n^2$', 'Example: 3 → 24 (3³ − 3)'))
)}

${T(['Pattern Type', 'Formula', 'Quick Recognition Cue'], [
  ['Direct Square Offset', '$n^2 + 1$ or $n^2 - 1$', '49/50, 64/65, 81/82, 121/122'],
  ['Shifted Square', '$(n + k)^2$', '4 → 49 (7²), 6 → 81 (9²), so k = +3'],
  ['Cube Minus Self', '$n^3 - n$', '2 → 6, 3 → 24, 4 → 60, 5 → 120'],
  ['Linear Multiply', '$a \\cdot n + b$', 'Constant difference ΔB / ΔA is integer'],
  ['Sum of Digits', '$S(n) = S(m)$ or $S(n)^2$', 'Large 3–4 digit numbers with small outputs'],
])}

${trap('In triad questions like <em>3 : 50 :: 4 : 68 :: 5 : ?</em>, check both <strong>within-pair</strong> rules (e.g., 3 → 50) AND <strong>across-pair</strong> step differences (50 → 68 is +18). Confirm the option matches both!')}

<h3 data-sec="Letter Analogy">3. Letter Analogy (Shifts, Opposites &amp; Reversals)</h3>
${C('Convert letters to their A=1 to Z=26 positions immediately. Memorise <strong>EJOTY</strong> (5-10-15-20-25) and opposite pairs (sum = 27). For 4+ letter words, first check simple reversal (FLOW : WOLF) before computing shifts.')}

${MAP('Letter Analogy Quick-Check Strip (EJOTY &amp; Opposites)', `
<svg viewBox="0 0 680 118" xmlns="http://www.w3.org/2000/svg" id="an-let">
  <rect x="16" y="12" width="648" height="40" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="29" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="system-ui, sans-serif">EJOTY Anchors (Forward Position)</text>
  <text x="90" y="45" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700" font-family="system-ui, sans-serif">E = 5</text>
  <text x="215" y="45" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700" font-family="system-ui, sans-serif">J = 10</text>
  <text x="340" y="45" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700" font-family="system-ui, sans-serif">O = 15</text>
  <text x="465" y="45" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700" font-family="system-ui, sans-serif">T = 20</text>
  <text x="590" y="45" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Y = 25</text>
  <rect x="16" y="64" width="648" height="44" rx="7" fill="#fefce8" stroke="#facc15" stroke-width="1.2"/>
  <text x="340" y="81" text-anchor="middle" fill="#854d0e" font-size="11" font-weight="700" font-family="system-ui, sans-serif">Opposite Pairs (Position Sum = 27)</text>
  <text x="340" y="99" text-anchor="middle" fill="#334155" font-size="10.5" font-family="system-ui, sans-serif">A↔Z · B↔Y · C↔X · D↔W · E↔V · F↔U · G↔T · H↔S · I↔R · J↔Q · K↔P · L↔O · M↔N</text>
</svg>
`, 'Keep A+Z = 27 and EJOTY in short-term memory to compute +k / −k shifts without writing the full alphabet.')}

${VS('Common Letter Rules', [
  ['Constant shift', 'Every letter moves by the same +k or −k (wrap Z → A)'],
  ['Increasing shift', 'Positions shift by +1, +2, +3, +4… or −1, −2, −3…'],
  ['Alternating shift', '+2, −1, +2, −1 or vowel (+1) vs consonant (−1)'],
  ['Reversal / Anagram', 'Exact reverse (FLOW : WOLF) or half-word swap'],
  ['Opposite pair', 'Each letter replaced by (27 − pos), e.g., CAT → XZG'],
])}

${key('For long words (like 8-letter CGL Tier-2 stems), check the <strong>first two and last letter</strong> first—this usually eliminates 3 of 4 options in under 10 seconds.')}

<h3 data-sec="Figure Analogy">4. Figure Analogy (Non-Verbal Transformations)</h3>
${C('Figure analogy compares the exact visual transformation from Figure A to Figure B and applies it to Figure C to get Figure D. Track one element at a time—shape count, rotation angle, shading toggle, and reflection—rather than staring at the whole diagram.')}

${MAP('Figure Analogy 4-Step Visual Checklist', `
<svg viewBox="0 0 680 104" xmlns="http://www.w3.org/2000/svg" id="an-fig">
  <rect x="16" y="18" width="146" height="62" rx="8" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.5"/>
  <text x="89" y="42" text-anchor="middle" fill="#be185d" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">1. Rotation</text>
  <text x="89" y="59" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui, sans-serif">45°, 90°, 180° CW / ACW</text>
  <polygon points="166,49 176,44 176,54" fill="#64748b"/>
  <rect x="180" y="18" width="146" height="62" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="253" y="42" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">2. Reflection</text>
  <text x="253" y="59" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui, sans-serif">Mirror (L↔R) or Water (T↔B)</text>
  <polygon points="330,49 340,44 340,54" fill="#64748b"/>
  <rect x="344" y="18" width="146" height="62" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="417" y="42" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">3. Count &amp; Sides</text>
  <text x="417" y="59" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui, sans-serif">Add/drop line, dot, or side</text>
  <polygon points="494,49 504,44 504,54" fill="#64748b"/>
  <rect x="508" y="18" width="156" height="62" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="586" y="42" text-anchor="middle" fill="#a16207" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">4. Shading / Size</text>
  <text x="586" y="59" text-anchor="middle" fill="#334155" font-size="9.5" font-family="system-ui, sans-serif">Black ↔ White, inner ↔ outer</text>
  <text x="340" y="96" text-anchor="middle" fill="#475569" font-size="10" font-family="system-ui, sans-serif">Eliminate options immediately after checking just one distinctive corner symbol.</text>
</svg>
`, 'Always verify whether inner and outer figures swap roles (size inversion) or merely rotate.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Number Triad — Shifted Square (CGL Tier-2 Style)',
  '4 : 49 :: 6 : 81 :: 8 : ?',
  'Notice 49 = 7² = (4+3)² and 81 = 9² = (6+3)². Apply the same rule to 8: (8+3)² = 11² = <strong>121</strong>.')}

${ex('2. Number Analogy — Cube Minus Self (CGL Tier-1 2025)',
  'Choose the number that fits: 3 : 24 :: 5 : ?',
  'Check cubes first: 3³ − 3 = 27 − 3 = 24. Applying n³ − n to 5 gives 5³ − 5 = 125 − 5 = <strong>120</strong>.')}

${ex('3. Number Analogy — Square Plus One (CGL Tier-1 2025)',
  'If 7 → 50, 8 → 65, then 9 → ?',
  'Rule is n² + 1: 7² + 1 = 50, 8² + 1 = 65. Therefore 9² + 1 = 81 + 1 = <strong>82</strong>.')}

${ex('4. Word Reversal Analogy (CGL Tier-1 2025)',
  'Solve: STOP : ? :: FLOW : WOLF',
  'WOLF is the exact reverse spelling of FLOW. Reversing STOP gives <strong>POTS</strong>.')}

${ex('5. Odd-One-Out Word Group (CGL Tier-1 2025)',
  'Which word does NOT belong to the group based on meaning? CAT, DOG, FOX, RAT, RAZ',
  'CAT, DOG, FOX, and RAT are meaningful three-letter animal names. <strong>RAZ</strong> is not an animal (nor a standard English noun in this set), so it is the odd one out.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before clicking submit on any Analogy question', [
  'Word analogy: verify exact bridge direction (Cause→Effect vs Effect→Cause) before choosing.',
  'Number analogy: test squares/cubes first, then linear difference, then digit operations.',
  'Triad questions (A:B :: C:D :: E:?): confirm your rule satisfies BOTH given pairs.',
  'Letter analogy: check exact reversal first; use EJOTY (5-10-15-20-25) and opposite sum = 27.',
  'Figure analogy: eliminate by tracking one corner element across Rotation, Reflection, Count, and Shading.',
])}
{{CTA}}`
