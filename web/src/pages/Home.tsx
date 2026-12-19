import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useActiveExam, useApp, useFocus, useOwnedExams } from '../state'
import { openPicker } from '../components/ExamPicker'
import { ComingUp } from '../components/ComingUp'
import { GoalCard, RevisionCard } from '../components/StudyCards'
import { Empty } from '../components/Illustrations'
import { BookmarksCard } from '../components/BookmarksCard'
import { CutoffCard, DatesCard, MostAskedCard } from '../components/HomeExam'
import { Bar, examSections, shortName, Loading } from '../components/ui'
import { chapterOf, mockPath, paperTitle, subjectLabel } from '../lib/content'
import { DAY, acc, accCls, ago, clock, latestByQ, pct, streak, weakSubtopics } from '../lib/stats'
import { FREE_MOCKS_PER_EXAM, UNLOCK_PRICE_INR, freeMockFiles, onTrial, trialDaysLeft } from '../lib/paywall'
import { examPhase, loadExamInfo, loadExamsCatalog, nextEvent, type ExamInfo } from '../lib/exams'
import { PHASE } from '../lib/examView'
import { arrangePlan, liveChanges, snapOf, spotlight, type LiveChange, type PlanRow } from '../lib/examSpotlight'
import { useAllLive, useExamLive } from '../lib/useExamLive'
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
  const { data, index } = useApp()
  const focus = useFocus()
  if (!data || !index) return <Loading what="Loading" />
  return focus.length ? <FocusHome /> : <NewHome index={index} />
}

// ============================== nobody has picked an exam yet ==============================

function NewHome({ index }: { index: NonNullable<ReturnType<typeof useApp>['index']> }) {
  const { user } = useApp()
  const tax = index.taxonomy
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
  const signedIn = !!user && !user.local

  return (
    <div>
      <div className="hero-new">
        <div>
          <span className="eyebrow">Free preview, no card needed</span>
          <h1>Practice like it's the real exam.</h1>
          <p className="lede">Past papers, chapter-wise practice and full-length timed mocks for {catalogCount ?? Object.keys(tax.exams).length} competitive exams. Try real questions and a couple of full mocks free — unlock an exam fully when you're ready.</p>
          <div className="hero-cta">
            <button className="btn primary lg" onClick={openPicker}>Pick your exam</button>
            <Link className="btn lg" to="/practice">Start practicing free</Link>
          </div>
          <p className="hero-note">Answers checked against the official key and an independent re-solve. Every question credits its source.</p>
        </div>
        {/* every sample shares one grid cell, so the box is always as tall as the tallest and swapping never reflows the page */}
        <div className="specimen-stack">
          {SAMPLES.map((s) => (
            <figure className={s === sample ? 'specimen on' : 'specimen'} aria-label="Sample question" aria-hidden={s !== sample} key={s.tag + s.stem}>
              <figcaption><span>{s.tag}</span><span>{s.meta}</span></figcaption>
              <p>{s.stem}</p>
              {s.options ? (
                <div className="opts">
                  {s.options.map((o, i) => <div key={o} className={`opt ${i === s.correct ? 'correct' : ''}`}><b>{String.fromCharCode(65 + i)}</b><span>{o}</span></div>)}
                </div>
              ) : (
                <p className="ans"><b>{s.answer}</b></p>
              )}
              <div className="specimen-sol">
                <b>Solution</b>
                <p>{s.solution}</p>
              </div>
              <span className="specimen-badge">✓ Every question ships with a solution like this</span>
            </figure>
          ))}
        </div>
      </div>

      <div className="vhome">
      <section id="find-exam" className="find-exam">
        <div className="page-head">
          <span className="eyebrow">Your exam</span>
          <h2>Which exam are you preparing for?</h2>
          <p>{signedIn ? "Add your exam and the whole site follows it: practice, mocks and your dashboard. Your free trial covers every exam, so you can add more than one." : "Browse by field, add your exam and the site is built around it. Try free questions and mocks before you pay anything."}</p>
        </div>
        <div className="card pad pick-cta">
          <div className="pick-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16v11H4zM9 20h6M12 16v4" /><path d="M8 9.5l2.5 2.5L16 8" /></svg></div>
          <div><b>Choose from {catalogCount ?? Object.keys(tax.exams).length} exams</b><p className="muted">Engineering, medical, law, banking, SSC, defence and more. Every exam's syllabus and dates are on its <Link to="/exams">exam page</Link>.</p></div>
          <button className="btn primary" onClick={openPicker}>Pick your exam</button>
        </div>
      </section>
      <ComingUp />
      </div>
    </div>
  )
}

