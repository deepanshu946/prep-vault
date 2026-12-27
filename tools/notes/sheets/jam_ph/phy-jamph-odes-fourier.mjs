import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet for first- and second-order ODEs, Wronskian, Cauchy-Euler equations, Fourier series, Parseval’s theorem, and Laplace/Fourier transform essentials.',
  refs: ['Arfken, Weber & Harris — Mathematical Methods for Physicists', 'Mary L. Boas — Mathematical Methods in the Physical Sciences', 'IIT JAM PH Official PYQs (2016–2026)'],
  scope: 'First-order ODEs (separable, homogeneous, linear, exact, Bernoulli), Second-order linear ODEs (characteristic equation, Wronskian, Cauchy-Euler, particular integrals), Fourier series (Dirichlet conditions, even/odd symmetry, half-range, Parseval’s theorem), Laplace & Fourier transform basics.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '10 tagged questions (6 MCQ, 3 NAT, 1 MSQ)'],
  ['Subtopic Split', 'Fourier Series (5), 2nd-Order ODEs (3), 1st-Order ODEs (2)'],
  ['High-Yield Focus', 'Damped/SHO IVPs, even/odd Fourier coefficients, jump discontinuities'],
  ['Frequent Traps', 'a₀ vs a₀/2 convention, sign of bₙ, complex roots of characteristic eq.'],
])}

