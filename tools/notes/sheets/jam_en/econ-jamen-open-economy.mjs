import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Open-Economy Macroeconomics: nominal vs real exchange rates, PPP & UIP, Balance of Payments & Marshall–Lerner / J-curve, Mundell–Fleming (IS-LM-BP) under Floating & Fixed Exchange Rates, Impossible Trinity (Trilemma), country risk premium shocks, and Open-Economy AD–AS.',
  refs: ['N. Gregory Mankiw — Macroeconomics', 'Krugman, Obstfeld & Melitz — International Economics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Nominal vs real exchange rate, Purchasing Power Parity (PPP) & Big Mac index, Uncovered Interest Parity (UIP), Balance of Payments (Current + Capital/Financial + Reserves), Marshall-Lerner condition & J-curve, Mundell-Fleming model under floating vs fixed exchange rates, perfect vs imperfect capital mobility, Impossible Trinity, country risk premium shocks, AD-AS equilibrium',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '10 (2 MCQ · 5 MSQ · 3 NAT)'],
  ['Weightage', 'High-MSQ Macroeconomics chapter (~4–5% of JAM EN)'],
  ['Top Subtopics', 'Mundell–Fleming Policy Matrix (5) · Real Exchange Rate & Marshall–Lerner (3) · BoP & Parity (2)'],
  ['Frequent Traps', 'Floating = Monetary works, Fiscal fails · Fixed = Fiscal works, Monetary fails · Risk premium raises r AND Y under float!'],
])}

${MAP('Big-Picture Concept Map — Open-Economy Macroeconomics & Trilemma', `<svg id="oe-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="oe-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="144" height="100" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="80" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Exchange Rates</text>
  <text x="80" y="63" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Nominal E · Real ε</text>
  <text x="80" y="79" text-anchor="middle" font-size="8.8" fill="#0c4a6e">PPP: E = P / P*</text>
  <text x="80" y="95" text-anchor="middle" font-size="8.8" fill="#0c4a6e">UIP: i = i* + ΔEᵉ/E</text>
  <text x="80" y="111" text-anchor="middle" font-size="8.6" fill="#0369a1">Marshall–Lerner</text>

  <line x1="152" y1="74" x2="178" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#oe-arr)"/>

  <rect x="182" y="16" width="154" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="259" y="36" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Floating Rate (PCM)</text>
  <text x="259" y="51" text-anchor="middle" font-size="8.8" fill="#14532d">Monetary: EFFECTIVE</text>
  <text x="259" y="63" text-anchor="middle" font-size="8.8" fill="#be123c">Fiscal: 0 Effect (e ↑)</text>

  <rect x="182" y="82" width="154" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="259" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Fixed Rate (PCM)</text>
  <text x="259" y="117" text-anchor="middle" font-size="8.8" fill="#166534">Fiscal: EFFECTIVE</text>
  <text x="259" y="129" text-anchor="middle" font-size="8.8" fill="#be123c">Monetary: 0 Effect</text>

  <line x1="336" y1="43" x2="368" y2="66" stroke="#475569" stroke-width="1.4" marker-end="url(#oe-arr)"/>
  <line x1="336" y1="109" x2="368" y2="86" stroke="#475569" stroke-width="1.4" marker-end="url(#oe-arr)"/>

  <rect x="372" y="24" width="146" height="100" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="445" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Impossible Trinity</text>
  <text x="445" y="63" text-anchor="middle" font-size="8.8" fill="#4c1d95">Pick at most TWO:</text>
  <text x="445" y="79" text-anchor="middle" font-size="8.8" fill="#4c1d95">1. Fixed Exchange Rate</text>
  <text x="445" y="95" text-anchor="middle" font-size="8.8" fill="#4c1d95">2. Free Capital Flows</text>
  <text x="445" y="111" text-anchor="middle" font-size="8.8" fill="#4c1d95">3. Independent Mon Pol</text>

  <line x1="518" y1="74" x2="540" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#oe-arr)"/>

  <rect x="544" y="24" width="128" height="100" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="608" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">BoP &amp; AD–AS</text>
  <text x="608" y="63" text-anchor="middle" font-size="8.8" fill="#881337">CA + KA + ΔRes = 0</text>
  <text x="608" y="79" text-anchor="middle" font-size="8.8" fill="#881337">S − I = CA = NX</text>
  <text x="608" y="95" text-anchor="middle" font-size="8.8" fill="#881337">SRAS (up) · LRAS (vert)</text>
  <text x="608" y="111" text-anchor="middle" font-size="8.6" fill="#be123c">Risk Premium r=r*+θ</text>
</svg>`, 'Complete open-economy linkage from exchange rates and parity conditions to Mundell–Fleming policy effectiveness and the Trilemma.')}

