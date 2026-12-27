import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL revision sheet covering Prehistory, Indus Valley Civilization, Vedic Age, Buddhism & Jainism, Mahajanapadas, Mauryas, Post-Mauryan/Gupta dynasties, and Sangam South India.',
  refs: ['R.S. Sharma — Ancient India (NCERT)', 'Lucent GK Ancient History', 'SSC CGL/CHSL/MTS PYQs 2017–2026'],
  scope: 'Prehistory · Indus Valley Civilization · Vedic Period · Buddhism & Jainism · Mahajanapadas & Mauryas · Post-Mauryan & Gupta · Sangam & South India · Books & Inscriptions',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '299 MCQs (2017–2026) · 230 tagged under IVC/broad ancient, 27 Post-Mauryan/Gupta, 19 Mauryas, 8 Buddhism/Jainism, 8 Sangam, 7 Vedic'],
  ['Focus', 'Site-river-finder tables, Vedic structure (Mandala/Sukta), Buddhist/Jain Councils, Ashokan edicts, Gupta art/literature, Sangam dynasties'],
  ['Traps', 'IVC lacked iron & horses (debated); 1st Jain Tirthankara is Rishabhanatha (not Mahavira); Gandhara vs Mathura stone & style'],
])}

${MAP('Chronological Concept Map: Ancient India', `
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ancient India Chronology Concept Map">
  <defs>
    <marker id="ha-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 1 L10 5 L0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="100" height="72" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
  <text x="58" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">Prehistory</text>
  <text x="58" y="64" text-anchor="middle" font-size="8.5" fill="#4338ca">Paleo · Meso</text>
  <text x="58" y="77" text-anchor="middle" font-size="8.5" fill="#4338ca">Neo · Chalco</text>
  <line x1="108" y1="60" x2="122" y2="60" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#ha-arr)"/>

  <rect x="124" y="24" width="100" height="72" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="174" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">IVC (Harappa)</text>
  <text x="174" y="64" text-anchor="middle" font-size="8.5" fill="#047857">2500–1750 BCE</text>
  <text x="174" y="77" text-anchor="middle" font-size="8.5" fill="#047857">Bronze · Urban</text>
  <line x1="224" y1="60" x2="238" y2="60" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#ha-arr)"/>

  <rect x="240" y="24" width="100" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="290" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Vedic Age</text>
  <text x="290" y="64" text-anchor="middle" font-size="8.5" fill="#b45309">1500–600 BCE</text>
  <text x="290" y="77" text-anchor="middle" font-size="8.5" fill="#b45309">Iron · Rigveda</text>
  <line x1="340" y1="60" x2="354" y2="60" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#ha-arr)"/>

  <rect x="356" y="24" width="102" height="72" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="407" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#9d174d">Heterodox &amp;</text>
  <text x="407" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#9d174d">Mauryas</text>
  <text x="407" y="75" text-anchor="middle" font-size="8.5" fill="#be185d">600–185 BCE</text>
  <line x1="458" y1="60" x2="472" y2="60" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#ha-arr)"/>

  <rect x="474" y="24" width="98" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="523" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Post-Maurya</text>
  <text x="523" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">&amp; Gupta</text>
  <text x="523" y="75" text-anchor="middle" font-size="8.5" fill="#0369a1">185 BCE–550 CE</text>
  <line x1="572" y1="60" x2="586" y2="60" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#ha-arr)"/>

  <rect x="588" y="24" width="84" height="72" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="630" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">Sangam</text>
  <text x="630" y="64" text-anchor="middle" font-size="8.5" fill="#6d28d9">South India</text>
  <text x="630" y="77" text-anchor="middle" font-size="8.5" fill="#6d28d9">300 BCE–300 CE</text>
</svg>
`, 'One-glance sweep from Stone Age to Sangam Age. SSC loves strict chronological ordering questions.')}

<h3 data-sec="Prehistory &amp; Master Timeline">1. Prehistory &amp; Master Timeline</h3>
${C('Prehistoric sequence is a frequent SSC MCQ: <strong>Palaeolithic</strong> (Old Stone Age, hunter-gatherers, Bhimbetka cave paintings) &rarr; <strong>Mesolithic</strong> (Middle Stone Age, microliths, domestication begins at Bagor/Adamgarh) &rarr; <strong>Neolithic</strong> (New Stone Age, agriculture at Mehrgarh, polished tools, wheel, Burzahom pit-dwellings) &rarr; <strong>Chalcolithic</strong> (Copper-Stone, Jorwe/Ahar cultures).')}

