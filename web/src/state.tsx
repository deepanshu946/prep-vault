import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { backend, migrateGuestData, type Backend } from './lib/data'
import { clearContentCache, loadIndex, setContentAuth } from './lib/content'
import { fetchAccess } from './lib/api'
import { NO_ACCESS } from './lib/paywall'
import { hasPractice, loadExamsCatalog, type ExamCatalogEntry } from './lib/exams'
import { foldStats } from './lib/stats'
import { clearSnaps, readSnap, reconcile, writeSnap } from './lib/snapshot'
import { todayCount } from './lib/goal'
import type { Access, Attempt, Bookmark, ContentIndex, MockSession, Note, User, UserData } from './lib/types'

interface App {
  be: Backend | null; user: User | null | undefined; data: UserData | null; index: ContentIndex | null; error: string
  /** Server-decided: bought exams + trial end. null until loaded for a signed-in user (guests: the free preview, NO_ACCESS). */
  access: Access | null
  /** Re-ask the server (after paying, or after the email got verified). `force` re-mints the ID token first. */
  refreshAccess(force?: boolean): Promise<boolean>
  /** "I've verified my email": re-reads the account, then refreshes access so the trial can start. */
  recheckEmail(): Promise<void>
  setTargets(t: string[]): void
  /** Pick which session of a multi-session exam you sit (JEE Main Jan/Apr): the countdown and plan follow it. */
  setSession(exam: string, key: string): void
  /** Set when the last answers just took today's count past the daily goal; Celebration shows it, then calls `clearCelebrate`. */
  celebrate: boolean
  /** A short confirmation at the bottom of the screen ('Bookmarked'), with an optional Undo. */
  toast: { id: number; msg: string; undo?: () => void } | null
  notify(msg: string, undo?: () => void): void
  dismissToast(): void
  clearCelebrate(): void
  /** Display name (shown on Home and receipts). */
  setName(n: string): void
  /** Daily question goal (0 clears it). */
  setGoal(n: number): void
  /** The exam the whole site is currently focused on (Home, Dashboard, Practice). Remembered per browser; see `useActiveExam`. */
  active: string | null
  setActive(e: string): void
  addAttempts(list: Attempt[]): void
  toggleBookmark(b: Bookmark): void
  /** Saves a private note / self-tags on a question (no text and no tags removes it). */
  saveNote(n: Note): void
  /** Updates state now; persists at most every 20 s with Firebase (flush=true writes now: start, section change, submit). */
  saveMock(m: MockSession, flush?: boolean): Promise<void>
  report(r: { qid: string; reason: string; text: string }): Promise<void>
}
const Ctx = createContext<App | null>(null)
export const useApp = () => useContext(Ctx)!

