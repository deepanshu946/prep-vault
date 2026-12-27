import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Game Theory: normal-form games, strict & weak dominance, Iterated Elimination of Strictly Dominated Strategies (IESDS), Pure Strategy Nash Equilibrium (PSNE), Mixed Strategy Nash Equilibrium (MSNE) & indifference principle, classic 2x2 games (Prisoners Dilemma, Battle of Sexes, Hawk-Dove, Matching Pennies), continuous-strategy & 3-player games, and extensive-form SPNE.',
  refs: ['Martin J. Osborne — An Introduction to Game Theory', 'Robert Gibbons — Game Theory for Applied Economists', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Strategic/normal-form games, strict & weak dominance, IESDS, best-response correspondences, Pure Strategy Nash Equilibrium (PSNE), Mixed Strategy Nash Equilibrium (MSNE) & Nash existence theorem, classic games (Prisoners Dilemma, Battle of the Sexes, Hawk-Dove/Chicken, Stag Hunt, Matching Pennies), 3-player & continuous-effort games, extensive form & Subgame Perfect Nash Equilibrium (SPNE)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '9 (6 MCQ · 1 MSQ · 2 NAT)'],
  ['Weightage', 'Guaranteed 1–2 high-scoring questions every year (~4–5% of JAM EN)'],
  ['Top Subtopics', 'Strategic-Form Nash & IESDS (5) · Mixed Strategies (2) · 3-Player & Continuous Games (2)'],
  ['Frequent Traps', 'Weak dominance order matters · Indifference principle uses OPPONENT payoffs · Continuous effort corner + interior NE'],
])}

${MAP('Big-Picture Concept Map — Game Theory Solution Concepts', `<svg id="gt-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="gt-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="128" height="64" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="72" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Strategic Game</text>
  <text x="72" y="81" text-anchor="middle" font-size="9" fill="#334155">Players N, Actions Sᵢ</text>
  <text x="72" y="95" text-anchor="middle" font-size="9" fill="#64748b">Payoffs uᵢ(s₁, …, sₙ)</text>

  <line x1="136" y1="74" x2="164" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#gt-arr)"/>

  <rect x="168" y="14" width="148" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="242" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Dominance &amp; IESDS</text>
  <text x="242" y="49" text-anchor="middle" font-size="9" fill="#0c4a6e">Strict vs Weak Dominance</text>
  <text x="242" y="61" text-anchor="middle" font-size="8.8" fill="#0369a1">IESDS preserves ALL NE</text>

  <rect x="168" y="84" width="148" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="242" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Best Responses</text>
  <text x="242" y="119" text-anchor="middle" font-size="9" fill="#4c1d95">sᵢ* ∈ BRᵢ(s₋ᵢ*)</text>
  <text x="242" y="131" text-anchor="middle" font-size="8.8" fill="#5b21b6">Underline method</text>

  <line x1="316" y1="41" x2="350" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#gt-arr)"/>
  <line x1="316" y1="111" x2="350" y2="86" stroke="#475569" stroke-width="1.4" marker-end="url(#gt-arr)"/>

  <rect x="354" y="28" width="150" height="92" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="429" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Nash Equilibrium</text>
  <text x="429" y="67" text-anchor="middle" font-size="9" fill="#14532d">Pure Strategy NE (PSNE)</text>
  <text x="429" y="83" text-anchor="middle" font-size="9" fill="#14532d">Mixed Strategy NE (MSNE)</text>
  <text x="429" y="99" text-anchor="middle" font-size="9" fill="#14532d">Finite game ⇒ ≥1 NE</text>
  <text x="429" y="113" text-anchor="middle" font-size="8.5" fill="#15803d">(Usually odd # of NE)</text>

  <line x1="504" y1="74" x2="530" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#gt-arr)"/>

  <rect x="534" y="28" width="138" height="92" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="603" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Dynamic Games</text>
  <text x="603" y="67" text-anchor="middle" font-size="9" fill="#78350f">Game Trees (Extensive)</text>
  <text x="603" y="83" text-anchor="middle" font-size="9" fill="#78350f">Backward Induction</text>
  <text x="603" y="99" text-anchor="middle" font-size="9" fill="#78350f">SPNE (Credible Threats)</text>
  <text x="603" y="113" text-anchor="middle" font-size="8.5" fill="#92400e">Every SPNE is an NE</text>
</svg>`, 'Hierarchy of solution concepts: Dominant Strategy Eq ⊂ IESDS ⊂ Nash Equilibrium (PSNE & MSNE) and Dynamic SPNE.')}

