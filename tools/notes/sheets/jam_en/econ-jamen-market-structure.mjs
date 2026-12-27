import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Market Structure: perfect competition & welfare/tax incidence, monopoly & Lerner index, natural monopoly, 1st/2nd/3rd degree price discrimination, monopolistic competition (excess capacity), and oligopoly (Cournot, Bertrand, Stackelberg, Cartel, Kinked Demand).',
  refs: ['Hal R. Varian — Intermediate Microeconomics', 'Pindyck & Rubinfeld — Microeconomics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Perfect competition (SR/LR equilibrium, CS, PS, tax incidence & DWL), monopoly (MR–elasticity, Lerner index, natural monopoly, multi-plant/multi-product monopoly), 1st/2nd/3rd degree price discrimination, monopolistic competition (Chamberlin, excess capacity), oligopoly (Cournot N-firm, asymmetric Cournot, Bertrand, Stackelberg, Cartel, Sweezy kinked demand)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '25 (11 MCQ · 5 MSQ · 9 NAT)'],
  ['Weightage', 'Highest-PYQ Microeconomics chapter (~9–11% of JAM EN)'],
  ['Top Subtopics', 'Competition & Monopoly (13) · Monopolistic & Oligopoly (8) · Price Discrimination (4)'],
  ['Frequent Traps', 'Lerner index L = 1/|e| · Cournot N-firm price · Tax incidence formula · Monopolistic LR tangency (not min ATC)'],
])}

${MAP('Big-Picture Concept Map — Spectrum of Market Structures', `<svg id="ms-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ms-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="148" height="100" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="82" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Perfect Competition</text>
  <text x="82" y="63" text-anchor="middle" font-size="9" fill="#14532d">Price Taker: P = MR = MC</text>
  <text x="82" y="79" text-anchor="middle" font-size="9" fill="#14532d">LR: P = min LAC (π = 0)</text>
  <text x="82" y="95" text-anchor="middle" font-size="9" fill="#14532d">Max CS + PS (DWL = 0)</text>
  <text x="82" y="111" text-anchor="middle" font-size="8.8" font-weight="700" fill="#15803d">Lerner Index L = 0</text>

  <line x1="156" y1="74" x2="176" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ms-arr)"/>

  <rect x="180" y="24" width="152" height="100" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="256" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Monopolistic Comp.</text>
  <text x="256" y="63" text-anchor="middle" font-size="9" fill="#0c4a6e">Differentiated Products</text>
  <text x="256" y="79" text-anchor="middle" font-size="9" fill="#0c4a6e">SR: π &gt; 0 possible</text>
  <text x="256" y="95" text-anchor="middle" font-size="9" fill="#0c4a6e">LR: P = ATC (tangent)</text>
  <text x="256" y="111" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">Excess Capacity (P &gt; MC)</text>

  <line x1="332" y1="74" x2="352" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ms-arr)"/>

  <rect x="356" y="24" width="150" height="100" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="431" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Oligopoly</text>
  <text x="431" y="63" text-anchor="middle" font-size="9" fill="#78350f">Strategic Interdependence</text>
  <text x="431" y="79" text-anchor="middle" font-size="9" fill="#78350f">Cournot (Q) · Bertrand (P)</text>
  <text x="431" y="95" text-anchor="middle" font-size="9" fill="#78350f">Stackelberg (Leader)</text>
  <text x="431" y="111" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400e">Q: Bert &gt; Stack &gt; Cour &gt; Cart</text>

  <line x1="506" y1="74" x2="526" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#ms-arr)"/>

  <rect x="530" y="24" width="142" height="100" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="601" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">Monopoly</text>
  <text x="601" y="63" text-anchor="middle" font-size="9" fill="#881337">Single Seller; MR = MC</text>
  <text x="601" y="79" text-anchor="middle" font-size="9" fill="#881337">L = (P−MC)/P = 1/|e|</text>
  <text x="601" y="95" text-anchor="middle" font-size="9" fill="#881337">1st / 2nd / 3rd Deg PD</text>
  <text x="601" y="111" text-anchor="middle" font-size="8.8" font-weight="700" fill="#be123c">No Supply Curve!</text>
</svg>`, 'Increasing market power from left (Perfect Competition, L=0) to right (Monopoly, L=1/|e|).')}

