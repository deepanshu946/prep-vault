import { afterEach, describe, expect, it, vi } from 'vitest'

// A tiny PostgREST stand-in: eq. filters, order=seq, limit/offset, and the 1000-row cap real Supabase enforces.
const meta = { source: 'Paper A', exam: 'jam_bt', year: 2023 }
const mk = (i: number, o: object = {}) => ({ id: `q${i}`, seq: i, file: 'pyq/jam_bt/2023.json', subject: 'bio', chapter: 'genetics', live: true, ...o })
const ROWS = [...Array.from({ length: 2500 }, (_, i) => mk(i)), mk(2500, { live: false, dropped: true })]
const PAPERS = [{ file: 'pyq/jam_bt/2023.json', meta }]
let calls: string[] = []

function fakeFetch(url: string) {
  calls.push(url)
  const u = new URL(url, 'https://site.test')
  const t = u.pathname.split('/').pop()!
  let out: any[] = t === 'papers' ? PAPERS : ROWS.map((r) => ({ doc: r, ...r }))
  for (const [k, v] of u.searchParams) if (v.startsWith('eq.')) out = out.filter((r) => String(r[k]) === v.slice(3))
  const off = Number(u.searchParams.get('offset') ?? 0)
  out = out.slice(off, off + Math.min(1000, Number(u.searchParams.get('limit') ?? 1000)))
  return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(out.map((r) => (t === 'papers' ? r : { doc: r.doc }))) })
}

async function load() {
  vi.resetModules()
  vi.stubEnv('VITE_CONTENT_SOURCE', 'supabase')
  vi.stubEnv('VITE_SUPABASE_URL', 'https://x.supabase.co')
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'anon')
  vi.stubEnv('VITE_IMG_BASE', 'https://img.example.com/')
  vi.stubGlobal('fetch', vi.fn(fakeFetch))
  calls = []
  return import('./content')
}
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

describe('supabase content source', () => {
  it('loadChapter pages past 1000 rows, keeps only live questions in order, attaches meta', async () => {
    const { loadChapter } = await load()
    const qs = await loadChapter('bio', 'genetics')
    expect(qs).toHaveLength(2500)
    expect(qs.map((q) => q.id)).toEqual(Array.from({ length: 2500 }, (_, i) => `q${i}`))
    expect(qs[0].meta).toEqual(meta)
    expect(calls.filter((c) => c.includes('/questions_public?'))).toHaveLength(5) // first page, then a window of four (the last two come back empty)
    await loadChapter('bio', 'genetics') // cached
    expect(calls.filter((c) => c.includes('/questions_public?'))).toHaveLength(5)
  })

  it('guests read the public view; signed-in viewers go through the Worker with their token', async () => {
    const { loadChapter, setContentAuth } = await load()
    await loadChapter('bio', 'genetics')
    expect(calls.every((c) => !c.includes('/api/content'))).toBe(true)
    setContentAuth(async () => 'tok') // also clears the cache, so this refetches
    calls = []
    await loadChapter('bio', 'genetics')
    expect(calls.filter((c) => c.startsWith('/api/content?subject=bio&chapter=genetics&offset='))).toHaveLength(5)
    expect(calls.some((c) => c.includes('/questions_public?'))).toBe(false)
    const worker = vi.mocked(fetch).mock.calls.filter(([u]) => String(u).startsWith('/api/content'))
    expect(worker).toHaveLength(5)
    expect(worker.every(([, init]) => (init?.headers as Record<string, string>).Authorization === 'Bearer tok')).toBe(true)
  })

  it('clearContentCache makes the next load fetch again (after buying, chapters fetched as locked must be re-fetched)', async () => {
    const { loadChapter, clearContentCache } = await load()
    await loadChapter('bio', 'genetics')
    const first = calls.filter((c) => c.includes('/questions_public?')).length
    await loadChapter('bio', 'genetics') // cached: no new request
    expect(calls.filter((c) => c.includes('/questions_public?')).length).toBe(first)
    clearContentCache()
    await loadChapter('bio', 'genetics')
    expect(calls.filter((c) => c.includes('/questions_public?')).length).toBe(first * 2)
  })

  it('loadFile returns every question of the paper including dropped ones', async () => {
    const { loadFile } = await load()
    const doc = await loadFile('pyq/jam_bt/2023.json')
    expect(doc.questions).toHaveLength(2501)
    expect(doc.questions[2500].dropped).toBe(true)
    expect(doc.meta).toEqual(meta)
    expect(doc.questions[0].file).toBe('pyq/jam_bt/2023.json')
  })

  it('contentUrl points images at the R2 base, leaves absolute URLs alone', async () => {
    const { contentUrl } = await load()
    expect(contentUrl('img/jee_main/a/q01.png')).toBe('https://img.example.com/img/jee_main/a/q01.png')
    expect(contentUrl('https://e.com/x.png')).toBe('https://e.com/x.png')
  })
})

