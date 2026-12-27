import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MS revision of Chi-Square, Student’s t, Snedecor’s F, exact normal sampling theory (Basu/Cochran), and order statistics.',
  refs: ['Casella & Berger — Statistical Inference', 'Rohatgi & Saleh — Introduction to Probability & Statistics', 'IIT JAM MS PYQs (2016–2026)'],
  scope: 'chi-square, student-t, f-distribution, z-chi2-t-f-cauchy relations, normal sampling independence, order statistics',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '32 tagged (2016–2026)'],
  ['Mix', '17 MCQ · 11 NAT · 4 MSQ'],
  ['Weight', 'Chi-square (15) · Order Stat (12) · F (5)'],
  ['Traps', 'df off-by-one, moment existence, 1/F inversion, median binomial']
])}

${MAP('Big-Picture Sampling Distributions Map', `<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="sd-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Z node -->
  <rect x="20" y="65" width="110" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="75" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">Z ~ N(0, 1)</text>
  <text x="75" y="106" text-anchor="middle" font-size="10" fill="#334155">Standard Normal</text>
  <!-- Chi-square node -->
  <rect x="195" y="20" width="125" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="257" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">χ²(n) = Σ Zᵢ²</text>
  <text x="257" y="61" text-anchor="middle" font-size="10" fill="#334155">Gamma(n/2, 1/2)</text>
  <!-- Cauchy node -->
  <rect x="195" y="112" width="125" height="54" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="257" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">Cauchy(0, 1)</text>
  <text x="257" y="153" text-anchor="middle" font-size="10" fill="#334155">Z₁ / Z₂ = t(1)</text>
  <!-- t node -->
  <rect x="385" y="20" width="125" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="447" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">t(n)</text>
  <text x="447" y="61" text-anchor="middle" font-size="10" fill="#334155">Z / √(χ²(n)/n)</text>
  <!-- F node -->
  <rect x="385" y="112" width="125" height="54" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="447" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">F(m, n)</text>
  <text x="447" y="153" text-anchor="middle" font-size="10" fill="#334155">(χ²(m)/m) / (χ²(n)/n)</text>
  <!-- Beta node -->
  <rect x="560" y="112" width="102" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="611" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">Beta(m/2, n/2)</text>
  <text x="611" y="153" text-anchor="middle" font-size="10" fill="#334155">(mF)/(mF+n)</text>
  <!-- Arrows -->
  <line x1="130" y1="80" x2="192" y2="50" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-arrow)"/>
  <text x="155" y="56" font-size="9" fill="#475569" text-anchor="middle">square &amp; sum</text>
  <line x1="130" y1="104" x2="192" y2="136" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-arrow)"/>
  <text x="156" y="133" font-size="9" fill="#475569" text-anchor="middle">ratio Z₁/Z₂</text>
  <line x1="320" y1="47" x2="382" y2="47" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-arrow)"/>
  <text x="351" y="39" font-size="9" fill="#475569" text-anchor="middle">Z / √(χ²/n)</text>
  <line x1="295" y1="74" x2="400" y2="112" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-arrow)"/>
  <text x="342" y="103" font-size="9" fill="#475569" text-anchor="middle">ratio of means</text>
  <line x1="447" y1="74" x2="447" y2="109" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-arrow)"/>
  <text x="478" y="95" font-size="9" fill="#475569" text-anchor="middle">t²(n)=F(1,n)</text>
  <line x1="510" y1="139" x2="557" y2="139" stroke="#475569" stroke-width="1.5" marker-end="url(#sd-arrow)"/>
  <text x="533" y="131" font-size="9" fill="#475569" text-anchor="middle">map</text>
</svg>`, 'Every exact sampling distribution derived from independent standard normals Zᵢ ~ N(0, 1).')}

