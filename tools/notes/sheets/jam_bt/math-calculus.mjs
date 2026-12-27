import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, NCERT, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM BT Calculus revision: limits, continuity, differentiability, Rolle/MVT/L\'Hospital, derivatives, maxima-minima, curve sketching, indefinite/definite/improper integrals, ODEs, and vector calculus basics.',
  refs: ['NCERT Mathematics Class 11 & 12 (Calculus)', 'IIT JAM BT Official PYQs (2016–2026)'],
  scope: 'Limits, continuity, differentiability, indeterminate forms, Rolle & Mean Value Theorems, differentiation rules, related rates, maxima-minima, curve sketching, indefinite/definite integrals, area under curves, reduction formulas, improper integrals, 1st & 2nd order ODEs, vector calculus basics.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '24 tagged (MCQ 9, MSQ 1, NAT 14)'],
  ['Subtopic Split', 'Integration 8 · Limits 7 · Diff. 6 · ODE 3'],
  ['High-Yield Focus', 'NAT algebraic limits, area under sin x, related rates, order/degree'],
  ['Common Traps', 'Signed vs total area, x-log(x) product rule, 0/0 factoring'],
])}

${MAP('Big-Picture Calculus Concept Map', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="jbmcalc-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0 L7,3.5 L0,7 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="18" width="118" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="69" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Limits &amp; Continuity</text>
  <text x="69" y="54" text-anchor="middle" font-size="9.5" fill="#0369a1">0/0, L'Hospital, ε-δ</text>

  <line x1="128" y1="42" x2="152" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#jbmcalc-arr)"/>

  <rect x="155" y="18" width="124" height="48" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="217" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Differentiation</text>
  <text x="217" y="54" text-anchor="middle" font-size="9.5" fill="#6d28d9">Rules, MVT, Rates</text>

  <line x1="279" y1="42" x2="303" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#jbmcalc-arr)"/>

  <rect x="306" y="18" width="122" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="367" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Applications</text>
  <text x="367" y="54" text-anchor="middle" font-size="9.5" fill="#15803d">Extrema, Concavity</text>

  <line x1="428" y1="42" x2="452" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#jbmcalc-arr)"/>

  <rect x="455" y="18" width="108" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="509" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Integration</text>
  <text x="509" y="54" text-anchor="middle" font-size="9.5" fill="#b45309">Area, Avg, Improper</text>

  <line x1="563" y1="42" x2="585" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#jbmcalc-arr)"/>

  <rect x="588" y="18" width="82" height="48" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="629" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">ODEs</text>
  <text x="629" y="54" text-anchor="middle" font-size="9.5" fill="#b91c1c">1st &amp; 2nd Order</text>

  <rect x="190" y="92" width="300" height="42" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="340" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Fundamental Theorem of Calculus &amp; Vector Basics</text>
  <text x="340" y="125" text-anchor="middle" font-size="9.5" fill="#475569">d/dx ∫ f(t) dt = f(x)  ·  ∇f (grad), ∇·F (div), ∇×F (curl)</text>

  <line x1="217" y1="66" x2="275" y2="92" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="509" y1="66" x2="415" y2="92" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
</svg>`, 'Every JAM BT Calculus problem sits on this chain. Over 58% of PYQs are NAT (numerical answer type), so exact algebraic simplification and sign discipline matter most.')}

<h3 data-sec="Limits, Continuity & Differentiability">1. Limits, Continuity &amp; Differentiability</h3>
${C('A limit $\\lim_{x\\to a} f(x) = L$ exists if and only if both the left-hand limit (LHL) and right-hand limit (RHL) exist and are finite and equal. In JAM BT, limits are predominantly NAT questions yielding rational or integer values after cancelling a common factor $(x-a)$ or rationalizing a square root.')}

${bento(
  span(6, F('Standard Algebraic Limit', '$\\lim_{x\\to a}\\frac{x^n - a^n}{x - a} = n a^{n-1}$', 'Valid for all rational $n$')),
  span(6, F('Standard Trig Limit', '$\\lim_{x\\to 0}\\frac{\\sin x}{x} = \\lim_{x\\to 0}\\frac{\\tan x}{x} = 1$', '$x$ must be in radians')),
  span(6, F('Exponential Limit', '$\\lim_{x\\to 0}\\frac{e^x - 1}{x} = 1, \\quad \\lim_{x\\to 0}\\frac{a^x - 1}{x} = \\ln a$', 'Use for $0/0$ forms')),
  span(6, F('Logarithmic & Euler Limits', '$\\lim_{x\\to 0}\\frac{\\ln(1+x)}{x} = 1, \\quad \\lim_{x\\to 0}(1+x)^{1/x} = e$', 'Also $(1+k/x)^x \\to e^k$')),
)}

${DEF('Continuity at $x = a$', 'A function $f$ is continuous at $x = a$ iff: (1) $f(a)$ is defined, (2) $\\lim_{x\\to a^-} f(x) = \\lim_{x\\to a^+} f(x) = L$ exists and is finite, and (3) $L = f(a)$. Discontinuities are <b>removable</b> (limit exists $\\neq f(a)$), <b>jump</b> (LHL $\\neq$ RHL), or <b>infinite/essential</b>.')}

${DEF('Differentiability at $x = a$', '$f$ is differentiable at $x = a$ iff $f\'(a^-) = f\'(a^+)$ exists and is finite, where $f\'(a) = \\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$. <b>Differentiability implies continuity</b>, but the converse is false (e.g., $f(x)=|x|$ is continuous at $0$ but not differentiable there).')}

${MAP('Limit Existence, Continuity & Sharp Corner (Non-Differentiability)', `<svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Panel 1: Removable discontinuity -->
  <rect x="12" y="10" width="205" height="150" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="114" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Removable Discontinuity</text>
  <line x1="35" y1="125" x2="195" y2="125" stroke="#94a3b8" stroke-width="1"/>
  <line x1="65" y1="45" x2="65" y2="140" stroke="#94a3b8" stroke-width="1"/>
  <line x1="45" y1="115" x2="180" y2="55" stroke="#0284c7" stroke-width="2"/>
  <circle cx="115" cy="84" r="4.5" fill="#fff" stroke="#0284c7" stroke-width="2"/>
  <circle cx="115" cy="108" r="3.5" fill="#dc2626"/>
  <text x="126" y="112" font-size="9" fill="#dc2626">f(a)</text>
  <text x="114" y="148" text-anchor="middle" font-size="9" fill="#475569">LHL = RHL = L ≠ f(a)</text>

  <!-- Panel 2: Jump discontinuity -->
  <rect x="237" y="10" width="205" height="150" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="339" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Jump Discontinuity (⌊x⌋)</text>
  <line x1="260" y1="125" x2="420" y2="125" stroke="#94a3b8" stroke-width="1"/>
  <line x1="290" y1="45" x2="290" y2="140" stroke="#94a3b8" stroke-width="1"/>
  <line x1="275" y1="108" x2="338" y2="108" stroke="#7c3aed" stroke-width="2.2"/>
  <circle cx="338" cy="108" r="4" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
  <line x1="338" y1="74" x2="405" y2="74" stroke="#7c3aed" stroke-width="2.2"/>
  <circle cx="338" cy="74" r="4" fill="#7c3aed"/>
  <text x="339" y="148" text-anchor="middle" font-size="9" fill="#475569">LHL ≠ RHL → Limit DNE</text>

  <!-- Panel 3: Corner |x| -->
  <rect x="462" y="10" width="205" height="150" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="564" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Continuous, Not Diff. (|x|)</text>
  <line x1="485" y1="120" x2="645" y2="120" stroke="#94a3b8" stroke-width="1"/>
  <line x1="564" y1="42" x2="564" y2="136" stroke="#94a3b8" stroke-width="1"/>
  <polyline points="502,58 564,120 626,58" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <circle cx="564" cy="120" r="3.5" fill="#d97706"/>
  <text x="520" y="70" font-size="9" fill="#15803d">slope −1</text>
  <text x="582" y="70" font-size="9" fill="#15803d">slope +1</text>
  <text x="564" y="148" text-anchor="middle" font-size="9" fill="#475569">f′(0⁻) = −1 ≠ f′(0⁺) = +1</text>
</svg>`, 'Three classic boundary behaviors tested in conceptual MCQs. Note that the floor function ⌊x⌋ appears in JAM BT 2021 Q25 as a piecewise function inside an integral.')}

${STEPS('Fastest Workflow for Indeterminate Limits', [
  '<b>Direct Substitution:</b> Plug in $x = a$. If finite, stop immediately.',
  '<b>Factor &amp; Cancel ($0/0$):</b> For polynomials like $\\frac{x^3-3x^2}{x^2-5x+6}$, factor out $(x-a)$ from numerator and denominator.',
  '<b>Rationalize ($0/0$ with roots):</b> Multiply top and bottom by the conjugate (e.g., $2+\\sqrt{4-x}$).',
  '<b>L\'Hospital\'s Rule ($0/0$ or $\\infty/\\infty$):</b> Differentiate numerator and denominator separately: $\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)}$.',
  '<b>Logarithm Trick ($1^\\infty, 0^0, \\infty^0$):</b> Set $y = f(x)^{g(x)}$, evaluate $L = \\lim g(x)\\ln f(x)$, then answer is $e^L$.',
])}

<h3 data-sec="Rolle, Mean Value Theorem & L'Hospital">2. Rolle\'s, Mean Value Theorem &amp; L\'Hospital\'s Rule</h3>
${C('These three theorems link the derivative of a function to its global change over an interval $[a, b]$. Always verify continuity on the closed interval $[a,b]$ and differentiability on the open interval $(a,b)$ before applying them.')}

${MATRIX(
  ['Theorem', 'Hypotheses on $[a,b]$', 'Conclusion ($\\exists c \\in (a,b)$)', 'Geometric Meaning'],
  [
    ['<b>Rolle\'s Theorem</b>', 'Continuous on $[a,b]$, diff. on $(a,b)$, $f(a)=f(b)$', '$f\'(c) = 0$', 'At least one horizontal tangent'],
    ['<b>Lagrange MVT</b>', 'Continuous on $[a,b]$, diff. on $(a,b)$', '$f\'(c) = \\frac{f(b)-f(a)}{b-a}$', 'Tangent parallel to secant chord'],
    ['<b>Cauchy MVT</b>', '$f,g$ cont. on $[a,b]$, diff. on $(a,b)$, $g\'(x)\\neq 0$', '$\\frac{f\'(c)}{g\'(c)} = \\frac{f(b)-f(a)}{g(b)-g(a)}$', 'Basis for L\'Hospital\'s Rule'],
  ]
)}

${MAP('Geometric Meaning of Lagrange Mean Value Theorem', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="60" y1="130" x2="620" y2="130" stroke="#64748b" stroke-width="1.2"/>
  <line x1="80" y1="20" x2="80" y2="140" stroke="#64748b" stroke-width="1.2"/>
  <!-- Curve -->
  <path d="M120,108 Q260,18 460,54" fill="none" stroke="#0284c7" stroke-width="2.5"/>
  <!-- Secant chord -->
  <line x1="120" y1="108" x2="460" y2="54" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
  <!-- Parallel tangent at c -->
  <line x1="190" y1="59" x2="365" y2="31" stroke="#dc2626" stroke-width="2"/>
  <!-- Points -->
  <circle cx="120" cy="108" r="4" fill="#0284c7"/>
  <circle cx="460" cy="54" r="4" fill="#0284c7"/>
  <circle cx="277" cy="45" r="4.5" fill="#dc2626"/>
  <!-- Drop lines -->
  <line x1="120" y1="108" x2="120" y2="130" stroke="#94a3b8" stroke-dasharray="3,2"/>
  <line x1="277" y1="45" x2="277" y2="130" stroke="#dc2626" stroke-dasharray="3,2"/>
  <line x1="460" y1="54" x2="460" y2="130" stroke="#94a3b8" stroke-dasharray="3,2"/>
  <text x="120" y="144" text-anchor="middle" font-size="10" fill="#334155">a</text>
  <text x="277" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">c</text>
  <text x="460" y="144" text-anchor="middle" font-size="10" fill="#334155">b</text>
  <text x="108" y="99" text-anchor="end" font-size="9.5" fill="#0369a1">(a, f(a))</text>
  <text x="470" y="57" font-size="9.5" fill="#0369a1">(b, f(b))</text>
  <text x="277" y="24" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Tangent slope = f′(c)</text>
  <text x="392" y="84" font-size="9.5" fill="#475569">Secant slope = (f(b)−f(a))/(b−a)</text>
</svg>`, 'At some interior point c ∈ (a, b), the instantaneous rate of change f′(c) equals the average rate of change over [a, b].')}

