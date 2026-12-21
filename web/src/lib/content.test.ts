import { afterEach, describe, expect, it, vi } from 'vitest'

const meta = { source: 'Paper A', exam: 'jam_bt', year: 2023 }
const mk = (i: number, o: object = {}) => ({ id: `q${i}`, seq: i, file: 'pyq/jam_bt/2023.json', subject: 'bio', chapter: 'genetics', live: true, ...o })
const ROWS = [...Array.from({ length: 2500 }, (_, i) => mk(i)), mk(2500, { live: false, dropped: true })]
const PAPERS = [{ file: 'pyq/jam_bt/2023.json', meta }]
let calls: string[] = []

function fakeFetch(url: string) {
  calls.push(url)
  const u = new URL(url, 'https://site.test')
  if (u.pathname === '/api/papers') return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(PAPERS) })
  const p = u.searchParams
  let out = ROWS.slice()
  if (p.get('file')) out = out.filter((r) => r.file === p.get('file'))
  else if (p.get('subject') && p.get('chapter')) out = out.filter((r) => r.live && r.subject === p.get('subject') && r.chapter === p.get('chapter'))
  const off = Number(p.get('offset') ?? 0)
  out = out.slice(off, off + Math.min(1000, Number(p.get('limit') ?? 1000)))
  return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(out.map((r) => ({ doc: r, seq: r.seq }))) })
}

async function load() {
  vi.resetModules()
  vi.stubEnv('VITE_CONTENT_SOURCE', 'supabase')
  vi.stubEnv('VITE_IMG_BASE', 'https://img.example.com/')
  vi.stubGlobal('fetch', vi.fn(fakeFetch))
  calls = []
  return import('./content')
}
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

describe('db content source', () => {
  it('loadChapter pages past 1000 rows, keeps only live questions in order, attaches meta', async () => {
    const { loadChapter } = await load()
    const qs = await loadChapter('bio', 'genetics')
    expect(qs).toHaveLength(2500)
    expect(qs.map((q) => q.id)).toEqual(Array.from({ length: 2500 }, (_, i) => `q${i}`))
    expect(qs[0].meta).toEqual(meta)
    expect(calls.filter((c) => c.startsWith('/api/public-content?'))).toHaveLength(5)
    await loadChapter('bio', 'genetics')
    expect(calls.filter((c) => c.startsWith('/api/public-content?'))).toHaveLength(5)
  })

  it('guests read /api/public-content; signed-in viewers go through /api/content with their token', async () => {
    const { loadChapter, setContentAuth } = await load()
    await loadChapter('bio', 'genetics')
    expect(calls.every((c) => !c.includes('/api/content'))).toBe(true)
    setContentAuth(async () => 'tok')
    calls = []
    await loadChapter('bio', 'genetics')
    expect(calls.filter((c) => c.startsWith('/api/content?subject=bio&chapter=genetics&offset='))).toHaveLength(5)
    expect(calls.some((c) => c.includes('/api/public-content'))).toBe(false)
    const worker = vi.mocked(fetch).mock.calls.filter(([u]) => String(u).startsWith('/api/content'))
    expect(worker).toHaveLength(5)
    expect(worker.every(([, init]) => (init?.headers as Record<string, string>).Authorization === 'Bearer tok')).toBe(true)
  })

  it('clearContentCache makes the next load fetch again', async () => {
    const { loadChapter, clearContentCache } = await load()
    await loadChapter('bio', 'genetics')
    const first = calls.filter((c) => c.startsWith('/api/public-content?')).length
    await loadChapter('bio', 'genetics')
    expect(calls.filter((c) => c.startsWith('/api/public-content?')).length).toBe(first)
    clearContentCache()
    await loadChapter('bio', 'genetics')
    expect(calls.filter((c) => c.startsWith('/api/public-content?')).length).toBe(first * 2)
  })

  it('loadFile returns every question of the paper including dropped ones', async () => {
    const { loadFile } = await load()
    const doc = await loadFile('pyq/jam_bt/2023.json')
    expect(doc.questions).toHaveLength(2501)
    expect(doc.questions[2500].dropped).toBe(true)
    expect(doc.meta).toEqual(meta)
    expect(doc.questions[0].file).toBe('pyq/jam_bt/2023.json')
  })

  it('contentUrl points images at the CDN base, leaves absolute URLs alone', async () => {
    const { contentUrl } = await load()
    expect(contentUrl('img/jee_main/a/q01.png')).toBe('https://img.example.com/img/jee_main/a/q01.png')
    expect(contentUrl('https://e.com/x.png')).toBe('https://e.com/x.png')
  })
})

