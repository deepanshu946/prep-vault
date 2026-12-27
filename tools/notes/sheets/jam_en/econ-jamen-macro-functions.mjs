import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Behavioural & Technological Macro Functions: Keynesian Absolute Income Hypothesis, Kuznets puzzle, Duesenberry Relative Income, Fisher 2-Period Intertemporal Choice, Modigliani Life-Cycle Hypothesis, Friedman Permanent Income, Investment (PV, MEC, Tobin q, Accelerator), Money Demand (QTM, Keynesian Liquidity Preference, Baumol-Tobin), and Aggregate Labor Market.',
  refs: ['N. Gregory Mankiw — Macroeconomics', 'Richard T. Froyen — Macroeconomics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Absolute Income Hypothesis (MPC, APC), Kuznets puzzle, Relative Income Hypothesis (ratchet effect), Fisher 2-period intertemporal consumption & Euler equation, Life-Cycle Hypothesis (Modigliani), Permanent Income Hypothesis (Friedman), present value & perpetuity, MEC vs MEI, Tobin q, Accelerator model, Quantity Theory of Money (MV=PY), Keynesian money demand (transactions, precautionary, speculative), Baumol-Tobin square-root law, aggregate production & labor market equilibrium',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '10 (3 MCQ · 2 MSQ · 5 NAT)'],
  ['Weightage', 'High-scoring numerical + theory unit (~4–5% of JAM EN)'],
  ['Top Subtopics', 'Investment, Money Demand & Labor Market (6) · Consumption Theories (4)'],
  ['Frequent Traps', 'APC > MPC when C₀ > 0 · Perpetuity PV = C/r · Life-cycle working vs total lifespan · Baumol-Tobin elasticity = 0.5'],
])}

${MAP('Big-Picture Concept Map — Core Macroeconomic Functions', `<svg id="mf2-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="mf2-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="154" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="85" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">1. Consumption C</text>
  <text x="85" y="60" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Keynes AIH (APC &gt; MPC)</text>
  <text x="85" y="76" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Fisher 2-Period Euler</text>
  <text x="85" y="92" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Modigliani Life-Cycle</text>
  <text x="85" y="108" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Friedman Permanent Inc</text>

  <line x1="162" y1="74" x2="180" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#mf2-arr)"/>

  <rect x="184" y="20" width="150" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="259" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">2. Investment I</text>
  <text x="259" y="60" text-anchor="middle" font-size="8.8" fill="#14532d">PV &amp; Perpetuity (C/r)</text>
  <text x="259" y="76" text-anchor="middle" font-size="8.8" fill="#14532d">MEC vs Interest Rate r</text>
  <text x="259" y="92" text-anchor="middle" font-size="8.8" fill="#14532d">Tobin's q (&gt; 1 ⇒ Invest)</text>
  <text x="259" y="108" text-anchor="middle" font-size="8.8" fill="#14532d">Accelerator: I = v·ΔY</text>

  <line x1="334" y1="74" x2="352" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#mf2-arr)"/>

  <rect x="356" y="20" width="152" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="432" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">3. Money Demand Mᵈ</text>
  <text x="432" y="60" text-anchor="middle" font-size="8.8" fill="#78350f">Classical QTM: MV = PY</text>
  <text x="432" y="76" text-anchor="middle" font-size="8.8" fill="#78350f">Keynes: L(Y, i) Motives</text>
  <text x="432" y="92" text-anchor="middle" font-size="8.8" fill="#78350f">Baumol–Tobin √(bY/2i)</text>
  <text x="432" y="108" text-anchor="middle" font-size="8.8" fill="#78350f">Tobin Portfolio Risk</text>

  <line x1="508" y1="74" x2="526" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#mf2-arr)"/>

  <rect x="530" y="20" width="142" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="601" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">4. Production &amp; Labor</text>
  <text x="601" y="60" text-anchor="middle" font-size="8.8" fill="#4c1d95">Aggregate Y = F(K, N)</text>
  <text x="601" y="76" text-anchor="middle" font-size="8.8" fill="#4c1d95">Labor Demand: MP(N)=w</text>
  <text x="601" y="92" text-anchor="middle" font-size="8.8" fill="#4c1d95">Labor Supply: Nˢ(w)</text>
  <text x="601" y="108" text-anchor="middle" font-size="8.8" fill="#4c1d95">Equilibrium Real Wage</text>
</svg>`, 'Four building-block behavioral and technological equations underlying all modern macroeconomic models.')}

