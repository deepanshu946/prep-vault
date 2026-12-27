import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield NCERT Class 11 Ch. 22 guide to human endocrine glands, GI/heart/kidney hormones, chemical classes, receptor mechanisms, and clinical disorders.',
  refs: ['NCERT Class 11 Biology Ch. 22 (Chemical Coordination and Integration)', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'Hypothalamus, pituitary (anterior/intermediate/posterior), pineal, thyroid, parathyroid, thymus, adrenal cortex & medulla, pancreas (α/β), gonads, ANF/EPO/GI hormones, hormone classes, cAMP/IP₃/Ca²⁺ vs nuclear receptor action, and endocrine disorders',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–25)', '19 MCQs (~2 per year)'],
  ['Subtopic split', 'Endocrine glands: 10 · Hormone action: 9'],
  ['Top formats', 'Match-the-column (disease ↔ gland/hormone), multi-statement NOT/except'],
  ['Classic traps', 'ADH/oxytocin synthesis site, PTH vs TCT, GLUT-4, steroid vs peptide'],
])}

${MAP('Big-Picture Concept Map — Human Endocrine Integration', `<svg viewBox="0 0 680 155" width="100%" role="img" aria-label="Endocrine hierarchy concept map">
  <defs>
    <marker id="cc-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="52" width="115" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="67" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Hypothalamus</text>
  <text x="67" y="88" text-anchor="middle" font-size="9.5" fill="#1e40af">Releasing / Inhibiting</text>

  <line x1="125" y1="75" x2="160" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#cc-arr1)"/>

  <rect x="163" y="42" width="122" height="66" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="224" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">Pituitary Gland</text>
  <text x="224" y="78" text-anchor="middle" font-size="9.5" fill="#3730a3">Anterior: 6 tropic/direct</text>
  <text x="224" y="92" text-anchor="middle" font-size="9.5" fill="#3730a3">Posterior: Oxytocin, ADH</text>

  <line x1="285" y1="60" x2="328" y2="30" stroke="#475569" stroke-width="1.4" marker-end="url(#cc-arr1)"/>
  <line x1="285" y1="75" x2="328" y2="75" stroke="#475569" stroke-width="1.4" marker-end="url(#cc-arr1)"/>
  <line x1="285" y1="90" x2="328" y2="120" stroke="#475569" stroke-width="1.4" marker-end="url(#cc-arr1)"/>

  <rect x="331" y="10" width="142" height="36" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="402" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Thyroid · Parathyroid</text>
  <text x="402" y="39" text-anchor="middle" font-size="9" fill="#92400e">BMR, Ca²⁺ balance, RBCs</text>

  <rect x="331" y="57" width="142" height="36" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="402" y="73" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Adrenal Cortex / Medulla</text>
  <text x="402" y="86" text-anchor="middle" font-size="9" fill="#991b1b">Stress, Na⁺/K⁺, glucose</text>

  <rect x="331" y="104" width="142" height="36" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="402" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Pancreas · Gonads · Pineal</text>
  <text x="402" y="133" text-anchor="middle" font-size="9" fill="#166534">Insulin, sex steroids, rhythm</text>

  <line x1="473" y1="28" x2="510" y2="62" stroke="#475569" stroke-width="1.2" marker-end="url(#cc-arr1)"/>
  <line x1="473" y1="75" x2="510" y2="75" stroke="#475569" stroke-width="1.2" marker-end="url(#cc-arr1)"/>
  <line x1="473" y1="122" x2="510" y2="88" stroke="#475569" stroke-width="1.2" marker-end="url(#cc-arr1)"/>

  <rect x="513" y="40" width="155" height="70" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="590" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Target Cell Action</text>
  <text x="590" y="76" text-anchor="middle" font-size="9.5" fill="#334155">1. Membrane: cAMP / IP₃ / Ca²⁺</text>
  <text x="590" y="92" text-anchor="middle" font-size="9.5" fill="#334155">2. Nuclear: DNA → mRNA → Protein</text>

  <rect x="10" y="114" width="275" height="30" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
  <text x="147" y="133" text-anchor="middle" font-size="9.5" font-weight="600" fill="#6b21a8">Non-Endocrine Tissues: Heart (ANF) · Kidney (EPO) · GI (Gastrin, Secretin, CCK, GIP)</text>
</svg>`, 'Neural control (fast, point-to-point) and endocrine control (slower, blood-borne chemical messengers) jointly coordinate homeostasis.')}

