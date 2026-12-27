import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Public Goods & Market Failure: negative/positive externalities, Pigouvian taxes & subsidies, Coase theorem bargaining range, pure public goods vs club/common/private goods, Samuelson condition (ΣMRS = MRT), Lindahl pricing & free-rider problem, and asymmetric information (adverse selection, Akerlof lemons, moral hazard, signaling & screening).',
  refs: ['Hal R. Varian — Intermediate Microeconomics', 'Joseph E. Stiglitz — Economics of the Public Sector', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Sources of market failure, negative & positive production/consumption externalities, Pigouvian tax & subsidy, Coase theorem & property-rights bargaining, 4-way classification of goods (rivalry vs excludability), pure public goods & Samuelson condition, free-rider problem & Lindahl equilibrium, tragedy of the commons, asymmetric information (adverse selection, Akerlof lemons, moral hazard, Spence signaling, Rothschild-Stiglitz screening)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '10 (4 MCQ · 3 MSQ · 3 NAT)'],
  ['Weightage', 'High-scoring applied Micro unit (~4–5% of JAM EN)'],
  ['Top Subtopics', 'Externalities & Public Goods (8) · Asymmetric Information (2)'],
  ['Frequent Traps', 'Coase bargaining bounds · Pigouvian tax = MEC at Q* (not Qp) · Vertical vs horizontal summation for public goods'],
])}

${MAP('Big-Picture Concept Map — Sources of Market Failure & Remedies', `<svg id="mf-map" viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="mf-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="124" height="66" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="70" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">Market Failure</text>
  <text x="70" y="81" text-anchor="middle" font-size="9" fill="#881337">Competitive Eq ≠</text>
  <text x="70" y="96" text-anchor="middle" font-size="9" fill="#881337">Pareto Efficient</text>

  <line x1="132" y1="56" x2="162" y2="34" stroke="#475569" stroke-width="1.4" marker-end="url(#mf-arr)"/>
  <line x1="132" y1="75" x2="162" y2="75" stroke="#475569" stroke-width="1.4" marker-end="url(#mf-arr)"/>
  <line x1="132" y1="94" x2="162" y2="116" stroke="#475569" stroke-width="1.4" marker-end="url(#mf-arr)"/>

  <rect x="166" y="10" width="234" height="38" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="283" y="26" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">1. Externalities (MSC ≠ MPC / MSB ≠ MPB)</text>
  <text x="283" y="40" text-anchor="middle" font-size="8.5" fill="#0c4a6e">Negative (overproduction) · Positive (underproduction)</text>

  <rect x="166" y="56" width="234" height="38" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="283" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">2. Public Goods &amp; Common Resources</text>
  <text x="283" y="86" text-anchor="middle" font-size="8.5" fill="#14532d">Non-rival &amp; Non-excludable · Free-Rider · ΣMRS = MRT</text>

  <rect x="166" y="102" width="234" height="38" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="283" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">3. Asymmetric Information</text>
  <text x="283" y="132" text-anchor="middle" font-size="8.5" fill="#4c1d95">Adverse Selection (pre) · Moral Hazard (post)</text>

  <line x1="400" y1="29" x2="430" y2="29" stroke="#475569" stroke-width="1.4" marker-end="url(#mf-arr)"/>
  <line x1="400" y1="75" x2="430" y2="75" stroke="#475569" stroke-width="1.4" marker-end="url(#mf-arr)"/>
  <line x1="400" y1="121" x2="430" y2="121" stroke="#475569" stroke-width="1.4" marker-end="url(#mf-arr)"/>

  <rect x="434" y="10" width="238" height="38" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="553" y="26" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Pigouvian Tax/Subsidy · Coase Bargaining</text>
  <text x="553" y="40" text-anchor="middle" font-size="8.5" fill="#78350f">t* = MEC(Q*) · Cap-and-Trade Permits</text>

  <rect x="434" y="56" width="238" height="38" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="553" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Public Provision · Lindahl Pricing</text>
  <text x="553" y="86" text-anchor="middle" font-size="8.5" fill="#78350f">Vertical demand sum · Property rights</text>

  <rect x="434" y="102" width="238" height="38" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="553" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Signaling · Screening · Deductibles</text>
  <text x="553" y="132" text-anchor="middle" font-size="8.5" fill="#78350f">Warranties · Co-pays · Incentive contracts</text>
</svg>`, 'Three core pillars of market failure (plus market power / missing markets) paired with their exact economic remedies.')}

