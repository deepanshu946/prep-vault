import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { StudySwitch } from '../components/StudySwitch'
import { ExamTabStrip } from '../components/ExamTabStrip'
import { AskedLine } from '../components/analysis/AskedBadge'
import { useSticky } from '../lib/tabMemory'
import { Link, useParams, useSearchParams } from 'react-router'
import { useTitle } from '../lib/useTitle'
import { useActiveExam, useApp, useFocus } from '../state'
import { ErrorState, Loading, examSections, shortName } from '../components/ui'
import { ShareCard } from '../components/ShareCard'
import { chapterMatch, examNeighbours, fetchLearnExam, fetchLearnSummary, fmtBytes, learnSections, learnUrl, neighbours, readResume, saveResume, sheetFileName, type LearnChapter, type LearnSection, type LearnSheet, type LearnSummary } from '../lib/learn'

const SheetReader = lazy(() => import('../components/SheetReader'))

const pad = (n: number) => String(n).padStart(2, '0')

function useLearnData(param?: string) {
  const { index } = useApp()
  const active = useActiveExam(), picked = useFocus()
  const [summary, setSummary] = useState<LearnSummary | null>(null), [err, setErr] = useState(false), [tries, setTries] = useState(0)
  const [sheets, setSheets] = useState<Record<string, LearnSheet>>({})
  const [sheetsReady, setSheetsReady] = useState(false)
  const tax = index?.taxonomy

  useEffect(() => {
    let live = true
    setErr(false)
    fetchLearnSummary().then((x) => { if (live) setSummary(x) }).catch(() => { if (live) setErr(true) })
    return () => { live = false }
  }, [tries])

  const withSheets = summary && tax ? Object.keys(summary.exams).filter((e) => e in tax.exams && summary.exams[e].count > 0) : []
  // tabs: the student's own exams plus any exam that has sheets (useTargets would list every exam for a visitor who has picked none)
  const chips = tax ? [...new Set([...picked, ...withSheets])].filter((e) => e in tax.exams) : []
  const exam = !tax || !summary ? null : param ? (param in tax.exams ? param : null) : active && chips.includes(active) ? active : withSheets[0] ?? chips[0] ?? null
  const hasExam = !!(exam && summary?.exams[exam]?.count)

  useEffect(() => {
    if (!exam) return
    if (!hasExam) { setSheets({}); setSheetsReady(true); return }
    let live = true
    setSheetsReady(false); setErr(false)
    fetchLearnExam(exam)
      .then((x) => { if (live) { setSheets(x.sheets); setSheetsReady(true) } })
      .catch(() => { if (live) setErr(true) })
    return () => { live = false }
  }, [exam, hasExam, tries])

  const sections = useMemo(() => (tax && exam && sheetsReady ? learnSections(examSections(tax, exam), sheets) : []), [tax, exam, sheets, sheetsReady])
  return { tax, summary, sheetsReady, sheets, err, retry: () => setTries((n) => n + 1), exam, chips, sections, withSheets }
}

