/** The sections of /exams/:id that come from the exam's own data: key dates, who can apply and how, preparation, past results, the side card.
 * Every section is one `Section` card; inside it the content is arranged as facts, tables, numbered steps, checklists and boxes, never loose lines of text.
 * Formatting rules live in lib/examView.ts. */
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { EventStatus, ExamInfo, ExamLive, PhaseInfo } from '../lib/exams'
import { STATUS, clipFact, feeRange, fmtDay, fmtRange, inDays, timelineRows } from '../lib/examView'
import { ok } from '../lib/examFaq'

export const StatusPill = ({ s }: { s: EventStatus }) => <span className={`pill ${STATUS[s].tone}`}>{STATUS[s].label}</span>

/** One card per section: title, a one-line lead, then the content. `action` is a small link on the right of the title. */
export function Section({ id, title, lead, action, children }: { id: string; title: string; lead?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="card dsec" id={id}>
      <header className="dsec-head"><div className="dsec-title"><h2>{title}</h2>{action}</div>{lead && <p className="lead">{lead}</p>}</header>
      {children}
    </section>
  )
}
/** A group inside a section: a hairline above and a small-caps label. */
export const Block = ({ title, children }: { title?: string; children: React.ReactNode }) => <div className="blk">{title && <p className="sub">{title}</p>}{children}</div>

type Tone = 'ok' | 'bad' | 'warn'
const Steps = ({ items }: { items?: string[] }) => (items?.length ? <ol className="steps">{items.map((x) => <li key={x}>{x}</li>)}</ol> : null)
const Points = ({ items }: { items?: string[] }) => (items?.length ? <ul className="pts">{items.map((x) => <li key={x}>{x}</li>)}</ul> : null)
const Checks = ({ items, tone = 'ok' }: { items?: string[]; tone?: Tone }) => (items?.length ? <ul className={`checks ${tone}`}>{items.map((x) => <li key={x}>{x}</li>)}</ul> : null)

/** Tabs inside a section, in the site's segmented-control look: every group of facts stays one click away without lengthening the page. */
function Tabs({ label, items, initial }: { label: string; items: { id: string; label: string; body: React.ReactNode }[]; initial?: string }) {
  const [cur, setCur] = useState(initial ?? items[0]?.id)
  if (!items.length) return null
  const active = items.find((i) => i.id === cur) ?? items[0]
  return (
    <div className="tabbed">
      <div className="tabbar"><div className="seg" role="tablist" aria-label={label}>
        {items.map((i) => <button key={i.id} type="button" role="tab" aria-selected={i.id === active.id} className={i.id === active.id ? 'on' : ''} onClick={() => setCur(i.id)}>{i.label}</button>)}
      </div></div>
      <div className="tabpanel" role="tabpanel">{active.body}</div>
    </div>
  )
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
    <Block title="Which session are you taking?">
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
    </Block>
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
            <div className="r-top"><b>{r.title}</b>{r.status !== 'done' && <StatusPill s={r.status} />}{r.previous && <span className="pill warnp">Moved from {r.previous}</span>}{r.on && <span className="pill now">On now</span>}</div>
            {r.detail && <p className="r-detail">{r.detail}</p>}
            {r.basis && <details className="why"><summary>Why expected?</summary><p>{r.basis}</p></details>}
          </div>
          <div className="r-side">{r.when && <span className="r-when">{r.when}</span>}{r.source && <a href={r.source} target="_blank" rel="noreferrer">Source ↗</a>}</div>
        </li>
      ))}
    </ol>
  )
}

