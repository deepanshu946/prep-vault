// Front pages. Three variants, all driven by the same data and the theme tokens (see themes.mjs):
//   A "poster": dark theme colour, huge title, striped side band
//   B "index":  light paper (cheap to print), huge chapter number, contents-at-a-glance table
//   C "card":   coloured graph-paper field with rings, white card with title and contents
// data = { exam, paper, subject, title, kind: 'chapter'|'subject', num: '02', lede,
//          sections: [[title, page]], stats: [[value, label]], refs: [text], edition }
import { themeVars } from './themes.mjs'

const logoSvg = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><g transform="rotate(-6 11 12)"><rect x="3.6" y="3.4" width="12.8" height="17.2" rx="1.6" stroke="currentColor" stroke-width="1.7"/><path d="M6.4 9h7M6.4 12.6h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".45"/></g><path d="M14.4 1.8h6.4v13.4l-3.2-2.7-3.2 2.7z" fill="#C6502F"/><path d="M14.4 1.8h3.2v14.1l-3.2-.7z" fill="#E2703F"/></svg>'
const logo = `<span class="lg"><span class="logo">${logoSvg}</span><span class="brand">Prep Vault</span></span>`
const kindLabel = (d) => (d.kind === 'subject' ? 'Subject book' : 'Formula & concept sheet')
const legend = `<div class="legend">
  <span><i class="sw" style="background:var(--acc)"></i><b>Formula</b> memorise</span>
  <span><i class="sw" style="background:var(--tint)"></i><b>Key idea</b> why it works</span>
  <span><i class="sw" style="background:#C8553A"></i><b>Trap</b> marks lost here</span>
  <span><i class="sw" style="background:#D9A92B"></i><b>PYQ</b> how it is asked</span></div>`
const rows = (d, cols = 1) => `<ol class="inside c${d.sections.length > 8 ? 2 : cols}">${d.sections.map(([t, p], i) => `<li><span class="n">${d.kind === 'subject' ? String(i + 1).padStart(2, '0') : i + 1}</span><span class="t">${t}</span><span class="p">${p}</span></li>`).join('')}</ol>`
const stats = (d) => `<div class="stats">${d.stats.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>`
const refs = (d) => (d.refs?.length ? `<div class="refs"><span class="rl">Read alongside</span>${d.refs.map((r) => `<span>${r}</span>`).join('')}</div>` : '')

// The title column is about 105 mm wide: a single long word must fit on one line, so the longest word picks the size (50pt fits 10 letters, 36pt 13, 28pt 17).
const titleSize = (t) => { const w = Math.max(...t.split(/\s+/).map((s) => s.length)); return w >= 14 || t.length > 40 ? 'xl' : w >= 11 || t.length > 22 ? 'long' : '' }

// chapter sheets only: the subject book's contents table already fills its page. Every chapter sheet has worked examples and a checklist (see notes-write-sheet).
const how = (d) => d.kind === 'subject' ? '' : `<div class="how"><div class="lh">How to use this sheet</div><ol>
  <li><b>Skim</b>Read the Key ideas, then the formula cards.</li>
  <li><b>Memorise</b>Learn the formulas and check every Trap box.</li>
  <li><b>Test</b>Do the worked examples, then this chapter's PYQs.</li>
  <li><b>Revise</b>Use the last-minute checklist before the exam.</li></ol></div>`

export function coverA(theme, d) {
  return `<section class="cover cA" style="${themeVars(theme)}">
  <div class="band"></div>
  <div class="top">${logo}</div>
  ${d.num ? `<div class="ghost">${d.num}</div>` : ''}
  <div class="mid">
    <div class="eyebrow">${d.exam} · ${d.paper}</div>
    <h1>${d.title}</h1>
    <div class="sub">${d.subject} · ${kindLabel(d)}</div>
    <p class="lede">${d.lede}</p>
    ${stats(d)}
  </div>
  <div class="lower"><div class="lh">Inside</div>${rows(d)}</div>
  <div class="foot">${legend}<div class="fine">Prep Vault · Edition ${d.edition ?? 1} · Written for revision, not as a first read</div></div>
</section>`
}

export function coverB(theme, d) {
  return `<section class="cover cB" style="${themeVars(theme)}">
  <div class="spine"><span>${d.exam} · ${d.subject}</span></div>
  <div class="body">
    <div class="top">${logo}<span class="ed">Edition ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
    <div class="head">
      ${d.num ? `<div class="bignum">${d.num}</div>` : ''}
      <div>
        <div class="eyebrow">${d.exam} · ${d.paper} · ${d.subject}</div>
        <h1 class="${titleSize(d.title)}">${d.title}</h1>
        <div class="sub">${kindLabel(d)}</div>
      </div>
    </div>
    <p class="lede">${d.lede}</p>
    ${d.kind === 'subject' ? stats(d) : '<div class="rule"></div>'}
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real past-paper questions on Prep Vault. Written for revision, not as a first read.</div>
  </div>
</section>`
}

export function coverC(theme, d) {
  const rings = [30, 60, 90, 120, 150, 180].map((r) => `<circle cx="250" cy="250" r="${r}"/>`).join('')
  return `<section class="cover cC" style="${themeVars(theme)}">
  <div class="field">
    <svg class="rings" viewBox="0 0 400 400" aria-hidden="true">${rings}</svg>
    <div class="top">${logo}</div>
    <div class="eyebrow">${d.exam} · ${d.paper}</div>
    <div class="sub">${d.subject}</div>
    ${d.num ? `<div class="badge">${d.num}</div>` : ''}
  </div>
  <div class="card">
    <h1>${d.title}</h1>
    <div class="ksub">${kindLabel(d)}</div>
    <p class="lede">${d.lede}</p>
    ${stats(d)}
    <div class="lh">Inside</div>
    ${rows(d, 2)}
    ${refs(d)}
    ${legend}
  </div>
</section>`
}

export const COVERS = { A: coverA, B: coverB, C: coverC }

export function coverCsirNet(theme, d) {
  return `<section class="cover cN" style="${themeVars(theme)}">
  <div class="n-band">
    <div class="top">${logo}<span class="ed">Edition ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
    <div class="n-head">
      <div class="n-title">
        <div class="eyebrow">${d.exam} · ${d.paper} · ${d.subject}</div>
        <h1 class="${titleSize(d.title)}">${d.title}</h1>
        <div class="sub">${kindLabel(d)}</div>
      </div>
      ${d.num ? `<div class="n-num">${d.num}</div>` : ''}
    </div>
  </div>
  <div class="n-body">
    <p class="lede n-lede">${d.lede}</p>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real past-paper questions on Prep Vault. Written for complete revision.</div>
  </div>
</section>`
}

export function coverGatePh(theme, d) {
  return `<section class="cover cG" style="${themeVars(theme)}">
  <div class="g-rail"></div>
  <div class="g-top">
    <div class="top">${logo}<span class="ed">Edition ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
    <div class="g-head">
      <div>
        <div class="eyebrow">${d.exam} · ${d.paper} · ${d.subject}</div>
        <h1 class="${titleSize(d.title)}">${d.title}</h1>
        <div class="sub">${kindLabel(d)}</div>
      </div>
      ${d.num ? `<div class="g-badge"><span>CH</span><b>${d.num}</b></div>` : ''}
    </div>
  </div>
  <div class="g-body">
    <div class="g-spec"><span class="g-tag">Chapter scope</span><p class="lede">${d.lede}</p></div>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real past-paper questions on Prep Vault. Written for complete revision.</div>
  </div>
</section>`
}

export function coverJest(theme, d) {
  return `<section class="cover cJ" style="${themeVars(theme)}">
  <aside class="j-rail">
    <div class="top">${logo}</div>
    <div class="j-mid">
      ${d.num ? `<div class="j-num">${d.num}</div>` : ''}
      <div class="j-rule"></div>
      <div class="eyebrow">${d.exam}</div>
      <div class="j-paper">${d.paper}</div>
      <div class="j-subj">${d.subject}</div>
    </div>
    <div class="j-foot">Edition ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</div>
  </aside>
  <div class="j-body">
    <div class="j-kicker">${kindLabel(d)}</div>
    <h1 class="${titleSize(d.title)}">${d.title}</h1>
    <div class="j-bar"></div>
    <p class="lede">${d.lede}</p>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real past-paper questions on Prep Vault. Written for complete revision.</div>
  </div>
</section>`
}

