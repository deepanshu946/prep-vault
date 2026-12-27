import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NCERT Class 12 Reproductive Health revision: RCH & population control, all contraceptive classes (natural, barrier, IUDs, pills, injectables, implants, surgical), MTP Acts (1971 & 2021), STIs, and ARTs.',
  refs: ['NCERT Class 12 Biology — Ch. 3 (Reproductive Health)', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'Reproductive health & RCH, amniocentesis, population explosion, natural/barrier/IUD/hormonal/surgical contraception, MTP 1971 & 2021, STIs (bacterial, viral, protozoan), infertility & ARTs (IVF-ET, ZIFT, IUT, GIFT, ICSI, AI, IUI)',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['PYQs', '15 MCQs (2017–2025)'],
  ['Weightage', '1–2 Qs / yr (~4–8 marks)'],
  ['Focus', 'IUDs, Saheli, Barrier vs Natural, ARTs, MTP'],
  ['Traps', 'Cu vs Hormone IUDs, ZIFT vs IUT, Incurable STIs'],
])}

${MAP(
  'Big-Picture Concept Map — Reproductive Health',
  `<svg viewBox="0 0 680 155" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="rh-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="235" y="10" width="210" height="36" rx="8" fill="#0f766e" stroke="#0d9488" stroke-width="1.5"/>
    <text x="340" y="33" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">Reproductive Health (WHO)</text>

    <line x1="270" y1="46" x2="85" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#rh-arr)"/>
    <line x1="315" y1="46" x2="255" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#rh-arr)"/>
    <line x1="365" y1="46" x2="425" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#rh-arr)"/>
    <line x1="410" y1="46" x2="595" y2="82" stroke="#475569" stroke-width="1.4" marker-end="url(#rh-arr)"/>

    <rect x="12" y="84" width="146" height="58" rx="7" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.2"/>
    <text x="85" y="105" text-anchor="middle" fill="#0f766e" font-size="11.5" font-weight="700">RCH &amp; Population</text>
    <text x="85" y="121" text-anchor="middle" fill="#334155" font-size="9.5">Family Planning (1951)</text>
    <text x="85" y="134" text-anchor="middle" fill="#334155" font-size="9.5">Amniocentesis Ban</text>

    <rect x="182" y="84" width="146" height="58" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>
    <text x="255" y="105" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">Contraception</text>
    <text x="255" y="121" text-anchor="middle" fill="#334155" font-size="9.5">Natural · Barrier · IUDs</text>
    <text x="255" y="134" text-anchor="middle" fill="#334155" font-size="9.5">Pills · Implants · Surgery</text>

    <rect x="352" y="84" width="146" height="58" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <text x="425" y="105" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="700">MTP &amp; STIs</text>
    <text x="425" y="121" text-anchor="middle" fill="#334155" font-size="9.5">MTP Act 1971 &amp; 2021</text>
    <text x="425" y="134" text-anchor="middle" fill="#334155" font-size="9.5">Bacterial · Viral · Protozoan</text>

    <rect x="522" y="84" width="146" height="58" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
    <text x="595" y="105" text-anchor="middle" fill="#be185d" font-size="11.5" font-weight="700">Infertility &amp; ARTs</text>
    <text x="595" y="121" text-anchor="middle" fill="#334155" font-size="9.5">IVF-ET · ZIFT · IUT</text>
    <text x="595" y="134" text-anchor="middle" fill="#334155" font-size="9.5">GIFT · ICSI · AI · IUI</text>
  </svg>`,
  'Four core pillars of NCERT Class 12 Reproductive Health tested repeatedly in NEET UG.'
)}

<h3 data-sec="1. RCH Programmes & Population Explosion">1. RCH Programmes, Amniocentesis &amp; Population Explosion</h3>

${DEF(
  'Reproductive Health (WHO)',
  'Total well-being in all aspects of reproduction — <strong>physical, emotional, behavioural, and social</strong>. India was among the <strong>first countries</strong> in the world to initiate action plans and programmes at a national level to attain total reproductive health as a social goal (<strong>Family Planning Programme, 1951</strong>).'
)}

${C('Improved programmes covering wider reproduction-related areas are currently in operation under the popular name <strong>Reproductive and Child Health Care (RCH) programmes</strong>. Key goals include creating awareness via audio-visual and print media, sex education in schools (to remove myths and misconceptions), counselling on safe/hygienic sexual practices, STIs, and maternal/postnatal care.')}

