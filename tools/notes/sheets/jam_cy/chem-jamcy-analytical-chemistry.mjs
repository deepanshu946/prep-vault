import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM CY revision covering error analysis & statistics, volumetric titrations (acid–base, redox, EDTA, precipitation), gravimetry, solvent extraction, chromatography, qualitative precipitation reagents, and nuclear/radioactivity calculations.',
  refs: ['Skoog, West, Holler & Crouch — Analytical Chemistry', 'Vogel\'s Textbook of Quantitative Chemical Analysis', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'Error analysis (accuracy, precision, SD, Q-test, t-test), titrations (acid–base indicators, redox, EDTA complexometry, Mohr/Volhard/Fajans), gravimetric analysis & precipitation reagents, solvent extraction (Kd, D), chromatography (Rf, plate height, van Deemter), radioactivity & nuclear decay',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '20 (2016–2026)'], ['Types', '11 NAT · 5 MCQ · 4 MSQ'], ['Hot Spots', 'Radioactivity (9), Precipitation (6), Titrations (5)'], ['Traps', 'Units (min vs h), EDTA pH/indicator, Q-value mass defect']])}

${MAP('Big-Picture Concept Map — Analytical Chemistry', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jca-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="260" y="10" width="160" height="30" rx="6" fill="#1e293b"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Analytical Chemistry</text>
  <line x1="340" y1="40" x2="340" y2="56" stroke="#475569" stroke-width="1.3"/>
  <line x1="62" y1="56" x2="618" y2="56" stroke="#475569" stroke-width="1.3"/>
  <line x1="62" y1="56" x2="62" y2="72" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-arr)"/>
  <line x1="173" y1="56" x2="173" y2="72" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-arr)"/>
  <line x1="284" y1="56" x2="284" y2="72" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-arr)"/>
  <line x1="396" y1="56" x2="396" y2="72" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-arr)"/>
  <line x1="507" y1="56" x2="507" y2="72" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-arr)"/>
  <line x1="618" y1="56" x2="618" y2="72" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-arr)"/>
  <rect x="10" y="74" width="104" height="58" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="62" y="92" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="700">Error Analysis</text>
  <text x="62" y="107" text-anchor="middle" fill="#334155" font-size="8.5">Accuracy · Precision</text>
  <text x="62" y="120" text-anchor="middle" fill="#334155" font-size="8.5">SD · Q-test · t-test</text>
  <rect x="121" y="74" width="104" height="58" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="173" y="92" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">Titrations</text>
  <text x="173" y="107" text-anchor="middle" fill="#334155" font-size="8.5">Acid–Base · Redox</text>
  <text x="173" y="120" text-anchor="middle" fill="#334155" font-size="8.5">EDTA · Mohr/Volhard</text>
  <rect x="232" y="74" width="104" height="58" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="284" y="92" text-anchor="middle" fill="#713f12" font-size="10" font-weight="700">Gravimetry</text>
  <text x="284" y="107" text-anchor="middle" fill="#334155" font-size="8.5">Digestion · Oxine</text>
  <text x="284" y="120" text-anchor="middle" fill="#334155" font-size="8.5">DMG · BaSO4 · H2S</text>
  <rect x="344" y="74" width="104" height="58" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="396" y="92" text-anchor="middle" fill="#831843" font-size="10" font-weight="700">Extraction</text>
  <text x="396" y="107" text-anchor="middle" fill="#334155" font-size="8.5">Kd vs D Ratio</text>
  <text x="396" y="120" text-anchor="middle" fill="#334155" font-size="8.5">Fraction Unextracted</text>
  <rect x="455" y="74" width="104" height="58" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="507" y="92" text-anchor="middle" fill="#4c1d95" font-size="10" font-weight="700">Chromatography</text>
  <text x="507" y="107" text-anchor="middle" fill="#334155" font-size="8.5">Rf · Plate Height H</text>
  <text x="507" y="120" text-anchor="middle" fill="#334155" font-size="8.5">van Deemter Eq.</text>
  <rect x="566" y="74" width="104" height="58" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="618" y="92" text-anchor="middle" fill="#7f1d1d" font-size="10" font-weight="700">Radioactivity</text>
  <text x="618" y="107" text-anchor="middle" fill="#334155" font-size="8.5">α/β Decay · t1/2</text>
  <text x="618" y="120" text-anchor="middle" fill="#334155" font-size="8.5">Q-value · γ-ray λ</text>