export function coverTifrPh(theme, d) {
  return `<section class="cover cT" style="${themeVars(theme)}">
  <div class="t-frame">
    <div class="t-ribbon">${logo}<span class="ed">${d.exam} · ${d.paper} · Edition ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
    <div class="t-body">
      <div class="t-head">
        ${d.num ? `<div class="t-seal"><span>CH</span><b>${d.num}</b></div>` : ''}
        <div>
          <div class="eyebrow">${d.exam} · ${d.subject}</div>
          <h1 class="${titleSize(d.title)}">${d.title}</h1>
          <div class="sub">${kindLabel(d)}</div>
        </div>
      </div>
      <div class="t-div"></div>
      <p class="lede">${d.lede}</p>
      <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'sheet'}</div>
      ${rows(d)}
      ${refs(d)}
      ${how(d)}
      ${legend}
      <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real past-paper questions on Prep Vault. Written for complete revision.</div>
    </div>
  </div>
</section>`
}

export function coverGateXl(theme, d) {
  return `<section class="cover cXL" style="${themeVars(theme)}">
  <div class="xl-top">${logo}<span class="ed">${d.exam} · ${d.paper} · Edition ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
  <div class="xl-body">
    <div class="xl-hero">
      ${d.num ? `<div class="xl-num"><span>UNIT</span><b>${d.num}</b></div>` : ''}
      <div>
        <div class="eyebrow">${d.exam} · ${d.subject}</div>
        <h1 class="${titleSize(d.title)}">${d.title}</h1>
        <div class="sub">${kindLabel(d)}</div>
      </div>
    </div>
    <p class="lede">${d.lede}</p>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'revision sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real GATE XL past-paper questions on Prep Vault. Written for complete last-minute revision.</div>
  </div>
</section>`
}

export function coverGateCs(theme, d) {
  return `<section class="cover cCS" style="${themeVars(theme)}">
  <div class="cs-head">
    <div class="cs-top">${logo}<span class="ed">${d.exam} · ${d.paper} · Ed ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
    <div class="cs-hero">
      ${d.num ? `<div class="cs-tag"><span>MOD</span><b>${d.num}</b></div>` : ''}
      <div>
        <div class="eyebrow">${d.exam} // ${d.subject}</div>
        <h1 class="${titleSize(d.title)}">${d.title}</h1>
        <div class="sub">${kindLabel(d)}</div>
      </div>
    </div>
  </div>
  <div class="cs-body">
    <p class="lede">${d.lede}</p>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'revision sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real GATE CS past-paper questions on Prep Vault. Written for complete last-minute revision.</div>
  </div>
</section>`
}

export function coverGateEc(theme, d) {
  return `<section class="cover cEC" style="${themeVars(theme)}">
  <div class="ec-side">
    <div class="ec-logo">${logo}</div>
    <div class="ec-mid">${d.num ? `<div class="ec-num"><span>CH</span><b>${d.num}</b></div>` : ''}<div class="ec-div"></div><div class="ec-tag">${d.exam}</div><div class="ec-sub">${d.paper}</div></div>
    <div class="ec-foot">Ed ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</div>
  </div>
  <div class="ec-body">
    <div class="eyebrow">${d.exam} · ${d.subject}</div>
    <h1 class="${titleSize(d.title)}">${d.title}</h1>
    <div class="sub">${kindLabel(d)}</div>
    <div class="ec-rule"></div>
    <p class="lede">${d.lede}</p>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'revision sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real GATE EC past-paper questions on Prep Vault. Written for complete last-minute revision.</div>
  </div>
</section>`
}

export function coverGateEe(theme, d) {
  return `<section class="cover cEE" style="${themeVars(theme)}">
  <div class="ee-bar"></div>
  <div class="ee-top">${logo}<span class="ed">${d.exam} · ${d.paper} · Edition ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
  <div class="ee-body">
    <div class="ee-hero">
      <div class="ee-copy">
        <div class="eyebrow">${d.exam} · ${d.subject}</div>
        <h1 class="${titleSize(d.title)}">${d.title}</h1>
        <div class="sub">${kindLabel(d)}</div>
      </div>
      ${d.num ? `<div class="ee-badge"><span>UNIT</span><b>${d.num}</b></div>` : ''}
    </div>
    <p class="lede">${d.lede}</p>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'revision sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real GATE EE past-paper questions on Prep Vault. Written for complete last-minute revision.</div>
  </div>
</section>`
}

export function coverGateMe(theme, d) {
  return `<section class="cover cME" style="${themeVars(theme)}">
  <div class="me-frame">
    <div class="me-top">${logo}<span class="ed">${d.exam} · ${d.paper} · Edition ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
    <div class="me-body">
      <div class="me-head">
        ${d.num ? `<div class="me-num"><b>${d.num}</b><span>SHEET</span></div>` : ''}
        <div>
          <div class="eyebrow">${d.exam} · ${d.subject}</div>
          <h1 class="${titleSize(d.title)}">${d.title}</h1>
          <div class="sub">${kindLabel(d)}</div>
        </div>
      </div>
      <div class="me-line"></div>
      <p class="lede">${d.lede}</p>
      <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'revision sheet'}</div>
      ${rows(d)}
      ${refs(d)}
      ${how(d)}
      ${legend}
      <div class="fine">Practise this ${d.kind === 'subject' ? 'subject' : 'chapter'} with real GATE ME past-paper questions on Prep Vault. Written for complete last-minute revision.</div>
    </div>
  </div>
</section>`
}

export function coverSsc(cls, theme, d, footNote) {
  return `<section class="cover ${cls}" style="${themeVars(theme)}">
  <div class="ssc-head">
    <div class="ssc-top">${logo}<span class="ed">${d.exam} · ${d.paper} · Ed ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
    <div class="ssc-hero">
      ${d.num ? `<div class="ssc-badge"><span>CH</span><b>${d.num}</b></div>` : ''}
      <div>
        <div class="eyebrow">${d.exam} · ${d.subject}</div>
        <h1 class="${titleSize(d.title)}">${d.title}</h1>
        <div class="sub">${kindLabel(d)}</div>
      </div>
    </div>
  </div>
  <div class="ssc-body">
    <p class="lede">${d.lede}</p>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'revision sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">${footNote}</div>
  </div>
</section>`
}
export const coverSscCgl  = (t, d) => coverSsc('cSCGL',  t, d, 'Practise this chapter with real SSC CGL past-paper questions on Prep Vault.')
export const coverSscChsl = (t, d) => coverSsc('cSCHSL', t, d, 'Practise this chapter with real SSC CHSL past-paper questions on Prep Vault.')
export const coverSscCpo  = (t, d) => coverSsc('cSCPO',  t, d, 'Practise this chapter with real SSC CPO past-paper questions on Prep Vault.')
export const coverSscGd   = (t, d) => coverSsc('cSGD',   t, d, 'Practise this chapter with real SSC GD past-paper questions on Prep Vault.')
export const coverSscJe   = (t, d) => coverSsc('cSJE',   t, d, 'Practise this chapter with real SSC JE past-paper questions on Prep Vault.')
export const coverSscMts  = (t, d) => coverSsc('cSMTS',  t, d, 'Practise this chapter with real SSC MTS past-paper questions on Prep Vault.')

