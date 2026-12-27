import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete Class 11 NCERT Zoology revision for Body Fluids and Circulation: blood plasma & formed elements, ABO/Rh grouping, coagulation, lymph, heart anatomy, conducting system, cardiac cycle, ECG, double circulation, regulation, and cardiovascular disorders.',
  refs: ['NCERT Class 11 Biology, Ch. 15 — Body Fluids and Circulation', 'NEET UG PYQs 2017–2025 (23 tagged MCQs)'],
  scope: 'Plasma, RBC/WBC/platelets, ABO & Rh blood groups, erythroblastosis foetalis, coagulation cascade, lymph & lacteals, heart anatomy & valves, conducting system, cardiac cycle (0.8 s, SV/CO), ECG waves (P/QRS/T), double circulation, neural & hormonal regulation, hypertension, CAD, angina, heart failure.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '23 MCQs (~2–3 per year)'],
  ['Subtopic split', 'Blood & Lymph (12) · Heart & Cycle (11)'],
  ['Top tested', 'ECG waves, WBC %, Conduction order, Clotting'],
  ['Classic traps', 'Serum vs plasma, Fibrin vs thrombin, Basophils %'],
])}

${MAP('Big-Picture Concept Map: Body Fluids & Circulation', `
<svg viewBox="0 0 680 150" width="100%" role="img" aria-label="Concept map of Body Fluids and Circulation">
  <defs>
    <marker id="bf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="8" width="190" height="32" rx="6" fill="#0f766e"/>
  <text x="340" y="29" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">Body Fluids &amp; Circulation</text>

  <line x1="270" y1="40" x2="105" y2="66" stroke="#475569" stroke-width="1.3" marker-end="url(#bf-arr)"/>
  <line x1="340" y1="40" x2="340" y2="66" stroke="#475569" stroke-width="1.3" marker-end="url(#bf-arr)"/>
  <line x1="410" y1="40" x2="575" y2="66" stroke="#475569" stroke-width="1.3" marker-end="url(#bf-arr)"/>

  <rect x="18" y="68" width="174" height="30" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="105" y="87" text-anchor="middle" fill="#0c4a6e" font-size="10.5" font-weight="700">Blood (55% Plasma · 45% Cells)</text>

  <rect x="253" y="68" width="174" height="30" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="340" y="87" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="700">Heart &amp; Cardiac Cycle (0.8 s)</text>

  <rect x="488" y="68" width="174" height="30" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="575" y="87" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="700">Lymph &amp; Double Circulation</text>

  <line x1="105" y1="98" x2="105" y2="114" stroke="#475569" stroke-width="1.1"/>
  <rect x="18" y="114" width="174" height="28" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="105" y="132" text-anchor="middle" fill="#334155" font-size="9.5">ABO/Rh · Coagulation · Fibrin</text>

  <line x1="340" y1="98" x2="340" y2="114" stroke="#475569" stroke-width="1.1"/>
  <rect x="253" y="114" width="174" height="28" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="132" text-anchor="middle" fill="#334155" font-size="9.5">SA→AV→His→Purkinje · ECG</text>

  <line x1="575" y1="98" x2="575" y2="114" stroke="#475569" stroke-width="1.1"/>
  <rect x="488" y="114" width="174" height="28" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="575" y="132" text-anchor="middle" fill="#334155" font-size="9.5">Lacteals · ANF · CAD/Angina</text>
</svg>`, 'High-yield NCERT framework linking blood composition, cardiac electrophysiology, and systemic/pulmonary circulation.')}

<h3 data-sec="Blood: Plasma & Formed Elements">1. Blood: Plasma &amp; Formed Elements</h3>
${C('Blood is a special connective tissue consisting of a fluid matrix (<b>plasma, 55%</b>) and <b>formed elements (45%)</b>: erythrocytes (RBCs), leucocytes (WBCs), and thrombocytes (platelets). Plasma is straw-coloured, viscous, and contains <b>90–92% water</b> and <b>6–8% proteins</b>.')}

