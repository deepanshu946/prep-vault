import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, NCERT, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Chemistry mathematics toolkit: functions, calculus, partial derivatives, integrals & ODEs, vectors, matrices, eigenvalues, probability, and elementary statistics.',
  refs: ['Kreyszig — Advanced Engineering Mathematics', 'NCERT Class 11–12 Mathematics', 'IIT JAM CY PYQs (2016–2026)'],
  scope: 'Functions, graphs, limits, derivatives, partial derivatives, maxima–minima, integrals, ODEs, vectors, matrices, determinants, eigenvalues, probability, mean/SD, significant figures & linear regression',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '22 (2016–2026)'],
  ['Weightage', '2–4 Qs / paper (~4–6 marks)'],
  ['Focus', 'Matrices (9), Maxima–Minima (7), Integrals (3), Stats (3)'],
  ['Types', '12 MCQ · 9 NAT · 1 MSQ'],
])}

${MAP('Big-Picture Concept Map — Basic Mathematical Concepts', `
<svg viewBox="0 0 680 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map for IIT JAM CY basic mathematical concepts">
  <defs>
    <marker id="jcbm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="36" rx="8" fill="#0f172a"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="12" font-weight="700">JAM CY Basic Math (22 PYQs)</text>

  <line x1="275" y1="46" x2="88" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#jcbm-arr)"/>
  <line x1="315" y1="46" x2="256" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#jcbm-arr)"/>
  <line x1="365" y1="46" x2="424" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#jcbm-arr)"/>
  <line x1="405" y1="46" x2="592" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#jcbm-arr)"/>

  <rect x="12" y="80" width="152" height="62" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="88" y="99" text-anchor="middle" fill="#1e3a8a" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Functions &amp; Calculus</text>
  <text x="88" y="115" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Limits, d/dx, Partial deriv.</text>
  <text x="88" y="130" text-anchor="middle" fill="#2563eb" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">7 PYQs · Maxima–Minima</text>

  <rect x="180" y="80" width="152" height="62" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="256" y="99" text-anchor="middle" fill="#14532d" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Integrals &amp; ODEs</text>
  <text x="256" y="115" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Gamma, Gaussian, Odd/Even</text>
  <text x="256" y="130" text-anchor="middle" fill="#16a34a" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">3 PYQs · 1st/2nd Order ODE</text>

  <rect x="348" y="80" width="152" height="62" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="424" y="99" text-anchor="middle" fill="#78350f" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Vectors &amp; Matrices</text>
  <text x="424" y="115" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Dot/Cross, Det, Trace, Eig.</text>
  <text x="424" y="130" text-anchor="middle" fill="#b45309" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">9 PYQs · Highest Yield!</text>

  <rect x="516" y="80" width="152" height="62" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="592" y="99" text-anchor="middle" fill="#831843" font-family="system-ui,sans-serif" font-size="11" font-weight="700">Prob. &amp; Statistics</text>
  <text x="592" y="115" text-anchor="middle" fill="#334155" font-family="system-ui,sans-serif" font-size="9.5">Mean, SD, Sig. Figs, Reg.</text>
  <text x="592" y="130" text-anchor="middle" fill="#be185d" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600">3 PYQs · Weighted Avg</text>
</svg>
`, 'Distribution of all 22 tagged IIT JAM CY Basic Math PYQs (2016–2026). Vectors & matrices + maxima–minima account for 73% of questions.')}

<h3 data-sec="Functions, Graphs & Limits">1. Functions, Graphs &amp; Limits</h3>
${C('Physical chemistry relies on four core function families: exponential decay (kinetics, Boltzmann), logarithms (thermodynamics, pH), Gaussians (wavefunctions, velocity distributions), and power-exponential products like $r^n e^{-ar}$ (radial distribution functions).')}