${bento(
  span(6, F('World Population Growth', '\\text{2 bn (1900)} \\rightarrow \\text{6 bn (2000)} \\rightarrow \\text{7.2 bn (2011)}', 'Exponential drop in death rate, MMR & IMR')),
  span(6, F('India Population Growth', '\\text{350 mn (1947)} \\rightarrow \\text{1 bn (May 2000)} \\rightarrow \\text{1.2 bn (2011)}', '2011 Census growth rate &lt; 2% (20/1000/yr)')),
)}

${T(
  ['Indicator / Term', 'Full Form / Meaning', 'Trend in India &amp; Significance'],
  [
    ['<strong>MMR</strong>', 'Maternal Mortality Rate', 'Decreased sharply due to better healthcare &amp; institutional deliveries.'],
    ['<strong>IMR</strong>', 'Infant Mortality Rate', 'Decreased sharply; more children survive to reproductive age.'],
    ['<strong>Amniocentesis</strong>', 'Foetal sex &amp; chromosomal disorder test using amniotic fluid', 'Detects <strong>Down syndrome, haemophilia, sickle-cell anaemia</strong> (based on chromosomal pattern in amniotic fluid).'],
    ['<strong>Statutory Ban</strong>', 'Ban on prenatal sex determination', 'Imposed to legally check the increasing menace of <strong>female foeticide</strong> (NOT a strategy to promote sex determination!).'],
    ['<strong>Saheli</strong>', 'Non-steroidal oral contraceptive', 'Developed by <strong>CDRI (Central Drug Research Institute), Lucknow</strong>.'],
  ]
)}

${NCERT('“According to the 2011 census report, the population growth rate was less than 2 per cent, i.e., 20/1000/year, a rate at which our population could increase rapidly.”')}

${trap('<strong>NEET 2023 Q175 Trap:</strong> Amniocentesis for <em>sex determination</em> is <strong>NOT</strong> a strategy of RCH! RCH only supports a <strong>statutory ban</strong> on amniocentesis for sex determination to prevent female foeticide.')}

<h3 data-sec="2. Ideal Contraceptive & Natural/Barrier Methods">2. Ideal Contraceptive, Natural &amp; Barrier Methods</h3>

${C('An <strong>ideal contraceptive</strong> should be: (i) user-friendly, (ii) easily available, (iii) effective, (iv) reversible with no or least side-effects, and (v) in no way interfere with the sexual drive, desire, and/or the sexual act of the user.')}

