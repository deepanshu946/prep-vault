import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { backend, migrateGuestData, type Backend } from './lib/data'
import { clearContentCache, loadIndex, setContentAuth } from './lib/content'
import { fetchAccess } from './lib/api'
import { NO_ACCESS } from './lib/paywall'
import { hasPractice } from './lib/exams'
import { foldStats } from './lib/stats'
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
        setUser(u); setData(null); setAccess(u?.local ? NO_ACCESS : null) // a guest has no purchases and no trial: the free preview
        if (u) {
          // Not awaited: a slow or failed token/access lookup must never hold up loading the user's own data below.
          if (!u.local) b.idToken().catch(() => null).then(fetchAccess).then((a) => setAccess(a ?? NO_ACCESS))
          try {
            await migrateGuestData(b, u.uid)
            const d = await b.load(u.uid)
            if (!d.profile.name || d.profile.name === 'Student') d.profile.name = u.name
            setData(d)
          } catch (e: any) { setError(`Could not load your progress: ${e.message ?? e}`) }
        }
      })
    }, (e) => setError(`Backend failed to start: ${e.message ?? e}`))
    return () => off()
  }, [])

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
      const profile = { ...data.profile, targets }
      setData({ ...data, profile }); persist(be?.saveProfile(uid, profile))
    },
    setName(n) {
      if (!data || !n.trim()) return
      const profile = { ...data.profile, name: n.trim().slice(0, 60) }
      setData({ ...data, profile }); persist(be?.saveProfile(uid, profile))
    },
    setGoal(n) {
      if (!data) return
      const profile = { ...data.profile, goal: Math.max(0, Math.min(Math.round(n) || 0, 500)) } // 0 = none: Firestore merges would keep an old value if the field were dropped
      setData({ ...data, profile }); persist(be?.saveProfile(uid, profile))
      app.notify(profile.goal ? `Daily goal set to ${profile.goal} questions` : 'Daily goal removed')
    },
    addAttempts(list) {
      const goal = data?.profile.goal ?? 0, before = todayCount(data?.attempts ?? [])
      if (goal > 0 && before < goal && before + list.length >= goal) setCelebrate(true)
      setData((d) => d && { ...d, stats: foldStats(d.stats, list), attempts: [...d.attempts, ...list] }); persist(be?.addAttempts(uid, list))
    },
    toggleBookmark(b) {
      const apply = (on: boolean) => {
        setData((d) => d && { ...d, bookmarks: d.bookmarks.filter((x) => x.qid !== b.qid).concat(on ? [b] : []) })
        persist(be?.setBookmark(uid, b, on))
      }
      const on = !data?.bookmarks.some((x) => x.qid === b.qid)
      apply(on)
      app.notify(on ? 'Bookmarked' : 'Bookmark removed', on ? undefined : () => apply(true)) // Undo puts it back
    },
    saveNote(n) {
      setData((d) => d && { ...d, notes: (d.notes ?? []).filter((x) => x.qid !== n.qid).concat(n.note.trim() || n.tags.length ? [n] : []) })
      persist(be?.setNote(uid, n))
      app.notify('Saved')
    },
    saveMock(m, flush) {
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
