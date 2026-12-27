import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of DNA structure, packaging, classic experiments, replication, transcription, genetic code, translation, lac operon, HGP, and DNA fingerprinting.',
  refs: ['NCERT Class 12 Biology — Ch. 5 (Molecular Basis of Inheritance)', 'NEET UG PYQs (2017–2025)'],
  scope: 'DNA structure & Chargaff rule, nucleosome packaging, Griffith/Avery/Hershey-Chase/Meselson-Stahl, replication fork, prokaryotic vs eukaryotic transcription & processing, genetic code, tRNA & translation, lac operon, Human Genome Project, DNA fingerprinting',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '82 tagged (2017–2025) — one of the highest-yield Botany chapters'],
  ['Weightage', '26 Replication · 21 Transcription · 13 Translation · 10 Lac Operon · 7 HGP/FP · 5 DNA'],
  ['Focus', 'Match-the-following scientists/enzymes, template→mRNA polarity, exact NCERT numbers'],
  ['Traps', 'Template (3\'→5\') vs Coding (5\'→3\'), RNA Pol I/II/III products, Rho vs Sigma, Chr 1 vs Y'],
])}

${MAP('Big-Picture Concept Map: Central Dogma & Gene Regulation', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="mb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
    <marker id="mb-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Replication loop -->
  <path d="M 105 42 C 105 10, 155 10, 155 42" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#mb-arr-b)"/>
  <text x="130" y="14" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">Replication</text>
  <!-- Main boxes -->
  <rect x="65" y="46" width="130" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="130" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">DNA</text>
  <text x="130" y="81" text-anchor="middle" font-size="9" fill="#1e40af">Chargaff · Nucleosome</text>

  <line x1="197" y1="68" x2="262" y2="68" stroke="#475569" stroke-width="2" marker-end="url(#mb-arr)"/>
  <text x="230" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Transcription</text>
  <text x="230" y="83" text-anchor="middle" font-size="8.5" fill="#64748b">RNA Pol (σ / ρ)</text>

  <rect x="266" y="46" width="130" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="331" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">mRNA</text>
  <text x="331" y="81" text-anchor="middle" font-size="9" fill="#166534">Cap · Splice · Poly-A</text>

  <line x1="398" y1="68" x2="463" y2="68" stroke="#475569" stroke-width="2" marker-end="url(#mb-arr)"/>
  <text x="431" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Translation</text>
  <text x="431" y="83" text-anchor="middle" font-size="8.5" fill="#64748b">tRNA · Ribosome</text>

  <rect x="467" y="46" width="145" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="539" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Polypeptide</text>
  <text x="539" y="81" text-anchor="middle" font-size="9" fill="#92400e">Genetic Code (64 codons)</text>

  <!-- Bottom branch -->
  <line x1="130" y1="90" x2="130" y2="112" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="130" y1="112" x2="540" y2="112" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="331" y1="90" x2="331" y2="112" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="539" y1="90" x2="539" y2="112" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/>

  <rect x="40" y="116" width="180" height="30" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="130" y="135" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Experiments: Griffith · Avery · H-C · M-S</text>

  <rect x="242" y="116" width="178" height="30" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="331" y="135" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Regulation: Lac Operon (i-p-o-z-y-a)</text>

  <rect x="442" y="116" width="196" height="30" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
  <text x="540" y="135" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">HGP (3×10⁹ bp) · DNA Fingerprinting</text>
</svg>`, 'Central Dogma (Crick) plus reverse transcription in retroviruses (RNA → DNA via reverse transcriptase).')}

<h3 data-sec="DNA Structure & Packaging">1. DNA Structure, Chargaff's Rule & Packaging</h3>
${C('DNA is a long polymer of <strong>deoxyribonucleotides</strong>. Each nucleotide has three parts: a nitrogenous base (Purines: <strong>Adenine, Guanine</strong>; Pyrimidines: <strong>Cytosine, Thymine</strong> in DNA / <strong>Uracil</strong> in RNA), a pentose sugar (2-deoxyribose), and a phosphate group. The base joins the 1\' C of sugar via an <strong>N-glycosidic linkage</strong>; the phosphate joins the 5\' OH via a <strong>phosphoester linkage</strong>; consecutive nucleotides join via a <strong>3\'→5\' phosphodiester linkage</strong>.')}

${MAP('Watson–Crick B-DNA Double Helix (Antiparallel Right-Handed)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Strands -->
  <path d="M 55 45 C 125 115, 195 115, 265 45 C 335 115, 405 115, 475 45 C 545 115, 595 115, 625 65" fill="none" stroke="#2563eb" stroke-width="3.2"/>
  <path d="M 55 105 C 125 35, 195 35, 265 105 C 335 35, 405 35, 475 105 C 545 35, 595 35, 625 85" fill="none" stroke="#dc2626" stroke-width="3.2"/>
  <!-- Polarity labels -->
  <text x="38" y="49" font-size="11" font-weight="700" fill="#2563eb">5′</text>
  <text x="632" y="68" font-size="11" font-weight="700" fill="#2563eb">3′</text>
  <text x="38" y="109" font-size="11" font-weight="700" fill="#dc2626">3′</text>
  <text x="632" y="89" font-size="11" font-weight="700" fill="#dc2626">5′</text>
  <!-- Base pair rungs -->
  <line x1="125" y1="53" x2="125" y2="97" stroke="#475569" stroke-width="2"/>
  <text x="125" y="79" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a" dx="14">A=T</text>
  <line x1="160" y1="45" x2="160" y2="105" stroke="#475569" stroke-width="2"/>
  <line x1="195" y1="53" x2="195" y2="97" stroke="#475569" stroke-width="2"/>
  <text x="195" y="79" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a" dx="-15">G≡C</text>
  <line x1="335" y1="53" x2="335" y2="97" stroke="#475569" stroke-width="2"/>
  <line x1="370" y1="45" x2="370" y2="105" stroke="#475569" stroke-width="2"/>
  <line x1="405" y1="53" x2="405" y2="97" stroke="#475569" stroke-width="2"/>
  <line x1="545" y1="53" x2="545" y2="97" stroke="#475569" stroke-width="2"/>
  <line x1="580" y1="53" x2="580" y2="97" stroke="#475569" stroke-width="2"/>
  <!-- Pitch dimension -->
  <line x1="160" y1="22" x2="370" y2="22" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="160" y1="17" x2="160" y2="27" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="370" y1="17" x2="370" y2="27" stroke="#0f172a" stroke-width="1.4"/>
  <text x="265" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Pitch = 3.4 nm (10 bp/turn)</text>
  <!-- Rise & diameter -->
  <text x="265" y="140" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Rise between adjacent bp = 0.34 nm (3.4 Å)   ·   Uniform diameter ≈ 20 Å (2.0 nm)   ·   H-bonds: A=T (2), G≡C (3)</text>
</svg>`, 'Uniform purine–pyrimidine pairing keeps the helix diameter constant; stacking interactions + H-bonds confer stability.')}

