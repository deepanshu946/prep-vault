import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'

const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Joint, marginal & conditional distributions, independence, covariance & joint MGFs, Law of Total Expectation/Variance, bivariate normal & multinomial, Jacobian transformations, and order statistics.',
  refs: ['Hogg, McKean & Craig — Introduction to Mathematical Statistics', 'Rohatgi & Saleh — An Introduction to Probability and Statistics', 'IIT JAM MS Official PYQs (2016–2026)'],
  scope: 'Joint/marginal/conditional PDFs & PMFs, independence, covariance & correlation, joint MGF, conditional expectation & variance, multinomial & bivariate normal, Jacobian transformations, order statistics',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['PYQs', '51 questions (2016–2026): 25 MCQ, 18 NAT, 8 MSQ — one of the highest-yield chapters in JAM MS.'],
  ['Weightage', 'Joint/marginal/conditional dominates (22 PYQs, 43%), followed by transformations (11), bivariate normal/multinomial (10), covariance/MGF (8).'],
  ['Focus', 'Conditional distribution recognition, Law of Total Expectation/Variance, bivariate normal slicing, multinomial MGF reading, order statistics.'],
  ['Traps', 'Support-dependent limits in double integrals, forgetting |J| in Jacobians, confusing zero covariance with independence, and wrong conditioning order.'],
])}

${MAP('Big-Picture Concept Map — Multivariate Distributions', `<svg id="jmv-map" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jmv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Joint Distribution (X, Y)</text>

  <line x1="270" y1="46" x2="100" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#jmv-arr)"/>
  <line x1="315" y1="46" x2="255" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#jmv-arr)"/>
  <line x1="365" y1="46" x2="425" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#jmv-arr)"/>
  <line x1="410" y1="46" x2="580" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#jmv-arr)"/>

  <rect x="15" y="78" width="145" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="87" y="97" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">Marginal &amp; Conditional</text>
  <text x="87" y="113" text-anchor="middle" fill="#334155" font-size="10">fX(x), f(y|x), independence</text>

  <rect x="178" y="78" width="150" height="44" rx="7" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.4"/>
  <text x="253" y="97" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Moments &amp; Joint MGF</text>
  <text x="253" y="113" text-anchor="middle" fill="#334155" font-size="10">Cov, ρ, E[Y|X], Var(Y|X)</text>

  <rect x="346" y="78" width="155" height="44" rx="7" fill="#fefce8" stroke="#eab308" stroke-width="1.4"/>
  <text x="423" y="97" text-anchor="middle" fill="#854d0e" font-size="11.5" font-weight="700">Named Families</text>
  <text x="423" y="113" text-anchor="middle" fill="#334155" font-size="10">Multinomial &amp; BVN N2</text>

  <rect x="518" y="78" width="148" height="44" rx="7" fill="#faf5ff" stroke="#a855f7" stroke-width="1.4"/>
  <text x="592" y="97" text-anchor="middle" fill="#6b21a8" font-size="11.5" font-weight="700">Transforms &amp; Order</text>
  <text x="592" y="113" text-anchor="middle" fill="#334155" font-size="10">Jacobian |J|, X(1)...X(n)</text>

  <text x="340" y="143" text-anchor="middle" fill="#64748b" font-size="10.5">All 4 pillars connect: recognize the family first, then read marginals, conditionals, and moments without brute-force integration.</text>
</svg>`, 'Flowchart of the four syllabus pillars in IIT JAM MS Multivariate Distributions.')}

<h3 data-sec="Joint, Marginal & Conditional Distributions">1. Joint, Marginal &amp; Conditional Distributions</h3>
${C('A random vector $(X, Y)$ is characterized by its joint CDF $F(x,y) = P(X \\le x, Y \\le y)$. In the discrete case we sum a joint PMF $p(x,y)$; in the continuous case we integrate a joint PDF $f(x,y)$. Always sketch the support region $S = \\{(x,y): f(x,y) > 0\\}$ before setting integration limits.')}

${bento(
  span(6, F('Joint CDF to PDF', '$f(x,y) = \\frac{\\partial^2 F(x,y)}{\\partial x \\partial y}$', 'where partial derivatives exist')),
  span(6, F('Rectangle Probability', '$P(a<X\\le b,\\, c<Y\\le d) = F(b,d)-F(b,c)-F(a,d)+F(a,c)$', 'inclusion-exclusion on CDF')),
  span(6, F('Marginal PDF / PMF', '$f_X(x) = \\int_{-\\infty}^{\\infty} f(x,y)\\,dy$, &nbsp; $p_X(x) = \\sum_y p(x,y)$', 'integrate/sum out the other variable')),
  span(6, F('Conditional PDF / PMF', '$f_{Y|X}(y|x) = \\frac{f(x,y)}{f_X(x)}$, &nbsp; $f_X(x) > 0$', 'normalizes joint density on slice X=x')),
)}