<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four fundamental functions in physical chemistry">
  <rect x="8" y="8" width="158" height="158" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="25" y1="130" x2="152" y2="130" stroke="#64748b" stroke-width="1.1"/>
  <line x1="35" y1="142" x2="35" y2="30" stroke="#64748b" stroke-width="1.1"/>
  <path d="M 35 42 Q 60 95, 148 126" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="35" cy="42" r="3" fill="#2563eb"/>
  <text x="41" y="45" font-family="system-ui,sans-serif" font-size="9" fill="#1e3a8a">(0, 1)</text>
  <text x="87" y="23" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">y = e⁻ˣ</text>
  <text x="87" y="156" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#475569">Kinetics / Boltzmann</text>

  <rect x="176" y="8" width="158" height="158" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="195" y1="95" x2="320" y2="95" stroke="#64748b" stroke-width="1.1"/>
  <line x1="205" y1="142" x2="205" y2="30" stroke="#64748b" stroke-width="1.1"/>
  <path d="M 212 138 Q 222 95, 316 48" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <circle cx="229" cy="95" r="3" fill="#16a34a"/>
  <text x="234" y="109" font-family="system-ui,sans-serif" font-size="9" fill="#14532d">(1, 0)</text>
  <text x="255" y="23" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">y = ln x</text>
  <text x="255" y="156" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#475569">Domain: x &gt; 0 · ΔG, pH</text>

  <rect x="344" y="8" width="158" height="158" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="360" y1="130" x2="488" y2="130" stroke="#64748b" stroke-width="1.1"/>
  <line x1="424" y1="142" x2="424" y2="30" stroke="#64748b" stroke-width="1.1"/>
  <path d="M 364 128 C 392 128, 404 42, 424 42 C 444 42, 456 128, 484 128" fill="none" stroke="#d97706" stroke-width="2.2"/>
  <text x="424" y="23" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">y = exp(−a(x−x₀)²)</text>
  <text x="424" y="156" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#475569">Max at x = x₀ · Even sym.</text>

  <rect x="512" y="8" width="160" height="158" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="528" y1="130" x2="658" y2="130" stroke="#64748b" stroke-width="1.1"/>
  <line x1="538" y1="142" x2="538" y2="30" stroke="#64748b" stroke-width="1.1"/>
  <path d="M 538 130 C 550 128, 562 42, 576 42 C 594 42, 616 112, 654 128" fill="none" stroke="#db2777" stroke-width="2.2"/>
  <line x1="576" y1="42" x2="576" y2="130" stroke="#db2777" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="576" y="141" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8.5" fill="#9d174d">r = n/a</text>
  <text x="592" y="23" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">y = rⁿ e⁻ᵃʳ</text>
  <text x="592" y="156" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#475569">Radial dist. · Peak r = n/a</text>
</svg>

${bento(
  span(6, F('Standard Limit — Exponential', '$\\lim_{x\\to 0}\\frac{e^x - 1}{x} = 1$', '$\\lim_{n\\to\\infty}\\left(1 + \\frac{a}{n}\\right)^n = e^a$')),
  span(6, F('Standard Limit — Trig &amp; Log', '$\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1, \\quad \\lim_{x\\to 0}\\frac{\\ln(1+x)}{x} = 1$', 'L’Hôpital: for $0/0$ or $\\infty/\\infty$')),
  span(6, F('L’Hôpital’s Rule', '$\\lim_{x\\to c}\\frac{f(x)}{g(x)} = \\lim_{x\\to c}\\frac{f\'(x)}{g\'(x)}$', 'Repeat only while indeterminate')),
  span(6, F('Stirling’s Approximation', '$\\ln(N!) \\approx N\\ln N - N$', 'Exact in the limit $N \\to \\infty$')),
)}

${T(
  ['Function property', 'Definition / Condition', 'Key Chemistry Example'],
  [
    ['Even function', '$f(-x) = f(x)$ (symmetric about $y$-axis)', '$x^2$, $\\cos x$, $e^{-\\alpha x^2}$ (Gaussian)'],
    ['Odd function', '$f(-x) = -f(x)$ (symmetric about origin)', '$x$, $x^3$, $\\sin x$, $x e^{-\\alpha x^2}$'],
    ['Periodic function', '$f(x + T) = f(x)$', '$\\sin(kx)$ with period $T = 2\\pi/k$'],
    ['Log laws', '$\\ln(ab) = \\ln a + \\ln b$, $\\ln(a^n) = n\\ln a$', '$\\log_{10} x = \\frac{\\ln x}{2.303}$'],
  ]
)}