<h3 data-sec="Chi-Square Distribution">1. Chi-Square Distribution ($\chi^2_n$)</h3>
${C('If $Z_1, Z_2, \\ldots, Z_n$ are i.i.d. $N(0,1)$ random variables, then $Q = \\sum_{i=1}^n Z_i^2$ follows a central chi-square distribution with $n$ degrees of freedom, written $Q \\sim \\chi^2_n$. Equivalently, $\\chi^2_n \\equiv \\text{Gamma}(\\alpha = n/2,\\, \\text{rate} = 1/2)$.')}
${bento(
  span(6, F('PDF ($x > 0$)', '$f(x) = \\dfrac{1}{2^{n/2}\\Gamma(n/2)} x^{n/2 - 1} e^{-x/2}$', '0 for x ≤ 0')),
  span(6, F('MGF ($t < 1/2$)', '$M_X(t) = (1 - 2t)^{-n/2}$', 'CF: (1 − 2it)^(−n/2)')),
  span(6, F('Mean & Variance', '$E(X) = n,\\quad \\operatorname{Var}(X) = 2n$', 'Raw r-th moment: 2^r Γ(n/2+r)/Γ(n/2)')),
  span(6, F('Mode & Shape', '$\\text{Mode} = \\max(0, n - 2)$', 'Skewness = √(8/n), Kurtosis = 3 + 12/n'))
)}

<svg viewBox="0 0 660 190" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="660" height="190" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <!-- Axes -->
  <line x1="55" y1="155" x2="630" y2="155" stroke="#334155" stroke-width="1.3"/>
  <line x1="55" y1="20" x2="55" y2="155" stroke="#334155" stroke-width="1.3"/>
  <!-- Grid ticks -->
  <text x="55" y="172" text-anchor="middle" font-size="10" fill="#475569">0</text>
  <text x="170" y="172" text-anchor="middle" font-size="10" fill="#475569">4</text>
  <text x="285" y="172" text-anchor="middle" font-size="10" fill="#475569">8</text>
  <text x="400" y="172" text-anchor="middle" font-size="10" fill="#475569">12</text>
  <text x="515" y="172" text-anchor="middle" font-size="10" fill="#475569">16</text>
  <text x="615" y="172" text-anchor="middle" font-size="10" fill="#475569">20</text>
  <text x="342" y="185" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">x</text>
  <text x="20" y="88" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" transform="rotate(-90 20 88)">f(x)</text>
  <!-- k=2: exponential decay 0.5*exp(-x/2) -->
  <path d="M 55 25 Q 110 78, 170 112 T 320 146 T 615 154" fill="none" stroke="#dc2626" stroke-width="2"/>
  <!-- k=4: peaks at x=2 -->
  <path d="M 55 155 Q 85 52, 112 52 Q 160 55, 225 110 T 400 149 T 615 154.5" fill="none" stroke="#2563eb" stroke-width="2"/>
  <!-- k=6: peaks at x=4 -->
  <path d="M 55 155 Q 105 130, 170 79 Q 225 82, 290 124 T 460 151 T 615 154.5" fill="none" stroke="#16a34a" stroke-width="2"/>
  <!-- k=10: peaks at x=8 -->
  <path d="M 55 155 Q 150 152, 220 115 Q 285 95, 355 118 T 515 148 T 615 153" fill="none" stroke="#9333ea" stroke-width="2"/>
  <!-- Legend -->
  <rect x="470" y="25" width="145" height="68" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="482" y1="40" x2="504" y2="40" stroke="#dc2626" stroke-width="2"/>
  <text x="512" y="43" font-size="10" fill="#1e293b">k = 2 (Exp(1/2))</text>
  <line x1="482" y1="56" x2="504" y2="56" stroke="#2563eb" stroke-width="2"/>
  <text x="512" y="59" font-size="10" fill="#1e293b">k = 4 (mode = 2)</text>
  <line x1="482" y1="72" x2="504" y2="72" stroke="#16a34a" stroke-width="2"/>
  <text x="512" y="75" font-size="10" fill="#1e293b">k = 6 (mode = 4)</text>
  <line x1="482" y1="88" x2="504" y2="88" stroke="#9333ea" stroke-width="2"/>
  <text x="512" y="91" font-size="10" fill="#1e293b">k = 10 (mode = 8)</text>
</svg>

${PTS('Key Properties of χ²', [
  '<strong>Reproductive (Additive) Property:</strong> If $X \\sim \\chi^2_{n_1}$ and $Y \\sim \\chi^2_{n_2}$ are independent, then $X + Y \\sim \\chi^2_{n_1 + n_2}$.',
  '<strong>Square-Root (Chi) Expectation:</strong> For $X \\sim \\chi^2_n$, $E(\\sqrt{X}) = \\sqrt{2}\\,\\dfrac{\\Gamma((n+1)/2)}{\\Gamma(n/2)}$ — used directly in unbiased estimation of $\\sigma$ (JAM MS 2025 Q21).',
  '<strong>Asymptotic Normality:</strong> By CLT, $\\dfrac{\\chi^2_n - n}{\\sqrt{2n}} \\xrightarrow{d} N(0,1)$ as $n \\to \\infty$.'
])}
${trap('For $X_i \\sim N(0, \\sigma_i^2)$ independent, remember to divide by $\\sigma_i^2$ (variance, NOT standard deviation) before summing: $\\sum (X_i/\\sigma_i)^2 \\sim \\chi^2_n$.')}