<h3 data-sec="Hypothalamus and Pituitary Gland">1. Hypothalamus &amp; Pituitary Gland (Hypophysis)</h3>
${C('Endocrine glands are <b>ductless</b> and release trace, non-nutrient chemical messengers (<b>hormones</b>) directly into the blood. The <b>hypothalamus</b> (basal diencephalon / forebrain) contains neurosecretory cells (<b>nuclei</b>) that control the pituitary by two distinct routes: a <b>portal circulatory system</b> to the anterior pituitary and <b>direct axonal transport</b> to the posterior pituitary.')}

<div class="svg-wrap" style="margin:8px 0;">
<svg viewBox="0 0 680 185" width="100%" role="img" aria-label="Hypothalamus-Pituitary Portal System vs Direct Neural Tract">
  <defs>
    <marker id="cc-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="180" y="10" width="320" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="340" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Hypothalamus (Neurosecretory Nuclei)</text>
  <text x="340" y="45" text-anchor="middle" font-size="9.5" fill="#1e40af">Synthesizes GnRH, Somatostatin, Oxytocin &amp; ADH (Vasopressin)</text>

  <!-- Left branch: Portal circulation to Anterior Pituitary -->
  <path d="M 260 54 L 260 76 L 195 76 L 195 98" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#cc-arr2)"/>
  <text x="155" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#b91c1c">Hypophyseal Portal System</text>
  <text x="155" y="84" text-anchor="middle" font-size="8.8" fill="#991b1b">(Releasing &amp; inhibiting hormones)</text>

  <rect x="45" y="102" width="290" height="72" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="190" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Adenohypophysis (Anterior + Intermediate)</text>
  <text x="190" y="136" text-anchor="middle" font-size="9.5" fill="#78350f">Pars distalis: GH · PRL · TSH · ACTH · LH · FSH</text>
  <text x="190" y="151" text-anchor="middle" font-size="9.5" fill="#78350f">Pars intermedia: MSH (melanocyte stimulating)</text>
  <text x="190" y="165" text-anchor="middle" font-size="8.8" font-style="italic" fill="#92400e">In humans, pars intermedia is almost merged with pars distalis</text>

  <!-- Right branch: Direct neural tract to Posterior Pituitary -->
  <path d="M 420 54 L 420 76 L 495 76 L 495 98" fill="none" stroke="#4f46e5" stroke-width="2" marker-end="url(#cc-arr2)"/>
  <text x="550" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#3730a3">Direct Neural Tract (Axons)</text>
  <text x="550" y="84" text-anchor="middle" font-size="8.8" fill="#312e81">(No portal vein needed)</text>

  <rect x="370" y="102" width="265" height="72" rx="9" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="502" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">Neurohypophysis (Pars nervosa)</text>
  <text x="502" y="136" text-anchor="middle" font-size="9.5" fill="#3730a3">ONLY stores &amp; releases (NOT synthesizes):</text>
  <text x="502" y="151" text-anchor="middle" font-size="9.5" font-weight="700" fill="#312e81">1. Oxytocin  ·  2. ADH (Vasopressin)</text>
  <text x="502" y="165" text-anchor="middle" font-size="8.8" font-style="italic" fill="#3730a3">Direct neural control by hypothalamus</text>
</svg>
</div>

