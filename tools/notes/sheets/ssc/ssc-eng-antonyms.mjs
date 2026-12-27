import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL Antonyms (637 PYQs): polarity flips, Latin/Greek prefix-root decoding, parts-of-speech matching, and high-frequency Tier-1/Tier-2 opposite pairs.',
  refs: ['BlackBook of English Vocabulary', 'Word Power Made Easy — Norman Lewis', 'SSC CGL PYQs 2017–2026'],
  scope: 'Antonyms (standalone & contextual), negative prefixes, polarity elimination, Latin/Greek roots, tone matching, Tier-1 & Tier-2 high-yield opposite pairs',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '637 tagged MCQs (2017–2026) — 100% MCQ format across Tier-1 & Tier-2'],
  ['Focus', 'Polarity (+/-) elimination, exact POS matching, Latin/Greek roots, high-frequency GRE/SSC words (Esoteric, Quell, Munificent, Palliate, Torpor)'],
  ['Traps', 'Picking the synonym under time pressure, matching mood instead of degree, ignoring noun vs. adjective suffix, false negative prefixes (inflammable, invaluable)'],
])}

${MAP('4-Step Antonym Solving Engine', `
<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" id="ant-map-flow">
  <defs>
    <marker id="ant-arr-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="8" y="22" width="144" height="72" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="80" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">1. POS &amp; Root Scan</text>
  <text x="80" y="65" text-anchor="middle" font-size="9.5" fill="#4338ca">Noun, verb, adj, adv?</text>
  <text x="80" y="79" text-anchor="middle" font-size="9.5" fill="#4338ca">Prefix + Latin/Greek root</text>

  <line x1="152" y1="58" x2="178" y2="58" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#ant-arr-1)"/>

  <rect x="180" y="22" width="144" height="72" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="252" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">2. Tag Polarity (+/-)</text>
  <text x="252" y="65" text-anchor="middle" font-size="9.5" fill="#b45309">Positive (+), Negative (-)</text>
  <text x="252" y="79" text-anchor="middle" font-size="9.5" fill="#b45309">or Neutral (0) charge</text>

  <line x1="324" y1="58" x2="350" y2="58" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#ant-arr-1)"/>

  <rect x="352" y="22" width="144" height="72" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="424" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">3. Kill Same-Charge</text>
  <text x="424" y="65" text-anchor="middle" font-size="9.5" fill="#b91c1c">Cut synonyms &amp; near-hits</text>
  <text x="424" y="79" text-anchor="middle" font-size="9.5" fill="#b91c1c">Drop wrong-POS options</text>

  <line x1="496" y1="58" x2="522" y2="58" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#ant-arr-1)"/>

  <rect x="524" y="22" width="148" height="72" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="598" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">4. Match Degree</text>
  <text x="598" y="65" text-anchor="middle" font-size="9.5" fill="#15803d">Exact axis &amp; intensity</text>
  <text x="598" y="79" text-anchor="middle" font-size="9.5" fill="#15803d">Double-check antonym</text>
</svg>
`, 'Never guess a meaning in isolation: use POS + polarity elimination to cut 4 options down to 1 in under 8 seconds.')}

<h3 data-sec="Polarity & Elimination Rules">1. Polarity & Elimination Rules</h3>
${C('Over 70% of SSC CGL antonyms can be narrowed to 2 options—even when you have never seen the exact word—by tagging <b>charge (polarity)</b> and <b>part of speech</b>. If the stem word is negative (-), the antonym must be positive (+); if 3 options are synonyms of each other, the <b>odd-one-out</b> is almost always the correct answer.')}

${bento(
  span(6, F('Odd-One-Out Rule', '3 similar options ⇒ pick the 4th', 'SSC loves giving 3 synonyms + 1 antonym as the option set')),
  span(6, F('Polarity Flip Rule', '(+) stem ⇒ (-) answer ; (-) stem ⇒ (+) answer', 'Neutral words flip by axis (e.g. thick ↔ thin, ascent ↔ descent)'))
)}

