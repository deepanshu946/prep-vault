// JEE Main Mathematics Ch 10: Coordinate Geometry
// Build and lint: node tools/notes/build_sheet.mjs math/coordinate-geometry --dpi 70
import { C, F, bento, box, grid, h3, span } from '../base.mjs'
import { DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-coordinate-geometry.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The highest-volume chapter in JEE Main Mathematics: points and triangle centres, straight lines and reflections, circles and radical axes, and the three standard conics — parabola, ellipse, and hyperbola — with parametric forms and tangent conditions.',
  refs: ['NCERT XI · Straight Lines', 'NCERT XI · Conic Sections'],
  scope: 'section & centres · straight lines · circles & two circles · parabola · ellipse · hyperbola & asymptotes.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (3–4 Qs / shift)'],
  ['PYQ Split', 'Ellipse/Hyp 33% · Lines 28% · Circles 23% · Parabola 16%'],
  ['Format', '74% MCQ · 26% Numerical'],
  ['Syllabus', 'NTA Unit 11 (225 PYQs)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every conic shares one unified locus: SP = e·PM, giving circle (e=0), parabola (e=1), ellipse (e<1), and hyperbola (e>1).')}

${h3(1, 'Points, Section Formula & Triangle Centres')}
${C(r`<p>Given vertices $A(x_1,y_1), B(x_2,y_2), C(x_3,y_3)$ and opposite side lengths $a=BC,\ b=CA,\ c=AB$, reduce geometry problems to coordinates before solving.</p>`)}
${SPLIT(G.eulerLine, [
  F('Section Formula (Internal $m:n$)', r`$P=\left(\dfrac{mx_2+nx_1}{m+n},\ \dfrac{my_2+ny_1}{m+n}\right)$`, r`external division: replace $n\to -n$`),
  F('Area of △ABC & Collinearity', r`$\Delta=\tfrac{1}{2}\big|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\big|$`, r`collinear $\iff \Delta=0$`),
  F('Centroid G, Incentre I & Euler Line', r`$G=\left(\dfrac{\sum x_i}{3},\dfrac{\sum y_i}{3}\right),\ \ I=\dfrac{aA+bB+cC}{a+b+c}$`, r`$G=\dfrac{H+2O}{3}$ ($HG:GO=2:1$); right $\triangle$: $H$ at $90^\circ$, $O$ = hyp midpoint`),
].join(''), 72)}
${grid(2,
  NCERT(r`<p>If midpoints of the sides are $D, E, F$, recover vertices immediately by $A = E + F - D$, $B = D + F - E$, $C = D + E - F$.</p>`),
  box('key', 'Key Idea — Parallelogram Area', r`<p>Lines $a_1x+b_1y+\{c_1,d_1\}=0$ and $a_2x+b_2y+\{c_2,d_2\}=0$ enclose area $\left|\dfrac{(c_1-d_1)(c_2-d_2)}{a_1b_2-a_2b_1}\right|$.</p>`),
)}

