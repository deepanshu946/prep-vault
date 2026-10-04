import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { useApp, useOwnedExams } from '../state'
import { Loading, PaperList, SyllabusTree, shortName } from '../components/ui'
import { fmtMarks } from '../lib/scoring'
import { examPhase, hasPractice, loadExamInfo, loadExamsCatalog, nextEvent, type ExamInfo } from '../lib/exams'
import { PHASE, clipFact } from '../lib/examView'
import { useExamLive } from '../lib/useExamLive'
import { ApplySection, CountdownTiles, DatesSection, PrepareSection, RelatedChips, ResultsSection, SectionBar, SideCard, hasApply } from '../components/ExamSections'
import { Catalog } from '../components/Catalog'
import { paperTitle } from '../lib/content'
import { PACK_PRICE_INR, TRIAL_DAYS } from '../lib/paywall'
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
  const { index, data, setSession } = useApp()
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
  const legacyNext = nextEvent(info)
  const faq = examFaq(info)
  const neg = (m: number[], f = 0) => (f ? m.map((x) => `−${fmtMarks(x * f)}`).join(' or ') : '0')
  const hasDates = p.events.length > 0 || !!info.timeline?.events?.some((e) => e.date)
  const hasPattern = (liveP && !!latest) || !!info.pattern?.papers?.length
  const sections = [
    { id: 'overview', label: 'Overview', show: true },
    { id: 'dates', label: 'Dates', show: hasDates },
    { id: 'apply', label: 'Apply', show: hasApply(info) },
    { id: 'pattern', label: 'Pattern', show: hasPattern },
    { id: 'syllabus', label: 'Syllabus', show: liveP || !!info.syllabus?.length },
    { id: 'prepare', label: 'Prepare', show: !!info.prep },
    { id: 'results', label: 'Results & cutoffs', show: !!info.past_stats?.length },
    { id: 'practice', label: 'Practice', show: liveP && papers.length > 0 },
  ].filter((s) => s.show)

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
            {!isOwned && <p className="price-note">Full access <b>₹{PACK_PRICE_INR[1]}</b> one-time, lifetime. 2 exams ₹{PACK_PRICE_INR[2]} · 4 exams ₹{PACK_PRICE_INR[4]}. Every exam has a free preview and a {TRIAL_DAYS}-day free trial.</p>}
          </div>
        )}
      </div>

      <div className="qf">
        {[['Conducted by', clipFact(info.conducting_body)], ['Mode', clipFact(info.mode)], ['Frequency', clipFact(info.frequency)], ['Applicants', clipFact(info.approx_applicants)]]
          .filter(([, v]) => v).map(([l, v]) => <div key={l}><div className="l">{l}</div><div className="v" style={{ fontSize: 13, lineHeight: 1.35 }}>{v}</div></div>)}
      </div>

      <SectionBar items={sections} />

      <div className="detail-grid">
        <div className="grid" style={{ gap: 30 }}>
          {p.events.length > 0 ? (
            <DatesSection info={info} live={live} p={p} now={now} onPick={(k) => setSession(id, k)} />
          ) : info.timeline?.events?.some((e) => e.date) ? (
            <div className="dsec" id="dates">
              <h2>Timeline{info.timeline.cycle ? ` · ${info.timeline.cycle} cycle` : ''}</h2>
              <div className="tl">
                {info.timeline.events.filter((e) => e.date).map((e) => <div key={e.event}><span>{e.event}</span><span className="dt">{e.date}</span></div>)}
              </div>
              {info.timeline.typical_months && <p className="fine" style={{ marginTop: 8 }}>{info.timeline.typical_months}</p>}
            </div>
          ) : null}

          {hasApply(info) && <ApplySection info={info} />}

          {liveP && latest ? (
            <div className="dsec" id="pattern">
              <h2>Pattern &amp; marking</h2>
              <p className="lead">From the {paperTitle(latest)} paper on this site.</p>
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
            </div>
          ) : info.pattern?.papers?.length ? (
            <div className="dsec" id="pattern">
              <h2>Pattern &amp; marking</h2>
              <p className="lead">Papers, sections and marking, from the organiser's bulletin.</p>
              {info.pattern.papers.map((pp) => (
                <div key={pp.name} style={{ marginBottom: 14 }}>
                  <p style={{ fontWeight: 600, marginBottom: 6 }}>{pp.name}</p>
                  <p className="muted" style={{ fontSize: 13, marginBottom: 8 }}>
                    {[pp.duration_min && `${pp.duration_min} min`, pp.total_questions && `${pp.total_questions} questions`, pp.total_marks && `${pp.total_marks} marks`].filter(Boolean).join(' · ')}
                  </p>
                  {pp.sections?.length ? (
                    <div className="tscroll">
                      <table className="pattern">
                        <thead><tr><th>Section</th><th>Questions</th><th>Marks</th></tr></thead>
                        <tbody>{pp.sections.map((s) => <tr key={s.name}><td>{s.name}{s.notes ? <span className="fine"><br />{s.notes}</span> : null}</td><td>{s.questions ?? '—'}</td><td>{s.marks ?? '—'}</td></tr>)}</tbody>
                      </table>
                    </div>
                  ) : null}
                  {pp.marking && (pp.marking.correct != null || pp.marking.wrong != null) ? (
                    // marking.correct/wrong are numbers for simple exams but free-form strings for many others
                    // (e.g. GATE's "1 or 2" / "-1/3 (1-mark MCQ), -2/3 (2-mark MCQ)") — never assume they're numeric
                    <p className="fine" style={{ marginTop: 6 }}>+{pp.marking.correct ?? 0} correct, {pp.marking.wrong ?? '0'} wrong{pp.marking.notes ? ` · ${pp.marking.notes}` : ''}</p>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}

          {liveP ? (
            <div className="dsec" id="syllabus">
              <div className="sec-title"><span>Syllabus</span><span className="row" style={{ gap: 14, fontSize: 12, color: 'var(--muted)', fontWeight: 400 }}><span>solved / total</span><span>accuracy</span></span></div>
              <SyllabusTree exam={id} />
            </div>
          ) : info.syllabus?.length ? (
            <div className="dsec" id="syllabus">
              <h2>Syllabus</h2>
              <p className="lead">Units by subject. Open a subject to see its units.</p>
              <div className="tree2">
                {info.syllabus.map((s) => (
                  <details key={s.section}>
                    <summary>{s.section} <span className="muted" style={{ fontWeight: 400 }}>· {s.units.length} units</span></summary>
                    <div className="units">{s.units.map((u) => <span key={u.name}>{u.name}</span>)}</div>
                  </details>
                ))}
              </div>
            </div>
          ) : null}

          <PrepareSection info={info} />
          <ResultsSection info={info} />

          {liveP && papers.length > 0 && (
            <div className="dsec" id="practice">
              <div className="sec-title"><span>Practice on Prep Vault</span><Link to="/mocks">See all mocks →</Link></div>
              <PaperList papers={papers.slice(0, 6)} />
            </div>
          )}

          {faq.length > 0 && (
            <div className="dsec" id="faq">
              <h2>Frequently asked questions</h2>
              <div className="faq">{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
            </div>
          )}

          {!!info.related?.some((r) => names[r]) && <RelatedChips ids={info.related} names={names} />}
        </div>

        <SideCard info={info} p={p} now={now} legacyNext={legacyNext ? { label: legacyNext.label, date: legacyNext.date } : null} />
      </div>
    </div>
  )
}
