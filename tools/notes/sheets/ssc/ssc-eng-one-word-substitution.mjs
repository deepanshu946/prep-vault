import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Decode 769 SSC CGL One-Word Substitution PYQs in seconds using Greek/Latin roots, high-frequency suffixes, and look-alike traps.',
  refs: ['BlackBook of English Vocabulary', 'Norman Lewis — Word Power Made Easy', 'SSC CGL PYQs 2017–2026 (769 Qs)'],
  scope: 'Phobias & Manias, -cide Killings, -cracy/-archy Governments, -logy Studies & Collectors, People & Habits, Groups & Places, Medical/Misc Substitutes',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '769 MCQs (SSC CGL 2017–2026) — single highest-volume vocab topic in Tier 1 & Tier 2'],
  ['Focus', 'Greek/Latin roots (-phobia, -cide, -cracy, -logy, -ist, -somn, -loqu) + collectors & personality traits'],
  ['Traps', 'Confusing near-roots (Numismatics vs Philately, Somniloquist vs Somnambulist, Oligarchy vs Plutocracy, Cacophobia vs Agoraphobia)'],
])}

${MAP('Root-Word Decoder Pipeline (Solve Unseen Words)', `<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Root word decoder diagram">
  <defs>
    <marker id="ows-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="12" y="20" width="142" height="72" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="83" y="47" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#312e81">1. PREFIX / ATTITUDE</text>
  <text x="83" y="65" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#4338ca">mis- (hate), phil- (love)</text>
  <text x="83" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#4338ca">a-/an- (without), poly- (many)</text>

  <line x1="154" y1="56" x2="180" y2="56" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#ows-arr)"/>

  <rect x="184" y="20" width="150" height="72" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="259" y="47" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#065f46">2. CORE ROOT</text>
  <text x="259" y="65" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#047857">caco- (bad), agora- (open)</text>
  <text x="259" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#047857">somn- (sleep), numis- (coin)</text>

  <line x1="334" y1="56" x2="360" y2="56" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#ows-arr)"/>

  <rect x="364" y="20" width="150" height="72" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="439" y="47" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#92400e">3. SUFFIX (CATEGORY)</text>
  <text x="439" y="65" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#b45309">-phobia (fear), -cide (kill)</text>
  <text x="439" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#b45309">-cracy (rule), -logy (study)</text>

  <line x1="514" y1="56" x2="540" y2="56" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#ows-arr)"/>

  <rect x="544" y="20" width="124" height="72" rx="10" fill="#f3f4f6" stroke="#374151" stroke-width="1.5"/>
  <text x="606" y="47" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#111827">4. ELIMINATE</text>
  <text x="606" y="65" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#374151">Match noun vs</text>
  <text x="606" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#374151">person (-ist / -er)</text>

  <text x="340" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#6b7280">Example: Caco (bad/ugly) + phobia (fear) = Cacophobia (fear of ugliness) — SSC CGL 2026 Tier 2</text>
</svg>`, 'Break every unfamiliar substitute into prefix + core root + category suffix before looking at options.')}

<h3 data-sec="1. Phobias &amp; Manias">1. Phobias (Fear) &amp; Manias (Obsession)</h3>
${C('SSC loves testing <b>-phobia</b> (irrational fear) and <b>-mania</b> (compulsive obsession). Always separate the core Greek root from the suffix: <b>agora</b> = marketplace/open space, <b>caco</b> = bad/ugly, <b>xeno</b> = stranger/foreigner.')}
${T(
  ['Word', 'Meaning', 'Root Clue', 'High-Yield Pair / Opposite'],
  [
    ['<b>Cacophobia</b>', 'Fear of ugliness', 'caco = bad/ugly', 'Calligraphy (beautiful writing)'],
    ['<b>Agoraphobia</b>', 'Fear of open/crowded spaces', 'agora = marketplace', 'Claustrophobia (closed spaces)'],
    ['<b>Acrophobia</b>', 'Fear of heights', 'acro = top/height', 'Bathophobia (fear of depth)'],
    ['<b>Hydrophobia</b>', 'Fear of water (also rabies)', 'hydro = water', 'Aquaphobia (same root family)'],
    ['<b>Xenophobia</b>', 'Fear/hatred of foreigners', 'xeno = stranger', 'Xenophilia (love of foreigners)'],
    ['<b>Bibliophobia</b>', 'Fear of books', 'biblio = book', 'Bibliomania (obsession with books)'],
    ['<b>Nyctophobia</b>', 'Fear of darkness/night', 'nycto = night', 'Photophobia (fear of light)'],
    ['<b>Arachnophobia</b>', 'Fear of spiders', 'arachno = spider', 'Ophidiophobia (fear of snakes)'],
    ['<b>Kleptomania</b>', 'Compulsion to steal', 'klepto = steal', 'Pyromania (compulsion to set fire)'],
    ['<b>Megalomania</b>', 'Obsession with power/grandeur', 'mega = great/large', 'Dipsomania (craving for alcohol)'],
  ]
)}
${trap('<b>Cacophobia</b> (fear of ugliness) is often confused with <b>Cacography</b> (bad handwriting) and <b>Cacophony</b> (harsh sound). All share <i>caco-</i> = bad.')}