<h3 data-sec="Derivatives & Partial Derivatives">2. Derivatives, Implicit Diff. &amp; Partial Derivatives</h3>
${bento(
  span(6, F('Power &amp; n-th Derivative', '$\\frac{d^n}{dx^n}(x^k) = \\frac{k!}{(k-n)!}x^{k-n}$', 'For $n=k$: $\\frac{d^k}{dx^k}(x^k) = k!$; for $n>k$: $0$')),
  span(6, F('Product &amp; Quotient Rules', '$(uv)\' = u\'v + uv\', \\quad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$', 'Chain rule: $\\frac{dy}{dx} = \\frac{dy}{du}\\frac{du}{dx}$')),
  span(6, F('Exact Differential (Thermodyn.)', '$dz = \\left(\\frac{\\partial z}{\\partial x}\\right)_y dx + \\left(\\frac{\\partial z}{\\partial y}\\right)_x dy$', 'Euler reciprocity: $\\frac{\\partial^2 z}{\\partial x\\partial y} = \\frac{\\partial^2 z}{\\partial y\\partial x}$')),
  span(6, F('Cyclic Rule (Triple Product)', '$\\left(\\frac{\\partial x}{\\partial y}\\right)_z \\left(\\frac{\\partial y}{\\partial z}\\right)_x \\left(\\frac{\\partial z}{\\partial x}\\right)_y = -1$', 'Used for $(\\partial P/\\partial T)_V$ from $\\alpha, \\kappa_T$')),
)}

${STEPS('Implicit Differentiation Shortcut (e.g., JAM CY 2025 Q51)', [
  'Differentiate both sides of $F(x, y) = 0$ with respect to $x$, treating $y$ as a function of $x$ (multiply $y$-terms by $y\'$).',
  'Substitute the given point $(x_0, y_0)$ immediately before isolating $y\'$ — much faster and less error-prone.',
  'Or use the partial-derivative formula: $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$ whenever $F_y \\neq 0$.',
])}

${key('For a polynomial $P(x) = a_n x^n + \\cdots + a_0$, the $n$-th derivative is simply $n!\\,a_n$ — all lower-degree terms vanish completely. Remember $5! = 120$, $6! = 720$.')}

<h3 data-sec="Maxima, Minima & Inflection">3. Maxima, Minima &amp; Point of Inflection</h3>

<svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Local maximum, inflection point, and local minimum on a cubic curve">
  <line x1="40" y1="145" x2="640" y2="145" stroke="#64748b" stroke-width="1.2"/>
  <line x1="70" y1="158" x2="70" y2="18" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 100 130 C 145 30, 215 28, 260 40 C 310 53, 330 84, 360 92 C 405 105, 455 138, 510 120 C 555 105, 585 55, 610 28" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>

  <line x1="168" y1="34" x2="262" y2="34" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <circle cx="215" cy="34" r="4.5" fill="#dc2626"/>
  <text x="215" y="21" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">Local Max</text>
  <text x="215" y="54" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#334155">f′ = 0, f″ &lt; 0</text>

  <circle cx="348" cy="88" r="4.5" fill="#d97706"/>
  <text x="392" y="79" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#b45309">Inflection</text>
  <text x="392" y="94" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#334155">f″ = 0 (concavity flips)</text>

  <line x1="432" y1="127" x2="526" y2="127" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4,3"/>
  <circle cx="479" cy="127" r="4.5" fill="#16a34a"/>
  <text x="479" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#15803d">Local Min</text>
  <text x="479" y="140" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#334155">f′ = 0, f″ &gt; 0</text>
  <text x="646" y="149" font-family="system-ui,sans-serif" font-size="10" fill="#475569">x</text>
  <text x="58" y="25" font-family="system-ui,sans-serif" font-size="10" fill="#475569">f(x)</text>
</svg>

${bento(
  span(6, F('Master Rule: $f(x) = x^n e^{-ax}$', '$x_{\\max} = \\frac{n}{a} \\quad (x > 0,\\; n,a > 0)$', 'Maximum value: $(n/a)^n e^{-n}$')),
  span(6, F('Gaussian Peak: $e^{-a(x-x_0)^2}$', '$x_{\\max} = x_0, \\quad f_{\\max} = 1$', 'Since $(x-x_0)^2 \\ge 0$, exponent is max ($0$) at $x=x_0$')),
)}

${trap('Always read whether the question asks for the <b>location</b> $x_{\\max}$ or the <b>maximum value</b> $f(x_{\\max})$! For $f(r) = r^2 e^{-r}$, $r_{\\max} = 2$ but $f_{\\max} = 4e^{-2}$.')}

<h3 data-sec="Integrals & Differential Equations">4. Integrals &amp; Differential Equations (ODEs)</h3>