<!--pb-->
${h3(2, 'Straight Lines — Forms, Distance & Reflection')}
${C(r`<p>Keep every line in general form $ax+by+c=0$ for distance, foot, image, and concurrency tests. Use parametric form whenever a signed distance $r$ from $(x_1,y_1)$ is given.</p>`)}
${SPLIT(G.lineReflection, [
  F('Slope, Angle & Conditions', r`$m=\tan\theta=\dfrac{y_2-y_1}{x_2-x_1},\quad \tan\phi=\left|\dfrac{m_1-m_2}{1+m_1m_2}\right|$`, r`parallel $m_1=m_2$; perpendicular $m_1m_2=-1$`),
  F('Point–Line & Parallel-Line Distance', r`$d=\dfrac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}},\quad d_{\parallel}=\dfrac{|c_1-c_2|}{\sqrt{a^2+b^2}}$`, r`intercept form distance from origin: $\frac{1}{p^2}=\frac{1}{a^2}+\frac{1}{b^2}$`),
  F('Foot (h,k) & Image (h′,k′) in ax+by+c=0', r`$\dfrac{h-x_1}{a}=\dfrac{k-y_1}{b}=-k_0\dfrac{ax_1+by_1+c}{a^2+b^2}$`, r`$k_0=1$ for <b>foot</b>, $k_0=2$ for <b>image</b>`),
].join(''), 74)}
${bento(
  span(7, F('Standard Line Forms', r`$y=mx+c \quad|\quad \dfrac{x}{a}+\dfrac{y}{b}=1 \quad|\quad x\cos\alpha+y\sin\alpha=p$`, r`parametric: $x=x_1+r\cos\theta,\ y=y_1+r\sin\theta$`)),
  span(5, F('Family & Concurrency', r`$L_1+\lambda L_2=0 \quad|\quad \det[a_i\ b_i\ c_i]=0$`, r`same side iff $L(x_1,y_1)L(x_2,y_2)\gt 0$`)),
  span(12, F('Angle Bisectors of Two Lines', r`$\dfrac{a_1x+b_1y+c_1}{\sqrt{a_1^2+b_1^2}}=\pm\dfrac{a_2x+b_2y+c_2}{\sqrt{a_2^2+b_2^2}}$`, r`with $c_1,c_2\gt 0$, the "$+$" sign bisects the angle containing the origin; check acute/obtuse via $a_1a_2+b_1b_2$`)),
)}
${grid(2,
  STEPS('Locus & Reflection Recipe', [
    r`Let the moving point be $(h,k)$ and translate the geometric rule into an equation.`,
    r`Eliminate every parameter ($\theta, m, t$), then replace $(h,k)\to(x,y)$.`,
    r`Image of a curve in a line: replace $(x,y)$ using the image formula.`,
  ]),
  box('trap', 'Trap — Same-Side & Acute Angle', r`<p>The slope formula gives the acute angle only. For angle bisector of $\triangle ABC$, always verify which bisector separates the vertices using $L(A)\cdot L(B)\lt 0$.</p>`),
)}
${grid(2,
  F('Perpendicular & Parallel Through (x₁,y₁)', r`$\parallel:\ ax+by=ax_1+by_1$<br>$\perp:\ bx-ay=bx_1-ay_1$`, r`swap coefficients and flip one sign`),
  box('key', 'Shortcut — Equilateral △ Rotation', r`<p>Given one vertex and the other two on fixed lines, rotate one line by $\pm 60^\circ$ about the vertex to find the second vertex immediately.</p>`),
)}

${h3(3, 'Circles, Chords & Two-Circle Geometry')}
${C(r`<p>Make the coefficients of $x^2$ and $y^2$ equal to $1$ before reading $(g,f,c)$. Use geometry (centre, radius, perpendicular distance $d$) before expanding algebra.</p>`)}
${SPLIT(G.circleRadical, [
  F('General & Diameter Form', r`$x^2+y^2+2gx+2fy+c=0$<br>$C(-g,-f),\ r=\sqrt{g^2+f^2-c}$`, r`diameter: $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$`),
  F('Chord Length & Axis Intercepts', r`$L=2\sqrt{r^2-d^2},\quad x\text{-int}=2\sqrt{g^2-c},\quad y\text{-int}=2\sqrt{f^2-c}$`, r`max/min distance from point $P$: $|CP|\pm r$`),
  F('Tangency & S₁, T Notation', r`$y=mx+c\text{ touches }x^2+y^2=a^2 \iff c^2=a^2(1+m^2)$`, r`tangent / chord of contact: $T=0$; chord midpoint: $T=S_1$; length $\sqrt{S_1}$`),
].join(''), 74)}
${GALLERY('Two Circles: Distance d = C₁C₂ vs Common Tangents', G.twoCirclesCases)}
${grid(2,
  F('Orthogonal Circles & Families', r`$2g_1g_2+2f_1f_2=c_1+c_2 \quad|\quad S_1-S_2=0$`, r`family: $S+\lambda L=0$ or $S_1+\lambda S_2=0$`),
  box('trap', 'Trap — Real Circle & Coefficient', r`<p>Require $g^2+f^2-c \gt 0$ for a real circle. Circle touching $x$-axis at $(h,0)$ has centre $(h,r)$; touching both axes: $(x-r)^2+(y-r)^2=r^2$.</p>`),
)}

