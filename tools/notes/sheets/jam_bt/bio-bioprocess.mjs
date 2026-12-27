import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete bioprocess engineering revision for IIT JAM BT: microbial growth kinetics (Monod, doubling time, yields), batch/fed-batch/chemostat modes, thermal sterilization (D, Z, Del factor), oxygen mass transfer (kLa, OTR/OUR), bioreactor design & scale-up, and downstream processing.',
  refs: ['Shuler & Kargi — Bioprocess Engineering', 'Stanbury, Whitaker & Hall — Principles of Fermentation Technology', 'IIT JAM BT Official PYQs (2016–2026)'],
  scope: 'Microbial growth kinetics, Monod equation, batch/fed-batch/continuous culture, chemostat & washout, sterilization kinetics, kLa & oxygen transfer, bioreactor design & scale-up, downstream processing',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '1 tagged (2019 Q54, NAT) + high overlap with Microbiology'],
  ['Weightage', '2–4 marks (often paired with enzyme kinetics & growth)'],
  ['Focus', 'Monod kinetics, doubling time, chemostat D = F/V, D/Z values'],
  ['Traps', 'Unit conversion (μM vs mM), ln vs log10, Dcrit vs μmax'],
])}

${MAP('Big-Picture Bioprocess Pipeline', `<svg viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="bp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="28" width="112" height="68" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="64" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">1. Upstream</text>
  <text x="64" y="70" text-anchor="middle" font-size="9.5" fill="#334155">Media &amp; Inoculum</text>
  <text x="64" y="83" text-anchor="middle" font-size="9.5" fill="#334155">Sterilization (D, Z)</text>

  <line x1="120" y1="62" x2="146" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#bp-arr)"/>

  <rect x="148" y="28" width="122" height="68" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="209" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#064e3b">2. Growth Kinetics</text>
  <text x="209" y="70" text-anchor="middle" font-size="9.5" fill="#334155">Monod (μmax, Ks)</text>
  <text x="209" y="83" text-anchor="middle" font-size="9.5" fill="#334155">Yields (Yx/s, Yp/x)</text>

  <line x1="270" y1="62" x2="296" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#bp-arr)"/>

  <rect x="298" y="28" width="122" height="68" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="359" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">3. Bioreactor Mode</text>
  <text x="359" y="70" text-anchor="middle" font-size="9.5" fill="#334155">Batch / Fed-Batch</text>
  <text x="359" y="83" text-anchor="middle" font-size="9.5" fill="#334155">Chemostat (D = F/V)</text>

  <line x1="420" y1="62" x2="446" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#bp-arr)"/>

  <rect x="448" y="28" width="106" height="68" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="501" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">4. Transport</text>
  <text x="501" y="70" text-anchor="middle" font-size="9.5" fill="#334155">OTR = kLa(C* − CL)</text>
  <text x="501" y="83" text-anchor="middle" font-size="9.5" fill="#334155">Mixing &amp; Scale-Up</text>

  <line x1="554" y1="62" x2="574" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#bp-arr)"/>

  <rect x="576" y="28" width="96" height="68" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="624" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">5. Downstream</text>
  <text x="624" y="70" text-anchor="middle" font-size="9.5" fill="#334155">Harvest, Lysis</text>
  <text x="624" y="83" text-anchor="middle" font-size="9.5" fill="#334155">Purify &amp; Polish</text>

  <text x="340" y="118" text-anchor="middle" font-size="9.5" fill="#64748b">End-to-end fermentation workflow: every JAM BT NAT links substrate, biomass, dilution rate, or inactivation.</text>
</svg>`, 'Bioprocess engineering integrates microbiology, transport phenomena, and reactor design to turn substrates into products at scale.')}

<h3 data-sec="Microbial Growth &amp; Batch Curve">1. Microbial Growth Kinetics &amp; Batch Curve</h3>
${C('In a closed batch culture with a fixed initial nutrient supply, microbial biomass concentration $X$ (g L$^{-1}$) follows a characteristic five-phase trajectory when plotted on a semi-log scale ($\\ln X$ vs $t$). Only during the <b>exponential (log) phase</b> is growth balanced and the specific growth rate $\\mu$ constant at its maximum for that medium.')}

