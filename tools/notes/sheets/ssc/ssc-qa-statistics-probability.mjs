import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Fast SSC Tier-II revision for central tendency (mean, median, mode), dispersion, and core probability—built around grouped-data formulas, the empirical relation, and inclusion-exclusion.',
  refs: ['NCERT Class 10–11 Statistics & Probability', 'SSC CGL Tier-II PYQs 2017–2026'],
  scope: 'Mean, Median & Mode (ungrouped & grouped), Empirical Formula, Dispersion (Range, Variance, SD), Basic & Compound Probability',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '25 tagged MCQs (mostly Tier-II Paper-I); 24 on mean–median–mode & 1 direct probability, plus several hybrid set-probability stems.'],
  ['Focus', 'Grouped median/mode formulas, empirical rule (Mode = 3 Median − 2 Mean), inclusive class boundaries, and independent/union probability.'],
  ['Traps', 'Forgetting to sort before finding median; not converting inclusive classes (25–29 → 24.5–29.5); counting A∩B twice in P(A∪B).'],
])}

${MAP('Concept Map: Statistics & Probability', `<svg id="sp-map" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="sp-map-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="18" width="142" height="84" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="79" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Central Tendency</text>
  <text x="79" y="61" text-anchor="middle" font-size="10" fill="#334155">Mean (average)</text>
  <text x="79" y="76" text-anchor="middle" font-size="10" fill="#334155">Median (middle)</text>
  <text x="79" y="91" text-anchor="middle" font-size="10" fill="#334155">Mode (most freq.)</text>

  <line x1="150" y1="60" x2="178" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#sp-map-arr)"/>

  <rect x="180" y="18" width="146" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="253" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Grouped &amp; Empirical</text>
  <text x="253" y="61" text-anchor="middle" font-size="10" fill="#334155">Class midpoints xᵢ</text>
  <text x="253" y="76" text-anchor="middle" font-size="10" fill="#334155">Median &amp; Modal class</text>
  <text x="253" y="91" text-anchor="middle" font-size="10" fill="#334155">Mode = 3Med − 2Mean</text>

  <line x1="326" y1="60" x2="354" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#sp-map-arr)"/>

  <rect x="356" y="18" width="142" height="84" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="427" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Dispersion</text>
  <text x="427" y="61" text-anchor="middle" font-size="10" fill="#334155">Range = Max − Min</text>
  <text x="427" y="76" text-anchor="middle" font-size="10" fill="#334155">Variance σ² &amp; SD σ</text>
  <text x="427" y="91" text-anchor="middle" font-size="10" fill="#334155">CV = (σ / Mean) × 100</text>

  <line x1="498" y1="60" x2="526" y2="60" stroke="#475569" stroke-width="1.4" marker-end="url(#sp-map-arr)"/>

  <rect x="528" y="18" width="144" height="84" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="600" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9d174d">Probability</text>
  <text x="600" y="61" text-anchor="middle" font-size="10" fill="#334155">0 ≤ P(E) ≤ 1</text>
  <text x="600" y="76" text-anchor="middle" font-size="10" fill="#334155">Addition (A ∪ B)</text>
  <text x="600" y="91" text-anchor="middle" font-size="10" fill="#334155">Independent (A ∩ B)</text>
</svg>`, 'High-yield roadmap covering every SSC CGL Tier-II Statistics & Probability question type.')}

<h3 data-sec="Mean, Median & Mode (Ungrouped)">1. Mean, Median &amp; Mode (Ungrouped)</h3>
${C('For raw (ungrouped) data, SSC tests speed and careful ordering. Always scan whether you are asked for the <b>arithmetic mean</b>, the <b>median</b> (positional middle), or the <b>mode</b> (highest frequency).')}

${bento(
  span(4, F('Arithmetic Mean', '$\\bar{x} = \\dfrac{\\sum x_i}{n}$', 'With frequencies: $\\frac{\\sum f_i x_i}{\\sum f_i}$')),
  span(4, F('Median (Sorted Data)', 'Odd $n$: $\\left(\\frac{n+1}{2}\\right)^{\\text{th}}$ term', 'Even $n$: avg of $\\frac{n}{2}^{\\text{th}}$ and $\\left(\\frac{n}{2}+1\\right)^{\\text{th}}$')),
  span(4, F('Mode', '$\\text{Most frequent value}$', 'Can be none, unique, or multimodal')),
)}

