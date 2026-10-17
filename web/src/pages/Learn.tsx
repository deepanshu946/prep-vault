import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { useTitle } from '../lib/useTitle'
import { useActiveExam, useApp, useFocus } from '../state'
import { ErrorState, Loading, examSections, shortName } from '../components/ui'
import { chapterMatch, fetchLearn, fmtBytes, learnSections, learnUrl, neighbours, sheetFileName, type LearnChapter, type LearnManifest, type LearnSection } from '../lib/learn'

const pad = (n: number) => String(n).padStart(2, '0')

function useManifest() {
  const [m, setM] = useState<LearnManifest | null>(null), [err, setErr] = useState(false), [tries, setTries] = useState(0)
  useEffect(() => {
    let live = true
    setErr(false)
    fetchLearn().then((x) => { if (live) setM(x) }).catch(() => { if (live) setErr(true) })
    return () => { live = false }
  }, [tries])
  return { m, err, retry: () => setTries((n) => n + 1) }
}

/** Which exam is shown, the syllabus sections of its chapters, and which chapters have a sheet. Follows the focus exam like Practice and Mocks. */
function useLearnData(param?: string) {
  const { index } = useApp()
  const active = useActiveExam(), picked = useFocus()
  const { m, err, retry } = useManifest()
  const tax = index?.taxonomy
  const withSheets = m && tax ? Object.keys(m.exams).filter((e) => e in tax.exams && Object.keys(m.exams[e].sheets).length) : []
  // tabs: the student's own exams plus any exam that has sheets (useTargets would list every exam for a visitor who has picked none)
  const chips = tax ? [...new Set([...picked, ...withSheets])].filter((e) => e in tax.exams) : []
  const exam = !tax ? null : param ? (param in tax.exams ? param : null) : active && chips.includes(active) ? active : withSheets[0] ?? chips[0] ?? null
  const sheets = (exam && m?.exams[exam]?.sheets) || {}
  const sections = useMemo(() => (tax && exam ? learnSections(examSections(tax, exam), sheets) : []), [tax, exam, m]) // eslint-disable-line react-hooks/exhaustive-deps
  return { tax, m, err, retry, exam, chips, sections, withSheets }
}

