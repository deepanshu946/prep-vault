import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master SSC CGL Synonyms (590 PYQs) through root decoding, tone polarity, high-frequency word clusters, and fast option elimination.',
  refs: ['Word Power Made Easy (Norman Lewis)', 'Blackbook of English Vocabulary', 'SSC CGL PYQs 2017–2026'],
  scope: 'Direct synonyms, contextual/passage synonyms, root-prefix-suffix decoding, tone matching, high-frequency A–Z clusters, confusing look-alikes',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '590 tagged questions (2017–2026): ~2–3 direct MCQs in Tier-1 plus contextual synonyms in Tier-2 passages.'],
  ['Focus', 'Academic/literary adjectives & verbs (e.g., Erroneous, Conflagration, Cavil, Anachronistic), tone matching, and root words.'],
  ['Traps', 'Antonym distractors placed first, sound-alike words (cavil vs civil), and exact vs broad meaning shifts in context.'],
])}

${MAP('Synonyms Mastery Roadmap', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Synonyms mastery roadmap">
  <defs>
    <marker id="syn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="120" height="80" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="68" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. Spot POS</text>
  <text x="68" y="66" text-anchor="middle" font-size="9.5" fill="#334155">Noun / Verb /</text>
  <text x="68" y="80" text-anchor="middle" font-size="9.5" fill="#334155">Adj / Adverb</text>

  <line x1="128" y1="60" x2="146" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#syn-arr)"/>

  <rect x="148" y="20" width="120" height="80" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="208" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2. Decode Roots</text>
  <text x="208" y="66" text-anchor="middle" font-size="9.5" fill="#334155">Prefix + Root</text>
  <text x="208" y="80" text-anchor="middle" font-size="9.5" fill="#334155">+ Suffix clue</text>

  <line x1="268" y1="60" x2="286" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#syn-arr)"/>

  <rect x="288" y="20" width="120" height="80" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="348" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">3. Match Tone</text>
  <text x="348" y="66" text-anchor="middle" font-size="9.5" fill="#334155">(+) Positive /</text>
  <text x="348" y="80" text-anchor="middle" font-size="9.5" fill="#334155">(-) Negative / 0</text>

  <line x1="408" y1="60" x2="426" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#syn-arr)"/>

  <rect x="428" y="20" width="120" height="80" rx="8" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.5"/>
  <text x="488" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">4. Cut Traps</text>
  <text x="488" y="66" text-anchor="middle" font-size="9.5" fill="#334155">Drop antonyms</text>
  <text x="488" y="80" text-anchor="middle" font-size="9.5" fill="#334155">&amp; look-alikes</text>

  <line x1="548" y1="60" x2="566" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#syn-arr)"/>

  <rect x="568" y="20" width="104" height="80" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="620" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">5. Fit Context</text>
  <text x="620" y="66" text-anchor="middle" font-size="9.5" fill="#334155">Swap into</text>
  <text x="620" y="80" text-anchor="middle" font-size="9.5" fill="#334155">sentence</text>
</svg>`, 'Five-step speed protocol for solving direct and passage-based synonym questions in under 15 seconds.')}

<h3 data-sec="Core Solving Strategy">1. Core Solving Strategy</h3>
${C('SSC synonym questions rarely reward blind guessing. Even when a word looks unfamiliar, <strong>part-of-speech matching</strong>, <strong>tone polarity</strong>, and <strong>prefix/root clues</strong> usually eliminate 2–3 options instantly.')}

${STEPS('15-Second Elimination Protocol', [
  '<strong>Identify the Part of Speech (POS):</strong> Nouns pair with nouns (<em>-tion, -ity, -ment</em>), verbs with verbs (<em>-ate, -ify, -ize</em>), and adjectives with adjectives (<em>-ous, -ic, -al, -ive</em>).',
  '<strong>Charge the Word (+ / − / 0):</strong> Decide if it feels positive (<em>ben-, eu-, phil-</em>), negative (<em>mal-, dys-, cac-, anti-</em>), or neutral.',
  '<strong>Scan Options for Antonym Pairs:</strong> When two options are direct opposites of each other, one of them is frequently the intended answer.',
  '<strong>Verify Register &amp; Intensity:</strong> Match mild vs extreme words (<em>annoyed</em> ≠ <em>furious</em>; <em>fire</em> ≠ <em>conflagration</em>).',
])}

${key('<strong>Odd-One-Out Hack:</strong> If three options share the same tone (e.g., three negative words) and one is positive, the lone positive word is almost always the answer—and vice versa—unless the question asks for a subtle shade difference.')}
${trap('<strong>Antonym Placement Trap:</strong> Examiners frequently place the exact <em>antonym</em> as Option (A) to catch hasty readers who misread "synonym" as "antonym". Always re-read the bold instruction.')}

<h3 data-sec="Prefix, Root & Suffix Decoding">2. Prefix, Root &amp; Suffix Decoding</h3>
${C('Most high-yield SSC words descend from Latin and Greek roots. Learning 20 core roots unlocks hundreds of exam words.')}

${MAP('Anatomy of an SSC Word', `<svg viewBox="0 0 680 115" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Anatomy of an SSC word">
  <rect x="20" y="18" width="190" height="58" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="115" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">ANA- (prefix)</text>
  <text x="115" y="61" text-anchor="middle" font-size="10.5" fill="#7f1d1d">against / backward / up</text>

  <text x="228" y="53" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">+</text>

  <rect x="245" y="18" width="190" height="58" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="340" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">CHRON (root)</text>
  <text x="340" y="61" text-anchor="middle" font-size="10.5" fill="#1e3a8a">time</text>

  <text x="453" y="53" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">+</text>

  <rect x="470" y="18" width="190" height="58" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1.5"/>
  <text x="565" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">-ISTIC (suffix)</text>
  <text x="565" y="61" text-anchor="middle" font-size="10.5" fill="#14532d">adjective: relating to</text>

  <text x="340" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Result: ANACHRONISTIC = out of its proper time (outdated / archaic)</text>
</svg>`, 'Break unfamiliar SSC adjectives into Prefix (direction/polarity) + Root (core meaning) + Suffix (part of speech).')}

${bento(
  span(6, T(['Prefix', 'Meaning', 'SSC Examples'], [
    ['<strong>a- / an-</strong>', 'not, without', 'Apathy, Anarchy, Amoral'],
    ['<strong>bene- / eu-</strong>', 'good, well', 'Benevolent, Eulogy, Euphoria'],
    ['<strong>mal- / dys-</strong>', 'bad, ill', 'Malevolent, Malign, Dysfunctional'],
    ['<strong>con- / com-</strong>', 'with, together', 'Conflagration, Conciliate, Coherent'],
    ['<strong>dis- / de-</strong>', 'apart, down, undo', 'Disparage, Debase, Deride'],
    ['<strong>ex- / e-</strong>', 'out, thoroughly', 'Exhilaration, Exonerate, Elicit'],
    ['<strong>in- / im-</strong>', 'not / into', 'Innocuous, Implacable, Inept'],
    ['<strong>per- / trans-</strong>', 'through, across', 'Pervasive, Transient, Translucent'],
  ])),
  span(6, T(['Root', 'Meaning', 'SSC Examples'], [
    ['<strong>chron</strong>', 'time', 'Anachronistic, Chronic, Synchronize'],
    ['<strong>err</strong>', 'wander, stray', 'Erroneous, Erratic, Aberration'],
    ['<strong>flagr / ign</strong>', 'burn, fire', 'Conflagration, Flagrant, Ignite'],
    ['<strong>hilar</strong>', 'cheerful', 'Exhilaration, Hilarious'],
    ['<strong>loqu / loc</strong>', 'speak', 'Loquacious, Eloquent, Colloquial'],
    ['<strong>luc / lum</strong>', 'light, clear', 'Lucid, Luminous, Illuminate'],
    ['<strong>plac / pac</strong>', 'please, calm', 'Placate, Implacable, Pacify'],
    ['<strong>ver / cred</strong>', 'truth / believe', 'Veracity, Verisimilitude, Credulous'],
  ]))
)}

<h3 data-sec="High-Frequency Tone Clusters">3. High-Frequency Tone Clusters</h3>
${C('Grouping synonyms by <strong>meaning cluster</strong> helps you recall 5–6 exam-ready equivalents at once instead of memorizing isolated flashcards.')}

${T(['Cluster', 'Tone', 'Core SSC Words', 'Closest Synonyms'], [
  ['<strong>Praise &amp; Approval</strong>', '(+)', 'Extol, Eulogize, Laud, Commend, Acclaim', 'Praise, glorify, applaud, endorse'],
  ['<strong>Criticism &amp; Blame</strong>', '(−)', 'Cavil, Censure, Castigate, Disparage, Berate', 'Quibble, criticize, rebuke, belittle, scold'],
  ['<strong>Joy &amp; Energy</strong>', '(+)', 'Exhilaration, Euphoria, Elation, Ebullience', 'Excitement, rapture, joy, exuberance'],
  ['<strong>Short-lived / Brief</strong>', '(0)', 'Ephemeral, Transient, Fleeting, Evanescent', 'Temporary, momentary, brief, transitory'],
  ['<strong>Harmful / Harsh</strong>', '(−)', 'Pernicious, Noxious, Deleterious, Acrimonious', 'Harmful, toxic, damaging, bitter'],
  ['<strong>Calm &amp; Soothe</strong>', '(+)', 'Placate, Mollify, Appease, Assuage, Mitigate', 'Pacify, soothe, calm, lessen, alleviate'],
  ['<strong>Unclear / Confusing</strong>', '(−)', 'Ambiguous, Obscure, Cryptic, Nebulous, Vague', 'Uncertain, hazy, enigmatic, indistinct'],
  ['<strong>Stubborn / Rigid</strong>', '(−)', 'Obstinate, Obdurate, Intransigent, Recalcitrant', 'Stubborn, unyielding, defiant, inflexible'],
  ['<strong>Wise / Careful</strong>', '(+)', 'Prudent, Sagacious, Judicious, Circumspect', 'Wise, cautious, sensible, discreet'],
  ['<strong>Rich / Abundant</strong>', '(+)', 'Opulent, Affluent, Copious, Profuse, Plethora', 'Wealthy, lavish, abundant, plentiful'],
])}

<h3 data-sec="High-Yield A–Z Synonym Bank">4. High-Yield A–Z Synonym Bank</h3>
${bento(
  span(6, T(['Word (POS)', 'Key Synonyms'], [
    ['<strong>Abate</strong> (v)', 'Subside, lessen, diminish, dwindle'],
    ['<strong>Aberration</strong> (n)', 'Deviation, anomaly, irregularity'],
    ['<strong>Alacrity</strong> (n)', 'Eagerness, readiness, promptness'],
    ['<strong>Anachronistic</strong> (adj)', 'Outdated, archaic, obsolete, antiquated'],
    ['<strong>Benevolent</strong> (adj)', 'Kind, charitable, altruistic, benign'],
    ['<strong>Cajole</strong> (v)', 'Coax, persuade, wheedle, flatter'],
    ['<strong>Cavil</strong> (v)', 'Quibble, nitpick, object frivolously'],
    ['<strong>Clandestine</strong> (adj)', 'Secret, covert, furtive, stealthy'],
    ['<strong>Conflagration</strong> (n)', 'Inferno, blaze, huge fire, wildfire'],
    ['<strong>Debilitate</strong> (v)', 'Weaken, enfeeble, exhaust, drain'],
    ['<strong>Diligent</strong> (adj)', 'Industrious, assiduous, hard-working'],
    ['<strong>Elicit</strong> (v)', 'Evoke, extract, draw out, obtain'],
    ['<strong>Erroneous</strong> (adj)', 'Incorrect, mistaken, faulty, inaccurate'],
    ['<strong>Exhilaration</strong> (n)', 'Elation, thrill, euphoria, excitement'],
    ['<strong>Fastidious</strong> (adj)', 'Meticulous, picky, demanding, fussy'],
  ])),
  span(6, T(['Word (POS)', 'Key Synonyms'], [
    ['<strong>Garrulous</strong> (adj)', 'Talkative, loquacious, verbose, chatty'],
    ['<strong>Gregarious</strong> (adj)', 'Sociable, outgoing, convivial, affable'],
    ['<strong>Haughty</strong> (adj)', 'Arrogant, supercilious, disdainful'],
    ['<strong>Impeccable</strong> (adj)', 'Flawless, faultless, spotless, pristine'],
    ['<strong>Innocuous</strong> (adj)', 'Harmless, benign, inoffensive, mild'],
    ['<strong>Lethargic</strong> (adj)', 'Sluggish, listless, torpid, drowsy'],
    ['<strong>Lucid</strong> (adj)', 'Clear, coherent, intelligible, plain'],
    ['<strong>Mitigate</strong> (v)', 'Alleviate, lessen, soften, moderate'],
    ['<strong>Obfuscate</strong> (v)', 'Confuse, obscure, muddle, cloud'],
    ['<strong>Perfunctory</strong> (adj)', 'Cursory, superficial, routine, mechanical'],
    ['<strong>Pragmatic</strong> (adj)', 'Practical, realistic, sensible, down-to-earth'],
    ['<strong>Quixotic</strong> (adj)', 'Idealistic, unrealistic, romantic, impractical'],
    ['<strong>Resilient</strong> (adj)', 'Flexible, adaptable, hardy, buoyant'],
    ['<strong>Sycophant</strong> (n)', 'Flatterer, toady, fawner, yes-man'],
    ['<strong>Ubiquitous</strong> (adj)', 'Omnipresent, everywhere, pervasive'],
  ]))
)}

<h3 data-sec="Confusing Pairs & Look-Alikes">5. Confusing Pairs &amp; Look-Alikes</h3>
${C('SSC loves testing homophones and visually similar words where a single letter flips the entire meaning.')}

${VS(
  'Common Look-Alikes (Do Not Mix!)',
  [
    '<strong>Cavil</strong> (v) — quibble / complain trivially',
    '<strong>Elicit</strong> (v) — draw out a response',
    '<strong>Ambiguous</strong> — unclear, multiple meanings',
    '<strong>Allusion</strong> — indirect reference',
    '<strong>Complement</strong> — completes or enhances',
    '<strong>Ingenuous</strong> — innocent, candid, naïve',
  ],
  [
    '<strong>Civil</strong> (adj) — polite, relating to citizens',
    '<strong>Illicit</strong> (adj) — illegal, unlawful',
    '<strong>Ambivalent</strong> — mixed, conflicting feelings',
    '<strong>Illusion</strong> — false perception / mirage',
    '<strong>Compliment</strong> — polite praise',
    '<strong>Ingenious</strong> — clever, inventive, brilliant',
  ]
)}

<h3 data-sec="Contextual & Passage Synonyms">6. Contextual &amp; Passage Synonyms</h3>
${C('In Tier-2 reading passages and cloze blanks, a word must fit both <strong>meaning</strong> and <strong>collocation</strong> (natural word pairing).')}

${MAP('Contextual Synonym Decision Tree', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contextual synonym decision tree">
  <defs>
    <marker id="syn-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="215" y="8" width="250" height="36" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="340" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Read 1 line before &amp; after blank</text>

  <line x1="280" y1="44" x2="155" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#syn-arr2)"/>
  <line x1="400" y1="44" x2="525" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#syn-arr2)"/>

  <rect x="25" y="76" width="260" height="44" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="155" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Continuation (and, thus, also)</text>
  <text x="155" y="110" text-anchor="middle" font-size="9.5" fill="#334155">Pick same-direction tone</text>

  <rect x="395" y="76" width="260" height="44" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="525" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Contrast (but, yet, although, however)</text>
  <text x="525" y="110" text-anchor="middle" font-size="9.5" fill="#334155">Pick opposite-direction tone</text>
</svg>`, 'Signal words immediately reveal whether a cloze or contextual synonym reinforces or reverses the sentence tone.')}

