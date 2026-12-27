import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Closed-Economy Models & Business Cycles: Classical vs Keynesian dichotomy, Keynesian Cross & all multipliers (spending, tax, balanced budget, proportional tax), IS-LM derivation, slopes, shifts, fiscal vs monetary policy effectiveness, crowding out, liquidity trap, and classical range.',
  refs: ['N. Gregory Mankiw — Macroeconomics', 'Dornbusch, Fischer & Startz — Macroeconomics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Business cycles, Classical vs Keynesian schools (Say law, money neutrality, wage-price flexibility), Keynesian Cross & multipliers (expenditure, lump-sum tax, transfer, balanced budget, proportional income tax), paradox of thrift, IS curve derivation/slope/shifts, LM curve derivation/slope/shifts, simultaneous IS-LM equilibrium, crowding out, monetary vs fiscal effectiveness, liquidity trap & classical range',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '23 (10 MCQ · 4 MSQ · 9 NAT)'],
  ['Weightage', 'Highest-yield Macroeconomics chapter (~8–10% of JAM EN)'],
  ['Top Subtopics', 'IS-LM Algebra & Policy (12) · Keynesian Cross & Multipliers (8) · Classical vs Keynesian (3)'],
  ['Frequent Traps', 'Tax multiplier is negative (−c/(1−c)) · Balanced budget multiplier with proportional tax < 1 · IS slope dr/dY vs dY/dr'],
])}

${MAP('Big-Picture Concept Map — Closed-Economy Keynesian & IS–LM Framework', `<svg id="ce-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ce-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="16" width="152" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="84" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Goods Market (IS)</text>
  <text x="84" y="51" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Y = C(Y−T) + I(i) + G</text>
  <text x="84" y="63" text-anchor="middle" font-size="8.6" fill="#0369a1">Downward sloping (I = S)</text>

  <rect x="8" y="82" width="152" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="84" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Money Market (LM)</text>
  <text x="84" y="117" text-anchor="middle" font-size="8.8" fill="#78350f">M/P = kY − hi</text>
  <text x="84" y="129" text-anchor="middle" font-size="8.6" fill="#92400e">Upward sloping (Mˢ = Mᵈ)</text>

  <line x1="160" y1="43" x2="196" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#ce-arr)"/>
  <line x1="160" y1="109" x2="196" y2="86" stroke="#475569" stroke-width="1.4" marker-end="url(#ce-arr)"/>

  <rect x="200" y="30" width="154" height="88" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="277" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">IS–LM Equilibrium</text>
  <text x="277" y="69" text-anchor="middle" font-size="9" fill="#14532d">Joint (Y*, i*) solution</text>
  <text x="277" y="85" text-anchor="middle" font-size="9" fill="#14532d">ΔG ↑ ⇒ Y↑, i↑ (Crowd out)</text>
  <text x="277" y="101" text-anchor="middle" font-size="9" fill="#14532d">ΔM ↑ ⇒ Y↑, i↓ (I ↑)</text>

  <line x1="354" y1="58" x2="386" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#ce-arr)"/>
  <line x1="354" y1="90" x2="386" y2="106" stroke="#475569" stroke-width="1.4" marker-end="url(#ce-arr)"/>

  <rect x="390" y="16" width="136" height="54" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="458" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Liquidity Trap</text>
  <text x="458" y="50" text-anchor="middle" font-size="8.6" fill="#881337">Flat LM (h → ∞)</text>
  <text x="458" y="63" text-anchor="middle" font-size="8.6" fill="#be123c">Fiscal Max · Mon = 0</text>

  <rect x="390" y="82" width="136" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="458" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Classical Range</text>
  <text x="458" y="116" text-anchor="middle" font-size="8.6" fill="#4c1d95">Vertical LM (h = 0)</text>
  <text x="458" y="129" text-anchor="middle" font-size="8.6" fill="#5b21b6">Mon Max · 100% Crowd Out</text>

  <line x1="526" y1="74" x2="548" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#ce-arr)"/>

  <rect x="552" y="30" width="120" height="88" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="612" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">AD Derivation</text>
  <text x="612" y="72" text-anchor="middle" font-size="8.8" fill="#334155">P ↓ ⇒ M/P ↑</text>
  <text x="612" y="88" text-anchor="middle" font-size="8.8" fill="#334155">LM shifts right</text>
  <text x="612" y="104" text-anchor="middle" font-size="8.8" fill="#334155">⇒ Y ↑ (Down AD)</text>
</svg>`, 'Simultaneous goods-market (IS) and money-market (LM) equilibrium, extreme policy regimes, and AD curve derivation.')}

