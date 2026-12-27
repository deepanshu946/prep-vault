// Loads one chapter sheet and fills in everything that is the same for every sheet (names, number, theme, PYQ chip), so a sheet module
// only supplies its words: tools/notes/sheets/<subject>-<chapter>.mjs (or sheets/msc/<subject>-<chapter>.mjs) exports `meta` ({lede, refs, scope}) and `content` (array of page HTML) or `html`.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { assemble, chHeader, ctaBar, pyqStrip } from './base.mjs'
import { paginate } from './autopage.mjs'
import { themeFor } from './themes.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const cache = new Map()
export const outline = (exam = 'jee_main') => {
  if (!cache.has(exam)) cache.set(exam, JSON.parse(execFileSync('python3', [path.join(here, 'outline.py'), exam], { encoding: 'utf8' })))
  return cache.get(exam)
}

export const EXAM_META = {
  jee_main: { exam: 'JEE Main', paper: 'Paper 1', updated: 'Oct 2026' },
  csir_net: { exam: 'CSIR NET PS', paper: 'Parts B & C', updated: 'Dec 2026' },
  gate_ph:  { exam: 'GATE PH', paper: 'Physics (PH)', updated: 'Dec 2026' },
  gate_xl:  { exam: 'GATE XL', paper: 'Life Sciences (XL)', updated: 'Dec 2026' },
  gate_cs:  { exam: 'GATE CS', paper: 'CS & IT (CS)', updated: 'Dec 2026' },
  gate_ec:  { exam: 'GATE EC', paper: 'Electronics & Comm. (EC)', updated: 'Dec 2026' },
  gate_ee:  { exam: 'GATE EE', paper: 'Electrical Engg. (EE)', updated: 'Dec 2026' },
  gate_me:  { exam: 'GATE ME', paper: 'Mechanical Engg. (ME)', updated: 'Dec 2026' },
  ssc_cgl:  { exam: 'SSC CGL', paper: 'Tiers I & II', updated: 'Dec 2026' },
  ssc_chsl: { exam: 'SSC CHSL', paper: 'Tiers I & II', updated: 'Dec 2026' },
  ssc_cpo:  { exam: 'SSC CPO', paper: 'SI (Papers I & II)', updated: 'Dec 2026' },
  ssc_gd:   { exam: 'SSC GD', paper: 'Constable (GD)', updated: 'Dec 2026' },
  ssc_je:   { exam: 'SSC JE', paper: 'Junior Engineer', updated: 'Dec 2026' },
  ssc_mts:  { exam: 'SSC MTS', paper: 'MTS & Havaldar', updated: 'Dec 2026' },
  neet_ug:  { exam: 'NEET UG', paper: 'Medical (UG)', updated: 'Dec 2026' },
  jam_bt:   { exam: 'IIT JAM BT', paper: 'Biotechnology', updated: 'Dec 2026' },
  jam_cy:   { exam: 'IIT JAM CY', paper: 'Chemistry', updated: 'Dec 2026' },
  jam_en:   { exam: 'IIT JAM EN', paper: 'Economics', updated: 'Dec 2026' },
  jam_gg:   { exam: 'IIT JAM GG', paper: 'Geology', updated: 'Dec 2026' },
  jam_ma:   { exam: 'IIT JAM MA', paper: 'Mathematics', updated: 'Dec 2026' },
  jam_ms:   { exam: 'IIT JAM MS', paper: 'Math. Statistics', updated: 'Dec 2026' },
  jam_ph:   { exam: 'IIT JAM PH', paper: 'Physics', updated: 'Dec 2026' },
  jest:     { exam: 'JEST', paper: 'Physics', updated: 'Dec 2026' },
  tifr_ph:  { exam: 'TIFR PH', paper: 'GS Physics', updated: 'Dec 2026' },
}

