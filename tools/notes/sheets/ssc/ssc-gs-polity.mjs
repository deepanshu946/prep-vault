import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield Indian Polity revision for SSC CGL: Schedules, Parts, Articles, Fundamental Rights, Writs, Parliament, President/PM/SC, Constitutional Bodies, Amendments, and the 2023 Criminal Laws.',
  refs: ['M. Laxmikanth — Indian Polity', 'Constitution of India (Bare Act)', 'SSC CGL PYQs 2017–2026 (655 Qs)'],
  scope: 'Making of the Constitution · Schedules & Parts · Fundamental Rights, Writs & DPSPs · Union Executive · Parliament · Judiciary & BNS/BSA 2023 · Emergency · Constitutional Bodies · Local Government · Amendments',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['PYQs', '655 total (2017–2026). Making of Constitution (586), Judiciary (24), Constitutional Bodies (17), Parliament & Amendments (7 each), FR/FD (6).'],
  ['Focus', 'Schedules (1–12), key Articles (12–51A, 352–360, 368), Writs, Constitutional Bodies, Major Amendments (42nd, 44th, 73rd, 74th, 86th, 101st, 106th), and BNS/BSA 2023.'],
  ['Traps', 'Confusing Art. 32 vs 226, Art. 352/356/360 safeguards, VP vs President electoral college, and Money Bill (Art. 110) vs Finance Bill (Art. 117).'],
])}

