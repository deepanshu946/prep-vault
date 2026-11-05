import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { DEPTH_LABEL, LEVEL_LABEL, sectionLabel, type Insight, TIER_LABEL, TREND_LABEL, difficultyGrid, treemap, type ChapterRow, type Depth, type DifficultyClaim, type Tier, type Trend } from '../../lib/analysis'
import { usePhone } from '../../lib/viewport'
import { reducedMotion, useInView } from '../../lib/useInView'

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
  const dense = years.length > 12 // too many bars for a value on each: values stay in the tooltip, years show every other one
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`an-yb${dense ? ' dense' : ''}${seen ? ' in' : ''}`} role="img" aria-label={label}>
      {years.map((y, i) => {
        const v = values[i]
        return (
          <div key={y} className="an-yb-col" title={v == null ? `${y}: no paper` : `${y}: ${v} ${unit}`}>
            <span className="an-yb-v">{dense ? '' : v ?? ''}</span>
            <span className="an-yb-bar"><i style={{ '--h': `${v ? Math.max(6, (v / max) * 100) : 0}%`, '--i': Math.min(i, 14) } as React.CSSProperties} className={v === 0 ? 'zero' : ''} /></span>
            <span className="an-yb-y">{!dense || i % 2 === 0 ? String(y).slice(-2) : ''}</span>
          </div>
        )
      })}
    </div>
  )
}

/** Horizontal bars, widest first; `text` is the right-hand figure. */
export function HBars({ items }: { items: { label: string; value: number; text: string }[] }) {
  const max = Math.max(...items.map((i) => i.value), 1e-9)
  const [ref, seen] = useInView<HTMLUListElement>()
  return (
    <ul ref={ref} className={`an-hb${seen ? ' in' : ''}`}>
      {items.map((i, k) => (
        <li key={i.label} style={{ '--i': Math.min(k, 12) } as React.CSSProperties}>
          <span className="an-hb-l" title={i.label}>{i.label}</span>
          <span className="an-hb-t"><i style={{ '--w': `${(i.value / max) * 100}%` } as React.CSSProperties} /></span>
          <span className="an-hb-v">{i.text}</span>
        </li>
      ))}
    </ul>
  )
}