</svg>`, 'Six pillars of IIT JAM CY Analytical Chemistry; radioactivity and precipitation reagents account for 75% of tagged PYQs.')}

<h3 data-sec="Error Analysis & Statistical Tests">1. Error Analysis & Statistical Tests</h3>
${C('Every quantitative measurement carries both <b>systematic (determinate)</b> error—which shifts the mean away from the true value and reduces <i>accuracy</i>—and <b>random (indeterminate)</b> error—which scatters replicate readings symmetrically and reduces <i>precision</i>. Statistical tests (Q-test, t-test, F-test) decide objectively whether an outlier should be rejected or whether two methods differ significantly.')}

${VS(
  ['Systematic (Determinate) Error', 'Affects <b>accuracy</b>; unidirectional & reproducible; arises from instrument miscalibration, method bias, or personal parallax. Cannot be removed by averaging—requires blank/calibration.'],
  ['Random (Indeterminate) Error', 'Affects <b>precision</b>; bidirectional & follows a Gaussian distribution; arises from thermal noise, burette meniscus reading. Reduced by increasing replicate count $N$ ($\\propto 1/\\sqrt{N}$).']
)}

${bento(
  span(6, F('Mean & Sample SD', '$\\bar{x} = \\frac{1}{N}\\sum x_i, \\quad s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{N-1}}$', 'N − 1 = degrees of freedom (df)')),
  span(6, F('Relative SD (RSD / CV)', '$\\text{RSD} = \\frac{s}{\\bar{x}} \\times 100\\%, \\quad s_{\\bar{x}} = \\frac{s}{\\sqrt{N}}$', 'Standard error of mean decreases as 1/√N')),
  span(6, F('Dixon\'s Q-test (Outlier)', '$Q_{\\text{exp}} = \\frac{|x_q - x_{\\text{nearest}}|}{x_{\\text{max}} - x_{\\text{min}}}$', 'Reject outlier if Q_exp > Q_crit')),
  span(6, F('Student\'s t-test (Mean vs True μ)', '$t_{\\text{exp}} = \\frac{|\\bar{x} - \\mu|\\sqrt{N}}{s}$', 'Significant bias if t_exp > t_crit'))
)}

${MAP('Accuracy vs Precision — Target Analogy & Gaussian Error Curve', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Target 1: High acc, High prec -->
  <g transform="translate(80,62)">
    <circle r="44" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <circle r="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <circle r="12" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
    <circle cx="-3" cy="-2" r="3" fill="#15803d"/>
    <circle cx="3" cy="2" r="3" fill="#15803d"/>
    <circle cx="1" cy="-4" r="3" fill="#15803d"/>
    <circle cx="-2" cy="4" r="3" fill="#15803d"/>
    <text y="62" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">Accurate &amp; Precise</text>
  </g>
  <!-- Target 2: Low acc, High prec -->
  <g transform="translate(215,62)">
    <circle r="44" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <circle r="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <circle r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
    <circle cx="18" cy="-16" r="3" fill="#b91c1c"/>
    <circle cx="22" cy="-12" r="3" fill="#b91c1c"/>
    <circle cx="16" cy="-10" r="3" fill="#b91c1c"/>
    <circle cx="24" cy="-18" r="3" fill="#b91c1c"/>
    <text y="62" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">Precise, Biased</text>
  </g>
  <!-- Target 3: High acc (avg), Low prec -->
  <g transform="translate(350,62)">
    <circle r="44" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
    <circle r="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <circle r="12" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.2"/>
    <circle cx="-20" cy="-14" r="3" fill="#a16207"/>
    <circle cx="22" cy="12" r="3" fill="#a16207"/>
    <circle cx="16" cy="-22" r="3" fill="#a16207"/>
    <circle cx="-18" cy="20" r="3" fill="#a16207"/>
    <text y="62" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">Accurate Avg, Imprecise</text>
  </g>
  <!-- Gaussian curve -->
  <line x1="440" y1="104" x2="660" y2="104" stroke="#334155" stroke-width="1.2"/>
  <path d="M 445 103 C 475 103, 495 95, 515 62 C 530 37, 540 20, 550 20 C 560 20, 570 37, 585 62 C 605 95, 625 103, 655 103" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
  <line x1="550" y1="20" x2="550" y2="104" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="518" y1="58" x2="518" y2="104" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
  <line x1="582" y1="58" x2="582" y2="104" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="550" y="117" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">μ</text>
  <text x="518" y="117" text-anchor="middle" fill="#334155" font-size="8.5">μ − σ</text>
  <text x="582" y="117" text-anchor="middle" fill="#334155" font-size="8.5">μ + σ</text>
  <text x="550" y="75" text-anchor="middle" fill="#1e3a8a" font-size="8.5" font-weight="600">68.3%</text>
  <text x="550" y="132" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">Normal Distribution (±1σ: 68.3%, ±2σ: 95.4%)</text>
</svg>`, 'Confidence interval: μ = x̄ ± t·s/√N. F-test compares variances: F = s₁²/s₂² (larger variance in numerator).')}