${TIMELINE([
  ['~2.6M–10,000 BCE', 'Palaeolithic', 'Quartzite tools; Bhimbetka (MP), Soan Valley; no farming'],
  ['10,000–6,000 BCE', 'Mesolithic', 'Microliths; Bagor (RJ) &amp; Adamgarh (MP) earliest animal domestication'],
  ['6,000–3,000 BCE', 'Neolithic', 'Mehrgarh (wheat/barley); Burzahom (pit dwellings, dog burial); Chirand'],
  ['2500–1750 BCE', 'Indus Valley (IVC)', 'Bronze Age, urban grid, Great Bath, drainage, seals, no iron'],
  ['1500–1000 BCE', 'Early Vedic', 'Rigveda composed; pastoral, tribal (Janas), Sapta Sindhu region'],
  ['1000–600 BCE', 'Later Vedic', 'Iron (Shyama Ayas), Sama/Yajur/Atharva, varna rigid, Janapadas'],
  ['6th c. BCE', 'Heterodox &amp; Magadha', 'Buddha, Mahavira, 16 Mahajanapadas; Bimbisara &amp; Ajatashatru'],
  ['322–185 BCE', 'Mauryan Empire', 'Chandragupta, Bindusara, Ashoka (Kalinga 261 BCE, Dhamma)'],
  ['185 BCE–300 CE', 'Post-Mauryan', 'Shungas, Satavahanas, Indo-Greeks, Shakas, Kushanas (Kanishka 78 CE)'],
  ['319–550 CE', 'Gupta Empire', 'Golden Age; Samudragupta, Chandragupta II, Kalidasa, Aryabhata'],
])}

<h3 data-sec="Indus Valley Civilization">2. Indus Valley Civilization (IVC)</h3>
${C('Also called the <strong>Harappan Civilization</strong> (Bronze Age, ~2500–1750 BCE). Known for planned towns on a grid system, burnt-brick houses, covered drainage, standardized weights (multiples of 16), and steatite seals with undeciphered <strong>pictographic script</strong> written right-to-left (boustrophedon).')}

${MAP('IVC Urban Layout: Citadel &amp; Lower Town', `
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IVC Urban Town Planning Diagram">
  <rect x="20" y="18" width="210" height="104" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="125" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">CITADEL (West · Raised Mound)</text>
  <rect x="38" y="50" width="82" height="52" rx="4" fill="#fee2e2" stroke="#ef4444"/>
  <text x="79" y="73" text-anchor="middle" font-size="9.5" font-weight="600" fill="#7f1d1d">Great Bath</text>
  <text x="79" y="86" text-anchor="middle" font-size="8" fill="#991b1b">(Mohenjodaro)</text>
  <rect x="132" y="50" width="82" height="52" rx="4" fill="#fee2e2" stroke="#ef4444"/>
  <text x="173" y="73" text-anchor="middle" font-size="9.5" font-weight="600" fill="#7f1d1d">Granary</text>
  <text x="173" y="86" text-anchor="middle" font-size="8" fill="#991b1b">(Harappa)</text>

  <line x1="230" y1="70" x2="262" y2="70" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="246" y="62" text-anchor="middle" font-size="7.5" fill="#475569">Wall</text>

  <rect x="262" y="18" width="250" height="104" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="387" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">LOWER TOWN (East · Grid Pattern)</text>
  <rect x="280" y="50" width="60" height="24" rx="3" fill="#d1fae5" stroke="#10b981"/>
  <text x="310" y="65" text-anchor="middle" font-size="8.5" fill="#065f46">Houses</text>
  <rect x="354" y="50" width="60" height="24" rx="3" fill="#d1fae5" stroke="#10b981"/>
  <text x="384" y="65" text-anchor="middle" font-size="8.5" fill="#065f46">Houses</text>
  <rect x="428" y="50" width="66" height="24" rx="3" fill="#d1fae5" stroke="#10b981"/>
  <text x="461" y="65" text-anchor="middle" font-size="8.5" fill="#065f46">Workshops</text>
  <line x1="280" y1="84" x2="494" y2="84" stroke="#047857" stroke-width="2"/>
  <text x="387" y="98" text-anchor="middle" font-size="8.5" font-weight="600" fill="#065f46">Main Street (90 deg intersections) + Covered Drains</text>
  <text x="387" y="111" text-anchor="middle" font-size="8" fill="#047857">Exception: Dholavira had 3 parts; Chanhudaro had NO citadel</text>

  <rect x="528" y="18" width="132" height="104" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="594" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">Extreme Ends</text>
  <text x="594" y="58" text-anchor="middle" font-size="8.5" fill="#1e3a8a">N: Manda (J&amp;K)</text>
  <text x="594" y="72" text-anchor="middle" font-size="8.5" fill="#1e3a8a">S: Daimabad (MH)</text>
  <text x="594" y="86" text-anchor="middle" font-size="8.5" fill="#1e3a8a">E: Alamgirpur (UP)</text>
  <text x="594" y="100" text-anchor="middle" font-size="8.5" fill="#1e3a8a">W: Sutkagendor (Pak)</text>
</svg>
`, 'Typical Harappan city split into elevated Citadel (west) and larger Lower Town (east). Dholavira (Gujarat) is the only 3-part city.')}