${MAP('Big-Picture Concept Map: ODEs, Fourier Series & Transforms', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map connecting ODEs, Fourier series, and integral transforms">
  <defs>
    <marker id="jod-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="14" y="20" width="142" height="50" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="85" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1st-Order ODEs</text>
  <text x="85" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Separable · Linear · Exact</text>

  <rect x="184" y="20" width="150" height="50" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="259" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2nd-Order Linear ODEs</text>
  <text x="259" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Roots · Wronskian · PI</text>

  <rect x="362" y="20" width="146" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="435" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Fourier Series</text>
  <text x="435" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Dirichlet · Even/Odd</text>

  <rect x="536" y="20" width="130" height="50" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="601" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Transforms</text>
  <text x="601" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Laplace · Fourier</text>

  <line x1="156" y1="45" x2="182" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#jod-arr)"/>
  <line x1="334" y1="45" x2="360" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#jod-arr)"/>
  <line x1="508" y1="45" x2="534" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#jod-arr)"/>

  <rect x="44" y="96" width="176" height="42" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="132" y="114" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Cauchy-Euler Reduction</text>
  <text x="132" y="128" text-anchor="middle" font-size="9" fill="#475569">x = exp(t) gives const. coeff.</text>

  <rect x="252" y="96" width="176" height="42" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="340" y="114" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Parseval’s Theorem</text>
  <text x="340" y="128" text-anchor="middle" font-size="9" fill="#475569">Signal energy = sum of |cₙ|²</text>

  <rect x="460" y="96" width="176" height="42" rx="7" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="548" y="114" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">IVPs via Laplace</text>
  <text x="548" y="128" text-anchor="middle" font-size="9" fill="#475569">ODE → Algebraic eq. in s</text>

  <path d="M 230 70 L 155 95" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#jod-arr)"/>
  <path d="M 420 70 L 355 95" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#jod-arr)"/>
  <path d="M 590 70 L 555 95" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#jod-arr)"/>
</svg>
`, 'Four tightly linked pillars: solve ODEs directly, decompose periodic forcing into Fourier series, and convert IVPs to algebra via Laplace/Fourier transforms.')}

<h3 data-sec="First-Order ODEs">1. First-Order Ordinary Differential Equations</h3>
${C('Every first-order ODE can be written as $\\frac{dy}{dx} = f(x,y)$ or in differential form $M(x,y)\\,dx + N(x,y)\\,dy = 0$. In IIT JAM PH, first-order ODEs test rapid classification into separable, linear, homogeneous, or exact forms, plus sketching qualitative solution curves from initial conditions.')}

${MATRIX('Classification & Solution Methods for First-Order ODEs', ['Type', 'Standard Form', 'Method / Integrating Factor', 'General Solution'], [
  ['Separable', '$\\frac{dy}{dx} = g(x)h(y)$', 'Separate variables & integrate', '$\\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C$'],
  ['Homogeneous', '$\\frac{dy}{dx} = F\\!\\left(\\frac{y}{x}\\right)$', 'Substitute $y = vx,\\; y\' = v + x\\frac{dv}{dx}$', '$\\int \\frac{dv}{F(v) - v} = \\ln|x| + C$'],
  ['Linear (1st order)', '$\\frac{dy}{dx} + P(x)y = Q(x)$', '$\\mu(x) = \\exp\\!\\left(\\int P(x)\\,dx\\right)$', '$y\\,\\mu(x) = \\int \\mu(x)Q(x)\\,dx + C$'],
  ['Exact', '$M\\,dx + N\\,dy = 0$, $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$', 'Find potential $u(x,y)$ with $u_x=M, u_y=N$', '$u(x,y) = C$'],
  ['Bernoulli', '$\\frac{dy}{dx} + P(x)y = Q(x)y^n$', 'Divide by $y^n$, let $v = y^{1-n}$', '$\\frac{dv}{dx} + (1-n)Pv = (1-n)Q$'],
])}

${bento(
  span(6, F('Integrating Factor (x-only)', '\\mu(x) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{N}\\,dx\\right)', 'When $(M_y - N_x)/N$ depends only on $x$')),
  span(6, F('Integrating Factor (y-only)', '\\mu(y) = \\exp\\!\\left(\\int \\frac{N_x - M_y}{M}\\,dy\\right)', 'When $(N_x - M_y)/M$ depends only on $y$'))
)}

${MAP('Qualitative Curve: Exponential Relaxation with Source (JAM PH 2018 Q24)', `
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plot of f(x) = (3/2)(1 - exp(-2x)) approaching asymptote f = 1.5">
  <rect x="0" y="0" width="680" height="175" fill="#ffffff"/>
  <line x1="70" y1="142" x2="620" y2="142" stroke="#334155" stroke-width="1.5"/>
  <line x1="70" y1="18" x2="70" y2="142" stroke="#334155" stroke-width="1.5"/>
  <line x1="70" y1="42" x2="620" y2="42" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="5 4"/>
  <text x="615" y="34" text-anchor="end" font-size="10.5" font-weight="600" fill="#dc2626">Steady state f(∞) = 3/2 = 1.5</text>

  <path d="M 70 142 Q 115 72, 185 52 T 370 43 T 610 42" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="70" y1="142" x2="132" y2="42" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="70" cy="142" r="3.5" fill="#0f172a"/>
  <text x="76" y="156" font-size="10" fill="#334155">0</text>
  <text x="180" y="156" text-anchor="middle" font-size="10" fill="#334155">x = 0.5 (τ = 1/2)</text>
  <text x="340" y="156" text-anchor="middle" font-size="10" fill="#334155">x = 1.0</text>
  <text x="500" y="156" text-anchor="middle" font-size="10" fill="#334155">x = 2.0</text>
  <text x="610" y="156" text-anchor="end" font-size="10" fill="#334155">x</text>

  <text x="58" y="145" text-anchor="end" font-size="10" fill="#334155">0</text>
  <text x="58" y="79" text-anchor="end" font-size="10" fill="#334155">0.95</text>
  <text x="58" y="45" text-anchor="end" font-size="10" fill="#334155">1.5</text>
  <text x="26" y="84" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a" transform="rotate(-90 26 84)">f(x)</text>

  <text x="195" y="102" font-size="10" font-weight="600" fill="#16a34a">Initial slope f′(0) = 3</text>
  <text x="310" y="74" font-size="10.5" font-weight="600" fill="#2563eb">f(x) = (3/2)(1 − e⁻²ˣ)</text>
</svg>
`, 'For df/dx + 2f = 3 with f(0) = 0: check three numbers quickly—f(0) = 0, initial slope f′(0) = 3, and steady state f(∞) = 3/2.')}

${key('For any first-order linear ODE $\\frac{dy}{dx} + ay = b$ with constant $a>0$, the solution approaches $b/a$ monotonically with characteristic scale $\\tau = 1/a$. At $x = \\tau$, it reaches $1 - e^{-1} \\approx 63.2\\%$ of the gap to steady state.')}
${trap('In $y\\frac{dy}{dx} + 3x = 0$, separating variables gives $y^2 + 3x^2 = C$. Because the coefficients of $x^2$ and $y^2$ are unequal and both positive, the curve is an <b>ellipse</b>, NOT a circle or parabola.')}

<h3 data-sec="Second-Order Linear ODEs">2. Second-Order Linear ODEs, Wronskian & Cauchy-Euler</h3>
${C('A general linear second-order ODE with constant coefficients is $a y\'\' + b y\' + c y = R(x)$. Its general solution is the sum of the complementary function (homogeneous solution) and a particular integral: $y(x) = y_c(x) + y_p(x)$.')}

${DEF('Characteristic (Auxiliary) Equation', 'Substitute $y = e^{rx}$ into $a y\'\' + b y\' + c y = 0$ to obtain $a r^2 + b r + c = 0$, with discriminant $\\Delta = b^2 - 4ac$.')}

${VS('Three Cases of the Characteristic Equation', [
  ['Case', 'Roots of $ar^2 + br + c = 0$', 'Complementary Function $y_c(x)$', 'Physical Regime (Oscillator)'],
  ['$\\Delta > 0$', 'Distinct real $r_1 \\neq r_2$', '$C_1 e^{r_1 x} + C_2 e^{r_2 x}$', 'Overdamped decay'],
  ['$\\Delta = 0$', 'Repeated real $r_1 = r_2 = r$', '$(C_1 + C_2 x) e^{r x}$', 'Critically damped'],
  ['$\\Delta < 0$', 'Complex $r = \\alpha \\pm i\\beta$', '$e^{\\alpha x}(C_1 \\cos\\beta x + C_2 \\sin\\beta x)$', 'Underdamped / SHO ($\\alpha = 0$)'],
])}

${MAP('Damped Harmonic Oscillator Regimes: x″ + 2γx′ + ω₀²x = 0', `
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of underdamped, critically damped, and overdamped solutions">
  <rect x="0" y="0" width="680" height="185" fill="#ffffff"/>
  <line x1="65" y1="110" x2="635" y2="110" stroke="#334155" stroke-width="1.3"/>
  <line x1="65" y1="20" x2="65" y2="165" stroke="#334155" stroke-width="1.5"/>

  <path d="M 65 30 Q 115 30, 145 110 T 225 148 T 310 92 T 400 119 T 490 107 T 615 110" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 65 30 Q 115 30, 175 78 T 340 108 T 615 110" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <path d="M 65 30 Q 140 32, 260 68 T 480 101 T 615 108" fill="none" stroke="#dc2626" stroke-width="2.0" stroke-dasharray="6 4"/>

  <rect x="420" y="20" width="210" height="58" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="432" y1="35" x2="458" y2="35" stroke="#2563eb" stroke-width="2.2"/>
  <text x="466" y="38" font-size="10" fill="#1e3a8a">Underdamped (γ &lt; ω₀)</text>
  <line x1="432" y1="51" x2="458" y2="51" stroke="#16a34a" stroke-width="2.2"/>
  <text x="466" y="54" font-size="10" fill="#14532d">Critically damped (γ = ω₀)</text>
  <line x1="432" y1="67" x2="458" y2="67" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="466" y="70" font-size="10" fill="#7f1d1d">Overdamped (γ &gt; ω₀)</text>

  <text x="54" y="34" text-anchor="end" font-size="10" fill="#334155">x₀</text>
  <text x="54" y="114" text-anchor="end" font-size="10" fill="#334155">0</text>
  <text x="630" y="126" text-anchor="end" font-size="10" fill="#334155">t</text>
  <text x="26" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a" transform="rotate(-90 26 92)">x(t)</text>
</svg>
`, 'Critically damped motion (γ = ω₀) returns to equilibrium fastest without oscillating.')}

${bento(
  span(6, F('Wronskian', 'W(y_1, y_2) = y_1 y_2\' - y_2 y_1\'', 'Non-zero $\\iff y_1, y_2$ linearly independent')),
  span(6, F('Abel’s Identity', 'W(x) = W(x_0)\\exp\\!\\left(-\\int_{x_0}^{x} p(t)\\,dt\\right)', 'For $y\'\' + p(x)y\' + q(x)y = 0$')),
  span(6, F('Cauchy-Euler Substitution', 'x = e^t,\\quad x\\frac{d}{dx} = D_t,\\quad x^2\\frac{d^2}{dx^2} = D_t(D_t - 1)', 'Turns $ax^2 y\'\' + bx y\' + cy = 0$ into constant-coeff.')),
  span(6, F('Variation of Parameters', 'y_p = -y_1 \\int \\frac{y_2 R}{W}\\,dx + y_2 \\int \\frac{y_1 R}{W}\\,dx', 'Works for any forcing $R(x)$ when $a=1$'))
)}

${T('Method of Undetermined Coefficients (Trial $y_p$ for $R(x)$)', ['Forcing Term $R(x)$', 'Trial Particular Integral $y_p(x)$', 'Modification if Resonance Occurs'], [
  ['$k e^{\\alpha x}$', '$A e^{\\alpha x}$', 'Multiply by $x^s$ ($s$ = multiplicity of $\\alpha$ as a root)'],
  ['$P_n(x)$ (poly. of degree $n$)', '$A_n x^n + \\cdots + A_0$', 'Multiply by $x$ if $r = 0$ is a root'],
  ['$k\\cos\\beta x$ or $k\\sin\\beta x$', '$A\\cos\\beta x + B\\sin\\beta x$', 'Multiply by $x$ if $\\pm i\\beta$ are roots'],
  ['$e^{\\alpha x}\\cos\\beta x$', '$e^{\\alpha x}(A\\cos\\beta x + B\\sin\\beta x)$', 'Multiply by $x$ if $\\alpha \\pm i\\beta$ are roots'],
])}

${trap('Always differentiate the general solution <b>before</b> plugging in $y\'(0)$! For $y\'\' + 4y\' + 5y = 0$, $r = -2 \\pm i$, so $y(x) = e^{-2x}(C_1\\cos x + C_2\\sin x)$. Missing the product rule on $e^{-2x}$ ruins $C_2$.')}

<h3 data-sec="Fourier Series & Dirichlet Conditions">3. Fourier Series & Dirichlet Conditions</h3>
${C('Fourier series accounts for <b>50% of all PYQs</b> in this chapter. A periodic function $f(x)$ with period $T = 2L$ on $[-L, L]$ (or $[0, 2L]$) is decomposed into orthogonal sines and cosines.')}

${bento(
  span(12, F('Fourier Series on [-L, L]', 'f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left[ a_n \\cos\\!\\left(\\frac{n\\pi x}{L}\\right) + b_n \\sin\\!\\left(\\frac{n\\pi x}{L}\\right) \\right]', 'Period $T = 2L$')),
  span(4, F('DC Coefficient a₀', 'a_0 = \\frac{1}{L}\\int_{-L}^{L} f(x)\\,dx', 'Average value is $a_0/2$')),
  span(4, F('Cosine Coefficient aₙ', 'a_n = \\frac{1}{L}\\int_{-L}^{L} f(x)\\cos\\!\\left(\\frac{n\\pi x}{L}\\right)dx', 'Even part of $f(x)$')),
  span(4, F('Sine Coefficient bₙ', 'b_n = \\frac{1}{L}\\int_{-L}^{L} f(x)\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)dx', 'Odd part of $f(x)$'))
)}

${PTS('Dirichlet Conditions (Sufficient for Pointwise Convergence)', [
  '<b>Single-valued & bounded:</b> $f(x)$ is single-valued and absolutely integrable over one period: $\\int_{-L}^{L} |f(x)|\\,dx < \\infty$.',
  '<b>Finite discontinuities:</b> $f(x)$ has at most a finite number of finite jump discontinuities in one period.',
  '<b>Finite extrema:</b> $f(x)$ has at most a finite number of local maxima and minima in one period.',
  '<b>Convergence rule:</b> At points of continuity, the series converges to $f(x)$. At a jump discontinuity $x_0$, it converges to the <b>midpoint</b> $\\frac{1}{2}[f(x_0^+) + f(x_0^-)]$.',
])}

${MAP('Sawtooth Wave & Midpoint Convergence at Jump Discontinuities', `
<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Periodic sawtooth wave with jump discontinuities converging to midpoint 0">
  <rect x="0" y="0" width="680" height="165" fill="#ffffff"/>
  <line x1="55" y1="86" x2="635" y2="86" stroke="#334155" stroke-width="1.3"/>
  <line x1="340" y1="18" x2="340" y2="152" stroke="#334155" stroke-width="1.3"/>

  <line x1="100" y1="86" x2="220" y2="32" stroke="#2563eb" stroke-width="2.3"/>
  <line x1="220" y1="140" x2="460" y2="32" stroke="#2563eb" stroke-width="2.3"/>
  <line x1="460" y1="140" x2="580" y2="86" stroke="#2563eb" stroke-width="2.3"/>

  <line x1="220" y1="32" x2="220" y2="140" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="460" y1="32" x2="460" y2="140" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>

  <circle cx="220" cy="86" r="4" fill="#dc2626"/>
  <circle cx="460" cy="86" r="4" fill="#dc2626"/>
  <circle cx="220" cy="32" r="3" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="220" cy="140" r="3" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="460" cy="32" r="3" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <circle cx="460" cy="140" r="3" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>

  <text x="220" y="156" text-anchor="middle" font-size="10" fill="#334155">−π</text>
  <text x="348" y="100" font-size="10" fill="#334155">0</text>
  <text x="460" y="156" text-anchor="middle" font-size="10" fill="#334155">+π</text>
  <text x="330" y="34" text-anchor="end" font-size="10" fill="#334155">+π</text>
  <text x="330" y="142" text-anchor="end" font-size="10" fill="#334155">−π</text>
  <text x="472" y="80" font-size="9.5" font-weight="600" fill="#dc2626">Series → 0 (midpoint)</text>
</svg>
`, 'For f(x) = x on (−π, π), the Fourier series is 2 Σ (−1)ⁿ⁺¹ sin(nx)/n. At x = ±π, every sine term vanishes, matching the midpoint (π + (−π))/2 = 0.')}

${bento(
  span(6, F('Complex Fourier Series', 'f(x) = \\sum_{n=-\\infty}^{\\infty} c_n e^{in\\pi x/L}', 'With $c_n = \\frac{1}{2L}\\int_{-L}^{L} f(x)e^{-in\\pi x/L}dx$')),
  span(6, F('Relation to Real Coefficients', 'c_0 = \\frac{a_0}{2},\\quad c_n = \\frac{a_n - ib_n}{2},\\quad c_{-n} = c_n^*', 'For real-valued $f(x)$'))
)}

<h3 data-sec="Symmetry, Half-Range & Parseval">4. Symmetry, Half-Range Expansions & Parseval’s Theorem</h3>
${VS('Even vs Odd Functions on a Symmetric Interval [-L, L]', [
  ['Property', 'Even Function: $f(-x) = f(x)$', 'Odd Function: $f(-x) = -f(x)$'],
  ['Vanishing coeffs.', '$b_n = 0$ for all $n \\ge 1$', '$a_0 = 0$ and $a_n = 0$ for all $n \\ge 1$'],
  ['Remaining coeffs.', '$a_n = \\frac{2}{L}\\int_0^L f(x)\\cos\\frac{n\\pi x}{L}\\,dx$', '$b_n = \\frac{2}{L}\\int_0^L f(x)\\sin\\frac{n\\pi x}{L}\\,dx$'],
  ['Classic JAM examples', '$x^2$, $|x|$, $4t^2 + 3$, $\\cos(kx)$', '$x$, $6t^3 + 7t$, $\\sin(kx)$, $\\text{sgn}(x)$'],
  ['Fourier series form', 'Pure cosine series (+ DC term $a_0/2$)', 'Pure sine series'],
])}

${MAP('Visual Symmetry Test: Even f(x) = |x| vs Odd f(x) = x on [−π, π]', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Even function |x| symmetric about y-axis and odd function x symmetric about origin">
  <rect x="0" y="0" width="680" height="155" fill="#ffffff"/>
  <line x1="40" y1="122" x2="310" y2="122" stroke="#334155" stroke-width="1.3"/>
  <line x1="175" y1="22" x2="175" y2="132" stroke="#334155" stroke-width="1.3"/>
  <polyline points="85,42 175,122 265,42" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="175" y="145" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">Even: f(x) = |x|  ⇒  bₙ = 0</text>
  <text x="85" y="135" text-anchor="middle" font-size="9.5" fill="#475569">−π</text>
  <text x="265" y="135" text-anchor="middle" font-size="9.5" fill="#475569">+π</text>

  <line x1="370" y1="80" x2="640" y2="80" stroke="#334155" stroke-width="1.3"/>
  <line x1="505" y1="22" x2="505" y2="132" stroke="#334155" stroke-width="1.3"/>
  <line x1="415" y1="124" x2="595" y2="36" stroke="#16a34a" stroke-width="2.5"/>
  <text x="505" y="145" text-anchor="middle" font-size="10.5" font-weight="600" fill="#14532d">Odd: f(x) = x  ⇒  a₀ = aₙ = 0</text>
  <text x="415" y="93" text-anchor="middle" font-size="9.5" fill="#475569">−π</text>
  <text x="595" y="93" text-anchor="middle" font-size="9.5" fill="#475569">+π</text>
</svg>
`, 'Always check parity first on symmetric intervals—it eliminates half the integrals in two seconds.')}