<h3 data-sec="1. Theories of the Consumption Function">1. Theories of the Consumption Function</h3>
${C('Keynes\'s <b>Absolute Income Hypothesis (AIH)</b> models $C = C_0 + c Y_d$ ($C_0 > 0$, $0 < c < 1$). Here $MPC = c$, $APC = \\frac{C_0}{Y_d} + c > MPC$, and $APC$ <b>falls</b> as $Y_d$ rises. <b>Kuznets\' Puzzle</b> observed that while $APC$ falls in short-run cross-sections, long-run aggregate $APC$ is nearly <b>constant</b> ($\approx 0.9$).')}

${MATRIX(['Theory (Author)', 'Core Equation', 'Resolution of Kuznets Puzzle / Key Result'], [
  ['<b>Absolute Income</b><br/>(Keynes, 1936)', '$C = C_0 + cY_d$, $0 < c < 1$', 'Short-run $APC > MPC$ and $APC$ declines with $Y_d$; predicts secular stagnation if $C_0$ didn\'t shift up.'],
  ['<b>Relative Income</b><br/>(Duesenberry, 1949)', '$C_t = f(Y_t, Y_{\\text{peak}}, \\bar Y_{\\text{peers}})$', '<b>Demonstration effect</b> (keeping up with neighbors) + <b>Ratchet effect</b> (consumption resists falling in recessions).'],
  ['<b>Intertemporal Choice</b><br/>(Irving Fisher)', '$c_1 + \\frac{c_2}{1+r} = y_1 + \\frac{y_2}{1+r}$', 'Euler equation: $\\frac{u\'(c_1)}{u\'(c_2)} = \\frac{1+r}{1+\\theta}$. Consumption depends on lifetime PV wealth, not just current $y_1$.'],
  ['<b>Life-Cycle (LCH)</b><br/>(Modigliani &amp; Brumberg)', '$C = \\frac{W + R\\cdot Y}{T}$ ($r = 0$)', 'Agents smooth consumption over lifespan $T$ ($R$ working years): save in working years, dissave in retirement.'],
  ['<b>Permanent Income</b><br/>(Friedman, 1957)', '$C_P = k(r, w, u)\\,Y_P$<br/>$Y = Y_P + Y_T$', 'Transitory income $Y_T$ is mostly saved ($MPC_T \\approx 0$); long-run $APC = MPC_P = k$ is constant!'],
])}

<div style="margin:10px 0;">
<svg id="mf2-cons" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: SR vs LR Consumption (Kuznets) -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Kuznets Puzzle: Short-Run vs Long-Run C(Y)</text>
    <line x1="34" y1="108" x2="294" y2="108" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="108" x2="34" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- 45-degree line -->
    <line x1="34" y1="108" x2="246" y2="26" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
    <!-- Long-run C = kY through origin -->
    <line x1="34" y1="108" x2="274" y2="34" stroke="#16a34a" stroke-width="2.2"/>
    <!-- Short-run C curves -->
    <line x1="34" y1="88" x2="210" y2="54" stroke="#0284c7" stroke-width="1.7"/>
    <line x1="34" y1="68" x2="274" y2="28" stroke="#0284c7" stroke-width="1.7"/>
    <text x="276" y="42" font-size="8.5" font-weight="700" fill="#166534">LR C = kY</text>
    <text x="212" y="64" font-size="8.5" font-weight="700" fill="#0284c7">SR C₁</text>
    <text x="268" y="25" font-size="8.5" font-weight="700" fill="#0284c7">SR C₂</text>
    <text x="296" y="112" font-size="8.5" fill="#334155">Y</text>
    <text x="24" y="32" font-size="8.5" fill="#334155">C</text>
    <text x="160" y="122" text-anchor="middle" font-size="8.2" fill="#475569">SR curve shifts up over time as wealth/Yₚ grows</text>
  </g>
  <!-- Right: Life-Cycle Consumption Smoothing -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="316" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Modigliani Life-Cycle Smoothing (r = 0)</text>
    <line x1="32" y1="106" x2="294" y2="106" stroke="#475569" stroke-width="1.2"/>
    <line x1="32" y1="106" x2="32" y2="26" stroke="#475569" stroke-width="1.2"/>
    <!-- Income hump (starts working, retires) -->
    <path d="M52,106 Q130,22 208,106" fill="rgba(22,163,74,0.12)" stroke="#16a34a" stroke-width="2"/>
    <!-- Flat Consumption line -->
    <line x1="52" y1="68" x2="278" y2="68" stroke="#7c3aed" stroke-width="2.2"/>
    <line x1="208" y1="68" x2="208" y2="106" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,2"/>
    <text x="130" y="54" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Saving (+)</text>
    <text x="244" y="90" text-anchor="middle" font-size="8.5" font-weight="700" fill="#be123c">Dissaving</text>
    <text x="282" y="66" font-size="8.5" font-weight="700" fill="#7c3aed">C*</text>
    <text x="52" y="118" text-anchor="middle" font-size="8" fill="#334155">Start</text>
    <text x="208" y="118" text-anchor="middle" font-size="8" fill="#334155">Retire</text>
    <text x="278" y="118" text-anchor="middle" font-size="8" fill="#334155">Death</text>
  </g>