${DEF('Independence of Random Variables', 'Random variables $X$ and $Y$ are <strong>independent</strong> ($X \\perp Y$) iff $F(x,y) = F_X(x)F_Y(y)$ for all $(x,y) \\in \\mathbb{R}^2$, equivalently $f(x,y) = f_X(x)f_Y(y)$ (almost everywhere). <strong>Factorization criterion:</strong> $X \\perp Y$ iff the support $S$ is a Cartesian product $A \\times B$ <em>and</em> $f(x,y) = g(x)h(y)$ for non-negative functions $g, h$.')}

<div class="fig"><svg id="jmv-support" viewBox="0 0 680 170" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Left panel: Triangular support 0 < y < x < 1 -->
  <g transform="translate(30,15)">
    <text x="110" y="10" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">Triangular Support: 0 &lt; y &lt; x &lt; 1</text>
    <line x1="25" y1="130" x2="210" y2="130" stroke="#475569" stroke-width="1.3"/>
    <line x1="25" y1="130" x2="25" y2="20" stroke="#475569" stroke-width="1.3"/>
    <polygon points="25,130 175,130 175,30" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
    <!-- Vertical slice -->
    <line x1="120" y1="130" x2="120" y2="67" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
    <circle cx="120" cy="67" r="3" fill="#dc2626"/>
    <text x="126" y="100" fill="#b91c1c" font-size="10">y: 0 to x</text>
    <text x="175" y="144" text-anchor="middle" fill="#334155" font-size="10">1</text>
    <text x="15" y="34" text-anchor="end" fill="#334155" font-size="10">1</text>
    <text x="206" y="143" fill="#475569" font-size="10">x</text>
    <text x="16" y="23" fill="#475569" font-size="10">y</text>
    <text x="80" y="65" fill="#1d4ed8" font-size="10" font-weight="600">y = x</text>
    <text x="115" y="146" text-anchor="middle" fill="#475569" font-size="9.5">Non-product → Dependent!</text>
  </g>
  <!-- Right panel: Probability P(X > 5Y) region -->
  <g transform="translate(360,15)">
    <text x="125" y="10" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">Slicing Event: P(X &gt; 5Y) inside 0 &lt; y &lt; x &lt; 1</text>
    <line x1="25" y1="130" x2="210" y2="130" stroke="#475569" stroke-width="1.3"/>
    <line x1="25" y1="130" x2="25" y2="20" stroke="#475569" stroke-width="1.3"/>
    <polygon points="25,130 175,130 175,30" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.3"/>
    <polygon points="25,130 175,130 175,110" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.6"/>
    <text x="118" y="124" fill="#15803d" font-size="9.5" font-weight="700">0 &lt; y &lt; x/5</text>
    <text x="175" y="144" text-anchor="middle" fill="#334155" font-size="10">1</text>
    <text x="15" y="34" text-anchor="end" fill="#334155" font-size="10">1</text>
    <text x="180" y="110" fill="#15803d" font-size="9.5">y = x/5</text>
    <text x="115" y="146" text-anchor="middle" fill="#475569" font-size="9.5">Integrate z from 0 to y, then y from 0 to x/5</text>
  </g>
</svg><div class="cap">Support-region sketching prevents limit errors. Triangular or coupled supports immediately rule out independence.</div></div>

${key('If $f(x,y) = x e^{-x(y+1)}$ for $x>0, y>0$, factor it as $f_X(x) f_{Y|X}(y|x) = (e^{-x}) \\cdot (x e^{-xy})$. Instantly you recognize $X \\sim \\mathrm{Exp}(1)$ and $Y \\mid X=x \\sim \\mathrm{Exp}(x)$ — zero integration needed!')}
${trap('For a constant-density or separable density on a <strong>non-rectangular</strong> region (like $0 < y < x < 1$ or $x^2 + y^2 \\le 1$), $X$ and $Y$ are <strong>never</strong> independent even if $f(x,y)$ factors algebraically.')}

<h3 data-sec="Covariance, Correlation & Joint MGF">2. Covariance, Correlation &amp; Joint MGF</h3>
${C('Covariance measures linear association between $X$ and $Y$; correlation $\\rho$ standardizes it to $[-1, 1]$. The joint MGF $M_{X,Y}(s,t) = E[e^{sX+tY}]$ generates all joint moments and immediately certifies independence.')}

