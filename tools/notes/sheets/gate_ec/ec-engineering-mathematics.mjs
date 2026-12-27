// GATE EC Engineering Mathematics — Comprehensive Revision Sheet (v2.1+)
// Build & lint: node tools/notes/build_sheet.mjs ec/engineering-mathematics --exam gate_ec --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/ec-engineering-mathematics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE EC revision guide for Engineering Mathematics (242 PYQs, 2010–2026): Probability & Statistics (Bayes, RVs, joint/mutual information, Binomial, Poisson, Normal, Exponential, Uniform), Linear Algebra (matrices, determinants, rank, linear systems, eigenvalues, Cayley–Hamilton), Calculus & Vector Calculus (limits, MVT, extrema, series convergence, gradient/divergence/curl, surface normals, Fourier & Laplace transforms), Differential Equations (first/second-order ODEs, state-space, PDE basics), and Complex Analysis (Cauchy–Riemann, contour integrals, Laurent series, residues).',
  refs: ['GATE EC Official Syllabus', 'Erwin Kreyszig · Advanced Engineering Mathematics', 'Gilbert Strang · Linear Algebra', 'Sheldon Ross · Probability'],
  scope: 'probability-statistics (81) · linear-algebra (57) · calculus (51) · differential-equations (35) · complex-analysis (18) · 242 tagged PYQs.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '13–15 Marks (~242 PYQs)'],
  ['PYQ Split', 'PS 33% · LA 24% · Calc 21% · DE 14% · CX 7%'],
  ['Format', '60% MCQ · 36% NAT · 4% MSQ'],
  ['Syllabus', 'GATE EC Official'],
])}
${MAP('Big-Picture Concept Map — Engineering Mathematics', G.conceptMap, 'All five official GATE EC Engineering Mathematics subtopics with their 2010–2026 PYQ share.')}

${h3(1, 'Probability & Statistics I — Axioms, Bayes & Random Variables')}
${C(r`<p>Probability & Statistics is the largest section in GATE EC Engineering Mathematics (81 PYQs, 33%). The most common traps involve <b>conditional probability / urn models</b>, <b>mutually exclusive vs independent</b> events, <b>linearity of expectation</b>, and <b>joint/conditional distributions</b> (including entropy and mutual information).</p>`)}
${MAP('Two-Draw Without Replacement Tree (2R, 2B Pot)', G.bayesTree, 'Drawing two balls without replacement: P(different colors) = P(RB) + P(BR) = 1/3 + 1/3 = 2/3.')}
${bento(
  span(6, F('Conditional & Bayes Theorem', r`$P(H_k\mid E)=\dfrac{P(H_k)\,P(E\mid H_k)}{\sum_i P(H_i)\,P(E\mid H_i)}$`, r`denominator is total probability $P(E)$`)),
  span(6, F('Linearity of Expectation & Variance', r`$E[aX+bY]=aE[X]+bE[Y]$`, r`for independent $X,Y$: $\operatorname{Var}(aX+bY)=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)$`)),
  span(6, F('Independence vs Mutual Exclusion', r`$P(A\cap B)=P(A)P(B)$ (indep.)`, r`if $P(A),P(B)\gt 0$, disjoint events are NEVER independent`)),
  span(6, F('Variance, Covariance & Correlation', r`$\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$`, r`$\rho_{XY}=\dfrac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}\in[-1,1]$`)),
)}
${grid(2,
  DEF('Entropy & Mutual Information', r`For discrete RVs $X,Y$: $H(X)=-\sum p(x)\log_2 p(x)$. Mutual information is $I(X;Y)=H(X)+H(Y)-H(X,Y)=\sum p(x,y)\log_2\frac{p(x,y)}{p(x)p(y)}\ge 0$, with equality iff $X,Y$ are independent.`),
  box('key', 'Key Idea — Markov & Chebyshev Bounds', r`<p><b>Markov</b> ($X\ge 0$): $P(X\ge a)\le E[X]/a$.<br><b>Chebyshev</b>: $P(|X-\mu|\ge k\sigma)\le 1/k^2$.</p>`),
)}

