// GATE EC Signals & Systems — Comprehensive Revision Sheet (v2.1+)
// Build & lint: node tools/notes/build_sheet.mjs ec/signals-systems --exam gate_ec --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/ec-signals-systems.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE EC revision guide for Signals & Systems (130 PYQs, 2010–2026): Continuous-Time signals & LTI systems, Discrete-Time signals & LCCDE, Fourier Series/CTFT/DTFT/DFT, Laplace & Z-transforms with ROC analysis, and Sampling/Nyquist/Aliasing.',
  refs: ['GATE EC Official Syllabus', 'Oppenheim, Willsky & Nawab · Signals and Systems', 'Lathi · Linear Systems and Signals'],
  scope: 'continuous-time (42) · fourier-laplace-z (39) · discrete-time (26) · sampling (23) · 130 tagged PYQs.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '8–12 Marks (~130 PYQs)'],
  ['PYQ Split', 'CT 32% · FLZ 30% · DT 20% · Samp 18%'],
  ['Format', '68% MCQ · 28% NAT · 5% MSQ'],
  ['Syllabus', 'GATE EC Official'],
])}
${MAP('Big-Picture Concept Map — Signals & Systems', G.conceptMap, 'All four official GATE EC Signals & Systems subtopics with their 2010–2026 PYQ share.')}

${h3(1, 'Continuous-Time Signals & Elementary Waveforms')}
${C(r`<p>Continuous-time signals $x(t)$ are classified by <b>energy vs power</b>, <b>even vs odd symmetry</b>, <b>periodicity</b>, and <b>causality</b>. Elementary building blocks—unit impulse $\delta(t)$, step $u(t)$, ramp $r(t)$, exponential $e^{-at}u(t)$, and $\operatorname{sinc}(t)$—form the basis for LTI analysis.</p>`)}
${bento(
  span(6, F('Total Energy $E$', r`$E=\int_{-\infty}^{\infty}|x(t)|^2\,dt$`, r`energy signal: $0<E<\infty,\ P=0$`)),
  span(6, F('Average Power $P$', r`$P=\lim_{T\to\infty}\dfrac{1}{2T}\int_{-T}^{T}|x(t)|^2\,dt$`, r`power signal: $0<P<\infty,\ E=\infty$`)),
  span(6, F('Even & Odd Decomposition', r`$x_e(t)=\dfrac{x(t)+x(-t)}{2}$`, r`$x_o(t)=\dfrac{x(t)-x(-t)}{2}$; $E=E_e+E_o$`)),
  span(6, F('Impulse Sifting Property', r`$\int_{-\infty}^{\infty}x(t)\delta(t-t_0)\,dt=x(t_0)$`, r`scaling: $\delta(at)=\dfrac{1}{|a|}\delta(t)$`)),
)}
${SPLIT(
  MAP('Elementary Signals — u(t), e⁻¹·⁵ᵗu(t), sinc(t)', G.elemSignals),
  PTS('Quick Classification Rules', [
    r`<b>Unit step &amp; ramp</b>: $u(t)=\int_{-\infty}^t\delta(\tau)\,d\tau$, $r(t)=t\,u(t)=\int_{-\infty}^t u(\tau)\,d\tau$.`,
    r`<b>Periodicity of sum</b>: $x_1(t)+x_2(t)$ is periodic iff $T_1/T_2$ is <b>rational</b>; fundamental period $T=\operatorname{LCM}(T_1,T_2)$.`,
    r`<b>Time transformations</b>: in $x(at-b)=x(a(t-b/a))$, always <b>shift first, then scale</b> (or factor out $a$).`,
    r`<b>Energy vs Power</b>: decaying exponentials are energy signals; periodic sinusoids $A\cos(\omega_0 t+\phi)$ are power signals ($P=A^2/2$).`,
  ]),
  62,
)}
${box('key', 'Key Idea — Energy vs Power Quick Rule', r`<p><b>Time-limited</b> finite-amplitude signals are always <b>energy signals</b> ($P=0$). <b>Periodic</b> and <b>causal step</b> signals are <b>power signals</b> ($E=\infty$). A signal like $x(t)=t\,u(t)$ is <b>neither</b>.</p>`)}