export function coverNeetUg(theme, d) {
  return `<section class="cover cNEET" style="${themeVars(theme)}">
  <div class="neet-head">
    <div class="neet-top">${logo}<span class="ed">${d.exam} · ${d.paper} · Ed ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</span></div>
    <div class="neet-hero">
      ${d.num ? `<div class="neet-pill"><span>CH</span><b>${d.num}</b></div>` : ''}
      <div>
        <div class="eyebrow">${d.exam} · ${d.subject}</div>
        <h1 class="${titleSize(d.title)}">${d.title}</h1>
        <div class="sub">${kindLabel(d)}</div>
      </div>
    </div>
  </div>
  <div class="neet-body">
    <p class="lede">${d.lede}</p>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'revision sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this chapter with real NEET UG past-paper questions on Prep Vault. Aligned strictly with NCERT.</div>
  </div>
</section>`
}

export function coverJam(cls, theme, d) {
  return `<section class="cover ${cls}" style="${themeVars(theme)}">
  <div class="jam-side">
    <div class="jam-logo">${logo}</div>
    <div class="jam-mid">${d.num ? `<div class="jam-num"><span>UNIT</span><b>${d.num}</b></div>` : ''}<div class="jam-bar"></div><div class="jam-ex">${d.exam}</div><div class="jam-pp">${d.paper}</div></div>
    <div class="jam-ft">Ed ${d.edition ?? 1}${d.updated ? ` · ${d.updated}` : ''}</div>
  </div>
  <div class="jam-body">
    <div class="eyebrow">${d.exam} · ${d.subject}</div>
    <h1 class="${titleSize(d.title)}">${d.title}</h1>
    <div class="sub">${kindLabel(d)}</div>
    <div class="jam-rule"></div>
    <p class="lede">${d.lede}</p>
    <div class="lh">Inside this ${d.kind === 'subject' ? 'book' : 'revision sheet'}</div>
    ${rows(d)}
    ${refs(d)}
    ${how(d)}
    ${legend}
    <div class="fine">Practise this chapter with real ${d.exam} past-paper questions on Prep Vault. Written for deep conceptual revision.</div>
  </div>
</section>`
}

export const EXAM_COVERS = {
  jee_main: coverB,
  csir_net: coverCsirNet,
  gate_ph: coverGatePh,
  gate_xl: coverGateXl,
  gate_cs: coverGateCs,
  gate_ec: coverGateEc,
  gate_ee: coverGateEe,
  gate_me: coverGateMe,
  ssc_cgl: coverSscCgl,
  ssc_chsl: coverSscChsl,
  ssc_cpo: coverSscCpo,
  ssc_gd: coverSscGd,
  ssc_je: coverSscJe,
  ssc_mts: coverSscMts,
  neet_ug: coverNeetUg,
  jam_bt: (t, d) => coverJam('cJAM cJBT', t, d),
  jam_cy: (t, d) => coverJam('cJAM cJCY', t, d),
  jam_en: (t, d) => coverJam('cJAM cJEN', t, d),
  jam_gg: (t, d) => coverJam('cJAM cJGG', t, d),
  jam_ma: (t, d) => coverJam('cJAM cJMA', t, d),
  jam_ms: (t, d) => coverJam('cJAM cJMS', t, d),
  jam_ph: (t, d) => coverJam('cJAM cJPH', t, d),
  jest: coverJest,
  tifr_ph: coverTifrPh,
}
export const renderCover = (examId, theme, d) => (EXAM_COVERS[examId] ?? coverB)(theme, d)

