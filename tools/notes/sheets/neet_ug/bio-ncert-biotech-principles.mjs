import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield NEET UG revision of Biotechnology: Principles and Processes — rDNA tools, restriction enzymes, cloning vectors (pBR322, Ti plasmid), host transformation, DNA isolation, PCR, bioreactors, and downstream processing.',
  refs: ['NCERT Class 12 Biology, Ch. 11 (Biotechnology: Principles and Processes)', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'rDNA Tools (Restriction Enzymes, Ligases, Gel Electrophoresis, Cloning Vectors, Competent Host) · rDNA Processes (DNA Isolation, Cutting, PCR, Insertion, Culturing, Bioreactors, Downstream Processing)',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['PYQs (2017–25)', '11 tagged (7 tools, 4 processes)'],
  ['Weightage', '2–3 Qs / year (8–12 marks)'],
  ['Core Focus', 'pBR322 map, EcoRI, blue-white, EtBr, bioreactors'],
  ['Top Traps', 'Blue = non-recombinant; PvuII is in rop, not ampR/tetR'],
])}

${MAP('Big-Picture rDNA Technology Workflow', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <defs>
    <marker id="bp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="8" y="28" width="76" height="52" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.3"/>
  <text x="46" y="49" text-anchor="middle" font-weight="700" fill="#312e81">1. Isolation</text>
  <text x="46" y="64" text-anchor="middle" font-size="8.5" fill="#475569">Chilled EtOH</text>
  <line x1="84" y1="54" x2="100" y2="54" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#bp-arr)"/>

  <rect x="102" y="28" width="78" height="52" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="141" y="49" text-anchor="middle" font-weight="700" fill="#064e3b">2. Cutting</text>
  <text x="141" y="64" text-anchor="middle" font-size="8.5" fill="#475569">Same RE</text>
  <line x1="180" y1="54" x2="196" y2="54" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#bp-arr)"/>

  <rect x="198" y="28" width="80" height="52" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.3"/>
  <text x="238" y="49" text-anchor="middle" font-weight="700" fill="#7c2d12">3. Gel &amp; Elute</text>
  <text x="238" y="64" text-anchor="middle" font-size="8.5" fill="#475569">EtBr + UV</text>
  <line x1="278" y1="54" x2="294" y2="54" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#bp-arr)"/>

  <rect x="296" y="28" width="74" height="52" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="333" y="49" text-anchor="middle" font-weight="700" fill="#7f1d1d">4. PCR</text>
  <text x="333" y="64" text-anchor="middle" font-size="8.5" fill="#475569">Taq Pol</text>
  <line x1="370" y1="54" x2="386" y2="54" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#bp-arr)"/>

  <rect x="388" y="28" width="82" height="52" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="429" y="49" text-anchor="middle" font-weight="700" fill="#4c1d95">5. Ligation</text>
  <text x="429" y="64" text-anchor="middle" font-size="8.5" fill="#475569">DNA ligase</text>
  <line x1="470" y1="54" x2="486" y2="54" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#bp-arr)"/>

  <rect x="488" y="28" width="84" height="52" rx="6" fill="#ecfeff" stroke="#0891b2" stroke-width="1.3"/>
  <text x="530" y="49" text-anchor="middle" font-weight="700" fill="#164e63">6. Host &amp; Select</text>
  <text x="530" y="64" text-anchor="middle" font-size="8.5" fill="#475569">pBR322 / B-W</text>
  <line x1="572" y1="54" x2="588" y2="54" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#bp-arr)"/>

  <rect x="590" y="28" width="82" height="52" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="631" y="49" text-anchor="middle" font-weight="700" fill="#713f12">7. Bioreactor</text>
  <text x="631" y="64" text-anchor="middle" font-size="8.5" fill="#475569">&amp; Downstream</text>

  <text x="340" y="102" text-anchor="middle" font-size="9" fill="#64748b">First rDNA molecule (1972): Stanley Cohen &amp; Herbert Boyer — antibiotic resistance gene linked to Salmonella typhimurium plasmid</text>
</svg>`, 'End-to-end NCERT sequence from pure DNA isolation to commercial downstream-processed product.')}

<h3 data-sec="1. Principles & Core Tools of rDNA">1. Principles &amp; Core Tools of rDNA</h3>
${C('Modern biotechnology rests on two core techniques: <strong>Genetic engineering</strong> (altering chemistry of DNA/RNA and introducing into host to change phenotype) and <strong>Bioprocess engineering</strong> (maintaining sterile, microbial-contamination-free ambience to grow only the desired microbe/eukaryotic cell in large quantities).')}

${DEF('Three Basic Steps in Genetically Modifying an Organism', '1. Identification of DNA with desirable genes · 2. Introduction of the identified DNA into the host · 3. Maintenance of introduced DNA in the host and transfer to its progeny.')}

${T(['Tool / Organism', 'Role in Biotechnology', 'NCERT High-Yield Detail'], [
  ['Restriction enzymes', 'Molecular scissors — cut DNA at specific sites', 'Type II used in rDNA; >900 isolated from >230 bacterial strains'],
  ['DNA ligase', 'Molecular glue — joins DNA fragments', 'Forms phosphodiester bonds between sticky or blunt ends'],
  ['Cloning vectors', 'Carry foreign DNA into host cell', 'Plasmids (pBR322, Ti), bacteriophages, retroviruses'],
  ['Competent host', 'Receives &amp; replicates rDNA', 'Usually <em>E. coli</em> made competent with divalent Ca<sup>2+</sup>'],
  ['<em>Salmonella typhimurium</em>', 'First rDNA plasmid source (1972)', 'Cohen &amp; Boyer linked antibiotic resistance gene to its native plasmid'],
  ['<em>Thermus aquaticus</em>', 'Source of <em>Taq</em> DNA polymerase', 'Thermostable enzyme active at 72°C during PCR extension'],
  ['<em>Agrobacterium tumefaciens</em>', 'Natural genetic engineer of dicots', 'Carries Ti (Tumor Inducing) plasmid; transfers T-DNA'],
  ['<em>Bacillus thuringiensis</em>', 'Source of <em>Bt</em> cry proteins', 'Forms insecticidal crystal proteins (not a cloning vector)'],
])}

<h3 data-sec="2. Restriction Enzymes & Palindromes">2. Restriction Enzymes &amp; Palindromes</h3>
${C('Restriction enzymes belong to the class <strong>nucleases</strong>: <strong>exonucleases</strong> remove nucleotides from the ends of DNA, whereas <strong>endonucleases</strong> cut at specific positions <em>within</em> the DNA. The first restriction endonuclease discovered was <strong>Hind II</strong> (isolated from <em>Haemophilus influenzae</em>), which always cuts a specific <strong>6 base-pair</strong> recognition sequence.')}

${bento(
  span(6, F('EcoRI Naming Convention', '$\\text{E}\\;\\text{co}\\;\\text{R}\\;\\text{I}$', 'E = genus (Escherichia), co = species (coli), R = strain (RY13), I = order of isolation')),
  span(6, F('EcoRI Palindrome (5′→3′)', '$5^{\\prime}\\text{-G}^{\\downarrow}\\text{AATTC-}3^{\\prime}$', 'Reads identically on both strands in 5′→3′ direction; cuts between G and A'))
)}

<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <rect x="10" y="10" width="660" height="135" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="30" text-anchor="middle" font-weight="700" fill="#1e293b" font-size="11">EcoRI Action: Palindromic Recognition Site &amp; Sticky Ends Formation</text>

  <!-- Before cut -->
  <text x="115" y="52" text-anchor="middle" font-weight="600" fill="#475569">Intact dsDNA (6 bp palindrome)</text>
  <rect x="35" y="60" width="160" height="24" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1"/>
  <text x="115" y="76" text-anchor="middle" font-family="monospace" font-size="12" fill="#312e81">5' - G ↓ A A T T C - 3'</text>
  <rect x="35" y="88" width="160" height="24" rx="4" fill="#ecfdf5" stroke="#059669" stroke-width="1"/>
  <text x="115" y="104" text-anchor="middle" font-family="monospace" font-size="12" fill="#064e3b">3' - C   T T A A ↑ G - 5'</text>
  <text x="115" y="128" text-anchor="middle" font-size="9" fill="#64748b">Cuts slightly away from centre</text>

  <!-- Arrow -->
  <line x1="210" y1="86" x2="265" y2="86" stroke="#dc2626" stroke-width="1.8"/>
  <polygon points="265,81 275,86 265,91" fill="#dc2626"/>
  <text x="240" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">EcoRI</text>

  <!-- After cut: Left fragment -->
  <text x="395" y="52" text-anchor="middle" font-weight="600" fill="#475569">Sticky (Cohesive) Ends</text>
  <rect x="290" y="60" width="60" height="24" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1"/>
  <text x="320" y="76" text-anchor="middle" font-family="monospace" font-size="12" fill="#312e81">5' - G</text>
  <rect x="290" y="88" width="128" height="24" rx="4" fill="#ecfdf5" stroke="#059669" stroke-width="1"/>
  <text x="354" y="104" text-anchor="middle" font-family="monospace" font-size="12" fill="#064e3b">3' - C T T A A</text>

  <!-- After cut: Right fragment -->
  <rect x="435" y="60" width="128" height="24" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1"/>
  <text x="499" y="76" text-anchor="middle" font-family="monospace" font-size="12" fill="#312e81">A A T T C - 3'</text>
  <rect x="503" y="88" width="60" height="24" rx="4" fill="#ecfdf5" stroke="#059669" stroke-width="1"/>
  <text x="533" y="104" text-anchor="middle" font-family="monospace" font-size="12" fill="#064e3b">G - 5'</text>

  <!-- H-bond hint -->
  <text x="430" y="128" text-anchor="middle" font-size="9" fill="#059669" font-weight="600">5'-AATT-3' overhangs form H-bonds with complementary ends → DNA ligase seals backbone</text>

  <!-- Ligase note -->
  <rect x="580" y="60" width="76" height="52" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <text x="618" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">DNA Ligase</text>
  <text x="618" y="96" text-anchor="middle" font-size="8" fill="#78350f">Phosphodiester</text>
  <text x="618" y="106" text-anchor="middle" font-size="8" fill="#78350f">bond</text>
</svg>

${VS('Sticky Ends vs Blunt Ends', [
  ['How produced', 'Staggered cut slightly away from centre of palindrome', 'Cut directly at the exact centre of palindrome'],
  ['Overhangs', 'Single-stranded 5′ or 3′ overhangs present', 'No overhangs (flush ends)'],
  ['Ligation ease', 'Easy — H-bonds form between complementary bases', 'Difficult — requires higher ligase concentration'],
  ['Example enzyme', '<em>EcoRI</em>, <em>BamHI</em>, <em>HindIII</em>', '<em>SmaI</em>, <em>EcoRV</em>'],
])}

${trap('Always cut BOTH the <strong>vector DNA</strong> and the <strong>foreign (source) DNA</strong> with the <strong>same restriction enzyme</strong> so they produce identical complementary sticky ends capable of joining via DNA ligase.')}

<h3 data-sec="3. Agarose Gel Electrophoresis & Elution">3. Agarose Gel Electrophoresis &amp; Elution</h3>
${C('After digestion with a restriction enzyme, DNA fragments are separated by size through a natural polymer matrix — <strong>agarose</strong> (extracted from sea weeds). Since DNA is <strong>negatively charged</strong> (due to phosphate backbone), it migrates toward the <strong>anode (+)</strong> under an electric field.')}

<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10">
  <rect x="10" y="10" width="660" height="130" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="29" text-anchor="middle" font-weight="700" fill="#1e293b" font-size="11">Agarose Gel Electrophoresis: Size-Based Separation of DNA Fragments</text>

  <!-- Gel slab -->
  <rect x="100" y="42" width="440" height="72" rx="4" fill="#1e1b4b" stroke="#312e81" stroke-width="1.5"/>

  <!-- Electrodes -->
  <text x="68" y="82" text-anchor="middle" font-weight="700" font-size="14" fill="#dc2626">– (Cathode)</text>
  <text x="585" y="82" text-anchor="middle" font-weight="700" font-size="14" fill="#059669">+ (Anode)</text>

  <!-- Wells -->
  <rect x="118" y="48" width="12" height="18" fill="#94a3b8"/>
  <rect x="118" y="72" width="12" height="18" fill="#94a3b8"/>
  <rect x="118" y="94" width="12" height="15" fill="#94a3b8"/>
  <text x="124" y="128" text-anchor="middle" font-size="8.5" fill="#475569">Wells (sample loaded)</text>

  <!-- Lane 1: Undigested -->
  <rect x="165" y="51" width="12" height="13" rx="1" fill="#f97316"/>
  <text x="205" y="61" font-size="8" fill="#e2e8f0">Undigested (largest)</text>

  <!-- Lane 2: Digested fragments -->
  <rect x="200" y="74" width="10" height="14" rx="1" fill="#fb923c"/>
  <rect x="275" y="74" width="8" height="14" rx="1" fill="#fb923c"/>
  <rect x="355" y="74" width="6" height="14" rx="1" fill="#fb923c"/>
  <rect x="445" y="74" width="5" height="14" rx="1" fill="#f97316"/>
  <rect x="505" y="74" width="4" height="14" rx="1" fill="#f97316"/>

  <!-- Migration arrow -->
  <line x1="150" y1="126" x2="510" y2="126" stroke="#4f46e5" stroke-width="1.4"/>
  <polygon points="510,122 520,126 510,130" fill="#4f46e5"/>
  <text x="330" y="137" text-anchor="middle" font-size="9" fill="#312e81">Direction of migration: smaller fragments travel farther toward anode (+)</text>

  <!-- Labels inside bottom -->
  <text x="485" y="106" text-anchor="middle" font-size="8" fill="#fed7aa">Smallest DNA</text>
  <text x="205" y="106" text-anchor="middle" font-size="8" fill="#fed7aa">Largest DNA</text>
</svg>

${STEPS('Visualisation &amp; Elution (High-Yield NEET Line)', [
  'DNA fragments are <strong>invisible</strong> in visible light without staining.',
  'Stain the gel with <strong>Ethidium bromide (EtBr)</strong> (intercalating dye).',
  'Expose to <strong>UV radiation</strong> → DNA appears as <strong>bright orange-coloured bands</strong>.',
  '<strong>Elution:</strong> Cut out the separated DNA bands from the agarose gel and extract them from the gel piece for ligation.',
])}

${NCERT('“You cannot see pure DNA fragments in the visible light and without staining… bright orange coloured bands of DNA in an ethidium bromide stained gel exposed to UV light.”')}

<h3 data-sec="4. Cloning Vectors & pBR322 Map">4. Cloning Vectors &amp; pBR322 Map</h3>
${C('A cloning vector must have four essential features to function inside a host cell: <strong>(1) Origin of replication (<em>ori</em>)</strong> — controls both initiation of replication and copy number; <strong>(2) Selectable marker</strong> — identifies and eliminates non-transformants (e.g., <em>amp<sup>R</sup></em>, <em>tet<sup>R</sup></em>, <em>cam<sup>R</sup></em>, <em>kan<sup>R</sup></em>); <strong>(3) Cloning sites</strong> — ideally a single recognition site per restriction enzyme to avoid fragmenting the vector; <strong>(4) Small size / vectors for cloning genes in plants &amp; animals</strong>.')}

<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9.5">
  <rect x="10" y="6" width="660" height="202" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="25" text-anchor="middle" font-weight="700" fill="#1e293b" font-size="11.5">E. coli Cloning Vector pBR322 (Bolivar &amp; Rodriguez)</text>

  <!-- Main plasmid circle -->
  <circle cx="340" cy="112" r="68" fill="none" stroke="#475569" stroke-width="8"/>

  <!-- ampR arc (left-upper) -->
  <path d="M 276 90 A 68 68 0 0 1 306 54" fill="none" stroke="#2563eb" stroke-width="10"/>
  <text x="275" y="72" text-anchor="end" font-weight="700" fill="#1d4ed8">ampR</text>
  <line x1="258" y1="88" x2="278" y2="88" stroke="#1e293b" stroke-width="1.2"/>
  <text x="254" y="91" text-anchor="end" font-weight="600" fill="#1e293b">Pvu I</text>
  <line x1="274" y1="62" x2="294" y2="62" stroke="#1e293b" stroke-width="1.2"/>
  <text x="270" y="65" text-anchor="end" font-weight="600" fill="#1e293b">Pst I</text>

  <!-- tetR arc (right-upper) -->
  <path d="M 374 54 A 68 68 0 0 1 404 134" fill="none" stroke="#dc2626" stroke-width="10"/>
  <text x="415" y="96" text-anchor="start" font-weight="700" fill="#b91c1c">tetR</text>
  <line x1="398" y1="76" x2="418" y2="76" stroke="#1e293b" stroke-width="1.2"/>
  <text x="422" y="79" text-anchor="start" font-weight="600" fill="#1e293b">BamH I</text>
  <line x1="404" y1="118" x2="424" y2="118" stroke="#1e293b" stroke-width="1.2"/>
  <text x="428" y="121" text-anchor="start" font-weight="600" fill="#1e293b">Sal I</text>

  <!-- Top MCS sites: EcoRI, ClaI, HindIII -->
  <line x1="316" y1="46" x2="316" y2="33" stroke="#059669" stroke-width="1.3"/>
  <text x="310" y="39" text-anchor="end" font-weight="600" fill="#065f46">EcoR I</text>
  <line x1="340" y1="44" x2="340" y2="32" stroke="#059669" stroke-width="1.3"/>
  <text x="340" y="42" dy="-11" text-anchor="middle" font-size="8.5" font-weight="600" fill="#065f46">Cla I</text>
  <line x1="362" y1="46" x2="362" y2="33" stroke="#059669" stroke-width="1.3"/>
  <text x="368" y="39" text-anchor="start" font-weight="600" fill="#065f46">Hind III</text>

  <!-- ori (bottom-left) -->
  <path d="M 278 140 A 68 68 0 0 0 322 178" fill="none" stroke="#7c3aed" stroke-width="10"/>
  <text x="276" y="168" text-anchor="end" font-weight="700" fill="#5b21b6">ori</text>
  <text x="276" y="180" text-anchor="end" font-size="8" fill="#64748b">(copy number)</text>

  <!-- rop (bottom-right) -->
  <path d="M 358 178 A 68 68 0 0 0 398 146" fill="none" stroke="#d97706" stroke-width="10"/>
  <text x="404" y="166" text-anchor="start" font-weight="700" fill="#92400e">rop</text>
  <line x1="382" y1="168" x2="400" y2="180" stroke="#1e293b" stroke-width="1.2"/>
  <text x="404" y="185" text-anchor="start" font-weight="600" fill="#1e293b">Pvu II</text>

  <!-- Centre label -->
  <text x="340" y="108" text-anchor="middle" font-weight="700" font-size="13" fill="#0f172a">pBR322</text>
  <text x="340" y="122" text-anchor="middle" font-size="8.5" fill="#64748b">~4.36 kb</text>

  <!-- Side summary boxes -->
  <rect x="24" y="112" width="150" height="44" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1"/>
  <text x="99" y="128" text-anchor="middle" font-weight="700" font-size="8.5" fill="#1d4ed8">Insert at BamHI (tetR)</text>
  <text x="99" y="140" text-anchor="middle" font-size="8" fill="#334155">Recomb: ampR + / tetS –</text>
  <text x="99" y="150" text-anchor="middle" font-size="8" fill="#334155">Non-recomb: ampR + / tetR +</text>

  <rect x="506" y="112" width="150" height="44" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1"/>
  <text x="581" y="128" text-anchor="middle" font-weight="700" font-size="8.5" fill="#b91c1c">Insert at PstI / PvuI (ampR)</text>
  <text x="581" y="140" text-anchor="middle" font-size="8" fill="#334155">Recomb: ampS – / tetR +</text>
  <text x="581" y="150" text-anchor="middle" font-size="8" fill="#334155">rop = proteins for replication</text>
</svg>

${VS('Insertional Inactivation: Antibiotic vs Blue-White Screening', [
  ['Principle', 'Alien DNA inserted inside <em>amp<sup>R</sup></em> or <em>tet<sup>R</sup></em> gene inactivates resistance', 'Alien DNA inserted within coding sequence of <strong>β-galactosidase</strong> gene'],
  ['Screening method', 'Cumbersome — requires simultaneous plating on two different antibiotic plates', 'Simple one-step screening using a chromogenic substrate (X-gal)'],
  ['Non-recombinant', 'Grows on BOTH ampicillin and tetracycline media', 'Functional enzyme → produces <strong>BLUE colonies</strong>'],
  ['Recombinant', 'Grows on intact antibiotic, dies on inactivated antibiotic medium', 'No enzyme (insertional inactivation) → produces <strong>WHITE colonies</strong>'],
])}

${key('<strong>Vectors for Plants &amp; Animals:</strong> <strong>Ti plasmid</strong> (<em>Tumor Inducing</em> plasmid) of <em>Agrobacterium tumefaciens</em> is disarmed and used to deliver genes into <strong>dicot plants</strong>. <strong>Retroviruses</strong> are disarmed and used to deliver desirable genes into <strong>animal cells</strong>.')}
${trap('<strong>NEET 2025 Trap:</strong> If alien DNA is inserted at the <strong>EcoRI</strong> site of pBR322, it is <em>outside</em> both <em>amp<sup>R</sup></em> and <em>tet<sup>R</sup></em>, so antibiotic resistance is NOT inactivated. And in blue-white screening, <strong>WHITE colonies are recombinant</strong> (have the DNA insert), while <strong>BLUE colonies are non-recombinant</strong>.')}

<h3 data-sec="5. Competent Host & Gene Transfer Methods">5. Competent Host &amp; Gene Transfer Methods</h3>
${C('Because DNA is a <strong>hydrophilic</strong> molecule, it cannot pass directly through cell membranes. Bacterial cells are made <strong>competent</strong> to take up DNA using divalent cations such as <strong>calcium (Ca<sup>2+</sup>)</strong>.')}

${MATRIX(['Method', 'Target Cell Type', 'Exact Mechanism / Material', 'NEET High-Yield Fact'], [
  ['Heat Shock', 'Bacteria (<em>E. coli</em>)', 'Incubate on ice → brief <strong>42°C</strong> heat shock → back on ice', 'Enables uptake of rDNA after Ca<sup>2+</sup> treatment'],
  ['Micro-injection', 'Animal cells', 'rDNA directly injected into the <strong>nucleus</strong>', 'Uses fine glass micropipette'],
  ['Biolistics (Gene gun)', 'Plant cells', 'Cells bombarded with high-velocity microparticles coated with DNA', 'Microparticles made of <strong>gold or tungsten</strong>'],
  ['Disarmed pathogen', 'Plants &amp; animals', 'Pathogen vectors lose virulence, transfer desired DNA', 'Ti plasmid (dicots), Retrovirus (animals)'],
])}

<h3 data-sec="6. Isolation of DNA & PCR Amplification">6. Isolation of DNA &amp; PCR Amplification</h3>
${C('To obtain pure DNA from cells, membranes are broken open with specific enzymes: <strong>Lysozyme</strong> (bacteria), <strong>Cellulase</strong> (plant cells), and <strong>Chitinase</strong> (fungi). Macromolecules are removed using <strong>RNase</strong> (removes RNA) and <strong>protease</strong> (removes proteins). Purified DNA finally precipitates out as a collection of fine threads after adding <strong>chilled ethanol</strong> (spooling).')}

<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9.5">
  <rect x="10" y="6" width="660" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="25" text-anchor="middle" font-weight="700" fill="#1e293b" font-size="11.5">PCR (Polymerase Chain Reaction) — 3 Repeating Thermal Steps</text>

  <!-- Step 1: Denaturation -->
  <rect x="28" y="42" width="186" height="72" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="121" y="60" text-anchor="middle" font-weight="700" fill="#991b1b">1. Denaturation (~94°C)</text>
  <line x1="56" y1="74" x2="186" y2="74" stroke="#dc2626" stroke-width="2"/>
  <line x1="56" y1="86" x2="186" y2="86" stroke="#2563eb" stroke-width="2"/>
  <text x="121" y="103" text-anchor="middle" font-size="8.5" fill="#475569">H-bonds break → 2 ssDNA strands</text>

  <line x1="214" y1="78" x2="244" y2="78" stroke="#475569" stroke-width="1.5"/>
  <polygon points="244,74 252,78 244,82" fill="#475569"/>

  <!-- Step 2: Annealing -->
  <rect x="254" y="42" width="186" height="72" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="347" y="60" text-anchor="middle" font-weight="700" fill="#1e40af">2. Annealing (~50–60°C)</text>
  <line x1="278" y1="74" x2="416" y2="74" stroke="#dc2626" stroke-width="2"/>
  <rect x="284" y="77" width="36" height="4" fill="#059669"/>
  <line x1="278" y1="90" x2="416" y2="90" stroke="#2563eb" stroke-width="2"/>
  <rect x="374" y="83" width="36" height="4" fill="#059669"/>
  <text x="347" y="105" text-anchor="middle" font-size="8.5" fill="#475569">2 sets of primers bind 3′ ends</text>

  <line x1="440" y1="78" x2="466" y2="78" stroke="#475569" stroke-width="1.5"/>
  <polygon points="466,74 474,78 466,82" fill="#475569"/>

  <!-- Step 3: Extension -->
  <rect x="476" y="42" width="176" height="72" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="564" y="60" text-anchor="middle" font-weight="700" fill="#065f46">3. Extension (~72°C)</text>
  <line x1="498" y1="74" x2="628" y2="74" stroke="#dc2626" stroke-width="2"/>
  <line x1="498" y1="80" x2="620" y2="80" stroke="#059669" stroke-width="2" stroke-dasharray="5,2"/>
  <line x1="498" y1="90" x2="628" y2="90" stroke="#2563eb" stroke-width="2"/>
  <line x1="506" y1="84" x2="628" y2="84" stroke="#059669" stroke-width="2" stroke-dasharray="5,2"/>
  <text x="564" y="105" text-anchor="middle" font-size="8.5" fill="#475569">Taq pol + dNTPs extend DNA</text>

  <text x="340" y="131" text-anchor="middle" font-size="9" font-weight="600" fill="#312e81">After n cycles: 2ⁿ copies · After ~30 cycles: ~1 billion (10⁹) copies! (Taq polymerase from Thermus aquaticus)</text>
</svg>

<h3 data-sec="7. Bioreactors & Downstream Processing">7. Bioreactors &amp; Downstream Processing</h3>
${C('To produce large quantities of recombinant protein (<strong>100–1000 litres</strong>), cultures are grown in <strong>bioreactors</strong>. Optimal growth conditions are maintained continuously: temperature, pH, substrate, salts, vitamins, and oxygen. In a <strong>continuous culture system</strong>, used medium is drained from one side while fresh medium is added from the other, keeping cells in their physiologically most active <strong>log / exponential phase</strong>.')}

<svg viewBox="0 0 680 182" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="9.5">
  <rect x="10" y="6" width="660" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="195" y="25" text-anchor="middle" font-weight="700" fill="#1e293b" font-size="11">Simple Stirred-Tank Bioreactor</text>
  <text x="515" y="25" text-anchor="middle" font-weight="700" fill="#1e293b" font-size="11">Sparged Stirred-Tank Bioreactor</text>

  <!-- Left Tank: Simple -->
  <rect x="125" y="42" width="140" height="114" rx="18" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
  <!-- Liquid level -->
  <path d="M 127 80 L 263 80 L 263 138 Q 263 155 245 155 L 145 155 Q 127 155 127 138 Z" fill="#dbeafe" stroke="none"/>
  <!-- Motor -->
  <rect x="180" y="30" width="30" height="14" rx="3" fill="#475569"/>
  <!-- Shaft -->
  <line x1="195" y1="44" x2="195" y2="142" stroke="#334155" stroke-width="2.5"/>
  <!-- Foam breaker -->
  <rect x="172" y="66" width="46" height="6" rx="2" fill="#dc2626"/>
  <line x1="125" y1="69" x2="172" y2="69" stroke="#dc2626" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="120" y="72" text-anchor="end" font-size="8.5" font-weight="700" fill="#dc2626">Foam breaker</text>
  <!-- Flat bladed impeller -->
  <rect x="165" y="114" width="60" height="7" rx="2" fill="#059669"/>
  <line x1="125" y1="118" x2="165" y2="118" stroke="#059669" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="120" y="121" text-anchor="end" font-size="8.5" font-weight="700" fill="#065f46">Flat-bladed impeller</text>
  <!-- Acid/Base -->
  <text x="275" y="60" text-anchor="start" font-size="8.5" fill="#475569">Acid/base for pH</text>
  <text x="275" y="76" text-anchor="start" font-size="8.5" fill="#475569">Steam sterilization</text>
  <!-- Sampling port -->
  <line x1="265" y1="130" x2="282" y2="130" stroke="#475569" stroke-width="1.5"/>
  <text x="285" y="133" text-anchor="start" font-size="8.5" fill="#475569">Sampling port</text>
  <text x="195" y="168" text-anchor="middle" font-size="8" fill="#64748b">Cylindrical with curved base for even mixing</text>

  <!-- Right Tank: Sparged -->
  <rect x="445" y="42" width="140" height="114" rx="18" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <path d="M 447 80 L 583 80 L 583 138 Q 583 155 565 155 L 465 155 Q 447 155 447 138 Z" fill="#d1fae5" stroke="none"/>
  <!-- Sparger bubbles -->
  <circle cx="485" cy="136" r="3" fill="#fff" stroke="#059669" stroke-width="1"/>
  <circle cx="515" cy="126" r="4" fill="#fff" stroke="#059669" stroke-width="1"/>
  <circle cx="545" cy="134" r="3" fill="#fff" stroke="#059669" stroke-width="1"/>
  <circle cx="495" cy="108" r="3.5" fill="#fff" stroke="#059669" stroke-width="1"/>
  <circle cx="535" cy="102" r="4" fill="#fff" stroke="#059669" stroke-width="1"/>
  <circle cx="515" cy="90" r="3" fill="#fff" stroke="#059669" stroke-width="1"/>
  <!-- Sparger pipe -->
  <line x1="515" y1="156" x2="515" y2="144" stroke="#0f766e" stroke-width="3"/>
  <line x1="475" y1="144" x2="555" y2="144" stroke="#0f766e" stroke-width="3"/>
  <text x="594" y="102" text-anchor="start" font-size="8.5" font-weight="700" fill="#065f46">Increased O₂</text>
  <text x="594" y="114" text-anchor="start" font-size="8.5" fill="#475569">transfer area via</text>
  <text x="594" y="126" text-anchor="start" font-size="8.5" fill="#475569">sterile air bubbles</text>
  <text x="515" y="168" text-anchor="middle" font-size="8" fill="#64748b">Air sparger dramatically boosts O₂ availability</text>
</svg>

${DEF('Downstream Processing', 'Series of processes after biosynthesis — primarily <strong>separation and purification</strong> — before the product is ready for marketing. It includes formulation with suitable preservatives, thorough <strong>clinical trials</strong> (for drugs), and strict <strong>quality control testing</strong> (varies from product to product).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Blue-White Screening (NEET 2025 Q179)', 'Statement I: The blue coloured colonies have DNA insert in the plasmid and they are identified as recombinant colonies. Statement II: The white coloured colonies do not have DNA insert. Evaluate.', '<strong>Both Statement I and II are INCORRECT.</strong> Insertion of alien DNA into the β-galactosidase coding sequence causes <em>insertional inactivation</em>. Thus, <strong>recombinants form WHITE colonies</strong> (no functional enzyme), while <strong>non-recombinants form BLUE colonies</strong>.')}

${ex('2. Bioreactor Foam Breaker (NEET 2025 Q126)', 'Which part of a simple stirred-tank bioreactor sits just above the culture surface to prevent foaming during vigorous aeration?', '<strong>Foam breaker.</strong> Below it sits the flat-bladed impeller (for even mixing), and at the base/side are the sterile air sparger and sampling port.')}

${ex('3. pBR322 Insert at PstI (NEET 2021 Q142)', 'If a foreign gene is inserted at the <em>PstI</em> site within the <em>amp<sup>R</sup></em> gene of pBR322 and transformed into <em>E. coli</em>, what happens to the recombinant cells?', 'The <em>amp<sup>R</sup></em> gene is <strong>insertionally inactivated</strong>. Recombinant <em>E. coli</em> cells lose ampicillin resistance (cannot grow on ampicillin medium) but remain <strong>tetracycline resistant</strong> (grow on tetracycline medium).')}

${ex('4. Ti Plasmid &amp; Gene Gun (NEET 2024 Q163 / 2023 Q132)', '(a) What does "Ti plasmid" of <em>Agrobacterium tumefaciens</em> stand for? (b) Which metal microparticles are used in the gene gun (biolistics) method?', '(a) <strong>Tumor Inducing plasmid</strong> (transfers T-DNA into dicot plants). (b) <strong>Gold or tungsten</strong> microparticles coated with alien DNA.')}

${ex('5. Gel Electrophoresis Staining (NEET 2023 Q108)', 'Upon exposure to UV radiation, DNA fragments stained with ethidium bromide (EtBr) appear as:', '<strong>Bright orange-coloured bands.</strong> Pure DNA is invisible under visible light without EtBr staining.')}

${ex('6. Match Organisms to Biotech Use (NEET 2020 Q27)', 'Match: (a) <em>Bacillus thuringiensis</em>, (b) <em>Thermus aquaticus</em>, (c) <em>Agrobacterium tumefaciens</em>, (d) <em>Salmonella typhimurium</em>.', '<strong>(a) Cry proteins</strong> · <strong>(b) Thermostable DNA polymerase (<em>Taq</em>)</strong> · <strong>(c) Cloning vector (Ti plasmid)</strong> · <strong>(d) Construction of first rDNA molecule (Cohen &amp; Boyer, 1972)</strong>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into NEET', [
  '<strong>EcoRI palindrome:</strong> 5′-G↓AATTC-3′ / 3′-CTTAA↑G-5′ — cuts between G and A, leaves sticky ends.',
  '<strong>pBR322 sites:</strong> <em>amp<sup>R</sup></em> (PstI, PvuI) · <em>tet<sup>R</sup></em> (BamHI, SalI) · <em>rop</em> (PvuII) · top MCS (EcoRI, ClaI, HindIII).',
  '<strong>Blue-white rule:</strong> Blue = non-recombinant (intact β-gal) · White = recombinant (inactivated β-gal).',
  '<strong>Gel &amp; DNA isolation:</strong> Agarose (seaweed) · DNA moves to anode (+) · EtBr + UV = bright orange bands · Chilled ethanol precipitates DNA.',
  '<strong>Competent host:</strong> Ca<sup>2+</sup> + 42°C heat shock (bacteria) · Micro-injection (animals) · Gold/tungsten gene gun (plants).',
  '<strong>PCR steps:</strong> Denaturation (94°C) → Annealing (50–60°C) → Extension (72°C, <em>Taq</em> polymerase).',
  '<strong>Bioreactor &amp; downstream:</strong> Continuous culture maintains log phase · Foam breaker, impeller, sparger · Downstream = separation + purification + QC.',
])}

{{CTA}}`
