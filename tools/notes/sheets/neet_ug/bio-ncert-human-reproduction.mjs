import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete NEET UG Zoology master sheet for NCERT Class 12 Human Reproduction — male & female tracts, gametogenesis ploidy, 28-day menstrual cycle curves, fertilisation, cleavage, placenta, parturition & lactation.',
  refs: ['NCERT Class 12 Biology, Ch. 2 (Human Reproduction)', 'NEET UG Official PYQs (2017–2025)'],
  scope: 'Reproductive systems · Gametogenesis (spermatogenesis vs oogenesis) · Menstrual cycle · Fertilisation & implantation · Placenta & embryonic development · Parturition & lactation',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '32 (2017–25)'],
  ['Weightage', 'High (3–5 Qs / yr)'],
  ['Focus', 'Menstrual & Fertilisation (18) · Repro Systems (8) · Gametogenesis (6)'],
  ['Traps', 'Spermiogenesis vs spermiation · FSH on Leydig vs Sertoli · Meiotic arrests · Month-by-month gestation'],
])}

${MAP('Big-Picture Concept Map — Human Reproduction', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="hr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="34" width="108" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="62" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Gametogenesis</text>
  <text x="62" y="72" text-anchor="middle" font-size="9.5" fill="#0369a1">Sperm (n) &amp; Ovum (n)</text>
  <text x="62" y="84" text-anchor="middle" font-size="8.5" fill="#0284c7">Meiosis I &amp; II</text>

  <line x1="116" y1="63" x2="140" y2="63" stroke="#475569" stroke-width="1.5" marker-end="url(#hr-arr)"/>

  <rect x="144" y="34" width="112" height="58" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="200" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Menstrual Cycle</text>
  <text x="200" y="72" text-anchor="middle" font-size="9.5" fill="#9d174d">28-day cycle · LH surge</text>
  <text x="200" y="84" text-anchor="middle" font-size="8.5" fill="#be185d">Ovulation at Day 14</text>

  <line x1="256" y1="63" x2="280" y2="63" stroke="#475569" stroke-width="1.5" marker-end="url(#hr-arr)"/>

  <rect x="284" y="34" width="116" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="342" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Fertilisation</text>
  <text x="342" y="72" text-anchor="middle" font-size="9.5" fill="#92400e">Ampulla · Acrosome</text>
  <text x="342" y="84" text-anchor="middle" font-size="8.5" fill="#b45309">Zygote (2n) formed</text>

  <line x1="400" y1="63" x2="424" y2="63" stroke="#475569" stroke-width="1.5" marker-end="url(#hr-arr)"/>

  <rect x="428" y="34" width="116" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="486" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Development</text>
  <text x="486" y="72" text-anchor="middle" font-size="9.5" fill="#166534">Morula → Blastocyst</text>
  <text x="486" y="84" text-anchor="middle" font-size="8.5" fill="#15803d">Placenta &amp; 3 germ layers</text>

  <line x1="544" y1="63" x2="568" y2="63" stroke="#475569" stroke-width="1.5" marker-end="url(#hr-arr)"/>

  <rect x="572" y="34" width="100" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="622" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Parturition</text>
  <text x="622" y="72" text-anchor="middle" font-size="9.5" fill="#5b21b6">Oxytocin reflex</text>
  <text x="622" y="84" text-anchor="middle" font-size="8.5" fill="#6d28d9">&amp; Lactation (IgA)</text>

  <text x="340" y="114" text-anchor="middle" font-size="9.5" fill="#64748b">NCERT Ch. 2 flow: Gametogenesis → Insemination → Fertilisation → Implantation → Gestation (9 mo) → Parturition</text>
</svg>`, 'Every NEET question in this chapter maps cleanly onto one of these five sequential stages.')}

<h3 data-sec="1. Male Reproductive System">1. Male Reproductive System</h3>
${C('Located in the <b>pelvis region</b>, the male reproductive system comprises a pair of <b>testes</b>, accessory ducts, accessory glands, and the external genitalia (penis). The testes sit outside the abdominal cavity inside a pouch called the <b>scrotum</b>, which maintains a temperature <b>2–2.5 °C lower</b> than the normal internal body temperature — essential for spermatogenesis.')}

${bento(
  span(6, DEF('Testicular Architecture', 'Each oval testis (~4–5 cm × 2–3 cm) is covered by a dense covering and contains about <b>250 testicular lobules</b>. Each lobule houses <b>1–3 highly coiled seminiferous tubules</b> where sperms are produced.')),
  span(6, DEF('Two Key Cell Types Inside Tubules', '<b>Male germ cells (spermatogonia)</b> undergo meiotic divisions leading to sperm formation. <b>Sertoli cells (nurse cells)</b> provide nutrition to the germ cells and respond to FSH.')),
)}

${T(['Structure / Cell', 'Location', 'Primary Function / Secretion', 'Hormonal Control'], [
  ['<b>Leydig (interstitial) cells</b>', 'Interstitial spaces outside seminiferous tubules', 'Synthesise and secrete testicular hormones called <b>androgens (testosterone)</b>', '<b>LH</b> (acts directly on Leydig cells)'],
  ['<b>Sertoli cells</b>', 'Inside seminiferous tubules', 'Nutrition to developing germ cells; blood-testis barrier; secrete factors for spermiogenesis', '<b>FSH</b> (acts on Sertoli cells)'],
  ['<b>Seminal vesicles</b> (paired)', 'Opens with vas deferens into ejaculatory duct', 'Fructose, calcium, and certain enzymes (~60% of semen volume)', 'Androgen-dependent'],
  ['<b>Prostate gland</b> (single)', 'Surrounds proximal urethra', 'Alkaline milky secretion aiding sperm motility & buffering vaginal acidity', 'Androgen-dependent'],
  ['<b>Bulbourethral (Cowper\'s) glands</b> (paired)', 'Below prostate, along urethra', 'Mucus secretion for <b>lubrication of the penis</b>', 'Parasympathetic'],
])}

${MAP('Male Accessory Duct Pathway — Exact Sequence', `<svg viewBox="0 0 680 110" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="hr-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="6" y="30" width="84" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="48" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Seminiferous</text>
  <text x="48" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">tubules</text>
  <line x1="90" y1="52" x2="108" y2="52" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hr-arr2)"/>

  <rect x="112" y="30" width="70" height="44" rx="6" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
  <text x="147" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Rete</text>
  <text x="147" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">testis</text>
  <line x1="182" y1="52" x2="200" y2="52" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hr-arr2)"/>

  <rect x="204" y="30" width="74" height="44" rx="6" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
  <text x="241" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Vasa</text>
  <text x="241" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">efferentia</text>
  <line x1="278" y1="52" x2="296" y2="52" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hr-arr2)"/>

  <rect x="300" y="30" width="76" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="338" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Epididymis</text>
  <line x1="376" y1="52" x2="394" y2="52" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hr-arr2)"/>

  <rect x="398" y="30" width="74" height="44" rx="6" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
  <text x="435" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Vas</text>
  <text x="435" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">deferens</text>
  <line x1="472" y1="52" x2="490" y2="52" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hr-arr2)"/>

  <rect x="494" y="30" width="84" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="536" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Ejaculatory</text>
  <text x="536" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">duct (+SV)</text>
  <line x1="578" y1="52" x2="596" y2="52" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hr-arr2)"/>

  <rect x="600" y="30" width="72" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="636" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Urethra →</text>
  <text x="636" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Meatus</text>

  <text x="340" y="96" text-anchor="middle" font-size="9" fill="#475569">Mnemonic: SRVE-VEU  ·  Seminal vesicle duct joins vas deferens to form the ejaculatory duct (NEET 2023 PYQ)</text>