<svg viewBox="0 0 680 215" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="bp-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="215" fill="#f8fafc" rx="8" stroke="#e2e8f0"/>
  <!-- Phase shading -->
  <rect x="65" y="25" width="85" height="150" fill="#f1f5f9" opacity="0.8"/>
  <rect x="150" y="25" width="145" height="150" fill="#dcfce7" opacity="0.55"/>
  <rect x="295" y="25" width="55" height="150" fill="#fef3c7" opacity="0.55"/>
  <rect x="350" y="25" width="135" height="150" fill="#dbeafe" opacity="0.45"/>
  <rect x="485" y="25" width="145" height="150" fill="#fee2e2" opacity="0.45"/>
  <!-- Axes -->
  <line x1="65" y1="175" x2="645" y2="175" stroke="#334155" stroke-width="1.5" marker-end="url(#bp-ax)"/>
  <line x1="65" y1="175" x2="65" y2="20" stroke="#334155" stroke-width="1.5" marker-end="url(#bp-ax)"/>
  <text x="355" y="200" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">Time (t)</text>
  <text x="24" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" transform="rotate(-90 24 100)">ln X (Biomass)</text>
  <!-- Growth curve -->
  <path d="M 65 152 L 135 152 Q 148 152 158 140 L 292 52 Q 318 38 350 38 L 485 38 Q 515 38 538 62 L 625 136" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
  <!-- Substrate depletion dashed -->
  <path d="M 65 50 L 145 50 Q 200 58 265 135 Q 295 168 350 170 L 625 170" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Slope annotation -->
  <line x1="185" y1="122" x2="235" y2="122" stroke="#059669" stroke-width="1.2"/>
  <line x1="235" y1="122" x2="235" y2="89" stroke="#059669" stroke-width="1.2"/>
  <text x="241" y="110" font-size="9.5" font-weight="700" fill="#065f46">slope = μ</text>
  <!-- Labels -->
  <text x="107" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Lag</text>
  <text x="222" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Exponential (Log)</text>
  <text x="322" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Decel.</text>
  <text x="417" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Stationary</text>
  <text x="557" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Death</text>
  <text x="520" y="159" font-size="9.5" font-weight="600" fill="#b45309">Substrate S(t)</text>
  <text x="417" y="60" text-anchor="middle" font-size="9" fill="#1e3a8a">2° metabolites</text>
  <text x="417" y="72" text-anchor="middle" font-size="9" fill="#1e3a8a">(idiophase)</text>
  <text x="222" y="152" text-anchor="middle" font-size="9" fill="#065f46">1° metabolites (tropophase)</text>
</svg>

${bento(
  span(6, F('Exponential Growth', '$\\frac{dX}{dt} = \\mu X \\implies X(t) = X_0 e^{\\mu t}$', 'where $\\mu$ has units of $\\text{h}^{-1}$ or $\\text{s}^{-1}$.')),
  span(6, F('Doubling Time ($t_d$)', '$t_d = \\frac{\\ln 2}{\\mu} = \\frac{0.693}{\\mu}$', 'Time required for biomass $X$ to double.')),
  span(6, F('Number of Generations ($n$)', '$n = \\frac{\\ln(X/X_0)}{\\ln 2} = 3.322 \\log_{10}\\!\\left(\\frac{X}{X_0}\\right)$', 'Total generations in elapsed time $t = n \\cdot t_d$.')),
  span(6, F('Death Phase Kinetics', '$\\frac{dX}{dt} = -k_d X \\implies X(t) = X_s e^{-k_d t}$', '$k_d$ = specific death rate constant ($\\text{h}^{-1}$).'))
)}

${T(['Phase', 'Growth Rate', 'Metabolic State', 'Key Feature'], [
  ['Lag', '$\\mu \\approx 0$', 'Enzyme synthesis, adaptation', 'Shortened by using log-phase inoculum of same medium'],
  ['Exponential', '$\\mu = \\mu_{\\max}$ (constant)', 'Balanced growth; primary metabolites', 'Linear on $\\ln X$ vs $t$; highest nutrient uptake'],
  ['Deceleration', '$0 < \\mu < \\mu_{\\max}$', 'Nutrient depletion / toxin build-up', 'Transition to unbalanced growth'],
  ['Stationary', '$\\mu = k_d$ (net $0$)', 'Secondary metabolites (antibiotics)', 'Total cell count constant; viable count may dip'],
  ['Death', '$\\mu < k_d$ (net $<0$)', 'Cell lysis, endogenous metabolism', 'First-order decay with rate constant $k_d$'],
])}

${bento(
  span(6, F('Biomass Yield ($Y_{X/S}$)', '$Y_{X/S} = \\frac{\\Delta X}{-\\Delta S} = \\frac{X - X_0}{S_0 - S}$', 'g dry cell weight produced per g substrate consumed.')),
  span(6, F('Luedeking–Piret Equation', '$\\frac{dP}{dt} = \\alpha \\frac{dX}{dt} + \\beta X$', '$\\alpha \\ne 0, \\beta = 0$: growth-associated; $\\alpha = 0, \\beta \\ne 0$: non-growth-associated.'))
)}

${key('<strong>Maintenance energy (Pirt model):</strong> Total substrate consumption splits into growth and maintenance: $q_S = \\frac{1}{Y_{X/S}^{\\text{true}}}\\mu + m_s$. At very low $\\mu$, a larger fraction of substrate goes to maintenance ($m_s$), lowering the <em>observed</em> yield $Y_{X/S}^{\\text{obs}}$.')}

<h3 data-sec="Monod Kinetics">2. Monod Kinetics &amp; Substrate Limitation</h3>
${C('Jacques Monod (1949) proposed an empirical hyperbolic relationship between specific growth rate $\\mu$ and the single limiting substrate concentration $S$. It is mathematically identical to the Michaelis–Menten enzyme equation, replacing $v/V_{\\max}$ with $\\mu/\\mu_{\\max}$ and $K_m$ with $K_s$.')}

