import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Paper-III (AAO) revision guide to GAAP, Golden Rules, Accounting Cycle, Final Accounts, Depreciation, BRS, and Rectification of Errors.',
  refs: ['ICAI / NCERT Class XI–XII Accountancy', 'T.S. Grewal Double Entry Book Keeping', 'SSC CGL Tier-II Paper-III PYQs 2017–2026'],
  scope: 'Accounting concepts & principles (GAAP), journal, ledger, trial balance, final accounts & adjustments, depreciation & bills of exchange, BRS, rectification of errors',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '179 tagged PYQs (2017–2026): 162 on concepts/principles, 7 depreciation & bills, 6 final accounts, 3 journal–trial balance, 1 BRS/rectification.'],
  ['Focus', 'Concepts vs conventions, capital vs revenue expenditure, golden rules, SLM vs WDV, BRS additions/deductions, and error types.'],
  ['Traps', 'Confusing conservatism/consistency (conventions) with going concern/accrual (concepts); misclassifying freight-in vs freight-out; wrong BRS sign.'],
])}

${MAP('Accounting Fundamentals Concept Map', `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="af-cm-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 1L10 5L0 9z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="36" rx="8" fill="#1e293b"/>
  <text x="340" y="33" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">Accounting Fundamentals</text>

  <line x1="290" y1="46" x2="100" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#af-cm-arr)"/>
  <line x1="340" y1="46" x2="260" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#af-cm-arr)"/>
  <line x1="340" y1="46" x2="420" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#af-cm-arr)"/>
  <line x1="390" y1="46" x2="580" y2="78" stroke="#475569" stroke-width="1.5" marker-end="url(#af-cm-arr)"/>

  <rect x="20" y="82" width="145" height="44" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="92" y="101" text-anchor="middle" fill="#1e40af" font-size="11.5" font-weight="700">GAAP &amp; Rules</text>
  <text x="92" y="117" text-anchor="middle" fill="#334155" font-size="10">Concepts, Conventions</text>

  <rect x="185" y="82" width="145" height="44" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="257" y="101" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">Recording Cycle</text>
  <text x="257" y="117" text-anchor="middle" fill="#334155" font-size="10">Journal, Ledger, TB</text>

  <rect x="350" y="82" width="145" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="422" y="101" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">Final Accounts</text>
  <text x="422" y="117" text-anchor="middle" fill="#334155" font-size="10">Mfg, Trading, P&amp;L, BS</text>

  <rect x="515" y="82" width="145" height="44" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.4"/>
  <text x="587" y="101" text-anchor="middle" fill="#9d174d" font-size="11.5" font-weight="700">Control &amp; Valuation</text>
  <text x="587" y="117" text-anchor="middle" fill="#334155" font-size="10">Dep., BRS, Errors</text>

  <rect x="20" y="140" width="640" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="160" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="600">Core Equation:  Assets = Liabilities + Capital   |   Revenue - Expenses = Net Profit</text>
</svg>`, 'High-yield Paper-III roadmap linking GAAP, double-entry recording, financial statements, and adjustments.')}

<h3 data-sec="Accounting Concepts & Conventions (GAAP)">1. Accounting Concepts &amp; Conventions (GAAP)</h3>
${C('Financial accounting records, classifies, and summarizes monetary transactions to prepare financial statements at the end of every accounting period. <b>GAAP</b> (Generally Accepted Accounting Principles) rests on foundational <b>concepts</b> (assumptions) and guiding <b>conventions</b> (traditions).')}