<h3 data-sec="2. Killings (-cide) &amp; Governments (-cracy)">2. Killings (-cide) &amp; Governments (-cracy / -archy)</h3>
${C('Two classic SSC memory families: <b>-cide</b> (Latin <i>caedere</i> = to kill) and <b>-cracy / -archy</b> (Greek <i>kratos</i> = power, <i>arkhein</i> = to rule).')}

${MAP('Government Types at a Glance', `<svg viewBox="0 0 680 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Government types root chart">
  <rect x="10" y="14" width="156" height="52" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.3"/>
  <text x="88" y="36" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#312e81">Autocracy / Monarchy</text>
  <text x="88" y="53" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#4338ca">Rule by ONE (absolute / king)</text>

  <rect x="178" y="14" width="156" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="256" y="36" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#92400e">Oligarchy</text>
  <text x="256" y="53" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#b45309">Rule by a FEW (often corrupt)</text>

  <rect x="346" y="14" width="156" height="52" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="424" y="36" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#065f46">Plutocracy</text>
  <text x="424" y="53" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#047857">Rule by the WEALTHY</text>

  <rect x="514" y="14" width="156" height="52" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.3"/>
  <text x="592" y="36" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#9d174d">Theocracy</text>
  <text x="592" y="53" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#be185d">Rule by RELIGION / priests</text>

  <rect x="10" y="78" width="156" height="52" rx="8" fill="#f3f4f6" stroke="#4b5563" stroke-width="1.3"/>
  <text x="88" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#1f2937">Aristocracy</text>
  <text x="88" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#374151">Rule by NOBLES / elite class</text>

  <rect x="178" y="78" width="156" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="256" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#075985">Bureaucracy</text>
  <text x="256" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#0369a1">Rule by OFFICIALS (desk)</text>

  <rect x="346" y="78" width="156" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="424" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#991b1b">Anarchy</text>
  <text x="424" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#b91c1c">ABSENCE of government</text>

  <rect x="514" y="78" width="156" height="52" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="592" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#5b21b6">Ochlocracy / Mobocracy</text>
  <text x="592" y="117" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#6d28d9">Rule by a MOB / crowd</text>
</svg>`, 'High-frequency SSC rule words. Also remember: Gerontocracy (old people), Kleptocracy (thieves), Kakistocracy (worst citizens).')}

${bento(
  span(6, T(
    ['-cide Word', 'Victim'],
    [
      ['<b>Homicide</b>', 'A human being'],
      ['<b>Patricide / Matricide</b>', 'Father / Mother'],
      ['<b>Fratricide / Sororicide</b>', 'Brother / Sister'],
      ['<b>Uxoricide / Mariticide</b>', 'Wife / Husband'],
      ['<b>Infanticide / Foeticide</b>', 'Infant / Unborn foetus'],
    ]
  )),
  span(6, T(
    ['-cide Word', 'Victim'],
    [
      ['<b>Regicide</b>', 'King or monarch'],
      ['<b>Genocide</b>', 'Entire race/ethnic group'],
      ['<b>Parricide</b>', 'A parent or close relative'],
      ['<b>Suicide</b>', 'Oneself'],
      ['<b>Deicide</b>', 'A god or deity'],
    ]
  ))
)}
${key('Remember the quick trick: <b>U</b>xor = w<b>U</b>fe (wife) → <b>Uxoricide</b>; <b>Marit</b> = <b>marr</b>ied husband → <b>Mariticide</b>; <b>Soror</b> = <b>sister</b> → <b>Sororicide</b>.')}

