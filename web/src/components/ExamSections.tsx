/** The sections of /exams/:id that come from the exam's own data: key dates, who can apply and how, preparation, past results, the side card. Formatting rules live in lib/examView.ts. */
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { EventStatus, ExamInfo, ExamLive, PhaseInfo } from '../lib/exams'
import { STATUS, clipFact, feeRange, fmtDay, fmtRange, inDays, timelineRows } from '../lib/examView'
import { ok } from '../lib/examFaq'

export const StatusPill = ({ s }: { s: EventStatus }) => <span className={`pill ${STATUS[s].tone}`}>{STATUS[s].label}</span>
const Sub = ({ children, first }: { children: React.ReactNode; first?: boolean }) => <p className="sub" style={first ? { marginTop: 0 } : undefined}>{children}</p>
const Ul = ({ items, ordered }: { items?: string[]; ordered?: boolean }) => {
  if (!items?.length) return null
  const L = ordered ? 'ol' : 'ul'
  return <L className="plain-list">{items.map((x) => <li key={x}>{x}</li>)}</L>
}

/** Days to the exam and its date, as the greeting-card style tiles. An estimate is always said to be one. */
export function CountdownTiles({ p, sessionLabel }: { p: PhaseInfo; sessionLabel?: string }) {
  if (!p.exam) return <div className="hello-stats cdwrap"><div><b className="sm">—</b><span>exam date not announced</span></div></div>
  const d = p.daysToExam
  return (
    <div className="hello-stats cdwrap">
      <div><b>{d == null ? '✓' : `${p.expected ? '~' : ''}${d}`}</b><span>{d == null ? 'exam over' : `day${d === 1 ? '' : 's'} to ${p.expected ? 'expected exam' : 'exam'}`}</span></div>
      <div><b className="sm">{fmtRange(p.exam)}</b><span>{sessionLabel ? `${sessionLabel} · ` : ''}{STATUS[p.exam.status].label.toLowerCase()}</span></div>
    </div>
  )
}

