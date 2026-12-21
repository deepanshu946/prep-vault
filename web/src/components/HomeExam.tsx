/** The focus exam's homepage & sidebar cards: DNA strip, subject mastery, mock score/snapshot, dates, cut-off, and most-asked chapters.
 * Everything comes from the exam's own file, its live overlay, and the papers on this site; a card with nothing to show is left out. */
import { Link } from 'react-router'
import { useAnalysisExams } from '../lib/analysisLinks'
import { chapterOf, mockPath } from '../lib/content'
import { isCustom } from '../lib/customTest'
import { examFacts, weightage } from '../lib/examFacts'
import { FALLBACK, FIELD } from '../lib/examPickerData'
import { endOf, nextEvent, type ExamInfo, type PhaseInfo } from '../lib/exams'
import { fmtLegacyDate, fmtRange } from '../lib/examView'
import { freeMockFiles } from '../lib/paywall'
import { acc, accCls, pct } from '../lib/stats'
import type { Attempt, ContentIndex, MockSession, PaperEntry } from '../lib/types'
import { Bar, examSections } from './ui'
import { StatusPill, cutoffRows } from './ExamSections'

const sign = (v: unknown) => (typeof v === 'number' ? (v > 0 ? `+${v}` : v < 0 ? `−${Math.abs(v)}` : '0') : String(v))

/** Compact exam DNA pill strip inside hello-card: category badge, duration, question count, total marks, and marking scheme. */
export function ExamDnaStrip({ info, paper }: { info?: ExamInfo; paper?: PaperEntry }) {
  const pat = info?.pattern?.papers?.[0]
  const cat = info?.category
  const f = cat ? (FIELD[cat] ?? FALLBACK) : null
  const dur = pat?.duration_min ?? paper?.duration_min
  const qs = pat?.total_questions ?? paper?.count
  const marks = pat?.total_marks ?? paper?.total_marks
  const marking = pat?.marking && (pat.marking.correct != null || pat.marking.wrong != null)
    ? `${sign(pat.marking.correct ?? 0)} / ${sign(pat.marking.wrong ?? 0)}`
    : null

  if (!f && !dur && !qs && !marks && !marking) return null
  return (
    <div className="dna-strip" aria-label="Exam pattern summary">
      {f && cat && (
        <span className={`dna-pill t-${f.tone}`}>
          <span className="dna-ic">{f.icon}</span>
          <span>{cat}</span>
        </span>
      )}
      {dur ? <span className="dna-pill">{dur} min</span> : null}
      {qs ? <span className="dna-pill">{qs} Q</span> : null}
      {marks ? <span className="dna-pill">{marks} marks</span> : null}
      {marking && <span className="dna-pill mono">{marking}</span>}
    </div>
  )
}

/** Per-exam subject/section mastery grid: adapts automatically to JEE (3 subjects), CAT (3), CLAT (5), SSC (4), GATE, etc. */
export function SubjectMasteryCard({
  exam,
  examName,
  index,
  latest,
}: {
  exam: string
  examName: string
  index: ContentIndex
  latest: Map<string, Attempt>
}) {
  const secs = examSections(index.taxonomy, exam)
  if (!secs.length) return null

  const cards = secs.slice(0, 6).map((sec) => {
    let total = 0
    const chKeys = new Set<string>()
    let firstChapter: { subject: string; id: string } | null = null
    for (const c of sec.chapters) {
      const k = `${c.subject}/${c.ch.id}`
      chKeys.add(k)
      total += index.counts[exam]?.[k]?.n ?? 0
      if (!firstChapter) firstChapter = { subject: c.subject, id: c.ch.id }
    }
    const attempts = [...latest.values()].filter((a) => chKeys.has(`${a.subject}/${a.chapter}`))
    const solved = attempts.length
    const a = acc(attempts)
    const pctDone = total ? Math.round((100 * solved) / total) : 0
    const to = firstChapter ? `/practice/${firstChapter.subject}/${firstChapter.id}?status=unsolved` : `/practice/${exam}`
    return { id: sec.id, name: sec.name, total, solved, a, pctDone, to, chaptersCount: sec.chapters.length }
  })

  return (
    <section aria-label={`${examName} subjects`}>
      <div className="sec-title">
        <span>{examName} subjects</span>
        <Link to={`/practice/${exam}`}>{secs.length > 6 ? `All ${secs.length} sections →` : 'Open syllabus →'}</Link>
      </div>
      <div className="subj-grid">
        {cards.map((c) => (
          <Link key={c.id} className="card subj-tile" to={c.to}>
            <div className="row between" style={{ gap: 8 }}>
              <b className="clamp1">{c.name}</b>
              {c.solved > 0 ? <span className={`acc ${accCls(c.a)} mono`} style={{ fontSize: 12.5 }}>{pct(c.a)}</span> : <span className="fine">{c.chaptersCount} ch</span>}
            </div>
            <div className="row between muted" style={{ fontSize: 12 }}>
              <span className="mono">{c.solved} / {c.total.toLocaleString('en-IN')} Q</span>
              <span>{c.pctDone}%</span>
            </div>
            <Bar v={c.pctDone} />
          </Link>
        ))}
      </div>
    </section>
  )
}