<h3 data-sec="1. Exchange Rates, PPP, UIP & Marshall–Lerner">1. Exchange Rates, Parity &amp; Marshall–Lerner</h3>
${C('Always check the <b>exchange-rate convention</b> stated in the question! In Mankiw\'s Mundell–Fleming notation, $e$ = foreign currency per unit of domestic currency (so $e \\uparrow$ = domestic appreciation). In Indian BoP / quote notation, $E$ = ₹ per USD (so $E \\uparrow$ = Rupee depreciation).')}

${bento(
  span(6, F('Real Exchange Rate (Mankiw)', '$\\epsilon = \\frac{e \\cdot P}{P^*}$ (dom. goods per foreign good)', 'Real depreciation ($\\epsilon \\downarrow$) makes exports cheaper!')),
  span(6, F('Absolute &amp; Relative PPP', '$e = \\frac{P^*}{P} \\quad;\\quad \\frac{\\Delta e}{e} \\approx \\pi^* - \\pi$', 'Higher domestic inflation $\\implies$ currency depreciates')),
  span(6, F('Uncovered Interest Parity (UIP)', '$i \\approx i^* + \\frac{E^e - E}{E} + \\theta$', '$\\theta$ = country risk premium; $E$ = dom/foreign')),
  span(6, F('Marshall–Lerner Condition', '$|e_X| + |e_M| > 1$', 'Necessary for real depreciation to improve $NX$ (J-curve: worsens in SR, improves in LR)'))
)}

<h3 data-sec="2. Mundell–Fleming Model (Small Open Economy, PCM)">2. Mundell–Fleming Policy Matrix (Perfect Capital Mobility)</h3>
${C('In a small open economy with <b>perfect capital mobility (PCM)</b> and fixed prices, domestic interest rate equals the world rate: $r = r^*$. In $(Y, e)$ space (where $e \\uparrow$ = appreciation), <b>IS*</b> slopes downward ($e \\uparrow \\implies NX \\downarrow \\implies Y \\downarrow$) and <b>LM*</b> is <b>vertical</b> ($M/P = L(Y, r^*)$ pins down $Y$ independently of $e$!).')}

${MATRIX(['Policy / Shock', '<b>Floating Exchange Rate</b> (e adjusts, M fixed)', '<b>Fixed Exchange Rate</b> (e fixed, M adjusts)'], [
  ['<b>Fiscal Expansion</b><br/>($G \\uparrow$ or $T \\downarrow$)', 'IS* shifts right $\\implies e \\uparrow$ (appreciation) $\\implies NX \\downarrow$.<br/><b>Y UNCHANGED</b> (100% exchange-rate crowding out!).', 'IS* shifts right $\\implies$ upward pressure on $e \\implies$ CB buys forex ($M \\uparrow$, LM* shifts right).<br/><b>Y RISES STRONGLY!</b>'],
  ['<b>Monetary Expansion</b><br/>($M \\uparrow$)', 'LM* shifts right $\\implies e \\downarrow$ (depreciation) $\\implies NX \\uparrow$.<br/><b>Y RISES STRONGLY!</b>', 'LM* shifts right $\\implies$ downward pressure on $e \\implies$ CB sells forex ($M \\downarrow$ back).<br/><b>Y UNCHANGED</b> (loss of monetary autonomy!).'],
  ['<b>Trade Restriction</b><br/>(Tariff / Quota)', 'IS* shifts right $\\implies e \\uparrow$ (appreciation) $\\implies NX$ unchanged.<br/><b>Y UNCHANGED</b> (only shifts trade composition).', 'IS* shifts right $\\implies M \\uparrow$ (LM* shifts right).<br/><b>Y RISES</b> (beggar-thy-neighbor).'],
  ['<b>Risk Premium Rise</b><br/>($\\theta \\uparrow \\implies r = r^* + \\theta \\uparrow$)', '$I(r) \\downarrow$ (IS* left) AND $L(Y,r) \\downarrow$ (LM* right!).<br/><b>$e \\downarrow$ (depreciation), $r \\uparrow$, AND $Y \\uparrow$!</b>', 'LM* right &amp; IS* left push $e \\downarrow \\implies$ CB sells forex ($M \\downarrow$) to defend peg.<br/><b>$Y \\downarrow$, $r \\uparrow$, $e$ fixed.</b>'],
])}