${bento(
  span(12, F('Parseval’s Theorem (Mean-Square Identity)', '\\frac{1}{L}\\int_{-L}^{L} |f(x)|^2\\,dx = \\frac{a_0^2}{2} + \\sum_{n=1}^{\\infty} (a_n^2 + b_n^2)', 'Complex form: $\\frac{1}{2L}\\int_{-L}^{L} |f(x)|^2\\,dx = \\sum_{n=-\\infty}^{\\infty} |c_n|^2$')),
  span(6, F('Standard Result: f(x) = x² on (−π, π)', 'x^2 = \\frac{\\pi^2}{3} + 4\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^2}\\cos(nx)', 'Set $x=\\pi \\Rightarrow \\sum \\frac{1}{n^2} = \\frac{\\pi^2}{6}$')),
  span(6, F('Parseval on x²', '\\sum_{n=1}^{\\infty} \\frac{1}{n^4} = \\frac{\\pi^4}{90}', 'From $\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^4 dx = \\frac{2\\pi^4}{5}$'))
)}

${trap('Watch the problem’s definition of the constant term! If a question writes $f(x) = a_0 + \\sum a_n\\cos(nx)$, then $a_0 = \\frac{1}{2L}\\int_{-L}^L f(x)dx$. If it writes $\\frac{a_0}{2} + \\sum a_n\\cos(nx)$, then $a_0 = \\frac{1}{L}\\int_{-L}^L f(x)dx$. Always read the formula printed in the stem.')}

