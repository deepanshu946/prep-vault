// JEE Main Mathematics Ch 03: Matrices & Determinants
// Build and lint: node tools/notes/build_sheet.mjs math/matrices-determinants --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-matrices-determinants.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A high-scoring Linear Algebra staple: matrix algebra and special square matrices, determinant properties and cofactor expansions, nested adjoint/inverse chains, area and collinearity, and consistency of linear systems via Cramer’s rule and matrix methods.',
  refs: ['NCERT XII · Matrices', 'NCERT XII · Determinants'],
  scope: 'matrices & special types · powers & trace · determinants & properties · adjoint & inverse chains · area & collinearity · linear systems (AX = B, homogeneous).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Medium–High (2 Qs / shift)'],
  ['PYQ Split', 'Matrices 41% · Linear Systems 36% · Determinants 23%'],
  ['Format', '77% MCQ · 23% Numerical'],
  ['Syllabus', 'NTA Unit 3'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every determinant summarizes a square matrix; when non-zero it unlocks the inverse and a unique solution to AX = B.')}

${h3(1, 'Matrix Types, Algebra & Special Matrices')}
${C(r`<p>Matrix multiplication is <b>associative</b> and <b>distributive</b>, but generally <b>not commutative</b> ($AB \neq BA$). Always preserve factor order when taking transposes, inverses, or adjoints.</p>`)}
${DEF('2 × 2 Inverse & Counting Matrices', r`For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ with $ad-bc\neq 0$, $A^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Over a set of $s$ entries, there are $s^{n^2}$ total $n\times n$ matrices and $s^{n(n+1)/2}$ symmetric ones.`)}
${bento(
  span(6, F('Transpose & Reversal Rule', r`$(A^T)^T=A,\quad (AB)^T=B^TA^T$`, r`linear: $(kA+lB)^T=kA^T+lB^T$`)),
  span(6, F('Symmetric + Skew-Symmetric Split', r`$A=\dfrac{A+A^T}{2}+\dfrac{A-A^T}{2}$`, r`unique split for every square matrix $A$`)),
  span(6, F('Trace Properties', r`$\operatorname{tr}(A+B)=\operatorname{tr}A+\operatorname{tr}B,\quad \operatorname{tr}(AB)=\operatorname{tr}(BA)$`, r`$\operatorname{tr}(kA)=k\operatorname{tr}A$; cyclic: $\operatorname{tr}(ABC)=\operatorname{tr}(BCA)$`)),
  span(6, F('Cayley–Hamilton (2 × 2)', r`$A^2-(\operatorname{tr}A)A+|A|I=0$`, r`reduces high powers or gives $A^{-1}$ fast`)),
)}
${MATRIX('Special Square Matrices (Order n)',
  ['Type', 'Defining Relation', 'Key Property / Exam Shortcut'],
  [
    ['<b>Symmetric</b>', r`$A^T = A$`, r`$a_{ij}=a_{ji}$; $s^{n(n+1)/2}$ matrices over $s$-element set`],
    ['<b>Skew-Symmetric</b>', r`$A^T = -A$`, r`All diagonal entries $=0$; if $n$ is <b>odd</b>, $|A|=0$`],
    ['<b>Orthogonal</b>', r`$AA^T = A^TA = I$`, r`$A^{-1}=A^T$ and $|A|=\pm 1$; rows/cols orthonormal`],
    ['<b>Idempotent</b>', r`$A^2 = A$`, r`$(I+A)^n = I+(2^n-1)A$; $|A|\in\{0,1\}$`],
    ['<b>Involutory</b>', r`$A^2 = I$`, r`$A^{-1}=A$ and $|A|=\pm 1$`],
    ['<b>Nilpotent</b>', r`$A^k = 0$ (least $k$)`, r`$|A|=0$; for $A=I+N$, use binomial expansion`],
  ],
)}
${grid(2,
  STEPS('Finding Matrix Powers Aⁿ Fast', [
    r`Compute $A^2, A^3$ to spot a pattern (e.g. $A^2=kA$ or nilpotent part).`,
    r`For rotation $R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$, $R(\theta)^n=R(n\theta)$.`,
    r`If $A=I+N$ with $N^k=0$, expand $(I+N)^n$ binomially and stop at $N^{k-1}$.`,
  ]),
  box('trap', 'Trap — Matrix Algebra Failures', r`<p>$AB=0$ does <b>not</b> imply $A=0$ or $B=0$. Cancellation $AB=AC\implies B=C$ fails unless $A$ is invertible. Also $(A+B)^2=A^2+2AB+B^2$ holds <b>only if</b> $AB=BA$.</p>`),
)}

${h3(2, 'Determinants, Properties & Cofactors')}
${C(r`<p>The <b>determinant</b> $|A|$ is a scalar assigned to a square matrix. Elementary operation $R_i\to R_i+kR_j$ leaves $|A|$ unchanged; swapping two rows flips the sign; a common factor of any single row pulls straight out.</p>`)}
${SPLIT(G.sarrusRule, [
  F('Multiplicative & Basic Rules', r`$|AB|=|A||B|,\quad |A^T|=|A|,\quad |A^{-1}|=\dfrac{1}{|A|}$`, r`for triangular / diagonal $A$: $|A|=\prod a_{ii}$`),
  F('Scalar Multiple Rule (Order n)', r`$|kA| = k^n |A|$`, r`e.g. for $3\times 3$, $|2A|=8|A|$ — never $2|A|$`),
  F('Cofactor Row–Sum Identity', r`$\sum_{k=1}^{n} a_{ik}A_{jk} = \begin{cases}|A| & i=j\\ 0 & i\neq j\end{cases}$`, r`own cofactors $\to |A|$; another row’s $\to 0$`),
].join(''), 72)}
${GALLERY('Cofactor Signs, Area Scaling & Triangle Area', G.cofactorSign, G.matrixTransform, G.triangleArea)}
${bento(
  span(6, F('Vandermonde Determinant', r`$\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(a-b)(b-c)(c-a)$`, r`vanishes iff any two of $a,b,c$ are equal`)),
  span(6, F('Circulant Determinant', r`$\begin{vmatrix}a&b&c\\b&c&a\\c&a&b\end{vmatrix}=-(a^3+b^3+c^3-3abc)$`, r`add $R_1+R_2+R_3$ to pull out $(a+b+c)$`)),
  span(6, F('Area of Triangle & Collinearity', r`$\Delta=\tfrac{1}{2}\left|\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix}\right|$`, r`NCERT XII: three points are collinear iff $\Delta = 0$`)),
  span(6, F('Trig Max / Min Determinant Trick', r`$C_1\to C_1+C_2+C_3 \;\longrightarrow\; a+b\sin kx$`, r`when row sums match, factor out, zero rows, use $|\sin|\le 1$`)),
)}

${h3(3, 'Adjoint, Inverse & Nested Determinant Chains')}
${C(r`<p>The <b>adjoint</b> $\operatorname{adj}A$ is the transpose of the cofactor matrix. Never compute $3\times 3$ matrices explicitly inside a determinant chain — apply the rules below from the <b>inside out</b>.</p>`)}
${T('Determinant & Adjoint Rules — General Order n vs n = 2 and n = 3',
  ['Expression', 'General Order n', 'Order n = 2', 'Order n = 3'],
  [
    [r`$|kA|$`, r`$k^n |A|$`, r`$k^2 |A|$`, r`$k^3 |A|$`],
    [r`$|\operatorname{adj} A|$`, r`$|A|^{n-1}$`, r`$|A|$`, r`$|A|^2$`],
    [r`$\operatorname{adj}(\operatorname{adj} A)$`, r`$|A|^{n-2} A$`, r`$A$`, r`$|A|\,A$`],
    [r`$|\operatorname{adj}(\operatorname{adj} A)|$`, r`$|A|^{(n-1)^2}$`, r`$|A|$`, r`$|A|^4$`],
    [r`$|\operatorname{adj}^k A|$`, r`$|A|^{(n-1)^k}$`, r`$|A|$`, r`$|A|^{2^k}$`],
    [r`$\operatorname{adj}(kA)$`, r`$k^{n-1}\operatorname{adj} A$`, r`$k\,\operatorname{adj} A$`, r`$k^2\operatorname{adj} A$`],
  ],
)}
${bento(
  span(6, F('Fundamental Adjoint Identity', r`$A(\operatorname{adj}A)=(\operatorname{adj}A)A=|A|I_n$`, r`so $A^{-1}=\dfrac{\operatorname{adj}A}{|A|}$ for $|A|\neq 0$`)),
  span(6, F('Adjoint Reversal & Transpose', r`$\operatorname{adj}(AB)=\operatorname{adj}B\cdot\operatorname{adj}A,\quad \operatorname{adj}(A^T)=(\operatorname{adj}A)^T$`, r`order reverses just like $(AB)^{-1}=B^{-1}A^{-1}$`)),
  span(12, F('Characteristic Equation Shortcut (Roots of $|A - xI| = 0$)', r`$\sum\lambda_i = \operatorname{tr}A,\quad \prod\lambda_i = |A|,\quad \operatorname{tr}(A^k) = \sum\lambda_i^k$`, r`shortcut: NTA text does not name eigenvalues, but PYQs ask for roots of $|A-xI|=0$`)),
)}
${grid(2,
  STEPS('Evaluating Nested Adjoint Determinants', [
    r`Replace every matrix product $|XY|$ with $|X||Y|$ and every $|X^T|$ with $|X|$.`,
    r`Peel factors <b>inside out</b>: $|kM|=k^n|M|$ and $|\operatorname{adj}M|=|M|^{n-1}$.`,
    r`Track prime bases ($2, 3, |A|, |B|$) as exponents instead of multiplying big numbers.`,
  ]),
  box('trap', 'Trap — Adjoint Order & Inverse', r`<p>$\operatorname{adj}(AB)\neq \operatorname{adj}A\cdot\operatorname{adj}B$ — the order <b>reverses</b>! Also for $2\times 2$, $\operatorname{adj}(\operatorname{adj}A)=A$ (exponent $n-2=0$), and $|\operatorname{adj}(kA)|=(k^{n-1})^n|A|^{n-1}=k^{n(n-1)}|A|^{n-1}$.</p>`),
)}

<!--pb-->
${h3(4, 'Linear Systems (AX = B) & Consistency')}
${C(r`<p>For a $3\times 3$ system $AX=B$, let $D=|A|$, and let $D_x, D_y, D_z$ be obtained by replacing the $x, y, z$ column with $B$. Use the decision tree below to classify every parameter question.</p>`)}
${MAP('Consistency Decision Tree — Cramer’s Rule & Matrix Method', G.cramerTree, 'For non-homogeneous systems, D = Dₓ = Dᵧ = D_z = 0 does not guarantee infinitely many solutions — always verify by elimination.')}
${GALLERY('Geometric Meaning of Three Planes', G.planesUnique, G.planesLine, G.planesInconsistent)}
${bento(
  span(6, F('Cramer’s Rule & Matrix Method', r`$x=\dfrac{D_x}{D},\ y=\dfrac{D_y}{D},\ z=\dfrac{D_z}{D}\quad\Longleftrightarrow\quad X=A^{-1}B$`, r`unique solution when $D=|A|\neq 0$`)),
  span(6, F('Homogeneous System AX = 0', r`$\text{Trivial: } D\neq 0 \;\;|\;\; \text{Non-trivial: } D=0$`, r`non-trivial means infinitely many solutions`)),
)}
${grid(2,
  DIMCHK('Sanity Checks for Parameter Systems', [
    r`Compute $D=0$ first to pin down the critical parameter values.`,
    r`For <b>infinitely many</b> solutions, compute the simplest $D_i=0$ first (often linear in one parameter).`,
    r`Substitute candidate parameters back into the 3 equations to rule out parallel planes.`,
  ]),
  box('trap', 'Trap — Homogeneous Non-Trivial Solutions', r`<p>For $AX=0$, $(0,0,0)$ is always a solution. <b>Non-trivial</b> (infinitely many) solution means <b>$D=0$</b>, NOT $D\neq 0$! Trig-parameter questions typically ask for the sum of $\theta$ solving $D(\theta)=0$.</p>`),
)}

<!--pb-->
${h3(5, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Infinitely Many Solutions (JEE Main 2024)', r`<p>The system $2x+3y-z=5$, $x+\alpha y+3z=-4$, $3x-y+\beta z=7$ has infinitely many solutions. Find $13\alpha\beta$.</p><p><b>Method:</b> $D_z = \begin{vmatrix}2&3&5\\1&\alpha&-4\\3&-1&7\end{vmatrix} = -\alpha-70=0 \Rightarrow \alpha=-70$. Then $D = -143\beta-176=0 \Rightarrow \beta=-\tfrac{16}{13}$.</p>`, r`Answer: $13(-70)(-\tfrac{16}{13}) = \mathbf{1120}$`),
  ex('Example 2 · Determinant Product Chain (JEE Main 2024)', r`<p>$A, B$ are $3\times 3$ with $|A|=3$, $|B|=2$. Evaluate $\left|A^TA(\operatorname{adj}(2A))^{-1}(\operatorname{adj}(4B))(\operatorname{adj}(AB))^{-1}AA^T\right|$.</p><p><b>Method:</b> Substitute dets ($n=3$): $|\operatorname{adj}(2A)|=24^2=576$, $|\operatorname{adj}(4B)|=128^2=16384$, $|\operatorname{adj}(AB)|=6^2=36$. Multiply: $3\cdot 3\cdot\tfrac{1}{576}\cdot 16384\cdot\tfrac{1}{36}\cdot 3\cdot 3$.</p>`, r`Answer: $\dfrac{16384}{256} = \mathbf{64}$`),
)}
${grid(2,
  ex('Example 3 · Characteristic Roots Shortcut (JEE Main 2024)', r`<p>$A$ is a $2\times 2$ real matrix. If roots of $|A-xI|=0$ are $-1$ and $3$, find the sum of diagonal elements of $A^2$.</p><p><b>Method:</b> Eigenvalues of $A$ are $-1, 3$; eigenvalues of $A^2$ are $(-1)^2=1$ and $3^2=9$. Sum equals $\operatorname{tr}(A^2)$.</p>`, r`Answer: $1 + 9 = \mathbf{10}$`),
  ex('Example 4 · Trig Determinant Max / Min (JEE Main 2025)', r`<p>Let $M, m$ be max &amp; min of $f(x)=\begin{vmatrix}1+\sin^2x&\cos^2x&4\sin 4x\\\sin^2x&1+\cos^2x&4\sin 4x\\\sin^2x&\cos^2x&1+4\sin 4x\end{vmatrix}$. Find $M^4-m^4$.</p><p><b>Method:</b> $R_2-R_1=(-1,1,0)$, $R_3-R_1=(-1,0,1)$ gives $f(x)=2+4\sin 4x$. So $M=6$, $m=-2$.</p>`, r`Answer: $6^4 - (-2)^4 = \mathbf{1280}$`),
)}
${grid(2,
  ex('Example 5 · No Solution Parameter (JEE Main 2026)', r`<p>$x+2y+z=5$, $2x+y+\alpha z=5$, $8x+4y+\beta z=18$ has no solution. Find $\beta/\alpha$.</p><p><b>Method:</b> $D = 12\alpha-3\beta = 0 \Rightarrow \beta=4\alpha$. Also $4(\text{eq 2})-\text{eq 3}$ gives $0=2$, confirming inconsistency.</p>`, r`Answer: $\dfrac{\beta}{\alpha} = \mathbf{4}$`),
  ex('Example 6 · Nested Adjoint Power (Arch.)', r`<p>$A$ is $3\times 3$ with $|A|=2$. Write $|\operatorname{adj}(2\operatorname{adj}(3A))|=2^p\cdot 3^q$. Find $p+q$.</p><p><b>Method:</b> $|3A|=2\cdot 3^3 \Rightarrow |\operatorname{adj}(3A)|=2^2\cdot 3^6 \Rightarrow |2\operatorname{adj}(3A)|=2^5\cdot 3^6 \Rightarrow \text{outer}=2^{10}\cdot 3^{12}$.</p>`, r`Answer: $p+q = 10+12 = \mathbf{22}$`),
)}

${h3(6, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`<b>Order matters:</b> $(AB)^T=B^TA^T$, $(AB)^{-1}=B^{-1}A^{-1}$, $\operatorname{adj}(AB)=\operatorname{adj}B\cdot\operatorname{adj}A$.`,
  r`<b>Powers of $n$:</b> $|kA|=k^n|A|$, $|\operatorname{adj}A|=|A|^{n-1}$, $|\operatorname{adj}^k A|=|A|^{(n-1)^k}$, $\operatorname{adj}(\operatorname{adj}A)=|A|^{n-2}A$.`,
  r`<b>Skew-symmetric:</b> diagonal $=0$, odd order $\implies |A|=0$. <b>Orthogonal:</b> $A^{-1}=A^T$, $|A|=\pm 1$.`,
  r`<b>Never multiply out</b> long determinant chains — substitute each factor’s determinant and track prime exponents.`,
  r`<b>Linear systems:</b> $D\neq 0$ unique; $D=0$, some $D_i\neq 0$ none; $D=D_i=0$ check by elimination; homogeneous non-trivial $\iff D=0$.`,
])}
{{CTA}}`