${bento(
  span(12, F('Monod Equation', '$\\mu = \\mu_{\\max} \\frac{S}{K_s + S}$', '$\\mu_{\\max}$ = maximum specific growth rate; $K_s$ = substrate saturation constant (value of $S$ where $\\mu = \\mu_{\\max}/2$).'))
)}

<svg viewBox="0 0 680 200" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="bp-ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="200" fill="#f8fafc" rx="8" stroke="#e2e8f0"/>
  <!-- Axes -->
  <line x1="75" y1="162" x2="625" y2="162" stroke="#334155" stroke-width="1.5" marker-end="url(#bp-ax2)"/>
  <line x1="75" y1="162" x2="75" y2="22" stroke="#334155" stroke-width="1.5" marker-end="url(#bp-ax2)"/>
  <text x="350" y="188" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">Limiting Substrate Concentration (S)</text>
  <text x="30" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" transform="rotate(-90 30 92)">Specific Growth Rate (μ)</text>
  <!-- mu_max asymptote -->
  <line x1="75" y1="42" x2="610" y2="42" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5,4"/>
  <text x="68" y="46" text-anchor="end" font-size="10" font-weight="700" fill="#334155">μmax</text>
  <!-- mu_max/2 guide -->
  <line x1="75" y1="102" x2="155" y2="102" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="155" y1="102" x2="155" y2="162" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="68" y="106" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">μmax/2</text>
  <text x="155" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Ks</text>
  <!-- Hyperbola: mu = 120 * S / (80 + S), x = 75 + S, y = 162 - mu -->
  <path d="M 75 162 L 95 138 L 115 122 L 135 110 L 155 102 L 195 90 L 235 82 L 295 74 L 355 69 L 435 64 L 515 61 L 605 58" fill="none" stroke="#4f46e5" stroke-width="2.6"/>
  <circle cx="155" cy="102" r="4.5" fill="#dc2626"/>
  <!-- Regions -->
  <text x="118" y="75" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4338ca">First-order</text>
  <text x="118" y="87" text-anchor="middle" font-size="8.5" fill="#475569">S ≪ Ks : μ ≈ (μmax/Ks)S</text>
  <text x="450" y="34" text-anchor="middle" font-size="9.5" font-weight="600" fill="#065f46">Zero-order (Saturation): S ≫ Ks → μ ≈ μmax</text>
  <text x="450" y="105" text-anchor="middle" font-size="9.5" fill="#334155">Lower Ks = higher affinity for substrate</text>
  <text x="450" y="120" text-anchor="middle" font-size="9.5" fill="#334155">Higher Ks = lower affinity (JAM BT 2019 PYQ)</text>
</svg>

${VS(
  'Low $K_s$ (High Affinity)', ['Microbe captures substrate efficiently even at trace $S$', 'Reaches $\\mu_{\\max}/2$ quickly', 'Typical values: $\\text{mg L}^{-1}$ or $\\mu\\text{M}$'],
  'High $K_s$ (Low Affinity)', ['Requires high $S$ to grow near $\\mu_{\\max}$', 'Mutation raising $K_s$ lowers $\\mu$ at fixed $S$', 'Inhibited/low-affinity mutant phenotype']
)}

${trap('In Monod NATs, <strong>always convert $S$ and $K_s$ to the exact same unit</strong> ($\\mu$M vs mM: $1\\text{ mM} = 1000\\,\\mu\\text{M}$) before substituting into $\\frac{S}{K_s + S}$. Also check whether the question asks for the <em>new value</em> of $\\mu$ or the <em>factor</em> by which $\\mu$ decreases ($\\mu_{\\text{WT}}/\\mu_{\\text{mut}}$).')}

<h3 data-sec="Bioreactor Modes &amp; Chemostat">3. Batch, Fed-Batch &amp; Continuous (Chemostat) Modes</h3>
${MATRIX(['Feature', 'Batch', 'Fed-Batch', 'Continuous (Chemostat)'], [
  ['Feed / Outlet', 'No feed, no outlet', 'Feed added, no outlet', 'Continuous feed &amp; outlet ($F_{\\text{in}} = F_{\\text{out}} = F$)'],
  ['Volume ($V$)', 'Constant', 'Increases with time', 'Constant ($V = \\text{const}$)'],
  ['Environment', 'Dynamic (changes with $t$)', 'Controlled (avoids substrate inhibition)', 'Steady-state ($dX/dt = 0, dS/dt = 0$)'],
  ['Main Use', 'Antibiotics, small runs', 'High-cell-density, baker’s yeast, penicillin', 'Research, wastewater, single-cell protein'],
  ['Risk', 'Substrate/product inhibition', 'Overfeeding overflow metabolism', 'Contamination, mutation, washout'],
])}

