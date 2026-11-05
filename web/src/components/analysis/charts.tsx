import { Link } from 'react-router'
import { DEPTH_LABEL, TIER_LABEL, TREND_LABEL, type ChapterRow, type Depth, type Tier, type Trend } from '../../lib/analysis'

/** Subject colours come from the theme tokens, so every theme and both modes stay readable; extra subjects share one neutral. */
const SUBJ = ['var(--accent)', 'var(--ok)', 'var(--warn)', 'var(--review)', 'var(--eosin)', 'var(--bad)']
export const subjectColour = (order: string[], s: string) => SUBJ[order.indexOf(s)] ?? 'var(--line-2)'
export const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`

const TREND_ICON: Record<Trend, string> = { rising: '↑', steady: '→', falling: '↓', few: '·' }
export const TierPill = ({ tier }: { tier: Tier }) => <span className={`an-pill tier-${tier}`}>{TIER_LABEL[tier]}</span>
export const TrendPill = ({ trend }: { trend: Trend }) => <span className={`an-pill trend-${trend}`}><span aria-hidden>{TREND_ICON[trend]}</span> {TREND_LABEL[trend]}</span>

const LEVEL: Record<Depth, number> = { recall: 1, applied: 2, multi: 3 }
/** Three bars filled up to the level. A proxy from question style, so the label says "Recall / Applied / Multi-step", never "easy / hard". */
export function DepthMeter({ depth }: { depth: Depth }) {
  return (
    <span className="an-depth" role="img" aria-label={`Depth: ${DEPTH_LABEL[depth]}`}>
      {[1, 2, 3].map((i) => <i key={i} className={i <= LEVEL[depth] ? 'on' : ''} />)}
      <b>{DEPTH_LABEL[depth]}</b>
    </span>
  )
}

/** A tiny line of values by year; a null breaks the line (no paper that year). */
export function Spark({ values, w = 92, h = 28, label }: { values: (number | null)[]; w?: number; h?: number; label: string }) {
  const nums = values.filter((v): v is number => v != null)
  if (nums.length < 2) return <span className="an-spark-empty" aria-hidden>–</span>
  const max = Math.max(...nums) || 1, step = w / Math.max(values.length - 1, 1)
  let d = '', pen = false
  values.forEach((v, i) => { if (v == null) { pen = false; return } d += `${pen ? 'L' : 'M'}${(i * step).toFixed(1)} ${(h - 3 - (v / max) * (h - 6)).toFixed(1)}`; pen = true })
  return <svg className="an-spark" width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}><path d={d} fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

/** One column per year, height = value. Years with no paper are left empty, not zero. */
export function YearBars({ years, values, unit, label }: { years: number[]; values: (number | null)[]; unit: string; label: string }) {
  const max = Math.max(...values.map((v) => v ?? 0), 1)
  return (
    <div className="an-yb" role="img" aria-label={label}>
      {years.map((y, i) => {
        const v = values[i]
        return (
          <div key={y} className="an-yb-col" title={v == null ? `${y}: no paper` : `${y}: ${v} ${unit}`}>
            <span className="an-yb-v">{v ?? ''}</span>
            <span className="an-yb-bar"><i style={{ height: `${v ? Math.max(6, (v / max) * 100) : 0}%` }} className={v === 0 ? 'zero' : ''} /></span>
            <span className="an-yb-y">{String(y).slice(-2)}</span>
          </div>
        )
      })}
    </div>
  )
}

/** Horizontal bars, widest first; `text` is the right-hand figure. */
export function HBars({ items }: { items: { label: string; value: number; text: string }[] }) {
  const max = Math.max(...items.map((i) => i.value), 1e-9)
  return (
    <ul className="an-hb">
      {items.map((i) => (
        <li key={i.label}>
          <span className="an-hb-l" title={i.label}>{i.label}</span>
          <span className="an-hb-t"><i style={{ width: `${(i.value / max) * 100}%` }} /></span>
          <span className="an-hb-v">{i.text}</span>
        </li>
      ))}
    </ul>
  )
}

/** Each year a 100% bar split by subject, with the percentages readable in a table for screen readers. */
export function StackedYears({ rows, order, names }: { rows: { year: number; parts: { subject: string; share: number }[] }[]; order: string[]; names: Record<string, string> }) {
  return (
    <div className="an-stack">
      <ul className="an-legend">{order.map((s) => <li key={s}><i style={{ background: subjectColour(order, s) }} />{names[s] ?? s}</li>)}</ul>
      {rows.map((r) => (
        <div key={r.year} className="an-stack-row">
          <span className="an-stack-y">{r.year}</span>
          <span className="an-stack-bar" role="img" aria-label={`${r.year}: ${r.parts.map((p) => `${names[p.subject] ?? p.subject} ${pct(p.share, 0)}`).join(', ')}`}>
            {r.parts.filter((p) => p.share > 0).map((p) => (
              <i key={p.subject} style={{ width: `${p.share * 100}%`, background: subjectColour(order, p.subject) }} title={`${names[p.subject] ?? p.subject}: ${pct(p.share, 0)}`}>{p.share >= 0.1 ? Math.round(p.share * 100) : ''}</i>
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}

/** Chapters (rows) by year (columns). Colour depth = share of that year's marks; the number is the question count, set on a plain chip so it stays readable on every theme. */
export function Heatmap({ rows, years, counts, exam, order, names, max }: {
  rows: ChapterRow[]; years: number[]; counts: Record<string, Record<number, number>>; exam: string; order: string[]; names: Record<string, string>; max: number
}) {
  let lastSubject = ''
  return (
    <div className="an-heat-wrap" tabIndex={0} role="region" aria-label="Chapter by year table, scrolls sideways">
      <table className="an-heat">
        <thead>
          <tr><th scope="col" className="an-heat-name">Chapter</th>{years.map((y) => <th key={y} scope="col">{y}</th>)}<th scope="col" className="an-heat-sum">Avg Qs</th></tr>
        </thead>
        <tbody>
          {rows.flatMap((r) => {
            const out = []
            if (order.length > 1 && r.subject !== lastSubject) {
              lastSubject = r.subject
              out.push(<tr key={`h-${r.subject}`} className="an-heat-sub"><th colSpan={years.length + 2} scope="colgroup"><i style={{ background: subjectColour(order, r.subject) }} />{names[r.subject] ?? r.subject}</th></tr>)
            }
            out.push(
              <tr key={r.key}>
                <th scope="row" className="an-heat-name">
                  <Link to={`/analysis/${exam}/${r.key}`}>{r.name}</Link>
                  <small><TierPill tier={r.tier} /> <TrendPill trend={r.trend} /></small>
                </th>
                {years.map((y, i) => {
                  const n = counts[r.key]?.[y] ?? 0, s = r.series[i]
                  if (s == null) return <td key={y} className="an-cell na" title={`${y}: no paper`}>·</td>
                  const t = Math.sqrt(Math.min(s / max, 1))
                  return (
                    <td key={y} className="an-cell" title={`${r.name}, ${y}: ${n} question${n === 1 ? '' : 's'}, ${pct(s)} of marks`} style={{ background: n ? `color-mix(in srgb, var(--accent) ${Math.round(10 + t * 70)}%, var(--surface))` : undefined }}>
                      <span>{n || ''}</span>
                    </td>
                  )
                })}
                <td className="an-heat-sum">{r.avgQ.toFixed(1)}</td>
              </tr>,
            )
            return out
          })}
        </tbody>
      </table>
    </div>
  )
}