<h3 data-sec="Student's t-Distribution">2. Student’s t-Distribution ($t_n$)</h3>
${C('If $Z \\sim N(0,1)$ and $U \\sim \\chi^2_n$ are <strong>independent</strong>, then $T = \\dfrac{Z}{\\sqrt{U/n}} \\sim t_n$ (Student’s $t$-distribution with $n$ degrees of freedom).')}
${bento(
  span(12, F('PDF ($-\\infty < t < \\infty$)', '$f(t) = \\dfrac{\\Gamma\\!\\left(\\frac{n+1}{2}\\right)}{\\sqrt{n\\pi}\\,\\Gamma\\!\\left(\\frac{n}{2}\\right)} \\left(1 + \\dfrac{t^2}{n}\\right)^{-\\frac{n+1}{2}}$', 'Symmetric bell curve centered at 0, heavier tails than N(0,1)')),
  span(6, F('Mean & Variance', '$E(T) = 0\\;(n > 1),\\quad \\operatorname{Var}(T) = \\dfrac{n}{n-2}\\;(n > 2)$', 'E(|T|^r) exists iff r < n')),
  span(6, F('Special Cases', '$t_1 \\equiv \\text{Cauchy}(0,1),\\quad t_n \\xrightarrow{d} N(0,1)$', 'Mode = Median = 0 for all n ≥ 1'))
)}

<svg viewBox="0 0 660 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="660" height="175" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <line x1="50" y1="142" x2="610" y2="142" stroke="#334155" stroke-width="1.3"/>
  <line x1="330" y1="18" x2="330" y2="142" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1"/>
  <!-- x labels -->
  <text x="110" y="158" text-anchor="middle" font-size="10" fill="#475569">-4</text>
  <text x="220" y="158" text-anchor="middle" font-size="10" fill="#475569">-2</text>
  <text x="330" y="158" text-anchor="middle" font-size="10" fill="#475569">0</text>
  <text x="440" y="158" text-anchor="middle" font-size="10" fill="#475569">2</text>
  <text x="550" y="158" text-anchor="middle" font-size="10" fill="#475569">4</text>
  <!-- N(0,1) tallest peak -->
  <path d="M 60 142 C 180 142, 260 28, 330 28 C 400 28, 480 142, 600 142" fill="none" stroke="#1e293b" stroke-width="2"/>
  <!-- t(5) slightly lower, heavier tails -->
  <path d="M 60 139 C 170 134, 255 38, 330 38 C 405 38, 490 134, 600 139" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 3"/>
  <!-- t(1) Cauchy lowest peak, heaviest tails -->
  <path d="M 60 131 C 160 120, 260 56, 330 56 C 400 56, 500 120, 600 131" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <!-- Legend -->
  <rect x="468" y="24" width="132" height="58" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="478" y1="38" x2="500" y2="38" stroke="#1e293b" stroke-width="2"/>
  <text x="506" y="41" font-size="10" fill="#1e293b">N(0, 1)</text>
  <line x1="478" y1="53" x2="500" y2="53" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 3"/>
  <text x="506" y="56" font-size="10" fill="#1e293b">t(5) (heavy tails)</text>
  <line x1="478" y1="68" x2="500" y2="68" stroke="#dc2626" stroke-width="1.8"/>
  <text x="506" y="71" font-size="10" fill="#1e293b">t(1) = Cauchy</text>
</svg>
${key('For $T \\sim t_n$, the $k$-th moment $E(T^k)$ is finite <strong>if and only if</strong> $k < n$. Odd moments that exist are 0 by symmetry.')}

