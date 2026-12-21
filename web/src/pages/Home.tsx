import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useActiveExam, useApp, useFocus, useOwnedExams } from '../state'
import { openPicker } from '../components/ExamPicker'
import { OnboardingFlow } from '../components/OnboardingFlow'
import { StudyGuideMascot } from '../components/StudyGuideMascot'
import { ComingUp } from '../components/ComingUp'
import { GoalCard } from '../components/StudyCards'
import { BookmarksCard } from '../components/BookmarksCard'
import { CutoffCard, DatesCard, ExamDnaStrip, ExamScoreCard, MostAskedCard, SubjectMasteryCard } from '../components/HomeExam'
import { Bar, examSections, shortName, Loading } from '../components/ui'
import { chapterOf, mockPath, paperTitle, subjectLabel } from '../lib/content'
import { DAY, acc, accCls, ago, latestByQ, pct, streak, weakSubtopics } from '../lib/stats'
import { todayCount } from '../lib/goal'
import { FREE_MOCKS_PER_EXAM, UNLOCK_PRICE_INR, freeMockFiles, onTrial, trialDaysLeft } from '../lib/paywall'
import { examPhase, loadExamInfo, loadExamsCatalog, nextEvent, type ExamInfo } from '../lib/exams'
import { PHASE } from '../lib/examView'
import { examFacts, weightage } from '../lib/examFacts'
import { fetchLearn } from '../lib/learn'
import { useAnalysisExams } from '../lib/analysisLinks'
import { FALLBACK, FIELD, readPrepFocus, savePrepFocus, type PrepFocus } from '../lib/examPickerData'
import { dueByChapter, inExam, revisionQueue } from '../lib/revision'
import { buildTodayPlan, liveChanges, paceLine, snapOf, spotlight, type LiveChange } from '../lib/examSpotlight'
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
  const { data, index, user } = useApp()
  const focus = useFocus()
  const [startOnboard, setStartOnboard] = useState(false)
  const [skippedOnboard, setSkippedOnboard] = useState(false)

  if (!data || !index) return <Loading what="Loading" />
  if (focus.length > 0) return <FocusHome />

  const signedIn = !!user && !user.local
  // First-time guest visitors land straight into the full-screen onboarding;
  // logged-in users with no target exam yet see the hero + 3D owl and can click "Get Started".
  const showFullOnboarding = (!signedIn && !skippedOnboard) || (signedIn && startOnboard)

  if (showFullOnboarding) {
    return (
      <OnboardingFlow
        signedIn={signedIn}
        userName={data.profile.name}
        onExit={() => {
          setStartOnboard(false)
          if (!signedIn) setSkippedOnboard(true)
        }}
      />
    )
  }

  return <NewHome index={index} onStart={() => { setSkippedOnboard(false); setStartOnboard(true) }} />
}

// ============================== first-time guest landing ==============================