<h3 data-sec="Laplace & Fourier Transforms Basics">5. Laplace & Fourier Transforms Basics</h3>
${C('Integral transforms convert linear differential equations into algebraic equations. Laplace transforms excel at initial-value problems on $t \\ge 0$; Fourier transforms handle boundary-value problems and wave/spectral analysis on $(-\\infty, \\infty)$.')}

${bento(
  span(6, F('Laplace Transform', '\\mathcal{L}\\{f(t)\\} = F(s) = \\int_0^{\\infty} f(t)e^{-st}\\,dt', 'Causal functions ($t \\ge 0$)')),
  span(6, F('Fourier Transform Pair', '\\tilde{f}(k) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{\\infty} f(x)e^{-ikx}\\,dx', 'Inverse uses $e^{+ikx}$'))
)}

${T('High-Yield Laplace Transform Table & Properties', ['Time Domain $f(t)$', 'Laplace Transform $F(s)$', 'Key Operational Property'], [
  ['$1$ / $t^n$', '$\\frac{1}{s}$ / $\\frac{n!}{s^{n+1}}$', 'First shift: $\\mathcal{L}\\{e^{at}f(t)\\} = F(s - a)$'],
  ['$e^{at}$', '$\\frac{1}{s - a}$ ($s > a$)', '1st deriv.: $\\mathcal{L}\\{f\'(t)\\} = sF(s) - f(0)$'],
  ['$\\sin(\\omega t)$ / $\\cos(\\omega t)$', '$\\frac{\\omega}{s^2+\\omega^2}$ / $\\frac{s}{s^2+\\omega^2}$', '2nd deriv.: $s^2F(s) - sf(0) - f\'(0)$'],
  ['$\\delta(t - a)$', '$e^{-as}$', 'Convolution: $\\mathcal{L}\\{f * g\\} = F(s)G(s)$'],
])}

