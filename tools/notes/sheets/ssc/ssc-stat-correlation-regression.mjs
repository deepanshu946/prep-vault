import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Paper-II (JSO) revision for correlation, rank correlation, concurrent deviation, regression lines, partial & multiple correlation.',
  refs: ['S.C. Gupta & V.K. Kapoor — Fundamentals of Mathematical Statistics', 'SSC CGL Tier-II Paper-II PYQs 2017–2026'],
  scope: 'correlation, rank-correlation, regression-lines',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '74 total (63 correlation, 5 rank correlation, 6 regression lines)'],
  ['Focus', 'Pearson r properties, Spearman ρ & ties, regression coefficients, angle between lines, R² & partial r'],
  ['Traps', 'Sign of r = sign of both b_yx and b_xy; independence ≠ zero correlation in general; b_yx · b_xy ≤ 1'],
])}

${MAP('Correlation & Regression Concept Map', `<svg viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map for correlation and regression">
  <defs>
    <marker id="cr-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="46" width="124" height="40" rx="8" fill="#0f172a"/>
  <text x="70" y="63" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">Bivariate Data</text>
  <text x="70" y="77" text-anchor="middle" fill="#cbd5e1" font-size="9">(X, Y) &amp; Cov(X, Y)</text>

  <line x1="132" y1="60" x2="176" y2="30" stroke="#475569" stroke-width="1.5" marker-end="url(#cr-map-arr)"/>
  <line x1="132" y1="72" x2="176" y2="102" stroke="#475569" stroke-width="1.5" marker-end="url(#cr-map-arr)"/>

  <rect x="178" y="10" width="144" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="250" y="27" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Correlation</text>
  <text x="250" y="41" text-anchor="middle" fill="#1e40af" font-size="9">Direction &amp; strength</text>

  <rect x="178" y="82" width="144" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="250" y="99" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">Regression</text>
  <text x="250" y="113" text-anchor="middle" fill="#166534" font-size="9">Two prediction lines</text>

  <line x1="322" y1="30" x2="366" y2="22" stroke="#475569" stroke-width="1.3" marker-end="url(#cr-map-arr)"/>
  <line x1="322" y1="30" x2="366" y2="54" stroke="#475569" stroke-width="1.3" marker-end="url(#cr-map-arr)"/>
  <line x1="322" y1="102" x2="366" y2="88" stroke="#475569" stroke-width="1.3" marker-end="url(#cr-map-arr)"/>
  <line x1="322" y1="102" x2="366" y2="116" stroke="#475569" stroke-width="1.3" marker-end="url(#cr-map-arr)"/>

  <rect x="368" y="6" width="142" height="28" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="439" y="24" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Pearson r &amp; Partial r</text>

  <rect x="368" y="40" width="142" height="28" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="439" y="58" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Spearman ρ &amp; Conc. Dev.</text>

  <rect x="368" y="74" width="142" height="28" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="439" y="92" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Slopes b(yx) &amp; b(xy)</text>

  <rect x="368" y="106" width="142" height="24" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
  <text x="439" y="122" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="600">Angle θ &amp; Residuals</text>

  <line x1="510" y1="20" x2="546" y2="56" stroke="#475569" stroke-width="1.3" marker-end="url(#cr-map-arr)"/>
  <line x1="510" y1="88" x2="546" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#cr-map-arr)"/>

  <rect x="548" y="44" width="124" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="610" y="63" text-anchor="middle" fill="#78350f" font-size="11" font-weight="700">Linkage</text>
  <text x="610" y="77" text-anchor="middle" fill="#92400e" font-size="9">r² = b(yx) · b(xy) = R²</text>
</svg>`, 'Big-picture linkage from bivariate covariance to correlation measures and least-squares regression lines.')}

