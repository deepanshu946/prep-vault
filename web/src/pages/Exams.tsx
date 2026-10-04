import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { useApp, useOwnedExams } from '../state'
import { Loading, PaperList, SyllabusTree, shortName } from '../components/ui'
import { fmtMarks } from '../lib/scoring'
import { examPhase, hasPractice, loadExamInfo, loadExamsCatalog, nextEvent, type ExamInfo } from '../lib/exams'
import { PHASE, clipFact } from '../lib/examView'
import { useExamLive } from '../lib/useExamLive'
import { ApplySection, CounsellingSection, CountdownTiles, DatesSection, PatternSection, PrepareSection, RelatedChips, ResultsSection, Section, SectionBar, SideCard, SyllabusSection, hasApply } from '../components/ExamSections'
import { Catalog } from '../components/Catalog'
import { paperTitle } from '../lib/content'
import { PACK_PRICE_INR, TRIAL_DAYS, onTrial, trialDaysLeft } from '../lib/paywall'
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
  useTitle(info ? `${info.name} syllabus, pattern & practice` : undefined)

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
  const faq = examFaq(info)
  const neg = (m: number[], f = 0) => (f ? m.map((x) => `−${fmtMarks(x * f)}`).join(' or ') : '0')
  const hasDates = p.events.length > 0 || !!info.timeline?.events?.some((e) => e.date)
  const hasPattern = !!info.pattern?.papers?.length || (liveP && !!latest)
  const sections = [
    { id: 'overview', label: 'Overview', show: true },
    { id: 'dates', label: 'Dates', show: hasDates },
    { id: 'apply', label: 'Apply', show: hasApply(info) },
    { id: 'pattern', label: 'Pattern', show: hasPattern },
    { id: 'syllabus', label: 'Syllabus', show: liveP || !!info.syllabus?.length },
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
      <div className="detail-hero" id="overview">
        <div>
          <span className="eyebrow">{info.category}{info.conducting_body ? ` · ${info.conducting_body}` : ''}</span>
          <h1>{info.name}</h1>
          {info.full_name && info.full_name !== info.name && <div className="full">{info.full_name}{info.purpose ? ` — ${info.purpose}` : ''}</div>}
          <div className="detail-tags">
            <span className={`pill ${liveP ? 'ok' : 'warnp'}`}>{liveP ? 'Practice available' : 'Info only — practice coming soon'}</span>
            {liveP && <span className="pill">{papers.length} paper{papers.length === 1 ? '' : 's'} on site</span>}
            {p.phase ? <span className={`pill ${PHASE[p.phase].tone}`}>{PHASE[p.phase].label}</span> : live ? <span className="pill">Date not announced</span> : null}
            {info.official_website && <a href={info.official_website} target="_blank" rel="noreferrer">{info.official_website.replace(/^https?:\/\//, '')} ↗</a>}
          </div>
          {(p.exam || live) && <CountdownTiles p={p} sessionLabel={sessionLabel} />}
        </div>
        {liveP && (
          <div className="detail-cta">
            <Link className="btn primary lg" to={`/practice/${id}`}>Start free practice →</Link>
            {!isOwned && <Link className="btn lg" to={`/exams/${id}/unlock`}>Unlock full exam</Link>}
            {/* What a visitor gets for signing up must be said plainly: the trial costs nothing and never turns into a charge. */}
            {!isOwned && !signedIn && (
              <div className="trial-box">
                <b>Sign up free: {TRIAL_DAYS}-day trial of every exam</b>
                <span>Make a free account and every paper and solution opens. We never ask for a card, so nothing is charged unless you choose to buy.</span>
                <Link className="btn sm primary" to="/login?mode=signup">Sign up free</Link>
              </div>
            )}
            {!isOwned && onFreeTrial && (
              <div className="trial-box">
                <b>Your free trial is on: {trialDaysLeft(access!)} day{trialDaysLeft(access!) === 1 ? '' : 's'} left</b>
                <span>Every paper and solution is open. No card needed, nothing to cancel.</span>
              </div>
            )}
            {!isOwned && <p className="price-note">Keep it after the trial: <b>₹{PACK_PRICE_INR[1]}</b> one-time, lifetime. 2 exams ₹{PACK_PRICE_INR[2]} · 4 exams ₹{PACK_PRICE_INR[4]}.</p>}
          </div>
        )}
      </div>

      <div className="qf">
        {[['Conducted by', clipFact(info.conducting_body)], ['Mode', clipFact(info.mode)], ['Frequency', clipFact(info.frequency)], ['Applicants', clipFact(info.approx_applicants)]]
          .filter(([, v]) => v).map(([l, v]) => <div key={l}><div className="l">{l}</div><div className="v" style={{ fontSize: 13, lineHeight: 1.35 }}>{v}</div></div>)}
      </div>

      <SectionBar items={sections} />

      <div className="detail-grid">
        <div className="grid" style={{ gap: 18 }}>
          {p.events.length > 0 ? (
            <DatesSection info={info} live={live} p={p} now={now} onPick={(k) => setSession(id, k)} />
          ) : info.timeline?.events?.some((e) => e.date) ? (
            <Section id="dates" title={`Timeline${info.timeline.cycle ? ` · ${info.timeline.cycle} cycle` : ''}`} lead={info.timeline.typical_months}>
              <div className="tl">{info.timeline.events.filter((e) => e.date).map((e) => <div key={e.event}><span>{e.event}</span><span className="dt">{e.date}</span></div>)}</div>
            </Section>
          ) : null}

          {hasApply(info) && <ApplySection info={info} />}

          <PatternSection info={info} site={siteTable ? { title: paperTitle(latest), node: siteTable } : undefined} />

          {liveP ? (
            <Section id="syllabus" title="Syllabus" lead="Your progress in each unit: solved out of total, and accuracy.">
              <SyllabusTree exam={id} />
            </Section>
          ) : <SyllabusSection info={info} />}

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
        </div>

        <SideCard info={info} p={p} now={now} legacyNext={legacyNext ? { label: legacyNext.label, date: legacyNext.date } : null} />
      </div>
    </div>
  )
}
