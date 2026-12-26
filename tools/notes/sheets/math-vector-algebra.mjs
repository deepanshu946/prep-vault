// JEE Main Mathematics Ch 12: Vector Algebra
// Build and lint: node tools/notes/build_sheet.mjs math/vector-algebra --dpi 70
import { C, F, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-vector-algebra.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A compact, high-scoring geometry–algebra toolkit for JEE Main: vector algebra, dot and cross products, area and volume formulas, scalar and vector triple products, Cauchy–Schwarz bounds, and solving vector equations without unnecessary components.',
  refs: ['NCERT XII · Vector Algebra', 'NTA Unit 13 · Vector Algebra'],
  scope: 'position vectors & section formula · dot product & projection · cross product & areas · scalar triple product (volume, coplanarity) · vector triple product (BAC−CAB) · vector equations & max/min.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '1–2 Qs / shift (84 PYQs)'],
  ['PYQ Focus', 'Triple Products · Areas · Equations'],
  ['Format', 'MCQ & Numerical'],
  ['Syllabus', 'NTA Unit 13 (NCERT XII)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Basics feed dot (scalar) and cross (normal) products, which combine into box and vector triple products.')}

${h3(1, 'Basics, Section Formula & Collinearity')}
${C(r`<p>Represent points by <b>position vectors</b> relative to the origin $O$. Use $\overrightarrow{AB}=\vec b-\vec a$ to convert vertex coordinates into free vectors before applying any product.</p>`)}
${DEF('Position Vector & Direction Ratios', r`A vector from origin $O$ to $P(x,y,z)$ is $\vec r=x\hat i+y\hat j+z\hat k$. Its components $(x,y,z)$ are its <b>direction ratios</b>; dividing by $|\vec r|$ gives the unit vector (direction cosines).`)}
${bento(
  span(6, F('Magnitude & Unit Vector', r`$|x\hat i+y\hat j+z\hat k|=\sqrt{x^2+y^2+z^2},\quad \hat a=\dfrac{\vec a}{|\vec a|}$`, r`vector of length $\lambda$ along $\vec a$ is $\pm\lambda\hat a$`)),
  span(6, F('Section Formula (Internal m : n)', r`$\vec r=\dfrac{m\vec b+n\vec a}{m+n}\quad\Big(\text{external: }\dfrac{m\vec b-n\vec a}{m-n}\Big)$`, r`$m:n$ measured from $A(\vec a)$ to $B(\vec b)$; midpoint $\frac{\vec a+\vec b}{2}$`)),
  span(7, F('Collinearity of A, B, C & Triangle Closure', r`$\overrightarrow{AB}=k\overrightarrow{AC} \iff \overrightarrow{AB}\times\overrightarrow{AC}=\vec 0$`, r`closure: $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CA}=\vec 0$`)),
  span(5, F('Angle Bisector Directions of a, b', r`$\text{Internal: }\lambda(\hat a+\hat b),\quad \text{External: }\lambda(\hat a-\hat b)$`, r`normalize first so both arms have equal length`)),
)}

${h3(2, 'Dot Product, Projection & Magnitude Laws')}
${C(r`<p>The <b>scalar (dot) product</b> measures alignment and unlocks lengths and angles. Never expand into components when magnitudes and pairwise products are already given.</p>`)}
${SPLIT(G.projectionFig, [
  F('Definition & Perpendicularity', r`$\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=a_1b_1+a_2b_2+a_3b_3$`, r`$\vec a\perp\vec b \iff \vec a\cdot\vec b=0$; angle $\theta\in[0,\pi]$`),
  F('Projection of a on b', r`$\text{Scalar: }\dfrac{\vec a\cdot\vec b}{|\vec b|},\qquad \text{Vector: }\dfrac{\vec a\cdot\vec b}{|\vec b|^2}\vec b$`, r`divide by $|\vec b|$ (the target vector), never $|\vec a|$`),
  F('Squared Magnitude Expansion', r`$|\vec a\pm\vec b|^2=|\vec a|^2+|\vec b|^2\pm 2\vec a\cdot\vec b$`, r`3 vectors: $|\sum\vec a|^2=\sum|\vec a|^2+2\sum\vec a\cdot\vec b$`),
].join(''), 72)}
${bento(
  span(6, F('Parallelogram Law & Unit Vectors', r`$|\vec a+\vec b|^2+|\vec a-\vec b|^2=2(|\vec a|^2+|\vec b|^2)$`, r`unit vectors: $|\hat a-\hat b|=2\sin\frac{\theta}{2},\ |\hat a+\hat b|=2\cos\frac{\theta}{2}$`)),
  span(6, F('Three Unit Vectors Shortcut', r`$|\hat a-\hat b|^2+|\hat b-\hat c|^2+|\hat c-\hat a|^2=9-|\hat a+\hat b+\hat c|^2\le 9$`, r`equality $=9 \iff \hat a+\hat b+\hat c=\vec 0$`)),
)}
${grid(2,
  NCERT(r`<p><b>Cauchy–Schwarz bound:</b> for fixed $|\vec u|^2+|\vec v|^2$, $p|\vec u|+q|\vec v|\le\sqrt{p^2+q^2}\sqrt{|\vec u|^2+|\vec v|^2}$.</p>`),
  box('trap', 'Trap — Angle & Cancellation', r`<p>$\cos\theta\lt 0$ is valid for vectors ($\theta$ obtuse, unlike 3D lines). Also $\vec a\cdot\vec b=\vec a\cdot\vec c$ gives $\vec a\perp(\vec b-\vec c)$, <b>not</b> $\vec b=\vec c$.</p>`),
)}