</svg>`, 'Sperm transport from site of production to external opening (urethral meatus).')}

${NCERT('The penis is the male external genitalia; its enlarged end is called the <b>glans penis</b>, covered by a loose fold of skin called the <b>foreskin (prepuce)</b>. Seminal plasma + sperms = <b>semen</b>.')}
${trap('<b>FSH does NOT act on Leydig cells!</b> FSH acts on <b>Sertoli cells</b> (and ovarian follicles in females). <b>LH</b> acts on <b>Leydig cells</b> to stimulate androgen secretion. This was a direct NEET 2024 Assertion–Reason trap!')}

<h3 data-sec="2. Female Reproductive System">2. Female Reproductive System</h3>
${C('Consists of a pair of <b>ovaries</b>, a pair of <b>oviducts (Fallopian tubes)</b>, a single <b>uterus (womb)</b>, <b>cervix</b>, <b>vagina</b>, external genitalia, and a pair of <b>mammary glands</b>. Each ovary (2–4 cm long) is connected to the pelvic wall and uterus by ligaments and covered by a thin epithelium enclosing the <b>ovarian stroma</b> (peripheral cortex + inner medulla).')}

${T(['Component', 'Parts / Layers', 'Key Feature / NEET Fact'], [
  ['<b>Fallopian Tube (Oviduct)</b><br/>(~10–12 cm long)', '1. <b>Infundibulum</b> (funnel + <b>fimbriae</b>)<br/>2. <b>Ampulla</b> (wider part)<br/>3. <b>Isthmus</b> (narrow lumen, joins uterus)', 'Fimbriae collect the ovum after ovulation. Fertilisation occurs at the <b>ampullary region</b> (NCERT: ampulla). <i>Cervix is NOT a part of the Fallopian tube!</i>'],
  ['<b>Uterus (Womb)</b><br/>(inverted pear shape)', '1. <b>Perimetrium</b> (outer thin membranous)<br/>2. <b>Myometrium</b> (middle thick smooth muscle)<br/>3. <b>Endometrium</b> (inner glandular layer)', '<b>Myometrium</b> exhibits strong contractions during delivery. <b>Endometrium</b> undergoes cyclical changes during the menstrual cycle and is essential for implantation.'],
  ['<b>Cervix &amp; Vagina</b>', 'Cavity of cervix = <b>cervical canal</b>', '<b>Cervical canal + Vagina = Birth canal</b> (NEET 2023 PYQ).'],
  ['<b>External Genitalia</b>', 'Mons pubis, labia majora, labia minora, <b>hymen</b>, <b>clitoris</b>', '<b>Clitoris</b> lies at the upper junction of labia minora above the urethral opening.'],
  ['<b>Mammary Glands</b>', '15–20 mammary lobes → alveoli → mammary tubules → mammary duct → ampulla → lactiferous duct', 'Alveolar cells secrete milk, stored in lumens of alveoli.'],
])}

${key('The <b>hymen</b> is often torn during the first coitus, <b>but it can also be broken by a sudden fall or jolt, insertion of a vaginal tampon, or active participation in sports (horseback riding, cycling)</b>. In some women, it persists even after coitus. Thus, its presence or absence is <b>NOT a reliable indicator of virginity</b> (NEET 2024 PYQ).')}

<h3 data-sec="3. Gametogenesis: Spermatogenesis vs Oogenesis">3. Gametogenesis: Spermatogenesis vs Oogenesis</h3>
${C('Gametogenesis is the formation of haploid gametes ($n$) from diploid germ cells ($2n$) inside the gonads. Hormonal regulation in males begins at puberty with a spike in hypothalamic <b>GnRH</b>, which stimulates the anterior pituitary to release <b>LH</b> and <b>FSH</b>.')}

${MAP('Spermatogenesis vs Oogenesis — Ploidy & Meiotic Arrests', `<svg viewBox="0 0 680 230" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="hr-ad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Divider -->
  <line x1="340" y1="8" x2="340" y2="222" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>
  <!-- Headers -->
  <text x="170" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">SPERMATOGENESIS (starts at puberty)</text>
  <text x="510" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#831843">OOGENESIS (starts in fetal life)</text>

  <!-- Male column -->
  <rect x="85" y="34" width="170" height="28" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="170" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Spermatogonium (2n = 46)</text>
  <line x1="170" y1="62" x2="170" y2="78" stroke="#475569" stroke-width="1.3" marker-end="url(#hr-ad)"/>
  <text x="230" y="73" font-size="8.5" fill="#475569">Mitosis / growth</text>

  <rect x="85" y="80" width="170" height="28" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
  <text x="170" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Primary spermatocyte (2n = 46)</text>
  <line x1="170" y1="108" x2="170" y2="124" stroke="#475569" stroke-width="1.3" marker-end="url(#hr-ad)"/>
  <text x="230" y="119" font-size="8.5" fill="#b45309">Meiosis I (reductive)</text>

  <rect x="75" y="126" width="190" height="28" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="170" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">2 Secondary spermatocytes (n = 23)</text>
  <line x1="170" y1="154" x2="170" y2="170" stroke="#475569" stroke-width="1.3" marker-end="url(#hr-ad)"/>
  <text x="230" y="165" font-size="8.5" fill="#475569">Meiosis II (equational)</text>

  <rect x="75" y="172" width="190" height="28" rx="5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
  <text x="170" y="190" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">4 Spermatids (n) → 4 Sperms (n)</text>
  <text x="170" y="216" text-anchor="middle" font-size="9" fill="#0369a1">Continuous · Short gap between Meiosis I &amp; II</text>

  <!-- Female column -->
  <rect x="425" y="34" width="170" height="28" rx="5" fill="#fce7f3" stroke="#db2777" stroke-width="1.2"/>
  <text x="510" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">Oogonium (2n = 46) [fetal]</text>
  <line x1="510" y1="62" x2="510" y2="78" stroke="#475569" stroke-width="1.3" marker-end="url(#hr-ad)"/>
  <text x="572" y="73" font-size="8.5" fill="#475569">Arrest: Prophase I</text>

  <rect x="425" y="80" width="170" height="28" rx="5" fill="#fbcfe8" stroke="#db2777" stroke-width="1.2"/>
  <text x="510" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#831843">Primary oocyte (2n = 46)</text>
  <line x1="510" y1="108" x2="510" y2="124" stroke="#475569" stroke-width="1.3" marker-end="url(#hr-ad)"/>
  <text x="572" y="119" font-size="8.5" fill="#b45309">Meiosis I (tertiary foll.)</text>

  <rect x="385" y="126" width="160" height="28" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="465" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Secondary oocyte (n = 23)</text>
  <rect x="556" y="126" width="106" height="28" rx="5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="609" y="144" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">1st polar body (n)</text>

  <line x1="465" y1="154" x2="465" y2="170" stroke="#475569" stroke-width="1.3" marker-end="url(#hr-ad)"/>
  <text x="526" y="165" font-size="8.5" fill="#be185d">Meiosis II (at fertilisation)</text>

  <rect x="385" y="172" width="160" height="28" rx="5" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
  <text x="465" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">1 Ovum / Ootid (n = 23)</text>
  <rect x="556" y="172" width="106" height="28" rx="5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="609" y="190" text-anchor="middle" font-size="9" font-weight="600" fill="#475569">2nd polar body (n)</text>

  <text x="510" y="216" text-anchor="middle" font-size="9" fill="#9d174d">Arrest 1: Prophase I · Arrest 2: Metaphase II (until sperm entry)</text>