${DERIVE('Chemostat Steady-State &amp; Washout Derivation', [
  'Define dilution rate $D = \\dfrac{F}{V}$ (units: $\\text{h}^{-1}$), which is the inverse of hydraulic residence time $\\tau = V/F$.',
  'Biomass balance in a well-mixed CSTR with sterile feed ($X_0 = 0$): $\\dfrac{dX}{dt} = (\\mu - D)X$.',
  'At steady state ($dX/dt = 0$, $X \\ne 0$): $\\boxed{\\mu = D}$. The operator controls $\\mu$ directly via flow rate $F$!',
  'Substitute Monod into $\\mu = D$ to find steady-state substrate: $\\boxed{\\bar{S} = \\dfrac{K_s D}{\\mu_{\\max} - D}}$.',
  'From mass balance on substrate: $\\boxed{\\bar{X} = Y_{X/S}(S_0 - \\bar{S})}$.',
  'Washout occurs when $D \\ge D_{\\text{crit}} = \\mu_{\\max}\\dfrac{S_0}{K_s + S_0}$ (so $\\bar{X} \\to 0$ and $\\bar{S} \\to S_0$).'
])}

<svg viewBox="0 0 680 210" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="bp-ax3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="210" fill="#f8fafc" rx="8" stroke="#e2e8f0"/>
  <!-- Axes -->
  <line x1="70" y1="170" x2="620" y2="170" stroke="#334155" stroke-width="1.5" marker-end="url(#bp-ax3)"/>
  <line x1="70" y1="170" x2="70" y2="24" stroke="#334155" stroke-width="1.5" marker-end="url(#bp-ax3)"/>
  <text x="345" y="196" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">Dilution Rate (D = F / V)</text>
  <text x="28" y="96" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" transform="rotate(-90 28 96)">X, S, and D·X</text>
  <!-- Washout vertical line -->
  <line x1="510" y1="28" x2="510" y2="170" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="510" y="183" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Dcrit</text>
  <text x="562" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Washout</text>
  <text x="562" y="109" text-anchor="middle" font-size="9" fill="#991b1b">(X = 0, S = S0)</text>
  <!-- Dopt line -->
  <line x1="435" y1="42" x2="435" y2="170" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="435" y="183" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Dopt</text>
  <!-- Biomass X_bar -->
  <path d="M 70 48 L 360 52 Q 445 55 485 95 L 510 170" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
  <text x="155" y="42" font-size="10" font-weight="700" fill="#1d4ed8">Biomass (X)</text>
  <!-- Substrate S_bar -->
  <path d="M 70 168 L 380 163 Q 465 156 495 110 L 510 48 L 605 48" fill="none" stroke="#d97706" stroke-width="2.3"/>
  <text x="558" y="41" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">S = S0</text>
  <text x="295" y="154" font-size="9.5" font-weight="700" fill="#b45309">Substrate (S)</text>
  <!-- Productivity D*X -->
  <path d="M 70 170 Q 250 112 375 72 Q 422 57 445 64 Q 478 78 510 170" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="6,3"/>
  <text x="340" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Productivity (D·X)</text>
</svg>

${bento(
  span(6, F('Optimal Dilution Rate ($D_{\\text{opt}}$)', '$D_{\\text{opt}} = \\mu_{\\max}\\left(1 - \\sqrt{\\frac{K_s}{K_s + S_0}}\\right)$', 'Maximizes biomass productivity $D\\bar{X}$.')),
  span(6, F('Critical Dilution Rate ($D_{\\text{crit}}$)', '$D_{\\text{crit}} = \\mu_{\\max}\\frac{S_0}{K_s + S_0} \\approx \\mu_{\\max}$', 'When $S_0 \\gg K_s$, $D_{\\text{crit}} \\approx \\mu_{\\max}$.'))
)}

<h3 data-sec="Sterilization Kinetics">4. Thermal Sterilization (D-value, Z-value &amp; Del Factor)</h3>
${C('Thermal death of spores and vegetative cells follows first-order kinetics. A single contaminating spore can ruin an entire industrial fermentation, so media sterilization is designed around the <b>probability of contamination</b> (typically $N/N_0 \\le 10^{-3}$).')}

${bento(
  span(6, F('First-Order Death Rate', '$\\ln\\!\\left(\\frac{N_0}{N}\\right) = k_d t \\quad \\text{or} \\quad \\nabla = \\ln\\!\\left(\\frac{N_0}{N}\\right)$', '$\\nabla$ (Del factor) is the dimensionless design number.')),
  span(6, F('Decimal Reduction Time ($D$-value)', '$D = \\frac{2.303}{k_d} = \\frac{t}{\\log_{10}(N_0/N)}$', 'Time at constant $T$ to kill 90% of viable cells (1 log drop).')),
  span(12, F('$Z$-value (Temperature Sensitivity)', '$Z = \\frac{T_2 - T_1}{\\log_{10}(D_1/D_2)}$', 'Temperature increase ($^\\circ\\text{C}$) required to reduce $D$-value by a factor of 10 (1 log drop). Typical for <em>Geobacillus stearothermophilus</em> spores: $Z \\approx 10^\\circ\\text{C}$.'))
)}