${h3(2, 'Continuous-Time System Properties & LTI Convolution')}
${C(r`<p>A system $T\lbrace x(t)\rbrace=y(t)$ is tested for six core properties: <b>linearity</b>, <b>time-invariance</b>, <b>causality</b>, <b>memory</b>, <b>BIBO stability</b>, and <b>invertibility</b>. When a system is Linear and Time-Invariant (LTI), it is completely characterized by its <b>impulse response</b> $h(t)$.</p>`)}
${MATRIX('System Properties — Quick Diagnostic Tests',
  ['Property', 'Test / Condition', 'For LTI System $h(t)$', 'Classic Trap'],
  [
    ['<b>Linearity</b>', r`$T\lbrace a x_1+b x_2\rbrace=a T\lbrace x_1\rbrace+b T\lbrace x_2\rbrace$`, 'Always holds', r`$y=mx+c$ ($c\ne 0$) is nonlinear`],
    ['<b>Time-Invariance</b>', r`$T\lbrace x(t-t_0)\rbrace=y(t-t_0)$`, 'Always holds', r`$y(t)=x(2t)$ or $t\,x(t)$ is TV`],
    ['<b>Causality</b>', r`$y(t_0)$ depends only on $t\le t_0$`, r`$h(t)=0\ \forall t<0$`, r`$y(t)=x(t+1)$ is non-causal`],
    ['<b>BIBO Stability</b>', r`$|x|\le M_x\Rightarrow |y|\le M_y$`, r`$\int_{-\infty}^{\infty}|h(t)|\,dt<\infty$`, r`$h(t)=u(t)$ is unstable`],
    ['<b>Memoryless</b>', r`$y(t_0)$ depends only on $x(t_0)$`, r`$h(t)=c\,\delta(t)$`, r`$y(t)=x(t-1)$ has memory`],
  ],
)}
${bento(
  span(6, F('CT Convolution Integral', r`$y(t)=x(t)*h(t)=\int_{-\infty}^{\infty}x(\tau)h(t-\tau)\,d\tau$`, r`commutative, associative, distributive`)),
  span(6, F('Convolution Support & Width', r`$[t_{x1}+t_{h1},\ t_{x2}+t_{h2}]$`, r`duration $D_y=D_x+D_h$; area $A_y=A_x A_h$`)),
  span(6, F('Differentiation Property', r`$\dfrac{d}{dt}(x*h)=x'*h=x*h'$`, r`shift: $x(t-t_1)*h(t-t_2)=y(t-t_1-t_2)$`)),
  span(6, F('Cascade & Parallel LTI', r`$h_{\text{cas}}=h_1*h_2,\quad h_{\text{par}}=h_1+h_2$`, r`order of cascade LTI blocks commutes`)),
)}
${SPLIT(
  MAP('Graphical Convolution — rect(t) * rect(t) = tri(t)', G.convDemo),
  PTS('Convolution Shortcuts for GATE', [
    r`<b>With impulse</b>: $x(t)*\delta(t-t_0)=x(t-t_0)$.`,
    r`<b>Two identical rects</b> of width $W$ and height $A$ produce a triangle of width $2W$ and peak height $A^2 W$.`,
    r`<b>Step response</b>: $s(t)=h(t)*u(t)=\int_{-\infty}^t h(\tau)\,d\tau$, so $h(t)=ds(t)/dt$.`,
    r`<b>Interconnection</b>: if $h_1,h_2$ are LTI, cascade commutes ($h_1*h_2=h_2*h_1$), useful for cancelling inverse blocks.`,
  ]),
  62,
)}