/** What this viewer has right now for one exam, and what's free if they have nothing: drives the "keep it" nudge on FocusHome. */
function AccessCard({ exam, index }: { exam: string; index: NonNullable<ReturnType<typeof useApp>['index']> }) {
  const { access } = useApp()
  const owned = useOwnedExams()
  const tax = index.taxonomy, name = shortName(tax, exam)
  if (owned.includes(exam)) return null
  const trial = !!access && onTrial(access)
  const freeMocks = [...freeMockFiles(index.papers, exam)].map((f) => index.papers.find((p) => p.file === f)).filter((p): p is PaperEntry => !!p)
    .sort((a, b) => (a.date ?? String(a.year)).localeCompare(b.date ?? String(b.year)))
  const freeQCount = Object.values(index.counts[exam] ?? {}).reduce((s, c) => s + c.n, 0)
  return (
    <div>
      <div className="sec-title">{trial ? `Your free trial · ${name}` : `Free right now for ${name}`}</div>
      <div className="free-row">
        {trial ? (
          <div className="free-card">
            <div className="row" style={{ gap: 8 }}><span className="pill ok">Trial</span><span className="yr">{trialDaysLeft(access!)}d</span></div>
            <span className="meta">Every paper, every chapter and every solution is open for {trialDaysLeft(access!)} more day{trialDaysLeft(access!) === 1 ? '' : 's'}.</span>
          </div>
        ) : (
          <>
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
                <Link className="btn sm" to={`/practice/${exam}`}>Practice now</Link>
              </div>
            )}
          </>
        )}
        <div className="free-card unlock">
          <b>{trial ? `Keep ${name} after the trial` : `Unlock ${name} fully`}</b>
          <span>Every past paper, every chapter, every solution. One-time, from ₹{UNLOCK_PRICE_INR}.</span>
          <Link className="btn primary sm" style={{ marginTop: 6 }} to={`/exams/${exam}/unlock`}>See what's included</Link>
        </div>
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

const LIVE_SEEN_KEY = 'qb:home-live-seen'
const CHANGE_LABEL: Record<LiveChange['kind'], string> = { moved: 'Moved', announced: 'Date', confirmed: 'Confirmed', notice: 'Notice' }