</svg>`, 'Compare the number of functional gametes produced: 1 primary spermatocyte → 4 sperms; 1 primary oocyte → 1 ovum + polar bodies.')}

${VS('Spermiogenesis vs Spermiation (High-Yield PYQ Pair)', 'Spermiogenesis', 'Spermiation', [
  ['<b>Definition</b>', 'Transformation of non-motile <b>spermatids</b> into motile <b>spermatozoa (sperms)</b>.', 'Release of mature sperms from the <b>seminiferous tubules</b> (after detachment from Sertoli cells).'],
  ['<b>Common trap</b>', 'NOT formation of sperms from spermatogonia — that is spermatogenesis.', 'Only the final release step into the lumen of seminiferous tubules.'],
])}

${bento(
  span(6, F('Sperm Structure (4 Parts)', '$\\text{Head} \\to \\text{Neck} \\to \\text{Middle piece} \\to \\text{Tail}$', 'Head: elongated haploid nucleus + cap-like <b>acrosome</b> (hydrolytic enzymes). Middle piece: spirally arranged <b>mitochondria</b> (energy/ATP for tail motility).')),
  span(6, F('Normal Semen Criteria (NCERT)', '$200\\text{–}300\\text{ million sperms / ejaculate}$', 'For normal fertility: at least <b>60%</b> normal shape &amp; size, and at least <b>40%</b> of those must show vigorous motility.')),
)}

${PTS('Ovarian Follicle Maturation — Exact Order', [
  '<b>Primary follicle:</b> Primary oocyte surrounded by a layer of granulosa cells. At puberty, only <b>60,000–80,000</b> primary follicles remain in each ovary (rest degenerate by follicular atresia).',
  '<b>Secondary follicle:</b> More layers of granulosa cells + a new <b>theca</b> layer.',
  '<b>Tertiary follicle:</b> Characterised by a fluid-filled cavity called the <b>antrum</b>; theca differentiates into inner <b>theca interna</b> and outer <b>theca externa</b>. Primary oocyte completes <b>Meiosis I</b> here.',
  '<b>Graafian (mature) follicle:</b> Contains the secondary oocyte surrounded by a new membrane called <b>zona pellucida</b>; ruptures at ovulation.',
])}

<h3 data-sec="4. Menstrual Cycle (28 Days)">4. Menstrual Cycle (28 Days)</h3>
${C('The reproductive cycle in female <b>primates</b> (monkeys, apes, human beings) is called the <b>menstrual cycle</b>; in non-primate mammals (cows, sheep, rats, deers, dogs, tigers) it is called the <b>oestrus cycle</b>. First menstruation at puberty = <b>menarche</b>; cessation around 50 years = <b>menopause</b>.')}

${MAP('28-Day Menstrual Cycle — Pituitary & Ovarian Hormone Curves', `<svg viewBox="0 0 680 235" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Background phase bands -->
  <rect x="52" y="20" width="90" height="170" fill="#fee2e2" opacity="0.55"/>
  <rect x="142" y="20" width="180" height="170" fill="#fef9c3" opacity="0.5"/>
  <rect x="322" y="20" width="38" height="170" fill="#ede9fe" opacity="0.7"/>
  <rect x="360" y="20" width="280" height="170" fill="#dcfce7" opacity="0.45"/>

  <!-- Axes -->
  <line x1="52" y1="190" x2="640" y2="190" stroke="#334155" stroke-width="1.5"/>
  <line x1="52" y1="20" x2="52" y2="190" stroke="#334155" stroke-width="1.5"/>

  <!-- Day 14 vertical line -->
  <line x1="341" y1="20" x2="341" y2="190" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="4 3"/>

  <!-- Phase Labels -->
  <text x="97" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Menstrual (1–5)</text>
  <text x="232" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">Follicular / Proliferative (6–13)</text>
  <text x="341" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">Ovulation</text>
  <text x="500" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Luteal / Secretory (15–28)</text>

  <!-- LH curve (purple) - sharp surge at Day 14 -->
  <path d="M 52 150 Q 170 148 280 140 Q 320 120 341 34 Q 362 122 395 148 Q 500 156 640 156" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
  <text x="350" y="42" font-size="9.5" font-weight="800" fill="#6d28d9">LH surge</text>

  <!-- FSH curve (blue) -->
  <path d="M 52 142 Q 110 128 190 144 Q 290 142 341 84 Q 380 142 480 158 Q 580 160 640 152" fill="none" stroke="#0284c7" stroke-width="2"/>
  <text x="108" y="124" font-size="9" font-weight="700" fill="#0369a1">FSH</text>

  <!-- Estrogen curve (pink) - peaks before LH surge, small 2nd peak in luteal -->
  <path d="M 52 172 Q 160 164 265 110 Q 315 74 341 118 Q 375 152 465 118 Q 550 132 640 174" fill="none" stroke="#db2777" stroke-width="2.2"/>
  <text x="270" y="92" font-size="9" font-weight="700" fill="#be185d">Estrogen</text>

  <!-- Progesterone curve (green) - dominant in luteal phase -->
  <path d="M 52 182 L 341 180 Q 395 150 480 68 Q 555 70 615 155 L 640 180" fill="none" stroke="#16a34a" stroke-width="2.4"/>
  <text x="480" y="59" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">Progesterone (corpus luteum)</text>

  <!-- X-axis ticks -->
  <text x="52" y="205" text-anchor="middle" font-size="9" fill="#334155">1</text>
  <text x="142" y="205" text-anchor="middle" font-size="9" fill="#334155">5</text>
  <text x="240" y="205" text-anchor="middle" font-size="9" fill="#334155">10</text>
  <text x="341" y="205" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5b21b6">14</text>
  <text x="440" y="205" text-anchor="middle" font-size="9" fill="#334155">19</text>
  <text x="540" y="205" text-anchor="middle" font-size="9" fill="#334155">24</text>
  <text x="640" y="205" text-anchor="middle" font-size="9" fill="#334155">28</text>
  <text x="346" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Days of Menstrual Cycle</text>
  <text x="18" y="105" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" transform="rotate(-90 18 105)">Hormone Level</text>