/** "Which session are you taking?" Two or more selectable cards; nothing at all for an exam with one sitting. */
export function SessionCards({ live, p, onPick }: { live: ExamLive | null | undefined; p: PhaseInfo; onPick: (key: string) => void }) {
  const sessions = live?.sessions ?? []
  if (sessions.length < 2) return null
  return (
    <div>
      <Sub first>Which session are you taking?</Sub>
      <div className="sess-cards">
        {sessions.map((s) => {
          const exam = live!.events.find((x) => x.session === s.key && x.key === 'exam_start')
          return (
            <button key={s.key} type="button" className="sess-card" aria-pressed={s.key === p.session} onClick={() => onPick(s.key)}>
              <span className="sc-top"><b>{s.label}</b><span className="sc-chk">✓ My session</span></span>
              <span className="sc-win">{exam?.start ? fmtRange({ start: Date.parse(`${exam.start}T00:00:00+05:30`), end: exam.end ? Date.parse(`${exam.end}T00:00:00+05:30`) : NaN }) : 'Date not announced'}</span>
              {exam && <StatusPill s={exam.status} />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function Timeline({ p, now }: { p: PhaseInfo; now: number }) {
  const rows = timelineRows(p.events, now)
  return (
    <ol className="rail">
      {rows.map((r) => (
        <li key={r.id + r.date} className={`${r.status}${r.past ? ' past' : ''}${r.on ? ' on' : ''}`}>
          <div className="r-date"><b>{r.date}</b><span>{r.year}</span></div>
          <div className="r-dot" />
          <div className="r-body">
            <div className="r-top">
              <b>{r.title}</b>
              {r.status !== 'done' && <StatusPill s={r.status} />}
              {r.previous && <span className="pill warnp">Moved from {r.previous}</span>}
              {r.on && <span className="pill now">On now</span>}
            </div>
            <div className="r-meta">
              {r.detail && <span>{r.detail}</span>}
              {r.when && <span>{r.when}</span>}
              {r.source && <a href={r.source} target="_blank" rel="noreferrer">Source ↗</a>}
              {r.basis && <details className="why"><summary>Why expected?</summary><p>{r.basis}</p></details>}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function DatesSection({ info, live, p, now, onPick }: { info: ExamInfo; live: ExamLive | null | undefined; p: PhaseInfo; now: number; onPick: (key: string) => void }) {
  const verified = live?.verified_at ? fmtDay(Date.parse(`${live.verified_at}T00:00:00+05:30`)) : info.last_verified
  return (
    <div className="dsec" id="dates">
      <h2>Key dates</h2>
      <p className="lead">{live?.cycle ?? info.timeline?.cycle}, checked against the organiser's own notices on {verified}. A date marked <b>Expected</b> is our estimate from past years; it is replaced when the official date is out.</p>
      <SessionCards live={live} p={p} onPick={onPick} />
      <Timeline p={p} now={now} />
      {p.stale && <div className="warn-line">Dates may have changed. Check the official site<a className="chip" href={info.official_website} target="_blank" rel="noreferrer">Open ↗</a></div>}
      {!!live?.notices?.length && (
        <>
          <Sub>Latest notices</Sub>
          <div className="feed">
            {live.notices.map((n) => {
              const t = Date.parse(`${n.date}T00:00:00+05:30`)
              return <div key={n.url}><span className="when">{fmtDay(t).slice(0, -5)}</span><span><a href={n.url} target="_blank" rel="noreferrer">{n.title}</a></span></div>
            })}
          </div>
        </>
      )}
    </div>
  )
}

/** Rows of "Who can apply": only what the exam file has, so older files still get a useful section. */
const eligibilityRows = (info: ExamInfo) => {
  const e = info.eligibility ?? {}
  const rows: [string, string | undefined][] = [['Education', e.education], ['Age', e.age], ['Attempts', e.attempts], ['Nationality', e.nationality], ['Selection', info.selection_process]]
  if (!info.fees?.length) rows.push(['Fee', ok(info.application_fee) ? info.application_fee : undefined])
  return rows.filter((r): r is [string, string] => !!r[1])
}
export const hasApply = (info: ExamInfo) => eligibilityRows(info).length > 0 || !!info.fees?.length || !!info.apply?.steps?.length

export function ApplySection({ info }: { info: ExamInfo }) {
  const rows = eligibilityRows(info), a = info.apply, ed = info.exam_day
  return (
    <div className="dsec" id="apply">
      <h2>Eligibility &amp; how to apply</h2>
      <p className="lead">Who can apply, what it costs, what to submit and what to carry on the day.</p>
      {rows.length > 0 && <><Sub first>Who can apply</Sub><dl className="kv wide">{rows.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl></>}
      {!!info.fees?.length && (
        <>
          <Sub>Fee</Sub>
          <div className="tscroll">
            <table className="pattern">
              <thead><tr><th>Category</th><th className="num-r">Fee (₹)</th></tr></thead>
              <tbody>{info.fees.map((f) => <tr key={f.category}><td>{f.category}{f.note && <span className="fine"><br />{f.note}</span>}</td><td className="num-r">{f.amount === 0 ? 'Exempt' : f.amount?.toLocaleString('en-IN') ?? '—'}</td></tr>)}</tbody>
            </table>
          </div>
        </>
      )}
      {!!a?.steps?.length && <div className="two"><div><Sub>Steps</Sub><Ul ordered items={a.steps} /></div><div><Sub>Documents</Sub><Ul items={a.documents} /></div></div>}
      {a?.correction && <p className="fine" style={{ marginTop: 12 }}>{a.correction}</p>}
      {a?.url && <p style={{ marginTop: 14 }}><a className="btn sm" href={a.url} target="_blank" rel="noreferrer">Official application page ↗</a></p>}
      {(ed?.allowed?.length || ed?.reporting) && (
        <>
          <Sub>On exam day</Sub>
          {ed.reporting && <p className="muted" style={{ fontSize: 13.5, marginBottom: 12, maxWidth: '75ch', lineHeight: 1.55 }}>{ed.reporting}</p>}
          <div className="two"><div><p className="fine" style={{ marginBottom: 6 }}>Carry</p><Ul items={ed.allowed} /></div><div><p className="fine" style={{ marginBottom: 6 }}>Not allowed</p><Ul items={ed.prohibited} /></div></div>
          {ed.notes && <p className="fine" style={{ marginTop: 10 }}>{ed.notes}</p>}
        </>
      )}
    </div>
  )
}

export function PrepareSection({ info }: { info: ExamInfo }) {
  const pr = info.prep
  if (!pr) return null
  return (
    <div className="dsec" id="prepare">
      <h2>How to prepare</h2>
      <p className="lead">Built from the official pattern and marking rules.</p>
      <Ul items={pr.strategy} />
      {!!pr.plan_by_months?.length && (
        <>
          <Sub>Plan by time left</Sub>
          <div className="free-row">{pr.plan_by_months.map((m) => <div className="free-card" key={m.months}><div className="row" style={{ gap: 8 }}><span className="pill">{m.months} months</span></div><Ul items={m.focus} /></div>)}</div>
        </>
      )}
      <div className="two" style={{ marginTop: 18 }}>
        {!!pr.resources?.length && <div><Sub first>Resources</Sub><ul className="plain-list">{pr.resources.map((r) => <li key={r.name}>{r.name} <span className="pill">{r.type}</span></li>)}</ul></div>}
        {!!pr.common_mistakes?.length && <div><Sub first>Common mistakes</Sub><Ul items={pr.common_mistakes} /></div>}
      </div>
    </div>
  )
}

const CATS: [string, string][] = [['general', 'General'], ['ews', 'EWS'], ['obc_ncl', 'OBC-NCL'], ['sc', 'SC'], ['st', 'ST']]
/** Grouped bars of the qualifying cut-off per category, one bar per year, on a fixed 0-100 percentile scale. */
function CutoffChart({ stats }: { stats: NonNullable<ExamInfo['past_stats']> }) {
  const years = [...stats].filter((s) => Object.keys(s.cutoffs ?? {}).length).sort((a, b) => a.year - b.year)
  const cats = CATS.filter(([k]) => years.some((s) => s.cutoffs?.[k] != null))
  if (!cats.length || !years.length) return null
  const W = 640, H = 250, L = 44, R = 12, T = 18, B = 40, pw = W - L - R, ph = H - T - B, gw = pw / cats.length, bw = Math.min(34, (gw - 18) / years.length)
  const y = (v: number) => T + ph - (v / 100) * ph
  const fill = (i: number) => (i === years.length - 1 ? 'var(--accent)' : 'var(--nv)')
  return (
    <>
      <div className="chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Qualifying percentile cut-off by category, by year">
          {[0, 25, 50, 75, 100].map((t) => <g key={t}><line x1={L} x2={W - R} y1={y(t)} y2={y(t)} style={{ stroke: 'var(--line)' }} /><text x={L - 8} y={y(t) + 4} textAnchor="end" style={{ fill: 'var(--faint)', font: '11px var(--mono)' }}>{t}</text></g>)}
          {cats.map(([k, name], ci) => {
            const x0 = L + ci * gw + (gw - bw * years.length - 4 * (years.length - 1)) / 2
            return (
              <g key={k}>
                {years.map((s, yi) => {
                  const v = s.cutoffs?.[k]
                  if (typeof v !== 'number') return null
                  const x = x0 + yi * (bw + 4)
                  return <g key={s.year}><rect x={x} y={y(v)} width={bw} height={T + ph - y(v)} rx={3} style={{ fill: fill(yi) }} /><text x={x + bw / 2} y={y(v) - 5} textAnchor="middle" style={{ fill: 'var(--muted)', font: '10.5px var(--mono)' }}>{v.toFixed(1)}</text></g>
                })}
                <text x={L + ci * gw + gw / 2} y={H - 22} textAnchor="middle" style={{ fill: 'var(--ink)', font: '12px var(--ui)' }}>{name}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="row" style={{ gap: 16, marginTop: 6 }}>
        {years.map((s, i) => <span key={s.year} className="row" style={{ gap: 6, fontSize: 12.5, color: 'var(--muted)' }}><i style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 3, background: fill(i) }} />{s.year}</span>)}
        <span className="fine">Qualifying percentile</span>
      </div>
    </>
  )
}

export function ResultsSection({ info }: { info: ExamInfo }) {
  const st = info.past_stats
  if (!st?.length) return null
  const n = (v?: number | null) => (v == null ? '—' : v.toLocaleString('en-IN'))
  return (
    <div className="dsec" id="results">
      <h2>Results &amp; cutoffs</h2>
      <p className="lead">Past figures from the organiser's own result notices.</p>
      <div className="tscroll">
        <table className="pattern">
          <thead><tr><th>Year</th><th className="num-r">Registered</th><th className="num-r">Appeared</th><th className="num-r">Qualified</th></tr></thead>
          <tbody>{[...st].sort((a, b) => b.year - a.year).map((s) => <tr key={s.year}><td>{s.year}{s.notes && <span className="fine"><br />{s.notes}</span>}</td><td className="num-r">{n(s.registered)}</td><td className="num-r">{n(s.appeared)}</td><td className="num-r">{n(s.qualified)}</td></tr>)}</tbody>
        </table>
      </div>
      <div style={{ marginTop: 14 }}><CutoffChart stats={st} /></div>
      {info.cutoff_notes && <p className="muted" style={{ fontSize: 13.5, marginTop: 12, maxWidth: '75ch' }}>{info.cutoff_notes}</p>}
      <p className="fine" style={{ marginTop: 6 }}>Sources: {st.map((s, i) => <span key={s.year}>{i > 0 && ' · '}<a href={s.source} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>{s.year} ↗</a></span>)}</p>
    </div>
  )
}

/** Next up, a few facts, and the sources folded away. Long eligibility text lives in the Apply section, not here. */
export function SideCard({ info, p, now, legacyNext }: { info: ExamInfo; p: PhaseInfo; now: number; legacyNext: { label: string; date: string } | null }) {
  const fee = feeRange(info.fees) ?? (ok(info.application_fee) ? clipFact(info.application_fee) : null)
  const e = info.eligibility ?? {}
  const langs = info.languages ?? []
  const official = (info.sources ?? []).filter((s) => /nic\.in|ac\.in|gov\.in|s3waas|\.org\.in/.test(s)).slice(0, 3)
  const rows: [string, string | null | undefined, boolean?][] = [
    ['Fee', fee], ['Mode', clipFact(info.mode)], ['Seats', clipFact(info.seats_or_vacancies)], ['Age', ok(e.age) ? e.age : null, true], ['Attempts', ok(e.attempts) ? e.attempts : null, true],
    ['Languages', langs.length > 3 ? `${langs.slice(0, 2).join(', ')} +${langs.length - 2}` : langs.join(', ')],
  ]
  return (
    <aside>
      <div className="card side-card">
        <div className="sc-sec sc-next">
          <p className="sub">Next up</p>
          {p.next ? (
            <><b>{fmtRange(p.next)}</b><span>{p.next.label.split(' (')[0]} · {p.next.start <= now ? 'on now' : inDays(p.next.start, now)}</span><StatusPill s={p.next.status} /></>
          ) : legacyNext ? <><b>{legacyNext.date}</b><span>{legacyNext.label}</span></> : <span>No date announced yet.</span>}
        </div>
        <div className="sc-sec">
          <p className="sub">At a glance</p>
          <dl className="kv">{rows.filter(([, v]) => v).map(([l, v, clamp]) => <div key={l}><dt>{l}</dt><dd className={clamp ? 'clamp3' : undefined} title={clamp ? v! : undefined}>{v}</dd></div>)}</dl>
        </div>
        <div className="sc-sec sc-src">
          <details>
            <summary>Sources &amp; verification</summary>
            <div className="src-list">{official.map((s) => <div key={s}>{s.replace(/^https?:\/\//, '').slice(0, 52)}</div>)}<div style={{ marginTop: 4 }}>Last verified {info.last_verified}</div></div>
          </details>
        </div>
      </div>
    </aside>
  )
}

/** Sticky row of chips that scroll to a section and light up the one in view. It sits under the app header, so it measures it. */
export function SectionBar({ items }: { items: { id: string; label: string }[] }) {
  const [cur, setCur] = useState(items[0]?.id)
  const key = items.map((i) => i.id).join(',')
  useEffect(() => {
    const header = document.querySelector('.app-top') as HTMLElement | null
    const set = () => document.documentElement.style.setProperty('--hdr', `${header?.offsetHeight ?? 54}px`)
    set()
    const spy = () => {
      const off = (header?.offsetHeight ?? 54) + 70
      let id = items[0]?.id
      for (const it of items) { const el = document.getElementById(it.id); if (el && el.getBoundingClientRect().top - off <= 0) id = it.id }
      setCur(id)
    }
    spy()
    window.addEventListener('scroll', spy, { passive: true }); window.addEventListener('resize', set)
    return () => { window.removeEventListener('scroll', spy); window.removeEventListener('resize', set) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  const go = (e: React.MouseEvent, id: string) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }) }
  return (
    <div className="anchor-bar">
      <div className="dash-tabs" role="navigation" aria-label="Sections">
        {items.map((i) => <a key={i.id} className={`chip${i.id === cur ? ' on' : ''}`} href={`#${i.id}`} aria-current={i.id === cur ? 'true' : undefined} onClick={(e) => go(e, i.id)}>{i.label}</a>)}
      </div>
    </div>
  )
}

export const RelatedChips = ({ ids, names }: { ids: string[]; names: Record<string, string> }) => (
  <div className="dsec" id="related">
    <h2>Related exams</h2>
    <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginTop: 12 }}>{ids.filter((r) => names[r]).map((r) => <Link key={r} className="chip" to={`/exams/${r}`}>{names[r]}</Link>)}</div>
  </div>
)