${MAP('Fourier Transform Duality: Localized Pulse ↔ Broad Spectrum', `
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Narrow Gaussian in position space transforms to wide Gaussian in wavevector space">
  <rect x="0" y="0" width="680" height="148" fill="#ffffff"/>
  <line x1="45" y1="112" x2="295" y2="112" stroke="#334155" stroke-width="1.3"/>
  <line x1="170" y1="22" x2="170" y2="120" stroke="#334155" stroke-width="1.2"/>
  <path d="M 105 112 Q 145 112, 158 55 Q 170 24, 182 55 Q 195 112, 235 112" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
  <text x="170" y="135" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">Narrow f(x): small σₓ</text>

  <text x="340" y="75" text-anchor="middle" font-size="18" font-weight="700" fill="#475569">⇌</text>
  <text x="340" y="92" text-anchor="middle" font-size="9.5" fill="#64748b">FT</text>

  <line x1="385" y1="112" x2="635" y2="112" stroke="#334155" stroke-width="1.3"/>
  <line x1="510" y1="22" x2="510" y2="120" stroke="#334155" stroke-width="1.2"/>
  <path d="M 395 112 Q 445 104, 480 68 Q 510 42, 540 68 Q 575 104, 625 112" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
  <text x="510" y="135" text-anchor="middle" font-size="10.5" font-weight="600" fill="#14532d">Broad f̃(k): large σₖ = 1/(2σₓ)</text>
</svg>
`, 'A Gaussian transforms into a Gaussian, illustrating the uncertainty principle σₓ · σₖ ≥ 1/2.')}

