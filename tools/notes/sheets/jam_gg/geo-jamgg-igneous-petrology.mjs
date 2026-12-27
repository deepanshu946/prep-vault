import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM GG revision sheet for Igneous Petrology: magma genesis & tectonic associations, Bowen reaction series, binary phase diagrams & lever rule NATs, trace-element partitioning, IUGS/QAPF classification, textures, and intrusive/extrusive field forms.',
  refs: ['J. D. Winter — Principles of Igneous and Metamorphic Petrology', 'IIT JAM Geology & Geophysics PYQs (2016–2026)'],
  scope: 'classification-texture (20 PYQs), magma-evolution (16 PYQs), genesis-associations (6 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '42 (2016–2026)'],
  ['Format', '22 MCQ · 6 MSQ · 14 NAT'],
  ['Top Focus', 'Classification/Texture (20) & Evolution (16)'],
  ['High-Yield NATs', 'Lever rule on T–X diagrams & Kd partitioning'],
])}

${MAP('Big-Picture Concept Map — Igneous Petrology', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <marker id="ig-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="144" height="108" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="80" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">1. Magma Genesis</text>
  <text x="80" y="61" text-anchor="middle" font-size="10" fill="#334155">Decompression melting</text>
  <text x="80" y="76" text-anchor="middle" font-size="10" fill="#334155">Flux (H₂O) melting</text>
  <text x="80" y="91" text-anchor="middle" font-size="10" fill="#334155">Heat transfer (anatexis)</text>
  <text x="80" y="109" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4338ca">6 PYQs · Tectonic Series</text>

  <line x1="152" y1="74" x2="176" y2="74" stroke="#475569" stroke-width="1.8" marker-end="url(#ig-map-arr)"/>

  <rect x="180" y="20" width="150" height="108" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="255" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">2. Magma Evolution</text>
  <text x="255" y="61" text-anchor="middle" font-size="10" fill="#334155">Bowen reaction series</text>
  <text x="255" y="76" text-anchor="middle" font-size="10" fill="#334155">Binary phase diagrams</text>
  <text x="255" y="91" text-anchor="middle" font-size="10" fill="#334155">Lever rule &amp; Kd traces</text>
  <text x="255" y="109" text-anchor="middle" font-size="9.5" font-weight="600" fill="#047857">16 PYQs · Heavy NATs</text>

  <line x1="330" y1="74" x2="354" y2="74" stroke="#475569" stroke-width="1.8" marker-end="url(#ig-map-arr)"/>

  <rect x="358" y="20" width="150" height="108" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="433" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">3. Classif. &amp; Texture</text>
  <text x="433" y="61" text-anchor="middle" font-size="10" fill="#334155">IUGS / QAPF &amp; Ultramafic</text>
  <text x="433" y="76" text-anchor="middle" font-size="10" fill="#334155">SiO₂ wt% &amp; color index</text>
  <text x="433" y="91" text-anchor="middle" font-size="10" fill="#334155">Porphyritic, ophitic, flow</text>
  <text x="433" y="109" text-anchor="middle" font-size="9.5" font-weight="600" fill="#c2410c">20 PYQs · Highest Yield</text>

  <line x1="508" y1="74" x2="532" y2="74" stroke="#475569" stroke-width="1.8" marker-end="url(#ig-map-arr)"/>

  <rect x="536" y="20" width="136" height="108" rx="10" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="604" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9d174d">4. Forms &amp; Bodies</text>
  <text x="604" y="61" text-anchor="middle" font-size="10" fill="#334155">Concordant: sill, laccolith</text>
  <text x="604" y="76" text-anchor="middle" font-size="10" fill="#334155">Discordant: dyke, batholith</text>
  <text x="604" y="91" text-anchor="middle" font-size="10" fill="#334155">Volcanic rocks &amp; cones</text>
  <text x="604" y="109" text-anchor="middle" font-size="9.5" font-weight="600" fill="#be185d">Field Geometry</text>
</svg>`, 'Flow from partial melting of the mantle/crust through crystallization & differentiation to observable rock classification, textures, and field bodies.')}

<h3 data-sec="Magma Generation &amp; Tectonic Associations">1. Magma Generation &amp; Tectonic Associations</h3>
${C('Magma forms by partial melting of the upper mantle (peridotite → basaltic melt) or lower/mid crust (granitic/rhyolitic melt). Under normal geothermal gradients the mantle is solid; three mechanisms push it across its solidus: <strong>decompression melting</strong> (adiabatic rise beneath mid-ocean ridges and mantle plumes), <strong>flux melting</strong> (addition of H₂O/CO₂ from a subducting slab lowers the solidus dramatically), and <strong>heat transfer</strong> (hot mafic magma underplating crust causing crustal anatexis).')}

${bento(
  span(4, F('Geothermal Condition', 'T &gt; T_{\\text{solidus}}', 'Partial melting produces melt fraction F &lt; 1')),
  span(4, F('Clapeyron Effect (Dry)', '\\frac{dT}{dP} &gt; 0', 'Lower P triggers decompression melting at MORB')),
  span(4, F('Water-Saturated Solidus', '\\Delta T_{\\text{solidus}} &lt; 0', 'Volatiles depress solidus in subduction zones')),
)}

${T(['Magma Series', 'Key Rocks / Chemistry', 'Diagnostic Tectonic Setting', 'JAM GG Clue'], [
  ['<strong>Tholeiitic</strong>', 'Fe-enriched trend; basalt–andesite–rhyolite; low K₂O; no early magnetite', 'Divergent oceanic margin (MORB) &amp; oceanic islands', 'Dry decompression melting; flat REE'],
  ['<strong>Calc-alkaline</strong>', 'No Fe-enrichment; hornblende/biotite common; basalt–andesite–dacite–rhyolite', 'Convergent plate margin (volcanic arcs / subduction)', 'Hydrous (H₂O-rich) flux melting; high Al₂O₃'],
  ['<strong>Alkaline</strong>', 'High Na₂O + K₂O; silica-undersaturated; alkali olivine basalt, phonolite, nephelinite', 'Oceanic intraplate (hotspots) &amp; continental rifts', 'Low degree (F &lt; 5%) deep partial melting'],
  ['<strong>Shoshonitic</strong>', 'Very high K₂O (K₂O/Na₂O ≈ 1); potassic basalt to trachyte/latite', 'Convergent margin close to back-arc / mature arcs', 'Late-stage arc or deep slab-derived fluids'],
])}

${key('<strong>Volcanic Arc Signature (2026 Q04 &amp; Q18):</strong> Convergent volcanic arcs are classically dominated by the <strong>calc-alkaline</strong> association: <em>basalt–andesite–dacite–rhyolite</em> (with andesite most characteristic of island/continental arcs).')}
${trap('Do NOT confuse <strong>alkaline series</strong> (oceanic intraplate / rift, low-degree melting) with <strong>calc-alkaline series</strong> (subduction / convergent margin). Similarly, <strong>shoshonite</strong> sits on the <em>back-arc / deep</em> side of a convergent margin, not at a divergent ridge.')}

<h3 data-sec="Magma Differentiation &amp; Bowen's Reaction Series">2. Magma Differentiation &amp; Bowen's Reaction Series</h3>
${C('Magmatic differentiation transforms a single parental basaltic magma into a spectrum of compositions (ultramafic cumulates → gabbro/basalt → diorite/andesite → granite/rhyolite). Major processes: <strong>fractional crystallization</strong> (crystal settling, filter pressing, flow segregation), <strong>assimilation / wall-rock contamination</strong> (AFC = Assimilation + Fractional Crystallization), <strong>magma mixing</strong>, and <strong>liquid immiscibility</strong> (e.g., sulfide–silicate, carbonatite–silicate).')}

<div style="margin:10px 0 8px">
<svg viewBox="0 0 680 264" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <defs>
    <linearGradient id="ig-temp" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ef4444"/>
      <stop offset="50%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
    <marker id="ig-bow-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Background bands -->
  <rect x="64" y="18" width="490" height="44" rx="4" fill="#fef2f2" opacity="0.85"/>
  <rect x="64" y="62" width="490" height="58" rx="4" fill="#fff7ed" opacity="0.85"/>
  <rect x="64" y="120" width="490" height="58" rx="4" fill="#fefce8" opacity="0.85"/>
  <rect x="64" y="178" width="490" height="72" rx="4" fill="#eff6ff" opacity="0.85"/>

  <!-- Temperature bar -->
  <rect x="26" y="24" width="14" height="218" rx="7" fill="url(#ig-temp)"/>
  <text x="33" y="15" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">~1200°C</text>
  <text x="33" y="258" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">~650°C</text>

  <!-- Band labels on right -->
  <text x="564" y="44" font-size="10.5" font-weight="700" fill="#991b1b">Ultramafic</text>
  <text x="564" y="56" font-size="9" fill="#64748b">SiO₂ &lt; 45%</text>
  <text x="564" y="91" font-size="10.5" font-weight="700" fill="#9a3412">Mafic (Basalt)</text>
  <text x="564" y="103" font-size="9" fill="#64748b">SiO₂ 45–52%</text>
  <text x="564" y="149" font-size="10.5" font-weight="700" fill="#854d0e">Intermediate</text>
  <text x="564" y="161" font-size="9" fill="#64748b">SiO₂ 52–63%</text>
  <text x="564" y="214" font-size="10.5" font-weight="700" fill="#1e40af">Felsic (Granite)</text>
  <text x="564" y="226" font-size="9" fill="#64748b">SiO₂ &gt; 63%</text>

  <!-- Branch titles -->
  <text x="195" y="13" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Discontinuous Branch (Fe-Mg)</text>
  <text x="430" y="13" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Continuous Branch (Plagioclase)</text>

  <!-- Discontinuous boxes -->
  <rect x="130" y="28" width="130" height="24" rx="5" fill="#fff" stroke="#dc2626" stroke-width="1.3"/>
  <text x="195" y="44" text-anchor="middle" font-size="10.5" font-weight="600" fill="#7f1d1d">Olivine (nesosilicate)</text>
  <line x1="195" y1="52" x2="195" y2="68" stroke="#475569" stroke-width="1.4" marker-end="url(#ig-bow-arr)"/>

  <rect x="130" y="72" width="130" height="24" rx="5" fill="#fff" stroke="#ea580c" stroke-width="1.3"/>
  <text x="195" y="88" text-anchor="middle" font-size="10.5" font-weight="600" fill="#7c2d12">Pyroxene (single chain)</text>
  <line x1="195" y1="96" x2="195" y2="112" stroke="#475569" stroke-width="1.4" marker-end="url(#ig-bow-arr)"/>

  <rect x="130" y="116" width="130" height="24" rx="5" fill="#fff" stroke="#d97706" stroke-width="1.3"/>
  <text x="195" y="132" text-anchor="middle" font-size="10.5" font-weight="600" fill="#78350f">Amphibole (double chain)</text>
  <line x1="195" y1="140" x2="195" y2="156" stroke="#475569" stroke-width="1.4" marker-end="url(#ig-bow-arr)"/>

  <rect x="130" y="160" width="130" height="24" rx="5" fill="#fff" stroke="#475569" stroke-width="1.3"/>
  <text x="195" y="176" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e293b">Biotite (sheet silicate)</text>

  <!-- Continuous wedge -->
  <polygon points="362,28 498,28 456,184 404,184" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="430" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">Ca-rich (An₁₀₀)</text>
  <text x="430" y="96" text-anchor="middle" font-size="9.5" fill="#0369a1">Bytownite → Labradorite</text>
  <text x="430" y="136" text-anchor="middle" font-size="9.5" fill="#0369a1">Andesine → Oligoclase</text>
  <text x="430" y="173" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">Na-rich (Ab₁₀₀)</text>

  <!-- Converging arrows -->
  <line x1="215" y1="184" x2="290" y2="202" stroke="#475569" stroke-width="1.4" marker-end="url(#ig-bow-arr)"/>
  <line x1="410" y1="184" x2="340" y2="202" stroke="#475569" stroke-width="1.4" marker-end="url(#ig-bow-arr)"/>

  <!-- Residual felsic minerals -->
  <rect x="235" y="200" width="160" height="20" rx="4" fill="#fff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="315" y="214" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">K-Feldspar (Orthoclase)</text>
  <rect x="235" y="224" width="160" height="18" rx="4" fill="#fff" stroke="#2563eb" stroke-width="1.2"/>
  <text x="315" y="236" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e3a8a">Muscovite → Quartz (SiO₂)</text>
</svg>
</div>

${NCERT('Early-crystallizing pair from a basaltic melt (2023 Q26): <strong>Olivine + Ca-rich Plagioclase (Anorthite/Bytownite)</strong>. Silicate polymerization increases steadily downward: isolated tetrahedra → single chain → double chain → sheet → 3D framework.')}

${VS('Fractional vs Equilibrium Crystallization', 'Equilibrium (Batch)', 'Crystals remain in continuous contact and react with the melt until solidification finishes; final rock bulk composition equals initial melt.', 'Fractional (Rayleigh)', 'Early crystals are physically removed (settled/zoned) from the melt; residual melt evolves rapidly toward SiO₂- and alkali-rich compositions.')}

<h3 data-sec="Binary Phase Diagrams &amp; Lever Rule">3. Binary Phase Diagrams &amp; Lever Rule (NAT Core)</h3>
${C('Nearly every IIT JAM GG NAT in igneous petrology tests reading an isobaric temperature–composition ($T$–$X$) phase diagram using the <strong>Gibbs Phase Rule</strong> and the <strong>Lever Rule</strong>. Always read the <em>horizontal tie-line</em> at the given temperature $T$: the phase fraction is proportional to the <em>opposite</em> segment of the tie-line!')}

${bento(
  span(4, F('Gibbs Phase Rule (Isobaric)', 'P + F = C + 1', 'At constant pressure P (typical T–X diagram)')),
  span(4, F('Lever Rule — Liquid Fraction', 'X_L = \\frac{X_S - X_0}{X_S - X_L^{\\text{comp}}}', 'Opposite arm / total tie-line length')),
  span(4, F('Lever Rule — Solid Fraction', 'X_S = \\frac{X_0 - X_L^{\\text{comp}}}{X_S - X_L^{\\text{comp}}}', 'Always check: X_L + X_S = 1')),
)}

<div style="margin:8px 0">
<svg viewBox="0 0 680 236" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <!-- Frame -->
  <rect x="64" y="18" width="540" height="178" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
  <!-- Shaded regions -->
  <polygon points="64,18 604,18 604,64 292,130 64,104" fill="#eff6ff" opacity="0.6"/>
  <polygon points="64,104 292,130 64,130" fill="#fef3c7" opacity="0.6"/>
  <polygon points="604,64 292,130 604,130" fill="#dcfce7" opacity="0.6"/>
  <rect x="64" y="130" width="540" height="66" fill="#f1f5f9" opacity="0.75"/>

  <!-- Liquidus curves -->
  <path d="M 64,104 Q 180,108 292,130" fill="none" stroke="#b45309" stroke-width="2.2"/>
  <path d="M 292,130 Q 450,90 604,64" fill="none" stroke="#15803d" stroke-width="2.2"/>
  <!-- Solidus / Eutectic line -->
  <line x1="64" y1="130" x2="604" y2="130" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>

  <!-- Tie-line example at T1 = 1400°C -->
  <line x1="418" y1="98" x2="604" y2="98" stroke="#4f46e5" stroke-width="1.8"/>
  <circle cx="418" cy="98" r="3.5" fill="#4f46e5"/>
  <circle cx="510" cy="98" r="3.8" fill="#dc2626"/>
  <circle cx="604" cy="98" r="3.5" fill="#15803d"/>
  <line x1="510" y1="98" x2="510" y2="196" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="510" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">P (bulk X₀)</text>
  <text x="412" y="92" text-anchor="end" font-size="9" font-weight="600" fill="#4f46e5">L₁</text>
  <text x="598" y="92" text-anchor="end" font-size="9" font-weight="600" fill="#15803d">S (100% An)</text>

  <!-- Eutectic point -->
  <circle cx="292" cy="130" r="4.5" fill="#dc2626"/>
  <text x="292" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Eutectic E (1274°C, 42% An)</text>

  <!-- Region labels -->
  <text x="334" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Liquid (L)</text>
  <text x="148" y="122" text-anchor="middle" font-size="10" font-weight="600" fill="#92400e">Di + L</text>
  <text x="525" y="122" text-anchor="middle" font-size="10" font-weight="600" fill="#166534">An + L</text>
  <text x="334" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Di + An (Solid)</text>

  <!-- Axes labels -->
  <text x="58" y="108" text-anchor="end" font-size="9.5" fill="#334155">1391°C</text>
  <text x="58" y="68" text-anchor="end" font-size="9.5" fill="#334155">1553°C</text>
  <text x="58" y="134" text-anchor="end" font-size="9.5" fill="#dc2626">1274°C</text>
  <text x="20" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a" transform="rotate(-90 20 108)">Temperature (°C)</text>

  <text x="64" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">100% Di</text>
  <text x="292" y="212" text-anchor="middle" font-size="9.5" fill="#334155">42% An</text>
  <text x="510" y="212" text-anchor="middle" font-size="9.5" fill="#dc2626">X₀</text>
  <text x="604" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">100% An</text>
  <text x="334" y="229" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Weight % Anorthite (Diopside–Anorthite Binary Eutectic)</text>
</svg>
</div>

${C('Below are the two other classic binary systems frequently tested in JAM GG: <strong>(a) Complete Solid Solution</strong> (Plagioclase: Albite–Anorthite) where crystals continuously change composition along the solidus, and <strong>(b) Incongruent Melting / Peritectic</strong> (Forsterite–Silica) where early-formed Forsterite reacts with SiO₂-rich melt at $P = 1557\,^\\circ\\text{C}$ to form Enstatite.')}

<div style="margin:8px 0">
<svg viewBox="0 0 680 226" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <!-- Panel A: Ab-An Solid Solution -->
  <text x="172" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(a) Solid Solution: Ab–An</text>
  <rect x="44" y="22" width="256" height="162" fill="#fff" stroke="#334155" stroke-width="1.4"/>
  <!-- Liquidus & Solidus lens -->
  <path d="M 44,142 Q 150,70 300,42" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 44,142 Q 205,126 300,42" fill="none" stroke="#dc2626" stroke-width="2"/>
  <!-- Tie line at 50% An melt -->
  <line x1="172" y1="86" x2="255" y2="86" stroke="#059669" stroke-width="1.6"/>
  <circle cx="172" cy="86" r="3" fill="#2563eb"/>
  <circle cx="255" cy="86" r="3" fill="#dc2626"/>
  <line x1="172" y1="86" x2="172" y2="184" stroke="#2563eb" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="255" y1="86" x2="255" y2="184" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="118" y="66" font-size="10.5" font-weight="700" fill="#1e3a8a">Liquid (L)</text>
  <text x="200" y="106" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">Plag + L</text>
  <text x="215" y="156" font-size="10.5" font-weight="700" fill="#991b1b">Plagioclase (ss)</text>
  <text x="44" y="198" text-anchor="middle" font-size="9" font-weight="600">Ab₁₀₀</text>
  <text x="172" y="198" text-anchor="middle" font-size="9" fill="#2563eb" font-weight="600">50%</text>
  <text x="255" y="198" text-anchor="middle" font-size="9" fill="#dc2626" font-weight="600">~85%</text>
  <text x="300" y="198" text-anchor="middle" font-size="9" font-weight="600">An₁₀₀</text>
  <text x="172" y="214" text-anchor="middle" font-size="9.5" fill="#334155">Mole % Anorthite</text>
  <text x="38" y="145" text-anchor="end" font-size="8.5" fill="#334155">1118°</text>
  <text x="38" y="45" text-anchor="end" font-size="8.5" fill="#334155">1553°</text>

  <!-- Panel B: Fo-SiO2 Peritectic -->
  <text x="514" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(b) Incongruent Melting: Fo–SiO₂</text>
  <rect x="378" y="22" width="268" height="162" fill="#fff" stroke="#334155" stroke-width="1.4"/>
  <!-- En vertical line -->
  <line x1="484" y1="90" x2="484" y2="184" stroke="#334155" stroke-width="1.5" stroke-dasharray="4,3"/>
  <!-- Liquidus curves -->
  <path d="M 378,34 Q 445,56 508,90" fill="none" stroke="#b45309" stroke-width="2"/>
  <path d="M 508,90 Q 528,100 546,112" fill="none" stroke="#059669" stroke-width="2"/>
  <path d="M 546,112 Q 600,66 646,42" fill="none" stroke="#6366f1" stroke-width="2"/>
  <!-- Peritectic and Eutectic horizontals -->
  <line x1="378" y1="90" x2="508" y2="90" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="484" y1="112" x2="646" y2="112" stroke="#4f46e5" stroke-width="1.4" stroke-dasharray="4,3"/>
  <circle cx="508" cy="90" r="3.5" fill="#dc2626"/>
  <circle cx="546" cy="112" r="3.5" fill="#4f46e5"/>
  <text x="512" y="83" font-size="8.5" font-weight="700" fill="#dc2626">P (1557°C)</text>
  <text x="546" y="126" text-anchor="middle" font-size="8.5" font-weight="700" fill="#4f46e5">E (1543°C)</text>
  <text x="415" y="78" font-size="8.5" font-weight="600" fill="#92400e">Fo + L</text>
  <text x="430" y="148" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">Fo + En</text>
  <text x="565" y="148" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">En + SiO₂</text>
  <text x="590" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Liquid (L)</text>
  <text x="378" y="198" text-anchor="middle" font-size="9" font-weight="600">Fo</text>
  <text x="484" y="198" text-anchor="middle" font-size="9" font-weight="600">En</text>
  <text x="646" y="198" text-anchor="middle" font-size="9" font-weight="600">SiO₂</text>
  <text x="514" y="214" text-anchor="middle" font-size="9.5" fill="#334155">Wt % SiO₂</text>
</svg>
</div>

<h3 data-sec="Trace Elements &amp; Partitioning">4. Trace Elements &amp; Partition Coefficient ($K_d$)</h3>
${C('Trace elements (&lt; 0.1 wt%) follow Henry\'s law during crystallization and melting. The <strong>Nernst partition coefficient</strong> ($K_d$ or $D$) quantifies whether an element prefers the solid crystal or the melt.')}

${bento(
  span(4, F('Partition Coefficient', 'K_d = \\frac{C_{\\text{mineral}}}{C_{\\text{melt}}}', 'K_d &gt; 1: compatible · K_d &lt; 1: incompatible')),
  span(4, F('Bulk Distribution Coeff.', 'D = \\sum_i X_i \\, K_{d,i}', 'Weighted sum over mineral modes X_i')),
  span(4, F('Batch Melting Equation', '\\frac{C_L}{C_0} = \\frac{1}{F + D(1-F)}', 'F = melt fraction; D = bulk coeff.')),
)}

${PTS('High-yield trace-element clues', [
  '<strong>Compatible elements</strong> ($K_d &gt; 1$): Ni, Cr, Co enter olivine &amp; pyroxene early; Sr enters plagioclase.',
  '<strong>Incompatible elements</strong> ($K_d &lt; 1$): Large Ion Lithophile Elements (LILE: K, Rb, Ba, Cs) and High Field Strength Elements (HFSE: Zr, Nb, Ti, Ta, Th, U) stay in the melt.',
  '<strong>Europium (Eu) anomaly</strong>: Plagioclase preferentially incorporates $\\text{Eu}^{2+}$; a <em>negative Eu anomaly</em> indicates plagioclase fractionation or retention in the source.',
])}

<h3 data-sec="IUGS / QAPF Classification &amp; Ultramafic Rocks">5. IUGS / QAPF Classification &amp; Ultramafic Rocks</h3>
${C('The IUGS scheme classifies phaneritic (coarse-grained) igneous rocks by <strong>modal mineral volume %</strong>. Use <strong>QAPF</strong> when mafic minerals $M &lt; 90\\%$; use the <strong>Ol–Opx–Cpx ternary</strong> when $M \\ge 90\\%$ (ultramafic rocks). Remember: <strong>Quartz (Q)</strong> and <strong>Feldspathoids (F)</strong> are mutually exclusive!')}

<div style="margin:8px 0">
<svg viewBox="0 0 680 246" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <!-- Left: QAPF Double Triangle -->
  <text x="190" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">IUGS QAPF (M &lt; 90%)</text>
  <!-- Upper QAP -->
  <polygon points="190,28 70,124 310,124" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.6"/>
  <!-- Lower APF -->
  <polygon points="70,124 310,124 190,220" fill="#fdf2f8" stroke="#9d174d" stroke-width="1.6"/>
  <!-- Horizontal Q lines -->
  <line x1="118" y1="86" x2="262" y2="86" stroke="#334155" stroke-width="1"/>
  <line x1="78" y1="117" x2="302" y2="117" stroke="#334155" stroke-width="0.9"/>
  <!-- P/A radial lines -->
  <line x1="190" y1="28" x2="108" y2="124" stroke="#334155" stroke-width="0.9"/>
  <line x1="190" y1="28" x2="190" y2="124" stroke="#334155" stroke-width="0.9"/>
  <line x1="190" y1="28" x2="272" y2="124" stroke="#334155" stroke-width="0.9"/>
  <!-- Labels -->
  <text x="190" y="24" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Q (Quartz)</text>
  <text x="61" y="128" text-anchor="end" font-size="10.5" font-weight="800" fill="#0f172a">A</text>
  <text x="319" y="128" text-anchor="start" font-size="10.5" font-weight="800" fill="#0f172a">P</text>
  <text x="190" y="234" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9d174d">F (Foids)</text>

  <text x="190" y="64" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e3a8a">Quartzolite</text>
  <text x="150" y="106" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">Granite</text>
  <text x="224" y="106" text-anchor="middle" font-size="8" font-weight="700" fill="#0f172a">Granodiorite</text>
  <text x="280" y="109" text-anchor="middle" font-size="7.2" fill="#0f172a">Tonalite</text>
  <text x="115" y="138" text-anchor="middle" font-size="8" font-weight="600" fill="#334155">Syenite</text>
  <text x="190" y="138" text-anchor="middle" font-size="8" font-weight="600" fill="#334155">Monzonite</text>
  <text x="262" y="138" text-anchor="middle" font-size="7.6" font-weight="600" fill="#334155">Diorite/Gabbro</text>
  <text x="190" y="182" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9d174d">Foidolite</text>
  <text x="108" y="114" font-size="7" fill="#475569">60%</text>
  <text x="72" y="121" font-size="7" fill="#475569">20%</text>

  <!-- Right: Ultramafic Ol-Opx-Cpx Ternary -->
  <text x="516" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Ultramafic Ternary (M ≥ 90%)</text>
  <polygon points="516,36 402,208 630,208" fill="#ecfdf5" stroke="#065f46" stroke-width="1.6"/>
  <!-- Dunite 90% line -->
  <line x1="504" y1="54" x2="528" y2="54" stroke="#065f46" stroke-width="1.2"/>
  <!-- Peridotite 40% line -->
  <line x1="448" y1="139" x2="584" y2="139" stroke="#065f46" stroke-width="1.2"/>
  <!-- Radial dividers -->
  <line x1="516" y1="54" x2="462" y2="139" stroke="#065f46" stroke-width="0.9"/>
  <line x1="516" y1="54" x2="570" y2="139" stroke="#065f46" stroke-width="0.9"/>
  <line x1="462" y1="139" x2="442" y2="208" stroke="#065f46" stroke-width="0.9"/>
  <line x1="570" y1="139" x2="590" y2="208" stroke="#065f46" stroke-width="0.9"/>

  <text x="516" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Ol (Olivine)</text>
  <text x="394" y="218" text-anchor="end" font-size="10.5" font-weight="800" fill="#065f46">Opx</text>
  <text x="638" y="218" text-anchor="start" font-size="10.5" font-weight="800" fill="#065f46">Cpx</text>

  <text x="516" y="50" text-anchor="middle" font-size="7.5" font-weight="700" fill="#065f46">Dunite</text>
  <text x="470" y="122" text-anchor="middle" font-size="8" font-weight="700" fill="#064e3b">Harzburgite</text>
  <text x="516" y="106" text-anchor="middle" font-size="8.2" font-weight="700" fill="#064e3b">Lherzolite</text>
  <text x="562" y="122" text-anchor="middle" font-size="8" font-weight="700" fill="#064e3b">Wehrlite</text>
  <text x="428" y="198" text-anchor="middle" font-size="7.2" fill="#334155">Opxite</text>
  <text x="516" y="182" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">Websterite</text>
  <text x="604" y="198" text-anchor="middle" font-size="7.2" fill="#334155">Cpxite</text>
</svg>
</div>

${T(['Rock Class', 'SiO₂ (wt%)', 'Plutonic (Coarse)', 'Volcanic (Fine)', 'Key Minerals'], [
  ['<strong>Ultramafic</strong>', '&lt; 45%', 'Peridotite (Dunite, Harzburgite, Lherzolite, Wehrlite)', 'Komatiite', 'Olivine, Opx, Cpx (&gt; 90% mafic)'],
  ['<strong>Mafic</strong>', '45–52%', 'Gabbro', 'Basalt', 'Ca-Plag, Cpx ± Ol, Opx'],
  ['<strong>Intermediate</strong>', '52–63%', 'Diorite / Monzonite', 'Andesite / Latite', 'Intermediate Plag, Hbl, Bt, Cpx'],
  ['<strong>Felsic</strong>', '&gt; 63%', 'Granite / Granodiorite', 'Rhyolite / Dacite', 'Quartz, K-feldspar, Na-Plag, Bt/Ms'],
])}

${trap('<strong>2025 Q02 Trap:</strong> <em>Anorthosite</em> (&gt; 90% plagioclase) and <em>Gabbro</em> are NOT ultramafic! Ultramafic means $M \\ge 90\\%$ <strong>mafic</strong> (dark) minerals (Ol, Opx, Cpx, Hbl, Bt).')}

<h3 data-sec="Igneous Textures &amp; Field Forms">6. Igneous Textures &amp; Field Forms</h3>
${T(['Texture', 'Description / Genesis', 'Classic Example / Rock'], [
  ['<strong>Phaneritic / Aphanitic</strong>', 'Coarse crystals (visible, slow cooling) vs fine/microscopic (fast cooling)', 'Granite vs Rhyolite'],
  ['<strong>Porphyritic</strong>', 'Large phenocrysts in fine groundmass — two-stage cooling history', 'Andesite / Alkali olivine basalt'],
  ['<strong>Ophitic / Subophitic</strong>', 'Plagioclase laths completely (ophitic) or partially (subophitic) enclosed in pyroxene oikocrysts', 'Dolerite (diabase) &amp; basalt'],
  ['<strong>Poikilitic</strong>', 'Small guest crystals randomly enclosed inside a large host oikocryst', 'Gabbro, peridotite'],
  ['<strong>Graphic / Granophyric</strong>', 'Cuneiform intergrowth of quartz &amp; K-feldspar (simultaneous eutectic crystallization)', 'Pegmatite, granophyre'],
  ['<strong>Trachytic / Pilotaxitic</strong>', 'Sub-parallel flow alignment of feldspar laths', 'Trachyte, phonolite'],
  ['<strong>Vesicular / Amygdaloidal</strong>', 'Gas cavities (vesicles); filled with secondary minerals like zeolite/calcite (amygdules)', 'Scoria, pumice, basalt'],
  ['<strong>Spinifex</strong>', 'Skeletal bladed olivine/pyroxene from rapid quenching of ultramafic melt', 'Archean komatiite'],
])}

<div style="margin:8px 0">
<svg viewBox="0 0 680 186" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,sans-serif">
  <!-- Host sedimentary strata -->
  <rect x="20" y="34" width="640" height="32" fill="#fef3c7" stroke="#92400e" stroke-width="0.8"/>
  <rect x="20" y="66" width="640" height="32" fill="#e0f2fe" stroke="#0369a1" stroke-width="0.8"/>
  <rect x="20" y="98" width="640" height="32" fill="#f1f5f9" stroke="#475569" stroke-width="0.8"/>
  <rect x="20" y="130" width="640" height="44" fill="#e2e8f0" stroke="#334155" stroke-width="0.8"/>

  <!-- Batholith -->
  <path d="M 380,174 Q 400,118 490,116 Q 585,114 630,174 Z" fill="#dc2626" opacity="0.88"/>
  <text x="505" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Batholith (&gt; 100 km²)</text>

  <!-- Dyke (discordant) -->
  <rect x="112" y="24" width="16" height="150" fill="#b91c1c"/>
  <text x="120" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Dyke (discordant)</text>

  <!-- Sill (concordant) -->
  <rect x="128" y="88" width="142" height="12" fill="#b91c1c"/>
  <text x="204" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Sill (concordant)</text>

  <!-- Laccolith -->
  <path d="M 275,66 Q 325,22 375,66 Z" fill="#b91c1c"/>
  <text x="325" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Laccolith (domed roof)</text>

  <!-- Lopolith -->
  <path d="M 480,66 Q 545,102 610,66 Q 545,74 480,66 Z" fill="#991b1b"/>
  <text x="545" y="60" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Lopolith (saucer-shaped)</text>

  <!-- Volcano & neck -->
  <polygon points="44,34 80,6 116,34" fill="#64748b"/>
  <rect x="76" y="6" width="8" height="168" fill="#7f1d1d"/>
  <text x="52" y="18" font-size="8.5" font-weight="700" fill="#1e293b">Volcanic</text>
  <text x="52" y="27" font-size="8.5" font-weight="700" fill="#1e293b">neck</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Solid Solution Tie-Line — First-Formed Plagioclase (JAM GG 2026 Q58 archetype)',
  'On the Albite–Anorthite ($T$–$X$) phase diagram, a liquid of composition 50 mole % An cools to hit the liquidus. Estimate the An content of the first-formed plagioclase crystals.',
  'Move <strong>horizontally</strong> (isothermally) from the liquidus at $50\\text{ mol\\% An}$ to the solidus curve. Drop vertically to the composition axis: it intersects at <strong>85–90 mole % An</strong> (Bytownite).')}

${ex('2. Equilibrium Partial Melting via Lever Rule (JAM GG 2025 Q53 archetype)',
  'In a binary eutectic system M–N, a rock $R$ (composition 40 wt% N) undergoes equilibrium melting to produce a liquid $L$ of eutectic composition (60 wt% N) coexisting with pure solid M (0 wt% N). What % melting occurred?',
  'Tie-line spans $X_M = 0$ to $X_L = 60$, with bulk $X_R = 40$. Using the lever rule: $F_L = \\frac{X_R - X_M}{X_L - X_M} = \\frac{40 - 0}{60 - 0} = 0.67$. (On the exact 2025 Q53 diagram, if $X_R$ is halfway between $X_M$ and $X_L$, $F_L = 50\\%$.)')}

${ex('3. Melt Fraction Remaining During Cooling (JAM GG 2024 Q60 / 2023 Q56 archetype)',
  'A magma of initial composition $P = 70\\text{ wt\\% B}$ in a simple binary eutectic A–B cools into the $\\text{B} + \\text{L}$ field at point $Q$ where the liquidus lies at $40\\text{ wt\\% B}$ and pure B is at $100\\text{ wt\\% B}$. Find the melt fraction remaining.',
  'Lever rule at point $Q$: $X_L = \\frac{100 - 70}{100 - 40} = \\frac{30}{60} = \\mathbf{0.5}$ (or $50\\%$). Always verify: opposite arm to the liquid phase!')}

${ex('4. Trace Element Partition Coefficient NAT (JAM GG 2024 Q51)',
  'Clinopyroxene crystallizing from a basaltic magma has Sm = 24 ppm. If $K_d^{\\text{cpx/melt}}(\\text{Sm}) = 1.2$, calculate Sm in the basaltic magma.',
  '$K_d = \\frac{C_{\\text{cpx}}}{C_{\\text{melt}}} \\implies C_{\\text{melt}} = \\frac{24}{1.2} = \\mathbf{20\\text{ ppm}}$.')}

${ex('5. IUGS Ultramafic Rock Classification (JAM GG 2024 Q11)',
  'Name the igneous rock with modal composition: 55% olivine, 40% orthopyroxene, and 5% plagioclase.',
  'Mafic minerals = $55 + 40 = 95\\% \\ge 90\\%$ $\\Rightarrow$ ultramafic! Renormalize Ol–Opx–Cpx to 100%: $\\text{Ol} = 58\\%$, $\\text{Opx} = 42\\%$, $\\text{Cpx} = 0\\%$. On the Ol–Opx–Cpx ternary this plots in the <strong>Harzburgite</strong> field.')}

${ex('6. Magma Series &amp; Tectonic Setting (JAM GG 2026 Q18)',
  'Match: P. Alkaline · Q. Shoshonite · R. Calc-alkaline · S. Tholeiitic with: (i) Divergent oceanic margin, (ii) Oceanic intraplate, (iii) Convergent plate margin, (iv) Convergent margin close to back-arc.',
  '<strong>P–(ii)</strong> Alkaline → Oceanic intraplate (hotspots). <strong>Q–(iv)</strong> Shoshonite → Back-arc side of convergent margin. <strong>R–(iii)</strong> Calc-alkaline → Convergent plate margin (arcs). <strong>S–(i)</strong> Tholeiitic → Divergent oceanic margin (MORB).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check <strong>$M \\ge 90\\%$</strong> first before naming an igneous rock: use Ol–Opx–Cpx ternary for ultramafics, QAPF for all others.',
  'On every $T$–$X$ phase diagram NAT, draw the <strong>horizontal tie-line</strong> and apply the <em>opposite-arm</em> lever rule; double-check whether the question asks for <strong>fraction (0–1)</strong> or <strong>percentage (%)</strong>.',
  'Remember <strong>Bowen early pair</strong>: Olivine + Ca-Plagioclase; <strong>late residual</strong>: K-feldspar + Muscovite + Quartz.',
  'Distinguish <strong>concordant</strong> (sill, laccolith, lopolith) vs <strong>discordant</strong> (dyke, batholith, stock) intrusions.',
  'Memorize $K_d = C_{\\text{mineral}} / C_{\\text{melt}}$ and the four tectonic magma series (Tholeiitic = MORB, Calc-alkaline = Arc, Alkaline = Intraplate, Shoshonite = Back-arc).',
])}
{{CTA}}`
