import { studyPatterns, timeBySubject, fmtDur, pct, acc, accCls } from '../lib/stats'
import { subjectLabel } from '../lib/content'
import type { Attempt, Taxonomy } from '../lib/types'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const hourLabel = (h: number) => `${h % 12 || 12}${h < 12 ? 'a' : 'p'}`
const band = (n: number, ok: number) => (n < 5 ? 'var(--faint)' : ok / n >= 0.7 ? 'var(--ok)' : ok / n >= 0.55 ? 'var(--warn)' : 'var(--bad)')

/** Dashboard panel: when you study, how much, and where the time goes. Bars for hours are coloured by accuracy (grey = fewer than 5 questions). */
export function StudyPatterns({ attempts, tax, exam }: { attempts: Attempt[]; tax: Taxonomy; exam?: string }) {
  if (attempts.length < 10) return null // too little to call it a pattern
  const { hours, weekdays } = studyPatterns(attempts)
  const maxH = Math.max(...hours.map((h) => h.n)), maxD = Math.max(...weekdays.map((d) => d.ms))
  const subjects = timeBySubject(attempts), maxS = Math.max(...subjects.map((s) => s.ms))
  const best = hours.map((h, i) => ({ i, ...h })).filter((h) => h.n >= 10).sort((a, b) => b.ok / b.n - a.ok / a.n)[0]
  return (
    <>
      <div className="card pad c7">
        <div className="sec-title"><span>When you study</span><span className="band-legend"><span><i style={{ background: 'var(--bad)' }} />&lt;55%</span><span><i style={{ background: 'var(--warn)' }} />55–70%</span><span><i style={{ background: 'var(--ok)' }} />≥70%</span></span></div>
        <div className="hbars" role="img" aria-label="Questions answered per hour of day">
          {hours.map((h, i) => <div key={i} title={`${hourLabel(i)}: ${h.n} questions, ${h.n ? Math.round((100 * h.ok) / h.n) : 0}% correct`}><i style={{ height: `${maxH ? (100 * h.n) / maxH : 0}%`, background: band(h.n, h.ok) }} /><span>{i % 3 === 0 ? hourLabel(i) : ''}</span></div>)}
        </div>
        <p className="fine" style={{ marginTop: 8 }}>Bar height = questions answered in that hour; colour = accuracy.{best ? ` You're most accurate around ${hourLabel(best.i)} (${Math.round((100 * best.ok) / best.n)}% over ${best.n} questions).` : ''}</p>
      </div>
      <div className="card pad c5">
        <div className="sec-title"><span>Study time by weekday</span></div>
        <div className="hbars wk">
          {weekdays.map((d, i) => <div key={i} title={`${DAYS[i]}: ${fmtDur(d.ms)}`}><i style={{ height: `${maxD ? (100 * d.ms) / maxD : 0}%`, background: 'var(--accent)' }} /><span>{DAYS[i]}</span></div>)}
        </div>
      </div>
      <div className="card pad c12">
        <div className="sec-title"><span>Where your time goes</span><span className="fine">by subject</span></div>
        <div className="strength">
          {subjects.map((s) => (
            <div className="srow wide" key={s.subject}>
              <span className="clamp1">{subjectLabel(tax, exam, s.subject)}</span>
              <span className="track"><i style={{ width: `${(100 * s.ms) / maxS}%`, background: 'var(--accent)' }} /></span>
              <span className={`acc ${accCls(s.a)}`}>{pct(s.a)}</span>
              <span className="cov">{fmtDur(s.ms)} · {fmtDur(s.ms / s.n)}/Q</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