${bento(
  span(12, F('L\'Hospital\'s Rule (0/0 or ∞/∞)', '$\\lim_{x\\to a}\\frac{f(x)}{g(x)} = \\lim_{x\\to a}\\frac{f\'(x)}{g\'(x)}$', 'Differentiate numerator & denominator separately — NOT the quotient rule!')),
)}
${trap('Never apply L\'Hospital\'s rule unless direct substitution gives <b>0/0</b> or <b>∞/∞</b>. Applying it to a finite limit gives the wrong answer.')}

<h3 data-sec="Differentiation Rules & Related Rates">3. Differentiation Rules &amp; Related Rates</h3>
${C('Differentiation questions in JAM BT test core rules cleanly: product rule (e.g., $x\\ln x$), second derivatives of trigonometric combinations ($15\\cos x - 13\\sin x$), and related-rates geometry (rate of change of surface area or volume of a cube/sphere).')}

${T(
  ['Function $y$', 'Derivative $dy/dx$', 'Function $y$', 'Derivative $dy/dx$'],
  [
    ['$x^n$', '$n x^{n-1}$', '$\\sin x$', '$\\cos x$'],
    ['$e^{kx}$', '$k e^{kx}$', '$\\cos x$', '$-\\sin x$'],
    ['$a^x$', '$a^x \\ln a$', '$\\tan x$', '$\\sec^2 x$'],
    ['$\\ln x$', '$1/x$', '$\\cot x$', '$-\\csc^2 x$'],
    ['$\\sin^{-1} x$', '$\\frac{1}{\\sqrt{1-x^2}}$', '$\\sec x$', '$\\sec x \\tan x$'],
    ['$\\tan^{-1} x$', '$\\frac{1}{1+x^2}$', '$\\csc x$', '$-\\csc x \\cot x$'],
  ]
)}

