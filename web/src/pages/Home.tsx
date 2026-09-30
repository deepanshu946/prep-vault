import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useApp, useOwnedExams, useTargets } from '../state'
import { Bar, examSections, shortName } from '../components/ui'
import { chapterOf, mockPath, paperTitle } from '../lib/content'
import { DAY, acc, accCls, ago, clock, latestByQ, pct, weakSubtopics } from '../lib/stats'
import { FREE_MOCKS_PER_EXAM, freeMockFiles } from '../lib/paywall'
import { loadExamInfo, loadExamsCatalog, nextEvent, type ExamInfo } from '../lib/exams'
import type { PaperEntry } from '../lib/types'

const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening' }

/** A rotating showcase of real-feeling questions across exams we actually cover, one shown at random per
 * visit — the point is to advertise the depth of solution we write for every question, not just this one. */
interface Sample { tag: string; meta: string; stem: string; options?: string[]; correct?: number; answer?: string; solution: string }
const SAMPLES: Sample[] = [
  { tag: 'JEE Main · Physics', meta: 'MCQ · 4 marks',
    stem: 'A ball is thrown vertically upward with initial speed 20 m/s. Taking g = 10 m/s², the maximum height reached is:',
    options: ['10 m', '20 m', '30 m', '40 m'], correct: 1,
    solution: 'At maximum height the velocity is zero. Using v² = u² − 2gh with v = 0: h = u²/2g = 20²/(2×10) = 400/20 = 20 m.' },
  { tag: 'JEE Main · Chemistry', meta: 'MCQ · 4 marks',
    stem: 'The number of moles of oxygen atoms in 9 g of water (molar mass 18 g/mol) is:',
    options: ['0.25', '0.5', '1', '2'], correct: 1,
    solution: '9 g ÷ 18 g/mol = 0.5 mol of H₂O. Each H₂O molecule has exactly one oxygen atom, so moles of O atoms = 0.5 × 1 = 0.5.' },
  { tag: 'JEE Advanced · Physics', meta: 'MCQ · 3 marks',
    stem: 'A simple pendulum of length 1 m is taken to a place where g = π² m/s². Its time period is closest to:',
    options: ['1 s', '2 s', '4 s', '0.5 s'], correct: 1,
    solution: 'T = 2π√(L/g). Substituting L = 1 m and g = π² m/s²: T = 2π√(1/π²) = 2π/π = 2 s.' },
  { tag: 'IIT JAM Physics', meta: 'MCQ · 2 marks',
    stem: "The dimensional formula of Planck's constant (h) matches that of:",
    options: ['Energy', 'Power', 'Angular momentum', 'Force'], correct: 2,
    solution: 'h has SI units J·s = kg m² s⁻¹. Angular momentum (mvr) has the same units, kg m² s⁻¹, so the two share a dimensional formula.' },
  { tag: 'IIT JAM Chemistry', meta: 'MCQ · 2 marks',
    stem: 'Among Na, Mg, Al and Si, which has the highest first ionisation energy?',
    options: ['Na', 'Mg', 'Al', 'Si'], correct: 3,
    solution: 'Ionisation energy rises across period 3 with a dip at Al (its lone 3p electron is easier to remove than Mg’s filled 3s²). Among these four, Si has the highest at ≈786 kJ/mol.' },
  { tag: 'IIT JAM Biotechnology', meta: 'NAT · 1 mark',
    stem: 'The nucleotide sequence of one strand is GCTGTAACGATAGCACGC. The GC content (in %) of the double-stranded DNA is ______.',
    answer: '55.56',
    solution: '10 of the 18 bases in this strand are G or C (55.56%). The complementary strand is base-paired A↔T and G↔C, so it has the identical GC content — the duplex average is also 55.56%.' },
  { tag: 'IIT JAM Mathematics', meta: 'MCQ · 1 mark',
    stem: 'The value of lim(x→0) sin(3x)/x is:',
    options: ['1', '3', '0', '∞'], correct: 1,
    solution: 'Using the standard limit lim(x→0) sin(kx)/x = k with k = 3, the limit evaluates to 3.' },
  { tag: 'IIT JAM Mathematical Statistics', meta: 'MCQ · 1 mark',
    stem: 'For one roll of a fair six-sided die, the expected value is:',
    options: ['3', '3.5', '4', '4.5'], correct: 1,
    solution: 'E[X] = (1+2+3+4+5+6)/6 = 21/6 = 3.5, the average of the six equally likely outcomes.' },
  { tag: 'IIT JAM Geology', meta: 'MCQ · 1 mark',
    stem: 'Which mineral is the primary commercial ore of aluminium?',
    options: ['Hematite', 'Bauxite', 'Galena', 'Magnetite'], correct: 1,
    solution: 'Bauxite — a mixture of aluminium hydroxide minerals (gibbsite, boehmite, diaspore) — is refined via the Bayer process into alumina, the main industrial source of aluminium.' },
  { tag: 'IIT JAM Economics', meta: 'MCQ · 2 marks',
    stem: 'If the price elasticity of demand for a good is 2, a 5% rise in price causes approximately what fall in quantity demanded?',
    options: ['2%', '5%', '10%', '20%'], correct: 2,
    solution: 'Elasticity = %ΔQ / %ΔP, so %ΔQ = elasticity × %ΔP = 2 × 5% = 10% fall in quantity demanded.' },
  { tag: 'TIFR GS Biology', meta: 'NAT · 2 marks',
    stem: 'In a dihybrid cross Aa Bb × Aa Bb with independent assortment, the fraction of offspring showing both recessive phenotypes (aabb) is ______.',
    answer: '1/16',
    solution: 'Each gene independently gives a 1/4 chance of the aa or bb genotype in a monohybrid Aa×Aa cross. With independent assortment, P(aabb) = 1/4 × 1/4 = 1/16.' },
  { tag: 'GAT-B', meta: 'MCQ · 1 mark',
    stem: 'Which of the following is NOT a nitrogenous base found in DNA?',
    options: ['Adenine', 'Uracil', 'Cytosine', 'Guanine'], correct: 1,
    solution: 'DNA uses adenine, thymine, cytosine and guanine. Uracil takes thymine’s place in RNA instead, so it is not a DNA base.' },
]