${key('<b>Propagation of error:</b> For addition/subtraction ($y = a + b - c$), absolute variances add: $s_y = \\sqrt{s_a^2 + s_b^2 + s_c^2}$. For multiplication/division ($y = ab/c$), relative variances add: $(s_y/y)^2 = (s_a/a)^2 + (s_b/b)^2 + (s_c/c)^2$.')}
${trap('In the <b>Q-test</b>, always sort the data in ascending order first! Only the extreme value ($x_{\\min}$ or $x_{\\max}$) can be tested as $x_q$, and $x_{\\text{nearest}}$ is its immediate neighbor. At 95% confidence: $N=3 \\to 0.970$, $N=4 \\to 0.829$, $N=5 \\to 0.710$.')}

<h3 data-sec="Volumetric Titrations">2. Volumetric Titrations (Acid–Base, Redox, EDTA, Precipitation)</h3>
${C('Titrimetric analysis determines analyte concentration by measuring the volume of a standardized titrant required to reach the <b>equivalence point</b> (stoichiometric completion), signaled visually by an indicator at the <b>end point</b>. The difference $V_{\\text{end}} - V_{\\text{eq}}$ is the <i>titration error</i>.')}

${T(
  ['Titration Type', 'Reaction / Example', 'Typical Indicator', 'Color Change & Condition'],
  [
    ['Strong acid – Strong base', '$\\text{HCl} + \\text{NaOH}$', 'Methyl orange / Phenolphthalein', 'Jump pH 3.5–10.5; both work cleanly'],
    ['Weak acid – Strong base', '$\\text{CH}_3\\text{COOH} + \\text{NaOH}$', 'Phenolphthalein (pH 8.3–10)', 'Colorless → pink; eq. point pH &gt; 7'],
    ['Strong acid – Weak base', '$\\text{HCl} + \\text{NH}_4\\text{OH}$', 'Methyl orange (pH 3.1–4.4)', 'Yellow → red; eq. point pH &lt; 7'],
    ['Redox (Permanganometry)', '$\\text{MnO}_4^- + \\text{Fe}^{2+}/\\text{C}_2\\text{O}_4^{2-}$', 'Self-indicator ($\\text{KMnO}_4$)', 'Colorless → pale permanent pink ($\\text{H}_2\\text{SO}_4$)'],
    ['Redox (Dichrometry)', '$\\text{Cr}_2\\text{O}_7^{2-} + \\text{Fe}^{2+}$', 'Diphenylamine / Ferroin', 'Green → violet-blue ($\\text{H}_3\\text{PO}_4$ masks $\\text{Fe}^{3+}$)'],
    ['Iodometry (indirect)', '$\\text{Cu}^{2+} + \\text{I}^- \\to \\text{I}_2$ vs $\\text{S}_2\\text{O}_3^{2-}$', 'Starch (added near end point)', 'Deep blue → colorless (avoid early addition)'],
    ['Complexometric (EDTA)', '$\\text{M}^{n+} + \\text{H}_2\\text{Y}^{2-}$ (1:1)', 'EBT (pH 10), Murexide ($\\text{Ni}^{2+}/\\text{Ca}^{2+}$)', 'Wine-red → sky blue (EBT); yellow → violet (Murexide)'],
  ]
)}