<h3 data-sec="1. Perfect Competition, Surplus & Tax Incidence">1. Perfect Competition, Surplus &amp; Tax Incidence</h3>
${C('Competitive firms take price $P$ as given: $P = MR = MC$ with $MC\'(Q) > 0$. In the <b>long run</b>, free entry/exit drives economic profit to zero: $P = LMC = \\min LAC$ (allocative AND productive efficiency).')}

${bento(
  span(6, F('Consumer &amp; Producer Surplus', '$\\mathrm{CS} = \\int_0^{Q^*} P_d(q)\\,dq - P^*Q^* \\;;\\; \\mathrm{PS} = P^*Q^* - \\int_0^{Q^*} P_s(q)\\,dq$', 'Or $\\Delta PS = \\int_{P_1}^{P_2} Q_s(p)\\,dp$')),
  span(6, F('Unit Tax Incidence (Share)', '$\\text{Buyer Share} = \\frac{e_S}{e_S + |e_D|} \\;;\\; \\text{Seller Share} = \\frac{|e_D|}{e_S + |e_D|}$', 'More inelastic side bears the heavier tax burden!')),
  span(12, F('Deadweight Loss of Unit Tax t', '$\\mathrm{DWL} = \\frac{1}{2}\\,t\\,\\Delta Q \\approx \\frac{1}{2}\\,t^2\\,\\frac{Q}{P}\\left(\\frac{e_S |e_D|}{e_S + |e_D|}\\right)$', 'DWL grows with the SQUARE of the tax rate ($t^2$)'))
)}

<h3 data-sec="2. Monopoly, Lerner Index & Natural Monopoly">2. Monopoly, Lerner Index &amp; Natural Monopoly</h3>
${bento(
  span(6, F('MR–Elasticity Identity', '$MR = P\\left(1 + \\frac{1}{e_D}\\right) = P\\left(1 - \\frac{1}{|e_D|}\\right)$', 'Monopolist ALWAYS operates where $|e_D| > 1$ (elastic)!')),
  span(6, F('Lerner Index (Market Power)', '$L = \\frac{P - MC}{P} = \\frac{1}{|e_D|} \\in [0, 1]$', 'If $P = 100 - 2Q$, $MR = 100 - 4Q$ (twice the slope)')),
  span(6, F('Multi-Plant Monopoly', '$MR(Q_1 + Q_2) = MC_1(Q_1) = MC_2(Q_2)$', 'Equalize marginal costs across all active plants')),
  span(6, F('Natural Monopoly Condition', '$LAC(Q) \\text{ strictly falling} \\implies LMC < LAC$', 'Subadditive costs; $P = MC$ pricing causes losses!'))
)}