/** Each year a 100% bar split by subject, with the percentages readable in a table for screen readers. */
export function StackedYears({ rows, order, names }: { rows: { year: number; parts: { subject: string; share: number }[] }[]; order: string[]; names: Record<string, string> }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`an-stack${seen ? ' in' : ''}`}>
      <ul className="an-legend">{order.map((s) => <li key={s}><i style={{ background: subjectColour(order, s) }} />{names[s] ?? s}</li>)}</ul>
      {rows.map((r, k) => (
        <div key={r.year} className="an-stack-row" style={{ '--i': Math.min(k, 10) } as React.CSSProperties}>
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
export function Heatmap({ rows, years, counts, exam, order, names, max, noLink }: {
  rows: ChapterRow[]; years: number[]; counts: Record<string, Record<number, number>>; exam: string; order: string[]; names: Record<string, string>; max: number; noLink?: boolean
}) {
  let lastSubject = ''
  return (
    <>
    <p className="an-swipe" aria-hidden>Swipe sideways for more years →</p>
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
                  {noLink ? <span className="an-plain">{r.name}</span> : <Link to={`/analysis/${exam}/${r.key}`}>{r.name}</Link>}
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
    </>
  )
}

/** "Importance map": every chapter is a tile whose area is its share of marks, coloured by subject. The tint is capped so the ink on top stays readable in every theme. */
export function Treemap({ items, exam, order }: { items: { key: string; name: string; subject: string; value: number }[]; exam: string; order: string[] }) {
  const phone = usePhone(), W = 100, H = phone ? 120 : 56
  const box = useRef<HTMLDivElement | null>(null)
  const [vref, seen] = useInView<HTMLDivElement>()
  const setBox = (el: HTMLDivElement | null) => { box.current = el; vref.current = el }
  const [px, setPx] = useState(0) // container width in pixels: one layout unit is px / 100 pixels on both axes
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setPx(e.contentRect.width))
    ro.observe(el); setPx(el.getBoundingClientRect().width)
    return () => ro.disconnect()
  }, [])
  const sorted = [...items].sort((a, b) => b.value - a.value)
  const max = sorted[0]?.value || 1, total = sorted.reduce((s, i) => s + i.value, 0) || 1
  return (
    <div ref={setBox} className={`an-tm${seen ? ' in' : ''}`} style={{ aspectRatio: `${W} / ${H}` }} role="list" aria-label="Chapters sized by share of marks">
      {treemap(sorted, W, H).map((r, k) => {
        const share = r.value / total, wp = (r.w * px) / 100, hp = (r.h * px) / 100
        const name = wp >= 84 && hp >= 40, both = name && hp >= 58, pctOnly = !name && wp >= 36 && hp >= 22
        return (
          <Link key={r.key} role="listitem" to={`/analysis/${exam}/${r.key}`} className="an-tm-c" title={`${r.name}: ${pct(share)} of marks`} aria-label={`${r.name}, ${pct(share)} of marks`}
            style={{ left: `${(r.x / W) * 100}%`, top: `${(r.y / H) * 100}%`, width: `${(r.w / W) * 100}%`, height: `${(r.h / H) * 100}%`, '--c': subjectColour(order, r.subject), '--t': `${Math.round(14 + 26 * Math.sqrt(r.value / max))}%`, '--i': Math.min(k, 24) } as React.CSSProperties}>
            {name ? <span><b>{r.name}</b>{both && <em>{pct(share)}</em>}</span> : pctOnly ? <span><em>{pct(share, 0)}</em></span> : null}
          </Link>
        )
      })}
    </div>
  )
}

/** Pareto chart: one bar per chapter (its own share of marks, heaviest first), the cumulative share as a line over them, and the point where 50% and 80% are reached.
 * Bars, line and guides are SVG stretched over the plot box (strokes stay a constant width); labels, dots and tags are HTML so text stays crisp at any width. */