${MAP('Polarity Spectrum: Matching Intensity & Axis', `
<svg viewBox="0 0 680 130" xmlns="http://www.w3.org/2000/svg" id="ant-polarity-axis">
  <defs>
    <linearGradient id="ant-grad-pol" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="50%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#16a34a"/>
    </linearGradient>
  </defs>
  <rect x="30" y="54" width="620" height="12" rx="6" fill="url(#ant-grad-pol)"/>
  <circle cx="95" cy="60" r="8" fill="#991b1b" stroke="#fff" stroke-width="2"/>
  <text x="95" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Strong (-)</text>
  <text x="95" y="88" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Parsimonious</text>
  <text x="95" y="102" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Torpor / Lethargy</text>

  <circle cx="240" cy="60" r="7" fill="#dc2626" stroke="#fff" stroke-width="2"/>
  <text x="240" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">Mild (-)</text>
  <text x="240" y="88" text-anchor="middle" font-size="9.5" fill="#991b1b">Frugal / Thrifty</text>
  <text x="240" y="102" text-anchor="middle" font-size="9.5" fill="#991b1b">Prosaic / Dull</text>

  <circle cx="340" cy="60" r="6" fill="#475569" stroke="#fff" stroke-width="2"/>
  <text x="340" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Neutral (0)</text>
  <text x="340" y="88" text-anchor="middle" font-size="9.5" fill="#475569">Moderate</text>
  <text x="340" y="102" text-anchor="middle" font-size="9.5" fill="#475569">Ordinary</text>

  <circle cx="445" cy="60" r="7" fill="#16a34a" stroke="#fff" stroke-width="2"/>
  <text x="445" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Mild (+)</text>
  <text x="445" y="88" text-anchor="middle" font-size="9.5" fill="#166534">Generous / Kind</text>
  <text x="445" y="102" text-anchor="middle" font-size="9.5" fill="#166534">Lively / Active</text>

  <circle cx="585" cy="60" r="8" fill="#14532d" stroke="#fff" stroke-width="2"/>
  <text x="585" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Strong (+)</text>
  <text x="585" y="88" text-anchor="middle" font-size="9.5" fill="#14532d">Munificent</text>
  <text x="585" y="102" text-anchor="middle" font-size="9.5" fill="#14532d">Vigor / Alacrity</text>

  <path d="M 95 114 Q 340 128 585 114" fill="none" stroke="#4f46e5" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="340" y="126" text-anchor="middle" font-size="9" font-weight="600" fill="#4338ca">Always pair Strong (-) with Strong (+)</text>
</svg>
`, 'Match the exact intensity: the best antonym of Munificent (extremely generous) is Parsimonious/Stingy, not merely "careful".')}

${key('In SSC CGL, always re-read the prompt word <b>ANTONYM</b> vs <b>SYNONYM</b> before clicking. The #1 careless error is picking the synonym that sits at option (A) or (B).')}
${trap('<b>False opposites:</b> <i>Inflammable</i> = flammable (NOT non-flammable). <i>Invaluable</i> = priceless (NOT worthless). <i>Unloosen</i> = loosen. <i>Infamous</i> = notorious, not "not famous".')}

<h3 data-sec="Negative Prefixes & Opposite Roots">2. Negative Prefixes & Opposite Roots</h3>
${C('Latin and Greek prefixes turn root words into exact antonyms instantly. Memorize the <b>dual-pair prefixes</b> below—each row flips the meaning of dozens of SSC Tier-1 and Tier-2 words.')}

${T(['Prefix Pair', 'Meaning Flip', 'High-Yield SSC Antonym Examples'], [
  ['<b>bene- ↔ mal-</b>', 'good ↔ bad', 'Benefactor ↔ Malefactor · Benevolent ↔ Malevolent · Benign ↔ Malignant'],
  ['<b>eu- ↔ dys- / caco-</b>', 'good/pleasant ↔ bad/harsh', 'Euphony ↔ Cacophony · Euphoria ↔ Dysphoria · Eulogy ↔ Tirade'],
  ['<b>pro- ↔ anti- / contra-</b>', 'for/forward ↔ against/back', 'Proponent ↔ Opponent · Progress ↔ Regress · Contradict ↔ Confirm'],
  ['<b>hyper- ↔ hypo-</b>', 'over/excess ↔ under/low', 'Hyperbole ↔ Understatement · Hyperactive ↔ Lethargic'],
  ['<b>macro- ↔ micro-</b>', 'large ↔ small', 'Macrocosm ↔ Microcosm · Magnanimous ↔ Petty'],
  ['<b>philo- ↔ miso-</b>', 'love ↔ hate', 'Philanthropist ↔ Misanthrope · Philogynist ↔ Misogynist'],
  ['<b>in-/im-/il-/ir-</b>', 'not (assimilates to consonant)', 'Legible ↔ Illegible · Reverent ↔ Irreverent · Plausible ↔ Implausible'],
  ['<b>a- / an-</b>', 'without / lacking', 'Theist ↔ Atheist · Symmetrical ↔ Asymmetrical · Chronological ↔ Anachronistic'],
  ['<b>ex- ↔ in- / im-</b>', 'out ↔ in', 'Explicit ↔ Implicit · Exclude ↔ Include · Extrinsic ↔ Intrinsic'],
  ['<b>ante- ↔ post-</b>', 'before ↔ after', 'Antecedent ↔ Subsequent · Anterior ↔ Posterior · Preclude ↔ Permit'],
])}