const FEED_ROWS = [
  ...Array.from({ length: 130 }, (_, i) => ({ id: `a${i + 1}`, seq: i + 1, subject: 's', chapter: 'c1', subtopic: i % 2 ? 'b' : 'a', exams: ['jam_bt'], file: (i + 1) % 5 ? 'pyq/jam_bt/2023.json' : 'bank/x/a.json', live: true })),
  ...Array.from({ length: 25 }, (_, i) => ({ id: `b${i + 1}`, seq: 1000 + i, subject: 's', chapter: 'c2', subtopic: 'a', exams: ['jam_bt'], file: 'pyq/jam_bt/2023.json', live: true })),
]
function feedFetch(url: string) {
  calls.push(url)
  const u = new URL(url, 'https://site.test'), p = u.searchParams
  if (u.pathname === '/api/papers') return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(PAPERS) })
  const after = p.has('after') ? Number(p.get('after')) : -1, limit = Number(p.get('limit'))
  const sub = (p.get('sub') ?? '').split(',').filter(Boolean)
  const exams = (p.get('exams') ?? '').split(',').filter(Boolean)
  const kind = p.get('kind')
  const subject = p.get('subject'), chapter = p.get('chapter')
  const out = FEED_ROWS.filter((r) => r.subject === subject && r.chapter === chapter && r.seq > after && (!sub.length || sub.includes(r.subtopic)) && (!exams.length || exams.some((e) => r.exams.includes(e))) && (!kind || r.file.startsWith('pyq/') === (kind === 'pyq')))
    .slice(0, limit).map((r) => ({ doc: r, seq: r.seq }))
  return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(out) })
}
async function loadFeed() {
  const m = await load()
  vi.stubGlobal('fetch', vi.fn(feedFetch))
  return m
}

describe('chapterFeed', () => {
  it('reads a chapter a page at a time by cursor (never offset), then moves on to the next chapter', async () => {
    const { chapterFeed } = await loadFeed()
    const feed = chapterFeed([{ subject: 's', chapter: 'c1' }, { subject: 's', chapter: 'c2' }])
    const sizes: number[] = []
    for (let i = 0; i < 10 && !feed.done; i++) sizes.push((await feed.more(50)).length)
    expect(sizes).toEqual([50, 50, 50, 5])
    const pages = calls.filter((c) => c.startsWith('/api/public-content?'))
    expect(pages.map((c) => new URL(c, 'https://x').searchParams.get('after'))).toEqual([null, '50', '100', null, '1019'])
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

  it('signed-in viewers use /api/content with their token; guests use /api/public-content', async () => {
    const { chapterFeed, setContentAuth } = await loadFeed()
    setContentAuth(async () => 'tok')
    await chapterFeed([{ subject: 's', chapter: 'c1' }]).more(10)
    const signed = vi.mocked(fetch).mock.calls.find(([u]) => String(u).startsWith('/api/content?'))!
    expect((signed[1]?.headers as Record<string, string>).Authorization).toBe('Bearer tok')
    setContentAuth(null)
    calls = []
    const qs = await chapterFeed([{ subject: 's', chapter: 'c1' }], { kind: 'pyq', exams: ['jam_bt'], sub: ['a'] }).more(10)
    expect(calls.some((c) => c.startsWith('/api/public-content?'))).toBe(true)
    expect(qs).toHaveLength(10)
    expect(qs.every((q) => q.subtopic === 'a' && q.file!.startsWith('pyq/'))).toBe(true)
  })
})

describe('subjectLabel', () => {
  const tax = {
    exams: { rrb_group_d: 'RRB Group D', rpf_constable: 'RPF Constable', rrb_je: 'RRB JE', jee_main: 'JEE Main', ssc_cgl: 'SSC CGL' },
    subjects: [
      { id: 'ssc-qa', name: 'SSC Quantitative Aptitude', chapters: [] },
      { id: 'ssc-gs', name: 'SSC General Awareness', chapters: [] },
      { id: 'ssc-ce', name: 'SSC JE Civil Engineering', chapters: [] },
      { id: 'physics', name: 'Physics', chapters: [] },
    ],
    exam_syllabus: {
      rrb_group_d: {
        short: 'RRB Group D',
        sections: [
          { id: 'sci', name: 'General Science', chapters: ['ssc-gs/physics', 'ssc-gs/chemistry'] },
          { id: 'qa', name: 'Mathematics', chapters: ['ssc-qa/percentage'] },
          { id: 'ga', name: 'General Awareness and Current Affairs', chapters: ['ssc-gs/polity'] },
        ],
      },
      rpf_constable: {
        short: 'RPF Constable',
        sections: [
          { id: 'qa', name: 'Arithmetic', chapters: ['ssc-qa/percentage'] },
        ],
      },
      rrb_je: {
        short: 'RRB JE',
        sections: [
          { id: 'ce', name: 'Civil Engineering', chapters: ['ssc-ce/surveying'] },
        ],
      },
    },
  } as unknown as import('./types').Taxonomy

  it('resolves exam-specific section names for shared ssc-* subjects', async () => {
    const { subjectLabel } = await load()
    expect(subjectLabel(tax, 'rrb_group_d', 'ssc-qa')).toBe('Mathematics')
    expect(subjectLabel(tax, 'rrb_group_d', 'ssc-gs', 'physics')).toBe('General Science')
    expect(subjectLabel(tax, 'rrb_group_d', 'ssc-gs')).toBe('General Science & General Awareness and Current Affairs')
    expect(subjectLabel(tax, 'rpf_constable', 'ssc-qa')).toBe('Arithmetic')
    expect(subjectLabel(tax, 'rrb_je', 'ssc-ce')).toBe('Civil Engineering')
    expect(subjectLabel(tax, 'jee_main', 'physics')).toBe('Physics')
  })
})

describe('stale /api/papers cache busting', () => {
  it('re-fetches /api/papers with a cache-buster when a newly published paper file is missing', async () => {
    vi.resetModules()
    vi.stubEnv('VITE_CONTENT_SOURCE', 'db')
    const seen: string[] = []
    const gateMeta = { source: 'GATE IN 2024', exam: 'gate_in', year: 2024 }
    const gateQ = { id: 'gate_in-2024-q01', seq: 1, file: 'pyq/gate_in/2024.json', subject: 'in', chapter: 'gi-engineering-mathematics', subtopic: 'calculus', live: true }
    vi.stubGlobal('fetch', vi.fn((url: string) => {
      seen.push(url)
      const u = new URL(url, 'https://site.test')
      if (u.pathname === '/api/papers') {
        const rows = u.searchParams.get('v')?.startsWith('r')
          ? [{ file: 'pyq/gate_in/2024.json', meta: gateMeta }]
          : []
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(rows) })
      }
      if (u.pathname === '/api/public-content') {
        return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve([{ doc: gateQ, seq: 1 }]) })
      }
      return Promise.reject(new Error(`unexpected ${url}`))
    }))
    const { chapterFeed, examsOf, kindOf } = await import('./content')
    const qs = await chapterFeed([{ subject: 'in', chapter: 'gi-engineering-mathematics' }], { exams: ['gate_in'], kind: 'pyq' }).more(50)
    expect(qs).toHaveLength(1)
    expect(qs[0].meta).toEqual(gateMeta)
    expect(examsOf(qs[0])).toEqual(['gate_in'])
    expect(kindOf(qs[0])).toBe('pyq')
    expect(seen.some((u) => u.startsWith('/api/papers?v=r'))).toBe(true)
  })
})

