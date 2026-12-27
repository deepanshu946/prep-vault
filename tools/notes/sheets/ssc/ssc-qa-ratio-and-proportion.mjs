import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Master ratio combining, proportionals, cross-multiplication, coins, income-expenditure, and variation shortcuts built for 20-second SSC CGL solves.',
  refs: ['R.S. Aggarwal — Quantitative Aptitude', 'NCERT Class 6–8 Ratio & Proportion', 'SSC CGL PYQs 2017–2026 (312 questions)'],
  scope: 'Ratio (249 PYQs) · Proportion (49 PYQs) · Variation (8 PYQs) · Unitary Method (6 PYQs)',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '312 tagged MCQs (2017–2026). Ratio alone accounts for 80% of all questions; Proportion is ~16%.'],
  ['Focus', 'Combining ratios (A:B:C:D), mean/third/fourth proportionals, equal/unequal addition shifts, and coins/distribution.'],
  ['Traps', 'Forgetting to equalize the common term, mixing units (₹ vs paise, kg vs g), or treating added constants as equal when they differ.'],
])}
${MAP('Chapter Concept Map — Ratio, Proportion & Variation', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ratio and Proportion concept map">
  <defs>
    <marker id="rp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="13" font-weight="700">Ratio &amp; Proportion (312 PYQs)</text>
  <line x1="270" y1="46" x2="90" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#rp-arr)"/>
  <line x1="315" y1="46" x2="255" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#rp-arr)"/>
  <line x1="365" y1="46" x2="425" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#rp-arr)"/>
  <line x1="410" y1="46" x2="590" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#rp-arr)"/>
  <rect x="12" y="86" width="156" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="90" y="109" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Ratio (249)</text>
  <text x="90" y="127" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">Combine, Shift, Coins</text>
  <rect x="180" y="86" width="150" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="255" y="109" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Proportion (49)</text>
  <text x="255" y="127" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">Mean, 3rd, 4th, C &amp; D</text>
  <rect x="342" y="86" width="166" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="425" y="109" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Variation (8)</text>
  <text x="425" y="127" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">Direct, Inverse, Joint</text>
  <rect x="520" y="86" width="148" height="58" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="594" y="109" text-anchor="middle" fill="#9d174d" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Unitary (6)</text>
  <text x="594" y="127" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="10">Chain Rule &amp; Rates</text>
</svg>`, 'High-yield PYQ distribution across the four official SSC CGL syllabus subtopics.')}

<h3 data-sec="Core Ratio & Combining">1. Core Ratio &amp; Combining Methods</h3>
${C('A ratio $a:b$ is a comparison of two quantities of the <strong>same kind and same units</strong>. Always reduce it to lowest terms, and never compare rupees to paise or hours to minutes without converting first.')}
${bento(
  span(6, F('Division of a Sum', '$\text{Share of } A = \dfrac{a}{a+b+c}\times S$', 'For ratio $a:b:c$, total parts $= a+b+c$. Difference between $B$ and $A$ is $\\frac{b-a}{a+b+c}\times S$.')),
  span(6, F('Fraction to Integer Ratio', '$\dfrac{1}{a}:\dfrac{1}{b}:\dfrac{1}{c} \Rightarrow bc:ac:ab$', 'Multiply every term by $\text{LCM}(a,b,c)$ to eliminate denominators instantly.'))
)}
${bento(
  span(6, F('Equation Form to Ratio', '$xA = yB = zC \Rightarrow A:B:C = \dfrac{1}{x}:\dfrac{1}{y}:\dfrac{1}{z}$', 'Cover-up trick: $A = yz$, $B = xz$, $C = xy$, then cancel common factors.')),
  span(6, F('Chain Ratio Shortcut', '$A:D = \dfrac{A}{B}\times\dfrac{B}{C}\times\dfrac{C}{D}$', 'Use directly whenever the exam asks only for the first-to-last ratio.'))
)}
${MAP('The Zig-Zag / Plot Method for Combining Ratios', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Combining ratios plot method">
  <rect x="20" y="14" width="290" height="92" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="165" y="34" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Example: A:B = 3:4  and  B:C = 6:7</text>
  <text x="75" y="60" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="13" font-weight="700">A</text>
  <text x="165" y="60" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="13" font-weight="700">B</text>
  <text x="255" y="60" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="13" font-weight="700">C</text>
  <text x="75" y="80" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="12">3</text>
  <text x="165" y="80" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="12">4</text>
  <text x="255" y="80" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="12">(4)</text>
  <text x="75" y="96" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="12">(6)</text>
  <text x="165" y="96" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="12">6</text>
  <text x="255" y="96" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="12">7</text>
  <line x1="322" y1="60" x2="368" y2="60" stroke="#475569" stroke-width="2"/>
  <polygon points="368,55 378,60 368,65" fill="#475569"/>
  <rect x="388" y="14" width="272" height="92" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="524" y="34" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Multiply Columns &amp; Simplify</text>
  <text x="524" y="64" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="13" font-weight="700">18 : 24 : 28</text>
  <text x="524" y="88" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="13" font-weight="700">Divide by 2  →  9 : 12 : 14</text>
</svg>`, 'Fill empty slots by copying the nearest horizontal neighbor, multiply vertically, then reduce.')}
${T(['Ratio Type', 'Definition', 'Quick Property'], [
  ['Duplicate Ratio', '$a^2 : b^2$', 'Square both terms'],
  ['Sub-duplicate Ratio', '$\\sqrt{a} : \\sqrt{b}$', 'Square root of both terms'],
  ['Triplicate Ratio', '$a^3 : b^3$', 'Cube both terms'],
  ['Sub-triplicate Ratio', '$\\sqrt[3]{a} : \\sqrt[3]{b}$', 'Cube root of both terms'],
  ['Inverse / Reciprocal', '$b : a$', 'Swap the two terms'],
  ['Compounded Ratio', '$ace : bdf$', 'Multiply all antecedents and consequents'],
])}
${key('If the question gives <strong>percentage links</strong> ("$B$ is 150% of $A$"), convert to simple fractions first: $150\\% = \\frac{3}{2} \\Rightarrow A:B = 2:3$.')}