<div style="margin:10px 0;">
<svg id="ms-monop" viewBox="0 0 680 154" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Monopoly & DWL -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Monopoly Equilibrium &amp; Deadweight Loss</text>
    <line x1="36" y1="112" x2="296" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- DWL triangle -->
    <polygon points="134,57 134,86 210,86" fill="rgba(225,29,72,0.20)"/>
    <!-- Demand and MR -->
    <line x1="36" y1="28" x2="276" y2="108" stroke="#0284c7" stroke-width="2"/>
    <line x1="36" y1="28" x2="156" y2="108" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4,2"/>
    <!-- MC = const -->
    <line x1="36" y1="86" x2="286" y2="86" stroke="#16a34a" stroke-width="1.8"/>
    <!-- Dashed guides -->
    <line x1="134" y1="57" x2="134" y2="112" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,2"/>
    <line x1="36" y1="57" x2="134" y2="57" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,2"/>
    <circle cx="134" cy="57" r="3.5" fill="#dc2626"/>
    <circle cx="210" cy="86" r="3.2" fill="#16a34a"/>
    <text x="278" y="102" font-size="8.5" font-weight="700" fill="#0284c7">D</text>
    <text x="158" y="104" font-size="8.5" font-weight="700" fill="#7c3aed">MR</text>
    <text x="288" y="83" font-size="8.5" font-weight="700" fill="#16a34a">MC</text>
    <text x="162" y="80" text-anchor="middle" font-size="8.5" font-weight="700" fill="#be123c">DWL</text>
    <text x="28" y="60" text-anchor="end" font-size="8.5" font-weight="700" fill="#dc2626">Pm</text>
    <text x="28" y="89" text-anchor="end" font-size="8.5" fill="#166534">Pc</text>
    <text x="134" y="124" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">Qm</text>
    <text x="210" y="124" text-anchor="middle" font-size="8.5" fill="#166534">Qc</text>
  </g>
  <!-- Right: Monopolistic Competition LR -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="316" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Monopolistic Competition: Long-Run Tangency</text>
    <line x1="36" y1="112" x2="294" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- LAC U-shape -->
    <path d="M56,36 Q130,96 196,86 Q246,78 278,34" fill="none" stroke="#0284c7" stroke-width="2"/>
    <!-- Demand tangent on falling branch -->
    <line x1="48" y1="38" x2="240" y2="108" stroke="#7c3aed" stroke-width="1.8"/>
    <line x1="126" y1="67" x2="126" y2="112" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,2"/>
    <line x1="186" y1="86" x2="186" y2="112" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="3,2"/>
    <circle cx="126" cy="67" r="3.5" fill="#dc2626"/>
    <circle cx="186" cy="86" r="3.2" fill="#16a34a"/>
    <text x="276" y="48" font-size="8.5" font-weight="700" fill="#0284c7">ATC</text>
    <text x="242" y="104" font-size="8.5" font-weight="700" fill="#7c3aed">D</text>
    <text x="126" y="124" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">Q*</text>
    <text x="186" y="124" text-anchor="middle" font-size="8.5" fill="#166534">Q(min)</text>
    <text x="156" y="106" text-anchor="middle" font-size="8" font-weight="700" fill="#92400e">Excess Cap</text>
  </g>
</svg>
</div>

<h3 data-sec="3. Price Discrimination (1st, 2nd & 3rd Degree)">3. Price Discrimination (Pigou Classification)</h3>
${MATRIX(['Degree', 'Mechanism', 'Equilibrium / Pricing Rule', 'Welfare &amp; Surplus Outcome'], [
  ['<b>1st Degree (Perfect)</b>', 'Charges every buyer their exact maximum willingness to pay (reservation price)', 'Produces up to $P = MC$ (competitive output $Q_c$)', '<b>CS = 0</b> (monopolist captures ALL surplus); <b>DWL = 0</b> (Pareto efficient!).'],
  ['<b>2nd Degree (Nonlinear)</b>', 'Different prices for different quantities/blocks; same price for all buyers buying same qty', 'Block pricing, quantity discounts, two-part tariff $T = F + pQ$ (with $p = MC$, $F = CS$)', 'Self-selection across menus; solves hidden-type screening.'],
  ['<b>3rd Degree (Group)</b>', 'Markets segmented by observable traits (student/adult, region); no arbitrage', '$MR_1(Q_1) = MR_2(Q_2) = MC(Q_1+Q_2)$<br/>$\\frac{P_1}{P_2} = \\frac{1 - 1/|e_2|}{1 - 1/|e_1|}$', '<b>Higher price charged to the MORE INELASTIC market</b> ($|e_1| < |e_2| \\implies P_1 > P_2$).'],
])}

<h3 data-sec="4. Oligopoly Models (Cournot, Bertrand, Stackelberg, Cartel)">4. Oligopoly Models Comparison</h3>
${C('Assume linear market inverse demand $P = a - bQ$ ($Q = \\sum q_i$) and identical constant marginal cost $c$ ($0 \\le c < a$). Every JAM EN oligopoly comparison follows this exact ranking:')}

