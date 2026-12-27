import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete one-variable real analysis for IIT JAM MA: limits, continuity, Heine–Cantor uniform continuity, differentiability, MVTs, Taylor/Maclaurin expansions, extrema, Riemann integrability, and FTC.',
  refs: ['Bartle & Sherbert — Introduction to Real Analysis', 'Rudin — Principles of Mathematical Analysis', 'IIT JAM MA PYQs (2016–2026)'],
  scope: 'Limits & indeterminates · Continuity & IVT · Uniform continuity (Heine–Cantor, Lipschitz) · Differentiability & Darboux · Rolle, Lagrange & Cauchy MVT · Taylor/Maclaurin & extrema · Riemann sums, Darboux sums & FTC',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '105 (2016–2026): 46 MCQ · 27 MSQ · 32 NAT'],
  ['Weightage', 'Limits/Cont. 43 · Riemann 31 · Diff./MVT 20 · Taylor 11'],
  ['Focus', 'Pointwise vs uniform continuity, MVT existence, Riemann sums, FTC'],
  ['Traps', 'Rational/irrational glueing, non-invertible f′, improper endpoints'],
])}

${MAP('Big-Picture Concept Map — Functions of One Real Variable', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="jrf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M1 1 L9 5 L1 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="114" height="58" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="65" y="47" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">1. Limits</text>
  <text x="65" y="63" text-anchor="middle" font-size="9.5" fill="#4338ca">ε–δ · Sequential</text>
  <text x="65" y="75" text-anchor="middle" font-size="9.5" fill="#4338ca">Squeeze · L’Hôpital</text>

  <line x1="122" y1="53" x2="144" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#jrf-arr)"/>

  <rect x="146" y="24" width="122" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="207" y="47" text-anchor="middle" font-size="11.5" font-weight="700" fill="#064e3b">2. Continuity</text>
  <text x="207" y="63" text-anchor="middle" font-size="9.5" fill="#047857">IVT · EVT · Compact</text>
  <text x="207" y="75" text-anchor="middle" font-size="9.5" fill="#047857">Heine–Cantor (UC)</text>

  <line x1="268" y1="53" x2="290" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#jrf-arr)"/>

  <rect x="292" y="24" width="122" height="58" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="353" y="47" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">3. Diff. &amp; MVT</text>
  <text x="353" y="63" text-anchor="middle" font-size="9.5" fill="#c2410c">Rolle · Lagrange</text>
  <text x="353" y="75" text-anchor="middle" font-size="9.5" fill="#c2410c">Cauchy · Darboux</text>

  <line x1="414" y1="53" x2="436" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#jrf-arr)"/>

  <rect x="438" y="24" width="112" height="58" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="494" y="47" text-anchor="middle" font-size="11.5" font-weight="700" fill="#831843">4. Taylor</text>
  <text x="494" y="63" text-anchor="middle" font-size="9.5" fill="#be185d">Maclaurin · Rn</text>
  <text x="494" y="75" text-anchor="middle" font-size="9.5" fill="#be185d">Local Extrema</text>

  <line x1="550" y1="53" x2="572" y2="53" stroke="#475569" stroke-width="1.5" marker-end="url(#jrf-arr)"/>

  <rect x="574" y="24" width="98" height="58" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="623" y="47" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">5. Riemann</text>
  <text x="623" y="63" text-anchor="middle" font-size="9.5" fill="#0369a1">Darboux U, L</text>
  <text x="623" y="75" text-anchor="middle" font-size="9.5" fill="#0369a1">FTC · Leibniz</text>

  <path d="M 207 82 L 207 118 L 623 118 L 623 84" fill="none" stroke="#059669" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#jrf-arr)"/>
  <text x="415" y="112" text-anchor="middle" font-size="9.5" font-weight="600" fill="#065f46">Continuous on [a,b] ⇒ Uniformly Continuous ⇒ Riemann Integrable</text>
  <text x="415" y="136" text-anchor="middle" font-size="9" fill="#64748b">Strict implications: Differentiable ⊊ Continuous ⊊ Riemann Integrable on [a,b]</text>
</svg>`, 'Core implication chain tested repeatedly across JAM MA MCQ and MSQ items.')}

<h3 data-sec="1. Limits &amp; Indeterminate Forms">1. Limits &amp; Indeterminate Forms</h3>
${C('A function $f: D \\to \\mathbb{R}$ has limit $L$ at a limit point $c$ of $D$ iff for every $\\varepsilon > 0$ there exists $\\delta > 0$ such that $0 < |x-c| < \\delta$ and $x \\in D \\implies |f(x)-L| < \\varepsilon$. Notice $f(c)$ itself is irrelevant to the limit.')}

${bento(
  span(6, F('Sequential Criterion (Heine)', '$\\lim_{x\\to c} f(x) = L \\iff \\forall\\, x_n \\to c,\\; x_n \\neq c,\\; f(x_n)\\to L$', 'Best tool to disprove limits using two sequences')),
  span(6, F('Squeeze (Sandwich) Theorem', '$g(x)\\le f(x)\\le h(x),\\; \\lim g = \\lim h = L \\implies \\lim f = L$', 'Use for oscillating factors like $\\sin(1/x)$'))
)}
${bento(
  span(6, F('Left &amp; Right Limits', '$\\lim_{x\\to c} f(x) = L \\iff f(c^-) = f(c^+) = L$', 'Mandatory for $|x|$, $\\lfloor x\\rfloor$, piecewise defs')),
  span(6, F('Exponential Indeterminate $1^\\infty$', '$\\lim f^g = \\exp\\!\\left(\\lim g(x)(f(x)-1)\\right)$', 'Valid when $f\\to 1^+$ and $g\\to\\pm\\infty$'))
)}

${T(['Indeterminate Form', 'Primary Resolution Strategy', 'High-Yield JAM Example'], [
  ['$0/0$ or $\\infty/\\infty$', 'Taylor expansion to first non-vanishing term (faster than L’Hôpital)', '$\\lim_{x\\to 0}\\frac{\\sin x - x}{x^3} = -\\frac{1}{6}$'],
  ['$\\infty - \\infty$', 'Combine fractions or rationalize', '$\\lim_{x\\to 0}\\left(\\frac{1}{x}-\\frac{1}{\\sin x}\\right) = 0$'],
  ['$0 \\cdot \\infty$', 'Rewrite as $0/(1/\\infty)$ or $\\infty/(1/0)$', '$\\lim_{x\\to 0^+} x\\ln x = 0$'],
  ['$1^\\infty,\\; 0^0,\\; \\infty^0$', 'Take $\\ln$, evaluate $g\\ln f$, then exponentiate', '$\\lim_{x\\to 0^+} x^x = 1$'],
])}

${trap('<strong>L’Hôpital’s rule is one-way!</strong> If $\\lim f\'(x)/g\'(x)$ fails to exist, $\\lim f(x)/g(x)$ may still exist (e.g., $\\lim_{x\\to\\infty} \\frac{x+\\sin x}{x} = 1$, though $\\frac{1+\\cos x}{1}$ oscillates). Also verify $g\'(x)\\neq 0$ in a punctured neighbourhood of $c$.')}

<h3 data-sec="2. Continuity &amp; Uniform Continuity">2. Continuity &amp; Uniform Continuity</h3>
${DEF('Continuity at a point', '$f: D\\to\\mathbb{R}$ is continuous at $c\\in D$ if $\\forall\\varepsilon>0,\\;\\exists\\delta(\\varepsilon, c)>0$ such that $|x-c|<\\delta,\\, x\\in D \\implies |f(x)-f(c)|<\\varepsilon$. Isolated points of $D$ are automatically points of continuity.')}

${VS(
  'Pointwise Continuity (δ depends on x and ε)',
  ['$\\forall x\\in D,\\; \\forall\\varepsilon>0,\\; \\exists\\delta(\\varepsilon,x)>0$', 'Local property; preserved by $f+g$, $fg$, $f\\circ g$', '$f(x)=1/x$ on $(0,1]$ is continuous', '$f(x)=x^2$ on $\\mathbb{R}$ is continuous'],
  'Uniform Continuity (δ depends ONLY on ε)',
  ['$\\forall\\varepsilon>0,\\; \\exists\\delta(\\varepsilon)>0,\\; \\forall x,y\\in D$', 'Global property; maps Cauchy sequences to Cauchy sequences', '$f(x)=1/x$ on $(0,1]$ is NOT uniformly continuous', '$f(x)=x^2$ on $\\mathbb{R}$ is NOT uniformly continuous']
)}

<div style="margin:8px 0">
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Left panel: 1/x NOT UC -->
  <rect x="10" y="10" width="315" height="155" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="167" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">f(x) = 1/x on (0,1] — NOT Uniformly Continuous</text>
  <line x1="45" y1="142" x2="295" y2="142" stroke="#475569" stroke-width="1.2"/>
  <line x1="45" y1="142" x2="45" y2="40" stroke="#475569" stroke-width="1.2"/>
  <text x="300" y="146" font-size="10" fill="#475569">x</text>
  <text x="36" y="45" font-size="10" fill="#475569">y</text>
  <path d="M 62 44 Q 72 95 110 118 T 275 135" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <!-- Narrow strip near 0 -->
  <rect x="64" y="48" width="10" height="22" fill="#dc2626" fill-opacity="0.18" stroke="#dc2626" stroke-dasharray="2,2"/>
  <text x="80" y="59" font-size="9" fill="#991b1b">same ε needs tiny δ₁</text>
  <!-- Wider strip near 1 -->
  <rect x="180" y="114" width="44" height="22" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-dasharray="2,2"/>
  <text x="202" y="108" text-anchor="middle" font-size="9" fill="#065f46">larger δ₂ works</text>
  <text x="167" y="157" text-anchor="middle" font-size="9" fill="#7f1d1d">δ(ε, x) → 0 as x → 0⁺ ⇒ no single δ works</text>

  <!-- Right panel: Uniformly continuous -->
  <rect x="355" y="10" width="315" height="155" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text x="512" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Lipschitz / Compact [a,b] — Uniformly Continuous</text>
  <line x1="390" y1="142" x2="640" y2="142" stroke="#475569" stroke-width="1.2"/>
  <line x1="390" y1="142" x2="390" y2="40" stroke="#475569" stroke-width="1.2"/>
  <text x="645" y="146" font-size="10" fill="#475569">x</text>
  <text x="381" y="45" font-size="10" fill="#475569">y</text>
  <path d="M 405 120 Q 470 72 525 84 T 625 56" fill="none" stroke="#059669" stroke-width="2.2"/>
  <!-- Two equal delta boxes -->
  <rect x="435" y="88" width="28" height="22" fill="#059669" fill-opacity="0.18" stroke="#059669"/>
  <rect x="545" y="65" width="28" height="22" fill="#059669" fill-opacity="0.18" stroke="#059669"/>
  <text x="449" y="122" text-anchor="middle" font-size="9" fill="#065f46">δ</text>
  <text x="559" y="99" text-anchor="middle" font-size="9" fill="#065f46">δ</text>
  <text x="512" y="157" text-anchor="middle" font-size="9" fill="#065f46">One fixed δ(ε) fits everywhere (Heine–Cantor)</text>
</svg>
</div>

${bento(
  span(6, F('Heine–Cantor Theorem', '$f\\in C([a,b]) \\implies f$ is uniformly continuous on $[a,b]$', 'Compactness upgrades pointwise to uniform')),
  span(6, F('Extension Criterion on $(a,b)$', '$f\\in C((a,b))$ is UC $\\iff \\lim_{x\\to a^+} f$ &amp; $\\lim_{x\\to b^-} f$ exist (finite)', 'Instant test for open bounded intervals'))
)}
${bento(
  span(6, F('Lipschitz Condition', '$|f(x)-f(y)| \\le K|x-y| \\implies$ UC', 'Bounded $f\'$ on interval implies Lipschitz')),
  span(6, F('IVT &amp; Extreme Value (EVT)', '$f\\in C([a,b])$ attains $\\min,\\max$ and every value in between', 'Connectedness + compactness of $[a,b]$'))
)}

${key('<strong>Continuity on rational/irrational splits:</strong> If $f(x) = g(x)$ for $x\\in\\mathbb{Q}$ and $f(x) = h(x)$ for $x\\notin\\mathbb{Q}$ (with $g,h$ continuous), then $f$ is continuous at $c \\iff g(c) = h(c)$. Also remember: a monotone function on an interval has only <strong>countable jump discontinuities</strong>.')}

<h3 data-sec="3. Differentiability &amp; Mean Value Theorems">3. Differentiability &amp; Mean Value Theorems</h3>
${C('A function $f$ is differentiable at an interior point $c$ if $f\'(c) = \\lim_{h\\to 0}\\frac{f(c+h)-f(c)}{h}$ exists finitely. Differentiability implies continuity, but the converse fails dramatically (e.g., $|x|$, Weierstrass function).')}

<div style="margin:8px 0">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Corner -->
  <rect x="8" y="8" width="210" height="132" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="113" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Corner: f(x) = |x|</text>
  <line x1="33" y1="110" x2="193" y2="110" stroke="#94a3b8" stroke-width="1"/>
  <line x1="113" y1="120" x2="113" y2="35" stroke="#94a3b8" stroke-width="1"/>
  <polyline points="55,52 113,110 171,52" fill="none" stroke="#ea580c" stroke-width="2.2"/>
  <circle cx="113" cy="110" r="3.5" fill="#dc2626"/>
  <text x="113" y="132" text-anchor="middle" font-size="9" fill="#475569">LHD = −1 ≠ +1 = RHD</text>

  <!-- Cusp -->
  <rect x="235" y="8" width="210" height="132" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Cusp: f(x) = |x|^(2/3)</text>
  <line x1="260" y1="110" x2="420" y2="110" stroke="#94a3b8" stroke-width="1"/>
  <line x1="340" y1="120" x2="340" y2="35" stroke="#94a3b8" stroke-width="1"/>
  <path d="M 270 55 Q 325 75 340 110 Q 355 75 410 55" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
  <circle cx="340" cy="110" r="3.5" fill="#dc2626"/>
  <text x="340" y="132" text-anchor="middle" font-size="9" fill="#475569">Vertical tangent (∞ slope)</text>

  <!-- Smooth oscillating -->
  <rect x="462" y="8" width="210" height="132" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="567" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">x² sin(1/x) at x = 0</text>
  <line x1="487" y1="84" x2="647" y2="84" stroke="#94a3b8" stroke-width="1"/>
  <line x1="567" y1="120" x2="567" y2="35" stroke="#94a3b8" stroke-width="1"/>
  <path d="M 495 50 Q 567 84 639 50" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <path d="M 495 118 Q 567 84 639 118" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <path d="M 497 56 C 510 105, 525 60, 540 96 C 550 72, 558 92, 567 84 C 576 76, 584 96, 594 72 C 609 108, 624 63, 637 112" fill="none" stroke="#0284c7" stroke-width="1.8"/>
  <circle cx="567" cy="84" r="3.5" fill="#059669"/>
  <text x="567" y="132" text-anchor="middle" font-size="9" fill="#065f46">f′(0) = 0, but f′ not continuous</text>
</svg>
</div>

${T(['Theorem', 'Hypotheses on $[a,b]$', 'Conclusion ($c\\in(a,b)$)'], [
  ['<strong>Rolle’s Theorem</strong>', '$f\\in C([a,b])$, diff. on $(a,b)$, $f(a)=f(b)$', '$\\exists\\, c:\\; f\'(c)=0$'],
  ['<strong>Lagrange MVT</strong>', '$f\\in C([a,b])$, diff. on $(a,b)$', '$f\'(c) = \\dfrac{f(b)-f(a)}{b-a}$'],
  ['<strong>Cauchy MVT</strong>', '$f,g\\in C([a,b])$, diff. on $(a,b)$, $g\'\\neq 0$', '$\\dfrac{f\'(c)}{g\'(c)} = \\dfrac{f(b)-f(a)}{g(b)-g(a)}$'],
  ['<strong>Darboux’s Theorem</strong>', '$f$ differentiable on $[a,b]$', '$f\'$ satisfies IVP (no jump discontinuities!)'],
])}

<div style="margin:8px 0">
<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="10" y="6" width="660" height="144" rx="8" fill="#fff7ed" stroke="#fed7aa"/>
  <text x="340" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Lagrange Mean Value Theorem: Tangent Parallel to Secant Chord</text>
  <line x1="70" y1="128" x2="610" y2="128" stroke="#64748b" stroke-width="1.2"/>
  <line x1="90" y1="134" x2="90" y2="34" stroke="#64748b" stroke-width="1.2"/>
  <!-- Curve -->
  <path d="M 140 112 C 230 32, 390 124, 540 52" fill="none" stroke="#ea580c" stroke-width="2.4"/>
  <!-- Secant chord -->
  <line x1="140" y1="112" x2="540" y2="52" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Tangent line parallel to secant (slope = -60/400 = -0.15) -->
  <line x1="185" y1="67" x2="365" y2="40" stroke="#059669" stroke-width="2"/>
  <!-- Vertical drops -->
  <line x1="140" y1="112" x2="140" y2="128" stroke="#94a3b8" stroke-dasharray="3,2"/>
  <line x1="275" y1="53.5" x2="275" y2="128" stroke="#059669" stroke-dasharray="3,2"/>
  <line x1="540" y1="52" x2="540" y2="128" stroke="#94a3b8" stroke-dasharray="3,2"/>
  <!-- Points -->
  <circle cx="140" cy="112" r="4" fill="#0284c7"/>
  <circle cx="540" cy="52" r="4" fill="#0284c7"/>
  <circle cx="275" cy="53.5" r="4" fill="#059669"/>
  <text x="140" y="142" text-anchor="middle" font-size="10" fill="#1e293b">a</text>
  <text x="275" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">c</text>
  <text x="540" y="142" text-anchor="middle" font-size="10" fill="#1e293b">b</text>
  <text x="410" y="92" font-size="9.5" fill="#0369a1">secant slope = [f(b)−f(a)] / (b−a)</text>
  <text x="275" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">tangent slope = f′(c)</text>
</svg>
</div>

${NCERT('<strong>Standard JAM differentiability facts:</strong> If $f$ is differentiable on $(a,b)$ and $f\'(x) = 0$ identically, then $f$ is constant. If $f\'(x) > 0$ on $(a,b)$, then $f$ is strictly increasing (converse is false: $x^3$ has $f\'(0)=0$).')}

<h3 data-sec="4. Taylor/Maclaurin Expansions &amp; Local Extrema">4. Taylor/Maclaurin Expansions &amp; Local Extrema</h3>
${C('Taylor’s theorem approximates a sufficiently smooth function near $a$ by a polynomial of degree $n$ plus a remainder term $R_n(x)$. For JAM MA, memorizing the first 3–4 terms of standard Maclaurin series solves almost every limit and approximation problem in seconds.')}

${bento(
  span(12, F('Taylor’s Theorem with Lagrange Remainder', '$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x-a)^k + \\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1},\\quad c \\text{ between } a, x$', 'Cauchy remainder replaces $(x-a)^{n+1}/(n+1)!$ with $(x-c)^n(x-a)/n!$'))
)}

${T(['Function', 'Maclaurin Expansion (Valid around $x=0$)', 'Convergence Radius'], [
  ['$e^x$', '$1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$', '$R = \\infty$'],
  ['$\\sin x$', '$x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$', '$R = \\infty$'],
  ['$\\cos x$', '$1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots$', '$R = \\infty$'],
  ['$\\ln(1+x)$', '$x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\frac{x^4}{4} + \\cdots$', '$R = 1,\\; (-1, 1]$'],
  ['$(1+x)^\\alpha$', '$1 + \\alpha x + \\frac{\\alpha(\\alpha-1)}{2!}x^2 + \\cdots$', '$R = 1$ (for $\\alpha\\notin\\mathbb{N}_0$)'],
  ['$\\tan x$', '$x + \\frac{x^3}{3} + \\frac{2x^5}{15} + \\cdots$', '$R = \\pi/2$'],
])}

<div style="margin:8px 0">
<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="10" y="6" width="660" height="144" rx="8" fill="#fdf2f8" stroke="#fbcfe8"/>
  <text x="340" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Maclaurin Polynomial Approximations of sin(x) near x = 0</text>
  <line x1="70" y1="84" x2="610" y2="84" stroke="#64748b" stroke-width="1"/>
  <line x1="340" y1="138" x2="340" y2="34" stroke="#64748b" stroke-width="1"/>
  <!-- sin(x) -->
  <path d="M 100 84 Q 160 132 220 84 T 340 84 T 460 84 T 580 84" fill="none" stroke="#1e293b" stroke-width="2.4"/>
  <!-- P1(x) = x -->
  <line x1="250" y1="134" x2="430" y2="34" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,3"/>
  <!-- P3(x) = x - x^3/6 -->
  <path d="M 180 134 Q 260 66 340 84 Q 420 102 500 34" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4,2"/>
  <!-- Legend -->
  <line x1="115" y1="140" x2="140" y2="140" stroke="#1e293b" stroke-width="2.4"/>
  <text x="145" y="143" font-size="9.5" fill="#1e293b">sin(x)</text>
  <line x1="245" y1="140" x2="270" y2="140" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3"/>
  <text x="275" y="143" font-size="9.5" fill="#991b1b">P₁(x) = x</text>
  <line x1="395" y1="140" x2="420" y2="140" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4,2"/>
  <text x="425" y="143" font-size="9.5" fill="#0369a1">P₃(x) = x − x³/6</text>
  <text x="530" y="143" font-size="9" fill="#64748b">closer fit as n ↑</text>
</svg>
</div>

${key('<strong>Higher-Derivative Extrema Test:</strong> Suppose $f\'(c)=f\'\'(c)=\\cdots=f^{(n-1)}(c)=0$ and $f^{(n)}(c)\\neq 0$. If $n$ is <strong>odd</strong>, $c$ is a saddle/inflection point (no local extremum). If $n$ is <strong>even</strong>, $f^{(n)}(c)>0$ gives a strict local minimum; $f^{(n)}(c)<0$ gives a strict local maximum.')}

<h3 data-sec="5. Riemann Integrability &amp; FTC">5. Riemann Integrability &amp; FTC</h3>
${C('A bounded function $f:[a,b]\\to\\mathbb{R}$ is Riemann integrable ($f\\in\\mathcal{R}[a,b]$) iff for every $\\varepsilon>0$ there exists a partition $P$ of $[a,b]$ such that $U(P,f) - L(P,f) < \\varepsilon$, where $L(P,f)=\\sum m_i\\Delta x_i$ and $U(P,f)=\\sum M_i\\Delta x_i$.')}

<div style="margin:8px 0">
<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="10" y="6" width="660" height="144" rx="8" fill="#f0f9ff" stroke="#bae6fd"/>
  <text x="340" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Darboux Lower &amp; Upper Sums on Partition P = {x₀, x₁, x₂, x₃, x₄}</text>
  <line x1="80" y1="126" x2="600" y2="126" stroke="#475569" stroke-width="1.2"/>
  <line x1="100" y1="132" x2="100" y2="36" stroke="#475569" stroke-width="1.2"/>
  <!-- Upper rectangles (light amber) -->
  <rect x="140" y="88" width="90" height="38" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706" stroke-width="1"/>
  <rect x="230" y="58" width="90" height="68" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706" stroke-width="1"/>
  <rect x="320" y="48" width="90" height="78" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706" stroke-width="1"/>
  <rect x="410" y="64" width="90" height="62" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706" stroke-width="1"/>
  <!-- Lower rectangles (blue) -->
  <rect x="140" y="106" width="90" height="20" fill="#0284c7" fill-opacity="0.28" stroke="#0369a1" stroke-width="1"/>
  <rect x="230" y="88" width="90" height="38" fill="#0284c7" fill-opacity="0.28" stroke="#0369a1" stroke-width="1"/>
  <rect x="320" y="58" width="90" height="68" fill="#0284c7" fill-opacity="0.28" stroke="#0369a1" stroke-width="1"/>
  <rect x="410" y="80" width="90" height="46" fill="#0284c7" fill-opacity="0.28" stroke="#0369a1" stroke-width="1"/>
  <!-- Curve -->
  <path d="M 140 106 Q 210 95 230 88 Q 290 50 320 58 Q 370 42 410 64 Q 460 72 500 80" fill="none" stroke="#0f172a" stroke-width="2.2"/>
  <text x="140" y="140" text-anchor="middle" font-size="9.5" fill="#1e293b">x₀=a</text>
  <text x="230" y="140" text-anchor="middle" font-size="9.5" fill="#1e293b">x₁</text>
  <text x="320" y="140" text-anchor="middle" font-size="9.5" fill="#1e293b">x₂</text>
  <text x="410" y="140" text-anchor="middle" font-size="9.5" fill="#1e293b">x₃</text>
  <text x="500" y="140" text-anchor="middle" font-size="9.5" fill="#1e293b">x₄=b</text>
  <text x="555" y="72" font-size="9.5" font-weight="700" fill="#b45309">U(P,f) − L(P,f)</text>
  <text x="555" y="85" font-size="9" fill="#0369a1">= amber gap &lt; ε</text>
</svg>
</div>

${bento(
  span(6, F('Riemann Sum Limit', '$\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{k=1}^{n} f\\!\\left(\\frac{k}{n}\\right) = \\int_{0}^{1} f(x)\\,dx$', 'Replace $k/n \\to x$, $1/n \\to dx$')),
  span(6, F('Leibniz Rule (FTC Part 1)', '$\\frac{d}{dx}\\int_{u(x)}^{v(x)} f(t)\\,dt = f(v(x))v\'(x) - f(u(x))u\'(x)$', 'Requires $f$ continuous, $u,v$ diff.'))
)}

${PTS('Sufficient Conditions &amp; Lebesgue Criterion', [
  '<strong>Continuous</strong> on $[a,b] \\implies f\\in\\mathcal{R}[a,b]$; <strong>Monotone</strong> on $[a,b] \\implies f\\in\\mathcal{R}[a,b]$.',
  '<strong>Lebesgue Criterion:</strong> A bounded $f:[a,b]\\to\\mathbb{R}$ is Riemann integrable $\\iff$ its set of discontinuities has <strong>Lebesgue measure zero</strong> (e.g., Thomae’s function is integrable; Dirichlet’s function is not).',
  '<strong>Fundamental Theorem of Calculus (Part 2):</strong> If $f\\in\\mathcal{R}[a,b]$ and $F\'=f$ on $[a,b]$, then $\\int_a^b f(x)\\,dx = F(b)-F(a)$.',
])}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Limit via Taylor Expansion (JAM MA 2026 Q44 · NAT)',
  'Evaluate $\\displaystyle\\lim_{x\\to 0}\\left(\\frac{1}{x}-\\frac{1}{\\sin x}+e^{\\frac{1-\\cos x}{x}}\\right)$ (rounded to 1 decimal place).',
  'Split the limit into two parts:<br/>1. $\\frac{1}{x}-\\frac{1}{\\sin x} = \\frac{\\sin x - x}{x\\sin x} = \\frac{-x^3/6 + O(x^5)}{x(x + O(x^3))} = \\frac{-x}{6} + O(x^3) \\to 0$.<br/>2. $\\frac{1-\\cos x}{x} = \\frac{x^2/2 + O(x^4)}{x} = \\frac{x}{2} + O(x^3) \\to 0 \\implies e^{(1-\\cos x)/x} \\to e^0 = 1$.<br/>Total limit $= 0 + 1 =$ <strong>$1.0$</strong>.')}

${ex('2. Rational–Irrational Continuity (JAM MA 2026 Q34 · MSQ)',
  'Let $f:\\mathbb{R}\\to\\mathbb{R}$ be $f(x)=\\cos x$ for $x\\in\\mathbb{Q}$ and $f(x)=0$ for $x\\notin\\mathbb{Q}$. At which points is $f$ continuous?',
  'Here $g(x)=\\cos x$ and $h(x)=0$ are both continuous on $\\mathbb{R}$. By the sequential criterion, using $q_n\\in\\mathbb{Q}\\to c$ and $r_n\\notin\\mathbb{Q}\\to c$, we need $\\cos c = 0$. Hence $f$ is continuous <strong>if and only if $c = (2n+1)\\pi/2,\\; n\\in\\mathbb{Z}$</strong>.')}

${ex('3. Repeated Rolle’s Theorem (JAM MA 2026 Q07 · MCQ)',
  'Let $f:\\mathbb{R}\\to\\mathbb{R}$ be twice differentiable such that $f(n)=1$ for all $n\\in\\mathbb{Z}$. What must necessarily hold?',
  'On every interval $[n, n+1]$, $f(n)=f(n+1)=1$. By Rolle’s Theorem, there exists $c_n\\in(n,n+1)$ with $f\'(c_n)=0$. Applying Rolle’s Theorem again to $f\'$ on $[c_n, c_{n+1}]$ yields $d_n\\in(c_n, c_{n+1})$ with <strong>$f\'\'(d_n)=0$</strong>. Thus $f\'\'$ has infinitely many zeros in $\\mathbb{R}$.')}

${ex('4. Piecewise Riemann Integral (JAM MA 2026 Q48 · NAT)',
  'Compute $\\displaystyle\\int_0^3 (|x-1| - x\\lfloor x\\rfloor)\\,dx$.',
  '1. $\\int_0^3 |x-1|\\,dx = \\int_0^1 (1-x)\\,dx + \\int_1^3 (x-1)\\,dx = \\frac{1}{2} + 2 = 2.5$.<br/>2. $\\int_0^3 x\\lfloor x\\rfloor\\,dx = \\int_0^1 0\\,dx + \\int_1^2 x\\,dx + \\int_2^3 2x\\,dx = 0 + \\frac{3}{2} + 5 = 6.5$.<br/>Difference $= 2.5 - 6.5 =$ <strong>$-4.0$</strong>.')}

${ex('5. Limit of a Riemann Sum (JAM MA 2026 Q43 · NAT)',
  'Find $\\displaystyle\\lim_{n\\to\\infty}\\left(\\frac{n^2+1}{\\sqrt{n^6+1}} + \\cdots + \\frac{n^2+n}{\\sqrt{n^6+n}}\\right)$.',
  'Factor out $n^3$ from the denominator: $\\frac{n^2+k}{\\sqrt{n^6+k}} = \\frac{1}{n}\\cdot\\frac{1 + k/n^2}{\\sqrt{1 + k/n^6}}$. For $1\\le k\\le n$, both $\\frac{k}{n^2}\\le \\frac{1}{n}$ and $\\frac{k}{n^6}\\le \\frac{1}{n^5}$ vanish uniformly. By the Squeeze Theorem:<br/>$\\frac{n}{n}\\cdot\\frac{1}{\\sqrt{1+n^{-5}}} \\le S_n \\le \\frac{n}{n}\\cdot\\frac{1+n^{-1}}{1} \\implies S_n \\to$ <strong>$1.0$</strong>.')}

${ex('6. Double Integral &amp; FTC (JAM MA 2026 Q54 · NAT)',
  'Let $f(x) = \\int_0^{e^{\\sin x}} \\left(\\int_0^{\\ln y} e^{-1/\\sqrt{2}}(1-t^2)\\,dt\\right) dy$. Find $f\'(\\pi/4)$ to 1 decimal place.',
  'By the Fundamental Theorem of Calculus (chain rule with upper limit $u(x)=e^{\\sin x}$):<br/>$f\'(x) = u\'(x)\\int_0^{\\ln u(x)} e^{-1/\\sqrt{2}}(1-t^2)\\,dt = \\cos x\\, e^{\\sin x}\\, e^{-1/\\sqrt{2}} \\left[t - \\frac{t^3}{3}\\right]_0^{\\sin x}$.<br/>At $x=\\pi/4$, $\\sin x = \\cos x = \\frac{1}{\\sqrt{2}}$, so $e^{\\sin x} e^{-1/\\sqrt{2}} = 1$:<br/>$f\'(\\pi/4) = \\frac{1}{\\sqrt{2}}\\left(\\frac{1}{\\sqrt{2}} - \\frac{1}{6\\sqrt{2}}\\right) = \\frac{1}{2}\\cdot\\frac{5}{6} = \\frac{5}{12} \\approx$ <strong>$0.4$</strong>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the JAM MA exam hall', [
  'Check <strong>domain endpoints</strong> before applying Heine–Cantor or extension criteria for uniform continuity.',
  'For rational/irrational piecewise functions, set the two branches equal to locate all continuity points.',
  'In MVT problems, verify <strong>continuity on closed $[a,b]$</strong> AND <strong>differentiability on open $(a,b)$</strong>.',
  'Use Maclaurin series up to the first non-cancelling power instead of repeated L’Hôpital.',
  'For Riemann sums $\\frac{1}{n}\\sum f(k/n)$, check whether the $k/n$ powers match before integrating; otherwise apply the Squeeze Theorem.',
])}
{{CTA}}`