${MAP('Root Flip Tree: One Root, Four Antonyms', `
<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" id="ant-root-tree">
  <rect x="265" y="10" width="150" height="32" rx="8" fill="#1e293b"/>
  <text x="340" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#f8fafc">Root: LUC / LUM (light)</text>

  <line x1="300" y1="42" x2="105" y2="70" stroke="#64748b" stroke-width="1.3"/>
  <line x1="325" y1="42" x2="262" y2="70" stroke="#64748b" stroke-width="1.3"/>
  <line x1="355" y1="42" x2="418" y2="70" stroke="#64748b" stroke-width="1.3"/>
  <line x1="380" y1="42" x2="575" y2="70" stroke="#64748b" stroke-width="1.3"/>

  <rect x="30" y="70" width="150" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="105" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Lucid (+)</text>
  <text x="105" y="106" text-anchor="middle" font-size="9.5" fill="#15803d">Ant: Obscure / Murky</text>

  <rect x="190" y="70" width="144" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="262" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Elucidate (+)</text>
  <text x="262" y="106" text-anchor="middle" font-size="9.5" fill="#15803d">Ant: Confuse / Muddy</text>

  <rect x="346" y="70" width="144" height="46" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="418" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Lacklustre (-)</text>
  <text x="418" y="106" text-anchor="middle" font-size="9.5" fill="#b91c1c">Ant: Vibrant / Brilliant</text>

  <rect x="502" y="70" width="148" height="46" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.3"/>
  <text x="576" y="89" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">Translucent (0)</text>
  <text x="576" y="106" text-anchor="middle" font-size="9.5" fill="#4338ca">Ant: Opaque</text>
</svg>
`, 'Learning one root unlocks an entire antonym cluster across noun, verb, and adjective forms.')}

<h3 data-sec="High-Yield PYQ Cluster A: Character & Behavior">3. High-Yield PYQ Cluster A: Character & Behavior</h3>
${C('SSC Tier-1 and Tier-2 love testing <b>personality traits</b>, <b>trust vs. skepticism</b>, and <b>generosity vs. greed</b>. Notice how recent 2025–2026 PYQs directly featured <i>Gullibility</i>, <i>Munificent</i>, and <i>Recalcitrance</i>.')}

${T(['Word (POS)', 'Core Meaning', 'Top SSC Antonyms'], [
  ['<b>Gullibility</b> (n)', 'Easily deceived / overly trusting', 'Skepticism · Shrewdness · Astuteness · Discerning nature'],
  ['<b>Munificent</b> (adj)', 'Extremely generous', 'Parsimonious · Stingy · Miserly · Penurious · Niggardly'],
  ['<b>Recalcitrance</b> (n)', 'Stubborn refusal to obey', 'Compliance · Obedience · Docility · Submissiveness'],
  ['<b>Esoteric</b> (adj)', 'Understood by only a few', 'Common · Ordinary · Accessible · Familiar · Exoteric'],
  ['<b>Altruistic</b> (adj)', 'Selfless concern for others', 'Selfish · Egoistic · Self-centered · Mercenary'],
  ['<b>Loquacious</b> (adj)', 'Talkative', 'Taciturn · Reticent · Laconic · Reserved'],
  ['<b>Bellicose / Belligerent</b> (adj)', 'Eager to fight', 'Pacific · Peaceful · Conciliatory · Amiable'],
  ['<b>Fastidious</b> (adj)', 'Hard to please; overly meticulous', 'Careless · Undemanding · Easygoing · Slovenly'],
  ['<b>Supercilious</b> (adj)', 'Arrogant, looking down on others', 'Humble · Modest · Deferential · Meek'],
  ['<b>Sycophant</b> (n)', 'Servile flatterer', 'Critic · Detractor · Straight-talker · Maverick'],
])}