</svg>`, 'At Day 14, maximum LH level ("LH surge") induces rupture of the Graafian follicle → ovulation. Progesterone peaks in the luteal phase.')}

${T(['Phase (Days)', 'Ovarian Event', 'Uterine Event (Endometrium)', 'Key Hormones'], [
  ['<b>Menstrual</b> (Days 1–5)', 'Follicles dormant; no fertilisation in prior cycle', 'Breakdown of endometrial lining + blood vessels (flow 3–5 days)', 'Low estrogen &amp; <b>low progesterone</b>'],
  ['<b>Follicular / Proliferative</b> (Days 6–13)', 'Primary follicle → mature <b>Graafian follicle</b>', 'Endometrium regenerates through proliferation', '<b>FSH &amp; LH</b> rise gradually; growing follicles secrete <b>estrogen</b>'],
  ['<b>Ovulatory</b> (Day 14)', 'Rupture of Graafian follicle releases secondary oocyte', 'Endometrium continues thickening', '<b>LH surge</b> (peak LH &amp; peak FSH)'],
  ['<b>Luteal / Secretory</b> (Days 15–28)', 'Remaining follicle transforms into <b>corpus luteum</b>', 'Maintenance &amp; glandular thickening for implantation', '<b>Progesterone</b> (dominant) secreted by corpus luteum'],
])}

${NCERT('In the absence of fertilisation, the <b>corpus luteum degenerates</b>, causing disintegration of the endometrium and triggering a new cycle. <i>Lack of menstruation may indicate pregnancy, or stress/poor health.</i>')}

<h3 data-sec="5. Fertilisation, Cleavage & Implantation">5. Fertilisation, Cleavage &amp; Implantation</h3>
${C('Motile sperms swim rapidly through the cervix and uterus to the <b>ampullary region</b> of the Fallopian tube, where the ovum is simultaneously transported. Fertilisation can only occur if the ovum and sperms are transported simultaneously to the ampullary region.')}

${MAP('Fertilisation to Implantation — Early Embryonic Stages', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="hr-af" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="96" height="58" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="56" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Fertilisation</text>
  <text x="56" y="59" text-anchor="middle" font-size="8.5" fill="#92400e">Acrosome +</text>
  <text x="56" y="71" text-anchor="middle" font-size="8.5" fill="#92400e">cortical reaction</text>
  <line x1="104" y1="53" x2="122" y2="53" stroke="#475569" stroke-width="1.4" marker-end="url(#hr-af)"/>

  <rect x="126" y="24" width="84" height="58" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="168" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Zygote (2n)</text>
  <text x="168" y="64" text-anchor="middle" font-size="8.5" fill="#0369a1">Meiosis II done</text>
  <line x1="210" y1="53" x2="228" y2="53" stroke="#475569" stroke-width="1.4" marker-end="url(#hr-af)"/>

  <rect x="232" y="24" width="92" height="58" rx="7" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.4"/>
  <text x="278" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Cleavage</text>
  <text x="278" y="60" text-anchor="middle" font-size="8.5" fill="#0369a1">2 → 4 → 8 → 16</text>
  <text x="278" y="72" text-anchor="middle" font-size="8.5" fill="#0369a1">blastomeres</text>
  <line x1="324" y1="53" x2="342" y2="53" stroke="#475569" stroke-width="1.4" marker-end="url(#hr-af)"/>

  <rect x="346" y="24" width="84" height="58" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="388" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Morula</text>
  <text x="388" y="64" text-anchor="middle" font-size="8.5" fill="#166534">8–16 cell solid</text>
  <line x1="430" y1="53" x2="448" y2="53" stroke="#475569" stroke-width="1.4" marker-end="url(#hr-af)"/>

  <rect x="452" y="24" width="102" height="58" rx="7" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.4"/>
  <text x="503" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Blastocyst</text>
  <text x="503" y="59" text-anchor="middle" font-size="8.5" fill="#166534">Trophoblast +</text>
  <text x="503" y="71" text-anchor="middle" font-size="8.5" fill="#166534">Inner cell mass</text>
  <line x1="554" y1="53" x2="572" y2="53" stroke="#475569" stroke-width="1.4" marker-end="url(#hr-af)"/>

  <rect x="576" y="24" width="96" height="58" rx="7" fill="#fce7f3" stroke="#db2777" stroke-width="1.4"/>
  <text x="624" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#831843">Implantation</text>
  <text x="624" y="60" text-anchor="middle" font-size="8.5" fill="#9d174d">Embedded in</text>
  <text x="624" y="72" text-anchor="middle" font-size="8.5" fill="#9d174d">endometrium</text>

  <text x="340" y="106" text-anchor="middle" font-size="9" fill="#475569">Cleavage occurs as the zygote moves through the isthmus of the oviduct toward the uterus (mitotic divisions, no net growth).</text>
</svg>`, 'Note: The embryo embeds in the uterine endometrium at the blastocyst stage (~7 days post-fertilisation).')}

