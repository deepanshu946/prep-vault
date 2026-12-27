import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Indian Economy After 1991: 1991 BoP Crisis & macroeconomic stabilization vs structural adjustment (LPG), New Industrial Policy 1991, Trade & Exchange Rate Reforms (1991 devaluation, LERMS 1992, Unified Market-Determined Rate 1993, Rangarajan Committee on BoP 1993, Current Account Convertibility Aug 1994), Tarapore Committee (CAC), FEMA 1999, WTO (1995), and Disinvestment.',
  refs: ['Uma Kapila — Indian Economy Since Independence', 'Rangarajan Committee Report on BoP (1993)', 'IIT JAM EN PYQs (2021–2026)'],
  scope: '1991 BoP crisis causes, IMF stabilization vs structural adjustment programme (SAP), New Industrial Policy July 1991 (delicensing, PSU dereservation, MRTP removal, automatic FDI), trade reforms (EXIM policy, tariff cuts, QRs removal), exchange rate evolution (1991 devaluation, LERMS 1992, unified float 1993, Current Account Convertibility 1994), Rangarajan Panel on BoP (1993), Tarapore Committee on Capital Account Convertibility, FEMA 1999 vs FERA 1973, WTO & disinvestment',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '7 (6 MCQ · 1 MSQ · 0 NAT)'],
  ['Weightage', 'High-precision policy timeline unit (~3% of JAM EN)'],
  ['Top Subtopics', 'Trade & Investment Reforms / NIP 1991 (5) · 1991 BoP Crisis & Rangarajan Panel (2)'],
  ['Frequent Traps', 'Current Account Convertibility = Aug 1994 (NOT Capital Account!) · Rangarajan Panel (June 1993) · NIP 1991 abolished MRTP asset limit (not the Act itself until 2002)'],
])}

${MAP('Big-Picture Concept Map — 1991 Crisis & Structural Reforms (LPG)', `<svg id="i91-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="i91-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="144" height="108" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="80" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">1. 1991 BoP Crisis</text>
  <text x="80" y="58" text-anchor="middle" font-size="8.6" fill="#881337">Forex &lt; 2 wks imports</text>
  <text x="80" y="74" text-anchor="middle" font-size="8.6" fill="#881337">Fiscal deficit ~8.4% GDP</text>
  <text x="80" y="90" text-anchor="middle" font-size="8.6" fill="#881337">Gulf War oil shock</text>
  <text x="80" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#be123c">Gold pledged + IMF loan</text>

  <line x1="152" y1="74" x2="174" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#i91-arr)"/>

  <rect x="178" y="20" width="154" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="255" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">2. Stabilization (SR)</text>
  <text x="255" y="58" text-anchor="middle" font-size="8.6" fill="#0c4a6e">Rupee devalued ~18–19%</text>
  <text x="255" y="74" text-anchor="middle" font-size="8.6" fill="#0c4a6e">(July 1 &amp; 3, 1991)</text>
  <text x="255" y="90" text-anchor="middle" font-size="8.6" fill="#0c4a6e">Fiscal consolidation</text>
  <text x="255" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0369a1">Inflation &amp; BoP control</text>

  <line x1="332" y1="74" x2="354" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#i91-arr)"/>

  <rect x="358" y="20" width="158" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="437" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">3. Structural (SAP / LPG)</text>
  <text x="437" y="58" text-anchor="middle" font-size="8.6" fill="#14532d">NIP July 24, 1991</text>
  <text x="437" y="74" text-anchor="middle" font-size="8.6" fill="#14532d">Delicensing + Auto FDI</text>
  <text x="437" y="90" text-anchor="middle" font-size="8.6" fill="#14532d">Tariff cuts (Chelliah)</text>
  <text x="437" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#166534">PSU Disinvestment</text>

  <line x1="516" y1="74" x2="538" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#i91-arr)"/>

  <rect x="542" y="20" width="130" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="607" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">4. External &amp; Forex</text>
  <text x="607" y="58" text-anchor="middle" font-size="8.6" fill="#78350f">LERMS (1992, 40:60)</text>
  <text x="607" y="74" text-anchor="middle" font-size="8.6" fill="#78350f">Unified Float (1993)</text>
  <text x="607" y="90" text-anchor="middle" font-size="8.6" fill="#78350f">Curr. Acct Conv. (1994)</text>
  <text x="607" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">FEMA (1999) · WTO</text>
</svg>`, 'Two-pronged 1991 reform architecture: immediate macroeconomic stabilization paired with medium-term LPG structural adjustment.')}

