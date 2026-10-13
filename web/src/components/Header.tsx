import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { useApp, useExamName, useFocus, useFollowed, useHomeExam, useOwnedExams } from '../state'
import { firebaseConfigured } from '../lib/data'
import { onTrial, trialDaysLeft } from '../lib/paywall'
import { isHindi, setHindi } from '../lib/translate'
import { usePhone } from '../lib/viewport'
import { Logo, shortName } from './ui'
import { InstallItem } from './InstallPrompt'
import { ThemePicker, useThemeChoice } from './ThemePicker'
import { SEARCH_KEY, openSearch } from './SiteSearch'
import { openPicker } from './ExamPicker'
import { THEMES } from '../lib/theme'

const si = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true } as const
export const NAV_ICON = {
  home: <svg {...si}><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z" /></svg>,
  practice: <svg {...si}><path d="M5 4h11l3 3v13H5zM9 11h6M9 15h6" /></svg>,
  mocks: <svg {...si}><circle cx="12" cy="13" r="7" /><path d="M12 9v4l2.5 2M9.5 3h5" /></svg>,
  tests: <svg {...si}><path d="M9 3h6l1 3h3v14H5V6h3zM9 12l2 2 4-4" /></svg>,
  exams: <svg {...si}><path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" /></svg>,
  dash: <svg {...si}><path d="M5 20V11M12 20V5M19 20v-7" /></svg>,
}
const MI = {
  settings: <svg {...si}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></svg>,
  receipt: <svg {...si}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" /></svg>,
  bm: <svg {...si}><path d="M6 3h12v18l-6-4-6 4z" /></svg>,
  help: <svg {...si}><circle cx="12" cy="12" r="9" /><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2.2-2.4 3.7M12 17.3h.01" /></svg>,
  out: <svg {...si}><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" /></svg>,
  search: <svg {...si}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>,
  plus: <svg {...si}><path d="M12 5v14M5 12h14" /></svg>,
}

/** Closes a header dropdown on an outside press or Escape. Phones show the menu as a bottom sheet whose backdrop closes it, so only desktop needs this. */
function useDismiss(open: boolean, close: () => void, box: React.RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    const onDown = (e: PointerEvent) => { if (active && !box.current?.contains(e.target as Node)) close() }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open, active])
}

/** A header menu: a popover under its button on desktop, a bottom sheet with a backdrop on phones (portalled out of the frosted header). */
function Menu({ phone, close, children, wide }: { phone: boolean; close: () => void; children: ReactNode; wide?: boolean }) {
  const menu = <div className={`acct-menu${phone ? ' as-sheet' : ''}${wide ? ' wide' : ''}`} role="menu">{children}</div>
  return phone ? createPortal(<><div className="sheet-back" onClick={close} />{menu}</>, document.body) : menu
}

/** Theme menu (desktop): the six choices as cards. On phones the same picker sits in the account sheet. */
function ThemeMenu() {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const choice = useThemeChoice()
  useDismiss(open, () => setOpen(false), box, true)
  const t = THEMES.find((x) => x.id === choice)
  return (
    <div className="acct hide-phone" ref={box}>
      <button className="iconbtn" aria-haspopup="menu" aria-expanded={open} aria-label="Theme" title={`Theme: ${t?.name ?? 'Match device'}`} onClick={() => setOpen(!open)}>
        <span className="theme-now" style={{ '--a': t?.swatch[0] ?? '#FFFFFF', '--b': t?.swatch[1] ?? '#161922' } as React.CSSProperties} />
      </button>
      {open && <Menu phone={false} close={() => setOpen(false)} wide><div className="acct-who"><b>Theme</b><span>Saved in this browser</span></div><ThemePicker onPick={() => setOpen(false)} /></Menu>}
    </div>
  )
}

