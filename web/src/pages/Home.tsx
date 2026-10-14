import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useApp, useCatalog, useExamName, useFocus, useFollowed, useHomeExam, useOwnedExams } from '../state'
import { ComingUp } from '../components/ComingUp'
import { GoalCard, RevisionCard } from '../components/StudyCards'
import { BookmarksCard } from '../components/BookmarksCard'
import { CycleTrack } from '../components/CycleTrack'
import { openPicker } from '../components/ExamPicker'
import { openSearch, SEARCH_KEY } from '../components/SiteSearch'
import { Bar, examSections, shortName } from '../components/ui'
import { chapterOf, mockPath, paperTitle } from '../lib/content'
import { DAY, acc, accCls, ago, clock, latestByQ, pct, streak, weakSubtopics } from '../lib/stats'
import { FREE_MOCKS_PER_EXAM, UNLOCK_PRICE_INR, freeMockFiles, onTrial, trialDaysLeft } from '../lib/paywall'
import { examPhase, hasPractice, loadExamInfo, type ExamInfo, type PhaseInfo } from '../lib/exams'
import { PHASE, cycleSteps, dayMonth, fmtRange, inDays } from '../lib/examView'
import { arrangePlan, liveChanges, snapOf, spotlight, type LiveChange, type PlanRow } from '../lib/examSpotlight'
import { useAllLive, useExamLive } from '../lib/useExamLive'
import { coverage, lastWeek, mostAsked } from '../lib/homeData'
import type { ContentIndex, PaperEntry } from '../lib/types'