${T(['Model', 'Strategic Variable', 'Industry Output $Q^*$', 'Market Price $P^*$', 'Key Feature'], [
  ['<b>Bertrand</b> (Homog.)', 'Prices simultaneously', '$\\frac{a - c}{b}$ (Competitive!)', '$c$ ($\\pi = 0$)', 'Bertrand Paradox: 2 firms suffice for $P = MC$.'],
  ['<b>Stackelberg</b> (2 firms)', 'Sequential quantities', '$\\frac{3(a-c)}{4b}$ ($q_L = \\frac{a-c}{2b}, q_F = \\frac{a-c}{4b}$)', '$\\frac{a + 3c}{4}$', 'First-mover advantage: Leader earns $2\\times$ Follower profit.'],
  ['<b>Cournot ($n$ firms)</b>', 'Simultaneous quantities', '$\\frac{n}{n+1}\\cdot\\frac{a - c}{b}$', '$\\frac{a + nc}{n + 1}$', 'As $n \\to \\infty$, $P^* \\to c$; $q_i^* = \\frac{a-c}{(n+1)b}$.'],
  ['<b>Cartel / Monopoly</b>', 'Joint profit max', '$\\frac{a - c}{2b}$', '$\\frac{a + c}{2}$', 'Unstable: each firm has incentive to cheat ($P > MC$).'],
  ['<b>Sweezy Kinked</b>', 'Asymmetric price match', 'Sticky at kink $(Q_0, P_0)$', 'Rigid $P_0$', 'Rivals match price cuts, ignore hikes $\\implies$ vertical gap in $MR$.'],
])}

<div style="margin:10px 0;">
<svg id="ms-cournot" viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Cournot Reaction Functions -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Cournot Best-Response (Reaction) Functions</text>
    <line x1="36" y1="104" x2="294" y2="104" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="104" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- BR1(q2): q1 = (a-c)/2b - q2/2 -->
    <line x1="156" y1="104" x2="36" y2="26" stroke="#0284c7" stroke-width="2"/>
    <!-- BR2(q1): q2 = (a-c)/2b - q1/2 -->
    <line x1="36" y1="65" x2="276" y2="104" stroke="#dc2626" stroke-width="2"/>
    <!-- Cournot NE intersection -->
    <circle cx="116" cy="78" r="3.8" fill="#0f172a"/>
    <!-- Stackelberg point on BR2 -->
    <circle cx="156" cy="84" r="3.5" fill="#16a34a"/>
    <text x="122" y="72" font-size="8.5" font-weight="700" fill="#0f172a">Cournot NE</text>
    <text x="162" y="81" font-size="8.5" font-weight="700" fill="#166534">Stackelberg</text>
    <text x="58" y="38" font-size="8.5" font-weight="700" fill="#0284c7">BR₁(q₂)</text>
    <text x="236" y="94" font-size="8.5" font-weight="700" fill="#dc2626">BR₂(q₁)</text>
    <text x="296" y="108" font-size="8.5" fill="#334155">q₁</text>
    <text x="26" y="30" font-size="8.5" fill="#334155">q₂</text>
  </g>
  <!-- Right: Asymmetric Cournot Formula Box -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="316" height="124" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Asymmetric N-Firm Cournot Shortcut</text>
    <text x="16" y="40" font-size="9.2" fill="#0f172a">Given P = a − bQ with distinct MCs c₁, c₂, …, cₙ:</text>
    <text x="16" y="60" font-size="9.5" font-weight="700" fill="#0369a1">• Equilibrium Price: P* = (a + Σcᵢ) / (n + 1)</text>
    <text x="16" y="78" font-size="9.5" font-weight="700" fill="#166534">• Firm i Output: qᵢ* = (P* − cᵢ) / b</text>
    <text x="16" y="96" font-size="9" fill="#475569">• Check qᵢ* ≥ 0! If cᵢ &gt; P*, drop firm i and resolve.</text>
    <text x="16" y="114" font-size="8.8" font-weight="700" fill="#be123c">• Output ranking: Q(Bert) &gt; Q(Stack) &gt; Q(Cour) &gt; Q(Mon)</text>
  </g>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="ms-comp-strip" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0369a1">Oligopoly Output &amp; Price Ranking (Symmetric Linear Demand, Constant MC = c)</text>
  <rect x="24" y="34" width="144" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48"/><text x="96" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#9f1239">Monopoly / Cartel</text><text x="96" y="67" text-anchor="middle" font-size="8.2" fill="#881337">Lowest Q · Highest P</text>
  <text x="180" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">&lt;</text>
  <rect x="192" y="34" width="144" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="264" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Cournot (n=2)</text><text x="264" y="67" text-anchor="middle" font-size="8.2" fill="#78350f">Q = 2/3 Q(PC)</text>
  <text x="348" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">&lt;</text>
  <rect x="360" y="34" width="144" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="432" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">Stackelberg (n=2)</text><text x="432" y="67" text-anchor="middle" font-size="8.2" fill="#0c4a6e">Q = 3/4 Q(PC)</text>
  <text x="516" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">&lt;</text>
  <rect x="528" y="34" width="128" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="592" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">Bertrand / PC</text><text x="592" y="67" text-anchor="middle" font-size="8.2" fill="#14532d">P = c · Highest Q</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Lerner Index for Isoelastic Demand (JAM EN 2025 Q56)',
  'A profit-maximizing monopolist faces the demand curve $P^2 Q = 7$. Find the Lerner Index $L = (P - MC)/P$.',
  'Rewrite $Q = 7 P^{-2}$, so own-price elasticity is $e_D = -2 \\implies |e_D| = 2$.<br/>At profit maximization, $L = \\frac{P - MC}{P} = \\frac{1}{|e_D|} = \\frac{1}{2} =$ <b>0.5</b>.')}