/** /learn and /learn/:exam: every chapter of the exam as a sheet card, ready ones open and download, the rest say they are coming. Free for everyone. */
export function LearnHub() {
  useTitle('Learn')
  const { exam: param } = useParams()
  const d = useLearnData(param)
  const [q, setQ] = useState(''), [sec, setSec] = useState('')
  if (d.err) return <ErrorState title="The cheat sheets didn't load" message="Check your connection and try again." onRetry={d.retry} />
  if (!d.tax || !d.m) return <Loading what="Loading cheat sheets" />
  if (!d.exam) return <ErrorState title="We couldn't find that exam" message="Pick an exam from the list on the Learn page." home />
  const { tax, exam, sections } = d
  const name = shortName(tax, exam)
  const section = sections.find((s) => s.id === sec) ?? sections.find((s) => s.ready) ?? sections[0]
  const ready = sections.reduce((n, s) => n + s.ready, 0), total = sections.reduce((n, s) => n + s.chapters.length, 0)
  const sheets = sections.flatMap((s) => s.chapters.flatMap((c) => (c.sheet ? [c.sheet] : [])))
  const shown = section ? section.chapters.map((c) => ({ c, hit: chapterMatch(c, q) })).filter((x): x is { c: LearnChapter; hit: string } => x.hit !== null) : []

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="page-head">
        <span className="eyebrow">Learn</span>
        <h1>Cheat sheets for {name}</h1>
        <p>Short notes for every chapter: the concepts explained in a few lines, every formula, how each idea is used and asked, and the mistakes that cost marks. Read them here or download the PDF. Free for everyone.</p>
      </div>

      {d.chips.length > 1 && (
        <div className="tabs" role="tablist" aria-label="Exam">
          {d.chips.map((e) => <Link key={e} role="tab" aria-selected={e === exam} className={e === exam ? 'on' : ''} to={`/learn/${e}`} onClick={() => { setSec(''); setQ('') }}>{shortName(tax, e)}</Link>)}
        </div>
      )}

      {!ready ? (
        <div className="card learn-empty">
          <h3>{name} sheets are on the way</h3>
          <p className="muted">We're writing the cheat sheets chapter by chapter. {d.withSheets.length ? <>Sheets that are ready now: {d.withSheets.map((e, i) => <span key={e}>{i ? ', ' : ''}<Link to={`/learn/${e}`}>{shortName(tax, e)}</Link></span>)}.</> : 'None are ready yet.'}</p>
          <div className="row"><Link className="btn primary" to={`/practice/${exam}`}>Practice {name} meanwhile</Link></div>
        </div>
      ) : (
        <>
          <div className="mock-sum">
            <div><span className="v mono">{ready} / {total}</span><span className="l">sheets ready</span></div>
            <div><span className="v mono">{sheets.reduce((n, s) => n + s.pages, 0)}</span><span className="l">pages of notes</span></div>
            <div><span className="v mono">{sheets.reduce((n, s) => n + s.formulas, 0)}</span><span className="l">formula cards</span></div>
            <div><span className="v">Free</span><span className="l">no sign-in or payment</span></div>
          </div>

          <div className="ptool card">
            <div className="ptool-row">
              <label className="psearch">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chapters or topics…" aria-label="Search cheat sheets" />
              </label>
              <div className="presets" role="group" aria-label="Subject">
                {sections.map((s) => <button key={s.id} className={`chip ${section?.id === s.id ? 'on' : ''}`} aria-pressed={section?.id === s.id} onClick={() => setSec(s.id)}>{s.name}<small>{s.ready}/{s.chapters.length}</small></button>)}
              </div>
            </div>
          </div>

          {section && (
            <section className="grid" style={{ gap: 10 }}>
              <div className="sec-title"><span>{section.name} <span className="h-sub">{section.ready} of {section.chapters.length} chapters ready</span></span></div>
              {!shown.length ? <p className="muted">No chapter or topic matches "{q}". Try a shorter word.</p> : (
                <div className="learn-grid">{shown.map(({ c, hit }) => <SheetCard key={c.key} exam={exam} examName={name} section={section} c={c} hit={hit} />)}</div>
              )}
            </section>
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
      <div className="lc-title">{pad(c.no)} · {c.name}</div>
      <div className="lc-meta">
        {s ? <span className="mono">{s.pages} pages · {s.formulas} formulas</span> : <span className="pill">Coming soon</span>}
      </div>
      {s && <div className="lc-topics">{s.topics.filter(([t], i, a) => a.findIndex(([x]) => x === t) === i && !/worked|checklist/i.test(t)).slice(0, 4).map(([t]) => t).join(' · ')}</div>}
      {hit && <span className="lc-hit">Topic: {hit}</span>}
      {s && (
        <div className="mc-act">
          <Link className="btn primary sm" to={to}>Open</Link>
          <a className="btn sm" href={learnUrl(s.pdf)} download={sheetFileName(examName, section.name, c, 'pdf')} title={`Download the PDF (${fmtBytes(s.pdfBytes)})`}>PDF</a>
        </div>
      )}
    </article>
  )
}

/** /learn/:exam/:subject/:chapter: the sheet page by page, a topic list that jumps to a page, and the downloads. */
export function LearnView() {
  const { exam: ex = '', subject = '', chapter = '' } = useParams()
  const d = useLearnData(ex)
  const [sp, setSp] = useSearchParams()
  const section = d.sections.find((s) => s.chapters.some((c) => c.subject === subject && c.id === chapter))
  const ch = section?.chapters.find((c) => c.subject === subject && c.id === chapter)
  const sheet = ch?.sheet
  const n = sheet?.images.length ?? 0
  const page = n ? Math.min(Math.max((parseInt(sp.get('p') ?? '1', 10) || 1) - 1, 0), n - 1) : 0
  useTitle(ch ? `${ch.name} cheat sheet` : 'Cheat sheet')
  const go = (i: number) => setSp(i === 0 ? {} : { p: String(i + 1) }, { replace: true, preventScrollReset: true })

  // arrow keys turn pages (not while typing), and the neighbouring pages are fetched ahead of the click
  useEffect(() => {
    if (!sheet) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test((e.target as HTMLElement)?.tagName ?? '')) return
      if (e.key === 'ArrowRight' && page < n - 1) go(page + 1)
      if (e.key === 'ArrowLeft' && page > 0) go(page - 1)
    }
    window.addEventListener('keydown', onKey)
    for (const i of [page - 1, page + 1]) if (sheet.images[i]) new Image().src = learnUrl(sheet.images[i])
    return () => window.removeEventListener('keydown', onKey)
  }, [sheet, page]) // eslint-disable-line react-hooks/exhaustive-deps

  if (d.err) return <ErrorState title="The cheat sheet didn't load" message="Check your connection and try again." onRetry={d.retry} />
  if (!d.tax || !d.m) return <Loading what="Loading the cheat sheet" />
  if (!d.exam || !section || !ch) return <ErrorState title="We couldn't find that chapter" message="The link may be old. Browse the cheat sheets from the Learn page." home />
  if (!sheet) return (
    <div className="grid" style={{ gap: 14 }}>
      <nav className="learn-crumbs" aria-label="Breadcrumb"><Link to={`/learn/${d.exam}`}>Learn</Link><span aria-hidden="true">›</span><span>{shortName(d.tax, d.exam)}</span><span aria-hidden="true">›</span><span>{ch.name}</span></nav>
      <div className="card learn-empty"><h3>{ch.name} is being written</h3><p className="muted">This cheat sheet isn't ready yet. The chapter's practice questions are open meanwhile.</p><div className="row"><Link className="btn primary" to={`/practice/${subject}/${chapter}`}>Practice this chapter</Link></div></div>
    </div>
  )
  const name = shortName(d.tax, d.exam), { prev, next } = neighbours(section, ch.key)
  const alt = `${ch.name}, page ${page + 1} of ${n}`
  // the contents list marks what is on this page: topics that start here, or the one still running from an earlier page
  const here = sheet.topics.filter(([, p]) => p === page + 1).map(([t]) => t)
  const running = here.length ? [] : [[...sheet.topics].reverse().find(([, p]) => p <= page + 1)?.[0]]

  return (
    <div className="grid" style={{ gap: 16 }}>
      <nav className="learn-crumbs" aria-label="Breadcrumb">
        <Link to={`/learn/${d.exam}`}>Learn</Link><span aria-hidden="true">›</span><span>{name}</span><span aria-hidden="true">›</span><span>{section.name}</span>
      </nav>
      <div className="learn-head">
        <div>
          <span className="eyebrow">Chapter {pad(ch.no)} · {section.name}</span>
          <h1 className="h-page">{ch.name}</h1>
          <p className="muted">{sheet.pages} pages · {sheet.formulas} formula cards · updated {sheet.updated} · free to read and download</p>
        </div>
        <div className="learn-acts">
          <a className="btn primary" href={learnUrl(sheet.pdf)} download={sheetFileName(name, section.name, ch, 'pdf')}>Download PDF <small>{fmtBytes(sheet.pdfBytes)}</small></a>
          <a className="btn" href={learnUrl(sheet.zip)} download={sheetFileName(name, section.name, ch, 'zip')}>Page images <small>{fmtBytes(sheet.zipBytes)}</small></a>
        </div>
      </div>

      <div className="learn-view">
        <div className="learn-reader">
          <div className="learn-page"><img src={learnUrl(sheet.images[page])} alt={alt} width="910" height="1287" /></div>
          <div className="learn-pager">
            <button className="btn sm" disabled={page === 0} onClick={() => go(page - 1)}>← Previous</button>
            <span className="mono fine" aria-live="polite">Page {page + 1} of {n}</span>
            <button className="btn sm" disabled={page === n - 1} onClick={() => go(page + 1)}>Next →</button>
          </div>
          <div className="learn-strip" role="group" aria-label="Pages">
            {sheet.images.map((src, i) => (
              <button key={src} className={i === page ? 'on' : ''} aria-label={`Page ${i + 1}`} aria-current={i === page ? 'page' : undefined} onClick={() => go(i)}>
                <img src={learnUrl(src)} alt="" loading="lazy" width="72" height="102" />
              </button>
            ))}
          </div>
          <a className="fine learn-full" href={learnUrl(sheet.images[page])} target="_blank" rel="noopener noreferrer">Open this page full size ↗</a>
        </div>

        <aside className="learn-side">
          <div className="card learn-toc">
            <h3>In this sheet</h3>
            <ol>
              {sheet.topics.map(([t, p], i) => (
                <li key={`${t}-${i}`}><button className={here.includes(t) || running.includes(t) ? 'on' : ''} aria-current={here.includes(t) || running.includes(t) ? 'true' : undefined} onClick={() => go(p - 1)}><span>{t}</span><span className="mono fine">p. {p}</span></button></li>
              ))}
            </ol>
          </div>
          {sheet.refs.length > 0 && (
            <div className="card learn-refs"><h3>Read alongside</h3><div className="chips">{sheet.refs.map((r) => <span key={r} className="chip">{r}</span>)}</div></div>
          )}
          <div className="card learn-next">
            <Link className="btn primary" to={`/practice/${subject}/${chapter}`}>Practice this chapter →</Link>
            <div className="learn-nav">
              {prev ? <Link className="btn sm ghost" to={`/learn/${d.exam}/${prev.subject}/${prev.id}`}>← {prev.name}</Link> : <span />}
              {next ? <Link className="btn sm ghost" to={`/learn/${d.exam}/${next.subject}/${next.id}`}>{next.name} →</Link> : <span />}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
