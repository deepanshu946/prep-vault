import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useApp, useOwnedExams } from '../state'
import { shortName } from '../components/ui'
import { chapterOf } from '../lib/content'
import { examFacts, weightage } from '../lib/examFacts'
import { PackPicker } from '../components/PackPicker'
import { PACK_PRICE_INR, TRIAL_DAYS, UNLOCK_PRICE_INR, onTrial, trialDaysLeft } from '../lib/paywall'
import { hasPractice } from '../lib/exams'
import { firebaseConfigured, setGuest } from '../lib/data'
import { startCheckout } from '../lib/checkout'

/** What's coming next. Shown as a roadmap, never as something that exists today. Included free for anyone who unlocks the exam. */
const ROADMAP = [
  { t: 'Chapter-wise custom tests', d: 'Build a timed test from the chapters you choose, or from your weakest topics, with the real exam’s marking.' },
  { t: 'Full-length test series', d: 'Our own original full papers for this exam, written to the real pattern, timing and negative marking.' },
  { t: 'Mistake notebook', d: 'Every question you got wrong or bookmarked in one place, with your own notes, brought back for revision.' },
  { t: 'Formula sheets & quick notes', d: 'One-page chapter summaries and formula sheets for last-minute revision.' },
]
const FAQ = [
  { q: 'Which devices can I use?', a: 'Any browser on your phone, tablet or laptop. Sign in and your progress, bookmarks and mock history follow you across devices.' },
  { q: 'What happens when my free trial ends?', a: 'Every exam drops back to its free preview until you unlock it. Your progress, history and bookmarks are kept, so nothing you did is lost.' },
  { q: 'Are the answers reliable?', a: 'Each answer is checked against the official key and an independent re-solve. If a published key is wrong we correct it and mark the question "answer corrected"; you can report any question from the practice screen.' },
]

/** /exams/:id/unlock: a full sales page for one exam. Every number comes from the content index; roadmap items are labelled as such.
 * A guest is asked to sign in (new accounts get a free trial), a signed-in user pays through Razorpay. */