/** /learn and /learn/:exam: every chapter of the exam as a sheet card, ready ones open and download, the rest say they are coming. Free for everyone. */
export function LearnHub() {
  useTitle('Learn')
  const { exam: param } = useParams()
  const d = useLearnData(param)
  const [q, setQ] = useSticky('learn:find', ''), [sec, setSec] = useSticky('learn:section', ''), [resume] = useState(readResume)
  const [resumeSheet, setResumeSheet] = useState<LearnSheet | null>(null)
  useEffect(() => {
    if (!resume || !d.summary?.exams[resume.exam]?.count) { setResumeSheet(null); return }
    const key = `${resume.subject}/${resume.chapter}`
    if (resume.exam === d.exam && d.sheetsReady) { setResumeSheet(d.sheets[key] ?? null); return }
    let live = true
    fetchLearnExam(resume.exam).then((x) => { if (live) setResumeSheet(x.sheets[key] ?? null) }).catch(() => { if (live) setResumeSheet(null) })
    return () => { live = false }
  }, [resume, d.summary, d.exam, d.sheets, d.sheetsReady])
  if (d.err) return <ErrorState title="The cheat sheets didn't load" message="Check your connection and try again." onRetry={d.retry} />
  if (!d.tax || !d.summary || (d.exam && !d.sheetsReady)) return <Loading what="Loading cheat sheets" />
  if (!d.exam) return <ErrorState title="We couldn't find that exam" message="Pick an exam from the list on the Learn page." home />
  const { tax, exam, sections } = d
  const name = shortName(tax, exam)
  const manySmall = sections.length > 4 && sections.every((s) => s.chapters.length <= 4)
  const showAll = manySmall && (!sec || sec === 'all')
  const section = showAll ? null : (sections.find((s) => s.id === sec) ?? sections.find((s) => s.ready) ?? sections[0])
  const ready = sections.reduce((n, s) => n + s.ready, 0), total = sections.reduce((n, s) => n + s.chapters.length, 0)
  const visibleSections = (showAll ? sections : section ? [section] : []).map((s) => ({
    s,
    items: s.chapters.map((c) => ({ c, hit: chapterMatch(c, q) })).filter((x): x is { c: LearnChapter; hit: string } => x.hit !== null),
  }))
  const anyHits = visibleSections.some((v) => v.items.length > 0)

  return (
    <div className="grid" style={{ gap: 18 }}>
      <StudySwitch cur="learn" />
      <div className="page-head learn-hub-head">
        <span className="eyebrow">Learn</span>
        <h1>Cheat sheets for {name}</h1>
        <p>Concepts, every formula, how each idea is asked, and the mistakes that cost marks. Read them here or download the PDF. Free for everyone.</p>
      </div>

      {d.chips.length > 1 && (
        <ExamTabStrip activeKey={exam}>
          {d.chips.map((e) => <Link key={e} role="tab" aria-selected={e === exam} className={e === exam ? 'on' : ''} to={`/learn/${e}`} onClick={() => { setSec(''); setQ('') }}>{shortName(tax, e)}</Link>)}
        </ExamTabStrip>
      )}

      {!ready && (
        <div className="card learn-empty">
          <div className="le-head">
            <div>
              <h3>{name} sheets are on the way</h3>
              <p className="muted">We're publishing chapters one by one.{sections.length ? ' Browse the syllabus below or practice meanwhile.' : ''}</p>
            </div>
            <Link className="btn primary le-cta" to={`/practice/${exam}`}>Practice {name} →</Link>
          </div>
          {d.withSheets.length > 0 && (
            <div className="le-ready">
              <span className="eyebrow">Ready now</span>
              <div className="le-chips">
                {d.withSheets.map((e) => <Link key={e} className="chip" to={`/learn/${e}`}>{shortName(tax, e)}</Link>)}
              </div>
            </div>
          )}
        </div>
      )}

      {sections.length > 0 && (
        <>
          {resume && resume.exam in tax.exams && resumeSheet && (() => {
            const rs = resumeSheet, pg = Math.min(resume.page, rs.pages)
            return (
              <Link className="card learn-resume" to={`/learn/${resume.exam}/${resume.subject}/${resume.chapter}${pg > 1 ? `?p=${pg}` : ''}`}>
                <img src={learnUrl(rs.thumb)} alt="" width="44" height="62" />
                <span className="lres-who">
                  <span className="eyebrow">Continue reading</span>
                  <b>{rs.title}</b>
                  <span className="muted fine">{shortName(tax, resume.exam)} · page {pg} of {rs.pages}</span>
                  <span className="lres-bar" aria-hidden="true"><i style={{ width: `${(pg / rs.pages) * 100}%` }} /></span>
                </span>
                <span className="btn primary">Resume →</span>
              </Link>
            )
          })()}

          <div className="ptool card">
            <div className={`ptool-row tb-compact${manySmall ? ' learn-many' : ''}`}>
              <label className="psearch">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chapters or topics…" aria-label="Search cheat sheets" />
              </label>
              <div className="presets" role="group" aria-label="Subject" onWheel={(e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.currentTarget.scrollWidth > e.currentTarget.clientWidth) { e.currentTarget.scrollLeft += e.deltaY; e.preventDefault() } }}>
                {manySmall && <button className={`chip ${showAll ? 'on' : ''}`} aria-pressed={showAll} onClick={() => setSec('all')}>All<small>{ready}/{total}</small></button>}
                {sections.map((s) => <button key={s.id} className={`chip ${!showAll && section?.id === s.id ? 'on' : ''}`} aria-pressed={!showAll && section?.id === s.id} onClick={() => setSec(s.id)}>{s.name}<small>{s.ready}/{s.chapters.length}</small></button>)}
              </div>
            </div>
          </div>

          {showAll && !anyHits && q.trim() ? <p className="muted">No chapter or topic matches "{q}". Try a shorter word.</p> : (
            visibleSections.filter((v) => !showAll || !q.trim() || v.items.length > 0).map(({ s, items }) => (
              <section key={s.id} className="grid" style={{ gap: 10 }}>
                <div className="sec-title"><span>{s.name} <span className="h-sub">{s.ready} of {s.chapters.length} chapters ready</span></span></div>
                {!items.length ? <p className="muted">No chapter or topic matches "{q}". Try a shorter word.</p> : (
                  <div className="learn-grid">{items.map(({ c, hit }) => <SheetCard key={c.key} exam={exam} examName={name} section={s} c={c} hit={hit} />)}</div>
                )}
              </section>
            ))
          )}
        </>
      )}
    </div>
  )
}