${bento(
  span(6, F('Covariance', '$\\operatorname{Cov}(X,Y) = E(XY) - E(X)E(Y)$', 'bilinear, symmetric')),
  span(6, F('Correlation Coefficient', '$\\rho_{X,Y} = \\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X \\sigma_Y} \\in [-1, 1]$', 'scale &amp; shift invariant (up to sign)')),
  span(6, F('Variance of Sum', '$\\operatorname{Var}(aX+bY) = a^2\\operatorname{Var}(X)+b^2\\operatorname{Var}(Y)+2ab\\operatorname{Cov}(X,Y)$', 'generalizes to $\\sum a_i^2 \\sigma_i^2 + 2\\sum_{i<j} a_i a_j \\operatorname{Cov}(X_i,X_j)$')),
  span(6, F('Joint MGF &amp; Moments', '$M_{X,Y}(s,t) = E[e^{sX+tY}]$, &nbsp; $E[X^r Y^k] = \\left.\\frac{\\partial^{r+k}M}{\\partial s^r \\partial t^k}\\right|_{s=t=0}$', 'exists in a neighborhood of $(0,0)$')),
)}

<div class="fig"><svg id="jmv-cov" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Panel 1: rho = +1 -->
  <g transform="translate(15,12)">
    <rect x="0" y="0" width="145" height="105" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="25" y1="85" x2="120" y2="22" stroke="#2563eb" stroke-width="2"/>
    <circle cx="38" cy="76" r="3" fill="#2563eb"/><circle cx="56" cy="64" r="3" fill="#2563eb"/>
    <circle cx="74" cy="52" r="3" fill="#2563eb"/><circle cx="92" cy="40" r="3" fill="#2563eb"/><circle cx="110" cy="29" r="3" fill="#2563eb"/>
    <text x="72" y="100" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">ρ = +1 (exact linear)</text>
  </g>
  <!-- Panel 2: rho = 0 independent -->
  <g transform="translate(182,12)">
    <rect x="0" y="0" width="145" height="105" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <circle cx="42" cy="35" r="3" fill="#64748b"/><circle cx="62" cy="68" r="3" fill="#64748b"/><circle cx="78" cy="42" r="3" fill="#64748b"/>
    <circle cx="98" cy="62" r="3" fill="#64748b"/><circle cx="55" cy="50" r="3" fill="#64748b"/><circle cx="88" cy="28" r="3" fill="#64748b"/>
    <circle cx="112" cy="46" r="3" fill="#64748b"/><circle cx="45" cy="72" r="3" fill="#64748b"/><circle cx="72" cy="78" r="3" fill="#64748b"/>
    <text x="72" y="100" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">ρ = 0 (uncorrelated)</text>
  </g>
  <!-- Panel 3: rho = 0 dependent (parabola) -->
  <g transform="translate(349,12)">
    <rect x="0" y="0" width="145" height="105" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
    <path d="M 30 30 Q 72 110 115 30" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/>
    <circle cx="34" cy="37" r="3" fill="#dc2626"/><circle cx="50" cy="60" r="3" fill="#dc2626"/><circle cx="72" cy="70" r="3" fill="#dc2626"/>
    <circle cx="94" cy="60" r="3" fill="#dc2626"/><circle cx="110" cy="37" r="3" fill="#dc2626"/>
    <text x="72" y="100" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="700">ρ = 0, Y = X² (dependent!)</text>
  </g>
  <!-- Panel 4: rho = -1 -->
  <g transform="translate(516,12)">
    <rect x="0" y="0" width="145" height="105" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="25" y1="22" x2="120" y2="85" stroke="#0f766e" stroke-width="2"/>
    <circle cx="38" cy="31" r="3" fill="#0f766e"/><circle cx="56" cy="43" r="3" fill="#0f766e"/>
    <circle cx="74" cy="55" r="3" fill="#0f766e"/><circle cx="92" cy="67" r="3" fill="#0f766e"/><circle cx="110" cy="78" r="3" fill="#0f766e"/>
    <text x="72" y="100" text-anchor="middle" fill="#1e293b" font-size="10.5" font-weight="700">ρ = −1 (exact negative)</text>
  </g>
</svg><div class="cap">Uncorrelated (ρ = 0) only rules out linear dependence. For symmetric X around 0 and Y = X², Cov(X,Y) = 0 yet X and Y are strictly dependent.</div></div>