export function AppProvider({ children }: { children: ReactNode }) {
  const [be, setBe] = useState<Backend | null>(null)
  const [user, setUser] = useState<User | null | undefined>(undefined)
  const [data, setData] = useState<UserData | null>(null)
  const [index, setIndex] = useState<ContentIndex | null>(null)
  const [error, setError] = useState('')
  const [access, setAccess] = useState<Access | null>(null)
  const [celebrate, setCelebrate] = useState(false)
  const [toast, setToast] = useState<{ id: number; msg: string; undo?: () => void } | null>(null)
  const [active, setActiveState] = useState<string | null>(() => { try { return localStorage.getItem('qb-active-exam') } catch { return null } })
  const timers = useRef<Record<string, number>>({})
  // While a saved copy of the user's data is on screen and the real data is still loading: what they did meanwhile, merged in when it arrives.
  const stale = useRef({ on: false, added: [] as Attempt[], other: false })
  const pendingMocks = useRef<Record<string, MockSession>>({})
  const writeMock = (id: string) => {
    const m = pendingMocks.current[id]
    clearTimeout(timers.current[id]); delete timers.current[id]; delete pendingMocks.current[id]
    return m && persist(be?.saveMock(uid, m))
  }
  useEffect(() => {
    const hide = () => { if (document.visibilityState === 'hidden') Object.keys(pendingMocks.current).forEach(writeMock) }
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  })

  useEffect(() => {
    loadIndex().then(setIndex, (e) => setError(String(e.message ?? e)))
    let off = () => {}
    backend.then((b) => {
      setBe(b)
      off = b.onUser(async (u) => {
        setContentAuth(u && !u.local ? () => b.idToken() : null) // before anything loads: signed-in users read through the Worker, guests the public view
        // A returning visitor sees their last-known data at once and the real data replaces it as soon as it arrives (lib/snapshot.ts).
        const snap = u && !u.local ? readSnap(u.uid) : null
        clearSnaps(u && !u.local ? u.uid : undefined) // nobody else's progress stays in this browser after a sign-out or account switch
        stale.current = { on: !!snap, added: [], other: false }
        setUser(u); setData(snap?.data ?? null); setAccess(u?.local ? NO_ACCESS : snap?.access ?? null) // a guest has no purchases and no trial: the free preview
        if (u) {
          // Not awaited: a slow or failed token/access lookup must never hold up loading the user's own data below.
          if (!u.local) b.idToken().catch(() => null).then(fetchAccess).then((a) => setAccess(a ?? snap?.access ?? NO_ACCESS))
          try {
            await migrateGuestData(b, u.uid)
            const d = await b.load(u.uid)
            if (!d.profile.name || d.profile.name === 'Student') d.profile.name = u.name
            const s = stale.current
            stale.current = { on: false, added: [], other: false }
            setData((cur) => (snap && cur ? reconcile(d, cur, s.added, s.other) : d))
          } catch (e: any) { if (!snap) setError(`Could not load your progress: ${e.message ?? e}`) } // with a saved copy on screen a failed refresh is not worth an error page
        }
      })
    }, (e) => setError(`Backend failed to start: ${e.message ?? e}`))
    return () => off()
  }, [])

  // Keep the saved copy current (not while it is still the stale one: that would write the old data back).
  useEffect(() => {
    if (!user || user.local || !data || !access || stale.current.on) return
    const t = window.setTimeout(() => writeSnap(user.uid, data, access), 3000)
    return () => clearTimeout(t)
  }, [data, access, user])
  const edited = () => { if (stale.current.on) stale.current.other = true }
  const persist = (p: Promise<unknown> | undefined) => p?.catch((e) => setError(`Save failed: ${e.message ?? e}`))
  const uid = user?.uid ?? ''

  const app: App = {
    be, user, data, index, error, access, active, celebrate, clearCelebrate: () => setCelebrate(false),
    toast, notify: (msg, undo) => setToast({ id: Date.now(), msg, undo }), dismissToast: () => setToast(null),
    setActive(e) { setActiveState(e); try { localStorage.setItem('qb-active-exam', e) } catch { /* private mode: just won't persist */ } },
    async refreshAccess(force) {
      const a = await fetchAccess((await be?.idToken(force)) ?? null)
      if (!a) return false // keep what we had: a failed refresh must not downgrade a paying user to "locked"
      clearContentCache() // chapters already loaded were fetched under the old access (stubs); fetch them again
      setAccess(a)
      return true
    },
    async recheckEmail() {
      const u = await be?.reloadUser()
      if (u) { setUser(u); await app.refreshAccess(true) }
    },
    setTargets(targets) {
      if (!data) return
      edited()
      const profile = { ...data.profile, targets }
      setData({ ...data, profile }); persist(be?.saveProfile(uid, profile))
    },
    setSession(exam, key) {
      if (!data) return
      edited()
      const profile = { ...data.profile, sessions: { ...data.profile.sessions, [exam]: key } }
      setData({ ...data, profile }); persist(be?.saveProfile(uid, profile))
    },
    setName(n) {
      if (!data || !n.trim()) return
      edited()
      const profile = { ...data.profile, name: n.trim().slice(0, 60) }
      setData({ ...data, profile }); persist(be?.saveProfile(uid, profile))
    },
    setGoal(n) {
      if (!data) return
      edited()
      const profile = { ...data.profile, goal: Math.max(0, Math.min(Math.round(n) || 0, 500)) } // 0 = none: Firestore merges would keep an old value if the field were dropped
      setData({ ...data, profile }); persist(be?.saveProfile(uid, profile))
      app.notify(profile.goal ? `Daily goal set to ${profile.goal} questions` : 'Daily goal removed')
    },
    addAttempts(list) {
      if (stale.current.on) stale.current.added.push(...list)
      const goal = data?.profile.goal ?? 0, before = todayCount(data?.attempts ?? [])
      if (goal > 0 && before < goal && before + list.length >= goal) setCelebrate(true)
      setData((d) => d && { ...d, stats: foldStats(d.stats, list), attempts: [...d.attempts, ...list] }); persist(be?.addAttempts(uid, list))
    },
    toggleBookmark(b) {
      const apply = (on: boolean) => {
        edited()
        setData((d) => d && { ...d, bookmarks: d.bookmarks.filter((x) => x.qid !== b.qid).concat(on ? [b] : []) })
        persist(be?.setBookmark(uid, b, on))
      }
      const on = !data?.bookmarks.some((x) => x.qid === b.qid)
      apply(on)
      app.notify(on ? 'Bookmarked' : 'Bookmark removed', on ? undefined : () => apply(true)) // Undo puts it back
    },
    saveNote(n) {
      edited()
      setData((d) => d && { ...d, notes: (d.notes ?? []).filter((x) => x.qid !== n.qid).concat(n.note.trim() || n.tags.length ? [n] : []) })
      persist(be?.setNote(uid, n))
      app.notify('Saved')
    },
    saveMock(m, flush) {
      edited()
      setData((d) => d && { ...d, mocks: d.mocks.filter((x) => x.id !== m.id).concat([m]) })
      pendingMocks.current[m.id] = m
      if (flush) return (writeMock(m.id) ?? Promise.resolve()) as Promise<void>
      timers.current[m.id] ??= window.setTimeout(() => writeMock(m.id), be?.mode === 'firebase' ? 20000 : 800)
      return Promise.resolve()
    },
    async report(r) { await be?.report(uid, r) },
  }
  return <Ctx.Provider value={app}>{children}</Ctx.Provider>
}

