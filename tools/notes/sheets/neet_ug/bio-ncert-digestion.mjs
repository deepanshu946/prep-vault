import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Zoology revision for Digestion and Absorption: alimentary canal histology, dentition, glands, pH-specific enzymatic digestion, chylomicron absorption, GI hormones, calorific values, and PEM disorders.',
  refs: ['NCERT Class XI Biology — Ch. 16: Digestion and Absorption', 'NEET UG PYQs (2017–2023)'],
  scope: 'Alimentary canal & dentition, gut wall histology (serosa–mucosa), salivary/gastric/liver/pancreatic glands, enzymatic digestion (carbs, proteins, fats, nucleic acids), absorption (lacteals & chylomicrons), hormonal regulation (gastrin/secretin/CCK/GIP), calorific values, GI disorders & PEM',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–23)', '13 MCQs — steady 1–2 Qs/year'],
  ['Top Subtopic', 'Alimentary canal & histology (9/13 PYQs)'],
  ['High-Yield Focus', 'Cell-secretion matching, sphincters, enterokinase, Brunner’s/Crypts, PEM'],
  ['Common Traps', 'Deciduous vs adult formula, bile lacks enzymes, oxyntic vs peptic cells'],
])}

${MAP('Big-Picture Concept Map — Digestion & Absorption', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of human digestion and absorption">
  <defs>
    <marker id="dig-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="45" width="102" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="59" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Alimentary Canal</text>
  <text x="59" y="82" text-anchor="middle" font-size="9" fill="#334155">Mouth to Anus</text>
  <text x="59" y="94" text-anchor="middle" font-size="9" fill="#334155">4 Wall Layers</text>

  <line x1="110" y1="74" x2="128" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#dig-arr1)"/>

  <rect x="130" y="45" width="102" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="181" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Digestive Glands</text>
  <text x="181" y="82" text-anchor="middle" font-size="9" fill="#334155">Salivary · Gastric</text>
  <text x="181" y="94" text-anchor="middle" font-size="9" fill="#334155">Liver · Pancreas</text>

  <line x1="232" y1="74" x2="250" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#dig-arr1)"/>

  <rect x="252" y="45" width="110" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="307" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Digestion (pH)</text>
  <text x="307" y="82" text-anchor="middle" font-size="9" fill="#334155">Carbs · Proteins</text>
  <text x="307" y="94" text-anchor="middle" font-size="9" fill="#334155">Fats · Nucleic Acids</text>

  <line x1="362" y1="74" x2="380" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#dig-arr1)"/>

  <rect x="382" y="45" width="104" height="58" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="434" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Absorption</text>
  <text x="434" y="82" text-anchor="middle" font-size="9" fill="#334155">Villi · Micelles</text>
  <text x="434" y="94" text-anchor="middle" font-size="9" fill="#334155">Chylomicrons</text>

  <line x1="486" y1="74" x2="504" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#dig-arr1)"/>

  <rect x="506" y="45" width="166" height="58" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="589" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Control &amp; Disorders</text>
  <text x="589" y="82" text-anchor="middle" font-size="9" fill="#334155">Gastrin · Secretin · CCK · GIP</text>
  <text x="589" y="94" text-anchor="middle" font-size="9" fill="#334155">Jaundice · Kwashiorkor · Marasmus</text>

  <path d="M 589 103 L 589 128 L 181 128 L 181 106" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#dig-arr1)"/>
  <text x="385" y="142" text-anchor="middle" font-size="9.5" fill="#991b1b">Hormonal &amp; neural feedback regulates gastric, pancreatic, and biliary secretions</text>
</svg>`, 'End-to-end flow of food from mechanical & enzymatic breakdown to lacteal/capillary absorption and neuro-hormonal regulation.')}

<h3 data-sec="Alimentary Canal & Dentition">1. Alimentary Canal &amp; Human Dentition</h3>
${C('The human digestive system consists of the <b>alimentary canal</b> (anterior opening: mouth; posterior opening: anus) and the associated <b>digestive glands</b>. Alimentary canal parts in order: buccal cavity &rarr; pharynx &rarr; oesophagus &rarr; stomach &rarr; small intestine (duodenum, jejunum, ileum) &rarr; large intestine (caecum, colon, rectum) &rarr; anus.')}

${MAP('Schematic of Human Alimentary Canal & Key Sphincters', `<svg viewBox="0 0 680 230" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Human alimentary canal diagram">
  <defs>
    <marker id="dig-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="20" y="20" width="110" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="75" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Buccal Cavity</text>
  <text x="75" y="49" text-anchor="middle" font-size="8.5" fill="#334155">Teeth + Tongue</text>

  <line x1="130" y1="38" x2="152" y2="38" stroke="#64748b" stroke-width="1.4" marker-end="url(#dig-arr2)"/>

  <rect x="154" y="20" width="90" height="36" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="199" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">Pharynx</text>
  <text x="199" y="49" text-anchor="middle" font-size="8.5" fill="#334155">Epiglottis guard</text>

  <line x1="244" y1="38" x2="266" y2="38" stroke="#64748b" stroke-width="1.4" marker-end="url(#dig-arr2)"/>

  <rect x="268" y="20" width="100" height="36" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.4"/>
  <text x="318" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">Oesophagus</text>
  <text x="318" y="49" text-anchor="middle" font-size="8.5" fill="#334155">Peristalsis</text>

  <line x1="368" y1="38" x2="404" y2="38" stroke="#64748b" stroke-width="1.4" marker-end="url(#dig-arr2)"/>
  <circle cx="386" cy="38" r="5" fill="#ef4444"/>
  <text x="386" y="14" text-anchor="middle" font-size="8" font-weight="600" fill="#b91c1c">Gastro-oesoph. sph.</text>

  <rect x="406" y="16" width="150" height="44" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="481" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Stomach (J-shaped)</text>
  <text x="481" y="48" text-anchor="middle" font-size="8.5" fill="#334155">Cardiac · Fundic · Body · Pyloric</text>

  <line x1="481" y1="60" x2="481" y2="96" stroke="#64748b" stroke-width="1.4" marker-end="url(#dig-arr2)"/>
  <circle cx="481" cy="78" r="5" fill="#ef4444"/>
  <text x="536" y="81" text-anchor="middle" font-size="8.5" font-weight="600" fill="#b91c1c">Pyloric sphincter</text>

  <rect x="372" y="98" width="218" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="481" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Small Intestine (C-shaped Duodenum)</text>
  <text x="481" y="131" text-anchor="middle" font-size="9" fill="#334155">Duodenum (C) → Jejunum (long, coiled) → Ileum (highly coiled)</text>

  <line x1="372" y1="121" x2="326" y2="121" stroke="#64748b" stroke-width="1.4" marker-end="url(#dig-arr2)"/>
  <circle cx="349" cy="121" r="5" fill="#ef4444"/>
  <text x="349" y="108" text-anchor="middle" font-size="8.5" font-weight="600" fill="#b91c1c">Ileo-caecal valve</text>

  <rect x="110" y="98" width="214" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="217" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Large Intestine</text>
  <text x="217" y="131" text-anchor="middle" font-size="9" fill="#334155">Caecum → Colon (Asc/Trans/Desc/Sig) → Rectum</text>

  <line x1="110" y1="121" x2="78" y2="121" stroke="#64748b" stroke-width="1.4" marker-end="url(#dig-arr2)"/>
  <rect x="20" y="103" width="56" height="36" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.4"/>
  <text x="48" y="125" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Anus</text>

  <rect x="110" y="168" width="160" height="42" rx="6" fill="#fae8ff" stroke="#a21caf" stroke-width="1.3"/>
  <text x="190" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="#701a75">Caecum &amp; Appendix</text>
  <text x="190" y="199" text-anchor="middle" font-size="8.5" fill="#334155">Symbiotic microbes; vestigial</text>
  <line x1="190" y1="168" x2="190" y2="145" stroke="#a21caf" stroke-width="1.2" stroke-dasharray="3 2"/>

  <rect x="330" y="168" width="260" height="42" rx="6" fill="#ecfeff" stroke="#0891b2" stroke-width="1.3"/>
  <text x="460" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="#155e75">Hepatopancreatic Duct → Duodenum</text>
  <text x="460" y="199" text-anchor="middle" font-size="8.5" fill="#334155">Guarded by Sphincter of Oddi (bile + pancreatic juice)</text>
  <line x1="460" y1="168" x2="460" y2="145" stroke="#0891b2" stroke-width="1.2" stroke-dasharray="3 2"/>
</svg>`, 'Red dots mark the three key valves/sphincters frequently tested in NEET UG: gastro-oesophageal, pyloric, and ileo-caecal valve.')}

${bento(
  span(6, F('Adult Dental Formula (32 teeth)', '$\\frac{2123}{2123}$', 'Per half jaw: 2 I, 1 C, 2 PM, 3 M')),
  span(6, F('Milk / Deciduous Formula (20 teeth)', '$\\frac{2102}{2102}$', 'Premolars &amp; 3rd molars absent')),
)}

${T(['Term', 'Definition', 'Human Example'], [
  ['<b>Thecodont</b>', 'Each tooth embedded in a socket of the jaw bone', 'All human teeth'],
  ['<b>Diphyodont</b>', 'Two sets of teeth during life: temporary (milk/deciduous) &amp; permanent', 'Most mammals including humans'],
  ['<b>Heterodont</b>', 'Four distinct tooth types: Incisors (I), Canines (C), Premolars (PM), Molars (M)', 'I: cutting, C: tearing, PM/M: grinding'],
])}

${NCERT('The tongue is a freely movable muscular organ attached to the floor of the oral cavity by the <b>frenulum</b>. Its upper surface bears small projections called <b>papillae</b>, some of which bear taste buds. The <b>epiglottis</b> (cartilaginous flap) prevents entry of food into the glottis (windpipe opening) during swallowing.')}

${trap('Human dentition is <b>Thecodont, Diphyodont, Heterodont</b> (NEET 2018). Do <b>not</b> confuse with <i>Acrodont/Pleurodont</i> (reptiles) or <i>Homodont/Polyphyodont</i>. Also remember: the <b>ileo-caecal valve</b> (not pyloric) prevents backflow of faecal matter from the caecum into the ileum (NEET 2023).')}

<h3 data-sec="Histology of Alimentary Canal">2. Histology of Gut Wall (Serosa to Mucosa)</h3>
${C('From oesophagus to rectum, the wall of the alimentary canal shows four concentric layers: <b>Serosa</b> (outermost) &rarr; <b>Muscularis</b> &rarr; <b>Sub-mucosa</b> &rarr; <b>Mucosa</b> (innermost, lining the lumen).')}

${MAP('Cross-Sectional Schematic of Alimentary Canal Wall (4 Layers)', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Histology layers of gut wall">
  <rect x="20" y="18" width="640" height="32" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.3"/>
  <text x="36" y="38" font-size="11" font-weight="700" fill="#1e293b">1. Serosa (Outermost)</text>
  <text x="275" y="38" font-size="10" fill="#334155">Thin mesothelium (epithelium of visceral organs) + some connective tissue</text>

  <rect x="20" y="56" width="640" height="34" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="36" y="77" font-size="11" font-weight="700" fill="#991b1b">2. Muscularis</text>
  <text x="275" y="77" font-size="10" fill="#334155">Smooth muscles: Inner circular + Outer longitudinal (Oblique layer in stomach)</text>

  <rect x="20" y="96" width="640" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="36" y="117" font-size="11" font-weight="700" fill="#92400e">3. Sub-mucosa</text>
  <text x="275" y="117" font-size="10" fill="#334155">Loose connective tissue (nerves, blood, lymph). Brunner's glands in DUODENUM</text>

  <rect x="20" y="136" width="640" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="36" y="158" font-size="11" font-weight="700" fill="#166534">4. Mucosa (Innermost)</text>
  <text x="275" y="158" font-size="10" fill="#334155">Goblet cells (mucus) · Rugae (stomach) · Villi &amp; Crypts of Lieberkuhn (small int.)</text>
</svg>`, 'Order from outside to inside: Serosa → Muscularis → Sub-mucosa → Mucosa. Brunner’s glands are strictly sub-mucosal in the duodenum.')}