${h3(3, 'Discrete-Time Signals, Periodicity & LCCDE')}
${C(r`<p>Discrete-time (DT) signals $x[n]$ are defined only at integer indices $n\in\mathbb{Z}$. A major difference from CT is <b>periodicity</b>: a DT sinusoid $\cos(\Omega_0 n)$ is periodic <b>only when $\Omega_0/(2\pi)$ is rational</b>, and high frequencies alias back into $[-\pi,\pi]$.</p>`)}
${bento(
  span(6, F('DT Sinusoid Periodicity', r`$\dfrac{\Omega_0}{2\pi}=\dfrac{m}{N}\in\mathbb{Q}$`, r`fundamental period $N$ ($\gcd(m,N)=1$)`)),
  span(6, F('DT Energy & Power', r`$E=\sum_{n=-\infty}^{\infty}|x[n]|^2$`, r`$P=\lim_{N\to\infty}\dfrac{1}{2N+1}\sum_{n=-N}^{N}|x[n]|^2$`)),
  span(6, F('DT Convolution Sum', r`$y[n]=\sum_{k=-\infty}^{\infty}x[k]h[n-k]$`, r`length $L_y=L_x+L_h-1$ for finite sequences`)),
  span(6, F('DT Causal & BIBO Stable', r`$h[n]=0\ (n<0)$`, r`BIBO stable iff $\sum_{n=-\infty}^{\infty}|h[n]|<\infty$`)),
)}
${MATRIX('Continuous-Time vs Discrete-Time Key Differences',
  ['Feature', 'Continuous-Time $x(t)$', 'Discrete-Time $x[n]$'],
  [
    ['Unit impulse', r`$\delta(t)$ (area $1$, height $\infty$)`, r`$\delta[n]=1$ at $n=0$, $0$ else`],
    ['Sinusoid periodicity', 'Always periodic ($T=2\pi/\omega_0$)', r`Periodic iff $\Omega_0/(2\pi)=m/N\in\mathbb{Q}$`],
    ['Frequency range', r`$-\infty<\omega<\infty$ (distinct)`, r`$-\pi\le\Omega\le\pi$ (repeats every $2\pi$)`],
    ['Time scaling $x(at)$', 'Always well-defined', r`Downsampling $x[Mn]$ loses samples`],
    ['System equations', 'Differential (LCCDE)', 'Difference (LCCDE)'],
  ],
)}
${grid(2,
  DEF('Difference Equations (LCCDE)', r`An $N$-th order LCCDE $\sum_{k=0}^N a_k y[n-k]=\sum_{m=0}^M b_m x[n-m]$ has transfer function $H(z)=\frac{\sum b_m z^{-m}}{\sum a_k z^{-k}}$. Total response = <b>zero-input (ZIR)</b> + <b>zero-state (ZSR)</b>.`),
  box('trap', 'Trap — DT Frequency Scaling', r`<p>Unlike CT, increasing $\Omega_0$ in $\cos(\Omega_0 n)$ does <b>not</b> always increase oscillation rate. The highest oscillation rate occurs at $\Omega_0=\pi$ (alternating $+1,-1,+1,-1$).</p>`),
)}

