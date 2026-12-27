import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Chemistry revision for Chemical Kinetics: integrated rate laws & half-life scaling, parallel/consecutive/reversible schemes, steady-state approximation, Arrhenius & Eyring TST, Michaelis-Menten enzyme catalysis, and photochemical kinetics.',
  refs: ['Atkins’ Physical Chemistry', 'Puri, Sharma & Pathania — Physical Chemistry', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'Rate laws (0/1/2/nth order, half-life), experimental order determination, parallel/consecutive/reversible reactions, steady-state & pre-equilibrium approximations, Arrhenius & Eyring TST, collision theory, catalysis & TOF, Michaelis-Menten / Lineweaver-Burk, photochemical kinetics.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs (2016–2026)', '20 total (10 MCQ, 9 NAT, 1 MSQ)'], ['Rate Laws', '12 PYQs (60%) — half-life & order'], ['Complex Rxns', '7 PYQs (35%) — SSA, parallel, consec.'], ['Catalysis', '1 PYQ (5%) — TOF & enzyme kinetics']])}
${MAP('Big-Picture Concept Map — Chemical Kinetics', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="jck-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="38" width="118" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="67" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Rate Laws</text>
  <text x="67" y="77" text-anchor="middle" font-size="9.5" fill="#334155">0 / 1 / 2 / nth order</text>
  <text x="67" y="90" text-anchor="middle" font-size="9.5" fill="#334155">Half-life scaling</text>

  <line x1="126" y1="68" x2="148" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#jck-arr)"/>

  <rect x="150" y="38" width="122" height="60" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="211" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Complex Rxns</text>
  <text x="211" y="77" text-anchor="middle" font-size="9.5" fill="#334155">Parallel · Consec.</text>
  <text x="211" y="90" text-anchor="middle" font-size="9.5" fill="#334155">Reversible · Equilib.</text>

  <line x1="272" y1="68" x2="294" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#jck-arr)"/>

  <rect x="296" y="38" width="118" height="60" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="355" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Mechanisms</text>
  <text x="355" y="77" text-anchor="middle" font-size="9.5" fill="#334155">SSA (d[I]/dt = 0)</text>
  <text x="355" y="90" text-anchor="middle" font-size="9.5" fill="#334155">Pre-equilibrium</text>

  <line x1="414" y1="68" x2="436" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#jck-arr)"/>

  <rect x="438" y="38" width="112" height="60" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="494" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Rate Theory</text>
  <text x="494" y="77" text-anchor="middle" font-size="9.5" fill="#334155">Arrhenius · Eₐ</text>
  <text x="494" y="90" text-anchor="middle" font-size="9.5" fill="#334155">Eyring TST · ΔG‡</text>

  <line x1="550" y1="68" x2="570" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#jck-arr)"/>

  <rect x="572" y="38" width="100" height="60" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
  <text x="622" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Catalysis</text>
  <text x="622" y="77" text-anchor="middle" font-size="9.5" fill="#334155">MM · LB · TOF</text>
  <text x="622" y="90" text-anchor="middle" font-size="9.5" fill="#334155">Photochemistry</text>

  <text x="340" y="122" text-anchor="middle" font-size="10" fill="#64748b">JAM CY core: 60% rate-law numericals (half-life &amp; units) · 35% complex/SSA algebra · 5% catalysis/TOF</text>
</svg>`, 'Flow from phenomenological rate laws to mechanistic approximations, transition-state theory, and catalytic/photochemical kinetics.')}

<h3 data-sec="1. Rate Laws, Order & Half-Life">1. Rate Laws, Order &amp; Half-Life</h3>
${C('For a general stoichiometric reaction $aA + bB \\rightarrow cC + dD$, the <b>unique rate of reaction</b> is defined independently of which species you monitor. The <b>order</b> is an experimental quantity (can be integer, zero, fractional, or negative), whereas <b>molecularity</b> applies only to elementary steps and is always a positive integer (1, 2, or 3).')}
${bento(
  span(6, F('Unique Reaction Rate', '$v = -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt} = +\\frac{1}{d}\\frac{d[D]}{dt}$', 'Always divide by stoichiometric coefficient')),
  span(6, F('Units of Rate Constant k', '$[k] = \\text{mol}^{1-n}\\,\\text{L}^{n-1}\\,\\text{s}^{-1} = \\text{M}^{1-n}\\,\\text{s}^{-1}$', 'Overall order n = α + β + …'))
)}
${T(
  ['Order (n)', 'Differential Law', 'Integrated Rate Law', 'Half-life t₁/₂', 'Linear Plot (Slope)', 'Units of k'],
  [
    ['<b>0</b>', '$-\\frac{d[A]}{dt} = k$', '$[A] = [A]_0 - kt$', '$\\frac{[A]_0}{2k}$', '$[A]$ vs $t$ ($-k$)', '$\\text{M}\\,\\text{s}^{-1}$'],
    ['<b>1</b>', '$-\\frac{d[A]}{dt} = k[A]$', '$\\ln[A] = \\ln[A]_0 - kt$', '$\\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}$', '$\\ln[A]$ vs $t$ ($-k$)', '$\\text{s}^{-1}$'],
    ['<b>2</b> (A+A)', '$-\\frac{d[A]}{dt} = k[A]^2$', '$\\frac{1}{[A]} = \\frac{1}{[A]_0} + kt$', '$\\frac{1}{k[A]_0}$', '$\\frac{1}{[A]}$ vs $t$ ($+k$)', '$\\text{M}^{-1}\\,\\text{s}^{-1}$'],
    ['<b>2</b> (A+B)', '$-\\frac{d[A]}{dt} = k[A][B]$', '$\\frac{1}{[B]_0 - [A]_0}\\ln\\frac{[A]_0[B]}{[B]_0[A]} = kt$', '—', '$\\ln\\frac{[B]}{[A]}$ vs $t$', '$\\text{M}^{-1}\\,\\text{s}^{-1}$'],
    ['<b>n ≠ 1</b>', '$-\\frac{d[A]}{dt} = k[A]^n$', '$\\frac{1}{n-1}\\left(\\frac{1}{[A]^{n-1}} - \\frac{1}{[A]_0^{n-1}}\\right) = kt$', '$\\frac{2^{n-1}-1}{(n-1)k[A]_0^{n-1}}$', '$[A]^{1-n}$ vs $t$', '$\\text{M}^{1-n}\\,\\text{s}^{-1}$'],
  ]
)}
${bento(
  span(6, F('Half-Life Scaling Law', '$t_{1/2} \\propto [A]_0^{1-n}$', 'Log-log plot slope = 1 − n')),
  span(6, F('First-Order Fractional Time', '$t_f = \\frac{1}{k}\\ln\\left(\\frac{1}{1-f}\\right) = t_{1/2}\\frac{\\ln(1/(1-f))}{\\ln 2}$', 'f = fraction consumed (0 < f < 1)'))
)}
${MAP('Linearized Integrated Rate Law Plots', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Zero order -->
  <g transform="translate(20,14)">
    <rect x="0" y="0" width="196" height="128" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="98" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Zero Order (n = 0)</text>
    <line x1="34" y1="106" x2="178" y2="106" stroke="#334155" stroke-width="1.3"/>
    <line x1="34" y1="106" x2="34" y2="28" stroke="#334155" stroke-width="1.3"/>
    <line x1="34" y1="36" x2="162" y2="106" stroke="#2563eb" stroke-width="2.2"/>
    <text x="18" y="68" text-anchor="middle" font-size="9.5" fill="#334155" transform="rotate(-90 18 68)">[A]</text>
    <text x="106" y="121" text-anchor="middle" font-size="9.5" fill="#334155">time (t)</text>
    <text x="38" y="34" font-size="8.5" fill="#475569">[A]₀</text>
    <text x="116" y="68" font-size="9" font-weight="600" fill="#2563eb">slope = −k</text>
    <text x="148" y="99" font-size="8" fill="#64748b">t = [A]₀/k</text>
  </g>
  <!-- First order -->
  <g transform="translate(242,14)">
    <rect x="0" y="0" width="196" height="128" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="98" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">First Order (n = 1)</text>
    <line x1="34" y1="106" x2="178" y2="106" stroke="#334155" stroke-width="1.3"/>
    <line x1="34" y1="106" x2="34" y2="28" stroke="#334155" stroke-width="1.3"/>
    <line x1="34" y1="36" x2="166" y2="96" stroke="#16a34a" stroke-width="2.2"/>
    <text x="17" y="68" text-anchor="middle" font-size="9.5" fill="#334155" transform="rotate(-90 17 68)">ln[A]</text>
    <text x="106" y="121" text-anchor="middle" font-size="9.5" fill="#334155">time (t)</text>
    <text x="38" y="34" font-size="8.5" fill="#475569">ln[A]₀</text>
    <text x="114" y="63" font-size="9" font-weight="600" fill="#16a34a">slope = −k</text>
    <text x="96" y="98" font-size="8" fill="#64748b">t₁/₂ = ln2/k</text>
  </g>
  <!-- Second order -->
  <g transform="translate(464,14)">
    <rect x="0" y="0" width="196" height="128" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="98" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Second Order (n = 2)</text>
    <line x1="34" y1="106" x2="178" y2="106" stroke="#334155" stroke-width="1.3"/>
    <line x1="34" y1="106" x2="34" y2="28" stroke="#334155" stroke-width="1.3"/>
    <line x1="34" y1="88" x2="168" y2="32" stroke="#ea580c" stroke-width="2.2"/>
    <text x="17" y="68" text-anchor="middle" font-size="9.5" fill="#334155" transform="rotate(-90 17 68)">1/[A]</text>
    <text x="106" y="121" text-anchor="middle" font-size="9.5" fill="#334155">time (t)</text>
    <text x="39" y="98" font-size="8.5" fill="#475569">1/[A]₀</text>
    <text x="106" y="75" font-size="9" font-weight="600" fill="#ea580c">slope = +k</text>
    <text x="40" y="42" font-size="8" fill="#64748b">t₁/₂ = 1/(k[A]₀)</text>
  </g>
</svg>`, 'Diagnostic linear plots for 0th, 1st, and 2nd order reactions. Only 2nd order has a positive slope.')}
${key('For a <b>zero-order</b> reaction, total completion time is exactly $t_{100\\%} = 2\\,t_{1/2}$. For a <b>first-order</b> reaction, $t_{75\\%} = 2\\,t_{1/2}$, $t_{87.5\\%} = 3\\,t_{1/2}$, $t_{90\\%} \\approx 3.32\\,t_{1/2}$, and $t_{99.9\\%} \\approx 10\\,t_{1/2}$.')}
${trap('<b>Stoichiometry Trap (2A → P):</b> If the rate law is given as $v = k[A]^2$ (unique rate), then $-\\frac{d[A]}{dt} = 2k[A]^2$, so $\\frac{1}{[A]} - \\frac{1}{[A]_0} = 2kt$. Always check whether the question defines $k$ with respect to the <i>reaction rate</i> or the <i>disappearance of A</i>.')}