<div style="margin:10px 0;">
<svg id="oe-mf" viewBox="0 0 680 154" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Floating Rate Fiscal vs Monetary -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="320" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Floating Rate (PCM): M ↑ Works, G ↑ Crowds Out</text>
    <line x1="36" y1="112" x2="294" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- Vertical LM*0 & LM*1 -->
    <line x1="138" y1="26" x2="138" y2="112" stroke="#d97706" stroke-width="2"/>
    <line x1="212" y1="26" x2="212" y2="112" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,2"/>
    <!-- IS*0 -->
    <line x1="62" y1="30" x2="274" y2="106" stroke="#0284c7" stroke-width="2"/>
    <!-- Points -->
    <circle cx="138" cy="57" r="3.4" fill="#0f172a"/>
    <circle cx="212" cy="84" r="3.4" fill="#16a34a"/>
    <text x="142" y="36" font-size="8.5" font-weight="700" fill="#d97706">LM*₀</text>
    <text x="216" y="36" font-size="8.5" font-weight="700" fill="#16a34a">LM*₁</text>
    <text x="276" y="106" font-size="8.5" font-weight="700" fill="#0284c7">IS*</text>
    <text x="138" y="124" text-anchor="middle" font-size="8.2" fill="#334155">Y₀</text>
    <text x="212" y="124" text-anchor="middle" font-size="8.2" font-weight="700" fill="#166534">Y₁ (M↑)</text>
    <text x="26" y="30" font-size="8.5" fill="#334155">e</text>
    <text x="296" y="116" font-size="8.5" fill="#334155">Y</text>
  </g>
  <!-- Right: Country Risk Premium Shock (JAM EN 2026 Q24) -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="316" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">Risk Premium Shock (θ ↑) Under Floating Rate</text>
    <line x1="36" y1="112" x2="294" y2="112" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <!-- LM*0 -> LM*1 right -->
    <line x1="134" y1="26" x2="134" y2="112" stroke="#d97706" stroke-width="1.8"/>
    <line x1="204" y1="26" x2="204" y2="112" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
    <!-- IS*0 -> IS*1 left -->
    <line x1="88" y1="28" x2="278" y2="96" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="50" y1="42" x2="240" y2="110" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
    <circle cx="134" cy="45" r="3.4" fill="#0f172a"/>
    <circle cx="204" cy="97" r="3.4" fill="#dc2626"/>
    <text x="138" y="36" font-size="8" fill="#d97706">LM*₀</text>
    <text x="208" y="36" font-size="8" font-weight="700" fill="#dc2626">LM*₁</text>
    <text x="242" y="108" font-size="8" font-weight="700" fill="#dc2626">IS*₁</text>
    <text x="134" y="124" text-anchor="middle" font-size="8.2" fill="#334155">Y₀</text>
    <text x="204" y="124" text-anchor="middle" font-size="8.2" font-weight="700" fill="#dc2626">Y₁ (Y↑, e↓)</text>
    <text x="26" y="30" font-size="8.5" fill="#334155">e</text>
    <text x="296" y="116" font-size="8.5" fill="#334155">Y</text>
  </g>
</svg>
</div>