${h3(4, 'Parabola — Standard Form, Focal Chord & Tangents')}
${C(r`<p>For $y^2=4ax\ (a\gt 0)$, every point satisfies $SP = PM$ (distance to focus = distance to directrix). Use the parametric point $P(at^2, 2at)$ to turn chord problems into simple algebra in $t$.</p>`)}
${SPLIT(G.parabolaPlot, [
  F('Core Elements (y² = 4ax)', r`Focus $(a,0)$ · Directrix $x=-a$ · LR $=4a$`, r`$SP=x+a$; for $x^2=4ay$: focus $(0,a)$, directrix $y=-a$`),
  F('Focal Chord (t₁t₂ = −1)', r`Length $=a\left(t+\dfrac{1}{t}\right)^2,\quad \text{HM of }SP,SQ = 2a$`, r`tangents at ends of a focal chord meet at $90^\circ$ on the directrix`),
  F('Tangent & Normal Conditions', r`Slope: $y=mx+\dfrac{a}{m}\ \left(\dfrac{a}{m^2},\dfrac{2a}{m}\right)$ · At $t$: $ty=x+at^2$`, r`at $(x_1,y_1)$: $yy_1=2a(x+x_1)$; normal at $t$: $y=-tx+2at+at^3$`),
].join(''), 76)}
${grid(2,
  F('Shifted Parabola y = ax²+bx+c', r`Vertex $\left(-\dfrac{b}{2a},\ -\dfrac{D}{4a}\right),\quad \text{LR}=\dfrac{1}{|a|}$`, r`for $(y-k)^2=4a(x-h)$: vertex $(h,k)$, focus $(h+a,k)$`),
  box('key', 'Shortcut — Equilateral △ in y²=4ax', r`<p>An equilateral triangle inscribed in $y^2=4ax$ with one vertex at the origin has side length $8\sqrt{3}\,a$ and base on $x=12a$.</p>`),
)}