<h3 data-sec="1. Dominance & Iterated Elimination (IESDS)">1. Dominance &amp; Iterated Elimination (IESDS)</h3>
${C('A strategic-form game is $\\Gamma = \\langle N, (S_i)_{i \\in N}, (u_i)_{i \\in N} \\rangle$. Strategy $s_i$ <b>strictly dominates</b> $s_i\'$ if $u_i(s_i, s_{-i}) > u_i(s_i\', s_{-i})$ for <i>every</i> opponent profile $s_{-i}$. It <b>weakly dominates</b> $s_i\'$ if $u_i(s_i, s_{-i}) \\ge u_i(s_i\', s_{-i})$ for all $s_{-i}$ with strict inequality for at least one $s_{-i}$.')}

${VS(
  'Strict Dominance (IESDS)',
  ['<b>Order-independent:</b> The final surviving set is identical regardless of elimination order.', '<b>Preserves ALL Nash Equilibria</b> (both pure and mixed) — a strictly dominated strategy is NEVER played with positive probability in any NE.', 'If IESDS leaves a unique profile, it is the <b>unique Nash Equilibrium</b>.'],
  'Weak Dominance (IEWDS)',
  ['<b>Order-dependent!</b> Different elimination orders can yield different surviving outcomes.', '<b>Can accidentally delete Nash Equilibria</b>! Always check best responses on the original matrix before concluding.', 'A weakly dominated strategy CAN still be part of a Nash Equilibrium.']
)}

<h3 data-sec="2. Pure & Mixed Strategy Nash Equilibrium">2. Pure &amp; Mixed Strategy Nash Equilibrium</h3>
${bento(
  span(12, F('Nash Equilibrium Definition', '$u_i(s_i^*, s_{-i}^*) \\ge u_i(s_i, s_{-i}^*) \\quad \\forall s_i \\in S_i, \\; \\forall i \\in N$', 'No player can strictly gain by unilaterally deviating (mutual best responses)')),
  span(6, F('Mixed Strategy Indifference Principle', '$E[u_i(a_1, \\sigma_{-i}^*)] = E[u_i(a_2, \\sigma_{-i}^*)]$', 'All pure actions in Player i\'s support MUST yield equal expected payoff')),
  span(6, F("Nash's Existence Theorem (1950)", 'Every finite game has $\\ge 1$ NE (in mixed or pure)', 'Strictly competitive (zero-sum): Maximin = Minimax = Value'))
)}

${STEPS('Fast Algorithm to Find ALL Nash Equilibria of a 2×2 Game', [
  '<b>PSNE (Underline Method):</b> Fix Player 2\'s column and underline Player 1\'s max payoff(s). Fix Player 1\'s row and underline Player 2\'s max payoff(s). Cells with <b>both payoffs underlined</b> are PSNE.',
  '<b>3-Player Games (JAM EN 2023 Q33):</b> Check deviations in <i>all three</i> dimensions: Row (P1 within table), Column (P2 within table), and Table (P3 across tables at the same cell!).',
  '<b>MSNE (Indifference Principle):</b> Let P1 play Row 1 with prob $p$ and P2 play Col 1 with prob $q$. Solve $E[u_2(\\text{Col 1})] = E[u_2(\\text{Col 2})]$ to find <b>$p$</b>, and $E[u_1(\\text{Row 1})] = E[u_1(\\text{Row 2})]$ to find <b>$q$</b>!',
  '<b>Verify probabilities:</b> A valid totally mixed NE requires $0 < p < 1$ and $0 < q < 1$.',
])}

