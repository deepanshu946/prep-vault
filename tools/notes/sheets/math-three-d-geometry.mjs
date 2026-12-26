// JEE Main Mathematics Ch 11: Three-Dimensional Geometry
// Build and lint: node tools/notes/build_sheet.mjs math/three-d-geometry --dpi 70
import { C, F, bento, box, grid, h3, span } from '../base.mjs'
import { DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-three-d-geometry.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Lines in 3D space dominate JEE Main questions: direction cosines and ratios, vector and Cartesian equations of a line, foot and image of a point, point-to-line distance, and shortest distance between skew or parallel lines.',
  refs: ['NCERT XI · Intro to 3D Geometry', 'NCERT XII · Three-Dimensional Geometry'],
  scope: 'distance, section & centroid · DCs, DRs & angle between lines · lines in space · foot & image of a point · skew/parallel/intersecting lines & SD · planes (legacy note).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Medium–High (1–2 Qs / shift)'],
  ['PYQ Split', 'Skew/SD 34% · Foot/Image 28% · Intersect 22% · Other 16%'],
  ['Format', 'Mostly MCQ · Numeric d² / sum'],
  ['Syllabus', 'NTA Unit 12 (Planes* dropped 2024)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every 3D line problem reduces to picking one point a and one direction vector b, then projecting or solving for λ.')}

${h3(1, 'Points, Section Formula & Direction Cosines')}
${C(r`<p>A point $P(x,y,z)$ sits in space with position vector $\vec r=x\hat\imath+y\hat\jmath+z\hat k$. Its <b>direction cosines</b> $(l,m,n)$ are the cosines of the angles $\alpha,\beta,\gamma$ it makes with the positive $x,y,z$-axes.</p>`)}
${SPLIT(G.dcAxes, [
  F('Distance & Section ($m:n$)', r`$PQ=\sqrt{\sum(x_2-x_1)^2}$ · $R=\!\left(\frac{mx_2+nx_1}{m+n},\,\frac{my_2+ny_1}{m+n},\,\frac{mz_2+nz_1}{m+n}\right)$`, r`$xy$-plane ($z=0$) divides $PQ$ in ratio $-z_1:z_2$`),
  F('Direction Cosines & Ratios', r`$l^2+m^2+n^2=1,\quad \sin^2\alpha+\sin^2\beta+\sin^2\gamma=2,\quad l=\frac{a}{\sqrt{\sum a^2}}$`, r`DRs of line through $P,Q$: $(x_2-x_1,\,y_2-y_1,\,z_2-z_1)$`),
  F('Angle Between Two Lines', r`$\cos\theta=\dfrac{|a_1a_2+b_1b_2+c_1c_2|}{\sqrt{\sum a_1^2}\sqrt{\sum a_2^2}}$`, r`$\perp \iff \sum a_1a_2=0$ · $\parallel \iff \frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}$`),
].join(''), 70)}
${grid(2,
  NCERT(r`<p>Projection of $PQ$ on a line with DCs $(l,m,n)$: $|l\Delta x+m\Delta y+n\Delta z|$.</p>`),
  box('key', 'Quick Facts', r`<p>Centroid: $\frac{A+B+C}{3}$ · Dist. from $x$-axis: $\sqrt{y^2+z^2}$ · Equal axis angles: $\pm\frac{1}{\sqrt{3}}(1,1,1)$.</p>`),
)}