${T(['Property', 'Rule / Formula', 'JAM MS Note'], [
  ['Cauchy–Schwarz', '$|E(XY)| \\le \\sqrt{E(X^2)E(Y^2)}$', 'Equality iff $P(Y = cX) = 1$'],
  ['Bilinearity', '$\\operatorname{Cov}(aX+b, cY+d) = ac\\operatorname{Cov}(X,Y)$', 'Additive constants vanish'],
  ['MGF Independence', '$X \\perp Y \\iff M_{X,Y}(s,t) = M_X(s)M_Y(t)$', 'Check for all $(s,t)$ near $(0,0)$'],
  ['MGF Marginal', '$M_X(s) = M_{X,Y}(s, 0)$, &nbsp; $M_Y(t) = M_{X,Y}(0, t)$', 'Set the other parameter to 0'],
  ['Linear Combo MGF', '$M_{aX+bY}(t) = M_{X,Y}(at, bt)$', 'Gives $M_{X+Y}(t) = M_{X,Y}(t,t)$'],
])}

${trap('<strong>Zero covariance ≠ independence</strong> in general! It implies independence <em>only</em> for special cases such as <strong>jointly bivariate normal</strong> random variables (or binary/Bernoulli pairs).')}

<h3 data-sec="Conditional Expectation & Variance">3. Conditional Expectation &amp; Variance</h3>
${C('The conditional expectation $E(Y \\mid X)$ is a <em>random variable</em> (a function of $X$) that serves as the best mean-square predictor of $Y$ given $X$. Iterated expectation and variance decomposition turn hard marginal calculations into two easy lines.')}

${bento(
  span(6, F('Law of Total Expectation (Tower)', '$E(Y) = E\\big[E(Y \\mid X)\\big]$', 'also $P(A) = E[P(A \\mid X)]$')),
  span(6, F('Law of Total Variance (Eve’s Law)', '$\\operatorname{Var}(Y) = E\\big[\\operatorname{Var}(Y \\mid X)\\big] + \\operatorname{Var}\\big(E(Y \\mid X)\\big)$', 'mean of cond. var + var of cond. mean')),
  span(6, F('Taking Out What Is Known', '$E[g(X)Y \\mid X] = g(X)\\,E[Y \\mid X]$', 'treat functions of $X$ as constants')),
  span(6, F('Conditional Covariance', '$\\operatorname{Cov}(X,Y) = E[X\\,E(Y\\mid X)] - E(X)E[E(Y\\mid X)]$', 'fast for hierarchical models')),
)}

${DERIVE('Common Hierarchical Pair: Beta-Binomial (JAM 2025 Q19)', [
  'Given $Y \\sim U(0,1) = \\mathrm{Beta}(1,1)$ and $X \\mid Y=y \\sim \\mathrm{Bin}(n, y)$.',
  '$E(X) = E[E(X\\mid Y)] = E[nY] = n/2$.',
  '$\\operatorname{Var}(X) = E[nY(1-Y)] + \\operatorname{Var}(nY) = n(\\frac{1}{2}-\\frac{1}{3}) + \\frac{n^2}{12} = \\frac{n(n+2)}{12}$.',
  'For marginal PMF: $P(X=k) = \\int_0^1 \\binom{n}{k} y^k (1-y)^{n-k} dy = \\binom{n}{k} B(k+1, n-k+1) = \\frac{1}{n+1}$ (discrete uniform on $\\{0,1,\\dots,n\\}$!).',
])}

${key('For $Y \\sim U(0,1)$ and $X \\mid Y=y \\sim \\mathrm{Bin}(n,y)$, the unconditional distribution of $X$ is <strong>Discrete Uniform on $\\{0,1,\\dots,n\\}$</strong>. So any event probability is just (count of favorable values) / $(n+1)$!')}

<h3 data-sec="Bivariate Normal & Multinomial Distributions">4. Bivariate Normal &amp; Multinomial Distributions</h3>
${C('Two named multivariate families appear repeatedly in JAM MS: the <strong>Bivariate Normal</strong> $N_2(\\mu_1, \\mu_2, \\sigma_1^2, \\sigma_2^2, \\rho)$ and the <strong>Multinomial</strong> $\\mathrm{Mult}_k(n; p_1, \\dots, p_k)$. Memorize their marginals, conditionals, and covariances cold.')}

${bento(
  span(12, F('Bivariate Normal Conditional Distribution', '$Y \\mid (X = x) \\sim N\\!\\left(\\mu_2 + \\rho\\frac{\\sigma_2}{\\sigma_1}(x - \\mu_1),\\; \\sigma_2^2(1 - \\rho^2)\\right)$', 'conditional variance is free of $x$!')),
  span(6, F('Multinomial Marginal', '$X_i \\sim \\mathrm{Bin}(n, p_i)$, &nbsp; $E(X_i) = np_i$', '$\operatorname{Var}(X_i) = np_i(1-p_i)$')),
  span(6, F('Multinomial Covariance', '$\\operatorname{Cov}(X_i, X_j) = -n p_i p_j$ &nbsp; ($i \\ne j$)', 'always negative; $\\rho_{ij} = -\\sqrt{\\frac{p_i p_j}{(1-p_i)(1-p_j)}}$')),
  span(12, F('Multinomial Joint MGF', '$M_{X_1,\\dots,X_{k-1}}(t_1,\\dots,t_{k-1}) = \\left(p_k + p_1 e^{t_1} + \\dots + p_{k-1} e^{t_{k-1}}\\right)^n$', 'read $n$ and $p_i$ straight from the MGF!')),
)}