${h3(4, 'Fourier Series & Continuous-Time Fourier Transform (CTFT)')}
${C(r`<p>Periodic CT signals decompose into a discrete spectrum via the <b>Exponential Fourier Series (FS)</b>, while aperiodic finite-energy signals have a continuous spectrum via the <b>CTFT</b>. GATE EC heavily tests <b>symmetry conditions</b> (half-wave, even/odd) and <b>Parseval’s energy theorem</b>.</p>`)}
${bento(
  span(6, F('Exponential Fourier Series', r`$x(t)=\sum_{k=-\infty}^{\infty}c_k e^{jk\omega_0 t}$`, r`$c_k=\dfrac{1}{T}\int_{T}x(t)e^{-jk\omega_0 t}\,dt$`)),
  span(6, F('CTFT Analysis & Synthesis', r`$X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}\,dt$`, r`$x(t)=\dfrac{1}{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}\,d\omega$`)),
  span(6, F('Parseval’s Theorem (CT)', r`$\int_{-\infty}^{\infty}|x(t)|^2\,dt=\dfrac{1}{2\pi}\int_{-\infty}^{\infty}|X(j\omega)|^2\,d\omega$`, r`for FS: $P=\sum_{k=-\infty}^{\infty}|c_k|^2$`)),
  span(6, F('Time-Scaling Property', r`$x(at)\longleftrightarrow\dfrac{1}{|a|}X\!\left(\dfrac{j\omega}{a}\right)$`, r`for FS: $y(t)=f(\alpha t)$ keeps $c_k$, scales $\omega_0\to\alpha\omega_0$`)),
)}
${T('Essential Fourier Series Symmetry & CTFT Pairs',
  ['Symmetry / Signal', 'Property / Transform', 'Key Exam Insight'],
  [
    ['<b>Real $x(t)$</b>', r`$c_{-k}=c_k^*$ and $X(-j\omega)=X^*(j\omega)$`, 'Magnitude even, phase odd'],
    ['<b>Real &amp; Even $x(t)$</b>', r`$c_k$ and $X(j\omega)$ are real &amp; even`, 'Cosine terms only ($b_k=0$)'],
    ['<b>Real &amp; Odd $x(t)$</b>', r`$c_k$ and $X(j\omega)$ are purely imaginary &amp; odd`, 'Sine terms only ($a_0=a_k=0$)'],
    ['<b>Half-wave odd</b> $x(t-T/2)=-x(t)$', r`$c_{2m}=0$ (only odd harmonics exist)`, 'Zero DC and zero even harmonics'],
    [r`$e^{-at}u(t)$ ($a>0$)`, r`$\dfrac{1}{a+j\omega}$`, r`Energy $=1/(2a)$; 99% BW via $\arctan$`],
    [r`$\operatorname{rect}(t/T)$`, r`$T\,\operatorname{sinc}(\omega T/(2\pi))$`, r`First zero at $\omega=2\pi/T$`],
    [r`$1$ (constant) / $\delta(t)$`, r`$2\pi\delta(\omega)$ / $1$`, 'Duality pair'],
  ],
)}
${SPLIT(
  MAP('Magnitude Spectrum — rect(t) ↔ sinc(ω/2π)', G.ctftSinc),
  PTS('Energy Bandwidth & Transform Properties', [
    r`<b>Energy in $[-B,B]$ Hz</b>: for $x(t)=e^{-at}u(t)$, $E_B=\frac{1}{\pi}\int_0^{2\pi B}\frac{d\omega}{a^2+\omega^2}=\frac{1}{\pi a}\arctan\!\left(\frac{2\pi B}{a}\right)$.`,
    r`<b>Differentiation</b>: $\frac{dx}{dt}\leftrightarrow j\omega X(j\omega)$; multiplication in time $\leftrightarrow \frac{1}{2\pi}(X*Y)$ in freq.`,
    r`<b>Dirichlet conditions</b>: finite discontinuities, finite extrema, and absolutely integrable over one period.`,
    r`<b>Time shift</b>: $x(t-t_0)\leftrightarrow e^{-j\omega t_0}X(j\omega)$ (magnitude unchanged, phase shifts linearly).`,
  ]),
  62,
)}

${h3(5, 'Discrete-Time Fourier Transform (DTFT) & DFT')}
${C(r`<p>The <b>DTFT</b> maps an aperiodic discrete-time sequence $x[n]$ to a <b>$2\pi$-periodic continuous spectrum</b> $X(e^{j\Omega})$. For finite-length sequences of length $N$, sampling $X(e^{j\Omega})$ at $\Omega_k=2\pi k/N$ yields the <b>$N$-point DFT</b>, computed efficiently by the <b>FFT</b>.</p>`)}
${bento(
  span(6, F('DTFT Pair', r`$X(e^{j\Omega})=\sum_{n=-\infty}^{\infty}x[n]e^{-j\Omega n}$`, r`$x[n]=\dfrac{1}{2\pi}\int_{-\pi}^{\pi}X(e^{j\Omega})e^{j\Omega n}\,d\Omega$`)),
  span(6, F('DT Parseval’s Theorem', r`$\sum_{n=-\infty}^{\infty}|x[n]|^2=\dfrac{1}{2\pi}\int_{-\pi}^{\pi}|X(e^{j\Omega})|^2\,d\Omega$`, r`DFT: $\sum|x[n]|^2=\frac{1}{N}\sum|X[k]|^2$`)),
  span(6, F('$N$-point DFT', r`$X[k]=\sum_{n=0}^{N-1}x[n]e^{-j\frac{2\pi}{N}kn}$`, r`IDFT adds $\dfrac{1}{N}$ and $+j$ exponent`)),
  span(6, F('Linear vs Circular Conv', r`$N_{\text{min}}=L_x+L_h-1$`, r`zero-pad both to $N\ge N_{\text{min}}$ for linear conv`)),
)}
${T('Key DTFT Pairs & Properties',
  ['Sequence $x[n]$', 'DTFT $X(e^{j\Omega})$', 'Property / Note'],
  [
    [r`$\delta[n-n_0]$`, r`$e^{-j\Omega n_0}$`, 'Time shift adds linear phase'],
    [r`$a^n u[n],\ |a|<1$`, r`$\dfrac{1}{1-a e^{-j\Omega}}$`, 'Converges on unit circle'],
    [r`$1$ (all $n$)`, r`$2\pi\sum_k\delta(\Omega-2\pi k)$`, '$2\pi$-periodic impulse train'],
    [r`$x[n]*h[n]$`, r`$X(e^{j\Omega})H(e^{j\Omega})$`, 'Convolution theorem'],
  ],
)}
${MAP('LTI System Equivalence Across Transform Domains', G.ltiTransforms, 'Use Laplace/Z for stability and causality (ROC), and Fourier for frequency response and filtering.')}