describe('hydrateIndex', () => {
  it('expands compact ch_keys/cn into chapter_n and computes counts from counts_by', async () => {
    const { hydrateIndex } = await load()
    const raw: any = {
      taxonomy: { exams: { gate_xl: 'GATE XL' }, subjects: [] },
      ch_keys: ['bio/genetics', 'chem/kinetics'],
      papers: [{ file: 'pyq/gate_xl/2024.json', group: 'pyq', name: 'GATE XL 2024', count: 15, exam: 'gate_xl', year: 2024, total_marks: 100, negative_fraction: {}, sections: [], cn: [0, 10, 1, 5] }],
      bank: [],
      counts_by: {
        pyq: { gate_xl: { 'bio/genetics': { n: 10, sub: { mendel: 10 } } } },
        bank: { gate_xl: { 'bio/genetics': { n: 4, sub: { mendel: 4 } } } },
      },
    }
    const hydrated = hydrateIndex(raw)
    expect(hydrated.papers[0].chapter_n).toEqual({ 'bio/genetics': 10, 'chem/kinetics': 5 })
    expect(hydrated.papers[0].cn).toBeUndefined()
    expect(hydrated.counts.gate_xl['bio/genetics'].n).toBe(14)
    expect(hydrateIndex(hydrated).papers[0].chapter_n).toEqual({ 'bio/genetics': 10, 'chem/kinetics': 5 })
  })

  it('preserves pre-expanded chapter_n when ch_keys/cn are absent', async () => {
    const { hydrateIndex } = await load()
    const raw: any = {
      taxonomy: { exams: { gate_xl: 'GATE XL' }, subjects: [] },
      papers: [{ file: 'pyq/gate_xl/2024.json', group: 'pyq', name: 'GATE XL 2024', count: 5, exam: 'gate_xl', year: 2024, total_marks: 100, negative_fraction: {}, sections: [], chapter_n: { 'bio/genetics': 5 } }],
      bank: [],
      counts_by: { pyq: {}, bank: {} },
    }
    const hydrated = hydrateIndex(raw)
    expect(hydrated.papers[0].chapter_n).toEqual({ 'bio/genetics': 5 })
    expect(hydrated.counts).toEqual({})
  })
})