${h3(2, 'Probability & Statistics II — Standard Distributions & Statistics')}
${C(r`<p>Recognize distribution PDFs/PMFs instantly by their algebraic form—GATE EC frequently gives an explicit Gaussian $f(x)$ or Poisson/Exponential/Uniform formula and asks for $\mu$, $\sigma^2$, covariance, or a tail probability.</p>`)}
${T('Discrete & Continuous Distributions Summary',
  ['Distribution', 'PMF / PDF', 'Mean $E[X]$', 'Variance $\\operatorname{Var}(X)$'],
  [
    ['<b>Binomial</b>$(n,p)$', r`$\binom{n}{k}p^k(1-p)^{n-k}$`, r`$np$`, r`$np(1-p)$`],
    [r`<b>Poisson</b>$(\lambda)$`, r`$e^{-\lambda}\lambda^k/k!$`, r`$\lambda$`, r`$\lambda$`],
    [r`<b>Geometric</b>$(p)$`, r`$(1-p)^{k-1}p,\ k\ge 1$`, r`$1/p$`, r`$(1-p)/p^2$`],
    [r`<b>Uniform</b>$(a,b)$`, r`$1/(b-a),\ x\in[a,b]$`, r`$(a+b)/2$`, r`$(b-a)^2/12$`],
    [r`<b>Exponential</b>$(\lambda)$`, r`$\lambda e^{-\lambda x},\ x\ge 0$`, r`$1/\lambda$`, r`$1/\lambda^2$`],
    [r`<b>Normal</b>$(\mu,\sigma^2)$`, r`$\dfrac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}$`, r`$\mu$`, r`$\sigma^2$`],
  ],
)}
${grid(2,
  MAP('Normal Empirical Rule (68–95–99.7%)', G.normalRule, 'Match the exponent −(x−μ)²/(2σ²) directly to read μ and σ.'),
  MAP('Binomial vs Poisson Approximation', G.binomPoisson, 'For large n and small p, Poisson(λ = np) closely tracks Binomial(n, p).'),
)}
${grid(2,
  STEPS('Expectation & Covariance Shortcut', [
    r`Check independence first: if $X\perp N$, then $E[g(X)h(N)]=E[g(X)]E[h(N)]$.`,
    r`For symmetric RVs like $U(-1,1)$ or $\mathcal{N}(0,1)$, all odd moments vanish ($E[X]=E[X^3]=0$).`,
    r`Use $E[X^2]=\operatorname{Var}(X)+(E[X])^2$ to compute higher moments quickly.`,
  ]),
  box('trap', 'Trap — Uncorrelated ≠ Independent', r`<p>If $Y=X^2$ and $X\sim U(-1,1)$, then $\operatorname{Cov}(X,Y)=E[X^3]-E[X]E[X^2]=0$, so $X,Y$ are <b>uncorrelated</b>—yet strictly dependent! Independence implies uncorrelatedness, not the converse (except jointly Gaussian RVs).</p>`),
)}

<!--pb-->
${h3(3, 'Linear Algebra I — Matrices, Determinants & Rank')}
${C(r`<p>Linear Algebra accounts for 24% of GATE EC Engineering Mathematics (57 PYQs). Focus on <b>determinant scaling</b>, <b>rank–nullity</b>, <b>special matrices</b> (orthogonal, Hermitian, symmetric, skew-symmetric, idempotent), and <b>elementary row operations</b>.</p>`)}
${bento(
  span(6, F('Determinant Scaling & Product', r`$\det(kA)=k^n\det(A),\quad \det(AB)=\det(A)\det(B)$`, r`for $n\times n$ matrix $A$; $\det(A^{-1})=1/\det(A)$`)),
  span(6, F('Rank–Nullity Theorem', r`$\operatorname{rank}(A)+\operatorname{nullity}(A)=n$`, r`for $m\times n$ matrix $A$ ($n$ = number of columns)`)),
  span(6, F('Trace & Product of Eigenvalues', r`$\operatorname{tr}(A)=\sum\lambda_i,\quad \det(A)=\prod\lambda_i$`, r`trace is invariant under similarity $P^{-1}AP$`)),
  span(6, F('Orthogonal & Unitary Matrix', r`$Q^TQ=I\implies Q^{-1}=Q^T$`, r`Unitary: $U^HU=I$; $|\det(U)|=1$; preserves $\|x\|_2$`)),
)}
${T('Special Square Matrices — Quick Properties',
  ['Type', 'Definition', 'Eigenvalues', 'Key Property'],
  [
    ['<b>Symmetric / Hermitian</b>', r`$A^T=A$ / $A^H=A$`, 'Always real', r`Eigenvectors for distinct $\lambda$ are orthogonal`],
    ['<b>Skew-symmetric</b>', r`$A^T=-A$`, 'Zero or pure imaginary', r`Odd $n\implies\det(A)=0$; diagonal $=0$`],
    ['<b>Idempotent</b>', r`$A^2=A$`, r`$\lambda\in\{0,1\}$`, r`$\operatorname{rank}(A)=\operatorname{tr}(A)$`],
    ['<b>Nilpotent</b>', r`$A^k=0$`, r`All $\lambda=0$`, r`$\operatorname{tr}(A)=0,\ \det(A)=0$`],
  ],
)}
${box('trap', 'Trap — Null Space & Singular Matrix', r`<p>If any non-zero vector $\mathbf{v}\ne\mathbf{0}$ lies in $\operatorname{Null}(A)$, then $A\mathbf{v}=\mathbf{0}$, so $0$ is an eigenvalue, $\det(A)=0$, $A$ is singular, and $\operatorname{rank}(A)\le n-1$. Always check pivot rows in upper-triangular matrices!</p>`)}