<h3 data-sec="Snedecor's F-Distribution">3. Snedecor’s F-Distribution ($F_{m,n}$)</h3>
${C('If $U \\sim \\chi^2_m$ and $V \\sim \\chi^2_n$ are <strong>independent</strong>, then $F = \\dfrac{U/m}{V/n} \\sim F_{m,n}$ (numerator df $m$, denominator df $n$).')}
${bento(
  span(12, F('PDF ($x > 0$)', '$f(x) = \\dfrac{1}{B(m/2, n/2)} \\left(\\dfrac{m}{n}\\right)^{m/2} x^{m/2 - 1} \\left(1 + \\dfrac{m}{n}x\\right)^{-(m+n)/2}$', 'Right-skewed on (0, ∞)')),
  span(6, F('Mean ($n > 2$)', '$E(F) = \\dfrac{n}{n-2}$', 'Independent of numerator df m!')),
  span(6, F('Variance ($n > 4$)', '$\\operatorname{Var}(F) = \\dfrac{2n^2(m + n - 2)}{m(n-2)^2(n-4)}$', 'Finite only when n > 4')),
  span(6, F('Reciprocal Property', '$X \\sim F_{m,n} \\implies \\dfrac{1}{X} \\sim F_{n,m}$', 'E(1/X) = m/(m−2) for m > 2')),
  span(6, F('Beta Connection', '$\\dfrac{(m/n)F}{1 + (m/n)F} \\sim \\operatorname{Beta}\\!\\left(\\dfrac{m}{2}, \\dfrac{n}{2}\\right)$', 'Useful for CDF & probability evaluation'))
)}

<svg viewBox="0 0 660 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="660" height="175" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <line x1="55" y1="145" x2="625" y2="145" stroke="#334155" stroke-width="1.3"/>
  <line x1="55" y1="20" x2="55" y2="145" stroke="#334155" stroke-width="1.3"/>
  <text x="55" y="162" text-anchor="middle" font-size="10" fill="#475569">0</text>
  <text x="169" y="162" text-anchor="middle" font-size="10" fill="#475569">1</text>
  <text x="283" y="162" text-anchor="middle" font-size="10" fill="#475569">2</text>
  <text x="397" y="162" text-anchor="middle" font-size="10" fill="#475569">3</text>
  <text x="511" y="162" text-anchor="middle" font-size="10" fill="#475569">4</text>
  <text x="615" y="162" text-anchor="middle" font-size="10" fill="#475569">5</text>
  <!-- F(1,5) decreasing from infinity -->
  <path d="M 65 25 Q 110 85, 169 112 T 397 137 T 615 142" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <!-- F(5,10) peak near 0.6 -->
  <path d="M 55 145 Q 90 50, 128 50 Q 175 52, 260 112 T 615 144" fill="none" stroke="#2563eb" stroke-width="2"/>
  <!-- F(20,40) sharp peak near 0.9 -->
  <path d="M 55 145 Q 125 142, 158 32 Q 190 32, 235 128 T 615 145" fill="none" stroke="#16a34a" stroke-width="2"/>
  <rect x="455" y="24" width="155" height="58" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="467" y1="38" x2="489" y2="38" stroke="#dc2626" stroke-width="1.8"/>
  <text x="496" y="41" font-size="10" fill="#1e293b">F(1, 5) — decreasing</text>
  <line x1="467" y1="53" x2="489" y2="53" stroke="#2563eb" stroke-width="2"/>
  <text x="496" y="56" font-size="10" fill="#1e293b">F(5, 10)</text>
  <line x1="467" y1="68" x2="489" y2="68" stroke="#16a34a" stroke-width="2"/>
  <text x="496" y="71" font-size="10" fill="#1e293b">F(20, 40) — sharp peak</text>
</svg>

<h3 data-sec="Distribution Relationships Matrix">4. Relationships Between Z, χ², t, F, Cauchy &amp; Beta</h3>
${T(
  ['Distribution', 'Definition from Normals', 'Support', 'Mean', 'Variance', 'Key Relation'],
  [
    ['$Z$', '$N(0,1)$', '$(-\\infty,\\infty)$', '$0$', '$1$', '$Z^2 \\sim \\chi^2_1$'],
    ['$\\chi^2_n$', '$\\sum_{i=1}^n Z_i^2$', '$(0,\\infty)$', '$n$', '$2n$', '$\\chi^2_n \\equiv \\text{Gamma}(n/2, 1/2)$'],
    ['$t_n$', '$Z / \\sqrt{\\chi^2_n/n}$', '$(-\\infty,\\infty)$', '$0\\;(n>1)$', '$n/(n-2)\\;(n>2)$', '$t_n^2 \\sim F_{1,n}$'],
    ['$F_{m,n}$', '$(\\chi^2_m/m)/(\\chi^2_n/n)$', '$(0,\\infty)$', '$n/(n-2)\\;(n>2)$', '$\\frac{2n^2(m+n-2)}{m(n-2)^2(n-4)}\\;(n>4)$', '$1/F_{m,n} \\sim F_{n,m}$'],
    ['Cauchy$(0,1)$', '$Z_1/Z_2$', '$(-\\infty,\\infty)$', 'DNE', 'DNE', '$t_1 \\equiv \\text{Cauchy}(0,1)$'],
  ]
)}

