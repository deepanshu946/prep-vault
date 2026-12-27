import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet on experimental error analysis: significant figures, random vs systematic errors, error propagation (worst-case & quadrature), least-squares linear regression, Gaussian/Poisson statistics, and standard error of the mean.',
  refs: ['John R. Taylor — An Introduction to Error Analysis', 'Bevington & Robinson — Data Reduction and Error Analysis', 'IIT JAM PH Official PYQs (2016–2026)'],
  scope: 'Significant figures, rounding rules, accuracy vs precision, random vs systematic errors, absolute/relative/percentage error, propagation of uncertainties, partial-derivative formula, sample statistics, standard error of the mean, weighted mean, least-squares linear regression, Gaussian and Poisson distributions.',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([['PYQs', '1 tagged (2016–2026) · high NAT overlap'], ['Weightage', '1–2 marks · 1 NAT in JAM 2026'], ['Focus', 'Propagation, Pendulum/LC, Regression'], ['Traps', 'Worst-case vs quadrature, T² factor']])}
${MAP('Error Analysis Big-Picture Map', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ea-arr1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <polygon points="0,0 7,3.5 0,7" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="45" width="110" height="60" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="63" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Measurement</text>
  <text x="63" y="88" text-anchor="middle" font-size="9.5" fill="#0369a1">Least count &amp; SF</text>

  <line x1="118" y1="62" x2="152" y2="38" stroke="#475569" stroke-width="1.4" marker-end="url(#ea-arr1)"/>
  <line x1="118" y1="88" x2="152" y2="112" stroke="#475569" stroke-width="1.4" marker-end="url(#ea-arr1)"/>

  <rect x="155" y="10" width="128" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="219" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Systematic Error</text>
  <text x="219" y="49" text-anchor="middle" font-size="9" fill="#991b1b">Bias, zero shift, drift</text>

  <rect x="155" y="88" width="128" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="219" y="111" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Random Error</text>
  <text x="219" y="127" text-anchor="middle" font-size="9" fill="#166534">Scatter, noise, Gaussian</text>

  <line x1="283" y1="36" x2="318" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#ea-arr1)"/>
  <line x1="283" y1="114" x2="318" y2="88" stroke="#475569" stroke-width="1.4" marker-end="url(#ea-arr1)"/>

  <rect x="322" y="45" width="118" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="381" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Propagation</text>
  <text x="381" y="87" text-anchor="middle" font-size="9" fill="#92400e">Max |Δf| &amp; Quadrature</text>

  <line x1="440" y1="62" x2="474" y2="38" stroke="#475569" stroke-width="1.4" marker-end="url(#ea-arr1)"/>
  <line x1="440" y1="88" x2="474" y2="112" stroke="#475569" stroke-width="1.4" marker-end="url(#ea-arr1)"/>

  <rect x="478" y="10" width="190" height="52" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="573" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">Statistical Inference</text>
  <text x="573" y="49" text-anchor="middle" font-size="9" fill="#5b21b6">Mean, SD, SEM, Gaussian/Poisson</text>

  <rect x="478" y="88" width="190" height="52" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="573" y="111" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Curve Fitting</text>
  <text x="573" y="127" text-anchor="middle" font-size="9" fill="#334155">Least squares, slope, r, χ²</text>
</svg>`, 'Workflow of experimental uncertainty analysis from raw reading to statistical fit.')}

<h3 data-sec="Significant figures & rounding">1. Significant figures &amp; rounding rules</h3>
${C('Significant figures (SF) communicate the precision of a measured value without overstating certainty. The last reported digit is the first uncertain digit.')}
${T(['Rule', 'Example', 'Significant Figures', 'Key Caveat'], [
  ['Non-zero digits are always significant', '3.456', '4', 'Unambiguous'],
  ['Captive zeros between non-zeros', '400.05', '5', 'Always count'],
  ['Leading zeros (placeholders)', '0.00420', '3', 'Do not count leading zeros'],
  ['Trailing zeros after decimal point', '2.500', '4', 'Count — show precision'],
  ['Trailing zeros in integer without decimal', '1200', 'Ambiguous (2–4)', 'Write as 1.20 × 10³ (3 SF)'],
  ['Exact numbers &amp; defined constants', 'π, 2 in 2πr', '∞', 'Never limit result SF'],
])}
${bento(
  span(6, F('Addition / Subtraction', '\\text{Keep least decimal places}', 'e.g. 12.11 + 1.2 = 13.31 → 13.3')),
  span(6, F('Multiplication / Division', '\\text{Keep least SF}', 'e.g. 2.5 × 3.42 = 8.55 → 8.6')),
)}
${key('In scientific reporting, quote the uncertainty $\\Delta x$ to <b>1 significant figure</b> (or 2 SF if its leading digit is 1 or 2), then round the measured value $x$ to the <b>same decimal place</b> as $\\Delta x$. Example: $g = 9.81 \\pm 0.04\\,\\text{m/s}^2$.')}
${trap('Do not round intermediate steps! Retain at least 2 extra digits during calculation and round only the final reported result. Also avoid ambiguous trailing zeros in JAM NAT unless explicitly asked to round to an integer.')}

<h3 data-sec="Random vs systematic errors">2. Random vs systematic errors</h3>
${C('Every physical measurement deviates from the true value due to two fundamentally distinct classes of error: <b>systematic errors</b> (affecting accuracy/bias) and <b>random errors</b> (affecting precision/scatter).')}
${VS(
  ['Systematic Errors', 'Reproducible bias shifting all readings in the <b>same direction</b> (high or low).', 'Zero error of vernier/screw gauge, miscalibrated voltmeter, parallax, constant friction, thermal drift.', '<b>Cannot</b> be reduced by averaging $N$ readings.', 'Fix by calibration, zero-correction, reversing polarity, or better design.'],
  ['Random Errors', 'Unpredictable fluctuations scattering readings <b>symmetrically</b> about the mean.', 'Electronic thermal noise, reaction-time jitter on a stopwatch, vibration, reading interpolation.', '<b>Can</b> be reduced by repeating: $\\sigma_{\\bar{x}} = \\sigma / \\sqrt{N}$.', 'Characterized by sample SD $\\sigma$ and reduced via larger $N$.']
)}
${MAP('Accuracy vs Precision (Target Analogy)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Target 1 -->
  <g transform="translate(85,68)">
    <circle r="48" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
    <circle r="32" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <circle r="16" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
    <circle r="4" fill="#ef4444"/>
    <circle cx="-5" cy="-4" r="3" fill="#0f172a"/>
    <circle cx="4" cy="3" r="3" fill="#0f172a"/>
    <circle cx="-2" cy="5" r="3" fill="#0f172a"/>
    <circle cx="5" cy="-5" r="3" fill="#0f172a"/>
    <circle cx="1" cy="0" r="3" fill="#0f172a"/>
  </g>
  <text x="85" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">High Accuracy</text>
  <text x="85" y="146" text-anchor="middle" font-size="9.5" fill="#166534">High Precision</text>

  <!-- Target 2 -->
  <g transform="translate(255,68)">
    <circle r="48" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
    <circle r="32" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <circle r="16" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
    <circle r="4" fill="#ef4444"/>
    <circle cx="22" cy="-20" r="3" fill="#0f172a"/>
    <circle cx="26" cy="-16" r="3" fill="#0f172a"/>
    <circle cx="20" cy="-15" r="3" fill="#0f172a"/>
    <circle cx="24" cy="-24" r="3" fill="#0f172a"/>
    <circle cx="28" cy="-22" r="3" fill="#0f172a"/>
  </g>
  <text x="255" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Low Accuracy</text>
  <text x="255" y="146" text-anchor="middle" font-size="9.5" fill="#92400e">High Precision (Sys. err)</text>

  <!-- Target 3 -->
  <g transform="translate(425,68)">
    <circle r="48" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
    <circle r="32" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <circle r="16" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
    <circle r="4" fill="#ef4444"/>
    <circle cx="-18" cy="-10" r="3" fill="#0f172a"/>
    <circle cx="16" cy="-12" r="3" fill="#0f172a"/>
    <circle cx="12" cy="18" r="3" fill="#0f172a"/>
    <circle cx="-14" cy="16" r="3" fill="#0f172a"/>
    <circle cx="2" cy="-20" r="3" fill="#0f172a"/>
  </g>
  <text x="425" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">High Accuracy (avg)</text>
  <text x="425" y="146" text-anchor="middle" font-size="9.5" fill="#0284c7">Low Precision (Rand. err)</text>

  <!-- Target 4 -->
  <g transform="translate(595,68)">
    <circle r="48" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
    <circle r="32" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <circle r="16" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
    <circle r="4" fill="#ef4444"/>
    <circle cx="-30" cy="18" r="3" fill="#0f172a"/>
    <circle cx="-12" cy="30" r="3" fill="#0f172a"/>
    <circle cx="-26" cy="-8" r="3" fill="#0f172a"/>
    <circle cx="-6" cy="24" r="3" fill="#0f172a"/>
    <circle cx="-34" cy="4" r="3" fill="#0f172a"/>
  </g>
  <text x="595" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Low Accuracy</text>
  <text x="595" y="146" text-anchor="middle" font-size="9.5" fill="#b91c1c">Low Precision (Both)</text>
</svg>`, 'Distinguishing systematic bias (offset from center) from random scatter (spread of cluster).')}
${bento(
  span(4, F('Absolute Error', '\\Delta x = |x_{\\text{meas}} - x_{\\text{true}}|', 'Same units as x')),
  span(4, F('Relative (Fractional) Error', '\\delta x = \\frac{\\Delta x}{|x|}', 'Dimensionless')),
  span(4, F('Percentage Error', '\\%x = \\frac{\\Delta x}{|x|} \\times 100\\%', 'Scale-free')),
)}