${h3(4, 'Linear Algebra II — Linear Systems Ax = b & Eigenvalues')}
${C(r`<p>For a linear system $A\mathbf{x}=\mathbf{b}$ with $m$ equations and $n$ unknowns, solution existence and uniqueness depend solely on comparing $\operatorname{rank}(A)$ with $\operatorname{rank}([A\mid\mathbf{b}])$ (Rouché–Capelli theorem).</p>`)}
${SPLIT(
  MAP('Geometric Action of Eigenvalues & Eigenvectors', G.eigenGeom),
  PTS('Eigenvalue Takeaways', [
    r`Symmetric $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ maps the unit circle into an ellipse aligned along its orthogonal eigenvectors.`,
    r`$\mathbf{v}_1=(1,1)/\sqrt{2}$ is stretched by $\lambda_1=3$; $\mathbf{v}_2=(-1,1)/\sqrt{2}$ is preserved with $\lambda_2=1$.`,
    r`<b>Characteristic equation</b>: $\det(A-\lambda I)=0$.`,
    r`<b>Cayley–Hamilton</b>: every matrix satisfies its own characteristic polynomial $p(A)=0$.`,
  ]),
  78,
)}
${MATRIX('Consistency & Solutions of Ax = b (m × n)',
  ['Condition', 'System Type', 'Number of Solutions'],
  [
    [r`$\operatorname{rank}(A) \lt \operatorname{rank}([A\mid\mathbf{b}])$`, 'Inconsistent', 'No solution (0)'],
    [r`$\operatorname{rank}(A)=\operatorname{rank}([A\mid\mathbf{b}])=n$`, 'Consistent (full column rank)', 'Unique solution (1)'],
    [r`$\operatorname{rank}(A)=\operatorname{rank}([A\mid\mathbf{b}]) \lt n$`, 'Consistent (underdetermined)', r`Infinitely many ($n-r$ free vars)`],
  ],
)}
${bento(
  span(6, F('Algebraic vs Geometric Multiplicity', r`$1 \le \operatorname{GM}(\lambda) \le \operatorname{AM}(\lambda) \le n$`, r`diagonalizable iff $\operatorname{GM}(\lambda)=\operatorname{AM}(\lambda)$ for all $\lambda$`)),
  span(6, F('Eigenvalues of Powers & Inverses', r`$A^k\to\lambda^k,\quad A^{-1}\to 1/\lambda,\quad A+cI\to\lambda+c$`, r`same eigenvectors; $\max\operatorname{AM}=n$ for any $n\times n$ matrix`)),
)}