${T(['Modification / Gland', 'Layer', 'Organ', 'Key Function'], [
  ['<b>Oblique muscle layer</b>', 'Muscularis', 'Stomach (only)', 'Powerful churning of food into chyme'],
  ['<b>Brunner’s glands</b>', 'Sub-mucosa', 'Duodenum (only)', 'Alkaline mucus secretion (protects from acid)'],
  ['<b>Rugae</b>', 'Mucosa', 'Stomach', 'Irregular folds for expansion'],
  ['<b>Villi &amp; Microvilli</b>', 'Mucosa', 'Small intestine', 'Brush-border appearance; enormously increases surface area'],
  ['<b>Crypts of Lieberkühn</b>', 'Mucosa', 'Small intestine', 'Crypts between bases of villi; secrete succus entericus'],
  ['<b>Goblet cells</b>', 'Mucosal epithelium', 'Throughout GI tract', 'Secrete mucus for lubrication &amp; protection'],
])}

${key('<b>Stomach regions</b>: Cardiac (oesophagus opens here), Fundic, Body (main central region), and Pyloric (opens into duodenum). Note: <b>Oesophagus</b> lacks serosa externally in some regions and has tunica adventitia.')}

<h3 data-sec="Digestive Glands & Secretions">3. Digestive Glands (Salivary, Gastric, Liver &amp; Pancreas)</h3>
${T(['Gland / Cell Type', 'Location', 'Secretion', 'Key Function / NEET Fact'], [
  ['<b>Parotid</b>', 'Cheek', 'Saliva (serous)', 'Largest salivary gland (3 pairs total)'],
  ['<b>Sub-maxillary / Sub-mandibular</b>', 'Lower jaw', 'Saliva (mixed)', 'Opens near lower incisors'],
  ['<b>Sub-lingual</b>', 'Below tongue', 'Saliva (mucous)', 'Smallest salivary gland'],
  ['<b>Mucus neck cells</b>', 'Gastric glands', 'Mucus', 'Protects stomach lining from HCl &amp; pepsin'],
  ['<b>Peptic / Chief cells</b>', 'Gastric glands', 'Proenzyme pepsinogen', 'Activated to pepsin by HCl (NEET 2023)'],
  ['<b>Parietal / Oxyntic cells</b>', 'Gastric glands', 'HCl + Intrinsic factor', 'IF essential for <b>Vit. B12</b> absorption (erythropoiesis, NEET 2018)'],
  ['<b>Hepatic cells (Liver)</b>', 'Hepatic lobules', 'Bile juice (no enzymes!)', 'Stored &amp; concentrated in gall bladder; emulsifies fats'],
  ['<b>Exocrine Pancreas (Acini)</b>', 'Pancreas', 'Alkaline pancreatic juice', 'Proenzymes: trypsinogen, chymotrypsinogen, procarboxypeptidases'],
  ['<b>Endocrine Pancreas</b>', 'Islets of Langerhans', 'Insulin &amp; Glucagon', 'Blood glucose homeostasis (mixed/compound gland)'],
])}