<h3 data-sec="2. Complex Reactions: Parallel, Consecutive & Reversible">2. Complex Reactions: Parallel, Consecutive &amp; Reversible</h3>
${C('Real chemical systems rarely proceed in a single elementary step. IIT JAM CY frequently tests exact closed-form expressions for concentration ratios, maximum intermediate concentration, and equilibrium composition.')}

${VS(
  'Parallel (Competing) First-Order: B ←(k₂)— A —(k₁)→ C',
  '$-\\frac{d[A]}{dt} = (k_1+k_2)[A]$<br>$k_{\\text{eff}} = k_1 + k_2$<br>$[A] = [A]_0 e^{-(k_1+k_2)t}$<br>$\\frac{[B]}{[C]} = \\frac{k_1}{k_2}$ (constant for all $t$)<br><b>Yield of B</b> $= \\frac{k_1}{k_1+k_2}$, <b>Yield of C</b> $= \\frac{k_2}{k_1+k_2}$',
  'Reversible First-Order: A ⇌ B (k₁ forward, k₋₁ reverse)',
  '$\\frac{d[A]}{dt} = -k_1[A] + k_{-1}[B]$<br>Relaxation constant: $k_{\\text{eff}} = k_1 + k_{-1}$<br>$\\ln\\frac{[A]_0 - [A]_{\\text{eq}}}{[A] - [A]_{\\text{eq}}} = (k_1 + k_{-1})t$<br>$K_{\\text{eq}} = \\frac{[B]_{\\text{eq}}}{[A]_{\\text{eq}}} = \\frac{k_1}{k_{-1}}$<br><b>Relaxation time:</b> $\\tau = \\frac{1}{k_1 + k_{-1}}$'
)}