${STEPS('Key Events During Fertilisation', [
  '<b>Capacitation:</b> Physiological conditioning of sperm in the female genital tract (required for acrosome reaction).',
  '<b>Acrosome Reaction:</b> Sperm contacts the <b>zona pellucida</b>; acrosomal secretions help it enter the cytoplasm of the ovum.',
  '<b>Block to Polyspermy (Cortical Reaction):</b> Contact induces changes in the zona pellucida membrane that block entry of additional sperms, ensuring <b>only one sperm</b> fertilises the ovum.',
  '<b>Completion of Meiosis II:</b> Sperm entry triggers the secondary oocyte to complete its second meiotic division, forming a <b>haploid ovum (ootid)</b> and a <b>second polar body</b>.',
  '<b>Sex Determination:</b> Human sperm carries either X or Y; egg always carries X. <b>XX = female, XY = male</b> (determined by father\'s sperm).',
])}

<h3 data-sec="6. Pregnancy, Placenta & Embryonic Development">6. Pregnancy, Placenta &amp; Embryonic Development</h3>
${C('After implantation, finger-like projections called <b>chorionic villi</b> appear on the <b>trophoblast</b> and interdigitate with uterine tissue and maternal blood to form the <b>placenta</b> — the structural and functional unit between embryo (fetus) and maternal body. It connects to the embryo via the <b>umbilical cord</b>.')}