${MAP('Hepatopancreatic Duct System & Sphincter of Oddi', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hepatopancreatic duct system">
  <defs>
    <marker id="dig-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="24" y="18" width="136" height="44" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.4"/>
  <text x="92" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Liver (1.2–1.5 kg)</text>
  <text x="92" y="51" text-anchor="middle" font-size="8.5" fill="#334155">Glisson's capsule</text>

  <rect x="24" y="88" width="136" height="42" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="1.4"/>
  <text x="92" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Gall Bladder</text>
  <text x="92" y="120" text-anchor="middle" font-size="8.5" fill="#334155">Stores &amp; concentrates bile</text>

  <line x1="160" y1="40" x2="232" y2="62" stroke="#334155" stroke-width="1.6" marker-end="url(#dig-arr3)"/>
  <text x="195" y="42" text-anchor="middle" font-size="8.5" fill="#334155">Hepatic duct</text>

  <line x1="160" y1="108" x2="232" y2="76" stroke="#334155" stroke-width="1.6" marker-end="url(#dig-arr3)"/>
  <text x="198" y="104" text-anchor="middle" font-size="8.5" fill="#334155">Cystic duct</text>

  <rect x="234" y="52" width="114" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="291" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Common Bile Duct</text>

  <rect x="234" y="116" width="114" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="291" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#075985">Pancreas</text>
  <text x="291" y="147" text-anchor="middle" font-size="8.5" fill="#334155">Pancreatic duct</text>

  <line x1="348" y1="70" x2="394" y2="92" stroke="#334155" stroke-width="1.6" marker-end="url(#dig-arr3)"/>
  <line x1="348" y1="136" x2="394" y2="108" stroke="#334155" stroke-width="1.6" marker-end="url(#dig-arr3)"/>

  <rect x="396" y="76" width="144" height="48" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="468" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Hepatopancreatic Duct</text>
  <text x="468" y="110" text-anchor="middle" font-size="8.5" fill="#334155">Guarded by Sphincter of Oddi</text>

  <line x1="540" y1="100" x2="572" y2="100" stroke="#334155" stroke-width="1.6" marker-end="url(#dig-arr3)"/>

  <rect x="574" y="76" width="84" height="48" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="616" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Duodenum</text>
</svg>`, 'Hepatic lobules are the structural and functional units of liver, each covered by a thin connective tissue sheath called Glisson’s capsule (NEET 2019).')}

${NCERT('<b>Liver</b> is the largest gland of the body (weight 1.2–1.5 kg in adults). <b>Bile</b> contains bile pigments (bilirubin &amp; biliverdin), bile salts, cholesterol, and phospholipids — but <b>NO enzymes</b>. <b>Succus entericus</b> is the intestinal juice (NEET 2021).')}

<h3 data-sec="Enzymatic Digestion & pH">4. Enzymatic Digestion (Carbs, Proteins, Fats &amp; Nucleic Acids)</h3>
${C('Digestion proceeds through three distinct pH environments: <b>Buccal cavity (pH 6.8)</b> &rarr; <b>Stomach (pH 1.8)</b> &rarr; <b>Small intestine / Duodenum (pH 7.8)</b>. Alkaline medium in the duodenum is maintained by bicarbonates from pancreas and Brunner’s glands.')}

${MAP('Visual Summary of Enzymatic Breakdown by Site & pH', `<svg viewBox="0 0 680 198" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Enzymatic digestion flow chart">
  <rect x="14" y="14" width="204" height="170" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="116" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. Mouth (pH 6.8)</text>
  <line x1="26" y1="42" x2="206" y2="42" stroke="#93c5fd" stroke-width="1"/>
  <text x="26" y="62" font-size="9.5" font-weight="700" fill="#1e40af">Salivary Amylase (Ptyalin)</text>
  <text x="26" y="76" font-size="9" fill="#334155">Starch (~30%) → Maltose</text>
  <text x="26" y="102" font-size="9.5" font-weight="700" fill="#1e40af">Lysozyme</text>
  <text x="26" y="116" font-size="9" fill="#334155">Antibacterial agent</text>
  <text x="26" y="142" font-size="9.5" font-weight="700" fill="#1e40af">Saliva Electrolytes</text>
  <text x="26" y="156" font-size="9" fill="#334155">Na+, K+, Cl-, HCO3-</text>

  <rect x="236" y="14" width="204" height="170" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="338" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">2. Stomach (pH 1.8)</text>
  <line x1="248" y1="42" x2="428" y2="42" stroke="#fca5a5" stroke-width="1"/>
  <text x="248" y="62" font-size="9.5" font-weight="700" fill="#991b1b">Pepsinogen (+HCl) → Pepsin</text>
  <text x="248" y="76" font-size="9" fill="#334155">Proteins → Proteoses + Peptones</text>
  <text x="248" y="102" font-size="9.5" font-weight="700" fill="#991b1b">Rennin (Infants only)</text>
  <text x="248" y="116" font-size="9" fill="#334155">Digestion of milk proteins</text>
  <text x="248" y="142" font-size="9.5" font-weight="700" fill="#991b1b">Gastric Lipase (small amt)</text>
  <text x="248" y="156" font-size="9" fill="#334155">Stomach stores food 4–5 hrs</text>

  <rect x="458" y="14" width="208" height="170" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="562" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">3. Duodenum (pH 7.8)</text>
  <line x1="470" y1="42" x2="654" y2="42" stroke="#6ee7b7" stroke-width="1"/>
  <text x="470" y="62" font-size="9.5" font-weight="700" fill="#065f46">Enterokinase (Brush border)</text>
  <text x="470" y="76" font-size="9" fill="#334155">Trypsinogen → Trypsin</text>
  <text x="470" y="102" font-size="9.5" font-weight="700" fill="#065f46">Pancreatic Enzymes</text>
  <text x="470" y="116" font-size="9" fill="#334155">Amylase · Lipase · Nucleases</text>
  <text x="470" y="142" font-size="9.5" font-weight="700" fill="#065f46">Succus Entericus (Final)</text>
  <text x="470" y="156" font-size="9" fill="#334155">Dipeptidase · Disaccharidases</text>
</svg>`, 'Note: Salivary glands do NOT digest proteins or fats (NEET 2022). Enterokinase is the master switch activating trypsinogen (NEET 2020).')}

${MATRIX(['Biomolecule', 'Pancreatic Juice Reaction', 'Succus Entericus (Final Step)'], [
  ['<b>Carbohydrates</b>', 'Starch $\\xrightarrow{\\text{Amylase}}$ Disaccharides', 'Maltose $\\xrightarrow{\\text{Maltase}}$ Glucose + Glucose<br/>Lactose $\\xrightarrow{\\text{Lactase}}$ Glucose + Galactose<br/>Sucrose $\\xrightarrow{\\text{Sucrase}}$ Glucose + Fructose'],
  ['<b>Proteins</b>', 'Proteins / Peptones / Proteoses $\\xrightarrow{\\text{Trypsin, Chymotrypsin, Carboxypeptidase}}$ Dipeptides', 'Dipeptides $\\xrightarrow{\\text{Dipeptidases}}$ Amino acids'],
  ['<b>Fats</b>', 'Fats $\\xrightarrow{\\text{Bile}}$ Emulsified $\\xrightarrow{\\text{Lipases}}$ Diglycerides $\\to$ Monoglycerides', 'Di/Monoglycerides $\\xrightarrow{\\text{Lipases}}$ Fatty acids + Glycerol'],
  ['<b>Nucleic Acids</b>', 'Nucleic acids $\\xrightarrow{\\text{Nucleases}}$ Nucleotides', 'Nucleotides $\\xrightarrow{\\text{Nucleotidases}}$ Nucleosides $\\xrightarrow{\\text{Nucleosidases}}$ Sugars + Bases'],
])}

${bento(
  span(12, F('Key Activation Step (NEET 2020)', '$\\text{Trypsinogen} \\xrightarrow{\\text{Enterokinase}} \\text{Trypsin}$', 'Trypsin then activates chymotrypsinogen &amp; procarboxypeptidases')),
)}

<h3 data-sec="Absorption & Chylomicron Transport">5. Absorption of Digested Products</h3>
${C('Most absorption occurs in the <b>small intestine</b> (though water, simple sugars &amp; alcohol are absorbed in the stomach; drugs in the mouth/under tongue; water &amp; minerals in the large intestine).')}

${MAP('Intestinal Villus: Blood Capillary vs Lacteal (Fat Absorption)', `<svg viewBox="0 0 680 190" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fat absorption via micelles chylomicrons and lacteal">
  <defs>
    <marker id="dig-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="16" y="48" width="114" height="78" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="73" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Gut Lumen</text>
  <text x="73" y="90" text-anchor="middle" font-size="9" fill="#334155">Fatty acids +</text>
  <text x="73" y="104" text-anchor="middle" font-size="9" fill="#334155">Glycerol (insoluble)</text>

  <line x1="130" y1="87" x2="156" y2="87" stroke="#475569" stroke-width="1.5" marker-end="url(#dig-arr4)"/>

  <rect x="158" y="48" width="116" height="78" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="216" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">Micelles</text>
  <text x="216" y="90" text-anchor="middle" font-size="9" fill="#334155">Small water-soluble</text>
  <text x="216" y="104" text-anchor="middle" font-size="9" fill="#334155">droplets (+ bile salts)</text>

  <line x1="274" y1="87" x2="300" y2="87" stroke="#475569" stroke-width="1.5" marker-end="url(#dig-arr4)"/>

  <rect x="302" y="38" width="138" height="98" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="371" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Intestinal Mucosa</text>
  <text x="371" y="80" text-anchor="middle" font-size="9" fill="#334155">Reformed into very small</text>
  <text x="371" y="94" text-anchor="middle" font-size="9" fill="#334155">protein-coated fat globules</text>
  <text x="371" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">= CHYLOMICRONS</text>

  <line x1="440" y1="87" x2="466" y2="87" stroke="#475569" stroke-width="1.5" marker-end="url(#dig-arr4)"/>

  <rect x="468" y="48" width="102" height="78" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="519" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">Lacteal</text>
  <text x="519" y="90" text-anchor="middle" font-size="9" fill="#334155">Lymph vessel</text>
  <text x="519" y="104" text-anchor="middle" font-size="9" fill="#334155">inside villus</text>

  <line x1="570" y1="87" x2="594" y2="87" stroke="#475569" stroke-width="1.5" marker-end="url(#dig-arr4)"/>

  <rect x="596" y="48" width="70" height="78" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="631" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Blood</text>
  <text x="631" y="98" text-anchor="middle" font-size="9" fill="#334155">Stream</text>

  <text x="340" y="168" text-anchor="middle" font-size="9.5" fill="#475569">Note: Glucose, amino acids &amp; Na+ use active transport directly into villus blood capillaries (bypassing lacteals).</text>
</svg>`, 'Fat absorption pathway: Fatty acids/glycerol → Micelles → Chylomicrons (inside mucosal cells) → Lacteals → Lymph → Blood.')}

${T(['Mechanism', 'Substances Transported'], [
  ['<b>Simple Diffusion</b>', 'Small amounts of glucose, amino acids, Cl⁻ ions'],
  ['<b>Facilitated Transport</b>', 'Fructose and some amino acids (via carrier proteins)'],
  ['<b>Active Transport</b>', 'Amino acids, monosaccharides (glucose), Na⁺ (against gradient, uses ATP)'],
  ['<b>Osmosis</b>', 'Water (depends on osmotic gradient)'],
])}

<h3 data-sec="Hormonal Control & Calorific Values">6. Hormonal Regulation &amp; Calorific Values</h3>
${T(['GI Hormone', 'Source Organ', 'Target Organ', 'Main Action'], [
  ['<b>Gastrin</b>', 'Stomach (G-cells)', 'Gastric glands', 'Stimulates secretion of HCl and pepsinogen'],
  ['<b>Secretin</b>', 'Duodenum', 'Exocrine pancreas', 'Stimulates secretion of water &amp; bicarbonate ions'],
  ['<b>CCK (Cholecystokinin)</b>', 'Duodenum', 'Pancreas &amp; Gall bladder', 'Stimulates pancreatic enzymes &amp; bile juice release'],
  ['<b>GIP (Gastric Inhibitory Peptide)</b>', 'Small intestine', 'Stomach', 'Inhibits gastric secretion and motility'],
])}

${bento(
  span(4, F('Carbohydrates', '$4.1 \\to 4.0\\text{ kcal/g}$', 'Gross → Physiologic')),
  span(4, F('Proteins', '$5.65 \\to 4.0\\text{ kcal/g}$', 'Gross → Physiologic')),
  span(4, F('Fats', '$9.45 \\to 9.0\\text{ kcal/g}$', 'Gross → Physiologic')),
)}

<h3 data-sec="Disorders & PEM">7. Disorders of Digestive System &amp; PEM</h3>
${VS('Marasmus vs Kwashiorkor (Protein-Energy Malnutrition — NEET 2017)', 'Marasmus', [
  'Deficiency of <b>both proteins AND calories</b>',
  'Age group: Infants <b>&lt; 1 year</b> (mother’s milk replaced early)',
  'No oedema; extremely thin limbs, dry/wrinkled skin',
  'Extensive replacement of tissue proteins; emaciation',
], 'Kwashiorkor', [
  'Deficiency of <b>proteins ONLY</b> (calories sufficient)',
  'Age group: Children <b>&gt; 1 year</b> (weaned to low-protein diet)',
  '<b>Oedema</b> (swelling of body parts) &amp; extensive fat under skin',
  'Wasting of muscles, thinning of limbs, failure of growth',
])}

${T(['Disorder', 'Key NCERT Feature'], [
  ['<b>Jaundice</b>', 'Liver affected; skin &amp; eyes turn yellow due to deposit of <b>bile pigments</b>'],
  ['<b>Vomiting</b>', 'Ejection of stomach contents through mouth; reflex controlled by <b>medulla</b>'],
  ['<b>Diarrhoea</b>', 'Abnormal frequency of bowel movement &amp; increased liquidity; reduces absorption'],
  ['<b>Constipation</b>', 'Faeces retained within colon; irregular bowel movements'],
  ['<b>Indigestion</b>', 'Food not properly digested → feeling of fullness (inadequate enzymes, anxiety, spicy food)'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET UG 2023 (Cell–Secretion Match)', 'Match List I with List II:<br/>A. Peptic cells | B. Goblet cells | C. Oxyntic cells | D. Hepatic cells<br/>I. Mucus | II. Bile juice | III. Proenzyme pepsinogen | IV. HCl &amp; intrinsic factor', '<b>A–III, B–I, C–IV, D–II.</b> Peptic (chief) cells secrete pepsinogen; goblet cells secrete mucus; oxyntic (parietal) cells secrete HCl and intrinsic factor for Vitamin B<sub>12</sub> absorption; hepatic cells secrete bile.')}
${ex('2. NEET UG 2023 (Ileo-caecal Valve)', 'Once undigested and unabsorbed substances enter the caecum, their backflow is prevented by:', '<b>Ileo-caecal valve.</b> It guards the junction between the ileum (small intestine) and caecum (large intestine).')}
${ex('3. NEET UG 2021 (Sphincter of Oddi)', 'Sphincter of Oddi is present at:', '<b>Junction of hepatopancreatic duct and duodenum.</b> It regulates the entry of both bile and pancreatic juice into the duodenum.')}
${ex('4. NEET UG 2020 (Enterokinase)', 'The enzyme enterokinase helps in conversion of:', '<b>Trypsinogen into trypsin.</b> Enterokinase is secreted by the intestinal mucosa (brush border) and triggers activation of all other pancreatic proenzymes.')}
${ex('5. NEET UG 2019 (Structure–Location Match)', 'Match: (a) Crypts of Lieberkühn, (b) Glisson’s capsule, (c) Islets of Langerhans, (d) Brunner’s glands.', '<b>(a) Small intestine, (b) Liver, (c) Pancreas, (d) Duodenum.</b> Remember Brunner’s glands are exclusively sub-mucosal in the duodenum.')}
${ex('6. NEET UG 2017 (PEM)', 'What is the key difference between Marasmus and Kwashiorkor?', '<b>Marasmus</b> is caused by deficiency of <b>both proteins and calories</b> (infants &lt;1 yr, no oedema), whereas <b>Kwashiorkor</b> is caused by <b>protein deficiency alone</b> (children &gt;1 yr, accompanied by oedema and some fat left under skin).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Dental formula: Adult <b>2123/2123 (32)</b>, Milk <b>2102/2102 (20)</b>; dentition is <b>thecodont, diphyodont, heterodont</b>.',
  '4 gut wall layers (outer &rarr; inner): <b>Serosa &rarr; Muscularis &rarr; Sub-mucosa &rarr; Mucosa</b>.',
  'Oxyntic/Parietal cells &rarr; <b>HCl + Intrinsic factor</b> (Vit. B<sub>12</sub> &rarr; erythropoiesis); Peptic/Chief cells &rarr; <b>pepsinogen</b>.',
  'Bile has <b>NO enzymes</b>; enters duodenum with pancreatic juice via <b>hepatopancreatic duct (Sphincter of Oddi)</b>.',
  '<b>Enterokinase</b> converts trypsinogen &rarr; trypsin in the duodenum (pH 7.8).',
  'Fat absorption: Fatty acids/glycerol &rarr; <b>Micelles</b> &rarr; <b>Chylomicrons</b> &rarr; <b>Lacteals</b>.',
  'Marasmus = protein + calorie deficiency (&lt;1 yr, no oedema); Kwashiorkor = protein only (&gt;1 yr, oedema).',
])}
{{CTA}}`