${key('<strong>Collocation Check:</strong> Even if two words share a dictionary meaning, only one sounds natural in formal prose—e.g., <em>metamorphosed into</em> (not <em>shifted into</em>) or <em>grave error</em> (not <em>heavy error</em>).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. SSC CGL 2026 Tier-2 — Erroneous',
  'Choose the appropriate synonym of the given word: <strong>Erroneous</strong><br/>(A) Inaccurate &nbsp; (B) Precise &nbsp; (C) Verified &nbsp; (D) Valid',
  '<strong>Ans: (A) Inaccurate.</strong> Root <em>err-</em> means "stray/wander" (negative). Options (B), (C), and (D) are all positive/correct words; only (A) matches the negative tone and meaning ("mistaken/faulty").')}

${ex('2. SSC CGL 2025 Tier-1 — CONFLAGRATION',
  'Select the most appropriate synonym of: <strong>CONFLAGRATION</strong><br/>(A) Inferno &nbsp; (B) Drizzle &nbsp; (C) Gale &nbsp; (D) Tremor',
  '<strong>Ans: (A) Inferno.</strong> Root <em>flagr-</em> means "burn/blaze" (same root as <em>flagrant</em>). A conflagration is a large, destructive fire — an <em>inferno</em>. Others describe rain, wind, and earthquake.')}