<h3 data-sec="1. Externalities, Pigouvian Taxes & Coase Theorem">1. Externalities, Pigouvian Taxes &amp; Coase Theorem</h3>
${C('An <b>externality</b> arises when one agent\'s production or consumption directly affects another\'s utility or cost outside the price mechanism. Private markets equate $MPB = MPC$, whereas social efficiency requires $MSB = MSC$.')}

${bento(
  span(6, F('Social Cost &amp; Benefit Identities', '$MSC = MPC + MEC \\quad;\\quad MSB = MPB + MEB$', 'Negative prod. ext: $MSC > MPC$; Pos. cons. ext: $MSB > MPB$')),
  span(6, F('Optimal Pigouvian Tax / Subsidy', '$t^* = MEC(Q^*) \\quad;\\quad s^* = MEB(Q^*)$', 'Evaluated at the <b>socially optimal</b> output $Q^*$!'))
)}

<div style="margin:10px 0;">
<svg id="mf-ext" viewBox="0 0 680 154" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Negative Production Externality -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">Negative Production Externality (Overproduction)</text>
    <line x1="36" y1="112" x2="296" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- DWL triangle -->
    <polygon points="154,60 202,75 202,42" fill="rgba(225,29,72,0.22)"/>
    <!-- Demand (MPB=MSB) -->
    <line x1="48" y1="28" x2="278" y2="100" stroke="#0284c7" stroke-width="2"/>
    <!-- MPC (Supply) -->
    <line x1="48" y1="106" x2="264" y2="62" stroke="#16a34a" stroke-width="1.8"/>
    <!-- MSC -->
    <line x1="48" y1="86" x2="246" y2="30" stroke="#dc2626" stroke-width="2"/>
    <!-- Guides -->
    <line x1="154" y1="60" x2="154" y2="112" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,2"/>
    <line x1="202" y1="75" x2="202" y2="112" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="3,2"/>
    <circle cx="154" cy="60" r="3.4" fill="#dc2626"/>
    <circle cx="202" cy="75" r="3.4" fill="#16a34a"/>
    <text x="250" y="34" font-size="8.5" font-weight="700" fill="#dc2626">MSC</text>
    <text x="268" y="64" font-size="8.5" font-weight="700" fill="#16a34a">MPC</text>
    <text x="278" y="96" font-size="8.5" font-weight="700" fill="#0284c7">D=MSB</text>
    <text x="184" y="59" text-anchor="middle" font-size="8" font-weight="700" fill="#9f1239">DWL</text>
    <text x="154" y="124" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">Q*</text>
    <text x="202" y="124" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Qp</text>
  </g>
  <!-- Right: Positive Consumption Externality -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="316" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Positive Consumption Externality (Underconsumption)</text>
    <line x1="36" y1="112" x2="294" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- DWL triangle -->
    <polygon points="148,78 148,46 196,64" fill="rgba(22,163,74,0.20)"/>
    <!-- Supply (MPC=MSC) -->
    <line x1="48" y1="106" x2="266" y2="44" stroke="#dc2626" stroke-width="1.8"/>
    <!-- MPB -->
    <line x1="48" y1="48" x2="244" y2="106" stroke="#0284c7" stroke-width="1.8"/>
    <!-- MSB -->
    <line x1="74" y1="26" x2="282" y2="90" stroke="#16a34a" stroke-width="2"/>
    <line x1="148" y1="78" x2="148" y2="112" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="3,2"/>
    <line x1="196" y1="64" x2="196" y2="112" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="3,2"/>
    <circle cx="148" cy="78" r="3.4" fill="#0284c7"/>
    <circle cx="196" cy="64" r="3.4" fill="#16a34a"/>
    <text x="270" y="45" font-size="8.5" font-weight="700" fill="#dc2626">MSC</text>
    <text x="276" y="84" font-size="8.5" font-weight="700" fill="#16a34a">MSB</text>
    <text x="246" y="104" font-size="8.5" font-weight="700" fill="#0284c7">MPB</text>
    <text x="166" y="67" text-anchor="middle" font-size="8" font-weight="700" fill="#166534">DWL</text>
    <text x="148" y="124" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0284c7">Qp</text>
    <text x="196" y="124" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Q*</text>
  </g>
</svg>
</div>

${DEF('Coase Theorem (1960)', 'If property rights are <b>clearly defined</b> and <b>transaction costs are zero</b>, private bargaining reaches the <b>socially efficient outcome $Q^*$</b> regardless of who initially holds the property rights (though the initial assignment changes the <i>distribution of wealth</i>).')}

${key('<b>Coase Bargaining Payment Bounds (JAM EN 2026 Q20):</b> Under a negative production externality when the <b>polluter holds property rights</b>, to induce the polluter to cut one unit of output, the affected party\'s payment $p$ must exceed the polluter\'s lost private surplus ($MPB - MPC$) and be below the affected party\'s avoided harm ($MSC - MPC = MEC$):<br/><b>$MPB - MPC \\le p \\le MSC - MPC$</b>.')}