<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="bp-ax4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="185" fill="#f8fafc" rx="8" stroke="#e2e8f0"/>
  <!-- Panel 1: Survivor curve -->
  <text x="175" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Survivor Curve (D-value)</text>
  <line x1="55" y1="150" x2="295" y2="150" stroke="#334155" stroke-width="1.4" marker-end="url(#bp-ax4)"/>
  <line x1="55" y1="150" x2="55" y2="32" stroke="#334155" stroke-width="1.4" marker-end="url(#bp-ax4)"/>
  <text x="175" y="172" text-anchor="middle" font-size="9.5" fill="#334155">Time (t) at constant T</text>
  <text x="20" y="92" text-anchor="middle" font-size="9.5" fill="#334155" transform="rotate(-90 20 92)">log10 N</text>
  <line x1="55" y1="45" x2="275" y2="138" stroke="#dc2626" stroke-width="2.4"/>
  <!-- 1 log drop -->
  <line x1="100" y1="64" x2="100" y2="106" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,3"/>
  <line x1="100" y1="106" x2="199" y2="106" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,3"/>
  <text x="93" y="88" text-anchor="end" font-size="8.5" font-weight="600" fill="#334155">1 log</text>
  <text x="150" y="119" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">D-value</text>
  <text x="215" y="65" font-size="9" fill="#475569">slope = −1/D</text>

  <!-- Divider -->
  <line x1="340" y1="20" x2="340" y2="165" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,4"/>

  <!-- Panel 2: TDT curve -->
  <text x="515" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Thermal Death Time Curve (Z-value)</text>
  <line x1="395" y1="150" x2="640" y2="150" stroke="#334155" stroke-width="1.4" marker-end="url(#bp-ax4)"/>
  <line x1="395" y1="150" x2="395" y2="32" stroke="#334155" stroke-width="1.4" marker-end="url(#bp-ax4)"/>
  <text x="515" y="172" text-anchor="middle" font-size="9.5" fill="#334155">Temperature (T, °C)</text>
  <text x="364" y="92" text-anchor="middle" font-size="9.5" fill="#334155" transform="rotate(-90 364 92)">log10 D</text>
  <line x1="405" y1="45" x2="620" y2="138" stroke="#4f46e5" stroke-width="2.4"/>
  <!-- 1 log drop -->
  <line x1="455" y1="67" x2="455" y2="110" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,3"/>
  <line x1="455" y1="110" x2="555" y2="110" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,3"/>
  <text x="449" y="91" text-anchor="end" font-size="8.5" font-weight="600" fill="#334155">1 log</text>
  <text x="505" y="123" text-anchor="middle" font-size="9" font-weight="700" fill="#4f46e5">Z-value</text>
  <text x="560" y="65" font-size="9" fill="#475569">slope = −1/Z</text>
</svg>

${NCERT('<strong>HTST (High-Temperature Short-Time) principle:</strong> Because microbial spore death has a <em>higher</em> activation energy ($E_d$) than nutrient degradation ($E_{\\text{nut}}$), raising temperature sharply kills spores much faster while preserving vitamins and sugars. Total Del factor: $\\nabla_{\\text{total}} = \\nabla_{\\text{heat}} + \\nabla_{\\text{hold}} + \\nabla_{\\text{cool}}$.')}

<h3 data-sec="Mass Transfer &amp; Oxygenation">5. Oxygen Mass Transfer ($k_L a$, OTR &amp; OUR)</h3>
${C('Oxygen has very low solubility in aqueous fermentation broths ($C^* \\approx 7\\text{–}8\\text{ mg L}^{-1}$ at $25^\\circ\\text{C}$ and $1\\text{ atm}$). Consequently, gas-to-liquid oxygen transfer is the primary rate-limiting step in aerobic bioreactors.')}

${bento(
  span(6, F('Oxygen Transfer Rate (OTR)', '$\\text{OTR} = k_L a\\,(C^* - C_L)$', '$k_L a$ = volumetric mass transfer coeff. ($\\text{h}^{-1}$ or $\\text{s}^{-1}$).')),
  span(6, F('Oxygen Uptake Rate (OUR)', '$\\text{OUR} = q_{O_2} X$', '$q_{O_2}$ = specific $O_2$ uptake rate; $X$ = biomass.')),
  span(12, F('Critical Oxygen Balance &amp; $C_{\\text{crit}}$', '$\\text{OTR} = \\text{OUR} \\implies X_{\\max} = \\frac{k_L a\\,(C^* - C_{\\text{crit}})}{q_{O_2}}$', 'For aerobic growth without $O_2$ limitation, dissolved oxygen must satisfy $C_L > C_{\\text{crit}}$.'))
)}

${PTS('Methods to increase $k_L a$ (and hence OTR)', [
  '<b>Increase agitation speed ($N$):</b> Breaks air bubbles into smaller droplets, increasing interfacial area $a$.',
  '<b>Increase aeration rate ($v_s$):</b> Superficial gas velocity raises gas holdup (avoid impeller flooding).',
  '<b>Use oxygen-enriched air or pressure:</b> Increases driving force $C^*$ via Henry’s law ($C^* = p_{O_2}/H$).',
  '<b>Optimize broth rheology:</b> High viscosity (filamentous fungi, polysaccharides) sharply lowers $k_L a$.'
])}