${MAP('Polity Architecture — Concept Map', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Indian Polity Concept Map">
  <defs>
    <marker id="pol-cmap-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b5b92"/>
    </marker>
  </defs>
  <rect x="250" y="10" width="180" height="34" rx="7" fill="#1e3a6e"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Constitution of India</text>

  <line x1="280" y1="44" x2="80" y2="74" stroke="#3b5b92" stroke-width="1.4" marker-end="url(#pol-cmap-arr)"/>
  <line x1="315" y1="44" x2="210" y2="74" stroke="#3b5b92" stroke-width="1.4" marker-end="url(#pol-cmap-arr)"/>
  <line x1="340" y1="44" x2="340" y2="74" stroke="#3b5b92" stroke-width="1.4" marker-end="url(#pol-cmap-arr)"/>
  <line x1="365" y1="44" x2="470" y2="74" stroke="#3b5b92" stroke-width="1.4" marker-end="url(#pol-cmap-arr)"/>
  <line x1="400" y1="44" x2="600" y2="74" stroke="#3b5b92" stroke-width="1.4" marker-end="url(#pol-cmap-arr)"/>

  <rect x="16" y="76" width="128" height="48" rx="6" fill="#eef3fb" stroke="#3b5b92"/>
  <text x="80" y="96" text-anchor="middle" fill="#1e3a6e" font-size="11" font-weight="700">Framework</text>
  <text x="80" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Parts, Schedules, Preamble</text>

  <rect x="150" y="76" width="120" height="48" rx="6" fill="#eef3fb" stroke="#3b5b92"/>
  <text x="210" y="96" text-anchor="middle" fill="#1e3a6e" font-size="11" font-weight="700">Rights &amp; Duties</text>
  <text x="210" y="112" text-anchor="middle" fill="#334155" font-size="9.5">FR, Writs, DPSP, FD</text>

  <rect x="278" y="76" width="124" height="48" rx="6" fill="#eef3fb" stroke="#3b5b92"/>
  <text x="340" y="96" text-anchor="middle" fill="#1e3a6e" font-size="11" font-weight="700">Union &amp; State</text>
  <text x="340" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Exec, Parliament, SC/HC</text>

  <rect x="410" y="76" width="120" height="48" rx="6" fill="#eef3fb" stroke="#3b5b92"/>
  <text x="470" y="96" text-anchor="middle" fill="#1e3a6e" font-size="11" font-weight="700">Institutions</text>
  <text x="470" y="112" text-anchor="middle" fill="#334155" font-size="9.5">EC, CAG, UPSC, FC</text>

  <rect x="538" y="76" width="126" height="48" rx="6" fill="#eef3fb" stroke="#3b5b92"/>
  <text x="601" y="96" text-anchor="middle" fill="#1e3a6e" font-size="11" font-weight="700">Dynamics</text>
  <text x="601" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Emergency, Amend, PRI</text>
</svg>`, 'Core architecture of Indian Polity for rapid SSC CGL recall.')}

<h3 data-sec="Making of the Constitution & Schedules">1. Making of the Constitution &amp; Schedules</h3>
${C('The Constituent Assembly (Cabinet Mission Plan, 1946) took <b>2 years, 11 months, 18 days</b> to frame the Constitution. Originally it had <b>395 Articles, 22 Parts, and 8 Schedules</b>; today it has <b>448+ Articles, 25 Parts, and 12 Schedules</b>.')}

${TIMELINE('Constitutional Milestones', [
  ['1946 (Dec 9)', 'First sitting; Dr. Sachchidananda Sinha (temp. President). Dec 11: Dr. Rajendra Prasad elected President; Dec 13: Nehru moved Objectives Resolution.'],
  ['1947 (Aug 29)', 'Drafting Committee formed — Chairman: Dr. B.R. Ambedkar (7 members total).'],
  ['1949 (Nov 26)', 'Constitution adopted &amp; enacted (Constitution Day / Samvidhan Diwas).'],
  ['1950 (Jan 26)', 'Constitution came into full force (Republic Day); National Emblem adopted.'],
  ['1973', 'Kesavananda Bharati case: Basic Structure Doctrine propounded (13-judge bench).'],
])}

${T(
  ['Schedule', 'Subject Matter (Mnemonic: TEARS OF OLD PM)', 'Key SSC Detail'],
  [
    ['1st', '<b>T</b>erritories — States &amp; UTs', 'Names &amp; territorial extent (28 States, 8 UTs)'],
    ['2nd', '<b>E</b>moluments — Salaries &amp; Allowances', 'President, Governor, Speaker, Judges, CAG'],
    ['3rd', '<b>A</b>ffirmations — Oaths', 'Ministers, MPs/MLAs, Judges, CAG (NOT President/VP/Governor)'],
    ['4th', '<b>R</b>ajya Sabha seats', 'Allocation of seats to States &amp; UTs (Delhi, Puducherry, J&amp;K)'],
    ['5th', '<b>S</b>cheduled Areas &amp; Tribes', 'Admin &amp; control (except 4 NE states)'],
    ['6th', '<b>O</b>ther Tribal Areas', 'AMTM: Assam, Meghalaya, Tripura, Mizoram'],
    ['7th', '<b>F</b>ederal Division of Powers', 'Union (100), State (61), Concurrent (52) Lists'],
    ['8th', '<b>O</b>fficial Languages', '22 languages (orig. 14; added: Sindhi, KMN, BDMS)'],
    ['9th', '<b>L</b>and Reforms &amp; Protected Acts', 'Added by 1st Amend (1951); open to judicial review post-1973'],
    ['10th', '<b>D</b>efection (Anti-Defection Law)', 'Added by 52nd Amend (1985); Speaker decides'],
    ['11th', '<b>P</b>anchayats', '73rd Amend (1992); 29 subjects (Art. 243G)'],
    ['12th', '<b>M</b>unicipalities', '74th Amend (1992); 18 subjects (Art. 243W)'],
  ]
)}

${T(
  ['Source Country', 'Borrowed Features'],
  [
    ['UK (British)', 'Parliamentary govt, Rule of Law, Single citizenship, Cabinet system, Writs, Bicameralism'],
    ['USA', 'Fundamental Rights, Judicial Review, Independent Judiciary, Impeachment of President, Preamble'],
    ['Ireland', 'Directive Principles (DPSP), Nomination of RS members, Method of President’s election'],
    ['Canada', 'Federation with strong Centre, Residuary powers with Centre, Governor’s appointment'],
    ['Australia', 'Concurrent List, Joint Sitting (Art. 108), Freedom of trade &amp; commerce'],
    ['Germany (Weimar)', 'Suspension of Fundamental Rights during Emergency'],
    ['USSR (Russia)', 'Fundamental Duties (Art. 51A), Justice (Social, Economic, Political) in Preamble'],
    ['South Africa', 'Procedure for Amendment (Art. 368), Election of Rajya Sabha members'],
    ['Japan', 'Procedure Established by Law (Art. 21)'],
  ]
)}

${trap('<b>Third Schedule Oath Exception:</b> President (Art. 60), Vice-President (Art. 69), and Governor (Art. 159) have their oaths in separate Articles, NOT in the 3rd Schedule.')}

<h3 data-sec="Three Organs of State">2. Three Organs of State &amp; Separation of Powers</h3>
${C('India follows a functional <b>separation of powers</b> with checks and balances. Unlike the US (strict separation), India’s Executive is drawn from and accountable to the Legislature (Art. 75(3)).')}

${MAP('Three Organs of Indian Government', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three Organs of State">
  <defs>
    <marker id="pol-org-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="24" y="24" width="190" height="106" rx="8" fill="#eef3fb" stroke="#1e3a6e" stroke-width="1.4"/>
  <rect x="24" y="24" width="190" height="28" rx="8" fill="#1e3a6e"/>
  <text x="119" y="42" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">LEGISLATURE (Makes Laws)</text>
  <text x="119" y="68" text-anchor="middle" fill="#1e293b" font-size="10">Parliament (Art. 79)</text>
  <text x="119" y="84" text-anchor="middle" fill="#334155" font-size="9.5">President + Rajya Sabha + Lok Sabha</text>
  <text x="119" y="102" text-anchor="middle" fill="#1e293b" font-size="10">State: Vidhan Sabha / Parishad</text>
  <text x="119" y="118" text-anchor="middle" fill="#64748b" font-size="9">Budget &amp; No-Confidence control</text>

  <rect x="245" y="24" width="190" height="106" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.4"/>
  <rect x="245" y="24" width="190" height="28" rx="8" fill="#0f766e"/>
  <text x="340" y="42" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">EXECUTIVE (Enforces Laws)</text>
  <text x="340" y="68" text-anchor="middle" fill="#1e293b" font-size="10">Union (Art. 52–78)</text>
  <text x="340" y="84" text-anchor="middle" fill="#334155" font-size="9.5">President, VP, PM, CoM, AG</text>
  <text x="340" y="102" text-anchor="middle" fill="#1e293b" font-size="10">State: Governor, CM, CoM, Adv. Gen</text>
  <text x="340" y="118" text-anchor="middle" fill="#64748b" font-size="9">Responsible to Lok Sabha (Art. 75)</text>

  <rect x="466" y="24" width="190" height="106" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
  <rect x="466" y="24" width="190" height="28" rx="8" fill="#b45309"/>
  <text x="561" y="42" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">JUDICIARY (Interprets Laws)</text>
  <text x="561" y="68" text-anchor="middle" fill="#1e293b" font-size="10">Integrated &amp; Independent</text>
  <text x="561" y="84" text-anchor="middle" fill="#334155" font-size="9.5">Supreme Court (Art. 124)</text>
  <text x="561" y="102" text-anchor="middle" fill="#1e293b" font-size="10">High Courts (Art. 214) &amp; Sub. Courts</text>
  <text x="561" y="118" text-anchor="middle" fill="#64748b" font-size="9">Judicial Review &amp; Basic Structure</text>

  <line x1="214" y1="68" x2="243" y2="68" stroke="#475569" stroke-width="1.2" marker-end="url(#pol-org-arr)"/>
  <line x1="245" y1="88" x2="216" y2="88" stroke="#475569" stroke-width="1.2" marker-end="url(#pol-org-arr)"/>
  <line x1="435" y1="68" x2="464" y2="68" stroke="#475569" stroke-width="1.2" marker-end="url(#pol-org-arr)"/>
  <line x1="466" y1="88" x2="437" y2="88" stroke="#475569" stroke-width="1.2" marker-end="url(#pol-org-arr)"/>
  <text x="340" y="146" text-anchor="middle" fill="#475569" font-size="9.5">Art. 50 (DPSP): Separation of Judiciary from Executive</text>
</svg>`, 'Checks and balances across India’s Legislature, Executive, and Judiciary.')}