${bento(
  span(6, F('Chargaff\'s Rule (dsDNA)', '$[A] = [T],\\quad [G] = [C]$', 'Hence $[A]+[G] = [T]+[C]$ (purines = pyrimidines)')),
  span(6, F('Base Ratio Constant', '$\\frac{A + G}{T + C} = 1$', 'Note: $(A+T)/(G+C)$ is constant for a species, not 1')),
  span(6, F('Length of DNA', '$L = (\\text{total bp}) \\times 0.34\\times 10^{-9}\\,\\text{m}$', 'Human diploid: $6.6\\times 10^9$ bp $\\approx 2.2\\,\\text{m}$')),
  span(6, F('E. coli DNA Length', '$4.6\\times 10^6\\,\\text{bp} \\times 0.34\\,\\text{nm} \\approx 1.36\\,\\text{mm}$', 'Cell size is only a few $\\mu$m → requires packaging')),
)}

${VS('Euchromatin vs Heterochromatin', ['Feature', 'Euchromatin', 'Heterochromatin'], [
  ['Packing', 'Loosely packed chromatin', 'Densely packed chromatin'],
  ['Staining', 'Lightly stained', 'Darkly stained'],
  ['Activity', 'Transcriptionally active', 'Transcriptionally inactive'],
])}

${NCERT('Histones are positively charged basic proteins rich in <strong>lysine</strong> and <strong>arginine</strong> (both carry positive charges in their side chains). Eight histone molecules (2 each of H2A, H2B, H3, H4) form a <strong>histone octamer</strong> wrapped by ~200 bp of negatively charged DNA to form a <strong>nucleosome</strong> ("beads-on-a-string" in chromatin). Higher-level packaging requires <strong>Non-Histone Chromosomal (NHC)</strong> proteins.')}
${trap('<strong>Chargaff\'s rule applies ONLY to double-stranded DNA.</strong> Single-stranded DNA (e.g., $\\phi\\times 174$ bacteriophage: 5386 nucleotides) or RNA viruses do NOT follow $A=T$ or $G=C$.')}