export function DatesSection({ info, live, p, now, onPick }: { info: ExamInfo; live: ExamLive | null | undefined; p: PhaseInfo; now: number; onPick: (key: string) => void }) {
  const verified = live?.verified_at ? fmtDay(Date.parse(`${live.verified_at}T00:00:00+05:30`)) : info.last_verified
  return (
    <Section id="dates" title="Key dates" lead={<>{live?.cycle ?? info.timeline?.cycle}, checked against the organiser's own notices on {verified}. A date marked <b>Expected</b> is our estimate from past years; it is replaced when the official date is out.</>}>
      <SessionCards live={live} p={p} onPick={onPick} />
      <Block><Timeline p={p} now={now} /></Block>
      {p.stale && <div className="warn-line">Dates may have changed. Check the official site<a className="chip" href={info.official_website} target="_blank" rel="noreferrer">Open ↗</a></div>}
      {!!live?.notices?.length && (
        <Block title="Latest notices">
          <div className="feed">
            {live.notices.map((n) => <div key={n.url}><span className="when">{fmtDay(Date.parse(`${n.date}T00:00:00+05:30`)).slice(0, -5)}</span><span><a href={n.url} target="_blank" rel="noreferrer">{n.title}</a></span></div>)}
          </div>
        </Block>
      )}
    </Section>
  )
}

/** Cells of "Who can apply": only what the exam file has, so older files still get a useful section. Long text spans the full width. */
const eligibilityRows = (info: ExamInfo) => {
  const e = info.eligibility ?? {}
  const rows: [string, string | undefined, boolean][] = [['Education', e.education, true], ['Age', e.age, false], ['Attempts', e.attempts, false], ['Nationality', e.nationality, false], ['Selection', info.selection_process, true]]
  if (!info.fees?.length) rows.push(['Fee', ok(info.application_fee) ? info.application_fee : undefined, false])
  return rows.filter((r): r is [string, string, boolean] => !!r[1])
}
export const hasApply = (info: ExamInfo) => eligibilityRows(info).length > 0 || !!info.fees?.length || !!info.apply?.steps?.length

export function ApplySection({ info }: { info: ExamInfo }) {
  const rows = eligibilityRows(info), a = info.apply, ed = info.exam_day
  const tabs: { id: string; label: string; body: React.ReactNode }[] = []
  if (rows.length) tabs.push({ id: 'who', label: 'Who can apply', body: <div className="facts">{rows.map(([l, v, wide]) => <div key={l} className={wide ? 'span2' : undefined}><span className="l">{l}</span><span className="v">{v}</span></div>)}</div> })
  if (info.fees?.length) tabs.push({
    id: 'fee', label: 'Fee', body: (
      <div className="tscroll">
        <table className="pattern">
          <thead><tr><th>Category</th><th className="num-r">Fee (₹)</th></tr></thead>
          <tbody>{info.fees.map((f) => <tr key={f.category}><td>{f.category}{f.note && <span className="fine"><br />{f.note}</span>}</td><td className="num-r">{f.amount === 0 ? 'Exempt' : f.amount?.toLocaleString('en-IN') ?? '—'}</td></tr>)}</tbody>
        </table>
      </div>
    ),
  })
  if (a?.steps?.length) tabs.push({
    id: 'how', label: 'How to apply', body: (
      <>
        <div className="two"><div><p className="sub" style={{ marginTop: 0 }}>Steps</p><Steps items={a.steps} /></div><div><p className="sub" style={{ marginTop: 0 }}>Documents to keep ready</p><Checks items={a.documents} /></div></div>
        {a.correction && <p className="note-box">{a.correction}</p>}
        {a.url && <p style={{ marginTop: 14 }}><a className="btn sm" href={a.url} target="_blank" rel="noreferrer">Official application page ↗</a></p>}
      </>
    ),
  })
  if (ed?.allowed?.length || ed?.reporting) tabs.push({
    id: 'day', label: 'Exam day', body: (
      <>
        {ed.reporting && <p className="note-box" style={{ marginTop: 0 }}>{ed.reporting}</p>}
        <div className="two">
          <div className="dobox"><span className="pill ok">Carry</span><Checks items={ed.allowed} /></div>
          <div className="dobox"><span className="pill bad">Not allowed</span><Checks tone="bad" items={ed.prohibited} /></div>
        </div>
        {ed.notes && <p className="fine" style={{ marginTop: 10 }}>{ed.notes}</p>}
      </>
    ),
  })
  return (
    <Section id="apply" title="Eligibility & how to apply" lead="Who can apply, what it costs, what to submit and what to carry on the day.">
      <Tabs label="Eligibility and application" items={tabs} />
    </Section>
  )
}

/** The plan whose horizon fits the days left: the smallest plan that is at least that long, else the longest. */
const planFor = (plans: { months: number }[], days?: number | null) => {
  const sorted = [...plans].sort((a, b) => a.months - b.months)
  return (days == null ? sorted[sorted.length - 1] : sorted.find((x) => x.months * 30 >= days) ?? sorted[sorted.length - 1])?.months
}
export function PrepareSection({ info, daysToExam }: { info: ExamInfo; daysToExam?: number | null }) {
  const pr = info.prep
  if (!pr) return null
  const plans = [...(pr.plan_by_months ?? [])].sort((a, b) => b.months - a.months)
  const pre = planFor(plans, daysToExam)
  return (
    <Section id="prepare" title="How to prepare" lead="Built from the official pattern and marking rules.">
      {!!pr.strategy?.length && <Block title="Strategy"><Points items={pr.strategy} /></Block>}
      {!!plans.length && (
        <Block title="Plan by time left">
          <Tabs label="Time left" initial={String(pre)} items={plans.map((m) => ({ id: String(m.months), label: `${m.months} months left`, body: <div className="mini"><Points items={m.focus} />{daysToExam != null && m.months === pre && <p className="fine" style={{ marginTop: 10 }}>Suggested for you: about {daysToExam} days to the exam.</p>}</div> }))} />
        </Block>
      )}
      {(!!pr.resources?.length || !!pr.common_mistakes?.length) && (
        <Block>
          <div className="two">
            {!!pr.resources?.length && <div><p className="sub" style={{ marginTop: 0 }}>Resources</p><ul className="rowlist">{pr.resources.map((r) => <li key={r.name}><span>{r.name}{r.note && !/^https?:/.test(r.note) && <span className="fine"><br />{r.note}</span>}</span><span className="pill">{r.type}</span></li>)}</ul></div>}
            {!!pr.common_mistakes?.length && <div><p className="sub" style={{ marginTop: 0 }}>Common mistakes</p><Checks tone="warn" items={pr.common_mistakes} /></div>}
          </div>
        </Block>
      )}
    </Section>
  )
}

const sign = (v: unknown) => (typeof v === 'number' ? (v > 0 ? `+${v}` : v < 0 ? `−${Math.abs(v)}` : '0') : String(v))
/** Papers as tabs (one chip per paper) with their sections table, marking and notes. `site` is this site's own build of the paper, folded away under the tabs. */
export function PatternSection({ info, site }: { info: ExamInfo; site?: { title: string; node: React.ReactNode } }) {
  const papers = info.pattern?.papers ?? []
  if (!papers.length && !site) return null
  return (
    <Section id="pattern" title="Pattern & marking" lead={papers.length ? "Papers, sections and marking, from the organiser's bulletin." : `From the ${site!.title} paper on this site.`}>
      {!!info.pattern?.stages?.length && <div className="stages">{info.pattern.stages.map((s, i) => <span key={s} className="row" style={{ gap: 8 }}>{i > 0 && <span className="muted">→</span>}<span className="chip">{s}</span></span>)}</div>}
      {papers.length > 0 && (
        <Tabs label="Papers" items={papers.map((pp) => ({
          id: pp.name, label: pp.name.length > 34 ? `${pp.name.slice(0, 32)}…` : pp.name, body: (
            <div>
              <div className="chips" style={{ marginBottom: 12 }}>
                {pp.duration_min ? <span className="pill">{pp.duration_min} min</span> : null}{pp.total_questions ? <span className="pill">{pp.total_questions} questions</span> : null}{pp.total_marks ? <span className="pill">{pp.total_marks} marks</span> : null}
                {pp.question_types?.map((t) => <span key={t} className="pill mcq">{t}</span>)}
              </div>
              {!!pp.sections?.length && (
                <div className="tscroll"><table className="pattern">
                  <thead><tr><th>Section</th><th className="num-r">Questions</th><th className="num-r">Marks</th></tr></thead>
                  <tbody>{pp.sections.map((s) => <tr key={s.name}><td>{s.name}{s.notes && <span className="fine"><br />{s.notes}</span>}</td><td className="num-r">{s.questions ?? '—'}</td><td className="num-r">{s.marks ?? '—'}</td></tr>)}</tbody>
                </table></div>
              )}
              {pp.marking && (pp.marking.correct != null || pp.marking.wrong != null) && (
                // marking.correct/wrong are numbers for simple exams but free-form text for others (GATE's "1 or 2"): never assume numeric
                <div className="marking">
                  <span className="pill ok">Correct {sign(pp.marking.correct ?? 0)}</span><span className="pill bad">Wrong {sign(pp.marking.wrong ?? 0)}</span><span className="pill">Unattempted {sign(pp.marking.unattempted ?? 0)}</span>
                  {pp.marking.notes && <p className="muted">{pp.marking.notes}</p>}
                </div>
              )}
            </div>
          ),
        }))} />
      )}
      {info.pattern?.notes && <p className="note-box">{info.pattern.notes}</p>}
      {site && papers.length > 0 && <details className="sitebox"><summary>How this site's {site.title} paper is set up</summary>{site.node}</details>}
      {site && !papers.length && site.node}
    </Section>
  )
}

/** Syllabus by subject; a unit that lists topics opens to show them. Used for exams whose syllabus comes from their info file (the rest use the live syllabus tree). */
export function SyllabusSection({ info }: { info: ExamInfo }) {
  if (!info.syllabus?.length) return null
  return (
    <Section id="syllabus" title="Syllabus" lead="Open a subject to see its units; a unit with a count opens to its topics.">
      <div className="tree2">
        {info.syllabus.map((s, i) => (
          <details key={s.section} open={i === 0}>
            <summary>{s.section} <span className="pill">{s.units.length} units</span></summary>
            <div className="units">{s.units.map((u) => (u.topics?.length
              ? <details className="unit" key={u.name}><summary>{u.name} <small>{u.topics.length}</small></summary><p>{u.topics.join(' · ')}</p></details>
              : <span key={u.name}>{u.name}</span>))}</div>
          </details>
        ))}
      </div>
      {info.syllabus_source && <p className="fine" style={{ marginTop: 10 }}>Official syllabus: <a href={info.syllabus_source} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>source ↗</a></p>}
    </Section>
  )
}

export function CounsellingSection({ info }: { info: ExamInfo }) {
  const c = info.counselling
  if (!c || !(c.body || c.process)) return null
  return (
    <Section id="counselling" title="Counselling & admission" lead="What happens after the result.">
      <div className="facts">{c.body && <div className="span2"><span className="l">Conducted by</span><span className="v">{c.body}</span></div>}{c.process && <div className="span2"><span className="l">How it works</span><span className="v">{c.process}</span></div>}</div>
      {c.url && <p style={{ marginTop: 14 }}><a className="btn sm" href={c.url} target="_blank" rel="noreferrer">Counselling website ↗</a></p>}
    </Section>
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
    <div className="chart-box">
      <div className="row between" style={{ marginBottom: 6, flexWrap: 'wrap', gap: 8 }}>
        <span className="sub" style={{ margin: 0 }}>Qualifying percentile by category</span>
        <span className="row" style={{ gap: 14 }}>{years.map((s, i) => <span key={s.year} className="row" style={{ gap: 6, fontSize: 12.5, color: 'var(--muted)' }}><i style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 3, background: fill(i) }} />{s.year}</span>)}</span>
      </div>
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
    </div>
  )
}