<h3 data-sec="Bioreactor Design &amp; Scale-Up">6. Bioreactor Design &amp; Scale-Up</h3>
${C('The standard aerobic fermenter is the <b>mechanically agitated stirred-tank bioreactor (CSTR)</b>. It uses Rushton disc turbines for gas dispersion, vertical baffles to prevent vortexing, and a cooling jacket/coils to remove metabolic heat.')}

<svg viewBox="0 0 680 235" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="680" height="235" fill="#f8fafc" rx="8" stroke="#e2e8f0"/>
  <!-- Outer tank -->
  <rect x="245" y="34" width="150" height="170" rx="18" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <!-- Cooling jacket -->
  <rect x="236" y="72" width="9" height="106" rx="2" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
  <rect x="395" y="72" width="9" height="106" rx="2" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
  <!-- Liquid level -->
  <line x1="247" y1="68" x2="393" y2="68" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="5,3"/>
  <!-- Baffles -->
  <rect x="252" y="75" width="6" height="102" fill="#64748b"/>
  <rect x="382" y="75" width="6" height="102" fill="#64748b"/>
  <!-- Motor & shaft -->
  <rect x="303" y="10" width="34" height="20" rx="4" fill="#334155"/>
  <line x1="320" y1="30" x2="320" y2="180" stroke="#334155" stroke-width="3"/>
  <!-- Impellers (Rushton turbines) -->
  <rect x="285" y="108" width="70" height="8" rx="2" fill="#475569"/>
  <rect x="285" y="152" width="70" height="8" rx="2" fill="#475569"/>
  <!-- Sparger -->
  <line x1="275" y1="186" x2="365" y2="186" stroke="#d97706" stroke-width="3.5"/>
  <line x1="320" y1="204" x2="320" y2="220" stroke="#d97706" stroke-width="2.5"/>
  <circle cx="290" cy="179" r="2.2" fill="#ffffff" stroke="#0284c7"/>
  <circle cx="305" cy="176" r="2" fill="#ffffff" stroke="#0284c7"/>
  <circle cx="335" cy="177" r="2.2" fill="#ffffff" stroke="#0284c7"/>
  <circle cx="350" cy="179" r="2" fill="#ffffff" stroke="#0284c7"/>
  <!-- Exhaust pipe -->
  <path d="M 365 34 L 365 18 L 415 18" fill="none" stroke="#475569" stroke-width="2"/>
  <!-- pH / DO probe -->
  <line x1="270" y1="34" x2="270" y2="128" stroke="#059669" stroke-width="2.2"/>
  <circle cx="270" cy="128" r="3" fill="#059669"/>
  <!-- Labels left -->
  <text x="226" y="24" text-anchor="end" font-size="9.5" font-weight="600" fill="#1e293b">Motor Drive</text>
  <line x1="230" y1="21" x2="301" y2="21" stroke="#94a3b8" stroke-width="1"/>
  <text x="226" y="54" text-anchor="end" font-size="9.5" font-weight="600" fill="#065f46">pH / DO Probe</text>
  <line x1="230" y1="51" x2="268" y2="51" stroke="#94a3b8" stroke-width="1"/>
  <text x="226" y="108" text-anchor="end" font-size="9.5" font-weight="600" fill="#1d4ed8">Cooling Jacket</text>
  <line x1="230" y1="105" x2="236" y2="105" stroke="#94a3b8" stroke-width="1"/>
  <text x="226" y="140" text-anchor="end" font-size="9.5" font-weight="600" fill="#475569">Baffle (anti-vortex)</text>
  <line x1="230" y1="137" x2="252" y2="137" stroke="#94a3b8" stroke-width="1"/>
  <text x="226" y="190" text-anchor="end" font-size="9.5" font-weight="600" fill="#b45309">Sterile Air Sparger</text>
  <line x1="230" y1="187" x2="274" y2="187" stroke="#94a3b8" stroke-width="1"/>
  <!-- Labels right -->
  <text x="422" y="21" font-size="9.5" font-weight="600" fill="#334155">Exhaust Gas (CO2)</text>
  <text x="422" y="72" font-size="9.5" font-weight="600" fill="#0369a1">Headspace (~20–30%)</text>
  <line x1="396" y1="68" x2="418" y2="68" stroke="#94a3b8" stroke-width="1"/>
  <text x="422" y="114" font-size="9.5" font-weight="600" fill="#334155">Rushton Turbine Impeller</text>
  <line x1="356" y1="112" x2="418" y2="112" stroke="#94a3b8" stroke-width="1"/>
  <text x="422" y="158" font-size="9.5" font-weight="600" fill="#334155">Agitator Shaft</text>
  <line x1="322" y1="142" x2="418" y2="155" stroke="#94a3b8" stroke-width="1"/>
  <text x="422" y="195" font-size="9.5" font-weight="600" fill="#b45309">Air Bubbles (O2 transfer)</text>
  <line x1="352" y1="180" x2="418" y2="192" stroke="#94a3b8" stroke-width="1"/>