// Smart cross-exam sheet reuse map:
// Lets exams with identical/overlapping syllabus chapters reuse one canonical sheet module
// with ZERO builder tokens while rendering the target exam's own cover, paper title, color theme, and PYQ stats.
const SHARED_SHEET_MAP = {
  // General Aptitude (reused across all GATE exams from gate_xl)
  'apt/quantitative': 'gate_xl/apt-quantitative.mjs',
  'apt/reasoning':    'gate_xl/apt-reasoning.mjs',
  'apt/verbal':       'gate_xl/apt-verbal.mjs',
  // GATE EE reusing overlapping GATE EC core sheets (rendered with gate_ee cover + saffron theme)
  'ee/ee-engineering-mathematics': 'gate_ec/ec-engineering-mathematics.mjs',
  'ee/ee-analog-electronics':      'gate_ec/ec-analog-circuits.mjs',
  'ee/ee-digital-electronics':     'gate_ec/ec-digital-circuits.mjs',
  'ee/ee-electric-circuits':       'gate_ec/ec-networks.mjs',
  'ee/ee-signals-and-systems':     'gate_ec/ec-signals-systems.mjs',
  'ee/ee-control-systems':         'gate_ec/ec-control-systems.mjs',
  'ee/ee-electromagnetic-fields':  'gate_ec/ec-electromagnetics.mjs',
  // GATE ME reusing Engineering Mathematics (rendered with gate_me cover + copper theme)
  'me/me-engineering-mathematics': 'gate_ec/ec-engineering-mathematics.mjs',
  // Smart IIT JAM cross-exam reuse (rendered with target exam cover, palette & PYQ stats)
  'chem/jamcy-atomic-structure':       'gate_xl/chem-atomic-structure.mjs',
  'chem/jamcy-chemical-bonding':       'gate_xl/chem-bonding.mjs',
  'chem/jamcy-thermodynamics':         'gate_xl/chem-thermodynamics.mjs',
  'chem/jamcy-equilibria':             'gate_xl/chem-equilibrium.mjs',
  'phy/jamph-circuits':                'gate_ec/ec-networks.mjs',
  'phy/jamph-analog-electronics':      'gate_ec/ec-analog-circuits.mjs',
  'phy/jamph-digital-electronics':     'gate_ec/ec-digital-circuits.mjs',
  'stat/jams-descriptive-statistics':  'ssc/ssc-stat-data-presentation.mjs',
  'stat/jams-probability':             'ssc/ssc-stat-probability-theory.mjs',
  'stat/jams-hypothesis-testing':      'ssc/ssc-stat-sampling-inference.mjs',
  'econ/jamen-descriptive-statistics': 'ssc/ssc-stat-data-presentation.mjs',
  'econ/jamen-probability':            'ssc/ssc-stat-probability-theory.mjs',
  'econ/jamen-hypothesis-testing':     'ssc/ssc-stat-sampling-inference.mjs',
  'econ/jamen-correlation-regression': 'ssc/ssc-stat-correlation-regression.mjs',
}

/** All sheet ids ('phy/kinematics') in syllabus order, with their number inside the section. */
export const allChapters = (exam = 'jee_main') =>
  outline(exam).sections.flatMap((s) => s.chapters.map((c, i) => ({ id: `${c.subject}/${c.id}`, subject: c.subject, chapter: c.id, no: i + 1, name: c.name, section: s.name })))

/** Resolve the module file for a chapter and exam (exam-specific override -> shared reuse map -> msc shared -> flat sheets/). */
export function resolveSheetPath(id, exam = 'jee_main') {
  const file = `${id.replace('/', '-')}.mjs`
  const shared = SHARED_SHEET_MAP[id] ? [path.join(here, 'sheets', SHARED_SHEET_MAP[id])] : []
  const sscShared = exam.startsWith('ssc_') ? [path.join(here, 'sheets', 'ssc', file)] : []
  const jamBtShared = exam === 'jam_bt' ? [path.join(here, 'sheets', 'gate_xl', file)] : []
  const candidates = exam === 'jee_main'
    ? [path.join(here, 'sheets', file)]
    : [path.join(here, 'sheets', exam, file), ...sscShared, ...jamBtShared, ...shared, path.join(here, 'sheets', 'msc', file), path.join(here, 'sheets', file)]
  return candidates.find((p) => fs.existsSync(p)) ?? null
}