/** Date moves and new notices for the viewer's exams since their last visit. A first visit reports nothing (nothing to compare with). */
function useLiveChanges(ids: string[], names: Record<string, string>) {
  const all = useAllLive()
  const [changes, setChanges] = useState<LiveChange[]>([])
  const key = ids.join(',')
  useEffect(() => {
    if (!all) return
    const mine = Object.fromEntries(ids.filter((i) => all[i]).map((i) => [i, all[i]!]))
    let prev: Record<string, ReturnType<typeof snapOf>> = {}
    try { prev = JSON.parse(localStorage.getItem(LIVE_SEEN_KEY) ?? '{}') } catch { /* ignore */ }
    const found = liveChanges(prev, mine, names)
    setChanges((c) => (found.length ? found : c)) // a second run of this effect (dev StrictMode) finds nothing: keep what the first run found
    try { localStorage.setItem(LIVE_SEEN_KEY, JSON.stringify({ ...prev, ...Object.fromEntries(Object.entries(mine).map(([k, v]) => [k, snapOf(v)])) })) } catch { /* private mode: just won't persist */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, key])
  return changes
}

function FocusHome() {
  const { data, index, access, setActive } = useApp()
  const focus = useFocus(), exam = useActiveExam(), owned = useOwnedExams()
  const liveDoc = useExamLive(exam)
  const liveChangeRows = useLiveChanges(focus, index?.taxonomy.exams ?? {})
  if (!data || !index || !exam) return null
  const targets = [exam] // the whole page is about one exam; the chips below switch it
  const tax = index.taxonomy
  const mine = data.attempts.filter((a) => a.exams.some((e) => targets.includes(e)))
  const latest = latestByQ(mine)
  const lastPr = [...data.attempts].reverse().find((a) => a.mode === 'practice' && a.exams.includes(exam))
  const active = data.mocks.filter((m) => !m.submittedAt && m.exam === exam).sort((a, b) => b.startedAt - a.startedAt)[0]
  const weak = weakSubtopics(mine)
  const whatsNew = useWhatsNew(index, targets)
  const readiness = useReadiness(targets)
  const info = readiness[exam]
  const now = Date.now()
  const p = examPhase(info ?? null, liveDoc ?? null, now, data.profile.sessions?.[exam])
  const spot = info && liveDoc !== undefined ? spotlight(info, p, now) : null
  const sessionLabel = (liveDoc?.sessions?.length ?? 0) > 1 ? liveDoc!.sessions!.find((x) => x.key === p.session)?.label : undefined
  const ctaEl = spot?.cta && (spot.cta.href
    ? <a className="btn sm" href={spot.cta.href} target="_blank" rel="noopener noreferrer">{spot.cta.label}</a>
    : <Link className="btn sm" to={spot.cta.to ?? `/exams/${exam}#dates`}>{spot.cta.label}</Link>)

  let cont = null
  if (lastPr) {
    const { chapter } = chapterOf(tax, lastPr.subject, lastPr.chapter)
    const key = `${lastPr.subject}/${lastPr.chapter}`
    const ch = [...latest.values()].filter((a) => `${a.subject}/${a.chapter}` === key)
    const total = Math.max(0, ...targets.map((e) => index.counts[e]?.[key]?.n ?? 0))
    const a = acc(ch)
    cont = (
      <div className="card">
        <span className="eyebrow">Practice · {subjectLabel(tax, exam, lastPr.subject, lastPr.chapter)}</span>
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
  const rows: PlanRow[] = []
  if (lastPr) {
    const { chapter } = chapterOf(tax, lastPr.subject, lastPr.chapter)
    const key = `${lastPr.subject}/${lastPr.chapter}`
    const total = Math.max(0, ...targets.map((e) => index.counts[e]?.[key]?.n ?? 0))
    const done = [...latest.values()].filter((a) => `${a.subject}/${a.chapter}` === key).length
    if (total > done) rows.push({ key: 'resume', title: `Finish ${chapter?.name ?? lastPr.chapter}`, sub: `${total - done} questions left`, go: 'Go', to: `/practice/${lastPr.subject}/${lastPr.chapter}?status=unsolved` })
  }
  if (nextPaper) rows.push({ key: 'mock', title: `Take ${shortName(tax, nextPaper.exam)} ${paperTitle(nextPaper)} mock`, sub: `${nextPaper.count} Q · full paper, real timer`, go: 'Start', to: mockPath(nextPaper) })
  if (weakest) {
    const { chapter } = chapterOf(tax, weakest.subject, weakest.chapter)
    rows.push({ key: 'weak', title: `Revise ${chapter?.subtopics[weakest.subtopic] ?? weakest.subtopic}`, sub: `your weakest topic · ${pct(weakest.a)} accuracy`, go: 'Revise', to: `/practice/${weakest.subject}/${weakest.chapter}?sub=${weakest.subtopic}&status=wrong` })
  }

  const plan = arrangePlan(rows, p.daysToExam) // in the last 30 days: mock first, then revision

  return (
    <div className="home">
      <div className="grid" style={{ gap: 22 }}>
        <div className="hello-card">
          <div className="hello-main">
            <span className="eyebrow">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            <h1 className="h-page">{greet()}, {data.profile.name.split(' ')[0]}</h1>
            <div className="target">
              {focus.map((id) => (
                <button key={id} className={`chip ${id === exam ? 'on' : ''}`} aria-pressed={id === exam} onClick={() => setActive(id)}>{tax.exams[id]}</button>
              ))}
              <button className="chip" onClick={openPicker}>+ Add exam</button>
            </div>
            <div className="row" style={{ gap: 10 }}>
              <span className={`pill ${owned.includes(exam) ? 'ok' : access && onTrial(access) ? 'warnp' : ''}`}>{owned.includes(exam) ? 'Unlocked' : access && onTrial(access) ? `Trial · ${trialDaysLeft(access)} day${trialDaysLeft(access) === 1 ? '' : 's'} left` : 'Free preview'}</span>
              {p.phase && <span className={`pill ${PHASE[p.phase].tone}`}>{PHASE[p.phase].label}</span>}
              {sessionLabel && <Link className="fine" to={`/exams/${exam}#dates`}>{sessionLabel} · change</Link>}
            </div>
            <nav className="exam-quick" aria-label={`${shortName(tax, exam)} exam details`}>
              {[
                ['dates', 'Dates', <path key="d" d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4" />],
                ['pattern', 'Pattern', <path key="p" d="M4 6h16M4 12h16M4 18h10" />],
                ['syllabus', 'Syllabus', <path key="s" d="M4 5h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v13h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4zM12 6v13" />],
                ...(info?.past_stats?.length ? [['results', 'Results', <path key="r" d="M5 20V11M12 20V5M19 20v-7" />]] : []),
              ].map(([id, label, icon]) => (
                <Link key={id as string} to={`/exams/${exam}#${id}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>{label as string}
                </Link>
              ))}
              {(info?.guides ?? []).map((g) => (
                <Link key={g.id} to={`/exams/${exam}/guide/${g.id}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3" /></svg>{g.kicker}
                </Link>
              ))}
              <Link className="more" to={`/exams/${exam}`}>All details →</Link>
            </nav>
          </div>
          <div className="hello-stats">
            {p.daysToExam != null && <div className="cd-tile"><b>{p.expected ? '~' : ''}{p.daysToExam}</b><span>days to {shortName(tax, exam)}</span></div>}
            <div><b>{streak(data.attempts).current}</b><span>day streak</span></div>
            <div><b>{data.attempts.filter((a) => a.at > Date.now() - 7 * DAY).length}</b><span>answers this week</span></div>
            <div><b>{latest.size}</b><span>solved in {shortName(tax, exam)}</span></div>
          </div>
        </div>

        {spot && (
          <div className="card pad spot">
            <span className="eyebrow">{spot.eyebrow}</span>
            <h3>{spot.title}</h3>
            <p>{spot.body}</p>
            {ctaEl && <div className="row">{ctaEl}</div>}
          </div>
        )}

        {!!info?.guides?.length && (
          <div className="card pad guides-card">
            <span className="eyebrow">After the online test</span>
            <h3>{shortName(tax, exam)} stage guides</h3>
            <p className="muted">The written test and the interview are not on screen, so each has its own guide.</p>
            <div className="gcards">
              {info.guides.map((g) => (
                <Link key={g.id} className="gcard" to={`/exams/${exam}/guide/${g.id}`}>
                  <span className="eyebrow">{g.kicker}</span><b>{g.title}</b><span className="gcard-go">Open the guide →</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <AccessCard exam={exam} index={index} />

        <RevisionCard exam={exam} />

        {(cont || active) && (
          <div>
            <div className="sec-title">Continue where you left off</div>
            <div className="cont">
              {cont}
              {active && (
                <div className="card">
                  <span className="eyebrow">{active.custom ? 'Test in progress' : 'Mock in progress'}</span>
                  <h3>{active.title}</h3>
                  <div className="row between muted" style={{ fontSize: 13 }}>
                    <span className="mono">{Object.keys(active.answers).length} answered</span>
                    <span className="mono">{active.endsAt > Date.now() ? `${clock(active.endsAt - Date.now())} left` : 'time up'}</span>
                  </div>
                  <div className="row"><Link className="btn sm" to={active.custom ? `/test/${active.id}` : mockPath(active)}>{active.custom ? 'Resume test' : 'Resume mock'}</Link><span className="fine">The timer keeps running while you're away</span></div>
                </div>
              )}
            </div>
          </div>
        )}

        <div>
          <div className="sec-title">Today's plan</div>
          {plan.length ? (
            <div className="plan-card card pad">
              {plan.map((r, i) => (
                <div className="plan-row" key={r.key}><span className="pc-ic">{i + 1}</span><div><b>{r.title}</b><span className="muted">{r.sub}</span></div><Link className="btn sm" to={r.to}>{r.go}</Link></div>
              ))}
            </div>
          ) : <p className="muted">Practise a few chapters and this fills up with what to do next.</p>}
        </div>

        <div className="readywrap">
          <div className="card pad ready-card">
            <div className="sec-title" style={{ marginBottom: 0 }}>Exam readiness</div>
            {targets.slice(0, 2).map((e) => {
              const next = nextEvent(readiness[e])
              const days = p.daysToExam ?? (next?.upcoming ? Math.ceil((next.ts - Date.now()) / DAY) : null) // a date that has passed is not "0 days to go"
              const secs = examSections(tax, e)
              const totalCh = secs.reduce((s, sec) => s + sec.chapters.length, 0)
              const doneCh = new Set(data.attempts.filter((a) => a.exams.includes(e)).map((a) => `${a.subject}/${a.chapter}`)).size
              const covPct = totalCh ? Math.round((100 * doneCh) / totalCh) : 0
              return (
                <div key={e}>
                  <div className="ready-row"><b>{shortName(tax, e)}</b>{days != null && <span className="mono cd">{p.expected ? '~' : ''}{days} day{days === 1 ? '' : 's'} to go</span>}</div>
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
            {whatsNew.length || liveChangeRows.length ? (
              <div className="feed">
                {liveChangeRows.map((c) => <div key={`${c.exam}|${c.text}`}><span className="when">{CHANGE_LABEL[c.kind]}</span><span>{c.text}</span></div>)}
                {whatsNew.map((w) => <div key={w.exam}><span className="when">New</span><span><b>{w.delta}</b> new paper{w.delta === 1 ? '' : 's'} added for {shortName(tax, w.exam)}</span></div>)}
              </div>
            ) : <p className="muted">You're all caught up — nothing new since your last visit.</p>}
          </div>
        </div>

      </div>

      <aside className="grid home-side" style={{ alignContent: 'start' }}>
        <BookmarksCard limit={4} />
        {info && <DatesCard info={info} p={p} now={now} />}
        <MostAskedCard index={index} exam={exam} />
        <div className="card pad">
          <div className="sec-title">Revise today <Link to="/dashboard">All weak topics</Link></div>
          <div className="side-list">
            {weak.slice(0, 4).map((w) => (
              <div key={w.k}><Link to={`/practice/${w.subject}/${w.chapter}?sub=${w.subtopic}`}>{chapterOf(tax, w.subject, w.chapter).chapter?.subtopics[w.subtopic] ?? w.subtopic}</Link><span className={`acc ${accCls(w.a)}`}>{pct(w.a)}</span></div>
            ))}
            {!weak.length && <div className="muted">Nothing weak yet — practise a few chapters and weak subtopics show up here.</div>}
          </div>
        </div>
        <GoalCard />
        {info && <CutoffCard info={info} />}
      </aside>
    </div>
  )
}
