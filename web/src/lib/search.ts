import type { ContentIndex, PaperEntry } from './types'
import type { ExamCatalogEntry } from './exams'
import { mockPath, paperTitle } from './content'

/** One row in the site search. `to` is where Enter goes. */
export interface Hit { kind: 'page' | 'exam' | 'chapter' | 'topic' | 'paper' | 'question'; key: string; label: string; sub: string; to: string; score: number }
export interface SearchCtx {
  index: ContentIndex
  catalog: ExamCatalogEntry[]
  /** The student's exams, current one first: their chapters and papers rank above everyone else's. */
  mine: string[]
  /** Exam whose sections the "search question text" rows point at. */
  active: string | null
  short: (exam: string) => string
  sections: (exam: string) => { id: string; name: string }[]
}

export const PAGES: { label: string; to: string; words: string }[] = [
  { label: 'Home', to: '/', words: 'home today plan start' },
  { label: 'Practice', to: '/practice', words: 'practice questions chapters syllabus pyq bank' },
  { label: 'Mock tests', to: '/mocks', words: 'mock tests past papers full length timed exam' },
  { label: 'Test series', to: '/tests', words: 'test series custom builder sectional' },
  { label: 'Dashboard', to: '/dashboard', words: 'dashboard progress stats accuracy analysis' },
  { label: 'Bookmarks', to: '/bookmarks', words: 'bookmarks saved questions' },
  { label: 'All exams', to: '/exams', words: 'exams catalog browse all fields' },
  { label: 'Settings', to: '/account', words: 'settings account profile theme goal name' },
  { label: 'My purchases', to: '/account/purchases', words: 'purchases receipts orders payment' },
  { label: 'Help and FAQ', to: '/faq', words: 'faq help questions support' },
]

export const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ऀ-ॿ]+/g, ' ').trim()

/** How well `hay` matches the query words: 0 = no match. Every query word must appear; whole-text and word-start matches rank higher. */
export function rank(hay: string, words: string[], whole: string): number {
  const h = norm(hay)
  if (!words.length || !h) return 0
  let s = 0
  for (const w of words) {
    const i = h.indexOf(w)
    if (i < 0) return 0
    s += i === 0 ? 3 : h[i - 1] === ' ' ? 2 : 1
  }
  if (h === whole) s += 10
  else if (h.startsWith(whole)) s += 5
  return s + 1 / (1 + h.length / 40) // shorter names win ties
}

const top = (hits: Hit[], n: number) => hits.sort((a, b) => b.score - a.score).slice(0, n)

/** Everything on the site that matches `q`, grouped and ranked. Pure: the dialog only renders it. */
export function searchSite(q: string, c: SearchCtx): Hit[] {
  const whole = norm(q), words = whole.split(' ').filter(Boolean)
  if (!words.length) return []
  const { index } = c, tax = index.taxonomy, mineRank = (e: string) => (c.mine.includes(e) ? 2 - c.mine.indexOf(e) / 100 : 0)

  const pages = top(PAGES.map((p) => ({ kind: 'page' as const, key: `p${p.to}`, label: p.label, sub: 'Page', to: p.to, score: Math.max(rank(p.label, words, whole) * 1.2, rank(p.words, words, whole)) })).filter((h) => h.score > 0), 3)

  const exams = top(c.catalog.map((e) => {
    const practice = !!index.taxonomy.exams[e.id] && (index.papers.some((p) => p.exam === e.id) || Object.values(index.counts[e.id] ?? {}).some((x) => x.n > 0))
    const n = Object.values(index.counts[e.id] ?? {}).reduce((t, x) => t + x.n, 0)
    const s = Math.max(rank(e.name, words, whole), rank(c.short(e.id), words, whole), rank(e.id.replace(/_/g, ' '), words, whole), rank(e.category, words, whole) * 0.6)
    return { kind: 'exam' as const, key: `e${e.id}`, label: e.name, sub: practice ? `${e.category} · ${n.toLocaleString('en-IN')} questions` : `${e.category} · dates and syllabus`, to: `/exams/${e.id}`, score: s ? s + mineRank(e.id) + (practice ? 0.5 : 0) : 0 }
  }).filter((h) => h.score > 0), 6)

  const chapters: Hit[] = [], topics: Hit[] = []
  for (const sj of tax.subjects) for (const ch of sj.chapters) {
    const sc = rank(ch.name, words, whole)
    const subs = Object.entries(ch.subtopics).map(([id, name]) => [id, name, rank(name, words, whole)] as const).filter((x) => x[2] > 0)
    if (!sc && !subs.length) continue
    // which exam to open it in: the student's own exam that has it, else the exam with the most questions in it
    const key = `${sj.id}/${ch.id}`
    const withQs = ch.exams.filter((e) => (index.counts[e]?.[key]?.n ?? 0) > 0)
    if (!withQs.length) continue
    const exam = [...withQs].sort((a, b) => mineRank(b) - mineRank(a) || (index.counts[b][key].n - index.counts[a][key].n))[0]
    const n = index.counts[exam][key].n, boost = mineRank(exam)
    const others = withQs.length > 1 ? ` · also in ${withQs.length - 1} more` : ''
    if (sc) chapters.push({ kind: 'chapter', key: `c${key}`, label: ch.name, sub: `${c.short(exam)} · ${sj.name} · ${n.toLocaleString('en-IN')} questions${others}`, to: `/practice/${key}?exam=${exam}`, score: sc + boost })
    for (const [id, name, s] of subs) {
      const m = index.counts[exam][key].sub[id] ?? 0
      if (m) topics.push({ kind: 'topic', key: `t${key}/${id}`, label: name, sub: `${ch.name} · ${c.short(exam)} · ${m} questions`, to: `/practice/${key}?exam=${exam}&sub=${id}`, score: s + boost })
    }
  }

  const papers = top(index.papers.filter((p: PaperEntry) => c.mine.includes(p.exam)).map((p) => {
    const label = `${c.short(p.exam)} ${paperTitle(p)}`
    return { kind: 'paper' as const, key: `m${p.file}`, label, sub: `Mock test · ${p.count} questions${p.duration_min ? ` · ${p.duration_min} min` : ''}`, to: mockPath(p), score: rank(`${label} ${p.name ?? ''}`, words, whole) + mineRank(p.exam) }
  }).filter((h) => h.score > 0), 5)

  // Question text is searched inside a section (the practice list loads it and filters), so offer one row per section of the current exam.
  const questions: Hit[] = c.active && whole.length >= 3
    ? c.sections(c.active).map((s) => ({ kind: 'question' as const, key: `q${s.id}`, label: `“${q.trim()}” in ${s.name}`, sub: `Search question text · ${c.short(c.active!)}`, to: `/practice/${c.active}/s/${s.id}?find=${encodeURIComponent(q.trim())}`, score: 0 }))
    : []

  return [...exams, ...top(chapters, 8), ...top(topics, 6), ...papers, ...pages, ...questions]
}
