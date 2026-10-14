import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { useApp, useOwnedExams } from '../state'
import { Loading, PaperList, SyllabusColumns, shortName } from '../components/ui'
import { acc, latestByQ, pct } from '../lib/stats'
import { fmtMarks } from '../lib/scoring'
import { examPhase, hasPractice, loadExamInfo, loadExamsCatalog, nextEvent, type ExamInfo } from '../lib/exams'
import { examFacts } from '../lib/examFacts'
import { useExamLive } from '../lib/useExamLive'
import { ApplySection, BuyBox, CounsellingSection, DatesSection, ExamHero, PatternSection, PrepareSection, ResultsSection, Section, SideCard, SyllabusSection, hasApply } from '../components/ExamSections'
import { Catalog } from '../components/Catalog'
import { paperTitle } from '../lib/content'
import { onTrial, trialDaysLeft } from '../lib/paywall'
import { examFaq } from '../lib/examFaq'
import { useTitle } from '../lib/useTitle'

/** /exams: every exam we track, grouped by field, on-site or not. */
export function ExamsCatalog() {
  useTitle('All exams: syllabus, pattern & practice')
  const { index } = useApp()
  const [count, setCount] = useState<number | null>(null)
  useEffect(() => { loadExamsCatalog().then((c) => setCount(c.exams.length)) }, [])
  if (!index) return <Loading what="Loading exams" />
  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="page-head">
        <span className="eyebrow">Exams</span>
        <h1>Every exam we cover</h1>
        <p>Syllabus, pattern, dates and eligibility for {count ?? 'all'} competitive exams — with practice and full mocks wherever we've built them.</p>
      </div>
      <Catalog />
    </div>
  )
}

