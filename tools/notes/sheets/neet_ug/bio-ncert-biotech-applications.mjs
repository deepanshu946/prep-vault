import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 12 revision of Biotechnology & Its Applications: GM crops (Bt cotton, RNAi, Golden rice), transgenic medicine (Eli Lilly insulin, ADA gene therapy, PCR/ELISA/probes), transgenic animals, and ethical issues (GEAC, biopiracy).',
  refs: ['NCERT Class 12 Biology Ch. 12', 'NEET UG 2017–2025 PYQs'],
  scope: 'agriculture · medicine · transgenic animals · ethics & biopiracy · GEAC · molecular diagnosis',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '24 MCQs (2017–2025)'],
  ['Weightage', 'Medicine 13 · Agriculture 7 · Ethics 4'],
  ['Focus', 'Humulin (C-peptide), Bt pH, ADA, RNAi, α-1-antitrypsin'],
  ['Traps', 'Alkaline (NOT acidic) insect gut · No C-peptide in mature insulin'],
])}

${MAP('Big-Picture Concept Map: Biotechnology & Its Applications', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="bta-arr1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="8" width="210" height="32" rx="8" fill="#1e293b"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Biotechnology Applications</text>

  <line x1="270" y1="40" x2="85" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#bta-arr1)"/>
  <line x1="315" y1="40" x2="255" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#bta-arr1)"/>
  <line x1="365" y1="40" x2="425" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#bta-arr1)"/>
  <line x1="410" y1="40" x2="595" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#bta-arr1)"/>

  <rect x="10" y="70" width="150" height="72" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="85" y="88" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">1. Agriculture (7 PYQs)</text>
  <text x="85" y="104" text-anchor="middle" fill="#064e3b" font-size="9.5">Bt cotton (cry genes)</text>
  <text x="85" y="118" text-anchor="middle" fill="#064e3b" font-size="9.5">RNAi (Meloidogyne)</text>
  <text x="85" y="132" text-anchor="middle" fill="#064e3b" font-size="9.5">Golden rice (Vit A)</text>

  <rect x="180" y="70" width="150" height="72" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="255" y="88" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">2. Medicine (13 PYQs)</text>
  <text x="255" y="104" text-anchor="middle" fill="#1e3a8a" font-size="9.5">Eli Lilly Insulin (Humulin)</text>
  <text x="255" y="118" text-anchor="middle" fill="#1e3a8a" font-size="9.5">ADA Gene Therapy</text>
  <text x="255" y="132" text-anchor="middle" fill="#1e3a8a" font-size="9.5">PCR · ELISA · Probes</text>

  <rect x="350" y="70" width="150" height="72" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="425" y="88" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">3. Transgenic Animals</text>
  <text x="425" y="104" text-anchor="middle" fill="#78350f" font-size="9.5">Rosie cow (α-lactalbumin)</text>
  <text x="425" y="118" text-anchor="middle" fill="#78350f" font-size="9.5">α-1-antitrypsin (emphysema)</text>
  <text x="425" y="132" text-anchor="middle" fill="#78350f" font-size="9.5">Vaccine safety &amp; testing</text>

  <rect x="520" y="70" width="150" height="72" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="595" y="88" text-anchor="middle" fill="#9d174d" font-size="11" font-weight="700">4. Ethics (4 PYQs)</text>
  <text x="595" y="104" text-anchor="middle" fill="#831843" font-size="9.5">GEAC (Indian regulator)</text>
  <text x="595" y="118" text-anchor="middle" fill="#831843" font-size="9.5">Biopiracy &amp; Patents</text>
  <text x="595" y="132" text-anchor="middle" fill="#831843" font-size="9.5">Basmati · Neem · Turmeric</text>
</svg>`, 'Medicine alone accounts for >54% of NEET UG PYQs in this chapter, followed by Agriculture (29%) and Ethics (17%).')}

<h3 data-sec="Biotechnology in Agriculture">1. Biotechnology in Agriculture (GM Crops)</h3>
${C('The Green Revolution tripled food supply mainly via improved crop varieties, better management, and agrochemicals. However, agrochemicals are expensive for developing-world farmers and damage the environment. <strong>Genetically Modified Organisms (GMOs)</strong> — plants, bacteria, fungi, and animals whose genes have been altered by manipulation — offer sustainable alternatives.')}

${PTS('Five Major Advantages of GM Crops (NCERT)', [
  '<strong>Abiotic stress tolerance</strong>: crops more tolerant to cold, drought, salt, and heat.',
  '<strong>Reduced reliance on chemical pesticides</strong>: pest-resistant crops (e.g., Bt cotton).',
  '<strong>Reduced post-harvest losses</strong>: delayed ripening and improved shelf life.',
  '<strong>Increased efficiency of mineral usage</strong>: prevents early exhaustion of soil fertility.',
  '<strong>Enhanced nutritional value (Biofortification)</strong>: e.g., <strong>Golden Rice</strong> enriched in Vitamin A ($\\beta$-carotene).',
])}

<h4 style="margin:10px 0 4px;font-size:13px;">A. Bt Cotton &amp; <em>Bacillus thuringiensis</em> Toxin</h4>
${C('Some strains of the bacterium <em>Bacillus thuringiensis</em> (Bt) produce insecticidal protein crystals during a particular phase of their growth. The toxin does <strong>not</strong> kill the bacterium itself because it exists as an <strong>inactive protoxin</strong>.')}

${`<div class="diag"><svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="bta-arr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="114" height="70" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
  <text x="65" y="42" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">1. Protoxin Crystal</text>
  <text x="65" y="57" text-anchor="middle" fill="#475569" font-size="9">Inactive form inside</text>
  <text x="65" y="70" text-anchor="middle" fill="#475569" font-size="9">B. thuringiensis</text>

  <line x1="122" y1="55" x2="142" y2="55" stroke="#059669" stroke-width="1.6" marker-end="url(#bta-arr2)"/>

  <rect x="145" y="20" width="122" height="70" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="206" y="40" text-anchor="middle" fill="#065f46" font-size="10" font-weight="700">2. Alkaline Gut pH</text>
  <text x="206" y="55" text-anchor="middle" fill="#064e3b" font-size="9">Ingested by insect;</text>
  <text x="206" y="68" text-anchor="middle" fill="#064e3b" font-size="9">alkaline pH solubilises</text>
  <text x="206" y="81" text-anchor="middle" fill="#064e3b" font-size="9">crystals → active toxin</text>

  <line x1="267" y1="55" x2="287" y2="55" stroke="#059669" stroke-width="1.6" marker-end="url(#bta-arr2)"/>

  <rect x="290" y="20" width="122" height="70" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="351" y="40" text-anchor="middle" fill="#92400e" font-size="10" font-weight="700">3. Binds Midgut</text>
  <text x="351" y="55" text-anchor="middle" fill="#78350f" font-size="9">Active toxin binds to</text>
  <text x="351" y="68" text-anchor="middle" fill="#78350f" font-size="9">midgut epithelial cell</text>
  <text x="351" y="81" text-anchor="middle" fill="#78350f" font-size="9">surface receptors</text>

  <line x1="412" y1="55" x2="432" y2="55" stroke="#059669" stroke-width="1.6" marker-end="url(#bta-arr2)"/>

  <rect x="435" y="20" width="114" height="70" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="492" y="40" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">4. Pores &amp; Lysis</text>
  <text x="492" y="55" text-anchor="middle" fill="#7f1d1d" font-size="9">Creates pores → cell</text>
  <text x="492" y="68" text-anchor="middle" fill="#7f1d1d" font-size="9">swelling and lysis</text>

  <line x1="549" y1="55" x2="569" y2="55" stroke="#059669" stroke-width="1.6" marker-end="url(#bta-arr2)"/>

  <rect x="572" y="20" width="100" height="70" rx="6" fill="#1e293b"/>
  <text x="622" y="48" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">5. Insect Death</text>
  <text x="622" y="64" text-anchor="middle" fill="#cbd5e1" font-size="8.8">Stops feeding</text>
  <text x="622" y="76" text-anchor="middle" fill="#cbd5e1" font-size="8.8">and dies</text>
</svg><div class="cap">Fig 1. Mechanism of action of Bt toxin inside the insect midgut. Solubilisation requires <strong>alkaline pH</strong>, NOT acidic pH.</div></div>`}

${MATRIX('Specific <em>cry</em> Genes &amp; Target Insect Groups (NEET Must-Memorise)', [
  ['Gene', 'Target Pest', 'Crop Example', 'Insect Order'],
  ['<strong>cryIAc</strong>', 'Cotton bollworms', 'Bt cotton', 'Lepidopterans'],
  ['<strong>cryIIAb</strong>', 'Cotton bollworms', 'Bt cotton', 'Lepidopterans'],
  ['<strong>cryIAb</strong>', 'Corn borer', 'Bt corn / maize', 'Lepidopterans'],
])}

${C('Bt toxin is insect-group specific: <strong>Lepidopterans</strong> (tobacco budworm, armyworm), <strong>Coleopterans</strong> (beetles), and <strong>Dipterans</strong> (flies, mosquitoes).')}
${trap('<strong>NEET 2024 Trap!</strong> Statements claiming the inactive protoxin converts to active toxin due to <em>acidic pH</em> of the insect gut are <strong>FALSE</strong>. It is the <strong>alkaline pH</strong> of the insect gut that solubilises the crystals.')}

<h4 style="margin:10px 0 4px;font-size:13px;">B. Pest-Resistant Plants via RNA Interference (RNAi)</h4>
${C('The nematode <em>Meloidogyne incognita</em> infects the roots of <strong>tobacco plants</strong> and causes a great reduction in yield. <strong>RNA interference (RNAi)</strong> takes place in <strong>all eukaryotic organisms</strong> as a method of <strong>cellular defence</strong>. It involves silencing a specific mRNA due to a complementary <strong>dsRNA (double-stranded RNA)</strong> molecule that binds to and prevents translation of the mRNA.')}

${`<div class="diag"><svg viewBox="0 0 680 125" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="bta-arr3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="142" height="75" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="79" y="40" text-anchor="middle" fill="#1e40af" font-size="10" font-weight="700">1. Agrobacterium Vector</text>
  <text x="79" y="55" text-anchor="middle" fill="#1e3a8a" font-size="9">Introduces nematode-</text>
  <text x="79" y="68" text-anchor="middle" fill="#1e3a8a" font-size="9">specific genes into</text>
  <text x="79" y="81" text-anchor="middle" fill="#1e3a8a" font-size="9">tobacco host plant</text>

  <line x1="150" y1="57" x2="174" y2="57" stroke="#2563eb" stroke-width="1.6" marker-end="url(#bta-arr3)"/>

  <rect x="177" y="20" width="142" height="75" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="248" y="40" text-anchor="middle" fill="#065f46" font-size="10" font-weight="700">2. Sense + Antisense RNA</text>
  <text x="248" y="55" text-anchor="middle" fill="#064e3b" font-size="9">Both strands produced;</text>
  <text x="248" y="68" text-anchor="middle" fill="#064e3b" font-size="9">complementary so they</text>
  <text x="248" y="81" text-anchor="middle" fill="#064e3b" font-size="9">form dsRNA</text>

  <line x1="319" y1="57" x2="343" y2="57" stroke="#2563eb" stroke-width="1.6" marker-end="url(#bta-arr3)"/>

  <rect x="346" y="20" width="148" height="75" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="420" y="40" text-anchor="middle" fill="#92400e" font-size="10" font-weight="700">3. mRNA Silencing</text>
  <text x="420" y="55" text-anchor="middle" fill="#78350f" font-size="9">Initiates RNAi in nematode;</text>
  <text x="420" y="68" text-anchor="middle" fill="#78350f" font-size="9">specific mRNA silenced</text>
  <text x="420" y="81" text-anchor="middle" fill="#78350f" font-size="9">(translation blocked)</text>

  <line x1="494" y1="57" x2="518" y2="57" stroke="#2563eb" stroke-width="1.6" marker-end="url(#bta-arr3)"/>

  <rect x="521" y="20" width="150" height="75" rx="6" fill="#1e293b"/>
  <text x="596" y="46" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">4. Plant Protected</text>
  <text x="596" y="62" text-anchor="middle" fill="#cbd5e1" font-size="9">M. incognita cannot</text>
  <text x="596" y="75" text-anchor="middle" fill="#cbd5e1" font-size="9">survive in transgenic root</text>
</svg><div class="cap">Fig 2. RNA interference (RNAi) pathway protecting transgenic tobacco against the root-knot nematode <em>Meloidogyne incognita</em>.</div></div>`}

${NCERT('Source of complementary dsRNA can be an infection by viruses having RNA genomes or mobile genetic elements (transposons) that replicate via an RNA intermediate.')}

<h3 data-sec="Biotechnology in Medicine">2. Biotechnology in Medicine</h3>
${C('About <strong>30 recombinant therapeutics</strong> have been approved for human use worldwide; <strong>12 of these</strong> are currently marketed in India. Unlike proteins isolated from non-human sources, recombinant therapeutics do <strong>not</strong> induce unwanted immunological responses.')}

<h4 style="margin:10px 0 4px;font-size:13px;">A. Genetically Engineered Insulin (Humulin — Eli Lilly, 1983)</h4>
${C('Insulin used for diabetes was earlier extracted from the pancreas of slaughtered cattle and pigs, which caused allergies in some patients. Human insulin consists of two short polypeptide chains: <strong>Chain A</strong> and <strong>Chain B</strong>, linked together by <strong>disulphide bridges</strong>. In mammals (including humans), insulin is synthesised as a <strong>pro-hormone</strong> containing an extra stretch called the <strong>C-peptide</strong>, which is absent in mature insulin and removed during maturation.')}

${`<div class="diag"><svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="bta-arr4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="14" y="16" width="210" height="106" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="119" y="34" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">Pro-insulin (Immature)</text>
  <rect x="34" y="46" width="120" height="18" rx="4" fill="#2563eb"/>
  <text x="94" y="59" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">A-peptide</text>
  <rect x="34" y="82" width="120" height="18" rx="4" fill="#059669"/>
  <text x="94" y="95" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">B-peptide</text>
  <path d="M154,55 C195,55 195,91 154,91" fill="none" stroke="#dc2626" stroke-width="5"/>
  <text x="197" y="76" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">C</text>
  <line x1="65" y1="64" x2="65" y2="82" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="120" y1="64" x2="120" y2="82" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="92" y="76" text-anchor="middle" fill="#0f172a" font-size="8">-S-S-</text>
  <text x="119" y="114" text-anchor="middle" fill="#78350f" font-size="8.5">Extra C-peptide present</text>

  <line x1="224" y1="69" x2="266" y2="69" stroke="#475569" stroke-width="1.8" marker-end="url(#bta-arr4)"/>
  <text x="245" y="59" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="700">Cleavage</text>

  <rect x="270" y="16" width="190" height="106" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="365" y="34" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700">Mature Insulin (Active)</text>
  <rect x="295" y="46" width="120" height="18" rx="4" fill="#2563eb"/>
  <text x="355" y="59" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">A-peptide</text>
  <rect x="295" y="82" width="120" height="18" rx="4" fill="#059669"/>
  <text x="355" y="95" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">B-peptide</text>
  <line x1="326" y1="64" x2="326" y2="82" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="381" y1="64" x2="381" y2="82" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="353" y="76" text-anchor="middle" fill="#0f172a" font-size="8">-S-S-</text>
  <path d="M430,86 C446,86 446,104 430,104" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="3,2"/>
  <text x="365" y="114" text-anchor="middle" fill="#064e3b" font-size="8.5">Free C-peptide removed</text>

  <rect x="478" y="16" width="192" height="106" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="574" y="34" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Eli Lilly (1983) Method</text>
  <text x="574" y="54" text-anchor="middle" fill="#1e3a8a" font-size="9">DNA for A &amp; B chains put</text>
  <text x="574" y="68" text-anchor="middle" fill="#1e3a8a" font-size="9">in separate E. coli plasmids</text>
  <text x="574" y="84" text-anchor="middle" fill="#1e3a8a" font-size="9">Chains extracted &amp; combined</text>
  <text x="574" y="98" text-anchor="middle" fill="#1e3a8a" font-size="9">via disulphide (-S-S-) bonds</text>
  <text x="574" y="114" text-anchor="middle" fill="#1e40af" font-size="8.5" font-weight="700">No C-peptide in rDNA insulin!</text>
</svg><div class="cap">Fig 3. Maturation of pro-insulin to active insulin and Eli Lilly's recombinant Humulin synthesis in <em>E. coli</em>.</div></div>`}

${key('Insulin <strong>cannot be given orally</strong> to diabetic patients because it is a <strong>protein/peptide hormone</strong> that gets digested (degraded by proteases) in the gastrointestinal tract (NEET 2025 PYQ).')}
${trap('Mature rDNA insulin made by Eli Lilly does <strong>NOT</strong> contain the C-peptide. A and B chains were produced separately in <em>E. coli</em> and joined by creating disulphide bonds.')}

<h4 style="margin:10px 0 4px;font-size:13px;">B. Gene Therapy — Adenosine Deaminase (ADA) Deficiency</h4>
${C('First clinical gene therapy was given in <strong>1990</strong> to a <strong>4-year-old girl</strong> with <strong>ADA deficiency</strong> (Adenosine Deaminase). This enzyme is crucial for the <strong>immune system</strong> to function; its deficiency causes SCID (Severe Combined Immunodeficiency). Caused by deletion of the gene for ADA.')}

${`<div class="diag"><svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="bta-arr5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="136" height="72" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
  <text x="76" y="42" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">1. Patient Lymphocytes</text>
  <text x="76" y="57" text-anchor="middle" fill="#475569" font-size="8.8">Isolated from blood &amp;</text>
  <text x="76" y="70" text-anchor="middle" fill="#475569" font-size="8.8">grown in culture</text>

  <line x1="144" y1="56" x2="168" y2="56" stroke="#dc2626" stroke-width="1.6" marker-end="url(#bta-arr5)"/>

  <rect x="171" y="20" width="150" height="72" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="246" y="42" text-anchor="middle" fill="#1e40af" font-size="9.8" font-weight="700">2. Retroviral Vector</text>
  <text x="246" y="57" text-anchor="middle" fill="#1e3a8a" font-size="8.8">Functional ADA cDNA</text>
  <text x="246" y="70" text-anchor="middle" fill="#1e3a8a" font-size="8.8">introduced into cells</text>

  <line x1="321" y1="56" x2="345" y2="56" stroke="#dc2626" stroke-width="1.6" marker-end="url(#bta-arr5)"/>

  <rect x="348" y="20" width="150" height="72" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="423" y="42" text-anchor="middle" fill="#065f46" font-size="9.8" font-weight="700">3. Return to Patient</text>
  <text x="423" y="57" text-anchor="middle" fill="#064e3b" font-size="8.8">Engineered lymphocytes</text>
  <text x="423" y="70" text-anchor="middle" fill="#064e3b" font-size="8.8">infused back into body</text>

  <line x1="498" y1="56" x2="522" y2="56" stroke="#dc2626" stroke-width="1.6" marker-end="url(#bta-arr5)"/>

  <rect x="525" y="20" width="146" height="72" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="598" y="40" text-anchor="middle" fill="#991b1b" font-size="9.8" font-weight="700">4. Not Immortal!</text>
  <text x="598" y="55" text-anchor="middle" fill="#7f1d1d" font-size="8.8">Requires periodic</text>
  <text x="598" y="68" text-anchor="middle" fill="#7f1d1d" font-size="8.8">infusion of cells</text>
  <text x="598" y="81" text-anchor="middle" fill="#7f1d1d" font-size="8.3">(Permanent = embryo stage)</text>
</svg><div class="cap">Fig 4. Ex vivo gene therapy for ADA deficiency. Permanent cure is possible only if the gene is introduced into marrow cells at early <strong>embryonic stages</strong>.</div></div>`}

${C('Alternative treatments: <strong>Bone marrow transplantation</strong> (in some children) and <strong>Enzyme Replacement Therapy (ERT)</strong> where functional ADA is injected — both are <strong>not completely curative</strong>.')}

<h4 style="margin:10px 0 4px;font-size:13px;">C. Molecular Diagnosis (Early Detection)</h4>
${C('Conventional methods (<strong>serum and urine analysis</strong>) do <strong>not</strong> allow early detection of diseases because pathogens are already at high concentration when symptoms appear. Three rDNA/molecular tools enable early diagnosis:')}

${`<div class="diag"><svg viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="10" y="10" width="320" height="114" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="170" y="29" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">PCR (Polymerase Chain Reaction)</text>
  <rect x="28" y="42" width="76" height="32" rx="4" fill="#ffffff" stroke="#2563eb"/>
  <text x="66" y="62" text-anchor="middle" fill="#1e3a8a" font-size="9">Minute DNA</text>
  <text x="120" y="62" text-anchor="middle" fill="#2563eb" font-size="14" font-weight="700">→</text>
  <rect x="136" y="42" width="84" height="32" rx="4" fill="#dbeafe" stroke="#2563eb"/>
  <text x="178" y="56" text-anchor="middle" fill="#1e3a8a" font-size="8.8">Denature →</text>
  <text x="178" y="68" text-anchor="middle" fill="#1e3a8a" font-size="8.8">Anneal → Extend</text>
  <text x="235" y="62" text-anchor="middle" fill="#2563eb" font-size="14" font-weight="700">→</text>
  <rect x="250" y="42" width="66" height="32" rx="4" fill="#1e40af"/>
  <text x="283" y="56" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Millions</text>
  <text x="283" y="67" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">of copies</text>
  <text x="170" y="96" text-anchor="middle" fill="#1e3a8a" font-size="9">Detects HIV in suspected AIDS patients &amp;</text>
  <text x="170" y="109" text-anchor="middle" fill="#1e3a8a" font-size="9">gene mutations in suspected cancer patients</text>

  <rect x="350" y="10" width="320" height="114" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="510" y="29" text-anchor="middle" fill="#9d174d" font-size="11" font-weight="700">ELISA (Enzyme-Linked Immunosorbent Assay)</text>
  <rect x="368" y="42" width="76" height="32" rx="4" fill="#ffffff" stroke="#db2777"/>
  <text x="406" y="56" text-anchor="middle" fill="#831843" font-size="8.8">Antigen /</text>
  <text x="406" y="67" text-anchor="middle" fill="#831843" font-size="8.8">Antibody</text>
  <text x="460" y="62" text-anchor="middle" fill="#db2777" font-size="14" font-weight="700">→</text>
  <rect x="476" y="42" width="84" height="32" rx="4" fill="#fce7f3" stroke="#db2777"/>
  <text x="518" y="56" text-anchor="middle" fill="#831843" font-size="8.8">Enzyme-linked</text>
  <text x="518" y="68" text-anchor="middle" fill="#831843" font-size="8.8">binding complex</text>
  <text x="575" y="62" text-anchor="middle" fill="#db2777" font-size="14" font-weight="700">→</text>
  <rect x="590" y="42" width="66" height="32" rx="4" fill="#9d174d"/>
  <text x="623" y="56" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">Colour</text>
  <text x="623" y="67" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">signal</text>
  <text x="510" y="96" text-anchor="middle" fill="#831843" font-size="9">Principle: Antigen–Antibody interaction</text>
  <text x="510" y="109" text-anchor="middle" fill="#831843" font-size="9">Detects presence of pathogen proteins or Ab</text>
</svg><div class="cap">Fig 5. Comparison of PCR (nucleic acid amplification) and ELISA (antigen–antibody interaction) in early molecular diagnosis.</div></div>`}

${bento(
  span(6, F('Radioactive Probe + Autoradiography', '$\\text{ssDNA/ssRNA probe}^* + \\text{target}$', 'Mutated gene will NOT hybridise with normal probe → absent on photographic film')),
  span(6, F('Early Diagnosis Tools', '$\\text{PCR, ELISA, rDNA Probes}$', 'Conventional serum/urine analysis = late detection (NOT early)')),
)}

<h3 data-sec="Transgenic Animals">3. Transgenic Animals</h3>
${C('Animals that have had their DNA manipulated to possess and express an extra (foreign) gene. Over <strong>95%</strong> of all existing transgenic animals are <strong>mice</strong>.')}

${MATRIX('Five Major Purposes of Transgenic Animals (NCERT)', [
  ['Purpose', 'Key Detail / Example'],
  ['<strong>1. Normal physiology &amp; development</strong>', 'Study how genes are regulated (e.g., complex factors like Insulin-like Growth Factor).'],
  ['<strong>2. Study of disease</strong>', 'Transgenic models exist for <strong>cancer, cystic fibrosis, rheumatoid arthritis, and Alzheimer’s</strong>.'],
  ['<strong>3. Biological products</strong>', '<strong>$\\alpha$-1-antitrypsin</strong> to treat <strong>emphysema</strong>; <strong>Rosie</strong> (first transgenic cow, 1997) produced human protein-enriched milk (<strong>2.4 g/L</strong>) with <strong>human $\\alpha$-lactalbumin</strong> (more balanced for human babies).'],
  ['<strong>4. Vaccine safety</strong>', 'Transgenic mice tested for safety of <strong>polio vaccine</strong> before human use (replacing monkeys).'],
  ['<strong>5. Chemical safety testing</strong>', 'Toxicity testing: transgenic animals made more sensitive to toxic substances → faster results with less material.'],
])}

<h3 data-sec="Ethical Issues &amp; Biopiracy">4. Ethical Issues, GEAC &amp; Biopiracy</h3>
${bento(
  span(6, DEF('GEAC', '<strong>Genetic Engineering Approval Committee</strong> — Indian government organisation that makes decisions regarding the validity of GM research and the safety of introducing GM-organisms for public services.')),
  span(6, DEF('Biopiracy', 'Use of bio-resources by multinational companies and other organisations <strong>without proper authorisation</strong> from the countries and people concerned, without compensatory payment.')),
)}

${PTS('Famous Indian Biopiracy Cases (High-Yield)', [
  '<strong>Basmati Rice (1997)</strong>: An American company got patent rights on Basmati rice through the US Patent and Trademark Office, claiming a "new" variety actually derived from Indian farmers’ varieties (India has <strong>27 documented varieties</strong> of Basmati; ~2,00,000 varieties of rice total).',
  '<strong>Turmeric &amp; Neem</strong>: Attempts were also made by foreign firms to patent uses and products based on Indian traditional herbal medicines like turmeric and neem.',
  '<strong>Indian Patents Bill (2nd Amendment)</strong>: Takes such issues into consideration, including patent terms, emergency provisions, and research &amp; development initiatives.',
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. NEET 2025 — Oral Insulin', 'Why can’t insulin be given orally to diabetic patients?', 'Insulin is a <strong>protein (polypeptide) hormone</strong>; if administered orally, it is broken down/digested by proteolytic enzymes in the human gastrointestinal tract before reaching the bloodstream.')}
${ex('2. NEET 2025 — Eli Lilly Host Organism', 'Which genetically engineered organism was used by Eli Lilly (1983) to prepare human insulin?', '<strong><em>Escherichia coli</em></strong> (<em>E. coli</em>). Two DNA sequences corresponding to A and B chains were introduced into separate plasmids of <em>E. coli</em>.')}
${ex('3. NEET 2024 — Match the Following', 'Match: (A) α-1-antitrypsin, (B) Cry IAb, (C) Cry IAc, (D) Enzyme replacement therapy.', '<strong>A → Emphysema</strong> (transgenic biological product); <strong>B → Corn borer</strong>; <strong>C → Cotton bollworm</strong>; <strong>D → ADA deficiency</strong>.')}
${ex('4. NEET 2024 — Bt Toxin Statements', 'Statement I: Bt toxins are insect group specific and coded by <em>cry IAc</em>. Statement II: Inactive protoxin becomes active due to <em>acidic pH</em> of insect gut. Correct?', '<strong>Statement I is correct, Statement II is incorrect.</strong> Conversion from inactive protoxin to active toxin happens in the <strong>alkaline pH</strong> of the insect gut.')}
${ex('5. NEET 2022 — ADA Gene Therapy', 'Why does an ADA-deficient patient require periodic infusion of genetically engineered lymphocytes?', 'Because <strong>genetically engineered lymphocytes are not immortal</strong> (they have a finite lifespan). A permanent cure requires gene introduction into bone marrow cells at early <strong>embryonic stages</strong>.')}
${ex('6. NEET 2021 — Cancer Probe Detection', 'Why can a radioactive probe detect a mutated gene in cancer by autoradiography?', 'A single-stranded probe complementary to the normal gene <strong>will NOT hybridise with the mutated gene</strong>, so the clone carrying the mutated gene does <strong>not</strong> appear on the photographic film.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the exam hall', [
  '<strong>cryIAc + cryIIAb</strong> = cotton bollworms; <strong>cryIAb</strong> = corn borer.',
  'Bt protoxin activation = <strong>alkaline pH</strong> of insect gut (never acidic!).',
  'RNAi = cellular defence in <strong>all eukaryotes</strong>; tobacco root nematode = <strong><em>Meloidogyne incognita</em></strong>.',
  'Mature insulin = A + B chains linked by <strong>disulphide bridges</strong> (<strong>NO C-peptide</strong>).',
  'First gene therapy (1990) = 4-year-old girl, <strong>ADA deficiency</strong> (SCID); vector = <strong>retrovirus</strong>.',
  'Early diagnosis = <strong>PCR, ELISA, rDNA probes</strong> (NOT serum/urine analysis).',
  '<strong>Rosie (1997)</strong> = human α-lactalbumin (2.4 g/L); <strong>α-1-antitrypsin</strong> = emphysema; >95% transgenic animals = <strong>mice</strong>.',
  '<strong>GEAC</strong> = Genetic Engineering Approval Committee; Basmati = <strong>27 documented varieties</strong> in India.',
])}
{{CTA}}`