${h3(5, 'Ellipse & Hyperbola — Side-by-Side Geometry')}
${C(r`<p>Memorize the sign flip between ellipse ($e\lt 1$) and hyperbola ($e\gt 1$). Check which axis is major/transverse before plugging in $a$ and $b$.</p>`)}
${GALLERY('Ellipse (e < 1) & Hyperbola (e > 1) with Foci, Directrices & Asymptotes', G.ellipsePlot, G.hyperbolaPlot)}
${MATRIX('Unified Conic Comparison Table (Standard Horizontal Forms)',
  ['Property', 'Circle ($x^2+y^2=a^2$)', 'Parabola ($y^2=4ax$)', 'Ellipse ($\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$)', 'Hyperbola ($\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$)'],
  [
    ['<b>Eccentricity $e$</b>', r`$e=0$`, r`$e=1$`, r`$b^2=a^2(1-e^2),\ e\lt 1$`, r`$b^2=a^2(e^2-1),\ e\gt 1$`],
    ['<b>Foci & Directrix</b>', r`Centre $(0,0)$`, r`$(a,0)$, $x=-a$`, r`$(\pm ae,0)$, $x=\pm a/e$`, r`$(\pm ae,0)$, $x=\pm a/e$`],
    ['<b>Latus Rectum</b>', r`$2a$ (diameter)`, r`$4a$`, r`$\dfrac{2b^2}{a}$`, r`$\dfrac{2b^2}{a}$`],
    ['<b>Focal Property</b>', r`$CP=a$`, r`$SP=x+a$`, r`$SP+S'P=2a$`, r`$|SP-S'P|=2a$`],
    ['<b>Parametric Pt</b>', r`$(a\cos\theta,a\sin\theta)$`, r`$(at^2,2at)$`, r`$(a\cos\theta,b\sin\theta)$`, r`$(a\sec\theta,b\tan\theta)$`],
    ['<b>Slope Tangent</b>', r`$c^2=a^2(1+m^2)$`, r`$y=mx+\dfrac{a}{m}$`, r`$y=mx\pm\sqrt{a^2m^2+b^2}$`, r`$y=mx\pm\sqrt{a^2m^2-b^2}$`],
    ['<b>Director Circle</b>', r`$x^2+y^2=2a^2$`, r`Directrix $x=-a$`, r`$x^2+y^2=a^2+b^2$`, r`$x^2+y^2=a^2-b^2$`],
  ],
)}
${bento(
  span(6, F('Vertical Ellipse (b > a) & Conjugate Hyp.', r`$a^2=b^2(1-e^2),\ \text{foci }(0,\pm be),\ \text{LR}=\dfrac{2a^2}{b}$`, r`conjugate hyperbola $\frac{x^2}{a^2}-\frac{y^2}{b^2}=-1$: $\frac{1}{e_1^2}+\frac{1}{e_2^2}=1$`)),
  span(6, F('Asymptotes & Rectangular Hyperbola', r`$y=\pm\dfrac{b}{a}x \quad|\quad xy=c^2:\ \left(ct,\dfrac{c}{t}\right)$`, r`rectangular ($a=b$): $e=\sqrt{2}$, asymptotes perpendicular`)),
)}
${grid(2,
  STEPS('Conic Problem Method Template', [
    r`Find the <b>centre</b> and which axis holds the foci.`,
    r`Extract $a$ (from vertex) and $ae$ (from focus) or solve quadratic in $e$.`,
    r`Compute $b^2$ using $a^2|1-e^2|$, then read $\text{LR}=2b^2/a$.`,
  ]),
  box('trap', 'Trap — Swapped Axes & Sign Flip', r`<p>PYQs often give $a\lt b$ for an ellipse (major axis along $y$). For hyperbola, never write $a^2(1-e^2)$; always use $e^2-1$.</p>`),
)}