<h3 data-sec="Sampling from Normal Population">5. Sampling from Normal: Independence &amp; Cochran’s Theorem</h3>
${C('Let $X_1, \\ldots, X_n$ be i.i.d. $N(\\mu, \\sigma^2)$ with sample mean $\\bar{X} = \\frac{1}{n}\\sum X_i$ and sample variance $S^2 = \\frac{1}{n-1}\\sum (X_i - \\bar{X})^2$.')}
${STEPS('Fundamental Normal Sampling Theorems', [
  '<strong>Sample Mean:</strong> $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$, so $\\dfrac{\\sqrt{n}(\\bar{X}-\\mu)}{\\sigma} \\sim N(0,1)$.',
  '<strong>Independence of $\\bar{X}$ and $S^2$:</strong> $\\bar{X}$ is complete sufficient for $\\mu$ (known $\\sigma$), and $S^2$ is ancillary for $\\mu$ $\\implies$ by <strong>Basu’s theorem</strong>, $\\bar{X} \\perp\\!\\!\\!\\perp S^2$ (also proved by orthogonal Helmert transformation).',
  '<strong>Sample Variance:</strong> $\\dfrac{(n-1)S^2}{\\sigma^2} = \\dfrac{\\sum_{i=1}^n (X_i - \\bar{X})^2}{\\sigma^2} \\sim \\chi^2_{n-1}$.',
  '<strong>Student’s t Pivot:</strong> $\\dfrac{\\sqrt{n}(\\bar{X}-\\mu)}{S} \\sim t_{n-1}$ (since numerator $\\perp\\!\\!\\!\\perp$ denominator).',
  '<strong>Cochran’s Theorem:</strong> If $\\mathbf{Z} \\sim N_n(\\mathbf{0}, I_n)$ and $\\mathbf{Z}^\\top \\mathbf{Z} = \\sum_{k=1}^r \\mathbf{Z}^\\top A_k \\mathbf{Z}$ with $\\sum_{k=1}^r \\operatorname{rank}(A_k) = n$, then the quadratic forms are independent and $\\mathbf{Z}^\\top A_k \\mathbf{Z} \\sim \\chi^2_{\\operatorname{rank}(A_k)}$.'
])}

<svg viewBox="0 0 660 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="660" height="140" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Pythagorean right triangle showing orthogonal decomposition -->
  <line x1="80" y1="110" x2="290" y2="110" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="290" y1="110" x2="290" y2="32" stroke="#16a34a" stroke-width="2.5"/>
  <line x1="80" y1="110" x2="290" y2="32" stroke="#475569" stroke-width="2" stroke-dasharray="5 3"/>
  <!-- Right angle mark -->
  <polyline points="278,110 278,98 290,98" fill="none" stroke="#334155" stroke-width="1.2"/>
  <text x="185" y="128" text-anchor="middle" font-size="11" font-weight="600" fill="#1e3a8a">n(X̄ − μ)² / σ²  ~  χ²(1)</text>
  <text x="380" y="74" text-anchor="start" font-size="11" font-weight="600" fill="#166534">Σ(Xᵢ − X̄)² / σ²  ~  χ²(n−1)</text>
  <text x="165" y="58" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Σ(Xᵢ − μ)² / σ²  ~  χ²(n)</text>
  <text x="530" y="102" text-anchor="middle" font-size="10" fill="#475569">Orthogonal subspaces</text>
  <text x="530" y="116" text-anchor="middle" font-size="10" fill="#475569">⇒ X̄ ⊥ S²</text>
</svg>