${h3(6, 'Laplace Transform & s-Plane ROC Analysis')}
${C(r`<p>The bilateral <b>Laplace transform</b> generalizes the CTFT to unstable or growing signals via $s=\sigma+j\omega$. Because different signals can share the same algebraic expression $X(s)$, the <b>Region of Convergence (ROC)</b> is essential to uniquely specify $x(t)$, causality, and BIBO stability.</p>`)}
${bento(
  span(6, F('Bilateral Laplace Transform', r`$X(s)=\int_{-\infty}^{\infty}x(t)e^{-st}\,dt$`, r`unilateral integrates from $0^-$ to $\infty$`)),
  span(6, F('Initial & Final Value Thm', r`$x(0^+)=\lim_{s\to\infty}sX(s)$`, r`$x(\infty)=\lim_{s\to 0}sX(s)$ (poles in LHP)`)),
  span(6, F('Time Shift & Convolution', r`$x(t-t_0)\leftrightarrow e^{-st_0}X(s)$`, r`$x(t)*h(t)\leftrightarrow X(s)H(s)$`)),
  span(6, F('Standard Pair', r`$e^{-at}u(t)\leftrightarrow\dfrac{1}{s+a}$`, r`ROC: $\operatorname{Re}(s)>-a$`)),
)}
${SPLIT(
  MAP('s-Plane Pole-Zero Plot & Causal Stable ROC', G.laplaceRoc),
  PTS('ROC Rules (Never Miss These)', [
    r`<b>No poles in ROC</b>: ROC consists of vertical strips parallel to the $j\omega$-axis.`,
    r`<b>Right-sided (causal)</b>: ROC is $\operatorname{Re}(s)>\sigma_{\max}$ (to the right of the rightmost pole).`,
    r`<b>Left-sided (anti-causal)</b>: ROC is $\operatorname{Re}(s)<\sigma_{\min}$ (to the left of the leftmost pole).`,
    r`<b>Two-sided</b>: ROC is a strip $\sigma_1<\operatorname{Re}(s)<\sigma_2$ between poles (empty if $\sigma_1>\sigma_2$).`,
    r`<b>BIBO Stability</b>: LTI system is stable iff the <b>$j\omega$-axis is inside the ROC</b>. For causal rational $H(s)$, all poles lie in the open LHP ($\operatorname{Re}(p_i)<0$).`,
  ]),
  62,
)}
${DERIVE('Laplace Transform of Convolution — $u(t-2)*(tu(t))$',
  [
    [r`Transform each factor`, r`$\mathcal{L}\lbrace u(t-2)\rbrace=\frac{e^{-2s}}{s}$ and $\mathcal{L}\lbrace tu(t)\rbrace=\frac{1}{s^2}$ (both $\operatorname{Re}(s)>0$).`],
    [r`Apply convolution theorem`, r`$X(s)=\frac{e^{-2s}}{s}\cdot\frac{1}{s^2}=\frac{e^{-2s}}{s^3}$, $\operatorname{Re}(s)>0$.`],
  ],
  'Shortcut: avoid evaluating the time-domain integral directly when the problem asks for $X(s)$!'
)}