<h3 data-sec="1. 1991 BoP Crisis: Stabilization vs Structural Adjustment">1. 1991 Crisis: Stabilization vs Structural Adjustment</h3>
${VS(
  'Macroeconomic Stabilization (Short-Run Demand Management)',
  ['<b>Objective:</b> Immediately restore BoP solvency and curb double-digit inflation (~13–17% WPI).', '<b>Tools:</b> Two-step <b>Rupee devaluation</b> (~18–19% on July 1 &amp; 3, 1991), sharp fiscal deficit compression (8.4% → 5.9% of GDP), tight monetary policy, IMF Standby credit + gold pledge.', 'Implemented rapidly over 1991–93.'],
  'Structural Adjustment Programme — SAP (Medium/Long-Run Supply)',
  ['<b>Objective:</b> Boost productivity, competitiveness, and efficiency via <b>Liberalisation, Privatisation &amp; Globalisation (LPG)</b>.', '<b>Tools:</b> New Industrial Policy (delicensing, PSU dereservation, FDI), trade &amp; tariff liberalization, tax reforms (Chelliah), financial sector reforms (Narasimham).', '<b>NOT part of SAP:</b> Nationalization of industries, raising import tariffs/QRs, or expanding industrial licensing!']
)}

<h3 data-sec="2. New Industrial Policy (NIP), July 24, 1991">2. New Industrial Policy (July 24, 1991) — Five Pillars</h3>
${STEPS('Five Core Features of New Industrial Policy, 1991 (JAM EN 2021 Q05 &amp; 2024 Q07)', [
  '<b>Abolition of Industrial Licensing:</b> Abolished licensing for all industries except a short list of <b>18 strategic/hazardous industries</b> (later pruned to 5: alcohol, cigarettes, hazardous chemicals, aerospace/defence electronics, industrial explosives).',
  '<b>Contraction of Public Sector Reservation:</b> Industries reserved exclusively for the public sector cut from <b>17 (IPR 1956 Schedule A) to 8</b> (later reduced to 2: atomic energy &amp; railway operations).',
  '<b>MRTP Act Amendment:</b> Removed pre-entry scrutiny and the ₹100 crore asset threshold for MRTP companies (replaced later by <b>Competition Act, 2002</b> / CCI).',
  '<b>Foreign Direct Investment (FDI):</b> Allowed <b>automatic approval up to 51% foreign equity</b> in 34 high-priority industries; established Foreign Investment Promotion Board (FIPB).',
  '<b>Foreign Technology Agreements &amp; Disinvestment:</b> Automatic approval for tech tie-ups in priority sectors; partial disinvestment of equity in selected PSUs (minority stake sales initially, strategic sales later).',
])}

${trap('<b>Classic NIP 1991 Exam Traps:</b> (1) NIP 1991 did <b>NOT</b> abolish the public sector or privatize all PSUs overnight — it opened reserved areas to private entry and began minority disinvestment. (2) NIP 1991 did <b>NOT</b> introduce full Capital Account Convertibility (even today India has only partial capital account convertibility!).')}

<h3 data-sec="3. Exchange Rate & BoP Reforms (1991–1999) + Rangarajan Panel">3. Exchange Rate Timeline &amp; Rangarajan Panel (1993)</h3>

<div style="margin:10px 0;">
<svg id="i91-fx" viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="664" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Evolution of India's Exchange Rate &amp; External Regime (1991–1999)</text>
  <line x1="36" y1="68" x2="644" y2="68" stroke="#0284c7" stroke-width="2.2"/>
  <!-- 5 Milestones -->
  <circle cx="76" cy="68" r="5" fill="#dc2626"/>
  <text x="76" y="48" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">July 1991</text>
  <text x="76" y="88" text-anchor="middle" font-size="8.2" fill="#334155">2-step Deval.</text>
  <text x="76" y="100" text-anchor="middle" font-size="8" fill="#64748b">(~18–19%)</text>

  <circle cx="206" cy="68" r="5" fill="#d97706"/>
  <text x="206" y="48" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400e">March 1992</text>
  <text x="206" y="88" text-anchor="middle" font-size="8.2" fill="#334155">LERMS (Dual)</text>
  <text x="206" y="100" text-anchor="middle" font-size="8" fill="#64748b">40% off. : 60% mkt</text>

  <circle cx="340" cy="68" r="5" fill="#16a34a"/>
  <text x="340" y="48" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">March 1993</text>
  <text x="340" y="88" text-anchor="middle" font-size="8.2" fill="#334155">Unified Market</text>
  <text x="340" y="100" text-anchor="middle" font-size="8" fill="#64748b">Managed Float</text>

  <circle cx="474" cy="68" r="5" fill="#0284c7"/>
  <text x="474" y="48" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">August 1994</text>
  <text x="474" y="88" text-anchor="middle" font-size="8.2" fill="#334155">Full Current Acct</text>
  <text x="474" y="100" text-anchor="middle" font-size="8" fill="#64748b">Convertibility (Art. VIII)</text>

  <circle cx="604" cy="68" r="5" fill="#7c3aed"/>
  <text x="604" y="48" text-anchor="middle" font-size="8.8" font-weight="700" fill="#5b21b6">1999 (eff. 2000)</text>
  <text x="604" y="88" text-anchor="middle" font-size="8.2" fill="#334155">FEMA replaces</text>
  <text x="604" y="100" text-anchor="middle" font-size="8" fill="#64748b">FERA (1973)</text>
