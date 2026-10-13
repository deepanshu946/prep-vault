import { useEffect, useState, type ReactNode } from 'react'
import { useTitle } from '../lib/useTitle'
import { Link, NavLink, useParams } from 'react-router'
import { useApp, useExamName, useFocus, useFollowed, useOwnedExams } from '../state'
import { ErrorState, Loading, shortName } from '../components/ui'
import { GoalCard } from '../components/StudyCards'
import { Empty } from '../components/Illustrations'
import { fetchPurchases, type Purchase } from '../lib/api'
import { firebaseConfigured, setGuest } from '../lib/data'
import { ThemePicker } from '../components/ThemePicker'
import { openPicker } from '../components/ExamPicker'
import { onTrial, trialDaysLeft } from '../lib/paywall'

const rupees = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
const fmtDate = (t: number) => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() || '?'
const icon = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true } as const

/** Shared frame of the account pages: a profile card and navigation on the left, the page itself on the right, all centred on the page.
 * Guests have no account to manage, so they get a sign-in prompt instead. */
function Frame({ title, children }: { title: string; children: ReactNode }) {
  const { user, be } = useApp()
  if (!user || user.local) return (
    <div className="card pad acct-guest">
      <span className="eyebrow">Account</span>
      <h3>Sign in to manage your account</h3>
      <p className="muted">Settings, purchases and receipts belong to an account. Guest progress lives in this browser only.</p>
      <button className="btn primary" disabled={!firebaseConfigured} onClick={() => setGuest(false, '/account')}>Sign in or create account</button>
    </div>
  )
  return (
    <div className="acct-page">
      <header className="acct-head no-print"><h1>Your account</h1><p>Manage your profile, exams and purchases.</p></header>
      <div className="acct-layout">
        <aside className="acct-side no-print">
          <div className="acct-me">
            <span className="acct-av" aria-hidden="true">{initials(user.name)}</span>
            <div><b>{user.name}</b><span>{user.email ?? 'Signed in'}</span></div>
          </div>
          <nav aria-label="Account">
            <NavLink to="/account" end><svg {...icon}><circle cx="12" cy="8" r="3.6" /><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4" /></svg>Settings</NavLink>
            <NavLink to="/account/purchases"><svg {...icon}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9.5 8h5M9.5 12h5" /></svg>My purchases</NavLink>
          </nav>
          <button className="acct-out" onClick={() => be?.signOut().then(() => { location.href = '/login' })}>Sign out</button>
        </aside>
        <div className="acct-main">
          <h3 className="acct-title no-print">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  )
}