<h3 data-sec="3. Studies (-logy), Specialists &amp; Collectors">3. Studies (-logy), Specialists &amp; Collectors</h3>
${C('SSC frequently asks both the <b>study</b> (e.g., <i>Numismatics</i>) and the <b>person/spelling</b> (e.g., <i>Numismatist</i>). Check the suffix carefully in MCQs.')}
${T(
  ['Field / Study', 'Subject', 'Specialist / Collector'],
  [
    ['<b>Numismatics</b>', 'Coins and medals', 'Numismatist'],
    ['<b>Philately</b>', 'Postage stamps', 'Philatelist'],
    ['<b>Ornithology</b>', 'Birds', 'Ornithologist'],
    ['<b>Entomology</b>', 'Insects', 'Entomologist'],
    ['<b>Etymology</b>', 'Origin and history of words', 'Etymologist'],
    ['<b>Ichthyology</b>', 'Fishes', 'Ichthyologist'],
    ['<b>Palaeontology</b>', 'Fossils and ancient life', 'Palaeontologist'],
    ['<b>Cartography</b>', 'Map-making', 'Cartographer'],
    ['<b>Lexicography</b>', 'Compiling dictionaries', 'Lexicographer'],
    ['<b>Calligraphy</b>', 'Art of beautiful handwriting', 'Calligrapher'],
  ]
)}
${VS('Common Look-Alike Trap',
  '<b>Entomology</b> (insects) vs <b>Etymology</b> (origin of words)',
  '<b>Numismatist</b> (coins &amp; medals) vs <b>Philatelist</b> (postage stamps)'
)}

<h3 data-sec="4. People, Speech, Sleep &amp; Personality">4. People, Speech, Sleep &amp; Personality</h3>
${C('Root families dominate personality PYQs: <b>somn-</b> (sleep), <b>loqu-/locut-</b> (speak), <b>mis-</b> (hate), <b>phil-</b> (love), <b>vor-</b> (eat).')}