const greet = () => { const h = new Date().getHours(); return h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening' }
const today = () => new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

/** Real questions from exams we cover, each with the kind of worked solution every question on the site has. One shows per visit; "Another" cycles. */
interface Sample { tag: string; meta: string; stem: string; options?: string[]; correct?: number; answer?: string; solution: string }
const SAMPLES: Sample[] = [
  { tag: 'JEE Main · Physics', meta: 'MCQ · 4 marks', stem: 'A ball is thrown vertically upward with initial speed 20 m/s. Taking g = 10 m/s², the maximum height reached is:', options: ['10 m', '20 m', '30 m', '40 m'], correct: 1, solution: 'At maximum height the velocity is zero. Using v² = u² − 2gh with v = 0: h = u²/2g = 20²/(2×10) = 400/20 = 20 m.' },
  { tag: 'JEE Main · Chemistry', meta: 'MCQ · 4 marks', stem: 'The number of moles of oxygen atoms in 9 g of water (molar mass 18 g/mol) is:', options: ['0.25', '0.5', '1', '2'], correct: 1, solution: '9 g ÷ 18 g/mol = 0.5 mol of H₂O. Each H₂O molecule has exactly one oxygen atom, so moles of O atoms = 0.5 × 1 = 0.5.' },
  { tag: 'JEE Advanced · Physics', meta: 'MCQ · 3 marks', stem: 'A simple pendulum of length 1 m is taken to a place where g = π² m/s². Its time period is closest to:', options: ['1 s', '2 s', '4 s', '0.5 s'], correct: 1, solution: 'T = 2π√(L/g). Substituting L = 1 m and g = π² m/s²: T = 2π√(1/π²) = 2π/π = 2 s.' },
  { tag: 'IIT JAM Physics', meta: 'MCQ · 2 marks', stem: "The dimensional formula of Planck's constant (h) matches that of:", options: ['Energy', 'Power', 'Angular momentum', 'Force'], correct: 2, solution: 'h has SI units J·s = kg m² s⁻¹. Angular momentum (mvr) has the same units, kg m² s⁻¹, so the two share a dimensional formula.' },
  { tag: 'IIT JAM Chemistry', meta: 'MCQ · 2 marks', stem: 'Among Na, Mg, Al and Si, which has the highest first ionisation energy?', options: ['Na', 'Mg', 'Al', 'Si'], correct: 3, solution: 'Ionisation energy rises across period 3 with a dip at Al (its lone 3p electron is easier to remove than Mg’s filled 3s²). Among these four, Si has the highest at ≈786 kJ/mol.' },
  { tag: 'IIT JAM Biotechnology', meta: 'NAT · 1 mark', stem: 'The nucleotide sequence of one strand is GCTGTAACGATAGCACGC. The GC content (in %) of the double-stranded DNA is ______.', answer: '55.56', solution: '10 of the 18 bases in this strand are G or C (55.56%). The complementary strand is base-paired A↔T and G↔C, so it has the identical GC content; the duplex average is also 55.56%.' },
  { tag: 'IIT JAM Mathematics', meta: 'MCQ · 1 mark', stem: 'The value of lim(x→0) sin(3x)/x is:', options: ['1', '3', '0', '∞'], correct: 1, solution: 'Using the standard limit lim(x→0) sin(kx)/x = k with k = 3, the limit evaluates to 3.' },
  { tag: 'IIT JAM Mathematical Statistics', meta: 'MCQ · 1 mark', stem: 'For one roll of a fair six-sided die, the expected value is:', options: ['3', '3.5', '4', '4.5'], correct: 1, solution: 'E[X] = (1+2+3+4+5+6)/6 = 21/6 = 3.5, the average of the six equally likely outcomes.' },
  { tag: 'IIT JAM Geology', meta: 'MCQ · 1 mark', stem: 'Which mineral is the primary commercial ore of aluminium?', options: ['Hematite', 'Bauxite', 'Galena', 'Magnetite'], correct: 1, solution: 'Bauxite, a mixture of aluminium hydroxide minerals (gibbsite, boehmite, diaspore), is refined via the Bayer process into alumina, the main industrial source of aluminium.' },
  { tag: 'IIT JAM Economics', meta: 'MCQ · 2 marks', stem: 'If the price elasticity of demand for a good is 2, a 5% rise in price causes approximately what fall in quantity demanded?', options: ['2%', '5%', '10%', '20%'], correct: 2, solution: 'Elasticity = %ΔQ / %ΔP, so %ΔQ = elasticity × %ΔP = 2 × 5% = 10% fall in quantity demanded.' },
  { tag: 'TIFR GS Biology', meta: 'NAT · 2 marks', stem: 'In a dihybrid cross Aa Bb × Aa Bb with independent assortment, the fraction of offspring showing both recessive phenotypes (aabb) is ______.', answer: '1/16', solution: 'Each gene independently gives a 1/4 chance of the aa or bb genotype in a monohybrid Aa×Aa cross. With independent assortment, P(aabb) = 1/4 × 1/4 = 1/16.' },
  { tag: 'GAT-B', meta: 'MCQ · 1 mark', stem: 'Which of the following is NOT a nitrogenous base found in DNA?', options: ['Adenine', 'Uracil', 'Cytosine', 'Guanine'], correct: 1, solution: 'DNA uses adenine, thymine, cytosine and guanine. Uracil takes thymine’s place in RNA instead, so it is not a DNA base.' },
]

export function Home() {
  const { data, index } = useApp()
  const exam = useHomeExam()
  if (!data || !index) return null
  if (!exam) return <BrowseHome index={index} />
  return index.taxonomy.exams[exam] ? <FocusHome exam={exam} /> : <FollowHome exam={exam} />
}

// ============================== no exam picked ("Just browsing") ==============================

function BrowseHome({ index }: { index: ContentIndex }) {
  const catalog = useCatalog()
  const [i, setI] = useState(() => Math.floor(Math.random() * SAMPLES.length))
  const s = SAMPLES[i]
  const qs = Object.values(index.counts).reduce((t, e) => t + Object.values(e).reduce((u, c) => u + c.n, 0), 0)
  const lakh = qs >= 100000 ? `${(qs / 100000).toFixed(1)} lakh` : qs.toLocaleString('en-IN')
  return (
    <div className="browse">
      <section className="b-hero">
        <div className="b-copy">
          <span className="eyebrow">Free to start, no card needed</span>
          <h1>Practise for your exam the way it will actually be.</h1>
          <p className="lede">Past papers, chapter-wise practice and full timed mocks for {catalog?.length ?? 78} competitive exams, with a worked solution for every question.</p>
          <div className="b-cta">
            <button className="btn primary lg" onClick={openPicker}>Pick your exams</button>
            <button className="btn lg" onClick={() => openSearch()}>Search <kbd>{SEARCH_KEY}</kbd></button>
          </div>
          <dl className="b-facts">
            <div><dt>Questions</dt><dd>{lakh}</dd></div>
            <div><dt>Past papers</dt><dd>{index.papers.length}</dd></div>
            <div><dt>Exams</dt><dd>{catalog?.length ?? 78}</dd></div>
          </dl>
        </div>
        <figure className="specimen" aria-label="Sample question" key={i}>
          <figcaption><span>{s.tag}</span><span>{s.meta}</span></figcaption>
          <p className="sp-stem">{s.stem}</p>
          {s.options ? (
            <div className="sp-opts">{s.options.map((o, k) => <div key={o} className={`sp-opt${k === s.correct ? ' correct' : ''}`}><span className={`bub sm${k === s.correct ? ' on' : ''}`} />{o}</div>)}</div>
          ) : <p className="sp-ans">Answer <b>{s.answer}</b></p>}
          <div className="sp-sol"><b>Solution</b><p>{s.solution}</p></div>
          <button className="btn ghost sm sp-next" onClick={() => setI((i + 1) % SAMPLES.length)}>Another question</button>
        </figure>
      </section>
      <ComingUp />
    </div>
  )
}

// ============================== shared pieces ==============================

/** Days to the exam (or what is next when there is no exam date yet), shown big in the band. */
function Countdown({ p, name }: { p: PhaseInfo; name: string }) {
  if (p.daysToExam != null && p.exam) return (
    <div className="cdown">
      <b className="num">{p.expected ? '~' : ''}{p.daysToExam}</b>
      <span><strong>{p.daysToExam === 0 ? `${name} is today` : `day${p.daysToExam === 1 ? '' : 's'} to ${name}`}</strong>{fmtRange(p.exam)}{p.expected ? ' · expected' : p.tentative ? ' · tentative' : ''}</span>
    </div>
  )
  if (p.next) return <div className="cdown soft"><b className="num">{Math.max(0, Math.ceil((p.next.start - Date.now()) / DAY))}</b><span><strong>days to {p.next.label.toLowerCase()}</strong>{fmtRange(p.next)}</span></div>
  return <div className="cdown soft"><span><strong>Exam date not announced</strong>The countdown starts as soon as it is out</span></div>
}

/** The next few dates of this exam's cycle. */
function DatesCard({ p, exam }: { p: PhaseInfo; exam: string }) {
  const now = Date.now()
  const rows = p.events.filter((e) => e.start >= now - DAY || (e.start <= now && now <= (Number.isNaN(e.end) ? e.start : e.end) + DAY)).slice(0, 4)
  return (
    <div className="card pad dates">
      <div className="sec-title"><span>Coming up</span><Link to={`/exams/${exam}#dates`}>All dates</Link></div>
      {rows.length ? rows.map((e, i) => {
        const d = dayMonth(e.start), on = e.start <= now
        return (
          <div key={`${e.key}${e.session}${e.start}`} className={`dr${i === 0 ? ' next' : ''}`}>
            <span className="dd"><b className="num">{d.d}</b><small>{d.m}</small></span>
            <span className="dt"><b>{e.label.split(' (')[0]}</b><small>{on ? 'On now' : inDays(e.start, now)}{e.status === 'expected' ? ' · expected from past years' : e.status === 'tentative' ? ' · tentative' : ''}</small></span>
          </div>
        )
      }) : <p className="muted">No dates for the next cycle yet. They show up here the day they are announced.</p>}
    </div>
  )
}

const LIVE_SEEN_KEY = 'qb:home-live-seen', WHATS_NEW_KEY = 'qb:home-paper-counts'
const CHANGE_LABEL: Record<LiveChange['kind'], string> = { moved: 'Moved', announced: 'Date', confirmed: 'Confirmed', notice: 'Notice' }
/** Date moves and new notices since the last visit. A first visit reports nothing (nothing to compare with). */
function useLiveChanges(ids: string[], names: (e: string) => string) {
  const all = useAllLive()
  const [changes, setChanges] = useState<LiveChange[]>([])
  const key = ids.join(',')
  useEffect(() => {
    if (!all) return
    const mine = Object.fromEntries(ids.filter((i) => all[i]).map((i) => [i, all[i]!]))
    let prev: Record<string, ReturnType<typeof snapOf>> = {}
    try { prev = JSON.parse(localStorage.getItem(LIVE_SEEN_KEY) ?? '{}') } catch { /* ignore */ }
    const found = liveChanges(prev, mine, Object.fromEntries(ids.map((i) => [i, names(i)])))
    setChanges((c) => (found.length ? found : c))
    try { localStorage.setItem(LIVE_SEEN_KEY, JSON.stringify({ ...prev, ...Object.fromEntries(Object.entries(mine).map(([k, v]) => [k, snapOf(v)])) })) } catch { /* private mode */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, key])
  return changes
}
/** Papers added for an exam since the last visit. */
function useNewPapers(index: ContentIndex, exam: string) {
  const [delta, setDelta] = useState(0)
  useEffect(() => {
    const n = index.papers.filter((p) => p.exam === exam).length
    let prev: Record<string, number> = {}
    try { prev = JSON.parse(localStorage.getItem(WHATS_NEW_KEY) ?? '{}') } catch { /* ignore */ }
    setDelta(Math.max(0, n - (prev[exam] ?? n)))
    try { localStorage.setItem(WHATS_NEW_KEY, JSON.stringify({ ...prev, [exam]: n })) } catch { /* private mode */ }
  }, [exam])
  return delta
}
function useInfo(exam: string) {
  const [info, setInfo] = useState<ExamInfo | null | undefined>(undefined)
  useEffect(() => { setInfo(undefined); loadExamInfo(exam).then(setInfo, () => setInfo(null)) }, [exam])
  return info
}

/** Exam chips in the band: every exam you have, the current one filled. */
function ExamChips({ exam }: { exam: string }) {
  const { setActive, index } = useApp()
  const focus = useFocus(), followed = useFollowed(), name = useExamName()
  const tax = index!.taxonomy
  return (
    <div className="xchips" role="group" aria-label="Your exams">
      {[...focus, ...followed].map((e) => (
        <button key={e} className={`xchip${e === exam ? ' on' : ''}`} aria-pressed={e === exam} onClick={() => setActive(e)}>
          {tax.exams[e] ? shortName(tax, e) : name(e)}{!tax.exams[e] && <small>dates</small>}
        </button>
      ))}
      <button className="xchip add" onClick={openPicker}>Add exam</button>
    </div>
  )
}

// ============================== an exam with practice ==============================

const PLAN_ICON: Record<string, React.ReactNode> = {
  resume: <path d="M5 12h14M13 6l6 6-6 6" />, mock: <><circle cx="12" cy="13" r="7" /><path d="M12 9v4l2.5 2M9.5 3h5" /></>,
  weak: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />, start: <path d="M5 4h11l3 3v13H5zM9 11h6M9 15h6" />,
}

function FocusHome({ exam }: { exam: string }) {
  const { data, index, access } = useApp()
  const owned = useOwnedExams(), focus = useFocus(), followed = useFollowed()
  const name = useExamName()
  const live = useExamLive(exam)
  const info = useInfo(exam)
  const changes = useLiveChanges([...focus, ...followed], name)
  const newPapers = useNewPapers(index!, exam)
  const tax = index!.taxonomy, now = Date.now()
  const mine = useMemo(() => data!.attempts.filter((a) => a.exams.includes(exam)), [data!.attempts, exam])
  const latest = useMemo(() => latestByQ(mine), [mine])
  const secs = useMemo(() => examSections(tax, exam), [tax, exam])
  const asked = useMemo(() => mostAsked(index!, exam), [index, exam])
  const week = lastWeek(data!.attempts, now)
  if (!data || !index) return null
  const short = shortName(tax, exam)
  const p = examPhase(info ?? null, live ?? null, now, data.profile.sessions?.[exam])
  const spot = info && live !== undefined ? spotlight(info, p, now) : null
  const steps = cycleSteps(p.events, now)
  const st = streak(data.attempts)
  const weak = weakSubtopics(mine)
  const trial = !!access && onTrial(access)
  const status = owned.includes(exam) ? { cls: 'ok', text: 'Unlocked' } : trial ? { cls: 'hl', text: `Trial · ${trialDaysLeft(access!)} day${trialDaysLeft(access!) === 1 ? '' : 's'} left` } : { cls: '', text: 'Free preview' }
  const sessions = live?.sessions ?? []
  const sessionLabel = sessions.length > 1 ? sessions.find((x) => x.key === p.session)?.label : undefined
  const counts = index.counts[exam] ?? {}
  const total = Object.values(counts).reduce((t, c) => t + c.n, 0)

  // continue
  const lastPr = [...mine].reverse().find((a) => a.mode === 'practice')
  const activeMock = data.mocks.filter((m) => !m.submittedAt && m.exam === exam).sort((a, b) => b.startedAt - a.startedAt)[0]
  const lastKey = lastPr ? `${lastPr.subject}/${lastPr.chapter}` : ''
  const lastCh = lastPr ? chapterOf(tax, lastPr.subject, lastPr.chapter) : null
  const lastDone = lastPr ? [...latest.values()].filter((a) => `${a.subject}/${a.chapter}` === lastKey) : []
  const lastTotal = counts[lastKey]?.n ?? 0

  // today's plan: real next steps only
  const tried = new Set(data.mocks.map((m) => m.file))
  const nextPaper = index.papers.find((x) => x.exam === exam && !tried.has(x.file))
  const rows: (PlanRow & { icon: string })[] = []
  if (lastPr && lastTotal > lastDone.length) rows.push({ key: 'resume', icon: 'resume', title: `Finish ${lastCh?.chapter?.name ?? lastPr.chapter}`, sub: `${(lastTotal - lastDone.length).toLocaleString('en-IN')} questions left in this chapter`, go: 'Resume', to: `/practice/${lastKey}?exam=${exam}&status=unsolved` })
  if (nextPaper) rows.push({ key: 'mock', icon: 'mock', title: `Take the ${paperTitle(nextPaper)} paper`, sub: `${nextPaper.count} questions${nextPaper.duration_min ? `, ${nextPaper.duration_min / 60} hours` : ''}, real timer`, go: 'Start mock', to: mockPath(nextPaper) })
  if (weak[0]) {
    const w = weak[0], ch = chapterOf(tax, w.subject, w.chapter).chapter
    rows.push({ key: 'weak', icon: 'weak', title: `Revise ${ch?.subtopics[w.subtopic] ?? w.subtopic}`, sub: `your weakest topic, ${pct(w.a)} correct`, go: 'Revise', to: `/practice/${w.subject}/${w.chapter}?exam=${exam}&sub=${w.subtopic}&status=wrong` })
  }
  if (!lastPr && asked.rows[0]) {
    const k = asked.rows[0].key, ch = chapterOf(tax, k.split('/')[0], k.split('/')[1]).chapter
    rows.unshift({ key: 'start', icon: 'start', title: `Start with ${ch?.name ?? k}`, sub: `the most asked chapter in ${short} past papers`, go: 'Practise', to: `/practice/${k}?exam=${exam}` })
  }
  const plan = arrangePlan(rows, p.daysToExam) as typeof rows

  const freeMocks = [...freeMockFiles(index.papers, exam)].map((f) => index.papers.find((x) => x.file === f)).filter((x): x is PaperEntry => !!x).slice(0, FREE_MOCKS_PER_EXAM)

  return (
    <div className="home2">
      <section className="hband">
        <div className="hb-main">
          <span className="eyebrow">{today()}</span>
          <h1>{greet()}, {data.profile.name.split(' ')[0]}</h1>
          <ExamChips exam={exam} />
          <div className="hb-status">
            <span className={`pill ${status.cls}`}>{status.text}</span>
            {p.phase && <span className="pill">{PHASE[p.phase].label}</span>}
            {sessionLabel && <Link to={`/exams/${exam}#dates`} className="hb-link">{sessionLabel}, change</Link>}
            <Link to={`/exams/${exam}`} className="hb-link">Syllabus, pattern and dates</Link>
          </div>
        </div>
        <Countdown p={p} name={short} />
        {steps.length > 1 && <div className="hb-track"><CycleTrack steps={steps} /></div>}
      </section>

      <div className="h-main">
        {spot && (
          <div className="callout">
            <span className="eyebrow">{spot.eyebrow.replace('This phase · ', 'Right now: ')}</span>
            <h3>{spot.title}</h3>
            <p>{spot.body}</p>
            {spot.cta && (spot.cta.href
              ? <a className="btn sm" href={spot.cta.href} target="_blank" rel="noopener noreferrer">{spot.cta.label}</a>
              : <Link className="btn sm" to={spot.cta.to ?? `/exams/${exam}`}>{spot.cta.label}</Link>)}
          </div>
        )}

        <section>
          <div className="sec-title"><span>Today</span>{plan.length > 0 && <span className="fine">{plan.length} step{plan.length === 1 ? '' : 's'} picked from your practice</span>}</div>
          <div className="card today">
            {plan.map((r) => (
              <Link key={r.key} to={r.to} className="plan-r">
                <span className="tr-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{PLAN_ICON[r.icon]}</svg></span>
                <span className="tr-t"><b>{r.title}</b><small>{r.sub}</small></span>
                <span className={`btn sm${r.key === plan[0].key ? ' primary' : ''}`}>{r.go}</span>
              </Link>
            ))}
            {!plan.length && <p className="muted pad">Pick a chapter in Practice and your next steps show up here.</p>}
          </div>
        </section>

        {(lastPr || activeMock) && (
          <section>
            <div className="sec-title"><span>Pick up where you left off</span></div>
            <div className="cont">
              {lastPr && (
                <Link className="card cont-card" to={`/practice/${lastKey}?exam=${exam}&status=unsolved`}>
                  <span className="eyebrow">{lastCh?.subject?.name} · practice</span>
                  <h3>{lastCh?.chapter?.name ?? lastPr.chapter}</h3>
                  <Bar v={lastTotal ? (100 * lastDone.length) / lastTotal : 0} />
                  <span className="cc-foot"><span className="num">{lastDone.length.toLocaleString('en-IN')} of {lastTotal.toLocaleString('en-IN')} · {pct(acc(lastDone))} correct</span><span className="fine">{ago(lastPr.at)}</span></span>
                </Link>
              )}
              {activeMock && (
                <Link className="card cont-card" to={activeMock.custom ? `/test/${activeMock.id}` : mockPath(activeMock)}>
                  <span className="eyebrow">{activeMock.custom ? 'Test in progress' : 'Mock in progress'}</span>
                  <h3>{activeMock.title}</h3>
                  <Bar v={Math.min(100, (100 * (now - activeMock.startedAt)) / Math.max(1, activeMock.endsAt - activeMock.startedAt))} color="var(--hl-strong)" />
                  <span className="cc-foot"><span className="num">{Object.keys(activeMock.answers).length} answered</span><span className="num">{activeMock.endsAt > now ? `${clock(activeMock.endsAt - now)} left` : 'Time is up'}</span></span>
                </Link>
              )}
            </div>
          </section>
        )}

        {!owned.includes(exam) && (
          <section className="access">
            <div className="ac-copy">
              <span className="eyebrow">{trial ? 'Your free trial' : 'Free right now'}</span>
              <h3>{trial ? `Everything in ${short} is open for ${trialDaysLeft(access!)} more day${trialDaysLeft(access!) === 1 ? '' : 's'}` : `Try ${short} before you pay`}</h3>
              <p>{trial ? 'Every paper, chapter and solution. Keep it after the trial with a one-time unlock.' : `${freeMocks.length} full mock${freeMocks.length === 1 ? '' : 's'} with the real timer and the first questions of every chapter are free. Unlock everything once, from ₹${UNLOCK_PRICE_INR}.`}</p>
            </div>
            <div className="ac-act">
              {!trial && freeMocks.map((m) => <Link key={m.file} className="btn sm" to={mockPath(m)}>Free mock: {paperTitle(m)}</Link>)}
              <Link className="btn primary sm" to={`/exams/${exam}/unlock`}>{trial ? `Keep ${short}` : 'See what unlocking includes'}</Link>
            </div>
          </section>
        )}

        <section>
          <div className="sec-title"><span>Your syllabus</span><Link to={`/practice/${exam}`}>Open Practice</Link></div>
          <div className="syl">
            {secs.slice(0, 6).map((sec) => {
              const cov = coverage(sec.chapters.map(({ subject, ch }) => ({ key: `${subject}/${ch.id}`, total: counts[`${subject}/${ch.id}`]?.n ?? 0 })), [...latest.values()])
              if (!cov.states.length) return null
              return (
                <Link key={sec.id} to={`/practice/${exam}/s/${sec.id}`} className="card syl-card">
                  <span className="syl-top">
                    <span className="cring" style={{ '--p': cov.pct } as React.CSSProperties}><span className="num">{cov.pct}%</span></span>
                    <span><b>{sec.name}</b><small>{cov.started} of {cov.states.length} chapters started</small></span>
                  </span>
                  <span className="syl-dots" aria-label={`${cov.covered} covered, ${cov.started - cov.covered} started, ${cov.states.length - cov.started} not started`}>
                    {cov.states.map((s) => <span key={s.key} className={`bub sm${s.state === 'covered' ? ' on' : s.state === 'started' ? ' half' : ''}`} title={`${chapterOf(tax, s.key.split('/')[0], s.key.split('/')[1]).chapter?.name}: ${s.n} of ${s.total} solved`} />)}
                  </span>
                </Link>
              )
            })}
          </div>
          <p className="fine syl-key"><span className="bub sm on" /> 30+ solved <span className="bub sm half" /> started <span className="bub sm" /> not yet · {total.toLocaleString('en-IN')} questions in {short}{secs.length > 6 ? ` · ${secs.length - 6} more sections in Practice` : ''}</p>
        </section>

        {asked.rows.length > 2 && (
          <section>
            <div className="sec-title"><span>Asked most in past papers</span><span className="fine">from {asked.papers} {short} paper{asked.papers === 1 ? '' : 's'}</span></div>
            <div className="card asked">
              {asked.rows.map((r) => {
                const [s, c] = r.key.split('/'), ch = chapterOf(tax, s, c).chapter
                const mineCh = [...latest.values()].filter((a) => a.subject === s && a.chapter === c)
                return (
                  <Link key={r.key} to={`/practice/${r.key}?exam=${exam}&kind=pyq`} className="ask-row">
                    <span className="clamp1">{ch?.name ?? c}</span>
                    <span className="ask-bar"><i style={{ width: `${(100 * r.n) / asked.max}%` }} /></span>
                    <span className="num ask-n">{r.n}</span>
                    <span className={`acc ${accCls(acc(mineCh))}`}>{mineCh.length ? pct(acc(mineCh)) : 'new'}</span>
                  </Link>
                )
              })}
            </div>
          </section>
        )}

        <RevisionCard exam={exam} />
      </div>

      <aside className="h-rail">
        <div className="card pad streak-card">
          <div className="sec-title"><span>{st.current ? `${st.current}-day streak` : 'Start a streak'}</span><span className="fine">best {st.best}</span></div>
          <div className="wk">
            {week.map((d) => <span key={d.key} title={`${d.key}: ${d.n} question${d.n === 1 ? '' : 's'}`}><span className={`bub lg${d.n ? ' on' : d.today ? ' now' : ''}`} />{d.day}</span>)}
          </div>
          <div className="sk-facts">
            <span><b className="num">{week.reduce((t, d) => t + d.n, 0)}</b> answered this week</span>
            <span><b className="num">{latest.size.toLocaleString('en-IN')}</b> solved in {short}</span>
          </div>
        </div>
        <GoalCard />
        <DatesCard p={p} exam={exam} />
        <div className="card pad">
          <div className="sec-title"><span>Revise next</span><Link to={`/dashboard?exam=${exam}`}>All weak topics</Link></div>
          <div className="side-list">
            {weak.slice(0, 4).map((w) => (
              <div key={w.k}><Link to={`/practice/${w.subject}/${w.chapter}?exam=${exam}&sub=${w.subtopic}`} className="clamp1">{chapterOf(tax, w.subject, w.chapter).chapter?.subtopics[w.subtopic] ?? w.subtopic}</Link><span className={`acc ${accCls(w.a)}`}>{pct(w.a)}</span></div>
            ))}
            {!weak.length && <p className="muted">Topics where you get under 55% right (after 3 tries) show up here.</p>}
          </div>
        </div>
        {(changes.length > 0 || newPapers > 0) && (
          <div className="card pad">
            <div className="sec-title"><span>Since your last visit</span></div>
            <div className="news">
              {changes.map((c) => <div key={`${c.exam}|${c.text}`}><span className="pill hl">{CHANGE_LABEL[c.kind]}</span><span>{c.text}</span></div>)}
              {newPapers > 0 && <div><span className="pill acc">New</span><span>{newPapers} new {short} paper{newPapers === 1 ? '' : 's'} added</span></div>}
            </div>
          </div>
        )}
        <BookmarksCard limit={4} />
      </aside>
    </div>
  )
}

// ============================== an exam we only track dates for ==============================

function FollowHome({ exam }: { exam: string }) {
  const { data, index } = useApp()
  const name = useExamName()
  const live = useExamLive(exam)
  const info = useInfo(exam)
  const catalog = useCatalog()
  if (!data || !index) return null
  const now = Date.now()
  const p = examPhase(info ?? null, live ?? null, now, data.profile.sessions?.[exam])
  const spot = info && live !== undefined ? spotlight(info, p, now) : null
  const steps = cycleSteps(p.events, now)
  const related = (info?.related ?? []).filter((r) => hasPractice(index, r)).slice(0, 4)
  return (
    <div className="home2">
      <section className="hband">
        <div className="hb-main">
          <span className="eyebrow">{today()}</span>
          <h1>{greet()}, {data.profile.name.split(' ')[0]}</h1>
          <ExamChips exam={exam} />
          <div className="hb-status"><span className="pill">Dates and syllabus</span>{p.phase && <span className="pill">{PHASE[p.phase].label}</span>}<Link to={`/exams/${exam}`} className="hb-link">Syllabus, pattern and dates</Link></div>
        </div>
        <Countdown p={p} name={name(exam)} />
        {steps.length > 1 && <div className="hb-track"><CycleTrack steps={steps} /></div>}
      </section>
      <div className="h-main">
        {spot && <div className="callout"><span className="eyebrow">{spot.eyebrow.replace('This phase · ', 'Right now: ')}</span><h3>{spot.title}</h3><p>{spot.body}</p>
          {spot.cta && (spot.cta.href ? <a className="btn sm" href={spot.cta.href} target="_blank" rel="noopener noreferrer">{spot.cta.label}</a> : <Link className="btn sm" to={spot.cta.to ?? `/exams/${exam}`}>{spot.cta.label}</Link>)}</div>}
        <div className="card pad soon-card">
          <span className="eyebrow">Practice for {name(exam)}</span>
          <h3>Questions for this exam are being added</h3>
          <p className="muted">Until then you get its dates, countdown and syllabus here. {related.length ? 'These related exams already have practice, and much of their syllabus overlaps:' : 'Search for a related exam to practise meanwhile.'}</p>
          <div className="row">{related.map((r) => <Link key={r} className="btn sm" to={`/practice/${r}`}>{catalog?.find((c) => c.id === r)?.name ?? index.taxonomy.exams[r]}</Link>)}<Link className="btn sm primary" to={`/exams/${exam}`}>Open the exam page</Link></div>
        </div>
      </div>
      <aside className="h-rail">
        <DatesCard p={p} exam={exam} />
        <GoalCard />
      </aside>
    </div>
  )
}
