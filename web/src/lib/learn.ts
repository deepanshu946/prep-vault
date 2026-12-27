// Learn tab data: the downloadable cheat sheets (PDF + page images) built by tools/notes/publish_web.mjs into /learn/.
// Pure helpers only (no React), so they are unit-tested in learn.test.ts. The sheets are free for everyone: no access check anywhere.

export interface LearnSheet {
  title: string; no: number; subject: string; chapter: string
  pages: number; formulas: number
  /** [section title, page it starts on]; page 1 is the cover */
  topics: [string, number][]
  refs: string[]; updated: string
  theme: string; colors: { acc: string; dark: string; soft: string; tint: string }
  pdf: string; pdfBytes: number; zip: string; zipBytes: number
  images: string[]; thumb: string
}
export interface LearnManifest { version: number; exams: Record<string, { sheets: Record<string, LearnSheet> }> }
export interface LearnSummary { version: number; exams: Record<string, { count: number }> }
export interface LearnExamManifest { version: number; exam: string; sheets: Record<string, LearnSheet> }

export interface LearnChapter { key: string; subject: string; id: string; name: string; no: number; sheet?: LearnSheet }
export interface LearnSection { id: string; name: string; chapters: LearnChapter[]; ready: number }

const BASE = String((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_LEARN_BASE ?? '').replace(/\/$/, '') || '/learn'

/** Files live under /learn/ locally, or on Cloudflare R2 (VITE_LEARN_BASE=https://cdn.prepvault.online/learn) in production. */
export const learnUrl = (path: string) => `${BASE}/${encodeURI(path)}`

let summaryCache: Promise<LearnSummary> | null = null
const examCache = new Map<string, Promise<LearnExamManifest>>()
let cached: Promise<LearnManifest> | null = null

/** Tiny summary (~0.5 KB): exams with sheets and their counts. Failed fetches are not cached so retries succeed. */
export function fetchLearnSummary(): Promise<LearnSummary> {
  summaryCache ??= fetch(learnUrl('summary.json'), { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error(`learn summary: ${r.status}`); return r.json() as Promise<LearnSummary> })
    .catch((e) => { summaryCache = null; throw e })
  return summaryCache
}

/** One exam's sheet index (~12–102 KB raw, ~3–15 KB compressed). Failed fetches are not cached so retries succeed. */
export function fetchLearnExam(exam: string): Promise<LearnExamManifest> {
  let p = examCache.get(exam)
  if (!p) {
    p = fetch(learnUrl(`index/${exam}.json`), { cache: 'no-cache' })
      .then((r) => { if (!r.ok) throw new Error(`learn index (${exam}): ${r.status}`); return r.json() as Promise<LearnExamManifest> })
      .catch((e) => { examCache.delete(exam); throw e })
    examCache.set(exam, p)
  }
  return p
}

/** Legacy full manifest helper (kept for backwards compatibility). Prefer fetchLearnSummary / fetchLearnExam. */
export function fetchLearn(): Promise<LearnManifest> {
  cached ??= fetch(learnUrl('index.json'), { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error(`learn index: ${r.status}`); return r.json() as Promise<LearnManifest> })
    .catch((e) => { cached = null; throw e })
  return cached
}

type RawSection = { id: string; name: string; chapters: { subject: string; ch: { id: string; name: string } }[] }

/** An exam's syllabus sections as sheet slots. Chapters are numbered inside their section (the same numbering the sheet covers use), "unsorted" buckets are not chapters. */
export function learnSections(sections: RawSection[], sheets: Record<string, LearnSheet>): LearnSection[] {
  return sections.map((s) => {
    const chapters = s.chapters.filter((c) => !c.ch.id.endsWith('unsorted')).map((c, i): LearnChapter => {
      const key = `${c.subject}/${c.ch.id}`
      return { key, subject: c.subject, id: c.ch.id, name: c.ch.name, no: i + 1, sheet: sheets[key] }
    })
    return { id: s.id, name: s.name, chapters, ready: chapters.filter((c) => c.sheet).length }
  }).filter((s) => s.chapters.length)
}

/** Search text against a chapter: '' = the chapter name matches, a topic title = that topic matches, null = no match. */
export function chapterMatch(c: LearnChapter, query: string): string | null {
  const q = query.trim().toLowerCase()
  if (!q) return ''
  if (c.name.toLowerCase().includes(q)) return ''
  const t = c.sheet?.topics.find(([title]) => title.toLowerCase().includes(q))
  return t ? t[0] : null
}

/** The ready chapters of a section in order, and the neighbours of one chapter among them. */
export function neighbours(section: LearnSection, key: string): { prev?: LearnChapter; next?: LearnChapter } {
  const ready = section.chapters.filter((c) => c.sheet)
  const i = ready.findIndex((c) => c.key === key)
  return i < 0 ? {} : { prev: ready[i - 1], next: ready[i + 1] }
}

/** Across all sections of an exam (for exams whose syllabus gives one chapter per section). */
export function examNeighbours(sections: LearnSection[], key: string): { prev?: LearnChapter; next?: LearnChapter } {
  const ready = sections.flatMap((s) => s.chapters).filter((c) => c.sheet)
  const i = ready.findIndex((c) => c.key === key)
  return i < 0 ? {} : { prev: ready[i - 1], next: ready[i + 1] }
}

export const fmtBytes = (n: number) => (n >= 1 << 20 ? `${(n / (1 << 20)).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)

/** A readable file name for a download: "Prep Vault - JEE Main - Physics - 02 Kinematics.pdf". */
export const sheetFileName = (exam: string, subject: string, c: { no: number; name: string }, ext: string) =>
  `Prep Vault - ${exam} - ${subject} - ${String(c.no).padStart(2, '0')} ${c.name.replace(/[\\/:*?"<>|]/g, '')}.${ext}`

export const ZOOM_STEPS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4]
/** The next zoom level above (dir 1) or below (dir -1) the current scale; stays at the ends. */
export function zoomStep(scale: number, dir: 1 | -1): number {
  const next = dir > 0 ? ZOOM_STEPS.find((z) => z > scale + 0.01) : [...ZOOM_STEPS].reverse().find((z) => z < scale - 0.01)
  return next ?? ZOOM_STEPS[dir > 0 ? ZOOM_STEPS.length - 1 : 0]
}

export interface Resume { exam: string; subject: string; chapter: string; page: number }
const RESUME_KEY = 'pv-learn-resume'
/** The saved "last sheet and page" if it has the right shape (page is 1-based). */
export function parseResume(raw: string | null): Resume | null {
  try {
    const r = JSON.parse(raw ?? 'null')
    return r && typeof r.exam === 'string' && typeof r.subject === 'string' && typeof r.chapter === 'string' && Number.isInteger(r.page) && r.page >= 1
      ? { exam: r.exam, subject: r.subject, chapter: r.chapter, page: r.page } : null
  } catch { return null }
}
/** Where the student left off, kept in this browser only (no account, nothing sent anywhere). Private mode simply has no resume. */
export const readResume = (): Resume | null => { try { return parseResume(localStorage.getItem(RESUME_KEY)) } catch { return null } }
export const saveResume = (r: Resume) => { try { localStorage.setItem(RESUME_KEY, JSON.stringify(r)) } catch { /* no storage: no resume */ } }
