import { BrowserRouter, Link, Navigate, NavLink, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router'
import { AppProvider, useActiveExam, useApp, useFocus, useOwnedExams } from './state'
import { ErrorState, Loading, Logo, shortName } from './components/ui'
import { firebaseConfigured, isGuest, setGuest } from './lib/data'
import { TRIAL_DAYS, onTrial, trialDaysLeft } from './lib/paywall'
import { UpsellModal } from './components/UpsellModal'
import { ExamPicker } from './components/ExamPicker'
import { UnlockGateProvider } from './components/UnlockGate'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SiteFooter } from './components/SiteFooter'
import { ThemePicker } from './components/ThemePicker'
import { testsHome } from './components/TestsSwitch'
import { studyHome } from './components/StudySwitch'
import { isHindi, setHindi } from './lib/translate'
import { usePhone } from './lib/viewport'
import { RouteSeo, useNoindex } from './lib/useSeo'
import { InstallBar, InstallHowTo, InstallItem } from './components/InstallPrompt'
import { ShortcutsHelp } from './components/ShortcutsHelp'
import { Celebration } from './components/Celebration'
import { Toast } from './components/Toast'
import { Home } from './pages/Home'
import { ADMIN_PATH } from './lib/admin'
import { recallTab, rememberTab, restoreScroll, tabOf, type Tab } from './lib/tabMemory'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

// Pages load on demand: the first screen no longer downloads the question renderer (KaTeX, markdown), charts or Firebase-only pages.
// Loaders are named so they can also be fetched in the background once the first screen is up.
const L = {
  login: () => import('./pages/Login'), mocks: () => import('./pages/Mocks'), exams: () => import('./pages/Exams'),
  unlock: () => import('./pages/Unlock'), practice: () => import('./pages/Practice'), mock: () => import('./pages/Mock'), results: () => import('./pages/Results'),
  tests: () => import('./pages/Tests'), builder: () => import('./pages/TestBuilder'),
  learn: () => import('./pages/Learn'), analysis: () => import('./pages/Analysis'),
  dashboard: () => import('./pages/Dashboard'), reports: () => import('./pages/AdminReports'), faq: () => import('./pages/FaqPage'), account: () => import('./pages/Account'), policy: () => import('./pages/Policy'), bookmarks: () => import('./pages/Bookmarks'),
}
const page = <M extends Record<string, unknown>, K extends keyof M>(load: () => Promise<M>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] as ComponentType<any> })))
const Login = page(L.login, 'Login'), Mocks = page(L.mocks, 'Mocks'), ExamsCatalog = page(L.exams, 'ExamsCatalog'), ExamDetail = page(L.exams, 'ExamDetail'), ExamGuide = page(L.exams, 'ExamGuide')
const ExamUnlock = page(L.unlock, 'ExamUnlock'), Practice = page(L.practice, 'Practice'), PracticeExam = page(L.practice, 'PracticeExam')
const PracticeIndex = page(L.practice, 'PracticeIndex'), PracticeKind = page(L.practice, 'PracticeKind'), Mock = page(L.mock, 'Mock')
const Results = page(L.results, 'Results'), Dashboard = page(L.dashboard, 'Dashboard'), AdminReports = page(L.reports, 'AdminReports'), FaqPage = page(L.faq, 'FaqPage')
const Privacy = page(L.policy, 'Privacy'), Terms = page(L.policy, 'Terms'), Refunds = page(L.policy, 'Refunds'), Contact = page(L.policy, 'Contact'), Delivery = page(L.policy, 'Delivery')
const LearnHub = page(L.learn, 'LearnHub'), LearnView = page(L.learn, 'LearnView')
const AnalysisHub = page(L.analysis, 'AnalysisHub'), AnalysisExam = page(L.analysis, 'AnalysisExam'), AnalysisChapter = page(L.analysis, 'AnalysisChapter')
const Tests = page(L.tests, 'Tests'), TestIntro = page(L.tests, 'TestIntro'), TestBuilder = page(L.builder, 'TestBuilder')
const Bookmarks = page(L.bookmarks, 'Bookmarks'), Account = page(L.account, 'Account'), Purchases = page(L.account, 'Purchases'), Receipt = page(L.account, 'Receipt')