${T(['Pituitary Lobe / Hormone', 'Target Organ', 'Principal Physiological Function', 'Hypo- / Hyper-secretion'], [
  ['<b>GH</b> (Somatotropin)', 'Bone, muscle, liver', 'Promotes body growth &amp; protein anabolism', '↓ Pituitary dwarfism · ↑ Gigantism (child) / <b>Acromegaly</b> (adult)'],
  ['<b>PRL</b> (Prolactin)', 'Mammary glands', 'Growth of mammary glands &amp; milk formation', '—'],
  ['<b>TSH</b> (Thyrotropin)', 'Thyroid gland', 'Synthesis &amp; secretion of T₃ / T₄', 'Controls thyroid axis'],
  ['<b>ACTH</b>', 'Adrenal cortex', 'Stimulates glucocorticoid synthesis/secretion', 'Controls stress axis'],
  ['<b>LH</b> (Luteinizing)', 'Ovary / Testis', '♀ Ovulation &amp; maintains corpus luteum · ♂ Androgens', '—'],
  ['<b>FSH</b>', 'Ovary / Testis', '♀ Ovarian follicle growth · ♂ Spermatogenesis (with androgens)', '—'],
  ['<b>MSH</b> (Pars intermedia)', 'Melanocytes', 'Acts on melanocytes to regulate skin pigmentation', '—'],
  ['<b>Oxytocin</b> (Posterior)', 'Uterus &amp; mammary', 'Vigorous uterine contraction (parturition) &amp; milk ejection', 'Synthesized in hypothalamus'],
  ['<b>ADH / Vasopressin</b> (Post.)', 'Kidney (DCT / CD)', 'Water &amp; electrolyte reabsorption; reduces diuresis', '↓ <b>Diabetes insipidus</b> (dilute urine)'],
])}

${NCERT('The posterior pituitary (pars nervosa / neurohypophysis) only stores and releases two hormones — <b>oxytocin</b> and <b>vasopressin (ADH)</b> — which are actually <b>synthesised by the hypothalamus</b> and transported axonally to the neurohypophysis. (Pituitary sits in a bony cavity called <b>sella turcica</b>.)')}
${trap('<b>NEET 2025 Trap:</b> If asked which hormone released from the pituitary is actually synthesized in the hypothalamus, pick <b>Oxytocin</b> or <b>ADH (Vasopressin)</b> — NOT GnRH (released from hypothalamus, acts on pituitary) and NOT LH/FSH/TSH/GH.')}

<h3 data-sec="Pineal, Thyroid, Parathyroid and Thymus">2. Pineal, Thyroid, Parathyroid &amp; Thymus</h3>
${bento(
  span(6, DEF('Pineal Gland', 'Located on the <b>dorsal side of forebrain</b>. Secretes <b>melatonin</b>, which regulates the 24-hour (<b>diurnal</b>) sleep-wake cycle, body temperature, metabolism, pigmentation, menstrual cycle, and defense capability.')),
  span(6, DEF('Thymus Gland', 'Lobular gland between lungs behind sternum, on ventral side of aorta. Secretes peptide hormones <b>thymosins</b> for <b>T-lymphocyte differentiation</b> (cell-mediated immunity) and antibodies. <b>Degenerates in old individuals</b> → weak immunity.'))
)}

<div class="svg-wrap" style="margin:8px 0;">
<svg viewBox="0 0 680 148" width="100%" role="img" aria-label="Calcium homeostasis by PTH and TCT">
  <defs>
    <marker id="cc-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="32" rx="16" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
  <text x="340" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Blood Ca²⁺ Homeostasis</text>

  <!-- Left: Low Ca2+ -> PTH -->
  <path d="M 245 26 L 125 26 L 125 52" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#cc-arr3)"/>
  <text x="180" y="20" text-anchor="middle" font-size="9.5" font-weight="600" fill="#b91c1c">Low blood Ca²⁺</text>

  <rect x="20" y="56" width="215" height="80" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="127" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Parathyroid → PTH (Hypercalcemic)</text>
  <text x="127" y="90" text-anchor="middle" font-size="9.3" fill="#7f1d1d">• Stimulates bone resorption (demineralization)</text>
  <text x="127" y="105" text-anchor="middle" font-size="9.3" fill="#7f1d1d">• Increases Ca²⁺ reabsorption in renal tubules</text>
  <text x="127" y="120" text-anchor="middle" font-size="9.3" fill="#7f1d1d">• Increases Ca²⁺ absorption from digested food</text>

  <!-- Right: High Ca2+ -> TCT -->
  <path d="M 435 26 L 555 26 L 555 52" fill="none" stroke="#0284c7" stroke-width="1.8" marker-end="url(#cc-arr3)"/>
  <text x="500" y="20" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0369a1">High blood Ca²⁺</text>

  <rect x="445" y="56" width="215" height="80" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="552" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Thyroid → TCT (Hypocalcemic)</text>
  <text x="552" y="90" text-anchor="middle" font-size="9.3" fill="#075985">• Thyrocalcitonin (protein hormone)</text>
  <text x="552" y="105" text-anchor="middle" font-size="9.3" fill="#075985">• Inhibits bone resorption; promotes deposition</text>
  <text x="552" y="120" text-anchor="middle" font-size="9.3" fill="#075985">• Lowers blood Ca²⁺ back to normal</text>

  <path d="M 235 96 L 445 96" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="340" y="90" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">Antagonistic Pair</text>