${h3(5, 'Calculus I — Limits, Extrema, Series & Transforms')}
${C(r`<p>Calculus & Vector Calculus contribute 51 PYQs (21%). Core single-variable topics include <b>L’Hôpital’s rule</b>, <b>MVT</b>, <b>local/global extrema</b>, <b>series convergence tests</b>, and <b>Fourier/Laplace transforms</b> for signals.</p>`)}
${SPLIT(
  MAP('Extrema & Inflection Points — f(x) = x³ − 3x', G.calculusExtrema),
  PTS('Single-Variable Calculus Takeaways', [
    r`<b>First derivative test</b>: $f'(x)=3x^2-3=0\implies x=\pm 1$ (critical points).`,
    r`<b>Second derivative test</b>: $f''(x)=6x$. $f''(-1)=-6\lt 0$ (local max); $f''(1)=6\gt 0$ (local min).`,
    r`<b>Inflection point</b>: $f''(x)=0$ with sign change at $x=0$.`,
    r`<b>Even/Odd Integral</b>: on $[-a,a]$, odd terms integrate to $0$; even terms double: $2\int_0^a f(x)\,dx$.`,
  ]),
  78,
)}
${bento(
  span(6, F('Standard Limits & MVT', r`$\lim_{x\to 0}\dfrac{\sin x}{x}=1,\quad f'(c)=\dfrac{f(b)-f(a)}{b-a}$`, r`L’Hôpital applies ONLY to $0/0$ or $\infty/\infty$`)),
  span(6, F('Series Convergence Tests', r`$p\text{-series }\sum \dfrac{1}{n^p}:\ \text{conv. iff } p \gt 1$`, r`Ratio test: $L=\lim|a_{n+1}/a_n|$; conv. if $L\lt 1$, div. if $L\gt 1$`)),
  span(6, F('Fourier Transform (Real Signal)', r`$F(\omega)=\int_{-\infty}^{\infty}f(t)e^{-j\omega t}\,dt$`, r`Real $f(t)\implies F(-\omega)=F^*(\omega)$ (conjugate symmetric)`)),
  span(6, F('Laplace Transform Essentials', r`$\mathcal{L}\{e^{-at}u(t)\}=\dfrac{1}{s+a},\quad \mathcal{L}\{f'(t)\}=sF(s)-f(0^-)$`, r`Initial/Final value theorems require poles in LHP (except $s=0$)`)),
)}

${h3(6, 'Calculus II — Vector Calculus (Grad, Div, Curl & Theorems)')}
${C(r`<p>Vector calculus is a high-yield GATE EC staple. Master the <b>del operator</b> $\nabla = \hat{i}\frac{\partial}{\partial x}+\hat{j}\frac{\partial}{\partial y}+\hat{k}\frac{\partial}{\partial z}$, surface normals, directional derivatives, and the three integral theorems.</p>`)}
${bento(
  span(4, F('Gradient & Unit Normal', r`$\nabla\phi,\quad \hat{n}=\pm\dfrac{\nabla\phi}{\|\nabla\phi\|}$`, r`normal to surface $\phi(x,y,z)=c$`)),
  span(4, F('Divergence & Solenoidal', r`$\nabla\cdot\mathbf{F}=\dfrac{\partial F_x}{\partial x}+\dfrac{\partial F_y}{\partial y}+\dfrac{\partial F_z}{\partial z}$`, r`$\nabla\cdot\mathbf{F}=0\implies$ solenoidal`)),
  span(4, F('Curl & Irrotational', r`$\nabla\times\mathbf{F}=0\implies$ conservative`, r`$\mathbf{F}=\nabla\phi$ (path-independent)`)),
  span(6, F('Directional Derivative', r`$D_{\hat{u}}\phi = \nabla\phi\cdot\hat{u}$`, r`max rate of increase $= \|\nabla\phi\|$ along $\nabla\phi$`)),
  span(6, F('Vector Identities', r`$\nabla\cdot(\nabla\times\mathbf{F})=0,\quad \nabla\times(\nabla\phi)=\mathbf{0}$`, r`Laplacian: $\nabla^2\phi=\nabla\cdot(\nabla\phi)$`)),
)}
${T('Fundamental Integral Theorems of Vector Calculus',
  ['Theorem', 'Formula', 'Converts Between', 'Key Use Case'],
  [
    ['<b>Green’s Theorem</b> (2D)', r`$\oint_C (P\,dx+Q\,dy)=\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$`, 'Closed curve ↔ 2D region', 'Planar line integrals'],
    ['<b>Stokes’ Theorem</b> (3D)', r`$\oint_C \mathbf{F}\cdot d\mathbf{r}=\iint_S (\nabla\times\mathbf{F})\cdot d\mathbf{S}$`, 'Closed curve ↔ Open surface', 'Circulation around loop'],
    ['<b>Gauss Divergence</b> (3D)', r`$\iint_S \mathbf{F}\cdot d\mathbf{S}=\iiint_V (\nabla\cdot\mathbf{F})\,dV$`, 'Closed surface ↔ Volume', 'Flux out of closed box/sphere'],
  ],
)}