// Dev only: import.meta.env.DEV is false in `vite build`, so the page and its route are dropped from production.
const AdminReview = import.meta.env.DEV ? lazy(() => import('./pages/AdminReview')) : null

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <RouteSeo />
        <UtmBeacon />
        <ErrorBoundary>
        <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/login" element={<Login />} />
          {/* public policy pages: outside the sign-in gate, readable by anyone without an account */}
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refunds" element={<Refunds />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/delivery" element={<Delivery />} />
          {AdminReview && <Route path="/admin/review" element={<Suspense><AdminReview /></Suspense>} />}
          <Route element={<Gate />}>
            <Route path="/mock/:exam/:paper" element={<Mock />} />
            <Route path="/test/:sid" element={<Mock />} />
            <Route element={<Shell />}>
              <Route index element={<Home />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/bookmarks" element={<Bookmarks />} />
              <Route path="/account" element={<Account />} />
              <Route path="/account/purchases" element={<Purchases />} />
              <Route path="/account/purchases/:order" element={<Receipt />} />
              <Route path="/exams" element={<ExamsCatalog />} />
              <Route path="/exams/:id" element={<ExamDetail />} />
              <Route path="/exams/:id/guide/:gid" element={<ExamGuide />} />
              <Route path="/exams/:id/unlock" element={<ExamUnlock />} />
              <Route path="/exam/:id" element={<OldExamRedirect />} />
              <Route path="/learn" element={<LearnHub />} />
              <Route path="/learn/:exam" element={<LearnHub />} />
              <Route path="/learn/:exam/:subject/:chapter" element={<LearnView />} />
              <Route path="/analysis" element={<AnalysisHub />} />
              <Route path="/analysis/:exam" element={<AnalysisExam />} />
              <Route path="/analysis/:exam/:subject" element={<AnalysisExam />} />
              <Route path="/analysis/:exam/:subject/:chapter" element={<AnalysisChapter />} />
              <Route path="/practice" element={<PracticeIndex />} />
              <Route path="/practice/:exam" element={<PracticeExam />} />
              <Route path="/practice/:exam/pyq" element={<PracticeKind kind="pyq" />} />
              <Route path="/practice/:exam/bank" element={<PracticeKind kind="bank" />} />
              <Route path="/practice/:exam/pyq/s/:section" element={<Practice kind="pyq" />} />
              <Route path="/practice/:exam/bank/s/:section" element={<Practice kind="bank" />} />
              <Route path="/practice/:exam/s/:section" element={<Practice />} />
              <Route path="/practice/:subject/:chapter" element={<Practice />} />
              <Route path="/mocks" element={<Mocks />} />
              <Route path="/tests" element={<Tests />} />
              <Route path="/tests/:exam/new" element={<TestBuilder />} />
              <Route path="/tests/:exam/:test" element={<TestIntro />} />
              <Route path="/result/:sid" element={<Results />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path={ADMIN_PATH} element={<AdminReports />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Route>
        </Routes>
        </Suspense>
        </ErrorBoundary>
        <PrefetchPages />
        <ScrollToTop />
      </BrowserRouter>
    </AppProvider>
  )
}

/** Records a single cookieless aggregate UTM visit when a visitor arrives from a campaign link (?utm_source=...). Zero cookies or PII. */
function UtmBeacon() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    const sp = new URLSearchParams(search)
    const source = sp.get('utm_source') ?? sp.get('ref')
    if (!source) return
    try {
      const key = `pv:utm:${source}:${sp.get('utm_content') ?? ''}`
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch {
      // ignore storage errors
    }
    const payload = JSON.stringify({
      source,
      medium: sp.get('utm_medium') ?? '',
      campaign: sp.get('utm_campaign') ?? '',
      content: sp.get('utm_content') ?? '',
      path: pathname,
    })
    if (navigator.sendBeacon) navigator.sendBeacon('/api/utm', new Blob([payload], { type: 'application/json' }))
    else fetch('/api/utm', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}

/** A new page opens at its top, not wherever the last one was scrolled to. Only the path counts: ?q= and filter changes inside a page keep their place.
 * Home is the exception: picking an exam there swaps the whole page (catalog -> exam dashboard, or one exam's dashboard -> another's) on the same path. */
function ScrollToTop() {
  const { pathname, search, state } = useLocation()
  const active = useActiveExam(), picked = useFocus().length > 0
  const page = pathname === '/' ? `/${picked}${active}` : pathname
  const restore = (state as { restore?: number } | null)?.restore // set by TabLink: the student is coming back to a tab, so return to where they were in it
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) // instant: the page has a smooth-scroll style that would animate down from the old position
    if (restore) return restoreScroll(restore)
  }, [page])
  // Keep the page and scroll offset of the tab being used, for TabLink to return to (see lib/tabMemory.ts)
  const tab = tabOf(pathname), to = pathname + search
  useEffect(() => {
    if (tab === null) return
    let raf = 0
    const save = () => { raf = 0; rememberTab(tab, { to, y: Math.round(window.scrollY) }) }
    const onScroll = () => { raf ||= requestAnimationFrame(save) }
    save()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [tab, to])
  return null
}

