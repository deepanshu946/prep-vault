import { bento, span, F, T, box } from '../../base.mjs'
import { DEF, STEPS, VS, PTS, MAP, PATTERN } from '../../blocks.mjs'
import { conceptMap, lpFeasibleFig, eoqSawtoothFig, eoqCostFig, forecastFig, pertCpmFig } from './figs/me-me-industrial-engineering.mjs'

const C = (s) => `<p class="lead">${s}</p>`
const trap = (h, b) => box('trap', 'Trap', `<b>${h}</b> ${b}`)
const ex = (t, q, a) => box('ex', t, `<p>${q}</p><p><b>Sol:</b> ${a}</p>`)

export const meta = {
  lede: 'Complete GATE ME cheatsheet for Industrial Engineering: forecasting, inventory control (EOQ/EPQ/MRP), linear programming & simplex, transportation, assignment, PERT/CPM, and M/M/1 queuing.',
  refs: ['Taha — Operations Research: An Introduction', 'Stevenson — Operations Management', 'Panneerselvam — Production and Operations Management'],
  scope: 'Forecasting, Inventory Control, PPC & MRP, Linear Programming, Transportation, Assignment, PERT & CPM, Queuing',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['Weightage', '39 PYQs (2010–2026) · 28 MCQ, 11 NAT'],
  ['Top Subtopics', 'Linear Programming (15), Forecasting (9), Inventory Control (7)'],
  ['Other Subtopics', 'Transportation (2), PERT/CPM (2), Queuing (2), Assignment (1), PPC (1)'],
])}

${MAP('Industrial Engineering Concept Map', conceptMap, 'Demand forecasting feeds PPC/MRP and inventory policies; LP, transportation, and assignment optimize allocation; PERT/CPM and queuing manage time and congestion.')}

<h3 data-sec="Demand Forecasting (9 PYQs)">1. Demand Forecasting (9 PYQs)</h3>
${C('Forecasting estimates future demand from past time-series data. Higher smoothing constant α tracks recent shifts faster but amplifies random noise; lower α gives smoother, slower-reacting forecasts.')}
${bento(
  span(6, F('Simple Moving Average (n-period)', '$F_t = \\frac{1}{n}\\sum_{i=1}^{n} D_{t-i}$', 'Equal weight $1/n$ to last $n$ periods')),
  span(6, F('Weighted Moving Average', '$F_t = \\sum_{i=1}^{n} w_i D_{t-i},\\quad \\sum w_i = 1$', 'Higher weight to recent demand')),
  span(6, F('Exponential Smoothing', '$F_t = F_{t-1} + \\alpha(D_{t-1} - F_{t-1})$', 'Equivalently $\\alpha D_{t-1} + (1-\\alpha)F_{t-1}$')),
  span(6, F('Equivalent Age / N-relation', '$\\alpha = \\frac{2}{N + 1}$', 'Matches average age of $N$-period MA')),
  span(6, F('Mean Forecast Error (Bias)', '$\\mathrm{MFE} = \\frac{1}{n}\\sum_{t=1}^{n}(D_t - F_t)$', 'Positive = under-forecasting on average')),
  span(6, F('Mean Absolute Deviation (MAD)', '$\\mathrm{MAD} = \\frac{1}{n}\\sum_{t=1}^{n}|D_t - F_t|$', 'Also $\\sigma \\approx 1.25\\,\\mathrm{MAD}$ (normal errors)')),
  span(6, F('Mean Squared Error (MSE)', '$\\mathrm{MSE} = \\frac{1}{n}\\sum_{t=1}^{n}(D_t - F_t)^2$', 'Penalizes large errors heavily')),
  span(6, F('Tracking Signal (TS)', '$\\mathrm{TS} = \\frac{\\sum (D_t - F_t)}{\\mathrm{MAD}} = \\frac{\\mathrm{CFE}}{\\mathrm{MAD}}$', 'Check bias limits (typically $\\pm 4$ to $\\pm 6$)')),
)}
${MAP('Effect of Smoothing Constant α', forecastFig, 'Larger α (= 0.6) reacts quickly to rising demand; smaller α (= 0.2) lags behind trend but filters random spikes.')}
${trap('Sign of error $e_t$:', 'GATE uses $e_t = D_t - F_t$ (Actual minus Forecast). If sales are underestimated by 20 units, $D_{t-1} - F_{t-1} = +20$, so $F_t = F_{t-1} + 20\\alpha$.')}