${T(['Measure', 'Affected by Outliers?', 'Algebraic Shift ($x_i \\to ax_i + b$)', 'Best Used When'], [
  ['Mean ($\\bar{x}$)', 'Yes — strongly pulled', 'New mean $= a\\bar{x} + b$', 'Symmetric data, no extremes'],
  ['Median ($M$)', 'No — robust', 'New median $= aM + b$', 'Skewed data or open-ended classes'],
  ['Mode ($Z$)', 'No — depends on peak', 'New mode $= aZ + b$', 'Categorical or peak-frequency data'],
])}

${key('<b>Assumed-mean shortcut:</b> Subtract a convenient midpoint $A$ from every observation: $\\bar{x} = A + \\dfrac{\\sum f_i (x_i - A)}{\\sum f_i}$. For step-deviation with equal class width $h$: $\\bar{x} = A + h \\cdot \\dfrac{\\sum f_i u_i}{\\sum f_i}$ where $u_i = \\dfrac{x_i - A}{h}$.')}
${trap('Never take the median of an unsorted list! In SSC Tier-II, 10–12 numbers are deliberately scrambled (e.g., 12, 13, 16, 18, 14, 19, 13, 17, 15, 11). Sort first, then average the middle two for even $n$.')}

<h3 data-sec="Grouped Data Formulas">2. Grouped Data Formulas</h3>
${C('When data is given in class intervals (like 0–20, 20–40, ...), first check if classes are <b>exclusive (continuous)</b> or <b>inclusive (discontinuous)</b>. For inclusive classes such as 25–29, 30–34, convert boundaries by subtracting 0.5 from the lower limit and adding 0.5 to the upper limit (24.5–29.5, 29.5–34.5). Note that class midpoints $x_i$ stay unchanged!')}

${bento(
  span(6, F('Grouped Mean', '$\\bar{x} = \\dfrac{\\sum f_i x_i}{\\sum f_i}$', '$x_i = \\frac{\\text{lower} + \\text{upper}}{2}$ (class mark)')),
  span(6, F('Grouped Median', '$M = l + \\left(\\dfrac{\\frac{N}{2} - cf}{f}\\right) h$', '$l$ = lower limit of median class, $cf$ = cum. freq. before it')),
)}
${bento(
  span(12, F('Grouped Mode (Modal Class = highest frequency $f_1$)', '$Z = l + \\left(\\dfrac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) h$', '$f_0$ = freq. of class before modal class, $f_2$ = freq. of class after modal class, $h$ = class width')),
)}

${MAP('Visual Guide: Modal Class Histogram', `<svg id="sp-hist" viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="60" y1="132" x2="620" y2="132" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="18" x2="60" y2="132" stroke="#334155" stroke-width="1.5"/>
  <rect x="110" y="92" width="110" height="40" fill="#e2e8f0" stroke="#64748b"/>
  <text x="165" y="116" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Prev Class</text>
  <rect x="220" y="64" width="110" height="68" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="275" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">f0</text>
  <rect x="330" y="28" width="110" height="104" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
  <text x="385" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">f1 (Modal)</text>
  <rect x="440" y="58" width="110" height="74" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.3"/>
  <text x="495" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">f2</text>
  <line x1="220" y1="64" x2="440" y2="28" stroke="none"/>
  <line x1="330" y1="64" x2="440" y2="58" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="440" y1="28" x2="330" y2="58" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="378" y1="45" x2="378" y2="132" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/>
  <circle cx="378" cy="132" r="3.5" fill="#dc2626"/>
  <text x="330" y="149" text-anchor="middle" font-size="10.5" fill="#334155">l</text>
  <text x="378" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Mode Z</text>
  <text x="440" y="149" text-anchor="middle" font-size="10.5" fill="#334155">l + h</text>
  <line x1="332" y1="120" x2="438" y2="120" stroke="#0f172a" stroke-width="1"/>
  <text x="385" y="114" text-anchor="middle" font-size="10" fill="#0f172a">width h</text>
</svg>`, 'The mode Z lies inside the modal class (tallest bar f1), pulled closer to the taller adjacent bar (f0 or f2).')}