/** A top-level tab link. From another page it returns to where the student left that tab (page, filters and scroll); tapping the tab already open goes to its start page. */
/** A small "New" badge for a tab that was just added. Decorative: the tab's own name is what screen readers announce. */
const NewTag = () => <span className="newtag" aria-hidden="true">New</span>

const prefetched = new Set<Tab>()
function prefetchTab(tab: Tab) {
  if (prefetched.has(tab)) return
  prefetched.add(tab)
  const map: Partial<Record<Tab, (() => Promise<unknown>)[]>> = {
    practice: [L.practice],
    mocks: [L.mocks, L.tests],
    learn: [L.learn, L.analysis],
    exams: [L.exams],
    dashboard: [L.dashboard],
  }
  for (const load of map[tab] ?? []) load().catch(() => {})
}

function TabLink({ tab, root, end, className, children }: { tab: Tab; root: string; end?: boolean; className?: string; children: ReactNode }) {
  const here = tabOf(useLocation().pathname) === tab
  const spot = here ? null : recallTab(tab)
  return (
    <NavLink
      to={spot?.to ?? root}
      state={spot ? { restore: spot.y } : undefined}
      end={end}
      className={className}
      onPointerEnter={() => prefetchTab(tab)}
      onFocus={() => prefetchTab(tab)}
    >
      {children}
    </NavLink>
  )
}

/** Once the first screen is up, fetch the pages a student is most likely to open next, so clicking them is instant. */
function PrefetchPages() {
  useEffect(() => {
    // Not before the page has finished loading plus a few seconds: on a slow phone these ~250 KB would share the connection with the content
    // the first screen is waiting for (they raised mobile load time without making anything the student sees sooner).
    const run = () => {
      const idle: (f: () => void) => void = (window as any).requestIdleCallback ?? ((f) => setTimeout(f, 0))
      setTimeout(() => idle(() => { for (const load of [L.practice, L.learn, L.mocks, L.tests, L.dashboard, L.exams]) load().catch(() => {}) }), 4000)
    }
    if (document.readyState === 'complete') run(); else window.addEventListener('load', run, { once: true })
  }, [])
  return null
}

function NotFound() {
  useNoindex()
  return <ErrorState art="lost" title="We couldn't find that page" message="The link may be old or mistyped. Head back to Home, or browse all exams." home />
}

/** Old /exam/:id links (bookmarks, external references) land on the new merged exam page. */
function OldExamRedirect() {
  const { id = '' } = useParams()
  return <Navigate to={`/exams/${id}`} replace />
}

/** Nobody sees a forced login page: a logged-out visitor (Firebase configured, no session, not already
 * guest) is silently dropped into guest mode so Home can show them the free-preview experience right away.
 * `setGuest(true)` reloads once; every visit after that resolves `user` immediately. */
function Gate() {
  const { user, data, index, error, access } = useApp()
  useEffect(() => { if (user === null && !isGuest) setGuest(true) }, [user])
  if (error) return <div className="app-body"><ErrorState message={error} /></div>
  if (user === null) return <Loading />
  if (!user || !data || !index || !access) return <Loading /> // access: wait for the server's answer so a trial user never sees a lock flash
  return <><Outlet /><ShortcutsHelp /><Celebration /><Toast /></>
}

/** Closes a header dropdown on an outside press or Escape. Phones show the menu as a bottom sheet whose backdrop closes it, so only desktop needs this. */
function useDismiss(open: boolean, close: () => void, box: React.RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!open || !active) return
    const onDown = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) close() }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open, active])
}