// ---- chapterFeed: keyset pages, narrowed by exam/kind/subtopic ----
// Chapter c1 has 130 live questions (seq 1..130, every 5th is a bank item of file bank/x/a.json, subtopic alternates a/b), c2 has 25.
const FEED_ROWS = [
  ...Array.from({ length: 130 }, (_, i) => ({ id: `a${i + 1}`, seq: i + 1, subject: 's', chapter: 'c1', subtopic: i % 2 ? 'b' : 'a', exams: ['jam_bt'], file: (i + 1) % 5 ? 'pyq/jam_bt/2023.json' : 'bank/x/a.json', live: true })),
  ...Array.from({ length: 25 }, (_, i) => ({ id: `b${i + 1}`, seq: 1000 + i, subject: 's', chapter: 'c2', subtopic: 'a', exams: ['jam_bt'], file: 'pyq/jam_bt/2023.json', live: true })),
]
let failWorker = false
function feedFetch(url: string) {
  calls.push(url)
  const u = new URL(url, 'https://site.test'), p = u.searchParams
  if (u.pathname.endsWith('/papers')) return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(PAPERS) })
  if (u.pathname === '/api/public-content' && failWorker) return Promise.resolve({ ok: false, status: 404, json: () => Promise.reject(new Error('html')) })
  const direct = u.pathname.endsWith('/questions_public_list')
  const after = Number(direct ? p.get('seq')!.slice(3) : p.get('after')), limit = Number(p.get('limit'))
  const sub = direct ? (p.get('subtopic')?.match(/"([^"]+)"/g) ?? []).map((s) => s.slice(1, -1)) : (p.get('sub') ?? '').split(',').filter(Boolean)
  const exams = (direct ? (p.get('exams') ?? '').replace(/[{}]/g, '').slice(3) : (p.get('exams') ?? '')).split(',').filter(Boolean)
  const kind = direct ? (p.get('file') === 'like.pyq/*' ? 'pyq' : p.get('file') ? 'bank' : '') : p.get('kind')
  const subject = direct ? p.get('subject')!.slice(3) : p.get('subject'), chapter = direct ? p.get('chapter')!.slice(3) : p.get('chapter')
  const out = FEED_ROWS.filter((r) => r.subject === subject && r.chapter === chapter && r.seq > after && (!sub.length || sub.includes(r.subtopic)) && (!exams.length || exams.some((e) => r.exams.includes(e))) && (!kind || r.file.startsWith('pyq/') === (kind === 'pyq')))
    .slice(0, limit).map((r) => ({ doc: r, seq: r.seq }))
  return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(out) })
}
async function loadFeed() {
  const m = await load()
  vi.stubGlobal('fetch', vi.fn(feedFetch))
  failWorker = false
  return m
}

describe('chapterFeed', () => {
  it('reads a chapter a page at a time by cursor (never offset), then moves on to the next chapter', async () => {
    const { chapterFeed } = await loadFeed()
    const feed = chapterFeed([{ subject: 's', chapter: 'c1' }, { subject: 's', chapter: 'c2' }])
    const sizes: number[] = []
    for (let i = 0; i < 10 && !feed.done; i++) sizes.push((await feed.more(50)).length)
    expect(sizes).toEqual([50, 50, 50, 5]) // 130 + 25 questions
    const pages = calls.filter((c) => c.startsWith('/api/public-content?'))
    expect(pages.map((c) => new URL(c, 'https://x').searchParams.get('after'))).toEqual(['0', '50', '100', '0', '1019']) // c1 pages, then c2 from its start and from the last seq received (1019)
    expect(pages.every((c) => !c.includes('offset') && c.includes('slim=1'))).toBe(true)
  })

  it('keeps order and attaches the paper meta to every question', async () => {
    const { chapterFeed } = await loadFeed()
    const qs = await chapterFeed([{ subject: 's', chapter: 'c1' }]).more(20)
    expect(qs.map((q) => q.id)).toEqual(Array.from({ length: 20 }, (_, i) => `a${i + 1}`))
    expect(qs.filter((q) => q.file === 'pyq/jam_bt/2023.json').every((q) => q.meta === meta)).toBe(true)
  })

  it('narrows by kind, exam and subtopic on the server', async () => {
    const { chapterFeed } = await loadFeed()
    expect((await chapterFeed([{ subject: 's', chapter: 'c1' }], { kind: 'bank' }).more(500)).map((q) => q.id)).toEqual(Array.from({ length: 26 }, (_, i) => `a${(i + 1) * 5}`))
    expect(await chapterFeed([{ subject: 's', chapter: 'c1' }], { exams: ['neet_ug'] }).more(500)).toEqual([])
    const subs = await chapterFeed([{ subject: 's', chapter: 'c1' }], { sub: ['b'] }).more(500)
    expect(subs).toHaveLength(65)
    expect(subs.every((q) => q.subtopic === 'b')).toBe(true)
  })

  it('signed-in viewers use the Worker with their token; guests fall back to the public view when the Worker route is missing', async () => {
    const { chapterFeed, setContentAuth } = await loadFeed()
    setContentAuth(async () => 'tok')
    await chapterFeed([{ subject: 's', chapter: 'c1' }]).more(10)
    const signed = vi.mocked(fetch).mock.calls.find(([u]) => String(u).startsWith('/api/content?'))!
    expect((signed[1]?.headers as Record<string, string>).Authorization).toBe('Bearer tok')
    setContentAuth(null)
    failWorker = true
    calls = []
    const qs = await chapterFeed([{ subject: 's', chapter: 'c1' }], { kind: 'pyq', exams: ['jam_bt'], sub: ['a'] }).more(10)
    expect(calls.some((c) => c.includes('/rest/v1/questions_public_list?'))).toBe(true)
    expect(qs).toHaveLength(10)
    expect(qs.every((q) => q.subtopic === 'a' && q.file!.startsWith('pyq/'))).toBe(true)
  })
})