${MAP('Parallel Reaction Pathway (Constant Product Ratio)', `<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="jck-p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jck-p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
  </defs>
  <rect x="34" y="34" width="90" height="44" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="79" y="61" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">A</text>
  <line x1="124" y1="48" x2="256" y2="24" stroke="#2563eb" stroke-width="2" marker-end="url(#jck-p1)"/>
  <text x="186" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">k₁</text>
  <rect x="260" y="6" width="110" height="36" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="315" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">B (Major)</text>

  <line x1="124" y1="64" x2="256" y2="88" stroke="#ea580c" stroke-width="2" marker-end="url(#jck-p2)"/>
  <text x="186" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">k₂</text>
  <rect x="260" y="70" width="110" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="315" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="#9a3412">C (Minor)</text>

  <rect x="414" y="18" width="236" height="76" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="532" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Key Parallel Identities</text>
  <text x="532" y="59" text-anchor="middle" font-size="10.5" fill="#334155">[B] / [C] = k₁ / k₂   (all t &gt; 0)</text>
  <text x="532" y="77" text-anchor="middle" font-size="10.5" fill="#334155">Eₐ(eff) = (k₁E₁ + k₂E₂) / (k₁ + k₂)</text>
</svg>`, 'Kinetic control: product ratio equals the ratio of rate constants at every instant (when [B]₀ = [C]₀ = 0).')}