${h3(3, 'Cross Product, Areas & Lagrange Identity')}
${C(r`<p>The <b>vector (cross) product</b> $\vec a\times\vec b$ is orthogonal to both $\vec a$ and $\vec b$, with magnitude equal to the parallelogram area they span. It is anticommutative: $\vec b\times\vec a=-\vec a\times\vec b$.</p>`)}
${SPLIT(G.areaFig, [
  F('Magnitude & Determinant', r`$|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta,\qquad \vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}$`, r`unit vector $\perp$ to both: $\pm\frac{\vec a\times\vec b}{|\vec a\times\vec b|}$`),
  F('Lagrange Identity', r`$|\vec a\times\vec b|^2+(\vec a\cdot\vec b)^2=|\vec a|^2|\vec b|^2$`, r`links cross magnitude directly to dot product`),
].join(''), 70)}
${F('Planar Areas (Triangle · Quadrilateral · Parallelogram)', r`$\Delta ABC=\tfrac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}| \quad|\quad \text{Quad}=\tfrac{1}{2}|\overrightarrow{AC}\times\overrightarrow{BD}| \quad|\quad \text{||gm}=|\vec a\times\vec b|=\tfrac{1}{2}|\vec d_1\times\vec d_2|$`, r`halve when using diagonals of a parallelogram or any planar quadrilateral`)}
${SPLIT(G.rhrFig, [
  DEF('Non-Associativity & Cancellation', r`Cross product is <b>not associative</b>: $\vec a\times(\vec b\times\vec c)\neq(\vec a\times\vec b)\times\vec c$. For $\vec a\neq\vec 0$, $\vec a\times\vec b=\vec a\times\vec c \implies \vec b-\vec c=\lambda\vec a$ (parallel to $\vec a$), never $\vec b=\vec c$.`),
  box('key', 'Key Idea — Vector Equation Pattern', r`<p>To solve $\vec r\times\vec b=\vec c\times\vec b$ with $\vec r\cdot\vec a=0$: move to one side to get $(\vec r-\vec c)\times\vec b=\vec 0 \implies \vec r=\vec c+\lambda\vec b$, then plug into $\vec r\cdot\vec a=0$ to fix $\lambda$.</p>`),
].join(''), 58)}

