import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router'
import { useApp } from '../state'
import { firebaseConfigured, setGuest } from '../lib/data'
import { Logo } from '../components/ui'

const msg = (e: any) => {
  const c = String(e?.code ?? '')
  if (/invalid-credential|wrong-password|user-not-found/.test(c)) return "That email and password don't match. Try again or reset it."
  if (/email-already-in-use/.test(c)) return 'An account with this email already exists. Sign in instead.'
  if (/weak-password/.test(c)) return 'Use at least 6 characters.'
  if (/invalid-email/.test(c)) return "That doesn't look like an email address."
  if (/popup-closed/.test(c)) return ''
  if (/operation-not-allowed|configuration-not-found|admin-restricted/.test(c)) return 'This sign-in method is not enabled yet. Use "Continue without an account" for now.'
  if (/unauthorized-domain/.test(c)) return 'This domain is not authorised for sign-in yet (Firebase → Authentication → Settings → Authorized domains).'
  return e?.message ?? String(e)
}

export function Login() {
  const { be, user, index } = useApp()
  const [up, setUp] = useState(false)
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [pw, setPw] = useState('')
  const [err, setErr] = useState(''), [note, setNote] = useState(''), [busy, setBusy] = useState(false), [show, setShow] = useState(false)
  if (user && !user.local) return <Navigate to="/" replace />
  const local = be?.mode === 'local'
  const run = (f: () => Promise<void>) => { setErr(''); setNote(''); setBusy(true); f().catch((e) => setErr(msg(e))).finally(() => setBusy(false)) }
  const submit = (e: FormEvent) => { e.preventDefault(); run(() => (up ? be!.signUpEmail(name, email, pw) : be!.signInEmail(email, pw))) }
  const mode = (signUp: boolean) => { setUp(signUp); setErr(''); setNote('') }
  const qCount = index ? index.papers.reduce((s, p) => s + p.count, 0) + index.bank.reduce((s, b) => s + b.count, 0) : null

  return (
    <div className="login">
      <section className="login-hero">
        <span className="brand"><Logo /><span className="brand-name">Prep Vault</span></span>
        <h2>Every past paper, timed and answer-keyed, for competitive exams.</h2>
        <p>Chapter-wise practice with written solutions, and full-length PYQ mocks that follow each exam's real marking scheme, negative marks included.</p>
        <figure className="specimen" aria-label="Sample question">
          <figcaption><span>JAM BT 2026 · Q.43</span><span>NAT · 1 mark</span></figcaption>
          <p>The nucleotide sequence of one strand is <span className="dna">GCTGTAACGATAGCACGC</span>. The GC content (in %) of the double-stranded DNA is ______.</p>
          <p className="ans"><b>55.56</b> <span>10 of 18 bases are G or C, and the complementary strand has the same count.</span></p>
        </figure>
        <ul className="trust">
          <li>Answers checked against the official key and an independent re-solve</li>
          <li>Every question credits its exam, year and source</li>
          <li>Free, no ads — progress syncs across your devices</li>
        </ul>
        <p className="stats mono">{index ? `${qCount!.toLocaleString()} questions · ${index.papers.length} past papers · ${Object.keys(index.taxonomy.exams).length} exams` : ' '}</p>
        <p className="exams">{Object.values(index?.taxonomy.exams ?? {}).join(' · ')}</p>
      </section>

      <div className="login-side">
        <form className="login-form" onSubmit={submit}>
          {local && (firebaseConfigured
            ? <div className="warnbox"><b>Guest mode.</b> Progress stays in this browser. <button type="button" className="linkbtn" style={{ color: 'var(--accent)', margin: 0 }} onClick={() => setGuest(false)}>Sign in instead</button> · <Link to="/">Continue as guest →</Link></div>
            : <div className="warnbox"><b>Local mode.</b> Firebase isn't configured, so sign-in is disabled and progress stays in this browser. <Link to="/">Continue locally →</Link></div>)}

          <div className="seg" role="tablist">
            <button type="button" role="tab" aria-selected={!up} className={up ? '' : 'on'} onClick={() => mode(false)}>Sign in</button>
            <button type="button" role="tab" aria-selected={up} className={up ? 'on' : ''} onClick={() => mode(true)}>Create account</button>
          </div>

          <div className="login-head">
            <h3>{up ? 'Create your account' : 'Welcome back'}</h3>
            <p>{up ? 'Your practice history, bookmarks and mock results stay with your account.' : 'Sign in to pick up where you left off, on any device.'}</p>
          </div>

          <button type="button" className="gbtn" disabled={busy || local} onClick={() => run(() => be!.signInGoogle())}>
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>
            Continue with Google
          </button>
          <div className="or">or with email</div>

          {up && <div className="field"><label className="lbl" htmlFor="lg-name">Name</label>
            <input className="input" id="lg-name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" /></div>}
          <div className="field"><label className="lbl" htmlFor="lg-email">Email</label>
            <input className="input" id="lg-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" /></div>
          <div className="field">
            <div className="row between">
              <label className="lbl" htmlFor="lg-pw">Password</label>
              {!up && <button type="button" className="linkbtn" style={{ color: 'var(--accent)' }} disabled={local}
                onClick={() => email ? run(() => be!.resetPassword(email).then(() => setNote('Reset link sent — check your inbox.'))) : setErr('Enter your email first, then click Forgot.')}>Forgot?</button>}
            </div>
            <div className="pw">
              <input className="input" id="lg-pw" type={show ? 'text' : 'password'} required minLength={6} value={pw} onChange={(e) => setPw(e.target.value)}
                autoComplete={up ? 'new-password' : 'current-password'} placeholder={up ? 'At least 6 characters' : 'Your password'} aria-invalid={!!err}
                style={err ? { borderColor: 'var(--bad)' } : undefined} />
              <button type="button" className="pw-toggle" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button>
            </div>
            {err && <div className="err" style={{ marginTop: 6 }} role="alert">{err}</div>}
            {note && <div className="fine" style={{ marginTop: 6, color: 'var(--ok)' }}>{note}</div>}
          </div>

          <button className="btn primary lg" disabled={busy || local}>{busy ? 'Just a moment…' : up ? 'Create account' : 'Sign in'}</button>
          {!local && <button type="button" className="btn ghost" onClick={() => setGuest(true)}>Continue without an account</button>}
          <p className="fine">Without an account your progress stays in this browser only. We store your name, email and practice history — nothing else.</p>
          <div className="login-foot">© {new Date().getFullYear()} Prep Vault · Free, no ads · Question content credits its source</div>
        </form>
      </div>
    </div>
  )
}