${STEPS('4-step grouped median algorithm', [
  'Build the cumulative frequency ($cf$) column running top-to-bottom.',
  'Compute $N = \\sum f_i$ and find $\\frac{N}{2}$.',
  'Locate the <b>median class</b>: the first class whose $cf \\ge \\frac{N}{2}$.',
  'Plug $l$, $cf$ (of the <i>preceding</i> class), $f$ (of the median class), and $h$ into $M = l + \\frac{N/2 - cf}{f} h$.',
])}

<h3 data-sec="Empirical Relation & Skewness">3. Empirical Relation &amp; Skewness</h3>
${C('For moderately skewed distributions, Karl Pearson’s empirical formula connects all three measures of central tendency. SSC frequently asks you to compute Mode using the empirical formula even when raw data is given.')}

${bento(
  span(6, F('Empirical Formula (Must Memorize)', '$\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$', 'Equivalent: $\\text{Mean} - \\text{Mode} = 3(\\text{Mean} - \\text{Median})$')),
  span(6, F('Rearranged Forms', '$\\text{Median} = \\dfrac{\\text{Mode} + 2\\,\\text{Mean}}{3}$', '$\\text{Mean} = \\dfrac{3\\,\\text{Median} - \\text{Mode}}{2}$')),
)}

${MAP('Distribution Shape: Mean, Median & Mode Order', `<svg id="sp-skew" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Symmetric -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="205" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="102" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Symmetric (Normal)</text>
    <path d="M 18 106 Q 60 106 78 65 Q 102 22 126 65 Q 144 106 187 106" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="102" y1="36" x2="102" y2="106" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="102" y="122" text-anchor="middle" font-size="9.5" fill="#334155">Mean = Median = Mode</text>
  </g>
  <!-- Right-skewed -->
  <g transform="translate(237,10)">
    <rect x="0" y="0" width="205" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="102" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Positively Skewed (Right)</text>
    <path d="M 18 106 Q 42 104 58 45 Q 72 24 96 68 Q 128 104 187 106" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <line x1="65" y1="34" x2="65" y2="106" stroke="#059669" stroke-width="1.3"/>
    <line x1="88" y1="54" x2="88" y2="106" stroke="#2563eb" stroke-width="1.3"/>
    <line x1="115" y1="84" x2="115" y2="106" stroke="#dc2626" stroke-width="1.3"/>
    <text x="102" y="122" text-anchor="middle" font-size="9.5" fill="#334155">Mode &lt; Median &lt; Mean</text>
  </g>
  <!-- Left-skewed -->
  <g transform="translate(459,10)">
    <rect x="0" y="0" width="205" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="102" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Negatively Skewed (Left)</text>
    <path d="M 18 106 Q 77 104 109 68 Q 133 24 147 45 Q 163 104 187 106" fill="#fce7f3" stroke="#db2777" stroke-width="1.8"/>
    <line x1="90" y1="84" x2="90" y2="106" stroke="#dc2626" stroke-width="1.3"/>
    <line x1="117" y1="54" x2="117" y2="106" stroke="#2563eb" stroke-width="1.3"/>
    <line x1="140" y1="34" x2="140" y2="106" stroke="#059669" stroke-width="1.3"/>
    <text x="102" y="122" text-anchor="middle" font-size="9.5" fill="#334155">Mean &lt; Median &lt; Mode</text>
  </g>
</svg>`, 'Median always stays between Mode and Mean in a skewed distribution.')}

${trap('When an SSC question says <i>"Using empirical formula, calculate the mode"</i>, do <b>not</b> just pick the most repeated number in the list! Compute the actual Mean and Median first, then plug into $3M - 2\\bar{x}$.')}

<h3 data-sec="Measures of Dispersion">4. Measures of Dispersion</h3>
${C('Dispersion measures how tightly or widely data spreads around the average. Know the exact effect of adding or multiplying a constant to every term.')}