<h3 data-sec="2. Public Goods, Four-Way Taxonomy & Samuelson Rule">2. Classification of Goods &amp; Pure Public Goods</h3>
${MATRIX(['', '<b>Excludable</b> (can block non-payers)', '<b>Non-Excludable</b> (cannot block non-payers)'], [
  ['<b>Rival</b><br/>(one person\'s use reduces another\'s)', '<b>Private Goods</b><br/>Food, clothing, cars (market efficient)', '<b>Common Resources</b><br/>Fisheries, groundwater, grazing commons<br/><i>→ Tragedy of the Commons (overuse)</i>'],
  ['<b>Non-Rival</b><br/>(MC of extra user = 0)', '<b>Club / Toll Goods</b><br/>Cable TV, toll bridges, cinemas<br/><i>→ Artificially scarce if P &gt; 0</i>', '<b>Pure Public Goods</b><br/>National defense, street lights, clean air<br/><i>→ Free-Rider Problem (underprovision)</i>'],
])}

${bento(
  span(6, F('Samuelson Efficiency Condition', '$\\sum_{i=1}^n \\mathrm{MRS}^i_{G,X} = \\mathrm{MRT}_{G,X} = MC_G$', 'Vertical sum of individual marginal benefits = MC')),
  span(6, F('Private vs Public Demand Sum', 'Private: $Q = \\sum q_i(P)$ (Horizontal) &nbsp;|&nbsp; Public: $P = \\sum P_i(G)$ (Vertical)', 'Lindahl equilibrium sets personalized tax shares $t_i = MB_i(G^*)$'))
)}

<div style="margin:10px 0;">
<svg id="mf-pub" viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="12" y="8" width="656" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Vertical Summation of Marginal Benefits for a Pure Public Good (Samuelson Rule)</text>
  <line x1="66" y1="104" x2="360" y2="104" stroke="#475569" stroke-width="1.2"/>
  <line x1="66" y1="104" x2="66" y2="32" stroke="#475569" stroke-width="1.2"/>
  <!-- MB1 -->
  <line x1="66" y1="68" x2="260" y2="104" stroke="#0284c7" stroke-width="1.6"/>
  <!-- MB2 -->
  <line x1="66" y1="80" x2="260" y2="104" stroke="#7c3aed" stroke-width="1.6"/>
  <!-- Sum MB = MB1 + MB2 -->
  <line x1="66" y1="44" x2="260" y2="104" stroke="#16a34a" stroke-width="2.2"/>
  <!-- MC -->
  <line x1="66" y1="74" x2="336" y2="74" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="163" y1="74" x2="163" y2="104" stroke="#0f172a" stroke-width="1.1" stroke-dasharray="3,2"/>
  <circle cx="163" cy="74" r="3.6" fill="#0f172a"/>
  <text x="163" y="116" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">G*</text>
  <text x="340" y="77" font-size="8.5" font-weight="700" fill="#dc2626">MC</text>
  <text x="115" y="54" font-size="8.5" font-weight="700" fill="#166534">ΣMB</text>
  <text x="118" y="88" font-size="8" fill="#0284c7">MB₁</text>
  <text x="84" y="96" font-size="8" fill="#7c3aed">MB₂</text>
  <!-- Summary text on right -->
  <text x="388" y="52" font-size="9.2" font-weight="700" fill="#0f172a">Why Markets Underprovide Public Goods:</text>
  <text x="388" y="70" font-size="8.8" fill="#334155">• Each consumer enjoys the SAME quantity G*.</text>
  <text x="388" y="86" font-size="8.8" fill="#334155">• Private provision equates MBᵢ = MC ⇒ Gp &lt; G*.</text>
  <text x="388" y="102" font-size="8.8" fill="#be123c">• Free-riding: incentive to understate true MBᵢ!</text>
</svg>
</div>

<h3 data-sec="3. Asymmetric Information (Adverse Selection & Moral Hazard)">3. Asymmetric Information</h3>
${VS(
  'Adverse Selection (Hidden Type — Pre-Contractual)',
  ['One party knows a <b>private characteristic</b> before signing (e.g., car quality, health risk).', '<b>Akerlof Market for Lemons (1970):</b> Buyers pay average quality price $\\implies$ high-quality sellers exit $\\implies$ market unravels to only lemons!', '<b>Remedies:</b> <b>Signaling</b> (informed party moves first — Spence education model, warranties) and <b>Screening</b> (uninformed party offers menu — Rothschild–Stiglitz insurance contracts).'],
  'Moral Hazard (Hidden Action — Post-Contractual)',
  ['One party takes an <b>unobservable action</b> after signing (e.g., insured driver drives recklessly; worker shirks).', '<b>Principal–Agent Problem:</b> Agent\'s effort isn\'t directly observed by Principal.', '<b>Remedies:</b> Deductibles, co-payments, efficiency wages, performance bonuses, stock options, and monitoring.']
)}

