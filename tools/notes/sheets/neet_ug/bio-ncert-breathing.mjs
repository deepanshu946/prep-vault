import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 11 Chapter 17 revision: respiratory organs, human tract, Boyle’s law breathing mechanism, all lung volumes & capacities, partial pressure gradients, O₂–Hb curve, CO₂ transport, neural regulation, and disorders.',
  refs: ['NCERT Class 11 Biology — Ch. 17: Breathing and Exchange of Gases', 'NEET UG PYQs (2017–2025)'],
  scope: 'Respiratory organs, human respiratory tract, mechanism of breathing, lung volumes & capacities (TV/IRV/ERV/RV/IC/EC/FRC/VC/TLC), gas exchange & diffusion membrane, O₂ & CO₂ transport, regulation of respiration, respiratory disorders',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '20 MCQs (2–3 Qs / year)'],
  ['Weightage', 'Gas exchange 8 · Regulation & disorders 7 · Tract & volumes 5'],
  ['High-Yield Focus', 'pO₂/pCO₂ table, O₂–Hb curve shifts, Lung capacity formulas, Emphysema vs Asthma'],
  ['Classic Traps', 'RV is NOT in EC/VC; O₂ has insignificant role in rhythm regulation; conducting part does NO gas exchange'],
])}

${MAP('Big-Picture Concept Map — Breathing & Exchange of Gases', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10">
  <defs>
    <marker id="br-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="112" height="50" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="64" y="40" text-anchor="middle" font-weight="bold" fill="#1e3a8a">1. Ventilation</text>
  <text x="64" y="55" text-anchor="middle" fill="#334155">Boyle’s law, ΔP</text>
  <text x="64" y="66" text-anchor="middle" fill="#334155">TV · IRV · ERV · RV</text>

  <line x1="120" y1="45" x2="144" y2="45" stroke="#475569" stroke-width="1.4" marker-end="url(#br-arr)"/>

  <rect x="148" y="20" width="120" height="50" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.3"/>
  <text x="208" y="40" text-anchor="middle" font-weight="bold" fill="#065f46">2. Gas Exchange</text>
  <text x="208" y="55" text-anchor="middle" fill="#334155">Alveoli (104/40)</text>
  <text x="208" y="66" text-anchor="middle" fill="#334155">3-layer membrane</text>

  <line x1="268" y1="45" x2="292" y2="45" stroke="#475569" stroke-width="1.4" marker-end="url(#br-arr)"/>

  <rect x="296" y="20" width="124" height="50" rx="6" fill="#fff7ed" stroke="#f97316" stroke-width="1.3"/>
  <text x="358" y="40" text-anchor="middle" font-weight="bold" fill="#9a3412">3. Gas Transport</text>
  <text x="358" y="55" text-anchor="middle" fill="#334155">O₂: 97% Hb (sigmoid)</text>
  <text x="358" y="66" text-anchor="middle" fill="#334155">CO₂: 70% HCO₃⁻</text>

  <line x1="420" y1="45" x2="444" y2="45" stroke="#475569" stroke-width="1.4" marker-end="url(#br-arr)"/>

  <rect x="448" y="20" width="108" height="50" rx="6" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.3"/>
  <text x="502" y="40" text-anchor="middle" font-weight="bold" fill="#5b21b6">4. Tissue Use</text>
  <text x="502" y="55" text-anchor="middle" fill="#334155">pO₂ 40, pCO₂ 45</text>
  <text x="502" y="66" text-anchor="middle" fill="#334155">Cellular respiration</text>

  <line x1="556" y1="45" x2="578" y2="45" stroke="#475569" stroke-width="1.4" marker-end="url(#br-arr)"/>

  <rect x="582" y="20" width="90" height="50" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.3"/>
  <text x="627" y="40" text-anchor="middle" font-weight="bold" fill="#991b1b">5. Disorders</text>
  <text x="627" y="55" text-anchor="middle" fill="#334155">Asthma</text>
  <text x="627" y="66" text-anchor="middle" fill="#334155">Emphysema</text>

  <rect x="190" y="96" width="300" height="44" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="340" y="114" text-anchor="middle" font-weight="bold" fill="#1e293b">Neural &amp; Chemical Regulation</text>
  <text x="340" y="129" text-anchor="middle" fill="#475569">Medulla (RRC + Chemosensitive area) · Pons (Pneumotaxic) · CO₂ / H⁺</text>

  <line x1="250" y1="96" x2="80" y2="73" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3 2" marker-end="url(#br-arr)"/>
  <line x1="390" y1="96" x2="358" y2="73" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3 2" marker-end="url(#br-arr)"/>
  <line x1="450" y1="96" x2="502" y2="73" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3 2" marker-end="url(#br-arr)"/>
</svg>`, 'End-to-end flow: pulmonary ventilation → alveolar diffusion → blood transport → tissue delivery, continuously regulated by medullary/pontine centres responding mainly to CO₂ and H⁺.')}

<h3 data-sec="Respiratory Organs">1. Respiratory Organs Across Animals</h3>
${C('Mechanisms of breathing vary mainly with <b>habitat</b> and <b>level of organisation</b>. Simple diffusion over the entire body surface suffices for lower invertebrates, whereas terrestrial vertebrates require vascularised internal sacs (lungs).')}
${T(
  ['Respiratory Structure', 'Animal Groups', 'Mechanism / Special Feature'],
  [
    ['<b>Entire body surface</b>', 'Sponges, Coelenterates, Flatworms', 'Simple diffusion of O₂ and CO₂'],
    ['<b>Moist cuticle</b> (Cutaneous)', 'Earthworms, Frogs (in water/hibernation)', 'Thin, moist, highly vascular skin'],
    ['<b>Tracheal tubes</b>', 'Insects (cockroach, locust)', 'Network of tubules transporting air directly to cells'],
    ['<b>Gills</b> (Branchial)', 'Most aquatic arthropods, Molluscs, Fishes, Tadpoles', 'Special vascularised structures for aquatic gas exchange'],
    ['<b>Lungs</b> (Pulmonary)', 'Reptiles, Birds, Mammals, Adult frogs (land)', 'Vascularised bags inside a closed thoracic chamber'],
  ]
)}

<h3 data-sec="Human Respiratory System">2. Human Respiratory System</h3>
${C('Air enters via a pair of <b>external nostrils</b> → nasal chamber → <b>nasopharynx</b> (portion of pharynx common to food and air) → <b>glottis</b> (guarded by elastic cartilaginous <b>epiglottis</b>) → <b>larynx</b> (cartilaginous <i>sound box</i>) → <b>trachea</b> → divides at the level of the <b>5th thoracic vertebra</b> into right &amp; left primary bronchi → secondary &amp; tertiary bronchi → bronchioles → very thin terminal bronchioles → vascularised, bag-like <b>alveoli</b>.')}

<div class="fig"><svg viewBox="0 0 680 215" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10">
  <!-- Trachea -->
  <rect x="200" y="18" width="32" height="58" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <line x1="202" y1="28" x2="230" y2="28" stroke="#1d4ed8" stroke-width="1.4"/>
  <line x1="202" y1="38" x2="230" y2="38" stroke="#1d4ed8" stroke-width="1.4"/>
  <line x1="202" y1="48" x2="230" y2="48" stroke="#1d4ed8" stroke-width="1.4"/>
  <line x1="202" y1="58" x2="230" y2="58" stroke="#1d4ed8" stroke-width="1.4"/>
  <line x1="202" y1="68" x2="230" y2="68" stroke="#1d4ed8" stroke-width="1.4"/>
  <!-- Larynx -->
  <rect x="194" y="4" width="44" height="16" rx="5" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/>
  <!-- Primary Bronchi -->
  <path d="M 210 76 L 165 112" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
  <path d="M 222 76 L 267 112" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
  <!-- Right & Left Lungs outline -->
  <ellipse cx="145" cy="130" rx="52" ry="62" fill="#fee2e2" fill-opacity="0.65" stroke="#dc2626" stroke-width="1.4"/>
  <ellipse cx="287" cy="130" rx="48" ry="62" fill="#fee2e2" fill-opacity="0.65" stroke="#dc2626" stroke-width="1.4"/>
  <!-- Pleura double membrane dashed -->
  <ellipse cx="145" cy="130" rx="57" ry="67" fill="none" stroke="#991b1b" stroke-width="1" stroke-dasharray="4 3"/>
  <ellipse cx="287" cy="130" rx="53" ry="67" fill="none" stroke="#991b1b" stroke-width="1" stroke-dasharray="4 3"/>
  <!-- Bronchioles & alveoli clusters -->
  <line x1="165" y1="112" x2="132" y2="142" stroke="#3b82f6" stroke-width="3"/>
  <line x1="165" y1="112" x2="155" y2="152" stroke="#3b82f6" stroke-width="2.5"/>
  <circle cx="128" cy="146" r="6" fill="#fca5a5" stroke="#b91c1c"/>
  <circle cx="137" cy="152" r="5" fill="#fca5a5" stroke="#b91c1c"/>
  <circle cx="155" cy="158" r="6" fill="#fca5a5" stroke="#b91c1c"/>
  <line x1="267" y1="112" x2="296" y2="142" stroke="#3b82f6" stroke-width="3"/>
  <line x1="267" y1="112" x2="276" y2="152" stroke="#3b82f6" stroke-width="2.5"/>
  <circle cx="300" cy="146" r="6" fill="#fca5a5" stroke="#b91c1c"/>
  <circle cx="291" cy="152" r="5" fill="#fca5a5" stroke="#b91c1c"/>
  <circle cx="276" cy="158" r="6" fill="#fca5a5" stroke="#b91c1c"/>
  <!-- Diaphragm -->
  <path d="M 85 198 Q 216 172 347 198" fill="none" stroke="#7c2d12" stroke-width="3.5"/>
  <text x="216" y="210" text-anchor="middle" font-weight="bold" fill="#7c2d12">Diaphragm (dome-shaped when relaxed)</text>

  <!-- Labels Left -->
  <text x="8" y="16" fill="#1e3a8a" font-weight="bold">Larynx (sound box)</text>
  <line x1="108" y1="13" x2="192" y2="13" stroke="#64748b" stroke-width="1"/>
  <text x="8" y="45" fill="#1e3a8a" font-weight="bold">Trachea (incomplete</text>
  <text x="8" y="57" fill="#1e3a8a">C-shaped hyaline rings)</text>
  <line x1="120" y1="46" x2="198" y2="46" stroke="#64748b" stroke-width="1"/>
  <text x="8" y="88" fill="#1e3a8a" font-weight="bold">T5 vertebra split</text>
  <line x1="94" y1="84" x2="195" y2="82" stroke="#64748b" stroke-width="1"/>
  <text x="8" y="135" fill="#991b1b" font-weight="bold">Double-layered Pleura</text>
  <text x="8" y="147" fill="#475569">+ Pleural fluid (↓ friction)</text>
  <line x1="88" y1="122" x2="88" y2="130" stroke="#64748b" stroke-width="1"/>

  <!-- Zone Box Right -->
  <rect x="378" y="14" width="290" height="82" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="390" y="32" font-weight="bold" fill="#1e3a8a">Conducting Part</text>
  <text x="390" y="47" fill="#334155">External nostrils → Terminal bronchioles</text>
  <text x="390" y="61" fill="#334155">• Transports air to alveoli &amp; clears foreign particles</text>
  <text x="390" y="75" fill="#334155">• Humidifies air &amp; brings to body temperature</text>
  <text x="390" y="88" fill="#dc2626" font-weight="bold">• NO gas exchange occurs here!</text>

  <rect x="378" y="108" width="290" height="72" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="390" y="126" font-weight="bold" fill="#065f46">Respiratory / Exchange Part</text>
  <text x="390" y="141" fill="#334155">Alveoli + their ducts</text>
  <text x="390" y="155" fill="#334155">• Actual site of diffusion of O₂ and CO₂</text>
  <text x="390" y="169" fill="#334155">  between blood and atmospheric air</text>
</svg><div class="fig-cap">Human respiratory tract showing the T5 tracheal bifurcation, incomplete cartilaginous rings, double-layered pleura, and conducting vs exchange zones.</div></div>

${NCERT('Trachea, primary, secondary and tertiary bronchi, and initial bronchioles are supported by <b>incomplete cartilaginous rings</b> (C-shaped, hyaline cartilage) to prevent collapse.')}
${trap('<b>NEET 2022 trap:</b> The conducting part does <b>NOT</b> provide a surface for diffusion of O₂ and CO₂. Its three functions are: (1) transport &amp; clearing foreign particles, (2) humidification, and (3) bringing air to body temperature.')}

<h3 data-sec="Mechanism of Breathing">3. Mechanism of Breathing (Boyle’s Law)</h3>
${C('The lungs sit in an anatomically <b>air-tight thoracic chamber</b> formed dorsally by the vertebral column, ventrally by the sternum, laterally by the ribs, and on the lower side by the dome-shaped <b>diaphragm</b>. Any change in thoracic volume directly changes pulmonary volume because we cannot directly alter lung volume.')}

${VS(
  'Inspiration (Active process)',
  ['<b>Diaphragm contracts</b> → flattens (↑ thoracic vol. in <i>antero-posterior</i> axis)', '<b>External intercostal muscles contract</b> → ribs &amp; sternum lift up (↑ vol. in <i>dorso-ventral</i> axis)', '↑ Thoracic volume ⇒ ↑ Pulmonary volume', 'By Boyle’s law ($P \\propto 1/V$): <b>Intra-pulmonary pressure drops below atmospheric pressure</b> (−ve pressure)', 'Air rushes <b>into</b> the lungs (duration ≈ 2 s)'],
  'Expiration (Passive at rest)',
  ['<b>Diaphragm relaxes</b> → returns to dome shape (↓ thoracic vol. in AP axis)', '<b>External intercostals relax</b> → ribs &amp; sternum return to normal position (↓ vol. in DV axis)', '↓ Thoracic volume ⇒ ↓ Pulmonary volume', '<b>Intra-pulmonary pressure rises slightly above atmospheric pressure</b> (+ve pressure)', 'Air is expelled <b>out</b> of the lungs (duration ≈ 3 s)']
)}

<div class="fig"><svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10">
  <defs>
    <marker id="br-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="br-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Inspiration Box -->
  <rect x="18" y="10" width="300" height="135" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="168" y="29" text-anchor="middle" font-weight="bold" fill="#1e3a8a" font-size="11">INSPIRATION (Active)</text>
  <!-- Air In arrow -->
  <line x1="115" y1="36" x2="115" y2="62" stroke="#2563eb" stroke-width="2.5" marker-end="url(#br-m2)"/>
  <text x="128" y="50" fill="#1d4ed8" font-weight="bold">Air IN</text>
  <!-- Expanded thoracic box -->
  <rect x="65" y="64" width="100" height="60" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <line x1="65" y1="124" x2="165" y2="124" stroke="#7c2d12" stroke-width="3"/>
  <text x="115" y="137" text-anchor="middle" fill="#7c2d12" font-size="9">Diaphragm flat</text>
  <line x1="167" y1="92" x2="188" y2="92" stroke="#2563eb" stroke-width="1.6" marker-end="url(#br-m2)"/>
  <text x="195" y="80" fill="#334155">↑ Volume (DV &amp; AP)</text>
  <text x="195" y="96" fill="#334155">↓ P_pulmonary</text>
  <text x="195" y="112" fill="#1d4ed8" font-weight="bold">P_pulm &lt; P_atm</text>

  <!-- Expiration Box -->
  <rect x="362" y="10" width="300" height="135" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.3"/>
  <text x="512" y="29" text-anchor="middle" font-weight="bold" fill="#991b1b" font-size="11">EXPIRATION (Passive at rest)</text>
  <!-- Air Out arrow -->
  <line x1="459" y1="62" x2="459" y2="36" stroke="#dc2626" stroke-width="2.5" marker-end="url(#br-m3)"/>
  <text x="472" y="50" fill="#b91c1c" font-weight="bold">Air OUT</text>
  <!-- Smaller thoracic box -->
  <rect x="421" y="64" width="76" height="54" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <path d="M 421 118 Q 459 98 497 118" fill="none" stroke="#7c2d12" stroke-width="3"/>
  <text x="459" y="137" text-anchor="middle" fill="#7c2d12" font-size="9">Diaphragm dome</text>
  <line x1="518" y1="92" x2="499" y2="92" stroke="#dc2626" stroke-width="1.6" marker-end="url(#br-m3)"/>
  <text x="530" y="80" fill="#334155">↓ Volume (DV &amp; AP)</text>
  <text x="530" y="96" fill="#334155">↑ P_pulmonary</text>
  <text x="530" y="112" fill="#b91c1c" font-weight="bold">P_pulm &gt; P_atm</text>
</svg><div class="fig-cap">Pressure–volume relationship during quiet breathing. Forceful expiration uses <b>internal intercostal</b> and <b>abdominal muscles</b>.</div></div>

${bento(
  span(6, F('Healthy Breathing Rate', '$12\\text{–}16\\text{ breaths / min}$', 'Normal adult at rest')),
  span(6, F('Minute Ventilation', '$\\text{TV} \\times \\text{rate} = 6000\\text{–}8000\\text{ mL / min}$', 'Volume inspired or expired per min'))
)}

<h3 data-sec="Respiratory Volumes & Capacities">4. Respiratory Volumes &amp; Capacities</h3>
${C('Measured clinically with a <b>spirometer</b>. Note that <b>Residual Volume (RV)</b> — and therefore any capacity containing RV (<b>FRC</b> and <b>TLC</b>) — <b>cannot</b> be measured by a simple spirometer.')}

<div class="fig"><svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="9.5">
  <!-- Y-axis & grid -->
  <line x1="62" y1="15" x2="62" y2="160" stroke="#334155" stroke-width="1.3"/>
  <line x1="62" y1="160" x2="470" y2="160" stroke="#334155" stroke-width="1.3"/>
  <text x="55" y="160" text-anchor="end" fill="#475569">0</text>
  <text x="55" y="130" text-anchor="end" fill="#475569">1200</text>
  <line x1="62" y1="126" x2="470" y2="126" stroke="#cbd5e1" stroke-dasharray="3 3"/>
  <text x="55" y="102" text-anchor="end" fill="#475569">2300</text>
  <line x1="62" y1="98" x2="470" y2="98" stroke="#cbd5e1" stroke-dasharray="3 3"/>
  <text x="55" y="88" text-anchor="end" fill="#475569">2800</text>
  <line x1="62" y1="84" x2="470" y2="84" stroke="#cbd5e1" stroke-dasharray="3 3"/>
  <text x="55" y="24" text-anchor="end" fill="#475569">5800</text>
  <line x1="62" y1="20" x2="470" y2="20" stroke="#cbd5e1" stroke-dasharray="3 3"/>
  <text x="18" y="90" transform="rotate(-90 18 90)" text-anchor="middle" font-weight="bold" fill="#334155">Volume (mL)</text>

  <!-- RV shaded band -->
  <rect x="63" y="126" width="407" height="34" fill="#fee2e2" fill-opacity="0.5"/>
  <text x="260" y="147" text-anchor="middle" font-weight="bold" fill="#991b1b">RV ≈ 1100–1200 mL (Always remains in lungs)</text>

  <!-- Spirogram waveform -->
  <path d="M 70 98 L 95 84 L 120 98 L 145 84 L 170 98 L 210 20 L 250 126 L 285 98 L 310 84 L 335 98 L 360 84 L 385 98"
        fill="none" stroke="#2563eb" stroke-width="2.4" stroke-linejoin="round"/>

  <!-- Annotations on graph -->
  <text x="108" y="79" text-anchor="middle" fill="#1e3a8a" font-weight="bold">TV</text>
  <text x="108" y="110" text-anchor="middle" fill="#475569">500 mL</text>
  <text x="210" y="15" text-anchor="middle" fill="#065f46" font-weight="bold">IRV (2500–3000)</text>
  <text x="250" y="118" text-anchor="middle" fill="#9a3412" font-weight="bold">ERV</text>
  <text x="250" y="138" text-anchor="middle" fill="#9a3412">(1000–1100)</text>

  <!-- Capacity brackets on right -->
  <line x1="485" y1="20" x2="485" y2="98" stroke="#059669" stroke-width="2"/>
  <text x="492" y="62" fill="#065f46" font-weight="bold">IC = TV + IRV</text>

  <line x1="485" y1="84" x2="485" y2="126" stroke="#d97706" stroke-width="2"/>
  <text x="492" y="109" fill="#9a3412" font-weight="bold">EC = TV + ERV</text>

  <line x1="485" y1="98" x2="485" y2="160" stroke="#7c3aed" stroke-width="2"/>
  <text x="492" y="148" fill="#5b21b6" font-weight="bold">FRC = ERV + RV</text>

  <line x1="595" y1="20" x2="595" y2="126" stroke="#2563eb" stroke-width="2.2"/>
  <text x="602" y="72" fill="#1e3a8a" font-weight="bold">VC</text>
  <text x="602" y="84" fill="#1e3a8a">(≈ 4000–</text>
  <text x="602" y="96" fill="#1e3a8a">4600 mL)</text>

  <line x1="650" y1="20" x2="650" y2="160" stroke="#dc2626" stroke-width="2.4"/>
  <text x="656" y="92" fill="#991b1b" font-weight="bold">TLC</text>
</svg><div class="fig-cap">Standard NCERT spirogram illustrating the 4 primary volumes (TV, IRV, ERV, RV) and 5 derived capacities (IC, EC, FRC, VC, TLC).</div></div>

${T(
  ['Term', 'Definition', 'Formula / Value (mL)'],
  [
    ['<b>TV</b> (Tidal Volume)', 'Air inspired or expired during normal respiration', '<b>500 mL</b>'],
    ['<b>IRV</b> (Inspiratory Reserve)', 'Additional air inspired by forcible inspiration', '<b>2500–3000 mL</b>'],
    ['<b>ERV</b> (Expiratory Reserve)', 'Additional air expired by forcible expiration', '<b>1000–1100 mL</b>'],
    ['<b>RV</b> (Residual Volume)', 'Air remaining in lungs even after forcible expiration', '<b>1100–1200 mL</b>'],
    ['<b>IC</b> (Inspiratory Capacity)', 'Total air inspired after a normal expiration', '<code>TV + IRV</code> ≈ 3000–3500 mL'],
    ['<b>EC</b> (Expiratory Capacity)', 'Total air expired after a normal inspiration', '<code>TV + ERV</code> ≈ 1500–1600 mL'],
    ['<b>FRC</b> (Functional Residual)', 'Air remaining in lungs after a normal expiration', '<code>ERV + RV</code> ≈ 2100–2300 mL'],
    ['<b>VC</b> (Vital Capacity)', 'Max air breathed out after forced inspiration (or vice versa)', '<code>ERV + TV + IRV</code> ≈ 4000–4600 mL'],
    ['<b>TLC</b> (Total Lung Capacity)', 'Total air accommodated in lungs after forced inspiration', '<code>VC + RV</code> (= <code>RV+ERV+TV+IRV</code>) ≈ 5100–5800 mL'],
  ]
)}

<h3 data-sec="Exchange of Gases">5. Exchange of Gases</h3>
${C('Alveoli are the primary sites of exchange. Diffusion is <b>simple diffusion</b> driven solely by pressure/concentration gradients. Three factors determine the rate: (1) <b>solubility of gases</b>, (2) <b>thickness of the diffusion membrane</b>, and (3) <b>partial pressure gradient</b>.')}

${T(
  ['Respiratory Gas', 'Atmospheric Air', 'Alveoli', 'Deoxygenated Blood', 'Oxygenated Blood', 'Tissues'],
  [
    ['<b>O₂ (pO₂ in mm Hg)</b>', '159', '<b>104</b>', '40', '<b>95</b>', '40'],
    ['<b>CO₂ (pCO₂ in mm Hg)</b>', '0.3', '<b>40</b>', '<b>45</b>', '40', '<b>45</b>'],
  ]
)}

${bento(
  span(6, F('CO₂ Solubility vs O₂', '$\\text{Solubility}(\\text{CO}_2) = 20\\text{–}25 \\times \\text{Solubility}(\\text{O}_2)$', 'CO₂ diffuses much faster per unit Δp')),
  span(6, F('Diffusion Membrane Thickness', '$< 1\\text{ mm}$', 'Ultra-thin for rapid gas exchange'))
)}
${NCERT('The <b>diffusion membrane</b> is made up of <b>3 major layers</b>: (1) thin squamous epithelium of alveoli, (2) endothelium of alveolar capillaries, and (3) basement substance in between them.')}

<h3 data-sec="Transport of Gases">6. Transport of Gases (O₂ &amp; CO₂)</h3>
${C('<b>Oxygen Transport:</b> <b>97%</b> is transported by RBCs as <b>oxyhaemoglobin</b> (each Hb molecule binds a maximum of <b>4 O₂ molecules</b> reversibly to its Fe²⁺ haem groups). Only <b>3%</b> travels dissolved in plasma.')}

<div class="fig"><svg viewBox="0 0 680 180" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="9.5">
  <!-- Axes -->
  <line x1="65" y1="15" x2="65" y2="148" stroke="#334155" stroke-width="1.3"/>
  <line x1="65" y1="148" x2="365" y2="148" stroke="#334155" stroke-width="1.3"/>
  <text x="58" y="148" text-anchor="end" fill="#475569">0</text>
  <text x="58" y="84" text-anchor="end" fill="#475569">50</text>
  <line x1="65" y1="81" x2="365" y2="81" stroke="#cbd5e1" stroke-dasharray="3 3"/>
  <text x="58" y="22" text-anchor="end" fill="#475569">100</text>
  <line x1="65" y1="18" x2="365" y2="18" stroke="#cbd5e1" stroke-dasharray="3 3"/>
  <text x="18" y="84" transform="rotate(-90 18 84)" text-anchor="middle" font-weight="bold" fill="#334155">% Saturation of Hb with O₂</text>
  <text x="215" y="170" text-anchor="middle" font-weight="bold" fill="#334155">Partial pressure of O₂ (pO₂ in mm Hg)</text>
  <text x="65" y="160" text-anchor="middle" fill="#475569">0</text>
  <text x="145" y="160" text-anchor="middle" fill="#475569">27 (P₅₀)</text>
  <text x="215" y="160" text-anchor="middle" fill="#475569">50</text>
  <text x="355" y="160" text-anchor="middle" fill="#475569">100</text>

  <!-- Normal Sigmoid Curve -->
  <path d="M 65 148 Q 105 142 145 81 Q 190 28 360 20" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <!-- Left Shift (Alveoli / higher affinity) -->
  <path d="M 65 148 Q 92 128 122 65 Q 160 22 360 19" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5 3"/>
  <!-- Right Shift (Tissues / Bohr effect) -->
  <path d="M 65 148 Q 125 144 180 86 Q 230 35 360 24" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
  <!-- P50 marker -->
  <line x1="145" y1="81" x2="145" y2="148" stroke="#64748b" stroke-dasharray="2 2"/>
  <circle cx="145" cy="81" r="3.5" fill="#2563eb"/>
  <text x="108" y="45" fill="#059669" font-weight="bold">← Left Shift</text>
  <text x="200" y="96" fill="#dc2626" font-weight="bold">Right Shift →</text>

  <!-- Comparison box -->
  <rect x="392" y="14" width="276" height="68" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="404" y="31" font-weight="bold" fill="#065f46">LEFT SHIFT — Favours Association (Alveoli)</text>
  <text x="404" y="46" fill="#334155">• High pO₂  • Low pCO₂</text>
  <text x="404" y="60" fill="#334155">• Low H⁺ (high pH)  • Low temperature</text>
  <text x="404" y="74" fill="#065f46">⇒ Formation of oxyhaemoglobin (HbO₂)</text>

  <rect x="392" y="92" width="276" height="72" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
  <text x="404" y="109" font-weight="bold" fill="#991b1b">RIGHT SHIFT — Favours Dissociation (Tissues)</text>
  <text x="404" y="124" fill="#334155">• Low pO₂  • High pCO₂</text>
  <text x="404" y="138" fill="#334155">• High H⁺ (low pH)  • High temp  • ↑ 2,3-BPG</text>
  <text x="404" y="152" fill="#991b1b">⇒ Release of O₂ (<b>Bohr effect</b>)</text>
</svg><div class="fig-cap">Sigmoid O₂–haemoglobin dissociation curve showing normal curve (blue), left shift at alveoli (green), and right shift at tissues (red, Bohr effect).</div></div>

${bento(
  span(6, F('O₂ Delivered per 100 mL Blood', '$\\approx 5\\text{ mL O}_2$ (normal) · $15\\text{ mL}$ (exercise)', 'Normal conditions in systemic capillaries')),
  span(6, F('CO₂ Delivered per 100 mL Blood', '$\\approx 4\\text{ mL CO}_2$ to alveoli', 'Released from deoxygenated blood in lungs'))
)}

${C('<b>Carbon Dioxide Transport (3 pathways):</b> (1) <b>~70% as bicarbonate ($\text{HCO}_3^-$)</b> in plasma, catalysed inside RBCs by <b>carbonic anhydrase</b> (highest concentration in RBCs; minute in plasma); (2) <b>~20–25% as carbamino-haemoglobin</b> ($\text{HbCO}_2$); (3) <b>~7% dissolved</b> in plasma.')}
${key('<b>Reversible Carbonic Anhydrase Reaction:</b> $\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{HCO}_3^- + \\text{H}^+$. At tissues, high pCO₂ drives the reaction <b>right</b>; at alveoli, low pCO₂ drives it <b>left</b> to release CO₂. <b>Chloride shift (Hamburger phenomenon):</b> Cl⁻ enters RBCs to balance HCO₃⁻ leaving into plasma.')}

<h3 data-sec="Regulation of Respiration">7. Neural &amp; Chemical Regulation</h3>
${C('Humans maintain and moderate respiratory rhythm according to tissue demand via the <b>neural system</b> — primarily in the <b>hindbrain</b> (medulla &amp; pons).')}

<div class="fig"><svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="9.5">
  <defs>
    <marker id="br-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="20" y="18" width="180" height="48" rx="6" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.3"/>
  <text x="110" y="37" text-anchor="middle" font-weight="bold" fill="#5b21b6">Pneumotaxic Centre (Pons)</text>
  <text x="110" y="53" text-anchor="middle" fill="#334155">↓ duration of inspiration</text>

  <rect x="250" y="18" width="190" height="48" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="345" y="37" text-anchor="middle" font-weight="bold" fill="#1e3a8a">Respiratory Rhythm Centre</text>
  <text x="345" y="53" text-anchor="middle" fill="#334155">Medulla — primary control</text>

  <rect x="490" y="18" width="170" height="48" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.3"/>
  <text x="575" y="37" text-anchor="middle" font-weight="bold" fill="#991b1b">Chemosensitive Area</text>
  <text x="575" y="53" text-anchor="middle" fill="#334155">Adjacent to RRC (CO₂, H⁺)</text>

  <rect x="220" y="88" width="250" height="38" rx="6" fill="#fff7ed" stroke="#f97316" stroke-width="1.2"/>
  <text x="345" y="105" text-anchor="middle" font-weight="bold" fill="#9a3412">Aortic Arch &amp; Carotid Artery Receptors</text>
  <text x="345" y="119" text-anchor="middle" fill="#334155">Detect ↑ CO₂ &amp; ↑ H⁺ → signal RRC</text>

  <line x1="200" y1="42" x2="246" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#br-m4)"/>
  <line x1="490" y1="42" x2="444" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#br-m4)"/>
  <line x1="345" y1="88" x2="345" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#br-m4)"/>
</svg><div class="fig-cap">Neural &amp; chemical regulation loop. A strong signal from the pneumotaxic centre shortens inspiration and thereby increases respiratory rate.</div></div>

${trap('<b>Most repeated NCERT trap:</b> The role of <b>oxygen (O₂)</b> in the regulation of respiratory rhythm is <b>quite insignificant</b>! Respiratory regulation is overwhelmingly driven by changes in <b>CO₂ and H⁺ concentration</b>.')}

<h3 data-sec="Disorders of Respiratory System">8. Disorders of the Respiratory System</h3>
${MATRIX(
  ['Disorder', 'Primary Cause', 'Pathology &amp; Symptoms'],
  [
    ['<b>Asthma</b>', 'Allergens / pollutants', 'Difficulty in breathing causing <b>wheezing</b> due to <b>inflammation of bronchi and bronchioles</b>'],
    ['<b>Emphysema</b>', 'Chronic <b>cigarette smoking</b>', 'Chronic disorder: <b>alveolar walls are damaged</b> → <b>respiratory surface is decreased</b>'],
    ['<b>Occupational Respiratory Disorders</b>', 'Grinding / stone-breaking dust (silica, asbestos)', 'Long exposure triggers <b>inflammation → fibrosis</b> (proliferation of fibrous tissue) and serious lung damage. Prevention: <b>protective masks</b>'],
    ['<b>Altitude Sickness</b>', 'Low atmospheric pressure at high altitude', 'Insufficient O₂ → nausea, fatigue, heart palpitations, breathing difficulty (acclimatises via ↑ RBCs &amp; ↓ Hb O₂-binding)'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. NEET UG 2024 Q155 — Match Lung Capacities',
  'Match List-I with List-II:<br>A. Expiratory capacity (EC) &nbsp; B. Functional residual capacity (FRC) &nbsp; C. Vital capacity (VC) &nbsp; D. Inspiratory capacity (IC)',
  '• <b>EC</b> = TV + ERV (II)<br>• <b>FRC</b> = ERV + RV (IV)<br>• <b>VC</b> = ERV + TV + IRV (I)<br>• <b>IC</b> = TV + IRV (III)'
)}
${ex(
  '2. NEET UG 2024 Q153 / 2021 Q155 — Oxyhaemoglobin Formation',
  'Which factors are favourable for the formation of oxyhaemoglobin in alveoli?',
  'In alveoli, association of O₂ with Hb (left shift) requires: <b>high pO₂, low pCO₂, lesser H⁺ concentration (high pH), and lower temperature</b>.'
)}
${ex(
  '3. NEET UG 2021 Q161 — Alveolar Partial Pressures',
  'What are the partial pressures (in mm Hg) of O₂ and CO₂ at the alveoli (site of diffusion)?',
  'From the NCERT partial pressure table: <b>pO₂ = 104 mm Hg</b> and <b>pCO₂ = 40 mm Hg</b>. (Atmospheric air is 159 / 0.3; deoxygenated blood &amp; tissues are 40 / 45.)'
)}
${ex(
  '4. NEET UG 2020 Q24 — Events During Inspiration',
  'Select the correct events during inspiration: (a) Contraction of diaphragm (b) Contraction of external inter-costal muscles (c) Pulmonary volume decreases (d) Intra-pulmonary pressure increases.',
  '<b>(a) and (b) only.</b> Contraction of the diaphragm and external intercostals <b>increases</b> pulmonary volume, which <b>decreases</b> intra-pulmonary pressure below atmospheric pressure (Boyle’s law).'
)}
${ex(
  '5. NEET UG 2019 Q141 — Expiratory Capacity Numerical',
  'Tidal Volume (TV) and Expiratory Reserve Volume (ERV) of an athlete are 500 mL and 1000 mL, respectively. What is his Expiratory Capacity (EC) if Residual Volume (RV) is 1200 mL?',
  '<b>Trap alert:</b> RV is a distractor! $\\text{EC} = \\text{TV} + \\text{ERV} = 500 + 1000 = \\mathbf{1500\\text{ mL}}$.'
)}
${ex(
  '6. NEET UG 2025 Q101 — Emphysema Matching',
  'Match Emphysema from List-I with its correct description in List-II.',
  '<b>Emphysema:</b> Chronic disorder caused mainly by cigarette smoking, characterised by <b>damaged alveolar walls and decreased respiratory surface</b>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Conducting part</b> (nostrils → terminal bronchioles) transports, clears, humidifies, and warms air — <b>no gas exchange</b>.',
  '<b>Boyle’s law:</b> Inspiration is <i>active</i> (diaphragm + external intercostals contract → ↑ volume → ↓ P); normal expiration is <i>passive</i>.',
  '<b>Volumes (mL):</b> TV 500 · IRV 2500–3000 · ERV 1000–1100 · RV 1100–1200. Spirometer cannot measure RV, FRC, or TLC.',
  '<b>Alveoli partial pressures:</b> pO₂ = <b>104 mm Hg</b>, pCO₂ = <b>40 mm Hg</b>. CO₂ solubility is 20–25× higher than O₂.',
  '<b>O₂–Hb curve:</b> Sigmoid; <b>left shift</b> in alveoli (↑pO₂, ↓pCO₂, ↓H⁺, ↓temp); <b>right shift</b> in tissues (Bohr effect).',
  '<b>CO₂ transport:</b> 70% HCO₃⁻ (via carbonic anhydrase), 20–25% carbamino-Hb, 7% dissolved in plasma.',
  '<b>Regulation:</b> Medulla RRC + Pons pneumotaxic centre. Driven by <b>CO₂ and H⁺</b>; O₂ role is insignificant.',
  '<b>Disorders:</b> Asthma = wheezing/bronchial inflammation; Emphysema = damaged alveolar walls (smoking); Occupational = fibrosis.',
])}
{{CTA}}`