</svg>
</div>

${C('<b>Thyroid Gland:</b> Bilobed, on either side of trachea, joined by a thin flap called the <b>isthmus</b>. Composed of follicles and stromal tissues. Follicular cells synthesize <b>T₄ (thyroxine)</b> and <b>T₃ (triiodothyronine)</b> using iodine. Five high-yield NCERT functions of thyroid hormones: (1) regulation of <b>basal metabolic rate (BMR)</b>, (2) support <b>RBC formation (erythropoiesis)</b>, (3) control metabolism of carbohydrates, proteins, and fats, (4) maintenance of <b>water &amp; electrolyte balance</b>, and (5) secrete <b>TCT (thyrocalcitonin)</b> to regulate blood Ca²⁺.')}
${trap('<b>NEET 2023 &amp; 2022 Traps:</b> Thyroid hormones do <b>NOT</b> control the sleep-wake cycle (that is <b>melatonin</b> from pineal) or development of the immune system (that is <b>thymosin</b> from thymus). Parathyroid hormone (PTH) is <b>hypercalcemic</b> — it does <b>NOT</b> decrease blood Ca²⁺ or decrease GI Ca²⁺ absorption.')}

<h3 data-sec="Adrenal Gland: Cortex and Medulla">3. Adrenal Gland (Cortex &amp; Medulla)</h3>
${C('A pair of adrenal glands sits at the anterior part of each kidney. Each gland has two distinct tissues: the inner <b>adrenal medulla</b> (neural origin; secretes catecholamines) and the outer <b>adrenal cortex</b> (3 concentric zones; secretes steroid corticoids).')}

<div class="svg-wrap" style="margin:8px 0;">
<svg viewBox="0 0 680 155" width="100%" role="img" aria-label="Adrenal gland concentric zones and hormones">
  <rect x="20" y="12" width="320" height="130" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="180" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Adrenal Cortex (Steroids — Corticoids)</text>

  <rect x="38" y="40" width="284" height="26" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="1"/>
  <text x="180" y="57" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Outer: Zona glomerulosa → Mineralocorticoids (Aldosterone)</text>

  <rect x="38" y="72" width="284" height="26" rx="5" fill="#fcd34d" stroke="#b45309" stroke-width="1"/>
  <text x="180" y="89" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Middle: Zona fasciculata → Glucocorticoids (Cortisol)</text>

  <rect x="38" y="104" width="284" height="26" rx="5" fill="#fbbf24" stroke="#b45309" stroke-width="1"/>
  <text x="180" y="121" text-anchor="middle" font-size="9.5" font-weight="600" fill="#78350f">Inner: Zona reticularis → Androgenic steroids</text>

  <rect x="360" y="12" width="300" height="130" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="510" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Adrenal Medulla (Catecholamines)</text>
  <text x="510" y="48" text-anchor="middle" font-size="9.8" font-weight="700" fill="#7f1d1d">Adrenaline (Epinephrine) &amp; Noradrenaline</text>
  <text x="510" y="65" text-anchor="middle" font-size="9.2" fill="#7f1d1d">“Fight or Flight” / Emergency Hormones</text>
  <text x="510" y="83" text-anchor="middle" font-size="9.2" fill="#7f1d1d">• Alertness, pupillary DILATION, piloerection, sweating</text>
  <text x="510" y="99" text-anchor="middle" font-size="9.2" fill="#7f1d1d">• ↑ Heart rate, strength of contraction, respiration</text>
  <text x="510" y="115" text-anchor="middle" font-size="9.2" fill="#7f1d1d">• Glycogenolysis (↑ blood glucose — hyperglycemic)</text>
  <text x="510" y="131" text-anchor="middle" font-size="9.2" fill="#7f1d1d">• Also stimulates breakdown of lipids &amp; proteins</text>
</svg>
</div>