<h3 data-sec="Genetic Material & Replication">2. Search for Genetic Material & Semi-Conservative Replication</h3>
${MATRIX('Landmark Experiments', ['Experiment (Year)', 'Organism / Tool', 'Key Result / Proof'], [
  ['Griffith (1928)', '<i>Streptococcus pneumoniae</i> (S & R strains) in mice', 'Heat-killed S transformed live R → virulent S (<strong>Transforming Principle</strong>)'],
  ['Avery, MacLeod, McCarty (1933–44)', 'Biochemical purification + Protease, RNase, DNase', 'Only <strong>DNase</strong> inhibited transformation → DNA is genetic material'],
  ['Hershey & Chase (1952)', 'T2 bacteriophage + ³²P (DNA) & ³⁵S (protein)', '<strong>Unequivocal proof</strong> that DNA enters <i>E. coli</i>; ³⁵S stayed in supernatant'],
  ['Meselson & Stahl (1958)', '<i>E. coli</i> + ¹⁵N / ¹⁴N + CsCl density gradient', 'Proved <strong>semi-conservative</strong> DNA replication (1st gen: hybrid; 2nd gen: 50% hybrid, 50% light)'],
  ['Taylor et al. (1958)', '<i>Vicia faba</i> (faba bean) + ³H-thymidine', 'Proved semi-conservative replication in <strong>eukaryotic chromosomes</strong>'],
])}

${MAP('DNA Replication Fork (5′ → 3′ Polymerisation Only)', `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="mb-rf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="mb-rf2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
  </defs>
  <!-- Unwound template strands -->
  <path d="M 55 32 L 320 32 L 420 75 L 620 75" fill="none" stroke="#1e40af" stroke-width="2.8"/>
  <path d="M 55 130 L 320 130 L 420 87 L 620 87" fill="none" stroke="#1e40af" stroke-width="2.8"/>
  <text x="38" y="36" font-size="11" font-weight="700" fill="#1e40af">3′</text>
  <text x="628" y="79" font-size="11" font-weight="700" fill="#1e40af">5′</text>
  <text x="38" y="134" font-size="11" font-weight="700" fill="#1e40af">5′</text>
  <text x="628" y="92" font-size="11" font-weight="700" fill="#1e40af">3′</text>
  <!-- Helicase at fork -->
  <polygon points="415,65 445,81 415,97" fill="#fef08a" stroke="#ca8a04" stroke-width="1.6"/>
  <text x="462" y="62" font-size="9.5" font-weight="700" fill="#854d0e">Helicase (unwinds)</text>
  <!-- Leading strand (continuous 5'->3') -->
  <line x1="80" y1="48" x2="310" y2="48" stroke="#16a34a" stroke-width="3" marker-end="url(#mb-rf)"/>
  <text x="66" y="52" font-size="10" font-weight="700" fill="#16a34a">5′</text>
  <text x="316" y="52" font-size="10" font-weight="700" fill="#16a34a">3′</text>
  <text x="195" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Leading strand (continuous)</text>
  <!-- Lagging strand (Okazaki fragments 5'->3') -->
  <line x1="155" y1="112" x2="80" y2="112" stroke="#ea580c" stroke-width="3" marker-end="url(#mb-rf2)"/>
  <line x1="255" y1="112" x2="178" y2="112" stroke="#ea580c" stroke-width="3" marker-end="url(#mb-rf2)"/>
  <line x1="340" y1="112" x2="275" y2="112" stroke="#ea580c" stroke-width="3" marker-end="url(#mb-rf2)"/>
  <text x="348" y="116" font-size="10" font-weight="700" fill="#ea580c">5′</text>
  <text x="66" y="116" font-size="10" font-weight="700" fill="#ea580c">3′</text>
  <text x="210" y="99" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">Lagging strand: Okazaki fragments (joined by DNA ligase)</text>
  <!-- Footer -->
  <text x="340" y="154" text-anchor="middle" font-size="9.5" fill="#334155">Template polarity 3′→5′ = continuous synthesis · Template 5′→3′ = discontinuous synthesis · DNA Pol III adds dNTPs</text>
</svg>`, 'Dual role of dNTPs (deoxyribonucleoside triphosphates): (1) act as substrates, (2) provide energy via two terminal high-energy phosphates.')}