${key('<b>POS Suffix Lock:</b> If the stem ends in <b>-ity / -ance / -ness</b> (noun), eliminate adjective options immediately. <i>Gullibility</i> (n) → <i>Skepticism</i> (n), NOT <i>skeptical</i> (adj).')}

<h3 data-sec="High-Yield PYQ Cluster B: Action & Change Verbs">4. High-Yield PYQ Cluster B: Action & Change Verbs</h3>
${C('Action verbs in SSC antonyms cluster around <b>calming vs. worsening</b>, <b>building vs. destroying</b>, and <b>speeding vs. slowing</b>. Recent 2025 PYQs tested <i>Quell</i>, <i>Palliate</i>, and <i>Pulverize</i>.')}

${T(['Verb', 'Core Meaning', 'Top SSC Antonyms'], [
  ['<b>Quell</b>', 'Suppress, calm down, crush (rebellion/fear)', 'Incite · Agitate · Provoke · Instigate · Foment'],
  ['<b>Palliate</b>', 'Relieve / lessen pain or severity', 'Aggravate · Exacerbate · Intensify · Worsen'],
  ['<b>Pulverize</b>', 'Crush into fine powder / demolish', 'Consolidate · Unify · Build · Construct · Solidify'],
  ['<b>Mitigate / Assuage</b>', 'Make less severe, soothe', 'Aggravate · Inflame · Escalate · Exacerbate'],
  ['<b>Bolster</b>', 'Support, strengthen', 'Undermine · Weaken · Sabotage · Erode'],
  ['<b>Amalgamate</b>', 'Combine / unite into one', 'Separate · Segregate · Disintegrate · Divide'],
  ['<b>Expedite</b>', 'Speed up a process', 'Delay · Hinder · Impede · Retards · Protract'],
  ['<b>Abate</b>', 'Become less intense / subside', 'Increase · Intensify · Surge · Escalate'],
  ['<b>Venerate</b>', 'Respect deeply / revere', 'Despise · Scorn · Mock · Revile · Vilify'],
  ['<b>Preclude</b>', 'Prevent from happening', 'Allow · Permit · Facilitate · Enable'],
])}

${VS(
  'Soften / Calm (- → +)',
  'Quell · Palliate · Mitigate · Assuage · Mollify · Pacify · Abate · Placate',
  'Worsen / Provoke (+ → -)',
  'Incite · Agitate · Exacerbate · Aggravate · Foment · Instigate · Inflame'
)}

<h3 data-sec="High-Yield PYQ Cluster C: Style, Energy & Quality">5. High-Yield PYQ Cluster C: Style, Energy & Quality</h3>
${C('Recent 2025 PYQs also heavily tested <b>energy vs. laziness</b> (<i>Torpor</i>) and <b>plain vs. imaginative</b> (<i>Prosaic</i>). Group these by theme for instant recall.')}

${T(['Word (POS)', 'Core Meaning', 'Top SSC Antonyms'], [
  ['<b>Torpor</b> (n)', 'Sluggishness, mental/physical inactivity', 'Vigor · Vitality · Alacrity · Energy · Liveliness'],
  ['<b>Prosaic</b> (adj)', 'Dull, commonplace, unimaginative', 'Imaginative · Poetic · Creative · Inspiring · Vivid'],
  ['<b>Ephemeral</b> (adj)', 'Short-lived, lasting a very brief time', 'Permanent · Eternal · Perpetual · Enduring · Lasting'],
  ['<b>Ubiquitous</b> (adj)', 'Present everywhere', 'Rare · Scarce · Uncommon · Sporadic'],
  ['<b>Pragmatic</b> (adj)', 'Practical, realistic', 'Idealistic · Impractical · Visionary · Utopian'],
  ['<b>Cacophony</b> (n)', 'Harsh, discordant mixture of sounds', 'Euphony · Harmony · Melody · Concord'],
  ['<b>Sparse</b> (adj)', 'Thinly dispersed / scanty', 'Dense · Abundant · Lush · Copious · Profuse'],
  ['<b>Clandestine</b> (adj)', 'Kept secret / done stealthily', 'Open · Overt · Public · Transparent · Candid'],
  ['<b>Flamboyant</b> (adj)', 'Showy, flashy, confident', 'Modest · Restrained · Subdued · Plain · Humble'],
  ['<b>Obsolete</b> (adj)', 'Out of date / no longer used', 'Modern · Contemporary · Current · Up-to-date'],
])}