<h3 data-sec="Error propagation">3. Error propagation (worst-case &amp; quadrature)</h3>
${C('When a derived quantity $f(x_1, x_2, \\dots, x_n)$ depends on independently measured variables $x_i \\pm \\Delta x_i$, there are two standard rules: <b>maximum (worst-case) error</b> (linear sum, heavily used in IIT JAM/NCERT lab questions) and <b>quadrature (standard) error</b> (root-sum-square, for independent random errors).')}
${MATRIX(
  ['Operation', 'Worst-Case (Max Error)', 'Quadrature (Independent Random)'],
  [
    ['$f = x \\pm y$', '$\\Delta f = \\Delta x + \\Delta y$', '$\\sigma_f = \\sqrt{\\sigma_x^2 + \\sigma_y^2}$'],
    ['$f = a\\,x$ ($a$ exact)', '$\\Delta f = |a|\\,\\Delta x$', '$\\sigma_f = |a|\\,\\sigma_x$'],
    ['$f = x\\,y$ or $x / y$', '$\\dfrac{\\Delta f}{|f|} = \\dfrac{\\Delta x}{|x|} + \\dfrac{\\Delta y}{|y|}$', '$\\dfrac{\\sigma_f}{|f|} = \\sqrt{\\left(\\dfrac{\\sigma_x}{x}\\right)^2 + \\left(\\dfrac{\\sigma_y}{y}\\right)^2}$'],
    ['$f = x^n$', '$\\dfrac{\\Delta f}{|f|} = |n|\\,\\dfrac{\\Delta x}{|x|}$', '$\\dfrac{\\sigma_f}{|f|} = |n|\\,\\dfrac{\\sigma_x}{|x|}$'],
    ['$f = x^a y^b / z^c$', '$\\dfrac{\\Delta f}{|f|} = |a|\\dfrac{\\Delta x}{|x|} + |b|\\dfrac{\\Delta y}{|y|} + |c|\\dfrac{\\Delta z}{|z|}$', '$\\dfrac{\\sigma_f}{|f|} = \\sqrt{\\left(a\\dfrac{\\sigma_x}{x}\\right)^2 + \\left(b\\dfrac{\\sigma_y}{y}\\right)^2 + \\left(c\\dfrac{\\sigma_z}{z}\\right)^2}$'],
    ['General $f(x_1,\\dots,x_n)$', '$\\Delta f = \\sum_i \\left|\\dfrac{\\partial f}{\\partial x_i}\\right|\\Delta x_i$', '$\\sigma_f = \\sqrt{\\sum_i \\left(\\dfrac{\\partial f}{\\partial x_i}\\sigma_{x_i}\\right)^2}$'],
  ]
)}
${bento(
  span(12, F('General Partial-Derivative Formula with Covariance (Correlated Errors)', '\\sigma_f^2 = \\sum_{i=1}^n \\left(\\frac{\\partial f}{\\partial x_i}\\right)^2 \\sigma_{x_i}^2 + 2\\sum_{i<j}\\left(\\frac{\\partial f}{\\partial x_i}\\right)\\left(\\frac{\\partial f}{\\partial x_j}\\right)\\operatorname{Cov}(x_i, x_j)', 'Reduces to quadrature when Cov = 0')),
)}
${MAP('Worst-Case (L₁) vs Quadrature (L₂) Error', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="ea-arr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <polygon points="0,0 6,3 0,6" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Left: Right triangle showing quadrature -->
  <line x1="60" y1="112" x2="210" y2="112" stroke="#0284c7" stroke-width="2.5"/>
  <line x1="210" y1="112" x2="210" y2="42" stroke="#dc2626" stroke-width="2.5"/>
  <line x1="60" y1="112" x2="210" y2="42" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="5,3"/>
  <text x="135" y="128" text-anchor="middle" font-size="10.5" fill="#0369a1" font-weight="600">σx = 3</text>
  <text x="226" y="80" text-anchor="start" font-size="10.5" fill="#991b1b" font-weight="600">σy = 4</text>
  <text x="122" y="68" text-anchor="middle" font-size="10.5" fill="#15803d" font-weight="700">√(3²+4²) = 5</text>
  <text x="135" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Quadrature (Random, Independent)</text>

  <!-- Right: Bar comparison -->
  <text x="490" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Comparison for Δx = 3, Δy = 4</text>
  <text x="380" y="54" text-anchor="end" font-size="10" fill="#334155">Worst-case (Δx+Δy)</text>
  <rect x="388" y="42" width="210" height="18" rx="4" fill="#fca5a5" stroke="#dc2626" stroke-width="1"/>
  <text x="606" y="55" font-size="10.5" font-weight="700" fill="#991b1b">7.0</text>

  <text x="380" y="84" text-anchor="end" font-size="10" fill="#334155">Quadrature √(Δx²+Δy²)</text>
  <rect x="388" y="72" width="150" height="18" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="1"/>
  <text x="546" y="85" font-size="10.5" font-weight="700" fill="#15803d">5.0</text>

  <text x="380" y="114" text-anchor="end" font-size="10" fill="#334155">Anti-correlated (Δx−Δy)</text>
  <rect x="388" y="102" width="30" height="18" rx="4" fill="#bfdbfe" stroke="#2563eb" stroke-width="1"/>
  <text x="426" y="115" font-size="10.5" font-weight="700" fill="#1d4ed8">1.0</text>
</svg>`, 'Quadrature addition is always ≤ worst-case sum because random errors partially cancel.')}
${NCERT('When subtracting two nearly equal quantities ($x \\approx y$), absolute errors add while the denominator $(x - y)$ becomes tiny — causing catastrophic amplification of relative error.')}
${trap('In IIT JAM PH NAT questions like <b>2026 Q59</b> (simple pendulum with stopwatch least count + given % error in $g$), use the <b>maximum (worst-case) linear sum</b>: $\\frac{\\Delta l}{l} = \\frac{\\Delta g}{g} + 2\\frac{\\Delta T}{T}$. Never forget the factor of $2$ from $T^2$!')}

<h3 data-sec="Sample statistics & SEM">4. Sample statistics &amp; standard error of the mean (SEM)</h3>
${C('Given $N$ repeated independent measurements $x_1, x_2, \\dots, x_N$ of a physical quantity, the best estimate is the sample mean $\\bar{x}$, the spread of individual readings is the sample standard deviation $s$, and the uncertainty of the mean itself is the <b>standard error of the mean (SEM)</b>.')}
${bento(
  span(6, F('Sample Mean', '\\bar{x} = \\frac{1}{N}\\sum_{i=1}^N x_i', 'Best unbiased estimate of μ')),
  span(6, F('Sample Variance (Bessel N−1)', 's^2 = \\frac{1}{N-1}\\sum_{i=1}^N (x_i - \\bar{x})^2', 'Use N−1 when μ is unknown')),
  span(6, F('Standard Error of the Mean', '\\sigma_{\\bar{x}} = \\frac{s}{\\sqrt{N}}', 'Uncertainty in reported mean')),
  span(6, F('Weighted Mean (Unequal Errors)', '\\bar{x}_w = \\frac{\\sum w_i x_i}{\\sum w_i}, \\quad w_i = \\frac{1}{\\sigma_i^2}', 'σ_w = 1/√(Σw_i)')),
)}
${key('To halve the standard error of the mean ($\\sigma_{\\bar{x}} \\to \\sigma_{\\bar{x}}/2$), you must take <b>4 times</b> as many measurements ($N \\to 4N$).')}

<h3 data-sec="Least-squares linear regression">5. Least-squares linear regression</h3>
${C('To fit a straight line $y = mx + c$ to $N$ data points $(x_i, y_i)$ with equal uncertainties in $y$, we minimize the sum of squared vertical residuals $S = \\sum_{i=1}^N (y_i - mx_i - c)^2$. Setting $\\partial S / \\partial m = 0$ and $\\partial S / \\partial c = 0$ gives the <b>normal equations</b>.')}
${bento(
  span(6, F('Slope (m)', 'm = \\frac{N\\sum x_i y_i - (\\sum x_i)(\\sum y_i)}{N\\sum x_i^2 - (\\sum x_i)^2}', 'Δ = NΣx² − (Σx)²')),
  span(6, F('Intercept (c)', 'c = \\frac{(\\sum x_i^2)(\\sum y_i) - (\\sum x_i)(\\sum x_i y_i)}{N\\sum x_i^2 - (\\sum x_i)^2} = \\bar{y} - m\\bar{x}', 'Passes through (x̄, ȳ)')),
  span(6, F('Residual Variance (2 params)', 's_y^2 = \\frac{1}{N-2}\\sum_{i=1}^N (y_i - mx_i - c)^2', 'Degrees of freedom ν = N − 2')),
  span(6, F('Pearson Correlation (r)', 'r = \\frac{\\sum(x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum(x_i-\\bar{x})^2 \\sum(y_i-\\bar{y})^2}}', '−1 ≤ r ≤ +1')),
)}
${MAP('Least-Squares Line Fit & Vertical Residuals', `<svg viewBox="0 0 680 170" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Axes -->
  <line x1="70" y1="140" x2="360" y2="140" stroke="#334155" stroke-width="1.5"/>
  <line x1="70" y1="140" x2="70" y2="20" stroke="#334155" stroke-width="1.5"/>
  <text x="215" y="160" text-anchor="middle" font-size="10.5" fill="#334155">x (independent)</text>
  <text x="48" y="80" text-anchor="middle" font-size="10.5" fill="#334155" transform="rotate(-90 48 80)">y (measured)</text>

  <!-- Best fit line y = mx + c -->
  <line x1="80" y1="128" x2="345" y2="32" stroke="#0284c7" stroke-width="2.2"/>
  <text x="295" y="34" font-size="10" fill="#0369a1" font-weight="700">y = mx + c</text>

  <!-- Vertical residuals -->
  <line x1="115" y1="115" x2="115" y2="100" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="165" y1="97" x2="165" y2="114" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="215" y1="79" x2="215" y2="66" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="265" y1="61" x2="265" y2="75" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="315" y1="43" x2="315" y2="30" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>

  <!-- Data points -->
  <circle cx="115" cy="100" r="4" fill="#0f172a"/>
  <circle cx="165" cy="114" r="4" fill="#0f172a"/>
  <circle cx="215" cy="66" r="4" fill="#0f172a"/>
  <circle cx="265" cy="75" r="4" fill="#0f172a"/>
  <circle cx="315" cy="30" r="4" fill="#0f172a"/>
  <circle cx="215" cy="79" r="3.5" fill="#16a34a" stroke="#fff" stroke-width="1"/>
  <text x="225" y="92" font-size="9" fill="#15803d" font-weight="600">(x̄, ȳ)</text>

  <!-- Right side: Residual plot -->
  <line x1="420" y1="80" x2="650" y2="80" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="420" y1="135" x2="420" y2="25" stroke="#334155" stroke-width="1.5"/>
  <text x="535" y="158" text-anchor="middle" font-size="10.5" fill="#334155">x</text>
  <text x="535" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Good Fit: Random Residuals</text>
  <circle cx="455" cy="65" r="3.8" fill="#dc2626"/>
  <circle cx="495" cy="98" r="3.8" fill="#dc2626"/>
  <circle cx="535" cy="67" r="3.8" fill="#dc2626"/>
  <circle cx="575" cy="95" r="3.8" fill="#dc2626"/>
  <circle cx="615" cy="66" r="3.8" fill="#dc2626"/>
  <text x="535" y="130" text-anchor="middle" font-size="9" fill="#64748b">eᵢ = yᵢ − (mxᵢ + c) scattered around 0</text>
</svg>`, 'Minimizing Σeᵢ² gives the unique line passing through the centroid (x̄, ȳ).')}
${bento(
  span(6, F('Uncertainty in Slope', '\\sigma_m = s_y\\sqrt{\\frac{N}{\\Delta}}', 'Δ = NΣxᵢ² − (Σxᵢ)²')),
  span(6, F('Uncertainty in Intercept', '\\sigma_c = s_y\\sqrt{\\frac{\\sum x_i^2}{\\Delta}}', 'Smaller when x̄ is near 0')),
)}

<h3 data-sec="Gaussian & Poisson distributions">6. Gaussian (normal) &amp; Poisson distributions</h3>
${C('Random continuous measurement errors follow the <b>Gaussian (normal) distribution</b>, while discrete rare-event counting (radioactive decay, photon detection) follows the <b>Poisson distribution</b>.')}
${bento(
  span(6, F('Gaussian PDF', 'P(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)', 'Mean = μ, Var = σ², FWHM ≈ 2.355σ')),
  span(6, F('Poisson PMF', 'P(k;\\lambda) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\quad k=0,1,2,\\dots', 'Mean = λ, Var = λ, σ = √λ')),
)}
${MAP('Gaussian Curve (68–95–99.7 Rule)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Shaded 3σ, 2σ, 1σ regions -->
  <path d="M 80,125 C 140,125 170,115 205,95 C 245,70 285,22 340,22 C 395,22 435,70 475,95 C 510,115 540,125 600,125 Z" fill="#e0f2fe"/>
  <path d="M 190,125 L 190,103 C 235,80 280,22 340,22 C 400,22 445,80 490,103 L 490,125 Z" fill="#bae6fd"/>
  <path d="M 265,125 L 265,56 C 292,32 315,22 340,22 C 365,22 388,32 415,56 L 415,125 Z" fill="#7dd3fc"/>
  <!-- Main curve -->
  <path d="M 80,125 C 140,125 170,115 205,95 C 245,70 285,22 340,22 C 395,22 435,70 475,95 C 510,115 540,125 600,125" fill="none" stroke="#0369a1" stroke-width="2.2"/>
  <!-- Baseline -->
  <line x1="60" y1="125" x2="620" y2="125" stroke="#334155" stroke-width="1.4"/>
  <!-- Mean line -->
  <line x1="340" y1="22" x2="340" y2="125" stroke="#0c4a6e" stroke-width="1.2" stroke-dasharray="4,2"/>
  <!-- Tick labels -->
  <text x="115" y="140" text-anchor="middle" font-size="9.5" fill="#334155">μ−3σ</text>
  <text x="190" y="140" text-anchor="middle" font-size="9.5" fill="#334155">μ−2σ</text>
  <text x="265" y="140" text-anchor="middle" font-size="9.5" fill="#334155">μ−1σ</text>
  <text x="340" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">μ</text>
  <text x="415" y="140" text-anchor="middle" font-size="9.5" fill="#334155">μ+1σ</text>
  <text x="490" y="140" text-anchor="middle" font-size="9.5" fill="#334155">μ+2σ</text>
  <text x="565" y="140" text-anchor="middle" font-size="9.5" fill="#334155">μ+3σ</text>
  <!-- Percentages -->
  <text x="340" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">68.3%</text>
  <text x="228" y="116" text-anchor="middle" font-size="9" fill="#0369a1">13.6%</text>
  <text x="452" y="116" text-anchor="middle" font-size="9" fill="#0369a1">13.6%</text>
  <text x="340" y="152" text-anchor="middle" font-size="9" fill="#475569">±1σ: 68.3%   ·   ±2σ: 95.4%   ·   ±3σ: 99.7%</text>
</svg>`, 'Empirical probability bands under a Gaussian PDF.')}
${MAP('Poisson Distribution Shape vs Mean λ', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <!-- Axes -->
  <line x1="60" y1="115" x2="630" y2="115" stroke="#334155" stroke-width="1.4"/>
  <line x1="60" y1="115" x2="60" y2="18" stroke="#334155" stroke-width="1.4"/>
  <!-- λ = 1 (skewed right) -->
  <rect x="82" y="42" width="14" height="73" fill="#fca5a5"/>
  <rect x="102" y="42" width="14" height="73" fill="#fca5a5"/>
  <rect x="122" y="78" width="14" height="37" fill="#fca5a5"/>
  <rect x="142" y="103" width="14" height="12" fill="#fca5a5"/>
  <text x="118" y="28" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">λ = 1 (skewed)</text>

  <!-- λ = 4 (moderate) -->
  <rect x="235" y="96" width="14" height="19" fill="#93c5fd"/>
  <rect x="255" y="76" width="14" height="39" fill="#93c5fd"/>
  <rect x="275" y="76" width="14" height="39" fill="#93c5fd"/>
  <rect x="295" y="84" width="14" height="31" fill="#93c5fd"/>
  <rect x="315" y="95" width="14" height="20" fill="#93c5fd"/>
  <rect x="335" y="104" width="14" height="11" fill="#93c5fd"/>
  <text x="292" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">λ = 4 (σ = 2)</text>

  <!-- λ = 10 (approaches Gaussian) -->
  <path d="M 410,115 C 430,114 450,90 480,52 C 500,32 520,32 540,52 C 570,90 590,114 610,115" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <text x="510" y="26" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">λ = 10 → Gaussian (σ = √10)</text>
  <text x="345" y="133" text-anchor="middle" font-size="10" fill="#475569">Count k</text>
</svg>`, 'As λ increases (λ ≳ 10), the discrete Poisson distribution converges to a Gaussian with μ = λ, σ = √λ.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. [JAM PH 2026 Q59 · NAT] Simple Pendulum Error', 'A simple pendulum of length $l$ and time period $T$ completes 100 oscillations in $80\\,\\text{s}$, measured with a stopwatch of least count $1\\,\\text{s}$. The gravitational constant $g$ is known with a percentage error of $2.5\\%$. Find the percentage error in $l$ (in %, integer).', 'From $T = 2\\pi\\sqrt{l/g}$, we have $l = \\dfrac{g T^2}{4\\pi^2}$.<br>Relative error in $T$: $\\dfrac{\\Delta T}{T} = \\dfrac{\\Delta t}{t} = \\dfrac{1\\,\\text{s}}{80\\,\\text{s}} = 0.0125 = 1.25\\%$.<br>Note: the number of oscillations $100$ cancels out in $\\Delta T/T$.<br>Maximum percentage error in $l$:<br>$$\\%l = \\%g + 2(\\%T) = 2.5\\% + 2(1.25\\%) = 2.5\\% + 2.5\\% = \\mathbf{5\\%}.$$')}

${ex('2. Quadrature vs Worst-Case (Power Law)', 'If $Z = \\dfrac{A^2 B^{1/2}}{C^3}$ with percentage errors $\\Delta A/A = 1\\%$, $\\Delta B/B = 4\\%$, $\\Delta C/C = 1\\%$, find the percentage error in $Z$ by (a) worst-case sum and (b) quadrature.', '(a) Worst-case: $\\%Z = 2(1) + \\frac{1}{2}(4) + 3(1) = 2 + 2 + 3 = \\mathbf{7\\%}$.<br>(b) Quadrature: $\\%Z = \\sqrt{(2\\times 1)^2 + (0.5\\times 4)^2 + (3\\times 1)^2} = \\sqrt{4 + 4 + 9} = \\sqrt{17} \\approx \\mathbf{4.12\\%}$.')}

${ex('3. Standard Error of the Mean', 'Four repeated readings of a resistor give $100.2, 99.8, 100.1, 99.9\\,\\Omega$. Compute the mean $\\bar{R}$, sample SD $s$, and SEM $\\sigma_{\\bar{R}}$.', '$\\bar{R} = \\dfrac{100.2+99.8+100.1+99.9}{4} = 100.0\\,\\Omega$.<br>Deviations: $+0.2, -0.2, +0.1, -0.1$.<br>$s = \\sqrt{\\dfrac{0.04+0.04+0.01+0.01}{4-1}} = \\sqrt{\\dfrac{0.10}{3}} \\approx 0.183\\,\\Omega$.<br>SEM: $\\sigma_{\\bar{R}} = \\dfrac{s}{\\sqrt{4}} = \\dfrac{0.183}{2} \\approx \\mathbf{0.09\\,\\Omega}$. Report as $100.00 \\pm 0.09\\,\\Omega$.')}

${ex('4. Poisson Counting Statistics', 'A GM counter records $N = 400$ counts in $10\\,\\text{s}$. Find the count rate $R$ and its standard uncertainty.', 'In Poisson statistics, $\\sigma_N = \\sqrt{N} = \\sqrt{400} = 20$ counts.<br>Count rate $R = \\dfrac{N}{t} = \\dfrac{400}{10} = 40\\,\\text{s}^{-1}$.<br>Uncertainty: $\\sigma_R = \\dfrac{\\sigma_N}{t} = \\dfrac{20}{10} = 2\\,\\text{s}^{-1}$ (relative error $= 1/\\sqrt{400} = 5\\%$).<br>Report: $R = \\mathbf{40 \\pm 2\\,\\text{s}^{-1}}$.')}

${ex('5. Least-Squares Slope (Quick Data)', 'Fit $y = mx + c$ to $(1,2), (2,3), (3,5)$.', '$N = 3$, $\\sum x = 6$, $\\sum y = 10$, $\\sum x^2 = 14$, $\\sum xy = 2+6+15 = 23$.<br>$\\Delta = 3(14) - 6^2 = 42 - 36 = 6$.<br>$m = \\dfrac{3(23) - 6(10)}{6} = \\dfrac{69-60}{6} = \\mathbf{1.5}$.<br>$c = \\bar{y} - m\\bar{x} = \\dfrac{10}{3} - 1.5(2) = \\mathbf{0.33}$.')}

${ex('6. Partial-Derivative Propagation (Non-Linear)', 'A refractive index is given by $\\mu = \\dfrac{\\sin A}{\\sin B}$. Write the fractional error $\\Delta \\mu / \\mu$ in terms of $\\Delta A, \\Delta B$.', 'Take $\\ln \\mu = \\ln(\\sin A) - \\ln(\\sin B)$.<br>Differentiate: $\\dfrac{\\Delta \\mu}{\\mu} = \\cot A\\,\\Delta A - \\cot B\\,\\Delta B$.<br>Worst-case: $\\dfrac{\\Delta \\mu}{\\mu} = |\\cot A|\\,\\Delta A + |\\cot B|\\,\\Delta B$ (with $\\Delta A, \\Delta B$ in <b>radians</b>!).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Angles in $\\Delta(\\sin\\theta) = \\cos\\theta\\,\\Delta\\theta$ must ALWAYS be in <b>radians</b>.',
  'In $l = gT^2/(4\\pi^2)$, the number of oscillations $n$ cancels in $\\Delta T/T = \\Delta t/t$.',
  'Systematic error = bias (not reduced by averaging); Random error = scatter (SEM $\\propto 1/\\sqrt{N}$).',
  'Use Bessel correction $N-1$ for sample SD $s$, and $N-2$ for linear-fit residual variance $s_y^2$.',
  'Poisson counting: $N$ counts $\\implies \\sigma_N = \\sqrt{N}$, fractional error $= 1/\\sqrt{N}$.',
  'Round uncertainty to 1–2 SF first, then match the decimal place of the reported value.',
])}
{{CTA}}`