${key('Useful Fourier transform identities: $\\mathcal{F}\\{\\delta(x)\\} = \\frac{1}{\\sqrt{2\\pi}}$ (constant), $\\mathcal{F}\\{f\'(x)\\} = ik\\tilde{f}(k)$, and Plancherel’s theorem $\\int_{-\\infty}^{\\infty} |f(x)|^2 dx = \\int_{-\\infty}^{\\infty} |\\tilde{f}(k)|^2 dk$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. [JAM PH 2026 Q08 | Second-Order ODE]',
  'Consider $\\frac{d^2 y}{dt^2} + \\omega^2 y = 0$ ($\\omega > 0$) with $y(0) = \\frac{1}{2}$ and $\\frac{dy}{dt}\\big|_{t=0} = 1$. Find $y\\!\\left(\\frac{\\pi}{2\\omega}\\right)$.',
  'General solution: $y(t) = A\\cos(\\omega t) + B\\sin(\\omega t)$.<br/>At $t=0$: $y(0) = A = \\frac{1}{2}$.<br/>Differentiating: $y\'(t) = -A\\omega\\sin(\\omega t) + B\\omega\\cos(\\omega t) \\Rightarrow y\'(0) = B\\omega = 1 \\Rightarrow B = \\frac{1}{\\omega}$.<br/>At $t = \\frac{\\pi}{2\\omega}$: $\\cos(\\pi/2) = 0$ and $\\sin(\\pi/2) = 1$, so $y\\!\\left(\\frac{\\pi}{2\\omega}\\right) = \\mathbf{\\frac{1}{\\omega}}$.'
)}