${bento(
  span(4, F('Range', '$R = \\text{Max} - \\text{Min}$', 'Coeff. of Range $= \\frac{\\text{Max}-\\text{Min}}{\\text{Max}+\\text{Min}}$')),
  span(4, F('Variance ($\\sigma^2$)', '$\\sigma^2 = \\dfrac{\\sum (x_i - \\bar{x})^2}{n}$', 'Shortcut: $\\frac{\\sum x_i^2}{n} - \\bar{x}^2$')),
  span(4, F('Standard Deviation ($\\sigma$)', '$\\sigma = \\sqrt{\\text{Variance}}$', 'Coeff. of Variation $= \\frac{\\sigma}{\\bar{x}} \\times 100\\%$')),
)}

${T(['Operation on every $x_i$', 'Mean', 'Range / SD ($\\sigma$)', 'Variance ($\\sigma^2$)'], [
  ['Add constant $+b$', 'Increases by $+b$', 'Unchanged', 'Unchanged'],
  ['Multiply by $a$', 'Multiplies by $a$', 'Multiplies by $|a|$', 'Multiplies by $a^2$'],
  ['Linear $ax_i + b$', '$a\\bar{x} + b$', '$|a|\\sigma$', '$a^2\\sigma^2$'],
])}

${key('For the <b>first $n$ natural numbers</b> $\\{1,2,\\dots,n\\}$: Mean $= \\frac{n+1}{2}$, Variance $= \\frac{n^2-1}{12}$, and SD $= \\sqrt{\\frac{n^2-1}{12}}$.')}

<h3 data-sec="Core Probability Rules">5. Core Probability Rules</h3>
${C('SSC probability stems combine basic counting (divisibility, coins, dice, cards) with two core theorems: the <b>addition rule</b> for unions and the <b>multiplication rule</b> for independent events.')}

${bento(
  span(4, F('Basic Probability', '$P(E) = \\dfrac{\\text{Favourable}}{\\text{Total}}$', '$P(E\') = 1 - P(E)$')),
  span(4, F('Addition Rule (A or B)', '$P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$', 'Mutually exclusive: $P(A\\cap B)=0$')),
  span(4, F('Independent Events', '$P(A\\cap B) = P(A)\\cdot P(B)$', 'At least one: $1 - P(A\')P(B\')$')),
)}

${MAP('Probability Venn Diagram (Inclusion–Exclusion)', `<svg id="sp-venn" viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="130" y="10" width="420" height="130" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="536" y="28" text-anchor="end" font-size="10.5" font-weight="600" fill="#475569">Sample Space S (P = 1)</text>
  <circle cx="295" cy="78" r="46" fill="#bfdbfe" fill-opacity="0.65" stroke="#2563eb" stroke-width="1.6"/>
  <circle cx="385" cy="78" r="46" fill="#fbcfe8" fill-opacity="0.65" stroke="#db2777" stroke-width="1.6"/>
  <text x="272" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">A only</text>
  <text x="272" y="89" text-anchor="middle" font-size="9.5" fill="#1e3a8a">P(A) − P(A∩B)</text>
  <text x="340" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">A ∩ B</text>
  <text x="340" y="89" text-anchor="middle" font-size="9" fill="#334155">Both</text>
  <text x="408" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9d174d">B only</text>
  <text x="408" y="89" text-anchor="middle" font-size="9.5" fill="#9d174d">P(B) − P(A∩B)</text>
  <text x="165" y="128" font-size="10" fill="#475569">Neither = 1 − P(A ∪ B)</text>
</svg>`, 'For "A or B but NOT both" (exact one / symmetric difference), subtract 2 × P(A ∩ B) from P(A) + P(B).')}

${VS('Quick Probability Sample Spaces',
  '<b>Coins &amp; Dice:</b><ul><li>$n$ coins: $2^n$ outcomes</li><li>2 dice: $36$ outcomes (sum 7 is most likely: $\\frac{6}{36}=\\frac{1}{6}$)</li><li>Sum $s$: peak at 7; symmetric drop by 1 per step</li></ul>',
  '<b>52-Card Deck:</b><ul><li>4 suits × 13 cards (26 red, 26 black)</li><li>12 face cards (J, Q, K × 4)</li><li>4 Aces, 4 Kings, 4 Queens, 4 Jacks</li></ul>'
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Mode with Variable (SSC CGL Tier-II)',
  'If the mode of the data set $\\{a,\\; a+2,\\; a+4,\\; a+6,\\; a+6,\\; a+6,\\; a+8\\}$ is $26$, find $a$.',
  'The term $a+6$ appears <b>3 times</b> (highest frequency), so the mode is $a+6$.<br>Given $a + 6 = 26 \\implies \\mathbf{a = 20}$.')}

