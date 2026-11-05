import { useState, type ReactNode } from 'react'
import { useInView } from '../lib/useInView'
import { Link } from 'react-router'
import { useApp } from '../state'
import { chapterOf } from '../lib/content'
import { GOAL_CHOICES, goalStreak, todayCount } from '../lib/goal'
import { DAY } from '../lib/stats'
import { Empty } from './Illustrations'
import { dueByChapter, inExam, revisionQueue } from '../lib/revision'

/** Daily question goal, kept small: a round progress ring for today, the goal streak, and round number buttons to set or change the target. */
export function GoalCard({ plain = false }: { plain?: boolean }) {
  const { data, setGoal } = useApp()
  const [editing, setEditing] = useState(false)
  const [custom, setCustom] = useState('')
  if (!data) return null
  const goal = data.profile.goal ?? 0, done = todayCount(data.attempts)
  const Wrap = ({ children }: { children: ReactNode }) => (plain ? <div className="goal-card">{children}</div> : <div className="card goal-card compact">{children}</div>)

  if (!goal || editing) return (
    <Wrap>
      <div className="goal-top"><span className="eyebrow">Daily goal</span>{goal > 0 && <button className="linkbtn" style={{ margin: 0 }} onClick={() => setEditing(false)}>Cancel</button>}</div>
      <p className="goal-lede">{goal ? 'Pick a new daily target' : 'How many questions a day?'} <span className="fine">You've answered {done} today.</span></p>
      <div className="goal-dots" role="radiogroup" aria-label="Questions per day">
        {GOAL_CHOICES.map((n) => <button key={n} type="button" role="radio" aria-checked={goal === n} className={`dot-btn${goal === n ? ' on' : ''}`} onClick={() => { setGoal(n); setEditing(false) }}>{n}</button>)}
        <form className="goal-custom" onSubmit={(e) => { e.preventDefault(); const n = Number(custom); if (n > 0) { setGoal(n); setEditing(false); setCustom('') } }}>
          <input className="dot-input" inputMode="numeric" placeholder="…" aria-label="Custom daily goal" value={custom} onChange={(e) => setCustom(e.target.value.replace(/\D/g, '').slice(0, 3))} />
          {Number(custom) > 0 && <button className="dot-btn on" aria-label="Set goal">✓</button>}
        </form>
      </div>
      {goal > 0 && <button className="linkbtn fine" style={{ margin: 0 }} onClick={() => { setGoal(0); setEditing(false) }}>Remove goal</button>}
    </Wrap>
  )
  const [ringRef, ringSeen] = useInView<SVGSVGElement>('0px') // the arc sweeps to today's progress once, when the card is first on screen
  const frac = Math.min(1, done / goal), R = 31, C = 2 * Math.PI * R, streak = goalStreak(data.attempts, goal), reached = done >= goal
  return (
    <Wrap>
      <div className="goal-top"><span className="eyebrow">Daily goal</span><button className="linkbtn" style={{ margin: 0 }} onClick={() => setEditing(true)}>Change</button></div>
      <div className="goal-row">
        <svg ref={ringRef} viewBox="0 0 76 76" className="ring" role="img" aria-label={`${done} of ${goal} questions today`}>
          <circle cx="38" cy="38" r={R} fill="none" stroke="var(--surface-2)" strokeWidth="7" />
          <circle className="ring-arc" cx="38" cy="38" r={R} fill="none" stroke={reached ? 'var(--ok)' : 'var(--accent)'} strokeWidth="7" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={ringSeen ? C * (1 - frac) : C} transform="rotate(-90 38 38)" />
          <text x="38" y="40" textAnchor="middle" className="ring-t">{reached ? '✓' : done}</text>
          {!reached && <text x="38" y="53" textAnchor="middle" className="ring-s">of {goal}</text>}
        </svg>
        <div className="goal-info">
          <b>{reached ? 'Goal reached!' : `${goal - done} to go today`}</b>
          <span className="streak-line"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" /></svg>{streak ? `${streak}-day streak` : 'Start a streak today'}</span>
        </div>
      </div>
    </Wrap>
  )
}

/** Questions due for revision (wrong answers and bookmarks, on a 1/3/7/21-day schedule), grouped by chapter with a Start link for each.
 * `exam`: only that exam's questions; omit for all. `showEmpty`: the Dashboard panel explains itself when the queue is empty; Home says nothing. */
export function RevisionCard({ exam, showEmpty = false }: { exam?: string | null; showEmpty?: boolean }) {
  const { data, index } = useApp()
  if (!data || !index) return null
  const tax = index.taxonomy, now = Date.now()
  const queue = revisionQueue(data.attempts, data.bookmarks, data.notes).filter((d) => !exam || inExam(d, tax, exam))
  const due = dueByChapter(queue, now), dueN = due.reduce((s, c) => s + c.n, 0)
  const soon = queue.filter((d) => d.dueAt > now && d.dueAt <= now + 7 * DAY).length
  if (!queue.length && !showEmpty) return null
  const link = (c: { subject: string; chapter: string }) => `/practice/${c.subject}/${c.chapter}?status=due${exam ? `&exam=${exam}` : ''}`
  return (
    <div className="card pad">
      <span className="eyebrow">Revise</span>
      {!queue.length ? (
        <Empty kind="revise" title="Your revision queue is empty">Questions you get wrong, and ones you bookmark, come back here at 1, 3, 7 and 21 days so they stick.</Empty>
      ) : (
        <>
          <h3>{dueN ? `${dueN} question${dueN === 1 ? '' : 's'} due today` : 'Nothing due right now'}</h3>
          <p className="muted" style={{ fontSize: 13.5 }}>{queue.length} in your revision queue{soon ? ` · ${soon} more due this week` : ''}</p>
          <div className="side-list">
            {due.slice(0, 4).map((c) => (
              <div key={`${c.subject}/${c.chapter}`}>
                <span className="clamp1">{chapterOf(tax, c.subject, c.chapter).chapter?.name ?? c.chapter}</span>
                <Link className="btn sm" to={link(c)}>{c.n} due · Revise</Link>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