${h3(7, 'Differential Equations — ODEs, State-Space & PDE Basics')}
${C(r`<p>Differential Equations (35 PYQs, 14%) are directly tied to EC circuits, control systems, and state-space analysis. Be fluent with <b>integrating factors</b>, <b>characteristic roots & damping</b>, <b>state-space matrix exponentials</b>, and <b>PDE classification</b>.</p>`)}
${SPLIT(
  MAP('Second-Order ODE Damping Regimes (ÿ + 2ζωₙẏ + ωₙ²y = 0)', G.odeResponse),
  PTS('Characteristic Root Regimes', [
    r`<b>Real distinct</b> ($r_1\ne r_2$): $y_h=c_1e^{r_1t}+c_2e^{r_2t}$ (overdamped if both $\lt 0$).`,
    r`<b>Real repeated</b> ($r_1=r_2=r$): $y_h=(c_1+c_2t)e^{rt}$ (critically damped if $r\lt 0$).`,
    r`<b>Complex conjugate</b> ($\alpha\pm j\beta$): $y_h=e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t)$.`,
    r`<b>Stability</b>: decays to $0$ as $t\to\infty$ iff all roots have $\operatorname{Re}(r)\lt 0$.`,
  ]),
  78,
)}
${bento(
  span(6, F('1st-Order Linear ODE (IF)', r`$\dfrac{dy}{dx}+P(x)y=Q(x)$`, r`$\text{IF}=e^{\int P(x)\,dx};\quad y\cdot\text{IF}=\int Q(x)\,\text{IF}\,dx+C$`)),
  span(6, F('State-Space Solution', r`$\dot{\mathbf{w}}=A\mathbf{w}\implies \mathbf{w}(t)=e^{At}\mathbf{w}(0)$`, r`eigenvalues of $A$ are the exponents in $\mathbf{w}(t)$`)),
  span(6, F('Cauchy–Euler Equation', r`$x^2y''+axy'+by=0$`, r`try $y=x^m\implies m(m-1)+am+b=0$`)),
  span(6, F('2nd-Order PDE Classification', r`$Au_{xx}+Bu_{xy}+Cu_{yy}+\dots=0$`, r`$\Delta=B^2-4AC$: $\lt 0$ elliptic, $=0$ parabolic, $\gt 0$ hyperbolic`)),
)}

${h3(8, 'Complex Analysis — Analyticity, Contour Integrals & Residues')}
${C(r`<p>Complex Analysis (18 PYQs, 7%) is compact and scoring: almost every GATE EC question reduces to checking the <b>Cauchy–Riemann equations</b> or applying <b>Cauchy’s Residue Theorem</b> to a closed contour (typically the unit circle $|z|=1$).</p>`)}
${SPLIT(
  MAP('Unit Circle Contour C: |z| = 1 & Poles', G.contourResidue),
  PTS('Contour Integration Steps', [
    r`Locate all poles by setting the denominator of $f(z)$ to zero.`,
    r`Keep <b>only poles strictly inside</b> $C$ (here $z_1,z_2$; ignore $z_3$).`,
    r`<b>Simple pole $z_0$</b>: $\operatorname{Res}_{z_0}=\lim_{z\to z_0}(z-z_0)f(z)$.`,
    r`<b>Order-$m$ pole $z_0$</b>: $\operatorname{Res}_{z_0}=\frac{1}{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}[(z-z_0)^m f(z)]$.`,
  ]),
  78,
)}
${bento(
  span(6, F('Cauchy–Riemann (CR) Equations', r`$u_x = v_y,\qquad u_y = -v_x$`, r`for $f(z)=u(x,y)+iv(x,y)$ analytic; $u,v$ are harmonic ($\nabla^2 u=0$)`)),
  span(6, F('Cauchy Integral Formula', r`$\oint_C \dfrac{f(z)}{(z-z_0)^{n+1}}\,dz = \dfrac{2\pi i}{n!}f^{(n)}(z_0)$`, r`for $f$ analytic inside/on $C$ and $z_0$ inside $C$`)),
  span(6, F('Cauchy’s Residue Theorem', r`$\oint_C f(z)\,dz = 2\pi i\sum_{\text{inside }C}\operatorname{Res}(f,z_k)$`, r`CCW orientation; negate sign if CW`)),
  span(6, F('Singularity Types (Laurent Series)', r`$f(z)=\sum_{n=0}^{\infty}a_n(z-z_0)^n+\sum_{n=1}^{\infty}\dfrac{b_n}{(z-z_0)^n}$`, r`no $b_n$: removable · finite $b_n$: pole · infinite $b_n$: essential`)),
)}