<div class="fig"><svg id="jmv-bvn" viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Axes -->
  <line x1="60" y1="145" x2="380" y2="145" stroke="#475569" stroke-width="1.3"/>
  <line x1="60" y1="145" x2="60" y2="18" stroke="#475569" stroke-width="1.3"/>
  <!-- Elliptical contours -->
  <g transform="translate(215,82) rotate(-25)">
    <ellipse cx="0" cy="0" rx="108" ry="44" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
    <ellipse cx="0" cy="0" rx="74" ry="30" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.4"/>
    <ellipse cx="0" cy="0" rx="38" ry="16" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
  </g>
  <!-- Regression line E(Y|X) -->
  <line x1="100" y1="130" x2="335" y2="34" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="338" y="32" fill="#dc2626" font-size="10.5" font-weight="700">E(Y|X=x)</text>
  <!-- Slice at x = x0 -->
  <line x1="270" y1="145" x2="270" y2="20" stroke="#16a34a" stroke-width="1.8"/>
  <text x="270" y="159" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">x₀</text>
  <text x="385" y="149" fill="#475569" font-size="11">x</text>
  <text x="50" y="24" fill="#475569" font-size="11">y</text>
  <text x="215" y="169" text-anchor="middle" fill="#475569" font-size="10">Constant-density ellipses of BVN (ρ &gt; 0)</text>

  <!-- Right panel: conditional bell curve along slice x = x0 -->
  <g transform="translate(430,15)">
    <rect x="0" y="0" width="225" height="145" rx="8" fill="#f0fdf4" stroke="#86efac"/>
    <text x="112" y="20" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Slice Y | X = x₀</text>
    <line x1="20" y1="115" x2="205" y2="115" stroke="#16a34a" stroke-width="1.2"/>
    <path d="M 28 114 C 55 114 78 38 112 38 C 146 38 170 114 198 114" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>
    <line x1="112" y1="38" x2="112" y2="115" stroke="#15803d" stroke-width="1.2" stroke-dasharray="3,2"/>
    <text x="112" y="129" text-anchor="middle" fill="#166534" font-size="9.5">μ₂ + ρ(σ₂/σ₁)(x₀ − μ₁)</text>
    <text x="112" y="140" text-anchor="middle" fill="#475569" font-size="9">Var = σ₂²(1 − ρ²)</text>
  </g>
</svg><div class="cap">Every vertical slice of a bivariate normal is a univariate normal with linear mean and constant variance σ₂²(1 − ρ²).</div></div>

${T(['Fact about $(X,Y) \\sim N_2$', 'Exact Result'], [
  ['Marginals', '$X \\sim N(\\mu_1, \\sigma_1^2)$, &nbsp; $Y \\sim N(\\mu_2, \\sigma_2^2)$'],
  ['Linear combination', '$aX + bY \\sim N\\big(a\\mu_1+b\\mu_2,\\; a^2\\sigma_1^2+b^2\\sigma_2^2+2ab\\rho\\sigma_1\\sigma_2\\big)$'],
  ['Independence', '$X \\perp Y \\iff \\rho = 0$ (unique property of joint normality)'],
  ['Residual orthogonality', '$X$ and $Y - E(Y\\mid X)$ are independent normals'],
  ['Conditional for Multinomial', '$X_i \\mid (X_j = k) \\sim \\mathrm{Bin}\\!\\left(n-k,\\; \\frac{p_i}{1-p_j}\\right)$'],
])}

${trap('Marginal normality of $X$ and $Y$ does <strong>NOT</strong> imply $(X,Y)$ is bivariate normal! Classic counterexample: $X \\sim N(0,1)$ and $Y = \\varepsilon X$ where $\\varepsilon = \\pm 1$ with prob $1/2$. Both are $N(0,1)$ and $\\rho = 0$, yet $P(|X|=|Y|)=1$.')}

<h3 data-sec="Transformations & Jacobians">5. Transformations &amp; Jacobians</h3>
${C('For a one-to-one differentiable map $(u, v) = g(x, y)$ with inverse $(x, y) = h(u, v)$, the joint PDF of $(U, V)$ multiplies the original PDF by the absolute value of the Jacobian determinant $|J|$.')}