<div style="margin:10px 0;">
<svg id="gt-br" viewBox="0 0 680 152" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Matching Pennies BR -->
  <g transform="translate(14,10)">
    <rect x="0" y="0" width="206" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="103" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">Matching Pennies (0 PSNE, 1 MSNE)</text>
    <line x1="34" y1="106" x2="180" y2="106" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="106" x2="34" y2="28" stroke="#475569" stroke-width="1.2"/>
    <!-- BR1(q): step from 0 to 1 at q=0.5 -->
    <polyline points="34,106 34,67 166,67 166,28" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <!-- BR2(p): step from 1 to 0 at p=0.5 -->
    <polyline points="34,28 100,28 100,106 166,106" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <circle cx="100" cy="67" r="4" fill="#0f172a"/>
    <text x="112" y="61" font-size="8.5" font-weight="700" fill="#0f172a">(0.5, 0.5)</text>
    <text x="182" y="110" font-size="8.5" fill="#334155">p</text>
    <text x="26" y="34" font-size="8.5" fill="#334155">q</text>
    <text x="103" y="124" text-anchor="middle" font-size="8" fill="#475569">Unique mixed NE</text>
  </g>
  <!-- Middle: Battle of Sexes / Coordination BR -->
  <g transform="translate(237,10)">
    <rect x="0" y="0" width="206" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="103" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Coordination / BoS (2 PSNE + 1 MSNE)</text>
    <line x1="34" y1="106" x2="180" y2="106" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="106" x2="34" y2="28" stroke="#475569" stroke-width="1.2"/>
    <polyline points="34,106 34,62 166,62 166,28" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <polyline points="34,106 108,106 108,28 166,28" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <circle cx="34" cy="106" r="3.8" fill="#16a34a"/>
    <circle cx="166" cy="28" r="3.8" fill="#16a34a"/>
    <circle cx="108" cy="62" r="3.8" fill="#0f172a"/>
    <text x="182" y="110" font-size="8.5" fill="#334155">p</text>
    <text x="26" y="34" font-size="8.5" fill="#334155">q</text>
    <text x="103" y="124" text-anchor="middle" font-size="8" fill="#475569">3 NE: (0,0), (1,1), interior</text>
  </g>
  <!-- Right: Hawk-Dove BR -->
  <g transform="translate(460,10)">
    <rect x="0" y="0" width="206" height="132" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="103" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Hawk–Dove (2 Asymmetric + 1 MSNE)</text>
    <line x1="34" y1="106" x2="180" y2="106" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="106" x2="34" y2="28" stroke="#475569" stroke-width="1.2"/>
    <polyline points="166,106 166,67 34,67 34,28" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <polyline points="34,28 100,28 100,106 166,106" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <circle cx="34" cy="28" r="3.8" fill="#7c3aed"/>
    <circle cx="166" cy="106" r="3.8" fill="#7c3aed"/>
    <circle cx="100" cy="67" r="3.8" fill="#0f172a"/>
    <text x="182" y="110" font-size="8.5" fill="#334155">p</text>
    <text x="26" y="34" font-size="8.5" fill="#334155">q</text>
    <text x="103" y="124" text-anchor="middle" font-size="8" fill="#475569">(H,D), (D,H), and (0.5, 0.5)</text>
  </g>
</svg>
</div>

<h3 data-sec="3. Classic 2x2 Games Taxonomy">3. Classic 2×2 Games Taxonomy</h3>
${MATRIX(['Game', 'Payoff Structure', 'Pure NE (PSNE)', 'Mixed NE (MSNE)', 'Economic Lesson'], [
  ['<b>Prisoner\'s Dilemma</b>', 'T &gt; R &gt; P &gt; S<br/>(Defect strictly dominates)', '1: (D, D)', 'None (strictly dom.)', 'Unique NE is <b>Pareto inefficient</b> (Cooperate, Cooperate dominates it).'],
  ['<b>Battle of the Sexes</b>', '(2,1), (0,0)<br/>(0,0), (1,2)', '2: (Opera, Opera), (Fight, Fight)', '1: $p = 2/3, q = 1/3$', 'Coordination with conflict; MSNE risks miscoordination.'],
  ['<b>Hawk–Dove (Chicken)</b>', '(-2,-2), (4,0)<br/>(0,4), (2,2)', '2: (H, D) &amp; (D, H)', '1: $p = q = 1/2$', 'Anti-coordination; symmetric equilibrium is mixed.'],
  ['<b>Stag Hunt</b>', '(4,4), (0,3)<br/>(3,0), (3,3)', '2: (Stag, Stag) &amp; (Hare, Hare)', '1: $p = q = 3/4$', 'Payoff-dominant (Stag) vs Risk-dominant (Hare) NE.'],
  ['<b>Matching Pennies</b>', '(1,-1), (-1,1)<br/>(-1,1), (1,-1)', '<b>0 PSNE</b>', '1: $p = q = 1/2$', 'Zero-sum conflict; pure strategies are always exploitable.'],
])}