${MAP(
  'Classification of Contraceptive Methods (NCERT)',
  `<svg viewBox="0 0 680 165" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <rect x="240" y="6" width="200" height="30" rx="6" fill="#1e293b"/>
    <text x="340" y="26" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">Contraceptive Methods</text>

    <line x1="340" y1="36" x2="340" y2="52" stroke="#64748b" stroke-width="1.3"/>
    <line x1="58" y1="52" x2="622" y2="52" stroke="#64748b" stroke-width="1.3"/>

    <line x1="58" y1="52" x2="58" y2="68" stroke="#64748b" stroke-width="1.2"/>
    <line x1="170" y1="52" x2="170" y2="68" stroke="#64748b" stroke-width="1.2"/>
    <line x1="282" y1="52" x2="282" y2="68" stroke="#64748b" stroke-width="1.2"/>
    <line x1="398" y1="52" x2="398" y2="68" stroke="#64748b" stroke-width="1.2"/>
    <line x1="510" y1="52" x2="510" y2="68" stroke="#64748b" stroke-width="1.2"/>
    <line x1="622" y1="52" x2="622" y2="68" stroke="#64748b" stroke-width="1.2"/>

    <rect x="8" y="68" width="100" height="86" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.1"/>
    <text x="58" y="85" text-anchor="middle" fill="#047857" font-size="10.2" font-weight="700">Natural</text>
    <text x="58" y="102" text-anchor="middle" fill="#334155" font-size="8.6">Periodic abstinence</text>
    <text x="58" y="117" text-anchor="middle" fill="#334155" font-size="8.6">Withdrawal</text>
    <text x="58" y="132" text-anchor="middle" fill="#334155" font-size="8.6">Lactational</text>
    <text x="58" y="143" text-anchor="middle" fill="#334155" font-size="8.6">amenorrhea</text>

    <rect x="120" y="68" width="100" height="86" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.1"/>
    <text x="170" y="85" text-anchor="middle" fill="#1d4ed8" font-size="10.2" font-weight="700">Barrier</text>
    <text x="170" y="102" text-anchor="middle" fill="#334155" font-size="8.6">Condoms (M/F)</text>
    <text x="170" y="117" text-anchor="middle" fill="#334155" font-size="8.6">Diaphragms</text>
    <text x="170" y="132" text-anchor="middle" fill="#334155" font-size="8.6">Cervical caps</text>
    <text x="170" y="145" text-anchor="middle" fill="#334155" font-size="8.6">Vaults + Foams</text>

    <rect x="232" y="68" width="100" height="86" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.1"/>
    <text x="282" y="85" text-anchor="middle" fill="#6d28d9" font-size="10.2" font-weight="700">IUDs</text>
    <text x="282" y="102" text-anchor="middle" fill="#334155" font-size="8.6">Non-medicated</text>
    <text x="282" y="117" text-anchor="middle" fill="#334155" font-size="8.6">Cu-releasing</text>
    <text x="282" y="132" text-anchor="middle" fill="#334155" font-size="8.6">Hormone-rel.</text>
    <text x="282" y="145" text-anchor="middle" fill="#6d28d9" font-size="8" font-weight="600">(Most accepted)</text>

    <rect x="348" y="68" width="100" height="86" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.1"/>
    <text x="398" y="85" text-anchor="middle" fill="#b45309" font-size="10.2" font-weight="700">Oral Pills</text>
    <text x="398" y="102" text-anchor="middle" fill="#334155" font-size="8.6">Progestogen</text>
    <text x="398" y="117" text-anchor="middle" fill="#334155" font-size="8.6">Prog. + Estrogen</text>
    <text x="398" y="132" text-anchor="middle" fill="#334155" font-size="8.6">21 days on / 7 off</text>
    <text x="398" y="145" text-anchor="middle" fill="#b45309" font-size="8" font-weight="600">Saheli (1×/wk)</text>

    <rect x="460" y="68" width="100" height="86" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.1"/>
    <text x="510" y="85" text-anchor="middle" fill="#be123c" font-size="10.2" font-weight="700">Inj. / Implants</text>
    <text x="510" y="102" text-anchor="middle" fill="#334155" font-size="8.6">Progestogens</text>
    <text x="510" y="117" text-anchor="middle" fill="#334155" font-size="8.6">alone or w/ E</text>
    <text x="510" y="132" text-anchor="middle" fill="#334155" font-size="8.6">Under skin</text>
    <text x="510" y="145" text-anchor="middle" fill="#334155" font-size="8.6">Long-acting</text>

    <rect x="572" y="68" width="100" height="86" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.1"/>
    <text x="622" y="85" text-anchor="middle" fill="#334155" font-size="10.2" font-weight="700">Surgical</text>
    <text x="622" y="102" text-anchor="middle" fill="#334155" font-size="8.6">Vasectomy (M)</text>
    <text x="622" y="117" text-anchor="middle" fill="#334155" font-size="8.6">Tubectomy (F)</text>
    <text x="622" y="132" text-anchor="middle" fill="#334155" font-size="8.6">Terminal method</text>
    <text x="622" y="145" text-anchor="middle" fill="#475569" font-size="8" font-weight="600">Poor reversibility</text>
  </svg>`,
  'All six contraceptive categories in NCERT Class 12 Biology — Ch. 3.'
)}

${T(
  ['Category', 'Method', 'Mechanism / Key Detail', 'NEET Notes'],
  [
    ['<strong>Natural</strong><br>(No side-effects; high failure rate)', 'Periodic abstinence', 'Avoid coitus from <strong>day 10 to 17</strong> of menstrual cycle (fertile period).', 'Ovulation expected around day 14.'],
    ['<strong>Natural</strong>', 'Withdrawal / Coitus interruptus', 'Male partner withdraws penis from vagina just before ejaculation.', 'Avoids insemination; high failure rate.'],
    ['<strong>Natural</strong>', 'Lactational amenorrhea', 'Absence of menstruation &amp; ovulation during intense lactation after parturition.', 'Effective only up to <strong>max 6 months</strong>.'],
    ['<strong>Barrier</strong><br>(Prevent physical meeting of ovum &amp; sperm)', 'Condoms (Male/Female)', 'Thin rubber/latex sheath; e.g., <strong>Nirodh</strong> (male). Disposable.', '<strong>ONLY</strong> method giving extra protection against STIs &amp; AIDS.'],
    ['<strong>Barrier</strong>', 'Diaphragms, Cervical caps &amp; Vaults', 'Rubber barriers inserted into female reproductive tract to cover cervix. Reusable.', 'Used with <strong>spermicidal creams, jellies, foams</strong> to increase efficiency.'],
  ]
)}