${ex('2. [JAM PH 2022 Q51 | Damped Second-Order ODE — NAT]',
  'For $y\'\' + 4y\' + 5y = 0$ with $y(0) = 0$ and $y\'(0) = 1$, find $y(\\pi/2)$ (round to 3 decimal places).',
  'Characteristic eq.: $r^2 + 4r + 5 = 0 \\Rightarrow r = \\frac{-4 \\pm \\sqrt{16-20}}{2} = -2 \\pm i$.<br/>General solution: $y(x) = e^{-2x}(C_1\\cos x + C_2\\sin x)$.<br/>$y(0) = 0 \\Rightarrow C_1 = 0$. Then $y\'(x) = C_2 e^{-2x}(\\cos x - 2\\sin x) \\Rightarrow y\'(0) = C_2 = 1$.<br/>Hence $y(x) = e^{-2x}\\sin x$. At $x = \\pi/2$: $y(\\pi/2) = e^{-\\pi}\\sin(\\pi/2) = e^{-\\pi} \\approx \\mathbf{0.043}$.'
)}

${ex('3. [JAM PH 2020 Q51 | Overdamped ODE — NAT]',
  'If $y\'\' + 5y\' + 6y = 0$ with $y(0) = 2$ and $y\'(0) = 0$, find $y(1)$ (round to 2 decimal places).',
  'Characteristic eq.: $r^2 + 5r + 6 = (r+2)(r+3) = 0 \\Rightarrow r = -2, -3$.<br/>$y(x) = C_1 e^{-2x} + C_2 e^{-3x}$. Using $y(0)=2$ and $y\'(0) = -2C_1 - 3C_2 = 0$: $C_1 = 6,\\; C_2 = -4$.<br/>Thus $y(1) = 6e^{-2} - 4e^{-3} \\approx 6(0.1353) - 4(0.0498) = 0.812 - 0.199 = \\mathbf{0.61}$.'
)}

