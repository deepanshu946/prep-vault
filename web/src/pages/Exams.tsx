import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { useApp, useOwnedExams } from '../state'
import { Loading, PaperList, SyllabusTree, shortName } from '../components/ui'
import { fmtMarks } from '../lib/scoring'
import { hasPractice, loadExamInfo, loadExamsCatalog, nextEvent, type ExamInfo } from '../lib/exams'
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
        <h2>Every exam we cover</h2>
        <p>Syllabus, pattern, dates and eligibility for {count ?? 'all'} competitive exams — with practice and full mocks wherever we've built them.</p>
      </div>
      <Catalog />
    </div>
  )
}

/** /exams/:id: full editorial info for the exam, merged with this site's live pattern/syllabus/papers when it has content. */
export function ExamDetail() {
  const { id = '' } = useParams()
  const { index } = useApp()
  const owned = useOwnedExams()
  const [info, setInfo] = useState<ExamInfo | null>(null)
  const [notFound, setNotFound] = useState(false)
  useTitle(info ? `${info.name} syllabus, pattern & practice` : undefined)

  useEffect(() => {
    setInfo(null); setNotFound(false)
    loadExamInfo(id).then(setInfo, () => setNotFound(true))
  }, [id])

  if (!index) return null
  if (notFound) return <Navigate to="/exams" replace />
  if (!info) return <Loading what="Loading exam" />

  const live = hasPractice(index, id)
  const papers = index.papers.filter((p) => p.exam === id)
  const latest = papers[0]
  const qCount = Object.values(index.counts[id] ?? {}).reduce((s, c) => s + c.n, 0)
  const isOwned = owned.includes(id)
  const next = nextEvent(info)
  const faq = examFaq(info)
  const neg = (m: number[], f = 0) => (f ? m.map((x) => `−${fmtMarks(x * f)}`).join(' or ') : '0')

  return (
    <div className="grid" style={{ gap: 24 }}>
      <div className="detail-hero">
        <div>
          <span className="eyebrow">{info.category}{info.conducting_body ? ` · ${info.conducting_body}` : ''}</span>
          <h1>{info.name}</h1>
          {info.full_name && info.full_name !== info.name && <div className="full">{info.full_name}{info.purpose ? ` — ${info.purpose}` : ''}</div>}
          <div className="detail-tags">
            <span className={`pill ${live ? 'ok' : 'warnp'}`}>{live ? 'Practice available' : 'Info only — practice coming soon'}</span>
            {live && <span className="pill">{papers.length} paper{papers.length === 1 ? '' : 's'} on site</span>}
            {info.official_website && <a href={info.official_website} target="_blank" rel="noreferrer">{info.official_website.replace(/^https?:\/\//, '')} ↗</a>}
          </div>
        </div>
        {live && (
          <div className="detail-cta">
            <Link className="btn primary lg" to={`/practice/${id}`}>Start free practice →</Link>
            {!isOwned && <Link className="btn lg" to={`/exams/${id}/unlock`}>Unlock full exam</Link>}
            {!isOwned && <p className="price-note">Full access <b>₹{PACK_PRICE_INR[1]}</b> one-time, lifetime. 2 exams ₹{PACK_PRICE_INR[2]} · 4 exams ₹{PACK_PRICE_INR[4]}. Every exam has a free preview and a {TRIAL_DAYS}-day free trial.</p>}
          </div>
        )}
      </div>

      <div className="qf">
        {info.conducting_body && <div><div className="l">Conducted by</div><div className="v">{info.conducting_body}</div></div>}
        {info.level && <div><div className="l">Level</div><div className="v">{info.level}</div></div>}
        {info.frequency && <div><div className="l">Frequency</div><div className="v">{info.frequency}</div></div>}
        {info.mode && <div><div className="l">Mode</div><div className="v">{info.mode}</div></div>}
        {info.approx_applicants && <div><div className="l">Applicants</div><div className="v">{info.approx_applicants}</div></div>}
        {info.seats_or_vacancies && <div><div className="l">Seats</div><div className="v">{info.seats_or_vacancies}</div></div>}
        {info.languages?.length && <div><div className="l">Languages</div><div className="v">{info.languages.length > 2 ? `${info.languages.slice(0, 2).join(', ')} +${info.languages.length - 2}` : info.languages.join(', ')}</div></div>}
      </div>

      <div className="detail-grid">
        <div className="grid" style={{ gap: 28 }}>
          {live && latest ? (
            <div className="dsec">
              <h2>Pattern &amp; marking</h2>
              <p className="fine" style={{ marginBottom: 8 }}>From the {paperTitle(latest)} paper on this site.</p>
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
            <div className="dsec">
              <h2>Pattern &amp; marking</h2>
              {info.pattern.papers.map((p) => (
                <div key={p.name} style={{ marginBottom: 14 }}>
                  <p style={{ fontWeight: 600, marginBottom: 6 }}>{p.name}</p>
                  <p className="muted" style={{ fontSize: 13, marginBottom: 8 }}>
                    {[p.duration_min && `${p.duration_min} min`, p.total_questions && `${p.total_questions} questions`, p.total_marks && `${p.total_marks} marks`].filter(Boolean).join(' · ')}
                  </p>
                  {p.sections?.length ? (
                    <div className="tscroll">
                      <table className="pattern">
                        <thead><tr><th>Section</th><th>Questions</th><th>Marks</th></tr></thead>
                        <tbody>{p.sections.map((s) => <tr key={s.name}><td>{s.name}{s.notes ? <span className="fine"><br />{s.notes}</span> : null}</td><td>{s.questions ?? '—'}</td><td>{s.marks ?? '—'}</td></tr>)}</tbody>
                      </table>
                    </div>
                  ) : null}
                  {p.marking && (p.marking.correct != null || p.marking.wrong != null) ? (
                    // marking.correct/wrong are numbers for simple exams but free-form strings for many others
                    // (e.g. GATE's "1 or 2" / "-1/3 (1-mark MCQ), -2/3 (2-mark MCQ)") — never assume they're numeric
                    <p className="fine" style={{ marginTop: 6 }}>+{p.marking.correct ?? 0} correct, {p.marking.wrong ?? '0'} wrong{p.marking.notes ? ` · ${p.marking.notes}` : ''}</p>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}

          {live ? (
            <div className="dsec">
              <div className="sec-title"><span>Syllabus</span><span className="row" style={{ gap: 14, fontSize: 12, color: 'var(--muted)', fontWeight: 400 }}><span>solved / total</span><span>accuracy</span></span></div>
              <SyllabusTree exam={id} />
            </div>
          ) : info.syllabus?.length ? (
            <div className="dsec">
              <h2>Syllabus</h2>
              <div className="tree2">
                {info.syllabus.map((s) => (
                  <details key={s.section}>
                    <summary>{s.section} <span className="muted" style={{ fontWeight: 400 }}>· {s.units.length} units</span></summary>
                    <div className="units">{s.units.map((u) => <span key={u.name}>{u.name}</span>)}</div>
                  </details>
                ))}
              </div>
              {info.syllabus_source && <p className="fine" style={{ marginTop: 8 }}>Source: {info.syllabus_source}</p>}
            </div>
          ) : null}

          {info.timeline?.events?.length ? (
            <div className="dsec">
              <h2>Timeline{info.timeline.cycle ? ` · ${info.timeline.cycle} cycle` : ''}</h2>
              <div className="tl">
                {info.timeline.events.filter((e) => e.date).map((e) => <div key={e.event}><span>{e.event}</span><span className="dt">{e.date}</span></div>)}
              </div>
              {info.timeline.typical_months && <p className="fine" style={{ marginTop: 8 }}>{info.timeline.typical_months}</p>}
            </div>
          ) : null}

          {live && papers.length > 0 && (
            <div className="dsec">
              <div className="sec-title"><span>Practice on Prep Vault</span><Link to="/mocks">See all mocks →</Link></div>
              <PaperList papers={papers.slice(0, 6)} />
            </div>
          )}

          {faq.length > 0 && (
            <div className="dsec">
              <h2>Frequently asked questions</h2>
              <div className="faq">{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
            </div>
          )}
        </div>

        <aside>
          <div className="card pad side-card">
            {(info.eligibility || info.application_fee) && (
              <>
                <h4 style={{ fontSize: 14, marginBottom: 10 }}>Eligibility &amp; fee</h4>
                <dl className="eligrid">
                  {info.eligibility?.education && <div><dt>Education</dt><dd>{info.eligibility.education}</dd></div>}
                  {info.eligibility?.age && <div><dt>Age limit</dt><dd>{info.eligibility.age}</dd></div>}
                  {info.eligibility?.attempts && <div><dt>Attempts</dt><dd>{info.eligibility.attempts}</dd></div>}
                  {info.eligibility?.nationality && <div><dt>Nationality</dt><dd>{info.eligibility.nationality}</dd></div>}
                  {info.application_fee && <div><dt>Fee</dt><dd>{info.application_fee}</dd></div>}
                </dl>
              </>
            )}
            {next && (
              <>
                <h4 style={{ fontSize: 14, margin: '18px 0 8px' }}>Next up</h4>
                <p className="muted" style={{ fontSize: 13 }}>{next.label} · <span className="mono">{next.date}</span></p>
              </>
            )}
            {info.selection_process && (
              <>
                <h4 style={{ fontSize: 14, margin: '18px 0 10px' }}>Selection</h4>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.6 }}>{info.selection_process}</p>
              </>
            )}
            {info.cutoff_notes && (
              <>
                <h4 style={{ fontSize: 14, margin: '18px 0 10px' }}>Cutoff</h4>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.6 }}>{info.cutoff_notes}</p>
              </>
            )}
            {info.sources?.length ? (
              <>
                <h4 style={{ fontSize: 14, margin: '18px 0 8px' }}>Sources</h4>
                <div className="src-list">
                  {info.sources.slice(0, 3).map((s) => <div key={s}>{s.replace(/^https?:\/\//, '')}</div>)}
                  {info.last_verified && <div style={{ marginTop: 4 }}>last verified {info.last_verified}</div>}
                </div>
              </>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  )
}