${key('Natural methods have <strong>no medicines or devices</strong>, so almost nil side-effects, but their chances of failure are <strong>high</strong>. Vaults, diaphragms, and cervical caps are <strong>female-only barrier methods</strong>.')}

<h3 data-sec="3. IUDs, Pills, Injectables & Implants">3. IUDs, Oral Pills, Injectables &amp; Implants</h3>

${C('<strong>Intra Uterine Devices (IUDs)</strong> are inserted by doctors or expert nurses into the uterus through the vagina. They are one of the <strong>most widely accepted methods</strong> of contraception in India for females who want to delay pregnancy and/or space children.')}

${MAP(
  'How the Three Types of IUDs Act Inside the Uterus',
  `<svg viewBox="0 0 680 140" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <rect x="14" y="14" width="204" height="112" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
    <text x="116" y="34" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700">1. Non-medicated IUDs</text>
    <line x1="30" y1="42" x2="202" y2="42" stroke="#cbd5e1" stroke-width="1"/>
    <text x="116" y="62" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">Example: Lippes loop</text>
    <text x="116" y="84" text-anchor="middle" fill="#334155" font-size="9.8">• Increases phagocytosis</text>
    <text x="116" y="99" text-anchor="middle" fill="#334155" font-size="9.8">  of sperms within uterus</text>
    <text x="116" y="116" text-anchor="middle" fill="#64748b" font-size="8.8">Inert plastic (no metal/hormone)</text>

    <rect x="238" y="14" width="204" height="112" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.3"/>
    <text x="340" y="34" text-anchor="middle" fill="#c2410c" font-size="11.5" font-weight="700">2. Copper-releasing IUDs</text>
    <line x1="254" y1="42" x2="426" y2="42" stroke="#fed7aa" stroke-width="1"/>
    <text x="340" y="62" text-anchor="middle" fill="#c2410c" font-size="10.5" font-weight="700">CuT · Cu7 · Multiload 375</text>
    <text x="340" y="84" text-anchor="middle" fill="#334155" font-size="9.8">• Phagocytosis of sperms</text>
    <text x="340" y="99" text-anchor="middle" fill="#334155" font-size="9.8">• Cu ions suppress sperm motility</text>
    <text x="340" y="114" text-anchor="middle" fill="#334155" font-size="9.8">  &amp; fertilising capacity</text>

    <rect x="462" y="14" width="204" height="112" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.3"/>
    <text x="564" y="34" text-anchor="middle" fill="#6d28d9" font-size="11.5" font-weight="700">3. Hormone-releasing IUDs</text>
    <line x1="478" y1="42" x2="650" y2="42" stroke="#ddd6fe" stroke-width="1"/>
    <text x="564" y="62" text-anchor="middle" fill="#6d28d9" font-size="10.5" font-weight="700">Progestasert · LNG-20</text>
    <text x="564" y="84" text-anchor="middle" fill="#334155" font-size="9.8">• Phagocytosis of sperms</text>
    <text x="564" y="99" text-anchor="middle" fill="#334155" font-size="9.8">• Uterus unsuitable for implantation</text>
    <text x="564" y="114" text-anchor="middle" fill="#334155" font-size="9.8">• Cervix hostile to sperms</text>
  </svg>`,
  'Highest-yield NEET UG table/matching topic in this chapter (asked in 2019, 2021, 2022, 2024).'
)}

${T(
  ['Hormonal Method', 'Composition &amp; Dose', 'Mechanism of Action', 'Key NCERT Facts'],
  [
    ['<strong>Oral Contraceptive Pills</strong>', 'Progestogens or <strong>progestogen–estrogen</strong> combinations. Daily for <strong>21 days</strong> starting within first 5 days of cycle; 7-day gap.', 'Inhibit <strong>ovulation &amp; implantation</strong>; alter quality of cervical mucus to prevent/retard sperm entry.', 'Very effective with lesser side-effects; well accepted by females.'],
    ['<strong>Saheli</strong>', '<strong>Non-steroidal</strong> preparation (centchroman). Taken <strong>once a week</strong>.', 'Prevents implantation (blocks estrogen receptors in uterus).', 'Developed by <strong>CDRI Lucknow</strong>. High contraceptive value, very few side-effects.'],
    ['<strong>Injectables &amp; Implants</strong>', 'Progestogens alone or with estrogen; injected or implanted <strong>under the skin</strong>.', 'Same as pills (inhibit ovulation &amp; implantation; thicken cervical mucus).', 'Effective periods are <strong>much longer</strong> than oral pills.'],
    ['<strong>Emergency Contraception</strong>', 'Progestogens / progestogen–estrogen combinations or <strong>IUDs</strong> within <strong>72 hours of coitus</strong>.', 'Prevents ovulation/fertilisation/implantation.', 'Used after rape or casual unprotected intercourse.'],
  ]
)}