</svg>
</div>

${DEF('Rangarajan High-Level Committee on Balance of Payments (June 4, 1993 — JAM EN 2024 Q24)', 'Set up after the 1991 crisis to chart sustainable external management. Key recommendations:<br/>1. Keep <b>Current Account Deficit (CAD) ≤ 1.6% of GDP</b> (sustainable level).<br/>2. Shift capital inflows from <b>debt-creating</b> (ECB/short-term debt) to <b>non-debt-creating flows</b> (FDI &amp; FII/portfolio equity).<br/>3. Maintain <b>market-determined unified exchange rate</b> (discontinue LERMS dual rate) and move toward current account convertibility.<br/>4. Keep forex reserves sufficient to cover <b>at least 3 months of imports</b> plus short-term debt liabilities.<br/>5. Strictly curb short-term external commercial borrowings and gold smuggling (liberalize gold imports).<br/><i>NOT recommended:</i> Fixed exchange rate peg or full immediate capital account convertibility!')}

<h3 data-sec="4. Trade Policy, Tax, Committees & Post-1991 Institutions">4. Trade Policy, Key Committees &amp; Institutional Reforms</h3>
${MATRIX(['Committee / Act', 'Year', 'Mandate &amp; Landmark Recommendation'], [
  ['<b>Narasimham Committee I &amp; II</b>', '1991 &amp; 1998', 'Financial &amp; banking sector reforms: cut SLR/CRR, deregulate interest rates, Basel CAR norms, entry of private banks, ARC/NPA cleanup.'],
  ['<b>Raja Chelliah Committee</b>', '1991–93', 'Tax reforms: simplify direct &amp; indirect taxes, slash peak customs tariffs (from &gt;150% down toward 10–30%), broaden tax base, MODVAT → CENVAT.'],
  ['<b>Rangarajan Committee (BoP)</b>', '1993', 'CAD ≤ 1.6% GDP, non-debt flows (FDI/FII), unified exchange rate, strict limits on short-term debt.'],
  ['<b>Tarapore Committee I &amp; II</b>', '1997 &amp; 2006', 'Roadmap for <b>Capital Account Convertibility (CAC)</b> subject to preconditions: fiscal deficit ≤ 3.5%, inflation 3–5%, low NPAs (&lt;5%).'],
  ['<b>FERA (1973) → FEMA (1999)</b>', '1999 (eff. 2000)', 'Shifted forex violations from <b>criminal offence</b> (FERA) to <b>civil offence</b> (FEMA) to facilitate external trade and payments.'],
  ['<b>WTO Founding Member</b>', 'Jan 1, 1995', 'India phased out Quantitative Restrictions (QRs) on consumer imports (completed 2001), aligned patent law with TRIPS (2005).'],
])}

