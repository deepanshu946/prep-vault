import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 11 Zoology revision of locomotion, muscle contraction, human skeletal system (206 bones), joints, and high-yield disorders for NEET UG.',
  refs: ['NCERT Class 11 Biology Ch. 17 (Locomotion and Movement)', 'NEET UG PYQs 2017–2025'],
  scope: 'Types of movement, skeletal muscle & sarcomere structure, sliding filament theory, red vs white fibres, axial & appendicular skeleton (206 bones), joints & subtypes, muscular & skeletal disorders',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '18 MCQs (2017–2025)'],
  ['Weightage', '2–3 questions / year'],
  ['Focus', 'Joints (7), Disorders (6), Muscle (5)'],
  ['Traps', 'Fascia vs Fascicle · A-band constant · Low estrogen'],
])}

${MAP('Big-Picture Concept Map — Locomotion & Movement', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="loc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="50" width="130" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="75" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">LOCOMOTION</text>
  <text x="75" y="86" text-anchor="middle" font-size="9.5" fill="#0369a1">Amoeboid · Ciliary</text>
  <text x="75" y="96" text-anchor="middle" font-size="9.5" fill="#0369a1">Muscular movement</text>

  <line x1="140" y1="62" x2="180" y2="30" stroke="#475569" stroke-width="1.4" marker-end="url(#loc-arr)"/>
  <line x1="140" y1="74" x2="180" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#loc-arr)"/>
  <line x1="140" y1="86" x2="180" y2="118" stroke="#475569" stroke-width="1.4" marker-end="url(#loc-arr)"/>

  <rect x="184" y="6" width="150" height="42" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="259" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Muscular System</text>
  <text x="259" y="39" text-anchor="middle" font-size="9" fill="#92400e">Sarcomere · Sliding Filament</text>

  <rect x="184" y="54" width="150" height="40" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="259" y="71" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Skeletal System (206)</text>
  <text x="259" y="85" text-anchor="middle" font-size="9" fill="#166534">Axial 80 + Appendicular 126</text>

  <rect x="184" y="100" width="150" height="42" rx="7" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.4"/>
  <text x="259" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Joints &amp; Disorders</text>
  <text x="259" y="133" text-anchor="middle" font-size="9" fill="#6b21a8">Fibrous · Cartilaginous · Synovial</text>

  <line x1="334" y1="27" x2="378" y2="27" stroke="#475569" stroke-width="1.4" marker-end="url(#loc-arr)"/>
  <line x1="334" y1="74" x2="378" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#loc-arr)"/>
  <line x1="334" y1="121" x2="378" y2="121" stroke="#475569" stroke-width="1.4" marker-end="url(#loc-arr)"/>

  <rect x="382" y="6" width="286" height="42" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.2"/>
  <text x="525" y="24" text-anchor="middle" font-size="10" font-weight="600" fill="#7c2d12">Actin + Myosin + Ca²⁺ + ATP → Cross-bridge</text>
  <text x="525" y="38" text-anchor="middle" font-size="9" fill="#9a3412">I-band &amp; H-zone shorten · A-band stays constant</text>

  <rect x="382" y="54" width="286" height="40" rx="7" fill="#f0fdf4" stroke="#15803d" stroke-width="1.2"/>
  <text x="525" y="71" text-anchor="middle" font-size="10" font-weight="600" fill="#14532d">Skull (29) · Vertebral (26) · Ribs (24) · Sternum (1)</text>
  <text x="525" y="85" text-anchor="middle" font-size="9" fill="#166534">Limbs (120) + Pectoral (4) + Pelvic (2)</text>

  <rect x="382" y="100" width="286" height="42" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="525" y="118" text-anchor="middle" font-size="10" font-weight="600" fill="#831843">Myasthenia gravis · Dystrophy · Tetany</text>
  <text x="525" y="132" text-anchor="middle" font-size="9" fill="#9d174d">Arthritis · Osteoporosis (↓ estrogen) · Gout</text>
</svg>`, 'High-yield map connecting movement types, contractile mechanics, bone counts, joint classes, and NEET-favorite disorders.')}

<h3 data-sec="Types of Movement & Muscle Tissue">1. Types of Movement &amp; Muscle Tissue</h3>
${C('Movement is a defining feature of living beings. <b>Locomotion</b> refers specifically to voluntary movements resulting in a change of place or location. All locomotions are movements, but not all movements are locomotions.')}
${MATRIX('Three Types of Movement in Humans', ['Type', 'Mechanism / Structure', 'Key Examples'], [
  ['<b>Amoeboid</b>', 'Streaming of protoplasm forming pseudopodia; involves cytoskeletal microfilaments', 'Macrophages &amp; leucocytes (WBCs) in blood'],
  ['<b>Ciliary</b>', 'Coordinated beating of cilia lining hollow tubular organs', 'Trachea (clearing dust), Fallopian tubes (ova passage)'],
  ['<b>Muscular</b>', 'Contractile property of muscles (40–50% of adult body weight)', 'Limbs, jaws, tongue, heartbeat, peristalsis'],
])}
${MATRIX('Comparison of Three Muscle Types (NEET UG 2021, 2024)', ['Feature', 'Skeletal (Striated)', 'Smooth (Visceral)', 'Cardiac'], [
  ['<b>Location</b>', 'Closely attached to skeletal bones', 'Inner walls of hollow organs (alimentary canal, blood vessels, uterus)', 'Heart wall (myocardium)'],
  ['<b>Appearance</b>', 'Striated (alternate dark &amp; light bands)', 'Non-striated, spindle-shaped (fusiform)', 'Striated, branched, cylindrical'],
  ['<b>Nucleus</b>', 'Multinucleated (syncytium), peripheral', 'Uninucleated, central', 'Uninucleated, central'],
  ['<b>Control</b>', 'Voluntary (somatic nervous system)', 'Involuntary (autonomic NS)', 'Involuntary (autorhythmic)'],
  ['<b>Special feature</b>', 'Muscle bundles (fascicles) held by fascia', 'No striations; slow sustained contractions', 'Intercalated discs (gap junctions)'],
])}
${NCERT('Muscle contributes about 40–50% of the body weight of a human adult. It exhibits four special properties: <b>excitability</b>, <b>contractility</b>, <b>extensibility</b>, and <b>elasticity</b>.')}
${trap('<b>Smooth muscle</b> is strictly <b>fusiform (tapering at both ends)</b> and shows <b>NO striations</b>. <b>Cardiac muscle</b> has intercalated discs and is branching, striated, and involuntary — do not confuse their features in diagram-based PYQs (NEET 2024 q161).')}

<h3 data-sec="Skeletal Muscle & Sarcomere Structure">2. Skeletal Muscle &amp; Sarcomere Structure</h3>
${C('Each skeletal muscle is made of many <b>muscle bundles (fascicles)</b> held together by a common collagenous connective tissue layer called <b>fascia</b>. Each fascicle contains numerous <b>muscle fibres</b> (syncytial cells lined by sarcolemma with sarcoplasm and sarcoplasmic reticulum storing Ca<sup>2+</sup>).')}
${DEF('Sarcomere', 'The functional unit of contraction in a striated muscle fibre, defined as the portion of a myofibril lying between <b>two successive Z-lines</b>.')}

<div class="fig" style="margin:10px 0;">
<svg viewBox="0 0 680 195" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="195" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Sarcomere Architecture — One Functional Unit (Z-line to Z-line)</text>

  <!-- Z lines -->
  <line x1="70" y1="45" x2="70" y2="145" stroke="#0f172a" stroke-width="4"/>
  <line x1="610" y1="45" x2="610" y2="145" stroke="#0f172a" stroke-width="4"/>
  <text x="70" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Z-line</text>
  <text x="610" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Z-line</text>

  <!-- M line -->
  <line x1="340" y1="48" x2="340" y2="142" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="5,3"/>
  <text x="340" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">M-line</text>

  <!-- Thin (Actin) filaments -->
  <line x1="70" y1="60" x2="270" y2="60" stroke="#0284c7" stroke-width="3.5"/>
  <line x1="70" y1="95" x2="270" y2="95" stroke="#0284c7" stroke-width="3.5"/>
  <line x1="70" y1="130" x2="270" y2="130" stroke="#0284c7" stroke-width="3.5"/>
  <line x1="410" y1="60" x2="610" y2="60" stroke="#0284c7" stroke-width="3.5"/>
  <line x1="410" y1="95" x2="610" y2="95" stroke="#0284c7" stroke-width="3.5"/>
  <line x1="410" y1="130" x2="610" y2="130" stroke="#0284c7" stroke-width="3.5"/>

  <!-- Thick (Myosin) filaments -->
  <line x1="175" y1="77" x2="505" y2="77" stroke="#dc2626" stroke-width="6.5" stroke-linecap="round"/>
  <line x1="175" y1="113" x2="505" y2="113" stroke="#dc2626" stroke-width="6.5" stroke-linecap="round"/>

  <!-- Band brackets at top -->
  <line x1="70" y1="36" x2="175" y2="36" stroke="#0284c7" stroke-width="1.5"/>
  <text x="122" y="33" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">½ I-band</text>

  <line x1="175" y1="36" x2="505" y2="36" stroke="#dc2626" stroke-width="1.5"/>
  <text x="340" y="33" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">A-band (Anisotropic / Dark)</text>

  <line x1="505" y1="36" x2="610" y2="36" stroke="#0284c7" stroke-width="1.5"/>
  <text x="557" y="33" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">½ I-band</text>

  <!-- H-zone bracket -->
  <line x1="270" y1="147" x2="410" y2="147" stroke="#d97706" stroke-width="1.8"/>
  <text x="340" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">H-zone (Myosin only — disappears on full contraction)</text>

  <!-- Legend -->
  <line x1="120" y1="186" x2="155" y2="186" stroke="#0284c7" stroke-width="3.5"/>
  <text x="162" y="189" font-size="9" fill="#334155">Thin filament (Actin)</text>
  <line x1="315" y1="186" x2="350" y2="186" stroke="#dc2626" stroke-width="6"/>
  <text x="357" y="189" font-size="9" fill="#334155">Thick filament (Myosin)</text>
  <text x="560" y="189" text-anchor="middle" font-size="9" fill="#6d28d9">M-line holds thick filaments</text>
</svg>
</div>

${bento(
  span(6, F('Thin Filament (Actin)', '$\\text{2 F-actin} + \\text{2 Tropomyosin} + \\text{Troponin}$', 'Troponin has 3 subunits; masks myosin-binding sites on actin at rest.')),
  span(6, F('Thick Filament (Myosin)', '$\\text{Meromyosin} = \\text{HMM (head + short arm)} + \\text{LMM (tail)}$', 'HMM head is an active ATPase enzyme with ATP- &amp; actin-binding sites.'))
)}
${trap('<b>NEET 2023 q199 Trap:</b> Muscle bundles are called <b>fascicles</b>; the collagenous connective tissue layer holding them together is called <b>fascia</b> (NOT fascicle!). Also, the <b>M-line</b> holds <b>thick (myosin)</b> filaments together in the middle of the A-band, whereas the <b>Z-line</b> anchors <b>thin (actin)</b> filaments.')}

<h3 data-sec="Sliding Filament Theory & Muscle Fibres">3. Sliding Filament Theory &amp; Red vs White Fibres</h3>
${C('Proposed by Huxley &amp; Niedergerke (1954), the <b>sliding filament theory</b> states that muscle contraction occurs by the <b>sliding of thin (actin) filaments over thick (myosin) filaments</b> — the filaments themselves do not change length.')}
${STEPS('Mechanism of Muscle Contraction (Sliding Filament)', [
  '<b>Neural signal</b> from CNS via motor neuron reaches the <b>neuromuscular junction (motor end plate)</b> and releases <b>acetylcholine (ACh)</b>.',
  '<b>Action potential</b> spreads along the sarcolemma and triggers release of <b>Ca<sup>2+</sup> ions</b> from the sarcoplasmic reticulum into the sarcoplasm.',
  '<b>Ca<sup>2+</sup> binds to troponin</b> subunit on actin filaments, causing a conformational change that <b>unmasks the active binding sites</b> for myosin.',
  '<b>Cross-bridge formation:</b> Using energy from <b>ATP hydrolysis</b> (ATP &rarr; ADP + P<sub>i</sub>), the myosin head binds to the exposed actin site.',
  '<b>Power stroke:</b> Actin filaments are pulled toward the centre of the A-band; <b>Z-lines attached to actins are pulled inward</b>, shortening the sarcomere.',
  '<b>Relaxation:</b> New ATP binds to myosin head to break the cross-bridge. Ca<sup>2+</sup> is actively pumped back into the SR, troponin re-masks actin, and Z-lines return.',
])}

<div class="fig" style="margin:10px 0;">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="loc-cb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="120" rx="8" fill="#fff7ed" stroke="#fed7aa"/>
  <text x="340" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Cross-Bridge Cycle (1 Turn = 1 ATP Hydrolysed)</text>

  <rect x="18" y="34" width="136" height="58" rx="7" fill="#fff" stroke="#ea580c" stroke-width="1.4"/>
  <text x="86" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">1. Activation</text>
  <text x="86" y="69" text-anchor="middle" font-size="8.8" fill="#334155">ATP → ADP + Pi</text>
  <text x="86" y="82" text-anchor="middle" font-size="8.5" fill="#64748b">Myosin head cocked</text>

  <line x1="154" y1="63" x2="180" y2="63" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#loc-cb)"/>

  <rect x="184" y="34" width="136" height="58" rx="7" fill="#fff" stroke="#ea580c" stroke-width="1.4"/>
  <text x="252" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">2. Cross-Bridge</text>
  <text x="252" y="69" text-anchor="middle" font-size="8.8" fill="#334155">Ca²⁺ binds Troponin</text>
  <text x="252" y="82" text-anchor="middle" font-size="8.5" fill="#64748b">Myosin binds Actin</text>

  <line x1="320" y1="63" x2="346" y2="63" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#loc-cb)"/>

  <rect x="350" y="34" width="136" height="58" rx="7" fill="#fff" stroke="#ea580c" stroke-width="1.4"/>
  <text x="418" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">3. Power Stroke</text>
  <text x="418" y="69" text-anchor="middle" font-size="8.8" fill="#334155">ADP + Pi released</text>
  <text x="418" y="82" text-anchor="middle" font-size="8.5" fill="#64748b">Actin pulled inward</text>

  <line x1="486" y1="63" x2="512" y2="63" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#loc-cb)"/>

  <rect x="516" y="34" width="146" height="58" rx="7" fill="#fff" stroke="#ea580c" stroke-width="1.4"/>
  <text x="589" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">4. Detachment</text>
  <text x="589" y="69" text-anchor="middle" font-size="8.8" fill="#334155">New ATP binds head</text>
  <text x="589" y="82" text-anchor="middle" font-size="8.5" fill="#64748b">Cross-bridge breaks</text>

  <text x="340" y="109" text-anchor="middle" font-size="9" font-weight="600" fill="#b91c1c">Result: I-band ↓  ·  H-zone ↓ (disappears)  ·  Z-lines closer  ·  A-band = CONSTANT</text>
</svg>
</div>

${VS('Red vs White Muscle Fibres',
  '<b>Red Fibres (Aerobic)</b><ul><li>High <b>myoglobin</b> content (reddish)</li><li>Abundant <b>mitochondria</b></li><li>Low sarcoplasmic reticulum</li><li>Use aerobic respiration; slow fatigue</li><li>Sustained posture / endurance muscles</li></ul>',
  '<b>White Fibres (Anaerobic)</b><ul><li>Low <b>myoglobin</b> content (pale/white)</li><li>Few <b>mitochondria</b></li><li>High sarcoplasmic reticulum</li><li>Depend on anaerobic glycolysis (lactic acid)</li><li>Rapid fatigue; quick powerful bursts</li></ul>'
)}

<h3 data-sec="Human Skeletal System (206 Bones)">4. Human Skeletal System (206 Bones)</h3>
${C('The adult human skeleton consists of <b>206 bones</b> and a few cartilages, grouped into two main divisions: the <b>Axial Skeleton (80 bones)</b> along the midline and the <b>Appendicular Skeleton (126 bones)</b> comprising limbs and girdles.')}

<div class="fig" style="margin:10px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="155" rx="8" fill="#f0fdf4" stroke="#bbf7d0"/>
  <rect x="240" y="10" width="200" height="32" rx="7" fill="#15803d"/>
  <text x="340" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">HUMAN SKELETON (206 Bones)</text>

  <line x1="290" y1="42" x2="170" y2="62" stroke="#15803d" stroke-width="1.6"/>
  <line x1="390" y1="42" x2="510" y2="62" stroke="#15803d" stroke-width="1.6"/>

  <rect x="30" y="62" width="280" height="30" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="170" y="81" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">AXIAL SKELETON (80)</text>

  <rect x="370" y="62" width="280" height="30" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="510" y="81" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">APPENDICULAR SKELETON (126)</text>

  <rect x="16" y="104" width="76" height="40" rx="5" fill="#fff" stroke="#16a34a"/>
  <text x="54" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Skull (29)</text>
  <text x="54" y="135" text-anchor="middle" font-size="8" fill="#475569">8C+14F+6O+1H</text>

  <rect x="98" y="104" width="76" height="40" rx="5" fill="#fff" stroke="#16a34a"/>
  <text x="136" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Vertebral (26)</text>
  <text x="136" y="135" text-anchor="middle" font-size="8" fill="#475569">C7 T12 L5 S1 C1</text>

  <rect x="180" y="104" width="70" height="40" rx="5" fill="#fff" stroke="#16a34a"/>
  <text x="215" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Ribs (24)</text>
  <text x="215" y="135" text-anchor="middle" font-size="8" fill="#475569">12 pairs</text>

  <rect x="256" y="104" width="66" height="40" rx="5" fill="#fff" stroke="#16a34a"/>
  <text x="289" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Sternum</text>
  <text x="289" y="135" text-anchor="middle" font-size="8" fill="#475569">1 flat bone</text>

  <rect x="356" y="104" width="96" height="40" rx="5" fill="#fff" stroke="#0284c7"/>
  <text x="404" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Forelimbs (60)</text>
  <text x="404" y="135" text-anchor="middle" font-size="8" fill="#475569">30 × 2 limbs</text>

  <rect x="458" y="104" width="96" height="40" rx="5" fill="#fff" stroke="#0284c7"/>
  <text x="506" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Hindlimbs (60)</text>
  <text x="506" y="135" text-anchor="middle" font-size="8" fill="#475569">30 × 2 limbs</text>

  <rect x="560" y="104" width="104" height="40" rx="5" fill="#fff" stroke="#0284c7"/>
  <text x="612" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Girdles (6)</text>
  <text x="612" y="135" text-anchor="middle" font-size="8" fill="#475569">Pect. 4 + Pelv. 2</text>
</svg>
</div>

${MATRIX('Axial Skeleton Breakdown (80 Bones)', ['Region', 'Count', 'Key NEET Details'], [
  ['<b>Cranial bones</b>', '8', 'Form hard protective brain box (cranium); immovable fibrous sutures'],
  ['<b>Facial bones</b>', '14', 'Form front part of skull; includes mandible (only movable skull bone)'],
  ['<b>Hyoid bone</b>', '1', 'U-shaped bone at the base of the buccal cavity'],
  ['<b>Ear ossicles</b>', '6 (3×2)', 'Malleus, Incus, Stapes in each middle ear'],
  ['<b>Vertebral column</b>', '26', 'Cervical (7), Thoracic (12), Lumbar (5), Sacral (1-fused), Coccygeal (1-fused)'],
  ['<b>Ribs</b>', '24 (12 pairs)', '<b>True ribs</b>: 1–7 (attach directly to sternum); <b>False ribs</b>: 8–10 (attach to 7th); <b>Floating ribs</b>: 11–12 (do not connect ventrally)'],
  ['<b>Sternum</b>', '1', 'Flat bone on ventral midline of thorax'],
])}

${bento(
  span(6, F('Forelimb (30 bones each)', '$1\\text{ Humerus} + 1\\text{ Radius} + 1\\text{ Ulna} + 8\\text{ Carpals} + 5\\text{ Metacarpals} + 14\\text{ Phalanges}$', 'Wrist = 8 carpals; phalangeal formula = 2, 3, 3, 3, 3.')),
  span(6, F('Hindlimb (30 bones each)', '$1\\text{ Femur} + 1\\text{ Patella} + 1\\text{ Tibia} + 1\\text{ Fibula} + 7\\text{ Tarsals} + 5\\text{ Metatarsals} + 14\\text{ Phalanges}$', 'Femur is the longest bone; Patella (cup-shaped) covers knee ventrally.'))
)}

<div class="fig" style="margin:10px 0;">
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Pectoral Girdle &amp; Scapula Articulation (NEET 2020 q84, 2021 q194)</text>

  <!-- Scapula triangle -->
  <polygon points="160,40 280,55 185,120" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <text x="200" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Scapula</text>
  <text x="200" y="93" text-anchor="middle" font-size="8.2" fill="#1e40af">2nd–7th ribs</text>

  <!-- Spine & Acromion -->
  <line x1="175" y1="60" x2="295" y2="42" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>
  <text x="295" y="34" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Acromion</text>

  <!-- Clavicle -->
  <line x1="295" y1="42" x2="435" y2="42" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>
  <text x="365" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Clavicle (Collar bone)</text>

  <!-- Glenoid cavity -->
  <path d="M 280,55 Q 298,72 280,88" fill="none" stroke="#b91c1c" stroke-width="3.5"/>
  <text x="365" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">Glenoid Cavity</text>
  <text x="365" y="87" text-anchor="middle" font-size="8.2" fill="#64748b">(articulates with head of Humerus)</text>

  <!-- Humerus head -->
  <circle cx="300" cy="72" r="10" fill="#fecaca" stroke="#b91c1c" stroke-width="1.5"/>
  <rect x="465" y="45" width="195" height="72" rx="7" fill="#fff" stroke="#94a3b8"/>
  <text x="562" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Pelvic Girdle (2 Coxal bones)</text>
  <text x="562" y="79" text-anchor="middle" font-size="8.6" fill="#334155">Each = Ilium + Ischium + Pubis</text>
  <text x="562" y="93" text-anchor="middle" font-size="8.6" fill="#b91c1c">Acetabulum → head of Femur</text>
  <text x="562" y="107" text-anchor="middle" font-size="8.2" fill="#475569">Pubic symphysis: fibrous cartilage</text>
</svg>
</div>

${key('Human skull is <b>dicondylic</b> (two occipital condyles articulate with the superior region of the vertebral column). Cervical vertebrae are <b>7</b> in almost all mammals including humans.')}

<h3 data-sec="Joints & Subtypes">5. Joints &amp; Subtypes (Highest-Yield Subtopic: 7 PYQs)</h3>
${C('Joints are points of contact between bones, or between bones and cartilages. Force generated by muscles is used to carry out movement through joints, where the joint acts as a <b>fulcrum</b>.')}

<div class="fig" style="margin:10px 0;">
<svg viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="135" rx="8" fill="#fdf2f8" stroke="#fbcfe8"/>
  <text x="340" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Typical Synovial Joint — Fluid-Filled Cavity Allows Considerable Movement</text>

  <!-- Fibrous capsule -->
  <rect x="230" y="34" width="220" height="74" rx="18" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
  <!-- Synovial fluid cavity -->
  <ellipse cx="340" cy="71" rx="76" ry="18" fill="#bae6fd" stroke="#0284c7" stroke-width="1.3"/>
  <text x="340" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">Synovial Fluid</text>

  <!-- Upper & Lower bone -->
  <rect x="295" y="26" width="90" height="24" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <text x="340" y="42" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">Bone 1</text>
  <rect x="295" y="92" width="90" height="24" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <text x="340" y="108" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0f172a">Bone 2</text>

  <!-- Callouts -->
  <text x="115" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9d174d">Fibrous Joint Capsule</text>
  <line x1="175" y1="52" x2="232" y2="52" stroke="#9d174d" stroke-width="1.2"/>
  <text x="115" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Synovial Cavity</text>
  <line x1="170" y1="84" x2="265" y2="75" stroke="#0369a1" stroke-width="1.2"/>

  <text x="565" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Articular Cartilage</text>
  <line x1="505" y1="52" x2="386" y2="50" stroke="#334155" stroke-width="1.2"/>
  <text x="565" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Hyaline (smooth gliding)</text>
</svg>
</div>

${MATRIX('Classification of Joints (NEET 2021, 2022, 2023, 2024)', ['Type / Subtype', 'Movement Allowed', 'Classic NCERT Examples'], [
  ['<b>1. Fibrous joints</b>', '<b>No movement</b> (immovable)', 'Flat skull bones fused end-to-end via dense fibrous tissue (<b>sutures</b>)'],
  ['<b>2. Cartilaginous joints</b>', '<b>Limited movement</b>', 'Adjacent vertebrae in vertebral column (white fibrocartilage disc), pubic symphysis'],
  ['<b>3a. Synovial: Ball &amp; socket</b>', 'Considerable / rotational', 'Between humerus &amp; pectoral girdle (shoulder); femur &amp; pelvic girdle (hip)'],
  ['<b>3b. Synovial: Hinge joint</b>', 'Single plane (bending)', 'Knee joint, elbow joint'],
  ['<b>3c. Synovial: Pivot joint</b>', 'Rotational', 'Between atlas (C1) and axis (C2)'],
  ['<b>3d. Synovial: Gliding joint</b>', 'Sliding / gliding', 'Between the carpals (wrist)'],
  ['<b>3e. Synovial: Saddle joint</b>', 'Biaxial', 'Between carpal and metacarpal of thumb'],
])}

<h3 data-sec="Disorders of Muscular & Skeletal System">6. Disorders of Muscular &amp; Skeletal System (6 PYQs)</h3>
${MATRIX('Six NCERT Disorders — Complete High-Yield Table', ['Disorder', 'Category / Cause', 'Key Symptoms / Defining Phrase'], [
  ['<b>Myasthenia gravis</b>', '<b>Autoimmune</b> disorder affecting neuromuscular junction (NMJ)', 'Fatigue, weakening, and paralysis of skeletal muscle'],
  ['<b>Muscular dystrophy</b>', '<b>Genetic (inherited)</b> disorder', 'Progressive degeneration of skeletal muscle'],
  ['<b>Tetany</b>', '<b>Low Ca<sup>2+</sup></b> ions in body fluid', 'Rapid spasms (wild contractions) in muscle'],
  ['<b>Arthritis</b>', '<b>Inflammation</b> of joints', 'Joint pain, swelling, stiffness (e.g., rheumatoid / osteo)'],
  ['<b>Osteoporosis</b>', 'Age-related; common cause = <b>DECREASED estrogen</b>', 'Decreased bone mass &amp; increased chance of fractures'],
  ['<b>Gout</b>', 'Accumulation of <b>uric acid crystals</b>', 'Inflammation and severe pain in joints'],
])}
${trap('<b>NEET 2022 q157 Trap:</b> In Assertion-Reason questions, watch the direction of estrogen! Osteoporosis is caused by <b>DECREASED</b> (not increased) levels of estrogen, especially post-menopause.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET UG 2024 (q166) — Joint Matching',
  'Match: A. Fibrous joints, B. Cartilaginous joints, C. Hinge joints, D. Ball &amp; socket joints with: I. Adjacent vertebrae, II. Humerus &amp; pectoral girdle, III. Skull, IV. Knee.',
  '<b>Answer: A–III, B–I, C–IV, D–II.</b> Skull sutures are fibrous (immovable); adjacent vertebrae have cartilaginous discs (limited movement); knee is a hinge joint; humerus–pectoral girdle is ball &amp; socket.')}
${ex('2. NEET UG 2023 (q199) — Skeletal Muscle Statements',
  'Identify the correct statements: (A) Muscle bundles are held together by collagenous layer called fascicle. (B) SR stores Ca<sup>2+</sup>. (C) Striations are due to actin &amp; myosin distribution. (D) M-line holds thin filaments.',
  '<b>Answer: (B) and (C) only.</b> (A) is wrong because the layer is <b>fascia</b> (bundles are fascicles). (D) is wrong because the M-line holds <b>thick (myosin)</b> filaments.')}
${ex('3. NEET UG 2022 (q157) — Osteoporosis Assertion–Reason',
  'Assertion (A): Osteoporosis is characterised by decreased bone mass and increased chance of fractures. Reason (R): Common cause of osteoporosis is increased levels of estrogen.',
  '<b>Answer: (A) is correct, (R) is NOT correct.</b> The common cause is <b>decreased</b> levels of estrogen.')}
${ex('4. NEET UG 2021 (q199) — Events During Contraction',
  'During muscular contraction, which occur? (a) H-zone disappears (b) A-band widens (c) I-band reduces (d) Myosin hydrolyses ATP (e) Z-lines pulled inward.',
  '<b>Answer: (a), (c), (d), (e).</b> Statement (b) is FALSE — the <b>A-band never widens or shortens</b>; it remains constant throughout contraction.')}
${ex('5. NEET UG 2021 (q152) — Autoimmune NMJ Disorder',
  'Chronic autoimmune disorder affecting neuromuscular junction leading to fatigue, weakening, and paralysis of skeletal muscle is:',
  '<b>Answer: Myasthenia gravis.</b> Contrast with <i>muscular dystrophy</i> (genetic/inherited degeneration, NEET 2019 q103) and <i>tetany</i> (low Ca<sup>2+</sup> spasms).')}
${ex('6. NEET UG 2020 (q84) — Rib &amp; Pectoral Girdle Matching',
  'Match: (a) Floating ribs, (b) Acromion, (c) Scapula, (d) Glenoid cavity with: (i) 2nd–7th ribs, (ii) Head of humerus, (iii) Clavicle, (iv) Do not connect with sternum.',
  '<b>Answer: (a)–(iv), (b)–(iii), (c)–(i), (d)–(ii).</b> Floating ribs (11th–12th pairs) do not connect ventrally; acromion articulates with clavicle; scapula lies between 2nd–7th ribs; glenoid cavity receives humerus head.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Fascicle</b> = muscle bundle; <b>Fascia</b> = collagenous connective tissue layer holding fascicles together.',
  'During contraction: <b>I-band &amp; H-zone shorten</b>, Z-lines move closer, <b>A-band remains constant</b>.',
  '<b>M-line</b> holds thick (myosin) filaments; <b>Z-line</b> anchors thin (actin) filaments.',
  '<b>Bone count = 206:</b> Axial 80 (Skull 29, Vertebral 26, Ribs 24, Sternum 1) + Appendicular 126 (Limbs 120 + Girdles 6).',
  '<b>Joints:</b> Skull sutures = fibrous; adjacent vertebrae = cartilaginous; atlas–axis = pivot; thumb = saddle; knee = hinge; shoulder/hip = ball &amp; socket.',
  '<b>Disorders:</b> Myasthenia gravis (autoimmune NMJ), Muscular dystrophy (genetic), Tetany (↓ Ca<sup>2+</sup>), Osteoporosis (↓ estrogen), Gout (uric acid crystals).',
])}
{{CTA}}`