<h3 data-sec="Fundamental Rights, Writs, DPSPs & Duties">3. Fundamental Rights, Writs, DPSPs &amp; Duties</h3>
${C('<b>Part III (Art. 12–35)</b> guarantees 6 Fundamental Rights (Right to Property was removed by the <b>44th Amendment, 1978</b> and moved to <b>Art. 300A</b>). They are justiciable and enforceable by the SC (Art. 32) and HCs (Art. 226).')}

${T(
  ['Category', 'Articles', 'Key Provisions'],
  [
    ['Right to Equality', '14–18', '14: Equality before law; 15: No discrimination; 16: Public employment; 17: Untouchability abolished; 18: Titles abolished'],
    ['Right to Freedom', '19–22', '19: 6 freedoms (speech, assembly, etc.); 20: Protection in conviction; 21: Life &amp; personal liberty; 21A: Free education (6–14 yrs, 86th Amend); 22: Arrest &amp; detention'],
    ['Against Exploitation', '23–24', '23: Forced labour &amp; trafficking banned; 24: Child labour (&lt;14 yrs) in hazardous work banned'],
    ['Freedom of Religion', '25–28', '25: Conscience &amp; propagation; 26: Religious affairs; 27: No tax for religion; 28: Religious instruction'],
    ['Cultural &amp; Educational', '29–30', '29: Protection of minorities’ interests; 30: Minorities’ right to run educational institutions'],
    ['Constitutional Remedies', '32', '“Heart &amp; Soul of Constitution” (Ambedkar); SC issues 5 Writs'],
  ]
)}