${bento(
  span(6, DEF('Placenta Functions & Hormones', 'Supplies O<sub>2</sub> &amp; nutrients; removes CO<sub>2</sub> &amp; waste. Acts as an endocrine tissue producing:<br/><b>hCG, hPL, estrogens, progestogens</b> (placenta-specific: hCG, hPL).')),
  span(6, DEF('Relaxin &amp; Pregnancy Surge', 'In the later phase of pregnancy, a hormone called <b>relaxin</b> is secreted by the <b>ovary</b>. Levels of estrogens, progestogens, cortisol, prolactin, and thyroxine also rise several-fold in maternal blood.')),
)}

${TIMELINE('Human Gestation Timeline (~9 Months / ~38 Weeks) — Exact NCERT Milestones (NEET 2025 PYQ)', [
  ['End of 1st month (4 wks)', 'The embryo\'s <b>heart</b> is formed (first sign of growing fetus: heart sound via stethoscope).'],
  ['End of 2nd month (8 wks)', '<b>Limbs and digits</b> develop.'],
  ['End of 12 weeks (1st trimester)', 'Most of the <b>major organ systems</b> are formed (including limbs &amp; external genital organs).'],
  ['5th month', 'First <b>movements of the fetus</b> and appearance of <b>hair on the head</b>.'],
  ['End of 24 weeks (2nd trimester)', 'Body covered with fine hair, <b>eyelids separate</b>, and <b>eyelashes</b> are formed.'],
  ['End of 9 months (3rd trimester)', 'Fetus is <b>fully developed</b> and ready for delivery.'],
])}