${bento(
  span(12, F('2D Change of Variables', '$f_{U,V}(u,v) = f_{X,Y}\\big(x(u,v),\\, y(u,v)\\big)\\cdot \\left|\\det\\begin{pmatrix}\\partial x/\\partial u &amp; \\partial x/\\partial v\\\\ \\partial y/\\partial u &amp; \\partial y/\\partial v\\end{pmatrix}\\right|$', 'defined on transformed support $\\mathcal{V}$')),
  span(6, F('Sum Convolution ($U = X+Y$)', '$f_U(u) = \\int_{-\\infty}^{\\infty} f_{X,Y}(x,\\, u-x)\\,dx$', 'for $X \\perp Y$: $\\int f_X(x)f_Y(u-x)\\,dx$')),
  span(6, F('Ratio ($U = X/Y$)', '$f_U(u) = \\int_{-\\infty}^{\\infty} |y|\\, f_{X,Y}(uy,\\, y)\\,dy$', 'use $V = Y \\implies |J| = |v|$')),
)}

<div class="fig"><svg id="jmv-jac" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jmv-jarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#6b21a8"/>
    </marker>
  </defs>
  <!-- Left domain -->
  <rect x="40" y="25" width="175" height="90" rx="8" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="127" y="17" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700">(x, y) Domain S</text>
  <rect x="92" y="48" width="44" height="44" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="114" y="74" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">dx dy</text>

  <!-- Arrow -->
  <line x1="230" y1="70" x2="365" y2="70" stroke="#6b21a8" stroke-width="2" marker-end="url(#jmv-jarr)"/>
  <text x="297" y="58" text-anchor="middle" fill="#6b21a8" font-size="11" font-weight="700">(u, v) = g(x, y)</text>
  <text x="297" y="88" text-anchor="middle" fill="#475569" font-size="10">Area scales by |J|</text>

  <!-- Right domain -->
  <rect x="382" y="25" width="255" height="90" rx="8" fill="#faf5ff" stroke="#c084fc"/>
  <text x="510" y="17" text-anchor="middle" fill="#6b21a8" font-size="11.5" font-weight="700">(u, v) Domain V</text>
  <polygon points="462,88 538,88 564,45 488,45" fill="#e9d5ff" stroke="#7e22ce" stroke-width="1.6"/>
  <text x="512" y="71" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">du dv = |J⁻¹| dx dy</text>
</svg><div class="cap">The Jacobian |J| converts infinitesimal area in (x,y) to (u,v) so total probability remains 1.</div></div>

${STEPS('Standard 4-Step Jacobian Workflow', [
  'Augment a 1D transform $U = g_1(X,Y)$ with a convenient dummy variable $V$ (e.g., $V = X$ or $V = Y$).',
  'Invert the map to get $x = x(u,v)$ and $y = y(u,v)$, and compute $|J| = |\\partial(x,y)/\\partial(u,v)|$.',
  '<strong>Translate every inequality</strong> of the original support into the new $(u,v)$ domain.',
  'Multiply $f_{X,Y}(x(u,v), y(u,v)) \\cdot |J|$ and integrate out the dummy variable $v$ to get $f_U(u)$.',
])}

<h3 data-sec="Order Statistics">6. Order Statistics</h3>
${C('Let $X_1, \\dots, X_n$ be i.i.d. continuous random variables with PDF $f(x)$ and CDF $F(x)$. Sorting them yields the order statistics $X_{(1)} \\le X_{(2)} \\le \\dots \\le X_{(n)}$, where $X_{(1)} = \\min$ and $X_{(n)} = \\max$.')}

${bento(
  span(6, F('Minimum $X_{(1)}$', '$F_{(1)}(x) = 1 - [1 - F(x)]^n$', '$f_{(1)}(x) = n[1-F(x)]^{n-1}f(x)$')),
  span(6, F('Maximum $X_{(n)}$', '$F_{(n)}(x) = [F(x)]^n$', '$f_{(n)}(x) = n[F(x)]^{n-1}f(x)$')),
  span(12, F('$k$-th Order Statistic PDF', '$f_{(k)}(x) = \\frac{n!}{(k-1)!(n-k)!}\\,[F(x)]^{k-1}[1-F(x)]^{n-k}f(x)$', 'for $X_i \\overset{\\text{iid}}{\\sim} U(0,1)$: $X_{(k)} \\sim \\mathrm{Beta}(k,\\, n-k+1)$')),
  span(12, F('Joint PDF of $(X_{(i)}, X_{(j)})$, $i < j$', '$f_{(i),(j)}(x,y) = \\frac{n!}{(i-1)!(j-i-1)!(n-j)!} F(x)^{i-1}[F(y)-F(x)]^{j-i-1}[1-F(y)]^{n-j} f(x)f(y)$', 'for $x < y$')),
)}