${h3(7, 'Z-Transform & z-Plane ROC Analysis')}
${C(r`<p>The <b>Z-transform</b> is the discrete-time counterpart of the Laplace transform, mapping $z=re^{j\Omega}$. Poles determine the natural modes ($p_i^n$), while the ROC determines whether the sequence is causal, anti-causal, or two-sided.</p>`)}
${bento(
  span(6, F('Bilateral Z-Transform', r`$X(z)=\sum_{n=-\infty}^{\infty}x[n]z^{-n}$`, r`DTFT exists iff unit circle $|z|=1\in\text{ROC}$`)),
  span(6, F('Right-Sided Standard Pair', r`$a^n u[n]\leftrightarrow\dfrac{1}{1-az^{-1}}$`, r`ROC: $|z|>|a|$`)),
  span(6, F('Left-Sided Standard Pair', r`$-a^n u[-n-1]\leftrightarrow\dfrac{1}{1-az^{-1}}$`, r`ROC: $|z|<|a|$`)),
  span(6, F('Initial & Final Value (Z)', r`$x[0]=\lim_{z\to\infty}X(z)$`, r`$x[\infty]=\lim_{z\to 1}(1-z^{-1})X(z)$ (stable)`)),
)}
${SPLIT(
  MAP('z-Plane Unit Circle & Causal ROC (|z| > 0.5)', G.zRoc),
  PTS('Z-Transform ROC & Stability Rules', [
    r`<b>ROC shape</b>: concentric rings/annuli centered at the origin; <b>no poles</b> inside ROC.`,
    r`<b>Causal system</b>: ROC is $|z|>r_{\max}$ (outside the outermost pole) and includes $z=\infty$.`,
    r`<b>Anti-causal system</b>: ROC is $|z|<r_{\min}$ (inside the innermost pole) and includes $z=0$.`,
    r`<b>BIBO Stability</b>: <b>unit circle $|z|=1$ must lie in the ROC</b>. For a causal system, all poles must lie strictly inside $|z|<1$.`,
    r`<b>Time shift</b>: $x[n-k]\leftrightarrow z^{-k}X(z)$; differentiation: $n\,x[n]\leftrightarrow -z\frac{dX(z)}{dz}$.`,
  ]),
  62,
)}
${box('trap', 'Trap — Unstable vs Non-Causal Same $H(z)$', r`<p>Given $H(z)=\frac{1}{1-2z^{-1}}$: if causal (ROC $|z|>2$), it is <b>unstable</b>. If anti-causal (ROC $|z|<2$), it is <b>BIBO stable</b> because $|z|=1$ lies inside $|z|<2$! Always read the specified ROC or causality constraint.</p>`)}