${MAP('Acid–Base Titration Curves & Indicator Working Ranges', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Axes -->
  <line x1="65" y1="128" x2="360" y2="128" stroke="#334155" stroke-width="1.3"/>
  <line x1="65" y1="128" x2="65" y2="14" stroke="#334155" stroke-width="1.3"/>
  <text x="212" y="146" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Volume of NaOH added (mL)</text>
  <text x="28" y="72" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600" transform="rotate(-90,28,72)">pH</text>
  <!-- Y ticks -->
  <text x="58" y="124" text-anchor="end" fill="#475569" font-size="8">1</text>
  <text x="58" y="74" text-anchor="end" fill="#475569" font-size="8">7</text>
  <text x="58" y="24" text-anchor="end" fill="#475569" font-size="8">13</text>
  <line x1="65" y1="71" x2="360" y2="71" stroke="#cbd5e1" stroke-width="0.9" stroke-dasharray="3,2"/>
  <!-- Phenolphthalein band pH 8.3-10 -->
  <rect x="65" y="43" width="295" height="16" fill="#fce7f3" opacity="0.75"/>
  <text x="355" y="54" text-anchor="end" fill="#be185d" font-size="8" font-weight="600">Phenolphthalein (8.3–10)</text>
  <!-- Methyl orange band pH 3.1-4.4 -->
  <rect x="65" y="92" width="295" height="13" fill="#ffedd5" opacity="0.8"/>
  <text x="355" y="101" text-anchor="end" fill="#c2410c" font-size="8" font-weight="600">Methyl orange (3.1–4.4)</text>
  <!-- Strong acid - strong base curve (blue) -->
  <path d="M 65 120 Q 175 117, 200 108 L 210 34 Q 230 23, 355 21" fill="none" stroke="#2563eb" stroke-width="2.1"/>
  <!-- Weak acid - strong base curve (green) -->
  <path d="M 65 100 Q 155 88, 198 80 L 210 38 Q 230 25, 355 22" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,2"/>
  <!-- Equivalence point dot -->
  <circle cx="205" cy="71" r="3.5" fill="#2563eb"/>
  <circle cx="207" cy="57" r="3.5" fill="#16a34a"/>
  <line x1="205" y1="71" x2="205" y2="128" stroke="#64748b" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="205" y="138" text-anchor="middle" fill="#475569" font-size="8">V_eq</text>
  <!-- Right panel: Legend & EDTA note -->
  <rect x="392" y="18" width="270" height="114" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="406" y="36" fill="#0f172a" font-size="10" font-weight="700">Precipitation Titration Methods</text>
  <text x="406" y="54" fill="#1e293b" font-size="9" font-weight="600">1. Mohr (direct, neutral pH 6.5–9)</text>
  <text x="406" y="67" fill="#475569" font-size="8.2">Cl⁻ + Ag⁺ → AgCl(s); K₂CrO₄ indicator → red Ag₂CrO₄</text>
  <text x="406" y="85" fill="#1e293b" font-size="9" font-weight="600">2. Volhard (back titration, acidic HNO₃)</text>
  <text x="406" y="98" fill="#475569" font-size="8.2">Excess Ag⁺ titrated with KSCN; Fe³⁺ → blood-red [Fe(SCN)]²⁺</text>
  <text x="406" y="116" fill="#1e293b" font-size="9" font-weight="600">3. Fajans (adsorption indicator)</text>
  <text x="406" y="127" fill="#475569" font-size="8.2">Fluorescein adsorbs onto AgCl surface → pink at end point</text>
</svg>`, 'For weak acid vs strong base (green), the equivalence point lies in the basic region (pH ≈ 8–9), so methyl orange fails.')}

${bento(
  span(6, F('EDTA Conditional Stability', '$K\'_f = \\alpha_{\\text{Y}^{4-}} \\cdot K_f$', 'Higher pH → larger α₄ → stronger complex')),
  span(6, F('Redox Eq. Point Potential', '$E_{\\text{eq}} = \\frac{n_1 E_1^\\circ + n_2 E_2^\\circ}{n_1 + n_2}$', 'Symmetric redox titration at 298 K'))
)}
${trap('In <b>complexometric titration of $\\text{Ni}^{2+}$</b> with $\\text{Na}_2\\text{H}_2\\text{EDTA}$ under basic conditions (e.g., $\\text{NH}_3/\\text{NH}_4\\text{Cl}$ buffer), <b>murexide</b> is the preferred indicator because $\\text{Ni}^{2+}$ forms an overly stable complex with EBT (blocking the indicator!). EDTA always binds metal ions in a <b>1:1 molar ratio</b> regardless of metal charge.')}

<h3 data-sec="Gravimetric Analysis & Precipitation Reagents">3. Gravimetric Analysis & Precipitation Reagents</h3>
${C('Gravimetry weighs a pure, stable, insoluble precipitate of known stoichiometry. Ideal precipitates are <b>crystalline, easily filterable, insoluble</b> ($K_{\\text{sp}}$ very small), and free from co-precipitated impurities. <b>Digestion</b> (keeping the precipitate in contact with warm mother liquor) promotes Ostwald ripening—small crystals dissolve and reprecipitate on larger ones, reducing surface area and impurities.')}

${MAP('Gravimetric Precipitation & Co-precipitation Flowchart', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jca-garr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="14" y="28" width="112" height="44" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="70" y="48" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">1. Precipitation</text>
  <text x="70" y="61" text-anchor="middle" fill="#334155" font-size="8">Hot, dilute, slow stir</text>
  <line x1="126" y1="50" x2="148" y2="50" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-garr)"/>
  <rect x="150" y="28" width="112" height="44" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="206" y="48" text-anchor="middle" fill="#713f12" font-size="9.5" font-weight="700">2. Digestion</text>
  <text x="206" y="61" text-anchor="middle" fill="#334155" font-size="8">Ostwald ripening</text>
  <line x1="262" y1="50" x2="284" y2="50" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-garr)"/>
  <rect x="286" y="28" width="112" height="44" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="342" y="48" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700">3. Filtration/Wash</text>
  <text x="342" y="61" text-anchor="middle" fill="#334155" font-size="8">Remove adsorbed ions</text>
  <line x1="398" y1="50" x2="420" y2="50" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-garr)"/>
  <rect x="422" y="28" width="112" height="44" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="478" y="48" text-anchor="middle" fill="#831843" font-size="9.5" font-weight="700">4. Dry / Ignite</text>
  <text x="478" y="61" text-anchor="middle" fill="#334155" font-size="8">Constant mass form</text>
  <line x1="534" y1="50" x2="556" y2="50" stroke="#475569" stroke-width="1.3" marker-end="url(#jca-garr)"/>
  <rect x="558" y="28" width="108" height="44" rx="6" fill="#1e293b"/>
  <text x="612" y="48" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">5. Weigh</text>
  <text x="612" y="61" text-anchor="middle" fill="#cbd5e1" font-size="8">× Gravimetric Factor</text>
  <text x="340" y="98" text-anchor="middle" fill="#475569" font-size="8.8">Relative supersaturation RSS = (Q − S)/S  →  Keep Q low (dilute, slow) and S high (hot, pH) for large crystals!</text>
</svg>`, 'Von Weimarn rule: low relative supersaturation yields crystalline, filterable precipitates; high RSS yields colloids.')}