export function ParetoCurve({ rows, at, unit = 'chapters' }: { rows: { name: string; share: number }[]; at: (p: number) => number; unit?: string }) {
  const n = rows.length
  if (n < 2) return null
  const total = rows.reduce((s, r) => s + r.share, 0) || 1
  const cum: number[] = []
  let acc = 0
  for (const r of rows) { acc += r.share / total; cum.push(Math.min(acc, 1)) }
  const k50 = at(0.5), k80 = at(0.8)
  const cx = (i: number) => ((i + 0.5) / n) * 100, Y = (v: number) => (1 - v) * 100
  const line = 'M0 100 ' + cum.map((v, i) => `L${cx(i).toFixed(2)} ${Y(v).toFixed(2)}`).join(' ')
  const gap = Math.min(0.18, 0.25 / n * 100 * 0.3), bw = 100 / n
  const marks = [{ k: k50, p: 0.5 }, { k: k80, p: 0.8 }]
  const [pref, seen] = useInView<HTMLDivElement>()
  const ticks = ((all) => { const kept: number[] = []; for (const t of all) { if (kept.length && cx(t - 1) - cx(kept[kept.length - 1] - 1) < 8) { if (t === n) kept[kept.length - 1] = t; continue } kept.push(t) } return kept })([...new Set([1, k50, k80, n])].sort((a, b) => a - b))
  return (
    <div ref={pref} className={`an-par${seen ? ' in' : ''}`}>
      <div className="an-par-grid">
        <div className="an-par-y" aria-hidden>{[100, 75, 50, 25, 0].map((t) => <span key={t} style={{ top: `${100 - t}%` }}>{t}%</span>)}</div>
        <div className="an-par-plot" role="img" aria-label={`The top ${k50} of ${n} ${unit} carry half the marks and the top ${k80} carry 80 percent.`}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="an-par-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--accent)', stopOpacity: 0.28 }} /><stop offset="1" style={{ stopColor: 'var(--accent)', stopOpacity: 0.02 }} /></linearGradient>
            </defs>
            {[25, 50, 75, 100].map((t) => <line key={t} x1="0" x2="100" y1={100 - t} y2={100 - t} className="an-par-grid-l" vectorEffect="non-scaling-stroke" />)}
            <path d={`${line} L${cx(n - 1)} 100 Z`} fill="url(#an-par-g)" />
            {rows.map((r, i) => {
              const h = (r.share / total) * 100
              return <rect key={i} x={i * bw + gap} y={100 - h} width={Math.max(bw - gap * 2, 0.2)} height={h} className={i < k80 ? 'an-par-bar on' : 'an-par-bar'}><title>{`${i + 1}. ${r.name}: ${((r.share / total) * 100).toFixed(1)}% (running total ${(cum[i] * 100).toFixed(0)}%)`}</title></rect>
            })}
            {marks.map(({ k }) => <g key={k}><line x1={cx(k - 1)} x2={cx(k - 1)} y1={Y(cum[k - 1])} y2="100" className="an-par-guide" vectorEffect="non-scaling-stroke" /></g>)}
            {marks.map(({ k }) => <line key={`h${k}`} x1="0" x2={cx(k - 1)} y1={Y(cum[k - 1])} y2={Y(cum[k - 1])} className="an-par-guide" vectorEffect="non-scaling-stroke" />)}
            <path d={line} className="an-par-line" vectorEffect="non-scaling-stroke" />
          </svg>
          {marks.map(({ k, p }) => {
            const x = cx(k - 1), y = Y(cum[k - 1]), flip = x > 62
            return (
              <span key={p}>
                <i className="an-par-dot" style={{ left: `${x}%`, top: `${y}%` }} />
                <b className={`an-par-tag${flip ? ' flip' : ''}`} style={{ left: `${x}%`, top: `${y}%` }}><em>{Math.round(p * 100)}%</em> from the top {k}</b>
              </span>
            )
          })}
        </div>
        <div className="an-par-x" aria-hidden>{ticks.map((t) => <span key={t} style={{ left: `${cx(t - 1)}%` }}>{t}</span>)}</div>
      </div>
      <p className="an-par-axis">{unit[0].toUpperCase() + unit.slice(1)}, heaviest first <span className="an-par-key"><i className="on" />carry 80%<i />the rest</span></p>
      <div className="an-par-stats">
        <div><b>{k50}<small> of {n}</small></b><span>carry half</span></div>
        <div><b>{k80}<small> of {n}</small></b><span>carry 80%</span></div>
        <div><b>{n - k80}</b><span>share the last 20%</span></div>
      </div>
    </div>
  )
}

/** Subtopic (rows) by year (columns) question counts for one chapter. */
export function SubHeat({ rows, years }: { rows: { id: string; name: string; n: number; byYear: number[] }[]; years: number[] }) {
  const max = Math.max(...rows.flatMap((r) => r.byYear), 1)
  return (
    <>
    <p className="an-swipe" aria-hidden>Swipe sideways for more years →</p>
    <div className="an-heat-wrap" tabIndex={0} role="region" aria-label="Subtopic by year table, scrolls sideways">
      <table className="an-heat">
        <thead><tr><th scope="col" className="an-heat-name">Subtopic</th>{years.map((y) => <th key={y} scope="col">{y}</th>)}<th scope="col" className="an-heat-sum">Total</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <th scope="row" className="an-heat-name"><span className="an-sub-name">{r.name}</span></th>
              {r.byYear.map((n, i) => <td key={years[i]} className="an-cell" title={`${r.name}, ${years[i]}: ${n}`} style={{ background: n ? `color-mix(in srgb, var(--accent) ${Math.round(10 + Math.sqrt(n / max) * 60)}%, var(--surface))` : undefined }}><span>{n || ''}</span></td>)}
              <td className="an-heat-sum">{r.n}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  )
}