<h3 data-sec="Scatter Diagram &amp; Karl Pearson's r">1. Scatter Diagram &amp; Karl Pearson's r</h3>
${C('<strong>Karl Pearson’s product-moment correlation coefficient</strong> $r$ measures the strength and direction of <em>linear</em> association between two quantitative variables $X$ and $Y$. It is a pure number bounded by $[-1, 1]$ and is <strong>independent of change of origin and scale</strong>.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scatter plots for r=+1, r=0, and r=-1">
  <!-- Panel 1: r = +1 -->
  <g id="cr-sc-pos">
    <rect x="10" y="10" width="206" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="36" y1="112" x2="196" y2="112" stroke="#64748b" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="36" y2="28" stroke="#64748b" stroke-width="1.2"/>
    <line x1="48" y1="102" x2="184" y2="34" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="4 3"/>
    <circle cx="56" cy="98" r="4" fill="#15803d"/>
    <circle cx="84" cy="84" r="4" fill="#15803d"/>
    <circle cx="112" cy="70" r="4" fill="#15803d"/>
    <circle cx="140" cy="56" r="4" fill="#15803d"/>
    <circle cx="168" cy="42" r="4" fill="#15803d"/>
    <text x="113" y="128" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">r = +1 (Perfect Positive)</text>
  </g>
  <!-- Panel 2: r = 0 -->
  <g id="cr-sc-zero">
    <rect x="237" y="10" width="206" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="263" y1="112" x2="423" y2="112" stroke="#64748b" stroke-width="1.2"/>
    <line x1="263" y1="112" x2="263" y2="28" stroke="#64748b" stroke-width="1.2"/>
    <circle cx="286" cy="46" r="4" fill="#64748b"/>
    <circle cx="304" cy="90" r="4" fill="#64748b"/>
    <circle cx="328" cy="60" r="4" fill="#64748b"/>
    <circle cx="344" cy="96" r="4" fill="#64748b"/>
    <circle cx="364" cy="42" r="4" fill="#64748b"/>
    <circle cx="386" cy="78" r="4" fill="#64748b"/>
    <circle cx="404" cy="54" r="4" fill="#64748b"/>
    <text x="340" y="128" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">r = 0 (No Linear Relation)</text>
  </g>
  <!-- Panel 3: r = -1 -->
  <g id="cr-sc-neg">
    <rect x="464" y="10" width="206" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="490" y1="112" x2="650" y2="112" stroke="#64748b" stroke-width="1.2"/>
    <line x1="490" y1="112" x2="490" y2="28" stroke="#64748b" stroke-width="1.2"/>
    <line x1="504" y1="34" x2="636" y2="102" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
    <circle cx="514" cy="39" r="4" fill="#b91c1c"/>
    <circle cx="542" cy="54" r="4" fill="#b91c1c"/>
    <circle cx="570" cy="68" r="4" fill="#b91c1c"/>
    <circle cx="598" cy="83" r="4" fill="#b91c1c"/>
    <circle cx="626" cy="97" r="4" fill="#b91c1c"/>
    <text x="567" y="128" text-anchor="middle" fill="#7f1d1d" font-size="11" font-weight="700">r = −1 (Perfect Negative)</text>
  </g>
</svg>
</div>

${bento(
  span(6, F('Pearson Correlation Coefficient', '$r = \\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X \\sigma_Y} = \\frac{\\sum xy}{\\sqrt{\\sum x^2 \\sum y^2}}$', 'where $x = X - \\bar{X}$, $y = Y - \\bar{Y}$')),
  span(6, F('Linear Transformation Rule', '$r_{aX+b,\\, cY+d} = \\operatorname{sgn}(ac)\\, r_{XY}$', 'origin ($b,d$) has zero effect; sign flips if $ac < 0$'))
)}

${T(
  ['Property', 'Key Fact / Formula', 'SSC Exam Angle'],
  [
    ['Range', '$-1 \\le r \\le 1$', 'If $|r| > 1$, calculation is definitely wrong.'],
    ['Unit-free', 'Pure dimensionless number', 'Does not depend on units of $X$ or $Y$.'],
    ['Symmetry', '$r_{XY} = r_{YX}$', 'Unlike regression coefficients ($b_{yx} \\ne b_{xy}$).'],
    ['Independence', 'Independent $\\Rightarrow r = 0$', 'Converse holds <strong>iff</strong> $(X,Y)$ is <strong>bivariate normal</strong>.'],
    ['Linear equation', '$Y = aX + b$ ($a \\ne 0$)', '$r = +1$ if $a > 0$; $r = -1$ if $a < 0$.'],
  ]
)}

${key('If $X$ and $Y$ are <strong>independent</strong>, then $\\operatorname{Cov}(X,Y) = 0$ and $r = 0$. The converse ($r=0 \\Rightarrow$ independent) is generally <strong>FALSE</strong>, except when $(X,Y)$ follows a <strong>Bivariate Normal Distribution</strong>.')}
${trap('A nonlinear relation like $Y = X^2$ on symmetric data gives $r = 0$ even though $Y$ is perfectly determined by $X$. Pearson $r$ only detects <em>linear</em> association.')}

<h3 data-sec="Spearman's Rank Correlation &amp; Concurrent Deviation">2. Spearman's Rank Correlation &amp; Concurrent Deviation</h3>
${C('When data are qualitative (honesty, beauty, judge rankings) or contain outliers, use <strong>Spearman’s rank correlation</strong> $\\rho$. For quick directional checks between successive observations, use the <strong>concurrent deviation method</strong> $r_c$.')}

${bento(
  span(6, F('Spearman Rank Correlation (no ties)', '$\\rho = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)}$', '$d_i = R_{X_i} - R_{Y_i}$; always $\\sum d_i = 0$')),
  span(6, F('Concurrent Deviation Method', '$r_c = \\pm\\sqrt{\\pm\\frac{2c - n}{n}}$', '$c$ = concurrent signs, $n = N - 1$ pairs'))
)}

${bento(
  span(12, F('Tie Correction Factor (for each tied rank of size $m$)', '$\\text{CF} = \\frac{m(m^2 - 1)}{12}$', 'Add $\\text{CF}$ to $\\sum d_i^2$ inside the numerator of Spearman’s formula.'))
)}

${T(
  ['Method', 'Data Type', 'Key Shortcut / Fact'],
  [
    ['Karl Pearson ($r$)', 'Quantitative (interval/ratio)', 'Most efficient; sensitive to outliers &amp; linearity.'],
    ['Spearman ($\\rho$)', 'Ordinal / Ranks', 'For $n=2$ judges: $\\rho = +1$ (same rank) or $-1$ (opposite rank).'],
    ['Concurrent Dev. ($r_c$)', 'Direction of change only (+/−)', 'Use $+$ sign if $2c - n > 0$, else $-$ inside and outside root.'],
  ]
)}

${key('For Spearman’s $\\rho$ without ties, the maximum possible value of $\\sum d^2$ is $\\frac{n(n^2-1)}{3}$ (exact reverse order, giving $\\rho = -1$) and minimum is $0$ (identical ranks, giving $\\rho = +1$).')}

<h3 data-sec="Regression Lines &amp; Coefficients">3. Regression Lines &amp; Coefficients</h3>
${C('For two variables $X$ and $Y$, there are <strong>always two lines of regression</strong> (minimizing vertical vs. horizontal residuals): <strong>Y on X</strong> (to predict $Y$ from $X$) and <strong>X on Y</strong> (to predict $X$ from $Y$). They <strong>always intersect at the mean point $(\\bar{X}, \\bar{Y})$</strong>.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Intersection of two regression lines at mean point">
  <defs>
    <marker id="cr-ax-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="169" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Axes -->
  <line x1="70" y1="150" x2="380" y2="150" stroke="#475569" stroke-width="1.4" marker-end="url(#cr-ax-arr)"/>
  <line x1="70" y1="150" x2="70" y2="24" stroke="#475569" stroke-width="1.4" marker-end="url(#cr-ax-arr)"/>
  <text x="388" y="154" fill="#334155" font-size="11" font-weight="700">X</text>
  <text x="64" y="20" fill="#334155" font-size="11" font-weight="700">Y</text>

  <!-- Line Y on X (flatter slope) -->
  <line x1="90" y1="126" x2="355" y2="48" stroke="#2563eb" stroke-width="2.2"/>
  <text x="318" y="42" fill="#1d4ed8" font-size="10" font-weight="700">Y on X (slope b yx)</text>

  <!-- Line X on Y (steeper slope) -->
  <line x1="138" y1="142" x2="298" y2="28" stroke="#dc2626" stroke-width="2.2"/>
  <text x="278" y="24" fill="#b91c1c" font-size="10" font-weight="700">X on Y (slope 1/b xy)</text>

  <!-- Intersection point -->
  <line x1="216" y1="89" x2="216" y2="150" stroke="#64748b" stroke-dasharray="3 3"/>
  <line x1="70" y1="89" x2="216" y2="89" stroke="#64748b" stroke-dasharray="3 3"/>
  <circle cx="216" cy="89" r="5" fill="#0f172a" stroke="#f8fafc" stroke-width="1.5"/>
  <text x="216" y="164" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">X̄</text>
  <text x="58" y="93" text-anchor="end" fill="#0f172a" font-size="10" font-weight="700">Ȳ</text>
  <text x="226" y="84" fill="#0f172a" font-size="10" font-weight="700">(X̄, Ȳ)</text>

  <!-- Angle arc -->
  <path d="M 244 81 A 29 29 0 0 0 238 71" fill="none" stroke="#d97706" stroke-width="2"/>
  <text x="252" y="76" fill="#b45309" font-size="10" font-weight="700">θ</text>

  <!-- Right summary panel -->
  <rect x="422" y="26" width="234" height="132" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="438" y="48" fill="#0f172a" font-size="11" font-weight="700">Angle θ between the two lines:</text>
  <text x="438" y="70" fill="#1e3a8a" font-size="10">• r = 0  →  θ = 90° (perpendicular)</text>
  <text x="438" y="90" fill="#14532d" font-size="10">• r = ±1 →  θ = 0° (coincident)</text>
  <text x="438" y="110" fill="#7c2d12" font-size="10">• Larger |r| → smaller acute angle θ</text>
  <text x="438" y="132" fill="#334155" font-size="10">• Both lines pass through (X̄, Ȳ)</text>
  <text x="438" y="148" fill="#334155" font-size="9">• X on Y is steeper when written as Y = f(X)</text>
</svg>
</div>

${bento(
  span(6, F('Line of Y on X', '$Y - \\bar{Y} = b_{yx}(X - \\bar{X})$', '$b_{yx} = r\\frac{\\sigma_Y}{\\sigma_X} = \\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X^2}$')),
  span(6, F('Line of X on Y', '$X - \\bar{X} = b_{xy}(Y - \\bar{Y})$', '$b_{xy} = r\\frac{\\sigma_X}{\\sigma_Y} = \\frac{\\operatorname{Cov}(X,Y)}{\\sigma_Y^2}$'))
)}

${bento(
  span(6, F('Correlation from Slopes', '$r = \\pm\\sqrt{b_{yx}\\cdot b_{xy}}$', 'Sign of $r$ = common sign of $b_{yx}, b_{xy}$')),
  span(6, F('Angle Between Lines', '$\\tan\\theta = \\left|\\frac{1-r^2}{r}\\right|\\frac{\\sigma_X\\sigma_Y}{\\sigma_X^2 + \\sigma_Y^2}$', '$r=0 \\Rightarrow 90^\\circ$; $r=\\pm 1 \\Rightarrow 0^\\circ$'))
)}

${T(
  ['Property', 'Rule', 'Exam Trap to Avoid'],
  [
    ['Sign consistency', '$b_{yx}$, $b_{xy}$, and $r$ share the same sign', 'Opposite signs for $b_{yx}$ and $b_{xy}$ are <strong>impossible</strong>.'],
    ['Product bound', '$0 \\le b_{yx} \\cdot b_{xy} = r^2 \\le 1$', 'If one slope is $>1$, the other <strong>must</strong> be $<1$.'],
    ['AM–GM inequality', '$|r| = \\sqrt{b_{yx}b_{xy}} \\le \\frac{|b_{yx}|+|b_{xy}|}{2}$', 'AM of slopes $\\ge |r|$.'],
    ['Origin &amp; Scale', 'Independent of <strong>origin</strong> only', 'Affected by <strong>scale</strong>: $b_{uv} = \\frac{h}{k} b_{yx}$.'],
  ]
)}

${trap('<strong>Identifying the right line:</strong> Given two arbitrary lines $a_1 x + b_1 y = c_1$ and $a_2 x + b_2 y = c_2$, assume one is Y on X and the other is X on Y. Compute $b_{yx} \\cdot b_{xy}$. If it is $\\le 1$, your choice is correct; if $> 1$, <strong>swap</strong> the two lines!')}

<h3 data-sec="Coefficient of Determination, Residuals &amp; Partial Correlation">4. Coefficient of Determination, Residuals &amp; Partial Correlation</h3>
${C('The <strong>coefficient of determination</strong> $R^2$ measures the proportion of total variance in $Y$ explained by the regression model. A fitted model is judged <strong>adequate</strong> when the residual plot shows <strong>random scatter</strong> with no pattern around zero.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Adequate vs inadequate residual plots">
  <!-- Good residual plot -->
  <rect x="10" y="10" width="320" height="100" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <line x1="28" y1="60" x2="310" y2="60" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="52" cy="44" r="3.5" fill="#15803d"/>
  <circle cx="84" cy="76" r="3.5" fill="#15803d"/>
  <circle cx="118" cy="52" r="3.5" fill="#15803d"/>
  <circle cx="152" cy="72" r="3.5" fill="#15803d"/>
  <circle cx="188" cy="40" r="3.5" fill="#15803d"/>
  <circle cx="224" cy="68" r="3.5" fill="#15803d"/>
  <circle cx="258" cy="48" r="3.5" fill="#15803d"/>
  <circle cx="290" cy="74" r="3.5" fill="#15803d"/>
  <text x="170" y="98" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">Adequate Model: Random scatter around e = 0</text>

  <!-- Bad residual plot -->
  <rect x="350" y="10" width="320" height="100" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <line x1="368" y1="60" x2="650" y2="60" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="392" cy="36" r="3.5" fill="#b91c1c"/>
  <circle cx="426" cy="52" r="3.5" fill="#b91c1c"/>
  <circle cx="460" cy="68" r="3.5" fill="#b91c1c"/>
  <circle cx="496" cy="76" r="3.5" fill="#b91c1c"/>
  <circle cx="534" cy="70" r="3.5" fill="#b91c1c"/>
  <circle cx="570" cy="54" r="3.5" fill="#b91c1c"/>
  <circle cx="606" cy="38" r="3.5" fill="#b91c1c"/>
  <circle cx="634" cy="28" r="3.5" fill="#b91c1c"/>
  <text x="510" y="98" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700">Inadequate Model: Curved / funnel pattern</text>
</svg>
</div>

${bento(
  span(6, F('Coefficient of Determination', '$R^2 = \\frac{\\text{ESS}}{\\text{TSS}} = 1 - \\frac{\\text{RSS}}{\\text{TSS}}$', '$R_{1.23} = 1 \\Rightarrow$ all residuals are <strong>zero</strong>')),
  span(6, F('Partial Correlation Coefficient', '$r_{12.3} = \\frac{r_{12} - r_{13}r_{23}}{\\sqrt{(1-r_{13}^2)(1-r_{23}^2)}}$', 'Removes linear effect of $X_3$'))
)}

${key('<strong>Multiple correlation $R_{1.23}$</strong> lies in $[0, 1]$ (always non-negative!). If $R_{1.23} = 1$, then $\\text{RSS} = 0$, meaning every residual is zero and prediction is exact.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. SSC CGL 2025 — Correlation from two regression lines',
  'If $Y = \\frac{X}{2} + 2$ and $X = \\frac{Y}{8} - 1$ are the regression lines of $Y$ on $X$ and $X$ on $Y$ respectively, find $r$.',
  'From $Y$ on $X$: $b_{yx} = \\frac{1}{2}$. From $X$ on $Y$: $b_{xy} = \\frac{1}{8}$. Both are positive, so $r = +\\sqrt{b_{yx}\\cdot b_{xy}} = +\\sqrt{\\frac{1}{2}\\cdot\\frac{1}{8}} = +\\sqrt{\\frac{1}{16}} = \\mathbf{+0.25}$.'
)}
${ex('2. SSC CGL 2025 — Partial correlation $r_{12.3}$',
  'Given $r_{12} = \\sin^2\\theta$, $r_{13} = \\cos\\theta$, $r_{23} = \\sin\\theta$, find $r_{12.3}$.',
  'Numerator: $r_{12} - r_{13}r_{23} = \\sin^2\\theta - \\cos\\theta\\sin\\theta = \\sin\\theta(\\sin\\theta - \\cos\\theta)$.<br/>Denominator: $\\sqrt{(1-\\cos^2\\theta)(1-\\sin^2\\theta)} = \\sqrt{\\sin^2\\theta\\cos^2\\theta} = \\sin\\theta\\cos\\theta$.<br/>Ratio: $r_{12.3} = \\frac{\\sin\\theta - \\cos\\theta}{\\cos\\theta} = \\mathbf{\\tan\\theta - 1}$.'
)}
${ex('3. SSC CGL 2025 — Spearman ρ for two judges, two individuals',
  'Two judges rank only $n = 2$ individuals. What are the possible values of Spearman’s $\\rho$?',
  'With $n=2$, $n(n^2-1) = 6$, so $\\rho = 1 - \\sum d^2$. If rankings match: $d = (0,0) \\Rightarrow \\sum d^2 = 0 \\Rightarrow \\mathbf{\\rho = +1}$. If reversed: $d = (1,-1) \\Rightarrow \\sum d^2 = 2 \\Rightarrow \\mathbf{\\rho = -1}$.'
)}
${ex('4. SSC CGL 2025 — Scatter diagram direction',
  'For data $X: 1, 2, 3, 4, 5$ and $Y: 9, 8, 7, 6, 5$, what does the scatter diagram show?',
  'Notice $Y = 10 - X$ (exact linear equation with negative slope $-1$). Every point lies on a straight line sloping downward, so <strong>perfect negative correlation ($r = -1$)</strong>.'
)}
${ex('5. SSC CGL Archetype — Mean point &amp; zero residuals',
  'Find $(\\bar{X}, \\bar{Y})$ for lines $Y = 0.5X + 2$ and $X = 0.125Y - 1$, and state when $R_{1.23}$ makes all residuals zero.',
  'Both lines intersect at $(\\bar{X}, \\bar{Y})$. Substitute $X = 0.125Y - 1$ into $Y = 0.5X + 2$: $Y = 0.0625Y + 1.5 \\Rightarrow 0.9375Y = 1.5 \\Rightarrow \\bar{Y} = 1.6$, $\\bar{X} = -0.8$. All residuals are zero when $\\text{RSS}=0$, i.e. <strong>$R_{1.23} = 1$</strong>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before SSC Paper-II', [
  'Pearson $r$ is also called the <strong>product-moment correlation coefficient</strong>; it is independent of both origin and scale.',
  'For a bivariate normal distribution, $X$ and $Y$ are independent <strong>if and only if</strong> they are uncorrelated ($r = 0$).',
  'Spearman’s $\\rho$ uses tie correction $\\frac{m(m^2-1)}{12}$ added to $\\sum d^2$ for each tied group of size $m$.',
  'Two regression lines exist for $(X,Y)$; they intersect at $(\\bar{X}, \\bar{Y})$ and are perpendicular when $r = 0$, coincident when $r = \\pm 1$.',
  'Regression coefficients $b_{yx}, b_{xy}$ depend on <strong>scale</strong> (not origin) and satisfy $b_{yx} b_{xy} = r^2 \\le 1$.',
  'Multiple correlation $R_{1.23} \\in [0, 1]$; all regression residuals are zero iff $R_{1.23} = 1$.',
  'A fitted regression model is adequate iff its residual plot shows <strong>random scatter</strong> with no trend/pattern.',
])}
{{CTA}}`