/** One chapter: the real cover as its thumbnail (or a plain placeholder), pages and formulas, and the two actions. */
function SheetCard({ exam, examName, section, c, hit }: { exam: string; examName: string; section: LearnSection; c: LearnChapter; hit: string }) {
  const s = c.sheet
  const to = `/learn/${exam}/${c.subject}/${c.id}`
  return (
    <article className={`mock-card learn-card${s ? '' : ' soon'}`}>
      {s ? (
        <Link to={to} className="lc-thumb" aria-label={`Open ${c.name}`} tabIndex={-1}><img src={learnUrl(s.thumb)} alt="" loading="lazy" width="210" height="297" /></Link>
      ) : <div className="lc-thumb ph" aria-hidden="true">{pad(c.no)}</div>}
      <div className="lc-title">{s ? <Link to={to} className="lc-link">{pad(c.no)} · {c.name}</Link> : <>{pad(c.no)} · {c.name}</>}</div>
      <div className="lc-meta">
        {s ? <span className="mono">{s.pages} pages · {s.formulas} formulas</span> : <span className="pill">Coming soon</span>}
      </div>
      {s && <svg className="lc-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>}
      {s && <div className="lc-topics">{s.topics.filter(([t], i, a) => a.findIndex(([x]) => x === t) === i && !/worked|checklist/i.test(t)).slice(0, 4).map(([t]) => t).join(' · ')}</div>}
      {hit && <span className="lc-hit">Topic: {hit}</span>}
      {s && (
        <div className="mc-act">
          <Link className="btn primary sm" to={to}>Open</Link>
          <a className="btn sm" href={learnUrl(s.pdf)} download={sheetFileName(examName, section.name, c, 'pdf')} title={`Download the PDF (${fmtBytes(s.pdfBytes)})`} aria-label={`Download ${c.name} as PDF (${fmtBytes(s.pdfBytes)})`}><span className="lc-pdf-t">PDF</span><svg className="lc-dl" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg></a>
        </div>
      )}
    </article>
  )
}

/** /learn/:exam/:subject/:chapter: the sheet as a PDF reader (pages, zoom, search, contents) and the downloads. */
export function LearnView() {
  const { exam: ex = '', subject = '', chapter = '' } = useParams()
  const d = useLearnData(ex)
  const [sp, setSp] = useSearchParams()
  const section = d.sections.find((s) => s.chapters.some((c) => c.subject === subject && c.id === chapter))
  const ch = section?.chapters.find((c) => c.subject === subject && c.id === chapter)
  const sheet = ch?.sheet
  const page = Math.max((parseInt(sp.get('p') ?? '1', 10) || 1) - 1, 0)
  useTitle(ch ? `${ch.name} cheat sheet` : 'Cheat sheet')
  const go = (i: number) => setSp(i === 0 ? {} : { p: String(i + 1) }, { replace: true, preventScrollReset: true })
  useEffect(() => { if (sheet) saveResume({ exam: ex, subject, chapter, page: Math.min(page + 1, sheet.pages) }) }, [sheet, ex, subject, chapter, page])

  if (d.err) return <ErrorState title="The cheat sheet didn't load" message="Check your connection and try again." onRetry={d.retry} />
  if (!d.tax || !d.summary || (d.exam && !d.sheetsReady)) return <Loading what="Loading the cheat sheet" />
  if (!d.exam || !section || !ch) return <ErrorState title="We couldn't find that chapter" message="The link may be old. Browse the cheat sheets from the Learn page." home />
  if (!sheet) return (
    <div className="grid" style={{ gap: 14 }}>
      <nav className="learn-crumbs" aria-label="Breadcrumb"><Link to={`/learn/${d.exam}`}>Learn</Link><span aria-hidden="true">›</span><span>{shortName(d.tax, d.exam)}</span><span aria-hidden="true">›</span><span>{ch.name}</span></nav>
      <div className="card learn-empty"><h3>{ch.name} is being written</h3><p className="muted">This cheat sheet isn't ready yet. The chapter's practice questions are open meanwhile.</p><div className="row"><Link className="btn primary" to={`/practice/${subject}/${chapter}`}>Practice this chapter</Link></div></div>
    </div>
  )
  const name = shortName(d.tax, d.exam)
  const { prev, next } = section.chapters.length > 1 ? neighbours(section, ch.key) : examNeighbours(d.sections, ch.key)
  const pdfName = sheetFileName(name, section.name, ch, 'pdf')

  return (
    <div className="grid" style={{ gap: 12 }}>
      <div className="learn-head">
        <div>
          <h1 className="h-page">{ch.name}</h1>
          <p className="muted">Chapter {pad(ch.no)} · {section.name} · {sheet.pages} pages · {sheet.formulas} formula cards · free to read and download</p>
          <AskedLine exam={d.exam} subject={subject} chapter={chapter} />
        </div>
        <div className="learn-acts">
          <a className="btn primary" href={learnUrl(sheet.pdf)} download={pdfName}>Download PDF <small>{fmtBytes(sheet.pdfBytes)}</small></a>
          <a className="btn" href={learnUrl(sheet.zip)} download={sheetFileName(name, section.name, ch, 'zip')}>Page images <small>{fmtBytes(sheet.zipBytes)}</small></a>
        </div>
      </div>

      <Suspense fallback={<Loading what="Opening the sheet" />}>
        <SheetReader
          key={ch.key} pdf={learnUrl(sheet.pdf)} images={sheet.images.map(learnUrl)} title={ch.name} subtitle={`${name} · ${section.name}`} fileName={pdfName} backTo={`/learn/${d.exam}`}
          topics={sheet.topics} page={page} onPage={go}
          side={(
            <>
              {sheet.refs.length > 0 && <div className="learn-refs"><h3>Read alongside</h3><div className="chips">{sheet.refs.map((r) => <span key={r} className="chip">{r}</span>)}</div></div>}
              <div className="learn-next">
                <Link className="btn primary" to={`/practice/${subject}/${chapter}`}>Practice this chapter →</Link>
                <div className="learn-nav">
                  {prev ? <Link className="btn sm ghost" to={`/learn/${d.exam}/${prev.subject}/${prev.id}`}>← {prev.name}</Link> : <span />}
                  {next ? <Link className="btn sm ghost" to={`/learn/${d.exam}/${next.subject}/${next.id}`}>{next.name} →</Link> : <span />}
                </div>
              </div>
            </>
          )}
        />
      </Suspense>

      <ShareCard
        title={`Share ${ch.name} cheat sheet`}
        subtitle="Free PDF with formulas, concepts & worked examples — no sign-in required."
        text={`Free ${name} cheat sheet PDF for ${ch.name} (${sheet.pages} pages, ${sheet.formulas} formulas) on Prep Vault:`}
        path={`/learn/${d.exam}/${subject}/${chapter}`}
        campaign="learn-share"
      />
    </div>
  )
}