${MAP('Five Constitutional Writs Matrix (Art. 32 SC / Art. 226 HC)', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five Writs Matrix">
  <rect x="10" y="14" width="124" height="118" rx="6" fill="#eef3fb" stroke="#1e3a6e"/>
  <rect x="10" y="14" width="124" height="26" rx="6" fill="#1e3a6e"/>
  <text x="72" y="31" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Habeas Corpus</text>
  <text x="72" y="56" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">“To have the body”</text>
  <text x="72" y="76" text-anchor="middle" fill="#334155" font-size="8.8">Against illegal</text>
  <text x="72" y="89" text-anchor="middle" fill="#334155" font-size="8.8">detention</text>
  <text x="72" y="112" text-anchor="middle" fill="#0f766e" font-size="8.5" font-weight="600">Public &amp; Private</text>

  <rect x="144" y="14" width="124" height="118" rx="6" fill="#eef3fb" stroke="#1e3a6e"/>
  <rect x="144" y="14" width="124" height="26" rx="6" fill="#1e3a6e"/>
  <text x="206" y="31" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Mandamus</text>
  <text x="206" y="56" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">“We command”</text>
  <text x="206" y="76" text-anchor="middle" fill="#334155" font-size="8.8">Perform official</text>
  <text x="206" y="89" text-anchor="middle" fill="#334155" font-size="8.8">public duty</text>
  <text x="206" y="112" text-anchor="middle" fill="#b45309" font-size="8.5" font-weight="600">Not vs Pres/Gov</text>

  <rect x="278" y="14" width="124" height="118" rx="6" fill="#eef3fb" stroke="#1e3a6e"/>
  <rect x="278" y="14" width="124" height="26" rx="6" fill="#1e3a6e"/>
  <text x="340" y="31" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Prohibition</text>
  <text x="340" y="56" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">“To forbid”</text>
  <text x="340" y="76" text-anchor="middle" fill="#334155" font-size="8.8">Stop lower court</text>
  <text x="340" y="89" text-anchor="middle" fill="#334155" font-size="8.8">exceeding limits</text>
  <text x="340" y="112" text-anchor="middle" fill="#0f766e" font-size="8.5" font-weight="600">Preventive only</text>

  <rect x="412" y="14" width="124" height="118" rx="6" fill="#eef3fb" stroke="#1e3a6e"/>
  <rect x="412" y="14" width="124" height="26" rx="6" fill="#1e3a6e"/>
  <text x="474" y="31" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Certiorari</text>
  <text x="474" y="56" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">“To be certified”</text>
  <text x="474" y="76" text-anchor="middle" fill="#334155" font-size="8.8">Quash order of</text>
  <text x="474" y="89" text-anchor="middle" fill="#334155" font-size="8.8">inferior court</text>
  <text x="474" y="112" text-anchor="middle" fill="#0f766e" font-size="8.5" font-weight="600">Curative + Prev.</text>

  <rect x="546" y="14" width="124" height="118" rx="6" fill="#eef3fb" stroke="#1e3a6e"/>
  <rect x="546" y="14" width="124" height="26" rx="6" fill="#1e3a6e"/>
  <text x="608" y="31" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Quo Warranto</text>
  <text x="608" y="56" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="600">“By what authority”</text>
  <text x="608" y="76" text-anchor="middle" fill="#334155" font-size="8.8">Check legality of</text>
  <text x="608" y="89" text-anchor="middle" fill="#334155" font-size="8.8">public office claim</text>
  <text x="608" y="112" text-anchor="middle" fill="#b45309" font-size="8.5" font-weight="600">Public office only</text>
</svg>`, 'High Court writ jurisdiction (Art. 226) is wider than Supreme Court (Art. 32) because it also covers ordinary legal rights.')}

${VS('DPSPs (Part IV, Art. 36–51)', 'Non-justiciable policy guidelines. Key Articles: <b>40</b> (Village Panchayats), <b>43A</b> (Workers’ participation), <b>44</b> (Uniform Civil Code — Goa has a distinct common civil code), <b>45</b> (Early childhood care), <b>48A</b> (Environment), <b>50</b> (Separation of Judiciary), <b>51</b> (International peace).', 'Fundamental Duties (Part IVA, Art. 51A)', 'Added by <b>42nd Amend (1976)</b> on Swaran Singh Committee recommendation (originally 10; <b>11th duty</b> — education for children 6–14 yrs — added by <b>86th Amend, 2002</b>). Non-justiciable; apply only to citizens.')}

${key('<b>FRs exclusive to Indian citizens only:</b> Articles <b>15, 16, 19, 29, 30</b>. All other FRs apply to both citizens and foreigners (except enemy aliens).')}

<h3 data-sec="Union Executive: President, VP, PM & Governor">4. Union Executive: President, VP, PM &amp; Governor</h3>
${T(
  ['Office', 'Key Articles', 'Election / Appointment', 'Key Powers &amp; SSC Notes'],
  [
    ['President', '52–62', 'Indirect (STV): elected MPs + elected MLAs (incl. Delhi, Puducherry)', 'Nominal head; Min age 35; Impeachment (Art. 61 — all MPs); Pardon (Art. 72); Ordinance (Art. 123); Veto (Art. 111)'],
    ['Vice-President', '63–71', 'Indirect (STV): <b>ALL</b> MPs (elected + nominated) of LS &amp; RS; NO MLAs', 'Ex-officio Chairman of RS; Min age 35; Removal by RS absolute majority + LS simple majority'],
    ['Prime Minister', '74–75, 78', 'Appointed by President (leader of LS majority)', 'Real executive head; Chairman of NITI Aayog, NDC, Inter-State Council'],
    ['Governor', '153–167', 'Appointed by President (pleasure of President)', 'Min age 35; Pardon (Art. 161 — no death sentence); Ordinance (Art. 213); Reserve bill (Art. 200)'],
  ]
)}

${trap('<b>Electoral College Trap:</b> Nominated MPs do <b>NOT</b> vote in the Presidential election, but they <b>DO</b> vote in the Vice-Presidential election. State MLAs vote in the Presidential election, but <b>NOT</b> in the Vice-Presidential election.')}

<h3 data-sec="Parliament & Legislative Procedure">5. Parliament &amp; Legislative Procedure</h3>
${C('Parliament (Art. 79) consists of the <b>President</b>, <b>Rajya Sabha</b> (max 250; permanent body, 1/3rd retire every 2 years), and <b>Lok Sabha</b> (max 550 after 104th Amend removed Anglo-Indian seats; 5-year term).')}

${MAP('How a Bill Becomes an Act (Ordinary Bill vs Money Bill)', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bill to Law Flow">
  <defs>
    <marker id="pol-bill-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="14" y="28" width="110" height="52" rx="6" fill="#eef3fb" stroke="#1e3a6e"/>
  <text x="69" y="50" text-anchor="middle" fill="#1e3a6e" font-size="10.5" font-weight="700">1. Introduction</text>
  <text x="69" y="66" text-anchor="middle" fill="#334155" font-size="8.8">LS or RS (Money: LS)</text>

  <line x1="124" y1="54" x2="148" y2="54" stroke="#0f766e" stroke-width="1.5" marker-end="url(#pol-bill-arr)"/>

  <rect x="150" y="28" width="118" height="52" rx="6" fill="#eef3fb" stroke="#1e3a6e"/>
  <text x="209" y="50" text-anchor="middle" fill="#1e3a6e" font-size="10.5" font-weight="700">2. Three Readings</text>
  <text x="209" y="66" text-anchor="middle" fill="#334155" font-size="8.8">Clause-by-clause vote</text>

  <line x1="268" y1="54" x2="292" y2="54" stroke="#0f766e" stroke-width="1.5" marker-end="url(#pol-bill-arr)"/>

  <rect x="294" y="28" width="118" height="52" rx="6" fill="#eef3fb" stroke="#1e3a6e"/>
  <text x="353" y="50" text-anchor="middle" fill="#1e3a6e" font-size="10.5" font-weight="700">3. Second House</text>
  <text x="353" y="66" text-anchor="middle" fill="#334155" font-size="8.8">Money: 14 days max</text>

  <line x1="412" y1="54" x2="436" y2="54" stroke="#0f766e" stroke-width="1.5" marker-end="url(#pol-bill-arr)"/>

  <rect x="438" y="28" width="112" height="52" rx="6" fill="#ecfdf5" stroke="#0f766e"/>
  <text x="494" y="50" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">4. Pres. Assent</text>
  <text x="494" y="66" text-anchor="middle" fill="#334155" font-size="8.8">Art. 111 (Veto/Sign)</text>

  <line x1="550" y1="54" x2="574" y2="54" stroke="#0f766e" stroke-width="1.5" marker-end="url(#pol-bill-arr)"/>

  <rect x="576" y="28" width="90" height="52" rx="6" fill="#1e3a6e"/>
  <text x="621" y="50" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">5. ACT</text>
  <text x="621" y="66" text-anchor="middle" fill="#e2e8f0" font-size="8.8">Gazette notice</text>

  <text x="340" y="106" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="600">Deadlock on Ordinary/Financial Bill: Joint Sitting (Art. 108) — NOT for Money Bill or Amendment Bill</text>
</svg>`, 'Speaker certifies a Money Bill (Art. 110); the Speaker’s decision is final. Joint sitting is chaired by the Lok Sabha Speaker.')}