${key('Immediately after implantation, the <b>inner cell mass (embryo)</b> differentiates into an outer <b>ectoderm</b>, an inner <b>endoderm</b>, and a middle <b>mesoderm</b> (soon after). It contains special cells called <b>stem cells</b> which have the potency to give rise to all tissues and organs.')}

<h3 data-sec="7. Parturition & Lactation">7. Parturition &amp; Lactation</h3>
${C('Vigorous contraction of the uterus at the end of pregnancy causes expulsion/delivery of the fetus — this process is called <b>parturition</b>. It is induced by a complex <b>neuroendocrine mechanism</b> involving a classic <b>positive feedback loop</b>.')}

${MAP('Parturition — Fetal Ejection Reflex (Positive Feedback Loop)', `<svg viewBox="0 0 680 118" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="hr-ap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="10" y="24" width="136" height="50" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="78" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Fully developed fetus</text>
  <text x="78" y="59" text-anchor="middle" font-size="9" fill="#5b21b6">&amp; placenta signals</text>
  <line x1="146" y1="49" x2="176" y2="49" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#hr-ap)"/>

  <rect x="180" y="24" width="136" height="50" rx="7" fill="#fce7f3" stroke="#db2777" stroke-width="1.4"/>
  <text x="248" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#831843">Mild uterine</text>
  <text x="248" y="59" text-anchor="middle" font-size="9" fill="#9d174d">contractions (reflex)</text>
  <line x1="316" y1="49" x2="346" y2="49" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#hr-ap)"/>

  <rect x="350" y="24" width="144" height="50" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="422" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Oxytocin release</text>
  <text x="422" y="59" text-anchor="middle" font-size="9" fill="#92400e">(maternal post. pituitary)</text>
  <line x1="494" y1="49" x2="524" y2="49" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#hr-ap)"/>

  <rect x="528" y="24" width="142" height="50" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="599" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Stronger uterine</text>
  <text x="599" y="59" text-anchor="middle" font-size="9" fill="#166534">contractions → Birth</text>

  <!-- Feedback arc -->
  <path d="M 599 74 Q 599 102 422 102 Q 248 102 248 76" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#hr-ap)"/>
  <text x="422" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#6d28d9">Positive feedback amplifies contractions until expulsion (placenta follows)</text>
</svg>`, 'Oxytocin acts on the uterine myometrium; stronger contractions stimulate further oxytocin secretion.')}