${h3(8, 'Sampling Theorem, Aliasing & Reconstruction')}
${C(r`<p>Sampling a continuous-time bandlimited signal $x(t)$ at rate $f_s=1/T_s$ replicates its spectrum $X(j\omega)$ at every integer multiple of $\omega_s=2\pi f_s$. To recover $x(t)$ without distortion, the replicas must not overlap.</p>`)}
${bento(
  span(6, F('Impulse-Train Sampling', r`$X_s(j\omega)=\dfrac{1}{T_s}\sum_{k=-\infty}^{\infty}X(j(\omega-k\omega_s))$`, r`periodic spectrum with period $\omega_s=2\pi f_s$`)),
  span(6, F('Nyquist Sampling Criterion', r`$f_s \ge 2 f_m\quad (\omega_s \ge 2\omega_m)$`, r`Nyquist rate $=2f_m$; Nyquist interval $=1/(2f_m)$`)),
  span(6, F('Ideal LPF Recovery', r`$H(j\omega)=T_s\ \text{for }|\omega|\le\omega_c$`, r`requires $\omega_m<\omega_c<\omega_s-\omega_m$`)),
  span(6, F('Aliased Frequency', r`$f_{\text{alias}}=\min_k|f_0 - k f_s|$`, r`folds into baseband $[0, f_s/2]$`)),
)}
${SPLIT(
  MAP('Sampled Spectrum Without Aliasing (ωₛ > 2ωₘ)', G.samplingSpectrum),
  PTS('Sampling Rules & Bandpass Traps', [
    r`<b>Nonlinear operations</b>: for $x^n(t)$, the max frequency scales to $n f_m$, so Nyquist rate is $2n f_m$.`,
    r`<b>Product of signals</b>: for $x_1(t)x_2(t)$, bandwidth adds: $f_{\max}=f_1+f_2$, so $f_s\ge 2(f_1+f_2)$.`,
    r`<b>Zero-Order Hold (ZOH)</b>: $H_{\text{ZOH}}(j\omega)=T_s\,\operatorname{sinc}(fT_s)e^{-j\omega T_s/2}$, introduces aperture distortion and $T_s/2$ delay.`,
    r`<b>Discrete frequency mapping</b>: sampling $\cos(2\pi f_0 t)$ at $f_s$ produces $\cos(2\pi (f_0/f_s) n)$, so two frequencies differing by $k f_s$ give <b>identical samples</b>.`,
  ]),
  62,
)}
${STEPS('How to Solve Any Aliasing / Recovery Problem', [
  ['1', 'Find max frequency $f_m$', r`Convert every cosine/sinc to Hz ($\omega/(2\pi)$). For $\operatorname{sinc}^2(at)$, max freq is double that of $\operatorname{sinc}(at)$.`],
  ['2', 'Compare $f_s$ with $2f_m$', r`If $f_s>2f_m$, no aliasing. If $f_s<2f_m$, fold every component above $f_s/2$ back into $[0,f_s/2]$.`],
  ['3', 'Check LPF cutoff $f_c$', r`Ideal LPF with gain $T_s$ passes components with $|f|<f_c$ and removes all replicas above $f_c$.`],
])}

${h3(9, 'High-Yield Worked Examples (GATE EC PYQ Archetypes)')}

${ex('Ex 1 · Half-Wave Symmetry in Fourier Series (GATE EC 2026)',
  r`<p>A real periodic signal $x(t)$ with period $T$ satisfies $x(t-T/2)=-x(t)$. Which Fourier series coefficients $a_n$ are guaranteed to be zero?</p>
  <p><b>Thought Process:</b> Evaluate $a_n=\frac{1}{T}\int_0^T x(t)e^{-j\frac{2\pi n}{T}t}\,dt$ by splitting the integral over $[0,T/2]$ and $[T/2,T]$. Substitute $t=u+T/2$ in the second half: $x(u+T/2)=-x(u)$ and $e^{-j\pi n}=(-1)^n$. Thus $a_n=\frac{1}{T}\int_0^{T/2}x(u)e^{-j\frac{2\pi n}{T}u}\big(1-(-1)^n\big)\,du$.</p>`,
  r`Ans: $a_{2m}=0$ for all integers $m$ (DC and all even harmonics vanish; only odd harmonics survive).`
)}

${ex('Ex 2 · 99% Energy Bandwidth of an Exponential (GATE EC 2026)',
  r`<p>For $x(t)=e^{-2t}u(t)$, find $B$ (in Hz) such that $99\%$ of its total energy lies within $[-B, B]$.</p>
  <p><b>Thought Process:</b> $X(j\omega)=\frac{1}{2+j\omega}$, so $|X(j\omega)|^2=\frac{1}{4+\omega^2}$. Total energy $E=\int_0^\infty e^{-4t}\,dt=\frac{1}{4}$. Using Parseval’s theorem, $\frac{E_B}{E}=\frac{2}{\pi}\arctan\!\left(\frac{2\pi B}{2}\right)=0.99\implies \arctan(\pi B)=0.495\pi$.</p>`,
  r`Ans: $\pi B = \tan(0.495\pi) \approx 63.66 \implies B \approx 20.26\text{ Hz}$.`
)}