/** The exams Practice and Mocks show: the student's focus exams (bought + picked), or every exam until they pick one. */
export function useTargets() {
  const { index } = useApp()
  const focus = useFocus()
  return focus.length ? focus : Object.keys(index?.taxonomy.exams ?? {}).filter((e) => hasPractice(index, e))
}

/** What the viewer may open. Until the server answers it is the free preview. */
export const useAccess = () => useApp().access ?? NO_ACCESS
/** Exams the user has bought (full access). Empty for guests and for anyone who only has the trial. */
export const useOwnedExams = () => useAccess().exams

/** The student's exams: the ones they bought, then the ones they picked (during the trial, or alongside a purchase). Empty until they pick. */
export function useFocus() {
  const { data, index } = useApp()
  const owned = useOwnedExams()
  const known = index?.taxonomy.exams ?? {}
  return [...new Set([...owned, ...(data?.profile.targets ?? [])])].filter((e) => e in known)
}
/** The one focus exam shown right now: the remembered choice if it is still a focus exam, else the first. null = nothing picked. */
export function useActiveExam() {
  const { active } = useApp()
  const focus = useFocus()
  return active && focus.includes(active) ? active : focus[0] ?? null
}

/** Exams the student follows that have no practice yet (catalog-only: dates, syllabus, countdown). They never reach Practice or Mocks. */
export function useFollowed() {
  const { data, index } = useApp()
  const known = index?.taxonomy.exams ?? {}
  return (data?.profile.targets ?? []).filter((e) => !(e in known))
}
/** The exam Home and the header switcher are about: like useActiveExam, but a followed (dates-only) exam can be picked too. */
export function useHomeExam() {
  const { active } = useApp()
  const focus = useFocus(), followed = useFollowed()
  if (active && (focus.includes(active) || followed.includes(active))) return active
  return focus[0] ?? followed[0] ?? null
}
/** True when the student has picked nothing at all: the exam picker opens over the site. */
export const useNeedsPick = () => useFocus().length + useFollowed().length === 0

let catalogCache: ExamCatalogEntry[] | null = null
/** Every exam we track (78, including dates-only ones). Loaded once and kept. */
export function useCatalog() {
  const [cat, setCat] = useState(catalogCache)
  useEffect(() => { if (!catalogCache) loadExamsCatalog().then((c) => { catalogCache = c.exams; setCat(c.exams) }, () => {}) }, [])
  return cat
}
/** A display name for any exam id, practice or catalog-only. */
export function useExamName() {
  const { index } = useApp()
  const cat = useCatalog()
  return (e: string) => index?.taxonomy.exams[e] ?? cat?.find((x) => x.id === e)?.name ?? e.replace(/_/g, ' ').toUpperCase()
}