<h3 data-sec="Order Statistics">6. Order Statistics ($X_{(1)} \le X_{(2)} \le \cdots \le X_{(n)}$)</h3>
${C('Let $X_1, \\ldots, X_n$ be i.i.d. continuous random variables with PDF $f(x)$ and CDF $F(x)$. Their sorted values are the order statistics $X_{(1)} \\le X_{(2)} \\le \\cdots \\le X_{(n)}$.')}
${bento(
  span(6, F('PDF of $r$-th Order Stat $X_{(r)}$', '$f_{(r)}(x) = \\dfrac{n!}{(r-1)!(n-r)!}[F(x)]^{r-1}[1-F(x)]^{n-r}f(x)$', 'n = sample size, 1 ≤ r ≤ n')),
  span(6, F('Min & Max CDFs', '$F_{(n)}(x) = [F(x)]^n,\\quad F_{(1)}(x) = 1 - [1-F(x)]^n$', 'Most frequent JAM MS NAT formulas')),
  span(6, F('Uniform $U(0,1)$ Case', '$X_{(r)} \\sim \\operatorname{Beta}(r,\\, n - r + 1)$', 'E[X_(r)] = r/(n+1), Var = r(n−r+1)/[(n+1)²(n+2)]')),
  span(6, F('Median Event (Binomial)', '$P(X_{(r)} > \\theta) = P(\\text{Bin}(n, p) < r)$', 'where p = P(Xᵢ ≤ θ) = F(θ)'))
)}

<svg viewBox="0 0 660 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="660" height="155" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <line x1="60" y1="128" x2="600" y2="128" stroke="#334155" stroke-width="1.3"/>
  <text x="60" y="144" text-anchor="middle" font-size="10" fill="#475569">0</text>
  <text x="195" y="144" text-anchor="middle" font-size="10" fill="#475569">0.25</text>
  <text x="330" y="144" text-anchor="middle" font-size="10" fill="#475569">0.5</text>
  <text x="465" y="144" text-anchor="middle" font-size="10" fill="#475569">0.75</text>
  <text x="600" y="144" text-anchor="middle" font-size="10" fill="#475569">1</text>
  <!-- X_(1) = Beta(1,5) -->
  <path d="M 60 24 Q 130 98, 260 124 L 600 128" fill="none" stroke="#dc2626" stroke-width="2"/>
  <text x="95" y="34" font-size="10" font-weight="600" fill="#dc2626">X(1) ~ Beta(1,5)</text>
  <!-- X_(3) = Beta(3,3) -->
  <path d="M 60 128 Q 210 124, 330 42 Q 450 124, 600 128" fill="none" stroke="#16a34a" stroke-width="2"/>
  <text x="330" y="32" text-anchor="middle" font-size="10" font-weight="600" fill="#16a34a">X(3) ~ Beta(3,3)</text>
  <!-- X_(5) = Beta(5,1) -->
  <path d="M 60 128 L 400 124 Q 530 98, 600 24" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="548" y="34" text-anchor="middle" font-size="10" font-weight="600" fill="#2563eb">X(5) ~ Beta(5,1)</text>