${T(['Adrenal Hormone', 'Zone / Tissue', 'Key Actions', 'Disorder'], [
  ['<b>Aldosterone</b> (main mineralocorticoid)', 'Zona glomerulosa', 'Reabsorbs Na⁺ &amp; water at renal tubules; excretes K⁺ &amp; PO₄³⁻; maintains BP &amp; ECF volume', '↓ Addison’s disease (with low cortisol)'],
  ['<b>Cortisol</b> (main glucocorticoid)', 'Zona fasciculata', 'Gluconeogenesis, lipolysis, proteolysis; anti-inflammatory; suppresses immune response; stimulates RBC production', '↑ <b>Cushing’s syndrome</b> (moon face, hyperglycemia)'],
  ['<b>Androgenic steroids</b>', 'Zona reticularis', 'Growth of axial, pubic &amp; facial hair during puberty', '—'],
  ['<b>Adrenaline / Noradrenaline</b>', 'Adrenal medulla', 'Rapid emergency response; ↑ HR, pupillary dilation, piloerection, glycogenolysis', '—'],
])}
${trap('<b>NEET 2025 Trap:</b> Adrenal medullary catecholamines cause <b>pupillary dilation</b> (mydriasis), <b>NOT</b> pupillary constriction! They are hyperglycemic, increase heart contraction strength, and cause piloerection (raising of hairs).')}

<h3 data-sec="Pancreas and Gonads">4. Pancreas (Islets of Langerhans) &amp; Gonads</h3>
${C('The <b>pancreas</b> is a composite (heterocrine) gland: exocrine acini + endocrine <b>Islets of Langerhans</b> (1–2% of pancreatic tissue). Two principal cell types maintain blood glucose: <b>α-cells</b> secrete <b>glucagon</b> (hyperglycemic) and <b>β-cells</b> secrete <b>insulin</b> (hypoglycemic).')}

<div class="svg-wrap" style="margin:8px 0;">
<svg viewBox="0 0 680 130" width="100%" role="img" aria-label="Pancreatic insulin vs glucagon glucose regulation">
  <rect x="18" y="16" width="295" height="98" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="165" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">β-Cells → Insulin (Hypoglycemic)</text>
  <text x="165" y="52" text-anchor="middle" font-size="9.3" fill="#14532d">• Acts on hepatocytes &amp; adipocytes</text>
  <text x="165" y="68" text-anchor="middle" font-size="9.3" fill="#14532d">• Enhances cellular glucose uptake via GLUT-4</text>
  <text x="165" y="84" text-anchor="middle" font-size="9.3" fill="#14532d">• Promotes glycogenesis (glucose → glycogen)</text>
  <text x="165" y="100" text-anchor="middle" font-size="9.2" font-weight="600" fill="#166534">Deficiency → Diabetes mellitus (glycosuria, ketone bodies)</text>

  <rect x="367" y="16" width="295" height="98" rx="9" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="514" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">α-Cells → Glucagon (Hyperglycemic)</text>
  <text x="514" y="52" text-anchor="middle" font-size="9.3" fill="#7c2d12">• Acts mainly on liver cells (hepatocytes)</text>
  <text x="514" y="68" text-anchor="middle" font-size="9.3" fill="#7c2d12">• Stimulates glycogenolysis (glycogen → glucose)</text>
  <text x="514" y="84" text-anchor="middle" font-size="9.3" fill="#7c2d12">• Promotes gluconeogenesis (non-carbs → glucose)</text>
  <text x="514" y="100" text-anchor="middle" font-size="9.2" font-weight="600" fill="#9a3412">Reduces cellular glucose uptake &amp; utilization</text>
</svg>
</div>

${key('<b>Insulin-dependent Glucose Transporter (NEET 2019 PYQ):</b> <b>GLUT-4</b> enables glucose transport into adipose tissue and skeletal muscle cells under insulin stimulation.')}