${T(
  ['Reagent / Test', 'Target Ion(s)', 'Precipitate / Color', 'High-Yield JAM CY Note'],
  [
    ['Dimethylglyoxime (DMG)', '$\\text{Ni}^{2+}$ (alkaline $\\text{NH}_3$)', 'Rosy-red $[\\text{Ni}(\\text{DMG})_2]$', 'Also gives yellow ppt with $\\text{Pd}^{2+}$ in acid'],
    ['8-Hydroxyquinoline (Oxine)', '$\\text{Al}^{3+}$, $\\text{Mg}^{2+}$, $\\text{Zn}^{2+}$', 'Yellow $\\text{Al}(\\text{C}_9\\text{H}_6\\text{NO})_3$', '3:1 ligand-to-metal ratio for $\\text{Al}^{3+}$'],
    ['$\\text{BaCl}_2$ (dil. HCl)', '$\\text{SO}_4^{2-}$', 'White $\\text{BaSO}_4$ (s)', 'Insoluble in acids; classic gravimetric factor'],
    ['Brown Ring Test', '$\\text{NO}_3^-$', 'Brown $[\\text{Fe}(\\text{H}_2\\text{O})_5\\text{NO}]^{2+}$', 'Fresh $\\text{FeSO}_4$ + conc. $\\text{H}_2\\text{SO}_4$; Fe is +1, NO is +1'],
    ['$\\text{H}_2\\text{S}$ / warm dil. HCl', 'Group II ($\\text{Cu}^{2+}, \\text{Pb}^{2+}, \\text{Bi}^{3+}, \\text{Cd}^{2+}, \\text{Hg}^{2+}, \\text{As}^{3+}, \\text{Sn}^{2+}, \\text{Sb}^{3+}$)', 'Colored sulfides', 'Common-ion effect suppresses $[\\text{S}^{2-}]$'],
    ['Alkaline $\\text{NaOH} + \\text{NaBO}_3$', '$\\text{Cr}^{3+}$', 'Yellow $\\text{CrO}_4^{2-}$ solution', 'Perborate oxidizes $\\text{Cr(III)}$ to $\\text{Cr(VI)}$'],
  ]
)}

${bento(
  span(12, F('Gravimetric Factor (GF)', '$\\text{Mass of analyte} = \\text{Mass of ppt} \\times \\underbrace{\\frac{a \\cdot M(\\text{analyte})}{b \\cdot M(\\text{ppt})}}_{\\text{GF}}$', 'For Al in Al(oxine)₃: a = 1, b = 1; MW(Al(C₉H₆NO)₃) = 26.98 + 3(144.16) = 459.46'))
)}
${key('<b>Four types of co-precipitation:</b> (1) <i>Surface adsorption</i> (major in colloids, reduced by washing/peptization guard), (2) <i>Mixed-crystal formation</i> (isomorphous ions, requires reprecipitation), (3) <i>Occlusion</i> (trapped pocket inside growing crystal), and (4) <i>Mechanical entrapment</i> (mother liquor trapped as crystals fuse).')}