<!--pb-->
${h3(6, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Incentre from Midpoints (JEE Main 2026)', r`<p>Midpoints of sides of $\triangle ABC$ are $(\tfrac{5}{2},7),\,(\tfrac{5}{2},3),\,(4,5)$. If incentre is $(h,k)$, find $3h+k$.</p><p><b>Solution:</b> Using $A=E+F-D$ etc., vertices are $(4,1),\,(4,9),\,(1,5)$. Sides: $c=8,\ a=5,\ b=5$. Thus $I=\frac{5(4,1)+5(4,9)+8(1,5)}{18}=(\tfrac{8}{3},5)$.</p>`, r`Answer: $3(\tfrac{8}{3})+5 = \mathbf{13}$`),
  ex('Example 2 · Foot & Image in a Line (Standard)', r`<p>Find the image of $P(1,2)$ in the line $x-2y+8=0$ and its distance from the line.</p><p><b>Solution:</b> $\frac{h'-1}{1}=\frac{k'-2}{-2}=-2\frac{1-4+8}{1+4}=-2$. So $h'=-1,\,k'=6$. Distance $d=\frac{|1-4+8|}{\sqrt{5}}=\sqrt{5}$.</p>`, r`Answer: Image $\mathbf{(-1,6)}$, $d=\mathbf{\sqrt{5}}$`),
)}
${grid(2,
  ex('Example 3 · Circle Chord with Midpoint (JEE Main 2025)', r`<p>Circle $C$ passes through $(4,2),(0,2)$; centre lies on $3x+2y+2=0$. Find chord length with midpoint $(1,2)$.</p><p><b>Solution:</b> $\perp$ bisector of $(4,2),(0,2)$ is $x=2\implies 3(2)+2y+2=0\implies C(2,-4)$. Then $r^2=2^2+6^2=40$, $d^2=1^2+6^2=37$. Length $=2\sqrt{r^2-d^2}$.</p>`, r`Answer: $2\sqrt{40-37} = \mathbf{2\sqrt{3}}$`),
  ex('Example 4 · Equilateral △ in Parabola (JEE Main 2026)', r`<p>Equilateral $\triangle OAB$ is inscribed in $y^2=4x$ with vertex $O(0,0)$. Find min distance from $O$ to circle on $AB$ as diameter.</p><p><b>Solution:</b> Let $A=(t^2,2t)$. $\tan 30^\circ=\frac{2t}{t^2}=\frac{1}{\sqrt{3}}\implies t=2\sqrt{3}$, so $A(12,4\sqrt{3})$. Circle centre $(12,0)$, radius $4\sqrt{3}$. Min dist $=OC-r$.</p>`, r`Answer: $\mathbf{12-4\sqrt{3}}$`),
)}
${grid(2,
  ex('Example 5 · Ellipse Latus Rectum (JEE Main 2026)', r`<p>An ellipse has centre $(1,-2)$, focus $(3,-2)$, and vertex $(5,-2)$. Find its latus rectum.</p><p><b>Solution:</b> Major axis is horizontal ($y=-2$). $a=5-1=4$, $ae=3-1=2\implies e=\tfrac{1}{2}$. Then $b^2=a^2(1-e^2)=16\cdot\tfrac{3}{4}=12$.</p>`, r`Answer: $\text{LR}=\tfrac{2b^2}{a}=\tfrac{24}{4}=\mathbf{6}$`),
  ex('Example 6 · Hyperbola from e-Quadratic (JEE Main 2026)', r`<p>Eccentricity satisfies $6e^2-11e+3=0$. Foci are $(3,5)$ and $(3,-4)$. Find its latus rectum.</p><p><b>Solution:</b> $(3e-1)(2e-3)=0\implies e=\tfrac{3}{2}$ (reject $\tfrac{1}{3}$). Distance between foci $2ae=9\implies a=3$. Thus $b^2=9(\tfrac{9}{4}-1)=\tfrac{45}{4}$.</p>`, r`Answer: $\text{LR}=\tfrac{2b^2}{a}=\mathbf{\tfrac{15}{2}}$`),
)}

${h3(7, 'Last-Minute Checklist')}
${DIMCHK('Quick Sanity Checks Before Boxing', [
  r`Real circle check: $x^2,y^2$ coeffs equal $1$ and $g^2+f^2-c\gt 0$; point-line form has $0$ on RHS.`,
  r`Eccentricity bounds: ellipse $0\lt e\lt 1$, hyperbola $e\gt 1$; reject the wrong root of any quadratic in $e$.`,
  r`Slope-form tangents miss vertical tangents — always test $x=\pm a$ separately when counting tangents.`,
])}
${PTS('Must-Remember Anchors', [
  r`Foot / image in $ax+by+c=0$: single ratio with $-1$ (foot) or $-2$ (image); Euler line $G=(H+2O)/3$.`,
  r`Two circles: $4,3,2,1,0$ common tangents as $d$ crosses $r_1+r_2$ and $|r_1-r_2|$; radical axis $S_1-S_2=0$.`,
  r`Parabola focal chord: $t_1t_2=-1$, length $a(t+1/t)^2$; shifted $y=ax^2+bx+c$ has $\text{LR}=1/|a|$.`,
  r`Tangency $c$-conditions: circle $a^2(1+m^2)$, parabola $a/m$, ellipse $a^2m^2+b^2$, hyperbola $a^2m^2-b^2$.`,
])}
{{CTA}}`