${VS('Testis vs Ovary (Gonadal Steroid &amp; Peptide Hormones)',
  ['<b>Leydig (interstitial) cells</b> secrete <b>androgens</b> (mainly testosterone)', 'Develops male accessory sex organs &amp; secondary sexual traits', 'Muscular growth, facial/axillary hair, aggressiveness, low pitch voice', 'Stimulates <b>spermatogenesis</b> &amp; libido; anabolic effect on protein/carb metabolism'],
  ['<b>Ovarian follicles</b> secrete <b>estrogen</b> (growing follicles, secondary traits, mammary growth)', '<b>Corpus luteum</b> secretes <b>progesterone</b> (supports pregnancy, alveoli/milk storage)', '<b>Ovary</b> secretes <b>relaxin</b> during the later phase of pregnancy (loosens pubic symphysis)', 'Progesterone &amp; estrogen are <b>steroids</b>; relaxin is a <b>peptide/protein</b>']
)}

<h3 data-sec="Heart, Kidney and GI Tract Hormones">5. Non-Endocrine Tissues: Heart, Kidney &amp; GI Tract</h3>
${T(['Organ / Cell', 'Hormone', 'Nature', 'Principal Physiological Effect'], [
  ['<b>Heart</b> (Atrial wall)', '<b>ANF</b> (Atrial Natriuretic Factor)', 'Peptide', 'Dilates blood vessels when BP is high → <b>decreases blood pressure</b> (antagonistic to RAAS)'],
  ['<b>Kidney</b> (JG cells)', '<b>Erythropoietin (EPO)</b>', 'Peptide', 'Stimulates <b>erythropoiesis</b> (RBC formation) in bone marrow'],
  ['<b>GI — Stomach</b>', '<b>Gastrin</b>', 'Peptide', 'Acts on gastric glands → stimulates secretion of <b>HCl and pepsinogen</b>'],
  ['<b>GI — Duodenum</b>', '<b>Secretin</b>', 'Peptide', 'Acts on exocrine pancreas → stimulates secretion of <b>water &amp; bicarbonate (HCO₃⁻)</b>'],
  ['<b>GI — Duodenum</b>', '<b>CCK</b> (Cholecystokinin)', 'Peptide', 'Acts on pancreas &amp; gall bladder → secretion of <b>pancreatic enzymes &amp; bile juice</b>'],
  ['<b>GI — Small intestine</b>', '<b>GIP</b> (Gastric Inhibitory Peptide)', 'Peptide', '<b>Inhibits gastric secretion &amp; motility</b>'],
])}

<h3 data-sec="Chemical Classification and Mechanism of Action">6. Chemical Classification &amp; Mechanism of Hormone Action</h3>
${MATRIX(['Chemical Class', 'NCERT Examples', 'Receptor Location', 'Mechanism'], [
  ['<b>Peptide / Polypeptide / Protein</b>', 'Insulin, glucagon, pituitary hormones (GH, FSH, LH, TSH, ACTH, oxytocin, ADH), hypothalamic hormones, PTH, TCT, thymosin, relaxin', 'Cell membrane (extracellular)', 'Second messengers: <b>cAMP, IP₃, Ca²⁺</b> → biochemical &amp; physiological changes'],
  ['<b>Steroids</b>', 'Cortisol, aldosterone, testosterone, estradiol (estrogen), progesterone', 'Intracellular (mostly nuclear)', 'Hormone-receptor complex binds DNA → regulates <b>gene expression</b>'],
  ['<b>Iodothyronines</b>', 'Thyroid hormones (T₃, T₄)', 'Intracellular (nuclear)', 'Regulates gene expression &amp; chromosome function (lipid-soluble)'],
  ['<b>Amino-acid derivatives</b>', 'Epinephrine (adrenaline), norepinephrine', 'Cell membrane (extracellular)', 'Second messenger (<b>cAMP</b>) → rapid metabolic response'],
])}