/** A header menu: a popover under its button on desktop, a bottom sheet with a backdrop on phones (portalled out of the frosted header, which would otherwise trap it). */
function Menu({ phone, close, children, wide }: { phone: boolean; close: () => void; children: ReactNode; wide?: boolean }) {
  const menu = <div className={`acct-menu${phone ? ' as-sheet' : ''}${wide ? ' theme-menu' : ''}`} role={wide ? 'dialog' : 'menu'} aria-label={wide ? 'Theme' : undefined}>{children}</div>
  return phone ? createPortal(<><div className="sheet-back" onClick={close} />{menu}</>, document.body) : menu
}

/** The palette button opens the theme panel: Auto / Light / Dark plus the named themes. */
function ThemeButton() {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const phone = usePhone()
  useDismiss(open, () => setOpen(false), box, !phone)
  return (
    <div className="acct" ref={box}>
      <button className="iconbtn" aria-haspopup="dialog" aria-expanded={open} aria-label="Theme" title="Theme" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-3.9-4-7.1-9-7.1z" /><circle cx="7.5" cy="11.2" r=".9" fill="currentColor" /><circle cx="10.5" cy="7.3" r=".9" fill="currentColor" /><circle cx="15.2" cy="7.6" r=".9" fill="currentColor" /></svg>
      </button>
      {open && <Menu phone={phone} close={() => setOpen(false)} wide><ThemePicker /></Menu>}
    </div>
  )
}

/** English / Hindi. Hindi is Google Translate over the whole page, so some questions will read awkwardly. */
function LangButton() {
  const [hi, setHi] = useState(isHindi)
  return (
    <button className="iconbtn notranslate lang-btn" translate="no" aria-label={hi ? 'Switch to English' : 'हिन्दी में देखें (Hindi, machine-translated)'}
      title={hi ? 'Show in English' : 'हिन्दी — machine-translated, some questions may read awkwardly'} onClick={() => { setHindi(!hi); setHi(!hi) }}>
      {hi ? 'EN' : 'हि'}
    </button>
  )
}

/** Avatar menu: who you are, and the one action that fits — sign out, or leave guest mode and sign in. */
function AccountMenu() {
  const { user, be } = useApp()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const phone = usePhone()
  const guest = !!user?.local
  const initials = (user?.name ?? '?').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()

  useDismiss(open, () => setOpen(false), box, !phone)

  return (
    <div className="acct" ref={box}>
      <button className="avatar" aria-haspopup="menu" aria-expanded={open} aria-label="Account"
        title={guest ? 'Guest — progress is saved in this browser only' : `Signed in as ${user?.email ?? user?.name}`}
        onClick={() => setOpen(!open)}>{initials}</button>
      {open && (
        <Menu phone={phone} close={() => setOpen(false)}>
          <div className="acct-who">
            <b>{guest ? 'Guest' : user?.name}</b>
            <span>{guest ? 'Progress is saved in this browser only' : user?.email ?? 'Signed in'}</span>
          </div>
          {guest ? (
            <>
              <button role="menuitem" className="acct-item" onClick={() => setGuest(false)}>
                {firebaseConfigured ? 'Sign in or create account' : 'Go to the sign-in page'}
              </button>
              {!firebaseConfigured && <p className="acct-note">Accounts need Firebase — see the README.</p>}
            </>
          ) : (
            <>
              <button role="menuitem" className="acct-item" onClick={() => { setOpen(false); nav('/account') }}>Settings</button>
              <button role="menuitem" className="acct-item" onClick={() => { setOpen(false); nav('/account/purchases') }}>My purchases</button>
              <button role="menuitem" className="acct-item" onClick={() => { setOpen(false); be?.signOut().then(() => nav('/login')) }}>Sign out</button>
            </>
          )}
          <InstallItem done={() => setOpen(false)} />
        </Menu>
      )}
    </div>
  )
}