<svg viewBox="0 0 680 168" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Odd integrand symmetry canceling to zero vs even Gaussian integral">
  <rect x="10" y="8" width="320" height="152" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="170" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Odd Integrand: ∫₋∞⁺∞ x·e⁻ᵅˣ² dx = 0</text>
  <line x1="28" y1="88" x2="312" y2="88" stroke="#64748b" stroke-width="1.1"/>
  <line x1="170" y1="148" x2="170" y2="34" stroke="#64748b" stroke-width="1.1"/>
  <path d="M 40 88 C 85 88, 118 140, 145 118 L 170 88 Z" fill="#fca5a5" opacity="0.7"/>
  <path d="M 170 88 L 195 58 C 222 36, 255 88, 300 88 Z" fill="#93c5fd" opacity="0.7"/>
  <path d="M 40 88 C 85 88, 118 140, 145 118 C 160 105, 180 71, 195 58 C 222 36, 255 88, 300 88" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="115" y="136" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#991b1b">−Area</text>
  <text x="225" y="50" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#1e40af">+Area</text>
  <text x="170" y="152" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#475569">Exact cancellation on symmetric limits</text>

  <rect x="350" y="8" width="320" height="152" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Even Gaussian: ∫₋∞⁺∞ e⁻ᵅˣ² dx = √(π/α)</text>
  <line x1="368" y1="126" x2="652" y2="126" stroke="#64748b" stroke-width="1.1"/>
  <line x1="510" y1="142" x2="510" y2="34" stroke="#64748b" stroke-width="1.1"/>
  <path d="M 390 126 C 445 126, 470 46, 510 46 C 550 46, 575 126, 630 126 Z" fill="#bbf7d0" opacity="0.7"/>
  <path d="M 390 126 C 445 126, 470 46, 510 46 C 550 46, 575 126, 630 126" fill="none" stroke="#15803d" stroke-width="2"/>
  <text x="510" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#14532d">Area = √(π/α)</text>
  <text x="510" y="152" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#475569">Half-range ∫₀∞ = ½√(π/α)</text>
</svg>

${bento(
  span(6, F('Gamma Integral (Most Tested)', '$\\int_0^\\infty x^n e^{-ax}\\,dx = \\frac{n!}{a^{n+1}}$', 'For $n=1, a=1$: $\\frac{1!}{1^2} = 1$ (JAM 2025)')),
  span(6, F('Even Gaussian with $x^2$', '$\\int_{-\\infty}^{\\infty} x^2 e^{-\\alpha x^2}\\,dx = \\frac{1}{2\\alpha}\\sqrt{\\frac{\\pi}{\\alpha}}$', 'Differentiate $\\sqrt{\\pi/\\alpha}$ w.r.t. $\\alpha$')),
  span(6, F('1st-Order Separable ODE', '$\\frac{dy}{dx} = -ky \\implies y = y_0 e^{-kx}$', '1st-order chemical kinetics ($t_{1/2} = \\ln 2/k$)')),
  span(6, F('2nd-Order Linear Homogeneous', '$y\'\' + k^2 y = 0 \\implies y = A\\cos kx + B\\sin kx$', 'Particle in a 1D box Schrödinger eqn')),
)}

<h3 data-sec="Vectors & 3D Geometry">5. Vectors &amp; Cross-Product Projections</h3>

<svg viewBox="0 0 680 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vector cross product right-hand rule and projection">
  <defs>
    <marker id="jcbm-v1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
    <marker id="jcbm-v2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/></marker>
    <marker id="jcbm-v3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
  </defs>
  <rect x="10" y="8" width="320" height="148" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="115" y1="120" x2="265" y2="120" stroke="#2563eb" stroke-width="2.3" marker-end="url(#jcbm-v1)"/>
  <line x1="115" y1="120" x2="220" y2="75" stroke="#16a34a" stroke-width="2.3" marker-end="url(#jcbm-v2)"/>
  <line x1="115" y1="120" x2="115" y2="28" stroke="#dc2626" stroke-width="2.3" marker-end="url(#jcbm-v3)"/>
  <path d="M 155 120 A 40 40 0 0 0 148 106" fill="none" stroke="#475569" stroke-width="1.3"/>
  <text x="162" y="112" font-family="system-ui,sans-serif" font-size="10" fill="#334155">θ</text>
  <text x="273" y="124" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#1e3a8a">A</text>
  <text x="228" y="75" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#15803d">B</text>
  <text x="126" y="34" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#b91c1c">C = A × B</text>
  <text x="170" y="146" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#475569">C ⊥ A and C ⊥ B · |C| = |A||B| sin θ</text>

  <rect x="350" y="8" width="320" height="148" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="32" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Cross Product Determinant</text>
  <text x="510" y="60" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#1e293b">       |  î    ĵ    k̂  |</text>
  <text x="510" y="80" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#1e293b">A × B = | Aₓ   Aᵧ   A_z |</text>
  <text x="510" y="100" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#1e293b">       | Bₓ   Bᵧ   B_z |</text>
  <text x="510" y="128" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" fill="#b91c1c" font-weight="600">Projection on x-axis = Cₓ = AᵧB_z − A_zBᵧ</text>
  <text x="510" y="146" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#475569">Anti-commutative: A × B = −(B × A)</text>
