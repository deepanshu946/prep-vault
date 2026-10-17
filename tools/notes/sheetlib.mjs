// Loads one chapter sheet and fills in everything that is the same for every sheet (names, number, theme, PYQ chip), so a sheet module
// only supplies its words: tools/notes/sheets/<subject>-<chapter>.mjs exports `meta` ({lede, refs, scope}) and `content` (array of page HTML).
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { assemble, chHeader, ctaBar, pyqStrip } from './base.mjs'
import { themeFor } from './themes.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
let cache
export const outline = (exam = 'jee_main') => (cache ??= JSON.parse(execFileSync('python3', [path.join(here, 'outline.py'), exam], { encoding: 'utf8' })))

/** All sheet ids ('phy/kinematics') in syllabus order, with their number inside the subject. */
export const allChapters = () => outline().sections.flatMap((s) => s.chapters.map((c, i) => ({ id: `${c.subject}/${c.id}`, subject: c.subject, chapter: c.id, no: i + 1, name: c.name, section: s.name })))

export async function loadSheet(id) {
  const [subject, chapter] = id.split('/')
  const ch = allChapters().find((c) => c.id === id)
  if (!ch) throw new Error(`unknown chapter ${id}; ids come from: python3 tools/notes/outline.py jee_main --md`)
  const mod = await import(`./sheets/${subject}-${chapter}.mjs`)
  const meta = {
    exam: 'JEE Main', paper: 'Paper 1', subject: ch.section, subjectId: subject, chapterId: chapter, chapterNo: ch.no, num: String(ch.no).padStart(2, '0'),
    title: ch.name, updated: 'Oct 2026', refs: [], ...pyqStrip(subject, chapter), ...mod.meta,
  }
  return { id, meta, theme: themeFor(subject, ch.no), content: mod.content }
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