/** Header exam switcher: the exam the site is focused on, with a dot for what access it has (bought / trial / free preview). */
function ExamSwitcher() {
  const focus = useFocus(), active = useActiveExam(), owned = useOwnedExams()
  const { index, access, setActive } = useApp()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const phone = usePhone()
  useDismiss(open, () => setOpen(false), box, !phone)
  if (!active) return null
  const tax = index?.taxonomy
  const status = (e: string) => owned.includes(e) ? 'Unlocked' : access && onTrial(access) ? `Trial · ${trialDaysLeft(access)}d left` : 'Free preview'
  const dot = (e: string) => owned.includes(e) ? 'ok' : access && onTrial(access) ? 'trial' : 'free'
  return (
    <div className="acct" ref={box}>
      <button className="plan-badge" aria-haspopup="menu" aria-expanded={open} title="Switch exam" onClick={() => setOpen(!open)}>
        <span className={`dot ${dot(active)}`} /><span>{shortName(tax, active)}</span><span className="caret" aria-hidden="true">▾</span>
      </button>
      {open && (
        <Menu phone={phone} close={() => setOpen(false)}>
          <div className="acct-who"><b>Your exams</b><span>The whole site follows the exam you pick</span></div>
          {focus.map((e) => (
            <div key={e} className={`sw-row${e === active ? ' on' : ''}`}>
              <button role="menuitemradio" aria-checked={e === active} className={`acct-item sw-item${e === active ? ' on' : ''}`} onClick={() => { setActive(e); setOpen(false); nav('/') }}>
                <span className={`dot ${dot(e)}`} /><span className="sw-name">{tax?.exams[e] ?? e}</span><span className="sw-st">{status(e)}</span>
              </button>
              <Link role="menuitem" className="sw-details" to={`/exams/${e}`} onClick={() => setOpen(false)} aria-label={`${tax?.exams[e] ?? e}: syllabus, pattern and dates`}>Details</Link>
            </div>
          ))}
          <button role="menuitem" className="acct-item sw-more" onClick={() => { setOpen(false); nav('/exams') }}>+ Add or browse exams</button>
        </Menu>
      )}
    </div>
  )
}

/** No separate login page: a guest sees Log in / Sign up free right in the header; a real account gets the avatar menu. */
function AccountArea() {
  const { user } = useApp()
  if (user?.local && firebaseConfigured) {
    return (
      <div className="row" style={{ gap: 8, flexWrap: 'nowrap' }}>
        <Link className="btn sm" to="/login">Log in</Link>
        <Link className="btn primary sm hide-phone" to="/login?mode=signup">Sign up free</Link>
      </div>
    )
  }
  return <AccountMenu />
}

/** A signed-in account's status line: verify your email to start the trial, or how long the trial has left. */
function AccessBar() {
  const { user, access, be, recheckEmail } = useApp()
  const [msg, setMsg] = useState('')
  if (!user || user.local || !access) return null
  if (user.verified === false && !access.trialEndsAt)
    return (
      <div className="localbar">
        Verify your email to start your free {TRIAL_DAYS}-day trial of every exam. We sent a link to {user.email}.{' '}
        <button className="linkbtn" style={{ margin: 0 }} onClick={() => be?.sendVerification().then(() => setMsg('Sent again.'), (e) => setMsg(String(e?.message ?? e)))}>Resend</button>{' · '}
        <button className="linkbtn" style={{ margin: 0 }} onClick={() => recheckEmail().then(() => setMsg('Not verified yet.'))}>I've verified</button>{msg && <> · {msg}</>}
      </div>
    )
  if (!onTrial(access)) return <TrialEndedBar />
  const left = trialDaysLeft(access)
  return <div className="localbar">Free trial: full access to every exam · {left} day{left === 1 ? '' : 's'} left. <Link to="/exams" style={{ color: 'var(--accent)' }}>Keep an exam forever →</Link></div>
}

const ti = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true } as const
/** Phone navigation: the header has no room for the links, so the main destinations sit in a bottom tab bar (hidden on wider screens).
 *  Five tabs: Mock tests and Test series share "Tests" (a switch on top of both pages), and Exams is reached from the Home exam card and the exam switcher. */