${T(
  ['Site', 'River / Location', 'Excavator (Year)', 'Key Findings (High-Yield SSC)'],
  [
    ['Harappa', 'Ravi (Punjab, Pak)', 'Daya Ram Sahni (1921)', '6 granaries, R-37 cemetery, sandstone torso, mother goddess'],
    ['Mohenjodaro', 'Indus (Sindh, Pak)', 'R.D. Banerjee (1922)', 'Great Bath, Great Granary, bronze dancing girl, Pashupati seal, bearded priest'],
    ['Lothal', 'Bhogava (Gujarat)', 'S.R. Rao (1953)', 'Brick dockyard, rice husk, fire altars, bead-making, twin burial, chess board'],
    ['Kalibangan', 'Ghaggar (Rajasthan)', 'B.B. Lal / A. Ghosh (1953)', 'Ploughed field, black bangles, fire altars, camel bones, no burnt-brick drains'],
    ['Dholavira', 'Luni (Gujarat)', 'J.P. Joshi / R.S. Bisht', '3-part town, water reservoirs, 10-letter signboard, UNESCO site (2021)'],
    ['Chanhudaro', 'Indus (Sindh, Pak)', 'N.G. Majumdar (1931)', 'Only city without a citadel; bead/bangle/inkpot factory'],
    ['Banawali', 'Saraswati (Haryana)', 'R.S. Bisht (1974)', 'Terracotta plough, barley, radial streets, no drainage'],
    ['Rakhigarhi', 'Ghaggar (Haryana)', 'Amarendra Nath', 'Largest IVC site in India (larger than Mohenjodaro in area)'],
    ['Surkotada', 'Gujarat', 'J.P. Joshi (1964)', 'Horse bones (only site), oval grave, pot burials'],
  ]
)}

${bento(
  span(6, key('<strong>IVC Trade &amp; Religion:</strong> Traded with Mesopotamia (called <em>Meluha</em>). Worshipped Pashupati (Proto-Shiva with elephant, tiger, rhino, buffalo, deer), Mother Goddess, Peepal tree, and Unicorn/bull. No temples found.')),
  span(6, trap('<strong>What IVC did NOT have:</strong> <strong>Iron</strong> was completely unknown (it was Bronze Age). Cows were not depicted on seals (bull/unicorn was). Lions are absent from Pashupati seal.'))
)}

<h3 data-sec="Vedic Period">3. Vedic Period (1500–600 BCE)</h3>
${C('The Vedic Age is split into <strong>Early Vedic (Rigvedic, 1500–1000 BCE)</strong> centered in Sapta Sindhu, and <strong>Later Vedic (1000–600 BCE)</strong> centered in the Ganga-Yamuna doab after the discovery of iron. <em>Rigveda</em> is the oldest surviving text in Indo-European literature — a collection of hymns (<strong>Suktas</strong>).')}