${bento(
  span(6, F('Product Rule', '$(uv)\' = u\'v + uv\'$', 'e.g., $(x\\ln x)\' = \\ln x + 1$')),
  span(6, F('Quotient Rule', '$\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$', '$v \\neq 0$')),
  span(6, F('Chain Rule', '$\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}$', 'Inside-out differentiation')),
  span(6, F('Harmonic 2nd Derivative', '$y = A\\cos x + B\\sin x \\implies y\'\' = -y$', 'Direct shortcut for JAM BT 2026')),
)}

${NCERT('For a variable cube of edge $a(t)$: Surface area $S = 6a^2 \\implies \\frac{dS}{dt} = 12a\\frac{da}{dt}$. Volume $V = a^3 \\implies \\frac{dV}{dt} = 3a^2\\frac{da}{dt}$. Always keep units consistent (cm, s, cm² s⁻¹).')}

<h3 data-sec="Maxima, Minima & Curve Sketching">4. Maxima, Minima &amp; Curve Sketching</h3>
${C('Critical points occur where $f\'(x) = 0$ or $f\'(x)$ does not exist. Use the first derivative sign chart or the second derivative test to classify local extrema, and compare with endpoint values on closed intervals $[a,b]$ to find global (absolute) extrema.')}

${MAP('First & Second Derivative Sign Test for Curve Sketching', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="40" y1="120" x2="640" y2="120" stroke="#64748b" stroke-width="1.2"/>
  <!-- Cubic curve -->
  <path d="M60,112 C120,112 150,26 230,26 C310,26 320,66 355,70 C390,74 420,108 490,108 C560,108 585,48 625,28" fill="none" stroke="#0284c7" stroke-width="2.6"/>
  <!-- Local Max -->
  <circle cx="230" cy="26" r="4.5" fill="#16a34a"/>
  <line x1="190" y1="26" x2="270" y2="26" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="230" y="15" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Local Max: f′=0, f″&lt;0</text>
  <!-- Inflection -->
  <circle cx="355" cy="70" r="4.5" fill="#7c3aed"/>
  <text x="355" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6d28d9">Inflection: f″=0</text>
  <!-- Local Min -->
  <circle cx="490" cy="108" r="4.5" fill="#dc2626"/>
  <line x1="450" y1="108" x2="530" y2="108" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="490" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">Local Min: f′=0, f″&gt;0</text>
  <!-- Sign bands -->
  <text x="145" y="138" text-anchor="middle" font-size="9.5" fill="#15803d">f′ &gt; 0 (increasing)</text>
  <text x="360" y="138" text-anchor="middle" font-size="9.5" fill="#b91c1c">f′ &lt; 0 (decreasing)</text>
  <text x="565" y="138" text-anchor="middle" font-size="9.5" fill="#15803d">f′ &gt; 0 (increasing)</text>
</svg>`, 'Concave down (f″ < 0) holds the local maximum; concave up (f″ > 0) holds the local minimum. An inflection point occurs only where concavity actually changes sign.')}

${VS(
  'First Derivative Test',
  'Checks sign change of $f\'(x)$ across critical point $c$.<br>• $+ \\to -$ : Local maximum<br>• $- \\to +$ : Local minimum<br>• Same sign : Neither (saddle/inflection)',
  'Second Derivative Test',
  'Evaluates $f\'\'(c)$ where $f\'(c)=0$.<br>• $f\'\'(c) < 0$ : Local maximum<br>• $f\'\'(c) > 0$ : Local minimum<br>• $f\'\'(c) = 0$ : Inconclusive (use 1st deriv.)'
)}

<h3 data-sec="Indefinite & Definite Integration">5. Indefinite &amp; Definite Integration</h3>
${C('Integration is the single largest subtopic in JAM BT Calculus (8 of 24 PYQs). Questions focus on u-substitution, piecewise/floor functions, average value of a function on $[a,b]$, and bounded geometric area between curves and the x-axis.')}

${bento(
  span(6, F('Integration by Parts (ILATE)', '$\\int u\\,dv = uv - \\int v\\,du$', 'Order: Inverse, Log, Alg, Trig, Exp')),
  span(6, F('Average Value on [a, b]', '$f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$', 'Tested directly in JAM BT 2020 Q55')),
  span(6, F('King\'s Property', '$\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$', 'Fastest trick for symmetric limits')),
  span(6, F('Even / Odd Symmetry', '$\\int_{-a}^a f(x)\\,dx = \\begin{cases}2\\int_0^a f(x)\\,dx & \\text{even}\\\\0 & \\text{odd}\\end{cases}$', 'Check $f(-x) = \\pm f(x)$ first')),
)}

${T(
  ['Standard Integral', 'Result ($+ C$)', 'Standard Integral', 'Result ($+ C$)'],
  [
    ['$\\int x^n\\,dx\\;(n\\neq -1)$', '$\\frac{x^{n+1}}{n+1}$', '$\\int \\frac{dx}{x^2+a^2}$', '$\\frac{1}{a}\\tan^{-1}\\frac{x}{a}$'],
    ['$\\int \\frac{dx}{x}$', '$\\ln|x|$', '$\\int \\frac{dx}{\\sqrt{a^2-x^2}}$', '$\\sin^{-1}\\frac{x}{a}$'],
    ['$\\int e^{kx}\\,dx$', '$\\frac{e^{kx}}{k}$', '$\\int \\sqrt{a^2-x^2}\\,dx$', '$\\frac{x}{2}\\sqrt{a^2-x^2} + \\frac{a^2}{2}\\sin^{-1}\\frac{x}{a}$'],
    ['$\\int \\sin x\\,dx$', '$-\\cos x$', '$\\int \\cos x\\,dx$', '$\\sin x$'],
  ]
)}

${MAP('Signed Integral vs Bounded Area: y = sin x on [0, 3π/2]', `<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="60" y1="82" x2="600" y2="82" stroke="#475569" stroke-width="1.3"/>
  <line x1="80" y1="18" x2="80" y2="142" stroke="#475569" stroke-width="1.3"/>
  <!-- Positive arch [0, pi] -->
  <path d="M80,82 C155,8 305,8 380,82 Z" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <!-- Negative half arch [pi, 3pi/2] -->
  <path d="M380,82 C425,128 485,138 530,138 L530,82 Z" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
  <!-- Labels -->
  <text x="230" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">Area = +2</text>
  <text x="468" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Area = |−1| = 1</text>
  <text x="80" y="148" text-anchor="middle" font-size="10" fill="#334155">0</text>
  <text x="230" y="148" text-anchor="middle" font-size="10" fill="#334155">π/2</text>
  <text x="380" y="148" text-anchor="middle" font-size="10" fill="#334155">π</text>
  <text x="530" y="148" text-anchor="middle" font-size="10" fill="#334155">3π/2</text>
  <text x="590" y="42" text-anchor="end" font-size="10" font-weight="700" fill="#0f172a">Total Area = 2 + 1 = 3</text>
  <text x="590" y="58" text-anchor="end" font-size="9.5" fill="#64748b">(Signed ∫ = 2 − 1 = 1)</text>
</svg>`, 'JAM BT 2025 Q51 trap: the curve dips below the x-axis after π. Bounded area takes absolute values on each sub-interval, giving 2 + 1 = 3 sq. units.')}

${trap('When asked for <b>area bounded by the curve and the x-axis</b>, split the integral at every root where $f(x)$ changes sign and sum $|\\int f(x)\\,dx|$. Never just compute $\\int_a^b f(x)\\,dx$ directly.')}

<h3 data-sec="Reduction Formulas & Improper Integrals">6. Reduction Formulas &amp; Improper Integrals</h3>
${C('Reduction formulas evaluate high powers of trigonometric functions recursively, while improper integrals have infinite limits or unbounded integrands and must be evaluated as limits.')}

${bento(
  span(6, F('Wallis Formula (sin/cos)', '$\\int_0^{\\pi/2} \\sin^n x\\,dx = \\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots K$', '$K = \\pi/2$ if $n$ even, $K = 1$ if $n$ odd')),
  span(6, F('p-Test for Improper Integrals', '$\\int_1^\\infty \\frac{dx}{x^p}$ converges $\\iff p > 1$', '$\\int_0^1 \\frac{dx}{x^p}$ converges $\\iff p < 1$')),
  span(12, F('Gamma Function Connection', '$\\Gamma(n) = \\int_0^\\infty x^{n-1} e^{-x}\\,dx = (n-1)! \\quad (n \\in \\mathbb{N}), \\qquad \\Gamma(1/2) = \\sqrt{\\pi}$', 'Useful for rapid improper integral evaluation')),
)}

${DERIVE('Standard Improper Integral $\\int_0^\\infty e^{-ax}\\,dx\\;(a>0)$', [
  '$\\int_0^\\infty e^{-ax}\\,dx = \\lim_{t\\to\\infty}\\left[-\\frac{e^{-ax}}{a}\\right]_0^t$',
  '$= \\lim_{t\\to\\infty}\\left(-\\frac{e^{-at}}{a} + \\frac{1}{a}\\right) = 0 + \\frac{1}{a} = \\frac{1}{a}$.',
])}

<h3 data-sec="Ordinary Differential Equations (ODEs)">7. Ordinary Differential Equations (ODEs)</h3>
${C('JAM BT ODE questions cover two pillars: (1) identifying <b>order and degree</b>, and (2) solving first-order separable/linear ODEs with an initial condition. Second-order constant-coefficient linear ODEs are also essential for biology/physics contexts like damped oscillations and exponential kinetics.')}

${DEF('Order vs Degree', '<b>Order</b> is the highest derivative appearing in the ODE. <b>Degree</b> is the power of the highest-order derivative after clearing fractions and radicals in derivatives (must be a polynomial in derivatives).')}

${MATRIX(
  ['ODE Type', 'Standard Form', 'Solution Method'],
  [
    ['<b>Separable</b>', '$\\frac{dy}{dx} = g(x)h(y)$', 'Separate: $\\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C$'],
    ['<b>1st Order Linear</b>', '$\\frac{dy}{dx} + P(x)y = Q(x)$', 'I.F. $= e^{\\int P(x)\\,dx}$; $y\\cdot(\\text{I.F.}) = \\int Q(x)(\\text{I.F.})\\,dx + C$'],
    ['<b>Exact</b>', '$M\\,dx + N\\,dy = 0$ with $M_y = N_x$', '$\\int M\\,dx\\; (y\\text{ const}) + \\int (N\\text{ terms free of }x)\\,dy = C$'],
    ['<b>2nd Order Homog.</b>', '$a y\'\' + b y\' + c y = 0$', 'Solve $ar^2 + br + c = 0$ (distinct / repeated / complex roots)'],
  ]
)}

${T(
  ['Roots of $ar^2 + br + c = 0$', 'General Solution $y(x)$'],
  [
    ['Distinct real $r_1 \\neq r_2$', '$C_1 e^{r_1 x} + C_2 e^{r_2 x}$'],
    ['Repeated real $r_1 = r_2 = r$', '$(C_1 + C_2 x) e^{r x}$'],
    ['Complex conjugate $\\alpha \\pm i\\beta$', '$e^{\\alpha x}(C_1 \\cos\\beta x + C_2 \\sin\\beta x)$'],
  ]
)}

<h3 data-sec="Vector Calculus Basics">8. Vector Calculus Basics</h3>
${C('For completeness across the calculus syllabus, know the three fundamental differential operators built from the nabla operator $\\nabla = \\hat{i}\\frac{\\partial}{\\partial x} + \\hat{j}\\frac{\\partial}{\\partial y} + \\hat{k}\\frac{\\partial}{\\partial z}$.')}

${bento(
  span(4, F('Gradient (Scalar → Vector)', '$\\nabla \\phi = \\frac{\\partial\\phi}{\\partial x}\\hat{i} + \\frac{\\partial\\phi}{\\partial y}\\hat{j} + \\frac{\\partial\\phi}{\\partial z}\\hat{k}$', 'Direction of max increase')),
  span(4, F('Divergence (Vector → Scalar)', '$\\nabla \\cdot \\vec{F} = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z}$', '$=0$ means solenoidal')),
  span(4, F('Curl (Vector → Vector)', '$\\nabla \\times \\vec{F} = \\det\\begin{pmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\\\partial_x&\\partial_y&\\partial_z\\\\F_x&F_y&F_z\\end{pmatrix}$', '$=\\vec{0}$ means irrotational')),
)}

${MAP('Summary of Vector Differential Operators', `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="20" y="16" width="190" height="78" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="115" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">Gradient (∇φ)</text>
  <text x="115" y="56" text-anchor="middle" font-size="10" fill="#0369a1">Scalar field → Vector field</text>
  <text x="115" y="75" text-anchor="middle" font-size="9.5" fill="#475569">Normal to level surface φ = c</text>

  <rect x="245" y="16" width="190" height="78" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="340" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Divergence (∇·F)</text>
  <text x="340" y="56" text-anchor="middle" font-size="10" fill="#15803d">Vector field → Scalar field</text>
  <text x="340" y="75" text-anchor="middle" font-size="9.5" fill="#475569">Outward flux per unit volume</text>

  <rect x="470" y="16" width="190" height="78" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="565" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">Curl (∇×F)</text>
  <text x="565" y="56" text-anchor="middle" font-size="10" fill="#b45309">Vector field → Vector field</text>
  <text x="565" y="75" text-anchor="middle" font-size="9.5" fill="#475569">Local rotation / circulation</text>
</svg>`, 'Key identities: ∇×(∇φ) = 0 (every gradient field is irrotational) and ∇·(∇×F) = 0 (every curl field is solenoidal).')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Factor-and-Cancel Algebraic Limit (JAM BT 2026 Q47 · NAT)',
  'Evaluate $\\displaystyle\\lim_{x\\to 3}\\frac{x^3 - 3x^2}{x^2 - 5x + 6}$.',
  'Direct substitution gives $\\frac{27-27}{9-15+6} = \\frac{0}{0}$. Factor both top and bottom:<br>$\\frac{x^2(x-3)}{(x-3)(x-2)} = \\frac{x^2}{x-2}$.<br>Now substitute $x = 3$: $\\frac{3^2}{3-2} = \\mathbf{9}$.'
)}

${ex(
  '2. Rationalizing a Square-Root Limit (JAM BT 2020 Q54 · NAT)',
  'Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{2 - \\sqrt{4 - x}}{x}$.',
  'Multiply numerator and denominator by the conjugate $(2 + \\sqrt{4-x})$:<br>$\\frac{4 - (4-x)}{x(2+\\sqrt{4-x})} = \\frac{x}{x(2+\\sqrt{4-x})} = \\frac{1}{2+\\sqrt{4-x}}$.<br>Substitute $x = 0$: $\\frac{1}{2 + 2} = \\frac{1}{4} = \\mathbf{0.25}$.'
)}

${ex(
  '3. Related Rates on a Variable Cube (JAM BT 2025 Q60 · NAT)',
  'The edge of a variable cube increases at $25\\text{ cm s}^{-1}$. If the initial edge is $10\\text{ cm}$, find the rate of increase of its surface area (in $\\text{cm}^2\\text{ s}^{-1}$).',
  'Surface area $S = 6a^2$. Differentiate with respect to time $t$:<br>$\\frac{dS}{dt} = 12a\\frac{da}{dt} = 12(10)(25) = \\mathbf{3000}\\text{ cm}^2\\text{ s}^{-1}$.'
)}

${ex(
  '4. Bounded Area Under sin x (JAM BT 2025 Q51 · NAT)',
  'Find the area bounded by $y = \\sin x$ and the x-axis between $x = 0$ and $x = 3\\pi/2$.',
  '$\\sin x \\ge 0$ on $[0,\\pi]$ and $\\sin x \\le 0$ on $[\\pi, 3\\pi/2]$.<br>$A = \\int_0^\\pi \\sin x\\,dx + \\left|\\int_\\pi^{3\\pi/2} \\sin x\\,dx\\right| = [-\\cos x]_0^\\pi + |[-\\cos x]_\\pi^{3\\pi/2}| = (1+1) + |0-1| = 2 + 1 = \\mathbf{3}$ sq. units.'
)}

${ex(
  '5. Average Value of a Semicircle (JAM BT 2020 Q55 · NAT)',
  'Find the average value of $f(x) = \\sqrt{9 - x^2}$ on $[-3, 3]$ (to two decimal places).',
  '$f_{\\text{avg}} = \\frac{1}{3-(-3)}\\int_{-3}^3 \\sqrt{9-x^2}\\,dx$.<br>The integral is the area of a semicircle of radius $r = 3$: $\\frac{1}{2}\\pi(3)^2 = \\frac{9\\pi}{2}$.<br>Thus $f_{\\text{avg}} = \\frac{1}{6}\\cdot\\frac{9\\pi}{2} = \\frac{3\\pi}{4} \\approx \\mathbf{2.36}$.'
)}

${ex(
  '6. First-Order Separable ODE with IC (JAM BT 2026 Q27 · MCQ)',
  'Solve $\\frac{dy}{dx} + 4x = 0$ given $y(0) = 1$.',
  'Separate variables: $dy = -4x\\,dx$.<br>Integrate: $y = -2x^2 + C$.<br>Apply $y(0) = 1$: $1 = 0 + C \\implies C = 1$.<br>Solution: $\\mathbf{y = 1 - 2x^2}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM BT Exam', [
  '<b>Limits:</b> Always check $0/0$ first; factor polynomials, rationalize square roots, or apply L\'Hospital (never quotient rule!).',
  '<b>Continuity vs Diff.:</b> Differentiable $\\implies$ continuous, not conversely (check $|x|$ and $\\lfloor x\\rfloor$).',
  '<b>Derivatives:</b> Product rule for $x\\ln x$, harmonic shortcut $y\'\' = -y$ for $A\\cos x + B\\sin x$, cube surface area $dS/dt = 12a\\,da/dt$.',
  '<b>Area &amp; Integrals:</b> Split definite integrals at sign-change roots for bounded area; use geometry for $\\sqrt{r^2-x^2}$.',
  '<b>ODEs:</b> Order = highest derivative order; degree requires polynomial form in derivatives. Always plug in initial conditions to solve for $C$.',
  '<b>Vectors:</b> Know $\\nabla\\phi$, $\\nabla\\cdot\\vec{F}$ (scalar), and $\\nabla\\times\\vec{F}$ (vector) definitions.',
])}
{{CTA}}`