function TabBar() {
  const { pathname } = useLocation()
  const inTests = pathname.startsWith('/mocks') || pathname.startsWith('/tests')
  // Mock tests and Test series share this tab: it returns to whichever of the two the student used last
  const inStudy = pathname.startsWith('/learn') || pathname.startsWith('/analysis')
  // Cheat sheets and Analysis share this tab: it returns to whichever of the two the student used last
  const studyTab: Tab = inStudy ? tabOf(pathname)! : studyHome() === '/analysis' ? 'analysis' : 'learn'
  const tabIdx = pathname === '/' ? 0 : inStudy ? 1 : pathname.startsWith('/practice') ? 2 : inTests ? 3 : pathname.startsWith('/dashboard') ? 4 : -1 // position of the open tab; -1 on pages that are not tabs
  const testsTab: Tab = inTests ? tabOf(pathname)! : testsHome() === '/tests' ? 'tests' : 'mocks'
  return (
    <nav className="tabbar" aria-label="Main">
      <span className="tab-ind" aria-hidden="true" data-hide={tabIdx < 0} style={{ '--i': Math.max(tabIdx, 0) } as React.CSSProperties} />
      <TabLink tab="" root="/" end><svg {...ti}><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z" /></svg><span>Home</span></TabLink>
      <TabLink tab={studyTab} root={inStudy ? (pathname.startsWith('/analysis') ? '/analysis' : '/learn') : studyHome()} className={inStudy ? 'active' : ''}><svg {...ti}><path d="M4 5h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v13h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4zM12 6v13" /></svg><span>Study</span><NewTag /></TabLink>
      <TabLink tab="practice" root="/practice"><svg {...ti}><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19zM14 7l3 3M4 20h5" /></svg><span>Practice</span></TabLink>
      <TabLink tab={testsTab} root={inTests ? (pathname.startsWith('/tests') ? '/tests' : '/mocks') : testsHome()} className={inTests ? 'active' : ''}><svg {...ti}><circle cx="12" cy="13.5" r="7" /><path d="m9.2 13.6 2 2 3.8-4M10 3h4" /></svg><span>Tests</span></TabLink>
      <TabLink tab="dashboard" root="/dashboard"><svg {...ti}><path d="M5 20V11M12 20V5M19 20v-7" /></svg><span>Progress</span></TabLink>
    </nav>
  )
}

/** Shown while the browser has no connection. Answers are already kept on this device and sent when it is back. */
function OfflineBar() {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false)
    window.addEventListener('online', on); window.addEventListener('offline', off)
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off) }
  }, [])
  return online ? null : <div className="localbar offline" role="status">You're offline. Pages you haven't opened yet won't load, and your answers are kept on this device and saved when you're back online.</div>
}

/** After the trial: a quiet reminder that the current exam is back on the free preview, unless it was bought. */
function TrialEndedBar() {
  const { access, index } = useApp()
  const exam = useActiveExam()
  if (!access || !access.trialEndsAt || !exam || access.exams.includes(exam)) return null
  return <div className="localbar">Your free trial has ended — {shortName(index?.taxonomy, exam)} is on the free preview. <Link to={`/exams/${exam}/unlock`} style={{ color: 'var(--accent)' }}>Unlock it →</Link></div>
}

function Shell() {
  const { user } = useApp()
  const { pathname } = useLocation()
  return (
    <UnlockGateProvider>
      <header className="app-top">
        <div className="app-top-in">
          <NavLink to="/" className="brand"><Logo /><span className="brand-name">Prep Vault</span></NavLink>
          <nav>
            <TabLink tab="" root="/" end>Home</TabLink>
            <TabLink tab="learn" root="/learn">Learn</TabLink>
            <TabLink tab="practice" root="/practice">Practice</TabLink>
            <TabLink tab="analysis" root="/analysis">Analysis<NewTag /></TabLink>
            <TabLink tab="mocks" root="/mocks">Mock tests</TabLink>
            <TabLink tab="tests" root="/tests">Test series</TabLink>
            <TabLink tab="exams" root="/exams">Exams</TabLink>
            <TabLink tab="dashboard" root="/dashboard">Dashboard</TabLink>
          </nav>
          <div className="app-top-act">
            <ExamSwitcher />
            <div className="act-group"><LangButton /><ThemeButton /></div>
            <AccountArea />
          </div>
        </div>
      </header>
      {user?.local && (firebaseConfigured
        ? <div className="localbar">Guest mode — progress is saved in this browser only. <button className="linkbtn" style={{ margin: 0 }} onClick={() => setGuest(false)}>Sign in to sync it across devices</button></div>
        : <div className="localbar">Local mode — Firebase isn't configured, so progress is saved in this browser only. See README to enable accounts.</div>)}
      <OfflineBar />
      <AccessBar />
      {pathname === '/' && <InstallBar />}
      <InstallHowTo />
      <UpsellModal />
      <ExamPicker />
      <main className="app-body"><ErrorBoundary resetKey={pathname}><Suspense fallback={<Loading />}><Outlet /></Suspense></ErrorBoundary></main>
      <SiteFooter />
      <TabBar />
    </UnlockGateProvider>
  )
}