${h3(4, 'Scalar & Vector Triple Products')}
${C(r`<p>Even when syllabus summaries omit triple products, recent JEE Main PYQs (2024–2026) test both box products and BAC−CAB expansions regularly.</p>`)}
${GALLERY('Geometric Meaning of Triple Products', G.stpFig, G.vtpFig)}
${bento(
  span(6, box('key', 'Cyclic & Swap Rule', r`<p>$[\vec a\,\vec b\,\vec c]=[\vec b\,\vec c\,\vec a]=[\vec c\,\vec a\,\vec b]$, while swapping any pair flips sign. Dot and cross can trade places: $\vec a\cdot(\vec b\times\vec c)=(\vec a\times\vec b)\cdot\vec c$.</p>`)),
  span(6, NCERT(r`<p>If any two vectors are equal or parallel, $[\vec a\,\vec b\,\vec c]=0$. For the right-handed triad: $[\hat i\,\hat j\,\hat k]=1$. Scaling & sums: $[l\vec a\ \ m\vec b\ \ n\vec c]=lmn[\vec a\,\vec b\,\vec c]$ and $[\vec a+\vec b\ \ \vec b+\vec c\ \ \vec c+\vec a]=2[\vec a\,\vec b\,\vec c]$.</p>`)),
)}
${bento(
  span(6, F('Scalar Triple (Box) Product', r`$[\vec a\,\vec b\,\vec c]=\vec a\cdot(\vec b\times\vec c)=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}$`, r`cyclic shift keeps value; swap flips sign; $[\vec a\,\vec a\,\vec b]=0$`)),
  span(6, F('Volume & Coplanarity', r`$V_{\text{||piped}}=|[\vec a\,\vec b\,\vec c]|,\quad V_{\text{tetra}}=\tfrac{1}{6}|[\vec a\,\vec b\,\vec c]|$`, r`coplanar $\iff [\vec a\,\vec b\,\vec c]=0$`)),
  span(12, F('Vector Triple Product (BAC − CAB Rule)', r`$\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c \quad|\quad (\vec a\times\vec b)\times\vec c=(\vec a\cdot\vec c)\vec b-(\vec b\cdot\vec c)\vec a$`, r`middle vector gets $(\text{outer}\cdot\text{far})$ minus remaining vector times $(\text{other two})$`)),
  span(6, F('Box of Cross Products', r`$[\vec a\times\vec b\ \ \vec b\times\vec c\ \ \vec c\times\vec a]=[\vec a\,\vec b\,\vec c]^2$`, r`always $\ge 0$; equals $0$ iff original trio is coplanar`)),
  span(6, F('Scalar Product of 4 Vectors', r`$(\vec a\times\vec b)\cdot(\vec c\times\vec d)=(\vec a\cdot\vec c)(\vec b\cdot\vec d)-(\vec a\cdot\vec d)(\vec b\cdot\vec c)$`, r`equals $\begin{vmatrix}\vec a\cdot\vec c & \vec a\cdot\vec d\\ \vec b\cdot\vec c & \vec b\cdot\vec d\end{vmatrix}$; recovers Lagrange when $\vec c=\vec a,\vec d=\vec b$`)),
)}
${box('trap', 'Trap — Order in Box & Triple Products', r`<p>Swapping any two adjacent vectors in $[\vec a\,\vec b\,\vec c]$ flips its sign. In BAC−CAB, always keep the parentheses: $\vec a\times(\vec b\times\vec c)$ lies in the plane of $\vec b,\vec c$, whereas $(\vec a\times\vec b)\times\vec c$ lies in the plane of $\vec a,\vec b$.</p>`)}

${h3(5, 'Decision Matrix & Problem-Solving Playbook')}
${MATRIX('Choosing the Fastest Vector Method',
  ['Prompt Pattern', 'Primary Tool', 'Key Pitfall to Avoid'],
  [
    ['<b>Magnitude / angle from lengths & dots</b>', r`Square expression: $|\vec u+\vec v|^2=|\vec u|^2+|\vec v|^2+2\vec u\cdot\vec v$`, r`Do not invent $(x,y,z)$ components unnecessarily`],
    ['<b>Area of triangle / quad / ||gm</b>', r`Cross two adjacent sides or diagonals; halve for $\Delta$, quad, or diagonals`, r`Remember $\frac{1}{2}$ when using diagonals of a parallelogram`],
    ['<b>Solve $\\vec r\\times\\vec b=\\vec c\\times\\vec b$</b>', r`Factor as $(\vec r-\vec c)\times\vec b=\vec 0 \implies \vec r=\vec c+\lambda\vec b$`, r`Never cancel $\vec b\times$ from both sides`],
    ['<b>Volume / coplanarity with parameter</b>', r`Set $3\times 3$ determinant $[\vec a\,\vec b\,\vec c]$ equal to $\pm V$ or $0$`, r`For tetrahedron divide by $6$ and remember $|\cdot|$`],
    ['<b>Max/min of $p|\\vec u|+q|\\vec v|$</b>', r`Parallelogram law for $|\vec u|^2+|\vec v|^2$, then Cauchy–Schwarz`, r`Check equality condition ($\frac{|\vec u|}{p}=\frac{|\vec v|}{q}$) is reachable`],
  ],
)}
${grid(2,
  STEPS('Expanding Triple Product Equations', [
    r`Apply BAC−CAB to $\vec a\times(\vec b\times\vec c)$ so result is a linear combo of $\vec b,\vec c$.`,
    r`Dot the equation with a convenient vector ($\vec a$, $\vec b$, or $\vec c$) to eliminate zero/orthogonal terms.`,
    r`Compare coefficients of non-collinear vectors only after verifying $\vec b\nparallel\vec c$.`,
  ]),
  DIMCHK('Quick Sanity Checks', [
    r`In $\vec a\times(\vec b\times\vec c)$: dot RHS with $\vec a$ — must equal $0$ identically.`,
    r`For Lagrange: test $\vec a=\hat i,\ \vec b=\hat i+\hat j \implies 1^2+1^2=1\cdot 2$.`,
    r`Projection of $\vec a$ on $\vec b$: scaling $\vec b\to 2\vec b$ leaves scalar projection unchanged.`,
  ]),
)}

