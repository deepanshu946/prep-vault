import { sumCounts } from './counts'
import { allQids, buildDoc, type TestDoc } from './customTest'
import type { ExamLive } from './exams'
import type { ContentFile,ContentIndex, CustomRun, Kind, Meta, PoolFile, Question, TestFile } from './types'

const env = import.meta.env
/** 'supabase': questions from Supabase, images from R2 (see tools/publish_supabase.py). Default: static files under /content. */
const SB = env.VITE_CONTENT_SOURCE === 'supabase'
/** True when questions come from the database (so a chapter can be read a page at a time, and a list row has no written solution yet). */
export const FROM_DB = SB
const KEY = String(env.VITE_SUPABASE_ANON_KEY ?? '')
const IMG = String(env.VITE_IMG_BASE ?? '').replace(/\/$/, '')

const cache = new Map<string, Promise<any>>()
const cached = <T,>(key: string, load: () => Promise<T>): Promise<T> => {
  if (!cache.has(key)) {
    const p = load()
    p.catch(() => cache.delete(key))
    cache.set(key, p)
  }
  return cache.get(key)!
}
/** Fetches and caches a static file under /content (exam catalog, index, chapter shards — never Supabase). */
export const get = <T,>(path: string): Promise<T> => cached(path, () => fetch(`/content/${path}`).then((r) => {
  if (!r.ok) throw new Error(`Could not load ${path} (${r.status})`)
  return r.json()
}))

/** Every row of a paged endpoint (responses are capped at 1000 rows; `urlAt(offset)` builds each page's URL). The first page decides whether
 * there is more; after that pages are fetched four at a time, because every page costs the server a full round trip. */
async function paged<T>(urlAt: (offset: number) => string, headers: () => Promise<HeadersInit>): Promise<T[]> {
  const PAGE = 1000, AHEAD = 4
  const page = async (offset: number): Promise<T[]> => {
    const r = await fetch(urlAt(offset), { headers: await headers() })
    if (!r.ok) throw new Error(`Could not load questions (${r.status})`)
    return r.json()
  }
  const out = await page(0)
  if (out.length < PAGE) return out
  for (;;) {
    const pages = await Promise.all(Array.from({ length: AHEAD }, (_, i) => page(out.length + i * PAGE)))
    for (const p of pages) out.push(...p)
    if (pages.some((p) => p.length < PAGE)) return out
  }
}
const anonHeaders = async (): Promise<HeadersInit> => (KEY.startsWith('eyJ') ? { apikey: KEY, Authorization: `Bearer ${KEY}` } : { apikey: KEY }) // new sb_publishable_ keys are apikey-only
/** All rows of a Supabase REST query with the public key. `query` must include an `order`. */
const rows = <T,>(query: string) => paged<T>((o) => `${env.VITE_SUPABASE_URL}/rest/v1/${query}&limit=1000&offset=${o}`, anonHeaders)
const eq = encodeURIComponent

/** Who is reading. Signed-in viewers go through the Worker (/api/content), which knows what they unlocked; guests read the public
 * view `questions_public`, where everything they have not unlocked is a stub (`locked: true`, no stem/options/answer). Set by state.tsx
 * before any content loads; switching clears the cache so an upgrade (trial started, exam bought) refetches. */
let token: (() => Promise<string | null>) | null = null
export function setContentAuth(getToken: (() => Promise<string | null>) | null) { token = getToken; cache.clear() }
/** Forget every loaded chapter/paper: what a viewer may see just changed (bought an exam, trial started), so a chapter fetched
 * as locked stubs must be fetched again. */
export const clearContentCache = () => cache.clear()

type Where = { file: string } | { subject: string; chapter: string } | { id: string } | { ids: string[] }
const publicFilter = (w: Where) => ('file' in w ? `file=eq.${eq(w.file)}` : 'ids' in w ? `id=in.(${w.ids.map((i) => eq(`"${i}"`)).join(',')})` : 'id' in w ? `id=eq.${eq(w.id)}` : `live=eq.true&subject=eq.${eq(w.subject)}&chapter=eq.${eq(w.chapter)}`)
async function questionDocs(w: Where): Promise<Question[]> {
  const t = token
  const got = t
    ? await paged<{ doc: Question }>((o) => `/api/content?${new URLSearchParams({ ...('ids' in w ? { ids: w.ids.join(',') } : w), offset: String(o) })}`, async () => ({ Authorization: `Bearer ${await t()}` }))
    : await rows<{ doc: Question }>(`questions_public?select=doc&${publicFilter(w)}&order=seq`)
  return got.map((r) => r.doc)
}
/** The live overlay for one exam (dates, status, notices), or null when there is none or it cannot be fetched: callers then use the exam file's own timeline.
 * Supabase `exam_live` is the fresh copy (public read, updated by tools/publish_exam_live.py without a deploy); the static /content/live file is the
 * snapshot from the last deploy. Never throws, so a Supabase outage cannot break an exam page. */