export function ResultsSection({ info }: { info: ExamInfo }) {
  const st = info.past_stats
  if (!st?.length) return null
  const n = (v?: number | null) => (v == null ? '—' : v.toLocaleString('en-IN'))
  return (
    <Section id="results" title="Results & cutoffs" lead="Past figures from the organiser's own result notices.">
      <Block>
        <div className="tscroll">
          <table className="pattern">
            <thead><tr><th>Year</th><th className="num-r">Registered</th><th className="num-r">Appeared</th><th className="num-r">Qualified</th></tr></thead>
            <tbody>{[...st].sort((a, b) => b.year - a.year).map((s) => <tr key={s.year}><td>{s.year}{s.notes && <span className="fine"><br />{s.notes}</span>}</td><td className="num-r">{n(s.registered)}</td><td className="num-r">{n(s.appeared)}</td><td className="num-r">{n(s.qualified)}</td></tr>)}</tbody>
          </table>
        </div>
      </Block>
      {st.some((s) => Object.keys(s.cutoffs ?? {}).length) && <Block><CutoffChart stats={st} /></Block>}
      {info.cutoff_notes && <p className="note-box">{info.cutoff_notes}</p>}
      <p className="fine" style={{ marginTop: 10 }}>Sources: {st.map((s, i) => <span key={s.year}>{i > 0 && ' · '}<a href={s.source} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>{s.year} ↗</a></span>)}</p>
    </Section>
  )
}

