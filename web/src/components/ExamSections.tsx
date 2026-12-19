/** The sections of /exams/:id that come from the exam's own data: key dates, who can apply and how, preparation, past results, the side card.
 * Every section is one `Section` card; inside it the content is arranged as facts, tables, numbered steps, checklists and boxes, never loose lines of text.
 * Formatting rules live in lib/examView.ts. */
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { endOf, type EventStatus, type ExamInfo, type ExamLive, type PhaseInfo } from '../lib/exams'
import { PHASE, STATUS, inWords, verifiedDay, clipFact, feeRange, fmtDay, fmtLegacyDate, fmtRange, inDays, legacyTimelineRows, officialLinks, splitFact, timelineRows, type TimelineRow } from '../lib/examView'
import { PACK_PRICE_INR, TRIAL_DAYS } from '../lib/paywall'
import { ok } from '../lib/examFaq'
import { weightage } from '../lib/examFacts'
import { chapterOf } from '../lib/content'
import type { ContentIndex } from '../lib/types'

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
export const Steps = ({ items }: { items?: string[] }) => (items?.length ? <ol className="steps">{items.map((x) => <li key={x}>{x}</li>)}</ol> : null)
export const Points = ({ items }: { items?: string[] }) => (items?.length ? <ul className="pts">{items.map((x) => <li key={x}>{x}</li>)}</ul> : null)
const Checks = ({ items, tone = 'ok' }: { items?: string[]; tone?: Tone }) => (items?.length ? <ul className={`checks ${tone}`}>{items.map((x) => <li key={x}>{x}</li>)}</ul> : null)

