import { useEffect, useState } from 'react'
import { useAnalysisExams } from '../lib/analysisLinks'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { useApp, useOwnedExams } from '../state'
import { Loading, PaperList, SyllabusTree, shortName } from '../components/ui'
import { fmtMarks } from '../lib/scoring'
import { examPhase, hasPractice, loadExamInfo, loadExamsCatalog, nextEvent, type ExamInfo } from '../lib/exams'
import { examFacts, weightage } from '../lib/examFacts'
import { feeRange } from '../lib/examView'
import { ok } from '../lib/examFaq'
import { availableExamTabs, tabForHash, type ExamTabId } from '../lib/examTabs'
import { useExamLive } from '../lib/useExamLive'
import { ApplySection, CounsellingSection, DatesSection, ExamHero, GuidesSection, PatternSection, Points, PrepareSection, Steps, RelatedChips, ResultsSection, Section, SideCard, SyllabusSection, TrendsSection, hasApply } from '../components/ExamSections'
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

/** /exams/:id: 5-tab Exam Hub merging editorial info, live timeline, and practice/analysis data. */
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

  useEffect(() => {
    setInfo(null); setNotFound(false)
    loadExamInfo(id).then(setInfo, () => setNotFound(true))
  }, [id])
  useEffect(() => { loadExamsCatalog().then((c) => setNames(Object.fromEntries(c.exams.map((e) => [e.id, e.name])))) }, [])

  const now = Date.now()
  const p = info ? examPhase(info, live, now, data?.profile.sessions?.[id]) : null
  const liveP = index ? hasPractice(index, id) : false
  const papers = index ? index.papers.filter((x) => x.exam === id) : []
  const hasDates = p ? p.events.length > 0 || !!info?.timeline?.events?.some((e) => e.date) : false
  const hasCounselling = !!(info?.counselling?.body || info?.counselling?.process)
  const hasOverview = true
  const hasPattern = !!info?.pattern?.papers?.length || (liveP && papers.length > 0)
  const hasSyllabus = liveP || !!info?.syllabus?.length
  const hasApplyTab = info ? hasApply(info) : false
  const hasTrends = !!(liveP && index && weightage(index, id).length > 0) || !!withAnalysis?.has(id) || !!info?.past_stats?.length
  const faq = info ? examFaq(info) : []
  const hasPrepare = !!info?.prep || !!info?.guides?.length || (liveP && papers.length > 0) || faq.length > 0

  const tabs = availableExamTabs({
    overview: hasOverview && (hasDates || hasCounselling || !!info?.eligibility || !!info?.selection_process),
    pattern: hasPattern || hasSyllabus,
    apply: hasApplyTab,
    trends: hasTrends,
    prepare: hasPrepare,
  })
  const tabIds = tabs.map((t) => t.id)
  const [activeTab, setActiveTab] = useState<ExamTabId>(() => tabForHash(hash, tabIds))

  // Sync tab with URL hash & exam switches
  useEffect(() => {
    setActiveTab(tabForHash(hash, tabIds))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, hash, tabIds.join(',')])

  // Scroll to deep-linked anchor inside the newly activated tab
  useEffect(() => {
    if (!info || !hash) return
    const targetId = hash.slice(1)
    const el = document.getElementById(targetId)
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' })
  }, [info, hash, activeTab])

  if (!index) return <Loading what="Loading" />
  if (notFound) return <Navigate to="/exams" replace />
  if (!info || !p) return <Loading what="Loading exam" />

  const sessionLabel = (live?.sessions?.length ?? 0) > 1 ? live!.sessions!.find((s) => s.key === p.session)?.label : undefined
  const latest = papers[0]
  const isOwned = owned.includes(id)
  const signedIn = !!user && !user.local
  const onFreeTrial = signedIn && !!access && onTrial(access)
  const legacyNext = nextEvent(info)
  const neg = (m: number[], f = 0) => (f ? m.map((x) => `−${fmtMarks(x * f)}`).join(' or ') : '0')

  const selectTab = (tabId: ExamTabId) => {
    setActiveTab(tabId)
    const targetHash = tabId === 'overview' ? '' : `#${tabId}`
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${targetHash}`)
    }
  }

  // This site's own build of the latest paper: sections with their question types and negative marking.
  const latestOpt = latest ? latest.sections.filter((s) => s.optional) : []
  const latestPick = latestOpt.length ? Math.min(latestOpt.length, Math.max(1, latest?.optional_pick ?? 2)) : 0
  const siteTable = liveP && latest ? (
    <div className="tscroll">
      <table className="pattern">
        <thead><tr><th>Section</th><th>Type</th><th>Questions</th><th>Marks each</th><th>Negative</th></tr></thead>
        <tbody>
          {latest.sections.map((s) => {
            const n = s.negative?.length ? s.negative.map((x) => (x ? `−${fmtMarks(x)}` : '0')).join(' or ') : neg(s.marks ?? [], latest.negative_fraction[s.type])
            return (
              <tr key={s.id}>
                <td>{s.name}</td><td>{s.type ? s.type.toUpperCase() : s.optional ? 'Optional' : '—'}{s.partial ? ' · partial' : ''}</td>
                <td>{s.count}{s.attempt_limit ? ` (attempt ${s.attempt_limit})` : ''}</td>
                <td>{(s.marks ?? []).join(' or ')}</td>
                <td className={n === '0' ? 'zero' : 'neg'}>{n}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {latestOpt.length > 0 && (
        <p className="fine" style={{ marginTop: 8 }}>
          Compulsory sections + choose any <b>{latestPick}</b> of {latestOpt.length} optional sections during the exam (65 questions evaluated, {latest.total_marks} marks total).
        </p>
      )}
    </div>
  ) : null

  const feeSummary = feeRange(info.fees) ?? (ok(info.application_fee) ? info.application_fee : undefined)
  const glanceRows: [string, string][] = ([
    ['Selection', info.selection_process],
    ['Fee', feeSummary],
    ['Age limit', ok(info.eligibility?.age) ? info.eligibility?.age : undefined],
    ['Attempts', ok(info.eligibility?.attempts) ? info.eligibility?.attempts : undefined],
  ] as [string, string | undefined][]).filter((r): r is [string, string] => !!r[1])

  return (
    <div className="grid" style={{ gap: 22 }}>
      <ExamHero
        info={info} p={p} now={now} sessionLabel={sessionLabel} hasLive={!!live}
        legacyNext={legacyNext ? { label: legacyNext.label, date: legacyNext.date, ts: legacyNext.ts, upcoming: legacyNext.upcoming } : null}
        buy={liveP ? { id, owned: isOwned, signedIn, trialLeft: onFreeTrial ? trialDaysLeft(access!) : null, facts: examFacts(index, id) } : undefined}
      />

      {tabs.length > 0 && (
        <div className="anchor-bar exam-hub-bar">
          <div className="dash-tabs" role="tablist" aria-label={`${info.name} sections`}>
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                className={`chip${activeTab === t.id ? ' on' : ''}`}
                onClick={() => selectTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="detail-grid">
        <div className="grid exam-tabpanel" key={activeTab} role="tabpanel" style={{ gap: 18 }}>
          {activeTab === 'overview' && (
            <>
              {glanceRows.length > 0 && (
                <Section id="glance" title="At a glance" lead="Key rules and requirements at a quick scan.">
                  <div className="facts">
                    {glanceRows.map(([l, v]) => (
                      <div key={l}><span className="l">{l}</span><span className="v">{v}</span></div>
                    ))}
                  </div>
                </Section>
              )}
              <DatesSection info={info} live={live} p={p} now={now} onPick={(k) => setSession(id, k)} />
              <CounsellingSection info={info} />
              {!hasDates && !hasCounselling && glanceRows.length === 0 && (
                <Section id="dates" title="Overview">
                  <p className="muted">Use the tabs above to explore the pattern, syllabus, eligibility, and preparation guides for {info.name}.</p>
                </Section>
              )}
            </>
          )}

          {activeTab === 'pattern' && (
            <>
              <PatternSection info={info} site={siteTable ? { title: paperTitle(latest), node: siteTable } : undefined} />
              {liveP ? (
                <Section id="syllabus" title="Syllabus" lead="Your progress in each unit: solved out of total, and accuracy.">
                  <SyllabusTree exam={id} />
                </Section>
              ) : <SyllabusSection info={info} />}
            </>
          )}

          {activeTab === 'apply' && hasApplyTab && <ApplySection info={info} />}

          {activeTab === 'trends' && (
            <>
              {liveP && <TrendsSection index={index} exam={id} />}
              {withAnalysis?.has(id) && (
                <Section id="analysis" title={`${info.name} analysis`} lead="Every chapter and subtopic ranked by how often past papers asked it, with trends, tiers, difficulty by year and a study order.">
                  <p className="muted">See which chapters carry the most marks, which are rising or falling, how the paper pattern changed, and where to start if time is short. Free for everyone.</p>
                  <p><Link className="btn primary" to={`/analysis/${id}`}>Open the {shortName(index.taxonomy, id)} analysis →</Link></p>
                </Section>
              )}
              <ResultsSection info={info} />
            </>
          )}

          {activeTab === 'prepare' && (
            <>
              <PrepareSection info={info} daysToExam={p.daysToExam} />
              <GuidesSection info={info} />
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
            </>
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