function NewHome({ index, onStart }: { index: NonNullable<ReturnType<typeof useApp>['index']>; onStart: () => void }) {
  const tax = index.taxonomy
  const [catalogCount, setCatalogCount] = useState<number | null>(null)
  useEffect(() => { loadExamsCatalog().then((c) => setCatalogCount(c.exams.length)) }, [])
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

  return (
    <div>
      <div className="hero-new">
        <div>
          <span className="eyebrow">Free preview, no card needed</span>
          <h1>Practice like it's the real exam.</h1>
          <p className="lede">Past papers, chapter-wise practice and full-length timed mocks for {catalogCount ?? Object.keys(tax.exams).length} competitive exams. Try real questions and a couple of full mocks free — unlock an exam fully when you're ready.</p>
          <div className="hero-cta">
            <button type="button" className="btn primary lg" onClick={onStart}>Get Started →</button>
            <Link className="btn lg" to="/practice">Start practicing free</Link>
          </div>
          <p className="hero-note">Answers checked against the official key and an independent re-solve. Every question credits its source.</p>
          <div className="hero-owl">
            <StudyGuideMascot
              mood="wave"
              size="sm"
              layout="row"
              message="Pick your exam in 30 seconds — I’ll build your daily plan and show what to do first."
            />
          </div>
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
                <span className="meta">{p.label ? p.label : ''} · {p.sections.some((s) => s.optional) ? `65 of ${p.count}` : p.count} Q, real timer</span>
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

// ============================== returning visitor / exam-focused home ==============================

const WHATS_NEW_KEY = 'qb:home-paper-counts'

function useWhatsNew(index: NonNullable<ReturnType<typeof useApp>['index']> | null, targets: string[]) {
  const [added, setAdded] = useState<{ exam: string; delta: number }[]>([])
  const key = targets.join(',')
  useEffect(() => {
    if (!index) return
    const counts = Object.fromEntries(targets.map((e) => [e, index.papers.filter((p) => p.exam === e).length]))
    let prev: Record<string, number> = {}
    try { prev = JSON.parse(localStorage.getItem(WHATS_NEW_KEY) ?? '{}') } catch { /* ignore */ }
    setAdded(targets.map((e) => ({ exam: e, delta: Math.max(0, counts[e] - (prev[e] ?? counts[e])) })).filter((d) => d.delta > 0))
    try { localStorage.setItem(WHATS_NEW_KEY, JSON.stringify(counts)) } catch { /* private mode */ }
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
    setChanges((c) => (found.length ? found : c))
    try { localStorage.setItem(LIVE_SEEN_KEY, JSON.stringify({ ...prev, ...Object.fromEntries(Object.entries(mine).map(([k, v]) => [k, snapOf(v)])) })) } catch { /* private mode */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, key])
  return changes
}

const STAGE_LABELS: { id: PrepFocus; label: string }[] = [
  { id: 'fresh', label: 'Foundations' },
  { id: 'chapters', label: 'Chapters' },
  { id: 'mocks', label: 'Mocks' },
  { id: 'sprint', label: 'Sprint' },
]

function FocusHome() {
  const { data, index, access, setActive } = useApp()
  const focus = useFocus(), exam = useActiveExam(), owned = useOwnedExams()
  const liveDoc = useExamLive(exam)
  const liveChangeRows = useLiveChanges(focus, index?.taxonomy.exams ?? {})
  const withAnalysis = useAnalysisExams()
  const [learnCount, setLearnCount] = useState<number>(0)
  const [prepStage, setPrepStage] = useState<PrepFocus | null>(() => readPrepFocus(exam))

  useEffect(() => {
    setPrepStage(readPrepFocus(exam))
    if (!exam) return
    setLearnCount(0)
    fetchLearn()
      .then((m) => setLearnCount(Object.keys(m.exams[exam]?.sheets ?? {}).length))
      .catch(() => setLearnCount(0))
  }, [exam])

  if (!data || !index || !exam) return null
  const targets = [exam]
  const tax = index.taxonomy
  const examName = shortName(tax, exam)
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

  // Revision queue summary for Today's Focus
  const queue = revisionQueue(data.attempts, data.bookmarks, data.notes).filter((d) => inExam(d, tax, exam))
  const due = dueByChapter(queue, now)
  const dueN = due.reduce((s, c) => s + c.n, 0)
  const topDue = due[0]

  // Resume chapter info
  let resumeChapter: { title: string; left: number; to: string } | null = null
  let cont = null
  if (lastPr) {
    const { chapter } = chapterOf(tax, lastPr.subject, lastPr.chapter)
    const key = `${lastPr.subject}/${lastPr.chapter}`
    const ch = [...latest.values()].filter((a) => `${a.subject}/${a.chapter}` === key)
    const total = Math.max(0, ...targets.map((e) => index.counts[e]?.[key]?.n ?? 0))
    const left = Math.max(0, total - ch.length)
    const a = acc(ch)
    if (left > 0) {
      resumeChapter = {
        title: chapter?.name ?? lastPr.chapter,
        left,
        to: `/practice/${lastPr.subject}/${lastPr.chapter}?status=unsolved`,
      }
    }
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

  const attemptedFiles = new Set(data.mocks.map((m) => m.file))
  const nextPaper = index.papers.find((pp) => targets.includes(pp.exam) && !attemptedFiles.has(pp.file))
  const weakest = weak[0]
  const topWt = weightage(index, exam)[0]
  const topChapter = topWt ? (() => {
    const [s, c] = topWt.key.split('/')
    return {
      title: chapterOf(tax, s!, c!).chapter?.name ?? c!,
      pct: topWt.pct,
      to: `/practice/${s}/${c}`,
    }
  })() : null

  const hasAnalysis = !!withAnalysis?.has(exam)
  const hasLearn = learnCount > 0
  const facts = examFacts(index, exam)
  const examPapers = index.papers.filter((pp) => pp.exam === exam)
  const fieldTone = info?.category ? (FIELD[info.category] ?? FALLBACK).tone : 'accent'

  const pickStage = (next: PrepFocus) => {
    setPrepStage(next)
    savePrepFocus(exam, next)
  }

  const todayDone = todayCount(data.attempts)
  const goal = data.profile.goal ?? 0
  const goalTail = goal > 0 && todayDone < goal ? ` · ${goal - todayDone} to hit today’s goal` : ''
  const goalReached = goal > 0 && todayDone >= goal

  const warmUp = dueN > 0 && topDue
    ? { to: `/practice/${topDue.subject}/${topDue.chapter}?status=due&exam=${exam}`, sub: `${Math.min(5, dueN)} due revision${dueN === 1 ? '' : 's'} waiting${goalTail}` }
    : weakest
      ? { to: `/practice/${weakest.subject}/${weakest.chapter}?sub=${weakest.subtopic}&status=wrong`, sub: `Quick drill on your weakest topic (${pct(weakest.a)} accuracy)${goalTail}` }
      : resumeChapter
        ? { to: resumeChapter.to, sub: `Knock out 5 quick questions in ${resumeChapter.title}${goalTail}` }
        : topChapter
          ? { to: `${topChapter.to}?status=unsolved`, sub: `5 high-yield questions from ${topChapter.title} (${topChapter.pct.toFixed(1)}% weightage)${goalTail}` }
          : { to: `/practice/${exam}`, sub: `5 quick ${examName} questions to kick off today’s streak${goalTail}` }

  const plan = buildTodayPlan({
    exam,
    examName,
    prepFocus: prepStage,
    daysToExam: p.daysToExam,
    activeMock: active ? {
      title: active.title,
      answered: Object.keys(active.answers).length,
      to: active.custom ? `/test/${active.id}` : mockPath(active),
      isCustom: !!active.custom,
    } : null,
    resumeChapter,
    dueRevision: dueN > 0 && topDue ? {
      count: dueN,
      chapterName: chapterOf(tax, topDue.subject, topDue.chapter).chapter?.name ?? topDue.chapter,
      to: `/practice/${topDue.subject}/${topDue.chapter}?status=due&exam=${exam}`,
    } : null,
    weakSubtopic: weakest ? {
      title: chapterOf(tax, weakest.subject, weakest.chapter).chapter?.subtopics[weakest.subtopic] ?? weakest.subtopic,
      accuracyPct: pct(weakest.a),
      to: `/practice/${weakest.subject}/${weakest.chapter}?sub=${weakest.subtopic}&status=wrong`,
    } : null,
    nextMock: nextPaper ? {
      title: paperTitle(nextPaper),
      count: nextPaper.sections.some((s) => s.optional) ? 65 : nextPaper.count,
      to: mockPath(nextPaper),
    } : null,
    topChapter,
    hasLearn,
    hasAnalysis,
  })

  // Readiness coverage
  const secs = examSections(tax, exam)
  const totalCh = secs.reduce((s, sec) => s + sec.chapters.length, 0)
  const doneCh = new Set(data.attempts.filter((a) => a.exams.includes(exam)).map((a) => `${a.subject}/${a.chapter}`)).size
  const covPct = totalCh ? Math.round((100 * doneCh) / totalCh) : 0
  const pace = paceLine(doneCh, totalCh, p.daysToExam)
  const nextEv = nextEvent(info)

  return (
    <div className="home">
      <div className="grid" style={{ gap: 20 }}>
        {/* 1. Exam-Tinted Greeting, Switcher & DNA Strip */}
        <div className={`hello-card t-${fieldTone}`}>
          <div className="hello-main">
            <span className="eyebrow">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
            <h1 className="h-page">{greet()}, {data.profile.name.split(' ')[0]}</h1>
            <div className="target">
              {focus.map((id) => (
                <button key={id} className={`chip ${id === exam ? 'on' : ''}`} aria-pressed={id === exam} onClick={() => setActive(id)}>{tax.exams[id]}</button>
              ))}
              <button className="chip" onClick={openPicker}>+ Switch / Add</button>
            </div>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <span className={`pill ${owned.includes(exam) ? 'ok' : access && onTrial(access) ? 'warnp' : ''}`}>{owned.includes(exam) ? 'Unlocked' : access && onTrial(access) ? `Trial · ${trialDaysLeft(access)} day${trialDaysLeft(access) === 1 ? '' : 's'} left` : 'Free preview'}</span>
              {p.phase && <span className={`pill ${PHASE[p.phase].tone}`}>{PHASE[p.phase].label}</span>}
              {sessionLabel && <Link className="fine" to={`/exams/${exam}#dates`}>{sessionLabel} · change</Link>}
            </div>
            <ExamDnaStrip info={info} paper={examPapers[0]} />
          </div>
          <div className="hello-stats">
            {p.daysToExam != null && <div className="cd-tile"><b>{p.expected ? '~' : ''}{p.daysToExam}</b><span>days to {examName}</span></div>}
            <div><b>{streak(data.attempts).current}</b><span>day streak</span></div>
            <div><b>{data.attempts.filter((a) => a.at > Date.now() - 7 * DAY).length}</b><span>answers this week</span></div>
            <div><b>{latest.size}</b><span>solved in {examName}</span></div>
          </div>
        </div>

        {/* 2. Promoted Today's Focus Action Deck + Live Stage Switcher */}
        <section className="today-deck card pad" aria-label="Today's Focus">
          <div className="row between" style={{ gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
            <div className="sec-title" style={{ marginBottom: 0 }}>
              <span>Today’s Focus · {examName}</span>
            </div>
            <div className="focus-pills" role="group" aria-label="Prep stage">
              {STAGE_LABELS.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className={`chip${prepStage === st.id ? ' on' : ''}`}
                  aria-pressed={prepStage === st.id}
                  onClick={() => pickStage(st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
          <div className="warmup-bar">
            <div className="warmup-main">
              <span className="warmup-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
                </svg>
              </span>
              <div>
                <div className="row" style={{ gap: 8 }}>
                  <b>5-Min Daily Warm-Up</b>
                  {goalReached && <span className="pill ok">Goal reached ✓</span>}
                </div>
                <p>{warmUp.sub}</p>
              </div>
            </div>
            <Link className="btn primary sm" to={warmUp.to}>Start warm-up →</Link>
          </div>
          <div className="plan-card" style={{ marginBottom: 0 }}>
            {plan.map((r, i) => (
              <div className="plan-row" key={r.key}>
                <span className="pc-ic">{i + 1}</span>
                <div>
                  <div className="row" style={{ gap: 8 }}>
                    <b>{r.title}</b>
                    {r.tag && <span className="pill">{r.tag}</span>}
                  </div>
                  <span className="muted">{r.sub}</span>
                </div>
                <Link className="btn primary sm" to={r.to}>{r.go}</Link>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Per-Exam Subject Mastery Cards */}
        <SubjectMasteryCard exam={exam} examName={examName} index={index} latest={latest} />

        {/* 4. Exam-Specific Bento Strip */}
        <section aria-label={`${examName} resources`}>
          <div className="sec-title">{examName} toolkit</div>
          <div className="bento-grid">
            {hasLearn && (
              <Link className="card bento-card" to={`/learn/${exam}`}>
                <span className="eyebrow">Free PDFs</span>
                <b>{examName} Cheat Sheets</b>
                <p className="muted">{learnCount} chapter formula &amp; concept sheets ready to read or download.</p>
                <span className="bento-go">Open Learn →</span>
              </Link>
            )}
            {hasAnalysis && (
              <Link className="card bento-card" to={`/analysis/${exam}`}>
                <span className="eyebrow">Data &amp; trends</span>
                <b>PYQ Weightage &amp; Analysis</b>
                <p className="muted">See rising chapters, tier rankings, and difficulty trends across years.</p>
                <span className="bento-go">Explore analysis →</span>
              </Link>
            )}
            {facts.papers > 0 && (
              <Link className="card bento-card" to="/mocks">
                <span className="eyebrow">Past papers</span>
                <b>{facts.papers} {examName} Timed Mocks</b>
                <p className="muted">{facts.yearFrom && facts.yearTo ? `Full papers from ${facts.yearFrom} to ${facts.yearTo}` : 'Real CBT timer & official marking'}.</p>
                <span className="bento-go">Open mocks →</span>
              </Link>
            )}
            {facts.questions > 0 && (
              <Link className="card bento-card" to={`/tests/${exam}/new`}>
                <span className="eyebrow">Custom test</span>
                <b>Build a {examName} Test</b>
                <p className="muted">Pick specific chapters, difficulty, and timer from {facts.questions.toLocaleString('en-IN')} questions.</p>
                <span className="bento-go">Build test →</span>
              </Link>
            )}
            {!!info?.guides?.length && (
              <div className="card bento-card">
                <span className="eyebrow">Next stages</span>
                <b>{examName} Stage Guides</b>
                <p className="muted">Written tests &amp; interview prep beyond the CBT exam.</p>
                <div className="row" style={{ gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                  {info.guides.map((g) => (
                    <Link key={g.id} className="chip" to={`/exams/${exam}/guide/${g.id}`}>{g.kicker}</Link>
                  ))}
                </div>
              </div>
            )}
            <div className="card bento-card">
              <span className="eyebrow">Official hub</span>
              <b>{examName} Exam Details</b>
              <p className="muted">Dates, pattern, eligibility, syllabus &amp; past cut-offs in one clean hub.</p>
              <div className="row" style={{ gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                <Link className="chip" to={`/exams/${exam}#dates`}>Dates</Link>
                <Link className="chip" to={`/exams/${exam}#pattern`}>Pattern</Link>
                <Link className="chip" to={`/exams/${exam}#syllabus`}>Syllabus</Link>
                {!!info?.past_stats?.length && <Link className="chip" to={`/exams/${exam}#results`}>Cutoffs</Link>}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Phase Spotlight */}
        {spot && (
          <div className="card pad spot">
            <span className="eyebrow">{spot.eyebrow}</span>
            <h3>{spot.title}</h3>
            <p>{spot.body}</p>
            {ctaEl && <div className="row">{ctaEl}</div>}
          </div>
        )}

        {/* 5. Access / Trial Card */}
        <AccessCard exam={exam} index={index} />

        {/* 6. Continue Last Chapter (when available) */}
        {cont && (
          <div>
            <div className="sec-title">Pick up where you left off</div>
            <div className="cont">{cont}</div>
          </div>
        )}

        {/* 7. Syllabus Readiness & What's New */}
        <div className="readywrap">
          <div className="card pad ready-card">
            <div className="sec-title" style={{ marginBottom: 4 }}>Syllabus coverage · {examName}</div>
            <div className="muted" style={{ fontSize: 12.5, marginBottom: 8 }}>
              {nextEv ? `${nextEv.label} · ${nextEv.date}` : 'Exam date not published yet'}
            </div>
            <Bar v={covPct} />
            <div className="row between" style={{ marginTop: 6, fontSize: 12.5 }}>
              <span className="muted">{doneCh} of {totalCh} chapters touched ({covPct}%)</span>
              <Link to={`/dashboard`} className="dsec-link">Dashboard →</Link>
            </div>
            {pace && <p className="fine" style={{ marginTop: 6 }}>{pace}</p>}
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

      {/* Personalized Right Side Palette */}
      <aside className="grid home-side" style={{ alignContent: 'start' }}>
        <GoalCard />
        <ExamScoreCard exam={exam} examName={examName} index={index} mocks={data.mocks} />
        {info && <DatesCard info={info} p={p} now={now} />}
        <MostAskedCard index={index} exam={exam} />
        {info && <CutoffCard info={info} />}
        <BookmarksCard limit={4} />
      </aside>
    </div>
  )
}