${NCERT('<b>Lactation &amp; Colostrum:</b> Mammary glands start producing milk toward the end of pregnancy. The milk produced during the initial few days of lactation is called <b>colostrum</b>, which contains several <b>antibodies (chiefly IgA)</b> absolutely essential to develop resistance for the newborn baby (NEET 2024 PYQ).')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. NEET 2025 — First Menstruation &amp; Gestation Milestones',
  '<b>Q:</b> (a) The first menstruation is called? (b) Which statements are correct: (A) Major organ systems formed at end of 12 weeks; (B) Heart formed after 1 month; (C) Limbs &amp; digits develop by end of 2nd month.',
  '<b>A:</b> (a) <b>Menarche</b> (cessation at ~50 yrs is <b>menopause</b>). (b) <b>All three (A, B, C) are exact NCERT milestones!</b> Heart = 1 month (4 wks), limbs &amp; digits = 2 months (8 wks), major organ systems = 12 weeks (end of 1st trimester).')}

${ex('2. NEET 2025 — Sperm Structure Match-List',
  '<b>Q:</b> Match List-I with List-II: A. Head, B. Middle piece, C. Acrosome, D. Tail ↔ (i) Enzymes, (ii) Sperm motility, (iii) Energy, (iv) Genetic material.',
  '<b>A:</b> <b>A–(iv), B–(iii), C–(i), D–(ii)</b>. Head holds the haploid nucleus (genetic material), acrosome holds hydrolytic enzymes, middle piece has mitochondria (energy/ATP), tail drives motility.')}

${ex('3. NEET 2024 — FSH Action Assertion–Reason',
  '<b>Q:</b> Assertion (A): FSH acts upon ovarian follicles in female and Leydig cells in male. Reason (R): Growing ovarian follicles secrete estrogen in female while interstitial cells secrete androgen in male.',
  '<b>A:</b> <b>A is false, R is true.</b> FSH acts on <b>Sertoli cells</b> in males, NOT Leydig cells. <b>LH</b> acts on Leydig (interstitial) cells to stimulate androgen secretion.')}

${ex('4. NEET 2024 — Hymen &amp; Virginity Statements',
  '<b>Q:</b> Statement I: The presence or absence of hymen is not a reliable indicator of virginity. Statement II: The hymen is torn during the first coitus only.',
  '<b>A:</b> <b>Statement I is true, Statement II is false.</b> The hymen can also be torn by sudden falls/jolts, tampon insertion, or active sports (cycling, horseback riding), and may persist even after coitus.')}

${ex('5. NEET 2023 — Reproductive Tract Statements',
  '<b>Q:</b> Statement I: Vas deferens receives a duct from seminal vesicle and opens into urethra as the ejaculatory duct. Statement II: The cavity of the cervix is called cervical canal which along with vagina forms birth canal.',
  '<b>A:</b> <b>Both Statement I and Statement II are correct.</b> These are verbatim NCERT Class 12 lines.')}

${ex('6. NEET 2022 — Spermiation vs Spermiogenesis',
  '<b>Q:</b> Statement I: The release of sperms into the seminiferous tubules is called spermiation. Statement II: Spermiogenesis is the process of formation of sperms from spermatogonia.',
  '<b>A:</b> <b>Statement I is true, Statement II is false.</b> Spermiogenesis is only the transformation of <i>spermatids into spermatozoa</i>; formation from spermatogonia is <b>spermatogenesis</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam — verify every single NCERT trap', [
  'Scrotum temperature: <b>2–2.5 °C lower</b> than body temperature; <b>250 lobules/testis</b>; <b>1–3 seminiferous tubules/lobule</b>.',
  '<b>LH → Leydig cells → androgens</b>; <b>FSH → Sertoli cells</b> (spermiogenesis factors) &amp; ovarian follicles (estrogen).',
  '<b>Spermiogenesis</b> = spermatids → sperms. <b>Spermiation</b> = release of sperms into seminiferous tubules.',
  'Oogenesis starts in <b>fetal life</b>; Arrest 1 = <b>Prophase I</b>; Arrest 2 = <b>Metaphase II</b> (completed only on sperm entry).',
  'Menstrual cycle = primates; Oestrus cycle = non-primates. <b>LH surge at Day 14</b> causes ovulation.',
  'Fertilisation occurs in the <b>ampullary region</b>; embryo implants as a <b>blastocyst</b> into the <b>endometrium</b>.',
  'Placenta hormones: <b>hCG, hPL</b>, estrogens, progestogens. <b>Relaxin</b> is secreted by the <b>ovary</b> in late pregnancy.',
  'Gestation milestones: Heart (1 mo) → Limbs &amp; digits (2 mo) → Major organ systems (12 wks) → Movements &amp; head hair (5 mo) → Eyelids/eyelashes (24 wks).',
  'Parturition = <b>fetal ejection reflex</b> + <b>oxytocin</b> positive feedback. <b>Colostrum</b> is rich in <b>IgA antibodies</b>.',
])}
{{CTA}}`