<h3 data-sec="Solvent Extraction & Chromatography">4. Solvent Extraction & Chromatography</h3>
${C('<b>Solvent extraction</b> partitions a solute between an aqueous phase and an immiscible organic phase. The <b>distribution constant ($K_d$)</b> applies to a <i>single</i> neutral species, whereas the <b>distribution ratio ($D$)</b> accounts for <i>all</i> chemical forms (ionized + neutral + complexed) of the analyte in each phase. <b>Chromatography</b> separates components via differential partitioning between a stationary phase and a mobile phase.')}

${bento(
  span(6, F('Distribution Constant vs Ratio', '$K_d = \\frac{[\\text{A}]_{\\text{org}}}{[\\text{A}]_{\\text{aq}}}, \\quad D = \\frac{C_{\\text{A, org}}}{C_{\\text{A, aq}}}$', 'If acid HA dissociates: D = K_d / (1 + K_a/[H⁺])')),
  span(6, F('Fraction Unextracted (n steps)', '$q_n = \\left(\\frac{V_{\\text{aq}}}{V_{\\text{aq}} + D\\,V_{\\text{org}}}\\right)^n$', 'Multiple small extractions beat one large extraction')),
  span(6, F('Retention Factor (TLC / Paper)', '$R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent front}}}$', '0 ≤ R_f ≤ 1; unitless')),
  span(6, F('Theoretical Plates & van Deemter', '$N = \\frac{L}{H} = 16\\left(\\frac{t_R}{w}\\right)^2, \\quad H = A + \\frac{B}{u} + Cu$', 'Minimize H for sharpest peaks & max resolution'))
)}

