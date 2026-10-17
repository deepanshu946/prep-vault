---
chapter: vector-algebra
name: Vector Algebra
nta_topics: ["Unit 13 Vector algebra: vectors and scalars, the addition of vectors, components of a vector in two dimensions and three-dimensional space (eSaral); scalar and vector products (recalled); eSaral also lists 'vector triple product', recall of the 2024 PDF says only scalar and vector products (verify)"]
ncert: ["XII: Vector Algebra"]
reference_books: ["Cengage (G. Tewani) Vectors and 3D Geometry: Introduction to Vectors; Product of Vectors", "R.D. Sharma (Class XII): Algebra of Vectors; Scalar or Dot Product; Vector or Cross Product; Scalar Triple Product"]
tier: low
confidence: high
---
## Subtopics (revision order)
(One taxonomy subtopic, `vectors`; suggested split for the sheet.)
- Basics: position vectors, components, unit vectors, section formula, collinearity.
- Dot product: angle, projection, perpendicularity, $|\vec a\pm\vec b|^2$ expansions.
- Cross product: area, perpendicular vector, $\vec a\times\vec b=\vec a\times\vec c$ type equations.
- Triple products: box product (volume, coplanarity) and $\vec a\times(\vec b\times\vec c)$ (used in PYQs even if not named in the syllabus).

## Must-know formulas
### Basics
**Magnitude**: $|x\hat i+y\hat j+z\hat k|=\sqrt{x^2+y^2+z^2}$; unit vector $\hat a=\frac{\vec a}{|\vec a|}$.
**Section formula**: $\vec r=\frac{m\vec b+n\vec a}{m+n}$ (internal $m:n$ from $A$ to $B$).
**Collinear points** $A,B,C$: $\overrightarrow{AB}=k\overrightarrow{AC}$, or $\overrightarrow{AB}\times\overrightarrow{AC}=\vec0$.
**Triangle law / closure**: $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CA}=\vec0$.

### Dot product
$\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=a_1b_1+a_2b_2+a_3b_3$; $\perp\iff\vec a\cdot\vec b=0$.
**Projection** of $\vec a$ on $\vec b$: $\frac{\vec a\cdot\vec b}{|\vec b|}$ (scalar); vector projection $\frac{\vec a\cdot\vec b}{|\vec b|^2}\vec b$.
**Expansion**: $|\vec a\pm\vec b|^2=|\vec a|^2+|\vec b|^2\pm2\vec a\cdot\vec b$; $|\vec a+\vec b+\vec c|^2=\sum|\vec a|^2+2\sum\vec a\cdot\vec b$.
**Parallelogram law**: $|\vec a+\vec b|^2+|\vec a-\vec b|^2=2(|\vec a|^2+|\vec b|^2)$.

### Cross product
$|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta$, direction by right-hand rule; $\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}$; $\vec b\times\vec a=-\vec a\times\vec b$.
**Lagrange identity**: $|\vec a\times\vec b|^2+(\vec a\cdot\vec b)^2=|\vec a|^2|\vec b|^2$. Check $\vec a=\hat i$, $\vec b=\hat i+\hat j$: $1+1=1\cdot2$.
**Areas**: parallelogram with sides $\vec a,\vec b$: $|\vec a\times\vec b|$; with diagonals $\vec d_1,\vec d_2$: $\frac12|\vec d_1\times\vec d_2|$; triangle $ABC$: $\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|$; quadrilateral $ABCD$: $\frac12|\overrightarrow{AC}\times\overrightarrow{BD}|$ (planar). Check square $(0,0),(1,0),(1,1),(0,1)$: $AC=(1,1)$, $BD=(-1,1)$, $|AC\times BD|=2$, area 1.
**Unit vector perpendicular to $\vec a,\vec b$**: $\pm\frac{\vec a\times\vec b}{|\vec a\times\vec b|}$.