export const loadExamLive = (exam: string): Promise<ExamLive | null> => cached(`live:${exam}`, async () => {
  if (SB) {
    try {
      const [row] = await rows<{ doc: ExamLive }>(`exam_live?select=doc&exam=eq.${eq(exam)}&order=exam`)
      if (row) return row.doc
    } catch { /* fall through to the snapshot */ }
  }
  return get<ExamLive>(`live/${exam}.json`).catch(() => null)
})

/** Every exam's live overlay at once, exam id -> overlay: what the home page and the catalog use. The copy shipped with the deploy is the base and Supabase rows
 * (one request) replace it exam by exam, so a half-published table cannot hide an exam. Never throws: nothing loaded is an empty object. */
export const loadAllLive = (): Promise<Record<string, ExamLive>> => cached('live:all', async () => {
  const snapshot = await get<Record<string, ExamLive>>('live/_all.json').catch(() => ({}) as Record<string, ExamLive>)
  if (!SB) return snapshot
  try {
    const r = await rows<{ exam: string; doc: ExamLive }>('exam_live?select=exam,doc&order=exam')
    return { ...snapshot, ...Object.fromEntries(r.map((x) => [x.exam, x.doc])) }
  } catch { return snapshot }
})

/** file -> meta for every paper (a couple hundred small rows, fetched once). */
const metas = () => cached('sb:metas', async () => Object.fromEntries((await rows<{ file: string; meta: Meta }>('papers?select=file,meta&order=file')).map((r) => [r.file, r.meta])))

/** `counts` is not in the file (it is the sum of `counts_by`, see counts.ts): it is rebuilt once, on the cached object. */
export const loadIndex = () => get<ContentIndex>('index.json').then((i) => { i.counts ??= sumCounts(i.counts_by); return i })

/** Loads a content file; each question gets `file` and `meta` attached. */
export async function loadFile(file: string): Promise<ContentFile> {
  const doc = await (SB
    ? cached(`sb:${file}`, async () => ({
        meta: (await metas())[file],
        questions: await questionDocs({ file }),
      }))
    : get<ContentFile>(file))
  for (const q of doc.questions) { q.file = file; q.meta = doc.meta }
  return doc
}

/** Warms the cache for a paper the student is about to open (hover/touch on Start or Retake), so the player does not wait on the network. */
export const prefetchFile = (file: string) => { loadFile(file).catch(() => {}) }

/** All live questions of one chapter across sources (one prebuilt file per chapter). */
export async function loadChapter(subject: string, chapter: string): Promise<Question[]> {
  if (SB) {
    const qs = await cached(`sb:${subject}/${chapter}`, () => questionDocs({ subject, chapter }))
    const m = await metas()
    for (const q of qs) q.meta = m[q.file!]
    return qs
  }
  const doc = await get<{ metas: Record<string, Meta>; questions: Question[] }>(`chapters/${subject}/${chapter}.json`)
  for (const q of doc.questions) q.meta = doc.metas[q.file!]
  return doc.questions
}

/** What a Practice list asks the database for, besides the chapters: the exams being practised, pyq or bank, and subtopics (all optional). */
export interface FeedOpts { exams?: string[]; kind?: Kind; sub?: string[] }
/** A chapter list read a page at a time. `more(n)` gives the next n questions (fewer at the end); `done` is true once nothing is left. */
export interface Feed { readonly done: boolean; more(n: number): Promise<Question[]> }

/** One keyset page of a chapter: the `limit` live questions after `after` (the seq of the last one received), narrowed by `o`, as list rows (no written
 * solution, see list_doc in schema.sql). Signed-in viewers go through the Worker; guests through its edge-cached public route, or straight to the
 * public view where there is no Worker (local dev). Cost does not grow with how deep into the chapter the page is. */