<h3 data-sec="4. Extensive-Form Games & SPNE">4. Extensive-Form Games &amp; Backward Induction</h3>
${C('Sequential games are represented by <b>game trees</b> with decision nodes, branches, and information sets. A <b>strategy</b> in an extensive-form game specifies a complete contingent plan of action at <i>every</i> information set of a player (even unreached ones!).')}

<div style="margin:10px 0;">
<svg id="gt-tree" viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="8" width="320" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="170" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Entry Deterrence Game (Backward Induction)</text>
  <!-- Root node: Entrant -->
  <circle cx="62" cy="68" r="5" fill="#0284c7"/>
  <text x="62" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">Entrant</text>
  <!-- Branch Out -->
  <line x1="67" y1="71" x2="150" y2="104" stroke="#64748b" stroke-width="1.5"/>
  <text x="98" y="97" font-size="8.5" fill="#475569">Out</text>
  <text x="158" y="108" font-size="9" font-weight="700" fill="#334155">(0, 2)</text>
  <!-- Branch In (bold SPNE) -->
  <line x1="67" y1="65" x2="156" y2="46" stroke="#16a34a" stroke-width="2.4"/>
  <text x="104" y="48" font-size="8.5" font-weight="700" fill="#166534">In</text>
  <!-- Incumbent node -->
  <circle cx="160" cy="46" r="5" fill="#dc2626"/>
  <text x="160" y="36" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Incumbent</text>
  <!-- Accommodate (bold SPNE) -->
  <line x1="165" y1="44" x2="254" y2="34" stroke="#16a34a" stroke-width="2.4"/>
  <text x="208" y="33" font-size="8.2" font-weight="700" fill="#166534">Accom</text>
  <text x="262" y="38" font-size="9" font-weight="700" fill="#166534">(1, 1)</text>
  <!-- Fight -->
  <line x1="165" y1="49" x2="254" y2="74" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3,2"/>
  <text x="208" y="72" font-size="8.2" fill="#64748b">Fight</text>
  <text x="262" y="78" font-size="9" fill="#64748b">(-1, -1)</text>

  <!-- Right explanation box -->
  <rect x="348" y="8" width="322" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="509" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">NE vs SPNE (Eliminating Non-Credible Threats)</text>
  <text x="362" y="46" font-size="9" fill="#0f172a">• Two Nash Equilibria: (In, Accom) and (Out, Fight).</text>
  <text x="362" y="65" font-size="9" fill="#be123c">• (Out, Fight) relies on a non-credible threat: once</text>
  <text x="370" y="78" font-size="9" fill="#be123c">Entrant enters, Incumbent prefers 1 (Accom) &gt; −1 (Fight).</text>
  <text x="362" y="98" font-size="9.2" font-weight="700" fill="#166534">• Unique SPNE = (In, Accom), payoff (1, 1).</text>
  <text x="362" y="114" font-size="8.5" fill="#475569">Kuhn Theorem: Finite perfect-info game has ≥1 pure SPNE.</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="gt-hier" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#5b21b6">Equilibrium Refinement Hierarchy in Game Theory (Nested Subsets)</text>
  <rect x="24" y="34" width="150" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="99" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">Dominant Strategy</text><text x="99" y="67" text-anchor="middle" font-size="8.2" fill="#14532d">Strongest (if exists)</text>
  <text x="184" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">⊂</text>
  <rect x="194" y="34" width="144" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="266" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">SPNE (Backward)</text><text x="266" y="67" text-anchor="middle" font-size="8.2" fill="#0c4a6e">No non-credible threats</text>
  <text x="348" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">⊂</text>
  <rect x="358" y="34" width="144" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="430" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Nash Equilibrium</text><text x="430" y="67" text-anchor="middle" font-size="8.2" fill="#78350f">Always exists in mixed</text>
  <text x="512" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">⊂</text>
  <rect x="522" y="34" width="134" height="44" rx="6" fill="#ede9fe" stroke="#7c3aed"/><text x="589" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#5b21b6">IESDS Survivors</text><text x="589" y="67" text-anchor="middle" font-size="8.2" fill="#4c1d95">Rationalizable set</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Mixed Strategy NE in Hawk–Dove (JAM EN 2026 Q44)',
  'Payoffs for (Hawk, Dove) are: $(H,H)=(-2,-2)$, $(H,D)=(4,0)$, $(D,H)=(0,4)$, $(D,D)=(2,2)$. Find the symmetric mixed-strategy equilibrium probability $p$ of playing Hawk.',
  'Player 2 must be indifferent between Hawk and Dove when Player 1 plays Hawk with prob $p$:<br/>$E[u_2(H)] = p(-2) + (1-p)(4) = 4 - 6p$.<br/>$E[u_2(D)] = p(0) + (1-p)(2) = 2 - 2p$.<br/>Equate: $4 - 6p = 2 - 2p \\implies 4p = 2 \\implies p =$ <b>0.5</b>.')}

