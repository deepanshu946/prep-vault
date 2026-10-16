---
chapter: matrices-determinants
name: Matrices & Determinants
nta_topics: ["Unit 3 Matrices and Determinants: matrices, algebra of matrices, type of matrices, determinants and matrices of order two and three; evaluation of determinants; area of triangles using determinants; adjoint and evaluation of inverse of a square matrix using determinants; test of consistency and solution of simultaneous linear equations in two or three variables using matrices (first sentence quoted by mirrors, rest summarised by fetcher, verify)"]
ncert: ["XII: Matrices", "XII: Determinants"]
reference_books: ["Cengage (G. Tewani), Linear Algebra: Matrices; Determinants", "Arihant (Amit M. Agarwal), Algebra: Matrices; Determinants"]
tier: medium
confidence: high
---
## Subtopics (revision order)
- matrices: types, algebra, transpose, symmetric/skew, special matrices (orthogonal, idempotent, involutory, nilpotent), powers, counting matrices.
- determinants: expansion, properties, adjoint and inverse, determinant of products and adjoints, area and collinearity.
- linear-systems: consistency (Cramer and matrix method), homogeneous systems, parameter values for unique / none / infinitely many solutions.

## Must-know formulas
### Matrix algebra (A, B square of order n)
**Transpose**: $(AB)^T=B^TA^T$, $(A^T)^T=A$.
**Inverse**: $(AB)^{-1}=B^{-1}A^{-1}$, $(A^T)^{-1}=(A^{-1})^T$, $A^{-1}=\frac{\operatorname{adj}A}{|A|}$ ($|A|\ne0$).
**Adjoint identity**: $A(\operatorname{adj}A)=(\operatorname{adj}A)A=|A|I_n$.
**Symmetric + skew split**: $A=\frac{A+A^T}2+\frac{A-A^T}2$.
**Trace**: $\operatorname{tr}(A+B)=\operatorname{tr}A+\operatorname{tr}B$, $\operatorname{tr}(AB)=\operatorname{tr}(BA)$, $\operatorname{tr}(kA)=k\operatorname{tr}A$.
**2x2 inverse**: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
**Cayley-Hamilton (2x2)**: $A^2-(\operatorname{tr}A)A+|A|I=0$.
### Determinants (order n)
**Scalar**: $|kA|=k^n|A|$. **Product**: $|AB|=|A||B|$, $|A^T|=|A|$, $|A^{-1}|=\frac1{|A|}$.
**Adjoint**: $|\operatorname{adj}A|=|A|^{n-1}$; $\operatorname{adj}(\operatorname{adj}A)=|A|^{n-2}A$; $|\operatorname{adj}(\operatorname{adj}A)|=|A|^{(n-1)^2}$; k-fold: $|\operatorname{adj}^kA|=|A|^{(n-1)^k}$.
**Adjoint of product / scalar**: $\operatorname{adj}(AB)=\operatorname{adj}B\cdot\operatorname{adj}A$; $\operatorname{adj}(kA)=k^{n-1}\operatorname{adj}A$; $\operatorname{adj}(A^T)=(\operatorname{adj}A)^T$.
**Cofactor sums**: $\sum_k a_{ik}A_{jk}=|A|$ if $i=j$, $0$ if $i\ne j$ (row times another row's cofactors).
**Area of triangle**: $\Delta=\frac12\left|\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix}\right|$; collinear iff the determinant is 0.
**Skew-symmetric**: diagonal entries 0; odd order gives $|A|=0$.
**Orthogonal**: $AA^T=I\Rightarrow|A|=\pm1$, $A^{-1}=A^T$.
### Linear systems $AX=B$ (3 unknowns), $D=|A|$, $D_x,D_y,D_z$ by Cramer
**Unique**: $D\ne0$, $x=\frac{D_x}D$ etc., $X=A^{-1}B$.
**No solution**: $D=0$ and at least one of $D_x,D_y,D_z\ne0$ (equivalently $(\operatorname{adj}A)B\ne0$).
**Infinitely many or none**: $D=D_x=D_y=D_z=0$: check by elimination (two equations proportional / third a combination).
**Homogeneous** $AX=0$: only trivial solution iff $D\ne0$; non-trivial (infinitely many) iff $D=0$.