${h3(6, 'Worked Examples (JEE Main PYQs)')}
${grid(2,
  ex('Example 1 · Area of Quadrilateral (JEE Main 2024)', r`<p>$A(1,-1,2),\ B(5,7,-6),\ C(3,4,-10),\ D(-1,-4,-2)$ are vertices of quadrilateral $ABCD$. Find its area.</p><p><b>Thought process:</b> Compute diagonals $\overrightarrow{AC}=(2,5,-12)$ and $\overrightarrow{BD}=(-6,-11,4)$. Cross them: $\overrightarrow{AC}\times\overrightarrow{BD}=(-112,64,8)=8(-14,8,1)$. Magnitude $=8\sqrt{196+64+1}=8\sqrt{261}=24\sqrt{29}$. Area $=\frac{1}{2}|\overrightarrow{AC}\times\overrightarrow{BD}|$.</p>`, r`Answer: $\mathbf{12\sqrt{29}}$`),
  ex('Example 2 · Three Unit Vectors (JEE Main 2026)', r`<p>For unit vectors $\vec a,\vec b,\vec c$ with $|\vec a-\vec b|^2+|\vec b-\vec c|^2+|\vec c-\vec a|^2=9$ and $|2\vec a+k\vec b+k\vec c|=3$, find positive $k$.</p><p><b>Thought process:</b> Use the identity $9-|\vec a+\vec b+\vec c|^2=9 \implies \vec a+\vec b+\vec c=\vec 0$, so $\vec b+\vec c=-\vec a$. Substitute: $|2\vec a-k\vec a|=|2-k||\vec a|=|2-k|=3$. This gives $k=5$ or $k=-1$.</p>`, r`Answer: $\mathbf{k = 5}$`),
)}
${grid(2,
  ex('Example 3 · Cauchy–Schwarz Max (JEE Main 2026)', r`<p>If $|\vec a|=2$ and $|\vec b|=3$, find the maximum value of $3|3\vec a+2\vec b|+4|3\vec a-2\vec b|$.</p><p><b>Thought process:</b> Set $\vec u=3\vec a+2\vec b$, $\vec v=3\vec a-2\vec b$. By the parallelogram law, $|\vec u|^2+|\vec v|^2=2(|3\vec a|^2+|2\vec b|^2)=2(36+36)=144$. By Cauchy–Schwarz, $3|\vec u|+4|\vec v|\le\sqrt{3^2+4^2}\sqrt{144}=5\times 12$.</p>`, r`Answer: $\mathbf{60}$`),
  ex('Example 4 · Parallelogram from Opposite Vertices (JEE Main 2024)', r`<p>$A(2,3,5)$ and $C(-3,4,-2)$ are opposite vertices of parallelogram $ABCD$, and diagonal $\overrightarrow{BD}=\hat i+2\hat j+3\hat k$. Find its area.</p><p><b>Thought process:</b> Other diagonal $\overrightarrow{AC}=(-5,1,-7)$. Cross: $\overrightarrow{AC}\times\overrightarrow{BD}=(3+14)\hat i-(-15+7)\hat j+(-10-1)\hat k=(17,8,-11)$. Magnitude $=\sqrt{289+64+121}=\sqrt{474}$. Halve for diagonal formula.</p>`, r`Answer: $\mathbf{\dfrac{\sqrt{474}}{2}}$`),
)}

${box('key', 'How JEE Main Tests Vector Algebra', r`<p><b>MCQ & Numerical:</b> expect magnitudes from dot/cross relations, areas from vertices or diagonals, solving $\vec r\times\vec b=\vec c\times\vec b$ with a dot condition, triple-product expansions, and Cauchy–Schwarz max/min. Keep working in vector form as long as possible — switch to coordinates only when vertices are given.</p>`)}

${h3(7, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Projection of $\vec a$ on $\vec b$: divide by $|\vec b|$ (scalar) or $|\vec b|^2\cdot\vec b$ (vector).`,
  r`Areas: parallelogram $|\vec a\times\vec b|=\frac{1}{2}|\vec d_1\times\vec d_2|$; triangle $\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|$; planar quad $\frac{1}{2}|\overrightarrow{AC}\times\overrightarrow{BD}|$.`,
  r`Box product: parallelepiped $|[\vec a\,\vec b\,\vec c]|$, tetrahedron $\frac{1}{6}|[\vec a\,\vec b\,\vec c]|$, coplanar $\iff 0$.`,
  r`BAC−CAB: $\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c$; lies in plane of $\vec b,\vec c$ and is $\perp\vec a$.`,
  r`Never cancel a vector in dot or cross equations; convert $\vec a\times\vec b=\vec a\times\vec c$ into $\vec b-\vec c=\lambda\vec a$.`,
])}
{{CTA}}`