<!--pb-->
${h3(2, 'Equations of a Line & Point-to-Line Geometry')}
${C(r`<p>A line is uniquely fixed by one point $\vec a(x_1,y_1,z_1)$ and one direction vector $\vec b(a,b,c)$. Always rewrite symmetric forms to standard $+x,+y,+z$ numerators before reading $\vec b$.</p>`)}
${bento(
  span(6, F('Vector & Cartesian Line Forms', r`$\vec r=\vec a+\lambda\vec b \;\Longleftrightarrow\; \dfrac{x-x_1}{a}=\dfrac{y-y_1}{b}=\dfrac{z-z_1}{c}=\lambda$`, r`general point: $(x_1+a\lambda,\,y_1+b\lambda,\,z_1+c\lambda)$`)),
  span(6, F('Line Through Two Points', r`$\dfrac{x-x_1}{x_2-x_1}=\dfrac{y-y_1}{y_2-y_1}=\dfrac{z-z_1}{z_2-z_1}$`, r`vector form: $\vec r=\vec a+\lambda(\vec b-\vec a)$`)),
  span(6, F('Distance of Point $P$ from Line', r`$d=\dfrac{|(\vec p-\vec a)\times\vec b|}{|\vec b|}$`, r`fastest when only $d$ or $d^2$ is asked`)),
  span(6, F('Foot $F$ & Image $P\'$ in a Line', r`$\lambda=\dfrac{(\vec p-\vec a)\cdot\vec b}{|\vec b|^2},\quad F=\vec a+\lambda\vec b,\quad P'=2F-P$`, r`midpoint of $PP'$ is $F$; $\overrightarrow{PF}\perp\vec b$`)),
)}
${GALLERY('Foot of Perpendicular & Image of a Point — Line vs Plane', G.footImageLine, G.footImagePlane)}
${grid(2,
  STEPS('Foot / Image / Distance Workflow', [
    r`Rewrite line cleanly so coefficients of $x,y,z$ are $+1$.`,
    r`Take general point $F(\lambda)=\vec a+\lambda\vec b$.`,
    r`Impose $\overrightarrow{PF}\cdot\vec b=0$ and solve for $\lambda$.`,
    r`Compute $F$, then $P'=2F-P$ and $d=|PF|$ (or use cross product).`,
  ]),
  box('trap', 'Trap — Sign Flip in Denominator', r`<p>$\dfrac{x-6}{3}=\dfrac{y-7}{2}=\dfrac{7-z}{2}$ has DRs $(3,2,\mathbf{-2})$, <b>not</b> $(3,2,2)$! Always write $\dfrac{z-7}{-2}$ first. For a line given by two planes, $\vec b=\vec n_1\times\vec n_2$.</p>`),
)}
${bento(
  span(6, F('Image Condition (Direct Equations)', r`$\dfrac{P+P'}{2}\in L \quad\text{and}\quad \overrightarrow{PP'}\cdot\vec b=0$`, r`use when parameters appear in $P$ or $P'$`)),
  span(6, F('Angle Bisector Directions', r`$\vec d_{\text{bis}}=\hat b_1\pm\hat b_2=\dfrac{\vec b_1}{|\vec b_1|}\pm\dfrac{\vec b_2}{|\vec b_2|}$`, r`always normalise DRs to unit vectors first`)),
)}