${ex('Ex 3 · Discrete-Time LCCDE Impulse Response (GATE EC 2026)',
  r`<p>A causal DT system obeys $y[n]=\frac{5}{6}y[n-1]-\frac{1}{6}y[n-2]+x[n]$ with input $x[n]=\delta[n]-\frac{1}{3}\delta[n-1]$. Find $y[n]$.</p>
  <p><b>Thought Process:</b> Take the Z-transform: $Y(z)\left(1-\frac{5}{6}z^{-1}+\frac{1}{6}z^{-2}\right)=1-\frac{1}{3}z^{-1}$. Factor the denominator as $\left(1-\frac{1}{2}z^{-1}\right)\left(1-\frac{1}{3}z^{-1}\right)$. The $\left(1-\frac{1}{3}z^{-1}\right)$ factor cancels! So $Y(z)=\frac{1}{1-\frac{1}{2}z^{-1}}$ (causal ROC $|z|>\frac{1}{2}$).</p>`,
  r`Ans: $y[n]=\left(\frac{1}{2}\right)^n u[n]$ (pole-zero cancellation!).`
)}

${ex('Ex 4 · Sampling & Aliasing Equivalence (GATE EC 2026)',
  r`<p>Signals $x_1(t)=\cos(20\pi t)$ and $x_2(t)=\cos(100\pi t)$ ($t\ge 0$) are sampled at $F_s=40\text{ Hz}$. Compare their samples.</p>
  <p><b>Thought Process:</b> In Hz, $f_1=10\text{ Hz}$ and $f_2=50\text{ Hz}$. Since $f_2-f_1=40\text{ Hz}=F_s$, their discrete-time expressions are $x_1[n]=\cos(2\pi\frac{10}{40}n)=\cos(\frac{\pi}{2}n)$ and $x_2[n]=\cos(2\pi\frac{50}{40}n)=\cos(\frac{5\pi}{2}n)=\cos(\frac{\pi}{2}n)$.</p>`,
  r`Ans: $x_1[n] = x_2[n]$ for every sample $n\ge 0$ (50 Hz aliases exactly to 10 Hz at $F_s=40\text{ Hz}$).`
)}

${ex('Ex 5 · DT Sinusoid Periodicity (GATE EC 2024)',
  r`<p>Find the smallest positive radian frequency $\Omega_0$ for which $x[n]=A\cos(\Omega_0 n+\pi/3)$ is periodic with fundamental period $N=40$.</p>
  <p><b>Thought Process:</b> Need $\frac{\Omega_0}{2\pi}=\frac{m}{40}$ with $\gcd(m,40)=1$ so the period is strictly $40$ (not a divisor like $20$ or $8$). Smallest valid $m=1\implies\Omega_0=\frac{2\pi}{40}=\frac{\pi}{20}$. Any $m$ coprime to $40$ (e.g. $m=3,7,9\dots$) also gives $N=40$.</p>`,
  r`Ans: $\Omega_0 = \frac{m\pi}{20}$ where $\gcd(m,40)=1$ (smallest: $\pi/20$).`
)}

${h3(10, 'Last-Minute Exam Checklist')}
${PTS('Before Walking Into the GATE EC Exam', [
  r`<b>Always check ROC</b> before declaring a Laplace or Z-transform system causal or stable ($j\omega$-axis / $|z|=1$ must lie in ROC).`,
  r`<b>Shift before scaling</b> in $x(at-b)=x(a(t-b/a))$, and verify endpoints by plugging back into the argument.`,
  r`<b>Check $\Omega_0/(2\pi)$ is rational</b> for DT periodicity, and reduce $m/N$ to lowest terms before reading $N$.`,
  r`<b>Remember half-wave symmetry</b>: $x(t-T/2)=-x(t)\implies$ all even Fourier harmonics $c_{2m}=0$.`,
  r`<b>Double-check Nyquist traps</b>: squaring a signal doubles $f_m$; multiplying two signals adds $f_1+f_2$; $\operatorname{sinc}(Bt)$ has max frequency $B/2\text{ Hz}$.`,
  r`<b>Pole-zero cancellation</b>: always factor numerator and denominator in LCCDE/transfer-function problems before inverting.`,
])}

{{CTA}}`