<h3 data-sec="Inventory Control (7 PYQs)">2. Inventory Control (7 PYQs)</h3>
${C('Inventory models balance ordering/setup cost against holding cost. At EOQ ($Q^*$), annual ordering cost exactly equals annual holding cost, making total variable cost minimum and relatively flat near $Q^*$.')}
${bento(
  span(6, F('Economic Order Quantity (EOQ)', '$Q^* = \\sqrt{\\frac{2 D C_o}{C_h}}$', '$D$: annual demand, $C_o$: order cost, $C_h$: holding cost/unit/yr')),
  span(6, F('Min Annual Variable Cost', '$TC^* = \\sqrt{2 D C_o C_h}$', 'Ordering cost = Holding cost = $TC^*/2$')),
  span(6, F('Orders per Year & Cycle Time', '$N^* = \\frac{D}{Q^*},\\quad T^* = \\frac{Q^*}{D}$', 'Use consistent time units for $D$ and $C_h$')),
  span(6, F('Cost Sensitivity Ratio', '$\\frac{TC(Q)}{TC^*} = \\frac{1}{2}\\left(\\frac{Q}{Q^*} + \\frac{Q^*}{Q}\\right)$', 'If $Q = 1.25\\,Q^*$, cost rises only by $2.5\\%$')),
  span(6, F('EPQ (Finite Production Rate $p$)', '$Q^*_{\\mathrm{EPQ}} = \\sqrt{\\frac{2 D C_o}{C_h(1 - d/p)}}$', '$p > d$; max inventory $I_{\\max} = Q(1 - d/p)$')),
  span(6, F('Shortage / Backorder Model', '$Q^* = \\sqrt{\\frac{2DC_o}{C_h}} \\sqrt{\\frac{C_h + C_s}{C_s}}$', '$C_s$: shortage cost/unit/yr; $I_{\\max} = Q^* \\frac{C_s}{C_h+C_s}$')),
  span(6, F('Reorder Point (Constant Lead Time)', '$\\mathrm{ROP} = d \\cdot L + SS$', '$SS = z\\,\\sigma_{dL}$ for stochastic demand')),
  span(6, F('Total Cost with Purchase', '$TC = D\\,C + \\frac{D}{Q}C_o + \\frac{Q}{2}C_h$', 'Use when evaluating quantity discounts')),
)}
${bento(
  span(6, MAP('EOQ Sawtooth Cycle', eoqSawtoothFig, 'Inventory drops linearly at rate $D$; reorder triggered at ROP = $D \\cdot L$.')),
  span(6, MAP('EOQ Cost Trade-off', eoqCostFig, 'Total cost curve is flat near $Q^*$, where ordering cost intersects holding cost.')),
)}
${DEF('ABC Classification', 'Pareto-based control by annual consumption value ($D \\times \\text{unit cost}$): Class A (~70–80% value, ~10–15% items, tight control), Class B (moderate), Class C (~5–10% value, ~50%+ items, simple two-bin control).')}

<h3 data-sec="Production Planning, Control &amp; MRP (1 PYQ)">3. Production Planning, Control &amp; MRP (1 PYQ)</h3>
${C('PPC coordinates demand, capacity, and shop-floor execution. Material Requirements Planning (MRP) explodes the Master Production Schedule (MPS) using the Bill of Materials (BOM) to compute net component requirements.')}
${bento(
  span(12, F('MRP Net Requirement', '$\\mathrm{Net\\ Req.} = \\mathrm{Gross\\ Req.} - \\mathrm{On\\text{-}Hand\\ Inventory} - \\mathrm{Scheduled\\ Receipts}$', 'Multiply parent quantity by usage per parent across every BOM branch')),
)}
${PTS('Types of Inventory (Classic MCQ)', [
  'Raw materials, Work-in-Process (WIP), Finished goods, and MRO (Maintenance, Repair, Operations) supplies.',
  'Cycle stock, safety stock, pipeline (in-transit) stock, and anticipation stock.',
  'NOT inventory: machines, buildings, labor hours, or customer orders/backlogs.',
])}