${trap('<strong>Saheli Trap (NEET 2018):</strong> Saheli is <strong>NOT</strong> a steroidal pill and is <strong>NOT</strong> taken daily! It is a <strong>non-steroidal, once-a-week</strong> pill with very few side-effects.')}

<h3 data-sec="4. Surgical Methods (Sterilisation)">4. Surgical Methods — Vasectomy &amp; Tubectomy</h3>

${MAP(
  'Surgical Sterilisation: Vasectomy (Male) vs Tubectomy (Female)',
  `<svg viewBox="0 0 680 140" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <rect x="16" y="12" width="310" height="116" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
    <text x="171" y="32" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">Vasectomy (Male)</text>
    <circle cx="80" cy="86" r="18" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/>
    <text x="80" y="90" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="700">Testis</text>
    <path d="M 98 86 L 145 86" stroke="#1d4ed8" stroke-width="2.5"/>
    <line x1="145" y1="76" x2="145" y2="96" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="165" y1="76" x2="165" y2="96" stroke="#dc2626" stroke-width="2.5"/>
    <text x="155" y="70" text-anchor="middle" fill="#dc2626" font-size="8.8" font-weight="700">Cut &amp; tied</text>
    <path d="M 165 86 L 235 86" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="4 3"/>
    <text x="275" y="83" text-anchor="middle" fill="#334155" font-size="9">Vas</text>
    <text x="275" y="95" text-anchor="middle" fill="#334155" font-size="9">deferens</text>
    <text x="171" y="118" text-anchor="middle" fill="#475569" font-size="9">Small incision on scrotum · Blocks gamete transport</text>

    <rect x="354" y="12" width="310" height="116" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
    <text x="509" y="32" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700">Tubectomy (Female)</text>
    <circle cx="420" cy="86" r="15" fill="#fbcfe8" stroke="#be185d" stroke-width="1.4"/>
    <text x="420" y="90" text-anchor="middle" fill="#831843" font-size="8.5" font-weight="700">Ovary</text>
    <path d="M 435 86 L 478 86" stroke="#be185d" stroke-width="2.5"/>
    <line x1="478" y1="76" x2="478" y2="96" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="498" y1="76" x2="498" y2="96" stroke="#dc2626" stroke-width="2.5"/>
    <text x="488" y="70" text-anchor="middle" fill="#dc2626" font-size="8.8" font-weight="700">Cut &amp; tied</text>
    <path d="M 498 86 L 560 86" stroke="#be185d" stroke-width="2.5" stroke-dasharray="4 3"/>
    <rect x="560" y="70" width="54" height="32" rx="6" fill="#fbcfe8" stroke="#be185d" stroke-width="1.3"/>
    <text x="587" y="90" text-anchor="middle" fill="#831843" font-size="8.8" font-weight="700">Uterus</text>
    <text x="509" y="118" text-anchor="middle" fill="#475569" font-size="9">Abdomen or vagina · Fallopian tube cut &amp; tied</text>
  </svg>`,
  'Terminal methods blocking gamete transport: very effective, but reversibility is very poor.'
)}

${VS(
  'Vasectomy (Male)',
  'Tubectomy (Female)',
  [
    ['Small part of <strong>vas deferens</strong> is removed or tied up.', 'Small part of <strong>fallopian tube (oviduct)</strong> is removed or tied up.'],
    ['Performed via a small incision on the <strong>scrotum</strong>.', 'Performed via a small incision in the <strong>abdomen or through vagina</strong>.'],
    ['Spermatogenesis &amp; testosterone continue normally.', 'Oogenesis &amp; menstrual cycle continue normally.'],
    ['Highly effective; <strong>reversibility is very poor</strong>.', 'Highly effective; <strong>reversibility is very poor</strong>.'],
  ]
)}

<h3 data-sec="5. Medical Termination of Pregnancy (MTP)">5. Medical Termination of Pregnancy (MTP)</h3>

${DEF(
  'Medical Termination of Pregnancy (MTP)',
  'Intentional or voluntary termination of pregnancy before full term is called <strong>MTP or induced abortion</strong>. Nearly <strong>45 to 50 million</strong> MTPs are performed worldwide every year (about <strong>1/5th</strong> of total conceived pregnancies).'
)}