<!--pb-->
${h3(3, 'Skew, Parallel & Intersecting Lines')}
${C(r`<p>Two lines in 3D can be <b>intersecting</b>, <b>parallel</b>, <b>coincident</b>, or <b>skew</b> (non-coplanar, neither parallel nor intersecting). Compute $\vec b_1\times\vec b_2$ first to classify them.</p>`)}
${SPLIT(G.skewLines, [
  F('Shortest Distance — Skew Lines', r`$d=\dfrac{|(\vec a_2-\vec a_1)\cdot(\vec b_1\times\vec b_2)|}{|\vec b_1\times\vec b_2|}$`, r`requires $\vec b_1\times\vec b_2\neq\vec 0$`),
  F('Shortest Distance — Parallel Lines', r`$d=\dfrac{|(\vec a_2-\vec a_1)\times\vec b|}{|\vec b|}$`, r`use when $\vec b_1\parallel\vec b_2=\vec b$ (avoid $0/0$)`),
  F('Coplanarity / Intersection Test', r`$\begin{vmatrix}x_2-x_1&y_2-y_1&z_2-z_1\\a_1&b_1&c_1\\a_2&b_2&c_2\end{vmatrix}=0$`, r`and lines not parallel ($\vec b_1\times\vec b_2\neq\vec 0$)`),
].join(''), 72)}
${MATRIX('Classifying Two Lines L₁ and L₂',
  ['Case', 'Condition on b₁, b₂', 'Scalar Triple Product / Test', 'Action'],
  [
    ['<b>Skew</b>', r`$\vec b_1\times\vec b_2\neq\vec 0$`, r`$(\vec a_2-\vec a_1)\cdot(\vec b_1\times\vec b_2)\neq 0$`, r`Use skew SD formula`],
    ['<b>Intersecting</b>', r`$\vec b_1\times\vec b_2\neq\vec 0$`, r`$(\vec a_2-\vec a_1)\cdot(\vec b_1\times\vec b_2)=0$`, r`Equate 2 coords for $\lambda,\mu$; check 3rd`],
    ['<b>Parallel</b>', r`$\vec b_1\parallel\vec b_2$`, r`$\vec a_2-\vec a_1\nparallel\vec b_1$`, r`Use parallel SD formula`],
    ['<b>Coincident</b>', r`$\vec b_1\parallel\vec b_2$`, r`$\vec a_2-\vec a_1\parallel\vec b_1$`, r`Same line ($d=0$)`],
  ],
)}
${grid(2,
  DIMCHK('Common Traps to Audit', [
    r`Determinant $=0$ with parallel $\vec b_1,\vec b_2$ does <b>not</b> mean intersecting.`,
    r`Always keep $|\cdot|$ in angle and distance formulas (dot products can be negative).`,
    r`In $(x+2)/a$, the point coordinate is $x_1=\mathbf{-2}$, not $+2$.`,
  ]),
  box('key', 'Planes (Legacy · Syllabus* Uncertain)', r`<p>Planes were recalled as removed from 2024 onwards; keep these basics handy only for reference: general $ax+by+cz+d=0$ (normal $\vec n=(a,b,c)$), normal form $\vec r\cdot\hat n=p$, intercept $\frac{x}{a}+\frac{y}{b}+\frac{z}{c}=1$. Point-to-plane distance: $\frac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}$; parallel planes: $\frac{|d_1-d_2|}{|\vec n|}$; line–plane angle: $\sin\phi=\frac{|\vec b\cdot\vec n|}{|\vec b||\vec n|}$. Note: $xy$-plane is simply $z=0$.</p>`),
)}
${STEPS('3-Step Shortest Distance & Intersection Check', [
  r`Extract $\vec a_1,\vec b_1$ and $\vec a_2,\vec b_2$ after rewriting any $(7-z)/2$ sign flips to $(z-7)/(-2)$.`,
  r`Compute $\vec b_1\times\vec b_2$: if zero, jump straight to the parallel-line formula $|(\vec a_2-\vec a_1)\times\vec b|/|\vec b|$.`,
  r`Otherwise compute $(\vec a_2-\vec a_1)\cdot(\vec b_1\times\vec b_2)$: divide by $|\vec b_1\times\vec b_2|$ for skew SD, or set to $0$ to find unknown parameters / solve for $(\lambda,\mu)$.`,
])}