/** Right Sidebar: Exam-specific mock score summary (if attempted) or archive snapshot + first free mock CTA. */
export function ExamScoreCard({
  exam,
  examName,
  index,
  mocks,
}: {
  exam: string
  examName: string
  index: ContentIndex
  mocks: MockSession[]
}) {
  const done = mocks
    .filter((m) => m.submittedAt && m.result && !isCustom(m) && m.exam === exam)
    .sort((a, b) => (b.submittedAt ?? 0) - (a.submittedAt ?? 0))

  if (done.length > 0) {
    const latest = done[0]!
    const best = done.reduce((b, m) => ((m.result!.score / (m.result!.total || 1)) > (b.result!.score / (b.result!.total || 1)) ? m : b), done[0]!)
    return (
      <div className="card pad">
        <div className="sec-title">{examName} mocks <Link to="/mocks">All</Link></div>
        <div className="score-side-grid">
          <div>
            <span className="fine">Best score</span>
            <b className="mono">{best.result!.score.toFixed(2)} <span className="muted">/ {best.result!.total}</span></b>
          </div>
          <div>
            <span className="fine">Latest</span>
            <b className="mono">{latest.result!.score.toFixed(2)} <span className="muted">/ {latest.result!.total}</span></b>
          </div>
        </div>
        <div className="row between muted" style={{ fontSize: 12.5, marginTop: 10 }}>
          <span>{done.length} mock{done.length === 1 ? '' : 's'} submitted</span>
          <Link to={`/result/${latest.id}`} className="dsec-link">Review last →</Link>
        </div>
      </div>
    )
  }

  const facts = examFacts(index, exam)
  const freeFiles = freeMockFiles(index.papers, exam)
  const firstFree = [...freeFiles]
    .map((f) => index.papers.find((p) => p.file === f))
    .filter((p): p is PaperEntry => !!p)
    .sort((a, b) => (a.date ?? String(a.year)).localeCompare(b.date ?? String(b.year)))[0]

  return (
    <div className="card pad">
      <div className="sec-title">{examName} bank <Link to={`/exams/${exam}`}>Details</Link></div>
      <div className="side-list">
        <div>
          <span>Questions</span>
          <b className="mono">{facts.questions.toLocaleString('en-IN')}</b>
        </div>
        {facts.papers > 0 && (
          <div>
            <span>Past papers</span>
            <b className="mono">{facts.papers}{facts.yearFrom && facts.yearTo ? ` (${facts.yearFrom}–${facts.yearTo})` : ''}</b>
          </div>
        )}
        <div>
          <span>Chapters</span>
          <b className="mono">{facts.chapters}</b>
        </div>
      </div>
      {firstFree ? (
        <Link className="btn primary sm" style={{ marginTop: 12, width: '100%', textAlign: 'center' }} to={mockPath(firstFree)}>
          Start first free mock →
        </Link>
      ) : (
        <Link className="btn primary sm" style={{ marginTop: 12, width: '100%', textAlign: 'center' }} to={`/practice/${exam}`}>
          Start practicing {examName} →
        </Link>
      )}
    </div>
  )
}

/** Sidebar: the exam's next dates. Falls back to the dates in its file, then to its usual months. */
export function DatesCard({ info, p, now }: { info: ExamInfo; p: PhaseInfo; now: number }) {
  const rows = p.events.filter((e) => endOf(e) >= now).slice(0, 4)
  const legacy = !rows.length ? nextEvent(info, now) : null
  return (
    <div className="card pad">
      <div className="sec-title">Key dates <Link to={`/exams/${info.id}#dates`}>All</Link></div>
      <div className="side-list">
        {rows.map((e) => (
          <div key={e.key + (e.session ?? '') + e.start} className="sd-row"><span><b>{e.label.split(' (')[0]}</b><span className="fine">{fmtRange(e)}</span></span><StatusPill s={e.status} /></div>
        ))}
        {legacy && <div className="sd-row"><span><b>{legacy.label.split(' (')[0]}</b><span className="fine">{fmtLegacyDate(legacy.date)}</span></span></div>}
        {!rows.length && !legacy && <div className="muted">{info.timeline?.typical_months ? `Usually: ${info.timeline.typical_months}` : 'No dates announced yet.'}</div>}
      </div>
    </div>
  )
}

/** Sidebar: the latest cut-offs we have, first few rows. */
export function CutoffCard({ info }: { info: ExamInfo }) {
  const last = [...(info.past_stats ?? [])].sort((a, b) => b.year - a.year).find((s) => cutoffRows(s.cutoffs).length)
  if (!last) return null
  const rows = cutoffRows(last.cutoffs)
  return (
    <div className="card pad">
      <div className="sec-title">{last.year} cut-off <Link to={`/exams/${info.id}#results`}>All years</Link></div>
      <div className="side-list">{rows.slice(0, 5).map(([l, v]) => <div key={l}><span className="clamp2">{l}</span><b className="mono">{v}</b></div>)}</div>
      {rows.length > 5 && <p className="fine" style={{ marginTop: 6 }}>+{rows.length - 5} more on the exam page</p>}
    </div>
  )
}

/** Sidebar: the chapters past papers ask most, each a link into practice. */
export function MostAskedCard({ index, exam }: { index: ContentIndex; exam: string }) {
  const hasAnalysis = useAnalysisExams()?.has(exam)
  const wt = weightage(index, exam).slice(0, 5)
  if (!wt.length) return null
  return (
    <div className="card pad">
      <div className="sec-title">Most asked {hasAnalysis ? <Link to={`/analysis/${exam}`}>Full analysis</Link> : <Link to={`/exams/${exam}#trends`}>Trends</Link>}</div>
      <div className="side-list">
        {wt.map((r) => { const [s, c] = r.key.split('/'); return <div key={r.key}><Link className="clamp1" to={`/practice/${s}/${c}`}>{chapterOf(index.taxonomy, s!, c!).chapter?.name ?? c}</Link><span className="mono">{r.pct.toFixed(1)}%</span></div> })}
      </div>
    </div>
  )
}