<h3 data-sec="3. Imperfect Capital Mobility (BP Curve) & AD–AS">3. Imperfect Capital Mobility &amp; AD–AS Model</h3>
${VS(
  'Imperfect Capital Mobility (Upward-Sloping BP)',
  ['<b>BP steeper than LM (low mobility):</b> Fiscal expansion raises $i$ less than needed to offset import surge $\\implies$ BoP deficit! Under fixed rates, $M \\downarrow$ partially offsets $G \\uparrow$.', '<b>BP flatter than LM (high mobility):</b> Fiscal expansion causes BoP surplus $\\implies$ under fixed rates, $M \\uparrow$ reinforces $G \\uparrow$!', '<b>Zero mobility (vertical BP):</b> Only exchange rate or reserves clear trade; $CA = 0$ defines equilibrium.'],
  'Aggregate Demand & Aggregate Supply (AD–AS)',
  ['<b>AD slopes down</b> via Keynes interest-rate effect ($P \\downarrow \\implies M/P \\uparrow \\implies i \\downarrow \\implies I \\uparrow$), Pigou real-balance effect, and Mundell–Fleming exchange-rate effect.', '<b>SRAS slopes up</b> (sticky wages/prices, misperceptions); <b>LRAS is vertical</b> at natural output $Y_n$.', '<b>Stagflation:</b> Adverse supply shock (oil price spike) shifts SRAS left $\\implies P \\uparrow$ AND $Y \\downarrow$ simultaneously!']
)}

<div style="margin:10px 0;">
<svg id="oe-adas" viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: AD-AS Supply Shock -->
  <g transform="translate(15,8)">
    <rect x="0" y="0" width="320" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">AD–AS: Adverse Supply Shock (Stagflation)</text>
    <line x1="36" y1="98" x2="294" y2="98" stroke="#475569" stroke-width="1.2"/>
    <line x1="36" y1="98" x2="36" y2="24" stroke="#475569" stroke-width="1.2"/>
    <line x1="166" y1="24" x2="166" y2="98" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,2"/>
    <line x1="74" y1="30" x2="262" y2="92" stroke="#0284c7" stroke-width="2"/>
    <line x1="78" y1="92" x2="254" y2="32" stroke="#16a34a" stroke-width="1.8"/>
    <line x1="50" y1="74" x2="210" y2="24" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
    <circle cx="166" cy="61" r="3.2" fill="#0f172a"/>
    <circle cx="131" cy="49" r="3.4" fill="#dc2626"/>
    <text x="170" y="34" font-size="8" fill="#64748b">LRAS</text>
    <text x="264" y="92" font-size="8.2" font-weight="700" fill="#0284c7">AD</text>
    <text x="256" y="36" font-size="8.2" font-weight="700" fill="#16a34a">SRAS₀</text>
    <text x="212" y="32" font-size="8.2" font-weight="700" fill="#dc2626">SRAS₁</text>
    <text x="166" y="110" text-anchor="middle" font-size="8" fill="#334155">Yn</text>
    <text x="131" y="110" text-anchor="middle" font-size="8" font-weight="700" fill="#dc2626">Y₁</text>
    <text x="26" y="30" font-size="8.5" fill="#334155">P</text>
  </g>
  <!-- Right: BoP Deficit Adjustment -->
  <g transform="translate(350,8)">
    <rect x="0" y="0" width="316" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">BoP Deficit (CA + KA &lt; 0) Under Both Regimes</text>
    <text x="16" y="39" font-size="8.9" fill="#0f172a">• <b>Fixed Rate:</b> Central bank sells foreign reserves</text>
    <text x="24" y="53" font-size="8.9" fill="#78350f">(Official Reserves ↓) &amp; domestic money supply M ↓.</text>
    <text x="16" y="73" font-size="8.9" fill="#0f172a">• <b>Floating Rate:</b> Excess demand for forex causes</text>
    <text x="24" y="87" font-size="8.9" fill="#166534">domestic currency to DEPRECIATE (reserves unchanged).</text>
    <text x="16" y="105" font-size="8.5" font-weight="700" fill="#be123c">Identity: CA + KA + Official Settlements (ΔRes) ≡ 0</text>
  </g>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="oe-trilemma" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Real-World Trilemma Benchmarks (Quick Reference)</text>
  <text x="26" y="44" font-size="9" fill="#0f172a">• <b>USA / UK / Japan:</b> Free capital flows + Independent monetary policy ⇒ <b>Floating exchange rate</b>.</text>
  <text x="26" y="61" font-size="9" fill="#0f172a">• <b>Hong Kong / Eurozone:</b> Free capital flows + Fixed exchange rate ⇒ <b>No independent monetary policy</b>.</text>
  <text x="26" y="78" font-size="9" fill="#0f172a">• <b>China (historically):</b> Fixed/managed exchange rate + Independent monetary policy ⇒ <b>Capital controls</b>.</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Zero Real Cost of Foreign Borrowing (JAM EN 2024 Q44)',
  'An Indian firm borrows USD 300 at $12\\%$ p.a. when $E_0 = ₹70/\\text{USD}$. Assuming zero inflation in both countries, at what year-end exchange rate $E_1$ is the real cost of borrowing zero?',
  'Principal borrowed in rupees $= 300 \\times 70 = ₹21{,}000$.<br/>Dollar repayment after 1 year $= 300 \\times 1.12 = \\text{USD } 336$.<br/>For zero real cost, rupee repayment must equal ₹21,000: $336 \\times E_1 = 21{,}000 \\implies E_1 = \\frac{21{,}000}{336} = \\frac{70}{1.12} =$ <b>₹62.50/USD</b> (Rupee appreciates!).')}

