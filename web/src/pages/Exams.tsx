import { useEffect, useState } from 'react'
import { useAnalysisExams } from '../lib/analysisLinks'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { useApp, useOwnedExams } from '../state'
import { Loading, PaperList, SyllabusTree, shortName } from '../components/ui'
import { fmtMarks } from '../lib/scoring'
import { examPhase, hasPractice, loadExamInfo, loadExamsCatalog, nextEvent, type ExamInfo } from '../lib/exams'
import { examFacts } from '../lib/examFacts'
import { useExamLive } from '../lib/useExamLive'
import { ApplySection, CounsellingSection, DatesSection, ExamHero, GuidesSection, PatternSection, Points, PrepareSection, Steps, RelatedChips, ResultsSection, Section, SectionBar, SideCard, SyllabusSection, TrendsSection, hasApply } from '../components/ExamSections'
import { weightage } from '../lib/examFacts'
import { Catalog } from '../components/Catalog'
import { ShareCard } from '../components/ShareCard'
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
  const { index, data, setSession, user, access } = useApp()
  const owned = useOwnedExams()
  const [info, setInfo] = useState<ExamInfo | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [names, setNames] = useState<Record<string, string>>({})
  const live = useExamLive(id)
  const withAnalysis = useAnalysisExams()
  useTitle(info ? `${info.name} syllabus, pattern & practice` : undefined)
  const { hash } = useLocation()
  useEffect(() => { if (info && hash) document.getElementById(hash.slice(1))?.scrollIntoView() }, [info, hash]) // links from Home use #dates / #prepare

  useEffect(() => {
    setInfo(null); setNotFound(false)
    loadExamInfo(id).then(setInfo, () => setNotFound(true))
  }, [id])
  useEffect(() => { loadExamsCatalog().then((c) => setNames(Object.fromEntries(c.exams.map((e) => [e.id, e.name])))) }, [])

  if (!index) return <Loading what="Loading" />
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
  const faq = examFaq(info)
  const neg = (m: number[], f = 0) => (f ? m.map((x) => `−${fmtMarks(x * f)}`).join(' or ') : '0')
  const hasDates = p.events.length > 0 || !!info.timeline?.events?.some((e) => e.date)
  const hasPattern = !!info.pattern?.papers?.length || (liveP && !!latest)
  const sections = [
    { id: 'overview', label: 'Overview', show: true },
    { id: 'dates', label: 'Dates', show: hasDates },
    { id: 'apply', label: 'Apply', show: hasApply(info) },
    { id: 'pattern', label: 'Pattern', show: hasPattern },
    { id: 'guides', label: 'Stage guides', show: !!info.guides?.length },
    { id: 'syllabus', label: 'Syllabus', show: liveP || !!info.syllabus?.length },
    { id: 'trends', label: 'Trends', show: liveP && weightage(index, id).length > 0 },
    { id: 'analysis', label: 'Analysis', show: !!withAnalysis?.has(id) },
    { id: 'prepare', label: 'Prepare', show: !!info.prep },
    { id: 'results', label: 'Results & cutoffs', show: !!info.past_stats?.length },
    { id: 'counselling', label: 'Counselling', show: !!(info.counselling?.body || info.counselling?.process) },
    { id: 'practice', label: 'Practice', show: liveP && papers.length > 0 },
  ].filter((s) => s.show)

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

  return (
    <div className="grid" style={{ gap: 24 }}>
      <ExamHero
        info={info} p={p} now={now} sessionLabel={sessionLabel} hasLive={!!live}
        legacyNext={legacyNext ? { label: legacyNext.label, date: legacyNext.date, ts: legacyNext.ts, upcoming: legacyNext.upcoming } : null}
        buy={liveP ? { id, owned: isOwned, signedIn, trialLeft: onFreeTrial ? trialDaysLeft(access!) : null, facts: examFacts(index, id) } : undefined}
      />

      <SectionBar items={sections} />

      <div className="detail-grid">
        <div className="grid" style={{ gap: 18 }}>
          <DatesSection info={info} live={live} p={p} now={now} onPick={(k) => setSession(id, k)} />

          {hasApply(info) && <ApplySection info={info} />}

          <PatternSection info={info} site={siteTable ? { title: paperTitle(latest), node: siteTable } : undefined} />

          <GuidesSection info={info} />

          {liveP ? (
            <Section id="syllabus" title="Syllabus" lead="Your progress in each unit: solved out of total, and accuracy.">
              <SyllabusTree exam={id} />
            </Section>
          ) : <SyllabusSection info={info} />}

          {liveP && <TrendsSection index={index} exam={id} />}
          {withAnalysis?.has(id) && (
            <Section id="analysis" title={`${info.name} analysis`} lead="Every chapter and subtopic ranked by how often past papers asked it, with trends, tiers, difficulty by year and a study order.">
              <p className="muted">See which chapters carry the most marks, which are rising or falling, how the paper pattern changed, and where to start if time is short. Free for everyone.</p>
              <p><Link className="btn primary" to={`/analysis/${id}`}>Open the {shortName(index.taxonomy, id)} analysis →</Link></p>
            </Section>
          )}
          <PrepareSection info={info} daysToExam={p.daysToExam} />
          <ResultsSection info={info} />
          <CounsellingSection info={info} />

          {liveP && papers.length > 0 && (
            <Section id="practice" title="Practice on Prep Vault" action={<Link to="/mocks" className="dsec-link">See all mocks →</Link>}>
              <PaperList papers={papers.slice(0, 6)} />
            </Section>
          )}

          {faq.length > 0 && (
            <Section id="faq" title="Frequently asked questions">
              <div className="faq">{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
            </Section>
          )}

          {!!info.related?.some((r) => names[r]) && <RelatedChips ids={info.related} names={names} />}
          <ShareCard
            title={`Share ${info.name} with a friend`}
            subtitle="Syllabus, exam pattern, past papers & chapter-wise practice in one place."
            text={liveP ? `${info.name} past papers, CBT mocks and chapter-wise practice with solutions on Prep Vault (free preview + 7-day trial):` : `${info.name} syllabus, exam pattern, eligibility and key dates on Prep Vault:`}
            path={`/exams/${id}`}
            campaign="exam-share"
          />
        </div>

        <SideCard info={info} p={p} now={now} legacyNext={legacyNext ? { label: legacyNext.label, date: legacyNext.date, ts: legacyNext.ts, upcoming: legacyNext.upcoming } : null} />
      </div>
    </div>
  )
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** /exams/:id/guide/:gid: one stage guide of an exam (content/exams/<id>.json `guides`), e.g. the Tier II written test or the interview. Public, so it is prerendered too. */
export function ExamGuide() {
  const { id = '', gid = '' } = useParams()
  const [info, setInfo] = useState<ExamInfo | null>(null)
  const [notFound, setNotFound] = useState(false)
  useEffect(() => { setInfo(null); setNotFound(false); loadExamInfo(id).then(setInfo, () => setNotFound(true)) }, [id])
  const g = info?.guides?.find((x) => x.id === gid)
  useTitle(info && g ? `${info.name} ${g.title}` : undefined)
  useEffect(() => { window.scrollTo(0, 0) }, [id, gid])
  if (notFound) return <Navigate to="/exams" replace />
  if (!info) return <Loading what="Loading guide" />
  if (!g) return <Navigate to={`/exams/${id}`} replace />
  const others = (info.guides ?? []).filter((x) => x.id !== g.id)
  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="page-head">
        <Link to={`/exams/${id}#guides`} className="back-link">← {info.name}</Link>
        <span className="eyebrow">{g.kicker}</span>
        <h1>{g.title}</h1>
        <p>{g.summary}</p>
      </div>
      {!!g.facts?.length && <div className="gfacts">{g.facts.map((f) => <div key={f.label}><span>{f.label}</span><b>{f.value}</b></div>)}</div>}
      {g.sections.map((s) => (
        <Section key={s.title} id={slug(s.title)} title={s.title} lead={s.lead}>
          <Steps items={s.steps} />
          <Points items={s.points} />
          {s.table && (
            <div className="tscroll"><table className="pattern">
              <thead><tr>{s.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{s.table.rows.map((r) => <tr key={r.join('|')}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
            </table></div>
          )}
          {s.note && <p className="note-box">{s.note}</p>}
        </Section>
      ))}
      <div className="card pad gnext">
        <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
          <Link className="btn primary sm" to={`/practice/${id}`}>Practise {info.name}</Link>
          <Link className="btn sm" to={`/exams/${id}`}>Exam page</Link>
          {others.map((o) => <Link key={o.id} className="btn sm" to={`/exams/${id}/guide/${o.id}`}>{o.kicker}: {o.title}</Link>)}
        </div>
        <p className="fine" style={{ marginTop: 10 }}>Compiled from public reports and the exam's published pattern. The organiser's own notification{info.official_website ? ` (${info.official_website.replace(/^https?:\/\//, '')})` : ''} is the final word: check it before relying on any detail.</p>
      </div>
    </div>
  )
}