<div class="svg-wrap" style="margin:8px 0;">
<svg viewBox="0 0 680 165" width="100%" role="img" aria-label="Membrane receptor vs intracellular nuclear receptor mechanism">
  <defs>
    <marker id="cc-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <!-- Left panel: Protein/Peptide Hormone -->
  <rect x="14" y="10" width="318" height="145" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="173" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">A. Water-Soluble (Peptide / Catecholamine)</text>
  <rect x="30" y="54" width="286" height="12" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1"/>
  <text x="173" y="47" text-anchor="middle" font-size="8.8" fill="#1e40af">Hormone (FSH / Insulin / Adrenaline) — CANNOT cross membrane</text>
  <circle cx="173" cy="60" r="8" fill="#2563eb"/>
  <text x="235" y="76" font-size="8.5" fill="#1e3a8a">Membrane receptor</text>
  <line x1="173" y1="68" x2="173" y2="85" stroke="#334155" stroke-width="1.5" marker-end="url(#cc-arr4)"/>
  <rect x="85" y="88" width="176" height="24" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
  <text x="173" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Second messenger: cAMP / IP₃ / Ca²⁺</text>
  <line x1="173" y1="112" x2="173" y2="124" stroke="#334155" stroke-width="1.5" marker-end="url(#cc-arr4)"/>
  <text x="173" y="138" text-anchor="middle" font-size="9.2" font-weight="600" fill="#0f172a">Biochemical responses → Fast physiological effect</text>

  <!-- Right panel: Steroid / Iodothyronine -->
  <rect x="348" y="10" width="318" height="145" rx="9" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="507" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9d174d">B. Lipid-Soluble (Steroid / T₃, T₄)</text>
  <rect x="364" y="48" width="286" height="10" rx="4" fill="#f9a8d4" stroke="#be185d" stroke-width="1"/>
  <text x="507" y="42" text-anchor="middle" font-size="8.8" fill="#9d174d">Hormone (Estrogen / Cortisol / T₄) — diffuses across bilayer</text>
  <line x1="507" y1="58" x2="507" y2="75" stroke="#334155" stroke-width="1.5" marker-end="url(#cc-arr4)"/>
  <rect x="408" y="78" width="198" height="24" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="1.1"/>
  <text x="507" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9d174d">Intracellular / Nuclear Receptor Complex</text>
  <line x1="507" y1="102" x2="507" y2="115" stroke="#334155" stroke-width="1.5" marker-end="url(#cc-arr4)"/>
  <rect x="408" y="118" width="198" height="24" rx="6" fill="#ffffff" stroke="#be185d" stroke-width="1"/>
  <text x="507" y="134" text-anchor="middle" font-size="9.1" font-weight="600" fill="#831843">DNA → mRNA → New Protein → Tissue growth</text>
</svg>
</div>

<h3 data-sec="Endocrine Disorders — High-Yield Summary">7. Endocrine Disorders (Direct Match-the-Column Bank)</h3>
${T(['Disorder', 'Gland', 'Hormonal Defect', 'Diagnostic Hallmarks'], [
  ['<b>Pituitary Dwarfism</b>', 'Anterior pituitary', '↓ GH in childhood', 'Stunted growth, proportional body'],
  ['<b>Gigantism</b>', 'Anterior pituitary', '↑ GH in childhood', 'Abnormal elongation of long bones'],
  ['<b>Acromegaly</b>', 'Anterior pituitary', '↑ GH in adults (middle age)', 'Severe disfigurement, especially of the face; premature death'],
  ['<b>Diabetes Insipidus</b>', 'Posterior pituitary', '↓ ADH (vasopressin)', 'Excessive dilute urine (diuresis), intense thirst; <b>no glucose</b>'],
  ['<b>Simple Goitre</b>', 'Thyroid', 'Iodine deficiency → ↓ T₃/T₄', 'Enlargement of thyroid gland'],
  ['<b>Cretinism</b>', 'Thyroid', '↓ T₃/T₄ in pregnancy / infant', 'Stunted growth, mental retardation, low IQ, deaf-mutism'],
  ['<b>Graves’ Disease</b> (Exophthalmic goitre)', 'Thyroid', '↑ T₃/T₄ (hyperthyroidism)', 'Enlarged thyroid, <b>protruding eyeballs</b>, ↑ BMR, weight loss'],
  ['<b>Addison’s Disease</b>', 'Adrenal cortex', '↓ Corticoids (cortisol + aldosterone)', 'Carbohydrate metabolism upset, acute weakness &amp; fatigue'],
  ['<b>Cushing’s Syndrome</b>', 'Adrenal cortex', '↑ Cortisol', '<b>Moon face</b>, hyperglycemia, fat redistribution'],
  ['<b>Diabetes Mellitus</b>', 'Pancreas (β-cells)', '↓ Insulin / resistance', 'Hyperglycemia, <b>glycosuria</b>, <b>ketone bodies</b> in urine'],
])}