/** A settings card: a heading, then rows separated by hairlines. */
const Section = ({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) => (
  <section className="card acct-sec">
    <header><h3>{title}</h3>{hint && <p>{hint}</p>}</header>
    <div className="acct-body">{children}</div>
  </section>
)
/** One setting: what it is on the left, the control on the right. */
const SetRow = ({ title, desc, children }: { title: string; desc?: ReactNode; children?: ReactNode }) => (
  <div className="set-row"><div className="set-txt"><b>{title}</b>{desc && <span>{desc}</span>}</div>{children && <div className="set-ctl">{children}</div>}</div>
)

/** /account: who you are, how the site looks, which exams you follow, and what to do with your data. */
export function Account() {
  useTitle('Settings')
  const { user, data, index, access, be, setName, setTargets, recheckEmail } = useApp()
  const focus = useFocus(), owned = useOwnedExams(), followed = useFollowed(), examName = useExamName()
  const [name, setNameText] = useState(data?.profile.name ?? '')
  const [msg, setMsg] = useState(''), [pwMsg, setPwMsg] = useState('')
  const [confirm, setConfirm] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState('')
  useEffect(() => { if (data) setNameText(data.profile.name) }, [data?.profile.name])
  if (!user || !data || !index) return <Frame title="Settings"><Loading /></Frame>
  const tax = index.taxonomy
  const status = (e: string) => owned.includes(e) ? { cls: 'ok', text: 'Unlocked' } : access && onTrial(access) ? { cls: 'warnp', text: `Trial · ${trialDaysLeft(access)}d left` } : { cls: '', text: 'Free preview' }

  const wipe = async () => {
    setBusy(true); setErr('')
    try { await be!.deleteMyData(user.uid, data.profile); location.reload() }
    catch (e: any) { setErr(`Could not delete your data: ${e?.message ?? e}`); setBusy(false) }
  }
  return (
    <Frame title="Settings">
      <Section title="Profile">
        <SetRow title="Name" desc="Shown on Home and on your receipts">
          <form className="inline-form" onSubmit={(e) => { e.preventDefault(); setName(name); setMsg('Saved') }}>
            <input className="input" aria-label="Name" value={name} maxLength={60} onChange={(e) => { setNameText(e.target.value); setMsg('') }} />
            <button className="btn primary sm" disabled={!name.trim() || name.trim() === data.profile.name}>Save</button>
          </form>
          {msg && <span className="fine ok-note">{msg}</span>}
        </SetRow>
        <SetRow title="Email" desc={user.verified === false ? (
          <>Verify it to start your free trial. <button className="linkbtn" style={{ margin: 0 }} onClick={() => be?.sendVerification().then(() => setMsg('Verification email sent'), (e) => setMsg(String(e?.message ?? e)))}>Resend the link</button>{' · '}
            <button className="linkbtn" style={{ margin: 0 }} onClick={() => recheckEmail().then(() => setMsg('Checked'))}>I've verified</button></>
        ) : undefined}>
          <span className="set-val">{user.email ?? '—'}</span>
          <span className={`pill ${user.verified ? 'ok' : 'warnp'}`}>{user.verified ? 'Verified' : 'Not verified'}</span>
        </SetRow>
      </Section>

      <Section title="Appearance">
        <SetRow title="Theme" desc="How Prep Vault looks in this browser" />
        <div className="set-row set-full"><ThemePicker /></div>
      </Section>

      <Section title="My exams" hint="The site is built around these. Unlocked exams stay here for good.">
        {focus.map((e) => (
          <div key={e} className="exam-line">
            <Link to={`/exams/${e}`}><b>{tax.exams[e]}</b></Link>
            <span className={`pill ${status(e).cls}`}>{status(e).text}</span>
            {owned.includes(e)
              ? <span className="exam-line-x" />
              : <button className="btn ghost sm" onClick={() => setTargets(data.profile.targets.filter((x) => x !== e))} aria-label={`Remove ${shortName(tax, e)}`}>Remove</button>}
          </div>
        ))}
        {followed.map((e) => (
          <div key={e} className="exam-line">
            <Link to={`/exams/${e}`}><b>{examName(e)}</b></Link>
            <span className="pill">Dates only</span>
            <button className="btn ghost sm" onClick={() => setTargets(data.profile.targets.filter((x) => x !== e))} aria-label={`Stop following ${examName(e)}`}>Remove</button>
          </div>
        ))}
        {!focus.length && !followed.length && <div className="set-row"><span className="muted">You haven't picked an exam yet.</span></div>}
        <div className="set-row"><span className="muted" style={{ fontSize: 13.5 }}>Preparing for something else too?</span><button className="btn sm" onClick={openPicker}>Add or remove exams</button></div>
      </Section>

      <Section title="Daily goal" hint="A small daily target builds the habit.">
        <div className="set-row"><GoalCard plain /></div>
      </Section>

      <Section title="Security">
        <SetRow title="Password" desc={user.password ? `We'll email a reset link to ${user.email}` : 'You sign in with Google, so Google manages your password.'}>
          {user.password && <><button className="btn sm" disabled={!user.email} onClick={() => be!.resetPassword(user.email!).then(() => setPwMsg('Link sent. Check your inbox.'), (e) => setPwMsg(String(e?.message ?? e)))}>Send reset link</button>{pwMsg && <span className="fine ok-note">{pwMsg}</span>}</>}
        </SetRow>
      </Section>

      <Section title="Your data">
        <SetRow title="Delete my progress" desc="Erases your answers, bookmarks, mock results and goal. Your login, exams and purchases are kept.">
          {!confirm && <button className="btn sm danger" onClick={() => setConfirm(true)}>Delete…</button>}
        </SetRow>
        {confirm && (
          <div className="set-row"><div className="warnbox" style={{ width: '100%' }}>
            <b>This cannot be undone.</b> Every answer, bookmark, mock result and your daily goal will be erased.
            <div className="row" style={{ marginTop: 10 }}>
              <button className="btn sm danger" disabled={busy} onClick={wipe}>{busy ? 'Deleting…' : 'Yes, delete my data'}</button>
              <button className="btn ghost sm" disabled={busy} onClick={() => setConfirm(false)}>Cancel</button>
            </div>
            {err && <div className="err" role="alert" style={{ marginTop: 8 }}>{err}</div>}
          </div></div>
        )}
        <div className="set-row"><span className="fine">To delete the account itself, email <a href="mailto:support@prepvault.online">support@prepvault.online</a> from your account email.</span></div>
      </Section>
    </Frame>
  )
}

/** Loads the signed-in user's paid orders once. */
function usePurchases() {
  const { be, user } = useApp()
  const [list, setList] = useState<Purchase[] | null>(null)
  const [err, setErr] = useState('')
  const load = () => { setErr(''); setList(null); be?.idToken().then(fetchPurchases).then(setList, (e) => setErr(String(e?.message ?? e))) }
  useEffect(() => { if (user && !user.local) load() }, [user?.uid])
  return { list, err, load }
}

/** /account/purchases: every payment, with a printable receipt for each. */
export function Purchases() {
  const { index } = useApp()
  const { list, err, load } = usePurchases()
  const tax = index?.taxonomy
  return (
    <Frame title="My purchases">
      {err ? <ErrorState title="Couldn't load your purchases" message={err} onRetry={load} home={false} />
        : !list ? <div className="skel skel-card" role="status" aria-busy="true" aria-label="Loading purchases…" />
        : !list.length ? (
          <div className="card"><Empty kind="receipt" title="No purchases yet" action={<Link className="btn primary" to="/exams">Browse exams</Link>}>When you unlock an exam, the payment and its receipt appear here. Your free trial doesn't need any payment.</Empty></div>
        ) : (
          <div className="grid" style={{ gap: 10 }}>
            {list.map((p) => (
              <article key={p.orderId} className="card pad purchase">
                <div>
                  <b>{p.exams.map((e) => shortName(tax, e)).join(' + ')}</b>
                  <div className="fine">{fmtDate(p.at)} · {p.exams.length === 1 ? '1 exam' : `${p.exams.length} exams`} · <span className="mono">{p.paymentId ?? p.orderId}</span></div>
                </div>
                <b className="mono">{rupees(p.amountPaise)}</b>
                <Link className="btn sm" to={`/account/purchases/${p.orderId}`}>Receipt</Link>
              </article>
            ))}
          </div>
        )}
      <p className="fine">Questions about a payment? Email <a href="mailto:support@prepvault.online">support@prepvault.online</a> with the payment ID.</p>
    </Frame>
  )
}

/** /account/purchases/:order: one payment as a page you can print or save as a PDF. */
export function Receipt() {
  const { order = '' } = useParams()
  const { user, index } = useApp()
  const { list, err, load } = usePurchases()
  const tax = index?.taxonomy
  const p = list?.find((x) => x.orderId === order)
  return (
    <Frame title="Receipt">
      {err ? <ErrorState title="Couldn't load this receipt" message={err} onRetry={load} home={false} />
        : !list ? <div className="skel skel-card" role="status" aria-busy="true" aria-label="Loading receipt…" />
        : !p ? <div className="card pad"><h3>We couldn't find that payment</h3><Link className="btn" to="/account/purchases">Back to my purchases</Link></div>
        : (
          <>
            <article className="receipt card pad">
              <div className="row between"><b className="brand-name">Prep Vault</b><span className="eyebrow">Payment receipt</span></div>
              <dl className="receipt-grid">
                <div><dt>Date</dt><dd>{fmtDate(p.at)}</dd></div>
                <div><dt>Paid by</dt><dd>{user?.name}{user?.email ? ` · ${user.email}` : ''}</dd></div>
                <div><dt>Payment ID</dt><dd className="mono">{p.paymentId ?? '—'}</dd></div>
                <div><dt>Order ID</dt><dd className="mono">{p.orderId}</dd></div>
                <div><dt>Method</dt><dd>Razorpay (online payment)</dd></div>
              </dl>
              <table className="compare2">
                <thead><tr><th style={{ textAlign: 'left' }}>Item</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
                <tbody>
                  <tr><td>Full access, one-time: {p.exams.map((e) => tax?.exams[e] ?? e).join(', ')}</td><td style={{ textAlign: 'right' }} className="mono">{rupees(p.amountPaise)}</td></tr>
                  <tr><td><b>Total paid</b></td><td style={{ textAlign: 'right' }} className="mono"><b>{rupees(p.amountPaise)}</b></td></tr>
                </tbody>
              </table>
              <p className="fine">This is a payment receipt, not a tax invoice. Razorpay also emails its own receipt for each payment.</p>
            </article>
            <div className="row no-print"><button className="btn primary" onClick={() => window.print()}>Print or save as PDF</button><Link className="btn ghost" to="/account/purchases">Back</Link></div>
          </>
        )}
    </Frame>
  )
}
