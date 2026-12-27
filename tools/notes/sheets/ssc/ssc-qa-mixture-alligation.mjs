import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Weighted averages, cross-alligation ratios, constant-component mixing, and repeated replacement shortcuts for SSC CGL Tier 1 & Tier 2.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude', 'Kiran SSC Mathematics Chapterwise', 'SSC CGL PYQs 2017–2026'],
  scope: 'Alligation rule, mixtures & adding/removing a component, repeated replacement, mixing vessels, cost/selling-price alligation',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2017–26)', '135 MCQs (Alligation: 121, Mixtures: 13, Replacement: 1)'],
  ['Core Focus', 'Cross-alligation ratio, constant-quantity method, repeated milk–water replacement, mixed-percentage blending'],
  ['Top Traps', 'Using SP instead of CP in alligation; forgetting that removing a mixture removes components in the same ratio; mixing up fraction remaining vs. fraction removed'],
])}

${MAP('Concept Map: Mixture & Alligation', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ma-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="50" width="130" height="54" rx="8" fill="#0f172a"/>
  <text x="75" y="73" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Mixture &amp;</text>
  <text x="75" y="90" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Alligation</text>

  <line x1="140" y1="62" x2="188" y2="30" stroke="#475569" stroke-width="1.5" marker-end="url(#ma-arr)"/>
  <line x1="140" y1="77" x2="188" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#ma-arr)"/>
  <line x1="140" y1="92" x2="188" y2="124" stroke="#475569" stroke-width="1.5" marker-end="url(#ma-arr)"/>

  <rect x="195" y="8" width="215" height="40" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="302" y="25" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">1. Cross-Alligation Rule</text>
  <text x="302" y="40" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="10">Find mixing ratio from mean value</text>

  <rect x="195" y="57" width="215" height="40" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="302" y="74" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">2. Add / Remove Component</text>
  <text x="302" y="89" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">Equate the unchanged component</text>

  <rect x="195" y="106" width="215" height="40" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="302" y="123" text-anchor="middle" fill="#7c2d12" font-family="system-ui,sans-serif" font-size="11" font-weight="700">3. Replacement Process</text>
  <text x="302" y="138" text-anchor="middle" fill="#9a3412" font-family="system-ui,sans-serif" font-size="10">Multiply by remaining fraction each step</text>

  <line x1="410" y1="28" x2="458" y2="28" stroke="#475569" stroke-width="1.5" marker-end="url(#ma-arr)"/>
  <line x1="410" y1="77" x2="458" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#ma-arr)"/>
  <line x1="410" y1="126" x2="458" y2="126" stroke="#475569" stroke-width="1.5" marker-end="url(#ma-arr)"/>

  <rect x="465" y="8" width="205" height="40" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="567" y="25" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600">Price, %, Avg, Speed, SI</text>
  <text x="567" y="40" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="10">Ratio = (D - M) : (M - C)</text>

  <rect x="465" y="57" width="205" height="40" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="567" y="74" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600">Dilution &amp; Concentration</text>
  <text x="567" y="89" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="10">C1 V1 = C2 V2 (for solute)</text>

  <rect x="465" y="106" width="205" height="40" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="567" y="123" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600">Pure &amp; Non-Pure Starts</text>
  <text x="567" y="138" text-anchor="middle" fill="#475569" font-family="system-ui,sans-serif" font-size="10">Final = Init x (1 - x/V) power n</text>
</svg>`, 'Three core pillars solve almost every SSC CGL Mixture & Alligation question in under 30 seconds.')}

<h3 data-sec="Rule of Alligation & Cross Diagram">1. Rule of Alligation &amp; Cross Diagram</h3>
${C('<strong>Alligation</strong> is simply a fast visual rearrangement of the weighted average equation. When a cheaper ingredient of value $c$ and a dearer ingredient of value $d$ are mixed to obtain a mean value $m$ (always $c < m < d$), their mixing ratio is the inverse ratio of their distances from the mean.')}

${MAP('The Cross-Alligation Diagram', `<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="15" width="160" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="100" y="34" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Cheaper (c)</text>
  <text x="100" y="50" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="10">e.g. Rs. 240/kg or 30%</text>

  <rect x="460" y="15" width="160" height="44" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="540" y="34" text-anchor="middle" fill="#991b1b" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Dearer (d)</text>
  <text x="540" y="50" text-anchor="middle" fill="#b91c1c" font-family="system-ui,sans-serif" font-size="10">e.g. Rs. 300/kg or 50%</text>

  <line x1="180" y1="45" x2="262" y2="75" stroke="#475569" stroke-width="1.6"/>
  <line x1="460" y1="45" x2="378" y2="75" stroke="#475569" stroke-width="1.6"/>

  <rect x="255" y="60" width="130" height="44" rx="22" fill="#0f172a"/>
  <text x="320" y="79" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">Mean Value (m)</text>
  <text x="320" y="95" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="10">c < m < d always</text>

  <line x1="262" y1="90" x2="180" y2="118" stroke="#16a34a" stroke-width="1.6"/>
  <line x1="378" y1="90" x2="460" y2="118" stroke="#16a34a" stroke-width="1.6"/>

  <rect x="20" y="110" width="160" height="42" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="100" y="129" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Quantity of c  ~  (d - m)</text>
  <text x="100" y="144" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">Difference along right diagonal</text>

  <rect x="460" y="110" width="160" height="42" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="540" y="129" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Quantity of d  ~  (m - c)</text>
  <text x="540" y="144" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10">Difference along left diagonal</text>
</svg>`, 'Always subtract diagonally: cheaper quantity is proportional to (d − m) and dearer quantity to (m − c).')}

${bento(
  span(6, F('Alligation Ratio Formula', '$$\\frac{Q_c}{Q_d} = \\frac{d - m}{m - c}$$', 'Valid when $c, d, m$ are in the exact same unit and same basis.')),
  span(6, F('Weighted Mean (Reverse Use)', '$$m = \\frac{c\\,Q_c + d\\,Q_d}{Q_c + Q_d}$$', 'Use when quantities $Q_c, Q_d$ are given and $m$ is asked.')),
)}

${T(['Quantity being alligated ($c, d, m$)', 'Ratio obtained ($Q_c : Q_d$)', 'Mandatory SSC Check'], [
  ['Cost Price (Rs/kg or Rs/L)', 'Mass / Volume ratio', 'Convert SP to CP first: $\\text{CP} = \\text{SP} / (1 + p/100)$'],
  ['Concentration (% alcohol, acid, milk)', 'Volume ratio of mixtures', 'Use same component (e.g., all % acid, or all % water)'],
  ['Profit % / Loss % on two parts', 'Cost price ratio', 'Write loss as negative % (e.g., $-10\\%$)'],
  ['Simple Interest rate (% p.a.)', 'Principal ratio', 'Keep time $T$ identical for both parts'],
  ['Speed (km/h) of two journeys', 'Time ratio (NOT distance)', 'Distance ratio = speed $\\times$ time ratio'],
])}

${trap('<strong>SP vs CP Trap:</strong> If a merchant mixes Rs. 240/kg and Rs. 300/kg tea and sells the mixture at Rs. 324/kg at a 20% profit, do <em>not</em> put 324 in the middle. First find mean CP $= 324 / 1.2 = 270$, then alligate 240, 300 with 270 to get $1:1$.')}

<h3 data-sec="Constant-Component Method (Adding or Removing)">2. Constant-Component Method (Adding or Removing)</h3>
${C('When you <strong>add pure water</strong> (or pure acid/salt) to a mixture, the <em>other</em> component remains completely unchanged. Equating that unchanged component before and after gives the answer in one line — faster than alligation.')}

${bento(
  span(6, F('Conservation of Unchanged Component', '$$C_1 V_1 = C_2 V_2$$', 'Where $C$ is the concentration (fraction or %) of the component that is <strong>NOT</strong> added or evaporated.')),
  span(6, F('Ratio Balancing Shortcut', '$$\\text{If } A:B \\to A:B\' \\text{ (only } B \\text{ added)}$$', 'Multiply ratios so $A$-parts are equal; added $B = (B\' - B)$ parts.')),
)}

${STEPS('One-Line Water Addition Formula', [
  'Identify the <strong>constant component</strong> (e.g., if water is added, acid/milk/salt is constant).',
  'Compute its quantity: $Q_{\\text{const}} = \\text{initial volume} \\times \\text{initial fraction}$.',
  'Divide by the new fraction of that constant component: $V_{\\text{new}} = \\dfrac{Q_{\\text{const}}}{\\text{new fraction}}$.',
  'Added water $= V_{\\text{new}} - V_{\\text{initial}}$.',
])}

${key('<strong>Shortcut for "From ratio $a:b$ to $c:d$":</strong> Suppose 50 L has acid : water $= 3:2$ and we add water to make it $1:1$. Since acid is constant, rewrite $1:1$ as $3:3$. Water rose from 2 parts to 3 parts ($+1$ part). Since $3+2 = 5$ parts $= 50\\text{ L}$, $1$ part $= \\mathbf{10\\text{ L}}$.')}

<h3 data-sec="Mixing Two or More Vessels">3. Mixing Two or More Vessels</h3>
${C('When two vessels $V_1$ and $V_2$ containing acid and water in ratios $a:b$ and $c:d$ are mixed, always equalize their total parts before adding (when mixed in equal quantities), or scale by their volume ratio $m:n$.')}

${bento(
  span(6, F('Equal Volumes ($V_1 = V_2$)', '$$\\text{Acid} : \\text{Water} = \\left(\\frac{a}{a+b} + \\frac{c}{c+d}\\right) : \\left(\\frac{b}{a+b} + \\frac{d}{c+d}\\right)$$', 'Quickest method: take LCM of $(a+b)$ and $(c+d)$ to make total parts equal.')),
  span(6, F('Unequal Volumes ($m : n$)', '$$\\text{Final Acid} = \\frac{m\\cdot\\frac{a}{a+b} + n\\cdot\\frac{c}{c+d}}{m+n}$$', 'When $8$ L of a $1:3$ solution replaces $8$ L of a $3:1$ solution, mix $32:8 = 4:1$.')),
)}

${MAP('Visual: Replacing Part of a Mixture with Another Solution', `<svg viewBox="0 0 660 120" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ma-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="15" y="18" width="165" height="84" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="97" y="42" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">Initial Vessel (V)</text>
  <text x="97" y="61" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="10.5">Ratio = a : b</text>
  <text x="97" y="79" text-anchor="middle" fill="#3b82f6" font-family="system-ui,sans-serif" font-size="10">Remove x litres</text>

  <line x1="180" y1="60" x2="228" y2="60" stroke="#475569" stroke-width="1.6" marker-end="url(#ma-arr2)"/>

  <rect x="235" y="18" width="185" height="84" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <text x="327" y="42" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">Remaining (V - x)</text>
  <text x="327" y="61" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10.5">Ratio STILL a : b!</text>
  <text x="327" y="79" text-anchor="middle" fill="#16a34a" font-family="system-ui,sans-serif" font-size="10">+ Add x litres of ratio c : d</text>

  <line x1="420" y1="60" x2="468" y2="60" stroke="#475569" stroke-width="1.6" marker-end="url(#ma-arr2)"/>

  <rect x="475" y="18" width="170" height="84" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="560" y="42" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700">Final Vessel (V)</text>
  <text x="560" y="61" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10.5">Mix (V - x) of a:b</text>
  <text x="560" y="79" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10.5">with x of c:d</text>
</svg>`, 'Removing x litres from a mixture NEVER changes the ratio of the remaining (V − x) litres.')}

<h3 data-sec="Repeated Replacement Formula">4. Repeated Replacement Formula</h3>
${C('This is one of the highest-frequency SSC CGL archetypes. When a vessel of volume $V$ initially contains $Q_0$ of a liquid (pure or mixed) and you repeatedly remove $x$ litres and replace it with <strong>water (0% of that liquid)</strong> $n$ times, the remaining quantity decays geometrically.')}

${bento(
  span(6, F('Same Quantity $x$ Replaced $n$ Times', '$$Q_n = Q_0 \\left(1 - \\frac{x}{V}\\right)^n$$', 'For a pure liquid, $Q_0 = V$. For a mixture, $Q_0$ is the initial quantity (or %) of the tracked component.')),
  span(6, F('Different Quantities $x_1, x_2, \\dots$ Replaced', '$$Q_n = Q_0 \\left(1 - \\frac{x_1}{V}\\right)\\left(1 - \\frac{x_2}{V}\\right)\\cdots$$', 'Just multiply by the remaining fraction at each step!')),
)}

${MAP('Geometric Decay in Repeated Replacement (30 L Milk, 6 L Replaced Each Step)', `<svg viewBox="0 0 640 135" width="100%" xmlns="http://www.w3.org/2000/svg">
  <line x1="50" y1="108" x2="610" y2="108" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="75" y="18" width="60" height="90" rx="4" fill="#2563eb"/>
  <text x="105" y="13" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">30.0 L</text>
  <text x="105" y="123" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">n = 0 (100%)</text>

  <rect x="180" y="36" width="60" height="72" rx="4" fill="#3b82f6"/>
  <text x="210" y="31" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">24.0 L</text>
  <text x="210" y="123" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">n = 1 (x 4/5)</text>

  <rect x="285" y="50" width="60" height="58" rx="4" fill="#60a5fa"/>
  <text x="315" y="45" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">19.2 L</text>
  <text x="315" y="123" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">n = 2 (x 16/25)</text>

  <rect x="390" y="62" width="60" height="46" rx="4" fill="#93c5fd"/>
  <text x="420" y="57" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">15.36 L</text>
  <text x="420" y="123" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">n = 3 (x 64/125)</text>

  <rect x="495" y="71" width="60" height="37" rx="4" fill="#bfdbfe"/>
  <text x="525" y="66" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700">12.29 L</text>
  <text x="525" y="123" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">n = 4 (x 256/625)</text>
</svg>`, 'Each 6 L replacement removes 20% of the CURRENT milk, leaving 80% (4/5) of what was just there.')}

${VS('Replacement with Water vs. Replacement with Pure Liquid', [
  ['Replacing with water (0% milk)', 'Track <strong>milk</strong>: $M_n = M_0 (1 - x/V)^n$'],
  ['Replacing with pure acid (100% acid)', 'Track <strong>water</strong> (the component being diluted!): $W_n = W_0 (1 - x/V)^n$'],
  ['One step water, next step pure acid', 'Do step-by-step: track acid after step 1, then track water after step 2'],
])}

<h3 data-sec="Speed Powers & Fraction Table">5. Speed Powers &amp; Fraction Table</h3>
${C('Memorizing powers of common remaining fractions saves 20–30 seconds on every replacement question.')}

${T(['Removed % ($x/V$)', 'Remaining Fraction $(1 - x/V)$', '$n = 2$', '$n = 3$', '$n = 4$'], [
  ['$10\\%$ ($1/10$)', '$9/10 = 0.9$', '$81/100 = 81\\%$', '$729/1000 = 72.9\\%$', '$65.61\\%$'],
  ['$20\\%$ ($1/5$)', '$4/5 = 0.8$', '$16/25 = 64\\%$', '$64/125 = 51.2\\%$', '$256/625 = 40.96\\%$'],
  ['$25\\%$ ($1/4$)', '$3/4 = 0.75$', '$9/16 = 56.25\\%$', '$27/64 = 42.19\\%$', '$81/256 = 31.64\\%$'],
  ['$33\\frac{1}{3}\\%$ ($1/3$)', '$2/3$', '$4/9 = 44.44\\%$', '$8/27 = 29.63\\%$', '$16/81 = 19.75\\%$'],
  ['$50\\%$ ($1/2$)', '$1/2 = 0.5$', '$1/4 = 25\\%$', '$1/8 = 12.5\\%$', '$1/16 = 6.25\\%$'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Replacement with Different Concentration (SSC CGL 2025)',
  'A tank contains 120 L of liquid, 30% of which is alcohol. If 30 L of this mixture is replaced by another liquid containing 50% alcohol, what is the % of alcohol in the resulting solution?',
  'After removing 30 L, remaining volume $= 90\\text{ L}$ (still 30% alcohol). We mix $90\\text{ L}$ of 30% with $30\\text{ L}$ of 50% (ratio $3:1$).<br/>Weighted mean $= \\dfrac{3(30) + 1(50)}{3 + 1} = \\dfrac{90 + 50}{4} = \\mathbf{35\\%}$.')}

${ex('2. Repeated Replacement with Water (SSC CGL 2025)',
  'A container has 60 L of acid and water in ratio $7:3$. 20% of the mixture is taken out and replaced with water. This operation is repeated once more. What is the final % of acid?',
  'Initial acid $= 70\\%$. Each step removes $20\\%$ ($1/5$), leaving $4/5 = 0.8$ of the acid.<br/>After 2 operations: Final acid $= 70\\% \\times (0.8)^2 = 70\\% \\times 0.64 = \\mathbf{44.8\\%}$.')}

${ex('3. Pure Milk 4-Step Replacement (SSC CGL 2025)',
  'A 30 L container of pure milk undergoes a 6 L removal and 6 L water replacement process, repeated 4 times. Approximately how much original milk remains?',
  'Fraction removed each time $= 6/30 = 1/5$, so fraction remaining $= 4/5 = 0.8$.<br/>Milk remaining $= 30 \\times (0.8)^4 = 30 \\times 0.4096 = \\mathbf{12.288\\text{ L}} \\approx \\mathbf{12.3\\text{ L}}$.')}

${ex('4. Constant-Component Ratio Change (SSC CGL 2025)',
  'A 30 L mixture of oil and kerosene contains them in the ratio $2:1$. Some kerosene is added, changing the ratio to $1:2$. How much kerosene was added?',
  'Oil is unchanged! Rewrite the new ratio $1:2$ as $2:4$ so oil stays at $2$ parts.<br/>Initial total $= 2+1 = 3$ parts $= 30\\text{ L} \\Rightarrow 1$ part $= 10\\text{ L}$.<br/>Kerosene rose from $1$ part to $4$ parts ($+3$ parts) $= 3 \\times 10 = \\mathbf{30\\text{ L}}$.')}

${ex('5. Mixed 2-Step Replacement (SSC CGL 2025)',
  'A 100 L mixture has acid : water $= 4:1$. 20 L is removed and replaced with water. Then 20 L is again removed and replaced with pure acid. What is the final % of acid?',
  'Initial: 80 L acid, 20 L water.<br/><strong>Step 1 (replace 20 L with water):</strong> Remaining acid $= 80 \\times \\frac{80}{100} = 64\\text{ L}$, water $= 36\\text{ L}$.<br/><strong>Step 2 (replace 20 L with pure acid):</strong> Remaining water $= 36 \\times \\frac{80}{100} = 28.8\\text{ L}$.<br/>Final acid $= 100 - 28.8 = \\mathbf{71.2\\text{ L}}$ ($\\mathbf{71.2\\%}$).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Exam-hall quick check (30 seconds before marking)', [
  '<strong>Same basis:</strong> In cross-alligation, check that $c, d, m$ are all Cost Prices (never mix CP with SP) or all % of the <em>same</em> component.',
  '<strong>Check bounds:</strong> The mean value $m$ must strictly lie between $c$ and $d$.',
  '<strong>Constant component:</strong> If only water is added, track acid/milk/salt; if only pure acid is added, track water.',
  '<strong>Ratio stability:</strong> Taking out $x$ L from a mixture leaves the ratio of the remaining $(V-x)$ L completely unchanged.',
  '<strong>Repeated replacement:</strong> Use $Q_n = Q_0(1 - x/V)^n$ on the component that is <em>not</em> being poured in.',
])}
{{CTA}}`
