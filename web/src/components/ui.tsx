import { Link } from 'react-router'
import { useState, type ReactNode } from 'react'
import { useApp } from '../state'
import { useUnlockGate } from './gateContext'
import { Spot, type SpotKind } from './Illustrations'
import { pickLabels, timeTicks } from '../lib/chartLabels'
import { acc, accCls, latestByQ, pct } from '../lib/stats'
import { mockPath, prefetchFile } from '../lib/content'
import type { Kind, MockSession, PaperEntry, Taxonomy } from '../lib/types'

export const I = {
  bm: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z" /></svg>,
  bmOn: <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4z" /></svg>,
  flag: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 21V4h11l-2 4 2 4H5" /></svg>,
  warn: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3 2 20h20L12 3zM12 10v4M12 17h.01" /></svg>,
  src: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 21V5" /></svg>,
}

export const Logo = () => (
  // A bookmark on the accent tile with one filled answer bubble: the site's colours in every theme.
  <span className="logo">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="7" fill="var(--accent)" />
      <path d="M7.6 5.2h8.8v14l-4.4-3.3-4.4 3.3z" fill="var(--accent-ink)" />
      <circle cx="12" cy="10.2" r="2.3" fill="var(--hl-strong)" />
    </svg>
  </span>
)

/** Grey placeholder blocks that shimmer while a page loads (instead of the word "Loading"). `rows`: how many card-shaped blocks. */
export const Loading = ({ what = 'Loading', rows = 3 }: { what?: string; rows?: number }) => (
  <div className="app-body skel-page" role="status" aria-busy="true" aria-label={`${what}…`}>
    <div className="skel skel-title" /><div className="skel skel-line" style={{ width: '46%' }} />
    <div className="skel-grid">{Array.from({ length: rows }, (_, i) => <div key={i} className="skel skel-card" />)}</div>
  </div>
)