${trap('<b>Spence Signaling Condition:</b> Education works as a valid separating signal ONLY IF the <b>single-crossing property</b> holds: acquiring education is strictly <i>less costly</i> for high-ability workers than for low-ability workers ($c_H < c_L$), even if education adds zero productivity!')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Socially Efficient Price Under Negative Externality (JAM EN 2026 Q54)',
  'Supply ($MPC$): $P = 15 + 0.08Q$; Demand ($MSB$): $P = 40 - 0.15Q$; Marginal External Cost $MEC = 0.06Q$. Find the socially efficient equilibrium price.',
  'Compute $MSC = MPC + MEC = 15 + (0.08 + 0.06)Q = 15 + 0.14Q$.<br/>Equate $MSC = MSB$: $15 + 0.14Q^* = 40 - 0.15Q^* \\implies 0.29Q^* = 25 \\implies Q^* = 86.207$.<br/>Socially efficient price: $P^* = 40 - 0.15(86.207) = 40 - 12.93 =$ <b>27.07</b>.')}

${ex('2. Net Positive &amp; Negative Externalities Across Firms (JAM EN 2023 Q53)',
  'Every unit produced by X creates a benefit of ₹700 for Y and a cost of ₹300 for Z. Firm X has $C(Q_X) = 2Q_X^2 + 10$ and market price $P = 1600$. Find $Q_{\\text{social}} - Q_{\\text{private}}$.',
  '$MPC = 4Q_X$. Private optimum: $4Q_p = 1600 \\implies Q_p = 400$.<br/>Net external benefit per unit $= 700 - 300 = +400 \\implies MSB = 1600 + 400 = 2000$.<br/>Social optimum: $4Q_s = 2000 \\implies Q_s = 500$. Difference: $500 - 400 =$ <b>100</b>.')}

${ex('3. Pigouvian Tax on River Pollution (JAM EN 2021 Q18)',
  'An upstream mill has $TB = 120Q - Q^2$, $TC = 20Q$, and environmental damage $EC = Q^2$. Find the optimal per-unit Pigouvian tax $t$.',
  '$MB = 120 - 2Q$, $MPC = 20$, $MEC = 2Q \\implies MSC = 20 + 2Q$.<br/>Social optimum: $120 - 2Q^* = 20 + 2Q^* \\implies 4Q^* = 100 \\implies Q^* = 25$.<br/>Optimal Pigouvian tax: $t^* = MEC(Q^*) = 2(25) =$ <b>50</b>.')}

${ex('4. Vaccine Price Ceiling + Per-Unit Subsidy Cost (JAM EN 2021 Q52)',
  'Supply $q_s = 14 + 5p$, Demand $q_d = 329 - 5p$. Government imposes a ceiling $p_c = 25$ and subsidizes sellers to eliminate shortage. Find total government subsidy expenditure.',
  'At ceiling $p_c = 25$, quantity demanded is $q_d = 329 - 5(25) = 204$.<br/>To induce sellers to supply $q_s = 204$: $14 + 5p_s = 204 \\implies 5p_s = 190 \\implies p_s = 38$.<br/>Per-unit subsidy $= p_s - p_c = 38 - 25 = 13$. Total cost $= 13 \\times 204 =$ <b>₹2,652</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'Four classic causes of market failure: <b>Externalities</b>, <b>Public Goods</b>, <b>Asymmetric Information</b>, and <b>Market Power</b> (monopoly/oligopoly).',
  'Negative externality $\\implies Q_p > Q^*$ (overproduction, impose Pigouvian tax $t^* = MEC(Q^*)$); Positive externality $\\implies Q_p < Q^*$ (underproduction, give subsidy $s^* = MEB(Q^*)$).',
  'Pure public good = <b>non-rival AND non-excludable</b>; Samuelson condition sums <b>vertically</b> ($\\sum MRS_i = MRT$).',
  'Adverse selection = hidden <b>type</b> (pre-contractual: lemons, signaling, screening); Moral hazard = hidden <b>action</b> (post-contractual: deductibles, monitoring).',
  'Coase theorem requires <b>zero transaction costs</b> and well-defined property rights; initial rights affect wealth distribution, NOT efficiency.',
])}
{{CTA}}`