export async function loadSheet(id, exam = 'jee_main') {
  const [subject, chapter] = id.split('/')
  const ch = allChapters(exam).find((c) => c.id === id)
  if (!ch) throw new Error(`unknown chapter ${id} for ${exam}; ids come from: python3 tools/notes/outline.py ${exam} --md`)
  const sheetPath = resolveSheetPath(id, exam)
  if (!sheetPath) throw new Error(`missing sheet file for ${exam}:${id}`)
  const mod = await import(sheetPath)
  const em = EXAM_META[exam] ?? { exam: outline(exam).name, paper: 'Physics', updated: 'Dec 2026' }
  const modMeta = typeof mod.metaFor === 'function' ? mod.metaFor(exam, ch) : mod.meta
  const isReused = Boolean(
    (SHARED_SHEET_MAP[id] && !fs.existsSync(path.join(here, 'sheets', exam, `${id.replace('/', '-')}.mjs`)))
    || (exam.startsWith('ssc_') && !fs.existsSync(path.join(here, 'sheets', exam, `${id.replace('/', '-')}.mjs`)) && fs.existsSync(path.join(here, 'sheets', 'ssc', `${id.replace('/', '-')}.mjs`)))
    || (exam === 'jam_bt' && !fs.existsSync(path.join(here, 'sheets', exam, `${id.replace('/', '-')}.mjs`)) && fs.existsSync(path.join(here, 'sheets', 'gate_xl', `${id.replace('/', '-')}.mjs`)))
    || (exam === 'neet_ug' && !fs.existsSync(path.join(here, 'sheets', exam, `${id.replace('/', '-')}.mjs`)) && fs.existsSync(path.join(here, 'sheets', `${id.replace('/', '-')}.mjs`)))
  )
  const localizeExam = (s) => (typeof s === 'string' && isReused ? s.replace(/\b(JEE Main|GATE (XL|CS|EC|EE|ME|PH)|SSC (CGL|CHSL|CPO|GD|JE|MTS))\b/g, em.exam) : s)
  const rawMeta = {
    examId: exam, exam: em.exam, paper: em.paper, subject: ch.section, subjectId: subject, chapterId: chapter, chapterNo: ch.no, num: String(ch.no).padStart(2, '0'),
    title: ch.name, updated: em.updated, refs: [], ...pyqStrip(subject, chapter, exam), ...modMeta,
  }
  const meta = isReused
    ? { ...rawMeta, lede: localizeExam(rawMeta.lede), refs: (rawMeta.refs ?? []).map(localizeExam) }
    : rawMeta
  const theme = themeFor(subject, ch.no, exam, ch.section)
  const rawHtml = typeof mod.renderHtml === 'function' ? mod.renderHtml(exam, meta) : mod.html
  const content = mod.content ?? await paginate(rawHtml, { title: ch.name, meta, theme })
  return { id, exam, sheetPath, meta, theme, content }
}

/** Fill the placeholders, number the pages and return everything a cover needs. */
export function build(sheet, theme = sheet.theme) {
  const { meta } = sheet
  const content = sheet.content.map((p) => p.replaceAll('{{HEADER}}', chHeader(meta)).replaceAll('{{CTA}}', ctaBar(meta)))
  const a = assemble(meta, content, theme)
  const cover = {
    ...meta, kind: 'chapter', edition: 1, sections: a.sections,
    stats: [], // the chapter cover has no stats strip and no PYQ counts anywhere (owner's call, 2026-10-16)
  }
  return { ...a, cover }
}