export const COVER_CSS = `
.cover{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always}
.cover .logo{width:9.5mm;height:9.5mm;background:transparent;color:inherit;display:grid;place-items:center}
.cover .logo svg{width:100%;height:100%;display:block}
.cover .brand{font-weight:700;font-size:11.5pt;letter-spacing:.02em}
.cover .top{display:flex;align-items:center;justify-content:space-between}.cover .lg{display:flex;align-items:center;gap:3mm}
.cover .eyebrow{font-size:10pt;letter-spacing:.15em;text-transform:uppercase;font-weight:700}
.cover h1{font-family:var(--serif);font-weight:700;line-height:1;margin:0}
.cover .lede{line-height:1.55}
.stats{display:flex;gap:9mm}.stats b{display:block;font-size:17pt;line-height:1.1}.stats span{font-size:8pt;text-transform:uppercase;letter-spacing:.09em}
.lh{font-size:8.4pt;letter-spacing:.14em;text-transform:uppercase;font-weight:800}
.inside{list-style:none;margin:2.4mm 0 0;padding:0}.inside.c2{columns:2;column-gap:7mm}
.inside li{display:flex;align-items:baseline;gap:2.6mm;padding:1.5mm 0;break-inside:avoid;border-bottom:.25mm solid var(--rule,rgba(0,0,0,.14));font-size:9.6pt}
.inside .n{font-weight:800;width:6mm;flex:none}.inside .t{flex:1}.inside .p{font-size:8.4pt;opacity:.7}
.legend{display:flex;flex-wrap:wrap;gap:2mm 6mm;font-size:8.4pt}.legend span{display:flex;align-items:center;gap:1.8mm}.legend b{margin-right:.4mm}
.sw{width:4.2mm;height:4.2mm;border-radius:1mm;display:inline-block}
.refs{display:flex;flex-wrap:wrap;gap:1.6mm 2mm;margin:4mm 0;align-items:center;font-size:8.4pt}.refs .rl{font-weight:800;letter-spacing:.12em;text-transform:uppercase;font-size:7.6pt;margin-right:1mm}
.refs span:not(.rl){background:var(--acc-soft);color:var(--acc-2);border-radius:10mm;padding:.8mm 2.6mm}
.fine{font-size:7.8pt;opacity:.7}

/* A: poster */
.cA{background:var(--acc-2);color:#fff;padding:18mm;--rule:rgba(255,255,255,.2)}
.cA .band{position:absolute;right:0;top:0;bottom:0;width:42mm;background:var(--acc)}
.cA .band:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.07) 0 2px,transparent 2px 14px)}
.cA .ghost{position:absolute;right:50mm;top:24mm;font:800 150pt/1 var(--serif);color:transparent;-webkit-text-stroke:.5mm rgba(255,255,255,.22)}
.cA .mid{position:absolute;left:18mm;right:62mm;top:74mm}
.cA .eyebrow{opacity:.8}.cA h1{font-size:66pt;margin:6mm 0 3mm}
.cA .sub{display:inline-block;font-size:15pt;font-weight:300;border-top:1.2mm solid var(--tint);padding-top:3mm}
.cA .lede{font-size:11pt;opacity:.88;margin:7mm 0 8mm;max-width:118mm}.cA .stats span{opacity:.72}
.cA .lower{position:absolute;left:18mm;right:62mm;bottom:50mm}.cA .lh{opacity:.75}
.cA .foot{position:absolute;left:18mm;right:62mm;bottom:14mm;display:grid;gap:4mm}.cA .legend{color:#fff}

/* B: index */
.cB{background:var(--paper);color:var(--ink);display:flex}
.cB .spine{width:17mm;background:var(--acc);position:relative;flex:none}
.cB .spine span{position:absolute;left:50%;bottom:14mm;writing-mode:vertical-rl;transform:translateX(-50%) rotate(180deg);white-space:nowrap;color:#fff;font-weight:700;letter-spacing:.2em;font-size:9pt;text-transform:uppercase}
.cB .spine:after{content:"";position:absolute;left:0;right:0;top:0;height:60mm;background:var(--acc-2)}
.cB .body{flex:1;padding:15mm 16mm 14mm 15mm;display:flex;flex-direction:column}
.cB .top{justify-content:space-between;color:var(--ink)}.cB .ed{font-size:8.4pt;color:var(--muted)}
.cB .head{display:flex;align-items:flex-end;gap:7mm;margin:30mm 0 7mm}
.cB .bignum{font:800 110pt/.8 var(--serif);color:var(--acc-soft);-webkit-text-stroke:.6mm var(--acc);flex:none}
.cB .rule{border-top:.5mm solid var(--acc);margin:0 0 6mm}
.cB h1.long{font-size:36pt;line-height:1.05}.cB h1.xl{font-size:28pt;line-height:1.08}
.cB .eyebrow{color:var(--acc)}.cB h1{font-size:50pt;color:var(--acc-2);margin:3mm 0 2mm}.cB .sub{font-size:12pt;color:var(--muted)}
.cB .lede{font-size:11.4pt;color:var(--ink);margin:5mm 0 8mm;max-width:135mm}
.cB .stats{padding:5mm 0;border-top:.5mm solid var(--acc);border-bottom:.25mm solid var(--line);margin-bottom:6mm}.cB .stats b{color:var(--acc-2)}.cB .stats span{color:var(--muted)}
.cB .lh{color:var(--acc)}.cB .legend{color:var(--ink);margin-top:auto;padding-top:4mm;border-top:.25mm solid var(--line)}.cB .fine{margin-top:4mm;color:var(--muted)}
.cB .how{margin:3mm 0 0}.cB .how .lh{margin-bottom:3mm}
.cB .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;counter-reset:s}
.cB .how li{counter-increment:s;font-size:8.8pt;line-height:1.4;color:var(--muted)}
.cB .how li:before{content:counter(s);display:grid;place-items:center;width:6mm;height:6mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:8.6pt;margin-bottom:1.8mm}
.cB .how b{display:block;color:var(--ink);font-size:9.6pt;margin-bottom:.6mm}
.cB .inside li{--rule:var(--line);padding:2.1mm 0;font-size:10.4pt}.cB .inside.c2 li{font-size:9.3pt;padding:1.9mm 0}.cB .inside .n{color:var(--acc)}

/* C: card */
.cC{background:var(--paper)}
.cC .field{height:150mm;background:var(--acc);color:#fff;position:relative;padding:15mm 16mm;overflow:hidden;
  background-image:linear-gradient(rgba(255,255,255,.09) .25mm,transparent .25mm),linear-gradient(90deg,rgba(255,255,255,.09) .25mm,transparent .25mm);background-size:8mm 8mm}
.cC .rings{position:absolute;right:-60mm;bottom:-70mm;width:190mm;opacity:.5}.cC .rings circle{fill:none;stroke:var(--tint);stroke-width:1}
.cC .field .eyebrow{margin-top:34mm;opacity:.85}.cC .field .sub{font:300 28pt/1.1 var(--serif);margin-top:2mm}
.cC .badge{position:absolute;right:16mm;top:15mm;width:30mm;height:30mm;border-radius:50%;background:#fff;color:var(--acc-2);display:grid;place-items:center;font:800 24pt/1 var(--serif);box-shadow:0 0 0 2.4mm rgba(255,255,255,.3)}
.cC .card{position:absolute;left:14mm;right:14mm;top:112mm;bottom:14mm;background:#fff;border-radius:3mm;padding:10mm 11mm;box-shadow:0 1mm 6mm rgba(0,0,0,.18);display:flex;flex-direction:column;gap:3.2mm;color:var(--ink)}
.cC h1{font-size:40pt;color:var(--acc-2)}.cC .ksub{font-size:10.6pt;color:var(--muted);margin-top:-1mm}
.cC .lede{font-size:10.6pt;margin:0}.cC .stats{padding:3mm 0;border-top:.25mm solid var(--line);border-bottom:.25mm solid var(--line)}.cC .stats b{color:var(--acc-2)}.cC .stats span{color:var(--muted)}
.cC .lh{color:var(--acc)}.cC .inside{margin-top:0}.cC .inside li{--rule:var(--line);font-size:10pt;padding:2.2mm 0}.cC .inside .n{color:var(--acc)}.cC .legend{margin-top:auto;font-size:7.8pt}.cC .refs{margin:1mm 0}

/* CSIR NET PS: Monograph Header (.cN) */
.cN{background:var(--paper);color:var(--ink);display:flex;flex-direction:column}
.cN .n-band{background:var(--acc-2);color:#fff;padding:13mm 16mm 11mm;border-bottom:2.4mm solid var(--acc);position:relative;overflow:hidden}
.cN .n-band:after{content:"";position:absolute;left:0;right:0;bottom:0;height:.8mm;background:var(--tint)}
.cN .ed{font-size:8.4pt;opacity:.8}.cN .n-head{display:flex;align-items:flex-end;justify-content:space-between;gap:8mm;margin-top:16mm}
.cN .n-title{flex:1;min-width:0}.cN .eyebrow{color:var(--tint);font-size:9pt;margin-bottom:2.5mm}
.cN h1{font-size:40pt;color:#fff;line-height:1.04}.cN h1.long{font-size:32pt}.cN h1.xl{font-size:26pt}
.cN .sub{font-size:11pt;opacity:.85;margin-top:2.5mm}
.cN .n-num{font:800 84pt/.82 var(--serif);color:transparent;-webkit-text-stroke:.65mm var(--tint);opacity:.88;flex:none}
.cN .n-body{flex:1;padding:9mm 16mm 12mm;display:flex;flex-direction:column}
.cN .n-lede{font-size:10.6pt;margin:0 0 6mm;padding-left:4mm;border-left:1.2mm solid var(--acc);color:var(--ink)}
.cN .lh{color:var(--acc)}.cN .inside{margin-bottom:2mm}
.cN .inside li{--rule:var(--line);padding:1.6mm 0;font-size:9.6pt}.cN .inside.c2 li{font-size:8.8pt;padding:1.4mm 0}.cN .inside .n{color:var(--acc)}
.cN .how{margin:2mm 0 0}.cN .how .lh{margin-bottom:2.5mm}.cN .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3.5mm;counter-reset:s}
.cN .how li{counter-increment:s;font-size:8.4pt;line-height:1.35;color:var(--muted)}
.cN .how li:before{content:counter(s);display:grid;place-items:center;width:5.5mm;height:5.5mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:8.2pt;margin-bottom:1.4mm}
.cN .how b{display:block;color:var(--ink);font-size:9.2pt;margin-bottom:.4mm}
.cN .legend{color:var(--ink);margin-top:auto;padding-top:3.5mm;border-top:.25mm solid var(--line)}.cN .fine{margin-top:3mm;color:var(--muted)}

/* GATE PH: Technical Blueprint (.cG) */
.cG{background:var(--paper);color:var(--ink);display:flex;flex-direction:column;padding-left:4mm}
.cG .g-rail{position:absolute;left:0;top:0;bottom:0;width:4mm;background:linear-gradient(to bottom,var(--acc-2) 0 78mm,var(--acc) 78mm 100%)}
.cG .g-top{padding:13mm 16mm 10mm 14mm;background-color:var(--acc-soft);border-bottom:.5mm solid var(--acc);
  background-image:linear-gradient(rgba(20,102,75,.08) .25mm,transparent .25mm),linear-gradient(90deg,rgba(20,102,75,.08) .25mm,transparent .25mm);background-size:7mm 7mm}
.cG .ed{font-size:8.4pt;color:var(--muted)}
.cG .g-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8mm;margin-top:15mm}
.cG .eyebrow{color:var(--acc);font-size:9pt}.cG h1{font-size:40pt;color:var(--acc-2);margin:2.5mm 0 2mm;line-height:1.04}
.cG h1.long{font-size:32pt}.cG h1.xl{font-size:26pt}.cG .sub{font-size:11pt;color:var(--muted)}
.cG .g-badge{flex:none;width:24mm;height:24mm;border:.6mm solid var(--acc);border-radius:2.4mm;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--acc-2)}
.cG .g-badge span{font-size:7.6pt;font-weight:800;letter-spacing:.14em;color:var(--acc)}.cG .g-badge b{font:800 26pt/1 var(--serif)}
.cG .g-body{flex:1;padding:8mm 16mm 12mm 14mm;display:flex;flex-direction:column}
.cG .g-spec{background:#fff;border:.3mm solid var(--line);border-left:1.3mm solid var(--acc);border-radius:1.6mm;padding:3mm 4mm;margin-bottom:5.5mm}
.cG .g-tag{display:inline-block;font-size:7.2pt;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--acc);margin-bottom:1mm}
.cG .g-spec .lede{font-size:10pt;margin:0;color:var(--ink)}
.cG .lh{color:var(--acc)}.cG .inside{margin-bottom:2mm}
.cG .inside li{--rule:var(--line);padding:1.6mm 0;font-size:9.5pt}.cG .inside.c2 li{font-size:8.7pt;padding:1.35mm 0}.cG .inside .n{color:var(--acc)}
.cG .how{margin:2mm 0 0}.cG .how .lh{margin-bottom:2.5mm}.cG .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3.5mm;counter-reset:s}
.cG .how li{counter-increment:s;font-size:8.4pt;line-height:1.35;color:var(--muted)}
.cG .how li:before{content:counter(s);display:grid;place-items:center;width:5.5mm;height:5.5mm;border-radius:1.4mm;background:var(--acc);color:#fff;font-weight:700;font-size:8.2pt;margin-bottom:1.4mm}
.cG .how b{display:block;color:var(--ink);font-size:9.2pt;margin-bottom:.4mm}
.cG .legend{color:var(--ink);margin-top:auto;padding-top:3.5mm;border-top:.25mm solid var(--line)}.cG .fine{margin-top:3mm;color:var(--muted)}

/* JEST: Folio Split Rail (.cJ) */
.cJ{background:var(--paper);color:var(--ink);display:flex}
.cJ .j-rail{width:54mm;background:var(--acc-2);color:#fff;padding:14mm 7mm 12mm;display:flex;flex-direction:column;border-right:2.6mm solid var(--tint);flex:none}
.cJ .j-mid{margin:auto 0}
.cJ .j-num{font:800 72pt/.88 var(--serif);color:var(--tint);margin-bottom:5mm}
.cJ .j-rule{width:14mm;height:.8mm;background:var(--tint);margin-bottom:5mm}
.cJ .j-rail .eyebrow{font-size:10.5pt;color:#fff;letter-spacing:.14em}.cJ .j-paper{font-size:9pt;opacity:.78;margin-top:1mm}
.cJ .j-subj{font-size:10.5pt;font-weight:600;color:var(--tint);margin-top:5mm;line-height:1.35}
.cJ .j-foot{font-size:7.8pt;opacity:.72}
.cJ .j-body{flex:1;min-width:0;padding:15mm 15mm 12mm 13mm;display:flex;flex-direction:column}
.cJ .j-kicker{font-size:8.5pt;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);margin-top:4mm}
.cJ h1{font-size:36pt;color:var(--acc-2);margin:2.5mm 0 3mm;line-height:1.05}.cJ h1.long{font-size:29pt}.cJ h1.xl{font-size:24pt}
.cJ .j-bar{width:28mm;height:1.1mm;background:var(--acc);margin-bottom:4.5mm}
.cJ .lede{font-size:10.2pt;margin:0 0 6mm;color:var(--ink)}
.cJ .lh{color:var(--acc)}.cJ .inside{margin-bottom:2mm}
.cJ .inside.c2{column-gap:5mm}.cJ .inside li{--rule:var(--line);padding:1.5mm 0;font-size:9pt}.cJ .inside.c2 li{font-size:8.2pt;padding:1.25mm 0}.cJ .inside .n{color:var(--acc);width:5mm}
.cJ .how{margin:2mm 0 0}.cJ .how .lh{margin-bottom:2mm}.cJ .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:2.8mm 4mm;counter-reset:s}
.cJ .how li{counter-increment:s;font-size:8.2pt;line-height:1.32;color:var(--muted);padding-left:6.5mm;position:relative}
.cJ .how li:before{content:counter(s);position:absolute;left:0;top:.2mm;display:grid;place-items:center;width:4.8mm;height:4.8mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:7.6pt}
.cJ .how b{display:inline;color:var(--ink);font-size:8.6pt;margin-right:1.2mm}
.cJ .legend{color:var(--ink);margin-top:auto;padding-top:3.5mm;border-top:.25mm solid var(--line);font-size:8pt}.cJ .fine{margin-top:2.8mm;color:var(--muted)}

/* TIFR PH: Framed Academic Dossier (.cT) */
.cT{background:var(--paper);color:var(--ink);padding:8mm;display:flex}
.cT .t-frame{flex:1;border:.55mm solid var(--acc);outline:.2mm solid var(--tint);outline-offset:-2.2mm;display:flex;flex-direction:column;background:var(--paper)}
.cT .t-ribbon{background:var(--acc-2);color:#fff;padding:4mm 10mm;display:flex;align-items:center;justify-content:space-between}
.cT .t-ribbon .ed{font-size:8.2pt;opacity:.88;letter-spacing:.04em}
.cT .t-body{flex:1;padding:10mm 12mm 10mm;display:flex;flex-direction:column}
.cT .t-head{display:flex;align-items:center;gap:6mm;margin-top:5mm}
.cT .t-seal{flex:none;width:22mm;height:22mm;border-radius:50%;background:var(--acc);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 1.4mm var(--acc-soft)}
.cT .t-seal span{font-size:6.8pt;font-weight:800;letter-spacing:.14em;opacity:.85}.cT .t-seal b{font:800 22pt/1 var(--serif)}
.cT .eyebrow{color:var(--acc);font-size:9pt}.cT h1{font-size:38pt;color:var(--acc-2);margin:2mm 0 1.5mm;line-height:1.04}
.cT h1.long{font-size:30pt}.cT h1.xl{font-size:25pt}.cT .sub{font-size:10.8pt;color:var(--muted)}
.cT .t-div{height:.6mm;background:linear-gradient(to right,var(--acc) 0 42mm,var(--line) 42mm 100%);margin:6mm 0 5mm}
.cT .lede{font-size:10.3pt;margin:0 0 6mm;color:var(--ink)}
.cT .lh{color:var(--acc)}.cT .inside{margin-bottom:2mm}
.cT .inside li{--rule:var(--line);padding:1.6mm 0;font-size:9.5pt}.cT .inside.c2 li{font-size:8.7pt;padding:1.35mm 0}.cT .inside .n{color:var(--acc)}
.cT .how{margin:2mm 0 0}.cT .how .lh{margin-bottom:2.5mm}.cT .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3.5mm;counter-reset:s}
.cT .how li{counter-increment:s;font-size:8.3pt;line-height:1.35;color:var(--muted)}
.cT .how li:before{content:counter(s);display:grid;place-items:center;width:5.5mm;height:5.5mm;border-radius:50%;background:var(--acc-2);color:#fff;font-weight:700;font-size:8pt;margin-bottom:1.4mm}
.cT .how b{display:block;color:var(--ink);font-size:9pt;margin-bottom:.4mm}
.cT .legend{color:var(--ink);margin-top:auto;padding-top:3.5mm;border-top:.25mm solid var(--line)}.cT .fine{margin-top:3mm;color:var(--muted)}

/* GATE XL: Laboratory Dossier (.cXL) */
.cXL{background:var(--paper);color:var(--ink);display:flex;flex-direction:column;border-top:2.2mm solid var(--acc)}
.cXL .xl-top{background:var(--acc-soft);color:var(--ink);padding:5.5mm 14mm;display:flex;align-items:center;justify-content:space-between;border-bottom:.35mm solid var(--tint)}
.cXL .xl-top .ed{font-size:8.4pt;color:var(--acc-2);font-weight:600;letter-spacing:.03em}
.cXL .xl-body{flex:1;padding:10mm 14mm 11mm;display:flex;flex-direction:column}
.cXL .xl-hero{display:flex;align-items:center;gap:6mm;padding-left:4.5mm;border-left:1.6mm solid var(--acc);margin-bottom:5.5mm}
.cXL .xl-num{flex:none;width:19mm;height:21mm;border-radius:2.8mm;background:var(--acc);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center}
.cXL .xl-num span{font-size:6.8pt;font-weight:800;letter-spacing:.14em;opacity:.85}.cXL .xl-num b{font:800 22pt/1 var(--serif);margin-top:.6mm}
.cXL .eyebrow{color:var(--acc);font-size:8.8pt}.cXL h1{font-size:36pt;color:var(--acc-2);margin:1.5mm 0 1mm;line-height:1.04}
.cXL h1.long{font-size:28pt}.cXL h1.xl{font-size:23pt}.cXL .sub{font-size:10.4pt;color:var(--muted)}
.cXL .lede{font-size:10pt;margin:0 0 5.5mm;color:var(--ink);line-height:1.45}
.cXL .lh{color:var(--acc)}.cXL .inside{margin-bottom:2mm}
.cXL .inside li{--rule:var(--line);padding:1.45mm 0;font-size:9.2pt}.cXL .inside.c2 li{font-size:8.4pt;padding:1.2mm 0}.cXL .inside .n{color:var(--acc)}
.cXL .how{margin:2mm 0 0}.cXL .how .lh{margin-bottom:2.2mm}.cXL .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3.2mm;counter-reset:s}
.cXL .how li{counter-increment:s;font-size:8.1pt;line-height:1.34;color:var(--muted)}
.cXL .how li:before{content:counter(s);display:grid;place-items:center;width:5.2mm;height:5.2mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:7.8pt;margin-bottom:1.3mm}
.cXL .how b{display:block;color:var(--ink);font-size:8.8pt;margin-bottom:.35mm}
.cXL .legend{color:var(--ink);margin-top:auto;padding-top:3.2mm;border-top:.25mm solid var(--line)}.cXL .fine{margin-top:2.8mm;color:var(--muted)}

/* GATE CS: Blueprint Header (.cCS) */
.cCS{background:var(--paper);color:var(--ink);display:flex;flex-direction:column}
.cCS .cs-head{background:var(--acc-2);color:#fff;padding:7mm 14mm 9mm;border-bottom:2.2mm solid var(--tint);background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);background-size:7mm 7mm}
.cCS .cs-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:7mm}
.cCS .cs-top .ed{font-size:8.2pt;opacity:.88;letter-spacing:.05em}
.cCS .cs-hero{display:flex;align-items:center;gap:5.5mm}
.cCS .cs-tag{flex:none;width:19mm;height:20mm;border:.5mm solid var(--tint);border-radius:2.2mm;background:rgba(255,255,255,.08);display:flex;flex-direction:column;align-items:center;justify-content:center}
.cCS .cs-tag span{font-size:6.5pt;letter-spacing:.14em;color:var(--tint);font-weight:800}.cCS .cs-tag b{font:800 21pt/1 var(--serif);color:#fff;margin-top:.5mm}
.cCS .eyebrow{color:var(--tint);font-size:8.8pt}.cCS h1{font-size:35pt;color:#fff;margin:1.5mm 0 1mm;line-height:1.05}
.cCS h1.long{font-size:27pt}.cCS h1.xl{font-size:22pt}.cCS .sub{font-size:10pt;color:rgba(255,255,255,.82)}
.cCS .cs-body{flex:1;padding:9mm 14mm 10mm;display:flex;flex-direction:column}
.cCS .lede{font-size:9.9pt;margin:0 0 5mm;color:var(--ink);line-height:1.45}
.cCS .lh{color:var(--acc)}.cCS .inside{margin-bottom:2mm}
.cCS .inside li{--rule:var(--line);padding:1.4mm 0;font-size:9.1pt}.cCS .inside.c2 li{font-size:8.3pt;padding:1.15mm 0}.cCS .inside .n{color:var(--acc)}
.cCS .how{margin:2mm 0 0}.cCS .how .lh{margin-bottom:2.2mm}.cCS .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3.2mm;counter-reset:s}
.cCS .how li{counter-increment:s;font-size:8pt;line-height:1.33;color:var(--muted)}
.cCS .how li:before{content:counter(s);display:grid;place-items:center;width:5mm;height:5mm;border-radius:1.2mm;background:var(--acc);color:#fff;font-weight:700;font-size:7.6pt;margin-bottom:1.2mm}
.cCS .how b{display:block;color:var(--ink);font-size:8.6pt;margin-bottom:.3mm}
.cCS .legend{color:var(--ink);margin-top:auto;padding-top:3mm;border-top:.25mm solid var(--line)}.cCS .fine{margin-top:2.6mm;color:var(--muted)}

/* GATE EC: Signal Rail (.cEC) */
.cEC{background:var(--paper);color:var(--ink);display:flex}
.cEC .ec-side{width:46mm;flex:none;background:var(--acc-2);color:#fff;padding:10mm 6mm 10mm;display:flex;flex-direction:column;justify-content:space-between;border-right:2mm solid var(--tint)}
.cEC .ec-mid{margin:auto 0}.cEC .ec-num span{display:block;font-size:7.5pt;letter-spacing:.16em;color:var(--tint);font-weight:800}.cEC .ec-num b{font:800 54pt/.9 var(--serif);color:#fff}
.cEC .ec-div{width:14mm;height:.8mm;background:var(--tint);margin:4.5mm 0}.cEC .ec-tag{font-size:10.5pt;font-weight:800;letter-spacing:.08em}.cEC .ec-sub{font-size:8.6pt;opacity:.8;margin-top:1mm}
.cEC .ec-foot{font-size:7.4pt;opacity:.72}
.cEC .ec-body{flex:1;min-width:0;padding:13mm 14mm 11mm 12mm;display:flex;flex-direction:column}
.cEC .eyebrow{color:var(--acc);font-size:8.8pt}.cEC h1{font-size:35pt;color:var(--acc-2);margin:2mm 0 1.2mm;line-height:1.05}
.cEC h1.long{font-size:27pt}.cEC h1.xl{font-size:22pt}.cEC .sub{font-size:10.2pt;color:var(--muted)}
.cEC .ec-rule{width:28mm;height:1.1mm;background:var(--acc);margin:4.5mm 0}
.cEC .lede{font-size:9.9pt;margin:0 0 5mm;color:var(--ink);line-height:1.45}
.cEC .lh{color:var(--acc)}.cEC .inside li{--rule:var(--line);padding:1.4mm 0;font-size:9pt}.cEC .inside.c2 li{font-size:8.2pt;padding:1.15mm 0}.cEC .inside .n{color:var(--acc)}
.cEC .how{margin:2mm 0 0}.cEC .how .lh{margin-bottom:2mm}.cEC .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:2.5mm 4mm;counter-reset:s}
.cEC .how li{counter-increment:s;font-size:8pt;line-height:1.32;color:var(--muted);padding-left:6.2mm;position:relative}
.cEC .how li:before{content:counter(s);position:absolute;left:0;top:.2mm;display:grid;place-items:center;width:4.6mm;height:4.6mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:7.4pt}
.cEC .how b{display:inline;color:var(--ink);font-size:8.5pt;margin-right:1mm}
.cEC .legend{color:var(--ink);margin-top:auto;padding-top:3mm;border-top:.25mm solid var(--line)}.cEC .fine{margin-top:2.6mm;color:var(--muted)}

/* GATE EE: Power Grid (.cEE) */
.cEE{background:var(--paper);color:var(--ink);display:flex;flex-direction:column}
.cEE .ee-bar{height:4mm;background:linear-gradient(90deg,var(--acc-2) 0 40%,var(--acc) 40% 78%,var(--tint) 78% 100%)}
.cEE .ee-top{padding:5.5mm 14mm;display:flex;align-items:center;justify-content:space-between;border-bottom:.35mm solid var(--line)}
.cEE .ee-top .ed{font-size:8.2pt;color:var(--muted);font-weight:600}
.cEE .ee-body{flex:1;padding:9mm 14mm 10mm;display:flex;flex-direction:column}
.cEE .ee-hero{display:flex;align-items:flex-start;justify-content:space-between;gap:6mm;margin-bottom:5.5mm;padding-bottom:5mm;border-bottom:.5mm solid var(--tint)}
.cEE .ee-copy{flex:1;min-width:0}
.cEE .ee-badge{flex:none;width:21mm;height:21mm;border-radius:3mm;background:var(--acc-soft);border:.6mm solid var(--acc);color:var(--acc-2);display:flex;flex-direction:column;align-items:center;justify-content:center}
.cEE .ee-badge span{font-size:6.5pt;letter-spacing:.14em;font-weight:800}.cEE .ee-badge b{font:800 23pt/1 var(--serif)}
.cEE .eyebrow{color:var(--acc);font-size:8.8pt}.cEE h1{font-size:35pt;color:var(--acc-2);margin:1.5mm 0 1mm;line-height:1.05}
.cEE h1.long{font-size:27pt}.cEE h1.xl{font-size:22pt}.cEE .sub{font-size:10.2pt;color:var(--muted)}
.cEE .lede{font-size:9.9pt;margin:0 0 5mm;color:var(--ink);line-height:1.45}
.cEE .lh{color:var(--acc)}.cEE .inside li{--rule:var(--line);padding:1.4mm 0;font-size:9.1pt}.cEE .inside.c2 li{font-size:8.3pt;padding:1.15mm 0}.cEE .inside .n{color:var(--acc)}
.cEE .how{margin:2mm 0 0}.cEE .how .lh{margin-bottom:2.2mm}.cEE .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3.2mm;counter-reset:s}
.cEE .how li{counter-increment:s;font-size:8pt;line-height:1.33;color:var(--muted)}
.cEE .how li:before{content:counter(s);display:grid;place-items:center;width:5mm;height:5mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:7.6pt;margin-bottom:1.2mm}
.cEE .how b{display:block;color:var(--ink);font-size:8.6pt;margin-bottom:.3mm}
.cEE .legend{color:var(--ink);margin-top:auto;padding-top:3mm;border-top:.25mm solid var(--line)}.cEE .fine{margin-top:2.6mm;color:var(--muted)}

/* GATE ME: CAD Drafting Sheet (.cME) */
.cME{background:var(--paper);color:var(--ink);padding:7mm;display:flex}
.cME .me-frame{flex:1;border:.6mm solid var(--acc-2);display:flex;flex-direction:column}
.cME .me-top{background:var(--acc-soft);padding:4.5mm 10mm;display:flex;align-items:center;justify-content:space-between;border-bottom:.5mm solid var(--acc-2)}
.cME .me-top .ed{font-size:8pt;color:var(--acc-2);font-weight:700;letter-spacing:.04em}
.cME .me-body{flex:1;padding:9mm 11mm 9mm;display:flex;flex-direction:column}
.cME .me-head{display:flex;align-items:center;gap:5.5mm;margin-top:2mm}
.cME .me-num{flex:none;width:19mm;height:21mm;border:.6mm solid var(--acc);background:#fff;color:var(--acc-2);display:flex;flex-direction:column;align-items:center;justify-content:center}
.cME .me-num b{font:800 22pt/1 var(--serif)}.cME .me-num span{font-size:6.3pt;font-weight:800;letter-spacing:.14em;color:var(--acc);margin-top:.6mm}
.cME .eyebrow{color:var(--acc);font-size:8.8pt}.cME h1{font-size:35pt;color:var(--acc-2);margin:1.5mm 0 1mm;line-height:1.05}
.cME h1.long{font-size:27pt}.cME h1.xl{font-size:22pt}.cME .sub{font-size:10.2pt;color:var(--muted)}
.cME .me-line{height:.6mm;background:linear-gradient(90deg,var(--acc) 0 40mm,var(--line) 40mm 100%);margin:5mm 0}
.cME .lede{font-size:9.9pt;margin:0 0 5mm;color:var(--ink);line-height:1.45}
.cME .lh{color:var(--acc)}.cME .inside li{--rule:var(--line);padding:1.4mm 0;font-size:9.1pt}.cME .inside.c2 li{font-size:8.3pt;padding:1.15mm 0}.cME .inside .n{color:var(--acc)}
.cME .how{margin:2mm 0 0}.cME .how .lh{margin-bottom:2.2mm}.cME .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3.2mm;counter-reset:s}
.cME .how li{counter-increment:s;font-size:8pt;line-height:1.33;color:var(--muted)}
.cME .how li:before{content:counter(s);display:grid;place-items:center;width:5mm;height:5mm;border-radius:1mm;background:var(--acc-2);color:#fff;font-weight:700;font-size:7.6pt;margin-bottom:1.2mm}
.cME .how b{display:block;color:var(--ink);font-size:8.6pt;margin-bottom:.3mm}
.cME .legend{color:var(--ink);margin-top:auto;padding-top:3mm;border-top:.25mm solid var(--line)}.cME .fine{margin-top:2.6mm;color:var(--muted)}

/* SSC family shared skeleton with 6 distinct per-exam cover headers */
.cSCGL,.cSCHSL,.cSCPO,.cSGD,.cSJE,.cSMTS{background:var(--paper);color:var(--ink);display:flex;flex-direction:column}
.ssc-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:6mm}
.ssc-top .ed{font-size:8.2pt;font-weight:600;opacity:.88;letter-spacing:.03em}
.ssc-hero{display:flex;align-items:center;gap:5.5mm}
.ssc-badge{flex:none;width:19mm;height:20mm;border-radius:2.4mm;display:flex;flex-direction:column;align-items:center;justify-content:center}
.ssc-badge span{font-size:6.5pt;letter-spacing:.14em;font-weight:800}.ssc-badge b{font:800 22pt/1 var(--serif);margin-top:.5mm}
.ssc-body{flex:1;padding:9mm 14mm 10mm;display:flex;flex-direction:column}
.ssc-body .lede{font-size:9.9pt;margin:0 0 5mm;color:var(--ink);line-height:1.45}
.ssc-body .lh{color:var(--acc)}.ssc-body .inside li{--rule:var(--line);padding:1.35mm 0;font-size:9pt}.ssc-body .inside.c2 li{font-size:8.2pt;padding:1.15mm 0}.ssc-body .inside .n{color:var(--acc)}
.ssc-body .how{margin:2mm 0 0}.ssc-body .how .lh{margin-bottom:2mm}.ssc-body .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3.2mm;counter-reset:s}
.ssc-body .how li{counter-increment:s;font-size:8pt;line-height:1.32;color:var(--muted)}
.ssc-body .how li:before{content:counter(s);display:grid;place-items:center;width:5mm;height:5mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:7.6pt;margin-bottom:1.2mm}
.ssc-body .how b{display:block;color:var(--ink);font-size:8.6pt;margin-bottom:.3mm}
.ssc-body .legend{color:var(--ink);margin-top:auto;padding-top:3mm;border-top:.25mm solid var(--line)}.ssc-body .fine{margin-top:2.6mm;color:var(--muted)}
.cSCGL .ssc-head{background:var(--acc-2);color:#fff;padding:7mm 14mm 8.5mm;border-bottom:2.4mm solid var(--tint)}
.cSCGL .ssc-badge{background:var(--acc);border:.5mm solid var(--tint);color:#fff}.cSCGL .eyebrow{color:var(--tint);font-size:8.8pt}.cSCGL h1{font-size:34pt;color:#fff;margin:1.5mm 0 1mm}.cSCGL h1.long{font-size:26pt}.cSCGL h1.xl{font-size:22pt}.cSCGL .sub{color:rgba(255,255,255,.82)}
.cSCHSL .ssc-head{background:var(--acc-soft);color:var(--ink);padding:7mm 14mm 8mm;border-top:2.8mm solid var(--acc);border-bottom:.5mm solid var(--tint)}
.cSCHSL .ssc-badge{background:var(--acc-2);color:#fff}.cSCHSL .eyebrow{color:var(--acc);font-size:8.8pt}.cSCHSL h1{font-size:34pt;color:var(--acc-2);margin:1.5mm 0 1mm}.cSCHSL h1.long{font-size:26pt}.cSCHSL h1.xl{font-size:22pt}.cSCHSL .sub{color:var(--muted)}
.cSCPO .ssc-head{background:linear-gradient(115deg,var(--acc-2) 0 65%,var(--acc) 100%);color:#fff;padding:7mm 14mm 8.5mm;border-bottom:2.2mm solid var(--tint)}
.cSCPO .ssc-badge{background:rgba(255,255,255,.14);border:.6mm solid #fff;color:#fff;border-radius:50%}.cSCPO .eyebrow{color:var(--tint);font-size:8.8pt}.cSCPO h1{font-size:34pt;color:#fff;margin:1.5mm 0 1mm}.cSCPO h1.long{font-size:26pt}.cSCPO h1.xl{font-size:22pt}.cSCPO .sub{color:rgba(255,255,255,.84)}
.cSGD .ssc-head{background:#fff;color:var(--ink);padding:7mm 14mm 8mm;border-left:5mm solid var(--acc-2);border-bottom:.7mm solid var(--acc)}
.cSGD .ssc-badge{background:var(--acc);color:#fff}.cSGD .eyebrow{color:var(--acc);font-size:8.8pt}.cSGD h1{font-size:34pt;color:var(--acc-2);margin:1.5mm 0 1mm}.cSGD h1.long{font-size:26pt}.cSGD h1.xl{font-size:22pt}.cSGD .sub{color:var(--muted)}
.cSJE .ssc-head{background:var(--acc-2);color:#fff;padding:7mm 14mm 8.5mm;border-bottom:2mm solid var(--tint);background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:6mm 6mm}
.cSJE .ssc-badge{background:rgba(255,255,255,.1);border:.5mm solid var(--tint);color:#fff}.cSJE .eyebrow{color:var(--tint);font-size:8.8pt}.cSJE h1{font-size:34pt;color:#fff;margin:1.5mm 0 1mm}.cSJE h1.long{font-size:26pt}.cSJE h1.xl{font-size:22pt}.cSJE .sub{color:rgba(255,255,255,.82)}
.cSMTS .ssc-head{background:var(--acc-soft);color:var(--ink);padding:7mm 14mm 8mm;border-bottom:1.6mm solid var(--acc)}
.cSMTS .ssc-badge{background:#fff;border:.7mm solid var(--acc);color:var(--acc-2)}.cSMTS .eyebrow{color:var(--acc);font-size:8.8pt}.cSMTS h1{font-size:34pt;color:var(--acc-2);margin:1.5mm 0 1mm}.cSMTS h1.long{font-size:26pt}.cSMTS h1.xl{font-size:22pt}.cSMTS .sub{color:var(--muted)}

/* NEET UG: Clinical NCERT Dossier (.cNEET) */
.cNEET{background:var(--paper);color:var(--ink);display:flex;flex-direction:column;border-top:2.8mm solid var(--acc)}
.cNEET .neet-head{background:var(--acc-soft);padding:7mm 14mm 8.5mm;border-bottom:.7mm solid var(--acc)}
.cNEET .neet-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:6mm}
.cNEET .neet-top .ed{font-size:8.2pt;font-weight:700;color:var(--acc-2)}
.cNEET .neet-hero{display:flex;align-items:center;gap:5.5mm}
.cNEET .neet-pill{flex:none;width:19mm;height:21mm;border-radius:3.6mm;background:var(--acc-2);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 1.2mm var(--tint)}
.cNEET .neet-pill span{font-size:6.5pt;letter-spacing:.14em;font-weight:800;color:var(--tint)}.cNEET .neet-pill b{font:800 22pt/1 var(--serif);margin-top:.5mm}
.cNEET .eyebrow{color:var(--acc);font-size:8.8pt}.cNEET h1{font-size:34pt;color:var(--acc-2);margin:1.5mm 0 1mm;line-height:1.05}
.cNEET h1.long{font-size:26pt}.cNEET h1.xl{font-size:22pt}.cNEET .sub{color:var(--muted);font-size:10pt}
.cNEET .neet-body{flex:1;padding:9mm 14mm 10mm;display:flex;flex-direction:column}
.cNEET .lede{font-size:9.8pt;margin:0 0 5mm;color:var(--ink);line-height:1.45}
.cNEET .lh{color:var(--acc)}.cNEET .inside li{--rule:var(--line);padding:1.35mm 0;font-size:9pt}.cNEET .inside.c2 li{font-size:8.2pt;padding:1.15mm 0}.cNEET .inside .n{color:var(--acc)}
.cNEET .how{margin:2mm 0 0}.cNEET .how .lh{margin-bottom:2mm}.cNEET .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:3.2mm;counter-reset:s}
.cNEET .how li{counter-increment:s;font-size:8pt;line-height:1.32;color:var(--muted)}
.cNEET .how li:before{content:counter(s);display:grid;place-items:center;width:5mm;height:5mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:7.6pt;margin-bottom:1.2mm}
.cNEET .how b{display:block;color:var(--ink);font-size:8.6pt;margin-bottom:.3mm}
.cNEET .legend{color:var(--ink);margin-top:auto;padding-top:3mm;border-top:.25mm solid var(--line)}.cNEET .fine{margin-top:2.6mm;color:var(--muted)}

/* IIT JAM Family: Academic Sidebar Cover (.cJAM) */
.cJAM{background:var(--paper);color:var(--ink);display:flex}
.cJAM .jam-side{width:46mm;flex:none;background:var(--acc-2);color:#fff;padding:10mm 6mm;display:flex;flex-direction:column;justify-content:space-between;border-right:2.4mm solid var(--tint)}
.cJCY .jam-side{background:linear-gradient(180deg,var(--acc-2) 0 60%,var(--acc) 100%)}
.cJPH .jam-side{background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);background-size:5mm 5mm}
.cJMA .jam-side{border-right-style:double;border-right-width:3mm}
.cJAM .jam-mid{margin:auto 0}.cJAM .jam-num span{display:block;font-size:7.2pt;letter-spacing:.16em;color:var(--tint);font-weight:800}.cJAM .jam-num b{font:800 50pt/.9 var(--serif);color:#fff}
.cJAM .jam-bar{width:14mm;height:.8mm;background:var(--tint);margin:4.5mm 0}.cJAM .jam-ex{font-size:10pt;font-weight:800;letter-spacing:.06em}.cJAM .jam-pp{font-size:8.5pt;opacity:.82;margin-top:1mm}
.cJAM .jam-ft{font-size:7.4pt;opacity:.72}
.cJAM .jam-body{flex:1;min-width:0;padding:12mm 14mm 10mm 12mm;display:flex;flex-direction:column}
.cJAM .eyebrow{color:var(--acc);font-size:8.8pt}.cJAM h1{font-size:34pt;color:var(--acc-2);margin:1.8mm 0 1.2mm;line-height:1.05}
.cJAM h1.long{font-size:26pt}.cJAM h1.xl{font-size:22pt}.cJAM .sub{font-size:10pt;color:var(--muted)}
.cJAM .jam-rule{width:28mm;height:1.1mm;background:var(--acc);margin:4.5mm 0}
.cJAM .lede{font-size:9.8pt;margin:0 0 5mm;color:var(--ink);line-height:1.45}
.cJAM .lh{color:var(--acc)}.cJAM .inside li{--rule:var(--line);padding:1.35mm 0;font-size:9pt}.cJAM .inside.c2 li{font-size:8.2pt;padding:1.15mm 0}.cJAM .inside .n{color:var(--acc)}
.cJAM .how{margin:2mm 0 0}.cJAM .how .lh{margin-bottom:2mm}.cJAM .how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:2.5mm 4mm;counter-reset:s}
.cJAM .how li{counter-increment:s;font-size:8pt;line-height:1.32;color:var(--muted);padding-left:6.2mm;position:relative}
.cJAM .how li:before{content:counter(s);position:absolute;left:0;top:.2mm;display:grid;place-items:center;width:4.6mm;height:4.6mm;border-radius:50%;background:var(--acc);color:#fff;font-weight:700;font-size:7.4pt}
.cJAM .how b{display:inline;color:var(--ink);font-size:8.5pt;margin-right:1mm}
.cJAM .legend{color:var(--ink);margin-top:auto;padding-top:3mm;border-top:.25mm solid var(--line)}.cJAM .fine{margin-top:2.6mm;color:var(--muted)}
`