/** English / Hindi. Hindi is Google Translate over the whole page, so some questions will read awkwardly. */
function LangButton() {
  const [hi, setHi] = useState(isHindi)
  return (
    <button className="iconbtn notranslate lang-btn" translate="no" aria-label={hi ? 'Switch to English' : 'हिन्दी में देखें (Hindi, machine-translated)'}
      title={hi ? 'Show in English' : 'हिन्दी: machine-translated, some questions may read awkwardly'} onClick={() => { setHindi(!hi); setHi(!hi) }}>
      {hi ? 'EN' : 'हि'}
    </button>
  )
}

/** Where switching exams should land you: the same kind of page, now about the new exam. */
function pathFor(pathname: string, e: string, practice: boolean) {
  if (!practice) return pathname.startsWith('/exams/') ? `/exams/${e}` : '/'
  if (pathname.startsWith('/practice')) return `/practice/${e}`
  if (pathname.startsWith('/exams/')) return `/exams/${e}`
  if (['/dashboard', '/mocks', '/tests'].includes(pathname)) return pathname
  return '/'
}

/** Header exam switcher: your exams with what access each has, the ones you follow for dates, and "Add exams". */
function ExamSwitcher() {
  const focus = useFocus(), followed = useFollowed(), cur = useHomeExam(), owned = useOwnedExams()
  const { index, access, setActive } = useApp()
  const name = useExamName()
  const nav = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const phone = usePhone()
  useDismiss(open, () => setOpen(false), box, !phone)
  if (!cur || !index) return null
  const tax = index.taxonomy
  const trial = !!access && onTrial(access)
  const status = (e: string) => owned.includes(e) ? ['ok', 'Unlocked'] : trial ? ['trial', `Trial · ${trialDaysLeft(access!)}d`] : ['free', 'Free preview']
  const label = tax.exams[cur] ? shortName(tax, cur) : name(cur)
  const pick = (e: string, practice: boolean) => { setActive(e); setOpen(false); nav(pathFor(pathname, e, practice)) }
  return (
    <div className="acct" ref={box}>
      <button className="xsw" aria-haspopup="menu" aria-expanded={open} title="Switch exam" onClick={() => setOpen(!open)}>
        <span className="bub sm on" aria-hidden="true" /><span className="xsw-name">{label}</span>
        <svg className="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </button>
      {open && (
        <Menu phone={phone} close={() => setOpen(false)} wide>
          <div className="acct-who"><b>Your exams</b><span>Home, Practice, Mocks and the Dashboard follow the exam you pick</span></div>
          {focus.map((e) => {
            const [tone, st] = status(e)
            return (
              <button key={e} role="menuitemradio" aria-checked={e === cur} className={`acct-item sw-item${e === cur ? ' on' : ''}`} onClick={() => pick(e, true)}>
                <span className={`bub sm${e === cur ? ' on' : ''}`} aria-hidden="true" /><span className="sw-name">{tax.exams[e]}</span><span className={`sw-st t-${tone}`}>{st}</span>
              </button>
            )
          })}
          {followed.length > 0 && <div className="acct-sub">Following for dates</div>}
          {followed.map((e) => (
            <button key={e} role="menuitemradio" aria-checked={e === cur} className={`acct-item sw-item${e === cur ? ' on' : ''}`} onClick={() => pick(e, false)}>
              <span className={`bub sm${e === cur ? ' on' : ''}`} aria-hidden="true" /><span className="sw-name">{name(e)}</span><span className="sw-st">Dates only</span>
            </button>
          ))}
          <button role="menuitem" className="acct-item sw-more" onClick={() => { setOpen(false); openPicker() }}>{MI.plus}Add or remove exams</button>
        </Menu>
      )}
    </div>
  )
}