${T(
  ['Category', 'Principle', 'Core Rule &amp; Exam Trigger'],
  [
    ['<b>Concept</b>', 'Business Entity', 'Business is separate from owner; capital introduced is a <i>liability</i> to the firm.'],
    ['<b>Concept</b>', 'Money Measurement', 'Only transactions expressible in money are recorded; employee skill/morale excluded.'],
    ['<b>Concept</b>', 'Going Concern', 'Business will continue indefinitely; assets valued at historical cost, not liquidation value.'],
    ['<b>Concept</b>', 'Accounting Period', 'Life of business divided into equal intervals (usually 12 months) for reporting.'],
    ['<b>Concept</b>', 'Cost (Historical)', 'Assets recorded at original acquisition cost, not current market price.'],
    ['<b>Concept</b>', 'Dual Aspect', 'Every transaction has two equal effects: $\\text{Assets} = \\text{Liabilities} + \\text{Capital}$.'],
    ['<b>Concept</b>', 'Accrual', 'Record revenues when earned and expenses when incurred, regardless of cash flow.'],
    ['<b>Concept</b>', 'Matching', 'Match expenses of a period against revenues earned in the same period.'],
    ['<b>Concept</b>', 'Realisation', 'Recognize revenue only when legally earned/right to receive is established.'],
    ['<b>Convention</b>', 'Conservatism (Prudence)', 'Anticipate no profit, provide for all possible losses (closing stock at lower of cost or NRV).'],
    ['<b>Convention</b>', 'Consistency', 'Use the same accounting methods (e.g., SLM/WDV) year after year for comparability.'],
    ['<b>Convention</b>', 'Materiality', 'Disclose only items significant enough to influence user decisions; ignore trivial items.'],
    ['<b>Convention</b>', 'Full Disclosure', 'Reveal all material facts honestly via statements and footnotes (e.g., contingent liabilities).'],
  ]
)}

${bento(
  span(6, VS(
    'Capital vs Revenue Expenditure',
    'Capital Expenditure',
    ['Benefit extends beyond 1 year', 'Acquires or upgrades fixed assets', 'Shown on Balance Sheet (Asset)', 'E.g., machine purchase, installation'],
    'Revenue Expenditure',
    ['Benefit exhausted within 1 year', 'Maintains existing earning capacity', 'Debited to Trading / P&amp;L A/c', 'E.g., wages, rent, routine repairs']
  )),
  span(6, DEF('Single-Entry System', 'An incomplete, unscientific method maintaining mainly cash book and personal accounts. It cannot prepare a reliable Trial Balance or true Balance Sheet, unlike the <b>Double-Entry System</b> which records both debit and credit aspects.'))
)}

${trap('SSC loves asking: <i>"Which is a convention and NOT a concept?"</i> Memorize the 4 conventions: <b>Conservatism, Consistency, Materiality, Full Disclosure</b>. Everything else in the core list is a concept.')}

<h3 data-sec="Golden Rules of Debit &amp; Credit">2. Golden Rules of Debit &amp; Credit</h3>
${C('Every business transaction affects at least two accounts. Under the <b>Traditional (English) Approach</b>, accounts are classified as Personal, Real, or Nominal; under the <b>Modern (American) Approach</b>, they are classified into five elements: Assets, Liabilities, Capital, Revenue, and Expenses.')}