${TIMELINE([
  ['1971', 'MTP Act legalised in India with strict conditions to avoid misuse (indiscriminate female foeticide).'],
  ['Safe Window', 'MTPs are relatively safe during the <strong>first trimester (up to 12 weeks)</strong>; second trimester MTPs are much riskier.'],
  ['2017 Amendment', 'Allowed up to <strong>12 weeks</strong> (1 doctor) and <strong>12–24 weeks</strong> (2 registered medical practitioners) on specific grounds.'],
  ['2021 Amendment', 'Extended upper limit for special categories (rape survivors, minors, differently-abled) to <strong>24 weeks</strong>; beyond 24 weeks allowed by a State Medical Board for substantial foetal abnormalities.'],
])}

${PTS('Legitimate Indications for MTP', [
  'Unwanted pregnancy due to casual unprotected intercourse, failure of contraceptive, or <strong>rape</strong>.',
  'Where continuation of pregnancy could be harmful or <strong>fatal</strong> to the mother or the foetus or both.',
])}

<h3 data-sec="6. Sexually Transmitted Infections (STIs)">6. Sexually Transmitted Infections (STIs / VD / RTI)</h3>

${C('Infections or diseases transmitted through sexual intercourse are collectively called <strong>STIs</strong> (also Venereal Diseases / <strong>VD</strong> or Reproductive Tract Infections / <strong>RTI</strong>). Highest incidence is reported among persons in the <strong>15–24 years</strong> age group.')}

${MATRIX(
  ['Category', 'Diseases', 'Early Symptoms', 'Curability &amp; Remarks'],
  [
    ['<strong>Bacterial</strong>', 'Gonorrhoea, Syphilis, Chlamydiasis', 'Itching, fluid discharge, slight pain, swellings in genital region (often asymptomatic in females).', '<strong>Curable</strong> if detected early and treated properly with antibiotics.'],
    ['<strong>Protozoan</strong>', 'Trichomoniasis', 'Foul-smelling vaginal discharge, itching, irritation.', '<strong>Curable</strong> with proper antimicrobial treatment.'],
    ['<strong>Viral (Curable/Manageable)</strong>', 'Genital warts (HPV)', 'Painless bumps/warts on genital area.', 'Treatable; preventable by vaccination/safe sex.'],
    ['<strong>Viral (NOT Curable)</strong>', '<strong>Hepatitis-B, Genital herpes, HIV/AIDS</strong>', 'Late complications: PID, abortions, stillbirths, ectopic pregnancies, infertility, cancer.', '<strong>NOT completely curable!</strong> Can also spread via infected needles, blood transfusion, mother to foetus.'],
  ]
)}

${PTS('Three Golden Rules to Prevent STIs (NCERT)', [
  'Avoid sex with <strong>unknown partners / multiple partners</strong>.',
  'Always try to use <strong>condoms</strong> during coitus.',
  'In case of doubt, go to a qualified doctor for early detection and get complete treatment if diagnosed.',
])}

<h3 data-sec="7. Infertility & Assisted Reproductive Technologies (ARTs)">7. Infertility &amp; Assisted Reproductive Technologies (ARTs)</h3>

${DEF(
  'Infertility',
  'Inability to conceive or produce children even after <strong>2 years of unprotected sexual cohabitation</strong>. Reasons may be physical, congenital, diseases, drugs, immunological, or even psychological.'
)}