<!--pb-->
${h3(4, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Shortest Distance (JEE Main 2026)', r`<p>Find SD between $\frac{x-4}{1}=\frac{y-3}{2}=\frac{z-2}{-3}$ and $\frac{x+2}{2}=\frac{y-6}{4}=\frac{z-5}{-5}$.</p><p><b>Sol:</b> $\vec a_2-\vec a_1=(-6,3,3)$, $\vec b_1\times\vec b_2=(2,-1,0)$, $|\vec b_1\times\vec b_2|=\sqrt{5}$. Dot $=(-6)(2)+3(-1)+0=-15$.</p>`, r`Answer: $d=\frac{|-15|}{\sqrt{5}}=\mathbf{3\sqrt{5}}$`),
  ex('Example 2 · Distance² of Point (JEE Main 2026)', r`<p>Find $d^2$ of $P(5,6,7)$ from $\frac{x-2}{2}=\frac{y-5}{3}=\frac{z-2}{4}$.</p><p><b>Sol:</b> $\vec p-\vec a=(3,1,5)$, $\vec b=(2,3,4)$, cross $=(-11,-2,7)$, $|\text{cross}|^2=174$, $|\vec b|^2=29$.</p>`, r`Answer: $d^2=\frac{174}{29}=\mathbf{6}$`),
)}
${grid(2,
  ex('Example 3 · Intersection on xy-Plane (JEE 2026)', r`<p>Intersection of $\frac{x+1}{3}=\frac{y+a}{5}=\frac{z+b+1}{7}$ and $\frac{x-2}{1}=\frac{y-b}{4}=\frac{z-2a}{7}$ lies on $z=0$. Find $a+b$.</p><p><b>Sol:</b> $7\lambda=b+1,\ 7\mu=-2a$. Equate $x\Rightarrow 2a+3b=18$; equate $y\Rightarrow a-2b=-5$. Solving: $a=3,\ b=4$.</p>`, r`Answer: $a+b=\mathbf{7}$`),
  ex('Example 4 · Image Distance (JEE Main 2026)', r`<p>Dist. of $(a,2,5)$ from image of $P(1,2,7)$ in $\frac{x}{1}=\frac{y-1}{1}=\frac{z-2}{2}$ is $4$. Find sum of $a$.</p><p><b>Sol:</b> $\overrightarrow{PF}\cdot(1,1,2)=0\Rightarrow 6\lambda-12=0\Rightarrow\lambda=2$, $F(2,3,6)$, $P'(3,4,5)$. $(a-3)^2+4=16\Rightarrow a=3\pm2\sqrt{3}$.</p>`, r`Answer: sum $=\mathbf{6}$`),
)}
${grid(2,
  ex('Example 5 · Sign-Flip Rewrite & Image', r`<p>Find foot $F$ and image $P'$ of $P(1,2,3)$ in $\frac{x-6}{3}=\frac{y-7}{2}=\frac{7-z}{2}$.</p><p><b>Sol:</b> Rewrite $\frac{z-7}{-2}$ so $\vec b=(3,2,-2)$. $\overrightarrow{PF}\cdot\vec b=0\Rightarrow 17\lambda+17=0\Rightarrow\lambda=-1$. $F(3,5,9)$, $P'(5,8,15)$, $|PF|=7$.</p>`, r`Answer: $F(3,5,9),\ P'(5,8,15),\ d=\mathbf{7}$`),
  ex('Example 6 · Parallel Lines SD', r`<p>Find SD between $\vec r=(1,2,3)+\lambda(2,-1,2)$ and $\vec r=(2,4,1)+\mu(4,-2,4)$.</p><p><b>Sol:</b> $\vec b_2=2\vec b_1\Rightarrow$ parallel, $\vec b=(2,-1,2)$, $|\vec b|=3$. $(\vec a_2-\vec a_1)\times\vec b=(1,2,-2)\times(2,-1,2)=(2,-6,-5)$.</p>`, r`Answer: $d=\mathbf{\frac{\sqrt{65}}{3}}$`),
)}
${box('pyq', 'How JEE Main Frames 3D Items', r`<p>Almost every recent shift focuses on <b>lines</b> (skew SD, foot/image, point-to-line distance, intersection on $xy$-plane). Integer-type answers are often asked as $d^2$, $d^2+6$, or the sum of all valid values of an unknown parameter.</p>`)}

${h3(5, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Rewrite every line into standard $+x,+y,+z$ form before extracting $\vec a$ (watch sign flips!) and $\vec b$.`,
  r`Check $\vec b_1\times\vec b_2$ first: zero $\implies$ parallel-line formula; nonzero $\implies$ skew SD formula.`,
  r`For foot/image, solve $\overrightarrow{PF}\cdot\vec b=0$ for $\lambda$, then $P'=2F-P$; check midpoint $\frac{P+P'}{2}$ lies on the line.`,
  r`For $xy$-plane intersection set $z=0$ directly; watch whether question asks $d$, $d^2$, sum of roots, or coordinates.`,
])}
{{CTA}}`
