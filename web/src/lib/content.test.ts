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