${MAP(
  'ART Decision Flowchart — Where Fertilisation & Transfer Happen',
  `<svg viewBox="0 0 680 155" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="rh-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="20" y="16" width="190" height="44" rx="7" fill="#0f766e"/>
    <text x="115" y="34" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">In-Vitro (Test-Tube)</text>
    <text x="115" y="49" text-anchor="middle" fill="#ccfbf1" font-size="9">Fertilisation OUTSIDE body</text>

    <line x1="115" y1="60" x2="115" y2="82" stroke="#475569" stroke-width="1.3" marker-end="url(#rh-a2)"/>
    <rect x="16" y="84" width="110" height="58" rx="6" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.2"/>
    <text x="71" y="102" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">ZIFT</text>
    <text x="71" y="116" text-anchor="middle" fill="#334155" font-size="8.6">≤ 8 blastomeres</text>
    <text x="71" y="129" text-anchor="middle" fill="#334155" font-size="8.6">→ Fallopian tube</text>

    <rect x="136" y="84" width="110" height="58" rx="6" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.2"/>
    <text x="191" y="102" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">IUT</text>
    <text x="191" y="116" text-anchor="middle" fill="#334155" font-size="8.6">&gt; 8 blastomeres</text>
    <text x="191" y="129" text-anchor="middle" fill="#334155" font-size="8.6">→ Uterus</text>

    <rect x="275" y="16" width="150" height="44" rx="7" fill="#7c3aed"/>
    <text x="350" y="34" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Direct Injection</text>
    <text x="350" y="49" text-anchor="middle" fill="#ede9fe" font-size="9">Lab micromanipulation</text>

    <line x1="350" y1="60" x2="350" y2="82" stroke="#475569" stroke-width="1.3" marker-end="url(#rh-a2)"/>
    <rect x="280" y="84" width="140" height="58" rx="6" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.2"/>
    <text x="350" y="102" text-anchor="middle" fill="#6d28d9" font-size="10.5" font-weight="700">ICSI</text>
    <text x="350" y="116" text-anchor="middle" fill="#334155" font-size="8.6">Sperm directly injected</text>
    <text x="350" y="129" text-anchor="middle" fill="#334155" font-size="8.6">into ovum cytoplasm</text>

    <rect x="454" y="16" width="206" height="44" rx="7" fill="#be185d"/>
    <text x="557" y="34" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">In-Vivo</text>
    <text x="557" y="49" text-anchor="middle" fill="#fce7f3" font-size="9">Fertilisation INSIDE female body</text>

    <line x1="557" y1="60" x2="557" y2="82" stroke="#475569" stroke-width="1.3" marker-end="url(#rh-a2)"/>
    <rect x="448" y="84" width="102" height="58" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
    <text x="499" y="102" text-anchor="middle" fill="#be185d" font-size="10.5" font-weight="700">GIFT</text>
    <text x="499" y="116" text-anchor="middle" fill="#334155" font-size="8.6">Donor ovum →</text>
    <text x="499" y="129" text-anchor="middle" fill="#334155" font-size="8.6">Fallopian tube</text>

    <rect x="560" y="84" width="106" height="58" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
    <text x="613" y="102" text-anchor="middle" fill="#be185d" font-size="10.5" font-weight="700">AI / IUI</text>
    <text x="613" y="116" text-anchor="middle" fill="#334155" font-size="8.6">Semen → vagina</text>
    <text x="613" y="129" text-anchor="middle" fill="#334155" font-size="8.6">or uterus (IUI)</text>
  </svg>`,
  'Exact transfer site &amp; blastomere cutoff for every ART mentioned in NCERT.'
)}

${T(
  ['ART Technique', 'Full Form', 'When Used / Exact Procedure'],
  [
    ['<strong>IVF–ET</strong>', 'In-Vitro Fertilisation &amp; Embryo Transfer', '“Test-tube baby” programme: fertilisation outside the body in simulated conditions, then ET into female.'],
    ['<strong>ZIFT</strong>', 'Zygote Intra Fallopian Transfer', 'Zygote or early embryo with <strong>up to 8 blastomeres</strong> transferred into the <strong>fallopian tube</strong>.'],
    ['<strong>IUT</strong>', 'Intra Uterine Transfer', 'Embryo with <strong>more than 8 blastomeres</strong> transferred into the <strong>uterus</strong> to complete development.'],
    ['<strong>GIFT</strong>', 'Gamete Intra Fallopian Transfer', 'Transfer of an <strong>ovum from a donor</strong> into the fallopian tube of another female who cannot produce one, but can provide suitable environment for fertilisation &amp; development.'],
    ['<strong>ICSI</strong>', 'Intra Cytoplasmic Sperm Injection', 'A single sperm is <strong>directly injected into the ovum</strong> in the lab to form an embryo.'],
    ['<strong>AI / IUI</strong>', 'Artificial Insemination / Intra-Uterine Insemination', 'Used when male partner cannot inseminate or has <strong>very low sperm count</strong>. Semen (husband or healthy donor) is introduced artificially into vagina or uterus (IUI).'],
  ]
)}