</svg>

${bento(
  span(6, F('Dot Product &amp; Projection', '$\\vec{A}\\cdot\\vec{B} = |A||B|\\cos\\theta = A_xB_x + A_yB_y + A_zB_z$', 'Projection of $\\vec{C}$ on $\\hat{u}$ is $\\vec{C}\\cdot\\hat{u}$')),
  span(6, F('Unit Vector in xy-plane', '$\\hat{B} = \\cos\\theta\\,\\hat{i} + \\sin\\theta\\,\\hat{j} + 0\\,\\hat{k}$', 'Note: $\\sin 37^\\circ \\approx 0.6$, $\\cos 37^\\circ \\approx 0.8$')),
)}

<h3 data-sec="Matrices, Determinants & Eigenvalues">6. Matrices, Determinants &amp; Eigenvalues (Highest Yield!)</h3>
${C('Matrices & determinants alone contribute <b>9 out of 22 PYQs</b>. Master block-diagonal multiplication, triangular determinants, trace, and eigenvalue shortcuts.')}

${MATRIX(
  ['Matrix Type', 'Determinant det(A)', 'Trace Tr(A)', 'Special Property'],
  [
    ['Diagonal / Triangular', 'Product of diagonal entries $\\prod a_{ii}$', '$\\sum a_{ii}$', 'Eigenvalues = diagonal entries'],
    ['Block-diagonal $\\mathrm{diag}(A_1, A_2)$', '$\\det(A_1)\\det(A_2)$', '$\\mathrm{Tr}(A_1)+\\mathrm{Tr}(A_2)$', 'Product $AB = \\mathrm{diag}(A_1B_1, A_2B_2)$'],
    ['Singular matrix', '$\\det(A) = 0$', 'Sum of $\\lambda_i$', 'Non-invertible; at least one $\\lambda = 0$'],
    ['Orthogonal ($A^T A = I$)', '$\\pm 1$', 'Sum of $\\lambda_i$', '$A^{-1} = A^T$; preserves vector length'],
    ['Hermitian ($A^\\dagger = A$)', 'Real', 'Real', 'All eigenvalues real (quantum operators)'],
  ]
)}

${bento(
  span(6, F('Determinant Identities', '$\\det(AB) = \\det(A)\\det(B),\\quad \\det(kA) = k^n\\det(A)$', 'Swapping 2 rows flips sign; proportional rows $\\implies \\det = 0$')),
  span(6, F('Eigenvalue Equations', '$\\sum \\lambda_i = \\mathrm{Tr}(A), \\qquad \\prod \\lambda_i = \\det(A)$', 'Characteristic eq: $\\det(A - \\lambda I) = 0$')),
)}

<h3 data-sec="Probability, Statistics & Regression">7. Probability, Statistics &amp; Linear Regression</h3>

<svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linear regression best-fit line and normal distribution curve">
  <rect x="10" y="8" width="320" height="154" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="170" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Linear Regression: y = mx + c</text>
  <line x1="40" y1="138" x2="305" y2="138" stroke="#64748b" stroke-width="1.2"/>
  <line x1="40" y1="138" x2="40" y2="38" stroke="#64748b" stroke-width="1.2"/>
  <line x1="52" y1="126" x2="288" y2="48" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="88" y1="114" x2="88" y2="96" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2,2"/>
  <line x1="158" y1="91" x2="158" y2="108" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2,2"/>
  <line x1="232" y1="67" x2="232" y2="52" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2,2"/>
  <circle cx="88" cy="96" r="3.5" fill="#0f172a"/>
  <circle cx="122" cy="105" r="3.5" fill="#0f172a"/>
  <circle cx="158" cy="108" r="3.5" fill="#0f172a"/>
  <circle cx="195" cy="76" r="3.5" fill="#0f172a"/>
  <circle cx="232" cy="52" r="3.5" fill="#0f172a"/>
  <circle cx="268" cy="58" r="3.5" fill="#0f172a"/>
  <text x="170" y="153" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#475569">Red dashed = residuals (minimize Σeᵢ²)</text>

  <rect x="350" y="8" width="320" height="154" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="510" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0f172a">Normal Distribution (68–95–99.7%)</text>
  <line x1="370" y1="128" x2="650" y2="128" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 380 128 C 430 128, 458 44, 510 44 C 562 44, 590 128, 640 128 Z" fill="#e0e7ff" opacity="0.7"/>
  <path d="M 468 128 L 468 78 C 482 54, 496 44, 510 44 C 524 44, 538 54, 552 78 L 552 128 Z" fill="#93c5fd" opacity="0.75"/>
  <path d="M 380 128 C 430 128, 458 44, 510 44 C 562 44, 590 128, 640 128" fill="none" stroke="#1e40af" stroke-width="2"/>
  <line x1="510" y1="44" x2="510" y2="128" stroke="#1e3a8a" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="510" y="140" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#1e3a8a">μ</text>
  <text x="468" y="140" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8.5" fill="#334155">μ−σ</text>
  <text x="552" y="140" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8.5" fill="#334155">μ+σ</text>
  <text x="510" y="98" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#1e3a8a">68.3%</text>
  <text x="510" y="154" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9" fill="#475569">μ±2σ: 95.4% · μ±3σ: 99.7%</text>
</svg>

