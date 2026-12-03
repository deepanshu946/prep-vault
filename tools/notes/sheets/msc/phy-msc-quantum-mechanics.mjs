// M.Sc. Physics (CSIR NET PS, GATE PH, JEST, TIFR PH) — Quantum Mechanics
// Build and check with:
//   node tools/notes/build_sheet.mjs phy/msc-quantum-mechanics --exam csir_net --dpi 65
//   node tools/notes/build_sheet.mjs phy/msc-quantum-mechanics --exam gate_ph --dpi 65
//   node tools/notes/build_sheet.mjs phy/msc-quantum-mechanics --exam jest --dpi 65
//   node tools/notes/build_sheet.mjs phy/msc-quantum-mechanics --exam tifr_ph --dpi 65
import { C, F, T, box, grid, h3 } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../../blocks.mjs'
import { figFiniteWell, figTunnel, figDoubleDelta, figSho, figAngCone, figHydrogenRadial, figWkb, figScatter } from './figs/phy-msc-quantum-mechanics.mjs'

const r = String.raw

export const meta = {
  lede: 'Complete M.Sc. Quantum Mechanics for CSIR NET PS, GATE PH, JEST, and TIFR PH: from wave mechanics, Dirac formalism, and density matrices to 1D wells, angular momentum, hydrogen atom, perturbation, WKB, scattering, identical particles, and relativistic wave equations.',
  refs: ['Griffiths · Introduction to Quantum Mechanics', 'Sakurai · Modern Quantum Mechanics', 'Zettili · Quantum Mechanics', 'Shankar · Principles of Quantum Mechanics'],
  scope: 'postulates & uncertainty · Dirac formalism & pictures · density matrix · 1D/2D/3D wells, barriers & delta potentials · harmonic oscillator & Landau levels · angular momentum, spin & Clebsch-Gordan · Wigner-Eckart · central potentials & H-atom · TI perturbation, fine/Zeeman/Stark · variational & WKB · TD perturbation, Fermi golden rule & Berry phase · Born & partial-wave scattering · identical particles · Klein-Gordon & Dirac.',
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

// ---------------------------------------------------------------- 1. Origins, wavefunctions, current & uncertainty
const s1 = r`${h3(1, 'Wavefunctions, probability current & uncertainty')}
${DEF('State & Born rule', r`A normalized wavefunction $\psi(\mathbf{r},t)$ encodes all measurable amplitudes: $|\psi(\mathbf{r},t)|^2\,d^3r$ is the probability of finding the particle in volume $d^3r$, with $\int |\psi|^2\,d^3r=1$.`)}
${C(r`<p>Quantum mechanics replaces classical trajectories with complex state vectors evolving under the time-dependent Schrödinger equation $i\hbar\,\partial_t\psi=\hat{H}\psi$. Observables act as linear Hermitian operators whose eigenvalues give possible outcomes. In coordinate space $\hat{\mathbf{p}}=-i\hbar\nabla$; in momentum space $\hat{\mathbf{r}}=i\hbar\nabla_p$.</p>
<ul class="cl">
<li><b>Continuity equation:</b> Probability is locally conserved via $\partial_t\rho+\nabla\cdot\mathbf{J}=0$, where $\rho=|\psi|^2$ and $\mathbf{J}$ is the probability current density.</li>
<li><b>Real wavefunctions carry zero current:</b> Any non-degenerate bound state can be chosen real, so $\mathbf{J}=0$. Only complex travelling components ($\sim e^{ikx}$) produce net flux $\mathbf{J}=\hbar k|A|^2/m$.</li>
<li><b>Ehrenfest theorem:</b> Expectation values satisfy Newton-like equations $\frac{d}{dt}\langle\mathbf{r}\rangle=\frac{\langle\mathbf{p}\rangle}{m}$ and $\frac{d}{dt}\langle\mathbf{p}\rangle=-\langle\nabla V(\mathbf{r})\rangle$, though $\langle\nabla V(\mathbf{r})\rangle\ne\nabla V(\langle\mathbf{r}\rangle)$ unless $V$ is at most quadratic.</li>
</ul>`)}
${grid(3,
  F('Wave-particle & Bohr-Sommerfeld', r`$\lambda=\dfrac{h}{p},\quad \Delta\lambda=\dfrac{h}{m_e c}(1-\cos\theta)$<br>$\displaystyle\oint p\,dq=nh$`, r`de Broglie, Compton shift, semiclassical rule`),
  F('Probability current density', r`$\mathbf{J}=\dfrac{\hbar}{2mi}\!\left(\psi^*\nabla\psi-\psi\nabla\psi^*\right)$<br>$=\dfrac{\hbar}{m}\,\mathrm{Im}(\psi^*\nabla\psi)$`, r`for $\psi=Re^{iS/\hbar}$: $\mathbf{J}=\frac{R^2}{m}\nabla S$`),
  F('Momentum-space representation', r`$\phi(\mathbf{p})=\dfrac{1}{(2\pi\hbar)^{3/2}}\!\int\!\psi(\mathbf{r})e^{-i\mathbf{p}\cdot\mathbf{r}/\hbar}d^3r$<br>$\int|\phi(\mathbf{p})|^2d^3p=\int|\psi(\mathbf{r})|^2d^3r=1$`, r`Parseval theorem preserves norm`))}
${grid(2,
  F('Robertson-Schrödinger uncertainty', r`$\sigma_A^2\sigma_B^2\ge\left|\dfrac{1}{2i}\langle[\hat{A},\hat{B}]\rangle\right|^2+\left(\dfrac{1}{2}\langle\{\delta\hat{A},\delta\hat{B}\}\rangle\right)^2$<br>$\Delta x\,\Delta p_x\ge\dfrac{\hbar}{2},\quad \Delta E\,\Delta t\ge\dfrac{\hbar}{2}$`, r`where $\delta\hat{A}=\hat{A}-\langle\hat{A}\rangle$; equality holds for Gaussian wavepackets`),
  F('Ehrenfest theorem', r`$\dfrac{d}{dt}\langle\hat{A}\rangle=\dfrac{1}{i\hbar}\langle[\hat{A},\hat{H}]\rangle+\left\langle\dfrac{\partial\hat{A}}{\partial t}\right\rangle$`, r`if $[\hat{A},\hat{H}]=0$ and $\partial_t\hat{A}=0$, $\langle\hat{A}\rangle$ is conserved`))}
${grid(2,
  box('trap', 'Trap', r`<p>In $\Delta E\,\Delta t\ge\hbar/2$, $\Delta t$ is the time needed for an observable expectation value to change by one standard deviation ($\Delta t = \sigma_A/|d\langle A\rangle/dt|$), not a time-operator eigenvalue.</p>`),
  box('pyq', 'How it is asked', r`<p>Given $\psi(x)=Ae^{ikx}+Be^{-ikx}$ or $R(x)e^{i\alpha x^2}$, compute $J(x)$ directly from $\frac{\hbar}{m}\,\mathrm{Im}(\psi^*\psi')$. Note that $J(x)=|A|^2v-|B|^2v$ (no interference cross-term in uniform $k$).</p>`))}`

// ---------------------------------------------------------------- 2. Hilbert space, operators & pictures
const s2 = r`${h3(2, 'Hilbert space, operators & time-evolution pictures')}
${C(r`<p>Quantum states live in a complex Hilbert space $\mathcal{H}$ with inner product $\langle\phi|\psi\rangle=\langle\psi|\phi\rangle^*$. Complete orthonormal bases $\{|n\rangle\}$ give the resolution of identity $\sum_n|n\rangle\langle n|=\hat{I}$ and $\int |x\rangle\langle x|\,dx=\hat{I}$. Every observable $\hat{A}$ has real eigenvalues and mutually orthogonal eigenspaces.</p>`)}
${grid(3,
  F('Hermitian & unitary operators', r`$\hat{A}^\dagger=\hat{A}\implies a_n\in\mathbb{R},\ \langle n|m\rangle=\delta_{nm}$<br>$\hat{U}^\dagger\hat{U}=\hat{U}\hat{U}^\dagger=\hat{I},\quad \hat{U}=e^{i\hat{G}}$ ($\hat{G}^\dagger=\hat{G}$)`, r`unitary preserves inner products and traces`),
  F('Projection & spectral theorem', r`$\hat{P}_n=|n\rangle\langle n|,\quad \hat{P}_n^2=\hat{P}_n=\hat{P}_n^\dagger$<br>$\hat{A}=\sum_n a_n\hat{P}_n,\quad f(\hat{A})=\sum_n f(a_n)\hat{P}_n$`, r`probability of $a_n$: $P(a_n)=\langle\psi|\hat{P}_n|\psi\rangle$`),
  F('Commutator identities', r`$[\hat{A}\hat{B},\hat{C}]=\hat{A}[\hat{B},\hat{C}]+[\hat{A},\hat{C}]\hat{B}$<br>$[\hat{x}^n,\hat{p}]=i\hbar n\hat{x}^{n-1},\quad [\hat{x},f(\hat{p})]=i\hbar f'(\hat{p})$`, r`$[f(\hat{x}),\hat{p}]=i\hbar f'(\hat{x})$; Jacobi sum $=0$`))}
${grid(2,
  F('BCH & Glauber identities', r`$e^{\hat{A}}\hat{B}e^{-\hat{A}}=\hat{B}+[\hat{A},\hat{B}]+\dfrac{1}{2!}[\hat{A},[\hat{A},\hat{B}]]+\cdots$<br>$e^{\hat{A}+\hat{B}}=e^{\hat{A}}e^{\hat{B}}e^{-\frac{1}{2}[\hat{A},\hat{B}]}$`, r`Glauber holds when $[\hat{A},[\hat{A},\hat{B}]]=[\hat{B},[\hat{A},\hat{B}]]=0$`),
  F('Time evolution operator', r`$\hat{U}(t,t_0)=\exp\!\left(-\dfrac{i}{\hbar}\hat{H}(t-t_0)\right)$ (time-indep. $\hat{H}$)<br>$|\psi(t)\rangle=\sum_n c_n(0)\,e^{-iE_n t/\hbar}|n\rangle$`, r`for $\hat{H}(t)$, use Dyson series $\hat{U}=\mathcal{T}\exp(-\frac{i}{\hbar}\int_{t_0}^t\hat{H}(t')dt')$`))}
${T(r`Quantum dynamics in the three pictures ($\hat{H}=\hat{H}_0+\hat{V}$)`, ['Picture', 'State ket', r`Operator $\hat{A}$`, 'Equation of motion'], [
  ['<b>Schrödinger</b>', r`$|\psi_S(t)\rangle=\hat{U}(t)|\psi(0)\rangle$`, r`Time-independent $\hat{A}_S$`, r`$i\hbar\,\partial_t|\psi_S\rangle=\hat{H}|\psi_S\rangle$`],
  ['<b>Heisenberg</b>', r`$|\psi_H\rangle=|\psi_S(0)\rangle$ (fixed)`, r`$\hat{A}_H(t)=\hat{U}^\dagger\hat{A}_S\hat{U}$`, r`$\frac{d\hat{A}_H}{dt}=\frac{1}{i\hbar}[\hat{A}_H,\hat{H}]+\partial_t\hat{A}_H$`],
  ['<b>Interaction</b>', r`$|\psi_I(t)\rangle=e^{i\hat{H}_0 t/\hbar}|\psi_S(t)\rangle$`, r`$\hat{A}_I(t)=e^{i\hat{H}_0 t/\hbar}\hat{A}_S e^{-i\hat{H}_0 t/\hbar}$`, r`$i\hbar\,\partial_t|\psi_I\rangle=\hat{V}_I(t)|\psi_I\rangle$`]])}
${grid(2,
  WHY(r`<p>Two operators share a complete simultaneous eigenbasis iff $[\hat{A},\hat{B}]=0$. Notice $[\hat{A},\hat{B}]\neq 0$ does <b>not</b> forbid a single common eigenstate (e.g. $L_x,L_y$ share $|l=0,m=0\rangle$).</p>`),
  box('trap', 'Trap', r`<p>In a $d$-dimensional Hilbert space, $\mathrm{Tr}([\hat{A},\hat{B}])=0$ for all matrices. Thus finite-dimensional matrices can <b>never</b> satisfy $[\hat{x},\hat{p}]=i\hbar\hat{I}$ (since $\mathrm{Tr}(i\hbar\hat{I})=i\hbar d\neq 0$).</p>`))}`

// ---------------------------------------------------------------- 3. Density matrix & quantum states
const s3 = r`${h3(3, 'Density matrix, mixed states & entanglement')}
${DEF('Density operator', r`An incoherent statistical ensemble $\{p_i,|\psi_i\rangle\}$ ($\sum p_i=1, p_i\ge 0$) is described by $\hat{\rho}=\sum_i p_i|\psi_i\rangle\langle\psi_i|$, with expectation value $\langle\hat{A}\rangle=\mathrm{Tr}(\hat{\rho}\hat{A})$.`)}
${C(r`<p>A <b>pure state</b> $\hat{\rho}=|\psi\rangle\langle\psi|$ has coherent relative phases between basis kets (non-zero off-diagonal coherences in general). A <b>mixed state</b> describes classical ignorance or a subsystem entangled with its environment; it cannot be written as a single ket.</p>`)}
${grid(3,
  F('Core properties of $\\hat{\\rho}$', r`$\hat{\rho}^\dagger=\hat{\rho},\quad \hat{\rho}\ge 0,\quad \mathrm{Tr}(\hat{\rho})=1$<br>$i\hbar\,\dfrac{d\hat{\rho}}{dt}=[\hat{H},\hat{\rho}]$`, r`Von Neumann eq. (sign opposite to Heisenberg!)`),
  F('Purity & entropy', r`$\mathrm{Tr}(\hat{\rho}^2)\le 1,\quad \dfrac{1}{d}\le\mathrm{Tr}(\hat{\rho}^2)\le 1$<br>$S=-\mathrm{Tr}(\hat{\rho}\ln\hat{\rho})=-\sum_i\lambda_i\ln\lambda_i$`, r`$\mathrm{Tr}(\hat{\rho}^2)=1\iff$ pure; $1/d$ maximally mixed`),
  F('Bloch qubit & reduced $\\hat{\\rho}_A$', r`$\hat{\rho}=\dfrac{1}{2}(\hat{I}+\mathbf{r}\cdot\boldsymbol{\sigma}),\quad \mathrm{Tr}(\hat{\rho}^2)=\dfrac{1+|\mathbf{r}|^2}{2}$<br>$\hat{\rho}_A=\mathrm{Tr}_B(\hat{\rho}_{AB})$`, r`$|\mathbf{r}|=1$ pure surface; $|\mathbf{r}|\lt 1$ mixed interior`))}
${grid(2,
  CHK(r`<p>To test if a $2\times 2$ matrix is a valid density matrix: verify (1) Hermitian ($\rho_{12}=\rho_{21}^*$), (2) $\mathrm{Tr}(\rho)=1$, (3) $\det(\rho)\ge 0$ (ensures non-negative eigenvalues).</p>`),
  box('pyq', 'How it is asked', r`<p>Given a bipartite pure state $|\Psi\rangle_{AB}=\cos\theta|01\rangle+\sin\theta|10\rangle$, trace out $B$ to get $\rho_A=\cos^2\theta|0\rangle\langle 0|+\sin^2\theta|1\rangle\langle 1|$; pure iff $\sin 2\theta=0$.</p>`))}`

// ---------------------------------------------------------------- 4. 1D potentials, tunnelling & delta wells
const s4 = r`${h3(4, '1D potentials, tunnelling & Dirac delta wells')}
${C(r`<p>From $-\frac{\hbar^2}{2m}\psi''=(E-V(x))\psi$: where $E>V$, $\psi$ bends toward the axis (oscillates with $k=\sqrt{2m(E-V)}/\hbar$); where $E\lt V$, $\psi$ bends away (decays with $\kappa=\sqrt{2m(V-E)}/\hbar$). At any finite $V$, both $\psi$ and $\psi'$ are continuous. At a delta spike $V(x)=\alpha\delta(x-x_0)$, $\psi$ is continuous while $\psi'(x_0^+)-\psi'(x_0^-)=\frac{2m\alpha}{\hbar^2}\psi(x_0)$.</p>
<ul class="cl">
<li><b>Node theorem:</b> For non-degenerate 1D bound states $E_0\lt E_1\lt E_2\dots$, $\psi_n$ has exactly $n$ nodes ($n=0,1,2,\dots$). If $V(-x)=V(x)$, energy eigenstates have definite parity ($\psi(-x)=\pm\psi(x)$).</li>
<li><b>1D symmetric well theorem:</b> Any attractive 1D potential ($\int V(x)\,dx\lt 0$) with $V(\pm\infty)=0$ possesses at least one bound state. (Not true in 3D!).</li>
</ul>`)}
${grid(3,
  F('Infinite box $[0,L]$', r`$\psi_n=\sqrt{\dfrac{2}{L}}\sin\!\left(\dfrac{n\pi x}{L}\right),\ E_n=\dfrac{n^2\pi^2\hbar^2}{2mL^2}$<br>$\langle x\rangle=\dfrac{L}{2},\ \langle x^2\rangle=L^2\!\left(\dfrac{1}{3}-\dfrac{1}{2n^2\pi^2}\right)$`, r`$n=1,2,\dots$; in $[-a,a]$ width $L=2a$, odd/even cos/sin`),
  F('2D & 3D rectangular boxes', r`$E_{n_x,n_y,n_z}=\dfrac{\pi^2\hbar^2}{2m}\!\left(\dfrac{n_x^2}{L_x^2}+\dfrac{n_y^2}{L_y^2}+\dfrac{n_z^2}{L_z^2}\right)$`, r`cube $L_x=L_y=L_z$: $E\propto n_x^2+n_y^2+n_z^2$ (accidental deg.)`),
  F('Step potential ($E>V_0$)', r`$R=\left(\dfrac{k_1-k_2}{k_1+k_2}\right)^2,\quad T=\dfrac{4k_1k_2}{(k_1+k_2)^2}$`, r`$k_1=\frac{\sqrt{2mE}}{\hbar},\ k_2=\frac{\sqrt{2m(E-V_0)}}{\hbar}$; if $E\lt V_0$, $R=1$`))}
${SPLIT(figFiniteWell, [
  F(r`Finite symmetric well ($|x|\lt a$, depth $V_0$)`, r`$z_0=\dfrac{a}{\hbar}\sqrt{2mV_0},\quad z=ka,\ \kappa a=\sqrt{z_0^2-z^2}$<br>$\text{even: }z\tan z=\sqrt{z_0^2-z^2}\quad \text{odd: }-z\cot z=\sqrt{z_0^2-z^2}$`, r`number of bound states $N=\lfloor 2z_0/\pi\rfloor+1$ (at least 1)`),
  F('Rectangular barrier (width $L$)', r`$E\lt V_0:\ T^{-1}=1+\dfrac{V_0^2\sinh^2(\kappa L)}{4E(V_0-E)}$<br>$E>V_0:\ T^{-1}=1+\dfrac{V_0^2\sin^2(k'L)}{4E(E-V_0)}$`, r`thick barrier ($\kappa L\gg 1$): $T\approx 16\frac{E}{V_0}(1-\frac{E}{V_0})e^{-2\kappa L}$<br>Ramsauer-Townsend resonance $T=1$ at $k'L=n\pi$`),
  F('Half-well & periodic potential (Bloch)', r`Half-well ($x>0$, rigid wall at $0$): keep only <b>odd</b> states ($z_0>\frac{\pi}{2}$ for bound state!)<br>Periodic $V(x+a)=V(x)$: $\psi_k(x)=e^{ikx}u_k(x)$, $u_k(x+a)=u_k(x)$`, r`Kronig-Penney $\delta$-comb ($P=\frac{m\alpha a}{\hbar^2}$): $P\frac{\sin ka}{ka}+\cos ka=\cos qa$`)].join(''), 80)}
${FIGROW(figTunnel, figDoubleDelta)}
${grid(2,
  F('Single delta $V(x)=-\\alpha\\delta(x)$ ($\\alpha>0$)', r`$E_0=-\dfrac{m\alpha^2}{2\hbar^2},\quad \psi_0(x)=\sqrt{\kappa}\,e^{-\kappa|x|}$ ($\kappa=\frac{m\alpha}{\hbar^2}$)<br>Scattering ($E>0$): $T(E)=\dfrac{1}{1+\frac{m\alpha^2}{2\hbar^2 E}}$`, r`exactly 1 bound state; $T(E)$ same for $\pm\alpha\delta(x)$`),
  F('Double delta $-\\alpha[\\delta(x-a)+\\delta(x+a)]$', r`Let $\lambda=\dfrac{m\alpha}{\hbar^2}$, $\kappa=\dfrac{\sqrt{-2mE}}{\hbar}$:<br>even: $e^{-2\kappa a}=\dfrac{\kappa}{\lambda}-1$ · odd: $e^{-2\kappa a}=1-\dfrac{\kappa}{\lambda}$`, r`even always bound ($\lambda\lt\kappa\lt 2\lambda$); odd bound iff $2\lambda a>1$`))}
${grid(2,
  box('trap', 'Trap', r`<p>For a 2D square box $[0,L]^2$, $E\propto n_x^2+n_y^2$: $(1,2)$ and $(2,1)$ have 2-fold symmetry degeneracy, whereas $(1,7),(7,1),(5,5)$ give 3-fold accidental degeneracy ($50$).</p>`),
  QC(r`A 1D particle is in $[-L/2, L/2]$ ground state. If walls suddenly double to $[-L, L]$, probability in new ground state?`, r`$\left|\int_{-L/2}^{L/2}\frac{1}{\sqrt{L}}\cos\frac{\pi x}{L}\frac{1}{\sqrt{2L}}\cos\frac{\pi x}{2L}\,dx\right|^2=\left(\frac{8}{3\pi\sqrt{2}}\right)^2=\frac{32}{9\pi^2}\approx 0.36$.`))}`

// ---------------------------------------------------------------- 5. Harmonic oscillator, coherent states & Landau levels
const s5 = r`${h3(5, 'Harmonic oscillator, coherent states & Landau levels')}
${C(r`<p>The 1D harmonic oscillator $H=\frac{\hat{p}^2}{2m}+\frac{1}{2}m\omega^2\hat{x}^2$ is solved algebraically via non-Hermitian ladder operators $\hat{a},\hat{a}^\dagger$. Raising and lowering matrix elements only couple states differing by $\Delta n=\pm 1$ for $\hat{x},\hat{p}$ and $\Delta n=0,\pm 2$ for $\hat{x}^2,\hat{p}^2$. This immediately gives perturbation shifts and dipole selection rules without integrating Hermite polynomials.</p>`)}
${SPLIT(figSho, [
  F('Ladder operators & spectrum', r`$\hat{a}=\sqrt{\dfrac{m\omega}{2\hbar}}\!\left(\hat{x}+\dfrac{i\hat{p}}{m\omega}\right),\quad [\hat{a},\hat{a}^\dagger]=1$<br>$\hat{H}=\hbar\omega(\hat{a}^\dagger\hat{a}+\tfrac{1}{2}),\quad E_n=(n+\tfrac{1}{2})\hbar\omega$<br>$\hat{a}|n\rangle=\sqrt{n}|n-1\rangle,\ \ \hat{a}^\dagger|n\rangle=\sqrt{n+1}|n+1\rangle$`, r`ground state defined by $\hat{a}|0\rangle=0$`),
  F('Position, momentum & Hermite states', r`$\hat{x}=\sqrt{\dfrac{\hbar}{2m\omega}}(\hat{a}+\hat{a}^\dagger),\ \ \hat{p}=i\sqrt{\dfrac{m\hbar\omega}{2}}(\hat{a}^\dagger-\hat{a})$<br>$\psi_n(x)=\left(\dfrac{m\omega}{\pi\hbar}\right)^{1/4}\dfrac{1}{\sqrt{2^n n!}}H_n(\xi)e^{-\xi^2/2}$`, r`$\xi=\sqrt{\frac{m\omega}{\hbar}}x$; $H_0=1,\ H_1=2\xi,\ H_2=4\xi^2-2,\ H_3=8\xi^3-12\xi$`)].join(''), 80)}
${grid(3,
  F('SHO expectation values', r`$\langle n|\hat{x}^2|n\rangle=\dfrac{\hbar}{m\omega}(n+\tfrac{1}{2})$<br>$\langle n|\hat{p}^2|n\rangle=m\hbar\omega(n+\tfrac{1}{2})$<br>$\Delta x\,\Delta p=(n+\tfrac{1}{2})\hbar$`, r`virial: $\langle T\rangle=\langle V\rangle=\frac{1}{2}E_n$`),
  F('Half-SHO, 2D & 3D isotropic SHO', r`Half-SHO ($x>0$): $E_k=(2k+\tfrac{3}{2})\hbar\omega$ (odd $n$)<br>2D: $E_N=(N+1)\hbar\omega$, deg $=N+1$<br>3D: $E_N=(N+\tfrac{3}{2})\hbar\omega$, deg $=\dfrac{(N+1)(N+2)}{2}$`, r`3D allowed $l=N,N-2,\dots,1\text{ or }0$; parity $(-1)^N$`),
  F('Coherent states & Landau levels', r`$\hat{a}|\alpha\rangle=\alpha|\alpha\rangle=e^{-|\alpha|^2/2}\sum_{n=0}^\infty\dfrac{\alpha^n}{\sqrt{n!}}|n\rangle$<br>Landau ($B\hat{z}$): $E_n=(n+\tfrac{1}{2})\hbar\omega_c+\dfrac{p_z^2}{2m}$`, r`$\langle N\rangle=|\alpha|^2,\ \Delta x\Delta p=\frac{\hbar}{2}$; $\omega_c=\frac{|q|B}{m}$, deg/area $=\frac{|q|B}{2\pi\hbar}$`))}
${grid(2,
  MEM(r`<p>Selection rules for $\hat{x}^k$ between SHO states: $\langle m|\hat{x}|n\rangle$ is non-zero only for $m=n\pm 1$; $\langle m|\hat{x}^2|n\rangle$ for $m=n,n\pm 2$. Hence $\langle n|\hat{x}^3|n\rangle=0$ by parity (first-order perturbation from $\lambda x^3$ vanishes!).</p>`),
  box('trap', 'Trap', r`<p>In 3D isotropic SHO ($E=(N+\frac{3}{2})\hbar\omega$), states in a degenerate shell have the <b>same</b> parity $(-1)^N$, unlike Hydrogen where $2s$ and $2p$ have opposite parity.</p>`))}`

// ---------------------------------------------------------------- 6. Angular momentum, spin & addition
const s6 = r`${h3(6, 'Angular momentum, spin & addition of angular momenta')}
${C(r`<p>Angular momentum $\mathbf{J}$ generates rotations, obeying $[J_i,J_j]=i\hbar\epsilon_{ijk}J_k$. Simultaneous eigenstates $|j,m\rangle$ of $J^2$ and $J_z$ satisfy $m\in\{-j,-j+1,\dots,j\}$. Half-integer $j$ occurs for intrinsic spin; orbital $l$ is always a non-negative integer with spatial wavefunctions $Y_l^m(\theta,\phi)$ of parity $(-1)^l$.</p>`)}
${SPLIT(figAngCone, [
  F('General angular momentum algebra', r`$[J_i,J_j]=i\hbar\epsilon_{ijk}J_k,\quad [J^2,J_i]=0,\quad J_\pm=J_x\pm iJ_y$<br>$J^2|j,m\rangle=\hbar^2 j(j+1)|j,m\rangle,\ \ J_z|j,m\rangle=\hbar m|j,m\rangle$<br>$J_\pm|j,m\rangle=\hbar\sqrt{j(j+1)-m(m\pm 1)}\,|j,m\pm 1\rangle$`, r`also $J_x^2+J_y^2=J^2-J_z^2$, $\langle J_x\rangle=\langle J_y\rangle=0$ in $|j,m\rangle$`),
  F('Orbital spherical harmonics $Y_l^m$', r`$Y_0^0=\dfrac{1}{\sqrt{4\pi}},\quad Y_1^0=\sqrt{\dfrac{3}{4\pi}}\cos\theta,\quad Y_1^{\pm 1}=\mp\sqrt{\dfrac{3}{8\pi}}\sin\theta\,e^{\pm i\phi}$<br>$Y_2^0=\sqrt{\dfrac{5}{16\pi}}(3\cos^2\theta-1),\quad P\,Y_l^m=(-1)^l Y_l^m$`, r`$L_z=-i\hbar\partial_\phi$; $L^2Y_l^m=\hbar^2l(l+1)Y_l^m$`)].join(''), 78)}
${grid(3,
  F('Pauli matrices & spin-$1/2$ identities', r`$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\ \sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\ \sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$<br>$\sigma_i\sigma_j=\delta_{ij}I+i\epsilon_{ijk}\sigma_k$<br>$(\mathbf{a}\cdot\boldsymbol{\sigma})(\mathbf{b}\cdot\boldsymbol{\sigma})=(\mathbf{a}\cdot\mathbf{b})I+i(\mathbf{a}\times\mathbf{b})\cdot\boldsymbol{\sigma}$`, r`$\mathbf{S}=\frac{\hbar}{2}\boldsymbol{\sigma}$; $\{\sigma_i,\sigma_j\}=2\delta_{ij}I$; $\det\sigma_i=-1$, $\mathrm{Tr}\,\sigma_i=0$`),
  F('Spin rotations & Stern-Gerlach', r`$e^{-i\frac{\theta}{2}(\hat{n}\cdot\boldsymbol{\sigma})}=I\cos\tfrac{\theta}{2}-i(\hat{n}\cdot\boldsymbol{\sigma})\sin\tfrac{\theta}{2}$<br>$|\hat{n},+\rangle=\cos\tfrac{\theta}{2}|\!\uparrow\rangle+e^{i\phi}\sin\tfrac{\theta}{2}|\!\downarrow\rangle$<br>$P(+\text{ along }\hat{n}'\mid +\text{ along }\hat{n})=\cos^2\!\left(\dfrac{\alpha}{2}\right)$`, r`$2\pi$ rotation picks up $-1$ phase on spinor; $\alpha$ is angle between $\hat{n},\hat{n}'$`),
  F('Spin-$1$ matrices ($j=1$)', r`$S_z=\hbar\begin{pmatrix}1&0&0\\0&0&0\\0&0&-1\end{pmatrix},\ S_x=\dfrac{\hbar}{\sqrt{2}}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$<br>$S_y=\dfrac{\hbar}{\sqrt{2}i}\begin{pmatrix}0&1&0\\-1&0&1\\0&-1&0\end{pmatrix}$`, r`note $S_z^3=\hbar^2 S_z$ and $e^{-i\theta S_z/\hbar}$ takes $I, S_z, S_z^2$`))}
${grid(2,
  F('Addition of $\\mathbf{J}=\\mathbf{J}_1+\\mathbf{J}_2$ & Clebsch-Gordan', r`$j\in\{|j_1-j_2|,|j_1-j_2|+1,\dots,j_1+j_2\},\ \ m=m_1+m_2$<br>$\mathbf{J}_1\cdot\mathbf{J}_2=\dfrac{1}{2}(J^2-J_1^2-J_2^2)=\dfrac{\hbar^2}{2}[j(j+1)-j_1(j_1+1)-j_2(j_2+1)]$<br>Two $s=\frac{1}{2}$: $|1,0\rangle=\frac{|\uparrow\downarrow\rangle+|\downarrow\uparrow\rangle}{\sqrt{2}},\ |0,0\rangle=\frac{|\uparrow\downarrow\rangle-|\downarrow\uparrow\rangle}{\sqrt{2}}$`, r`total dimension $\sum (2j+1)=(2j_1+1)(2j_2+1)$; for $1\otimes\frac{1}{2}$: $\frac{3}{2}\oplus\frac{1}{2}$`),
  F('Wigner-Eckart & projection theorem', r`$\langle \alpha' j' m'|T_q^{(k)}|\alpha j m\rangle=\langle j m;k q|j' m'\rangle\langle\alpha' j'\|T^{(k)}\|\alpha j\rangle$<br>Selection: $m'=m+q,\ \ |j-k|\le j'\le j+k$<br>$\langle j m'|\mathbf{V}|j m\rangle=\dfrac{\langle j m|\mathbf{J}\cdot\mathbf{V}|j m\rangle}{\hbar^2 j(j+1)}\langle j m'|\mathbf{J}|j m\rangle$`, r`scalar $k=0$ preserves $j,m$; vector $k=1$ (dipole) gives $\Delta j=0,\pm 1$ ($0\not\to 0$)`))}
${grid(2,
  box('key', 'Method', r`<p>To expand a product state in coupled $|j,m\rangle$: check $m=m_1+m_2$ first, start from the stretched top state $|j_1+j_2, j_1+j_2\rangle=|j_1,j_1\rangle|j_2,j_2\rangle$, and apply $J_-=J_{1-}+J_{2-}$; lower-$j$ states follow by orthogonality.</p>`),
  box('trap', 'Trap', r`<p>In $1\otimes \frac{1}{2}$ with $m=+\frac{1}{2}$: $|3/2,+1/2\rangle=\sqrt{1/3}|1,1\rangle|\downarrow\rangle+\sqrt{2/3}|1,0\rangle|\uparrow\rangle$ and $|1/2,+1/2\rangle=\sqrt{2/3}|1,1\rangle|\downarrow\rangle-\sqrt{1/3}|1,0\rangle|\uparrow\rangle$ (Watch the signs and weights!).</p>`))}`

// ---------------------------------------------------------------- 7. Central potentials & hydrogen atom
const s7 = r`${h3(7, 'Central potentials & the hydrogen atom')}
${C(r`<p>For a spherically symmetric potential $V(r)$, separation $\psi_{nlm}(r,\theta,\phi)=R_{nl}(r)Y_l^m(\theta,\phi)$ reduces the 3D Schrödinger equation to a 1D radial problem for $u_{nl}(r)=rR_{nl}(r)$ with boundary condition $u(0)=0$ and an effective centrifugal barrier.</p>`)}
${SPLIT(figHydrogenRadial, [
  F('Radial equation & H-like energy levels', r`$-\dfrac{\hbar^2}{2\mu}u''+\left[V(r)+\dfrac{\hbar^2 l(l+1)}{2\mu r^2}\right]u=Eu,\quad u(0)=0$<br>$E_n=-\dfrac{\mu Z^2 e^4}{2(4\pi\epsilon_0)^2\hbar^2 n^2}=-\dfrac{13.6\,Z^2}{n^2}\left(\dfrac{\mu}{m_e}\right)\text{ eV}$<br>$a_0=\dfrac{4\pi\epsilon_0\hbar^2}{m_e e^2}=0.529\,\text{\AA},\quad \text{deg}=n^2\text{ (or }2n^2\text{ with spin)}$`, r`reduced mass $\mu=\frac{m_e M}{m_e+M}$; positronium $\mu=m_e/2$ halves $|E_n|$`),
  F('Hydrogen radial functions ($a=a_0/Z$)', r`$R_{10}=2a^{-3/2}e^{-r/a},\quad \psi_{100}=\dfrac{1}{\sqrt{\pi a^3}}e^{-r/a}$<br>$R_{20}=\dfrac{1}{\sqrt{2}}a^{-3/2}\!\left(1-\dfrac{r}{2a}\right)e^{-r/2a}$<br>$R_{21}=\dfrac{1}{2\sqrt{6}}a^{-3/2}\!\left(\dfrac{r}{a}\right)e^{-r/2a}$`, r`radial nodes $=n-l-1$, angular $=l$, total $=n-1$; near $r\to 0$, $R_{nl}\propto r^l$`)].join(''), 80)}
${T('Exact hydrogen expectation values (Kramers / Hellmann-Feynman, $a=a_0/Z$)', ['Quantity', 'Formula', 'Ground state ($1s$: $n=1,l=0$)', 'Note / trick'], [
  [r`$\langle r\rangle$`, r`$\frac{a}{2}[3n^2-l(l+1)]$`, r`$\frac{3}{2}a$`, r`circular ($l=n-1$): $n(n+\frac{1}{2})a$`],
  [r`$\langle r^2\rangle$`, r`$\frac{a^2 n^2}{2}[5n^2+1-3l(l+1)]$`, r`$3a^2$`, r`gives diamagnetic susceptibility`],
  [r`$\langle r^{-1}\rangle$`, r`$\frac{1}{n^2 a}$`, r`$\frac{1}{a}$`, r`from Hellmann-Feynman on $e^2$; independent of $l$!`],
  [r`$\langle r^{-2}\rangle$`, r`$\frac{1}{n^3(l+\frac{1}{2})a^2}$`, r`$\frac{2}{a^2}$`, r`from Hellmann-Feynman on $l(l+1)$`],
  [r`$\langle r^{-3}\rangle$`, r`$\frac{1}{n^3 l(l+\frac{1}{2})(l+1)a^3}$`, r`diverges for $l=0$`, r`valid for $l\ge 1$ (used in spin-orbit)`]
])}
${grid(3,
  F('Coulomb + $g/r^2$ potential', r`$V(r)=-\dfrac{Ze^2}{r}+\dfrac{g}{r^2}$:<br>$l_{\text{eff}}(l_{\text{eff}}+1)=l(l+1)+\dfrac{2\mu g}{\hbar^2}$<br>$E_{n_r,l}=-\dfrac{13.6\,Z^2}{\left(n_r+l_{\text{eff}}+1\right)^2}\text{ eV}$`, r`non-integer $l_{\text{eff}}$ lifts accidental $l$-degeneracy`),
  F('Particle on a ring & 3D rotor', r`Ring ($R$): $E_m=\dfrac{\hbar^2 m^2}{2m_0 R^2}$ ($m=0,\pm 1,\dots$)<br>3D Rotor ($I$): $E_l=\dfrac{\hbar^2 l(l+1)}{2I}$ (deg $2l+1$)`, r`ring in axial flux $\Phi$: $m\to m-\Phi/\Phi_0$ ($\Phi_0=h/q$)`),
  F('Hydrogen virial theorem', r`$\langle T\rangle=-E_n=+\dfrac{13.6Z^2}{n^2}\text{ eV}$<br>$\langle V\rangle=2E_n,\quad \dfrac{v}{c}\approx Z\alpha\approx\dfrac{Z}{137}$`, r`holds for any Coulomb bound state`))}
${QC(r`Probability that a $1s$ electron is found at $r\ge a_0$?`, r`$\int_{a_0}^\infty 4(r/a_0)^2 e^{-2r/a_0}\frac{dr}{a_0}=\int_2^\infty u^2 e^{-u}\frac{du}{2}=5e^{-2}\approx 0.677$.`)}`

// ---------------------------------------------------------------- 8. Time-independent perturbation theory
const s8 = r`${h3(8, 'Time-independent perturbation theory')}
${C(r`<p>Write $\hat{H}=\hat{H}_0+\lambda\hat{H}'$ where $\hat{H}_0|n^0\rangle=E_n^0|n^0\rangle$ is exactly solvable. Non-degenerate theory expands energy and state order-by-order; when $E_n^0$ is $g$-fold degenerate, $\hat{H}'$ must first be diagonalized inside the degenerate subspace (or simultaneously with a commuting symmetry operator $[\hat{H}',\hat{A}]=0$).</p>`)}
${grid(2,
  F('Non-degenerate perturbation ($1$st & $2$nd order)', r`$E_n^{(1)}=\langle n^0|\hat{H}'|n^0\rangle,\quad E_n^{(2)}=\sum_{k\neq n}\dfrac{|\langle k^0|\hat{H}'|n^0\rangle|^2}{E_n^0-E_k^0}$<br>$|n^{(1)}\rangle=\sum_{k\neq n}\dfrac{\langle k^0|\hat{H}'|n^0\rangle}{E_n^0-E_k^0}|k^0\rangle$`, r`$E_0^{(2)}\le 0$ always (second-order lowers the ground state!)`),
  F('Degenerate PT & Hellmann-Feynman theorem', r`Diagonalize $W_{ij}=\langle\psi_i^0|\hat{H}'|\psi_j^0\rangle$ ($\det|W-E^{(1)}I|=0$)<br>Hellmann-Feynman: $\dfrac{\partial E_n(\lambda)}{\partial\lambda}=\left\langle n(\lambda)\left|\dfrac{\partial\hat{H}}{\partial\lambda}\right|n(\lambda)\right\rangle$`, r`selection rules kill off-diagonal $W_{ij}$ when $[\hat{H}',\hat{A}]=0$`))}
${T('Standard atomic perturbations (Hydrogen fine structure, Zeeman, Stark & hyperfine)', ['Effect', r`Perturbation $\hat{H}'$`, 'Energy shift / splitting', 'Key rule / regime'], [
  [r`<b>Relativistic ($p^4$)</b>`, r`$-\frac{p^4}{8m^3c^2}$`, r`$-\frac{E_n^2}{2mc^2}\!\left(\frac{4n}{l+1/2}-3\right)$`, r`always negative`],
  [r`<b>Spin-orbit + Darwin</b>`, r`$\frac{1}{2m^2c^2}\frac{1}{r}\frac{dV}{dr}\mathbf{L}\cdot\mathbf{S}+\frac{\hbar^2}{8m^2c^2}\nabla^2V$`, r`Total fine: $E_{nj}\approx E_n\!\left[1+\frac{(Z\alpha)^2}{n^2}\!\left(\frac{n}{j+1/2}-\frac{3}{4}\right)\right]$`, r`depends on $(n,j)$ only! Lamb lifts $2s_{1/2},2p_{1/2}$`],
  [r`<b>Weak $B$ (Anom. Zeeman)</b>`, r`$\frac{\mu_B B}{\hbar}(L_z+2S_z)$`, r`$\Delta E=g_J\mu_B B\,m_J$, $g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}$`, r`$B\ll B_{\text{int}}$; normal Zeeman ($S=0$): $g_J=1$`],
  [r`<b>Strong $B$ (Paschen-Back)</b>`, r`$\mu_B B(m_l+2m_s)+\xi\mathbf{L}\cdot\mathbf{S}$`, r`$\mu_B B(m_l+2m_s)+\xi\hbar^2 m_l m_s$`, r`$B\gg B_{\text{int}}$; $L,S$ decouple`],
  [r`<b>Linear Stark ($n=2$ H)</b>`, r`$e\mathcal{E}z=e\mathcal{E}r\cos\theta$`, r`$E^{(1)}=\pm 3e\mathcal{E}a_0$ ($2s,2p_0$); $0$ ($2p_{\pm 1}$)`, r`$1s$ has $E^{(1)}=0$, $E^{(2)}=-\frac{9}{4}a_0^3\mathcal{E}^2$`],
  [r`<b>Hyperfine ($1s$ H)</b>`, r`$A\,\mathbf{S}_e\cdot\mathbf{S}_p$`, r`$+\frac{1}{4}A\hbar^2$ ($F=1$, deg 3); $-\frac{3}{4}A\hbar^2$ ($F=0$, deg 1)`, r`$\Delta E=A\hbar^2$ (21 cm line); weighted mean $=0$`]
])}
${grid(2,
  box('trap', 'Trap', r`<p>In 2nd-order perturbation $E_n^{(2)}=\sum_{k\neq n}\frac{|H'_{kn}|^2}{E_n^0-E_k^0}$, if $|n^0\rangle$ is in a degenerate subspace, you MUST use the "good" unperturbed basis that already diagonalized $H'$ so no $0/0$ denominator appears.</p>`),
  F('Anharmonic SHO perturbation trick', r`$x|0\rangle=\sqrt{\frac{\hbar}{2m\omega}}|1\rangle,\ \ x^2|0\rangle=\frac{\hbar}{2m\omega}(|0\rangle+\sqrt{2}|2\rangle)$<br>$\langle 0|x^3|0\rangle=0,\ \ \langle 0|x^4|0\rangle=\dfrac{3}{4}\!\left(\dfrac{\hbar}{m\omega}\right)^2$`, r`for $H'=\lambda x^3$: $E_n^{(2)}=-\frac{15\lambda^2\hbar^2}{4m^3\omega^4}(n^2+n+\frac{11}{30})$`))}`

// ---------------------------------------------------------------- 9. Variational method & WKB approximation
const s9 = r`${h3(9, 'Variational principle & WKB approximation')}
${C(r`<p>When perturbations are not small, two complementary non-perturbative tools apply: the <b>variational method</b> bounds the ground state (and orthogonal excited states) from above using a trial wavefunction with free parameters, while <b>WKB</b> gives semiclassical energies and tunnelling rates whenever $V(x)$ varies slowly compared to the local de Broglie wavelength $\lambda(x)=h/p(x)$.</p>`)}
${SPLIT(figWkb, [
  F('Rayleigh-Ritz variational principle', r`$E[\psi]=\dfrac{\langle\psi|\hat{H}|\psi\rangle}{\langle\psi|\psi\rangle}\ge E_0,\quad \dfrac{\partial E(\alpha)}{\partial\alpha}=0$<br>$\langle\psi|\psi_0\rangle=0\implies E[\psi]\ge E_1$<br>Linear trial: $\det|H_{ij}-E S_{ij}|=0$ ($S_{ij}=\langle\phi_i|\phi_j\rangle$)`, r`always an upper bound; $\psi$ must satisfy boundary conditions`),
  F('WKB wavefunctions & validity', r`$\psi_{\text{WKB}}(x)\approx\dfrac{A}{\sqrt{p(x)}}e^{\pm\frac{i}{\hbar}\int p(x)\,dx}$ ($E>V$)<br>$\psi_{\text{WKB}}(x)\approx\dfrac{C}{\sqrt{|p(x)|}}e^{\pm\frac{1}{\hbar}\int |p(x)|\,dx}$ ($E\lt V$)<br>Valid when $\left|\dfrac{d\lambda}{dx}\right|\ll 1\iff \dfrac{m\hbar|V'(x)|}{|p(x)|^3}\ll 1$`, r`breaks down right at turning points $E=V(x)$`)].join(''), 80)}
${grid(3,
  F(r`WKB quantization & Maslov index $\gamma$`, r`$\displaystyle\int_{x_1}^{x_2}\sqrt{2m(E-V(x))}\,dx=\left(n+\gamma\right)\pi\hbar$<br>$n=0,1,2,\dots$`, r`2 smooth turning pts: $\gamma=\frac{1}{2}$ (exact for SHO!)<br>1 wall + 1 smooth pt: $\gamma=\frac{3}{4}$ · 2 walls (box): $\gamma=1$`),
  F('Power-law scaling $V(x)=c|x|^\\nu$', r`$E_n\propto \left(n+\tfrac{1}{2}\right)^{\frac{2\nu}{\nu+2}}$ (large $n$)<br>SHO ($\nu=2$): $E_n\propto n^1$ · Linear ($\nu=1$): $n^{2/3}$<br>Quartic ($\nu=4$): $n^{4/3}$ · Box ($\nu\to\infty$): $n^2$`, r`also $V\propto c^{-1}$ scaling: $E\propto c^{\frac{2}{\nu+2}}m^{-\frac{\nu}{\nu+2}}\hbar^{\frac{2\nu}{\nu+2}}$`),
  F('WKB barrier tunnelling', r`$T\approx e^{-2\gamma},\quad \gamma=\dfrac{1}{\hbar}\displaystyle\int_{x_1}^{x_2}\sqrt{2m(V(x)-E)}\,dx$<br>Alpha decay: $T\approx\exp\!\left(-\dfrac{2\pi Z_1 Z_2 e^2}{4\pi\epsilon_0\hbar v}\right)$`, r`for $\gamma\gg 1$; works for arbitrary smooth barrier shape`))}
${grid(2,
  STEPS('Fast dimensional scaling trick (JEST / CSIR)', [
    r`Given $H=\frac{p^2}{2m}+\lambda |x|^\nu$, rescale $x=\ell u$, $p=\frac{\hbar}{\ell}q$ so kinetic scale $\frac{\hbar^2}{m\ell^2}$ matches potential scale $\lambda\ell^\nu$.`,
    r`Solve for $\ell=(\frac{\hbar^2}{m\lambda})^{\frac{1}{\nu+2}}$, giving $E_0\propto \frac{\hbar^2}{m\ell^2}=\lambda^{\frac{2}{\nu+2}}(\frac{\hbar^2}{m})^{\frac{\nu}{\nu+2}}$ without doing any integral!`]),
  box('trap', 'Trap', r`<p>Do not mix up Maslov $\gamma$: for a half-oscillator or bouncing ball ($V=\infty$ at $x=0$, smooth at $x_2$), $\gamma=\frac{3}{4}$, NOT $\frac{1}{2}$! Check: for half-SHO, $(n+\frac{3}{4})\pi\hbar$ gives $(2n+\frac{3}{2})\hbar\omega$.</p>`))}`

// ---------------------------------------------------------------- 10. Time-dependent PT, sudden & adiabatic
const s10 = r`${h3(10, 'Time-dependent PT, sudden & adiabatic approximations')}
${C(r`<p>When $\hat{H}(t)=\hat{H}_0+\hat{V}(t)$, expand $|\psi(t)\rangle=\sum_n c_n(t)e^{-iE_n t/\hbar}|n\rangle$. Starting in $|i\rangle$, first-order amplitude is $c_f^{(1)}(t)=\frac{1}{i\hbar}\int_{t_0}^t V_{fi}(t')e^{i\omega_{fi}t'}dt'$ ($\omega_{fi}=(E_f-E_i)/\hbar$). Two opposite time-scale limits govern changing Hamiltonians: <b>sudden</b> ($T_{\text{switch}}\ll \hbar/\Delta E$) and <b>adiabatic</b> ($T_{\text{switch}}\gg\hbar/\Delta E$).</p>`)}
${grid(3,
  F(r`Constant perturbation ($t\ge 0$)`, r`$P_{i\to f}(t)=\dfrac{|V_{fi}|^2}{\hbar^2}\dfrac{\sin^2(\omega_{fi}t/2)}{(\omega_{fi}/2)^2}$<br>short $t$ or $\omega_{fi}\to 0$: $P_{i\to f}(t)\approx \dfrac{|V_{fi}|^2}{\hbar^2}t^2$`, r`peaks at $\omega_{fi}=0$ with width $\Delta\omega\sim 2\pi/t$`),
  F('Harmonic $V(t)=V_0\\cos\\omega t$ & Golden Rule', r`$W_{i\to f}=\dfrac{2\pi}{\hbar}|\langle f|F|i\rangle|^2\delta(E_f-E_i\mp\hbar\omega)$<br>for $V_0\cos\omega t=\frac{V_0}{2}(e^{i\omega t}+e^{-i\omega t})$: $|F_{fi}|^2=\dfrac{|V_{0,fi}|^2}{4}$<br>Continuum rate: $W_{i\to f}=\dfrac{2\pi}{\hbar}|F_{fi}|^2\rho(E_f)$`, r`Golden Rule rate is constant in $t$ (linear growth of $P$)`),
  F('Rabi oscillations (exact 2-level)', r`$P_{1\to 2}(t)=\dfrac{\Omega_R^2}{\Omega_R^2+\Delta^2}\sin^2\!\left(\dfrac{\sqrt{\Omega_R^2+\Delta^2}\,t}{2}\right)$<br>On resonance ($\Delta=\omega-\omega_{21}=0$): $P=\sin^2\!\left(\dfrac{\Omega_R t}{2}\right)$`, r`Rabi freq $\Omega_R=|\langle 2|V_0|1\rangle|/\hbar$; $\pi$-pulse flips state`))}
${grid(2,
  VS({
    title: 'Sudden approximation ($T\\ll\\hbar/\\Delta E$)',
    items: [
      r`State has no time to adjust: $|\psi(0^+)\rangle=|\psi(0^-)\rangle$.`,
      r`Transition probability: $P_n=|\langle \phi_n^{\text{new}}|\psi_{\text{old}}\rangle|^2$.`,
      r`New mean energy: $\langle E_{\text{new}}\rangle=\langle\psi_{\text{old}}|\hat{H}_{\text{new}}|\psi_{\text{old}}\rangle$.`,
      r`Example: $\beta$-decay of $^3\text{H}\to{}^3\text{He}^+$ changes $Z:1\to 2$ instantaneously.`]
  }, {
    title: 'Adiabatic approximation ($T\\gg\\hbar/\\Delta E$)',
    items: [
      r`Condition: $|\langle m|\dot{H}|n\rangle|\ll (E_m-E_n)^2/\hbar$.`,
      r`System remains in instantaneous eigenstate $|n(t)\rangle$ (no level jump).`,
      r`Total phase = dynamical ($-\frac{1}{\hbar}\int E_n dt$) + geometric <b>Berry phase</b>:`,
      r`$\gamma_n(C)=i\oint_C\langle n(\mathbf{R})|\nabla_{\mathbf{R}}n(\mathbf{R})\rangle\cdot d\mathbf{R}$ (spin-$\frac{1}{2}$ in $B$: $\mp\frac{1}{2}\Omega_{\text{solid}}$).`]
  }),
  T('Electric dipole (E1) selection rules', ['Quantity', 'Selection rule', 'Reason'], [
    ['Parity', r`must flip ($-\leftrightarrow +$)`, r`$\mathbf{r}$ is odd under $\mathbf{r}\to -\mathbf{r}$`],
    ['$l$ (1-electron)', r`$\Delta l=\pm 1$`, r`$Y_1^q$ triangle + parity forbids $\Delta l=0$`],
    ['$m_l$', r`$\Delta m_l=0$ ($z$), $\pm 1$ ($x,y$)`, r`spherical tensor $T_q^{(1)}$`],
    ['Spin $s$', r`$\Delta s=0,\ \Delta m_s=0$`, r`$\mathbf{r}$ does not act on spin`],
    ['Total $J$', r`$\Delta J=0,\pm 1$ ($0\not\to 0$)`, r`Wigner-Eckart rank $k=1$`]
  ]))}`

// ---------------------------------------------------------------- 11. Scattering theory
const s11 = r`${h3(11, 'Scattering theory (Born & partial waves)')}
${C(r`<p>An incident plane wave $e^{ikz}$ scatters off a localized potential $V(\mathbf{r})$ into an outgoing spherical wave $\psi(\mathbf{r})\sim e^{ikz}+f(\theta,\phi)\frac{e^{ikr}}{r}$ ($r\to\infty$). The differential cross-section is $\frac{d\sigma}{d\Omega}=|f(\theta,\phi)|^2$ (units of area). Work in the CM frame with reduced mass $\mu$ and wavevector $k=\sqrt{2\mu E_{\text{CM}}}/\hbar$.</p>`)}
${SPLIT(figScatter, [
  F('First Born approximation', r`$f_B(\mathbf{q})=-\dfrac{\mu}{2\pi\hbar^2}\!\int V(\mathbf{r}')e^{-i\mathbf{q}\cdot\mathbf{r}'}d^3r',\quad \mathbf{q}=\mathbf{k}_f-\mathbf{k}_i$<br>Central $V(r)$: $f_B(q)=-\dfrac{2\mu}{\hbar^2 q}\!\int_0^\infty rV(r)\sin(qr)\,dr$<br>$q=2k\sin(\theta/2)$`, r`valid at high $E$ ($|V|a\ll\hbar v$) or weak $V$ ($|V|a^2\ll \frac{\hbar^2}{2\mu}$); always isotropic at $k\to 0$`),
  F('Key Born cross-sections', r`Yukawa $\dfrac{\beta e^{-\mu_0 r}}{r}$: $\dfrac{d\sigma}{d\Omega}=\dfrac{4\mu^2\beta^2}{\hbar^4(q^2+\mu_0^2)^2}$<br>Rutherford ($\mu_0\to 0$): $\dfrac{d\sigma}{d\Omega}=\left(\dfrac{Z_1 Z_2 e^2}{16\pi\epsilon_0 E_{\text{CM}}\sin^2(\theta/2)}\right)^2$`, r`Gaussian $V_0e^{-r^2/a^2}$: $f_B\propto e^{-q^2a^2/4}$; 3D delta $g\delta^3(\mathbf{r})$: isotropic`)].join(''), 80)}
${grid(3,
  F('Partial wave expansion & optical theorem', r`$f(\theta)=\dfrac{1}{k}\sum_{l=0}^\infty (2l+1)e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta)$<br>$\sigma_{\text{tot}}=\dfrac{4\pi}{k^2}\sum_{l=0}^\infty (2l+1)\sin^2\delta_l$<br>Optical theorem: $\sigma_{\text{tot}}=\dfrac{4\pi}{k}\,\mathrm{Im}\,f(0)$`, r`partial-wave unitarity bound: $\sigma_l\le\frac{4\pi(2l+1)}{k^2}$`),
  F('Low-energy $s$-wave & hard sphere', r`$k\to 0$ ($ka\ll 1$): $l=0$ dominates; $\tan\delta_0\approx -ka_s$<br>$\sigma_{\text{tot}}\approx 4\pi a_s^2$ (isotropic)<br>Hard sphere ($R$): $\delta_0=-kR\implies \sigma_{\text{low}}=4\pi R^2$`, r`high-$E$ hard sphere: $\sigma_{\text{high}}\to 2\pi R^2$ (reflection + diffraction)`),
  F('Lab $\\leftrightarrow$ CM conversion', r`$\tan\theta_L=\dfrac{\sin\theta_{\text{CM}}}{\cos\theta_{\text{CM}}+m_1/m_2}$<br>$\left(\dfrac{d\sigma}{d\Omega}\right)_L=\dfrac{(1+\gamma^2+2\gamma\cos\theta_{\text{CM}})^{3/2}}{|1+\gamma\cos\theta_{\text{CM}}|}\left(\dfrac{d\sigma}{d\Omega}\right)_{\text{CM}}$`, r`$\gamma=m_1/m_2$; for $m_1=m_2$: $\theta_L=\frac{\theta_{\text{CM}}}{2}\le 90^\circ$ ($4\cos\theta_L\sigma_{\text{CM}}$)`))}
${grid(2,
  WHY(r`<p>The optical theorem $\sigma_{\text{tot}}=\frac{4\pi}{k}\mathrm{Im}\,f(0)$ expresses unitarity: scattered flux is removed from the forward beam by destructive interference at $\theta=0$. Thus real First Born $f_B$ violates it!</p>`),
  box('trap', 'Trap', r`<p>In Born approximation, $d\sigma/d\Omega$ does NOT depend on the sign of $V(r)$ ($|f_B|^2\propto V^2$), and central potentials depend on $E,\theta$ only via $q=2k\sin(\theta/2)$.</p>`))}`

// ---------------------------------------------------------------- 12. Identical particles & relativistic QM
const s12 = r`${h3(12, 'Identical particles & relativistic quantum mechanics')}
${C(r`<p>For identical particles, the permutation operator $\hat{P}_{12}$ commutes with $\hat{H}$, forcing total wavefunctions to be strictly <b>symmetric</b> ($\Psi_S$, integer spin bosons) or <b>antisymmetric</b> ($\Psi_A$, half-integer spin fermions: Slater determinant). For CSIR NET Part C, relativistic spin-0 and spin-1/2 particles obey the Klein-Gordon and Dirac equations.</p>`)}
${grid(3,
  F('Two-particle exchange & filling', r`$\Psi_{S/A}=\dfrac{1}{\sqrt{2}}[\psi_a(1)\psi_b(2)\pm\psi_b(1)\psi_a(2)]$<br>Spin-$\frac{1}{2}$ fermions: $\Psi_{\text{space}}^{\text{sym}}\leftrightarrow\chi_{\text{singlet}}$ ($S=0$)<br>$\Psi_{\text{space}}^{\text{anti}}\leftrightarrow\chi_{\text{triplet}}$ ($S=1$)<br>Spin-$1$: $S=0,2$ sym · $S=1$ antisym`, r`each spatial level holds $(2s+1)$ identical fermions`),
  F('Exchange scattering of identical particles', r`$\dfrac{d\sigma}{d\Omega}=|f(\theta)\pm f(\pi-\theta)|^2$ ($+$ boson, $-$ fermion)<br>Unpolarized spin-$\frac{1}{2}$:<br>$\dfrac{d\sigma}{d\Omega}=\dfrac{1}{4}\sigma_S+\dfrac{3}{4}\sigma_A=|f(\theta)|^2+|f(\pi-\theta)|^2-\mathrm{Re}[f^*(\theta)f(\pi-\theta)]$`, r`spin-0 bosons at $\theta=90^\circ$: $4|f(90^\circ)|^2$ (2$\times$ classical)`),
  F(r`Klein-Gordon (spin-$0$)`, r`$\left(\Box+\dfrac{m^2c^2}{\hbar^2}\right)\phi=0,\quad E=\pm\sqrt{p^2c^2+m^2c^4}$<br>$\rho=\dfrac{i\hbar}{2mc^2}\!\left(\phi^*\partial_t\phi-\phi\partial_t\phi^*\right)$`, r`$\rho$ can be negative (charge density, not probability)`))}
${grid(3,
  F(r`Dirac equation (spin-$1/2$)`, r`$\hat{H}_D=c\,\boldsymbol{\alpha}\cdot\hat{\mathbf{p}}+\beta mc^2$<br>$\{\alpha_i,\alpha_j\}=2\delta_{ij}I,\ \ \{\alpha_i,\beta\}=0,\ \ \alpha_i^2=\beta^2=I$<br>$\rho=\psi^\dagger\psi\ge 0,\ \mathbf{J}=c\psi^\dagger\boldsymbol{\alpha}\psi,\ [\hat{H}_D,\hat{\mathbf{J}}]=0$`, r`$4\times 4$ traceless Hermitian; $\mathbf{L}$ alone NOT conserved`),
  F('Dirac matrices & Klein paradox', r`$\beta=\mathrm{diag}(I_2,-I_2),\ \ \alpha_i=\begin{pmatrix}0&\sigma_i\\\sigma_i&0\end{pmatrix}$<br>$\gamma^0=\beta,\ \ \gamma^i=\beta\alpha_i,\ \ \{\gamma^\mu,\gamma^\nu\}=2g^{\mu\nu}$`, r`step $V_0>E+mc^2$: oscillatory transmission & Zitterbewegung`),
  F('Fermi energy ($N$ identical fermions)', r`1D: $\frac{\hbar^2}{2m}\!\left(\frac{\pi N}{g_s L}\right)^2$ · 2D: $\frac{2\pi\hbar^2 N}{g_s m A}$ · 3D: $\frac{\hbar^2}{2m}\!\left(\frac{6\pi^2 N}{g_s V}\right)^{2/3}$`, r`$g_s=2s+1$; $U_0=\frac{1}{3},\frac{1}{2},\frac{3}{5}NE_F$ (1D/2D/3D)`))}
${grid(2,
  box('key', 'Bosons vs Fermions in traps', r`<p>To find the ground-state energy of $N$ non-interacting identical particles in a box or SHO: bosons pile all $N$ into $E_0$; spin-$s$ fermions put at most $(2s+1)$ in each spatial orbital (spin-$1/2$: $2$ per orbital).</p>`),
  box('trap', 'Trap', r`<p>In Dirac theory, $[\hat{H}_D,\hat{\mathbf{L}}]\neq 0$ and $[\hat{H}_D,\hat{\mathbf{S}}]\neq 0$ separately, so orbital angular momentum alone is NOT conserved—only total $\hat{\mathbf{J}}=\hat{\mathbf{L}}+\frac{\hbar}{2}\hat{\boldsymbol{\Sigma}}$ commutes with $\hat{H}_D$.</p>`))}`

// ---------------------------------------------------------------- 13. Worked examples
const s13 = r`${h3(13, 'Worked examples (JEST · CSIR NET · GATE · TIFR style)')}
${PTS('Quick attack order on exam problems', [
  r`<b>1. Check symmetry & parity first:</b> Even/odd integrands kill half the perturbation and dipole matrix elements on sight.`,
  r`<b>2. Use operator algebra before integrals:</b> Ladder operators ($a,a^\dagger$ and $J_\pm$), $\mathbf{J}_1\cdot\mathbf{J}_2$, and Hellmann-Feynman save minutes.`])}
${grid(2,
  ex('1. Commutator & unitary shift', r`<p>Evaluate $\hat{U}^\dagger\hat{p}\hat{U}$ for $\hat{U}=e^{-i\alpha\hat{x}/\hbar}$ ($\alpha\in\mathbb{R}$).</p>`, r`By BCH with $A=\frac{i\alpha}{\hbar}\hat{x}$: $[A,\hat{p}]=\frac{i\alpha}{\hbar}(i\hbar)=-\alpha$, higher terms vanish. Thus $\hat{U}^\dagger\hat{p}\hat{U}=\hat{p}-\alpha$.`),
  ex('2. Density matrix & purity', r`<p>A qubit has $\hat{\rho}=\frac{2}{3}|0\rangle\langle 0|+\frac{1}{3}|+\rangle\langle +|$, $|+\rangle=\frac{|0\rangle+|1\rangle}{\sqrt{2}}$. Find $\mathrm{Tr}(\hat{\rho}^2)$ and $\langle\sigma_z\rangle$.</p>`, r`$\rho=\begin{pmatrix}5/6&1/6\\1/6&1/6\end{pmatrix}$. $\mathrm{Tr}(\rho^2)=\frac{25+1+1+1}{36}=\frac{7}{9}\lt 1$ (mixed); $\langle\sigma_z\rangle=\frac{5}{6}-\frac{1}{6}=\frac{2}{3}$.`))}
${grid(2,
  ex('3. Perturbed 1D infinite well', r`<p>Box $[0,a]$ gets $H'=V_0\delta(x-a/2)$. Find $E_1^{(1)}$ and $E_2^{(1)}$.</p>`, r`$E_1^{(1)}=V_0|\psi_1(a/2)|^2=\frac{2V_0}{a}\sin^2\frac{\pi}{2}=\frac{2V_0}{a}$. For $n=2$, node at $a/2\implies E_2^{(1)}=0$.`),
  ex('4. SHO time evolution', r`<p>$|\psi(0)\rangle=\frac{1}{\sqrt{5}}|0\rangle+\frac{2}{\sqrt{5}}|1\rangle$. Find $\langle E\rangle$ and $\langle x(t)\rangle$.</p>`, r`$\langle E\rangle=\frac{1}{5}(\frac{1}{2})+\frac{4}{5}(\frac{3}{2})=\frac{13}{10}\hbar\omega$. $\langle x(t)\rangle=\frac{4}{5}\sqrt{\frac{\hbar}{2m\omega}}\cos(\omega t)$.`))}
${grid(2,
  ex('5. Spin coupling $s_1=1, s_2=\\frac{1}{2}$', r`<p>Find the eigenvalues and splitting of $H=A\,\mathbf{S}_1\cdot\mathbf{S}_2$.</p>`, r`$j=\frac{3}{2},\frac{1}{2}$. Using $\frac{1}{2}[j(j+1)-2-\frac{3}{4}]$: $E_{3/2}=+\frac{1}{2}A\hbar^2$ (4-fold), $E_{1/2}=-A\hbar^2$ (2-fold); $\Delta E=\frac{3}{2}A\hbar^2$.`),
  ex('6. Hydrogen superposition', r`<p>$\psi=\frac{1}{\sqrt{6}}\psi_{200}+\sqrt{\frac{2}{3}}\psi_{21,-1}-\frac{1}{\sqrt{6}}\psi_{100}$. Find $\langle E\rangle$ and $\langle L_z\rangle$.</p>`, r`$\langle E\rangle=-13.6(\frac{1/6+2/3}{4}+\frac{1}{6})=-13.6\times\frac{3}{8}=-5.1\text{ eV}$; $\langle L_z\rangle=\frac{2}{3}(-\hbar)=-\frac{2}{3}\hbar$.`))}
${grid(2,
  ex('7. Degenerate perturbation matrix', r`<p>$H_0=\mathrm{diag}(E_0,2E_0,2E_0)$ and $H'=\epsilon\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$. Shifts of $2E_0$ to $O(\epsilon)$ and $E_0$ to $O(\epsilon^2)$?</p>`, r`Degenerate $2\times 2$ block $\epsilon\begin{pmatrix}0&1\\1&0\end{pmatrix}$ gives $E^{(1)}=\pm\epsilon$. Ground state: $E_1^{(2)}=\frac{\epsilon^2}{E_0-2E_0}=-\frac{\epsilon^2}{E_0}$.`),
  ex('8. WKB energy levels for $V=\\alpha|x|$', r`<p>Find WKB $E_n$ ($n=0,1,2,\dots$) in $V(x)=\alpha|x|$ ($\alpha>0$).</p>`, r`$2\int_0^{E/\alpha}\sqrt{2m(E-\alpha x)}\,dx=\frac{4\sqrt{2m}}{3\alpha}E^{3/2}=(n+\frac{1}{2})\pi\hbar\implies E_n=\left[\frac{3\pi\alpha\hbar(n+1/2)}{4\sqrt{2m}}\right]^{2/3}$.`))}
${grid(2,
  ex('9. Fermions in 1D box', r`<p>Ground-state energy of 5 identical spin-$\frac{1}{2}$ fermions in a 1D box $[0,L]$ ($E_1=\frac{\pi^2\hbar^2}{2mL^2}$)?</p>`, r`Each level holds 2 spins: $n=1$ (2), $n=2$ (2), $n=3$ (1). $E_{\text{tot}}=(2\cdot 1^2+2\cdot 2^2+1\cdot 3^2)E_1=19E_1$.`),
  ex('10. Yukawa Born scattering', r`<p>Compute $\frac{d\sigma}{d\Omega}$ in First Born approximation for $V(r)=\frac{\beta e^{-\mu_0 r}}{r}$.</p>`, r`$\int_0^\infty e^{-\mu_0 r}\sin(qr)\,dr=\frac{q}{q^2+\mu_0^2}\implies f_B=-\frac{2\mu\beta}{\hbar^2(q^2+\mu_0^2)}$, so $\frac{d\sigma}{d\Omega}=\frac{4\mu^2\beta^2}{\hbar^4[4k^2\sin^2(\theta/2)+\mu_0^2]^2}$.`))}
${grid(2,
  ex('11. Harmonic TD perturbation', r`<p>1D SHO in $|0\rangle$ gets $V(t)=\alpha x\cos(\omega_0 t)$. Short-time transition probability $P_{0\to 1}(t)$?</p>`, r`With $F=\frac{\alpha}{2}x$, $\langle 1|F|0\rangle=\frac{\alpha}{2}\sqrt{\frac{\hbar}{2m\omega_0}}$. On resonance $\omega=\omega_0$, $P_{0\to 1}(t)\approx \frac{|\langle 1|F|0\rangle|^2 t^2}{\hbar^2}=\frac{\alpha^2 t^2}{8m\hbar\omega_0}$.`),
  ex('12. Sudden vs adiabatic box', r`<p>Ground state of 1D box $[0,a]$: wall moves from $a$ to $2a$ suddenly vs adiabatically. Ratio $\langle E_{\text{sudden}}\rangle/E_{\text{adiabatic}}$?</p>`, r`Sudden freezes $\psi_1(x)$ on $[0,a]$, so $\langle E_{\text{sudden}}\rangle=E_1(a)$. Adiabatic stays in $n=1$ of $[0,2a]$, so $E_{\text{ad}}=\frac{1}{4}E_1(a)$. Ratio $=4$.`))}
${grid(2,
  ex('13. Partial-wave optical theorem', r`<p>At low energy, only $s$-wave scatters with $\delta_0=30^\circ$ at $E=0.1$ MeV. If $\sigma_0(E)=4\pi\sin^2\delta_0/k^2$, ratio $\sigma_0(E_2)/\sigma_0(E_1)$ when $\delta_0=60^\circ$ at $E_2$?</p>`, r`Low-E $s$-wave: $\tan\delta_0=-ka_s\propto\sqrt{E}$, so $E_2/E_1=(\tan 60^\circ/\tan 30^\circ)^2=9$. Thus $\sigma_2/\sigma_1=\frac{\sin^2 60^\circ / E_2}{\sin^2 30^\circ / E_1}=\frac{3}{9}=\frac{1}{3}$.`),
  ex('14. Dirac Hamiltonian commutator', r`<p>For free Dirac particle $\hat{H}_D=c\,\boldsymbol{\alpha}\cdot\hat{\mathbf{p}}+\beta mc^2$, evaluate $[\hat{H}_D,\hat{L}_z]$.</p>`, r`$[p_x,L_z]=-i\hbar p_y$, $[p_y,L_z]=i\hbar p_x$, so $[\hat{H}_D,\hat{L}_z]=-i\hbar c(\boldsymbol{\alpha}\times\hat{\mathbf{p}})_z$, cancelled exactly by $[\hat{H}_D,\frac{\hbar}{2}\hat{\Sigma}_z]$.`))}`

// ---------------------------------------------------------------- 14. Last-minute checklist
const s14 = r`${h3(14, 'Last-minute checklist')}
${grid(2,
  box('trap', 'Common slips that cost marks', r`<p>Forgetting $\mu$ instead of $m_e$ (positronium / muonic H). Missing the $1/4$ factor in Fermi Golden Rule for $V_0\cos\omega t$. Using WKB $\gamma=1/2$ at a hard wall ($\gamma=3/4$). Counting $\frac{d\sigma}{d\Omega}\propto V$ instead of $V^2$ or confusing $f(\theta)+f(\pi-\theta)$ for spin-0 bosons vs spin-1/2.</p>`),
  box('key', 'Fast exam checks', r`<p>Check dimensions ($\hbar/\sqrt{mE}$ is length; $m\alpha/\hbar^2$ is $\text{length}^{-1}$ for 1D delta). Check parity before perturbation integrals. Verify $\mathrm{Tr}(\rho)=1$, $\mathrm{Tr}(\rho^2)\le 1$. Check stretched state & $m=m_1+m_2$ in Clebsch-Gordan addition.</p>`))}
${grid(2,
  F('Fundamental constants & numerical scales', r`$\hbar c=197.3\text{ MeV}\cdot\text{fm}=1240\text{ eV}\cdot\text{nm}/(2\pi)$<br>$\alpha=\dfrac{e^2}{4\pi\epsilon_0\hbar c}\approx\dfrac{1}{137},\quad m_ec^2=0.511\text{ MeV}$`, r`$a_0=\frac{\hbar}{\alpha m_e c}=0.529\,\text{\AA}$, $\mathrm{Ry}=\frac{1}{2}\alpha^2 m_ec^2=13.6\text{ eV}$`),
  F('Magnetic & thermal scales', r`$\mu_B=\dfrac{e\hbar}{2m_e}=5.788\times 10^{-5}\text{ eV/T}$<br>$\lambda_{\text{th}}=\dfrac{h}{\sqrt{2\pi m k_B T}},\quad k_B T_{300\,\text{K}}\approx 25.85\text{ meV}$`, r`Bohr magneton $\mu_B/k_B\approx 0.672\text{ K/T}$`))}`
+ r`
<ul class="check">
  <li><b>Current & uncertainty:</b> $\mathbf{J}=\frac{\hbar}{m}\mathrm{Im}(\psi^*\nabla\psi)$ (zero for real $\psi$); Gaussian packet saturates $\Delta x\Delta p=\hbar/2$.</li>
  <li><b>1D wells & deltas:</b> Finite well always has $\ge 1$ bound state; $-\alpha\delta(x)$ has $E=-m\alpha^2/2\hbar^2$; double delta odd state needs $2m\alpha a/\hbar^2>1$.</li>
  <li><b>SHO & Landau:</b> $E_n=(n+\frac{1}{2})\hbar\omega$; $\langle x^2\rangle=\frac{\hbar}{m\omega}(n+\frac{1}{2})$; 3D SHO deg $\frac{1}{2}(N+1)(N+2)$; Landau $\omega_c=|q|B/m$.</li>
  <li><b>Angular momentum & H-atom:</b> $J_1\cdot J_2=\frac{\hbar^2}{2}[j(j+1)-j_1(j_1+1)-j_2(j_2+1)]$; Hydrogen radial nodes $n-l-1$, $\langle 1/r\rangle=Z/(n^2a_0)$.</li>
  <li><b>Perturbations & WKB:</b> $E_0^{(2)}\le 0$; degenerate PT diagonalizes $H'$ in subspace; WKB $V=c|x|^\nu \implies E_n\propto n^{2\nu/(\nu+2)}$.</li>
  <li><b>Scattering & relativistic:</b> $\sigma_{\text{opt}}=\frac{4\pi}{k}\mathrm{Im}f(0)$; hard sphere $\sigma_{\text{low}}=4\pi R^2$; Dirac $\alpha_i,\beta$ are $4\times 4$ traceless, $\mathbf{J}=\mathbf{L}+\mathbf{S}$ conserved.</li>
</ul>
{{CTA}}`

export const html = r`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}${s9}${s10}${s11}${s12}${s13}${s14}`