<h3 data-sec="1. Classical vs Keynesian Schools">1. Business Cycles: Classical vs Keynesian Schools</h3>
${VS(
  'Classical Macroeconomic School',
  ['<b>Flexible wages &amp; prices</b> keep the economy at full-employment output $Y_f$ (vertical AS curve).', '<b>Say\'s Law:</b> Supply creates its own demand; interest rate equates saving and investment.', '<b>Classical Dichotomy &amp; Money Neutrality:</b> Money supply $M$ changes only nominal variables ($P, W$), leaving real $Y, r, N$ unchanged.', '<b>Policy:</b> Laissez-faire; fiscal expansion causes 100% crowding out.'],
  'Keynesian Macroeconomic School',
  ['<b>Sticky wages &amp; prices</b> in the short run (horizontal/upward AS); economy can settle below $Y_f$ with involuntary unemployment.', '<b>Effective Demand Principle:</b> Aggregate demand drives output $Y$.', '<b>Money is non-neutral</b> in the short run; liquidity preference makes $M^d$ depend on $i$.', '<b>Policy:</b> Active counter-cyclical fiscal &amp; monetary intervention stabilizes business cycles.']
)}

<h3 data-sec="2. Keynesian Cross & Master Multiplier Table">2. Keynesian Cross &amp; All Multipliers</h3>
${C('With $C = C_0 + c(Y - T)$, $T = T_0 + tY$, $I = I_0$, $G = G_0$, equilibrium $Y = C + I + G$ gives autonomous spending $A_0 = C_0 - cT_0 + I_0 + G_0$ and $Y^* = \\alpha_G A_0$.')}

${MATRIX(['Multiplier Type', 'Lump-Sum Tax ($t = 0$)', 'Proportional Tax ($T = T_0 + tY$)', 'Key JAM EN Note'], [
  ['<b>Govt / Autonomous ($\\frac{\\Delta Y}{\\Delta G}$)</b>', '$\\frac{1}{1 - c}$', '$\\frac{1}{1 - c(1 - t)}$', 'Income tax $t$ acts as an <b>automatic stabilizer</b> (lowers multiplier!).'],
  ['<b>Lump-Sum Tax ($\\frac{\\Delta Y}{\\Delta T_0}$)</b>', '$\\frac{-c}{1 - c}$', '$\\frac{-c}{1 - c(1 - t)}$', 'Smaller in magnitude than $\\alpha_G$ by 1 (when $t = 0$).'],
  ['<b>Transfer ($\\frac{\\Delta Y}{\\Delta TR}$)</b>', '$\\frac{+c}{1 - c}$', '$\\frac{+c}{1 - c(1 - t)}$', 'Equal in magnitude, opposite in sign to tax multiplier.'],
  ['<b>Balanced Budget ($\\Delta G = \\Delta T_0$)</b>', '$\\frac{1 - c}{1 - c} = \\mathbf{1}$', '$\\frac{1 - c}{1 - c(1 - t)} < 1$', 'Haavelmo Theorem: $= 1$ ONLY when taxes are purely lump-sum ($t=0$)!'],
  ['<b>Open Economy ($M = M_0 + mY$)</b>', '$\\frac{1}{1 - c + m}$', '$\\frac{1}{1 - c(1 - t) + m}$', 'Marginal propensity to import $m$ is an extra leakage.'],
])}

${key('<b>Paradox of Thrift:</b> If households autonomously save more ($C_0 \\downarrow$), aggregate demand drops, lowering equilibrium $Y^*$ so that total realized saving $S = I_0$ stays <b>unchanged</b> (or falls if $I$ depends on $Y$).')}

<h3 data-sec="3. IS & LM Curves: Algebra, Slopes & Shifts">3. IS–LM Equations, Slopes &amp; Shifts</h3>
${bento(
  span(6, F('IS Curve (Goods Market)', '$Y = \\alpha_G(\\bar A - b\\,i) \\iff i = \\frac{\\bar A}{b} - \\frac{1}{\\alpha_G b} Y$', 'Slope $\\frac{di}{dY} = -\\frac{1}{\\alpha_G b} < 0$; steeper if $b$ or $\\alpha_G$ is small')),
  span(6, F('LM Curve (Money Market)', '$\\frac{M}{P} = kY - hi \\iff i = \\frac{k}{h}Y - \\frac{1}{h}\\frac{M}{P}$', 'Slope $\\frac{di}{dY} = \\frac{k}{h} > 0$; steeper if $h$ is small (classical)')),
  span(12, F('IS–LM Policy Multipliers (Exact)', '$\\frac{dY}{dG} = \\frac{\\alpha_G}{1 + \\frac{\\alpha_G b k}{h}} < \\alpha_G \\quad;\\quad \\frac{dY}{d(M/P)} = \\frac{\\alpha_G b / h}{1 + \\frac{\\alpha_G b k}{h}}$', 'Fiscal multiplier is reduced by the <b>crowding-out term</b> $\\alpha_G b k / h$'))
)}

