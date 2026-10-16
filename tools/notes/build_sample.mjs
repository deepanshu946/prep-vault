// Design previews: node tools/notes/build_sample.mjs, then build_pdf.sh on each html (see tools/notes/preview/README in PLAN.md)
//   out/covers.html      the front page (style B, "index") in all 8 themes, using Kinematics
//   out/subjects.html    subject-book covers from the real outline
//   out/kin-<theme>.html the full Kinematics sheet (cover + content pages) in three themes
// Real sheets are built one at a time with build_sheet.mjs.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { doc } from './base.mjs'
import { COVER_CSS, coverB } from './covers.mjs'
import { THEMES, themeFor } from './themes.mjs'
import { loadSheet, build, outline } from './sheetlib.mjs'

const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, 'out')
fs.mkdirSync(out, { recursive: true })
const write = (name, title, body) => {
  fs.writeFileSync(path.join(out, name), doc(title, body).replace('</style>', `${COVER_CSS}</style>`))
  console.log('wrote', name)
}

const kin = await loadSheet('phy/kinematics')
const k = build(kin)
write('covers.html', 'Cover previews', Object.keys(THEMES).map((t) => coverB(t, k.cover)).join(''))

// subject-book covers: a chapter's page count is unknown until it is written, so the preview assumes ASSUMED content pages per
// chapter (Kinematics really has k.total - 1); the book has one cover and no per-chapter covers.
const ASSUMED = 4
const LEDE = {
  physics: 'Every chapter on a few pages: the formulas to remember, the ideas behind them and the traps that cost marks.',
  chemistry: 'Physical, inorganic and organic chemistry in one revision book: reactions, exceptions, trends and numerical shortcuts.',
  mathematics: 'Algebra, calculus, coordinate geometry, vectors and probability: identities, standard results and the shortcuts that save time.',
}
const ID = { physics: 'phy', chemistry: 'chem', mathematics: 'math' }
write('subjects.html', 'Subject book covers', outline().sections.map((s) => {
  let page = 2
  const sections = s.chapters.map((c) => { const row = [c.name, page]; page += c.id === 'kinematics' ? k.total - 1 : ASSUMED; return row })
  return coverB(themeFor(ID[s.id]), {
    exam: 'JEE Main', paper: 'Paper 1', subject: s.name, title: s.name, kind: 'subject', num: '', lede: LEDE[s.id], edition: 1, updated: kin.meta.updated,
    sections, stats: [[String(s.chapters.length), 'chapters'], [String(page - 1), 'pages'], ['PDF + PNG', 'download']], refs: [],
  })
}).join(''))

for (const t of ['ocean', 'plum', 'teal']) { const b = build(kin, t); write(`kin-${t}.html`, `Kinematics (${t})`, [coverB(t, b.cover), ...b.pages].join('')) }