<h3 data-sec="Worked examples">Worked examples (NEET UG PYQs 2019–2025)</h3>
${ex('1. NEET 2025 — Match List-I (Hormone) with List-II (Source)',
  'Match: (A) Progesterone · (B) Relaxin · (C) MSH · (D) Catecholamines with (I) Pars intermedia · (II) Ovary · (III) Adrenal Medulla · (IV) Corpus luteum.',
  '<b>Answer: A–IV, B–II, C–I, D–III.</b> Progesterone is secreted by the <b>corpus luteum</b>; relaxin by the <b>ovary</b> (late pregnancy); MSH by <b>pars intermedia</b> of pituitary; catecholamines (adrenaline/noradrenaline) by <b>adrenal medulla</b>.')}

${ex('2. NEET 2025 — Hormone Synthesized in Hypothalamus, Released from Pituitary',
  'Which of the following hormones released from the pituitary is actually synthesized in the hypothalamus?',
  '<b>Answer: Oxytocin / ADH (Vasopressin).</b> Both are produced by hypothalamic neurosecretory cells and transported axonally to the posterior pituitary (pars nervosa) for storage and release only.')}

${ex('3. NEET 2025 — Adrenal Medullary Hormones',
  'Consider statements regarding adrenal medullary hormones: (A) Pupillary constriction. (B) Hyperglycemic hormone. (C) Piloerection. (D) Increases strength of heart contraction. Which are correct?',
  '<b>Answer: (B), (C), and (D) only.</b> Catecholamines cause pupillary <b>dilation</b> (not constriction), glycogenolysis (hyperglycemia), piloerection, and increased cardiac contractility.')}

${ex('4. NEET 2024 — Match Disorder with Description',
  'Match: (A) Exophthalmic goitre · (B) Acromegaly · (C) Cushing’s syndrome · (D) Cretinism with (I) Excess cortisol, moon face &amp; hyperglycemia · (II) Hypo-secretion of thyroid, stunted growth · (III) Hyper-secretion of thyroid, protruding eyeballs · (IV) Excess GH in adults.',
  '<b>Answer: A–III, B–IV, C–I, D–II.</b> Classic direct NCERT definitions tested verbatim.')}

${ex('5. NEET 2024 — Identify Non-Steroid Hormone',
  'Which of the following is NOT a steroid hormone? (e.g., Cortisol, Testosterone, Progesterone, Glucagon)',
  '<b>Answer: Glucagon</b> (peptide hormone). Remember the 5 core steroids: cortisol, aldosterone, testosterone, estrogen (estradiol), and progesterone.')}

${ex('6. NEET 2021 &amp; 2019 — EPO Source &amp; Insulin-Dependent GLUT',
  '(a) Erythropoietin (EPO) which stimulates RBC formation is produced by? &nbsp; (b) Which glucose transporter is insulin-dependent?',
  '<b>Answer:</b> (a) <b>Juxtaglomerular (JG) cells of the kidney.</b> &nbsp; (b) <b>GLUT-4</b> (expressed in skeletal muscle and adipose tissue).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Must-Recall Points Before the Exam', [
  '<b>Posterior pituitary = storage only:</b> Oxytocin &amp; ADH (vasopressin) are synthesized in the hypothalamus.',
  '<b>Antagonistic pairs:</b> Insulin vs Glucagon (glucose) · PTH vs TCT (Ca²⁺) · ANF vs RAAS (blood pressure).',
  '<b>Steroid vs Peptide:</b> 5 steroids = cortisol, aldosterone, testosterone, estrogen, progesterone. Everything else except T₃/T₄ (iodothyronine) and catecholamines (amino-acid derivative) is peptide/protein.',
  '<b>Diabetes Insipidus (↓ ADH, no sugar)</b> vs <b>Diabetes Mellitus (↓ Insulin, glycosuria + ketone bodies)</b>.',
  '<b>Thyroid does NOT control:</b> Sleep-wake cycle (melatonin / pineal) or immune system development (thymosin / thymus).',
  '<b>Non-endocrine hormones:</b> Heart → ANF · Kidney (JG cells) → EPO · Stomach → Gastrin · Duodenum → Secretin, CCK, GIP.',
  '<b>Second messengers:</b> cAMP, IP₃, Ca²⁺ (membrane receptors); steroid &amp; T₃/T₄ act directly via nuclear receptors on DNA.',
])}
{{CTA}}`