${MAP('van Deemter Plot — Plate Height (H) vs Mobile Phase Velocity (u)', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Axes -->
  <line x1="70" y1="115" x2="430" y2="115" stroke="#334155" stroke-width="1.3"/>
  <line x1="70" y1="115" x2="70" y2="14" stroke="#334155" stroke-width="1.3"/>
  <text x="250" y="133" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">Mobile phase velocity, u</text>
  <text x="34" y="65" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600" transform="rotate(-90,34,65)">Plate height, H</text>
  <!-- A term (constant) -->
  <line x1="70" y1="92" x2="420" y2="92" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="424" y="95" fill="#475569" font-size="8.5" font-weight="600">A (Eddy)</text>
  <!-- B/u term -->
  <path d="M 88 22 Q 112 88, 190 105 Q 290 112, 420 113" fill="none" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="108" y="28" fill="#15803d" font-size="8.5" font-weight="600">B/u (Long. diff.)</text>
  <!-- Cu term -->
  <line x1="70" y1="115" x2="420" y2="55" stroke="#ca8a04" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="390" y="52" fill="#a16207" font-size="8.5" font-weight="600">Cu (Mass transfer)</text>
  <!-- Total H curve -->
  <path d="M 94 18 Q 130 68, 195 70 Q 270 71, 420 35" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="195" cy="70" r="3.5" fill="#dc2626"/>
  <line x1="195" y1="70" x2="195" y2="115" stroke="#dc2626" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="195" y="125" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="700">u_opt</text>
  <text x="205" y="60" fill="#dc2626" font-size="8.5" font-weight="700">H_min</text>
  <!-- Right info box -->
  <rect x="468" y="20" width="196" height="95" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="480" y="39" fill="#0f172a" font-size="9.5" font-weight="700">Optimizing Efficiency</text>
  <text x="480" y="56" fill="#334155" font-size="8.5">• A = 2λ d_p (smaller particles)</text>
  <text x="480" y="71" fill="#334155" font-size="8.5">• B/u dominates at LOW u</text>
  <text x="480" y="86" fill="#334155" font-size="8.5">• Cu dominates at HIGH u</text>
  <text x="480" y="102" fill="#334155" font-size="8.5">• Resolution: R_s = 2(t₂−t₁)/(w₁+w₂)</text>
</svg>`, 'At optimal velocity u_opt = √(B/C), plate height H reaches its minimum H_min = A + 2√(BC).')}

<h3 data-sec="Radioactivity & Nuclear Isotopes">5. Radioactivity & Nuclear Isotopes (Top JAM CY Weightage: 9 PYQs)</h3>
${C('Nearly half of all IIT JAM CY Analytical Chemistry PYQs test <b>radioactive decay</b>: balancing $\\alpha$ ($^4_2\\text{He}$) and $\\beta^-$ ($^0_{-1}e$) emissions, applying <b>first-order decay kinetics</b>, converting nuclear <b>mass defect into Q-value (MeV)</b>, and computing <b>$\\gamma$-ray wavelength</b> from energy in MeV.')}

${bento(
  span(6, F('Decay Balancing (α and β⁻)', '$n_\\alpha = \\frac{A_i - A_f}{4}, \\quad n_{\\beta^-} = Z_f - Z_i + 2n_\\alpha$', 'Check both mass (A) and charge (Z)')),
  span(6, F('First-Order Decay Law', '$k = \\frac{2.303}{t}\\log\\frac{N_0}{N} = \\frac{\\ln 2}{t_{1/2}}$', 't₁/₂ = 0.693/k; match units (min vs hr)!')),
  span(6, F('Q-Value (Mass Defect)', '$Q\\,(\\text{MeV}) = \\Delta m\\,(\\text{u}) \\times 931.5$', 'Δm = Σm_reactants − Σm_products')),
  span(6, F('γ-Ray Wavelength', '$\\lambda = \\frac{hc}{E}, \\quad E(\\text{J}) = E(\\text{MeV}) \\times 1.602\\times 10^{-13}$', 'Convert m → Å by multiplying by 10¹⁰'))
)}

${MAP('α / β⁻ Decay Shift on the N–Z Chart', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jca-n1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jca-n2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Grid box -->
  <rect x="30" y="16" width="210" height="86" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <circle cx="170" cy="40" r="6" fill="#0f172a"/>
  <text x="182" y="43" fill="#0f172a" font-size="9" font-weight="700">Parent (A, Z)</text>
  <!-- Alpha arrow -->
  <line x1="164" y1="45" x2="105" y2="82" stroke="#dc2626" stroke-width="2" marker-end="url(#jca-n1)"/>
  <text x="102" y="56" fill="#dc2626" font-size="9" font-weight="700">α (ΔA=−4, ΔZ=−2)</text>
  <circle cx="99" cy="86" r="5" fill="#dc2626"/>
  <text x="109" y="90" fill="#7f1d1d" font-size="8.5">(A−4, Z−2)</text>
  <!-- Beta arrow -->
  <line x1="175" y1="46" x2="210" y2="75" stroke="#2563eb" stroke-width="2" marker-end="url(#jca-n2)"/>
  <text x="196" y="88" text-anchor="middle" fill="#1d4ed8" font-size="8.5" font-weight="700">β⁻ (ΔA=0, ΔZ=+1)</text>
  <!-- Decay series summary -->
  <rect x="266" y="16" width="388" height="86" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="282" y="36" fill="#0f172a" font-size="10" font-weight="700">Classic Decay Series (Frequently Asked in JAM CY)</text>
  <text x="282" y="55" fill="#334155" font-size="9">• ²³⁸₉₂U → ²⁰⁶₈₂Pb :  ΔA = 32 → 8 α  and  n_β = 82 − 92 + 16 = 6 β⁻</text>
  <text x="282" y="72" fill="#334155" font-size="9">• ²³⁸₉₂U → ²¹⁰₈₂Pb :  ΔA = 28 → 7 α  and  n_β = 82 − 92 + 14 = 4 β⁻</text>
  <text x="282" y="89" fill="#334155" font-size="9">• ²²³₈₈Ra → ²⁰⁷₈₂Pb :  ΔA = 16 → 4 α  and  n_β = 82 − 88 + 8 = 2 β⁻</text>
</svg>`, 'Note: Positron (β⁺) emission gives ΔA = 0, ΔZ = −1. Electron capture (EC) also gives ΔA = 0, ΔZ = −1.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. [JAM CY 2026 NAT] Balancing α and β⁻ Decay',
  'Consider $^{238}_{92}\\text{U} \\longrightarrow {}^{210}_{82}\\text{Pb} + 7\\alpha + m\\beta^-$. Find the integer value of $m$.',
  'Charge balance: $92 = 82 + 7(2) + m(-1) \\implies 92 = 96 - m \\implies m = \\mathbf{4}$. (Mass check: $238 = 210 + 7\\times 4 = 238$.)')}

${ex('2. [JAM CY 2024 NAT] γ-Ray Wavelength from Energy',
  'Find the wavelength (in Å) of a $0.66\\text{ MeV}$ $\\gamma$-ray emitted by $^{137m}_{56}\\text{Ba}$. ($h = 6.626\\times 10^{-34}\\text{ J s}$, $c = 2.998\\times 10^8\\text{ m s}^{-1}$, $1\\text{ MeV} = 1.602\\times 10^{-13}\\text{ J}$.)',
  '$E = 0.66 \\times 1.602 \\times 10^{-13} = 1.0573 \\times 10^{-13}\\text{ J}$.<br>$\\lambda = \\frac{hc}{E} = \\frac{6.626\\times 10^{-34} \\times 2.998\\times 10^8}{1.0573\\times 10^{-13}} = 1.879 \\times 10^{-12}\\text{ m} = \\mathbf{0.019\\text{ Å}}$.')}