${bento(
  span(6, F('Rigveda Structure', '10 Mandalas $\\rightarrow$ 1028 Suktas (hymns) $\\rightarrow$ ~10,580 Verses', 'Mandala 2–7 = oldest ("Family Books"); Mandala 10 = Purusha Sukta (4 varnas); Mandala 3 = Gayatri Mantra (to Savitri)')),
  span(6, F('Upanishads &amp; Vedangas', '108 Upanishads · 6 Vedangas · 4 Vedas', 'Satyameva Jayate comes from Mundaka Upanishad; Varna/Gotra shift rigid in Later Vedic'))
)}

${T(
  ['Veda', 'Focus / Content', 'Priest', 'Upaveda', 'Key Fact'],
  [
    ['Rigveda', 'Hymns &amp; prayers to deities (Indra, Agni, Varuna)', 'Hotri', 'Ayurveda', 'Oldest; divided into Mandalas &rarr; Suktas'],
    ['Samaveda', 'Melodies &amp; chants (origin of Indian music)', 'Udgatri', 'Gandharvaveda', '1549 hymns (almost all from Rigveda)'],
    ['Yajurveda', 'Sacrificial rituals &amp; prose formulas', 'Adhvaryu', 'Dhanurveda', 'Split into Shukla (White) &amp; Krishna (Black)'],
    ['Atharvaveda', 'Magic spells, charms, medicine, daily life', 'Brahma', 'Shilpaveda', 'First mention of Sabha &amp; Samiti as daughters of Prajapati'],
  ]
)}

${VS(
  'Early Vedic (1500–1000 BCE)',
  ['Varna flexible, based on <strong>occupation</strong>', 'Women could attend Sabha/Samiti; no child marriage or sati', 'Pastoral economy; wealth = cattle (<em>Gavishti</em> = war for cows)', 'Chief god: <strong>Indra</strong> (250 hymns), Agni (200), Varuna'],
  'Later Vedic (1000–600 BCE)',
  ['Varna rigid, based on <strong>birth</strong>; Gotra system emerged', 'Status of women declined; denied Upanayana ceremony', 'Agricultural economy with <strong>iron</strong> (<em>Shyama Ayas</em>)', 'Chief god: <strong>Prajapati</strong> (creator), Vishnu, Rudra']
)}

<h3 data-sec="Buddhism &amp; Jainism">4. Buddhism &amp; Jainism</h3>
${C('Both emerged in the 6th century BCE as heterodox movements rejecting Vedic ritualism, animal sacrifice, and the rigid caste system. Both taught in vernacular languages (Buddhism &rarr; <strong>Pali</strong>; Jainism &rarr; <strong>Prakrit</strong>).')}

${T(
  ['Council', 'Year', 'Place', 'Patron (King)', 'President', 'Key Outcome'],
  [
    ['1st Buddhist', '483 BCE', 'Rajagriha', 'Ajatashatru', 'Mahakassapa', 'Compiled Sutta Pitaka (Ananda) &amp; Vinaya Pitaka (Upali)'],
    ['2nd Buddhist', '383 BCE', 'Vaishali', 'Kalasoka', 'Sabakami', 'Split into Sthaviravadins &amp; Mahasanghikas'],
    ['3rd Buddhist', '250 BCE', 'Pataliputra', 'Ashoka', 'Moggaliputta Tissa', 'Compiled Abhidhamma Pitaka; missionaries sent abroad'],
    ['4th Buddhist', '72 CE', 'Kundalvana (Kashmir)', 'Kanishka', 'Vasumitra', 'Split into <strong>Hinayana</strong> &amp; <strong>Mahayana</strong>'],
    ['1st Jain', '300 BCE', 'Pataliputra', 'Chandragupta Maurya', 'Sthulabhadra', 'Split into Shvetambara &amp; Digambara; 12 Angas compiled'],
    ['2nd Jain', '512 CE', 'Vallabhi (Gujarat)', 'Maitrakas', 'Devardhi Kshamasramana', 'Final compilation of 12 Angas &amp; 12 Upangas'],
  ]
)}

