import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Paper-III (AAO) revision sheet covering CAG constitutional powers, auditing fundamentals, vouching, verification, audit reports, Income Tax slabs/heads/deductions, GST & ITC, and TDS.',
  refs: ['CAG (DPC) Act, 1971 & Constitution Arts. 148–151', 'Income Tax Act, 1961 & CGST/IGST Acts', 'SSC CGL Tier-II Paper-III PYQs 2017–2026'],
  scope: 'CAG & IA&AD, audit types, errors, vouching & verification, audit reports, Income Tax heads/slabs/deductions, GST (CGST/SGST/IGST/ITC), TDS basics',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '23 tagged MCQs in SSC CGL Paper-III (AAO); heavy focus on CAG Articles 148–151, DPC Act 1971 & error classification.'],
  ['Focus', 'CAG oath/salary/tenure, Finance Commission devolution, vouching vs verification, audit opinion types, Income Tax heads, GST ITC rules & TDS.'],
  ['Traps', 'Confusing Art. 148(4) bar on further office, Section 17 (stores & stock) vs Section 16 (receipts), error of principle vs omission, and CGST↔SGST cross-utilization ban.'],
])}

${MAP('Concept Map — Auditing & Taxation', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="at-map-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="245" y="10" width="190" height="32" rx="6" fill="#1e293b"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="12" font-weight="bold">Auditing &amp; Taxation</text>

  <line x1="290" y1="42" x2="90" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#at-map-arr)"/>
  <line x1="322" y1="42" x2="255" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#at-map-arr)"/>
  <line x1="358" y1="42" x2="425" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#at-map-arr)"/>
  <line x1="390" y1="42" x2="590" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#at-map-arr)"/>

  <rect x="12" y="78" width="155" height="60" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="89.5" y="98" text-anchor="middle" fill="#0c4a6e" font-family="sans-serif" font-size="11" font-weight="bold">1. CAG &amp; IA&amp;AD</text>
  <text x="89.5" y="114" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">Arts. 148–151</text>
  <text x="89.5" y="128" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">DPC Act, 1971</text>

  <rect x="179" y="78" width="155" height="60" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="256.5" y="98" text-anchor="middle" fill="#14532d" font-family="sans-serif" font-size="11" font-weight="bold">2. Audit Practice</text>
  <text x="256.5" y="114" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">Types &amp; Errors</text>
  <text x="256.5" y="128" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">Vouching &amp; Reports</text>

  <rect x="346" y="78" width="155" height="60" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="423.5" y="98" text-anchor="middle" fill="#78350f" font-family="sans-serif" font-size="11" font-weight="bold">3. Direct Taxes</text>
  <text x="423.5" y="114" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">5 Heads &amp; Slabs</text>
  <text x="423.5" y="128" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">Deductions &amp; TDS</text>

  <rect x="513" y="78" width="155" height="60" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
  <text x="590.5" y="98" text-anchor="middle" fill="#581c87" font-family="sans-serif" font-size="11" font-weight="bold">4. GST &amp; Devolution</text>
  <text x="590.5" y="114" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">CGST / SGST / IGST</text>
  <text x="590.5" y="128" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">ITC &amp; Finance Comm.</text>
</svg>`, 'Core pillars tested in SSC CGL Tier-II Paper-III (Auditing & Taxation).')}

<h3 data-sec="CAG & Constitutional Framework">1. CAG &amp; Constitutional Framework</h3>
${C('The <strong>Comptroller and Auditor General of India (CAG)</strong> is the guardian of the public purse, assisted by the <strong>Indian Audit and Accounts Department (IA&amp;AD)</strong>. SSC CGL repeatedly tests Articles 148–151, the Schedules for oath/salary, and sections of the CAG (DPC) Act, 1971.')}

${T(
  ['Article / Provision', 'Key Fact Tested in SSC'],
  [
    ['<strong>Article 148(1)</strong>', 'Appointed by the President of India by warrant under his hand and seal.'],
    ['<strong>Article 148(2)</strong>', 'Oath/affirmation as per the <strong>Third Schedule</strong> (same as Supreme Court judges).'],
    ['<strong>Article 148(3)</strong>', 'Salary &amp; service conditions determined by Parliament; currently charged per <strong>Second Schedule</strong> (equal to SC judge).'],
    ['<strong>Article 148(4)</strong>', '<strong>Not eligible for further office</strong> under Government of India or any State after ceasing to hold office.'],
    ['<strong>Article 148(6)</strong>', 'Administrative expenses of CAG office charged upon the <strong>Consolidated Fund of India</strong>.'],
    ['<strong>Article 149</strong>', 'Duties and powers prescribed by Parliament → enacted as <strong>CAG (DPC) Act, 1971</strong>.'],
    ['<strong>Article 150</strong>', 'Form of Union &amp; State accounts prescribed by the President on the <strong>advice of the CAG</strong>.'],
    ['<strong>Article 151</strong>', 'Audit reports submitted to the <strong>President</strong> (Union) / <strong>Governor</strong> (State), laid before Parliament / Legislature (examined by <strong>PAC</strong>).'],
    ['<strong>Tenure</strong>', '<strong>6 years or 65 years of age</strong>, whichever is earlier; removed like a Supreme Court judge.'],
  ]
)}

${T(
  ['CAG (DPC) Act, 1971', 'Statutory Mandate'],
  [
    ['<strong>Section 13</strong>', 'Audits all expenditure from Consolidated Fund of India, States &amp; UTs with Legislative Assembly; all Contingency &amp; Public Account transactions.'],
    ['<strong>Section 14</strong>', 'Audits bodies/authorities substantially financed by Union/State grants or loans (≥ ₹25 lakh &amp; ≥ 75% of total expenditure, or ≥ ₹1 crore).'],
    ['<strong>Section 16</strong>', 'Audits all <strong>receipts</strong> payable into the Consolidated Fund of India and of each State/UT with Legislature.'],
    ['<strong>Section 17</strong>', 'Authority to audit and report on accounts of <strong>stores and stock</strong> kept in any Union/State office or department.'],
    ['<strong>Section 18</strong>', 'Powers to inspect any office/organisation, call for any records/files, and question the executive.'],
    ['<strong>Section 19</strong>', 'Audit of Government Companies (under Companies Act) and Corporations.'],
  ]
)}

${key('The <strong>15th Finance Commission</strong> (Art. 280) recommends vertical devolution of <strong>41%</strong> of net tax proceeds to States (1% lower than 14th FC due to newly created UTs of J&amp;K &amp; Ladakh). Horizontal criteria: Income Distance (45%), Population 2011 (15%), Area (15%), Demographic Performance (12.5%), Forest &amp; Ecology (10%), Tax &amp; Fiscal Efforts (2.5%).')}

${trap('In PYQs, students confuse <strong>Second Schedule</strong> (salary &amp; allowances) with <strong>Third Schedule</strong> (oath of office). Remember: <em>2 = Money (Salary), 3 = Oath</em>.')}

<h3 data-sec="Auditing Types & Process">2. Auditing Types &amp; Process Flow</h3>
${C('<strong>Auditing</strong> is the independent examination of financial statements of an entity with a view to expressing an opinion thereon. It is broader than accounting (starts where accounting ends).')}

${MAP('Audit Process Flow', `<svg viewBox="0 0 680 104" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="at-aud-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="96" height="58" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.2"/>
  <text x="56" y="45" text-anchor="middle" fill="#134e4a" font-family="sans-serif" font-size="10.5" font-weight="bold">1. Planning</text>
  <text x="56" y="61" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="8.5">Scope &amp; Strategy</text>

  <line x1="104" y1="49" x2="120" y2="49" stroke="#0f766e" stroke-width="1.5" marker-end="url(#at-aud-arr)"/>

  <rect x="122" y="20" width="96" height="58" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="170" y="45" text-anchor="middle" fill="#0c4a6e" font-family="sans-serif" font-size="10.5" font-weight="bold">2. Risk Eval.</text>
  <text x="170" y="61" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="8.5">Internal Controls</text>

  <line x1="218" y1="49" x2="234" y2="49" stroke="#0f766e" stroke-width="1.5" marker-end="url(#at-aud-arr)"/>

  <rect x="236" y="20" width="96" height="58" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="284" y="45" text-anchor="middle" fill="#78350f" font-family="sans-serif" font-size="10.5" font-weight="bold">3. Vouching</text>
  <text x="284" y="61" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="8.5">Books &amp; Vouchers</text>

  <line x1="332" y1="49" x2="348" y2="49" stroke="#0f766e" stroke-width="1.5" marker-end="url(#at-aud-arr)"/>

  <rect x="350" y="20" width="96" height="58" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="1.2"/>
  <text x="398" y="45" text-anchor="middle" fill="#831843" font-family="sans-serif" font-size="10.5" font-weight="bold">4. Verification</text>
  <text x="398" y="61" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="8.5">Assets &amp; Liabilities</text>

  <line x1="446" y1="49" x2="462" y2="49" stroke="#0f766e" stroke-width="1.5" marker-end="url(#at-aud-arr)"/>

  <rect x="464" y="20" width="96" height="58" rx="6" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
  <text x="512" y="45" text-anchor="middle" fill="#581c87" font-family="sans-serif" font-size="10.5" font-weight="bold">5. Review</text>
  <text x="512" y="61" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="8.5">Audit Evidence</text>

  <line x1="560" y1="49" x2="576" y2="49" stroke="#0f766e" stroke-width="1.5" marker-end="url(#at-aud-arr)"/>

  <rect x="578" y="20" width="94" height="58" rx="6" fill="#1e293b"/>
  <text x="625" y="45" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="10.5" font-weight="bold">6. Report</text>
  <text x="625" y="61" text-anchor="middle" fill="#cbd5e1" font-family="sans-serif" font-size="8.5">Audit Opinion</text>
</svg>`, 'End-to-end statutory audit workflow from engagement planning to issuing the audit opinion.')}

${T(
  ['Audit Type', 'Purpose / Key Feature'],
  [
    ['<strong>Statutory Audit</strong>', 'Compulsory by law (e.g., Companies Act, 2013; Banking Regulation Act). Auditor appointed by shareholders/AGM.'],
    ['<strong>Internal Audit</strong>', 'Optional/mandatory for specified large firms; evaluates internal controls &amp; efficiency; reports to management/audit committee.'],
    ['<strong>Continuous Audit</strong>', 'Detailed checking done throughout the year at regular intervals; ideal for large organisations (banks, big corporates).'],
    ['<strong>Periodical / Final Audit</strong>', 'Conducted once a year after accounts are closed and finalized; economical for small/medium firms.'],
    ['<strong>Interim Audit</strong>', 'Conducted between two annual audits (e.g., for declaring interim dividend or half-yearly results).'],
    ['<strong>Cost Audit</strong>', 'Verification of cost accounting records (Section 148, Companies Act, 2013) by a Cost Accountant (CMA).'],
    ['<strong>Tax Audit</strong>', 'Under Section 44AB of Income Tax Act, 1961 by a Chartered Accountant (CA).'],
    ['<strong>Performance / Propriety Audit</strong>', 'Checks the 3 Es (Economy, Efficiency, Effectiveness) and whether public money was spent wisely (CAG hallmark).'],
  ]
)}

<h3 data-sec="Accounting Errors, Vouching & Verification">3. Accounting Errors, Vouching &amp; Verification</h3>
${C('SSC frequently asks candidates to classify accounting errors and distinguish <strong>vouching</strong> (the "backbone of auditing") from <strong>verification</strong>.')}

${T(
  ['Type of Error', 'Definition &amp; Example', 'Affects Trial Balance?'],
  [
    ['<strong>Error of Omission</strong>', 'Complete omission (not in journal at all) vs <em>Partial omission</em> (recorded in sales book, not posted to personal A/c).', 'Complete: <strong>No</strong> · Partial: <strong>Yes</strong>'],
    ['<strong>Error of Commission</strong>', 'Wrong posting, wrong casting (undercast/overcast), wrong carry-forward, or wrong amount (e.g., Purchases book undercast by ₹100).', 'Usually <strong>Yes</strong> (wrong side/amount)'],
    ['<strong>Error of Principle</strong>', 'Violates accounting principles — treating revenue item as capital or vice versa (e.g., salary paid debited to Furniture A/c).', '<strong>No</strong>'],
    ['<strong>Compensating Error</strong>', 'Two or more errors cancel each other out (e.g., ₹500 short debit in A’s A/c &amp; ₹500 short credit in B’s A/c).', '<strong>No</strong>'],
  ]
)}

${VS(
  'Vouching',
  ['Examines documentary evidence (vouchers, invoices, receipts) supporting entries in books of original entry.', 'Called the <strong>backbone of auditing</strong>.', 'Focuses on <em>transactions</em> during the year.', 'Done by junior/audit staff continuously.'],
  'Verification',
  ['Confirms actual existence, ownership, possession, valuation &amp; disclosure of assets and liabilities.', 'Broader than vouching (includes valuation).', 'Focuses on <em>balance sheet items</em> at year-end.', 'Done by senior auditor / auditor himself.']
)}

${key('<strong>Audit Report Opinions (SA 700 / 705):</strong> (1) <strong>Unqualified (Clean)</strong> — financial statements give a true &amp; fair view; (2) <strong>Qualified</strong> — "except for" specific material but <em>not pervasive</em> misstatements; (3) <strong>Adverse</strong> — misstatements are <em>material and pervasive</em> (do not give true &amp; fair view); (4) <strong>Disclaimer of Opinion</strong> — auditor unable to obtain sufficient evidence and the effect is pervasive.')}

<h3 data-sec="Income Tax: Heads, Slabs & Deductions">4. Income Tax: 5 Heads, Slabs &amp; Deductions</h3>
${C('Direct tax is levied directly on income/wealth where the <strong>impact and incidence fall on the same person</strong> (Income Tax Act, 1961). Total Income is computed across <strong>five heads</strong>, then reduced by Chapter VI-A deductions.')}

${MAP('Tax Structure & 5 Heads of Income Tree', `<svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg">
  <rect x="240" y="10" width="200" height="30" rx="6" fill="#1e293b"/>
  <text x="340" y="29" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="11.5" font-weight="bold">Taxes in India</text>

  <line x1="295" y1="40" x2="210" y2="62" stroke="#475569" stroke-width="1.4"/>
  <line x1="385" y1="40" x2="540" y2="62" stroke="#475569" stroke-width="1.4"/>

  <rect x="65" y="62" width="290" height="24" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="210" y="78" text-anchor="middle" fill="#78350f" font-family="sans-serif" font-size="10.5" font-weight="bold">Direct Tax (Income Tax — 5 Heads)</text>

  <rect x="445" y="62" width="190" height="24" rx="5" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
  <text x="540" y="78" text-anchor="middle" fill="#581c87" font-family="sans-serif" font-size="10.5" font-weight="bold">Indirect Tax (GST / Customs)</text>

  <line x1="120" y1="86" x2="62" y2="106" stroke="#d97706" stroke-width="1"/>
  <line x1="165" y1="86" x2="152" y2="106" stroke="#d97706" stroke-width="1"/>
  <line x1="210" y1="86" x2="242" y2="106" stroke="#d97706" stroke-width="1"/>
  <line x1="255" y1="86" x2="332" y2="106" stroke="#d97706" stroke-width="1"/>
  <line x1="300" y1="86" x2="422" y2="106" stroke="#d97706" stroke-width="1"/>

  <rect x="14" y="106" width="84" height="34" rx="4" fill="#fffbeb" stroke="#f59e0b" stroke-width="1"/>
  <text x="56" y="121" text-anchor="middle" fill="#78350f" font-family="sans-serif" font-size="9" font-weight="bold">Salaries</text>
  <text x="56" y="133" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="8">Sec. 15–17</text>

  <rect x="106" y="106" width="84" height="34" rx="4" fill="#fffbeb" stroke="#f59e0b" stroke-width="1"/>
  <text x="148" y="121" text-anchor="middle" fill="#78350f" font-family="sans-serif" font-size="9" font-weight="bold">House Prop.</text>
  <text x="148" y="133" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="8">Sec. 22–27</text>

  <rect x="198" y="106" width="84" height="34" rx="4" fill="#fffbeb" stroke="#f59e0b" stroke-width="1"/>
  <text x="240" y="121" text-anchor="middle" fill="#78350f" font-family="sans-serif" font-size="9" font-weight="bold">PGBP</text>
  <text x="240" y="133" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="8">Sec. 28–44</text>

  <rect x="290" y="106" width="84" height="34" rx="4" fill="#fffbeb" stroke="#f59e0b" stroke-width="1"/>
  <text x="332" y="121" text-anchor="middle" fill="#78350f" font-family="sans-serif" font-size="9" font-weight="bold">Capital Gains</text>
  <text x="332" y="133" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="8">Sec. 45–55</text>

  <rect x="382" y="106" width="84" height="34" rx="4" fill="#fffbeb" stroke="#f59e0b" stroke-width="1"/>
  <text x="424" y="121" text-anchor="middle" fill="#78350f" font-family="sans-serif" font-size="9" font-weight="bold">Other Sources</text>
  <text x="424" y="133" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="8">Sec. 56–59</text>

  <line x1="540" y1="86" x2="540" y2="106" stroke="#9333ea" stroke-width="1"/>
  <rect x="480" y="106" width="120" height="34" rx="4" fill="#faf5ff" stroke="#a855f7" stroke-width="1"/>
  <text x="540" y="121" text-anchor="middle" fill="#581c87" font-family="sans-serif" font-size="9" font-weight="bold">CGST / SGST / IGST</text>
  <text x="540" y="133" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="8">101st Amend. 2016</text>
</svg>`, 'Classification of Indian taxes into Direct (5 Heads under IT Act, 1961) and Indirect (GST).')}

${bento(
  span(6, F('Total Income Formula', '$\\text{TI} = \\text{GTI} - \\text{Chapter VI-A Deductions}$', 'GTI = sum of 5 heads after clubbing & set-off')),
  span(6, F('Tax + Cess', '$\\text{Payable} = (\\text{Tax} - \\text{Rebate u/s 87A} + \\text{Surcharge}) \\times 1.04$', '4% Health & Education Cess'))
)}

${T(
  ['New Tax Regime Slab (u/s 115BAC — Default)', 'Tax Rate', 'Key Deductions (Old Regime)'],
  [
    ['Up to ₹3,00,000', '<strong>Nil</strong>', '<strong>80C</strong>: LIC, PPF, ELSS, EPF, NSC (max ₹1.5 lakh)'],
    ['₹3,00,001 – ₹7,00,000', '<strong>5%</strong>', '<strong>80CCD(1B)</strong>: NPS extra deduction (₹50,000)'],
    ['₹7,00,001 – ₹10,00,000', '<strong>10%</strong>', '<strong>80D</strong>: Health insurance (₹25k self; ₹50k sr. citizen)'],
    ['₹10,00,001 – ₹12,00,000', '<strong>15%</strong>', '<strong>80E</strong>: Education loan interest (no cap, 8 yrs)'],
    ['₹12,00,001 – ₹15,00,000', '<strong>20%</strong>', '<strong>80G</strong>: Charitable donations (50% or 100%)'],
    ['Above ₹15,00,000', '<strong>30%</strong>', '<strong>80TTA / 80TTB</strong>: Savings interest (₹10k / ₹50k)'],
  ]
)}

${trap('Standard deduction is allowed in the <strong>New Regime</strong> too (₹75,000 under Budget 2024 updates; ₹50,000 earlier), while 80C/80D/HRA are <strong>only in the Old Regime</strong>. Rebate u/s <strong>87A</strong> makes income up to ₹7 lakh tax-free in the New Regime (₹5 lakh in Old).')}

<h3 data-sec="GST Structure, ITC & TDS Basics">5. GST Structure, ITC Flow &amp; TDS Basics</h3>
${C('<strong>Goods and Services Tax (GST)</strong> was introduced via the <strong>101st Constitutional Amendment Act, 2016</strong> (w.e.f. 1 July 2017). It is a <strong>destination-based, multi-stage, value-added</strong> indirect tax governed by the <strong>GST Council</strong> (Article 279A, chaired by the Union Finance Minister).')}

${MAP('GST Input Tax Credit (ITC) Set-Off Priority Flow', `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="at-gst-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#6b21a8"/>
    </marker>
  </defs>
  <rect x="20" y="14" width="145" height="28" rx="5" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="92.5" y="32" text-anchor="middle" fill="#4c1d95" font-family="sans-serif" font-size="10.5" font-weight="bold">IGST Credit (1st)</text>

  <rect x="20" y="50" width="145" height="28" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="92.5" y="68" text-anchor="middle" fill="#0c4a6e" font-family="sans-serif" font-size="10.5" font-weight="bold">CGST Credit</text>

  <rect x="20" y="86" width="145" height="28" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="92.5" y="104" text-anchor="middle" fill="#14532d" font-family="sans-serif" font-size="10.5" font-weight="bold">SGST / UTGST Credit</text>

  <rect x="268" y="14" width="145" height="28" rx="5" fill="#7c3aed"/>
  <text x="340.5" y="32" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="10.5" font-weight="bold">IGST Output</text>

  <rect x="268" y="50" width="145" height="28" rx="5" fill="#0284c7"/>
  <text x="340.5" y="68" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="10.5" font-weight="bold">CGST Output</text>

  <rect x="268" y="86" width="145" height="28" rx="5" fill="#16a34a"/>
  <text x="340.5" y="104" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="10.5" font-weight="bold">SGST / UTGST Output</text>

  <line x1="165" y1="28" x2="266" y2="28" stroke="#6b21a8" stroke-width="1.5" marker-end="url(#at-gst-arr)"/>
  <line x1="165" y1="28" x2="266" y2="62" stroke="#6b21a8" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#at-gst-arr)"/>
  <line x1="165" y1="28" x2="266" y2="96" stroke="#6b21a8" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#at-gst-arr)"/>
  <line x1="165" y1="64" x2="266" y2="64" stroke="#0284c7" stroke-width="1.5" marker-end="url(#at-gst-arr)"/>
  <line x1="165" y1="64" x2="266" y2="30" stroke="#0284c7" stroke-width="1.1" stroke-dasharray="4 3" marker-end="url(#at-gst-arr)"/>
  <line x1="165" y1="100" x2="266" y2="100" stroke="#16a34a" stroke-width="1.5" marker-end="url(#at-gst-arr)"/>
  <line x1="165" y1="100" x2="266" y2="32" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="4 3" marker-end="url(#at-gst-arr)"/>

  <rect x="448" y="24" width="212" height="72" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="554" y="47" text-anchor="middle" fill="#991b1b" font-family="sans-serif" font-size="10.5" font-weight="bold">RULE: NO CROSS-UTILIZATION</text>
  <text x="554" y="65" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">CGST credit CANNOT pay SGST</text>
  <text x="554" y="80" text-anchor="middle" fill="#334155" font-family="sans-serif" font-size="9.5">SGST credit CANNOT pay CGST</text>
</svg>`, 'Mandatory GST ITC utilization rule: exhaust IGST credit first, then CGST/SGST for own head and IGST; never cross-set CGST against SGST.')}

${T(
  ['TDS Section', 'Nature of Payment', 'Typical Rate &amp; Note'],
  [
    ['<strong>192</strong>', 'Salary', 'As per applicable individual income tax slab rate.'],
    ['<strong>194A</strong>', 'Interest other than securities (bank FD, etc.)', '<strong>10%</strong> (threshold ₹40,000; ₹50,000 for senior citizens).'],
    ['<strong>194C</strong>', 'Payment to Contractors / Sub-contractors', '<strong>1%</strong> (Ind/HUF) · <strong>2%</strong> (Others).'],
    ['<strong>194I</strong>', 'Rent (Plant/Machinery vs Land/Building)', '<strong>2%</strong> (Plant/Machinery) · <strong>10%</strong> (Land/Building).'],
    ['<strong>194J</strong>', 'Professional / Technical Fees', '<strong>10%</strong> (Professional) · <strong>2%</strong> (Technical).'],
    ['<strong>206AA</strong>', 'No PAN furnished by deductee', 'Higher rate or <strong>20%</strong> (whichever is higher).'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. CAG Constitutional Provisions (SSC CGL PYQ)',
  'The CAG takes oath as per which Schedule, and his salary is determined as per which Schedule of the Constitution of India?',
  '<strong>Answer:</strong> Oath → <strong>Third Schedule</strong> (Art. 148(2)); Salary → <strong>Second Schedule</strong> (Art. 148(3), equal to a Supreme Court Judge).'
)}

${ex(
  '2. Error Classification — Principle (SSC CGL PYQ)',
  'Salary paid to Mr. Viraat, a clerk, for August 2023 was debited to the Furniture Account instead of the Salary Account. What type of error is this?',
  '<strong>Answer: Error of Principle.</strong> A revenue expenditure (salary) has been wrongly recorded as a capital expenditure (furniture). It does <strong>not</strong> affect Trial Balance agreement.'
)}

${ex(
  '3. Dual Error Classification (SSC CGL PYQ)',
  'Classify: (i) Credit sale of ₹1,500 to Piyush recorded in Sales Book but not posted to Piyush’s A/c; (ii) Purchases Book undercast by ₹100.',
  '<strong>Answer:</strong> (i) <strong>Error of Partial Omission</strong> (affects Trial Balance); (ii) <strong>Error of Commission</strong> (wrong casting; also affects Trial Balance).'
)}

${ex(
  '4. GST Input Tax Credit (ITC) Set-Off',
  'A trader has IGST output ₹12,000, CGST output ₹5,000, SGST output ₹5,000. Available ITC: IGST ₹10,000, CGST ₹6,000, SGST ₹4,000. Compute cash tax payable.',
  '<strong>Answer:</strong> (1) Exhaust IGST ITC ₹10,000 against IGST output → ₹2,000 IGST left. (2) CGST ITC ₹6,000 pays CGST output ₹5,000 → ₹1,000 surplus pays IGST → ₹1,000 IGST left. (3) SGST ITC ₹4,000 pays SGST output ₹5,000 → <strong>₹1,000 SGST cash</strong> + <strong>₹1,000 IGST cash</strong> = <strong>₹2,000 total cash payable</strong>.'
)}

${ex(
  '5. Audit Opinion Selection',
  'During statutory audit, the auditor finds material misstatements in inventory valuation that are confined to one account and not pervasive to the financial statements. Which opinion should be issued?',
  '<strong>Answer: Qualified Opinion</strong> ("except for"). An <em>Adverse</em> opinion is issued only when misstatements are both <strong>material and pervasive</strong>.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam recall before Paper-III', [
  '<strong>CAG Articles:</strong> 148 (office/oath/bar on further office), 149 (DPC Act 1971), 150 (form of accounts), 151 (reports to President/Governor).',
  '<strong>DPC Act 1971:</strong> Sec. 13 (expenditure), Sec. 16 (receipts), Sec. 17 (stores &amp; stock), Sec. 18 (inspection powers).',
  '<strong>Errors not affecting Trial Balance:</strong> Complete Omission, Error of Principle, Compensating Error.',
  '<strong>Vouching = Transactions</strong> (backbone of audit); <strong>Verification = Assets &amp; Liabilities</strong> (existence, ownership, valuation).',
  '<strong>4 Audit Opinions:</strong> Unqualified (clean), Qualified (material, not pervasive), Adverse (material &amp; pervasive), Disclaimer (no evidence, pervasive).',
  '<strong>GST Council:</strong> Art. 279A; 101st Amendment; <strong>CGST ↔ SGST</strong> cross-utilization is strictly prohibited.',
  '<strong>Direct Tax:</strong> 5 heads (Salary, House Property, PGBP, Capital Gains, Other Sources); 4% Health &amp; Education Cess.',
])}
{{CTA}}`