</svg>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Order Statistics — Uniform Max (JAM MS 2026 Q50)',
  'Let $X_1, X_2, X_3 \\stackrel{\\text{i.i.d.}}{\\sim} U(1, 2)$. Find $P(X_{(3)} > 1.5)$.',
  '$P(X_{(3)} > 1.5) = 1 - P(X_{(3)} \\le 1.5) = 1 - [F(1.5)]^3 = 1 - (0.5)^3 = 1 - 0.125 = 0.875 \\approx \\mathbf{0.88}$.'
)}
${ex(
  '2. Order Statistics — Median Inequality (JAM MS 2025 Q59)',
  'Let $X_1, \\ldots, X_7$ be i.i.d. continuous r.v.s with median $\\theta$. Find $P(X_{(2)} > \\theta)$.',
  '$X_{(2)} > \\theta$ iff at most 1 observation is $\\le \\theta$. With $B \\sim \\operatorname{Bin}(7, 1/2)$:<br/>$P(B \\le 1) = \\left(\\binom{7}{0} + \\binom{7}{1}\\right) \\left(\\frac{1}{2}\\right)^7 = \\frac{1 + 7}{128} = \\frac{8}{128} = \\frac{1}{16} = \\mathbf{0.0625}$.'
)}
${ex(
  '3. Order Statistics — Exponential Middle (JAM MS 2026 Q60)',
  'Let $X_1, X_2, X_3 \\stackrel{\\text{i.i.d.}}{\\sim} \\operatorname{Exp}(1)$. Find $E\\!\\left(4X_{(2)}e^{X_{(2)}}\\right)$.',
  'For $r=2, n=3$, $f_{(2)}(x) = \\frac{3!}{1!1!}(1-e^{-x})e^{-x}e^{-x} = 6(e^{-2x} - e^{-3x})$ for $x > 0$.<br/>$E(4X_{(2)}e^{X_{(2)}}) = 24 \\int_0^\\infty x(e^{-x} - e^{-2x})\\,dx = 24\\left(\\frac{1}{1^2} - \\frac{1}{2^2}\\right) = 24\\left(1 - \\frac{1}{4}\\right) = \\mathbf{18}$.'
)}
${ex(
  '4. Normal Sampling — t-Distribution (JAM MS 2026 Q10)',
  'Let $X_1,\\ldots,X_9, Y \\stackrel{\\text{i.i.d.}}{\\sim} N(\\mu,\\sigma^2)$, $\\bar{X}=\\frac{1}{9}\\sum X_i$, $S^2=\\frac{1}{8}\\sum(X_i-\\bar{X})^2$. Distribution of $\\frac{3}{\\sqrt{10}}\\frac{\\bar{X}-Y}{S}$?',
  'Since $\\bar{X} \\perp\\!\\!\\!\\perp Y$, $\\operatorname{Var}(\\bar{X}-Y) = \\frac{\\sigma^2}{9}+\\sigma^2 = \\frac{10}{9}\\sigma^2$, so $Z = \\frac{3}{\\sqrt{10}}\\frac{\\bar{X}-Y}{\\sigma} \\sim N(0,1)$. Also $U = \\frac{8S^2}{\\sigma^2} \\sim \\chi^2_8$ independent of $Z$. Thus $\\frac{Z}{\\sqrt{U/8}} = \\frac{3}{\\sqrt{10}}\\frac{\\bar{X}-Y}{S} \\sim \\mathbf{t_8}$.'
)}
${ex(
  '5. F-Distribution — Reciprocal WLLN (JAM MS 2024 Q47)',
  'Let $X_1,\\ldots,X_n \\stackrel{\\text{i.i.d.}}{\\sim} F_{20,40}$. Find the limit in probability of $\\frac{1}{n}\\sum_{i=1}^n \\frac{1}{X_i}$ as $n \\to \\infty$.',
  'By reciprocal property, $Y_i = 1/X_i \\sim F_{40,20}$. By WLLN, $\\bar{Y}_n \\xrightarrow{p} E(Y_1) = \\frac{20}{20-2} = \\frac{20}{18} = \\frac{10}{9} \\approx \\mathbf{1.11}$.'
)}
${ex(
  '6. Chi-Square — Variance of $\\bar{X}/S$ (JAM MS 2025 Q28)',
  'Let $X_1,\\ldots,X_n \\stackrel{\\text{i.i.d.}}{\\sim} N(0,1)$ with $n > 3$. Find $\\operatorname{Var}(\\bar{X}/S)$.',
  'We know $T = \\frac{\\sqrt{n}\\bar{X}}{S} \\sim t_{n-1}$. Therefore $\\operatorname{Var}(T) = \\frac{n-1}{(n-1)-2} = \\frac{n-1}{n-3}$. Hence $\\operatorname{Var}(\\bar{X}/S) = \\frac{1}{n}\\operatorname{Var}(T) = \\mathbf{\\dfrac{n-1}{n(n-3)}}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check numerator vs denominator df in $F_{m,n}$: $E(F_{m,n}) = \\frac{n}{n-2}$ depends <strong>only</strong> on denominator df $n$.',
  'For $1/F_{m,n} \\sim F_{n,m}$, swap the degrees of freedom before computing expectations or quantiles.',
  'Always verify independence between numerator and denominator before declaring a $t$ or $F$ distribution.',
  'For $X_{(r)}$ with median $\\theta$, convert immediately to a $\\operatorname{Bin}(n, 1/2)$ counting problem.',
  'Remember $t_1 \\equiv \\text{Cauchy}(0,1)$ has no finite mean; $t_n$ has finite $k$-th moment iff $k < n$.'
])}
{{CTA}}`