${MAP('The Somn- &amp; Loqu- Root Matrix', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Somn and Loqu root matrix">
  <rect x="16" y="34" width="120" height="52" rx="8" fill="#4f46e5"/>
  <text x="76" y="56" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#ffffff">SOMN-</text>
  <text x="76" y="73" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" fill="#e0e7ff">(Latin: sleep)</text>

  <line x1="136" y1="45" x2="178" y2="28" stroke="#4f46e5" stroke-width="1.5"/>
  <line x1="136" y1="60" x2="178" y2="60" stroke="#4f46e5" stroke-width="1.5"/>
  <line x1="136" y1="75" x2="178" y2="92" stroke="#4f46e5" stroke-width="1.5"/>

  <rect x="178" y="10" width="212" height="30" rx="6" fill="#eef2ff" stroke="#818cf8"/>
  <text x="284" y="29" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#312e81">Somniloquist = talks in sleep</text>

  <rect x="178" y="45" width="212" height="30" rx="6" fill="#eef2ff" stroke="#818cf8"/>
  <text x="284" y="64" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#312e81">Somnambulist = walks in sleep</text>

  <rect x="178" y="80" width="212" height="30" rx="6" fill="#eef2ff" stroke="#818cf8"/>
  <text x="284" y="99" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#312e81">Insomnia = inability to sleep</text>

  <rect x="420" y="10" width="244" height="30" rx="6" fill="#ecfdf5" stroke="#34d399"/>
  <text x="542" y="29" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#065f46">Soliloquy = speaking alone on stage</text>

  <rect x="420" y="45" width="244" height="30" rx="6" fill="#ecfdf5" stroke="#34d399"/>
  <text x="542" y="64" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#065f46">Loquacious / Garrulous = talkative</text>

  <rect x="420" y="80" width="244" height="30" rx="6" fill="#ecfdf5" stroke="#34d399"/>
  <text x="542" y="99" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#065f46">Eloquent = fluent &amp; persuasive</text>
</svg>`, 'Combine somn- (sleep) with -loqu (talk) = talks in sleep; combine with -ambul (walk) = walks in sleep.')}

${T(
  ['Word', 'One-Line Meaning', 'SSC Exam Hint'],
  [
    ['<b>Sybarite / Hedonist</b>', 'Person fond of luxury &amp; sensual pleasure', '<i>Sybarite</i> = luxury; <i>Hedonist</i> = pleasure as goal'],
    ['<b>Meddler / Busybody</b>', 'Offers unsolicited, unwanted advice', 'Also check <i>Officious</i> (over-eager to advise)'],
    ['<b>Misanthrope / Philanthropist</b>', 'Hater / Lover of mankind', '<i>anthropos</i> = human'],
    ['<b>Misogynist / Misogamist</b>', 'Hater of women / Hater of marriage', '<i>gyne</i> = woman; <i>gamos</i> = marriage'],
    ['<b>Altruist</b>', 'Selfless helper of others', 'Opposite: <i>Egoist</i> (self-centred)'],
    ['<b>Stoic</b>', 'Indifferent to pleasure or pain', 'Classic SSC favourite'],
    ['<b>Polyglot</b>', 'Knows/speaks many languages', '<i>poly</i> = many; <i>glotta</i> = tongue'],
    ['<b>Teetotaller</b>', 'Completely abstains from alcohol', 'Opposite: <i>Sot / Dipsomaniac</i>'],
  ]
)}

<h3 data-sec="5. Groups, Places &amp; Medical Substitutes">5. Groups, Places &amp; Medical Substitutes</h3>
${bento(
  span(6, DEF('Key Groups &amp; Moving Crowds',
    '<b>Cavalcade</b> — large procession of riders/carriages or people moving together.<br>' +
    '<b>Caravan</b> — group of travellers/merchants crossing a desert.<br>' +
    '<b>Horde / Throng</b> — large, dense moving crowd.<br>' +
    '<b>Cortege</b> — funeral procession.<br>' +
    '<b>Posse</b> — group of people summoned to aid law.'
  )),
  span(6, DEF('Medical &amp; Substance Substitutes',
    '<b>Anaesthetic</b> — substance inducing insensitivity to pain.<br>' +
    '<b>Analgesic</b> — pain-relieving drug (without unconsciousness).<br>' +
    '<b>Antidote</b> — medicine counteracting a poison.<br>' +
    '<b>Panacea</b> — universal cure for all diseases.<br>' +
    '<b>Amnesia</b> — partial or total loss of memory.'
  ))
)}
${T(
  ['Place Word', 'What Is Kept / Done There', 'Quick Hook'],
  [
    ['<b>Apiary</b>', 'Place where bees are kept', '<i>apis</i> = bee (contrast: <b>Aviary</b> = birds)'],
    ['<b>Aquarium</b>', 'Tank for fish / aquatic animals', '<i>aqua</i> = water'],
    ['<b>Arsenal / Armoury</b>', 'Storehouse for weapons &amp; ammo', 'Military depot'],
    ['<b>Archive</b>', 'Historical records / documents', 'Preserved public papers'],
    ['<b>Morgue / Mortuary</b>', 'Dead bodies kept before burial', '<i>mort-</i> = death'],
    ['<b>Sanatorium</b>', 'Place for long-term recovery of ill', 'Fresh-air health retreat'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. SSC CGL 2026 Tier 2 — Phobia', 'One-word substitute for: <i>"Fear of ugliness."</i>', '<b>Cacophobia</b>. Root check: <i>caco-</i> (bad/ugly) + <i>-phobia</i> (fear). Eliminate <i>Agoraphobia</i> (open spaces) and <i>Acrophobia</i> (heights).')}
${ex('2. SSC CGL 2025 Tier 1 — Study', 'One-word substitute for: <i>"The study of coins and medals."</i>', '<b>Numismatics</b>. Remember the person who studies/collects them is a <b>Numismatist</b> (watch the spelling in Spot-the-Spelling questions!).')}
${ex('3. SSC CGL 2025 Tier 1 — Medical', 'One-word substitute for: <i>"A substance that induces insensitivity to pain."</i>', '<b>Anaesthetic</b> (<i>an-</i> without + <i>aesthesia</i> sensation). Contrast with <b>Analgesic</b> (reduces pain while awake).')}
${ex('4. SSC CGL 2025 Tier 1 — Sleep/Speech', 'One-word substitute for: <i>"A person who talks in sleep."</i>', '<b>Somniloquist</b>. Break it down: <i>somni-</i> (sleep) + <i>-loqu</i> (speak). Trap option is always <i>Somnambulist</i> (walks in sleep).')}
${ex('5. SSC CGL 2025 Tier 1 — Government', 'One-word substitute for: <i>"A government by the few, typically for corrupt or selfish purposes."</i>', '<b>Oligarchy</b> (<i>oligo-</i> few + <i>-archy</i> rule). Contrast with <i>Plutocracy</i> (rule by wealthy) and <i>Aristocracy</i> (rule by nobles).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('60-second pre-exam sweep', [
  '<b>Root first, options second:</b> Decode prefix + core root + suffix (e.g., <i>mis-</i>/<i>phil-</i>, <i>-phobia</i>/<i>-mania</i>, <i>-cide</i>, <i>-cracy</i>).',
  '<b>Check word form:</b> Does the stem ask for the <i>study</i> (-logy / -ics) or the <i>person</i> (-ist / -er)?',
  '<b>Watch the big 4 look-alike pairs:</b> Numismatics vs Philately · Entomology vs Etymology · Somniloquist vs Somnambulist · Apiary vs Aviary.',
  '<b>Spelling double-check:</b> <i>Numismatist</i>, <i>Anaesthetic</i>, <i>Bureaucracy</i>, <i>Pharaoh</i>, <i>Silhouette</i> are frequent dual-use spelling traps.',
])}
{{CTA}}`