/** Tabs inside a section, in the site's segmented-control look: every group of facts stays one click away without lengthening the page. */
function Tabs({ label, items, initial }: { label: string; items: { id: string; label: string; body: React.ReactNode }[]; initial?: string }) {
  const [cur, setCur] = useState(initial ?? items[0]?.id)
  if (!items.length) return null
  if (items.length === 1) return <div className="tabpanel"><p className="sub" style={{ marginTop: 0 }}>{items[0]!.label}</p>{items[0]!.body}</div> // one group: its label as a heading, no tab bar
  const active = items.find((i) => i.id === cur) ?? items[0]!
  return (
    <div className="tabbed">
      <div className="sectabs"><div className="seg" role="tablist" aria-label={label}>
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

export function Timeline({ rows }: { rows: TimelineRow[] }) {
  return (
    <ol className="rail">
      {rows.map((r) => (
        <li key={r.id + r.date} className={`${r.status}${r.past ? ' past' : ''}${r.on ? ' on' : ''}`}>
          <div className="r-date"><b>{r.date}</b>{r.year > 0 && <span>{r.year}</span>}</div>
          <div className="r-dot" />
          <div className="r-body">
            <div className="r-top"><b>{r.title}</b>{r.status !== 'done' && r.status !== 'plain' && <StatusPill s={r.status} />}{r.previous && <span className="pill warnp">Moved from {r.previous}</span>}{r.on && <span className="pill now">On now</span>}</div>
            {r.detail && <p className="r-detail">{r.detail}</p>}
            {r.basis && <details className="why"><summary>Why expected?</summary><p>{r.basis}</p></details>}
          </div>
          <div className="r-side">{r.when && <span className="r-when">{r.when}</span>}{r.source && <a href={r.source} target="_blank" rel="noreferrer">Source ↗</a>}</div>
        </li>
      ))}
    </ol>
  )
}

/** Key dates for every exam: from the live timeline when it has one (statuses, sources, estimates), else from the dates in its file, formatted the same way. */
export function DatesSection({ info, live, p, now, onPick }: { info: ExamInfo; live: ExamLive | null | undefined; p: PhaseInfo; now: number; onPick: (key: string) => void }) {
  const fromLive = p.events.length > 0
  const rows = fromLive ? timelineRows(p.events, now) : legacyTimelineRows(info.timeline?.events, now)
  if (!rows.length) return null
  const verified = verifiedDay(live?.verified_at ?? info.last_verified)
  const lead = fromLive
    ? <>{live?.cycle}, checked against the organiser's own notices on {verified}. A date marked <b>Expected</b> is our estimate from past years; it is replaced when the official date is out.</>
    : <>{info.timeline?.cycle ? `${inWords(info.timeline.cycle)}. ` : ''}Last checked {verified}. Confirm on the organiser's site before you plan around a date.</>
  return (
    <Section id="dates" title="Key dates" lead={lead}>
      {fromLive && <SessionCards live={live} p={p} onPick={onPick} />}
      <Block><Timeline rows={rows} /></Block>
      {!fromLive && info.timeline?.typical_months && <p className="note-box"><b>Usually:</b> {info.timeline.typical_months}</p>}
      {p.stale && <div className="warn-line">Dates may have changed. Check the official site<a className="chip" href={info.official_website?.match(/https?:\/\/[^\s)]+/)?.[0]} target="_blank" rel="noreferrer">Open ↗</a></div>}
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
  const rows: [string, string | undefined][] = [['Education', e.education], ['Age', e.age], ['Attempts', e.attempts], ['Nationality', e.nationality], ['Selection', info.selection_process]]
  if (!info.fees?.length) rows.push(['Fee', ok(info.application_fee) ? info.application_fee : undefined])
  return rows.filter((r): r is [string, string] => !!r[1])
}
export const hasApply = (info: ExamInfo) => eligibilityRows(info).length > 0 || !!info.fees?.length || !!info.apply?.steps?.length

export function ApplySection({ info }: { info: ExamInfo }) {
  const rows = eligibilityRows(info), a = info.apply, ed = info.exam_day
  const tabs: { id: string; label: string; body: React.ReactNode }[] = []
  if (rows.length) tabs.push({ id: 'who', label: 'Who can apply', body: <div className="facts">{rows.map(([l, v]) => <div key={l}><span className="l">{l}</span><span className="v">{v}</span></div>)}</div> })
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
                {pp.question_types?.map((t) => <span key={t} className="pill mcq wrap">{t}</span>)}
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
              {/* a written round or interview has no per-question marks, only notes */}
              {pp.marking && pp.marking.correct == null && pp.marking.wrong == null && pp.marking.notes && <p className="muted marking-note">{pp.marking.notes}</p>}
              {info.guides?.filter((g) => g.paper === pp.name).map((g) => <Link key={g.id} className="gcard-inline" to={`/exams/${info.id}/guide/${g.id}`}>{g.kicker}: open the guide →</Link>)}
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

/** One card per stage guide (/exams/:id/guide/:gid): the stages that are not an online test, so a student can find how Tier II or the interview works without leaving the exam. */
export function GuidesSection({ info }: { info: ExamInfo }) {
  const gs = info.guides ?? []
  if (!gs.length) return null
  return (
    <Section id="guides" title="Stage guides" lead="Each stage after the online test has its own guide: what is asked, how it is marked and how to prepare.">
      <div className="gcards">
        {gs.map((g) => (
          <Link key={g.id} className="gcard" to={`/exams/${info.id}/guide/${g.id}`}>
            <span className="eyebrow">{g.kicker}</span><b>{g.title}</b><span className="muted">{g.summary}</span><span className="gcard-go">Open the guide →</span>
          </Link>
        ))}
      </div>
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
      <div className="facts">{c.body && <div><span className="l">Conducted by</span><span className="v">{c.body}</span></div>}{c.process && <div><span className="l">How it works</span><span className="v">{c.process}</span></div>}</div>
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

/** Chapter bars: share of past-paper questions, plus one mini bar per year. Shared by the exam page, the unlock page and the home sidebar. */
export function WeightageBars({ rows, years, name }: { rows: { key: string; pct: number; byYear: Record<number, number> }[]; years: number[]; name: (key: string) => React.ReactNode }) {
  const maxPct = rows[0]?.pct || 1
  return (
    <>
      <div className="wt">
        {rows.map((r) => (
          <div className="wt-row" key={r.key}>
            <span className="clamp1">{name(r.key)}</span>
            <span className="track"><i style={{ width: `${(100 * r.pct) / maxPct}%` }} /></span>
            <span className="mono">{r.pct.toFixed(1)}%</span>
            <span className="wt-yrs" title={years.map((y) => `${y}: ${r.byYear[y] ?? 0}`).join(' · ')}>{years.map((y) => <i key={y} style={{ height: `${Math.max(2, (100 * (r.byYear[y] ?? 0)) / Math.max(1, ...years.map((yy) => r.byYear[yy] ?? 0)))}%` }} />)}</span>
          </div>
        ))}
      </div>
      {years.length > 1 && <p className="fine" style={{ marginTop: 8 }}>Mini bars = questions per year, {years[0]}–{years[years.length - 1]}.</p>}
    </>
  )
}

/** Previous-year trends from the papers on this site: which chapters are asked most, and how each subject's share moved year to year. */
export function TrendsSection({ index, exam }: { index: ContentIndex; exam: string }) {
  const wt = weightage(index, exam)
  if (!wt.length) return null
  const tax = index.taxonomy
  const years = [...new Set(wt.flatMap((r) => Object.keys(r.byYear).map(Number)))].sort().slice(-6)
  const sylSecs = tax.exam_syllabus?.[exam]?.sections ?? []
  const usesSyl = sylSecs.length > 0 && sylSecs.some((s) => s.chapters.some((c) => c.startsWith('ssc-')))
  const chToSec = usesSyl ? new Map(sylSecs.flatMap((s) => s.chapters.map((c) => [c, s.id]))) : null
  const secNames = new Map(sylSecs.map((s) => [s.id, s.name]))
  const subjName = (s: string) => secNames.get(s) ?? tax.subjects.find((x) => x.id === s)?.name ?? s
  const bySubj = new Map<string, Record<number, number>>()
  for (const r of wt) { const s = chToSec?.get(r.key) ?? r.key.split('/')[0]!, row = bySubj.get(s) ?? {}; for (const y of years) row[y] = (row[y] ?? 0) + (r.byYear[y] ?? 0); bySubj.set(s, row) }
  const yearTotal = Object.fromEntries(years.map((y) => [y, [...bySubj.values()].reduce((t, r) => t + (r[y] ?? 0), 0)]))
  const sumOf = (r: Record<number, number>) => years.reduce((t, y) => t + (r[y] ?? 0), 0)
  const subjects = [...bySubj.entries()].sort((a, b) => sumOf(b[1]) - sumOf(a[1]))
  const papers = index.papers.filter((p) => p.exam === exam).length
  const chName = (key: string) => { const [s, c] = key.split('/'); return <Link to={`/practice/${s}/${c}`}>{chapterOf(tax, s!, c!).chapter?.name ?? c}</Link> }
  return (
    <Section id="trends" title="Previous-year trends" lead={`Counted from the ${papers} past paper${papers === 1 ? '' : 's'} on this site, question by question.`}>
      {subjects.length > 1 && years.length > 1 && (
        <Block title="Share of each subject, by year">
          <div className="tscroll"><table className="pattern">
            <thead><tr><th>Subject</th>{years.map((y) => <th key={y} className="num-r">{y}</th>)}</tr></thead>
            <tbody>{subjects.map(([s, row]) => <tr key={s}><td>{subjName(s)}</td>{years.map((y) => <td key={y} className="num-r">{yearTotal[y] ? `${Math.round((100 * (row[y] ?? 0)) / yearTotal[y]!)}%` : '—'}</td>)}</tr>)}</tbody>
          </table></div>
        </Block>
      )}
      <Block title="Most-asked chapters"><WeightageBars rows={wt.slice(0, 12)} years={years} name={chName} /></Block>
    </Section>
  )
}

const UPPER = new Set(['ur', 'obc', 'sc', 'st', 'ews', 'pwd', 'pwbd', 'ncl', 'ncb', 'dme', 'dv', 'crl', 'gen', 'exsm', 'cbt', 'cbt1', 'cbt2', 'oh', 'vh', 'hh', 'ii', 'iii', 'i', 'iv'])
/** "paper_1_list_II_male_ur" -> "Paper 1 list II male UR"; "..._of_450" -> "... (out of 450)". */
export const cutoffLabel = (k: string) => k.replace(/_of_(\d+)$/, ' (out of $1)').split(/[_.]/).filter(Boolean).map((w, i) => (UPPER.has(w.toLowerCase()) ? w.toUpperCase() : i === 0 ? w[0]!.toUpperCase() + w.slice(1) : w)).join(' ')
/** Cut-offs of one year as rows; nested groups (NABARD's phase -> category) are flattened into "group · category". */
export function cutoffRows(c: Record<string, unknown> | undefined): [string, string][] {
  const out: [string, string][] = []
  const walk = (o: Record<string, unknown>, pre: string) => {
    for (const [k, v] of Object.entries(o)) {
      const lab = pre ? `${pre} · ${cutoffLabel(k)}` : cutoffLabel(k)
      if (v && typeof v === 'object') walk(v as Record<string, unknown>, lab)
      else if (v != null) out.push([lab, typeof v === 'number' ? v.toLocaleString('en-IN', { maximumFractionDigits: 2 }) : String(v)])
    }
  }
  walk(c ?? {}, '')
  return out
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
      {st.some((s) => cutoffRows(s.cutoffs).length) && (
        <Block title="Cut-offs">
          <Tabs label="Year" items={[...st].sort((a, b) => b.year - a.year).filter((s) => cutoffRows(s.cutoffs).length).map((s) => ({
            id: String(s.year), label: String(s.year), body: (
              <div className="tscroll"><table className="pattern">
                <thead><tr><th>Cut-off</th><th className="num-r">Marks / score</th></tr></thead>
                <tbody>{cutoffRows(s.cutoffs).map(([l, v]) => <tr key={l}><td>{l}</td><td className="num-r">{v}</td></tr>)}</tbody>
              </table></div>
            ),
          }))} />
        </Block>
      )}
      {info.cutoff_notes && <p className="note-box">{info.cutoff_notes}</p>}
      <p className="fine" style={{ marginTop: 10 }}>Sources: {st.map((s, i) => <span key={s.year}>{i > 0 && ' · '}<a href={s.source} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>{s.year} ↗</a></span>)}</p>
    </Section>
  )
}

export interface LegacyNext { label: string; date: string; ts: number; upcoming: boolean }

/** Next up, a few facts, and the sources folded away. Long eligibility text lives in the Apply section; values here are shown in full, never cut off. */
export function SideCard({ info, p, now, legacyNext }: { info: ExamInfo; p: PhaseInfo; now: number; legacyNext: LegacyNext | null }) {
  const fee = feeRange(info.fees) ?? (ok(info.application_fee) ? clipFact(info.application_fee) : null)
  const e = info.eligibility ?? {}
  const langs = info.languages ?? []
  const official = (info.sources ?? []).filter((s) => /nic\.in|ac\.in|gov\.in|s3waas|\.org\.in/.test(s)).slice(0, 3)
  const langNode = langs.length > 3 ? <details className="langs"><summary>{langs.slice(0, 2).join(', ')} +{langs.length - 2}</summary><p>{langs.join(', ')}</p></details> : langs.join(', ')
  const ongoing = p.events.find((x) => x.start <= now && now <= endOf(x))
  const focus = ongoing ?? p.next
  const rows: [string, React.ReactNode][] = [
    ['Fee', fee], ['Seats', ok(info.seats_or_vacancies) ? splitFact(info.seats_or_vacancies).head : null], ['Age', ok(e.age) ? e.age : null], ['Attempts', ok(e.attempts) ? e.attempts : null],
    ['Languages', langs.length ? langNode : null],
  ]
  return (
    <aside>
      <div className="card side-card">
        <div className="sc-sec sc-next">
          <p className="sub">{ongoing ? 'On now' : p.next || legacyNext?.upcoming ? 'Next up' : 'Latest date'}</p>
          {focus ? (
            <><b>{fmtRange(focus)}</b><span>{focus.label.split(' (')[0]}{ongoing ? '' : ` · ${inDays(focus.start, now)}`}</span><StatusPill s={focus.status} /></>
          ) : legacyNext ? <><b>{fmtLegacyDate(legacyNext.date)}</b><span>{legacyNext.label.split(' (')[0]}{legacyNext.upcoming ? ` · ${inDays(legacyNext.ts, now)}` : ''}</span></> : <span>No date announced yet.</span>}
        </div>
        <div className="sc-sec">
          <p className="sub">At a glance</p>
          <dl className="kv">{rows.filter(([, v]) => v).map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <div className="sc-sec sc-src">
          <details>
            <summary>Sources &amp; verification</summary>
            <div className="src-list">{official.map((s) => <div key={s}>{s.replace(/^https?:\/\//, '').slice(0, 52)}</div>)}<div style={{ marginTop: 4 }}>Last verified {verifiedDay(info.last_verified)}</div></div>
          </details>
        </div>
      </div>
    </aside>
  )
}

/** Everything a student decides on, in one card: who runs the exam and what it is on the left, what they get and how to start on the right. The two columns are
 * built to be about the same height: the identity text sits at the top, the countdown and key facts are pinned to the bottom. */
export interface BuyInfo { id: string; owned: boolean; signedIn: boolean; trialLeft: number | null; facts: { papers: number; questions: number; chapters: number; freeMocks: number; freeQuestions: number } }
export function ExamHero({ info, p, now, sessionLabel, hasLive, legacyNext, buy }: { info: ExamInfo; p: PhaseInfo; now: number; sessionLabel?: string; hasLive: boolean; legacyNext: LegacyNext | null; buy?: BuyInfo }) {
  const links = officialLinks(info.official_website)
  const strip = ([['Conducted by', info.conducting_body], ['Mode', info.mode], ['Frequency', info.frequency], ['Applicants', info.approx_applicants], ['Seats', info.seats_or_vacancies]] as [string, string | undefined][])
    .filter(([, v]) => v && ok(v)).slice(0, 4)
  const days = legacyNext?.upcoming ? Math.ceil((legacyNext.ts - now) / 86_400_000) : null
  const f = buy?.facts
  return (
    <section className={`card xhero${buy ? ' has-buy' : ''}`} id="overview">
      <div className="xh-main">
        <div className="xh-top">
          <span className="eyebrow">{info.category}</span>
          <h1>{info.name}</h1>
          {info.full_name && info.full_name !== info.name && <p className="xh-full">{info.full_name}</p>}
          {info.purpose && <p className="xh-purpose">{info.purpose}</p>}
          <div className="xh-chips">
            {p.phase ? <span className={`pill ${PHASE[p.phase].tone}`}>{PHASE[p.phase].label}</span> : hasLive ? <span className="pill">Date not announced</span> : null}
            {info.level && <span className="pill">{info.level}</span>}
            <span className={`pill ${buy ? 'ok' : 'warnp'}`}>{buy ? 'Practice available' : 'Info only: practice coming soon'}</span>
            {links.map((l) => <a key={l.href} className="xh-link" href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
          </div>
        </div>
        <div className="xh-bottom">
          {p.exam ? <CountdownTiles p={p} sessionLabel={sessionLabel} />
            : legacyNext?.upcoming && days != null ? (
              <div className="hello-stats cdwrap">
                <div><b>{days}</b><span>day{days === 1 ? '' : 's'} to {legacyNext.label.split(' (')[0].toLowerCase()}</span></div>
                <div><b className="sm">{fmtLegacyDate(legacyNext.date)}</b><span>check the official site</span></div>
              </div>
            ) : null}
          {strip.length > 0 && (
            <div className="qf">
              {strip.map(([l, v]) => { const s = splitFact(v); return <div key={l}><div className="l">{l}</div><div className="v">{s.head}</div>{s.rest && <div className="s">{s.rest}</div>}</div> })}
            </div>
          )}
        </div>
      </div>
      {buy && f && (
        <aside className="buybox" aria-label="Practice this exam">
          <div className="incl">
            <div><b>{f.papers}</b><span>paper{f.papers === 1 ? '' : 's'}</span></div>
            <div><b>{f.questions.toLocaleString('en-IN')}</b><span>question{f.questions === 1 ? '' : 's'}</span></div>
            <div><b>{f.chapters}</b><span>chapter{f.chapters === 1 ? '' : 's'}</span></div>
          </div>
          {(f.freeMocks > 0 || f.freeQuestions > 0) && <p className="free-line">Free preview: {f.freeMocks > 0 && `${f.freeMocks} full mock${f.freeMocks === 1 ? '' : 's'}`}{f.freeMocks > 0 && f.freeQuestions > 0 && ' and '}{f.freeQuestions > 0 && `${f.freeQuestions} questions`}</p>}
          <Link className="btn primary lg" to={`/practice/${buy.id}`}>{buy.owned ? 'Open practice →' : 'Start free practice →'}</Link>
          {buy.owned ? <span className="pill ok" style={{ alignSelf: 'center' }}>✓ You own this exam</span> : <Link className="btn lg" to={`/exams/${buy.id}/unlock`}>Unlock full exam · ₹{PACK_PRICE_INR[1]}</Link>}
          {/* What a visitor gets for signing up must be said plainly: the trial costs nothing and never turns into a charge. */}
          {!buy.owned && !buy.signedIn && (
            <div className="trial-box">
              <b>Sign up free: {TRIAL_DAYS}-day trial of every exam</b>
              <span>Make a free account and every paper and solution opens. We never ask for a card, so nothing is charged unless you choose to buy.</span>
              <Link className="btn sm primary" to="/login?mode=signup">Sign up free</Link>
            </div>
          )}
          {!buy.owned && buy.trialLeft != null && (
            <div className="trial-box">
              <b>Your free trial is on: {buy.trialLeft} day{buy.trialLeft === 1 ? '' : 's'} left</b>
              <span>Every paper and solution is open. No card needed, nothing to cancel.</span>
            </div>
          )}
          {!buy.owned && <p className="price-note">One-time, lifetime. 2 exams ₹{PACK_PRICE_INR[2]} · 4 exams ₹{PACK_PRICE_INR[4]}.</p>}
        </aside>
      )}
    </section>
  )
}

/** Sticky row of chips that scroll to a section and light up the one in view. It sits under the app header, so it measures it. */
export function SectionBar({ items, className = '' }: { items: { id: string; label: string }[]; className?: string }) {
  const [cur, setCur] = useState(items[0]?.id)
  const lock = useRef(0) // a tapped chip stays lit while the page scrolls to it (the last sections can never reach the top of the screen)
  const key = items.map((i) => i.id).join(',')
  useEffect(() => {
    const header = document.querySelector('.app-top') as HTMLElement | null
    const set = () => document.documentElement.style.setProperty('--hdr', `${header?.offsetHeight ?? 54}px`)
    set()
    const spy = () => {
      if (Date.now() < lock.current) return
      const off = (header?.offsetHeight ?? 54) + 70
      let id = items[0]?.id
      for (const it of items) { const el = document.getElementById(it.id); if (el && el.getBoundingClientRect().top - off <= 0) id = it.id }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) id = items[items.length - 1]?.id // at the very bottom the last chip is the one in view
      setCur(id)
    }
    spy()
    window.addEventListener('scroll', spy, { passive: true }); window.addEventListener('resize', set)
    return () => { window.removeEventListener('scroll', spy); window.removeEventListener('resize', set) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  const go = (e: React.MouseEvent, id: string) => { e.preventDefault(); lock.current = Date.now() + 900; setCur(id); document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }) }
  return (
    <div className={`anchor-bar${className ? ` ${className}` : ''}`}>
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