${MAP('Buddhist Councils &amp; Jain Tirthankaras Flow', `
<svg viewBox="0 0 680 116" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Buddhist and Jainism Key Concepts">
  <rect x="12" y="14" width="320" height="88" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="172" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">Gautama Buddha (563–483 BCE)</text>
  <text x="30" y="54" font-size="9" fill="#713f12">Birth: Lumbini (Lotus/Bull)</text>
  <text x="180" y="54" font-size="9" fill="#713f12">Renunciation: Horse</text>
  <text x="30" y="72" font-size="9" fill="#713f12">Enlightenment: Bodh Gaya (Peepal)</text>
  <text x="180" y="72" font-size="9" fill="#713f12">1st Sermon: Sarnath (Wheel)</text>
  <text x="30" y="90" font-size="9" fill="#713f12">Death (Parinirvana): Kushinagar (Stupa)</text>

  <rect x="348" y="14" width="320" height="88" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="508" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Jain Tirthankaras (24 Total)</text>
  <text x="366" y="54" font-size="9" fill="#14532d">1st: Rishabhanatha / Adinatha (Bull)</text>
  <text x="366" y="72" font-size="9" fill="#14532d">23rd: Parshvanatha (Serpent)</text>
  <text x="366" y="90" font-size="9" fill="#14532d">24th: Vardhamana Mahavira (Lion)</text>
  <text x="548" y="54" font-size="8.5" font-weight="600" fill="#15803d">Triratna:</text>
  <text x="548" y="68" font-size="8" fill="#166534">Right Faith</text>
  <text x="548" y="80" font-size="8" fill="#166534">Right Knowledge</text>
  <text x="548" y="92" font-size="8" fill="#166534">Right Conduct</text>
</svg>
`, 'Mnemonic for Buddhist Council places: R-V-P-K (Rajagriha, Vaishali, Pataliputra, Kundalvana). Kings: A-K-A-K.')}

${trap('<strong>SSC Favorite Trap:</strong> The <strong>founder / 1st Tirthankara</strong> of Jainism is <strong>Rishabhanatha</strong> (Adinatha), NOT Mahavira. Mahavira was the 24th and last Tirthankara (symbol: Lion; born at Kundagrama; attained Kaivalya on Rijupalika river; died at Pavapuri).')}

<h3 data-sec="Mahajanapadas &amp; Mauryan Empire">5. Mahajanapadas &amp; Mauryan Empire</h3>
${C('Out of <strong>16 Mahajanapadas</strong> (listed in Buddhist text <em>Anguttara Nikaya</em>), <strong>Magadha</strong> rose to supremacy under Haryanka (Bimbisara, Ajatashatru), Shishunaga, and Nanda (Dhana Nanda) dynasties. Chandragupta Maurya overthrew Dhana Nanda in 322 BCE with Kautilya’s (Chanakya) help.')}

${MATRIX(
  ['Ruler', 'Key Facts, Titles &amp; Edicts', 'Administrative / Cultural Highlights'],
  [
    ['Chandragupta Maurya (322–298 BCE)', 'Defeated Seleucus Nicator (305 BCE); took Megasthenes (wrote <em>Indica</em>); adopted Jainism under Bhadrabahu, died at Shravanabelagola', 'Kautilya wrote <em>Arthashastra</em> (Saptanga theory of state). Centralized bureaucracy &amp; spy system.'],
    ['Bindusara (298–273 BCE)', 'Called <em>Amitrochates</em> (slayer of enemies) by Greeks; patronized Ajivika sect', 'Extended empire up to Karnataka; sent embassy to Antiochus I.'],
    ['Ashoka (273–232 BCE)', 'Fought <strong>Kalinga War (261 BCE)</strong> (Major Rock Edict XIII); embraced Buddhism (Upagupta). Title: <em>Devanampiya Piyadassi</em>', 'James Prinsep deciphered Brahmi edicts (1837). Maski/Gujarra/Nettur/Udegolam mention name "Ashoka". Built Sanchi Stupa.'],
  ]
)}