</svg>

${T(['Scale-Up Criterion', 'Formula Kept Constant', 'Effect on Large Fermenter'], [
  ['Constant $P/V$ (power per volume)', '$N^3 D_i^2 = \\text{const}$', 'Most common; preserves $k_L a$ and mixing'],
  ['Constant impeller tip speed ($v_t$)', '$\\pi N D_i = \\text{const}$', 'Used for shear-sensitive mammalian/plant cells'],
  ['Constant $k_L a$', '$k_L a = \\text{const}$', 'Guarantees equivalent oxygen transfer'],
  ['Geometric similarity', '$H/D_t, D_i/D_t = \\text{const}$', 'Maintains identical aspect ratio ($H/D_t \\approx 2\\text{–}3$)'],
])}

${bento(
  span(6, F('Impeller Reynolds Number', '$Re = \\frac{\\rho N D_i^2}{\\mu}$', 'Turbulent regime: $Re > 10^4$; Power number $N_p$ is constant.')),
  span(6, F('Ungassed Power Input', '$P = N_p \\rho N^3 D_i^5$', 'With air sparging, gassed power $P_g < P$.'))
)}

<h3 data-sec="Downstream Processing">7. Downstream Processing (DSP) Overview</h3>
${C('Downstream processing often accounts for <b>50–80%</b> of total bioproduct manufacturing cost. It proceeds through four sequential stages: (1) removal of insolubles, (2) product isolation/capture, (3) purification, and (4) polishing &amp; formulation.')}

