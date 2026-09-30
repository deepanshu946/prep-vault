import { useEffect, useState, type ReactNode } from 'react'
import { useTitle } from '../lib/useTitle'
import { Link, NavLink, useParams } from 'react-router'
import { useApp, useFocus, useOwnedExams } from '../state'
import { ErrorState, Loading, shortName } from '../components/ui'
import { GoalCard } from '../components/StudyCards'
import { fetchPurchases, type Purchase } from '../lib/api'
import { firebaseConfigured, setGuest } from '../lib/data'
import { isDark, setTheme } from '../lib/theme'
import { onTrial, trialDaysLeft } from '../lib/paywall'

const rupees = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
const fmtDate = (t: number) => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

/** Shared frame of the account pages: title, the two tabs, and a sign-in prompt for guests (they have no account to manage). */
function Frame({ title, children }: { title: string; children: ReactNode }) {
  const { user } = useApp()
  if (!user || user.local) return (
    <div className="card pad" style={{ maxWidth: 520 }}>
      <span className="eyebrow">Account</span>
      <h3>Sign in to manage your account</h3>
      <p className="muted">Settings, purchases and receipts belong to an account. Guest progress lives in this browser only.</p>
      <button className="btn primary" disabled={!firebaseConfigured} onClick={() => setGuest(false, '/account')}>Sign in or create account</button>
    </div>
  )
  return (
    <div className="grid" style={{ gap: 18, maxWidth: 820 }}>
      <div className="page-head no-print"><span className="eyebrow">Account</span><h2>{title}</h2></div>
      <nav className="tabs no-print" aria-label="Account">
        <NavLink to="/account" end>Settings</NavLink>
        <NavLink to="/account/purchases">My purchases</NavLink>
      </nav>
      {children}
    </div>
  )
}

