// Design previews: node tools/notes/build_sample.mjs, then tools/notes/build_previews.sh
//   out/covers.html      3 cover variants x 4 themes (Kinematics) + subject-book covers
//   out/kin-<theme>.html the full Kinematics sheet (cover B + 2 content pages) in a theme
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { doc, BASE_CSS } from './base.mjs'
import { COVERS, COVER_CSS, coverB } from './covers.mjs'
import { themeFor } from './themes.mjs'
import * as kin from './sheets/phy-kinematics.mjs'

const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, 'out')
fs.mkdirSync(out, { recursive: true })
const write = (name, title, body) => {
  const html = doc(title, body).replace('</style>', `${COVER_CSS}</style>`)
  fs.writeFileSync(path.join(out, name), html)
  console.log('wrote', name)
}

const count = (theme) => kin.pages(theme).join('').split('class="f"').length - 1
const chapter = (stats) => ({
  ...kin.meta, kind: 'chapter', sections: kin.sections,
  stats: [['3', 'pages'], [String(count('ocean')), 'formulas'], [String(kin.meta.tagged), 'tagged PYQs']],
})

const d = chapter()
// matrix: rows = variants, columns = themes
const themes = ['ocean', 'emerald', 'plum', 'saffron']
write('covers.html', 'Cover previews', ['A', 'B', 'C'].flatMap((v) => themes.map((t) => COVERS[v](t, d))).join(''))

// subject-book covers (variant B): chapters come from the real outline (taxonomy); the book gets the first colour of its subject family
const outline = JSON.parse(execFileSync('python3', [path.join(here, 'outline.py'), 'jee_main'], { encoding: 'utf8' }))
const LEDE = {
  physics: 'Every chapter of the NTA syllabus on a few pages: the formulas to remember, the ideas behind them and the traps that cost marks.',
  chemistry: 'Physical, inorganic and organic chemistry in one revision book: reactions, exceptions, trends and numerical shortcuts.',
  mathematics: 'Algebra, calculus, coordinate geometry, vectors and probability: identities, standard results and the shortcuts that save time.',
}
const ID = { physics: 'phy', chemistry: 'chem', mathematics: 'math' }
write('subjects.html', 'Subject book covers', outline.sections.map((s) => coverB(themeFor(ID[s.id]), {
  exam: 'JEE Main', paper: 'Paper 1', subject: s.name, title: s.name, kind: 'subject', num: '', lede: LEDE[s.id],
  sections: s.chapters.map((c, i) => [c.name, 4 + i * 3]), stats: [[String(s.chapters.length), 'chapters'], ['NTA', 'syllabus mapped'], ['PDF + PNG', 'download']],
  refs: [],
})).join(''))

// the same sheet in three themes: layout and fonts identical, colour and cover change
for (const t of ['ocean', 'plum', 'teal']) write(`kin-${t}.html`, `Kinematics (${t})`, [coverB(t, d), ...kin.pages(t)].join(''))