<h3 data-sec="Linear Programming &amp; Simplex (15 PYQs)">4. Linear Programming &amp; Simplex (15 PYQs)</h3>
${C('Linear Programming (LP) optimizes a linear objective subject to linear equality/inequality constraints and non-negativity. The Fundamental Theorem guarantees that if a finite optimum exists, it occurs at a corner point (basic feasible solution) of the convex feasible region.')}
${bento(
  span(6, F('Standard Form (Simplex)', '$\\max Z = c^T x,\\quad Ax = b,\\; x \\ge 0$', 'Add slack ($+s$) for $\\le$, surplus ($-s$) + artificial ($+a$) for $\\ge$')),
  span(6, F('Basic Feasible Solutions (BFS)', '$\\text{Max BFS} = \\binom{n}{m}$', '$m$ equations, $n$ variables; $n-m$ set to $0$')),
  span(6, F('Duality: Primal ↔ Dual', '$\\max c^T x\\;(Ax\\le b) \\iff \\min b^T y\\;(A^T y\\ge c)$', 'At optimality, $Z_P^* = Z_D^*$ (strong duality)')),
  span(6, F('Complementary Slackness', '$y_i(b_i - A_i x) = 0,\\quad x_j(A^T_j y - c_j) = 0$', 'Slack constraint $\\implies$ zero shadow price')),
)}
${MAP('Graphical LP Feasible Region', lpFeasibleFig, 'Iso-profit line shifts outward until it touches the last corner point of the feasible polygon: Opt (45, 27.5).')}
${VS(
  { title: 'Special LP Cases', items: [
    'Alternate optima: objective parallel to a binding constraint edge.',
    'Unbounded: feasible region allows $Z \\to \\pm\\infty$ (no positive pivot ratio).',
    'Infeasible: no point satisfies all constraints (artificial variable $>0$ at end).',
    'Degenerate: tie in minimum ratio test $\\implies$ basic variable $= 0$.',
  ]},
  { title: 'Simplex Optimality Rules', items: [
    'Maximization: optimal when all $Z_j - C_j \\ge 0$ (no negative reduced cost).',
    'Minimization: optimal when all $Z_j - C_j \\le 0$.',
    'Entering variable: most negative $Z_j - C_j$ (for Max).',
    'Leaving variable: minimum non-negative ratio $b_i / a_{ik}$ ($a_{ik} > 0$).',
  ]},
)}
${trap('Shadow Price (Dual Variable):', 'If a constraint is non-binding (slack $>0$), its shadow price is strictly $0$. Changing its RHS within the feasibility range does not change $Z^*$.')}

<h3 data-sec="Transportation Problem (2 PYQs)">5. Transportation Problem (2 PYQs)</h3>
${C('A balanced transportation model has total supply equal to total demand ($\\sum s_i = \\sum d_j$). If unbalanced, add a dummy source or dummy destination with zero unit shipping cost.')}
${bento(
  span(6, F('Basic Cells (Non-degenerate)', '$N_{\\mathrm{alloc}} = m + n - 1$', '$m$ sources, $n$ destinations; else degenerate')),
  span(6, F('MODI Optimality Test', '$u_i + v_j = c_{ij}$ (occupied), $\\Delta_{ij} = c_{ij} - u_i - v_j$', 'Optimal (min) when all $\\Delta_{ij} \\ge 0$')),
)}
${PTS('Initial BFS Methods (Low → High Quality)', [
  'North-West Corner Method (NWCM): ignores costs; fastest but highest initial cost.',
  'Least Cost Method (LCM): greedily allocates to smallest $c_{ij}$.',
  'Vogel’s Approximation Method (VAM): uses row/column penalty (2nd min − min); usually closest to optimal.',
])}