const Section = ({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) => (
  <section className="card pad acct-sec"><h3>{title}</h3>{hint && <p className="muted" style={{ fontSize: 13.5 }}>{hint}</p>}{children}</section>
)

/** /account: who you are, how the site looks, which exams you follow, and what to do with your data. */
export function Account() {
  useTitle('Settings')
  const { user, data, index, access, be, setName, setTargets, recheckEmail } = useApp()
  const focus = useFocus(), owned = useOwnedExams()
  const [name, setNameText] = useState(data?.profile.name ?? '')
  const [dark, setDark] = useState(isDark)
  const [msg, setMsg] = useState(''), [pwMsg, setPwMsg] = useState('')
  const [confirm, setConfirm] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState('')
  useEffect(() => { if (data) setNameText(data.profile.name) }, [data?.profile.name])
  if (!user || !data || !index) return <Frame title="Settings"><Loading /></Frame>
  const tax = index.taxonomy

  const wipe = async () => {
    setBusy(true); setErr('')
    try { await be!.deleteMyData(user.uid, data.profile); location.reload() }
    catch (e: any) { setErr(`Could not delete your data: ${e?.message ?? e}`); setBusy(false) }
  }
  return (
    <Frame title="Settings">
      <Section title="Profile">
        <form className="acct-row" onSubmit={(e) => { e.preventDefault(); setName(name); setMsg('Saved.') }}>
          <label className="lbl" htmlFor="ac-name">Name</label>
          <input className="input" id="ac-name" value={name} maxLength={60} onChange={(e) => { setNameText(e.target.value); setMsg('') }} />
          <button className="btn sm" disabled={!name.trim() || name.trim() === data.profile.name}>Save</button>
          {msg && <span className="fine" style={{ color: 'var(--ok)' }}>{msg}</span>}
        </form>
        <div className="acct-row"><span className="lbl">Email</span><span>{user.email ?? '—'}</span>
          <span className={`pill ${user.verified ? 'ok' : 'warnp'}`}>{user.verified ? 'Verified' : 'Not verified'}</span></div>
        {user.verified === false && (
          <p className="fine">Verify your email to start your free trial. <button className="linkbtn" style={{ margin: 0 }} onClick={() => be?.sendVerification().then(() => setMsg('Verification email sent.'), (e) => setMsg(String(e?.message ?? e)))}>Resend the link</button>{' · '}
            <button className="linkbtn" style={{ margin: 0 }} onClick={() => recheckEmail().then(() => setMsg('Checked.'))}>I've verified</button></p>
        )}
      </Section>

      <Section title="Appearance">
        <div className="seg" role="radiogroup" aria-label="Theme" style={{ maxWidth: 260 }}>
          <button type="button" role="radio" aria-checked={!dark} className={dark ? '' : 'on'} onClick={() => { setTheme(false); setDark(false) }}>Light</button>
          <button type="button" role="radio" aria-checked={dark} className={dark ? 'on' : ''} onClick={() => { setTheme(true); setDark(true) }}>Dark</button>
        </div>
      </Section>

      <Section title="My exams" hint="The exams the site is built around. Unlocked exams stay here for good.">
        <div className="acct-exams">
          {focus.map((e) => (
            <div key={e} className="acct-exam">
              <Link to={`/exams/${e}`}><b>{tax.exams[e]}</b></Link>
              <span className="fine">{owned.includes(e) ? 'Unlocked' : access && onTrial(access) ? `Free trial · ${trialDaysLeft(access)} days left` : 'Free preview'}</span>
              {owned.includes(e)
                ? <span className="pill ok">Unlocked</span>
                : <button className="btn ghost sm" onClick={() => setTargets(data.profile.targets.filter((x) => x !== e))} aria-label={`Remove ${shortName(tax, e)}`}>Remove</button>}
            </div>
          ))}
          {!focus.length && <p className="muted">You haven't picked an exam yet.</p>}
        </div>
        <Link className="btn sm" to="/exams" style={{ alignSelf: 'flex-start' }}>+ Add or browse exams</Link>
      </Section>

      <GoalCard />

      <Section title="Password">
        {user.password ? (
          <>
            <p className="muted" style={{ fontSize: 13.5 }}>We'll email a link to {user.email} so you can choose a new password.</p>
            <div className="row"><button className="btn sm" disabled={!user.email} onClick={() => be!.resetPassword(user.email!).then(() => setPwMsg('Reset link sent. Check your inbox.'), (e) => setPwMsg(String(e?.message ?? e)))}>Send reset link</button>{pwMsg && <span className="fine">{pwMsg}</span>}</div>
          </>
        ) : <p className="muted">You sign in with Google, so your password is managed by Google.</p>}
      </Section>

      <Section title="Your data" hint="Your practice history, bookmarks, mock results and daily goal live in your account.">
        {!confirm ? (
          <button className="btn sm danger" onClick={() => setConfirm(true)}>Delete my progress data…</button>
        ) : (
          <div className="warnbox">
            <b>This cannot be undone.</b> It erases every answer, bookmark, mock result and your goal. Your login, name, chosen exams and everything you bought stay as they are.
            <div className="row" style={{ marginTop: 10 }}>
              <button className="btn sm danger" disabled={busy} onClick={wipe}>{busy ? 'Deleting…' : 'Yes, delete my data'}</button>
              <button className="btn ghost sm" disabled={busy} onClick={() => setConfirm(false)}>Cancel</button>
            </div>
            {err && <div className="err" role="alert" style={{ marginTop: 8 }}>{err}</div>}
          </div>
        )}
        <p className="fine">To delete the account itself, email <a href="mailto:support@prepvault.online">support@prepvault.online</a> from your account email.</p>
      </Section>

      <div className="row"><button className="btn" onClick={() => be?.signOut().then(() => { location.href = '/login' })}>Sign out</button></div>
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
          <div className="card pad"><h3>No purchases yet</h3><p className="muted">When you unlock an exam, the payment and its receipt appear here. Your free trial doesn't need any payment.</p><Link className="btn primary" to="/exams">Browse exams</Link></div>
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