${bento(
  span(6, F('Mean &amp; Weighted Average', '$\\bar{x} = \\frac{1}{N}\\sum x_i, \\quad \\bar{M} = \\frac{\\sum f_i M_i}{\\sum f_i}$', 'Isotope mass uses fractional abundance $f_i$')),
  span(6, F('Sample Standard Deviation', '$s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{N - 1}}$', 'Divide by $N$ for population $\\sigma$')),
  span(6, F('Least-Squares Slope &amp; Intercept', '$m = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}$', 'Intercept: $c = \\bar{y} - m\\bar{x}$')),
  span(6, F('Significant Figures Rule', '$5.0820 \\times 10^2 \\implies 5\\text{ sig. figs}$', 'Trailing zero after decimal is significant')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Higher-Order Polynomial Derivative (JAM CY 2026 Q41)',
  'For $y = 3x^5 + 4x^4 - 3x^3 + x^2 - 2x + 1$, find the 5th derivative $\\frac{d^5 y}{dx^5}$ (note: paper printed $d^2y/dx^5$ typo, official answer is $360$).',
  'All terms with degree $&lt; 5$ differentiate to $0$. Only the $3x^5$ term survives:<br>$\\frac{d^5}{dx^5}(3x^5) = 3 \\times 5! = 3 \\times 120 = \\mathbf{360}$.'
)}

${ex('2. Implicit Differentiation at a Point (JAM CY 2025 Q51)',
  'If $y + xe^y = \\sin x + \\tan x$, find $\\frac{dy}{dx}$ at $x = 0$.',
  'First, at $x = 0$: $y + 0 = 0 + 0 \\implies y = 0$.<br>Differentiate w.r.t. $x$: $y\' + e^y + xe^y y\' = \\cos x + \\sec^2 x$.<br>Substitute $x = 0, y = 0$: $y\' + 1 + 0 = 1 + 1 \\implies y\' = \\mathbf{1}$.'
)}

${ex('3. Maxima of $r^2 e^{-r}$ and $x^4 e^{-2x/3}$ (JAM CY 2025 Q01 &amp; 2020 Q41)',
  'Find the maximum value of $f(r) = r^2 e^{-r}$ ($r &gt; 0$), and the position of the maximum of $g(x) = x^4 e^{-2x/3}$ ($x &gt; 0$).',
  'Use the master rule $x_{\\max} = n/a$:<br>• For $f(r) = r^2 e^{-r}$: $n=2, a=1 \\implies r_{\\max} = 2$. Maximum value: $f(2) = 2^2 e^{-2} = \\mathbf{4e^{-2}}$.<br>• For $g(x) = x^4 e^{-2x/3}$: $n=4, a=2/3 \\implies x_{\\max} = \\frac{4}{2/3} = \\mathbf{6.00}$.'
)}

${ex('4. Gamma &amp; Odd Gaussian Integrals (JAM CY 2025 Q41 &amp; 2021 Q26)',
  'Evaluate (a) $\\int_0^\\infty x e^{-x}\\,dx$ and (b) $\\int_{-\\infty}^{+\\infty} x e^{-\\alpha x^2}\\,dx$ ($\\alpha &gt; 0$).',
  '(a) Using $\\int_0^\\infty x^n e^{-ax}\\,dx = \\frac{n!}{a^{n+1}}$ with $n=1, a=1$: $\\frac{1!}{1^2} = \\mathbf{1}$.<br>(b) The integrand $x e^{-\\alpha x^2}$ is an <b>odd function</b> ($f(-x) = -f(x)$) over symmetric limits $(-\\infty, +\\infty)$, so the integral is $\\mathbf{0}$.'
)}

${ex('5. Block-Diagonal Matrix Trace (JAM CY 2025 Q52)',
  'Given block-diagonal $5\\times 5$ matrices $A = \\mathrm{diag}(A_1, 5, A_2)$ and $B = \\mathrm{diag}(B_1, 4, B_2)$ where $A_1=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $B_1=\\begin{pmatrix}10&11\\\\12&13\\end{pmatrix}$, $A_2=\\begin{pmatrix}6&7\\\\8&9\\end{pmatrix}$, $B_2=\\begin{pmatrix}15&16\\\\17&18\\end{pmatrix}$. Find the sum of diagonal elements (trace) of $C = AB$.',
  'Compute the diagonal entries of each block separately:<br>• Block 1: $(1\\cdot 10 + 2\\cdot 12) + (3\\cdot 11 + 4\\cdot 13) = 34 + 85 = 119$.<br>• Block 2: $5 \\times 4 = 20$.<br>• Block 3: $(6\\cdot 15 + 7\\cdot 17) + (8\\cdot 16 + 9\\cdot 18) = 209 + 290 = 499$.<br>Total trace: $119 + 20 + 499 = \\mathbf{638}$.'
)}

${ex('6. Cross-Product Projection (JAM CY 2025 Q42)',
  'If $\\vec{C} = \\vec{A} \\times \\vec{B}$ with $\\vec{A} = 3\\hat{i} - 2\\hat{j} + 5\\hat{k}$ and unit vector $\\vec{B}$ in the $xy$-plane at $37^\\circ$ to the $x$-axis, find the projection of $\\vec{C}$ on the $x$-axis.',
  '$\\vec{B} = \\cos 37^\\circ\\,\\hat{i} + \\sin 37^\\circ\\,\\hat{j} \\approx 0.8\\,\\hat{i} + 0.6\\,\\hat{j} + 0\\,\\hat{k}$.<br>Projection on $x$-axis is $C_x = A_y B_z - A_z B_y = (-2)(0) - (5)(0.6) = \\mathbf{-3.0}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${SOURCE('Before entering the JAM CY hall, verify every shortcut below:', [
  '<b>$x^n e^{-ax}$ maximum:</b> peaks at $x = n/a$; check whether the question asks for $x_{\\max}$ or $f(x_{\\max})$.',
  '<b>Gamma integral:</b> $\\int_0^\\infty x^n e^{-ax}\\,dx = n!/a^{n+1}$; odd integrands over $(-a, a)$ always equal $0$.',
  '<b>Matrices:</b> $\\det(\\text{triangular}) = \\prod a_{ii}$; $\\mathrm{Tr}(A) = \\sum \\lambda_i$; $\\det(A) = \\prod \\lambda_i$.',
  '<b>Block-diagonal shortcut:</b> multiply corresponding blocks independently to save huge time on $5\\times 5$ matrices.',
  '<b>Cross product:</b> $C_x = A_y B_z - A_z B_y$ (memorize $\\sin 37^\\circ \\approx 0.6$, $\\cos 37^\\circ \\approx 0.8$).',
  '<b>Significant figures:</b> trailing zeros <i>after</i> a decimal point count ($5.0820 \\times 10^2 \\to 5$ sig. figs).',
])}
{{CTA}}`