## Standard results and shortcuts
- Eigenvalue shortcut (not named in NTA text, but PYQs use $|A-xI|=0$): roots $\lambda_i$ satisfy $\sum\lambda_i=\operatorname{tr}A$, $\prod\lambda_i=|A|$; eigenvalues of $A^k$ are $\lambda_i^k$, so $\operatorname{tr}(A^2)=\sum\lambda_i^2$ (PYQ 20240127s2-q86: roots -1, 3 give 10).
- Idempotent $A^2=A$; involutory $A^2=I$ ($A^{-1}=A$); nilpotent $A^k=0$ ($|A|=0$).
- If $A^2=A$ then $(I+A)^n=I+(2^n-1)A$.
- Number of n x n matrices with entries from a set of size s: $s^{n^2}$; symmetric ones: $s^{n(n+1)/2}$; skew-symmetric with entries from a set containing 0 and closed under negation: diagonal forced 0, choose $\frac{n(n-1)}2$ upper entries.
- Determinant is unchanged by $R_i\to R_i+kR_j$; swapping two rows changes the sign; a common factor of a row comes out; two equal/proportional rows give 0.
- $\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(a-b)(b-c)(c-a)$.
- $\begin{vmatrix}a&b&c\\b&c&a\\c&a&b\end{vmatrix}=-(a^3+b^3+c^3-3abc)$.
- Determinant of a triangular / diagonal matrix = product of diagonal entries.

## Method templates
1. **Determinant of a long product of A, B, adj, inverse, transpose**: replace each factor by its determinant using $|kA|=k^n|A|$, $|\operatorname{adj}A|=|A|^{n-1}$, $|A^{-1}|=|A|^{-1}$; never compute matrices. PYQ 20240405s1-q68: $3\cdot3\cdot\frac{1}{576}\cdot16384\cdot\frac{1}{36}\cdot3\cdot3=64$.
2. **Nested adjoints** like $\det(3\operatorname{adj}(2\operatorname{adj}((\det A)A)))$: work from the inside out, each step $|kM|=k^3|M|$ and $|\operatorname{adj}M|=|M|^2$; keep powers of 2 and 3 separate.
3. **System with parameters**: set $D=0$ (gives the special values); then for "no solution" pick values where some $D_i\ne0$; for "infinitely many" require all $D_i=0$ (often $D_z$ is the easiest, as it is linear in one parameter). PYQ 20240201s1-q71: $D_z=0\Rightarrow\alpha=-70$, $D=0\Rightarrow\beta=-\frac{16}{13}$, $13\alpha\beta=1120$.
4. **Homogeneous system with trig parameter**: $D(\theta)=0$, factor into trig equation, list solutions in the interval and sum.
5. **Determinant with sin/cos entries, max/min**: add all rows (or columns) to one when a row sum is constant, take it out, then make zeros; reduce to $a+b\sin k x$ and use $|\sin|\le1$.
6. **Matrix power $A^n$**: compute $A^2$, $A^3$ to see a pattern (nilpotent part, $A^2=kA$, rotation matrix $R(\theta)^n=R(n\theta)$); or split $A=I+N$ with $N$ nilpotent and use the binomial theorem.
7. **Matrix equation like $A^TA=3I$ or $A^2=I$**: write entries, compare to get equations in the unknowns, count real solutions.
8. **Given $A$ satisfies a polynomial**: use Cayley-Hamilton to reduce higher powers or get $A^{-1}$ (multiply the relation by $A^{-1}$).

## Common traps and misconceptions
- $|kA|=k^n|A|$, not $k|A|$: for a 3x3, $|2A|=8|A|$.
- $AB=0$ does not imply $A=0$ or $B=0$; $AB=AC$ does not give $B=C$ unless A is invertible.
- $(A+B)^2=A^2+2AB+B^2$ only if $AB=BA$.
- $\operatorname{adj}(AB)=\operatorname{adj}B\operatorname{adj}A$ (order reverses), as with inverse and transpose.
- In three unknowns, $D=0$ with all $D_i=0$ does not guarantee infinitely many solutions; inconsistent planes are possible. Check one equation pair.
- Cofactor $A_{ij}=(-1)^{i+j}M_{ij}$: sign pattern starts + at top-left.
- $\operatorname{adj}(\operatorname{adj}A)=|A|^{n-2}A$: for 2x2 this is just A.
- "Non-trivial solution" in a homogeneous system means $D=0$, not $D\ne0$.

