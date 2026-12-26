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
  jest:     { exam: 'JEST', paper: 'Physics', updated: 'Dec 2026' },
  tifr_ph:  { exam: 'TIFR PH', paper: 'GS Physics', updated: 'Dec 2026' },
}

/** All sheet ids ('phy/kinematics') in syllabus order, with their number inside the section. */
export const allChapters = (exam = 'jee_main') =>
  outline(exam).sections.flatMap((s) => s.chapters.map((c, i) => ({ id: `${c.subject}/${c.id}`, subject: c.subject, chapter: c.id, no: i + 1, name: c.name, section: s.name })))

/** Resolve the module file for a chapter and exam (exam-specific override -> msc shared -> flat sheets/). */
export function resolveSheetPath(id, exam = 'jee_main') {
  const file = `${id.replace('/', '-')}.mjs`
  const candidates = exam === 'jee_main'
    ? [path.join(here, 'sheets', file)]
    : [path.join(here, 'sheets', exam, file), path.join(here, 'sheets', 'msc', file), path.join(here, 'sheets', file)]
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
  const meta = {
    examId: exam, exam: em.exam, paper: em.paper, subject: ch.section, subjectId: subject, chapterId: chapter, chapterNo: ch.no, num: String(ch.no).padStart(2, '0'),
    title: ch.name, updated: em.updated, refs: [], ...pyqStrip(subject, chapter, exam), ...modMeta,
  }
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