<div class="fig"><svg id="jmv-order" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <line x1="65" y1="108" x2="620" y2="108" stroke="#475569" stroke-width="1.4"/>
  <line x1="65" y1="108" x2="65" y2="18" stroke="#475569" stroke-width="1.4"/>
  <!-- X(1) ~ Beta(1,4) decreasing -->
  <path d="M 65 26 C 140 55 260 96 600 107" fill="none" stroke="#dc2626" stroke-width="2.1"/>
  <text x="115" y="34" fill="#dc2626" font-size="10.5" font-weight="700">X(1) ~ Beta(1,4)</text>
  <!-- X(2) ~ Beta(2,3) -->
  <path d="M 65 108 C 140 30 225 42 360 88 C 460 105 540 107 600 108" fill="none" stroke="#2563eb" stroke-width="2.1"/>
  <text x="235" y="42" fill="#2563eb" font-size="10.5" font-weight="700">X(2) ~ Beta(2,3)</text>
  <!-- X(4) ~ Beta(4,1) increasing -->
  <path d="M 65 107 C 405 96 525 55 600 26" fill="none" stroke="#16a34a" stroke-width="2.1"/>
  <text x="515" y="34" fill="#16a34a" font-size="10.5" font-weight="700">X(4) ~ Beta(4,1)</text>
  <text x="65" y="124" text-anchor="middle" fill="#334155" font-size="10">0</text>
  <text x="332" y="124" text-anchor="middle" fill="#334155" font-size="10">0.5</text>
  <text x="600" y="124" text-anchor="middle" fill="#334155" font-size="10">1</text>
  <text x="342" y="136" text-anchor="middle" fill="#64748b" font-size="9.5">For n = 4 i.i.d. U(0,1) variables, E[X(k)] = k/(n+1) = k/5</text>
</svg><div class="cap">PDF shapes of order statistics for n = 4 i.i.d. Uniform(0,1) samples. Note the symmetry between min X(1) and max X(4).</div></div>

${key('<strong>Shortcut for $\\mathrm{Exp}(\\lambda)$ minimum:</strong> If $X_1,\\dots,X_n \\overset{\\text{iid}}{\\sim} \\mathrm{Exp}(\\lambda)$, then $\\min(X_1,\\dots,X_n) \\sim \\mathrm{Exp}(n\\lambda)$. For $U(0,1)$ sample range $R = X_{(n)} - X_{(1)} \\sim \\mathrm{Beta}(n-1, 2)$, so $E(R) = \\frac{n-1}{n+1}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. JAM MS 2026 Q46 — Bivariate Normal Conditional Probability [NAT]',
  'Let $(X,Y) \\sim N_2(2, 10, 9, 25, \\rho)$ with $\\rho > 0$. If $P(4 < Y < 16 \\mid X = 2) = 0.8664$, find $\\rho$. [Given $\\Phi(1.5) = 0.9332$.]',
  'Since $X = 2 = \\mu_1$, the conditional distribution is $Y \\mid X=2 \\sim N\\big(10,\\; 25(1-\\rho^2)\\big)$.<br/>' +
  '$P(4 < Y < 16 \\mid X=2) = P\\!\\left(|Z| < \\frac{6}{5\\sqrt{1-\\rho^2}}\\right) = 2\\Phi\\!\\left(\\frac{6}{5\\sqrt{1-\\rho^2}}\\right) - 1 = 0.8664$.<br/>' +
  'Thus $\\Phi\\!\\left(\\frac{6}{5\\sqrt{1-\\rho^2}}\\right) = 0.9332 = \\Phi(1.5) \\implies \\frac{6}{5\\sqrt{1-\\rho^2}} = 1.5 \\implies \\sqrt{1-\\rho^2} = 0.8 \\implies \\rho = \\mathbf{0.60}$.')}

${ex('2. JAM MS 2026 Q06 — Uncorrelated Linear Combinations [MCQ]',
  'Let $\\operatorname{Var}(X) = \\operatorname{Var}(Y) = 1$ and $\\operatorname{Cov}(X,Y) = -0.5$. For what value of $b$ are $U = bX + Y$ and $V = X + bY$ uncorrelated?',
  '$\\operatorname{Cov}(U,V) = b\\operatorname{Var}(X) + b\\operatorname{Var}(Y) + (b^2+1)\\operatorname{Cov}(X,Y) = 2b - 0.5(b^2+1) = 0$.<br/>' +
  'Multiply by $-2$: $b^2 - 4b + 1 = 0 \\implies b = \\mathbf{2 \\pm \\sqrt{3}}$.')}