<h3 data-sec="Assignment Problem (1 PYQ)">6. Assignment Problem (1 PYQ)</h3>
${C('The assignment problem is a special $n \\times n$ transportation problem with all supplies and demands equal to $1$. It is solved by the Hungarian method in $O(n^3)$.')}
${STEPS('Hungarian Method (Minimization)', [
  'Ensure square matrix (add dummy row/column with $0$ cost if unbalanced). For maximization, subtract all entries from the maximum entry.',
  'Row reduction: subtract each row’s minimum from every element in that row.',
  'Column reduction: subtract each column’s minimum from every element in that column.',
  'Cover all zeros with minimum number of straight lines $k$. If $k = n$, assign optimally on independent zeros.',
  'If $k < n$, let $m$ be the smallest uncovered entry: subtract $m$ from uncovered, add $m$ to doubly-covered intersections; repeat step 4.',
])}

<h3 data-sec="PERT and CPM (2 PYQs)">7. PERT and CPM (2 PYQs)</h3>
${C('CPM is deterministic (single time estimate, focus on time-cost crashing). PERT is probabilistic (three time estimates: optimistic $t_o$, most likely $t_m$, pessimistic $t_p$) using a Beta distribution.')}
${bento(
  span(6, F('PERT Expected Time', '$t_e = \\frac{t_o + 4 t_m + t_p}{6}$', 'Weighted average favoring $t_m$')),
  span(6, F('Activity Variance', '$\\sigma^2 = \\left(\\frac{t_p - t_o}{6}\\right)^2$', 'Project variance $\\sigma_P^2 = \\sum_{\\mathrm{CP}} \\sigma_i^2$')),
  span(6, F('Total Float (TF)', '$\\mathrm{TF} = \\mathrm{LS} - \\mathrm{ES} = \\mathrm{LF} - \\mathrm{EF}$', 'Zero float defines the Critical Path')),
  span(6, F('Free Float & Independent Float', '$\\mathrm{FF} = \\mathrm{ES}_j - \\mathrm{EF}_i,\\quad \\mathrm{IF} = \\max(0, \\mathrm{ES}_j - \\mathrm{LF}_i - t)$', '$\\mathrm{IF} \\le \\mathrm{FF} \\le \\mathrm{TF}$')),
  span(12, F('Crash Cost Slope', '$\\text{Slope} = \\frac{C_{\\mathrm{crash}} - C_{\\mathrm{normal}}}{T_{\\mathrm{normal}} - T_{\\mathrm{crash}}}$', 'Always crash the critical activity with the lowest cost slope first')),
)}
${MAP('Sample Network & Critical Path', pertCpmFig, 'Forward pass gives ES/EF; backward pass gives LS/LF. Path A → C → E has TF = 0 and duration 12.')}