/** Next up, a few facts, and the sources folded away. Long eligibility text lives in the Apply section; values here are shown in full, never cut off. */
export function SideCard({ info, p, now, legacyNext }: { info: ExamInfo; p: PhaseInfo; now: number; legacyNext: { label: string; date: string } | null }) {
  const fee = feeRange(info.fees) ?? (ok(info.application_fee) ? clipFact(info.application_fee) : null)
  const e = info.eligibility ?? {}
  const langs = info.languages ?? []
  const official = (info.sources ?? []).filter((s) => /nic\.in|ac\.in|gov\.in|s3waas|\.org\.in/.test(s)).slice(0, 3)
  const langNode = langs.length > 3 ? <details className="langs"><summary>{langs.slice(0, 2).join(', ')} +{langs.length - 2}</summary><p>{langs.join(', ')}</p></details> : langs.join(', ')
  const rows: [string, React.ReactNode][] = [
    ['Level', info.level], ['Fee', fee], ['Mode', clipFact(info.mode)], ['Seats', clipFact(info.seats_or_vacancies)], ['Age', ok(e.age) ? e.age : null], ['Attempts', ok(e.attempts) ? e.attempts : null],
    ['Languages', langs.length ? langNode : null],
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
          <dl className="kv">{rows.filter(([, v]) => v).map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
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
  <Section id="related" title="Related exams">
    <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>{ids.filter((r) => names[r]).map((r) => <Link key={r} className="chip" to={`/exams/${r}`}>{names[r]}</Link>)}</div>
  </Section>
)