${T(
  ['Parliamentary Term / Article', 'Rule / Number'],
  [
    ['Quorum (Art. 100)', '<b>1/10th</b> of total strength of each House'],
    ['Money Bill (Art. 110)', 'Only in LS with President’s prior recommendation; RS can hold for max 14 days'],
    ['Annual Financial Statement (Art. 112)', 'Budget — word “Budget” is NOT in the Constitution'],
    ['Joint Sitting (Art. 108)', 'Summoned by President; presided over by LS Speaker'],
    ['Zero Hour', 'Informal Indian innovation; starts immediately after Question Hour (12 noon)'],
  ]
)}

<h3 data-sec="Judiciary, Emergency & Criminal Laws (2023)">6. Judiciary, Emergency &amp; Criminal Laws (2023)</h3>
${bento(
  span(6, F('Supreme Court (Art. 124–147)', 'Strength: 34 judges (incl. CJI)', 'Retirement age: <b>65 yrs</b>. Court of Record (Art. 129). Original Jurisdiction (Art. 131). Advisory (Art. 143).')),
  span(6, F('High Court (Art. 214–231)', '25 High Courts in India', 'Retirement age: <b>62 yrs</b>. Court of Record (Art. 215). Writ Jurisdiction (Art. 226).')),
)}

${T(
  ['Emergency Type', 'Article', 'Parliamentary Approval', 'Max Duration &amp; Key Safeguard'],
  [
    ['National Emergency', '352', 'Special majority within 1 month', 'Indefinite (renewed every 6 months); Art. 20 &amp; 21 cannot be suspended'],
    ['President’s Rule (State)', '356', 'Simple majority within 2 months', 'Max <b>3 years</b> (6 months at a time); S.R. Bommai case (1994) check'],
    ['Financial Emergency', '360', 'Simple majority within 2 months', 'Indefinite until revoked; <b>never imposed</b> in India so far'],
  ]
)}