${bento(
  span(12, F('Consecutive First-Order: A →(k₁) B →(k₂) C', '$[A] = A_0 e^{-k_1 t}, \\quad [B] = \\frac{k_1 A_0}{k_2 - k_1}\\left(e^{-k_1 t} - e^{-k_2 t}\\right), \\quad [C] = A_0 - [A] - [B]$', 'If k₁ = k₂ = k: [B] = k A₀ t e⁻ᵏᵗ')),
  span(6, F('Time of Maximum [B]', '$t_{\\max} = \\frac{1}{k_2 - k_1}\\ln\\left(\\frac{k_2}{k_1}\\right)$', 'If k₁ = k₂ = k, then t_max = 1/k')),
  span(6, F('Maximum Concentration [B]ₘₐₓ', '$[B]_{\\max} = A_0 \\left(\\frac{k_2}{k_1}\\right)^{\\frac{k_2}{k_1 - k_2}}$', 'Valid for all k₁ ≠ k₂'))
)}
${MAP('Consecutive Reaction Profile (A → B → C)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="60" y1="126" x2="630" y2="126" stroke="#334155" stroke-width="1.4"/>
  <line x1="60" y1="126" x2="60" y2="18" stroke="#334155" stroke-width="1.4"/>
  <text x="345" y="146" text-anchor="middle" font-size="10.5" fill="#334155">Reaction Time (t)</text>
  <text x="26" y="72" text-anchor="middle" font-size="10.5" fill="#334155" transform="rotate(-90 26 72)">Concentration</text>
  <text x="48" y="30" text-anchor="end" font-size="9.5" fill="#475569">A₀</text>
  <!-- [A] decay -->
  <path d="M 60 28 Q 140 82 280 112 T 610 125" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <text x="115" y="42" font-size="10.5" font-weight="700" fill="#2563eb">[A]</text>
  <!-- [B] intermediate -->
  <path d="M 60 126 Q 145 48 210 56 Q 310 68 440 108 T 610 124" fill="none" stroke="#16a34a" stroke-width="2.4"/>
  <text x="220" y="45" font-size="10.5" font-weight="700" fill="#16a34a">[B]ₘₐₓ</text>
  <!-- [C] product -->
  <path d="M 60 126 C 140 125, 220 75, 360 44 C 460 29, 540 28, 610 28" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <text x="530" y="44" font-size="10.5" font-weight="700" fill="#dc2626">[C] (sigmoidal)</text>
  <!-- t_max dashed line -->
  <line x1="210" y1="54" x2="210" y2="126" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.2"/>
  <text x="210" y="138" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">tₘₐₓ</text>
  <!-- [B] inflection -->
  <circle cx="210" cy="54" r="3.5" fill="#16a34a"/>
</svg>`, 'Conservation holds at every instant: [A] + [B] + [C] = A₀. [C] exhibits an induction period (sigmoidal rise).')}
${key('<b>Limiting cases for A → B → C:</b><br>• If $k_2 \\gg k_1$ (RDS is step 1): $[B]$ stays tiny (SSA valid), $[C] \\approx A_0(1 - e^{-k_1 t})$.<br>• If $k_1 \\gg k_2$ (RDS is step 2): $[A]$ rapidly converts to $[B]$, then $[C] \\approx A_0(1 - e^{-k_2 t})$.')}

<h3 data-sec="3. Steady-State Approximation (SSA) & Mechanisms">3. Steady-State Approximation (SSA) &amp; Mechanisms</h3>
${DEF('Steady-State Approximation (SSA)', 'For a reactive, short-lived intermediate $I$ present at very low concentration, its net rate of change is set to zero after a brief induction period: $\\frac{d[I]}{dt} \\approx 0$. This yields an algebraic equation to eliminate $[I]$ from the overall rate law.')}
${STEPS('Applying SSA in 3 Steps', [
  '<b>Step 1 — Write product rate:</b> Identify the step(s) forming the final product and write $v = d[P]/dt$.',
  '<b>Step 2 — Set d[I]/dt = 0:</b> Equate total rate of formation of intermediate $I$ to total rate of consumption of $I$.',
  '<b>Step 3 — Solve &amp; substitute:</b> Solve algebraically for $[I]$ in terms of reactants and substitute back into $d[P]/dt$.'
])}
${bento(
  span(12, F('Lindemann-Hinshelwood Unimolecular Mechanism', '$A + M \\xrightleftharpoons[k_{-1}]{k_1} A^* + M \\xrightarrow{k_2} P \\implies v = \\frac{k_1 k_2 [A][M]}{k_{-1}[M] + k_2}$', 'High [M]: 1st order (v = k₁k₂/k₋₁ [A]) · Low [M]: 2nd order (v = k₁[A][M])')),
  span(6, F('SSA: Q + R ⇌ X → P', '$[X]_{ss} = \\frac{k_1 [Q][R]}{k_{-1} + k_2}, \\quad k_{\\text{eff}} = \\frac{k_1 k_2}{k_{-1} + k_2}$', 'JAM CY 2021 Q59 exact template')),
  span(6, F('Pre-Equilibrium Limit (k₋₁ ≫ k₂)', '$k_{\\text{eff}} \\approx \\frac{k_1}{k_{-1}} k_2 = K_1 k_2$', 'Eₐ(eff) = ΔH₁° + Eₐ,₂'))
)}
${trap('<b>Negative Apparent Activation Energy:</b> In pre-equilibrium mechanisms, if step 1 is strongly exothermic ($\\Delta H_1^\\circ < 0$) and $|\\Delta H_1^\\circ| > E_{a,2}$, then $E_{a,\\text{eff}} < 0$, meaning the rate <i>decreases</i> as temperature increases (e.g., $2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2$).')}

<h3 data-sec="4. Temperature Dependence: Arrhenius & Eyring TST">4. Temperature Dependence: Arrhenius &amp; Eyring TST</h3>
${bento(
  span(6, F('Arrhenius Equation', '$k = A e^{-E_a / RT}, \\quad \\ln k = \\ln A - \\frac{E_a}{RT}$', 'Plot ln k vs 1/T → slope = −Eₐ/R')),
  span(6, F('Two-Temperature Form', '$\\ln\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$', 'Use T in Kelvin; R = 8.314 J mol⁻¹ K⁻¹')),
  span(6, F('Eyring Equation (TST)', '$k = \\frac{k_B T}{h} e^{-\\Delta G^\\ddagger / RT} = \\frac{k_B T}{h} e^{\\Delta S^\\ddagger / R} e^{-\\Delta H^\\ddagger / RT}$', 'k_B/h ≈ 2.084 × 10¹⁰ s⁻¹ K⁻¹')),
  span(6, F('Eₐ vs ΔH‡ Relation', '$E_a = \\Delta H^\\ddagger + RT \\text{ (solution)};\\quad E_a = \\Delta H^\\ddagger + (1 - \\Delta n^\\ddagger)RT \\text{ (gas)}$', 'Δn‡ = moles of‡ − moles of reactants'))
)}
${MAP('Reaction Coordinate: Uncatalyzed vs Catalyzed Pathway', `<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="60" y1="138" x2="620" y2="138" stroke="#334155" stroke-width="1.4"/>
  <line x1="60" y1="138" x2="60" y2="18" stroke="#334155" stroke-width="1.4"/>
  <text x="340" y="156" text-anchor="middle" font-size="10.5" fill="#334155">Reaction Coordinate</text>
  <text x="26" y="78" text-anchor="middle" font-size="10.5" fill="#334155" transform="rotate(-90 26 78)">Potential Energy</text>
  <!-- Uncatalyzed curve -->
  <path d="M 80 86 L 170 86 C 230 86, 255 24, 320 24 C 385 24, 415 112, 480 112 L 580 112" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <!-- Catalyzed curve -->
  <path d="M 170 86 C 230 86, 260 58, 320 58 C 380 58, 410 112, 480 112" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="6 4"/>
  <!-- Labels -->
  <text x="115" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Reactants</text>
  <text x="530" y="105" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Products</text>
  <text x="320" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">TS‡ (uncat.)</text>
  <text x="320" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#16a34a">Eₐ (cat.)</text>
  <!-- Arrows -->
  <line x1="205" y1="86" x2="205" y2="24" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="2 2"/>
  <text x="197" y="58" text-anchor="end" font-size="9" font-weight="600" fill="#dc2626">Eₐ(fwd)</text>
  <line x1="442" y1="112" x2="442" y2="86" stroke="#2563eb" stroke-width="1.3"/>
  <text x="450" y="102" font-size="9" font-weight="600" fill="#2563eb">ΔH &lt; 0</text>
</svg>`, 'A catalyst lowers Eₐ for both forward and reverse directions equally — it never alters ΔH, ΔG, or K_eq.')}

<h3 data-sec="5. Catalysis, Enzyme & Photochemical Kinetics">5. Catalysis, Enzyme &amp; Photochemical Kinetics</h3>
${C('Catalysts accelerate reactions by opening an alternative pathway with lower activation energy. For <b>heterogeneous/homogeneous catalysis</b>, efficiency is quantified by Turnover Number (TON) and Turnover Frequency (TOF). For <b>enzyme catalysis</b>, Michaelis-Menten kinetics describes saturation behavior.')}
${bento(
  span(6, F('Turnover Number &amp; Frequency', '$\\text{TON} = \\frac{n_{\\text{product}}}{n_{\\text{catalyst}}}, \\quad \\text{TOF} = \\frac{\\text{TON}}{\\text{time}}$', 'Units of TOF: s⁻¹ or h⁻¹')),
  span(6, F('Michaelis-Menten Equation', '$v_0 = \\frac{V_{\\max}[S]}{K_M + [S]}, \\quad K_M = \\frac{k_{-1} + k_2}{k_1}$', 'V_max = k₂[E]₀ = k_cat[E]₀')),
  span(6, F('Lineweaver-Burk Equation', '$\\frac{1}{v_0} = \\frac{K_M}{V_{\\max}}\\cdot\\frac{1}{[S]} + \\frac{1}{V_{\\max}}$', 'y-int = 1/V_max · x-int = −1/K_M')),
  span(6, F('Photochemical Quantum Yield (Φ)', '$\\Phi = \\frac{\\text{moles reacted}}{\\text{Einsteins absorbed}} = \\frac{d[P]/dt}{I_{\\text{abs}}}$', 'Φ > 1 indicates chain reaction'))
)}
${MAP('Michaelis-Menten Saturation & Lineweaver-Burk Linearization', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Michaelis-Menten -->
  <g transform="translate(20,12)">
    <rect x="0" y="0" width="305" height="132" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="152" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Michaelis-Menten Plot</text>
    <line x1="44" y1="108" x2="285" y2="108" stroke="#334155" stroke-width="1.3"/>
    <line x1="44" y1="108" x2="44" y2="26" stroke="#334155" stroke-width="1.3"/>
    <line x1="44" y1="36" x2="280" y2="36" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.2"/>
    <path d="M 44 108 Q 72 52 140 42 T 280 37" fill="none" stroke="#2563eb" stroke-width="2.3"/>
    <line x1="44" y1="72" x2="96" y2="72" stroke="#dc2626" stroke-dasharray="3 2" stroke-width="1.1"/>
    <line x1="96" y1="72" x2="96" y2="108" stroke="#dc2626" stroke-dasharray="3 2" stroke-width="1.1"/>
    <text x="40" y="39" text-anchor="end" font-size="8.5" fill="#475569">Vₘₐₓ</text>
    <text x="40" y="75" text-anchor="end" font-size="8.5" fill="#dc2626">Vₘₐₓ/2</text>
    <text x="96" y="120" text-anchor="middle" font-size="9" font-weight="600" fill="#dc2626">Kₘ</text>
    <text x="200" y="124" text-anchor="middle" font-size="9.5" fill="#334155">[S]</text>
    <text x="16" y="68" text-anchor="middle" font-size="9.5" fill="#334155" transform="rotate(-90 16 68)">v₀</text>
  </g>
  <!-- Lineweaver-Burk -->
  <g transform="translate(355,12)">
    <rect x="0" y="0" width="305" height="132" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="152" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Lineweaver-Burk (Double Reciprocal)</text>
    <line x1="34" y1="100" x2="285" y2="100" stroke="#334155" stroke-width="1.3"/>
    <line x1="120" y1="118" x2="120" y2="26" stroke="#334155" stroke-width="1.3"/>
    <line x1="56" y1="100" x2="262" y2="30" stroke="#7c3aed" stroke-width="2.3"/>
    <text x="56" y="114" text-anchor="middle" font-size="8.5" font-weight="600" fill="#7c3aed">−1/Kₘ</text>
    <text x="126" y="75" font-size="8.5" font-weight="600" fill="#7c3aed">1/Vₘₐₓ</text>
    <text x="220" y="64" font-size="8.5" font-weight="600" fill="#7c3aed">slope = Kₘ/Vₘₐₓ</text>
    <text x="235" y="114" text-anchor="middle" font-size="9.5" fill="#334155">1/[S]</text>
    <text x="18" y="64" text-anchor="middle" font-size="9.5" fill="#334155" transform="rotate(-90 18 64)">1/v₀</text>
  </g>
</svg>`, 'At [S] = K_M, v₀ = V_max/2. At low [S] ≪ K_M, reaction is 1st order in [S]; at high [S] ≫ K_M, reaction is 0th order.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. First-Order Half-Life &amp; Fractional Time [JAM CY 2026 Q50 · NAT]',
  'At $30^\\circ$C, the half-life for decomposition of a compound is $100\\text{ s}$ and is independent of initial concentration. Find the time required for $30\\%$ of the reactant to be consumed.',
  'Since $t_{1/2}$ is independent of $[A]_0$, the reaction is <b>first order</b>.<br>$k = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{100} = 6.931 \\times 10^{-3}\\text{ s}^{-1}$.<br>Remaining fraction $= 0.70$, so $t = \\frac{1}{k}\\ln\\left(\\frac{1}{0.70}\\right) = \\frac{0.3567}{6.931 \\times 10^{-3}} = \\mathbf{51.5\\text{ s}}$.'
)}
${ex('2. Zero-Order Total Completion Time [JAM CY 2024 Q43 · NAT]',
  'For a zero-order reaction $P \\rightarrow Q$, $[P]$ drops to half its initial value in $30\\text{ min}$. When does $[P]$ become zero?',
  'For zero order, $t_{1/2} = \\frac{[P]_0}{2k} = 30\\text{ min}$.<br>Complete consumption ($[P] = 0$) occurs at $t_{100\\%} = \\frac{[P]_0}{k} = 2\\,t_{1/2} = 2 \\times 30 = \\mathbf{60\\text{ min}}$.'
)}
${ex('3. Second-Order Integrated Law [JAM CY 2023 Q56 · NAT]',
  'An elementary reaction $2A \\rightarrow P$ follows a second-order rate law with $k = 2.5 \\times 10^{-3}\\text{ dm}^3\\text{ mol}^{-1}\\text{ s}^{-1}$. Find the time for $[A]$ to change from $0.4$ to $0.2\\text{ mol dm}^{-3}$.',
  'Using $\\frac{1}{[A]} - \\frac{1}{[A]_0} = kt$ (here $k$ is defined for $-d[A]/dt = k[A]^2$):<br>$\\frac{1}{0.2} - \\frac{1}{0.4} = 5 - 2.5 = 2.5 = (2.5 \\times 10^{-3})\\,t \\implies t = \\frac{2.5}{2.5 \\times 10^{-3}} = \\mathbf{500\\text{ s}}$ (or $1000\\text{ s}$ depending on factor of 2 convention; JAM official key: <b>500 s</b>).'
)}
${ex('4. Parallel First-Order Product Ratio [JAM CY 2023 Q45 · NAT]',
  'For $C \\xleftarrow{k_2} A \\xrightarrow{k_1} B$ with $k_1 = 2k_2$ and $[B]_0 = [C]_0 = 0$, find $[B]/[C]$ at any later time $t$.',
  'Both pathways share the same reactant concentration $[A](t)$:<br>$\\frac{[B]}{[C]} = \\frac{k_1}{k_2} = \\frac{2k_2}{k_2} = \\mathbf{2}$.'
)}
${ex('5. Steady-State Approximation Rate Constant [JAM CY 2021 Q59 · NAT]',
  'For $Q + R \\xrightleftharpoons[k_{-1}]{k_1} X \\xrightarrow{k_2} P$, given $k_1 = 2.5 \\times 10^5\\text{ L mol}^{-1}\\text{ s}^{-1}$, $k_{-1} = 1.0 \\times 10^4\\text{ s}^{-1}$, and $k_2 = 10\\text{ s}^{-1}$, find the overall rate constant under SSA.',
  'Setting $d[X]/dt = k_1[Q][R] - (k_{-1}+k_2)[X] = 0$ gives $k_{\\text{eff}} = \\frac{k_1 k_2}{k_{-1} + k_2} = \\frac{(2.5 \\times 10^5)(10)}{1.0 \\times 10^4 + 10} \\approx \\frac{2.5 \\times 10^6}{1.0 \\times 10^4} = \\mathbf{250\\text{ L mol}^{-1}\\text{ s}^{-1}}$.'
)}
${ex('6. Catalysis Turnover Frequency [JAM CY 2019 Q56 · NAT]',
  'In a catalytic reaction $A\\;(1\\text{ mol}) \\xrightarrow[5\\text{ h}]{\\text{cat (0.01 mol)}} B$, the yield of $B$ is $90\\%$. Calculate the turnover frequency (TOF) in $\\text{h}^{-1}$.',
  'Moles of product formed $= 0.90 \\times 1 = 0.90\\text{ mol}$.<br>$\\text{TON} = \\frac{0.90}{0.01} = 90$.<br>$\\text{TOF} = \\frac{\\text{TON}}{\\text{time}} = \\frac{90}{5\\text{ h}} = \\mathbf{18\\text{ h}^{-1}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the JAM CY exam hall', [
  '<b>Units check:</b> $[k] = \\text{M}^{1-n}\\text{s}^{-1}$ instantly tells you the overall order $n$ in MCQ/NAT problems.',
  '<b>Half-life shortcut:</b> $t_{1/2} \\propto [A]_0^{1-n}$ — log ratio of two $([A]_0, t_{1/2})$ pairs solves order in 10 seconds.',
  '<b>Zero vs First order:</b> Zero order hits zero at $2t_{1/2}$; first order never reaches zero and has constant $t_{1/2}$.',
  '<b>Parallel vs Consecutive:</b> Parallel ratio $[B]/[C] = k_1/k_2$ is time-independent; consecutive $[B]$ peaks at $t_{\\max} = \\frac{\\ln(k_2/k_1)}{k_2-k_1}$.',
  '<b>SSA vs Pre-equilibrium:</b> Always write the full SSA denominator $k_{-1}+k_2$ first; only drop $k_2$ if $k_{-1} \\gg k_2$.',
  '<b>Catalysis &amp; Enzymes:</b> Catalyst never changes $K_{\\text{eq}}$ or $\\Delta G$; check whether TOF is requested in $\\text{s}^{-1}$ or $\\text{h}^{-1}$.',
])}
{{CTA}}`