/** Year x section: five pips for the level and its words, so colour is never the only signal. Where sources are two steps apart the cell says so instead of picking one. Every source's own words sit in the list underneath. */
export function DifficultyGrid({ claims }: { claims: DifficultyClaim[] }) {
  const g = difficultyGrid(claims)
  return (
    <>
      <p className="an-swipe" aria-hidden>Swipe sideways for more sections →</p>
      <div className="an-heat-wrap" tabIndex={0} role="region" aria-label="Difficulty by year and section, scrolls sideways">
        <table className="an-table an-diff">
          <thead><tr><th scope="col">Year</th>{g.cols.map((c) => <th key={c} scope="col">{sectionLabel(c)}</th>)}</tr></thead>
          <tbody>
            {[...g.years].reverse().map((y) => (
              <tr key={y}>
                <th scope="row">{y}</th>
                {g.cols.map((c) => {
                  const cell = g.cells[`${y}/${c}`]
                  if (!cell) return <td key={c} className="an-diff-na">–</td>
                  return (
                    <td key={c}>
                      <span className={`an-lv lv${cell.level}${cell.kind === 'agree' ? '' : cell.kind === 'dispute' ? ' dis' : ' var'}`}>
                        <span className="pips" aria-hidden>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= cell.level ? 'on' : ''} />)}</span>
                        <b>{cell.kind === 'dispute' ? 'Sources differ' : cell.kind === 'varies' ? 'Varies' : LEVEL_LABEL[cell.level]}</b>
                        <small>{cell.kind !== 'agree' ? `${LEVEL_LABEL[cell.min]} to ${LEVEL_LABEL[cell.max]}` : `${cell.sources} source${cell.sources === 1 ? '' : 's'}`}</small>
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

const KIND_LABEL: Record<Insight['kind'], string> = {
  concentration: 'Where the marks are', mustdo: 'Must-do', rising: 'Rising', falling: 'Falling', hotspot: 'Biggest topic', latest: 'Latest paper', volatile: 'Unpredictable',
  overdue: 'Overdue', difficulty: 'Difficulty', balance: 'Subject balance', tail: 'The long tail',
}
/** A grid of finding cards: a label, a big figure, a one-line headline, the explanation, and links to the chapters it names. */
export function InsightCards({ items, exam }: { items: Insight[]; exam: string }) {
  const ref = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  // on a phone the cards are a swipeable row; the dots follow whichever card is mostly in view
  useEffect(() => {
    const ul = ref.current
    if (!ul || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)) }, { root: ul, threshold: 0.6 })
    ul.querySelectorAll('li').forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [items.length])
  const go = (i: number) => {
    const ul = ref.current, li = ul?.children[i] as HTMLElement | undefined
    if (ul && li) ul.scrollTo({ left: li.offsetLeft - parseFloat(getComputedStyle(ul).paddingLeft), behavior: reducedMotion() ? 'auto' : 'smooth' })
  }
  return (
    <>
      <ul ref={ref} className="an-ins-grid">
        {items.map((it, i) => (
          <li key={it.kind + i} data-i={i} className={`an-ins ${it.tone}`} style={{ '--i': i } as React.CSSProperties}>
            <span className="an-ins-k">{KIND_LABEL[it.kind]}</span>
            <b className="an-ins-fig">{it.figure}</b>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
            {it.links.length > 0 && <span className="an-ins-links">{it.links.map((l) => <Link key={l.key} to={`/analysis/${exam}/${l.key}`}>{l.name} →</Link>)}</span>}
          </li>
        ))}
      </ul>
      <div className="an-dots">{items.map((it, i) => <button key={it.kind + i} type="button" className={i === active ? 'on' : ''} aria-label={`Finding ${i + 1} of ${items.length}`} onClick={() => go(i)} />)}</div>
    </>
  )
}