${ex('2. Small Open Economy Current Account Balance (JAM EN 2021 Q46)',
  'Given desired saving $S^d = 10 + 100r^w$ and desired investment $I^d = 15 - 100r^w$. If world real interest rate $r^w = 3\\%$, find the equilibrium Current Account Balance (CAB).',
  'Substitute $r^w = 0.03$: $S^d = 10 + 100(0.03) = 13$; $I^d = 15 - 100(0.03) = 12$.<br/>$\\mathrm{CAB} = NX = S^d - I^d = 13 - 12 =$ <b>+1</b> (current account surplus).')}

${ex('3. Risk Premium Shock in Floating Mundell–Fleming (JAM EN 2026 Q24)',
  'In a small open economy with floating exchange rate, downward IS* and vertical LM*, suppose the country risk premium $\\theta$ increases. What happens to $r$, $e$, and $Y$?',
  'Domestic interest rate rises to $r = r^* + \\theta$.<br/>1. Higher $r$ cuts investment $I(r)$, shifting <b>IS* left</b>.<br/>2. Higher $r$ lowers real money demand $L(Y, r)$, requiring higher $Y$ to clear $M/P = L(Y, r)$, shifting <b>vertical LM* right</b>!<br/>Net outcome: <b>$r$ rises, exchange rate $e$ depreciates sharply, and income $Y$ INCREASES</b>.')}

${ex('4. Rupee Depreciation &amp; Marshall–Lerner Condition (JAM EN 2022 Q35)',
  'Real exchange rate is $e = EP/P^*$ (foreign goods per domestic good). If the Rupee depreciates vs the Yen and Marshall–Lerner holds, what happens to $e$ and India\'s net exports?',
  'Rupee depreciation lowers $E$ (Yen per Rupee), so $e = EP/P^*$ <b>falls</b> (real depreciation). Indian goods become cheaper relative to Japanese goods; since $|e_X| + |e_M| > 1$, volume gains outweigh the terms-of-trade drop, so <b>India\'s Net Exports ($NX$) increase</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>Mundell–Fleming Golden Rule (PCM):</b> Floating rate $\\implies$ Monetary works, Fiscal fails; Fixed rate $\\implies$ Fiscal works, Monetary fails.',
  'Under floating rates with PCM, a <b>higher country risk premium $\\theta$</b> raises $r$, depreciates $e$, and <b>increases $Y$</b> (because LM* shifts right!).',
  '<b>Current Account Identity:</b> $CA = NX = S - I$. A fiscal deficit ($S_g \\downarrow$) with fixed $I$ causes a current account deficit (twin deficits).',
  '<b>Marshall–Lerner Condition:</b> $|e_X| + |e_M| > 1$ ensures depreciation improves the trade balance (after the short-run J-curve dip).',
  '<b>Big Mac / PPP comparison:</b> Convert local prices to USD by dividing by local-currency-per-USD exchange rate ($P_{\\text{USD}} = P_{\\text{local}} / E$).',
])}
{{CTA}}`