${key('<strong>Speed & Timing:</strong> <i>E. coli</i> replicates $4.6\\times 10^6$ bp in <strong>18 minutes</strong> (~<strong>2000 bp/sec</strong>). In eukaryotes, DNA replication occurs in the <strong>S-phase</strong> of cell cycle; a failure in cell division after DNA replication results in <strong>polyploidy</strong>.')}
${NCERT('In DNA-dependent DNA polymerase, catalysis occurs ONLY in the <strong>5\'→3\' direction</strong>. Origin of replication (<strong>ori</strong>) is the specific site where replication begins — essential for cloning vectors.')}

<h3 data-sec="Transcription">3. Transcription: Prokaryotes vs Eukaryotes</h3>
${C('Transcription is copying genetic information from <strong>one strand</strong> of DNA into RNA by <strong>DNA-dependent RNA polymerase</strong> (catalyses only in 5\'→3\' direction). Both strands are NOT copied because: (i) they would code for two different proteins with different amino acid sequences, and (ii) the two complementary RNA molecules would hybridise into <strong>dsRNA</strong>, preventing translation.')}

${MAP('Schematic Structure of a Transcription Unit', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Start site arrow -->
  <path d="M 185 32 L 185 16 L 222 16" fill="none" stroke="#16a34a" stroke-width="2"/>
  <polygon points="222,12 230,16 222,20" fill="#16a34a"/>
  <text x="235" y="19" font-size="9.5" font-weight="700" fill="#16a34a">+1 Transcription Start Site</text>
  <!-- Promoter -->
  <rect x="75" y="34" width="110" height="44" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="130" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Promoter</text>
  <!-- Structural Gene -->
  <rect x="185" y="34" width="310" height="44" rx="2" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="340" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Structural Gene</text>
  <!-- Terminator -->
  <rect x="495" y="34" width="110" height="44" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="550" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Terminator</text>
  <!-- Polarities -->
  <text x="64" y="45" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e40af">3′</text>
  <text x="616" y="45" font-size="10.5" font-weight="700" fill="#1e40af">5′</text>
  <text x="64" y="72" text-anchor="end" font-size="10.5" font-weight="700" fill="#475569">5′</text>
  <text x="616" y="72" font-size="10.5" font-weight="700" fill="#475569">3′</text>
  <!-- Labels below -->
  <text x="275" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Top: Template strand (3′→5′) — copied to mRNA</text>
  <text x="490" y="110" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">Bottom: Coding strand (5′→3′) — matches mRNA (T → U)</text>
</svg>`, 'Promoter is located upstream (5′ end of coding strand); terminator is located downstream (3′ end of coding strand).')}

${MATRIX('Prokaryotic vs Eukaryotic Transcription & RNA Polymerases', ['Polymerase / Feature', 'Location / Organism', 'Products & Notes'], [
  ['Single RNA Polymerase', 'Prokaryotes (<i>E. coli</i>)', 'Transcribes mRNA, tRNA, rRNA. Uses <strong>σ (sigma) factor</strong> for initiation & <strong>ρ (rho) factor</strong> for termination.'],
  ['RNA Polymerase I', 'Eukaryotes (nucleolus)', '<strong>rRNAs</strong> (28S, 18S, 5.8S)'],
  ['RNA Polymerase II', 'Eukaryotes (nucleoplasm)', 'Precursor of mRNA = <strong>hnRNA</strong> (heterogeneous nuclear RNA)'],
  ['RNA Polymerase III', 'Eukaryotes (nucleoplasm)', '<strong>tRNA</strong>, <strong>5srRNA</strong>, and <strong>snRNAs</strong> (small nuclear RNAs)'],
])}

${STEPS('Post-Transcriptional Processing of Eukaryotic hnRNA (in Nucleus)', [
  '<strong>Splicing:</strong> Removal of non-coding <strong>introns</strong> and joining of coding <strong>exons</strong> in defined order (mediated by spliceosome / snRNPs).',
  '<strong>5′ Capping:</strong> Unusual nucleotide <strong>methyl guanosine triphosphate (m⁷Gppp)</strong> is added to the 5′ end of hnRNA.',
  '<strong>3′ Tailing (Polyadenylation):</strong> <strong>200–300 adenylate residues</strong> are added at the 3′ end in a template-independent manner.',
  '<strong>Export:</strong> Fully processed hnRNA is now called <strong>mRNA</strong> and is transported out of the nucleus into the cytoplasm for translation.',
])}
${trap('In <strong>prokaryotes</strong>, mRNA does NOT require processing, and transcription + translation are <strong>coupled</strong> (occur in the same compartment, cytosol). In <strong>eukaryotes</strong>, splicing happens inside the nucleus <em>before</em> export to the cytoplasm.')}

<h3 data-sec="Genetic Code & Translation">4. Genetic Code, tRNA & Translation</h3>
${C('<strong>George Gamow</strong> proposed that the genetic code must be a <strong>triplet</strong> (4³ = 64 codons to code for 20 amino acids). <strong>Har Gobind Khorana</strong> synthesised defined RNA homopolymers/copolymers; <strong>Marshall Nirenberg</strong> used cell-free protein synthesis to decipher the code; <strong>Severo Ochoa</strong> discovered polynucleotide phosphorylase (template-independent RNA synthesis).')}

${bento(
  span(4, F('Total Codons', '$64$', '61 sense + 3 stop')),
  span(4, F('Stop Codons', '$\\text{UAA, UAG, UGA}$', 'No tRNA binds; release factors')),
  span(4, F('Start / Dual Codon', '$\\text{AUG}$', 'Codes for <strong>Methionine</strong> + initiates')),
)}

${PTS('Salient Features of Genetic Code', [
  '<strong>Triplet & Comma-less:</strong> Read in contiguous fashion with no punctuations.',
  '<strong>Unambiguous & Specific:</strong> One codon codes for only one amino acid.',
  '<strong>Degenerate:</strong> Some amino acids are coded by more than one codon (e.g., Leu, Ser, Arg have 6 codons).',
  '<strong>Nearly Universal:</strong> Same from bacteria to humans (exceptions: mitochondrial codons & some protozoans).',
])}

${MAP('tRNA — The Adapter Molecule (Cloverleaf 2D Model)', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Acceptor stem -->
  <line x1="322" y1="22" x2="322" y2="52" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="358" y1="22" x2="358" y2="52" stroke="#2563eb" stroke-width="2.5"/>
  <text x="315" y="20" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563eb">5′</text>
  <text x="366" y="18" font-size="9.5" font-weight="700" fill="#dc2626">3′-CCA (Amino acid site)</text>
  <!-- Left DHU loop -->
  <line x1="280" y1="62" x2="322" y2="52" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="280" y1="84" x2="322" y2="90" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="262" cy="73" r="19" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="262" y="76" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0369a1">DHU</text>
  <!-- Right TψC loop -->
  <line x1="400" y1="62" x2="358" y2="52" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="400" y1="84" x2="358" y2="90" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="418" cy="73" r="19" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="418" y="76" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0369a1">TψC</text>
  <!-- Anticodon loop -->
  <line x1="322" y1="90" x2="322" y2="112" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="358" y1="90" x2="358" y2="112" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="340" cy="118" r="19" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="340" y="121" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803d">UAC</text>
  <text x="470" y="120" font-size="9.5" font-weight="600" fill="#334155">Anticodon loop (reads mRNA codon antiparallel)</text>
  <!-- mRNA bar -->
  <line x1="255" y1="143" x2="425" y2="143" stroke="#d97706" stroke-width="2.8"/>
  <text x="247" y="146" text-anchor="end" font-size="9" font-weight="700" fill="#d97706">5′</text>
  <text x="433" y="146" font-size="9" font-weight="700" fill="#d97706">3′ mRNA (AUG)</text>
</svg>`, 'In 3D, tRNA looks like an inverted L. There are NO tRNAs for stop codons.')}