${DEF('New Criminal Laws (effective 1 July 2024)', '<b>BNS, 2023</b> replaced IPC (1860). <b>BNSS, 2023</b> replaced CrPC (1973). <b>BSA, 2023</b> (Bharatiya Sakshya Adhiniyam) replaced the Indian Evidence Act (1872). <b>SSC PYQ highlights:</b> BNS Sec. 106(2) prescribes up to <b>10 years imprisonment + fine</b> for hit-and-run if the offender fails to report to a police officer/Magistrate. BSA 2023 modernizes rules of evidence and formally treats <b>electronic/digital records</b> as primary evidence and allows verified copies as secondary evidence.')}

<h3 data-sec="Constitutional Bodies & Local Government">7. Constitutional Bodies &amp; Local Government</h3>
${T(
  ['Body', 'Article', 'Composition &amp; Tenure', 'Key Function'],
  [
    ['Election Commission (ECI)', '324', 'CEC + 2 ECs; 6 yrs / 65 yrs', 'Free &amp; fair elections (LS, RS, State, Pres, VP)'],
    ['CAG of India', '148', 'Single head; 6 yrs / 65 yrs', 'Audits Union &amp; State accounts; guardian of public purse'],
    ['Finance Commission', '280', 'Chairman + 4 members; every 5 yrs', 'Vertical &amp; horizontal tax devolution (Centre–State)'],
    ['UPSC', '315–323', 'Chairman + members; 6 yrs / 65 yrs', 'Recruits All India &amp; Central Services'],
    ['Attorney General of India', '76', 'Holds office at President’s pleasure', 'Highest law officer; can speak in Parliament (no vote)'],
    ['NCSC / NCST / NCBC', '338 / 338A / 338B', 'Chairperson + VC + 3 members', 'Safeguards for SC, ST, and Socially/Educationally Backward Classes'],
  ]
)}