${trap('<b>Spelling-in-Antonyms crossover:</b> As seen in SSC CGL 2025 (<i>Choose the correct spelling for a word meaning "opposite in nature"</i> → <b>Antithetical / Contrary / Adverse</b>), SSC occasionally mixes spelling checks into the vocabulary block. Watch double consonants in <i>op<b>p</b>osite</i>, <i>i<b>rr</b>everent</i>, <i>i<b>ll</b>egible</i>, <i>a<b>gg</b>ravate</i>, and <i>e<b>x</b>acerbate</i>.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Tier-2 2026 PYQ — Noun Polarity & POS Lock',
  'Choose the appropriate antonym of the given word: <b>Gullibility</b><br>(A) Credulity &nbsp; (B) Naivety &nbsp; (C) Shrewdness &nbsp; (D) Simplicity',
  '<b>Answer: (C) Shrewdness.</b><br><i>Fast method:</i> <b>Gullibility</b> (-) = being easily fooled. Options (A) Credulity, (B) Naivety, and (D) Simplicity are all same-charge synonyms. By the <b>odd-one-out rule</b>, (C) <b>Shrewdness</b> (+) is the exact antonym.'
)}
${ex(
  '2. Tier-1 2025 PYQ — High-Frequency Adjective',
  'Select the most appropriate antonym of the given word: <b>Esoteric</b><br>(A) Obscure &nbsp; (B) Common &nbsp; (C) Cryptic &nbsp; (D) Arcane',
  '<b>Answer: (B) Common.</b><br><i>Fast method:</i> <b>Esoteric</b> = meant for a small inner circle. (A), (C), and (D) all mean "secret/hard to understand". Only (B) <b>Common</b> (or <i>exoteric / accessible</i>) flips the axis.'
)}
${ex(
  '3. Tier-1 2025 PYQ — Action Verb Axis',
  'Select the most appropriate antonym of the given word: <b>Quell</b><br>(A) Subdue &nbsp; (B) Incite &nbsp; (C) Suppress &nbsp; (D) Pacify',
  '<b>Answer: (B) Incite.</b><br><i>Fast method:</i> <b>Quell</b> = crush or calm a disturbance. (A), (C), and (D) are direct synonyms. <b>Incite</b> means to provoke or stir up—the exact opposite verb.'
)}
${ex(
  '4. Tier-1 2025 PYQ — Intensity Matching',
  'Select the most appropriate antonym of the given word: <b>Munificent</b><br>(A) Generous &nbsp; (B) Lavish &nbsp; (C) Parsimonious &nbsp; (D) Magnanimous',
  '<b>Answer: (C) Parsimonious.</b><br><i>Fast method:</i> <b>Munificent</b> = extremely generous (Strong +). Options (A), (B), and (D) are all Strong (+) synonyms. <b>Parsimonious</b> (stingy/miserly) is Strong (-).'
)}
${ex(
  '5. Tier-1 2025 PYQ — Medical/Severity Verb',
  'Select the most appropriate antonym of the given word: <b>Palliate</b><br>(A) Aggravate &nbsp; (B) Soothe &nbsp; (C) Alleviate &nbsp; (D) Mitigate',
  '<b>Answer: (A) Aggravate.</b><br><i>Fast method:</i> <b>Palliate</b> = reduce pain/severity (from Latin <i>pallium</i> = cloak). (B), (C), and (D) all mean "lessen". <b>Aggravate</b> means "make worse".'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('10-Second Antonym Audit', [
  '<b>Re-read the prompt:</b> Confirm it asks for <b>ANTONYM</b>, not synonym or meaning.',
  '<b>Match POS first:</b> Noun ↔ noun, verb ↔ verb, adjective ↔ adjective, adverb ↔ adverb.',
  '<b>Use the 3-vs-1 rule:</b> When 3 options share the same polarity/meaning, pick the odd one out.',
  '<b>Watch false negatives:</b> <i>inflammable, invaluable, infamous, unloosen</i> do NOT reverse meaning in the obvious way.',
  '<b>Match degree/intensity:</b> Pair Strong (-) with Strong (+) (e.g., <i>Torpor ↔ Vigor</i>, <i>Munificent ↔ Parsimonious</i>).',
  '<b>Lock the 2025–2026 Tier-1/2 hot words:</b> Gullibility, Esoteric, Quell, Munificent, Palliate, Prosaic, Torpor, Recalcitrance, Pulverize.',
])}
{{CTA}}`