${MAP('Golden Rules Matrix (Traditional &amp; Modern)', `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="10" y="10" width="210" height="150" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="10" y="10" width="210" height="32" rx="8" fill="#2563eb"/>
  <text x="115" y="31" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">1. Personal Account</text>
  <text x="115" y="62" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="600">Debit: The Receiver</text>
  <text x="115" y="82" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="600">Credit: The Giver</text>
  <line x1="28" y1="98" x2="202" y2="98" stroke="#bfdbfe" stroke-width="1"/>
  <text x="115" y="118" text-anchor="middle" fill="#334155" font-size="10">Natural, Artificial &amp; Rep.</text>
  <text x="115" y="135" text-anchor="middle" fill="#475569" font-size="9.5">E.g., Ram, Bank, Capital,</text>
  <text x="115" y="149" text-anchor="middle" fill="#475569" font-size="9.5">Outstanding Wages, Drawings</text>

  <rect x="235" y="10" width="210" height="150" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="235" y="10" width="210" height="32" rx="8" fill="#16a34a"/>
  <text x="340" y="31" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">2. Real Account</text>
  <text x="340" y="62" text-anchor="middle" fill="#14532d" font-size="11" font-weight="600">Debit: What Comes In</text>
  <text x="340" y="82" text-anchor="middle" fill="#14532d" font-size="11" font-weight="600">Credit: What Goes Out</text>
  <line x1="253" y1="98" x2="427" y2="98" stroke="#bbf7d0" stroke-width="1"/>
  <text x="340" y="118" text-anchor="middle" fill="#334155" font-size="10">Tangible &amp; Intangible Assets</text>
  <text x="340" y="135" text-anchor="middle" fill="#475569" font-size="9.5">E.g., Cash, Building, Machinery,</text>
  <text x="340" y="149" text-anchor="middle" fill="#475569" font-size="9.5">Goodwill, Patents, Stock</text>

  <rect x="460" y="10" width="210" height="150" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="460" y="10" width="210" height="32" rx="8" fill="#d97706"/>
  <text x="565" y="31" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">3. Nominal Account</text>
  <text x="565" y="62" text-anchor="middle" fill="#78350f" font-size="11" font-weight="600">Debit: Expenses &amp; Losses</text>
  <text x="565" y="82" text-anchor="middle" fill="#78350f" font-size="11" font-weight="600">Credit: Incomes &amp; Gains</text>
  <line x1="478" y1="98" x2="652" y2="98" stroke="#fde68a" stroke-width="1"/>
  <text x="565" y="118" text-anchor="middle" fill="#334155" font-size="10">Temporary P&amp;L Accounts</text>
  <text x="565" y="135" text-anchor="middle" fill="#475569" font-size="9.5">E.g., Salary, Rent, Interest,</text>
  <text x="565" y="149" text-anchor="middle" fill="#475569" font-size="9.5">Commission, Bad Debts</text>
</svg>`, 'Traditional Golden Rules of Accounting. Note: Any prefix/suffix like Outstanding, Prepaid, or Accrued turns a Nominal account into a Representative Personal account.')}

${T(
  ['Modern Category', 'Normal Balance', 'To Increase', 'To Decrease'],
  [
    ['<b>Assets</b> (Cash, Machinery, Debtors)', 'Debit', 'Debit (Dr)', 'Credit (Cr)'],
    ['<b>Expenses &amp; Losses</b> (Rent, Wages)', 'Debit', 'Debit (Dr)', 'Credit (Cr)'],
    ['<b>Liabilities</b> (Creditors, Loans)', 'Credit', 'Credit (Cr)', 'Debit (Dr)'],
    ['<b>Capital / Equity</b> (Owner funds)', 'Credit', 'Credit (Cr)', 'Debit (Dr)'],
    ['<b>Revenues &amp; Gains</b> (Sales, Interest)', 'Credit', 'Credit (Cr)', 'Debit (Dr)'],
  ]
)}

${key('Quick mnemonic: <b>DEAD CLIC</b> — <b>D</b>ebit increases <b>E</b>xpenses, <b>A</b>ssets, <b>D</b>rawings; <b>C</b>redit increases <b>L</b>iabilities, <b>I</b>ncome, <b>C</b>apital.')}

<h3 data-sec="Accounting Cycle: Journal to Final Accounts">3. Accounting Cycle: Journal to Final Accounts</h3>
${C('Transactions flow sequentially from source documents (invoices, vouchers) to financial statements. A <b>Journal</b> is the book of original entry; a <b>Ledger</b> is the principal book of final entry.')}