${bento(
  span(6, F('Major Plasma Proteins', '$\\text{Fibrinogen} + \\text{Globulins} + \\text{Albumins}$', 'Clotting · Defence · Osmotic balance')),
  span(6, F('Serum Definition', '$\\text{Serum} = \\text{Plasma} - \\text{Clotting factors}$', 'No fibrinogen; cannot clot'))
)}

${T(['Component', 'Normal Count / %', 'Lifespan / Nucleus', 'Primary Function'], [
  ['<b>Plasma</b>', '55% of blood volume', '90–92% H₂O, 6–8% protein', 'Transport of nutrients, gases, hormones, ions (Na⁺, Ca²⁺, Mg²⁺, HCO₃⁻, Cl⁻)'],
  ['<b>Erythrocytes (RBCs)</b>', '5–5.5 million / mm³', '120 days · Enucleated (mammals)', 'Biconcave; contain haemoglobin (12–16 g/100 mL); transport O₂ & CO₂'],
  ['<b>Leucocytes (WBCs)</b>', '6000–8000 / mm³', 'Short-lived · Nucleated', 'Colourless (no Hb); immune defence (granulocytes + agranulocytes)'],
  ['<b>Platelets (Thrombocytes)</b>', '1.5–3.5 lakh / mm³', 'Derived from megakaryocytes', 'Release coagulation factors for blood clotting'],
])}

${NCERT('Spleen is the graveyard of RBCs (destroys worn-out erythrocytes). Megakaryocytes in bone marrow fragment to produce platelets.')}