<div style="margin:10px 0;">
<svg id="ce-islm" viewBox="0 0 680 154" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Fiscal Expansion & Crowding Out -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Fiscal Expansion (G ↑): IS Right ⇒ Y ↑, i ↑</text>
    <line x1="36" y1="112" x2="294" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- LM -->
    <line x1="54" y1="104" x2="274" y2="30" stroke="#d97706" stroke-width="2"/>
    <!-- IS0 & IS1 -->
    <line x1="56" y1="34" x2="220" y2="106" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="112" y1="28" x2="276" y2="100" stroke="#0284c7" stroke-width="2" stroke-dasharray="4,2"/>
    <!-- Equilibrium points -->
    <circle cx="144" cy="73" r="3.4" fill="#0f172a"/>
    <circle cx="182" cy="60" r="3.4" fill="#dc2626"/>
    <!-- Guides -->
    <line x1="144" y1="73" x2="144" y2="112" stroke="#64748b" stroke-width="1" stroke-dasharray="2,2"/>
    <line x1="182" y1="60" x2="182" y2="112" stroke="#dc2626" stroke-width="1" stroke-dasharray="2,2"/>
    <text x="276" y="34" font-size="8.5" font-weight="700" fill="#d97706">LM</text>
    <text x="222" y="106" font-size="8.5" font-weight="700" fill="#0284c7">IS₀</text>
    <text x="278" y="100" font-size="8.5" font-weight="700" fill="#0284c7">IS₁</text>
    <text x="144" y="124" text-anchor="middle" font-size="8.2" fill="#334155">Y₀</text>
    <text x="182" y="124" text-anchor="middle" font-size="8.2" font-weight="700" fill="#dc2626">Y₁</text>
    <text x="26" y="30" font-size="8.5" fill="#334155">i</text>
    <text x="296" y="116" font-size="8.5" fill="#334155">Y</text>
  </g>
  <!-- Right: Monetary Expansion -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="316" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Monetary Expansion (M ↑): LM Right ⇒ Y ↑, i ↓</text>
    <line x1="36" y1="112" x2="294" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- IS -->
    <line x1="60" y1="30" x2="264" y2="106" stroke="#0284c7" stroke-width="2"/>
    <!-- LM0 & LM1 -->
    <line x1="54" y1="98" x2="224" y2="28" stroke="#d97706" stroke-width="1.8"/>
    <line x1="110" y1="104" x2="280" y2="34" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,2"/>
    <circle cx="144" cy="61" r="3.4" fill="#0f172a"/>
    <circle cx="182" cy="75" r="3.4" fill="#16a34a"/>
    <line x1="144" y1="61" x2="144" y2="112" stroke="#64748b" stroke-width="1" stroke-dasharray="2,2"/>
    <line x1="182" y1="75" x2="182" y2="112" stroke="#16a34a" stroke-width="1" stroke-dasharray="2,2"/>
    <text x="266" y="106" font-size="8.5" font-weight="700" fill="#0284c7">IS</text>
    <text x="226" y="34" font-size="8.5" font-weight="700" fill="#d97706">LM₀</text>
    <text x="280" y="42" font-size="8.5" font-weight="700" fill="#16a34a">LM₁</text>
    <text x="144" y="124" text-anchor="middle" font-size="8.2" fill="#334155">Y₀</text>
    <text x="182" y="124" text-anchor="middle" font-size="8.2" font-weight="700" fill="#166534">Y₁</text>
    <text x="26" y="30" font-size="8.5" fill="#334155">i</text>
    <text x="296" y="116" font-size="8.5" fill="#334155">Y</text>
  </g>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="ce-traps" viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Policy Effectiveness Matrix Across Extreme IS–LM Cases</text>
  <rect x="24" y="34" width="200" height="62" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
  <text x="124" y="50" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">Liquidity Trap (h → ∞, Flat LM)</text>
  <text x="124" y="66" text-anchor="middle" font-size="8.5" fill="#881337">Monetary Policy: COMPLETELY INEFFECTIVE</text>
  <text x="124" y="82" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Fiscal Policy: MAX EFFECT (0 crowding out)</text>

  <rect x="240" y="34" width="200" height="62" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="340" y="50" text-anchor="middle" font-size="9.2" font-weight="700" fill="#5b21b6">Classical Range (h = 0, Vertical LM)</text>
  <text x="340" y="66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Monetary Policy: MAX EFFECTIVENESS</text>
  <text x="340" y="82" text-anchor="middle" font-size="8.5" fill="#be123c">Fiscal Policy: 0 EFFECT (100% crowd out)</text>

  <rect x="456" y="34" width="200" height="62" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="556" y="50" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">Vertical IS (b = 0, Inelastic I)</text>
  <text x="556" y="66" text-anchor="middle" font-size="8.5" fill="#be123c">Monetary Policy: 0 EFFECT on Y (i ↓ only)</text>
  <text x="556" y="82" text-anchor="middle" font-size="8.5" font-weight="700" fill="#166534">Fiscal Policy: FULL MULTIPLIER EFFECT</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="ce-diseq" viewBox="0 0 680 100" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="88" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Off-Curve Disequilibrium Rules (High-Yield MCQ/MSQ)</text>
  <text x="26" y="44" font-size="9" fill="#0f172a">• <b>Right of / Above IS:</b> Excess Supply of Goods (ESG: Y &gt; AD, I &lt; S) ⇒ Output Y falls.</text>
  <text x="26" y="62" font-size="9" fill="#0f172a">• <b>Left of / Below IS:</b> Excess Demand for Goods (EDG: Y &lt; AD, I &gt; S) ⇒ Output Y rises.</text>
  <text x="26" y="80" font-size="9" fill="#0f172a">• <b>Right of / Below LM:</b> Excess Demand for Money (EDM: Mᵈ &gt; Mˢ) ⇒ Interest rate i rises.  <b>Left/Above LM:</b> ESM ⇒ i falls.</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Private Saving in a Closed Economy (JAM EN 2025 Q59)',
  'Given $Y = 5000$, $G = 1000$, $T = 1000$, and $C = 250 + 0.75(Y - T)$. Find private saving $S_p$.',
  'Disposable income $Y_d = Y - T = 5000 - 1000 = 4000$.<br/>Consumption $C = 250 + 0.75(4000) = 250 + 3000 = 3250$.<br/>Private saving: $S_p = Y_d - C = 4000 - 3250 =$ <b>750</b>.')}