<!--pb-->
${h3(9, 'Worked Examples (GATE EC PYQ Archetypes) & Checklist')}
${grid(2,
  ex('Ex 1 · Pot Without Replacement (2025-q40)', r`<p>Pot has 2 red and 2 blue balls. Draw 2 balls randomly without replacement. Find $P(\text{different colors})$.</p><p><b>Thought:</b> Paths $(R,B)$ and $(B,R)$: $\frac{2}{4}\cdot\frac{2}{3}+\frac{2}{4}\cdot\frac{2}{3}$.</p>`, r`$P = \frac{1}{3}+\frac{1}{3} = \mathbf{2/3}$`),
  ex('Ex 2 · Expectation of Two Dice (2025-q45)', r`<p>Two fair 6-sided dice are rolled; $X=X_1+X_2$ is the sum. Find $E[X]$.</p><p><b>Thought:</b> By linearity, $E[X]=E[X_1]+E[X_2]$ with $E[X_i]=3.5$.</p>`, r`$E[X] = 3.5 + 3.5 = \mathbf{7.00}$`),
  ex('Ex 3 · Surface Unit Normal (2026-q37)', r`<p>Surface: $\phi(x,y,z)=z^2-2x^2+y^2=0$. Find unit normal at $P=(1,0,\sqrt{2})$.</p><p><b>Thought:</b> $\nabla\phi=(-4x,2y,2z)\big|_P=(-4,0,2\sqrt{2})$. Norm $=\sqrt{16+8}=2\sqrt{6}$.</p>`, r`$\hat{n} = \pm\dfrac{-2\hat{i}+\sqrt{2}\hat{k}}{\sqrt{6}}$`),
  ex('Ex 4 · State-Space Eigenvalues (2026-q36)', r`<p>$\dot{\mathbf{w}}=A\mathbf{w}$, $\mathbf{w}(0)=[1,1]^T$, solution $\mathbf{w}(t)=[e^t, e^{-2t}]^T$. Find $A$.</p><p><b>Thought:</b> Differentiate: $\dot{\mathbf{w}}(t)=[e^t, -2e^{-2t}]^T$, so $A$ acts diagonally on $[w_1,w_2]^T$.</p>`, r`$A = \begin{pmatrix}1 & 0\\ 0 & -2\end{pmatrix}$`),
  ex('Ex 5 · Series Convergence (2025-q39)', r`<p>Check convergence: (i) $\sum \frac{1}{\sqrt{n}}$, (ii) $\sum \frac{1}{n(n+1)}$, (iii) $\sum \frac{1}{n!}$.</p><p><b>Thought:</b> (i) $p$-series $p=\frac{1}{2}\lt 1$ diverges; (ii) telescoping $=1$ converges; (iii) $=e-1$ converges.</p>`, r`<b>(ii) and (iii) converge; (i) diverges</b>`),
  ex('Ex 6 · Unit Circle Contour (2025-q44)', r`<p>Evaluate $\oint_{|z|=1}\frac{1}{z}\,dz$ and $\oint_{|z|=1}\frac{1}{z^2}\,dz$ counter-clockwise.</p><p><b>Thought:</b> By Residue Theorem: $\frac{1}{z}$ has $\operatorname{Res}_{z=0}=1$; $\frac{1}{z^2}$ has $\operatorname{Res}_{z=0}=0$.</p>`, r`$\oint z^{-1}dz=\mathbf{2\pi i},\quad \oint z^{-2}dz=\mathbf{0}$`),
)}
${VS(
  { title: 'High-Frequency EC Traps', items: [r`Confusing <b>uncorrelated</b> ($\operatorname{Cov}=0$) with <b>independent</b>.`, r`Forgetting to drop poles <b>outside</b> the contour $C$ in Residue Theorem.`, r`Using $\operatorname{det}(kA)=k\det(A)$ instead of $k^n\det(A)$.`, r`Forgetting $\pm$ sign on unit surface normal $\hat{n}=\pm\nabla\phi/\|\nabla\phi\|$.`] },
  { title: 'Last-Minute EC Exam Checklist', items: [r`<b>Probability</b>: check Normal exponent $-(x-\mu)^2/(2\sigma^2)$ and Poisson $\mu=\sigma^2=\lambda$.`, r`<b>Linear Algebra</b>: $\operatorname{tr}(A)=\sum\lambda_i$, $\det(A)=\prod\lambda_i$, rank $+$ nullity $=n$.`, r`<b>Calculus</b>: $p$-series conv. iff $p\gt 1$; real signal $\implies F(-\omega)=F^*(\omega)$.`, r`<b>ODE & Complex</b>: stability $\iff \operatorname{Re}(\lambda)\lt 0$; verify CR eqs $u_x=v_y, u_y=-v_x$.`] },
)}
{{CTA}}`