/** Avatar menu: who you are and your plan, the account pages, theme (phones), install, and sign out (or sign in, for a guest). */
function AccountMenu() {
  const { user, be, access } = useApp()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const phone = usePhone()
  const guest = !!user?.local
  const initials = (user?.name ?? '?').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const owned = access?.exams.length ?? 0
  const plan = guest ? 'Guest · saved in this browser' : owned ? `${owned} exam${owned === 1 ? '' : 's'} unlocked` : access && onTrial(access) ? `Free trial · ${trialDaysLeft(access)} day${trialDaysLeft(access) === 1 ? '' : 's'} left` : 'Free preview'
  useDismiss(open, () => setOpen(false), box, !phone)
  const go = (to: string) => { setOpen(false); nav(to) }
  return (
    <div className="acct" ref={box}>
      <button className="avatar" aria-haspopup="menu" aria-expanded={open} aria-label="Account menu"
        title={guest ? 'Guest: progress is saved in this browser only' : `Signed in as ${user?.email ?? user?.name}`} onClick={() => setOpen(!open)}>{guest ? <svg {...si}><circle cx="12" cy="8.5" r="3.6" /><path d="M5 20c1.2-3.6 4-5.4 7-5.4s5.8 1.8 7 5.4" /></svg> : initials}</button>
      {open && (
        <Menu phone={phone} close={() => setOpen(false)}>
          <div className="acct-card">
            <span className="acct-av">{guest ? '?' : initials}</span>
            <div><b>{guest ? 'Guest' : user?.name}</b><span>{guest ? 'Not signed in' : user?.email ?? 'Signed in'}</span></div>
          </div>
          <div className={`acct-plan${owned ? ' ok' : ''}`}>{plan}</div>
          {guest ? (
            <div className="acct-cta">
              {firebaseConfigured
                ? <><button className="btn primary" onClick={() => { setOpen(false); nav('/login?mode=signup') }}>Create free account</button><button className="btn" onClick={() => { setOpen(false); nav('/login') }}>Log in</button></>
                : <p className="acct-note">Accounts need Firebase configured (see the README). Progress stays in this browser.</p>}
            </div>
          ) : (
            <>
              <button role="menuitem" className="acct-item" onClick={() => go('/account')}>{MI.settings}Settings</button>
              <button role="menuitem" className="acct-item" onClick={() => go('/account/purchases')}>{MI.receipt}My purchases</button>
            </>
          )}
          <button role="menuitem" className="acct-item" onClick={() => go('/bookmarks')}>{MI.bm}Bookmarks</button>
          <button role="menuitem" className="acct-item" onClick={() => go('/faq')}>{MI.help}Help and FAQ</button>
          <InstallItem done={() => setOpen(false)} />
          {phone && <div className="acct-theme"><span>Theme</span><ThemePicker compact /></div>}
          {!guest && <button role="menuitem" className="acct-item danger" onClick={() => { setOpen(false); be?.signOut().then(() => nav('/login')) }}>{MI.out}Sign out</button>}
        </Menu>
      )}
    </div>
  )
}

export function SiteHeader() {
  const { user } = useApp()
  const guestSignin = !!user?.local && firebaseConfigured
  return (
    <header className="app-top">
      <div className="app-top-in">
        <NavLink to="/" className="brand" aria-label="Prep Vault home"><Logo /><span className="brand-name">Prep Vault</span></NavLink>
        <nav className="navrail" aria-label="Main">
          <NavLink to="/" end>{NAV_ICON.home}<span>Home</span></NavLink>
          <NavLink to="/practice">{NAV_ICON.practice}<span>Practice</span></NavLink>
          <NavLink to="/mocks">{NAV_ICON.mocks}<span>Mock tests</span></NavLink>
          <NavLink to="/tests">{NAV_ICON.tests}<span>Test series</span></NavLink>
          <NavLink to="/exams">{NAV_ICON.exams}<span>Exams</span></NavLink>
          <NavLink to="/dashboard">{NAV_ICON.dash}<span>Dashboard</span></NavLink>
        </nav>
        <div className="app-top-act">
          <button className="search-trigger" onClick={() => openSearch()} aria-label={`Search (${SEARCH_KEY})`}>{MI.search}<span>Search</span><kbd>{SEARCH_KEY}</kbd></button>
          <LangButton />
          <ThemeMenu />
          <ExamSwitcher />
          {guestSignin && <Link className="btn primary sm hide-phone" to="/login?mode=signup">Sign up free</Link>}
          <AccountMenu />
        </div>
      </div>
    </header>
  )
}