<h3 data-sec="Shifts & Cross-Multiplication">2. Equal Shifts &amp; Cross-Multiplication</h3>
${C('SSC loves "before and after" ratio problems where quantities are added or removed. Pick the method based on whether the <strong>difference</strong> is equal or unequal.')}
${VS('Equal Change (+k to both)', 'Unequal Change (+x, −y)',
  'If the same number $k$ is added to or subtracted from each term, the <strong>gap between terms stays constant</strong>. Multiply ratios so $(b-a) = (d-c)$, then equate the unit jump to $k$.',
  'When different values $x, y$ are added/removed (e.g., Income − Savings = Expenditure), use the <strong>Cross-Multiplication Shortcut</strong> below to solve in one line.'
)}
${MAP('Cross-Multiplication Shortcut (One-Line Solver)', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross multiplication diagram">
  <rect x="20" y="14" width="250" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="145" y="34" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Setup: 3 Rows</text>
  <text x="85" y="56" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="13" font-weight="700">a</text>
  <text x="205" y="56" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="13" font-weight="700">b</text>
  <text x="85" y="80" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="13" font-weight="700">c</text>
  <text x="205" y="80" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="13" font-weight="700">d</text>
  <text x="85" y="102" text-anchor="middle" fill="#b45309" font-family="system-ui,sans-serif" font-size="12" font-weight="700">±x</text>
  <text x="205" y="102" text-anchor="middle" fill="#b45309" font-family="system-ui,sans-serif" font-size="12" font-weight="700">±y</text>
  <line x1="98" y1="54" x2="192" y2="76" stroke="#3b82f6" stroke-width="1.3"/>
  <line x1="192" y1="54" x2="98" y2="76" stroke="#3b82f6" stroke-width="1.3"/>
  <line x1="98" y1="78" x2="192" y2="98" stroke="#d97706" stroke-width="1.3"/>
  <line x1="192" y1="78" x2="98" y2="98" stroke="#d97706" stroke-width="1.3"/>
  <rect x="296" y="14" width="364" height="100" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="478" y="38" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="12" font-weight="700">One-Line Unit Value Formula</text>
  <text x="478" y="68" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-size="13" font-weight="700">1 unit = | c(±y) − d(±x) |  ÷  | ad − bc |</text>
  <text x="478" y="96" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="11">Original values = a × (1 unit) and b × (1 unit)</text>
</svg>`, 'Keep signs strictly consistent: addition is (+), removal/savings is (−).')}
${trap('In a <strong>3-part ratio</strong> where one color is untouched (e.g., red removed, green added, blue unchanged), <strong>do not</strong> touch blue’s value—simply scale the two ratios so the unchanged term has the exact same number of units!')}

<h3 data-sec="Proportion & Componendo-Dividendo">3. Proportion &amp; Componendo-Dividendo</h3>
${DEF('Proportion', 'Four quantities $a, b, c, d$ are in proportion if $a:b = c:d$, written $a:b :: c:d$. The <strong>product of extremes equals the product of means</strong>: $ad = bc$.')}
${bento(
  span(4, F('Fourth Proportional', '$d = \dfrac{bc}{a}$', 'Given $a, b, c$ in $a:b :: c:d$.')),
  span(4, F('Third Proportional', '$c = \dfrac{b^2}{a}$', 'Continued proportion $a:b :: b:c$.')),
  span(4, F('Mean Proportional', '$b = \sqrt{ac}$', 'Geometric mean of $a$ and $c$.'))
)}
${bento(
  span(6, F('Componendo &amp; Dividendo', '$\dfrac{a}{b} = \dfrac{c}{d} \iff \dfrac{a+b}{a-b} = \dfrac{c+d}{c-d}$', 'Fastest way to solve equations like $\\frac{\sqrt{x+a}+\sqrt{x-a}}{\sqrt{x+a}-\sqrt{x-a}} = k$.')),
  span(6, F('Addend for Proportion', '$x = \dfrac{bc - ad}{(a+d) - (b+c)}$', 'Number added to each of $a,b,c,d$ to make them proportional.'))
)}
${trap('For the <strong>addend to make four numbers proportional</strong>, remember the exact order: extremes $(a, d)$ minus means $(b, c)$ in the denominator. If $x$ comes out negative, that means $|x|$ must be <em>subtracted</em>.')}

<h3 data-sec="Variation & Unitary Method">4. Variation &amp; Unitary Method</h3>
${C('Variation (8 PYQs) and Unitary Method (6 PYQs) are easy bonus marks when you translate the wording cleanly into proportionality equations.')}
${T(['Type', 'Formula', 'Exam Clue / Example'], [
  ['Direct Variation ($x \\propto y$)', '$\\dfrac{x_1}{y_1} = \\dfrac{x_2}{y_2}$', 'Cost $\\propto$ weight; distance $\\propto$ time (constant speed)'],
  ['Inverse Variation ($x \\propto \\dfrac{1}{y}$)', '$x_1 y_1 = x_2 y_2$', 'Men $\\times$ days = constant; speed $\\times$ time = distance'],
  ['Joint Variation ($z \\propto xy$)', '$\\dfrac{z_1}{x_1 y_1} = \\dfrac{z_2}{x_2 y_2}$', 'Value of a stone $\\propto$ (weight)$^2$; wage $\\propto$ workers $\\times$ days'],
  ['Unitary / Chain Rule', '$\\dfrac{M_1 D_1 H_1}{W_1} = \\dfrac{M_2 D_2 H_2}{W_2}$', 'Work done goes in the denominator; men, days, hours on top'],
])}
${MAP('Coin & Value Ratio Bridge', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coins ratio conversion">
  <rect x="20" y="16" width="180" height="64" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="110" y="42" text-anchor="middle" fill="#1e40af" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Number Ratio</text>
  <text x="110" y="62" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="11">n1 : n2 : n3</text>
  <line x1="204" y1="40" x2="278" y2="40" stroke="#16a34a" stroke-width="1.8"/>
  <polygon points="278,35 288,40 278,45" fill="#16a34a"/>
  <text x="246" y="32" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="10" font-weight="700">× Denom</text>
  <line x1="288" y1="58" x2="214" y2="58" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="214,53 204,58 214,63" fill="#d97706"/>
  <text x="246" y="74" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="10" font-weight="700">÷ Denom</text>
  <rect x="292" y="16" width="180" height="64" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="382" y="42" text-anchor="middle" fill="#166534" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Value Ratio (in ₹)</text>
  <text x="382" y="62" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="11">v1 : v2 : v3</text>
  <line x1="476" y1="48" x2="508" y2="48" stroke="#475569" stroke-width="1.8"/>
  <polygon points="508,43 518,48 508,53" fill="#475569"/>
  <rect x="522" y="16" width="138" height="64" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="591" y="42" text-anchor="middle" fill="#92400e" font-family="system-ui,sans-serif" font-size="12" font-weight="700">Match Given</text>
  <text x="591" y="62" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="11">Total coins or ₹</text>
</svg>`, 'Convert ₹1, 50p, 25p to one unit (1, 0.5, 0.25 or 100p, 50p, 25p) before multiplying or dividing.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Division of Sum (SSC CGL 2026 Tier-II Pattern)',
  'A sum of ₹4,800 is divided among $A$, $B$, and $C$ in the ratio $3:4:5$. How much more is $B$’s share than $A$’s?',
  'Total parts $= 3 + 4 + 5 = 12$ units $= ₹4,800 \\implies 1$ unit $= ₹400$.<br>Difference $(B - A) = 4 - 3 = 1$ unit $= \\mathbf{₹400}$.'
)}
${ex('2. Chain Ratio A:D (SSC CGL 2025 Tier-I Pattern)',
  'If $A:B = 3:4$, $B:C = 6:7$, and $C:D = 14:15$, find $A:D$.',
  'Multiply fractions directly: $\\dfrac{A}{D} = \\dfrac{3}{4} \\times \\dfrac{6}{7} \\times \\dfrac{14}{15} = \\dfrac{3 \\times 6 \\times 2}{4 \\times 15} = \\dfrac{36}{60} = \\mathbf{3:5}$.'
)}
${ex('3. Equal Addition Shift (SSC CGL 2025 Tier-I Pattern)',
  'The weights of three friends are in the ratio $7:8:9$. If each gains $5$ kg, the new ratio becomes $12:13:14$. Find the original weight of the heaviest friend.',
  'Gap between consecutive terms is already equal ($1$ unit in both).<br>Each term increases by $12 - 7 = 5$ units $= 5$ kg $\\implies 1$ unit $= 1$ kg.<br>Heaviest friend $= 9 \\times 1 = \\mathbf{9\\text{ kg}}$.'
)}
${ex('4. Unequal Shift with Constant Term (SSC CGL 2025 Tier-I Pattern)',
  'A bag has red, blue, and green balls in the ratio $4:5:6$. If $6$ red balls are removed and $3$ green balls are added, the new ratio becomes $2:5:7$. How many red balls were originally in the bag?',
  'Blue is unchanged and already $5$ in both ratios! Red drops from $4$ to $2$ ($-2$ units) while green rises from $6$ to $7$ ($+1$ unit).<br>Wait: both jumps must give the same $1$ unit, so check scale: $2$ units $= 6 \\implies 1$ unit $= 3$ balls, and green jump $1$ unit $= 3$ balls. Exact match!<br>Original red balls $= 4 \\times 3 = \\mathbf{12}$.'
)}
${ex('5. Two-Number Shift (Cross-Multiplication) (SSC CGL 2025 Tier-I Pattern)',
  'Two numbers are in the ratio $5:7$. If $9$ is added to each, the new ratio becomes $8:11$. Find the original numbers.',
  'Check the difference: $7-5 = 2$ and $11-8 = 3$. Equalize gaps by multiplying first ratio by $3$ ($15:21$) and second by $2$ ($16:22$).<br>Jump $= 16 - 15 = 1$ unit $= 9$.<br>Original numbers $= 15 \\times 9 = \\mathbf{135}$ and $21 \\times 9 = \\mathbf{189}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before you click submit', [
  'Check units first: convert ₹ vs paise, kg vs g, hours vs minutes before forming any ratio.',
  'To find only $A:D$, multiply $\\frac{A}{B}\\cdot\\frac{B}{C}\\cdot\\frac{C}{D}$ instead of building the full 4-term table.',
  'In equal-addition problems, equalize the <strong>internal gap</strong> between terms before equating the unit jump.',
  'In coins problems, match <strong>number ratio</strong> with total coins and <strong>value ratio</strong> with total rupees.',
  'Remember: mean proportional $= \\sqrt{ac}$, third proportional $= b^2/a$, fourth proportional $= bc/a$.',
  'For "stone breaks in ratio $a:b:c$ and value $\\propto w^2$", compare $(a+b+c)^2$ against $a^2+b^2+c^2$.',
])}
{{CTA}}`