${ex('2. Iterated Elimination of Strictly Dominated Strategies (JAM EN 2024 Q16)',
  'P1 chooses $\\{M, N\\}$, P2 chooses $\\{X, Y, Z\\}$. Payoffs: $M: (3,1), (0,0), (-1,2)$; $N: (0,0), (1,3), (0.5,1)$. Find the set of strategy profiles surviving IESDS.',
  'Check P2: $X$ gives $(1, 0)$ while $Z$ gives $(2, 1)$ — so $Z$ <b>strictly dominates</b> $X$ ($2>1$ and $1>0$). Eliminate $X$.<br/>In remaining $\\{Y, Z\\}$, check P1: $M$ gives $(0, -1)$ while $N$ gives $(1, 0.5)$ — so $N$ <b>strictly dominates</b> $M$. Eliminate $M$.<br/>Given $N$, P2 chooses $Y$ ($3 > 1$). Unique survivor &amp; unique NE: <b>(N, Y)</b>.')}

${ex('3. Continuous-Effort Joint Project Game (JAM EN 2023 Q14)',
  'Two agents choose effort $x_i \\in [0, 1]$ at cost $C_i(x_i) = x_i$. Project output $4x_1 x_2$ is split equally ($2x_1 x_2$ each). Find ALL pure-strategy Nash equilibria.',
  'Payoff: $u_i(x_1, x_2) = 2x_1 x_2 - x_i = x_i(2x_j - 1)$.<br/>Best response $BR_i(x_j)$: $x_i = 0$ if $x_j < 1/2$; $x_i \\in [0,1]$ if $x_j = 1/2$; $x_i = 1$ if $x_j > 1/2$.<br/>Intersecting $BR_1$ and $BR_2$ yields <b>three pure NE</b>: <b>$(0,0),\\; (1/2, 1/2),\\; (1,1)$</b>.')}

${ex('4. Dominant-Strategy Nash Equilibrium Payoff Sum (JAM EN 2025 Q48)',
  'Simultaneous game with actions $\\{C, NC\\}$: $(C,C)=(50,50)$, $(C,NC)=(40,30)$, $(NC,C)=(30,40)$, $(NC,NC)=(20,20)$. Find the sum of payoffs in the Nash equilibrium.',
  'For X: $50 > 30$ and $40 > 20 \\implies C$ strictly dominates $NC$.<br/>For Y: $50 > 30$ and $40 > 20 \\implies C$ strictly dominates $NC$.<br/>Unique NE is $(C, C)$ with payoffs $(50, 50)$; sum $= 50 + 50 =$ <b>100</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>Indifference Principle Trap:</b> To solve for Player 1\'s mixing probability $p$, equate <b>Player 2\'s</b> expected payoffs (and vice versa!).',
  'A strictly dominated strategy is NEVER played in any NE (pure or mixed); a weakly dominated strategy CAN be part of an NE.',
  'In a <b>3-player game</b>, a cell is NE iff NO player can gain by changing Row (P1), Column (P2), OR Matrix/Table (P3).',
  'For linear payoff $u_i = x_i(2x_j - 1)$ on $[0,1]$, don\'t forget the <b>interior indifference NE</b> $(1/2, 1/2)$ alongside corners $(0,0)$ and $(1,1)$!',
  'Every SPNE is an NE, but not every NE is an SPNE (SPNE rules out non-credible threats via backward induction).',
])}
{{CTA}}`