${STEPS([
  ['1. Solid–Liquid Separation', 'Harvest cells or clarify broth using <b>centrifugation</b>, <b>depth/microfiltration</b>, or <b>flocculation</b>.'],
  ['2. Cell Disruption (if intracellular)', 'Mechanical: high-pressure homogenizer (French press), bead mill. Non-mechanical: lysozyme, osmotic shock, detergent (SDS).'],
  ['3. Primary Isolation / Capture', '<b>Salting-out</b> ($(NH_4)_2SO_4$), liquid–liquid extraction, ultrafiltration (MWCO), adsorption, or affinity capture.'],
  ['4. High-Resolution Purification', '<b>Chromatography:</b> Ion-exchange (charge), Gel filtration/SEC (size), Affinity (His-tag/Ni-NTA), Hydrophobic interaction (HIC).'],
  ['5. Polishing &amp; Formulation', '<b>Lyophilization</b> (freeze-drying), crystallization, sterile filtration ($0.22\\,\\mu\\text{m}$), and vial filling.'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. IIT JAM BT 2019 Q54 (NAT) — Monod K<sub>s</sub> Mutation',
  'In a bacterium, a mutation resulted in an increase of $K_s$ for ammonium from $50\\,\\mu\\text{M}$ to $5000\\,\\mu\\text{M}$ without affecting $\\mu_{\\max}$. The specific growth rate ($\\mu$) of the mutant growing on $0.5\\text{ mM}$ ammonium in the medium decreases by a factor of ________.',
  'Convert substrate concentration to $\\mu\\text{M}$: $S = 0.5\\text{ mM} = 500\\,\\mu\\text{M}$.<br/>Wild-type: $\\mu_{\\text{WT}} = \\mu_{\\max}\\dfrac{500}{50 + 500} = \\mu_{\\max}\\dfrac{500}{550} = \\dfrac{10}{11}\\mu_{\\max}$.<br/>Mutant: $\\mu_{\\text{mut}} = \\mu_{\\max}\\dfrac{500}{5000 + 500} = \\mu_{\\max}\\dfrac{500}{5500} = \\dfrac{1}{11}\\mu_{\\max}$.<br/>Factor of decrease: $\\dfrac{\\mu_{\\text{WT}}}{\\mu_{\\text{mut}}} = \\dfrac{10/11}{1/11} = \\mathbf{10.0}$.'
)}

${ex('2. Doubling Time &amp; Exponential Growth (NAT)',
  'A bacterial culture starts at $X_0 = 2 \\times 10^4\\text{ cells mL}^{-1}$ and reaches $X = 6.4 \\times 10^5\\text{ cells mL}^{-1}$ in $3\\text{ h}$. Calculate the specific growth rate $\\mu$ ($\\text{h}^{-1}$) and doubling time $t_d$ (min).',
  'Number of generations: $n = \\log_2\\!\\left(\\dfrac{6.4 \\times 10^5}{2 \\times 10^4}\\right) = \\log_2(32) = 5$ generations.<br/>Doubling time: $t_d = \\dfrac{t}{n} = \\dfrac{180\\text{ min}}{5} = \\mathbf{36\\text{ min}} = 0.6\\text{ h}$.<br/>Specific growth rate: $\\mu = \\dfrac{\\ln 2}{t_d} = \\dfrac{0.693}{0.6\\text{ h}} = \\mathbf{1.155\\text{ h}^{-1}}$.'
)}

${ex('3. Chemostat Steady-State &amp; Biomass Yield (NAT)',
  'A chemostat of working volume $V = 2\\text{ L}$ is fed sterile glucose medium ($S_0 = 10\\text{ g L}^{-1}$) at $F = 0.8\\text{ L h}^{-1}$. If $\\mu_{\\max} = 0.6\\text{ h}^{-1}$, $K_s = 0.2\\text{ g L}^{-1}$, and $Y_{X/S} = 0.5\\text{ g g}^{-1}$, find $\\bar{S}$ and $\\bar{X}$.',
  'Dilution rate: $D = F/V = 0.8/2 = 0.4\\text{ h}^{-1}$. Since $D &lt; \\mu_{\\max}$, steady state exists with $\\mu = D = 0.4\\text{ h}^{-1}$.<br/>Steady-state substrate: $\\bar{S} = \\dfrac{K_s D}{\\mu_{\\max} - D} = \\dfrac{0.2 \\times 0.4}{0.6 - 0.4} = \\mathbf{0.4\\text{ g L}^{-1}}$.<br/>Steady-state biomass: $\\bar{X} = Y_{X/S}(S_0 - \\bar{S}) = 0.5(10 - 0.4) = \\mathbf{4.8\\text{ g L}^{-1}}$.'
)}

${ex('4. Chemostat Washout Condition (MCQ/NAT)',
  'For the organism above ($\\mu_{\\max} = 0.6\\text{ h}^{-1}$, $K_s = 0.2\\text{ g L}^{-1}$, $S_0 = 10\\text{ g L}^{-1}$), what is the exact critical dilution rate $D_{\\text{crit}}$ at washout?',
  '$D_{\\text{crit}} = \\mu_{\\max}\\dfrac{S_0}{K_s + S_0} = 0.6 \\times \\dfrac{10}{0.2 + 10} = 0.6 \\times \\dfrac{10}{10.2} = \\mathbf{0.588\\text{ h}^{-1}}$.<br/>(Any flow rate $F &gt; 1.176\\text{ L h}^{-1}$ will wash the cells out.)'
)}

${ex('5. Thermal Sterilization — D-value &amp; Z-value (NAT)',
  'A spore suspension ($N_0 = 10^8$) has $D_{121} = 2\\text{ min}$ and $Z = 10^\\circ\\text{C}$. How long at $131^\\circ\\text{C}$ is needed to reduce the population to $N = 10^2$?',
  'Since $T$ increases by $10^\\circ\\text{C} = Z$, $D$ drops by a factor of 10: $D_{131} = 2/10 = 0.2\\text{ min}$.<br/>Required log reduction: $\\log_{10}(N_0/N) = \\log_{10}(10^8/10^2) = 6$.<br/>Time required: $t = 6 \\times D_{131} = 6 \\times 0.2 = \\mathbf{1.2\\text{ min}}$.'
)}

${ex('6. Maximum Biomass from Oxygen Transfer (NAT)',
  'An aerobic fermenter has $k_L a = 120\\text{ h}^{-1}$, $C^* = 7.5\\text{ mg L}^{-1}$, $C_{\\text{crit}} = 1.5\\text{ mg L}^{-1}$, and specific oxygen uptake rate $q_{O_2} = 0.24\\text{ g }O_2\\text{ (g cell)}^{-1}\\text{ h}^{-1}$. What is the maximum cell concentration supported?',
  '$\\text{OTR}_{\\max} = k_L a\\,(C^* - C_{\\text{crit}}) = 120 \\times (7.5 - 1.5) = 720\\text{ mg L}^{-1}\\text{ h}^{-1} = 0.72\\text{ g L}^{-1}\\text{ h}^{-1}$.<br/>Set $\\text{OUR} = \\text{OTR}_{\\max}$: $X_{\\max} = \\dfrac{0.72}{0.24} = \\mathbf{3.0\\text{ g L}^{-1}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Match units strictly:</b> convert $\\mu$M $\\leftrightarrow$ mM, min $\\leftrightarrow$ h, mg L$^{-1}$ $\\leftrightarrow$ g L$^{-1}$ before every calculation.',
  '<b>Remember $\\ln$ vs $\\log_{10}$:</b> $k_d$ and $\\mu$ use $\\ln$ ($2.303$ factor); $D$-value and $Z$-value use $\\log_{10}$.',
  '<b>Monod:</b> $\\mu = \\mu_{\\max} S/(K_s + S)$; higher $K_s$ = lower affinity.',
  '<b>Chemostat:</b> $\\mu = D = F/V$; washout at $D_{\\text{crit}} = \\mu_{\\max} S_0/(K_s + S_0)$; $\\bar{S}$ depends only on $D, K_s, \\mu_{\\max}$ (not $S_0$!).',
  '<b>OTR = OUR:</b> $k_L a(C^* - C_L) = q_{O_2} X$; never confuse $C_L$ with $C^*$.',
  '<b>Scale-up:</b> constant $P/V$ ($N^3 D_i^2$) for aeration/mixing; constant tip speed ($N D_i$) for shear-sensitive cells.'
])}
{{CTA}}`