${ex('3. [JAM CY 2023 NAT] Gravimetric Estimation of Al with Oxine',
  '$0.1000\\text{ g}$ of $\\text{AlCl}_3$ ($M = 133.34$) is precipitated with 8-hydroxyquinoline ($M = 145.16$). Find the mass of the precipitate $\\text{Al}(\\text{C}_9\\text{H}_6\\text{NO})_3$. ($\\text{Al} = 26.98$.)',
  'Moles of $\\text{AlCl}_3 = \\frac{0.1000}{133.34} = 7.4996\\times 10^{-4}\\text{ mol} =$ moles of $\\text{Al}(\\text{ox})_3$.<br>Each oxine loses $1\\text{ H}^+$, so ligand mass $= 145.16 - 1.008 = 144.15\\text{ g mol}^{-1}$.<br>$M[\\text{Al}(\\text{ox})_3] = 26.98 + 3(144.15) = 459.43\\text{ g mol}^{-1}$.<br>Mass $= 7.4996\\times 10^{-4} \\times 459.43 = \\mathbf{0.3446\\text{ g}}$.')}

${ex('4. [JAM CY 2021 NAT] Solar Fusion Q-Value',
  'For $4\\,^1\\text{H} \\to {}^4\\text{He} + 2\\beta^+ + 2\\nu + \\gamma$, find the Q-value in MeV. ($m(^1\\text{H}) = 1.007825\\text{ u}$, $m(^4\\text{He}) = 4.002604\\text{ u}$.)',
  '$\\Delta m = 4(1.007825) - 4.002604 = 4.031300 - 4.002604 = 0.028696\\text{ u}$.<br>$Q = 0.028696 \\times 931.5 = \\mathbf{26.7\\text{ MeV}}$.')}

${ex('5. [JAM CY 2019 NAT] First-Order Decay Rate Constant',
  'A radioactive sample decays to $10\\%$ of its initial amount in $4600\\text{ min}$. Calculate $k$ in $\\text{hour}^{-1}$.',
  'Time $t = 4600 / 60 = 76.67\\text{ h}$.<br>$k = \\frac{2.303}{t}\\log\\frac{100}{10} = \\frac{2.303}{76.67} = \\mathbf{0.030\\text{ h}^{-1}}$.')}

${ex('6. [JAM CY 2018 NAT] Decay Constant from Quarter-Life',
  '$^{24}\\text{Na}$ decays to one-fourth of its initial amount in $29.8\\text{ h}$. Find $\\lambda$ in $\\text{h}^{-1}$.',
  'One-fourth corresponds to $2\\,t_{1/2}$, so $t_{1/2} = 29.8 / 2 = 14.9\\text{ h}$.<br>$\\lambda = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{14.9} = \\mathbf{0.0465\\text{ h}^{-1}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the exam hall', [
  '<b>Q-test vs t-test:</b> Q-test rejects an outlier ($Q = \\text{gap}/\\text{range}$); t-test checks if $\\bar{x}$ differs significantly from $\\mu$.',
  '<b>Indicators:</b> Phenolphthalein for weak acid–strong base; methyl orange for strong acid–weak base; <b>murexide</b> for $\\text{Ni}^{2+}$–EDTA; starch added near end point in iodometry.',
  '<b>Mohr vs Volhard vs Fajans:</b> Mohr = neutral ($\text{K}_2\\text{CrO}_4$); Volhard = acidic back-titration ($\text{KSCN}/\\text{Fe}^{3+}$); Fajans = adsorption (fluorescein).',
  '<b>Qualitative tests:</b> $\\text{Ni}^{2+}$ + DMG (red ppt, alkaline); $\\text{Al}^{3+}$ + oxine (3:1); $\\text{NO}_3^-$ brown ring ($[\\text{Fe}(\\text{H}_2\\text{O})_5\\text{NO}]^{2+}$); $\\text{Cr}^{3+}$ + $\\text{NaOH}/\\text{NaBO}_3$ (yellow $\\text{CrO}_4^{2-}$).',
  '<b>Radioactivity units:</b> Always convert minutes ↔ hours for $k$ and m → Å ($\\times 10^{10}$) for $\\gamma$-ray wavelength.'
])}

{{CTA}}`