${STEPS('Translation Mechanism (Amino Acid Polymerisation)', [
  '<strong>Charging (Aminoacylation) of tRNA:</strong> Amino acid is activated with ATP and linked to its cognate tRNA by <i>aminoacyl-tRNA synthetase</i>.',
  '<strong>Initiation:</strong> Small ribosomal subunit binds mRNA at the start codon (<strong>AUG</strong>); initiator tRNA (Met) enters the <strong>P-site</strong>.',
  '<strong>Elongation:</strong> Ribosome moves codon-to-codon (5′→3′). Peptide bond is catalysed by <strong>23S rRNA (ribozyme)</strong> in bacteria (peptidyl transferase).',
  '<strong>Termination:</strong> A <strong>release factor</strong> binds the stop codon (UAA/UAG/UGA), releasing the completed polypeptide.',
])}
${NCERT('<strong>UTRs (Untranslated Regions)</strong> are present at both the 5′ end (before start codon) and the 3′ end (after stop codon) of mRNA. They are required for efficient translation.')}

<h3 data-sec="Lac Operon">5. Regulation of Gene Expression: The Lac Operon</h3>
${C('Elucidated by <strong>François Jacob</strong> and <strong>Jacques Monod</strong> (1961), the <i>lac</i> operon in <i>E. coli</i> is a classic example of <strong>negative inducible regulation</strong> controlling lactose catabolism. A very low level of expression of the lac operon must be present in the cell at all times (otherwise lactose/permease cannot enter the cell).')}