${MAP('Panchayati Raj — 3-Tier System (73rd Amendment, 1992)', `<svg viewBox="0 0 680 116" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panchayati Raj 3-Tier System">
  <defs>
    <marker id="pol-pri-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a6e"/>
    </marker>
  </defs>
  <rect x="28" y="22" width="176" height="62" rx="7" fill="#1e3a6e"/>
  <text x="116" y="47" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">Zila Parishad</text>
  <text x="116" y="65" text-anchor="middle" fill="#e2e8f0" font-size="9.5">District Level (Apex)</text>

  <line x1="204" y1="53" x2="248" y2="53" stroke="#1e3a6e" stroke-width="1.5" marker-end="url(#pol-pri-arr)"/>

  <rect x="252" y="22" width="176" height="62" rx="7" fill="#0f766e"/>
  <text x="340" y="47" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">Panchayat Samiti</text>
  <text x="340" y="65" text-anchor="middle" fill="#ccfbf1" font-size="9.5">Block / Intermediate Level</text>

  <line x1="428" y1="53" x2="472" y2="53" stroke="#1e3a6e" stroke-width="1.5" marker-end="url(#pol-pri-arr)"/>

  <rect x="476" y="22" width="176" height="62" rx="7" fill="#eef3fb" stroke="#1e3a6e" stroke-width="1.4"/>
  <text x="564" y="47" text-anchor="middle" fill="#1e3a6e" font-size="11.5" font-weight="700">Gram Panchayat</text>
  <text x="564" y="65" text-anchor="middle" fill="#334155" font-size="9.5">Village Level (Gram Sabha)</text>

  <text x="340" y="104" text-anchor="middle" fill="#475569" font-size="9.2">Part IX (Art. 243–243O) · 11th Schedule (29 subjects) · Min age: 21 yrs · 1/3rd seats reserved for women · Term: 5 yrs</text>
</svg>`, 'Based on Balwant Rai Mehta Committee (1957). First state to adopt: Rajasthan (Nagaur, 2 Oct 1959).')}