${ex('3. JAM MS 2025 Q48 — 3D Support Slicing [NAT]',
  'Let $f(x,y,z) = \\frac{1}{xy}$ for $0 < z < y < x < 1$, and $0$ otherwise. Find $P(X > 5Y)$.',
  '$P(X > 5Y) = \\int_0^1 \\int_0^{x/5} \\int_0^y \\frac{1}{xy}\\,dz\\,dy\\,dx = \\int_0^1 \\int_0^{x/5} \\frac{1}{x}\\,dy\\,dx = \\int_0^1 \\frac{1}{5}\\,dx = \\mathbf{0.20}$.')}

${ex('4. JAM MS 2025 Q34 — Reading a Multinomial Joint MGF [MSQ]',
  'The joint MGF of $(X,Y)$ is $M_{X,Y}(s,t) = \\left(\\frac{1}{4} + \\frac{1}{2}e^s + \\frac{1}{4}e^t\\right)^2$. Find the distribution, $E(X)$, $\\operatorname{Cov}(X,Y)$, and $P(X+Y \\le 1)$.',
  'Recognize $\\mathrm{Multinomial}(n=2;\\, p_X=\\frac{1}{2},\\, p_Y=\\frac{1}{4},\\, p_0=\\frac{1}{4})$.<br/>' +
  'Hence $E(X) = 2(\\frac{1}{2}) = 1$, $\\operatorname{Cov}(X,Y) = -2(\\frac{1}{2})(\\frac{1}{4}) = -\\frac{1}{4}$, and $P(X+Y \\le 1) = 1 - P(X+Y=2) = 1 - (\\frac{3}{4})^2 = \\frac{7}{16}$.')}

${ex('5. JAM MS 2025 Q19 — Beta–Binomial Shortcut [MCQ]',
  'Suppose $Y \\sim U(0,1)$ and $X \\mid Y=y \\sim \\mathrm{Bin}(6, y)$. Find $P(X+1 \\text{ is even})$.',
  'Unconditionally, $X \\sim \\mathrm{Discrete\\ Uniform}\\{0,1,2,3,4,5,6\\}$ (7 equally likely values).<br/>' +
  '$X+1$ is even $\\iff X \\in \\{1, 3, 5\\}$ (3 values). Thus $P(X+1 \\text{ is even}) = \\mathbf{\\frac{3}{7}}$.')}

${ex('6. JAM MS 2025 Q60 — Bivariate Normal Higher Moment [NAT]',
  'Suppose $(X,Y) \\sim N_2(3, 0, 4, 1, 0.5)$. Find $4\\operatorname{Cov}(X+Y, Y^3)$.',
  'Write $X = E(X\\mid Y) + \\varepsilon$, where $E(X\\mid Y) = 3 + 0.5\\cdot\\frac{2}{1}\\cdot Y = 3 + Y$, and $\\varepsilon \\perp Y$.<br/>' +
  'So $\\operatorname{Cov}(X+Y, Y^3) = \\operatorname{Cov}(3 + 2Y + \\varepsilon, Y^3) = 2\\operatorname{Cov}(Y, Y^3) = 2E(Y^4) = 2(3) = 6$.<br/>' +
  'Therefore $4\\operatorname{Cov}(X+Y, Y^3) = 4 \\times 6 = \\mathbf{24}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM MS exam', [
  'Always sketch the support $S$ before integrating; non-rectangular support means <strong>dependent</strong> variables.',
  'Check if $f(x,y)$ splits immediately into a known marginal $\\times$ known conditional (saves 3+ minutes per question).',
  'For $Y \\sim U(0,1)$ and $X\\mid Y=y \\sim \\mathrm{Bin}(n,y)$, $X$ is Discrete Uniform on $\\{0,1,\\dots,n\\}$.',
  'In BVN $N_2$, use $X = \\mu_1 + \\rho\\frac{\\sigma_1}{\\sigma_2}(Y-\\mu_2) + \\varepsilon$ with $\\varepsilon \\perp Y$ for all covariance/moment questions.',
  'In Multinomial MGF $(p_0 + p_1 e^s + p_2 e^t)^n$, remember $\\operatorname{Cov}(X_1, X_2) = -np_1 p_2$ (negative!).',
  'Never forget the absolute value of the Jacobian $|J|$ and always rewrite <strong>every</strong> inequality in terms of $(u,v)$.',
])}

{{CTA}}`