${ex('2. Third-Degree Price Discrimination Output (JAM EN 2025 Q47)',
  'A monopolist sells to Buyer A ($P = 50 - 5Q_A$) and Buyer B ($P = 100 - 10Q_B$) with cost $C = 90 + 20Q$. Find profit-maximizing output for Buyer B.',
  'Constant marginal cost $MC = 20$. For Buyer B, $MR_B = 100 - 20Q_B$.<br/>Set $MR_B = MC$: $100 - 20Q_B = 20 \\implies 20Q_B = 80 \\implies Q_B^* =$ <b>4</b>.')}

${ex('3. Six-Firm Symmetric Cournot Equilibrium (JAM EN 2024 Q55)',
  'An industry has $n = 6$ Cournot firms with constant $MC = 20$ and inverse demand $P = 230 - Q$. Find the Cournot–Nash market price.',
  'Using the symmetric $n$-firm formula with $a = 230, b = 1, c = 20, n = 6$:<br/>$P^* = \\frac{a + nc}{n + 1} = \\frac{230 + 6(20)}{6 + 1} = \\frac{350}{7} =$ <b>50</b> (and $q_i^* = 30$, $Q^* = 180$).')}

${ex('4. Change in Producer Surplus (JAM EN 2024 Q59)',
  'Given supply curve $p = 10 + x + 0.1x^2$, find the change in producer surplus when market price rises from $30$ to $70$.',
  'Find quantities: at $p = 30$, $0.1x^2 + x - 20 = 0 \\implies x_1 = 10$; at $p = 70$, $0.1x^2 + x - 60 = 0 \\implies x_2 = 20$.<br/>$\\Delta PS = (p_2 x_2 - p_1 x_1) - \\int_{10}^{20} (10 + x + 0.1x^2)\\,dx = (1400 - 300) - \\left[10x + 0.5x^2 + \\frac{0.1}{3}x^3\\right]_{10}^{20}$<br/>$= 1100 - \\left(100 + 150 + \\frac{700}{3}\\right) = 850 - 233.33 \\approx$ <b>616.67</b> (rounds to <b>617</b>).')}

${ex('5. Tax Incidence on Firms (JAM EN 2024 Q28)',
  'If $e_D = -1/5$ and $e_S = 2/5$, find the incidence (share) of a unit tax borne by the firms (sellers).',
  'Seller share $= \\frac{|e_D|}{|e_D| + e_S} = \\frac{1/5}{1/5 + 2/5} = \\mathbf{\\frac{1}{3}}$ (buyers bear the remaining $2/3$ because demand is more inelastic).')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'Monopoly has <b>no supply curve</b> and NEVER produces in the inelastic region ($|e_D| < 1$) when $MC \\ge 0$.',
  'In <b>monopolistic competition</b>, long-run equilibrium has $P = ATC$ on the <i>falling</i> branch of $ATC$ (NOT at min $ATC$!), creating excess capacity.',
  'In 1st-degree PD, $DWL = 0$ and $CS = 0$; in 2nd-degree PD, every buyer buying the same quantity pays the same price; in 3rd-degree PD, charge more to the lower-$|e_D|$ group.',
  'For asymmetric $n$-firm Cournot with $P = a - bQ$: $P^* = (a + \\sum c_i)/(n+1)$ and $q_i^* = (P^* - c_i)/b$.',
  'For tax incidence, the <b>more inelastic</b> side bears the larger share; DWL is proportional to $t^2$.',
])}
{{CTA}}`