/** A friendly failure: what happened in plain words, and the way out. `onRetry` defaults to reloading the page. */
export function ErrorState({ title = 'Something went wrong', message, onRetry, home = true, art }: { title?: string; message?: string; onRetry?: () => void; home?: boolean; art?: SpotKind }) {
  return (
    <div className="errstate" role="alert">
      {art ? <Spot kind={art} /> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5h.01" /></svg>}
      <h2>{title}</h2>
      {message && <p>{message}</p>}
      <div className="row" style={{ justifyContent: 'center' }}>
        <button className="btn primary" onClick={onRetry ?? (() => location.reload())}>Try again</button>
        {home && <Link className="btn" to="/">Go to Home</Link>}
      </div>
    </div>
  )
}

/** A locked question: a blurred silhouette instead of the real content, with a CTA to that exam's unlock page.
 * Shown only as a fallback (the default open question when nothing in the list is unlocked, or a deep link to a
 * locked question) — clicking a locked row in a list navigates straight to the unlock page instead. */
export function LockedTeaser({ exam, examName }: { exam: string; examName: string }) {
  const gate = useUnlockGate()
  return (
    <div className="q locked-teaser">
      <div className="lt-blur" aria-hidden="true">
        <div className="lt-line" style={{ width: '92%' }} /><div className="lt-line" style={{ width: '78%' }} />
        <div className="lt-line" style={{ width: '85%' }} /><div className="lt-line" style={{ width: '60%' }} />
      </div>
      <div className="lt-cta">
        <span className="lt-lock" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg></span>
        <p>Unlock {examName} to see this question and everything else.</p>
        <button className="btn primary" onClick={() => gate(exam)}>Unlock {examName}</button>
      </div>
    </div>
  )
}

export const SHORT: Record<string, string> = {
  tifr: 'TIFR', gate_xl: 'GATE XL', jam_bt: 'JAM BT', jam_ph: 'JAM PH', jam_cy: 'JAM CY', jam_ma: 'JAM MA', jam_ms: 'JAM MS', jam_gg: 'JAM GG', jam_en: 'JAM EN', gatb: 'GAT-B', jee_main: 'JEE Main', jee_adv: 'JEE Advanced', neet_ug: 'NEET UG', neet_pg: 'NEET PG',
  gate_cs: 'GATE CS', gate_ec: 'GATE EC', gate_ce: 'GATE CE', gate_da: 'GATE DA', gate_ee: 'GATE EE', gate_me: 'GATE ME',
  kcet: 'KCET', wbjee: 'WBJEE',
}
/** Short exam label; new exams get theirs from taxonomy.exam_syllabus[exam].short. */
/** No code change is needed for a new exam: its label comes from taxonomy.exam_syllabus[exam].short, else this fallback (cuet_ug -> CUET UG). */
export const prettyExam = (e: string) => e.replace(/_/g, ' ').toUpperCase()
export const shortName = (tax: Taxonomy | undefined, e: string) => tax?.exam_syllabus?.[e]?.short ?? SHORT[e] ?? prettyExam(e)

export function Bar({ v, color }: { v: number; color?: string }) {
  return <span className="bar"><i style={{ width: `${Math.min(100, v)}%`, background: color }} /></span>
}

/** One exam's syllabus: its own sections (taxonomy.exam_syllabus) > chapter > subtopic, with solved/total and accuracy for that exam. */
// Open/closed state survives navigating away and back (per browser tab).
const TREE_KEY = 'tree-open'
function readOpen(): Set<string> {
  try { return new Set(JSON.parse(sessionStorage.getItem(TREE_KEY) || '[]')) } catch { return new Set() }
}
function saveOpen(id: string, open: boolean) {
  const set = readOpen()
  if (open) set.add(id); else set.delete(id)
  try { sessionStorage.setItem(TREE_KEY, JSON.stringify([...set])) } catch { /* storage unavailable: state just won't persist */ }
}
const onToggle = (id: string) => (e: React.SyntheticEvent<HTMLDetailsElement>) => saveOpen(id, e.currentTarget.open)

/** Sections of an exam: its official structure if defined, else subjects filtered to the exam's chapters. */
export function examSections(tax: Taxonomy, exam: string) {
  type Ch = Taxonomy['subjects'][number]['chapters'][number]
  const byKey = new Map<string, { subject: string; ch: Ch }>(tax.subjects.flatMap((s) => s.chapters.map((c) => [`${s.id}/${c.id}`, { subject: s.id, ch: c }] as [string, { subject: string; ch: Ch }])))
  const defined = tax.exam_syllabus?.[exam]?.sections
  const raw = defined ?? tax.subjects.map((s) => ({ id: s.id, name: s.name, chapters: s.chapters.filter((c) => c.exams.includes(exam)).map((c) => `${s.id}/${c.id}`) }))
  return raw.map((sec) => ({ ...sec, chapters: sec.chapters.map((k) => byKey.get(k)).filter((x): x is { subject: string; ch: Ch } => !!x) })).filter((sec) => sec.chapters.length)
}

export function SyllabusTree({ exam, kind }: { exam: string; kind?: Kind }) {
  const { index, data } = useApp()
  const opened = readOpen()
  if (!index || !data) return null
  // with `kind`, only that section's questions and attempts count (previous-year papers vs question bank)
  const all = [...latestByQ(data.attempts.filter((a) => a.exams.includes(exam) && (!kind || (a.file.startsWith('pyq/') ? 'pyq' : 'bank') === kind))).values()]
  const counts = kind ? index.counts_by?.[kind] ?? {} : index.counts
  const total = (key: string, st?: string) => { const c = counts[exam]?.[key]; return c ? (st ? c.sub[st] ?? 0 : c.n) : 0 }
  // attempts grouped once by chapter and by subtopic, so a row looks its attempts up instead of scanning all of them
  const byChap = new Map<string, typeof all>(), bySub = new Map<string, typeof all>()
  for (const x of all) {
    const k = `${x.subject}/${x.chapter}`
    ;(byChap.get(k) ?? byChap.set(k, []).get(k)!).push(x)
    const ks = `${k}/${x.subtopic}`
    ;(bySub.get(ks) ?? bySub.set(ks, []).get(ks)!).push(x)
  }
  const base = kind ? `/practice/${exam}/${kind}` : `/practice/${exam}`
  return (
    <div className="tree">
      {examSections(index.taxonomy, exam).map((sec) => {
        const sid = `${exam}:${sec.id}`
        return (
          <details className="subj" key={sec.id} open={opened.has(sid)} onToggle={onToggle(sid)}>
            {(() => {
              const keys = new Set(sec.chapters.map(({ subject, ch }) => `${subject}/${ch.id}`))
              const mine = [...keys].flatMap((k) => byChap.get(k) ?? []), n = [...keys].reduce((t, k) => t + total(k), 0), a = acc(mine)
              return (
                <summary>
                  <span className="car">▸</span>
                  <span><Link to={`${base}/s/${sec.id}`} title={`Practise all of ${sec.name}`}>{sec.name}</Link><span className="n">{sec.chapters.length} ch</span></span>
                  <span className="prog"><span>{mine.length} / {n}</span><Bar v={n ? (100 * mine.length) / n : 0} /></span>
                  <span className={`acc ${accCls(a)}`}>{pct(a)}</span>
                </summary>
              )
            })()}
            {sec.chapters.map(({ subject, ch: c }) => {
              const key = `${subject}/${c.id}`, cid = `${sid}:${key}`, mine = byChap.get(key) ?? []
              const n = total(key), a = acc(mine), to = `/practice/${subject}/${c.id}?exam=${exam}${kind ? `&kind=${kind}` : ''}`
              return (
                <details className="chap" key={key} open={opened.has(cid)} onToggle={onToggle(cid)}>
                  <summary>
                    <span className="car">▸</span>
                    <span><Link to={to}>{c.name}</Link></span>
                    <span className="prog"><span>{mine.length} / {n}</span><Bar v={n ? (100 * mine.length) / n : 0} /></span>
                    <span className={`acc ${accCls(a)}`}>{pct(a)}</span>
                  </summary>
                  {Object.entries(c.subtopics).map(([id, name]) => {
                    const sm = bySub.get(`${key}/${id}`) ?? [], sn = total(key, id), sa = acc(sm)
                    return (
                      <Link className="st" key={id} to={`${to}&sub=${id}`}>
                        <span>{name}</span>
                        <span className="prog"><span>{sm.length} / {sn}</span><Bar v={sn ? (100 * sm.length) / sn : 0} /></span>
                        <span className={`acc ${accCls(sa)}`}>{pct(sa)}</span>
                      </Link>
                    )
                  })}
                </details>
              )
            })}
          </details>
        )
      })}
    </div>
  )
}

/** One exam's syllabus as a card per section: coverage ring, then every chapter with how often it is asked in past papers (marigold bars),
 * solved / total and accuracy. A row opens the chapter; the caret shows its subtopics. `kind` limits everything to past papers or the bank. */
export function SyllabusColumns({ exam, kind }: { exam: string; kind?: Kind }) {
  const { index, data } = useApp()
  const [open, setOpen] = useState(readOpen)
  if (!index || !data) return null
  const counts = (kind ? index.counts_by?.[kind] : index.counts)?.[exam] ?? {}
  const pyq = index.counts_by?.pyq?.[exam] ?? {}
  const maxPyq = Math.max(1, ...Object.entries(pyq).filter(([k]) => !/-unsorted$/.test(k)).map(([, c]) => c.n))
  const heat = (key: string) => (pyq[key]?.n && !/-unsorted$/.test(key) ? Math.min(5, Math.max(1, Math.ceil((5 * pyq[key].n) / maxPyq))) : 0)
  const mine = [...latestByQ(data.attempts.filter((a) => a.exams.includes(exam) && (!kind || (a.file.startsWith('pyq/') ? 'pyq' : 'bank') === kind))).values()]
  const byChap = new Map<string, typeof mine>(), bySub = new Map<string, typeof mine>()
  for (const x of mine) {
    const k = `${x.subject}/${x.chapter}`
    ;(byChap.get(k) ?? byChap.set(k, []).get(k)!).push(x)
    ;(bySub.get(`${k}/${x.subtopic}`) ?? bySub.set(`${k}/${x.subtopic}`, []).get(`${k}/${x.subtopic}`)!).push(x)
  }
  const base = kind ? `/practice/${exam}/${kind}` : `/practice/${exam}`
  const toggle = (id: string) => setOpen((s) => { const n = new Set(s); const on = !n.has(id); if (on) n.add(id); else n.delete(id); saveOpen(id, on); return n })
  const secs = examSections(index.taxonomy, exam).map((sec) => ({ ...sec, chapters: sec.chapters.filter(({ subject, ch }) => (counts[`${subject}/${ch.id}`]?.n ?? 0) > 0) })).filter((s) => s.chapters.length)
  if (!secs.length) return <p className="muted">No {kind === 'pyq' ? 'past-paper' : kind === 'bank' ? 'question-bank' : ''} questions for this exam yet.</p>
  return (
    <div className="scols">
      {secs.map((sec) => {
        const keys = sec.chapters.map(({ subject, ch }) => `${subject}/${ch.id}`)
        const n = keys.reduce((t, k) => t + (counts[k]?.n ?? 0), 0), started = keys.filter((k) => byChap.has(k)).length
        const cov = Math.round((100 * started) / keys.length), secMine = keys.flatMap((k) => byChap.get(k) ?? [])
        return (
          <section key={sec.id} className="card scol">
            <header className="scol-h">
              <span className="cring" style={{ '--p': cov } as React.CSSProperties} title={`${started} of ${keys.length} chapters started`}><span className="num">{cov}%</span></span>
              <span className="scol-t"><b>{sec.name}</b><small className="num">{n.toLocaleString('en-IN')} questions · {keys.length} chapter{keys.length === 1 ? '' : 's'}{secMine.length ? ` · ${pct(acc(secMine))} correct` : ''}</small></span>
              <Link className="btn sm" to={`${base}/s/${sec.id}`} title={`Practise every chapter of ${sec.name} together`}>Practise all</Link>
            </header>
            <div className="scol-rows">
              {sec.chapters.map(({ subject, ch }) => {
                const key = `${subject}/${ch.id}`, list = byChap.get(key) ?? [], total = counts[key]?.n ?? 0, a = acc(list), h = heat(key)
                const to = `/practice/${key}?exam=${exam}${kind ? `&kind=${kind}` : ''}`, oid = `${exam}:${kind ?? ''}:${key}`, isOpen = open.has(oid)
                const subs = Object.entries(ch.subtopics).filter(([id]) => (counts[key]?.sub[id] ?? 0) > 0)
                return (
                  <div key={key} className={`crow${isOpen ? ' open' : ''}`}>
                    <div className="crow-main">
                      <Link to={to} className="crow-link">
                        <span className="crow-nm"><span className="clamp1">{ch.name}</span>{h > 0 && <span className="heat5" title={`${pyq[key].n} past-paper questions`} aria-label={`asked ${['', 'rarely', 'sometimes', 'often', 'very often', 'most'][h]} in past papers`}>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= h ? 'on' : ''} />)}</span>}</span>
                        <span className="crow-sv num">{list.length}/{total.toLocaleString('en-IN')}</span>
                        <span className={`acc ${accCls(a)}`}>{list.length ? pct(a) : 'new'}</span>
                      </Link>
                      {subs.length <= 1 && <span className="crow-car" aria-hidden="true" />}
                      {subs.length > 1 && <button className="crow-car" aria-expanded={isOpen} aria-label={`${isOpen ? 'Hide' : 'Show'} subtopics of ${ch.name}`} onClick={() => toggle(oid)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 3 7.5 6 4.5 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>}
                    </div>
                    {isOpen && (
                      <div className="crow-subs">
                        {subs.map(([id, name]) => {
                          const sm = bySub.get(`${key}/${id}`) ?? [], sn = counts[key]?.sub[id] ?? 0
                          return <Link key={id} to={`${to}&sub=${id}`}><span className="clamp1">{name}</span><span className="crow-sv num">{sm.length}/{sn}</span><span className={`acc ${accCls(acc(sm))}`}>{sm.length ? pct(acc(sm)) : ''}</span></Link>
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export const activeMock = (mocks: MockSession[], file: string) =>
  mocks.find((m) => m.file === file && !m.submittedAt)
export const lastResult = (mocks: MockSession[], file: string) =>
  mocks.filter((m) => m.file === file && m.submittedAt).sort((a, b) => b.submittedAt! - a.submittedAt!)[0]

export function PaperList({ papers }: { papers: PaperEntry[] }) {
  const { data } = useApp()
  if (!papers.length) return <p className="muted">No past papers for this exam yet. More are being added.</p>
  return (
    <div className="papers">
      {papers.map((p) => {
        const to = mockPath(p), act = data && activeMock(data.mocks, p.file), last = data && lastResult(data.mocks, p.file)
        let meta: ReactNode = <>{p.count} Q · {p.duration_min ? `${p.duration_min / 60} h` : ''} · not attempted</>
        let btns: ReactNode = <Link className="btn primary sm" to={to}>Start mock</Link>
        if (act) {
          meta = <><span className="inprog">In progress</span> · {Object.keys(act.answers).length}/{p.count}</>
          btns = <Link className="btn primary sm" to={to}>Resume</Link>
        } else if (last?.result) {
          meta = <><span className="score">{last.result.score.toFixed(2)}</span><span className="muted"> / {last.result.total} · {new Date(last.submittedAt!).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></>
          btns = <><Link className="btn sm" to={`/result/${last.id}`}>Review</Link><Link className="btn ghost sm" to={to}>Retake</Link></>
        }
        return (
          <div key={p.file} onPointerEnter={() => prefetchFile(p.file)} onTouchStart={() => prefetchFile(p.file)}>
            <span className="yr">{p.label ? p.label : p.year}</span>
            <span className="meta">{p.name}<br />{meta}</span>
            <span className="row" style={{ gap: 6 }}>{btns}</span>
          </div>
        )
      })}
    </div>
  )
}

/** Minimal SVG line chart; series values may contain nulls (gaps). */
export function LineChart({ series, labels, xs, min, max, ticks, goal, fmt = (v) => String(v) }: {
  series: { v: (number | null)[]; c: string; area?: boolean }[]; labels: string[]; min: number; max: number; ticks: number[]; goal?: number; fmt?: (v: number) => string
  /** A timestamp per point: the x-axis is then a real time axis (points sit where their date is, labels are evenly spaced dates). Without it points are evenly spaced. */
  xs?: number[]
}) {
  const W = 560, H = 210, L = 36, R = 12, T = 12, B = 28, n = Math.max(2, labels.length)
  const shown = pickLabels(labels, Math.floor((W - L - R) / 76)) // about one label per 76 units: they cannot overlap
  const t0 = xs && xs.length ? Math.min(...xs) : 0, t1 = xs && xs.length ? Math.max(...xs) : 0
  const span = Math.max(t1 - t0, 86400000) // one day at least, so a single date still has a place
  const dateTicks = xs && xs.length ? timeTicks(t0, t0 + span, Math.floor((W - L - R) / 76)) : []
  const x = (i: number) => (xs && xs.length ? L + (((xs[i] - t0) / span) * (W - L - R)) : L + (i * (W - L - R)) / (n - 1)), y = (v: number) => H - B - ((v - min) / (max - min)) * (H - B - T)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img">
      {ticks.map((v) => <g key={v}><line className="gl" x1={L} x2={W - R} y1={y(v)} y2={y(v)} /><text className="ax" x={L - 6} y={y(v) + 4} textAnchor="end">{fmt(v)}</text></g>)}
      {dateTicks.map((d, k) => { const px = L + (((d.t - t0) / span) * (W - L - R)); return <g key={k}><line className="gl" x1={px} x2={px} y1={H - B} y2={H - B + 4} /><text className="ax" x={px} y={H - 8} textAnchor={k === 0 ? 'start' : k === dateTicks.length - 1 ? 'end' : 'middle'}>{d.label}</text></g> })}
      {!xs && labels.map((l, i) => l && shown.has(i) && <text key={i} className="ax" x={x(i)} y={H - 8} textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}>{l}</text>)}
      {goal != null && <line x1={L} x2={W - R} y1={y(goal)} y2={y(goal)} stroke="var(--faint)" strokeDasharray="4 4" />}
      {series.map(({ v, c, area }, si) => {
        const pts = v.map((d, i) => (d == null ? null : ([x(i), y(d), d] as const))).filter(Boolean) as (readonly [number, number, number])[]
        if (!pts.length) return null
        const p = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('')
        const last = pts[pts.length - 1]
        return (
          <g key={si}>
            {area && <path d={`${p}L${last[0]} ${y(min)}L${pts[0][0]} ${y(min)}Z`} fill={c} opacity=".12" />}
            <path d={p} fill="none" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />
            {pts.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={i === pts.length - 1 ? 4.5 : 2.6} fill={i === pts.length - 1 ? c : 'var(--surface)'} stroke={c} strokeWidth="1.8"><title>{fmt(q[2])}</title></circle>)}
            <text className="ax" x={last[0] - 8} y={last[1] - 10} textAnchor="end" style={{ fill: c, fontWeight: 600 }}>{fmt(last[2])}</text>
          </g>
        )
      })}
    </svg>
  )
}
