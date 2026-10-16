// Design previews: node tools/notes/build_sample.mjs, then tools/notes/build_pdf.sh on each html
//   out/covers.html      the chosen front page (style B, "index") in all 8 themes
//   out/subjects.html    subject-book covers from the real outline
//   out/kin-<theme>.html the full Kinematics sheet (cover + content pages) in a theme
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { doc, assemble } from './base.mjs'
import { COVER_CSS, coverB } from './covers.mjs'
import { THEMES, themeFor } from './themes.mjs'
import * as kin from './sheets/phy-kinematics.mjs'

const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, 'out')
fs.mkdirSync(out, { recursive: true })
const write = (name, title, body) => {
  fs.writeFileSync(path.join(out, name), doc(title, body).replace('</style>', `${COVER_CSS}</style>`))
  console.log('wrote', name)
}

// Kinematics: every number on the cover comes from the assembled pages (page count, formula cards, section pages)
const k = assemble(kin.meta, kin.content, 'ocean')
const d = {
  ...kin.meta, kind: 'chapter', sections: k.sections, edition: 1,
  stats: [[String(k.total), 'pages'], [String(k.formulas), 'formulas'], [String(kin.meta.tagged), 'tagged PYQs']],
}
write('covers.html', 'Cover previews', Object.keys(THEMES).map((t) => coverB(t, d)).join(''))

// subject-book covers: chapters come from the real outline. A chapter's page count is not known until it is written,
// so the preview assumes ASSUMED content pages per chapter (Kinematics really has k.total - 1); the book has one cover and no per-chapter covers.
const ASSUMED = 4
const outline = JSON.parse(execFileSync('python3', [path.join(here, 'outline.py'), 'jee_main'], { encoding: 'utf8' }))
const LEDE = {
  physics: 'Every chapter on a few pages: the formulas to remember, the ideas behind them and the traps that cost marks.',
  chemistry: 'Physical, inorganic and organic chemistry in one revision book: reactions, exceptions, trends and numerical shortcuts.',
  mathematics: 'Algebra, calculus, coordinate geometry, vectors and probability: identities, standard results and the shortcuts that save time.',
}
const ID = { physics: 'phy', chemistry: 'chem', mathematics: 'math' }
write('subjects.html', 'Subject book covers', outline.sections.map((s) => {
  let page = 2
  const sections = s.chapters.map((c) => { const row = [c.name, page]; page += c.id === 'kinematics' ? k.total - 1 : ASSUMED; return row })
  return coverB(themeFor(ID[s.id]), {
    exam: 'JEE Main', paper: 'Paper 1', subject: s.name, title: s.name, kind: 'subject', num: '', lede: LEDE[s.id], edition: 1, updated: kin.meta.updated,
    sections, stats: [[String(s.chapters.length), 'chapters'], [String(page - 1), 'pages'], ['PDF + PNG', 'download']], refs: [],
  })
}).join(''))

// the same sheet in three themes: layout and fonts identical, colour and cover change
for (const t of ['ocean', 'plum', 'teal']) write(`kin-${t}.html`, `Kinematics (${t})`, [coverB(t, d), ...assemble(kin.meta, kin.content, t).pages].join(''))