${MAP('The Accounting Cycle', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="af-cyc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 1L10 5L0 9z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="102" height="52" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="59" y="56" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">1. Source Doc</text>
  <text x="59" y="72" text-anchor="middle" fill="#475569" font-size="9.5">Voucher / Bill</text>

  <line x1="110" y1="60" x2="128" y2="60" stroke="#2563eb" stroke-width="1.8" marker-end="url(#af-cyc-arr)"/>

  <rect x="132" y="34" width="102" height="52" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="183" y="56" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">2. Journal</text>
  <text x="183" y="72" text-anchor="middle" fill="#475569" font-size="9.5">Chronological</text>

  <line x1="234" y1="60" x2="252" y2="60" stroke="#2563eb" stroke-width="1.8" marker-end="url(#af-cyc-arr)"/>

  <rect x="256" y="34" width="102" height="52" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <text x="307" y="56" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">3. Ledger</text>
  <text x="307" y="72" text-anchor="middle" fill="#475569" font-size="9.5">Posting (T-A/c)</text>

  <line x1="358" y1="60" x2="376" y2="60" stroke="#2563eb" stroke-width="1.8" marker-end="url(#af-cyc-arr)"/>

  <rect x="380" y="34" width="102" height="52" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="431" y="56" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">4. Trial Balance</text>
  <text x="431" y="72" text-anchor="middle" fill="#475569" font-size="9.5">Math Accuracy</text>

  <line x1="482" y1="60" x2="500" y2="60" stroke="#2563eb" stroke-width="1.8" marker-end="url(#af-cyc-arr)"/>

  <rect x="504" y="34" width="166" height="52" rx="7" fill="#1e293b"/>
  <text x="587" y="56" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">5. Final Accounts</text>
  <text x="587" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Mfg / Trading / P&amp;L / BS</text>

  <text x="340" y="108" text-anchor="middle" fill="#64748b" font-size="10">Subsidiary Books: Cash Book, Purchase Book, Sales Book, Return Inward/Outward, Bills Receivable/Payable, Journal Proper</text>
</svg>`, 'Sequential flow from voucher recording to final financial statements.')}

${T(
  ['Final Statement', 'Primary Purpose', 'Key Output / Formula'],
  [
    ['<b>Manufacturing A/c</b>', 'Find cost of goods manufactured', 'Direct materials + Direct labour + Factory overheads = Cost of Production'],
    ['<b>Trading A/c</b>', 'Find Gross Profit / Gross Loss', '$\\text{GP} = \\text{Net Sales} - \\text{COGS}$ (where $\\text{COGS} = \\text{Opening Stock} + \\text{Net Purchases} + \\text{Direct Exp.} - \\text{Closing Stock}$)'],
    ['<b>Profit &amp; Loss A/c</b>', 'Find Net Profit / Net Loss', '$\\text{NP} = \\text{GP} + \\text{Indirect Incomes} - \\text{Indirect Expenses}$'],
    ['<b>Balance Sheet</b>', 'Show financial position on a date', 'Statement (not an account): $\\text{Assets} = \\text{Liabilities} + \\text{Capital}$'],
  ]
)}

${T(
  ['Year-End Adjustment', 'Trading / P&amp;L Effect', 'Balance Sheet Effect'],
  [
    ['<b>Closing Stock</b>', 'Credit Trading A/c (reduces COGS)', 'Current Asset'],
    ['<b>Outstanding Expense</b>', 'Add to concerned expense (Dr)', 'Current Liability'],
    ['<b>Prepaid Expense</b>', 'Deduct from concerned expense', 'Current Asset'],
    ['<b>Accrued Income</b>', 'Add to concerned income (Cr)', 'Current Asset'],
    ['<b>Unearned Income</b>', 'Deduct from concerned income', 'Current Liability'],
    ['<b>Depreciation</b>', 'Debit P&amp;L A/c (non-cash expense)', 'Deduct from Fixed Asset'],
  ]
)}

${trap('A <b>Trial Balance</b> checks only <i>arithmetical accuracy</i>, not complete correctness. It cannot detect errors of omission, commission (wrong account, same side), principle, or compensating errors.')}

<h3 data-sec="Depreciation &amp; Bills of Exchange">4. Depreciation &amp; Bills of Exchange</h3>
${C('<b>Depreciation</b> is the permanent, gradual decline in the book value of a tangible fixed asset due to wear and tear, obsolescence, or efflux of time. It is a non-cash expense charged to P&amp;L A/c under the Matching Principle.')}

${bento(
  span(6, F('Straight Line Method (SLM)', '$$D = \\frac{C - S}{n}$$', 'Constant annual depreciation; $C$ = cost, $S$ = scrap value, $n$ = useful life (years).')),
  span(6, F('Written Down Value (WDV)', '$$D_t = r \\times BV_{t-1}$$', 'Fixed % applied to opening book value each year; book value never reaches zero.'))
)}

${MAP('SLM vs WDV Depreciation Book Value Curve', `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <line x1="70" y1="20" x2="70" y2="140" stroke="#334155" stroke-width="1.5"/>
  <line x1="70" y1="140" x2="500" y2="140" stroke="#334155" stroke-width="1.5"/>

  <text x="62" y="28" text-anchor="end" fill="#475569" font-size="10">Cost</text>
  <text x="62" y="142" text-anchor="end" fill="#475569" font-size="10">0</text>
  <text x="25" y="84" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" transform="rotate(-90 25 84)">Book Value</text>

  <text x="156" y="156" text-anchor="middle" fill="#475569" font-size="10">Yr 1</text>
  <text x="242" y="156" text-anchor="middle" fill="#475569" font-size="10">Yr 2</text>
  <text x="328" y="156" text-anchor="middle" fill="#475569" font-size="10">Yr 3</text>
  <text x="414" y="156" text-anchor="middle" fill="#475569" font-size="10">Yr 4</text>
  <text x="490" y="156" text-anchor="middle" fill="#475569" font-size="10">Yr 5</text>

  <line x1="70" y1="30" x2="490" y2="132" stroke="#2563eb" stroke-width="2.4"/>
  <circle cx="70" cy="30" r="3.5" fill="#2563eb"/>
  <circle cx="490" cy="132" r="3.5" fill="#2563eb"/>

  <path d="M 70 30 Q 210 108 490 124" fill="none" stroke="#db2777" stroke-width="2.4" stroke-dasharray="6,4"/>
  <circle cx="490" cy="124" r="3.5" fill="#db2777"/>

  <rect x="520" y="34" width="145" height="90" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="532" y1="58" x2="562" y2="58" stroke="#2563eb" stroke-width="2.4"/>
  <text x="570" y="62" fill="#1e40af" font-size="11" font-weight="600">SLM (Linear)</text>
  <text x="532" y="77" fill="#64748b" font-size="9.5">Equal charge every year</text>
  <line x1="532" y1="98" x2="562" y2="98" stroke="#db2777" stroke-width="2.4" stroke-dasharray="6,4"/>
  <text x="570" y="102" fill="#9d174d" font-size="11" font-weight="600">WDV (Declining)</text>
  <text x="532" y="117" fill="#64748b" font-size="9.5">Higher charge in early yrs</text>
</svg>`, 'SLM reduces book value linearly to scrap value; WDV drops sharply in early years and tapers off asymptotically.')}

${key('<b>Bills of Exchange (Negotiable Instruments Act, 1881):</b> 3 parties — <b>Drawer</b> (maker/creditor), <b>Drawee</b> (acceptor/debtor), <b>Payee</b> (recipient of payment). Always add <b>3 days of grace</b> to calculate the due date of a term bill. If a bill is dishonoured, <b>noting charges</b> are paid by the holder and recovered from the drawee.')}

<h3 data-sec="Bank Reconciliation Statement (BRS)">5. Bank Reconciliation Statement (BRS)</h3>
${C('A <b>BRS</b> is a periodic statement (not a ledger account) prepared by the account holder to reconcile differences between the <b>Cash Book (bank column)</b> and the <b>Pass Book (bank statement)</b>.')}

${T(
  ['Timing / Error Item', 'Starting: Favourable Cash Book (Dr)', 'Starting: Favourable Pass Book (Cr)'],
  [
    ['Cheques issued but <b>not yet presented</b>', '<b>+ Add</b>', '<b>− Less</b>'],
    ['Cheques deposited but <b>not yet cleared</b>', '<b>− Less</b>', '<b>+ Add</b>'],
    ['Interest / dividend <b>credited directly by bank</b>', '<b>+ Add</b>', '<b>− Less</b>'],
    ['Bank charges / standing order <b>debited by bank</b>', '<b>− Less</b>', '<b>+ Add</b>'],
    ['Direct deposit by customer in bank', '<b>+ Add</b>', '<b>− Less</b>'],
    ['Dishonour of cheque (recorded only in pass book)', '<b>− Less</b>', '<b>+ Add</b>'],
  ]
)}

${trap('If starting with an <b>Unfavourable (Overdraft)</b> balance in the Cash Book or Pass Book, reverse every single sign (+ becomes −, and − becomes +).')}

<h3 data-sec="Rectification of Errors">6. Rectification of Errors</h3>
${C('Errors are classified into two broad groups: those <b>not affecting</b> the Trial Balance (two-sided errors) and those <b>affecting</b> the Trial Balance (one-sided errors, routed through a <b>Suspense Account</b> until located).')}

${T(
  ['Error Type', 'Example', 'Affects Trial Balance?'],
  [
    ['<b>Complete Omission</b>', 'Credit sale completely unrecorded in journal', 'No (both Dr &amp; Cr missed)'],
    ['<b>Principle</b>', 'Machinery purchase debited to Purchases A/c (Cap. vs Rev.)', 'No (wrong class, right side)'],
    ['<b>Commission (Wrong A/c)</b>', 'Cash received from Ram credited to Shyam', 'No (same amount, same side)'],
    ['<b>Compensating</b>', 'Purchases undercast by ₹500 &amp; Sales undercast by ₹500', 'No (errors cancel out)'],
    ['<b>Partial Omission / Casting</b>', 'Sales book overcast by ₹1,000; posting omitted on one side', '<b>Yes</b> (use Suspense A/c)'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex(
  '1. Accounting Concept vs Convention (SSC CGL 2023)',
  'Which of the following is regarded as an accounting convention and NOT as an accounting concept?',
  '<b>Answer: Conservatism (Prudence)</b>. Going concern, accrual, dual aspect, and business entity are accounting <i>concepts</i>; conservatism, consistency, materiality, and full disclosure are the four <i>conventions</i>.'
)}
${ex(
  '2. Capital vs Revenue Expenditure (SSC CGL 2023)',
  'Which of the following is NOT regarded as a revenue expenditure?',
  '<b>Answer: Expenditure on installation/erection of new machinery</b>. Any cost incurred to bring a fixed asset to working condition is a <i>capital expenditure</i> and is added to the asset cost.'
)}
${ex(
  '3. Bank Reconciliation Statement (SSC CGL 2023)',
  'When BRS is started with a favourable balance as per Cash Book, which of the following will be ADDED?',
  '<b>Answer: Cheques issued but not yet presented for payment</b> (or direct deposits / bank interest credited). Because the Cash Book already deducted these cheques while the Pass Book has not, we add them back to reach the Pass Book balance.'
)}
${ex(
  '4. Depreciation — SLM Formula',
  'A machine costs ₹1,00,000 with installation charges of ₹10,000, scrap value of ₹10,000, and useful life of 5 years. Find annual depreciation under SLM.',
  'Total cost $C = 1,00,000 + 10,000 = \\text{₹}1,10,000$. Using $D = \\frac{C - S}{n} = \\frac{1,10,000 - 10,000}{5} = \\text{₹}20,000/\\text{year}$.'
)}
${ex(
  '5. Manufacturing Account &amp; Error of Principle',
  'State (a) the main object of Manufacturing Account, and (b) the type of error when wages paid for installing a machine are debited to Wages A/c.',
  '(a) To ascertain the <b>Cost of Production / Goods Manufactured</b>. (b) <b>Error of Principle</b> (capital expenditure wrongly treated as revenue expenditure; does <i>not</i> affect Trial Balance).'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before Paper-III', [
  '<b>4 Conventions:</b> Conservatism, Consistency, Materiality, Full Disclosure — everything else is a Concept.',
  '<b>DEAD CLIC:</b> Debit increases Expenses, Assets, Drawings; Credit increases Liabilities, Income, Capital.',
  '<b>Trial Balance:</b> Proves arithmetical accuracy only; misses Principle, Commission, Complete Omission, Compensating errors.',
  '<b>SLM vs WDV:</b> SLM = constant charge on original cost; WDV = fixed % on opening book value (never zero).',
  '<b>BRS Favourable Cash Book:</b> Add unpresented cheques &amp; bank credits; Less uncleared cheques &amp; bank charges.',
  '<b>Bills of Exchange:</b> Always add <b>3 days of grace</b> to the due date of a term bill.',
])}
{{CTA}}`