${T(
  ['Key Ashokan Edict / Term', 'Meaning / Significance'],
  [
    ['Major Rock Edict XIII', 'Kalinga War remorse &amp; Dhamma Vijaya (victory by morality)'],
    ['Major Rock Edict VII &amp; XII', 'Religious tolerance among all sects'],
    ['Rummindei Pillar Edict', 'Ashoka’s visit to Lumbini (Buddha’s birthplace); land tax reduced to 1/8'],
    ['Sarnath Lion Capital', 'Adopted as National Emblem of India; 4 lions, wheel, bull/horse/elephant/lion'],
    ['Samaharta / Sannidhata', 'Chief revenue collector / Chief treasurer'],
  ]
)}

<h3 data-sec="Post-Mauryan, Gupta &amp; Sangam">6. Post-Mauryan, Gupta &amp; Sangam Period</h3>
${C('After the Mauryas fell (185 BCE, Brihadratha killed by Pushyamitra Shunga), India saw native dynasties (Shungas, Kanvas, Satavahanas) and foreign invaders (Indo-Greeks, Shakas, Parthians, Kushanas). The <strong>Kushana king Kanishka</strong> started the <strong>Shaka Era (78 CE)</strong> and patronized the 4th Buddhist Council.')}

${MAP('Gandhara vs Mathura School of Art', `
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gandhara vs Mathura Art Comparison">
  <rect x="14" y="14" width="316" height="92" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="172" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">Gandhara School (NW India · Peshawar)</text>
  <text x="30" y="54" font-size="9" fill="#3730a3">Influence: Graeco-Roman (Hellenistic)</text>
  <text x="30" y="70" font-size="9" fill="#3730a3">Material: Grey/Blue-grey schist stone</text>
  <text x="30" y="86" font-size="9" fill="#3730a3">Features: Curly hair, halo, draped robes,</text>
  <text x="30" y="99" font-size="9" fill="#3730a3">realistic muscles, spiritual calm</text>

  <rect x="350" y="14" width="316" height="92" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="508" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Mathura School (UP · Indigenous)</text>
  <text x="366" y="54" font-size="9" fill="#7c2d12">Influence: Purely Indian (Buddhist, Jain, Hindu)</text>
  <text x="366" y="70" font-size="9" fill="#7c2d12">Material: Spotted red sandstone</text>
  <text x="366" y="86" font-size="9" fill="#7c2d12">Features: Smiling face, shaven head/usnisha,</text>
  <text x="366" y="99" font-size="9" fill="#7c2d12">delighted posture, Yakshini (Didarganj: Mauryan)</text>
</svg>
`, 'Direct SSC Assertion-Reason favourite: halo &amp; curly hair in Gandhara images symbolise Graeco-Roman influence.')}

${T(
  ['Dynasty / Period', 'Founder / Greatest King', 'Capital / Era', 'High-Yield Contributions &amp; Inscriptions'],
  [
    ['Satavahanas', 'Simuka / Gautamiputra Satakarni', 'Pratishthana', 'Issued lead coins; matronymic names; Nasik inscription'],
    ['Kushanas', 'Kujula Kadphises / Kanishka', 'Purushapura · 78 CE', 'Gold coins (purest); Silk Route; Charaka, Ashvaghosha, Nagarjuna'],
    ['Gupta (319–550 CE)', 'Sri Gupta / Samudragupta', 'Pataliputra · 319 CE', 'Samudragupta = <em>Napoleon of India</em>; Prayaga Prashasti by Harisena'],
    ['Gupta (Peak)', 'Chandragupta II (Vikramaditya)', 'Ujjain (2nd capital)', 'Navaratnas (Kalidasa, Aryabhata, Varahamihira); Fa-Hien visited; Iron Pillar (Mehrauli)'],
    ['Gupta (Decline)', 'Kumaragupta / Skandagupta', 'Nalanda Univ.', 'Kumaragupta founded Nalanda; Skandagupta defeated Hunas'],
    ['Cheras / Cholas / Pandyas', 'Senguttuvan / Karikala / Nedunjeliyan', 'Vanji / Uraiyur / Madurai', 'Sangam literature (Tolkappiyam, Silappadikaram, Manimekalai); Muvendar'],
  ]
)}