</svg>
</div>

<h3 data-sec="2. Investment Theories & Present Value">2. Investment Functions &amp; Discounting</h3>
${bento(
  span(6, F('Present Value &amp; Perpetuity', '$PV = \\sum_{t=1}^T \\frac{CF_t}{(1+r)^t} \\quad;\\quad PV_{\\text{perpetuity}} = \\frac{CF}{r}$', 'Consol bond price $P_B = \\text{Coupon}/i$ (inverse to $i$!)')),
  span(6, F('Marginal Efficiency of Capital (MEC)', 'Discount rate $m$ where $P_K = \\sum \\frac{R_t}{(1+m)^t}$', 'Invest iff $MEC > r$ (downward-sloping $I(r)$)')),
  span(6, F("Tobin's q Ratio", '$q = \\frac{\\text{Market Value of Installed Capital}}{\\text{Replacement Cost of Capital}}$', 'Invest if $q > 1$; disinvest if $q < 1$')),
  span(6, F('Simple Accelerator Model', '$I_t = K_t - K_{t-1} = v\\,(Y_t - Y_{t-1})$', 'Investment depends on the <i>change</i> in output $\\Delta Y$'))
)}

<h3 data-sec="3. Money Demand: QTM, Keynesian & Baumol–Tobin">3. Money Demand Theories</h3>
${bento(
  span(6, F('Quantity Theory of Money (Fisher)', '$M \\cdot V = P \\cdot Y \\implies V = \\frac{PY}{M}$', 'Cambridge cash-balance form: $M^d = k P Y$ ($k = 1/V$)')),
  span(6, F('Keynesian Liquidity Preference', '$\\frac{M^d}{P} = L(Y, i) = kY - hi \\quad (k, h > 0)$', 'Real money demand rises with $Y$, falls with nominal $i$')),
  span(12, F('Baumol–Tobin Inventory Model (Square-Root Law)', '$\\frac{M^d}{P} = \\sqrt{\\frac{b\\,Y}{2i}} \\implies \\eta_Y = +\\frac{1}{2},\\quad \\eta_i = -\\frac{1}{2}$', 'Economies of scale in cash holding ($b$ = brokerage fee per trip)'))
)}

<div style="margin:10px 0;">
<svg id="mf2-money" viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Keynesian Money Demand & Liquidity Trap -->
  <g transform="translate(15,8)">
    <rect x="0" y="0" width="320" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Keynesian Money Demand &amp; Liquidity Trap</text>
    <line x1="34" y1="98" x2="294" y2="98" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="98" x2="34" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- L(Y, i) curve flattening into liquidity trap -->
    <path d="M72,30 Q108,82 174,86 L284,86" fill="none" stroke="#d97706" stroke-width="2.2"/>
    <!-- Vertical Money Supply -->
    <line x1="126" y1="26" x2="126" y2="98" stroke="#0284c7" stroke-width="1.8"/>
    <text x="130" y="38" font-size="8.5" font-weight="700" fill="#0284c7">Mˢ/P</text>
    <text x="232" y="80" text-anchor="middle" font-size="8.5" font-weight="700" fill="#be123c">Liquidity Trap (i min)</text>
    <text x="296" y="102" font-size="8.5" fill="#334155">M/P</text>
    <text x="26" y="30" font-size="8.5" fill="#334155">i</text>
  </g>
  <!-- Right: Aggregate Labor Market -->
  <g transform="translate(350,8)">
    <rect x="0" y="0" width="316" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Classical Aggregate Labor Market</text>
    <line x1="34" y1="98" x2="292" y2="98" stroke="#475569" stroke-width="1.2"/>
    <line x1="34" y1="98" x2="34" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- Labor Demand MP(N) -->
    <line x1="56" y1="30" x2="256" y2="92" stroke="#dc2626" stroke-width="2"/>
    <!-- Labor Supply -->
    <line x1="56" y1="90" x2="256" y2="32" stroke="#16a34a" stroke-width="2"/>
    <circle cx="156" cy="61" r="3.6" fill="#0f172a"/>
    <text x="166" y="64" font-size="8.5" font-weight="700" fill="#0f172a">(N*, w*)</text>
    <text x="260" y="92" font-size="8.5" font-weight="700" fill="#dc2626">Nᵈ = MP(N)</text>
    <text x="260" y="36" font-size="8.5" font-weight="700" fill="#166534">Nˢ(w)</text>
    <text x="294" y="102" font-size="8.5" fill="#334155">N</text>
    <text x="24" y="30" font-size="8.5" fill="#334155">W/P</text>
  </g>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="mf2-euler" viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Fisher 2-Period Intertemporal Euler Rule (Log Utility Shortcut)</text>
  <text x="340" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Max ln(c₁) + [1/(1+θ)] ln(c₂)  s.t.  c₁ + c₂/(1+r) = y₁ + y₂/(1+r)</text>
  <text x="340" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">⇒  c₂ / c₁ = (1 + r) / (1 + θ)   |   If r &gt; θ: c₂ &gt; c₁ (consumption grows); if r = θ: c₁ = c₂!</text>
  <text x="340" y="80" text-anchor="middle" font-size="8.5" fill="#475569">Closed form: c₁* = [(1+θ)/(2+θ)] · [y₁ + y₂/(1+r)]</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Present Value of a Perpetuity (JAM EN 2025 Q52)',
  'Find the present value of a perpetual cash flow of ₹250 per year discounted at $10\\%$ per annum.',
  '$PV = \\frac{CF}{r} = \\frac{250}{0.10} =$ <b>₹2,500</b>.')}