<h3 data-sec="Queuing Theory — M/M/1 Model (2 PYQs)">8. Queuing Theory — M/M/1 Model (2 PYQs)</h3>
${C('For Poisson arrivals (rate $\\lambda$), exponential service (rate $\\mu$), single server, FCFS, and infinite capacity ($\\rho = \\lambda/\\mu < 1$ for steady state):')}
${bento(
  span(6, F('Traffic Intensity (Utilization)', '$\\rho = \\frac{\\lambda}{\\mu},\\quad P_0 = 1 - \\rho$', '$P_n = (1 - \\rho)\\rho^n$')),
  span(6, F('Avg Number in System ($L_s$)', '$L_s = \\frac{\\rho}{1 - \\rho} = \\frac{\\lambda}{\\mu - \\lambda}$', 'By Little’s law: $L_s = \\lambda W_s$')),
  span(6, F('Avg Number in Queue ($L_q$)', '$L_q = \\frac{\\rho^2}{1 - \\rho} = \\frac{\\lambda^2}{\\mu(\\mu - \\lambda)}$', 'Note $L_q = \\rho\\,L_s$')),
  span(6, F('Avg Time in System / Queue', '$W_s = \\frac{1}{\\mu - \\lambda},\\quad W_q = \\frac{\\lambda}{\\mu(\\mu - \\lambda)}$', '$W_s = W_q + \\frac{1}{\\mu}$')),
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('Exponential Smoothing (GATE ME 2022 S2 Q28)', 'An electric car manufacturer underestimated January sales by 20 units, while actual sales were 120 units. With $\\alpha = 0.2$, find the February forecast.', 'Underestimated by 20 means $D_{\\mathrm{Jan}} - F_{\\mathrm{Jan}} = +20 \\implies F_{\\mathrm{Jan}} = 100$. Therefore $F_{\\mathrm{Feb}} = F_{\\mathrm{Jan}} + \\alpha(D_{\\mathrm{Jan}} - F_{\\mathrm{Jan}}) = 100 + 0.2(20) = \\mathbf{104\\text{ units}}$.')}

${ex('EOQ Cost Sensitivity (GATE ME 2024 Q25)', 'Annual demand $D = 8000$ gears, $C_o = \\text{Rs. }300$/order, $C_h = \\text{Rs. }12$/month/gear. If the company orders $25\\%$ more than $Q^*$, by what percentage does total variable cost increase?', 'Use the dimensionless ratio: $\\frac{TC(Q)}{TC^*} = \\frac{1}{2}\\left(1.25 + \\frac{1}{1.25}\\right) = \\frac{1}{2}(1.25 + 0.80) = 1.025$. Cost increases by $\\mathbf{2.5\\%}$ (no need to compute $Q^*$!).')}

${ex('MRP Net Requirement (GATE ME 2022 S1 Q28)', 'One unit of product P requires 2 units of B and 4 units of A. Each B requires 6 units of A. If on-hand inventory of A is 50 units, how many additional units of A are needed to produce 10 units of P?', 'Total A per P $= 4 + 2 \\times 6 = 16$ units. For 10 units of P, gross requirement $= 160$. Net requirement $= 160 - 50 = \\mathbf{110\\text{ units}}$.')}

${ex('PERT Completion Probability', 'Critical path activities have means $4, 6, 5$ days and variances $1, 4, 4$. Find the probability of completing the project within 18 days (given $\\Phi(1) = 0.8413$).', 'Project mean $\\mu_P = 4 + 6 + 5 = 15$ days. Variance $\\sigma_P^2 = 1 + 4 + 4 = 9 \\implies \\sigma_P = 3$ days. $z = (18 - 15)/3 = 1.0 \\implies P(T \\le 18) = \\Phi(1) = \\mathbf{84.13\\%}$.')}

${ex('M/M/1 Queue Metrics', 'Customers arrive at a tool crib at $\\lambda = 6$/hr (Poisson) and are served at $\\mu = 10$/hr (exponential). Find $L_q$ and $W_q$.', '$\\rho = 6/10 = 0.6$. $L_q = \\frac{\\rho^2}{1 - \\rho} = \\frac{0.36}{0.4} = \\mathbf{0.9}$ workers. $W_q = \\frac{L_q}{\\lambda} = \\frac{0.9}{6} = 0.15\\text{ hr} = \\mathbf{9\\text{ min}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Must-Remember Checks Before Submitting', [
  'EOQ: convert $C_h$ from per-month to per-year before plugging into $\\sqrt{2DC_o/C_h}$.',
  'Forecasting: confirm error convention $e_t = D_t - F_t$ (under-forecast = positive error).',
  'Simplex: check whether the problem asks to maximize or minimize before reading $Z_j - C_j$ signs.',
  'Transportation: check if total supply equals total demand; add dummy row/column ($c_{ij}=0$) if unbalanced.',
  'PERT: sum variances (NOT standard deviations!) along the critical path only.',
  'Queuing: verify $\\lambda < \\mu$ for steady state; double-check queue ($L_q, W_q$) vs system ($L_s, W_s$).',
])}

{{CTA}}`