async function chapterPage(subject: string, chapter: string, after: number, limit: number, o: FeedOpts): Promise<{ doc: Question; seq: number }[]> {
  const t = token
  const p = new URLSearchParams({ subject, chapter, after: String(after), limit: String(limit), slim: '1' })
  if (o.sub?.length) p.set('sub', o.sub.join(','))
  if (o.exams?.length) p.set('exams', o.exams.join(','))
  if (o.kind) p.set('kind', o.kind)
  const json = async (r: Response) => { if (!r.ok) throw new Error(`Could not load questions (${r.status})`); return r.json() }
  if (t) return json(await fetch(`/api/content?${p}`, { headers: { Authorization: `Bearer ${await t()}` } }))
  try { return await json(await fetch(`/api/public-content?${p}`)) } catch { /* no Worker here: read the public view directly */ }
  const q = [`select=doc,seq`, `live=eq.true`, `subject=eq.${eq(subject)}`, `chapter=eq.${eq(chapter)}`, `seq=gt.${after}`, `order=seq`, `limit=${limit}`]
  if (o.sub?.length) q.push(`subtopic=in.(${o.sub.map((s) => eq(`"${s}"`)).join(',')})`)
  if (o.exams?.length) q.push(`exams=ov.${eq(`{${o.exams.join(',')}}`)}`)
  if (o.kind) q.push(`file=${o.kind === 'pyq' ? '' : 'not.'}like.pyq/*`)
  return json(await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/questions_public_list?${q.join('&')}`, { headers: await anonHeaders() }))
}

/** The questions of these chapters in order (chapter by chapter), a page at a time. Students work through a list from the top, so the first
 * screen needs the first 50 questions, not the 17,000 a big chapter holds. Static builds (no database) load the files whole and hand out slices. */
export function chapterFeed(chs: { subject: string; chapter: string }[], o: FeedOpts = {}): Feed {
  let ci = 0, after = 0, pos = 0, done = !chs.length, all: Question[] | null = null
  return {
    get done() { return done },
    async more(n) {
      if (!SB) {
        all ??= (await Promise.all(chs.map((c) => loadChapter(c.subject, c.chapter)))).flat()
          .filter((q) => (!o.exams?.length || examsOf(q).some((e) => o.exams!.includes(e))) && (!o.kind || kindOf(q) === o.kind) && (!o.sub?.length || o.sub.includes(q.subtopic)))
        const out = all.slice(pos, pos + n)
        pos += out.length; done = pos >= all.length
        return out
      }
      const out: Question[] = []
      while (out.length < n && !done) {
        const c = chs[ci], want = n - out.length
        const [rows, m] = await Promise.all([chapterPage(c.subject, c.chapter, after, want, o), metas()])
        for (const r of rows) { r.doc.meta = m[r.doc.file!]; out.push(r.doc) }
        if (rows.length < want) { ci++; after = 0; done = ci >= chs.length } else after = rows[rows.length - 1].seq
      }
      return out
    },
  }
}

/** Most ids one request carries (the Worker allows 200; a long list is fetched in parts, in parallel). */
const IDS_PER_REQUEST = 150

/** The questions of a Test series test, by id (any order, ids that no longer exist are simply absent). `chapters` ("subject/chapter") is only
 * used by a build that has no database: it loads those chapter files and picks the ids out of them. */
export async function loadByIds(ids: string[], chapters: string[] = []): Promise<Question[]> {
  if (!SB) {
    const want = new Set(ids)
    return (await Promise.all(chapters.map((c) => loadChapter(c.split('/')[0], c.split('/')[1])))).flat().filter((q) => want.has(q.id))
  }
  const parts = Array.from({ length: Math.ceil(ids.length / IDS_PER_REQUEST) }, (_, i) => ids.slice(i * IDS_PER_REQUEST, (i + 1) * IDS_PER_REQUEST))
  const qs = (await Promise.all(parts.map((p) => cached(`sb:ids:${p.join(',')}`, () => questionDocs({ ids: p }))))).flat()
  const m = await metas()
  for (const q of qs) q.meta = m[q.file!]
  return qs
}
/** The document the mock player runs for a Test series attempt: its stored questions, fetched and placed in the test's sections. */
export async function loadTestDoc(exam: string, run: CustomRun, title: string): Promise<TestDoc> {
  return buildDoc(exam, run, await loadByIds(allQids(run), run.chapters), title)
}
/** An exam's ready-made tests (content/tests/<exam>.json). Exams with none (no question bank yet) give null. */
export const loadTests = (exam: string) => get<TestFile>(`tests/${exam}.json`).catch(() => null)
/** The questions the Test series builder can choose from for one exam, per chapter. */
export const loadPool = (exam: string) => get<PoolFile>(`pool/${exam}.json`).catch(() => ({}) as PoolFile)

/** One question by id (admin reports page). Static shards can't look up by id, so outside Supabase mode this is null. */
export async function loadQuestion(id: string): Promise<Question | null> {
  if (!SB) return null
  const q = (await questionDocs({ id }))[0]
  if (q?.file) q.meta = (await metas())[q.file]
  return q ?? null
}

/** "img/x.png" (content-relative) -> "/content/img/x.png", or the R2 base URL in supabase mode. */
export const contentUrl = (u: string) => (/^img\//.test(u) ? `${SB && IMG ? IMG : '/content'}/${u}` : u)

/** Exams a question counts for: the paper's exam, or the bank item's exam_tags. */
/** Route of a paper's mock. JEE has many papers (shifts) per year, so those carry their own slug. */
export const mockPath = (p: { exam: string; year: number; paper?: string }) => `/mock/${p.exam}/${p.paper ?? p.year}`
/** "2026 · 21 Jan, Shift 1" for multi-paper exams, plain year otherwise. */
export const paperTitle = (p: { year: number; label?: string }) => (p.label && p.label !== String(p.year) ? `${p.year} · ${p.label}` : String(p.year))

export const examsOf = (q: Question) => (q.meta?.exam ? [q.meta.exam] : q.exam_tags ?? [])

/** Short source tag, e.g. "JAM 26", "TIFR 25", "NPTEL". */
export function sourceTag(q: Question): string {
  if (kindOf(q) === 'bank') return 'Bank' // bank questions never reveal where they were scraped from
  const m = q.meta
  if (m?.exam && m.year) return `${({ jam_bt: 'JAM', jam_ph: 'JAM PH', jam_cy: 'JAM CY', jam_ma: 'JAM MA', jam_ms: 'JAM MS', jam_gg: 'JAM GG', jam_en: 'JAM EN', tifr: 'TIFR', gate_xl: 'GATE', gatb: 'GAT-B', jee_main: 'JEE Main', jee_adv: 'JEE Adv', neet_ug: 'NEET UG', neet_pg: 'NEET PG' } as Record<string, string>)[m.exam] ?? m.exam.replace(/_/g, ' ').toUpperCase()} ${String(m.year).slice(-2)}`
  if (q.source_label) return q.source_label.split(' · ')[0]
  return (q.file?.split('/')[1] ?? 'bank').toUpperCase()
}

/** Which section a question belongs to: previous-year papers or the question bank. */
export const kindOf = (q: Question): 'pyq' | 'bank' => (q.file?.startsWith('pyq/') ? 'pyq' : 'bank')

/** Tag shown for a saved bookmark; old bookmarks stored the scrape source (e.g. "EduRev") for bank questions. */
export const bookmarkTag = (b: { file: string; tag: string }) => (b.file?.startsWith('pyq/') ? b.tag : 'Bank')

/** Short licence badge: "Official paper", "CC BY-SA 4.0", "Apache 2.0". */
export function licenseBadge(license = ''): string {
  if (/^official/i.test(license)) return 'Official paper'
  return license.split(/[.(;]/)[0].trim() || 'Original'
}

export function chapterOf(tax: import('./types').Taxonomy, subject: string, chapter: string) {
  const s = tax.subjects.find((x) => x.id === subject)
  return { subject: s, chapter: s?.chapters.find((c) => c.id === chapter) }
}

/** First paragraph of a markdown stem without images/tables, for list rows. */
export const stemPreview = (md: string) =>
  (md.split(/\n\s*\n/)[0] ?? '').replace(/!\[[^\]]*\]\([^)]*\)/g, '[figure]').replace(/^\|.*$/gm, '').trim()
/** Rough plain text, for bookmark labels. */
export const plain = (md: string, n = 90) => {
  const t = stemPreview(md).replace(/\$+([^$]*)\$+/g, '$1').replace(/[*_`\\{}]/g, '').replace(/\s+/g, ' ')
  return t.length > n ? t.slice(0, n - 1) + '…' : t
}