## How JEE Main asks it
- MCQ mostly (51 of 66 tagged in 2019/24/25), numericals for a determinant value, a trace or $|3m+2n|$ type combination.
- Systems: values of parameters for no / infinitely many solutions (very frequent, 24 tagged), homogeneous with trig parameters.
- Matrices: determinant of products with adj and inverse, $A^n$ patterns, $A^TA=kI$ conditions, number of matrices satisfying a property, characteristic-equation questions.
- Determinants: max/min of a determinant with trig entries, cofactor sums.

## PYQ evidence
66 tagged (2019/24/25): matrices 27, linear-systems 24, determinants 15; plus 32 in 2026 papers.
- jee_main-20240201s1-q71: "If the system of equations $2x + 3y - z = 5$ $x + \alpha y + 3z = -4$ $3x - y + \beta z = 7$ has infinitely many solutions, then $13\alpha\beta$ is equal to" (answer 1120, checked)
- jee_main-20240405s1-q68: "Let $A$ and $B$ be two square matrices of order 3 such that $|A|=3$ and $|B|=2$. Then $\left|\mathrm{A}^{\mathrm{T}}\mathrm{A}(\mathrm{adj}(2\mathrm{~A}))^{-1}(\mathrm{adj}(4\mathrm{~B}))(\mathrm{adj}(\mathrm{AB}))^{-1}\mathrm{AA}^{\mathrm{T}}\right|$ is equal to:" (answer 64, checked)
- jee_main-20240127s2-q86: "Let A be a $2 \times 2$ real matrix and I be the identity matrix of order 2. If the roots of the equation $\left| A - xI \right| = 0$ be -1 and 3, then the sum of the diagonal elements of the matrix $A^{2}$ is ___." (answer 10)
- jee_main-20250129s1-q14: "Let M and m respectively be the maximum and the minimum values of $f(x) = \begin{vmatrix} 1 + \sin^2 x & \cos^2 x & 4\sin 4x \\ \sin^2 x & 1 + \cos^2 x & 4\sin 4x \\ \sin^2 x & \cos^2 x & 1 + 4\sin 4x \end{vmatrix}, x \in \mathbb{R}$ Then $M^4 - m^4$ is equal to:" (answer 1280: $f=2+4\sin4x$, $M=6$, $m=-2$)
- jee_main-20260402s1-q03: "Let $\alpha, \beta \in \mathbb{R}$ be such that the system of linear equations $x + 2y + z = 5$ $2x + y + \alpha z = 5$ $8x + 4y + \beta z = 18$ has no solution. Then $\frac{\beta}{\alpha}$ is equal to:" (2026 paper; $D=12\alpha-3\beta=0\Rightarrow\frac\beta\alpha=4$)

## Figures worth drawing
- Decision tree for $AX=B$: $D\ne0$ unique; $D=0$: some $D_i\ne0$ no solution; all $D_i=0$ check further. Side branch for homogeneous.
- Table of determinant/adjoint rules for order n with the n = 3 values filled in ($|kA|=k^3|A|$, $|\operatorname{adj}A|=|A|^2$, ...).
- Sign chessboard for cofactors.
- Three planes: meeting at a point, along a line, no common point.

## Needs verification
- NTA Unit 3 wording after the first sentence was summarised by the fetcher; text above is recalled. Confirm on the NTA PDF.
- Eigenvalues are not named in the NTA text; questions phrase them as roots of $|A-xI|=0$. Keep the shortcut but label it as such.
- None of the formulas: all identities above were checked numerically (including $f(x)=2+4\sin4x$ for jee_main-20250129s1-q14, Vandermonde and circulant forms, $(I+A)^n$ for idempotent A).