${T(
  ['Author / Text', 'Period / Court', 'Topic / Note'],
  [
    ['Kautilya — Arthashastra', 'Mauryan', 'Statecraft, economy, espionage (15 books)'],
    ['Megasthenes — Indica', 'Mauryan', 'Greek account of Pataliputra &amp; 7 classes'],
    ['Kalidasa — Abhijnanashakuntalam', 'Gupta (Chandragupta II)', 'Also wrote Meghaduta, Raghuvamsha, Kumarasambhava'],
    ['Aryabhata — Aryabhatiya', 'Gupta', 'Zero, decimal system, pi, heliocentric hints, Earth rotation'],
    ['Vishakhadatta — Mudrarakshasa', 'Gupta', 'Drama on Chandragupta Maurya’s rise via Chanakya'],
    ['Banabhatta — Harshacharita', 'Pushyabhuti (Harsha)', 'Biography of Harshavardhana (606–647 CE); Kadambari'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Jainism Tirthankara Trap (SSC CGL 2025)',
  'Who was the first Tirthankara of Jainism?',
  '<strong>Rishabhanatha (Adinatha)</strong> — symbol: Bull. Do not confuse with Vardhamana Mahavira, who was the 24th and last Tirthankara (symbol: Lion).'
)}
${ex(
  '2. Rigveda Structure (SSC CGL 2025)',
  'Each Mandala of the Rigveda is further subdivided into ______.',
  '<strong>Suktas</strong> (hymns). Total = 10 Mandalas, 1,028 Suktas (including 11 Valakhilya hymns), ~10,580 verses.'
)}
${ex(
  '3. Assertion–Reason: Gandhara Art (SSC CGL 2025)',
  'Assertion (A): Gandhara images frequently feature a halo and curly hair. Reason (R): These elements symbolise Graeco-Roman influence in North-West India.',
  '<strong>Both A and R are true, and R is the correct explanation of A.</strong> Gandhara art blended Buddhist themes with Hellenistic (Graeco-Roman) style using grey schist stone.'
)}
${ex(
  '4. Buddhist Councils Matching (SSC CGL 2025)',
  'Which Buddhist Council and location are correctly matched? (1st–Rajagriha, 2nd–Vaishali, 3rd–Pataliputra, 4th–Kundalvana)',
  'Remember <strong>R–V–P–K</strong> and kings <strong>A–K–A–K</strong> (Ajatashatru, Kalasoka, Ashoka, Kanishka). All four pairs above are exact matches.'
)}
${ex(
  '5. Harappan Culture Elimination (SSC CGL 2025)',
  'Which statement is NOT true about Harappan culture? (a) Grid town planning (b) Covered drains (c) Extensive iron weapons (d) Trade with Mesopotamia',
  '<strong>(c) Extensive iron weapons</strong> — IVC was a <strong>Bronze Age</strong> civilization; iron appeared only in the Later Vedic period (~1000 BCE).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('60-second pre-exam sweep', [
  'Prehistoric order: Palaeolithic &rarr; Mesolithic (microliths) &rarr; Neolithic (agriculture, Mehrgarh) &rarr; Chalcolithic.',
  'IVC: Harappa (Ravi, Sahni, 1921), Mohenjodaro (Indus, Banerjee, 1922, Great Bath), Lothal (dockyard), Kalibangan (ploughed field), Dholavira (3 parts, UNESCO).',
  'No iron in IVC; no temples found; script is pictographic &amp; undeciphered.',
  'Rigveda: 10 Mandalas &rarr; 1028 Suktas. Gayatri Mantra (Mandala 3), Purusha Sukta (Mandala 10). Mundaka Upanishad &rarr; Satyameva Jayate.',
  'Buddhist Councils: R-V-P-K | Kings: A-K-A-K. 1st Jain Tirthankara = Rishabhanatha; 24th = Mahavira.',
  'Mauryas: Ashoka Kalinga War (261 BCE, Edict XIII); Brahmi deciphered by James Prinsep (1837); Didarganj Yakshini (Mauryan polish).',
  'Shaka Era = 78 CE (Kanishka); Gupta Era = 319 CE (Chandragupta I). Prayaga Prashasti = Harisena (Samudragupta).',
  'Sangam Trio: Cheras (Bow), Cholas (Tiger), Pandyas (Fish); Tolkappiyam is the earliest Tamil grammar text.',
])}
{{CTA}}`