/** /exams/:id: full editorial info for the exam, merged with this site's live pattern/syllabus/papers when it has content, and with the live timeline (content/live) when it has one. */
export function ExamDetail() {
  const { id = '' } = useParams()
  const { index, data, setSession, user, access, setTargets, notify } = useApp()
  const owned = useOwnedExams()
  const [info, setInfo] = useState<ExamInfo | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [names, setNames] = useState<Record<string, string>>({})
  const live = useExamLive(id)
  useTitle(info ? `${info.name} syllabus, pattern & practice` : undefined)
  const { hash } = useLocation()
  const [tab, setTab] = useState(() => hash.slice(1))
  const bar = useRef<HTMLElement>(null)
  // links from Home and the hero use #dates / #prepare: open that tab and bring the tab bar into view
  useEffect(() => {
    const open = () => { const h = location.hash.slice(1); if (!h) return; setTab(h); requestAnimationFrame(() => bar.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })) }
    if (info) open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [info, hash])
  useEffect(() => { setTab(location.hash.slice(1)) }, [id])

  useEffect(() => {
    setInfo(null); setNotFound(false)
    loadExamInfo(id).then(setInfo, () => setNotFound(true))
  }, [id])
  useEffect(() => { loadExamsCatalog().then((c) => setNames(Object.fromEntries(c.exams.map((e) => [e.id, e.name])))) }, [])

  if (!index) return null
  if (notFound) return <Navigate to="/exams" replace />
  if (!info) return <Loading what="Loading exam" />

  const now = Date.now()
  const p = examPhase(info, live, now, data?.profile.sessions?.[id])
  const sessionLabel = (live?.sessions?.length ?? 0) > 1 ? live!.sessions!.find((s) => s.key === p.session)?.label : undefined
  const liveP = hasPractice(index, id)
  const papers = index.papers.filter((x) => x.exam === id)
  const latest = papers[0]
  const isOwned = owned.includes(id)
  const signedIn = !!user && !user.local
  const onFreeTrial = signedIn && !!access && onTrial(access)
  const legacyNext = nextEvent(info)
  const buy = { id, owned: isOwned, signedIn, trialLeft: onFreeTrial ? trialDaysLeft(access!) : null, facts: examFacts(index, id) }
  const following = !!data?.profile.targets.includes(id)
  const toggleFollow = () => { if (!data) return; setTargets(following ? data.profile.targets.filter((x) => x !== id) : [...data.profile.targets, id]); notify(following ? `Stopped following ${info.name}` : `Following ${info.name}: its dates are on Home now`) }
  const faq = examFaq(info)
  const neg = (m: number[], f = 0) => (f ? m.map((x) => `−${fmtMarks(x * f)}`).join(' or ') : '0')
  const hasDates = p.events.length > 0 || !!info.timeline?.events?.some((e) => e.date)
  const hasPattern = !!info.pattern?.papers?.length || (liveP && !!latest)
  const tabs = [
    { id: 'dates', label: 'Dates', show: hasDates },
    { id: 'apply', label: 'Eligibility & apply', show: hasApply(info) },
    { id: 'pattern', label: 'Pattern', show: hasPattern },
    { id: 'syllabus', label: 'Syllabus', show: liveP || !!info.syllabus?.length },
    { id: 'prepare', label: 'Prepare', show: !!info.prep },
    { id: 'results', label: 'Results & cut-offs', show: !!info.past_stats?.length },
    { id: 'counselling', label: 'Counselling', show: !!(info.counselling?.body || info.counselling?.process) },
    { id: 'practice', label: 'Past papers', show: liveP && papers.length > 0 },
    { id: 'faq', label: 'FAQ', show: faq.length > 0 },
  ].filter((s) => s.show)
  const cur = tabs.find((t) => t.id === tab) ?? tabs[0]
  const mine = data?.attempts.filter((a) => a.exams.includes(id)) ?? []
  const solvedN = latestByQ(mine).size, mocksN = data?.mocks.filter((m) => m.exam === id && m.submittedAt).length ?? 0
  const relatedNames = (info.related ?? []).filter((r) => names[r])

  // This site's own build of the latest paper: sections with their question types and negative marking.
  const siteTable = liveP && latest ? (
    <div className="tscroll">
      <table className="pattern">
        <thead><tr><th>Section</th><th>Type</th><th>Questions</th><th>Marks each</th><th>Negative</th></tr></thead>
        <tbody>
          {latest.sections.map((s) => {
            const n = s.negative?.length ? s.negative.map((x) => (x ? `−${fmtMarks(x)}` : '0')).join(' or ') : neg(s.marks ?? [], latest.negative_fraction[s.type])
            return (
              <tr key={s.id}>
                {/* GATE XL-style sections have no single type (choose-one-of-N optional sections) — never assume it's set */}
                <td>{s.name}</td><td>{s.type ? s.type.toUpperCase() : s.optional ? 'Optional' : '—'}{s.partial ? ' · partial' : ''}</td>
                <td>{s.count}{s.attempt_limit ? ` (attempt ${s.attempt_limit})` : ''}</td>
                <td>{(s.marks ?? []).join(' or ')}</td>
                <td className={n === '0' ? 'zero' : 'neg'}>{n}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  ) : null

  const pick = (t: string) => { setTab(t); history.replaceState(null, '', `#${t}`) }
  return (
    <div className="xpage">
      <ExamHero
        info={info} p={p} now={now} sessionLabel={sessionLabel} hasLive={!!live}
        legacyNext={legacyNext ? { label: legacyNext.label, date: legacyNext.date, ts: legacyNext.ts, upcoming: legacyNext.upcoming } : null}
        buy={liveP ? buy : undefined}
      />
      <div className="xp-layout">
        <div className="xp-mainc">
          <nav className="xtabs" role="tablist" aria-label="Exam details" ref={bar}>
            {tabs.map((t) => <button key={t.id} role="tab" aria-selected={t.id === cur?.id} className={t.id === cur?.id ? 'on' : ''} onClick={() => pick(t.id)}>{t.label}</button>)}
          </nav>
          <div className="xpanel" role="tabpanel">
            {cur?.id === 'dates' && <DatesSection info={info} live={live} p={p} now={now} onPick={(k) => setSession(id, k)} />}
            {cur?.id === 'apply' && <ApplySection info={info} />}
            {cur?.id === 'pattern' && <PatternSection info={info} site={siteTable ? { title: paperTitle(latest), node: siteTable } : undefined} />}
            {cur?.id === 'syllabus' && (liveP
              ? <Section id="syllabus" title="Syllabus" lead="Every chapter of this exam with how often it is asked, your progress and accuracy. A row opens it in Practice."><SyllabusColumns exam={id} /></Section>
              : <SyllabusSection info={info} />)}
            {cur?.id === 'prepare' && <PrepareSection info={info} daysToExam={p.daysToExam} />}
            {cur?.id === 'results' && <ResultsSection info={info} />}
            {cur?.id === 'counselling' && <CounsellingSection info={info} />}
            {cur?.id === 'practice' && <Section id="practice" title="Past papers as timed mocks" action={<Link to="/mocks" className="dsec-link">All mocks</Link>}><PaperList papers={papers.slice(0, 8)} /></Section>}
            {cur?.id === 'faq' && <Section id="faq" title="Frequently asked questions"><div className="faq">{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></Section>}
          </div>
        </div>
        <div className="xp-rail">
          {liveP && <BuyBox buy={buy} />}
          {liveP && (mine.length > 0 || mocksN > 0) && (
            <div className="card pad xp-mine">
              <div className="sec-title"><span>Your {shortName(index.taxonomy, id)}</span><Link to={`/dashboard?exam=${id}`}>Dashboard</Link></div>
              <dl className="kv">
                <div><dt>Solved</dt><dd className="num">{solvedN.toLocaleString('en-IN')}</dd></div>
                <div><dt>Correct</dt><dd>{pct(acc(mine))}</dd></div>
                <div><dt>Mocks finished</dt><dd className="num">{mocksN}</dd></div>
              </dl>
            </div>
          )}
          <SideCard info={info} p={p} now={now} legacyNext={legacyNext ? { label: legacyNext.label, date: legacyNext.date, ts: legacyNext.ts, upcoming: legacyNext.upcoming } : null} />
          {!liveP && (
            <div className="card pad">
              <div className="sec-title"><span>Follow this exam</span></div>
              <p className="muted" style={{ fontSize: 13.5, marginBottom: 10 }}>Practice for {info.name} is being added. Follow it to get its countdown and dates on Home.</p>
              <button className={`btn sm${following ? '' : ' primary'}`} onClick={toggleFollow} aria-pressed={following}>{following ? '✓ Following' : 'Follow for dates'}</button>
            </div>
          )}
          {relatedNames.length > 0 && (
            <div className="card pad">
              <div className="sec-title"><span>Related exams</span></div>
              <div className="row" style={{ gap: 6 }}>{relatedNames.map((r) => <Link key={r} className="chip" to={`/exams/${r}`}>{names[r]}</Link>)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