${ex('2. Ungrouped Mode &amp; Above-Average Count (SSC CGL Tier-II)',
  'Marks of 9 students are: $5, 8, 7, 9, 6, 7, 8, 7, 10$. Find (i) mode of marks, and (ii) number of students scoring above average.',
  '(i) $7$ appears <b>3 times</b> (most frequent) $\\implies \\text{Mode} = \\mathbf{7}$.<br>(ii) Sum $= 5+8+7+9+6+7+8+7+10 = 67$. Average $= \\frac{67}{9} \\approx 7.44$. Scores above $7.44$ are $8, 9, 8, 10 \\implies \\mathbf{4}$ students.')}

${ex('3. Grouped Median (SSC CGL Tier-II)',
  'Find the median of: $0\\text{–}20\\;(9)$, $20\\text{–}40\\;(16)$, $40\\text{–}60\\;(24)$, $60\\text{–}80\\;(15)$, $80\\text{–}100\\;(4)$.',
  'Cumulative frequencies: $9,\\; 25,\\; 49,\\; 64,\\; 68 \\implies N = 68,\\; \\frac{N}{2} = 34$.<br>First class with $cf \\ge 34$ is $40\\text{–}60$ ($l=40,\\; cf=25,\\; f=24,\\; h=20$).<br>$M = 40 + \\dfrac{34 - 25}{24} \\times 20 = 40 + \\dfrac{9 \\times 20}{24} = 40 + 7.5 = \\mathbf{47.5}$.')}

${ex('4. Divisibility Probability (SSC CGL Tier-II)',
  'A number is chosen at random from $\\{1, 2, 3, \\dots, 120\\}$. What is the probability it is divisible by $6$ or $8$, but <b>not</b> by $24$?',
  'Multiples of 6: $\\lfloor 120/6 \\rfloor = 20$. Multiples of 8: $\\lfloor 120/8 \\rfloor = 15$.<br>Multiples of $\\text{LCM}(6,8) = 24$: $\\lfloor 120/24 \\rfloor = 5$.<br>Divisible by 6 or 8 <i>but not</i> 24 $= (20 - 5) + (15 - 5) = 25$.<br>$P = \\dfrac{25}{120} = \\mathbf{\\dfrac{5}{24}}$.')}

${ex('5. Exactly One Independent Event (SSC CGL Tier-II)',
  'Two players $A$ and $B$ hit a target with probabilities $\\frac{2}{3}$ and $\\frac{3}{4}$ respectively. What is the probability that <b>exactly one</b> of them hits the target?',
  '$P(\\text{exactly one}) = P(A)P(B\') + P(A\')P(B) = \\frac{2}{3}\\cdot\\frac{1}{4} + \\frac{1}{3}\\cdot\\frac{3}{4} = \\frac{2}{12} + \\frac{3}{12} = \\mathbf{\\dfrac{5}{12}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before locking your answer', [
  '<b>Sort first</b> for every ungrouped median question; for even $n$, average the two middle values.',
  '<b>Inclusive classes</b> (e.g., 25–29, 30–34): adjust limits by $\\pm 0.5$ before using grouped median/mode formulas.',
  '<b>Empirical formula</b>: $\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$ — use whenever asked specifically for empirical mode.',
  '<b>SD &amp; Variance</b>: adding a constant does <i>not</i> change $\\sigma$ or $\\sigma^2$; multiplying by $a$ scales $\\sigma$ by $|a|$ and $\\sigma^2$ by $a^2$.',
  '<b>Union vs. symmetric difference</b>: "A or B" subtracts $P(A\\cap B)$ <i>once</i>; "A or B but not both" subtracts $P(A\\cap B)$ <i>twice</i>.',
])}
{{CTA}}`