${key('<strong>Drawbacks of IVF/ARTs (NEET 2025 Q93):</strong> Requires extremely high precision handling by specialised professionals, <strong>expensive instrumentation &amp; reagents</strong> (available only in very few centres), emotional/religious/social factors, and <strong>possibility that the early embryo does not survive</strong>. Also leads to <strong>less adoption of orphans</strong>. (Note: husband/wife are NOT strictly necessary as donors — donor gametes can be used!)')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. NEET 2025 Q93 — Drawbacks of IVF Method',
  'What are the potential drawbacks in adoption of the IVF method? (A) High fatality risk to mother (B) Expensive instruments and reagents (C) Husband/wife necessary for being donors (D) Less adoption of orphans (E) Not available in India (F) Possibility that the early embryo does not survive.',
  '<strong>Correct: (B), (D), and (F).</strong> IVF requires costly specialised instrumentation/reagents, has a chance of early embryo failure/non-survival, and reduces orphan adoption. It is available in India, does not carry high maternal fatality risk, and donor gametes can be used.'
)}

${ex(
  '2. NEET 2024 Q184 — IUDs &amp; Implants Matching',
  'Match List-I with List-II: (A) Non-medicated IUD · (B) Copper-releasing IUD · (C) Hormone-releasing IUD · (D) Implants | (I) Multiload 375 · (II) Progestogens · (III) Lippes loop · (IV) LNG-20.',
  '<strong>Correct: A–III, B–I, C–IV, D–II.</strong> Lippes loop = non-medicated IUD; Multiload 375 = Cu-releasing IUD; LNG-20 = hormone-releasing IUD; Progestogens = used under skin as implants.'
)}

${ex(
  '3. NEET 2023 Q175 — Amniocentesis Assertion–Reason',
  '<strong>Assertion A:</strong> Amniocentesis for sex determination is one of the strategies of RCH Programme. <strong>Reason R:</strong> Ban on amniocentesis checks increasing menace of female foeticide.',
  '<strong>Correct: A is false, but R is true.</strong> RCH programmes do NOT use amniocentesis for sex determination; rather, there is a statutory ban on it to prevent female foeticide.'
)}

${ex(
  '4. NEET 2023 Q151 — Contraceptive Categories Matching',
  'Match: (A) Vasectomy · (B) Coitus interruptus · (C) Cervical caps · (D) Saheli | (I) Oral method · (II) Barrier method · (III) Surgical method · (IV) Natural method.',
  '<strong>Correct: A–III, B–IV, C–II, D–I.</strong> Vasectomy = surgical; Coitus interruptus = natural/traditional; Cervical caps = barrier; Saheli = oral non-steroidal pill.'
)}

${ex(
  '5. NEET 2022 Q198 / 2021 Q184 — Mechanism Matching',
  'Match: (a) Vaults · (b) IUDs · (c) Vasectomy · (d) Tubectomy | (i) Entry of sperm through cervix blocked · (ii) Removal of vas deferens · (iii) Phagocytosis of sperms within uterus · (iv) Removal of fallopian tube.',
  '<strong>Correct: (a)–(i), (b)–(iii), (c)–(ii), (d)–(iv).</strong> Vaults cover the cervix; all IUDs promote phagocytosis of sperms inside the uterus; vasectomy cuts/ties vas deferens; tubectomy cuts/ties fallopian tube.'
)}

${ex(
  '6. NEET 2018 Q146 — Saheli',
  'The contraceptive ‘SAHELI’ is:',
  '<strong>Correct: Blocks estrogen receptors in the uterus, preventing eggs from getting implanted.</strong> It is a <strong>non-steroidal, once-a-week</strong> oral contraceptive developed by CDRI, Lucknow.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the NEET exam', [
  '<strong>Three IUD types:</strong> Non-medicated (<strong>Lippes loop</strong>), Cu-releasing (<strong>CuT, Cu7, Multiload 375</strong>), Hormone-releasing (<strong>Progestasert, LNG-20</strong>).',
  '<strong>Saheli:</strong> Non-steroidal, once-a-week pill, CDRI Lucknow, very few side-effects.',
  '<strong>Emergency contraception:</strong> Progestogens/IUDs within <strong>72 hours</strong> of coitus.',
  '<strong>MTP:</strong> Legalised 1971; safe up to <strong>12 weeks</strong> (1st trimester); 2021 amendment allows up to 24 weeks for special cases.',
  '<strong>Incurable STIs (3):</strong> <strong>Hepatitis-B, Genital herpes, HIV/AIDS</strong>.',
  '<strong>ART cutoffs:</strong> <strong>ZIFT</strong> (≤ 8 blastomeres → fallopian tube), <strong>IUT</strong> (&gt; 8 blastomeres → uterus), <strong>GIFT</strong> (donor ovum → fallopian tube).',
  '<strong>Only STI-protective barrier:</strong> Condoms (male/female, e.g. Nirodh).',
])}

{{CTA}}`