export function Home() {
  const { data, index, setTargets } = useApp()
  const owned = useOwnedExams()
  if (!data || !index) return null
  const hasBought = owned.length > 0
  return hasBought ? <ReturningHome /> : <NewHome data={data} index={index} setTargets={setTargets} />
}

// ============================== new / unentitled visitor ==============================

function NewHome({ data, index, setTargets }: { data: NonNullable<ReturnType<typeof useApp>['data']>; index: NonNullable<ReturnType<typeof useApp>['index']>; setTargets: (t: string[]) => void }) {
  const tax = index.taxonomy
  const picked = data.profile.targets
  // Single-select here: this picker drives "free right now for X" below, so picking a new exam replaces the
  // old pick instead of adding to it (multi-select target lists are a returning-user thing, see ReturningHome).
  const toggle = (e: string) => setTargets(picked.length === 1 && picked[0] === e ? [] : [e])
  const hasContent = (e: string) => index.papers.some((p) => p.exam === e) || Object.values(index.counts[e] ?? {}).some((c) => c.n > 0)
  // prefer a picked exam that actually has content to preview; fall back to any exam that does, so the free-preview
  // section never shows an empty "unlock" card for an exam with nothing built yet
  const focusExam = [...picked, ...Object.keys(tax.exams)].find(hasContent)
  const [catalogCount, setCatalogCount] = useState<number | null>(null)
  useEffect(() => { loadExamsCatalog().then((c) => setCatalogCount(c.exams.length)) }, [])
  // rotates on its own every few seconds — never repeats the one just shown
  const [sample, setSample] = useState(() => SAMPLES[Math.floor(Math.random() * SAMPLES.length)])
  useEffect(() => {
    const t = setInterval(() => {
      setSample((cur) => {
        if (SAMPLES.length < 2) return cur
        let next = cur
        while (next === cur) next = SAMPLES[Math.floor(Math.random() * SAMPLES.length)]
        return next
      })
    }, 3500)
    return () => clearInterval(t)
  }, [])

  const freeMocks = focusExam
    ? [...freeMockFiles(index.papers, focusExam)].map((f) => index.papers.find((p) => p.file === f)).filter((p): p is PaperEntry => !!p)
      .sort((a, b) => (a.date ?? String(a.year)).localeCompare(b.date ?? String(b.year)))
    : []
  const freeQCount = focusExam ? Object.values(index.counts[focusExam] ?? {}).reduce((s, c) => s + c.n, 0) : 0

  return (
    <div>
      <div className="hero-new">
        <div>
          <span className="eyebrow">Free preview, no card needed</span>
          <h1>Practice like it's the real exam.</h1>
          <p className="lede">Past papers, chapter-wise practice and full-length timed mocks for {catalogCount ?? Object.keys(tax.exams).length} competitive exams. Try real questions and a couple of full mocks free — unlock an exam fully when you're ready.</p>
          <div className="hero-cta">
            <Link className="btn primary lg" to="/practice">Start practicing free →</Link>
            <Link className="btn lg" to="/exams">See what's included</Link>
          </div>
          <p className="hero-note">Answers checked against the official key and an independent re-solve. Every question credits its source.</p>
        </div>
        <figure className="specimen" aria-label="Sample question" key={sample.tag + sample.stem}>
          <figcaption><span>{sample.tag}</span><span>{sample.meta}</span></figcaption>
          <p>{sample.stem}</p>
          {sample.options ? (
            <div className="opts">
              {sample.options.map((o, i) => <div key={o} className={`opt ${i === sample.correct ? 'correct' : ''}`}><b>{String.fromCharCode(65 + i)}</b><span>{o}</span></div>)}
            </div>
          ) : (
            <p className="ans"><b>{sample.answer}</b></p>
          )}
          <div className="specimen-sol">
            <b>Solution</b>
            <p>{sample.solution}</p>
          </div>
          <span className="specimen-badge">✓ Every question ships with a solution like this</span>
        </figure>
      </div>

      <div className="card pick-exam pad">
        <h3>Which exam are you preparing for?</h3>
        <p>Pick one or more — we'll tailor practice, syllabus and free mocks to your picks.</p>
        <div className="pick-grid">
          {Object.entries(tax.exams).map(([id, name]) => (
            <button key={id} className={picked.includes(id) ? 'on' : ''} aria-pressed={picked.includes(id)} onClick={() => toggle(id)}><b>{shortName(tax, id)}</b><span>{name}</span></button>
          ))}
        </div>
      </div>

      {focusExam && (
        <>
          <div className="sec-title" style={{ marginTop: 8 }}>Free right now for {shortName(tax, focusExam)}</div>
          <div className="free-row">
            {freeMocks.slice(0, FREE_MOCKS_PER_EXAM).map((p) => (
              <div className="free-card" key={p.file}>
                <div className="row" style={{ gap: 8 }}><span className="pill ok">Free mock</span><span className="yr">{p.year}</span></div>
                <span className="meta">{p.label ? p.label : ''} · {p.count} Q, real timer</span>
                <Link className="btn sm" to={mockPath(p)}>Start mock</Link>
              </div>
            ))}
            {freeQCount > 0 && (
              <div className="free-card">
                <div className="row" style={{ gap: 8 }}><span className="pill ok">Free practice</span><span className="yr">{freeQCount.toLocaleString()}</span></div>
                <span className="meta">chapter-wise questions, a share of every chapter free to try</span>
                <Link className="btn sm" to={`/practice/${focusExam}`}>Practice now</Link>
              </div>
            )}
            <div className="free-card unlock">
              <b>Unlock {shortName(tax, focusExam)} fully</b>
              <span>Every past paper, every chapter, no ads.</span>
              <Link className="btn primary sm" style={{ marginTop: 6 }} to={`/exams/${focusExam}/unlock`}>See pricing</Link>
            </div>
          </div>
        </>
      )}

      <div className="entry3">
        <Link to="/practice"><span className="eyebrow">Practice</span><h3>Question bank by exam</h3><span className="muted" style={{ fontSize: 13.5 }}>Chapter-wise, filterable by subtopic and what you got wrong.</span><span className="go">Choose an exam →</span></Link>
        <Link to="/mocks"><span className="eyebrow">PYQ mock tests</span><h3>Full papers, real timer</h3><span className="muted" style={{ fontSize: 13.5 }}>{index.papers.length} past papers with section tabs and negative marking.</span><span className="go">Pick a paper →</span></Link>
        <Link to="/exams"><span className="eyebrow">Exams</span><h3>Syllabus, pattern &amp; dates</h3><span className="muted" style={{ fontSize: 13.5 }}>Everything about {catalogCount ?? Object.keys(tax.exams).length} competitive exams in one place.</span><span className="go">Browse exams →</span></Link>
      </div>

      <div className="card cov-strip">
        <span className="n">{catalogCount ?? Object.keys(tax.exams).length}</span>
        <span className="muted">exams catalogued, from JEE and NEET to GATE, JAM, CAT and CLAT.</span>
        <Link to="/exams" className="btn sm" style={{ marginLeft: 'auto' }}>Browse all exams →</Link>
      </div>
    </div>
  )
}