<h3 data-sec="WBC Types & Percentages">2. Leucocytes (WBCs): Classification &amp; Abundance</h3>
${C('WBCs are grouped into <b>granulocytes</b> (neutrophils, eosinophils, basophils) and <b>agranulocytes</b> (lymphocytes, monocytes). Remember the abundance order: <b>Never Let Monkeys Eat Bananas</b> (Neutrophils &gt; Lymphocytes &gt; Monocytes &gt; Eosinophils &gt; Basophils).')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 175" width="100%" role="img" aria-label="WBC percentage bar chart">
  <rect x="0" y="0" width="680" height="175" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="20" y="24" fill="#0f172a" font-size="12" font-weight="700">Human WBC Composition (% of Total Leucocytes)</text>

  <!-- Neutrophils -->
  <text x="20" y="54" fill="#334155" font-size="11" font-weight="600">Neutrophils (Gran.)</text>
  <rect x="175" y="42" width="380" height="16" rx="3" fill="#0284c7"/>
  <text x="565" y="54" fill="#0c4a6e" font-size="10.5" font-weight="700">60–65% · Phagocytic</text>

  <!-- Lymphocytes -->
  <text x="20" y="82" fill="#334155" font-size="11" font-weight="600">Lymphocytes (Agran.)</text>
  <rect x="175" y="70" width="140" height="16" rx="3" fill="#0d9488"/>
  <text x="325" y="82" fill="#115e59" font-size="10.5" font-weight="700">20–25% · B &amp; T Immune response</text>

  <!-- Monocytes -->
  <text x="20" y="110" fill="#334155" font-size="11" font-weight="600">Monocytes (Agran.)</text>
  <rect x="175" y="98" width="44" height="16" rx="3" fill="#7c3aed"/>
  <text x="229" y="110" fill="#4c1d95" font-size="10.5" font-weight="700">6–8% · Kidney-shaped nucleus, Phagocytic</text>

  <!-- Eosinophils -->
  <text x="20" y="138" fill="#334155" font-size="11" font-weight="600">Eosinophils (Gran.)</text>
  <rect x="175" y="126" width="18" height="16" rx="3" fill="#d97706"/>
  <text x="203" y="138" fill="#78350f" font-size="10.5" font-weight="700">2–3% · Resist infections, Allergy</text>

  <!-- Basophils -->
  <text x="20" y="164" fill="#334155" font-size="11" font-weight="600">Basophils (Gran.)</text>
  <rect x="175" y="152" width="6" height="16" rx="2" fill="#dc2626"/>
  <text x="191" y="164" fill="#991b1b" font-size="10.5" font-weight="700">0.5–1% · Histamine, Serotonin, Heparin</text>
</svg>
</div>

${trap('<b>NEET 2023 Q200 Trap:</b> Basophils are the <b>LEAST</b> abundant WBC (0.5–1%), are <b>granulocytes</b> (NOT agranulocytes), and have an S-shaped/lobed nucleus — <b>monocytes</b> have the kidney-shaped nucleus!')}

<h3 data-sec="ABO & Rh Blood Groups">3. Blood Groups: ABO &amp; Rh Compatibility</h3>
${C('ABO grouping is based on the presence or absence of two surface antigens (<b>A</b> and <b>B</b>) on RBCs and corresponding natural antibodies (<b>anti-A</b>, <b>anti-B</b>) in plasma. Transfusion must match donor antigen with recipient antibody to prevent clumping (agglutination).')}

${MATRIX(['Blood Group', 'Antigens on RBCs', 'Antibodies in Plasma', 'Can Donate To', 'Can Receive From'], [
  ['<b>A</b>', 'A', 'anti-B', 'A, AB', 'A, O'],
  ['<b>B</b>', 'B', 'anti-A', 'B, AB', 'B, O'],
  ['<b>AB</b> (Universal Recipient)', 'A, B', '<b>Nil</b>', 'AB only', 'O, A, B, AB'],
  ['<b>O</b> (Universal Donor)', '<b>Nil</b>', 'anti-A, anti-B', 'O, A, B, AB', 'O only'],
])}

${DEF('Erythroblastosis foetalis (Rh incompatibility)', 'Occurs when an <b>Rh⁻ mother</b> carries an <b>Rh⁺ foetus</b>. First pregnancy is usually safe (placenta separates maternal and foetal blood). During delivery, exposure to foetal Rh⁺ RBCs sensitizes the mother to produce <b>anti-Rh antibodies</b>. In subsequent Rh⁺ pregnancies, maternal anti-Rh antibodies cross the placenta and destroy foetal RBCs → severe anaemia and jaundice.')}

${key('Prevented by injecting <b>anti-Rh antibodies (RhoGAM)</b> to the Rh⁻ mother immediately after the delivery of the first Rh⁺ child.')}

<h3 data-sec="Coagulation of Blood & Lymph">4. Coagulation Cascade &amp; Lymph (Tissue Fluid)</h3>
${C('Upon injury, platelets and damaged tissues release factors that initiate a cascade of enzyme-linked reactions requiring <b>Ca²⁺ ions</b>. The final clot (coagulum) is a meshwork of insoluble <b>fibrin</b> threads trapping dead/damaged formed elements.')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 120" width="100%" role="img" aria-label="Blood coagulation cascade">
  <defs>
    <marker id="bf-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="12" y="34" width="128" height="44" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="76" y="53" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">Tissue / Platelet</text>
  <text x="76" y="68" text-anchor="middle" fill="#991b1b" font-size="10">Injury → Factors</text>

  <line x1="140" y1="56" x2="178" y2="56" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#bf-arr2)"/>

  <rect x="180" y="34" width="136" height="44" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.2"/>
  <text x="248" y="53" text-anchor="middle" fill="#9a3412" font-size="10.5" font-weight="700">Thrombokinase</text>
  <text x="248" y="68" text-anchor="middle" fill="#9a3412" font-size="9.5">(Enzyme complex)</text>

  <line x1="316" y1="56" x2="354" y2="56" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#bf-arr2)"/>
  <text x="335" y="45" text-anchor="middle" fill="#b91c1c" font-size="9" font-weight="700">Ca²⁺</text>

  <rect x="356" y="14" width="132" height="32" rx="5" fill="#fef9c3" stroke="#ca8a04"/>
  <text x="422" y="34" text-anchor="middle" fill="#713f12" font-size="10" font-weight="700">Prothrombin → Thrombin</text>

  <line x1="422" y1="46" x2="422" y2="70" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#bf-arr2)"/>

  <rect x="356" y="72" width="132" height="34" rx="5" fill="#fee2e2" stroke="#b91c1c"/>
  <text x="422" y="93" text-anchor="middle" fill="#7f1d1d" font-size="10" font-weight="700">Fibrinogen → Fibrin</text>

  <line x1="488" y1="89" x2="528" y2="89" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#bf-arr2)"/>

  <rect x="530" y="68" width="136" height="42" rx="6" fill="#991b1b"/>
  <text x="598" y="86" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Coagulum (Clot)</text>
  <text x="598" y="101" text-anchor="middle" fill="#fecaca" font-size="9.5">Fibrin mesh + dead cells</text>
</svg>
</div>

${VS('Lymph vs Blood', [
  'Colourless fluid; lacks RBCs and large proteins',
  'Same mineral distribution as plasma; rich in specialised lymphocytes',
  'Drains back into major veins via lymphatic system',
  'Absorbs fats via <b>lacteals</b> in intestinal villi (chylomicrons)',
], [
  'Red fluid; contains RBCs, WBCs, platelets & large plasma proteins',
  'Higher protein content (6–8%)',
  'Circulates in closed arteries, capillaries & veins',
  'Fatty acids & glycerols cannot enter blood capillaries directly',
])}

${trap('<b>NEET 2022 Q170 Trap:</b> Coagulum is a network of threads called <b>fibrins</b>, NOT thrombins. <b>Thrombin</b> is the active enzyme that converts inactive fibrinogen into fibrin (NEET 2021 Q181).')}

<h3 data-sec="Heart Anatomy & Conducting System">5. Human Heart Anatomy &amp; Conducting System</h3>
${C('The human heart is mesodermally derived, protected by a double-walled <b>pericardium</b> enclosing pericardial fluid. It has 4 chambers: two thin-walled upper <b>atria</b> (separated by inter-atrial septum) and two thick-walled lower <b>ventricles</b> (separated by inter-ventricular septum).')}

${T(['Valve / Nodal Tissue', 'Location', 'Key Feature / Function'], [
  ['<b>Tricuspid valve</b>', 'Right atrium ↔ Right ventricle', '3 muscular flaps; prevents backflow into RA'],
  ['<b>Bicuspid (Mitral) valve</b>', 'Left atrium ↔ Left ventricle', '2 flaps; prevents backflow into LA'],
  ['<b>Semilunar valves</b>', 'Base of pulmonary artery & aorta', 'Prevent backflow into RV & LV'],
  ['<b>SA node (Pacemaker)</b>', 'Right upper corner of right atrium', 'Auto-excitable; generates 70–75 AP/min'],
  ['<b>AV node</b>', 'Lower-left corner of right atrium', 'Relays impulse to AV bundle with brief delay'],
  ['<b>Bundle of His → Purkinje</b>', 'Inter-ventricular septum → ventricular wall', 'Rapid spread of AP throughout ventricles'],
])}

${STEPS('Exact Action Potential Conduction Pathway (NEET 2024 Q176)', [
  '<b>1. SA Node</b> — initiates cardiac impulse (pacemaker, 70–75/min).',
  '<b>2. AV Node</b> — receives impulse from atria and conducts to septum.',
  '<b>3. AV Bundle (Bundle of His)</b> — passes through inter-ventricular septum.',
  '<b>4. Left &amp; Right Bundle Branches</b> — split toward ventricular apices.',
  '<b>5. Purkinje Fibres</b> — minute fibres spreading through ventricular musculature.',
])}

<h3 data-sec="Cardiac Cycle & Heart Sounds">6. Cardiac Cycle (0.8 s) &amp; Heart Sounds</h3>
${C('One complete heartbeat lasts <b>0.8 seconds</b> (at 72 beats/min) and consists of atrial systole, ventricular systole, and joint diastole.')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 185" width="100%" role="img" aria-label="Cardiac cycle wheel 0.8 seconds">
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Pie wheel centered at (145,95), radius 68 -->
  <circle cx="145" cy="95" r="68" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <!-- Joint Diastole (0.4 s = 180 deg, right half: 90 to 270) -->
  <path d="M 145 95 L 145 27 A 68 68 0 0 1 145 163 Z" fill="#0d9488" opacity="0.88"/>
  <!-- Ventricular Systole (0.3 s = 135 deg, from 180 to 315) -->
  <path d="M 145 95 L 145 163 A 68 68 0 0 1 97 47 Z" fill="#dc2626" opacity="0.88"/>
  <!-- Atrial Systole (0.1 s = 45 deg, from 315 to 360) -->
  <path d="M 145 95 L 97 47 A 68 68 0 0 1 145 27 Z" fill="#d97706" opacity="0.92"/>
  <circle cx="145" cy="95" r="24" fill="#fff"/>
  <text x="145" y="92" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">0.8 s</text>
  <text x="145" y="106" text-anchor="middle" fill="#475569" font-size="9">1 Cycle</text>

  <!-- Legend & Heart Sounds -->
  <rect x="260" y="26" width="14" height="14" rx="3" fill="#d97706"/>
  <text x="282" y="37" fill="#0f172a" font-size="11" font-weight="700">Atrial Systole — 0.1 s</text>
  <text x="282" y="52" fill="#475569" font-size="9.5">Increases blood flow into ventricles by ~30%</text>

  <rect x="260" y="72" width="14" height="14" rx="3" fill="#dc2626"/>
  <text x="282" y="83" fill="#0f172a" font-size="11" font-weight="700">Ventricular Systole — 0.3 s</text>
  <text x="282" y="98" fill="#475569" font-size="9.5">1st Sound "LUB" — closure of tricuspid &amp; bicuspid valves</text>

  <rect x="260" y="118" width="14" height="14" rx="3" fill="#0d9488"/>
  <text x="282" y="129" fill="#0f172a" font-size="11" font-weight="700">Joint Diastole — 0.4 s</text>
  <text x="282" y="144" fill="#475569" font-size="9.5">2nd Sound "DUB" — closure of semilunar valves</text>
  <text x="282" y="160" fill="#475569" font-size="9.5">All 4 chambers relaxed; passive filling occurs</text>
</svg>
</div>

${bento(
  span(6, F('Stroke Volume (SV)', '$\\text{SV} \\approx 70\\text{ mL per ventricle}$', 'Blood pumped per beat')),
  span(6, F('Cardiac Output (CO)', '$\\text{CO} = \\text{SV} \\times \\text{HR} \\approx 5\\text{ L/min}$', '70 mL × 72 beats/min'))
)}

<h3 data-sec="Electrocardiogram (ECG)">7. Standard Electrocardiogram (ECG)</h3>
${C('An ECG is a graphical representation of the <b>electrical activity of the heart</b> during a cardiac cycle. A standard ECG uses 3 leads (both wrists and left ankle).')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 140" width="100%" role="img" aria-label="Standard ECG waveform P QRS T">
  <rect x="0" y="0" width="680" height="140" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Baseline grid -->
  <line x1="20" y1="88" x2="660" y2="88" stroke="#cbd5e1" stroke-dasharray="4 4"/>
  <!-- ECG Waveform -->
  <path d="M 30 88 L 110 88 Q 130 62 150 88 L 210 88 L 222 102 L 240 24 L 258 112 L 270 88 L 350 88 Q 385 52 420 88 L 570 88 Q 590 62 610 88 L 650 88" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Labels -->
  <text x="130" y="56" text-anchor="middle" fill="#0f766e" font-size="11.5" font-weight="700">P</text>
  <text x="130" y="124" text-anchor="middle" fill="#334155" font-size="9">Atrial depol.</text>

  <text x="218" y="118" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">Q</text>
  <text x="240" y="18" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">R</text>
  <text x="262" y="127" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">S</text>
  <text x="295" y="42" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="600">QRS: Ventricular depol.</text>

  <text x="385" y="46" text-anchor="middle" fill="#0284c7" font-size="11.5" font-weight="700">T</text>
  <text x="385" y="124" text-anchor="middle" fill="#334155" font-size="9">Ventricular repol.</text>

  <line x1="430" y1="100" x2="560" y2="100" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="495" y="114" text-anchor="middle" fill="#4c1d95" font-size="9.5" font-weight="600">T–P gap: Electrically silent</text>
</svg>
</div>

${T(['ECG Wave / Segment', 'Electrical Event', 'Mechanical Correlate'], [
  ['<b>P wave</b>', 'Depolarisation of atria', 'Triggers contraction of both atria'],
  ['<b>QRS complex</b>', 'Depolarisation of ventricles', 'Initiates ventricular systole (contraction starts shortly after Q)'],
  ['<b>T wave</b>', 'Repolarisation of ventricles', 'Marks end of ventricular systole (return to normal state)'],
  ['<b>T–P gap</b>', 'Heart muscles are electrically silent', 'Joint diastole (no action potential)'],
])}

<h3 data-sec="Double Circulation">8. Double Circulation &amp; Hepatic Portal System</h3>
${C('Humans exhibit complete <b>double circulation</b>: oxygenated and deoxygenated blood never mix. It consists of two independent loops — <b>pulmonary circulation</b> (RV → lungs → LA) and <b>systemic circulation</b> (LV → body tissues → RA).')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 165" width="100%" role="img" aria-label="Double circulation diagram">
  <defs>
    <marker id="bf-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="bf-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="165" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>

  <!-- Lungs -->
  <rect x="40" y="54" width="100" height="56" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="90" y="80" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">Lungs</text>
  <text x="90" y="96" text-anchor="middle" fill="#1e40af" font-size="9">Oxygenation</text>

  <!-- Heart 4-box -->
  <rect x="275" y="42" width="130" height="80" rx="6" fill="#fff" stroke="#334155" stroke-width="1.5"/>
  <line x1="340" y1="42" x2="340" y2="122" stroke="#334155" stroke-width="1.2"/>
  <line x1="275" y1="82" x2="405" y2="82" stroke="#334155" stroke-width="1.2"/>
  <text x="307" y="66" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">RA</text>
  <text x="307" y="106" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">RV</text>
  <text x="373" y="66" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">LA</text>
  <text x="373" y="106" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">LV</text>

  <!-- Body Tissues -->
  <rect x="540" y="54" width="100" height="56" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="590" y="80" text-anchor="middle" fill="#7f1d1d" font-size="12" font-weight="700">Tissues</text>
  <text x="590" y="96" text-anchor="middle" fill="#991b1b" font-size="9">O₂ delivery</text>

  <!-- Pulmonary Artery: RV -> Lungs (Blue) -->
  <path d="M 307 122 L 307 142 L 90 142 L 90 112" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#bf-blue)"/>
  <text x="200" y="156" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="600">Pulmonary Artery (Deox.)</text>

  <!-- Pulmonary Vein: Lungs -> LA (Red) -->
  <path d="M 90 54 L 90 22 L 373 22 L 373 40" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#bf-red)"/>
  <text x="230" y="16" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="600">Pulmonary Vein (Oxy.)</text>

  <!-- Aorta: LV -> Tissues (Red) -->
  <path d="M 373 122 L 373 142 L 590 142 L 590 112" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#bf-red)"/>
  <text x="482" y="156" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="600">Aorta (Oxy. — Systemic)</text>

  <!-- Vena Cava: Tissues -> RA (Blue) -->
  <path d="M 590 54 L 590 22 L 307 22 L 307 40" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#bf-blue)"/>
  <text x="448" y="16" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="600">Vena Cava (Deox.)</text>
</svg>
</div>

${NCERT('Under normal physiological conditions, every 100 mL of oxygenated blood delivers ~5 mL of O₂ to tissues (NEET 2022 Q160). A unique <b>hepatic portal vein</b> carries blood from the digestive tract to the liver before systemic circulation.')}

<h3 data-sec="Regulation & Disorders">9. Regulation of Cardiac Activity &amp; Disorders</h3>
${C('Human heart is <b>myogenic</b> (auto-regulated by nodal tissue). A special neural centre in the <b>medulla oblongata</b> moderates cardiac function via the ANS: <b>sympathetic nerves</b> increase HR and CO, whereas <b>parasympathetic (vagal) signals</b> decrease HR and CO. <b>Adrenal medullary hormones</b> (adrenaline/noradrenaline) also increase CO.')}

${T(['Disorder', 'Key NCERT Definition &amp; Diagnostic Feature'], [
  ['<b>Hypertension (High BP)</b>', 'BP consistently ≥ <b>140/90 mmHg</b> (normal is 120/80 mmHg). Damages vital organs like brain &amp; kidneys.'],
  ['<b>CAD (Atherosclerosis)</b>', 'Deposits of Ca²⁺, fat, cholesterol &amp; fibrous tissue narrow coronary artery lumen.'],
  ['<b>Angina (Angina pectoris)</b>', 'Acute chest pain when insufficient O₂ reaches heart muscle; common in middle-aged/elderly.'],
  ['<b>Heart Failure</b>', 'Heart is unable to pump blood effectively enough to meet body needs (≠ cardiac arrest or heart attack).'],
])}

${key('<b>Organ–Hormone Match (NEET 2025 Q148 &amp; 2023 Q161):</b> Heart → <b>ANF</b> (vasodilator, lowers BP) · Kidney → <b>Erythropoietin</b> (stimulates RBC production) · Adrenal Cortex → <b>Aldosterone</b> · GI tract → <b>Secretin / CCK / GIP</b>.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2024 Q190 — ECG Matching', 'Match: A. P wave · B. QRS complex · C. T wave · D. T–P gap', '<b>Ans:</b> A–III (Depolarisation of atria), B–II (Depolarisation of ventricles), C–IV (Repolarisation of ventricles), D–I (Heart muscles are electrically silent).')}
${ex('2. NEET 2024 Q176 — Conduction Sequence', 'Order: A. AV bundle, B. Purkinje fibres, C. AV node, D. Bundle branches, E. SA node', '<b>Ans:</b> E → C → A → D → B (SA node → AV node → AV bundle → Bundle branches → Purkinje fibres).')}
${ex('3. NEET 2023 Q200 — Basophil Statements', 'Which are correct? A. Most abundant WBC · B. Secrete histamine, serotonin, heparin · C. Involved in inflammatory response · D. Kidney-shaped nucleus · E. Agranulocytes', '<b>Ans:</b> Only <b>B &amp; C</b>. Basophils are the <i>least</i> abundant (0.5–1%) and are <i>granulocytes</i>.')}
${ex('4. NEET 2022 Q170 — Coagulum &amp; Spleen', 'Statement I: Coagulum is formed of network of threads called thrombins. Statement II: Spleen is graveyard of erythrocytes.', '<b>Ans:</b> Statement I is <b>incorrect</b> (threads are <b>fibrins</b>), Statement II is <b>correct</b>.')}
${ex('5. NEET 2021 Q177 — Universal Recipients', 'Why are AB blood group persons called universal recipients?', '<b>Ans:</b> Presence of A and B antigens on RBCs and <b>absence of both anti-A and anti-B antibodies</b> in plasma.')}
${ex('6. NEET 2025 Q112 — Cardiac Regulation', 'Cardiac activities are regulated by: A. Nodal tissue · B. Medulla oblongata · C. Adrenal medullary hormones · D. Adrenal cortical hormones', '<b>Ans:</b> <b>A, B, and C only</b> (NCERT explicitly lists nodal tissue, medulla oblongata, and adrenal medullary hormones).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before stepping into the exam hall', [
  'Plasma = 55% (90–92% water, 6–8% proteins: Fibrinogen, Globulins, Albumins). Serum = Plasma minus clotting factors.',
  'WBC order: Neutrophils (60–65%) &gt; Lymphocytes (20–25%) &gt; Monocytes (6–8%) &gt; Eosinophils (2–3%) &gt; Basophils (0.5–1%).',
  'Clotting: Prothrombin → Thrombin (by thrombokinase + Ca²⁺) → Fibrinogen → Fibrin.',
  'Cardiac cycle = 0.8 s (Atrial systole 0.1 s · Ventricular systole 0.3 s · Joint diastole 0.4 s). CO = SV × HR ≈ 5 L/min.',
  'LUB = Tricuspid/Bicuspid closure; DUB = Semilunar closure.',
  'ECG: P (atrial depol.) · QRS (ventricular depol.) · T (ventricular repol.) · T–P gap (electrically silent).',
  'Disorders: Hypertension (≥140/90), CAD (atherosclerosis), Angina (acute chest pain), Heart failure (ineffective pumping).',
])}
{{CTA}}`