${ex('2. Equilibrium Consumption with Proportional Tax (JAM EN 2024 Q50)',
  'Given $C = 250 + 0.25Y_d$, $I_0 = 100$, $G_0 = 50$, and income tax rate $t = 20\\%$. Find equilibrium consumption $C^*$.',
  'Here $Y_d = (1 - 0.20)Y = 0.8Y$, so $C = 250 + 0.25(0.8Y) = 250 + 0.2Y$.<br/>Equilibrium: $Y = (250 + 0.2Y) + 100 + 50 = 400 + 0.2Y \\implies 0.8Y = 400 \\implies Y^* = 500$.<br/>Consumption: $C^* = 250 + 0.2(500) =$ <b>350</b>.')}

${ex('3. Slope of the IS Curve (JAM EN 2024 Q04)',
  'Given $C = 2 + 0.5Y$, $G = 3$, and $I = 4 - 0.5r$. Find the slope of the IS curve ($dr/dY$).',
  'Equilibrium: $Y = 2 + 0.5Y + 3 + 4 - 0.5r \\implies 0.5Y = 9 - 0.5r \\implies r = 18 - Y$.<br/>Slope of IS curve: $\\frac{dr}{dY} =$ <b>−1</b>.')}

${ex('4. Simultaneous IS–LM Equilibrium (JAM EN 2026 Q33)',
  'Goods: $C = 20 + 0.75(Y - T)$, $T = -40 + 0.2Y$, $I = 240 - 8i$, $G = 300$. Money: $M^d = 0.2Y - 15i$, $M^s = 200$. Find equilibrium $(Y^*, i^*)$.',
  '<b>IS:</b> $Y - T = 0.8Y + 40 \\implies C = 20 + 0.6Y + 30 = 50 + 0.6Y$.<br/>$Y = 50 + 0.6Y + 240 - 8i + 300 \\implies 0.4Y = 590 - 8i \\implies Y = 1475 - 20i$.<br/><b>LM:</b> $0.2Y - 15i = 200 \\implies Y = 1000 + 75i$.<br/><b>Equate:</b> $1475 - 20i = 1000 + 75i \\implies 95i = 475 \\implies$ <b>$i^* = 5$</b> and <b>$Y^* = 1375$</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>IS Shocks (JAM EN 2025 Q34):</b> Changes in $G$, $T$, autonomous $C_0$, autonomous $I_0$, or consumer/business confidence shift IS; changes in $M$ or $P$ shift LM (NOT IS!).',
  'In a <b>liquidity trap</b>, LM is horizontal: $\\Delta M$ has zero impact on $i$ or $Y$; fiscal policy has <b>zero crowding out</b>.',
  'With proportional income tax $t$, multiplier is $\\frac{1}{1 - c(1-t)}$ and balanced-budget multiplier is strictly <b>less than 1</b>.',
  'Always check whether the IS slope question asks for $\\frac{dr}{dY} = -\\frac{1}{\\alpha_G b}$ (standard $(Y, r)$ axes).',
  'In Classical theory, AS is vertical, money is neutral, and interest rate clears saving &amp; investment (not money market).',
])}
{{CTA}}`