// ============================== returning visitor ==============================

const WHATS_NEW_KEY = 'qb:home-paper-counts'

/** Real, honest signal: how many papers were added for the viewer's target exams since their last visit.
 * Never claims a fake "just added" on a first visit — there's nothing to compare against yet. */
function useWhatsNew(index: NonNullable<ReturnType<typeof useApp>['index']> | null, targets: string[]) {
  const [added, setAdded] = useState<{ exam: string; delta: number }[]>([])
  const key = targets.join(',')
  useEffect(() => {
    if (!index) return
    const counts = Object.fromEntries(targets.map((e) => [e, index.papers.filter((p) => p.exam === e).length]))
    let prev: Record<string, number> = {}
    try { prev = JSON.parse(localStorage.getItem(WHATS_NEW_KEY) ?? '{}') } catch { /* ignore */ }
    setAdded(targets.map((e) => ({ exam: e, delta: Math.max(0, counts[e] - (prev[e] ?? counts[e])) })).filter((d) => d.delta > 0))
    try { localStorage.setItem(WHATS_NEW_KEY, JSON.stringify(counts)) } catch { /* private mode: just won't persist */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!index, key])
  return added
}

function useReadiness(targets: string[]) {
  const [infos, setInfos] = useState<Record<string, ExamInfo>>({})
  const key = targets.slice(0, 2).join(',')
  useEffect(() => {
    Promise.all(targets.slice(0, 2).map((e) => loadExamInfo(e).then((info) => [e, info] as const, () => null)))
      .then((rows) => setInfos(Object.fromEntries(rows.filter((r): r is readonly [string, ExamInfo] => !!r))))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return infos
}

function ReturningHome() {
  const { data, index, setTargets } = useApp()
  const targets = useTargets()
  if (!data || !index) return null
  const tax = index.taxonomy, picked = data.profile.targets
  const mine = data.attempts.filter((a) => a.exams.some((e) => targets.includes(e)))
  const latest = latestByQ(mine)
  const lastPr = [...data.attempts].reverse().find((a) => a.mode === 'practice')
  const active = data.mocks.filter((m) => !m.submittedAt).sort((a, b) => b.startedAt - a.startedAt)[0]
  const toggle = (e: string) => setTargets(picked.includes(e) ? picked.filter((x) => x !== e) : [...picked, e])
  const weak = weakSubtopics(mine)
  const whatsNew = useWhatsNew(index, targets)
  const readiness = useReadiness(targets)

  let cont = null
  if (lastPr) {
    const { chapter } = chapterOf(tax, lastPr.subject, lastPr.chapter)
    const key = `${lastPr.subject}/${lastPr.chapter}`
    const ch = [...latest.values()].filter((a) => `${a.subject}/${a.chapter}` === key)
    const total = Math.max(0, ...targets.map((e) => index.counts[e]?.[key]?.n ?? 0))
    const a = acc(ch)
    cont = (
      <div className="card">
        <span className="eyebrow">Practice · {tax.subjects.find((s) => s.id === lastPr.subject)?.name}</span>
        <h3>{chapter?.name ?? lastPr.chapter}</h3>
        <div className="row between muted" style={{ fontSize: 13 }}><span className="mono">{ch.length} / {total} solved</span><span>accuracy <b className={`acc ${accCls(a)}`}>{pct(a)}</b></span></div>
        <Bar v={total ? (100 * ch.length) / total : 0} />
        <div className="row"><Link className="btn primary sm" to={`/practice/${lastPr.subject}/${lastPr.chapter}?status=unsolved`}>Resume</Link><span className="fine">{ago(lastPr.at)}</span></div>
      </div>
    )
  }

  // Today's plan: 3 concrete, real actions — never fabricated copy
  const attemptedFiles = new Set(data.mocks.map((m) => m.file))
  const nextPaper = index.papers.find((p) => targets.includes(p.exam) && !attemptedFiles.has(p.file))
  const weakest = weak[0]
  const plan: { key: string; icon: string; title: string; sub: string; go: string; to: string }[] = []
  if (lastPr) {
    const { chapter } = chapterOf(tax, lastPr.subject, lastPr.chapter)
    const key = `${lastPr.subject}/${lastPr.chapter}`
    const total = Math.max(0, ...targets.map((e) => index.counts[e]?.[key]?.n ?? 0))
    const done = [...latest.values()].filter((a) => `${a.subject}/${a.chapter}` === key).length
    if (total > done) plan.push({ key: 'resume', icon: '1', title: `Finish ${chapter?.name ?? lastPr.chapter}`, sub: `${total - done} questions left`, go: 'Go', to: `/practice/${lastPr.subject}/${lastPr.chapter}?status=unsolved` })
  }
  if (nextPaper) plan.push({ key: 'mock', icon: String(plan.length + 1), title: `Take ${shortName(tax, nextPaper.exam)} ${paperTitle(nextPaper)} mock`, sub: `${nextPaper.count} Q · full paper, real timer`, go: 'Start', to: mockPath(nextPaper) })
  if (weakest) {
    const { chapter } = chapterOf(tax, weakest.subject, weakest.chapter)
    plan.push({ key: 'weak', icon: String(plan.length + 1), title: `Revise ${chapter?.subtopics[weakest.subtopic] ?? weakest.subtopic}`, sub: `your weakest topic · ${pct(weakest.a)} accuracy`, go: 'Revise', to: `/practice/${weakest.subject}/${weakest.chapter}?sub=${weakest.subtopic}&status=wrong` })
  }

  return (
    <div className="home">
      <div className="grid" style={{ gap: 22 }}>
        <div className="hello grid" style={{ gap: 10 }}>
          <h2 className="h-page">{greet()}, {data.profile.name.split(' ')[0]}</h2>
          <span className="eyebrow">Preparing for</span>
          <div className="target">
            {Object.entries(tax.exams).map(([id, name]) => (
              <button key={id} className={`chip ${picked.includes(id) ? 'on' : ''}`} aria-pressed={picked.includes(id)} onClick={() => toggle(id)}>{name}</button>
            ))}
          </div>
          {!picked.length && <p className="fine">Pick one or more exams to filter practice, syllabus and stats. Showing all for now.</p>}
        </div>

        {(cont || active) && (
          <div>
            <div className="sec-title">Continue where you left off</div>
            <div className="cont">
              {cont}
              {active && (
                <div className="card">
                  <span className="eyebrow">Mock in progress</span>
                  <h3>{active.title}</h3>
                  <div className="row between muted" style={{ fontSize: 13 }}>
                    <span className="mono">{Object.keys(active.answers).length} answered</span>
                    <span className="mono">{active.endsAt > Date.now() ? `${clock(active.endsAt - Date.now())} left` : 'time up'}</span>
                  </div>
                  <div className="row"><Link className="btn sm" to={mockPath(active)}>Resume mock</Link><span className="fine">The timer keeps running while you're away</span></div>
                </div>
              )}
            </div>
          </div>
        )}

        <div>
          <div className="sec-title">Today's plan</div>
          {plan.length ? (
            <div className="plan-card card pad">
              {plan.map((p) => (
                <div className="plan-row" key={p.key}><span className="pc-ic">{p.icon}</span><div><b>{p.title}</b><span className="muted">{p.sub}</span></div><Link className="btn sm" to={p.to}>{p.go}</Link></div>
              ))}
            </div>
          ) : <p className="muted">Practise a few chapters and this fills up with what to do next.</p>}
        </div>

        <div className="readywrap">
          <div className="card pad ready-card">
            <div className="sec-title" style={{ marginBottom: 0 }}>Exam readiness</div>
            {targets.slice(0, 2).map((e) => {
              const info = readiness[e]
              const next = nextEvent(info)
              const days = next ? Math.max(0, Math.ceil((Date.parse(next.date) - Date.now()) / DAY)) : null
              const secs = examSections(tax, e)
              const totalCh = secs.reduce((s, sec) => s + sec.chapters.length, 0)
              const doneCh = new Set(data.attempts.filter((a) => a.exams.includes(e)).map((a) => `${a.subject}/${a.chapter}`)).size
              const covPct = totalCh ? Math.round((100 * doneCh) / totalCh) : 0
              return (
                <div key={e}>
                  <div className="ready-row"><b>{shortName(tax, e)}</b>{days != null && <span className="mono cd">{days} day{days === 1 ? '' : 's'} to go</span>}</div>
                  <div className="muted" style={{ fontSize: 12, margin: '2px 0 6px' }}>{next ? `${next.label} · ${next.date}` : 'Exam date not published yet'}</div>
                  <Bar v={covPct} />
                  <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>{covPct}% of syllabus attempted at least once</div>
                </div>
              )
            })}
            {!targets.length && <p className="muted">Pick your exams to see readiness here.</p>}
          </div>
          <div className="card pad">
            <div className="sec-title">What's new for you</div>
            {whatsNew.length ? (
              <div className="feed">
                {whatsNew.map((w) => <div key={w.exam}><span className="when">New</span><span><b>{w.delta}</b> new paper{w.delta === 1 ? '' : 's'} added for {shortName(tax, w.exam)}</span></div>)}
              </div>
            ) : <p className="muted">You're all caught up — nothing new since your last visit.</p>}
          </div>
        </div>

        <div className="entry3">
          <Link to="/practice"><span className="eyebrow">Practice</span><h3>Question bank by exam</h3><span className="muted" style={{ fontSize: 14 }}>Each exam's syllabus, section by section: {targets.map((e) => shortName(tax, e)).join(', ')}.</span><span className="go">Choose an exam →</span></Link>
          <Link to="/mocks"><span className="eyebrow">PYQ mock tests</span><h3>Full papers, real timer</h3><span className="muted" style={{ fontSize: 14 }}>{index.papers.length} past papers with section tabs, palette and each exam's negative marking.</span><span className="go">Pick a paper →</span></Link>
          <Link to="/exams"><span className="eyebrow">Exams</span><h3>Syllabus, pattern &amp; dates</h3><span className="muted" style={{ fontSize: 14 }}>Everything about your exams, in one place.</span><span className="go">Browse exams →</span></Link>
        </div>
      </div>

      <aside className="grid" style={{ alignContent: 'start' }}>
        <div className="card pad">
          <div className="sec-title">Revise today <Link to="/dashboard">All weak topics</Link></div>
          <div className="side-list">
            {weak.slice(0, 4).map((w) => (
              <div key={w.k}><Link to={`/practice/${w.subject}/${w.chapter}?sub=${w.subtopic}`}>{chapterOf(tax, w.subject, w.chapter).chapter?.subtopics[w.subtopic] ?? w.subtopic}</Link><span className={`acc ${accCls(w.a)}`}>{pct(w.a)}</span></div>
            ))}
            {!weak.length && <div className="muted">Nothing weak yet — practise a few chapters and weak subtopics show up here.</div>}
          </div>
        </div>
        <div className="card pad">
          <div className="sec-title">Bookmarked <Link to="/dashboard">{data.bookmarks.length}</Link></div>
          <div className="side-list" style={{ fontSize: 13.5 }}>
            {data.bookmarks.slice(-4).reverse().map((b) => (
              <div key={b.qid}><Link to={`/practice/${b.subject}/${b.chapter}?q=${encodeURIComponent(b.qid)}`} className="clamp1">{b.label}</Link><span className="pill">{b.tag}</span></div>
            ))}
            {!data.bookmarks.length && <div className="muted">Bookmark questions with the ribbon icon.</div>}
          </div>
        </div>
      </aside>
    </div>
  )
}