<div style="margin:10px 0;">
<svg id="i91-comp" viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="8" width="324" height="96" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="170" y="27" text-anchor="middle" font-size="9.8" font-weight="700" fill="#92400e">Pre-1991 Closed Regime</text>
  <text x="22" y="47" font-size="8.6" fill="#78350f">• Peak import tariffs &gt; 150% + strict QRs/import licensing</text>
  <text x="22" y="64" font-size="8.6" fill="#78350f">• Fixed/pegged rupee; FERA criminalized forex breaches</text>
  <text x="22" y="81" font-size="8.6" fill="#78350f">• Industrial licensing + 17 PSU-reserved sectors + MRTP</text>
  <text x="22" y="96" font-size="8.6" fill="#78350f">• FDI capped at 40% with case-by-case approvals</text>

  <rect x="348" y="8" width="324" height="96" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="510" y="27" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">Post-1991 Liberalized Regime</text>
  <text x="362" y="47" font-size="8.6" fill="#14532d">• Tariffs slashed sharply; QRs abolished (WTO compliance)</text>
  <text x="362" y="64" font-size="8.6" fill="#14532d">• Market-determined managed float; Current Acct Conv. (1994)</text>
  <text x="362" y="81" font-size="8.6" fill="#14532d">• Delicensing (except 5); PSU list cut; Competition Act (2002)</text>
  <text x="362" y="96" font-size="8.6" fill="#14532d">• Automatic FDI (51% in 1991 → 100% in most sectors)</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="i91-lpg-strip" viewBox="0 0 680 94" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="8" y="6" width="664" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">The Three LPG Pillars of 1991 Structural Adjustment</text>
  <rect x="24" y="34" width="198" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="123" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">Liberalisation</text><text x="123" y="68" text-anchor="middle" font-size="8.2" fill="#0c4a6e">Delicensing · MRTP · Interest rates</text>
  <rect x="241" y="34" width="198" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="340" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">Privatisation</text><text x="340" y="68" text-anchor="middle" font-size="8.2" fill="#78350f">PSU dereservation (17→8) · Disinv.</text>
  <rect x="458" y="34" width="198" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="557" y="52" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">Globalisation</text><text x="557" y="68" text-anchor="middle" font-size="8.2" fill="#14532d">Tariff cuts · 51% FDI · WTO · CAC</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Measure Announced by India in 1994 (JAM EN 2022 Q20)',
  'Which major external sector measure was announced by the Government of India in August 1994?',
  'In <b>August 1994</b>, India accepted <b>Article VIII obligations of the IMF</b>, making the Indian Rupee <b>fully convertible on the Current Account</b> (trade in goods/services, remittances, travel, education). Note: LERMS was March 1992, unified exchange rate was March 1993.')}

${ex('2. Rangarajan Panel on BoP — June 4, 1993 (JAM EN 2024 Q24)',
  'Which of the following was NOT a recommendation of the Rangarajan Panel (1993) on Balance of Payments? (A) Limit CAD to around 1.6% of GDP, (B) Shift from debt-creating to non-debt-creating capital flows (FDI/FII), (C) Adopt a rigid fixed exchange rate peg with capital controls, (D) Curb short-term external debt and maintain adequate forex reserves.',
  'The Rangarajan Panel strongly endorsed a <b>market-determined unified exchange rate</b> (moving away from fixed/dual rates). Hence <b>(C) was NOT part of its recommendations</b>.')}

${ex('3. Features of New Industrial Policy 1991 &amp; SAP (JAM EN 2021 Q05, 2022 Q15, 2026 Q03)',
  'Which of the following was NOT part of India\'s 1991 economic reforms / NIP 1991? (A) Abolition of industrial licensing for most industries, (B) Automatic approval for up to 51% FDI in priority sectors, (C) Reduction of public sector reserved industries from 17 to 8, (D) Full capital account convertibility and nationalization of private banks.',
  'India did <b>NOT</b> adopt full capital account convertibility (only current account convertibility in 1994) and opened banking to <b>private</b> entry rather than nationalizing banks. Correct answer: <b>(D)</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  '<b>Exchange Rate Sequence:</b> July 1991 (2-step devaluation) → Mar 1992 (LERMS 40:60 dual rate) → Mar 1993 (Unified market rate) → <b>Aug 1994 (Full Current Account Convertibility, IMF Art. VIII)</b>.',
  '<b>NIP (July 24, 1991):</b> Delicensing (kept 18, now 5), PSU list cut (17 → 8, now 2), MRTP asset limit scrapped, automatic FDI up to 51% in 34 priority sectors.',
  '<b>Rangarajan Panel (June 1993):</b> CAD ≤ 1.6% GDP, prefer non-debt FDI/FII over external debt, unified float, curb short-term debt.',
  '<b>Key Committees:</b> Narasimham (Banking), Chelliah (Tax/Tariffs), Tarapore (Capital Account Convertibility), Abid Hussain (Small-Scale Industry).',
  '<b>Acts:</b> FERA 1973 (criminal) → <b>FEMA 1999</b> (civil); MRTP 1969 → <b>Competition Act 2002</b>; GATT → <b>WTO (1995)</b>.',
])}
{{CTA}}`