### Triple products
**Box product**: $[\vec a\,\vec b\,\vec c]=\vec a\cdot(\vec b\times\vec c)=\det\begin{bmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{bmatrix}$; cyclic shifts keep the value, a swap changes the sign; $[\vec a\,\vec a\,\vec b]=0$.
**Volume**: parallelepiped $|[\vec a\,\vec b\,\vec c]|$; tetrahedron $\frac16|[\vec a\,\vec b\,\vec c]|$. **Coplanar** $\iff[\vec a\,\vec b\,\vec c]=0$.
**Vector triple product**: $\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c$; $(\vec a\times\vec b)\times\vec c=(\vec a\cdot\vec c)\vec b-(\vec b\cdot\vec c)\vec a$. Check $\vec a=\vec b=\hat i$, $\vec c=\hat j$: LHS $\hat i\times\hat k=-\hat j$; RHS $0\cdot\hat i-1\cdot\hat j=-\hat j$.
**Useful**: $[\vec a\times\vec b\ \ \vec b\times\vec c\ \ \vec c\times\vec a]=[\vec a\,\vec b\,\vec c]^2$; $(\vec a\times\vec b)\cdot(\vec c\times\vec d)=(\vec a\cdot\vec c)(\vec b\cdot\vec d)-(\vec a\cdot\vec d)(\vec b\cdot\vec c)$.

## Standard results and shortcuts
- For unit vectors: $|\hat a-\hat b|=2\sin\frac\theta2$, $|\hat a+\hat b|=2\cos\frac\theta2$.
- Three unit vectors: $|\hat a-\hat b|^2+|\hat b-\hat c|^2+|\hat c-\hat a|^2=9-|\hat a+\hat b+\hat c|^2\le9$, so equality 9 means $\hat a+\hat b+\hat c=\vec0$ (PYQ jee_main-20260128s1-q10). Check: $6-2\sum\hat a\cdot\hat b$ and $|\sum\hat a|^2=3+2\sum\hat a\cdot\hat b$, sum $=9$.
- $\vec a\times\vec b=\vec a\times\vec c$ ($\vec a\neq\vec0$) gives $\vec b-\vec c=\lambda\vec a$, not $\vec b=\vec c$.
- $\vec a\cdot\vec b=\vec a\cdot\vec c$ gives $\vec a\perp(\vec b-\vec c)$.
- Max of $p|\vec u|+q|\vec v|$ with $|\vec u|^2+|\vec v|^2$ fixed: Cauchy-Schwarz $\le\sqrt{p^2+q^2}\sqrt{|\vec u|^2+|\vec v|^2}$ (PYQ jee_main-20260402s1-q14: $|3\vec a+2\vec b|^2+|3\vec a-2\vec b|^2=2(36+36)=144$, so max $=5\cdot12=60$, matches the stored key).
- Angle bisector direction of $\vec a,\vec b$: $\hat a+\hat b$ (internal), $\hat a-\hat b$ (external).
- Solving $\vec r\times\vec b=\vec c\times\vec b$, $\vec r\cdot\vec a=0$: $\vec r=\vec c+\lambda\vec b$, then fix $\lambda$ from the dot condition.

## Method templates
1. **Magnitude/angle from given magnitudes and products**: square the vector expression and expand with dot products; never compute components you do not have.
2. **Vector equations** ($\vec r\times\vec b=\vec c\times\vec b$, $\vec a\times\vec b=2\vec a\times\vec c$): move to one side, factor as $\vec u\times\vec v=\vec0$, conclude $\vec u=\lambda\vec v$, then use a dot/magnitude condition for $\lambda$.
3. **Area (triangle, parallelogram, quadrilateral)**: pick the two right vectors (sides or diagonals), cross, halve when required.
4. **Triple product expansions**: expand $\vec a\times(\vec b\times\vec c)$ with the BAC-CAB rule, then dot with a convenient vector to kill terms.
5. **Coplanarity / volume with a parameter**: write the $3\times3$ determinant, set to zero or to the given volume.
6. **Max/min of a magnitude expression**: reduce to one angle $\theta$ (then $\pm1$ bounds) or use Cauchy-Schwarz / parallelogram law.

## Common traps and misconceptions
- Cross product is not associative: $\vec a\times(\vec b\times\vec c)\ne(\vec a\times\vec b)\times\vec c$.
- Cancelling a vector in $\vec a\cdot\vec b=\vec a\cdot\vec c$ or $\vec a\times\vec b=\vec a\times\vec c$ is invalid.
- Area of parallelogram from diagonals needs the factor $\frac12$; from sides, none.
- Projection is on the second vector: divide by $|\vec b|$, not $|\vec a|$.
- Angle between vectors is in $[0,\pi]$; $\cos\theta<0$ is allowed (do not take modulus like the line-angle formula in 3D).

## How JEE Main asks it
MCQ and integer: given magnitudes and a cross/dot relation find $|\vec a\cdot\vec b|$ or $|\vec r|^2$; area of a quadrilateral/parallelogram from vertices or diagonals; solve a vector equation for $\vec r$; triple-product expansions with orthogonality conditions; max/min of combinations.

## PYQ evidence
84 tagged, all in `vectors`. Stems with two cross products or a dot with a cross (triple-product shape): 2024: 15 / 13, 2025: 2 / 3, 2026: 10 / 8 (overlapping keyword counts). Triple products are clearly still asked.
- jee_main-20240405s1-q65: "If A(1, -1, 2), B(5, 7, -6), C(3, 4, -10) and D(-1, -4, -2) are the vertices of a quadrilateral $ABCD$, then its area is:"
- jee_main-20260128s1-q10: "For three unit vectors $\vec{a}, \vec{b}, \vec{c}$ satisfying $|\vec{a} - \vec{b}|^2 + |\vec{b} - \vec{c}|^2 + |\vec{c} - \vec{a}|^2 = 9$ and $|2\vec{a} + k\vec{b} + k\vec{c}| = 3$, the positive value of $k$ is"
- jee_main-20260402s1-q14: "If $\vec{a}$ and $\vec{b}$ are two vectors such that $|\vec{a}| = 2$ and $|\vec{b}| = 3$, then the maximum value of $3\left|(3\vec{a} + 2\vec{b})\right| + 4\left|(3\vec{a} - 2\vec{b})\right|$ is:"
- jee_main-20240130s1-q77: "Let $A(2,3,5)$ and $C(-3,4,-2)$ be opposite vertices of a parallelogram ABCD if the diagonal $\overrightarrow{BD} = \hat{i} + 2\hat{j} + 3\hat{k}$ then the area of the parallelogram is equal to"

## Figures worth drawing
- Projection of $\vec a$ on $\vec b$ (right triangle).
- Parallelogram with sides and diagonals labelled, area both ways.
- Parallelepiped with $\vec a,\vec b,\vec c$ edges (box product = volume).
- Right-hand rule cycle $\hat i\to\hat j\to\hat k$.

## Needs verification
- Whether the vector triple product (and the scalar triple product) is in the NTA 2024+ syllabus text. PYQs use both, so the sheet keeps them.