export function ExamUnlock() {
  const { id = '' } = useParams()
  const { index, user, access, be, refreshAccess } = useApp()
  const owned = useOwnedExams()
  const nav = useNavigate()
  const [buying, setBuying] = useState(false)
  const [err, setErr] = useState('')
  const [size, setSize] = useState(1)
  const [extra, setExtra] = useState<string[]>([])

  if (!index) return null
  const name = index.taxonomy.exams[id] ?? id
  if (!index.taxonomy.exams[id]) return <Navigate to="/exams" replace />
  if (owned.includes(id)) return <Navigate to={`/practice/${id}`} replace />

  const f = examFacts(index, id)
  const wt = weightage(index, id)
  const topWt = wt.slice(0, 8), maxPct = topWt[0]?.pct ?? 1
  const years = [...new Set(wt.flatMap((r) => Object.keys(r.byYear).map(Number)))].sort().slice(-5)
  const chapterName = (key: string) => { const [s, c] = key.split('/'); return chapterOf(index.taxonomy, s, c).chapter?.name ?? c }
  const range = f.yearFrom && f.yearTo ? (f.yearFrom === f.yearTo ? `${f.yearFrom}` : `${f.yearFrom}–${f.yearTo}`) : ''

  const guest = !user || user.local
  const choices = Object.fromEntries(Object.entries(index.taxonomy.exams).filter(([e]) => e !== id && !owned.includes(e) && hasPractice(index, e)))
  const pack = [id, ...extra], ready = extra.length === size - 1
  const label = pack.map((e) => shortName(index.taxonomy, e)).join(' + ')
  const buy = async () => {
    setBuying(true); setErr('')
    try {
      if (await startCheckout(pack, label, (await be?.idToken()) ?? null, user!)) {
        if (!(await refreshAccess(true))) throw new Error('Your payment went through, but we could not refresh your access just now. Reload this page in a few seconds; if the exam is still locked, contact us with your payment email.')
        nav(`/practice/${id}`, { state: { justUnlocked: label } })
      }
    } catch (e: any) { setErr(e.message ?? String(e)) } finally { setBuying(false) }
  }

  const buyCard = guest ? (
    <div className="buy-card card pad">
      <div className="buy-price">{TRIAL_DAYS} days free</div>
      <div className="muted" style={{ fontSize: 13, marginBottom: 16 }}>full access to every exam, then from ₹{UNLOCK_PRICE_INR} one-time per exam</div>
      <button className="btn primary lg" style={{ width: '100%' }} disabled={!firebaseConfigured} onClick={() => setGuest(false, `/exams/${id}/unlock`)}>Sign in to unlock</button>
      <p className="fine">{firebaseConfigured ? 'New accounts start the free trial automatically. No card needed.' : 'Accounts need Firebase to be configured.'}</p>
    </div>
  ) : (
    <div className="buy-card card pad">
      {access && onTrial(access) && <p className="fine" style={{ marginTop: 0, marginBottom: 12 }}>Your free trial covers every exam for {trialDaysLeft(access)} more day{trialDaysLeft(access) === 1 ? '' : 's'}. Buy to keep {name} after it ends.</p>}
      <div className="buy-price">₹{PACK_PRICE_INR[size]}</div>
      <div className="muted" style={{ fontSize: 13, marginBottom: 6 }}>{label}</div>
      <div className="muted" style={{ fontSize: 12.5, marginBottom: 16 }}>one-time · no subscription · access for as long as Prep Vault runs</div>
      <button className="btn primary lg" style={{ width: '100%' }} disabled={buying || !ready} onClick={buy}>{buying ? 'Processing…' : ready ? `Pay ₹${PACK_PRICE_INR[size]}` : `Pick ${size - 1 - extra.length} more exam${size - 1 - extra.length === 1 ? '' : 's'}`}</button>
      {err && <div className="err" style={{ marginTop: 8 }} role="alert">{err}</div>}
      <p className="fine">Secure checkout by Razorpay · instant access</p>
    </div>
  )

  return (
    <div className="grid" style={{ gap: 8 }}>
      <Link to={`/exams/${id}`} className="back-link">← Back to {name}</Link>
      <div className="unlock-grid">
        <div className="grid" style={{ gap: 34 }}>
          <div className="unlock-hero">
            <span className="eyebrow">{name} · full access</span>
            <h1>Everything {name}, unlocked</h1>
            <p className="lede">{f.papers ? `${f.papers} past paper${f.papers === 1 ? '' : 's'} as timed mocks` : 'Timed mocks'}, {f.questions.toLocaleString()} chapter-wise questions with step-by-step solutions, and a dashboard that shows exactly where you lose marks. One payment, no subscription.</p>
            <div className="trust-row"><span>✓ One-time payment</span><span>✓ Instant access</span><span>✓ Secure checkout by Razorpay</span></div>
          </div>

          <section id="packs">
            <h2 className="usec">Choose your pack</h2>
            <PackPicker exam={id} choices={Object.fromEntries(Object.entries(choices).map(([e, n]) => [e, shortName(index.taxonomy, e)]))} size={size} extra={extra} onChange={(n, x) => { setSize(n); setExtra(x) }} />
          </section>

          <section>
            <h2 className="usec">What you unlock today</h2>
            <div className="feat-grid">
              {f.papers > 0 && <div className="feat"><b>{f.papers} full past papers{range ? ` · ${range}` : ''}</b><p>Every paper as a timed mock with the real exam’s sections, marking and negative marking, then a review with solutions.</p></div>}
              <div className="feat"><b>{f.questions.toLocaleString()} questions, chapter by chapter</b><p>{f.pyq ? `${f.pyq.toLocaleString()} from past papers` : 'Past-paper questions'}{f.bank ? ` and ${f.bank.toLocaleString()} from our practice bank` : ''}, across {f.chapters} chapters. Filter by subtopic, or by what you got wrong.</p></div>
              <div className="feat"><b>Step-by-step solutions</b><p>A worked solution on every question, not just the answer key.</p></div>
              <div className="feat"><b>A dashboard for {shortName(index.taxonomy, id)}</b><p>Accuracy by chapter, weak subtopics, mock analysis with section-wise scores and time, and when you study best.</p></div>
              <div className="feat"><b>Mistake tracking</b><p>Bookmark any question, and reopen only the ones you got wrong, any time.</p></div>
              <div className="feat"><b>Answers you can trust</b><p>Checked against the official key and an independent re-solve. Wrong keys are corrected and flagged.</p></div>
            </div>
          </section>

          <section>
            <h2 className="usec">Free preview vs full access</h2>
            <table className="compare2">
              <thead><tr><th></th><th>Free preview</th><th>Full access</th></tr></thead>
              <tbody>
                <tr><td>Past papers as timed mocks</td><td className="muted">{f.freeMocks} paper{f.freeMocks === 1 ? '' : 's'}</td><td><b>All {f.papers}</b></td></tr>
                <tr><td>Chapter-wise practice</td><td className="muted">~{f.freeQuestions.toLocaleString()} questions</td><td><b>All {f.questions.toLocaleString()}</b></td></tr>
                <tr><td>Step-by-step solutions</td><td className="muted">—</td><td><b>Every question</b></td></tr>
                <tr><td>Mock analysis &amp; study patterns</td><td className="muted">Basic</td><td><b>Full</b></td></tr>
                <tr><td>New features for {shortName(index.taxonomy, id)}</td><td className="muted">—</td><td><b>Included</b></td></tr>
              </tbody>
            </table>
          </section>

          {topWt.length > 0 && (
            <section>
              <h2 className="usec">What {shortName(index.taxonomy, id)} asks most</h2>
              <p className="fine" style={{ marginBottom: 12 }}>Share of questions by chapter across the {f.papers} past papers on this site. Unlocking gives you every one of these questions.</p>
              <div className="wt">
                {topWt.map((r) => (
                  <div className="wt-row" key={r.key}>
                    <span className="clamp1" title={chapterName(r.key)}>{chapterName(r.key)}</span>
                    <span className="track"><i style={{ width: `${(100 * r.pct) / maxPct}%` }} /></span>
                    <span className="mono">{r.pct.toFixed(1)}%</span>
                    <span className="wt-yrs" title={years.map((y) => `${y}: ${r.byYear[y] ?? 0}`).join(' · ')}>{years.map((y) => <i key={y} style={{ height: `${Math.max(2, (100 * (r.byYear[y] ?? 0)) / Math.max(1, ...years.map((yy) => r.byYear[yy] ?? 0)))}%` }} />)}</span>
                  </div>
                ))}
              </div>
              {years.length > 1 && <p className="fine" style={{ marginTop: 8 }}>Mini bars = questions per year, {years[0]}–{years[years.length - 1]}.</p>}
            </section>
          )}

          <section className="roadmap">
            <div className="rm-head"><h2 className="usec" style={{ margin: 0 }}>Coming soon</h2><span className="pill">Roadmap, not live yet</span></div>
            <p className="fine" style={{ margin: '4px 0 14px' }}>Everything below is included free for {shortName(index.taxonomy, id)} when it arrives. You pay once.</p>
            <div className="feat-grid">
              {ROADMAP.map((r) => <div className="feat soon" key={r.t}><b>{r.t}</b><p>{r.d}</p></div>)}
            </div>
          </section>

          <section>
            <h2 className="usec">Questions</h2>
            <div className="faq">{FAQ.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>
          </section>
        </div>
        <div className="buy-col">{buyCard}</div>
      </div>
    </div>
  )
}
