import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MS revision sheet for Stochastic Processes: Discrete-Time Markov Chains (TPM, Chapman-Kolmogorov, state classification, periodicity, stationary & limiting distributions), Poisson Processes (inter-arrival exponential, merging/splitting, covariance), Birth-Death Processes, and Gambler\u2019s Ruin.',
  refs: ['Ross, Introduction to Probability Models', 'Medhi, Stochastic Processes', 'IIT JAM MS 2016\u20132026 Official PYQs'],
  scope: 'Stochastic processes basics, DTMC, TPM, Chapman-Kolmogorov, state classification, periodicity, ergodicity, stationary distribution, Poisson process, inter-arrival & waiting times, merging/splitting, birth-death processes, gambler\u2019s ruin',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '3 tagged (2026 paper surge!)'],
  ['Weightage', '2\u20135 marks (MCQ & NAT)'],
  ['Focus', 'Markov Chains (67%), Poisson Process (33%)'],
  ['Traps', 'Transient vs recurrent, period vs aperiodicity, E[N(t)N(s)]'],
])}

${MAP(
  'Big-Picture Concept Map: Stochastic Processes for JAM MS',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="sp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="235" y="10" width="210" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
    <text x="340" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">Stochastic Process {X(t), t \u2208 T}</text>

    <line x1="280" y1="42" x2="115" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#sp-arr)"/>
    <line x1="340" y1="42" x2="340" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#sp-arr)"/>
    <line x1="400" y1="42" x2="565" y2="68" stroke="#475569" stroke-width="1.3" marker-end="url(#sp-arr)"/>

    <rect x="18" y="70" width="194" height="72" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
    <text x="115" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">Discrete-Time Markov Chain</text>
    <text x="115" y="105" text-anchor="middle" font-size="10" fill="#451a03">TPM P \u2022 Chapman-Kolmogorov</text>
    <text x="115" y="120" text-anchor="middle" font-size="10" fill="#451a03">Classes \u2022 Period \u2022 Recurrence</text>
    <text x="115" y="135" text-anchor="middle" font-size="10" fill="#451a03">Stationary \u03c0P = \u03c0 \u2022 Ergodicity</text>

    <rect x="243" y="70" width="194" height="72" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
    <text x="340" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Poisson Process {N(t)}</text>
    <text x="340" y="105" text-anchor="middle" font-size="10" fill="#14532d">Independent, stationary inc.</text>
    <text x="340" y="120" text-anchor="middle" font-size="10" fill="#14532d">Inter-arrival ~ Exp(\u03bb) \u2022 S_n ~ \u0393</text>
    <text x="340" y="135" text-anchor="middle" font-size="10" fill="#14532d">Merging \u2022 Splitting \u2022 Cov(N(s),N(t))</text>

    <rect x="468" y="70" width="194" height="72" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.4"/>
    <text x="565" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#581c87">Special Chains &amp; CTMC</text>
    <text x="565" y="105" text-anchor="middle" font-size="10" fill="#3b0764">Gambler\u2019s Ruin (absorbing)</text>
    <text x="565" y="120" text-anchor="middle" font-size="10" fill="#3b0764">Birth-Death (\u03bb_n, \u03bc_n)</text>
    <text x="565" y="135" text-anchor="middle" font-size="10" fill="#3b0764">Yule Process \u2022 M/M/1 Queue</text>
  </svg>`,
  'Overview of the three pillars tested in IIT JAM MS Stochastic Processes.'
)}

<h3 data-sec="Discrete-Time Markov Chains &amp; TPM">1. Discrete-Time Markov Chains (DTMC) &amp; Transition Matrix</h3>
${DEF('Markov Property', 'A stochastic process $\\{X_n, n = 0, 1, 2, \\dots\\}$ on a countable state space $S$ is a <strong>DTMC</strong> if the future depends on the past <em>only</em> through the present state: $P(X_{n+1} = j \\mid X_n = i, X_{n-1} = i_{n-1}, \\dots, X_0 = i_0) = P(X_{n+1} = j \\mid X_n = i) = p_{ij}$.')}
${C('For a time-homogeneous DTMC, the one-step transition probabilities $p_{ij}$ form the <strong>Transition Probability Matrix (TPM)</strong> $P = [p_{ij}]$, which is a <strong>row-stochastic matrix</strong>: every entry is non-negative and every row sums to $1$.')}
${bento(
  span(6, F('Row-Stochastic Condition', 'p_{ij} \\ge 0,\\quad \\sum_{j \\in S} p_{ij} = 1 \\;\\forall\\, i \\in S', 'Each row of P is a valid probability distribution')),
  span(6, F('n-Step Transition Probability', 'p_{ij}^{(n)} = P(X_{m+n} = j \\mid X_m = i) = (P^n)_{ij}', 'Computed by raising TPM P to the n-th power')),
  span(6, F('Chapman\u2013Kolmogorov Eq.', 'p_{ij}^{(m+n)} = \\sum_{k \\in S} p_{ik}^{(m)}\\, p_{kj}^{(n)}', 'Matrix form: P^{(m+n)} = P^{(m)} P^{(n)}')),
  span(6, F('State Distribution at Time n', '\\mathbf{a}^{(n)} = \\mathbf{a}^{(0)} P^n', 'Row vector a^(0) is the initial distribution')),
)}
${key('Eigenvalue 1 is <strong>always</strong> an eigenvalue of any stochastic matrix $P$ (with right eigenvector $\\mathbf{1} = (1, 1, \\dots, 1)^T$). All other eigenvalues satisfy $|\\lambda| \\le 1$.')}

<h3 data-sec="Classification of States &amp; Periodicity">2. Classification of States, Classes &amp; Periodicity</h3>
${C('State $j$ is <strong>accessible</strong> from $i$ ($i \\to j$) if $p_{ij}^{(n)} > 0$ for some $n \\ge 0$. States $i$ and $j$ <strong>communicate</strong> ($i \\leftrightarrow j$) if $i \\to j$ and $j \\to i$. Communication is an equivalence relation that partitions $S$ into disjoint <strong>communicating classes</strong>.')}

${MAP(
  'State Transition Diagram: Closed Class vs. Transient State',
  `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="sp-arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Closed class box -->
    <rect x="260" y="18" width="380" height="114" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="5 3"/>
    <text x="450" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">Closed Communicating Class C = {2, 3} (Positive Recurrent)</text>

    <!-- State 1 (transient) -->
    <circle cx="120" cy="78" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="120" y="83" text-anchor="middle" font-size="15" font-weight="700" fill="#78350f">1</text>
    <text x="120" y="122" text-anchor="middle" font-size="10.5" font-weight="600" fill="#92400e">Transient</text>
    <!-- Self loop on 1 -->
    <path d="M 103 59 C 80 20, 160 20, 137 59" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr2)"/>
    <text x="120" y="26" text-anchor="middle" font-size="10.5" fill="#1e293b">1/2</text>

    <!-- Arrows 1 -> 2 and 1 -> 3 -->
    <path d="M 144 74 L 312 74" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr2)"/>
    <text x="228" y="68" text-anchor="middle" font-size="10.5" fill="#1e293b">1/4</text>
    <path d="M 141 90 C 230 130, 440 130, 524 93" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr2)"/>
    <text x="228" y="114" text-anchor="middle" font-size="10.5" fill="#1e293b">1/4</text>

    <!-- State 2 -->
    <circle cx="340" cy="78" r="24" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="340" y="83" text-anchor="middle" font-size="15" font-weight="700" fill="#14532d">2</text>
    <!-- Self loop on 2 -->
    <path d="M 323 59 C 300 28, 380 28, 357 59" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr2)"/>
    <text x="340" y="47" text-anchor="middle" font-size="10" fill="#1e293b">1/5</text>

    <!-- State 3 -->
    <circle cx="550" cy="78" r="24" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="550" y="83" text-anchor="middle" font-size="15" font-weight="700" fill="#14532d">3</text>

    <!-- Arrows 2 <-> 3 -->
    <path d="M 364 70 C 420 48, 470 48, 526 70" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr2)"/>
    <text x="445" y="53" text-anchor="middle" font-size="10.5" fill="#1e293b">4/5</text>
    <path d="M 526 86 C 470 108, 420 108, 364 86" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr2)"/>
    <text x="445" y="109" text-anchor="middle" font-size="10.5" fill="#1e293b">1</text>
  </svg>`,
  'Exact transition diagram of JAM MS 2026 Q29: state 1 is transient; {2, 3} is a closed, aperiodic, positive recurrent class.'
)}

${T(
  ['Concept / Property', 'Mathematical Condition', 'Key Fact / JAM Takeaway'],
  [
    ['<strong>Irreducible chain</strong>', 'Single communicating class ($i \\leftrightarrow j \\;\\forall\\, i, j$)', 'Every state can reach every other state in finite steps.'],
    ['<strong>Closed class $C$</strong>', '$p_{ij} = 0$ for all $i \\in C, j \\notin C$', 'Once inside $C$, the chain never leaves.'],
    ['<strong>Absorbing state $i$</strong>', '$p_{ii} = 1$', 'Forms a singleton closed class $\\{i\\}$; always positive recurrent.'],
    ['<strong>Return prob. $f_{ii}$</strong>', '$f_{ii} = P(T_i < \\infty \\mid X_0 = i)$', 'First-return probability, where $T_i = \\min\\{n \\ge 1 : X_n = i\\}$.'],
    ['<strong>Recurrent state</strong>', '$f_{ii} = 1 \\iff \\sum_{n=0}^{\\infty} p_{ii}^{(n)} = \\infty$', 'Visited infinitely often a.s. Class property!'],
    ['<strong>Transient state</strong>', '$f_{ii} < 1 \\iff \\sum_{n=0}^{\\infty} p_{ii}^{(n)} < \\infty$', 'Visited only finitely many times a.s. Class property!'],
    ['<strong>Positive recurrent</strong>', 'Recurrent and $\\mu_i = E[T_i \\mid X_0 = i] < \\infty$', 'In a finite irreducible chain, all states are positive recurrent.'],
    ['<strong>Null recurrent</strong>', 'Recurrent and $\\mu_i = E[T_i \\mid X_0 = i] = \\infty$', 'Only possible in infinite state spaces (e.g., 1D symmetric random walk).'],
    ['<strong>Period $d(i)$</strong>', '$d(i) = \\gcd\\{n \\ge 1 : p_{ii}^{(n)} > 0\\}$', 'Class property. If $p_{ii} > 0$, then $d(i) = 1$ (aperiodic).'],
  ]
)}

${trap('Recurrence, transience, and periodicity are <strong>class properties</strong>. If $i \\leftrightarrow j$, they have the exact same period $d(i) = d(j)$ and are either both transient, both null recurrent, or both positive recurrent. A <strong>finite</strong> state space chain has <em>no</em> null recurrent states and at least one positive recurrent state.')}

<h3 data-sec="Stationary Distribution &amp; Ergodicity">3. Stationary Distribution, Limiting Distribution &amp; Ergodicity</h3>
${C('A row probability vector $\\boldsymbol{\\pi} = (\\pi_1, \\pi_2, \\dots)$ is a <strong>stationary (invariant) distribution</strong> of a DTMC with TPM $P$ if $\\boldsymbol{\\pi} P = \\boldsymbol{\\pi}$ and $\\sum_j \\pi_j = 1$ with $\\pi_j \\ge 0$.')}

${bento(
  span(6, F('Global Balance Equations', '\\pi_j = \\sum_{i \\in S} \\pi_i p_{ij},\\quad \\sum_{j \\in S} \\pi_j = 1', 'System of linear equations for stationary vector')),
  span(6, F('Mean Return Time Relation', '\\pi_j = \\frac{1}{\\mu_j} = \\frac{1}{E[T_j \\mid X_0 = j]}', 'Valid for irreducible positive recurrent chains')),
  span(6, F('Detailed Balance (Reversibility)', '\\pi_i p_{ij} = \\pi_j p_{ji} \\quad \\forall\\, i, j \\in S', 'Sufficient (not necessary) condition for stationarity')),
  span(6, F('2-State Stationary Formula', '\\pi_1 = \\frac{b}{a+b},\\quad \\pi_2 = \\frac{a}{a+b}', 'For P = [[1-a, a], [b, 1-b]] with a,b > 0')),
)}

${MAP(
  '2-State DTMC &amp; Ergodic Convergence Hierarchy',
  `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="sp-arr3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Left: 2-state chain -->
    <text x="150" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">General 2-State DTMC</text>
    <circle cx="80" cy="78" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="80" y="83" text-anchor="middle" font-size="14" font-weight="700" fill="#0c4a6e">1</text>
    <circle cx="220" cy="78" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="220" y="83" text-anchor="middle" font-size="14" font-weight="700" fill="#0c4a6e">2</text>
    <!-- Self loops -->
    <path d="M 62 62 C 36 28, 102 28, 86 56" fill="none" stroke="#334155" stroke-width="1.3" marker-end="url(#sp-arr3)"/>
    <text x="64" y="34" text-anchor="middle" font-size="10" fill="#1e293b">1-a</text>
    <path d="M 214 56 C 198 28, 264 28, 238 62" fill="none" stroke="#334155" stroke-width="1.3" marker-end="url(#sp-arr3)"/>
    <text x="236" y="34" text-anchor="middle" font-size="10" fill="#1e293b">1-b</text>
    <!-- Transition arcs -->
    <path d="M 102 70 C 135 50, 165 50, 198 70" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr3)"/>
    <text x="150" y="53" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0284c7">a</text>
    <path d="M 198 86 C 165 106, 135 106, 102 86" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr3)"/>
    <text x="150" y="109" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0284c7">b</text>
    <text x="150" y="130" text-anchor="middle" font-size="9.5" fill="#475569">\u03c0 = (b/(a+b), a/(a+b)) if a,b &gt; 0</text>

    <!-- Right: Ergodicity Venn/Chain -->
    <line x1="305" y1="15" x2="305" y2="128" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 3"/>
    <text x="492" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Ergodic Chain Convergence</text>
    <rect x="330" y="38" width="96" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
    <text x="378" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Irreducible</text>
    <text x="378" y="72" text-anchor="middle" font-size="9.5" fill="#92400e">1 class</text>
    <text x="434" y="65" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">+</text>
    <rect x="444" y="38" width="96" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
    <text x="492" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Aperiodic</text>
    <text x="492" y="72" text-anchor="middle" font-size="9.5" fill="#15803d">d(i) = 1</text>
    <text x="548" y="65" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">+</text>
    <rect x="558" y="38" width="96" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
    <text x="606" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">Pos. Rec.</text>
    <text x="606" y="72" text-anchor="middle" font-size="9.5" fill="#0369a1">\u03bc_i &lt; \u221e</text>

    <path d="M 492 84 L 492 100" fill="none" stroke="#334155" stroke-width="1.5" marker-end="url(#sp-arr3)"/>
    <rect x="360" y="102" width="264" height="28" rx="6" fill="#1e293b"/>
    <text x="492" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f8fafc">Unique \u03c0  &amp;  lim (P^n)_ij = \u03c0_j  (Ergodic)</text>
  </svg>`,
  '2-state DTMC stationary formula (JAM MS 2026 Q09 pattern) and the three conditions defining an ergodic Markov chain.'
)}

${VS(
  ['Stationary Distribution', 'Limiting Distribution'],
  [
    ['Satisfies $\\boldsymbol{\\pi} P = \\boldsymbol{\\pi}$, $\\sum \\pi_j = 1$.', 'Satisfies $\\lim_{n\\to\\infty} p_{ij}^{(n)} = \\pi_j$ independent of $i$.'],
    ['Can exist even if the chain is <strong>periodic</strong> (e.g., $P = \\begin{bmatrix}0 &amp; 1\\\\ 1 &amp; 0\\end{bmatrix}$ has $\\pi = (\\tfrac{1}{2}, \\tfrac{1}{2})$).', 'Requires <strong>aperiodicity</strong>; does NOT exist for periodic chains.'],
    ['Need not be unique if the chain has multiple closed classes.', 'Whenever it exists, it is automatically the unique stationary distribution.'],
  ]
)}

<h3 data-sec="Poisson Process">4. Homogeneous Poisson Process {N(t), t \u2265 0}</h3>
${DEF('Poisson Process (Rate $\\lambda > 0$)', 'A counting process $\\{N(t), t \\ge 0\\}$ is a homogeneous Poisson process with rate $\\lambda$ if: (1) $N(0) = 0$; (2) independent increments; (3) stationary increments with $N(t+h) - N(t) \\sim \\text{Poisson}(\\lambda h)$ for all $t, h \\ge 0$.')}

${bento(
  span(6, F('PMF of N(t)', 'P(N(t) = k) = \\frac{e^{-\\lambda t} (\\lambda t)^k}{k!},\\quad k = 0, 1, 2, \\dots', 'Mean = Var = \u03bbt')),
  span(6, F('Inter-Arrival Times T_n', 'T_1, T_2, \\dots \\overset{\\text{i.i.d.}}{\\sim} \\text{Exp}(\\lambda),\\quad E[T_n] = \\frac{1}{\\lambda}', 'Memoryless property drives independent increments')),
  span(6, F('n-th Arrival (Waiting) Time', 'S_n = \\sum_{i=1}^{n} T_i \\sim \\text{Gamma}(n, \\lambda)', 'f_{S_n}(t) = \u03bb e^{-\u03bbt} (\u03bbt)^{n-1}/(n-1)!')),
  span(6, F('Covariance &amp; Product Moment', '\\text{Cov}(N(s), N(t)) = \\lambda \\min(s, t)', 'E[N(s)N(t)] = \u03bb min(s,t) + \u03bb^2 s t')),
)}

${DERIVE('Product Moment $E[N(s) N(t)]$ for $0 \\le s \\le t$', [
  'Split $N(t) = N(s) + (N(t) - N(s))$, using independent increments.',
  '$E[N(s)N(t)] = E[N(s)^2] + E[N(s)]\\,E[N(t) - N(s)]$.',
  'Since $N(s) \\sim \\text{Poisson}(\\lambda s)$, $E[N(s)^2] = \\text{Var}(N(s)) + (E[N(s)])^2 = \\lambda s + \\lambda^2 s^2$.',
  'Add $E[N(s)]E[N(t)-N(s)] = (\\lambda s)(\\lambda(t-s)) = \\lambda^2 st - \\lambda^2 s^2$.',
  'Simplify: $E[N(s)N(t)] = \\lambda s + \\lambda^2 st = \\lambda \\min(s, t) + \\lambda^2 st$.',
])}

${MAP(
  'Poisson Process Timeline: Arrivals S_n, Inter-Arrivals T_n, Merging &amp; Splitting',
  `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="sp-arr4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Top: Timeline -->
    <text x="20" y="18" font-size="10.5" font-weight="700" fill="#0f172a">Arrival Timeline</text>
    <line x1="25" y1="48" x2="365" y2="48" stroke="#334155" stroke-width="1.8" marker-end="url(#sp-arr4)"/>
    <circle cx="30" cy="48" r="3.5" fill="#334155"/>
    <text x="30" y="64" text-anchor="middle" font-size="9.5" fill="#475569">0</text>
    <circle cx="105" cy="48" r="4.5" fill="#0284c7"/>
    <text x="105" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">S\u2081</text>
    <circle cx="215" cy="48" r="4.5" fill="#0284c7"/>
    <text x="215" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">S\u2082</text>
    <circle cx="290" cy="48" r="4.5" fill="#0284c7"/>
    <text x="290" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">S\u2083</text>
    <text x="355" y="64" text-anchor="middle" font-size="9.5" fill="#475569">t</text>
    <!-- Inter-arrival brackets -->
    <path d="M 32 39 L 32 34 L 103 34 L 103 39" fill="none" stroke="#d97706" stroke-width="1.3"/>
    <text x="67" y="30" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">T\u2081 ~ Exp(\u03bb)</text>
    <path d="M 107 39 L 107 34 L 213 34 L 213 39" fill="none" stroke="#d97706" stroke-width="1.3"/>
    <text x="160" y="30" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">T\u2082 ~ Exp(\u03bb)</text>
    <path d="M 217 39 L 217 34 L 288 34 L 288 39" fill="none" stroke="#d97706" stroke-width="1.3"/>
    <text x="252" y="30" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">T\u2083 ~ Exp(\u03bb)</text>

    <!-- Bottom left: Merging -->
    <rect x="20" y="84" width="315" height="54" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
    <text x="177" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Merging (Superposition)</text>
    <text x="177" y="116" text-anchor="middle" font-size="10" fill="#166534">N\u2081(\u03bb\u2081) + N\u2082(\u03bb\u2082) [indep.] = N(\u03bb\u2081 + \u03bb\u2082)</text>
    <text x="177" y="130" text-anchor="middle" font-size="9.5" fill="#15803d">P(N\u2081 arrives before N\u2082) = \u03bb\u2081 / (\u03bb\u2081 + \u03bb\u2082)</text>

    <!-- Right: Splitting -->
    <rect x="385" y="18" width="275" height="120" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
    <text x="522" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Thinning (Independent Splitting)</text>
    <rect x="400" y="64" width="76" height="28" rx="5" fill="#e9d5ff" stroke="#9333ea"/>
    <text x="438" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#581c87">PP(\u03bb)</text>
    <path d="M 476 74 L 538 56" fill="none" stroke="#6b21a8" stroke-width="1.4" marker-end="url(#sp-arr4)"/>
    <text x="506" y="59" text-anchor="middle" font-size="9.5" fill="#581c87">prob p</text>
    <path d="M 476 82 L 538 104" fill="none" stroke="#6b21a8" stroke-width="1.4" marker-end="url(#sp-arr4)"/>
    <text x="506" y="103" text-anchor="middle" font-size="9.5" fill="#581c87">prob 1-p</text>
    <rect x="542" y="44" width="102" height="26" rx="5" fill="#ffffff" stroke="#9333ea"/>
    <text x="593" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#581c87">N\u2081 ~ PP(\u03bbp)</text>
    <rect x="542" y="92" width="102" height="26" rx="5" fill="#ffffff" stroke="#9333ea"/>
    <text x="593" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#581c87">N\u2082 ~ PP(\u03bb(1-p))</text>
    <text x="522" y="131" text-anchor="middle" font-size="9" fill="#581c87">N\u2081(t) and N\u2082(t) are INDEPENDENT!</text>
  </svg>`,
  'Poisson arrival timeline, merging (superposition), and independent splitting (thinning).'
)}

${key('<strong>Conditional Uniformity:</strong> Given $N(t) = n$, the $n$ arrival times $(S_1, \\dots, S_n)$ have the exact same joint distribution as the <strong>order statistics</strong> $U_{(1)} < U_{(2)} < \\dots < U_{(n)}$ of $n$ i.i.d. $\\text{Uniform}(0, t)$ random variables. Hence, for $s < t$, $N(s) \\mid N(t) = n \\sim \\text{Binomial}(n, s/t)$.')}

<h3 data-sec="Birth-Death Processes">5. Birth\u2013Death Processes (CTMC)</h3>
${C('A <strong>Birth\u2013Death process</strong> is a continuous-time Markov chain on $\\{0, 1, 2, \\dots\\}$ where from state $n$, transitions occur only to $n+1$ (birth at rate $\\lambda_n$) or $n-1$ (death at rate $\\mu_n$, with $\\mu_0 = 0$).')}

${MAP(
  'Birth\u2013Death Chain Transition Rates',
  `<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="sp-arr5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <circle cx="80" cy="58" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="80" y="63" text-anchor="middle" font-size="13" font-weight="700" fill="#0c4a6e">0</text>
    <circle cx="220" cy="58" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="220" y="63" text-anchor="middle" font-size="13" font-weight="700" fill="#0c4a6e">1</text>
    <circle cx="360" cy="58" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="360" y="63" text-anchor="middle" font-size="13" font-weight="700" fill="#0c4a6e">2</text>
    <circle cx="515" cy="58" r="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="515" y="63" text-anchor="middle" font-size="13" font-weight="700" fill="#0c4a6e">n</text>

    <!-- Birth arcs (top) -->
    <path d="M 101 47 C 135 24, 165 24, 199 47" fill="none" stroke="#16a34a" stroke-width="1.5" marker-end="url(#sp-arr5)"/>
    <text x="150" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">\u03bb\u2080</text>
    <path d="M 241 47 C 275 24, 305 24, 339 47" fill="none" stroke="#16a34a" stroke-width="1.5" marker-end="url(#sp-arr5)"/>
    <text x="290" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">\u03bb\u2081</text>
    <text x="438" y="62" text-anchor="middle" font-size="16" font-weight="700" fill="#64748b">\u22ef</text>
    <path d="M 536 47 C 570 24, 600 24, 628 47" fill="none" stroke="#16a34a" stroke-width="1.5" marker-end="url(#sp-arr5)"/>
    <text x="582" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">\u03bb_n</text>

    <!-- Death arcs (bottom) -->
    <path d="M 199 69 C 165 92, 135 92, 101 69" fill="none" stroke="#dc2626" stroke-width="1.5" marker-end="url(#sp-arr5)"/>
    <text x="150" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">\u03bc\u2081</text>
    <path d="M 339 69 C 305 92, 275 92, 241 69" fill="none" stroke="#dc2626" stroke-width="1.5" marker-end="url(#sp-arr5)"/>
    <text x="290" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">\u03bc\u2082</text>
    <path d="M 628 69 C 600 92, 570 92, 536 69" fill="none" stroke="#dc2626" stroke-width="1.5" marker-end="url(#sp-arr5)"/>
    <text x="582" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">\u03bc_{n+1}</text>
  </svg>`,
  'General birth-death process: births move right at rate \u03bb_n, deaths move left at rate \u03bc_n.'
)}

${bento(
  span(6, F('Steady-State Balance', '\\lambda_n P_n = \\mu_{n+1} P_{n+1} \\implies P_n = P_0 \\prod_{k=0}^{n-1} \\frac{\\lambda_k}{\\mu_{k+1}}', 'Exists iff \u03a3 \u03a0(\u03bb_k/\u03bc_{k+1}) < \u221e')),
  span(6, F('M/M/1 Queue (\u03bb_n=\u03bb, \u03bc_n=\u03bc)', 'P_n = (1-\\rho)\\rho^n,\\quad \\rho = \\frac{\\lambda}{\\mu} < 1', 'Mean customers L = \u03c1/(1-\u03c1)')),
  span(6, F('Pure Birth (Yule): \u03bb_n = n\u03bb, \u03bc_n = 0', 'E[N(t)] = N(0)e^{\\lambda t}', 'Exponential growth; Poisson if \u03bb_n = \u03bb')),
  span(6, F('Pure Death: \u03bb_n = 0, \u03bc_n = n\u03bc', 'N(t) \\sim \\text{Binomial}(N(0), e^{-\\mu t})', 'E[N(t)] = N(0)e^{-\u03bct}')),
)}

<h3 data-sec="Gambler\u2019s Ruin Problem">6. Gambler\u2019s Ruin Problem (Absorbing Random Walk)</h3>
${C('A gambler starts with fortune $i$ ($0 \\le i \\le N$). On each trial, wins $+1$ with probability $p$ or loses $-1$ with probability $q = 1 - p$. The game stops upon hitting the absorbing barriers $0$ (ruin) or $N$ (victory).')}

${MAP(
  'Gambler\u2019s Ruin Chain with Absorbing Barriers 0 and N',
  `<svg viewBox="0 0 680 108" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
    <defs>
      <marker id="sp-arr6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>
    <!-- Absorbing 0 -->
    <circle cx="80" cy="56" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/>
    <text x="80" y="61" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">0</text>
    <text x="80" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">Ruin (abs.)</text>
    <!-- Transient states -->
    <circle cx="215" cy="56" r="20" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
    <text x="215" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">1</text>
    <text x="295" y="61" text-anchor="middle" font-size="16" font-weight="700" fill="#64748b">\u22ef</text>
    <circle cx="375" cy="56" r="20" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
    <text x="375" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">i</text>
    <text x="455" y="61" text-anchor="middle" font-size="16" font-weight="700" fill="#64748b">\u22ef</text>
    <!-- Absorbing N -->
    <circle cx="595" cy="56" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
    <text x="595" y="61" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">N</text>
    <text x="595" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Win (abs.)</text>

    <!-- Arrows -->
    <path d="M 195 62 L 102 62" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr6)"/>
    <text x="148" y="77" text-anchor="middle" font-size="10.5" fill="#1e293b">q</text>
    <path d="M 235 48 C 258 32, 272 32, 286 44" fill="none" stroke="#334155" stroke-width="1.3" marker-end="url(#sp-arr6)"/>
    <text x="260" y="29" text-anchor="middle" font-size="10.5" fill="#1e293b">p</text>
    <path d="M 355 62 L 315 62" fill="none" stroke="#334155" stroke-width="1.3" marker-end="url(#sp-arr6)"/>
    <text x="335" y="77" text-anchor="middle" font-size="10.5" fill="#1e293b">q</text>
    <path d="M 395 48 C 418 32, 432 32, 446 44" fill="none" stroke="#334155" stroke-width="1.3" marker-end="url(#sp-arr6)"/>
    <text x="420" y="29" text-anchor="middle" font-size="10.5" fill="#1e293b">p</text>
    <path d="M 480 48 L 573 48" fill="none" stroke="#334155" stroke-width="1.4" marker-end="url(#sp-arr6)"/>
    <text x="526" y="42" text-anchor="middle" font-size="10.5" fill="#1e293b">p</text>
  </svg>`,
  'States {1, ..., N-1} are transient; states 0 and N are absorbing.'
)}

${bento(
  span(6, F('Win Probability P_i (Fair, p = 1/2)', 'P_i = \\frac{i}{N},\\quad P(\\text{ruin}) = 1 - \\frac{i}{N}', 'Linear in starting fortune i')),
  span(6, F('Win Probability P_i (Biased, p \u2260 q)', 'P_i = \\frac{1 - (q/p)^i}{1 - (q/p)^N}', 'Set r = q/p for quick computation')),
  span(6, F('Expected Duration E[D_i] (p = 1/2)', 'E[D_i] = i(N - i)', 'Maximized at i = N/2')),
  span(6, F('Expected Duration E[D_i] (p \u2260 q)', 'E[D_i] = \\frac{i}{q - p} - \\frac{N}{q - p}\\cdot\\frac{1 - (q/p)^i}{1 - (q/p)^N}', 'Always finite for finite N')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. Poisson Product Moment [JAM MS 2026 Q49, NAT]',
  'Let $\\{N(t), t \\ge 0\\}$ be a Poisson process with rate $\\lambda = 1$. Find $E[N(8)N(5)]$.',
  'Since $5 < 8$, use independent increments: $N(8) = N(5) + [N(8) - N(5)]$.<br/>' +
  '$E[N(8)N(5)] = E[N(5)^2] + E[N(5)]\\,E[N(8)-N(5)]$.<br/>' +
  'With $\\lambda = 1$: $E[N(5)] = 5$, $\\text{Var}(N(5)) = 5 \\implies E[N(5)^2] = 5 + 25 = 30$, and $E[N(8)-N(5)] = 3$.<br/>' +
  'Therefore $E[N(8)N(5)] = 30 + 5 \\times 3 = \\mathbf{45}$.'
)}

${ex(
  '2. State Classification from TPM [JAM MS 2026 Q29, MCQ]',
  'Consider a DTMC on $S = \\{1, 2, 3\\}$ with TPM $P = \\begin{bmatrix} 1/2 & 1/4 & 1/4 \\\\ 0 & 1/5 & 4/5 \\\\ 0 & 1 & 0 \\end{bmatrix}$. Classify all states and their periods.',
  'From state $1$, you can move to $2$ or $3$, but from $2$ and $3$ you can <em>never</em> return to $1$ ($p_{21} = p_{31} = 0$).<br/>' +
  'Hence state $1$ is <strong>transient</strong> (with $p_{11} = 1/2 > 0 \\implies d(1) = 1$).<br/>' +
  'States $\\{2, 3\\}$ form a finite <strong>closed communicating class</strong> ($2 \\leftrightarrow 3$), so both are <strong>positive recurrent</strong>.<br/>' +
  'Because $p_{22} = 1/5 > 0$, state $2$ (and hence the whole class $\\{2, 3\\}$) is <strong>aperiodic</strong> ($d(2) = d(3) = 1$).'
)}

${ex(
  '3. 2-State Stationary Distribution [JAM MS 2026 Q09, MCQ]',
  'A DTMC on $S = \\{1, 2\\}$ has transition probabilities $p_{12} = a > 0$ and $p_{21} = b > 0$. Find its stationary distribution $\\boldsymbol{\\pi} = (\\pi_1, \\pi_2)$.',
  'The balance equation $\\boldsymbol{\\pi} P = \\boldsymbol{\\pi}$ gives $\\pi_1 (1 - a) + \\pi_2 b = \\pi_1 \\implies a\\pi_1 = b\\pi_2$.<br/>' +
  'Using $\\pi_1 + \\pi_2 = 1$: $\\pi_1 = \\dfrac{b}{a+b}$, $\\pi_2 = \\dfrac{a}{a+b}$.<br/>' +
  'Quick check: if $a = b$, then $\\pi_1 = \\pi_2 = 1/2$. If $a > b$, then $\\pi_1 < \\pi_2$.'
)}

${ex(
  '4. Chapman\u2013Kolmogorov 2-Step Probability',
  'For the TPM in Example 2, compute $p_{13}^{(2)}$.',
  '$p_{13}^{(2)} = \\sum_{k=1}^{3} p_{1k} p_{k3} = p_{11}p_{13} + p_{12}p_{23} + p_{13}p_{33}$<br/>' +
  '$= \\left(\\frac{1}{2}\\right)\\left(\\frac{1}{4}\\right) + \\left(\\frac{1}{4}\\right)\\left(\\frac{4}{5}\\right) + \\left(\\frac{1}{4}\\right)(0) = \\frac{1}{8} + \\frac{1}{5} = \\mathbf{\\frac{13}{40}} = 0.325$.'
)}

${ex(
  '5. Poisson Splitting &amp; Merging',
  'Customers arrive at a bank as a Poisson process of rate $\\lambda = 6$/hr. Each is independently a deposit customer with probability $2/3$ and a withdrawal customer with probability $1/3$. Find the probability of at most $1$ withdrawal customer in $30$ minutes.',
  'By thinning, withdrawal customers form a Poisson process with rate $\\lambda_W = 6 \\times \\frac{1}{3} = 2$/hr.<br/>' +
  'In $t = 0.5$ hr, $N_W(0.5) \\sim \\text{Poisson}(2 \\times 0.5) = \\text{Poisson}(1)$.<br/>' +
  '$P(N_W(0.5) \\le 1) = e^{-1}\\left(1 + \\frac{1}{1!}\\right) = \\mathbf{\\frac{2}{e}} \\approx 0.7358$.'
)}

${ex(
  '6. Gambler\u2019s Ruin (Fair Game)',
  'A player starts with Rs. $30$ and plays a fair coin-toss game (Rs. $10$ bet per toss), stopping at Rs. $0$ or Rs. $100$. Find the probability of winning and the expected number of tosses.',
  'Scale by the bet size Rs. $10$: $i = 3$, $N = 10$, $p = q = 1/2$.<br/>' +
  'Win probability: $P_3 = \\frac{i}{N} = \\mathbf{\\frac{3}{10}} = 0.3$.<br/>' +
  'Expected number of tosses: $E[D_3] = i(N - i) = 3 \\times 7 = \\mathbf{21}$ tosses.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check every row of a TPM sums to $1$ and entries are $\\ge 0$ before computing $P^2$ or $\\boldsymbol{\\pi} P = \\boldsymbol{\\pi}$.',
  'In a finite DTMC, identify closed classes first: all states in a closed class are <strong>positive recurrent</strong>; states outside are <strong>transient</strong>.',
  'A self-loop $p_{ii} > 0$ immediately guarantees the entire communicating class of $i$ is <strong>aperiodic</strong> ($d = 1$).',
  'For a Poisson process of rate $\\lambda$, remember $E[N(s)N(t)] = \\lambda \\min(s, t) + \\lambda^2 st$ (save 60 seconds in NAT!).',
  'Independent splitting of $\\text{PP}(\\lambda)$ gives <strong>independent</strong> Poisson processes $\\text{PP}(\\lambda p)$ and $\\text{PP}(\\lambda(1-p))$.',
  'For fair Gambler\u2019s Ruin: $P_i = i/N$ and $E[D_i] = i(N-i)$.',
])}
{{CTA}}`