${ex('4. [JAM PH 2021 Q13 | First-Order Separable ODE]',
  'The solution $y(x)$ of $y\\frac{dy}{dx} + 3x = 0$, with $y(1) = 0$, is described by what curve?',
  'Separate variables: $y\\,dy = -3x\\,dx \\Rightarrow \\frac{y^2}{2} = -\\frac{3x^2}{2} + C$.<br/>Apply $y(1) = 0$: $0 = -\\frac{3}{2} + C \\Rightarrow C = \\frac{3}{2}$.<br/>Simplify: $3x^2 + y^2 = 3 \\Rightarrow \\frac{x^2}{1} + \\frac{y^2}{3} = 1$, which is an <b>ellipse</b> centered at the origin.'
)}

${ex('5. [JAM PH 2016 Q41 | Fourier Coefficient — NAT]',
  'If $f(x) = x$ in $(0, \\pi)$ is expanded in a Fourier series on $(0, L)$ with $L = \\pi$, find $b_2$.',
  'With period $L = \\pi$: $b_n = \\frac{2}{\\pi}\\int_0^{\\pi} x\\sin(2nx)\\,dx$.<br/>For $n = 2$: $b_2 = \\frac{2}{\\pi}\\int_0^{\\pi} x\\sin(4x)\\,dx = \\frac{2}{\\pi}\\left[-\\frac{x\\cos 4x}{4} + \\frac{\\sin 4x}{16}\\right]_0^{\\pi} = \\frac{2}{\\pi}\\left(-\\frac{\\pi}{4}\\right) = \\mathbf{-0.5}$.'
)}

${ex('6. [JAM PH 2023 Q32 | Fourier Series of x² — MSQ]',
  'A periodic function $f(x) = x^2$ for $-\\pi < x < \\pi$ is expanded in a Fourier series. Identify the key properties of its coefficients.',
  'Because $f(-x) = (-x)^2 = f(x)$, $f$ is <b>even</b>, so $b_n = 0$ for all $n \\ge 1$.<br/>$a_0 = \\frac{2}{\\pi}\\int_0^{\\pi} x^2\\,dx = \\frac{2\\pi^2}{3}$, so the constant term $\\frac{a_0}{2} = \\frac{\\pi^2}{3}$.<br/>Integrating by parts twice: $a_n = \\frac{2}{\\pi}\\int_0^{\\pi} x^2\\cos(nx)\\,dx = \\frac{4(-1)^n}{n^2}$.<br/>Thus $x^2 = \\frac{\\pi^2}{3} + 4\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^2}\\cos(nx)$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the Exam', [
  '<b>1st-order ODEs:</b> Check separable first, then linear (IF $= e^{\\int P\\,dx}$), then exact ($M_y = N_x$).',
  '<b>2nd-order ODEs:</b> Memorize the 3 characteristic root regimes; always apply the product rule before substituting $y\'(0)$.',
  '<b>Cauchy-Euler:</b> Immediately substitute $x = e^t$ so $x y\' = y_t$ and $x^2 y\'\' = y_{tt} - y_t$.',
  '<b>Fourier parity:</b> Even $\\Rightarrow b_n = 0$; Odd $\\Rightarrow a_0 = a_n = 0$. Check the exact $a_0$ vs $a_0/2$ definition in the question.',
  '<b>Jump discontinuities:</b> Series converges to the midpoint $\\frac{1}{2}[f(x_0^+) + f(x_0^-)]$.',
  '<b>Laplace IVPs:</b> Remember $\\mathcal{L}\\{y\'\'\\} = s^2 Y(s) - s y(0) - y\'(0)$ and check signs carefully.',
])}
{{CTA}}`