<h3 data-sec="Major Amendments & Centre-State Relations">8. Major Amendments &amp; Centre-State Relations</h3>
${T(
  ['Amendment', 'Year', 'Key Change'],
  [
    ['1st', '1951', 'Added 9th Schedule (Land Reforms); reasonable restrictions on Art. 19(1)(a)'],
    ['42nd', '1976', '“Mini Constitution”: added Socialist, Secular, Integrity to Preamble; Art. 51A (FDs); DPSPs 39A, 43A, 48A'],
    ['44th', '1978', 'Removed Right to Property from FR (→ Art. 300A); Art. 20 &amp; 21 non-suspendable in Emergency'],
    ['52nd', '1985', 'Added 10th Schedule (Anti-Defection Law)'],
    ['61st', '1989', 'Lowered voting age from 21 to 18 years (Art. 326)'],
    ['73rd / 74th', '1992', 'Constitutional status to Panchayats (11th Sch.) &amp; Municipalities (12th Sch.)'],
    ['86th', '2002', 'Art. 21A (free &amp; compulsory education 6–14 yrs) + 11th Fundamental Duty'],
    ['101st', '2016', 'GST (Goods and Services Tax); GST Council (Art. 279A)'],
    ['106th', '2023', 'Nari Shakti Vandan Adhiniyam: 33% reservation for women in LS &amp; State Assemblies'],
  ]
)}

${key('<b>Doctrine of Repugnancy (Art. 254):</b> If a State law on a <b>Concurrent List</b> subject conflicts with a Union law, the Union law prevails and the State law is void to the extent of repugnancy — <i>unless</i> the State law received Presidential assent (in which case it prevails in that State until Parliament overrides it).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Schedules Match (SSC CGL 2026 T2)', 'Match: (A) 2nd Schedule, (B) 3rd Schedule, (C) 4th Schedule, (D) 7th Schedule with (1) Allocation of RS seats, (2) Division of powers, (3) Salaries, (4) Oaths.', '<b>A-3, B-4, C-1, D-2.</b> Use TEARS OF OLD PM: 2nd=Emoluments, 3rd=Affirmations, 4th=RS seats, 7th=Federal lists.')}
${ex('2. Financial Emergency (SSC CGL 2025 T1)', 'Which Article empowers the President to proclaim a Financial Emergency?', '<b>Article 360.</b> Approved by both Houses by simple majority within 2 months. Never imposed in India.')}
${ex('3. Doctrine of Repugnancy (SSC CGL 2026 T2)', 'If a State law on a Concurrent List subject conflicts with a Union law, what happens under Article 254?', 'The <b>Union law prevails</b>, and the State law becomes void to the extent of the repugnancy (unless reserved for and assented to by the President).')}
${ex('4. BNS 2023 Hit-and-Run (SSC CGL 2026 T2)', 'Under Section 106(2) of the Bharatiya Nyaya Sanhita, 2023, what is the maximum punishment for hit-and-run without informing a police officer or Magistrate?', '<b>10 years imprisonment and fine.</b> (BNS replaced IPC 1860; BSA replaced Indian Evidence Act 1872).')}
${ex('5. Vice-President Election (SSC CGL 2026 T2)', 'How does the Vice-President’s electoral college differ from the President’s?', 'The VP is elected by <b>all MPs (elected + nominated)</b> of both Houses, with <b>no State MLAs</b>. The President is elected by <i>elected</i> MPs + <i>elected</i> MLAs only.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check before exam', [
  'Schedules 1–12 memorized via <b>TEARS OF OLD PM</b> (esp. 2nd, 3rd, 4th, 6th AMTM, 7th, 8th, 10th).',
  'Oath exceptions: President (Art. 60), VP (Art. 69), Governor (Art. 159) — NOT in 3rd Schedule.',
  'Citizen-only FRs: <b>15, 16, 19, 29, 30</b>. Remedies: SC (Art. 32), HC (Art. 226).',
  'Emergency: 352 (National, 1 mo), 356 (State, 2 mo, max 3 yrs), 360 (Financial, never used).',
  'Money Bill (Art. 110): LS only, RS 14 days max, no Joint Sitting. Quorum: 1/10th.',
  'Constitutional Bodies: ECI (324), CAG (148), FC (280), UPSC (315), AG (76).',
  'Major Amendments: 42nd (Mini Const.), 44th (Property→300A), 61st (18 yrs), 73rd/74th (PRI/ULB), 86th (21A), 101st (GST), 106th (Women 33%).',
  '2023 Criminal Laws: BNS (IPC), BNSS (CrPC), BSA (Evidence Act) — effective 1 July 2024.',
])}

{{CTA}}`