${ex('2. Velocity of Money from QTM (JAM EN 2025 Q49)',
  'An economy produces $100\\text{ kg}$ of rice sold at ₹100/kg. If money supply is ₹500, find velocity $V$.',
  'Nominal GDP $= P \\times Y = 100 \\times 100 = 10{,}000$.<br/>$V = \\frac{PY}{M} = \\frac{10{,}000}{500} =$ <b>20</b>.')}

${ex('3. Competitive Aggregate Labor Market Equilibrium (JAM EN 2021 Q58)',
  'Aggregate production function is $Y = 10N - 0.005N^2$ and labor supply is $N_s = 55 + 5w$. Find the equilibrium real wage $w$.',
  'Competitive labor demand equates $MP_N = w$: $\\frac{dY}{dN} = 10 - 0.01N = w \\implies N_d = 1000 - 100w$.<br/>Equate $N_d = N_s$: $1000 - 100w = 55 + 5w \\implies 105w = 945 \\implies w^* =$ <b>9</b>.')}

${ex('4. Modigliani Life-Cycle Consumption with Quadratic Income (JAM EN 2021 Q59)',
  'Individuals start earning and consuming at age 18, retire at 60, die at 90 ($r = 0$, no bequests). Income at age $t$ is $y(t) = 100t - t^2$. Find constant annual consumption $C$.',
  'Total consuming lifespan $= 90 - 18 = 72$ years.<br/>Lifetime income $= \\int_{18}^{60} (100t - t^2)\\,dt = \\left[50t^2 - \\frac{t^3}{3}\\right]_{18}^{60} = (180{,}000 - 72{,}000) - (16{,}200 - 1{,}944) = 108{,}000 - 14{,}256 = 93{,}744$.<br/>Annual consumption: $C = \\frac{93{,}744}{72} =$ <b>1,302</b>.')}

${ex('5. Two-Period Intertemporal Euler Ratio (JAM EN 2023 Q56 style)',
  'With $W = \\ln(c_t) + \\frac{1}{1+\\theta}\\ln(c_{t+1})$, if $r = 8\\%$ and subjective discount rate $\\theta = 5\\%$, find the optimal consumption ratio $c_{t+1}/c_t$.',
  'Euler equation: $\\frac{1/c_t}{\\frac{1}{1+\\theta}(1/c_{t+1})} = 1 + r \\implies \\frac{c_{t+1}}{c_t} = \\frac{1+r}{1+\\theta} = \\frac{1.08}{1.05} \\approx$ <b>1.03</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'Under Keynesian AIH ($C = C_0 + cY_d$, $C_0 > 0$), $APC > MPC$ and $APC$ falls as $Y_d$ increases; $MPC + MPS = 1$ and $APC + APS = 1$.',
  'Real money demand $M^d/P$ rises when real income $Y$ rises or nominal interest rate $i$ falls (and in Baumol–Tobin, rises when transaction cost $b$ rises).',
  'Perpetuity formula $PV = CF/r$ assumes first payment arrives at $t = 1$; bond prices move <b>inversely</b> with interest rates.',
  'In Fisher\'s 2-period log model, $c_2/c_1 = (1+r)/(1+\\theta)$; in Modigliani LCH ($r=0$), divide total lifetime income by total <i>consuming</i> years.',
  'In competitive labor markets, firms hire until $MP_N = W/P = w$.',
])}
{{CTA}}`