${ex('3. SSC CGL 2025 Tier-1 — CAVIL',
  'Select the most appropriate synonym of: <strong>CAVIL</strong><br/>(A) Applaud &nbsp; (B) Quibble &nbsp; (C) Endorse &nbsp; (D) Soothe',
  '<strong>Ans: (B) Quibble.</strong> <em>Cavil</em> means to make petty, frivolous objections (not to be confused with <em>civil</em> = polite). (A), (C), and (D) are positive; odd-one-out negative verb is (B).')}

${ex('4. SSC CGL 2025 Tier-1 — EXHILARATION',
  'Select the most appropriate synonym of: <strong>EXHILARATION</strong><br/>(A) Gloom &nbsp; (B) Apathy &nbsp; (C) Fatigue &nbsp; (D) Elation',
  '<strong>Ans: (D) Elation.</strong> Root <em>hilar-</em> means "cheerful" (as in <em>hilarious</em>), so <em>exhilaration</em> is high-energy joy/excitement. (A)–(C) are all low-energy negative nouns.')}

${ex('5. SSC CGL 2025 Tier-1 — ANACHRONISTIC',
  'Select the most appropriate synonym of: <strong>ANACHRONISTIC</strong><br/>(A) Modern &nbsp; (B) Futuristic &nbsp; (C) Timely &nbsp; (D) Archaic',
  '<strong>Ans: (D) Archaic.</strong> Break it down: <em>ana-</em> (against/out of) + <em>chron</em> (time) + <em>-istic</em> (adj) = belonging to an earlier period, outdated. (A), (B), and (C) point to present/future.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Pre-Exam Quick Check', [
  'Always verify the bold instruction: <strong>Synonym</strong> (same) vs <strong>Antonym</strong> (opposite) — never rush Option (A).',
  'Match Part of Speech first: adjective ↔ adjective, noun ↔ noun, verb ↔ verb.',
  'Use root decoding (<em>chron, err, flagr, hilar, plac, luc, loqu</em>) before guessing.',
  'Check tone polarity (+ / − / 0) and spot the 3-vs-1 odd-one-out option pattern.',
  'Watch out for look-alikes: <em>cavil/civil, elicit/illicit, ingenuous/ingenious, allusion/illusion</em>.',
  'For passage synonyms, read one sentence before and one after for contrast words (<em>but, however, although</em>).',
])}
{{CTA}}`