${MAP('Lac Operon: Switch OFF (No Lactose) vs Switch ON (Lactose Present)', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <!-- Top row: OFF -->
  <text x="20" y="22" font-size="10.5" font-weight="700" fill="#dc2626">In absence of inducer (Lactose) — SWITCH OFF (Repressed)</text>
  <rect x="20" y="32" width="60" height="32" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
  <text x="50" y="52" text-anchor="middle" font-size="11" font-weight="700">p</text>
  <rect x="82" y="32" width="60" height="32" rx="4" fill="#fde68a" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="112" y="52" text-anchor="middle" font-size="11" font-weight="700">i</text>
  <rect x="172" y="32" width="60" height="32" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
  <text x="202" y="52" text-anchor="middle" font-size="11" font-weight="700">p</text>
  <rect x="234" y="32" width="70" height="32" rx="4" fill="#fecaca" stroke="#dc2626" stroke-width="1.6"/>
  <text x="269" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">o (blocked)</text>
  <rect x="306" y="32" width="110" height="32" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="361" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">z (β-gal)</text>
  <rect x="418" y="32" width="110" height="32" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="473" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">y (permease)</text>
  <rect x="530" y="32" width="125" height="32" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="592" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">a (transacetylase)</text>
  <!-- Repressor arrow -->
  <path d="M 112 64 L 112 80 L 269 80 L 269 66" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <text x="190" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Repressor protein binds operator → blocks RNA Pol</text>

  <!-- Bottom row: ON -->
  <text x="20" y="118" font-size="10.5" font-weight="700" fill="#16a34a">In presence of inducer (Lactose / Allolactose) — SWITCH ON (Induced)</text>
  <rect x="20" y="128" width="60" height="32" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
  <text x="50" y="148" text-anchor="middle" font-size="11" font-weight="700">p</text>
  <rect x="82" y="128" width="60" height="32" rx="4" fill="#fde68a" stroke="#ca8a04" stroke-width="1.4"/>
  <text x="112" y="148" text-anchor="middle" font-size="11" font-weight="700">i</text>
  <rect x="172" y="128" width="60" height="32" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>
  <text x="202" y="148" text-anchor="middle" font-size="11" font-weight="700">p</text>
  <rect x="234" y="128" width="70" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="269" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">o (free)</text>
  <rect x="306" y="128" width="110" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="361" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">z → active</text>
  <rect x="418" y="128" width="110" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="473" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">y → active</text>
  <rect x="530" y="128" width="125" height="32" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="592" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">a → active</text>
  <text x="340" y="177" text-anchor="middle" font-size="9.2" font-weight="600" fill="#166534">Inducer binds & inactivates repressor → RNA Pol transcribes lac mRNA (polycistronic)</text>
</svg>`, 'i = inhibitor (constitutively expressed), z = β-galactosidase (hydrolyses lactose → glucose + galactose), y = permease, a = transacetylase.')}

<h3 data-sec="HGP & DNA Fingerprinting">6. Human Genome Project (HGP) & DNA Fingerprinting</h3>
${MATRIX('Salient Features of Human Genome Project (Exact NCERT Numbers)', ['Parameter', 'Value / Fact'], [
  ['Total nucleotide base pairs', '<strong>3164.7 million bp</strong> (approx. $3\\times 10^9$ bp)'],
  ['Total estimated genes', '<strong>~30,000 genes</strong> (much lower than 80,000–140,000 earlier estimate)'],
  ['Average gene size', '<strong>3000 bases</strong>'],
  ['Largest known human gene', '<strong>Dystrophin</strong> (2.4 million bases)'],
  ['Chromosome with MOST genes', '<strong>Chromosome 1</strong> (2968 genes)'],
  ['Chromosome with FEWEST genes', '<strong>Y chromosome</strong> (231 genes)'],
  ['Coding DNA %', '<strong>&lt;2%</strong> of the genome codes for proteins'],
  ['Identical DNA among humans', '<strong>99.9%</strong> identical; SNPs at ~1.4 million locations'],
  ['Vectors & Approaches', '<strong>BAC & YAC</strong> hosts; <strong>ESTs</strong> (Expressed Sequence Tags) vs <strong>Sequence Annotation</strong>'],
])}

${STEPS('DNA Fingerprinting (Alec Jeffreys — Uses VNTR / Mini-satellite)', [
  '<strong>Isolation of DNA</strong> from sample cells (blood, hair follicle, skin, semen).',
  '<strong>Digestion</strong> by restriction endonucleases into fragments.',
  '<strong>Agarose Gel Electrophoresis:</strong> Separates fragments by size — <strong>smaller fragments move farther toward the anode (+)</strong>, larger stay near wells.',
  '<strong>Southern Blotting:</strong> Transferring separated DNA fragments onto a synthetic membrane (nitrocellulose or nylon).',
  '<strong>Hybridisation</strong> using radiolabelled <strong>VNTR (Variable Number of Tandem Repeats)</strong> probe.',
  '<strong>Autoradiography:</strong> Detection of hybridised fragments as dark bands on X-ray film.',
])}

${key('<strong>High-Yield Biotech Overlap (2025 PYQs):</strong> <strong>PCR</strong> amplifies target DNA exponentially as $2^n$ copies after $n$ cycles. <strong>RNAi (RNA interference)</strong> silences specific mRNA via a complementary <strong>dsRNA</strong> molecule that prevents translation.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Template to mRNA Polarity (NEET 2024)',
  'Given template strand: <code>3\'-TACATGGCAAATATCCATTCA-5\'</code>. Find the RNA product.',
  'DNA-dependent RNA polymerase reads template 3\'→5\' and builds RNA <strong>5\'→3\'</strong> (A→U, T→A, G→C, C→G):<br/><strong>5\'-AUGUACCGUUUAUAGGUAAGU-3\'</strong>.')}

${ex('2. Scientist Match-the-Following (NEET 2024 & 2025)',
  'Match: (A) Griffith, (B) Hershey & Chase, (C) Meselson & Stahl, (D) Jacob & Monod.',
  'A → Transformation (<i>S. pneumoniae</i>); B → DNA as genetic material proof (T2 phage, ³²P/³⁵S); C → Semi-conservative replication (¹⁵N/¹⁴N); D → Lac operon.')}

${ex('3. Chargaff\'s Rule Calculation',
  'A double-stranded DNA molecule has 20% Adenine. Calculate the percentage of Cytosine.',
  'Since $[A]=[T]=20\\%$, $[A]+[T]=40\\%$. Remaining $[G]+[C]=60\\%$. Since $[G]=[C]$, <strong>Cytosine = 30%</strong>.')}

${ex('4. Termination & RNA Pol III (NEET 2024 & 2025)',
  'Which factor terminates prokaryotic transcription? Which polymerase makes tRNA & snRNA?',
  'Prokaryotic termination = <strong>Rho (ρ) factor</strong> (initiation = σ factor). tRNA, 5srRNA, snRNAs = <strong>RNA Polymerase III</strong>.')}

${ex('5. Chromosome Gene Count (NEET 2025)',
  'Which human chromosome has the highest number of genes, and which has the fewest?',
  'Highest: <strong>Chromosome 1 (2968 genes)</strong>. Fewest: <strong>Y chromosome (231 genes)</strong>.')}

${ex('6. Gel Electrophoresis Direction (NEET 2025)',
  'In an agarose gel electrophoresis setup, where are smaller DNA fragments observed?',
  'DNA is negatively charged and moves toward the <strong>anode (+)</strong>. <strong>Smaller fragments</strong> travel faster and are found near the anode; larger fragments stay near the wells.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'DNA = 2.2 m human (6.6 × 10⁹ bp), 1.36 mm <i>E. coli</i> (4.6 × 10⁶ bp), pitch 3.4 nm, rise 0.34 nm, 200 bp/nucleosome.',
  'Histones are basic & positively charged — rich in <strong>lysine</strong> and <strong>arginine</strong>.',
  'Euchromatin = loose, light-stained, active. Heterochromatin = dense, dark-stained, inactive.',
  'Replication is 5\'→3\' only; dNTPs act as substrate + energy source; Okazaki fragments on lagging strand.',
  'RNA Pol I = rRNA (28S, 18S, 5.8S); II = hnRNA; III = tRNA, 5srRNA, snRNA.',
  'Stop codons: UAA, UAG, UGA. Start/Met: AUG. Splicing removes introns, joins exons; 5′ m⁷Gppp cap; 3′ 200–300 A tail.',
  'Lac operon: <i>i</i> (repressor) → binds <i>o</i> (operator). Inducer = lactose/allolactose. <i>z</i>=β-gal, <i>y</i>=permease, <i>a</i>=transacetylase.',
  'HGP: 3164.7 Mb, ~30,000 genes, dystrophin 2.4 Mb, Chr 1 (2968), Chr Y (231), &lt;2% coding, 99.9% same, 1.4M SNPs.',
])}
{{CTA}}`
