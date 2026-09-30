import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { useApp } from '../state'
import { chapterOf } from '../lib/content'
import { GOAL_CHOICES, goalStreak, todayCount } from '../lib/goal'
import { DAY } from '../lib/stats'
import { dueByChapter, inExam, revisionQueue } from '../lib/revision'

/** Daily question goal: a progress ring for today, the goal streak, and a quick way to set or change the number. */
export function GoalCard({ plain = false }: { plain?: boolean }) {
  const Wrap = ({ children }: { children: ReactNode }) => (plain ? <div className="goal-card">{children}</div> : <div className="card pad goal-card">{children}</div>)
  const eyebrow = plain ? null : <span className="eyebrow">Daily goal</span>
  const { data, setGoal } = useApp()
  const [editing, setEditing] = useState(false)
  const [custom, setCustom] = useState('')
  if (!data) return null
  const goal = data.profile.goal ?? 0, done = todayCount(data.attempts)
  const picker = (
    <div className="goal-pick">
      <div className="target">
        {GOAL_CHOICES.map((n) => <button key={n} className={`chip ${goal === n ? 'on' : ''}`} onClick={() => { setGoal(n); setEditing(false) }}>{n} a day</button>)}
      </div>
      <form className="row" onSubmit={(e) => { e.preventDefault(); const n = Number(custom); if (n > 0) { setGoal(n); setEditing(false); setCustom('') } }}>
        <input className="input" style={{ width: 110 }} inputMode="numeric" placeholder="Custom" aria-label="Custom daily goal" value={custom} onChange={(e) => setCustom(e.target.value.replace(/\D/g, '').slice(0, 3))} />
        <button className="btn sm" disabled={!Number(custom)}>Set</button>
        {goal > 0 && <button type="button" className="linkbtn" style={{ margin: 0 }} onClick={() => { setGoal(0); setEditing(false) }}>Remove goal</button>}
      </form>
    </div>
  )
  if (!goal || editing) return (
    <Wrap>
      {eyebrow}
      <h3>{goal ? 'Change your daily goal' : 'How many questions a day?'}</h3>
      <p className="muted" style={{ fontSize: 13.5 }}>A small daily target builds the habit. You have answered <b>{done}</b> today.</p>
      {picker}
    </Wrap>
  )
  const frac = Math.min(1, done / goal), R = 30, C = 2 * Math.PI * R, streak = goalStreak(data.attempts, goal)
  return (
    <Wrap>
      {eyebrow}
      <div className="goal-row">
        <svg viewBox="0 0 72 72" className="ring" role="img" aria-label={`${done} of ${goal} questions today`}>
          <circle cx="36" cy="36" r={R} fill="none" stroke="var(--surface-2)" strokeWidth="7" />
          <circle cx="36" cy="36" r={R} fill="none" stroke={frac >= 1 ? 'var(--ok)' : 'var(--accent)'} strokeWidth="7" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - frac)} transform="rotate(-90 36 36)" />
          <text x="36" y="41" textAnchor="middle" className="ring-t">{done >= goal ? '✓' : `${Math.round(frac * 100)}%`}</text>
        </svg>
        <div>
          <h3 style={{ marginBottom: 2 }}>{done >= goal ? 'Goal reached today' : `${goal - done} to go today`}</h3>
          <div className="mono muted" style={{ fontSize: 13 }}>{done} / {goal} questions</div>
          <div className="fine" style={{ marginTop: 4 }}>{streak ? `${streak}-day goal streak` : 'Hit your goal today to start a streak'} · <button className="linkbtn" style={{ margin: 0 }} onClick={() => setEditing(true)}>Change</button></div>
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
  const queue = revisionQueue(data.attempts, data.bookmarks).filter((d) => !exam || inExam(d, tax, exam))
  const due = dueByChapter(queue, now), dueN = due.reduce((s, c) => s + c.n, 0)
  const soon = queue.filter((d) => d.dueAt > now && d.dueAt <= now + 7 * DAY).length
  if (!queue.length && !showEmpty) return null
  const link = (c: { subject: string; chapter: string }) => `/practice/${c.subject}/${c.chapter}?status=due${exam ? `&exam=${exam}` : ''}`
  return (
    <div className="card pad">
      <span className="eyebrow">Revise</span>
      {!queue.length ? (
        <p className="muted" style={{ marginTop: 6 }}>Questions you get wrong, and ones you bookmark, come back here at 1, 3, 7 and 21 days so they stick.</p>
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
