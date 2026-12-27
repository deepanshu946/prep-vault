import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL AAO (Paper-III) revision sheet for Company Accounts, Non-Profit Organisations, Schedule III Balance Sheet, and Partnership Accounts.',
  refs: ['Companies Act 2013 (Schedule III)', 'Indian Partnership Act 1932', 'SSC CGL Tier-2 Paper-III PYQs 2017–2026'],
  scope: 'Share capital (issue, forfeiture, reissue), debentures, bonus & rights issue, redemption, NPO accounts, Schedule III Balance Sheet, partnership admission/retirement/dissolution',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '21 tagged PYQs in SSC CGL Paper-III (19 partnership-accounts, 2 cash-flow & ratio analysis).'],
  ['Focus', 'Default rules without Partnership Deed, Share Forfeiture → Reissue → Capital Reserve, NPO Capital Fund, Schedule III format.'],
  ['Traps', 'No interest on drawings/capital without deed; reissue discount cannot exceed forfeited amount; bonus shares cannot be issued out of revaluation reserve.'],
])}

${MAP('Company & Partnership Accounts — Concept Map', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ca-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="34" rx="7" fill="#1e293b"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Company &amp; Entity Accounts</text>

  <line x1="280" y1="44" x2="85" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#ca-arr1)"/>
  <line x1="315" y1="44" x2="255" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#ca-arr1)"/>
  <line x1="365" y1="44" x2="425" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#ca-arr1)"/>
  <line x1="400" y1="44" x2="595" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#ca-arr1)"/>

  <rect x="12" y="76" width="146" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="85" y="96" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">Share Capital</text>
  <text x="85" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Issue · Forfeiture</text>
  <text x="85" y="125" text-anchor="middle" fill="#334155" font-size="9.5">Reissue · Bonus/Rights</text>

  <rect x="182" y="76" width="146" height="58" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="255" y="96" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">Debentures &amp; Redemp.</text>
  <text x="255" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Issue · Discount/Prem.</text>
  <text x="255" y="125" text-anchor="middle" fill="#334155" font-size="9.5">CRR · DRR · Sinking Fund</text>

  <rect x="352" y="76" width="146" height="58" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="425" y="96" text-anchor="middle" fill="#854d0e" font-size="11" font-weight="700">NPO &amp; Schedule III</text>
  <text x="425" y="112" text-anchor="middle" fill="#334155" font-size="9.5">R&amp;P vs I&amp;E A/c</text>
  <text x="425" y="125" text-anchor="middle" fill="#334155" font-size="9.5">Capital Fund · BS Order</text>

  <rect x="522" y="76" width="146" height="58" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="595" y="96" text-anchor="middle" fill="#9d174d" font-size="11" font-weight="700">Partnership</text>
  <text x="595" y="112" text-anchor="middle" fill="#334155" font-size="9.5">1932 Act · Admission</text>
  <text x="595" y="125" text-anchor="middle" fill="#334155" font-size="9.5">Retirement · Dissolution</text>
</svg>`, 'High-yield structure of Company Accounts, NPO, Schedule III, and Partnership for SSC CGL Paper-III.')}

<h3 data-sec="Share Capital: Issue, Forfeiture &amp; Reissue">1. Share Capital: Issue, Forfeiture &amp; Reissue</h3>
${C('A company raises equity via <strong>Shares</strong> (ownership capital). Under the Companies Act 2013, shares can be issued <strong>at par</strong> or <strong>at a premium</strong> (Sec. 52), but <strong>cannot be issued at a discount</strong> to the public (Sec. 53) except <em>Sweat Equity Shares</em> (Sec. 54).')}

${T(['Hierarchy of Share Capital', 'Meaning'], [
  ['Authorised (Nominal / Registered)', 'Maximum capital stated in the Memorandum of Association (MoA).'],
  ['Issued Capital', 'Part of authorised capital offered to the public for subscription.'],
  ['Subscribed Capital', 'Part of issued capital actually applied for and allotted.'],
  ['Called-up Capital', 'Portion of subscribed capital demanded by the directors so far.'],
  ['Paid-up Capital', 'Amount actually received from shareholders (Called-up − Calls-in-Arrears).'],
  ['Reserve Capital (Sec. 65)', 'Uncalled capital kept exclusively to be called up only on winding up.'],
])}

${MAP('Share Forfeiture &amp; Reissue Flow', `<svg viewBox="0 0 680 112" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ca-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="10" y="20" width="142" height="68" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="81" y="40" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">1. Call Default</text>
  <text x="81" y="56" text-anchor="middle" fill="#334155" font-size="9">Member fails to pay</text>
  <text x="81" y="70" text-anchor="middle" fill="#334155" font-size="9">14-day notice issued</text>

  <line x1="152" y1="54" x2="178" y2="54" stroke="#2563eb" stroke-width="1.6" marker-end="url(#ca-arr2)"/>

  <rect x="180" y="20" width="152" height="68" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="256" y="40" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">2. Forfeiture Entry</text>
  <text x="256" y="56" text-anchor="middle" fill="#334155" font-size="9">Dr Share Capital (Called-up)</text>
  <text x="256" y="70" text-anchor="middle" fill="#334155" font-size="9">Cr Forfeited · Cr Arrears</text>

  <line x1="332" y1="54" x2="358" y2="54" stroke="#2563eb" stroke-width="1.6" marker-end="url(#ca-arr2)"/>

  <rect x="360" y="20" width="148" height="68" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="434" y="40" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">3. Reissue of Shares</text>
  <text x="434" y="56" text-anchor="middle" fill="#334155" font-size="9">Max Discount &lt;=</text>
  <text x="434" y="70" text-anchor="middle" fill="#334155" font-size="9">Amount Forfeited / share</text>

  <line x1="508" y1="54" x2="534" y2="54" stroke="#2563eb" stroke-width="1.6" marker-end="url(#ca-arr2)"/>

  <rect x="536" y="20" width="134" height="68" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="603" y="40" text-anchor="middle" fill="#854d0e" font-size="10.5" font-weight="700">4. Capital Reserve</text>
  <text x="603" y="56" text-anchor="middle" fill="#334155" font-size="9">Gain on reissued</text>
  <text x="603" y="70" text-anchor="middle" fill="#334155" font-size="9">shares transferred</text>
</svg>`, 'Forfeited shares can be reissued at a discount up to the amount previously forfeited on those shares.')}

${bento(
  span(6, F('Capital Reserve on Reissue', '$\\text{CR} = \\left(\\frac{\\text{Forfeited Amt}}{\\text{Total Forfeited}} \\times \\text{Reissued}\\right) - \\text{Reissue Discount}$', 'Only for reissued shares; balance stays in Share Forfeiture A/c')),
  span(6, F('Interest (Table F Default)', '$\\text{Calls-in-Arrears: } 10\\% \\text{ p.a.} \\qquad \\text{Calls-in-Advance: } 12\\% \\text{ p.a.}$', 'If AoA is silent'))
)}
${trap('<strong>Securities Premium Reserve (Sec. 52):</strong> Once <em>received</em>, it is NOT reversed on forfeiture. Only if it was due and <em>unpaid</em> do we debit Securities Premium Reserve on forfeiture.')}

<h3 data-sec="Debentures &amp; Redemption">2. Debentures &amp; Redemption</h3>
${C('A <strong>Debenture</strong> is a debt instrument acknowledging a loan to the company. Debenture holders are creditors, receive fixed interest (charge against profit), and have no voting rights. Unlike shares, debentures <strong>can be issued at a discount</strong>.')}

${T(['Feature', 'Preference Shares', 'Debentures'], [
  ['Nature', 'Part of Share Capital (Hybrid)', 'Long-term Debt / Loan'],
  ['Return', 'Fixed Dividend (appropriation of profit)', 'Fixed Interest (charge against profit)'],
  ['Redemption Reserve', '<strong>CRR</strong> (Capital Redemption Reserve, Sec. 55)', '<strong>DRR</strong> (Debenture Redemption Reserve, Sec. 71)'],
  ['Voting Rights', 'Only when dividend is in arrears for 2 yrs', 'No voting rights'],
  ['Issue at Discount', 'Prohibited (except Sweat Equity)', 'Allowed under Companies Act 2013'],
])}

${bento(
  span(6, F('CRR (Redemption of Pref. Shares)', '$\\text{CRR} = \\text{Nominal Value Redeemed} - \\text{Fresh Issue Proceeds}$', 'Created out of free reserves / divisible profits (Sec. 55)')),
  span(6, F('DRR (Unlisted Companies)', '$\\text{DRR} = 10\\% \\text{ of Outstanding Debentures}$', 'Listed companies &amp; NBFCs/HFCs: DRR exempt; 15% DR Investment rule applies'))
)}
${key('<strong>Sources for DRR / CRR:</strong> Only divisible/free profits (General Reserve, Surplus in Statement of P&amp;L, Dividend Equalisation Reserve). <strong>NOT</strong> Securities Premium or Revaluation Reserve.')}

<h3 data-sec="Bonus Issue &amp; Rights Issue">3. Bonus Issue &amp; Rights Issue</h3>
${VS(
  ['Bonus Issue (Sec. 63)', 'Free shares issued to existing equity shareholders by capitalising reserves.', 'Sources: Free Reserves, Securities Premium, CRR.', 'Cannot be issued from <strong>Revaluation Reserve</strong>.', 'No cash inflow; net worth remains unchanged.'],
  ['Rights Issue (Sec. 62(1)(a))', 'New shares offered to existing shareholders in proportion to holdings, usually below market price.', 'Gives pre-emptive right to avoid ownership dilution.', 'Shareholder can accept, decline, or <strong>renounce</strong> the right.', 'Brings fresh cash inflow into the company.']
)}

<h3 data-sec="Non-Profit Organisations (NPO)">4. Non-Profit Organisations (NPO)</h3>
${C('NPOs (charities, clubs, hospitals, trusts) exist for service rather than profit. Their excess of assets over liabilities is called <strong>Capital Fund (General Fund)</strong>. Endowment funds, legacies, and life membership fees are <strong>capitalised</strong> and credited directly to the Capital Fund / Balance Sheet.')}

${T(['Basis', 'Receipts &amp; Payments A/c', 'Income &amp; Expenditure A/c'], [
  ['Nature', 'Real Account (Cash Book summary)', 'Nominal Account (like P&amp;L A/c)'],
  ['Basis of Accounting', '<strong>Cash basis</strong>', '<strong>Accrual basis</strong>'],
  ['Capital vs Revenue', 'Records <em>both</em> capital &amp; revenue items', 'Records <em>only</em> revenue items'],
  ['Opening / Closing Bal.', 'Starts with Opening Cash/Bank; ends with Closing Cash/Bank', 'No opening balance; ends with <strong>Surplus</strong> or <strong>Deficit</strong>'],
  ['Non-cash items', 'Excludes depreciation, outstanding dues', 'Includes depreciation, accruals &amp; prepayments'],
])}

${bento(
  span(12, F('Subscription Income (Accrual Formula)', '$\\text{Income} = \\text{Received} + \\text{Closing O/S} - \\text{Opening O/S} + \\text{Opening Adv} - \\text{Closing Adv}$', 'Most tested NPO calculation'))
)}
${key('<strong>PYQ Direct Hit:</strong> Funds raised by Non-Profit Organisations are credited to <strong>Capital Fund</strong> (also known as <strong>General Fund</strong> or Accumulated Fund).')}

<h3 data-sec="Schedule III Balance Sheet &amp; Marshalling">5. Schedule III Balance Sheet &amp; Marshalling</h3>
${C('Under <strong>Schedule III of the Companies Act 2013</strong>, Indian companies must prepare a <strong>vertical Balance Sheet</strong> (Part I). <em>Marshalling</em> is the arrangement of assets and liabilities in either the <strong>Order of Permanence</strong> (capital / fixed items on top) or the <strong>Order of Liquidity</strong> (current items on top).')}

${MAP('Schedule III Vertical Balance Sheet Structure', `<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="14" y="10" width="318" height="136" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <rect x="14" y="10" width="318" height="26" rx="7" fill="#1e40af"/>
  <text x="173" y="27" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">I. EQUITY &amp; LIABILITIES</text>
  <rect x="28" y="46" width="290" height="26" rx="4" fill="#ffffff" stroke="#93c5fd"/>
  <text x="38" y="63" fill="#1e3a8a" font-size="10" font-weight="600">1. Shareholders Funds (Capital, Reserves)</text>
  <rect x="28" y="78" width="290" height="26" rx="4" fill="#ffffff" stroke="#93c5fd"/>
  <text x="38" y="95" fill="#1e3a8a" font-size="10" font-weight="600">2. Non-Current Liabilities (LT Borrowings)</text>
  <rect x="28" y="110" width="290" height="26" rx="4" fill="#ffffff" stroke="#93c5fd"/>
  <text x="38" y="127" fill="#1e3a8a" font-size="10" font-weight="600">3. Current Liabilities (Trade Payables, ST)</text>

  <rect x="348" y="10" width="318" height="136" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <rect x="348" y="10" width="318" height="26" rx="7" fill="#166534"/>
  <text x="507" y="27" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">II. ASSETS</text>
  <rect x="362" y="46" width="290" height="42" rx="4" fill="#ffffff" stroke="#86efac"/>
  <text x="372" y="64" fill="#14532d" font-size="10" font-weight="600">1. Non-Current Assets</text>
  <text x="372" y="79" fill="#334155" font-size="9">PPE, Intangibles, CWIP, Non-Current Inv.</text>
  <rect x="362" y="94" width="290" height="42" rx="4" fill="#ffffff" stroke="#86efac"/>
  <text x="372" y="112" fill="#14532d" font-size="10" font-weight="600">2. Current Assets</text>
  <text x="372" y="127" fill="#334155" font-size="9">Inventories, Trade Receivables, Cash &amp; Eq.</text>
</svg>`, 'Order of Permanence: Capital &amp; Non-Current items on top, Current items at the bottom (mandatory for companies under Schedule III).')}

${trap('<strong>Marshalling PYQ:</strong> When <em>capital is listed on top</em> and <em>current liabilities at the bottom</em>, it is called the <strong>Order of Permanence</strong>. Banks and financial firms use the reverse — <strong>Order of Liquidity</strong>.')}

<h3 data-sec="Partnership Accounts (Act of 1932)">6. Partnership Accounts (Act of 1932)</h3>
${C('Under the <strong>Indian Partnership Act, 1932</strong>, when there is <strong>no Partnership Deed</strong> (or the deed is silent), the following statutory default rules apply automatically:')}

${T(['Item', 'Default Rule (No Partnership Deed)'], [
  ['Profit &amp; Loss Sharing Ratio', '<strong>Equally</strong> (regardless of capital contributed)'],
  ['Interest on Capital', '<strong>Not allowed (0%)</strong>'],
  ['Interest on Drawings', '<strong>Not charged (0%)</strong>'],
  ['Interest on Partner Loan', '<strong>6% p.a.</strong> (charge against profit, even in loss)'],
  ['Salary / Commission to Partner', '<strong>Not allowed</strong>'],
  ['Admission of New Partner', 'Requires consent of <strong>all</strong> existing partners'],
])}

${bento(
  span(6, F('Sacrificing Ratio (Admission)', '$\\text{Old Ratio} - \\text{New Ratio}$', 'Used to distribute new partner\'s Goodwill')),
  span(6, F('Gaining Ratio (Retirement / Death)', '$\\text{New Ratio} - \\text{Old Ratio}$', 'Used by continuing partners to compensate retiring partner'))
)}

${MAP('Partnership Dissolution — Settlement Order (Sec. 48)', `<svg viewBox="0 0 680 100" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="ca-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#db2777"/>
    </marker>
  </defs>
  <rect x="8" y="18" width="150" height="62" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="83" y="40" text-anchor="middle" fill="#9d174d" font-size="10.5" font-weight="700">1. Third-Party Debts</text>
  <text x="83" y="57" text-anchor="middle" fill="#334155" font-size="9">Creditors, Bills Payable</text>
  <text x="83" y="70" text-anchor="middle" fill="#334155" font-size="9">Bank Loan (paid first)</text>

  <line x1="158" y1="49" x2="180" y2="49" stroke="#db2777" stroke-width="1.6" marker-end="url(#ca-arr3)"/>

  <rect x="182" y="18" width="150" height="62" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="257" y="40" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">2. Partner Loans</text>
  <text x="257" y="57" text-anchor="middle" fill="#334155" font-size="9">Advances made by</text>
  <text x="257" y="70" text-anchor="middle" fill="#334155" font-size="9">partners (rateably)</text>

  <line x1="332" y1="49" x2="354" y2="49" stroke="#db2777" stroke-width="1.6" marker-end="url(#ca-arr3)"/>

  <rect x="356" y="18" width="150" height="62" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="431" y="40" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">3. Partner Capitals</text>
  <text x="431" y="57" text-anchor="middle" fill="#334155" font-size="9">Capital balances</text>
  <text x="431" y="70" text-anchor="middle" fill="#334155" font-size="9">refunded rateably</text>

  <line x1="506" y1="49" x2="528" y2="49" stroke="#db2777" stroke-width="1.6" marker-end="url(#ca-arr3)"/>

  <rect x="530" y="18" width="142" height="62" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="601" y="40" text-anchor="middle" fill="#854d0e" font-size="10.5" font-weight="700">4. Residue / Surplus</text>
  <text x="601" y="57" text-anchor="middle" fill="#334155" font-size="9">Shared in Profit</text>
  <text x="601" y="70" text-anchor="middle" fill="#334155" font-size="9">Sharing Ratio (PSR)</text>
</svg>`, 'Realisation Account (Nominal Account) closes all assets &amp; outside liabilities at dissolution; its profit/loss goes to Partners\' Capital Accounts.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Interest on Drawings Without Deed (PYQ Archetype)',
  'X and Y are partners without any agreement. X withdrew ₹55,000 as drawings during the year. What interest on drawings may the firm charge X?',
  'Under the Indian Partnership Act, 1932, when there is no Partnership Deed, <strong>no interest is charged on drawings</strong>. Answer: <strong>₹0 (Nil)</strong>.')}
${ex('2. Marshalling of Balance Sheet (PYQ Archetype)',
  'In a Balance Sheet, when capital is listed on top and current liabilities at the bottom, what is this arrangement called?',
  '<strong>Order of Permanence</strong> (used by companies under Schedule III of the Companies Act, 2013).')}
${ex('3. Non-Profit Organisation Funds (PYQ Archetype)',
  'The surplus/funds raised by a Non-Profit Organisation are credited to which account?',
  '<strong>Capital Fund</strong> (also termed General Fund or Accumulated Fund).')}
${ex('4. Share Forfeiture &amp; Capital Reserve',
  'A company forfeits 200 shares of ₹10 each (fully called up) on which ₹6 per share was paid. 120 of these shares are reissued at ₹8 per share as fully paid up. Find the amount transferred to Capital Reserve.',
  'Forfeited amount on 120 reissued shares = $120 \\times 6 = ₹720$. Reissue discount = $120 \\times (10 - 8) = ₹240$. Capital Reserve = $720 - 240 = \\mathbf{₹480}$. (The remaining ₹480 on 80 unissued shares stays in Share Forfeiture A/c.)')}
${ex('5. NPO Subscription Income',
  'Club received ₹45,000 as subscriptions in 2024–25. Opening O/S = ₹3,000, Closing O/S = ₹5,000, Opening Advance = ₹2,000, Closing Advance = ₹1,000. Find subscription income for I&amp;E A/c.',
  '$45{,}000 + 5{,}000 - 3{,}000 + 2{,}000 - 1{,}000 = \\mathbf{₹48{,}000}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('SSC CGL Paper-III Quick Check', [
  '<strong>No Partnership Deed:</strong> Equal PSR, 6% p.a. on partner loan, 0% on capital, drawings &amp; salary.',
  '<strong>Share Reissue:</strong> Max discount $\\le$ forfeited amount per share; Capital Reserve calculated <em>only</em> on reissued shares.',
  '<strong>CRR vs DRR:</strong> CRR for Preference Shares (Sec. 55); DRR for Debentures (Sec. 71).',
  '<strong>Bonus Shares (Sec. 63):</strong> Never out of Revaluation Reserve; Rights Issue (Sec. 62) can be renounced.',
  '<strong>NPO:</strong> R&amp;P is Real/Cash basis; I&amp;E is Nominal/Accrual basis; Funds go to Capital Fund.',
  '<strong>Schedule III:</strong> Vertical Balance Sheet in Order of Permanence; Realisation A/c is a Nominal A/c.',
])}
{{CTA}}`
