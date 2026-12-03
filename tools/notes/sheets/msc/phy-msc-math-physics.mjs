// M.Sc. Physics (CSIR NET PS, GATE PH, JEST, TIFR PH) — Mathematical Methods of Physics
import { C, F, T, box, grid, h3 } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../../blocks.mjs'
import { figCurvilinear, figContour, figBranchCut, figSpecialFn, figSturmGreen, figFourier, figDistributions, figNewtonTrap } from './figs/phy-msc-math-physics.mjs'

const r = String.raw

export const meta = {
  lede: 'Complete Mathematical Physics for CSIR NET PS, GATE PH, JEST, and TIFR PH: linear algebra, vector calculus, tensors, ODEs, Sturm-Liouville & Green functions, special functions, complex residues, Fourier/Laplace transforms, group theory, probability, and numerical methods.',
  refs: ['Arfken & Weber · Mathematical Methods for Physicists', 'Boas · Mathematical Methods in the Physical Sciences', 'Riley, Hobson & Bence · Mathematical Methods'],
  scope: 'linear algebra & Cayley-Hamilton · series, Gamma/Beta & Dirac delta · vector calculus & curvilinear coordinates · tensors & Levi-Civita · ODEs & Frobenius · PDEs, Sturm-Liouville & Green functions · Legendre, Hermite, Laguerre, Bessel · complex residues & branch cuts · Fourier & Laplace transforms · finite & Lie groups · probability & CLT · numerical methods.',
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

// ---------------------------------------------------------------- 1. Linear algebra & matrices
const s1 = r`${h3(1, 'Linear algebra, vector spaces & matrix eigenvalues')}
${C(r`<p>An $N$-dimensional inner-product space has basis vectors made orthonormal via Gram-Schmidt. Linear operators become $N\times N$ matrices; similarity transformations $A'=S^{-1}AS$ leave trace, determinant, rank, and characteristic polynomial invariant. Hermitian and unitary matrices are always unitarily diagonalizable.</p>`)}
${grid(3,
  F('Invariants, rank & Cayley-Hamilton', r`$\mathrm{Tr}(A)=\sum_i\lambda_i,\quad \det(A)=\prod_i\lambda_i$<br>$\mathrm{rank}(A)+\mathrm{nullity}(A)=n$<br>$P(\lambda)=\det(A-\lambda I)=0\implies P(A)=0$`, r`Cayley-Hamilton expresses $A^k$ and $A^{-1}$ in lower powers of $A$`),
  F('Special matrix classes', r`Hermitian ($A^\dagger=A$): $\lambda\in\mathbb{R}$; orthogonal evecs<br>Skew-Hermitian ($A^\dagger=-A$): $\lambda\in i\mathbb{R}$<br>Unitary ($U^\dagger=U^{-1}$): $|\lambda|=1$, $|\det U|=1$<br>Normal ($[A,A^\dagger]=0$): unitarily diagonalizable`, r`real symmetric $A^T=A$ & orthogonal $O^T=O^{-1}$ are special cases`),
  F('Functions of a diagonalizable matrix', r`If $A=S\,\mathrm{diag}(\lambda_1,\dots,\lambda_n)S^{-1}$:<br>$f(A)=S\,\mathrm{diag}(f(\lambda_1),\dots,f(\lambda_n))S^{-1}$<br>$\det(e^A)=e^{\mathrm{Tr}(A)},\quad (e^A)^T=e^{A^T}$`, r`for $A^2=I$: $e^{i\theta A}=I\cos\theta+iA\sin\theta$`))}
${T('Quick eigenvalue tricks for exams', ['Matrix structure', 'Eigenvalues', 'Example / shortcut'], [
  [r`<b>Rank-1 matrix $\mathbf{u}\mathbf{v}^T$</b>`, r`$\lambda_1=\mathbf{v}^T\mathbf{u}$, others $0$ (mult $n-1$)`, r`all-$1$ $n\times n$ matrix: $\lambda=n,0,\dots,0$`],
  [r`<b>$2\times 2$ block / Pauli combo</b>`, r`$\lambda^2-(\mathrm{Tr}A)\lambda+\det A=0$`, r`$aI+\mathbf{b}\cdot\boldsymbol{\sigma}\implies \lambda=a\pm|\mathbf{b}|$`],
  [r`<b>Idempotent ($P^2=P$) / Nilpotent ($N^k=0$)</b>`, r`$P$: $\lambda\in\{0,1\}$ · $N$: $\lambda=0$ only`, r`$\mathrm{Tr}(P)=\mathrm{rank}(P)$; $N\neq 0$ is NOT diagonalizable`],
  [r`<b>Tridiagonal Toeplitz ($a$ diag, $b$ off)</b>`, r`$\lambda_k=a+2b\cos\!\left(\frac{k\pi}{n+1}\right)$ ($k=1..n$)`, r`$3\times 3$: $a,\, a\pm\sqrt{2}b$`]
])}
${grid(2,
  box('trap', 'Trap', r`<p>Repeated eigenvalues do <b>not</b> prevent diagonalization for Hermitian/unitary matrices, whereas a non-normal matrix with repeated eigenvalues (e.g. Jordan block $\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$) lacks a full eigenvector basis and is non-diagonalizable.</p>`),
  QC(r`Find eigenvalues of $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$.`, r`Write $A=J_3-I$ where $J_3$ has $\lambda=3,0,0$. Subtracting $1$ gives $\lambda=2,-1,-1$.`))}`

// ---------------------------------------------------------------- 2. Calculus, series, Gamma/Beta & Dirac delta
const s2 = r`${h3(2, 'Calculus, infinite series, Gamma-Beta & Dirac delta')}
${C(r`<p>Series convergence tests (ratio $|a_{n+1}/a_n|\lt 1$, root $|a_n|^{1/n}\lt 1$), differentiation under the integral sign (Leibniz rule), Gamma/Beta integrals, Stirling asymptotics, and Dirac delta distributions simplify physics integrals across statistical mechanics, electrodynamics, and quantum mechanics.</p>`)}
${grid(3,
  F('Gamma & Beta functions', r`$\Gamma(z)=\int_0^\infty t^{z-1}e^{-t}dt,\quad \Gamma(z+1)=z\Gamma(z)$<br>$\Gamma(\tfrac{1}{2})=\sqrt{\pi},\quad \Gamma(z)\Gamma(1-z)=\dfrac{\pi}{\sin(\pi z)}$<br>$B(m,n)=\int_0^1 t^{m-1}(1-t)^{n-1}dt=\dfrac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}$`, r`$\int_0^{\pi/2}\sin^{2m-1}\theta\cos^{2n-1}\theta\,d\theta=\frac{1}{2}B(m,n)$`),
  F('Gaussian integrals & Stirling', r`$\int_{-\infty}^\infty x^{2n}e^{-ax^2}dx=\dfrac{\Gamma(n+\frac{1}{2})}{a^{n+1/2}}=\dfrac{(2n-1)!!}{(2a)^n}\sqrt{\dfrac{\pi}{a}}$<br>$\int_{-\infty}^\infty e^{-ax^2+bx}dx=\sqrt{\dfrac{\pi}{a}}\,e^{b^2/(4a)}$<br>$\ln N!\approx N\ln N-N+\tfrac{1}{2}\ln(2\pi N)$`, r`odd powers $\int_{-\infty}^\infty x^{2n+1}e^{-ax^2}dx=0$`),
  F('Dirac delta identities', r`$\delta(g(x))=\sum_{x_i:\,g(x_i)=0}\dfrac{\delta(x-x_i)}{|g'(x_i)|}$<br>$x\delta'(x)=-\delta(x),\quad \int f(x)\delta^{(n)}(x)dx=(-1)^n f^{(n)}(0)$<br>$\nabla^2\!\left(\dfrac{1}{r}\right)=-4\pi\delta^3(\mathbf{r}),\quad \delta(x)=\dfrac{1}{2\pi}\int_{-\infty}^\infty e^{ikx}dk$`, r`$\Theta'(x)=\delta(x)$; $\delta(ax)=\frac{1}{|a|}\delta(x)$`))}
${grid(2,
  box('key', 'Leibniz & series trick', r`<p>To evaluate $\sum_{n=0}^\infty P(n)x^n$, apply $(x\frac{d}{dx})^k$ to $\frac{1}{1-x}=\sum x^n$: since $x\frac{d}{dx}(x^n)=nx^n$, $\sum n^2 x^n = x\frac{d}{dx}(x\frac{d}{dx}\frac{1}{1-x})=\frac{x(1+x)}{(1-x)^3}$ for $|x|\lt 1$.</p>`),
  box('trap', 'Trap', r`<p>In $\delta(x^2-a^2)$, BOTH roots $x=\pm a$ contribute with $|g'(\pm a)|=2|a|$, giving $\frac{1}{2|a|}[\delta(x-a)+\delta(x+a)]$. Never forget the second root or absolute value!</p>`))}`

// ---------------------------------------------------------------- 3. Vector calculus & curvilinear coordinates
const s3 = r`${h3(3, 'Vector calculus & orthogonal curvilinear coordinates')}
${C(r`<p>Line, surface, and volume integrals link via Gauss's divergence and Stokes' curl theorems. In orthogonal curvilinear coordinates $(q_1,q_2,q_3)$, metric line element $ds^2=h_1^2dq_1^2+h_2^2dq_2^2+h_3^2dq_3^2$ determines gradient, divergence, curl, and Laplacian uniformly.</p>`)}
${SPLIT(figCurvilinear, [
  F('Gauss, Stokes & Green theorems', r`$\oint_{\partial V}\mathbf{F}\cdot d\mathbf{S}=\int_V(\nabla\cdot\mathbf{F})\,dV$ (Divergence)<br>$\oint_{\partial S}\mathbf{F}\cdot d\mathbf{r}=\int_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}$ (Stokes)<br>2D Green: $\oint(P\,dx+Q\,dy)=\iint(\partial_x Q-\partial_y P)dxdy$`, r`conservative $\mathbf{F}=-\nabla\phi\iff\nabla\times\mathbf{F}=\mathbf{0}$ (simply connected)`),
  F('Essential vector identities', r`$\nabla\times(\nabla\phi)=\mathbf{0},\quad \nabla\cdot(\nabla\times\mathbf{A})=0$<br>$\nabla\times(\nabla\times\mathbf{A})=\nabla(\nabla\cdot\mathbf{A})-\nabla^2\mathbf{A}$<br>$\nabla\cdot(\phi\mathbf{A})=\phi\nabla\cdot\mathbf{A}+\mathbf{A}\cdot\nabla\phi$<br>$\nabla\cdot\mathbf{r}=3,\quad \nabla\times\mathbf{r}=\mathbf{0},\quad \nabla(r^n)=nr^{n-2}\mathbf{r}$`, r`BAC-CAB: $\mathbf{A}\times(\mathbf{B}\times\mathbf{C})=\mathbf{B}(\mathbf{A}\cdot\mathbf{C})-\mathbf{C}(\mathbf{A}\cdot\mathbf{B})$`)].join(''), 80)}
${T('Orthogonal curvilinear operators (scale factors $h_1,h_2,h_3$)', ['System', 'Scale factors', 'Divergence $\\nabla\\cdot\\mathbf{F}$', 'Laplacian $\\nabla^2\\psi$'], [
  [r`<b>General $(q_1,q_2,q_3)$</b>`, r`$h_1,h_2,h_3$`, r`$\frac{1}{h_1h_2h_3}\sum_{i}\partial_i\!\left(\frac{h_1h_2h_3}{h_i}F_i\right)$`, r`$\frac{1}{h_1h_2h_3}\sum_i\partial_i\!\left(\frac{h_1h_2h_3}{h_i^2}\partial_i\psi\right)$`],
  [r`<b>Cylindrical $(\rho,\phi,z)$</b>`, r`$1,\ \rho,\ 1$`, r`$\frac{1}{\rho}\partial_\rho(\rho F_\rho)+\frac{1}{\rho}\partial_\phi F_\phi+\partial_z F_z$`, r`$\frac{1}{\rho}\partial_\rho(\rho\partial_\rho\psi)+\frac{1}{\rho^2}\partial_\phi^2\psi+\partial_z^2\psi$`],
  [r`<b>Spherical $(r,\theta,\phi)$</b>`, r`$1,\ r,\ r\sin\theta$`, r`$\frac{1}{r^2}\partial_r(r^2F_r)+\frac{1}{r\sin\theta}\partial_\theta(\sin\theta F_\theta)+\frac{1}{r\sin\theta}\partial_\phi F_\phi$`, r`$\frac{1}{r^2}\partial_r(r^2\partial_r\psi)+\frac{1}{r^2\sin\theta}\partial_\theta(\sin\theta\partial_\theta\psi)+\frac{1}{r^2\sin^2\theta}\partial_\phi^2\psi$`]
])}`

// ---------------------------------------------------------------- 4. Tensors
const s4 = r`${h3(4, 'Tensors & index notation')}
${C(r`<p>A rank-$(p,q)$ tensor transforms linearly under coordinate changes $x\to x'$ with $p$ contravariant (upper, $\partial x'/\partial x$) and $q$ covariant (lower, $\partial x/\partial x'$) Jacobian factors. Einstein summation pairs one upper and one lower index. In Cartesian frames, $g_{ij}=\delta_{ij}$ so upper and lower indices coincide.</p>`)}
${grid(3,
  F('Transformation & metric lowering', r`$T'^{\,i}_{j}=\dfrac{\partial x'^i}{\partial x^a}\dfrac{\partial x^b}{\partial x'^j}T^a_b$<br>$ds^2=g_{\mu\nu}dx^\mu dx^\nu,\quad g^{\mu\alpha}g_{\alpha\nu}=\delta^\mu_\nu$<br>$A_\mu=g_{\mu\nu}A^\nu,\quad A^\mu=g^{\mu\nu}A_\nu$`, r`metric $g_{\mu\nu}$ is symmetric rank-2 covariant`),
  F('Symmetry & independent components', r`Any rank-2 tensor: $T_{ij}=T_{(ij)}+T_{[ij]}$<br>Symmetric ($T_{ij}=T_{ji}$): $\dfrac{d(d+1)}{2}$ ind. comps<br>Antisymmetric ($T_{ij}=-T_{ji}$): $\dfrac{d(d-1)}{2}$ ind. comps`, r`in $d=3$: sym $=6$, antisym $=3$ (axial vector); in $d=4$: sym $=10$, antisym $=6$`),
  F('Kronecker & Levi-Civita contractions', r`$\delta_{ii}=d,\quad \epsilon_{ijk}\epsilon_{imn}=\delta_{jm}\delta_{kn}-\delta_{jn}\delta_{km}$<br>$\epsilon_{ijk}\epsilon_{ijn}=2\delta_{kn},\quad \epsilon_{ijk}\epsilon_{ijk}=6$ ($d=3$)<br>$(\mathbf{A}\times\mathbf{B})_i=\epsilon_{ijk}A_j B_k$`, r`pseudotensor picks up $\det(\partial x/\partial x')$ sign under parity`))}
${grid(2,
  WHY(r`<p>Why is $\epsilon_{ijk}$ invariant under $SO(3)$ rotations? Because $\epsilon'_{ijk}=R_{ia}R_{jb}R_{kc}\epsilon_{abc}=(\det R)\,\epsilon_{ijk}$, and $\det R=+1$ for proper rotations (isotropic rank-3 tensor).</p>`),
  box('trap', 'Trap', r`<p>In 3D, a rank-2 antisymmetric tensor $A_{ij}=-A_{ji}$ has 3 independent components matching a pseudovector, whereas in 4D spacetime $F_{\mu\nu}$ has $\frac{4\times 3}{2}=6$ ($\mathbf{E},\mathbf{B}$).</p>`))}
${QC(r`How many independent components does a completely symmetric rank-3 tensor $S_{ijk}$ have in 3D?`, r`$\binom{3+3-1}{3}=\binom{5}{3}=10$ (general $d$, rank $k$: $\binom{d+k-1}{k}$).`)}`

// ---------------------------------------------------------------- 5. Ordinary differential equations
const s5 = r`${h3(5, 'Ordinary differential equations & Frobenius method')}
${C(r`<p>For a second-order linear ODE $y''+P(x)y'+Q(x)y=R(x)$, linearly independent homogeneous solutions $y_1, y_2$ have non-zero Wronskian $W$. When $x_0$ is a regular singular point ($(x-x_0)P(x)$ and $(x-x_0)^2Q(x)$ are analytic), Frobenius series $y=\sum_{n=0}^\infty a_n(x-x_0)^{n+r}$ yields two roots $r_1\ge r_2$ from the indicial equation.</p>`)}
${grid(3,
  F('1st-order & Euler-Cauchy ODEs', r`Integrating factor $y'+P(x)y=Q(x)$: $\mu=e^{\int P\,dx}$<br>Bernoulli $y'+Py=Qy^n$: substitute $u=y^{1-n}$<br>Euler-Cauchy $x^2y''+ax y'+by=0$: try $y=x^r$<br>$r(r-1)+ar+b=0$`, r`if double root $r$ in Euler-Cauchy: $y=(c_1+c_2\ln x)x^r$`),
  F('Wronskian & Abel identity', r`$W(y_1,y_2)=y_1 y_2'-y_1' y_2$<br>Abel: $W(x)=W(x_0)\exp\!\left(-\int_{x_0}^x P(t)\,dt\right)$<br>2nd solution: $y_2(x)=y_1(x)\int\dfrac{W(x)}{y_1(x)^2}dx$`, r`variation of parameters: $y_p=-y_1\int\frac{y_2 R}{W}dx+y_2\int\frac{y_1 R}{W}dx$`),
  F(r`Frobenius indicial cases ($r_1\ge r_2$)`, r`1. $r_1-r_2\notin\mathbb{Z}$: two independent Frobenius series<br>2. $r_1=r_2$: $y_2=y_1\ln x+\sum_{n=1}^\infty b_n x^{n+r_1}$<br>3. $r_1-r_2=N\in\mathbb{Z}^+$: $y_2=c\,y_1\ln x+\sum_{n=0}^\infty b_n x^{n+r_2}$`, r`in case 3, $c$ may vanish ($c=0$, e.g. $J_{n+1/2}$) or be non-zero`))}
${grid(2,
  F('Linear 2nd-order constant-coeff & resonance', r`$y''+ay'+by=0$: char eq $r^2+ar+b=0$ · double $r$: $(c_1+c_2x)e^{rx}$<br>Driven $y''+\omega_0^2 y=F_0\cos\omega t$: resonant $y_p\propto t\sin(\omega_0 t)$ ($\omega=\omega_0$)`, r`multiply trial by $x^s$ on resonance; $W(x)=Ce^{-\int P\,dx}$`),
  box('key', 'Fixed-point stability (CSIR)', r`<p>For $\dot{\mathbf{x}}=\mathbf{f}(\mathbf{x})$ at $\mathbf{f}(\mathbf{x}^*)=0$, Jacobian $J_{ij}=\partial f_i/\partial x_j$: $\mathrm{Re}(\lambda)\lt 0$ all $\implies$ stable; any $\mathrm{Re}(\lambda)>0\implies$ unstable; $\mathrm{Tr}(J)=0, \det(J)>0\implies$ center.</p>`))}`

// ---------------------------------------------------------------- 6. PDEs, Sturm-Liouville & Green's functions
const s6 = r`${h3(6, 'PDEs, Sturm-Liouville theory & Green functions')}
${C(r`<p>Second-order linear PDEs $A u_{xx}+B u_{xy}+C u_{yy}+\dots=0$ classify by $\Delta=B^2-4AC$: <b>elliptic</b> ($\Delta\lt 0$, Laplace), <b>parabolic</b> ($\Delta=0$, heat), <b>hyperbolic</b> ($\Delta>0$, wave). Self-adjoint Sturm-Liouville operators give orthogonal bases for Green's functions $G(x,\xi)$.</p>`)}
${SPLIT(figSturmGreen, [
  F('Sturm-Liouville form & orthogonality', r`$\dfrac{d}{dx}\!\left[p(x)\dfrac{dy}{dx}\right]+q(x)y+\lambda w(x)y=0$<br>Weight $w(x)>0$: $\int_a^b y_m^*(x)y_n(x)w(x)\,dx=0$ ($\lambda_m\neq\lambda_n$)<br>Completeness: $\sum_n y_n^*(x')y_n(x)=\dfrac{\delta(x-x')}{w(x)}$`, r`to self-adjoint $y''+P y'+Qy=0$: multiply by $p(x)=e^{\int P\,dx}$`),
  F('Green function construction ($\\mathcal{L}G=\\delta(x-\\xi)$)', r`$y(x)=\int_a^b G(x,\xi)f(\xi)\,d\xi$<br>1. $\mathcal{L}G=0$ for $x\neq\xi$, obeys BCs at $a,b$<br>2. $G(\xi^+,\xi)=G(\xi^-,\xi)$ · 3. $G'(\xi^+,\xi)-G'(\xi^-,\xi)=\dfrac{1}{p(\xi)}$`, r`eigenfunction expansion: $G(x,\xi)=\sum_n \frac{y_n(x)y_n^*(\xi)}{\lambda-\lambda_n}$ (for $(\mathcal{L}+\lambda w)G=-\delta$)`)].join(''), 80)}
${grid(3,
  F('Wave, heat & Laplace', r`Wave $u_{tt}=c^2 u_{xx}$: $f(x-ct)+g(x+ct)$<br>Heat $u_t=D u_{xx}$: $\frac{1}{\sqrt{4\pi Dt}}e^{-x^2/(4Dt)}$<br>2D Laplace: $\mathrm{Re}/\mathrm{Im}$ of analytic $f(z)$`, r`d'Alembert: $\frac{\phi(x-ct)+\phi(x+ct)}{2}+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi\,ds$`),
  F('3D Green functions', r`Poisson $\nabla^2 G=-4\pi\delta^3$: $G=\dfrac{1}{|\mathbf{r}-\mathbf{r}'|}$<br>Helmholtz $(\nabla^2+k^2)G=-4\pi\delta^3$: $\dfrac{e^{\pm ik|\mathbf{r}-\mathbf{r}'|}}{|\mathbf{r}-\mathbf{r}'|}$`, r`Yukawa $(\nabla^2-\mu^2)G=-4\pi\delta^3$: $\frac{e^{-\mu|\mathbf{r}-\mathbf{r}'|}}{|\mathbf{r}-\mathbf{r}'|}$`),
  box('trap', 'Trap', r`<p>Check sign of Green's jump: $(pG')'+\dots=+\delta(x-\xi)$ gives $G'(\xi^+)-G'(\xi^-)=+\frac{1}{p(\xi)}$; with $-\delta$ on RHS it flips to $-\frac{1}{p(\xi)}$.</p>`))}`

// ---------------------------------------------------------------- 7. Special functions
const s7 = r`${h3(7, 'Special functions (Legendre, Hermite, Laguerre, Bessel)')}
${C(r`<p>Separation of variables in spherical, cylindrical, and harmonic potentials produces four canonical Sturm-Liouville families. Knowing their differential equations, Rodrigues formulas, generating functions, orthogonality weights, and parity/boundary values avoids solving recurrence relations from scratch.</p>`)}
${SPLIT(figSpecialFn,
  T('Classical orthogonal polynomials & Bessel functions', ['Family', 'ODE', 'Orthogonality', 'Generating fn / key value'], [
    [r`<b>Legendre</b> $P_l$`, r`$(1-x^2)y''-2xy'+l(l+1)y=0$`, r`$\int_{-1}^1 P_l P_{l'}dx=\frac{2\delta_{ll'}}{2l+1}$`, r`$(1-2xt+t^2)^{-1/2}=\sum P_l t^l$`],
    [r`<b>Hermite</b> $H_n$`, r`$y''-2xy'+2ny=0$`, r`$\int_{-\infty}^\infty H_n H_m e^{-x^2}dx=\sqrt{\pi}2^n n!\delta_{nm}$`, r`$e^{2xt-t^2}=\sum H_n\frac{t^n}{n!}$`],
    [r`<b>Laguerre</b> $L_n$`, r`$xy''+(1-x)y'+ny=0$`, r`$\int_0^\infty L_n L_m e^{-x}dx=\delta_{nm}$`, r`$\frac{e^{-xt/(1-t)}}{1-t}=\sum L_n t^n$`],
    [r`<b>Bessel</b> $J_\nu$`, r`$x^2y''+xy'+(x^2-\nu^2)y=0$`, r`$\int_0^a x J_\nu(\alpha_m\frac{x}{a})J_\nu(\alpha_n\frac{x}{a})dx=\frac{a^2}{2}J_{\nu+1}^2\delta_{mn}$`, r`$e^{\frac{x}{2}(t-1/t)}=\sum J_n(x)t^n$`]
  ]), 74)}
${grid(2,
  F('Spherical harmonics & addition theorem', r`$Y_l^m(\theta,\phi)=\sqrt{\dfrac{2l+1}{4\pi}\dfrac{(l-m)!}{(l+m)!}}P_l^m(\cos\theta)e^{im\phi}$, $P_l(\hat{r}\cdot\hat{r}')=\dfrac{4\pi}{2l+1}\sum_{m=-l}^l Y_l^{m*}(\hat{r}')Y_l^m(\hat{r})$`, r`parity: $Y_l^m(\pi-\theta,\phi+\pi)=(-1)^l Y_l^m(\theta,\phi)$`),
  F('Orthogonality expansion shortcut', r`$f(x)=\sum_l c_l P_l(x)\implies c_l=\dfrac{2l+1}{2}\!\int_{-1}^1 f(x)P_l(x)dx$`, r`match highest power $x^N$ first; parity kills half the terms!`))}
${grid(3,
  F('Rodrigues & Legendre $P_l$', r`$P_l(x)=\frac{1}{2^l l!}\frac{d^l}{dx^l}(x^2-1)^l$<br>$P_0=1,\ P_1=x,\ P_2=\frac{1}{2}(3x^2-1),\ P_3=\frac{1}{2}(5x^3-3x)$`, r`$\frac{1}{|\mathbf{r}-\mathbf{r}'|}=\sum \frac{r_<^l}{r_>^{l+1}}P_l(\cos\gamma)$`),
  F('Hermite & Laguerre forms', r`$H_n=(-1)^n e^{x^2}\frac{d^n}{dx^n}e^{-x^2}$ ($H_0=1, H_1=2x, H_2=4x^2-2$)<br>$L_0=1,\ L_1=1-x,\ L_2=1-2x+\frac{1}{2}x^2$`, r`$H_{n+1}=2xH_n-2nH_{n-1}$`),
  F('Bessel asymptotics & $j_0$', r`$x\to 0$: $J_\nu\sim\frac{(x/2)^\nu}{\Gamma(\nu+1)}$ · $J_{-n}=(-1)^n J_n$<br>$x\to\infty$: $J_\nu\sim\sqrt{\frac{2}{\pi x}}\cos(x-\frac{\nu\pi}{2}-\frac{\pi}{4})$<br>$j_0(x)=\frac{\sin x}{x},\ \ J_{1/2}(x)=\sqrt{\frac{2}{\pi x}}\sin x$`, r`$(x^\nu J_\nu)'=x^\nu J_{\nu-1}$`))}
${QC(r`Evaluate $\int_{-1}^1 x^2 P_2(x)\,dx$.`, r`Write $x^2=\frac{2}{3}P_2(x)+\frac{1}{3}P_0(x)$; by orthogonality only $P_2$ survives: $\frac{2}{3}\cdot\frac{2}{5}=\frac{4}{15}$.`)}`

// ---------------------------------------------------------------- 8. Complex analysis & residues
const s8 = r`${h3(8, 'Complex analysis, singularities & residue calculus')}
${C(r`<p>A function $f(z)=u(x,y)+iv(x,y)$ is analytic in a domain iff $u,v$ have continuous partials satisfying the Cauchy-Riemann (CR) equations. Analytic functions are infinitely differentiable, obey Cauchy's integral theorem ($\oint f\,dz=0$), and expand in Taylor series on disks or Laurent series around isolated singularities.</p>`)}
${FIGROW(figContour, figBranchCut)}
${grid(2,
  F('Branch points & Riemann sheets', r`Test $z\to z e^{2\pi i}$: $z^\alpha$ ($\alpha\notin\mathbb{Z}$) & $\ln z$ are multi-valued.<br>Test $z=\infty$ via $w=1/z$ at $w=0$`, r`e.g. $\sqrt{z(z-1)}$ has branch points at $0,1$ only (NOT $\infty$!)`),
  box('trap', 'Trap', r`<p>For $\int_0^{2\pi} R(\cos\theta,\sin\theta)\,d\theta$, set $z=e^{i\theta}$, $\cos\theta=\frac{z+z^{-1}}{2}$, $\sin\theta=\frac{z-z^{-1}}{2i}$, $d\theta=\frac{dz}{iz}$ on $|z|=1$, summing residues strictly inside $|z|\lt 1$.</p>`))}
${QC(r`Find the residue of $f(z)=\frac{e^z}{(z-1)^2}$ at $z=1$, and classify $z=0$ for $\sin(1/z)$.`, r`$\mathrm{Res}_{1}=\frac{d}{dz}(e^z)_{z=1}=e$; $\sin(1/z)$ has infinitely many negative powers $\implies$ essential singularity at $z=0$.`)}
${grid(3,
  F('Cauchy-Riemann & Cauchy integral formula', r`Cartesian: $u_x=v_y,\ \ u_y=-v_x$ ($\nabla^2 u=\nabla^2 v=0$)<br>Polar ($re^{i\theta}$): $u_r=\frac{1}{r}v_\theta,\ \ v_r=-\frac{1}{r}u_\theta$<br>$f^{(n)}(z_0)=\dfrac{n!}{2\pi i}\oint_C\dfrac{f(z)}{(z-z_0)^{n+1}}dz$`, r`Liouville: bounded entire function is constant`),
  F('Laurent series & singularity types', r`$f(z)=\sum_{n=-\infty}^\infty a_n(z-z_0)^n,\ \ \mathrm{Res}_{z_0}f=a_{-1}$<br>Removable: $a_{n\lt 0}=0$ · Essential: $\infty$ many $a_{n\lt 0}\neq 0$<br>Order-$m$ pole: $\frac{1}{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}[(z-z_0)^m f]$`, r`simple pole: $a_{-1}=\lim_{z\to z_0}(z-z_0)f(z)$`),
  F('Residue theorem & contour integrals', r`$\oint_C f(z)\,dz=2\pi i\sum_{k\in\text{int}(C)}\mathrm{Res}_{z_k}f$<br>Simple $f=\frac{p}{q}$: $\mathrm{Res}_{z_0}=\dfrac{p(z_0)}{q'(z_0)}$<br>Jordan: $\int_{C_R^+} e^{iaz}g(z)\,dz\to 0$ ($a>0, g\to 0$)`, r`real-axis indent (CCW): $+i\pi\,\mathrm{Res}$ (under), $-i\pi\,\mathrm{Res}$ (over)`))}
${STEPS('Choosing the right contour', [
  r`<b>Rational / $\int_{-\infty}^\infty \frac{P(x)}{Q(x)}dx$ or $e^{iax}$:</b> close in UHP ($a>0$) or LHP ($a\lt 0$); indent around real poles ($\pm i\pi\,\mathrm{Res}$).`,
  r`<b>Trig $\int_0^{2\pi} R(\cos\theta,\sin\theta)d\theta$:</b> unit circle $z=e^{i\theta}$ · <b>Fractional power / $\ln x$ on $(0,\infty)$:</b> keyhole cut along $[0,\infty)$.`])}`

// ---------------------------------------------------------------- 9. Fourier series & transforms
const s9 = r`${h3(9, 'Fourier series & Fourier transforms')}
${C(r`<p>Periodic functions of period $T=2L$ expand in sines/cosines (or $e^{in\pi x/L}$), converging to the midpoint $\frac{1}{2}[f(x^+)+f(x^-)]$ at jump discontinuities (Gibbs overshoot $\sim 9\%$). Non-periodic integrable functions on $(-\infty,\infty)$ take continuous Fourier transforms, turning differentiation into multiplication by $ik$.</p>`)}
${SPLIT(figFourier, [
  F('Fourier series ($2L$-periodic) & Parseval', r`$f(x)=\dfrac{a_0}{2}+\sum_{n=1}^\infty\!\left(a_n\cos\frac{n\pi x}{L}+b_n\sin\frac{n\pi x}{L}\right)$<br>$a_n=\frac{1}{L}\int_{-L}^L f(x)\cos\frac{n\pi x}{L}dx,\ \ b_n=\frac{1}{L}\int_{-L}^L f(x)\sin\frac{n\pi x}{L}dx$<br>$\dfrac{1}{L}\int_{-L}^L |f(x)|^2dx=\dfrac{a_0^2}{2}+\sum_{n=1}^\infty(a_n^2+b_n^2)$`, r`even $f$: $b_n=0$; odd $f$: $a_n=0$; Parseval sums series quickly!`),
  F('Fourier transform & key theorems', r`$\tilde{f}(k)=\int_{-\infty}^\infty f(x)e^{-ikx}dx,\quad f(x)=\dfrac{1}{2\pi}\int_{-\infty}^\infty \tilde{f}(k)e^{ikx}dk$<br>$\widetilde{f^{(n)}}(k)=(ik)^n\tilde{f}(k),\quad \widetilde{(f*g)}=\tilde{f}(k)\tilde{g}(k)$<br>Parseval: $\int_{-\infty}^\infty|f(x)|^2dx=\dfrac{1}{2\pi}\int_{-\infty}^\infty|\tilde{f}(k)|^2dk$`, r`with $+ikx$ in forward FT, replace $ik\to -ik$ in derivatives`)].join(''), 80)}
${T('Standard Fourier transform pairs ($\tilde{f}(k)=\int_{-\infty}^\infty f(x)e^{-ikx}dx$)', ['Function $f(x)$', 'Transform $\\tilde{f}(k)$', 'Function $f(x)$', 'Transform $\\tilde{f}(k)$'], [
  [r`$\delta(x-x_0)$`, r`$e^{-ikx_0}$`, r`$e^{-a|x|}$ ($a>0$)`, r`$\frac{2a}{k^2+a^2}$ (Lorentzian)`],
  [r`$e^{-ax^2}$ ($a>0$)`, r`$\sqrt{\frac{\pi}{a}}e^{-k^2/(4a)}$`, r`$\frac{1}{x^2+a^2}$`, r`$\frac{\pi}{a}e^{-a|k|}$`],
  [r`Box $\Theta(a-|x|)$`, r`$\frac{2\sin(ka)}{k}$`, r`$\mathrm{sgn}(x)$`, r`$\frac{2}{ik}$ (PV)`]
])}
${MEM(r`<p><b>Dirichlet & Gibbs rule:</b> at any jump discontinuity $x_0$, a Fourier series converges to the midpoint $\frac{1}{2}[f(x_0^+)+f(x_0^-)]$ with an overshoot of $\approx 9\%$ of the jump height; smooth $C^k$ functions decay as $|c_n|\sim n^{-(k+2)}$.</p>`)}`

// ---------------------------------------------------------------- 10. Laplace transforms
const s10 = r`${h3(10, 'Laplace transforms & initial-value problems')}
${C(r`<p>Defined for $t\ge 0$ by $F(s)=\mathcal{L}\{f(t)\}=\int_0^\infty f(t)e^{-st}dt$ ($\mathrm{Re}(s)>\sigma_0$), Laplace transforms convert linear constant-coefficient ODEs directly into algebraic equations that automatically bake in initial conditions $y(0), y'(0)$.</p>`)}
${grid(2,
  F('Core operational properties', r`$\mathcal{L}\{f'(t)\}=sF(s)-f(0^-)$<br>$\mathcal{L}\{f''(t)\}=s^2F(s)-sf(0^-)-f'(0^-)$<br>1st shift: $\mathcal{L}\{e^{at}f(t)\}=F(s-a)$<br>2nd shift: $\mathcal{L}\{f(t-a)u(t-a)\}=e^{-as}F(s)$ ($a>0$)<br>Derivative in $s$: $\mathcal{L}\{t^n f(t)\}=(-1)^n F^{(n)}(s)$<br>Convolution: $\mathcal{L}\{(f*g)(t)\}=F(s)G(s)$`, r`Bromwich inversion: $f(t)=\frac{1}{2\pi i}\int_{\gamma-i\infty}^{\gamma+i\infty}e^{st}F(s)ds=\sum\mathrm{Res}[e^{st}F(s)]$`
  ),
  T('Essential Laplace transform table', ['$f(t)$ ($t\ge 0$)', '$F(s)=\\mathcal{L}\\{f\\}$', '$f(t)$', '$F(s)$'], [
    [r`$1$ · $u(t-a)$`, r`$\frac{1}{s}$ · $\frac{e^{-as}}{s}$`, r`$\sin(\omega t)$`, r`$\frac{\omega}{s^2+\omega^2}$`],
    [r`$t^n$ ($n>-1$)`, r`$\frac{\Gamma(n+1)}{s^{n+1}}$`, r`$\cos(\omega t)$`, r`$\frac{s}{s^2+\omega^2}$`],
    [r`$e^{at}$`, r`$\frac{1}{s-a}$`, r`$\sinh(\omega t)$`, r`$\frac{\omega}{s^2-\omega^2}$`],
    [r`$\delta(t-a)$ ($a\ge 0$)`, r`$e^{-as}$`, r`$\cosh(\omega t)$`, r`$\frac{s}{s^2-\omega^2}$`],
    [r`$t^{-1/2}$`, r`$\sqrt{\frac{\pi}{s}}$`, r`$J_0(at)$`, r`$\frac{1}{\sqrt{s^2+a^2}}$`]
  ]))}
${CHK(r`<p><b>Initial & final value theorems:</b> $f(0^+)=\lim_{s\to\infty} sF(s)$ and $f(\infty)=\lim_{s\to 0} sF(s)$ (provided all poles of $sF(s)$ lie in $\mathrm{Re}(s)\lt 0$). Fast sanity check on any ODE solution!</p>`)}`

// ---------------------------------------------------------------- 11. Group theory
const s11 = r`${h3(11, 'Group theory (finite & continuous Lie groups)')}
${C(r`<p>A group $(G,\cdot)$ satisfies closure, associativity, identity $e$, and inverses $g^{-1}$. Finite groups govern crystal/molecular symmetries via conjugacy classes and irreducible representations (irreps). Continuous Lie groups $SO(3)$ and $SU(2)$ govern rotations and quantum spin via Lie algebras.</p>`)}
${grid(3,
  F('Finite groups, Lagrange & irreps', r`Lagrange: $|H|$ divides $|G|$ for every subgroup $H\le G$<br>Order $|G|$ prime $\implies G\cong\mathbb{Z}_p$ (cyclic, abelian)<br>Burnside / dimension theorem: $\sum_{i=1}^{N_c} d_i^2 = |G|$<br># of irreps $N_c$ $=$ # of conjugacy classes`, r`Abelian group: every element is its own class $\implies$ all irreps 1D`),
  F('Character orthogonality & $D_n, S_n$', r`Great orthogonality: $\sum_{g\in G}\chi^{(\mu)*}(g)\chi^{(\nu)}(g)=|G|\delta_{\mu\nu}$<br>Reduction mult: $a_\mu=\dfrac{1}{|G|}\sum_{g\in G}\chi^{(\mu)*}(g)\chi(g)$<br>$S_n$: order $n!$ (classes = integer partitions of $n$)<br>$D_n$: order $2n$ (polygon symmetries)`, r`for $S_3$ ($|G|=6$, 3 classes): $1^2+1^2+2^2=6$`),
  F('Continuous Lie groups $SO(3)$ & $SU(2)$', r`$SO(n)$: $R^T R=I,\ \det R=+1$ (dim $\frac{n(n-1)}{2}$)<br>$SU(n)$: $U^\dagger U=I,\ \det U=+1$ (dim $n^2-1$)<br>$SU(2)$ generators $T_a=\frac{\sigma_a}{2}$: $[T_a,T_b]=i\epsilon_{abc}T_c$<br>$U(\hat{n},\theta)=e^{-i\frac{\theta}{2}(\hat{n}\cdot\boldsymbol{\sigma})}\in SU(2)$`, r`$SU(2)\to SO(3)$ is $2$-to-$1$ ($\pm U$ map to same rotation $R$)`))}
${grid(2,
  box('key', 'Group test trick', r`<p>To check if a set of $2\times 2$ matrices forms a group: test (1) identity $I$ is present, (2) $\det(AB)=\det(A)\det(B)$ closes under multiplication, (3) every matrix is invertible ($\det\neq 0$) and its inverse stays in the set.</p>`),
  box('trap', 'Trap', r`<p>For matrix Lie groups, generators $G$ of unitary $U=e^{i\alpha G}$ are Hermitian ($G^\dagger=G$) and traceless ($\mathrm{Tr}\,G=0$ iff $\det U=1$). Generators of real orthogonal $R=e^{\alpha A}$ are real antisymmetric ($A^T=-A$).</p>`))}`

// ---------------------------------------------------------------- 12. Probability, distributions & numerical methods
const s12 = r`${h3(12, 'Probability, distributions & numerical methods')}
${C(r`<p>Probability theory models random walks, counting statistics, and experimental fluctuations, while numerical methods approximate roots, integrals, and ODE trajectories on discrete grids of step size $h$.</p>`)}
${FIGROW(figDistributions, figNewtonTrap)}
${CHK(r`<p><b>Quick distribution check:</b> Binomial $B(n,p)$ approaches Poisson($\lambda=np$) for large $n$, small $p$, and Gaussian $\mathcal{N}(np, np(1-p))$ for large $np$; Poisson variance equals its mean $\lambda$.</p>`)}
${grid(2,
  T('Discrete & continuous probability distributions', ['Distribution', 'PMF / PDF', 'Mean $\\mu$', 'Variance $\\sigma^2$'], [
    [r`<b>Binomial</b>`, r`$\binom{n}{k}p^k(1-p)^{n-k}$`, r`$np$`, r`$np(1-p)$`],
    [r`<b>Poisson</b> ($np\to\lambda$)`, r`$\frac{\lambda^k e^{-\lambda}}{k!}$ ($k\ge 0$)`, r`$\lambda$`, r`$\lambda$`],
    [r`<b>Uniform</b> $[a,b]$`, r`$\frac{1}{b-a}$`, r`$\frac{a+b}{2}$`, r`$\frac{(b-a)^2}{12}$`],
    [r`<b>Exponential</b> ($x\ge 0$)`, r`$\lambda e^{-\lambda x}$`, r`$\frac{1}{\lambda}$`, r`$\frac{1}{\lambda^2}$`],
    [r`<b>Gaussian</b>`, r`$\frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$`, r`$\mu$`, r`$\sigma^2$`]
  ]),
  T('Numerical root, integration & ODE rules ($h$ step)', ['Method', 'Update / formula', 'Local / global error', 'Key note'], [
    [r`<b>Newton-Raphson</b>`, r`$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$`, r`Quadratic ($e_{n+1}\propto e_n^2$)`, r`fails if $f'(x_n)\approx 0$`],
    [r`<b>Trapezoidal</b>`, r`$\frac{h}{2}[y_0+2\sum_{1}^{n-1}y_i+y_n]$`, r`Global $O(h^2)$`, r`exact for degree $\le 1$`],
    [r`<b>Simpson $1/3$</b>`, r`$\frac{h}{3}[y_0+4\sum_{\text{odd}}y_i+2\sum_{\text{even}}y_i+y_n]$`, r`Global $O(h^4)$`, r`needs even $n$; exact deg $\le 3$!`],
    [r`<b>Euler / RK2 / RK4</b>`, r`$y_{n+1}=y_n+\frac{h}{6}(k_1+2k_2+2k_3+k_4)$`, r`Global $O(h), O(h^2), O(h^4)$`, r`RK4 uses 4 slope evals/step`]
  ]))}
${grid(2,
  F('Bayes theorem, moments & Central Limit Theorem', r`$P(A|B)=\dfrac{P(B|A)P(A)}{P(B)},\quad \mathrm{Var}(aX+bY)=a^2\sigma_X^2+b^2\sigma_Y^2+2ab\,\mathrm{Cov}(X,Y)$<br>CLT: $\bar{X}_N=\frac{1}{N}\sum_{i=1}^N X_i\xrightarrow{N\to\infty}\mathcal{N}\!\left(\mu,\frac{\sigma^2}{N}\right)$`, r`1D random walk ($N$ steps, prob $p,q$, step $l$): $\langle x\rangle=N(p-q)l$, $\sigma_x^2=4Npq\,l^2$`),
  F('Finite differences & Lagrange interpolation', r`$P(x)=\sum_{j=0}^n y_j\prod_{k\neq j}\dfrac{x-x_k}{x_j-x_k}$ (exact through $n+1$ pts)<br>Central: $f'(x)\approx\dfrac{f(x+h)-f(x-h)}{2h}$ ($O(h^2)$)<br>$f''(x)\approx\dfrac{f(x+h)-2f(x)+f(x-h)}{h^2}$ ($O(h^2)$)`, r`forward/backward Euler derivatives are only $O(h)$ accurate`))}
${grid(2,
  F('RK4 explicit stages ($y\'=f(x,y)$)', r`$k_1=f(x_n,y_n),\ \ k_2=f(x_n+\tfrac{h}{2},y_n+\tfrac{hk_1}{2})$<br>$k_3=f(x_n+\tfrac{h}{2},y_n+\tfrac{hk_2}{2}),\ \ k_4=f(x_n+h,y_n+hk_3)$`, r`if $f=f(x)$ only, RK4 reduces identically to Simpson $1/3$ rule!`),
  box('trap', 'Trap', r`<p>Simpson's $1/3$ rule requires an <b>even</b> number of subintervals (odd number of points). For 3 subintervals, use Simpson's $3/8$ rule: $\frac{3h}{8}(y_0+3y_1+3y_2+y_3)$. Note Newton-Raphson doubles significant digits per step only for simple roots ($f'(r)\neq 0$).</p>`))}`

// ---------------------------------------------------------------- 13. Worked examples
const s13 = r`${h3(13, 'Worked examples (JEST · CSIR NET · GATE · TIFR style)')}
${PTS('Exam attack checklist for math methods', [
  r`<b>1. Check symmetry, trace & determinant first:</b> Half of linear algebra and Fourier/Gaussian problems finish in 10 seconds without explicit integration or diagonalization.`,
  r`<b>2. Always locate singularities relative to the contour:</b> For complex integrals, check pole order and whether a pole sits ON the real axis (indented semicircle $\pm i\pi\,\mathrm{Res}$).`])}
${grid(2,
  ex('1. Tridiagonal Toeplitz eigenvalues', r`<p>Find the eigenvalues and trace of $A=\begin{pmatrix}4&1&0\\1&4&1\\0&1&4\end{pmatrix}$.</p>`, r`Using $\lambda_k=a+2b\cos\frac{k\pi}{4}$ ($k=1,2,3$): $\lambda=4+\sqrt{2},\, 4,\, 4-\sqrt{2}$. Sum $=12=\mathrm{Tr}(A)$, product $=4(16-2)=56$.`),
  ex('2. Series sum via $x\\frac{d}{dx}$', r`<p>Evaluate $S=\sum_{n=0}^\infty (n^2+3n+2)\left(\frac{1}{2}\right)^n$.</p>`, r`Notice $\sum_{n=0}^\infty \frac{(n+1)(n+2)}{2}x^n=\frac{1}{(1-x)^3}$, so $S=\frac{2}{(1-1/2)^3}=2\times 8=16$.`))}
${grid(2,
  ex('3. Double-pole residue integral', r`<p>Evaluate $I=\int_{-\infty}^\infty \frac{dx}{(x^2+1)^2}$.</p>`, r`Close in upper half-plane: order-2 pole at $z=i$. $\mathrm{Res}_{i}=\frac{d}{dz}\left[\frac{1}{(z+i)^2}\right]_{z=i}=\frac{-2}{(2i)^3}=\frac{1}{4i}$. $I=2\pi i\cdot\frac{1}{4i}=\frac{\pi}{2}$.`),
  ex('4. Indented contour (Principal Value)', r`<p>Compute $\mathrm{P.V.}\int_{-\infty}^\infty \frac{\cos(ax)}{x^2-b^2}dx$ ($a,b>0$).</p>`, r`Use $\mathrm{Re}\int \frac{e^{iaz}}{z^2-b^2}dz$ indented above poles $z=\pm b$ (so $-i\pi$ per pole): $\mathrm{Re}\!\left[-i\pi\left(\frac{e^{iab}}{2b}+\frac{e^{-iab}}{-2b}\right)\right]=-\frac{\pi\sin(ab)}{b}$.`))}
${grid(2,
  ex('5. Conservative vector field', r`<p>For what $a,b$ is $\mathbf{F}=(axy+z^3)\hat{i}+x^2\hat{j}+bxz^2\hat{k}$ conservative?</p>`, r`$\nabla\times\mathbf{F}=(0)\hat{i}+(3z^2-bz^2)\hat{j}+(2x-ax)\hat{k}=\mathbf{0}\implies a=2,\ b=3$.`),
  ex('6. Green function for 1D Dirichlet BVP', r`<p>Construct $G(x,\xi)$ for $y''=f(x)$ on $[0,L]$ with $y(0)=y(L)=0$.</p>`, r`Homogeneous $y=c_1x+c_2$: $G_<=Ax$, $G_>=B(x-L)$. Continuity $A\xi=B(\xi-L)$ and jump $B-A=1$ give $G(x,\xi)=\frac{x_< (x_>-L)}{L}$.`))}
${grid(2,
  ex('7. Fourier transform of Lorentzian', r`<p>Using $\mathcal{F}\{e^{-a|x|}\}=\frac{2a}{k^2+a^2}$, find $\int_{-\infty}^\infty \frac{e^{ikx}}{k^2+a^2}dk$ ($a>0$).</p>`, r`By Fourier inversion $f(x)=\frac{1}{2\pi}\int \tilde{f}(k)e^{ikx}dk$: $\int_{-\infty}^\infty \frac{e^{ikx}}{k^2+a^2}dk=\frac{2\pi}{2a}e^{-a|x|}=\frac{\pi}{a}e^{-a|x|}$.`),
  ex('8. Laplace IVP solution', r`<p>Solve $y''+4y=\delta(t-\pi)$ with $y(0)=0, y'(0)=1$.</p>`, r`$(s^2+4)Y(s)-1=e^{-\pi s}\implies Y(s)=\frac{1}{s^2+4}+\frac{e^{-\pi s}}{s^2+4}\implies y(t)=\frac{1}{2}\sin 2t+\frac{1}{2}u(t-\pi)\sin[2(t-\pi)]$.`))}
${grid(2,
  ex('9. Simpson 1/3 numerical integral', r`<p>Approximate $\int_0^4 \frac{dx}{1+x}$ with $h=1$ using Simpson's $1/3$ rule.</p>`, r`$y=[1,\frac{1}{2},\frac{1}{3},\frac{1}{4},\frac{1}{5}]$. $S=\frac{1}{3}[1+4(\frac{1}{2}+\frac{1}{4})+2(\frac{1}{3})+\frac{1}{5}]=\frac{1}{3}(4+\frac{13}{15})=\frac{73}{45}\approx 1.622$.`),
  ex('10. Newton-Raphson iteration', r`<p>Starting at $x_0=1$, find $x_2$ for $x^3-2=0$.</p>`, r`$x_{n+1}=x_n-\frac{x_n^3-2}{3x_n^2}$. $x_1=1-\frac{-1}{3}=\frac{4}{3}$; $x_2=\frac{4}{3}-\frac{64/27-2}{16/3}=\frac{4}{3}-\frac{5}{72}=\frac{91}{72}\approx 1.264$.`))}
${grid(2,
  ex('11. Harmonic conjugate via CR eqs', r`<p>Find analytic $f(z)=u+iv$ for $u=x^3-3xy^2$ with $v(0,0)=0$.</p>`, r`$v_y=u_x=3x^2-3y^2\implies v=3x^2y-y^3+g(x)$. Check $v_x=6xy+g'(x)=-u_y=6xy\implies g'=0$. Hence $f(z)=z^3$.`),
  ex('12. Irreps of symmetric group $S_3$', r`<p>Find the dimensions of all irreducible representations of $S_3$ ($|S_3|=6$).</p>`, r`$S_3$ has 3 conjugacy classes (partitions of 3: $1+1+1, 2+1, 3$). $\sum_{i=1}^3 d_i^2=6\implies d=(1,1,2)$.`))}
${grid(2,
  ex('13. Gamma-Beta reflection integral', r`<p>Evaluate $I=\int_0^\infty \frac{x^2}{1+x^4}dx$.</p>`, r`Set $x^4=t$ ($dx=\frac{1}{4}t^{-3/4}dt$): $I=\frac{1}{4}\int_0^\infty \frac{t^{-1/4}}{1+t}dt=\frac{1}{4}\Gamma(\frac{3}{4})\Gamma(\frac{1}{4})=\frac{\pi}{4\sin(\pi/4)}=\frac{\pi}{2\sqrt{2}}$.`),
  ex('14. Biased 1D random walk', r`<p>$N=100$ unit steps with $p=0.6$ right, $q=0.4$ left. Find $\langle x\rangle$ and $\sigma_x$.</p>`, r`$\langle x\rangle=N(p-q)=20$; $\sigma_x=\sqrt{4Npq}=\sqrt{4\times 100\times 0.24}=\sqrt{96}=4\sqrt{6}\approx 9.80$.`))}
${grid(2,
  ex('15. Parseval sum for $\\zeta(2)$', r`<p>Expand $f(x)=x$ on $(-\pi,\pi)$ to find $\sum_{n=1}^\infty \frac{1}{n^2}$.</p>`, r`$b_n=\frac{2(-1)^{n+1}}{n}$ ($a_n=0$). Parseval: $\frac{1}{\pi}\int_{-\pi}^\pi x^2 dx=\frac{2\pi^2}{3}=\sum_{n=1}^\infty \frac{4}{n^2}\implies \sum\frac{1}{n^2}=\frac{\pi^2}{6}$.`),
  ex('16. Frobenius indicial roots', r`<p>Find the indicial roots of $x^2y''+xy'+(x^2-\frac{1}{4})y=0$ at $x=0$.</p>`, r`$r(r-1)+r-\frac{1}{4}=r^2-\frac{1}{4}=0\implies r=\pm\frac{1}{2}$. Even though $r_1-r_2=1\in\mathbb{Z}$, $J_{\pm 1/2}$ are independent (no $\ln x$).`))}`

// ---------------------------------------------------------------- 14. Last-minute checklist
const s14 = r`${h3(14, 'Last-minute checklist')}
${grid(2,
  box('trap', 'Common slips that cost marks', r`<p>Using $4\pi\delta^3(\mathbf{r})$ with the wrong sign ($\nabla^2(1/r)=-4\pi\delta^3(\mathbf{r})$). Forgetting the $\frac{1}{2\pi}$ factor in inverse Fourier transforms. Confusing $\delta(g(x))$ when $g$ has two roots. Applying Simpson's $1/3$ rule with an odd number of subintervals.</p>`),
  box('key', 'Fast exam sanity checks', r`<p>Verify $\sum\lambda_i=\mathrm{Tr}(A)$ and $\prod\lambda_i=\det(A)$. Check Legendre parity $P_l(-1)=(-1)^l$. Check $\Gamma(\frac{1}{2})=\sqrt{\pi}$ and $\Gamma(\frac{3}{2})=\frac{\sqrt{\pi}}{2}$. Verify Green's function symmetry $G(x,\xi)=G(\xi,x)$ for self-adjoint ODEs.</p>`))}
${grid(2,
  F('Definite integrals worth memorising', r`$\int_0^\infty \frac{\sin x}{x}dx=\frac{\pi}{2},\ \ \int_0^\infty \frac{x^{s-1}}{1+x}dx=\frac{\pi}{\sin(\pi s)}$ ($0\lt s\lt 1$)<br>$\int_0^\infty x^n e^{-ax}dx=\frac{n!}{a^{n+1}}$`, r`Fresnel: $\int_0^\infty \cos(x^2)dx=\int_0^\infty \sin(x^2)dx=\sqrt{\frac{\pi}{8}}$`),
  F('Euler, Stirling & series sums', r`$\sum_{n=1}^\infty \frac{1}{n^2}=\frac{\pi^2}{6},\ \ \sum_{n=1}^\infty \frac{1}{n^4}=\frac{\pi^4}{90},\ \ \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}=\ln 2$<br>$\Gamma(\frac{1}{4})\Gamma(\frac{3}{4})=\pi\sqrt{2}$`, r`Parseval on $f(x)=x$ or $x^2$ gives $\zeta(2),\zeta(4)$ directly`))}
<ul class="check">
  <li><b>Matrices & tensors:</b> Normal $\iff$ unitarily diagonalizable; symmetric/antisymmetric rank-2 in $d$ dims have $\frac{d(d\pm 1)}{2}$ components; $\epsilon_{ijk}\epsilon_{imn}=\delta_{jm}\delta_{kn}-\delta_{jn}\delta_{km}$.</li>
  <li><b>Vector calculus:</b> Spherical $h_r=1, h_\theta=r, h_\phi=r\sin\theta$, $dV=r^2\sin\theta\,dr\,d\theta\,d\phi$; Stokes turns curl on surface into boundary circulation.</li>
  <li><b>ODEs & Green:</b> Abel $W\propto e^{-\int P\,dx}$; Sturm-Liouville orthogonality carries weight $w(x)$; Green's jump $\Delta G'(\xi)=1/p(\xi)$.</li>
  <li><b>Complex & transforms:</b> $\mathrm{Res}_{z_0}\frac{p}{q}=\frac{p(z_0)}{q'(z_0)}$; Fourier of Gaussian is Gaussian; $\mathcal{L}\{f''\}=s^2F-sf(0)-f'(0)$.</li>
  <li><b>Groups & probability:</b> $\sum d_i^2=|G|$; $SU(2)$ double covers $SO(3)$; Poisson mean $=$ variance $=\lambda$; CLT width scales as $\sigma/\sqrt{N}$.</li>
</ul>
{{CTA}}`

export const html = r`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}${s9}${s10}${s11}${s12}${s13}${s14}`
