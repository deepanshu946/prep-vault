import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { backend, migrateGuestData, type Backend } from './lib/data'
import { loadIndex } from './lib/content'
import { foldStats } from './lib/stats'
import type { Attempt, Bookmark, ContentIndex, MockSession, User, UserData } from './lib/types'

interface App {
  be: Backend | null; user: User | null | undefined; data: UserData | null; index: ContentIndex | null; error: string
  setTargets(t: string[]): void
  /** Dummy purchase for now: grants the exam and persists exactly like any other profile field. A real payment
   * webhook will call the same `saveProfile` path once it exists — nothing downstream needs to change. */
  buyExam(exam: string): void
  addAttempts(list: Attempt[]): void
  toggleBookmark(b: Bookmark): void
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
        setUser(u); setData(null)
        if (u) {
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
    be, user, data, index, error,
    setTargets(targets) {
      if (!data) return
      const profile = { ...data.profile, targets }
      setData({ ...data, profile }); persist(be?.saveProfile(uid, profile))
    },
    buyExam(exam) {
      if (!data) return
      const entitlements = [...new Set([...(data.profile.entitlements ?? []), exam])]
      const profile = { ...data.profile, entitlements }
      setData({ ...data, profile }); persist(be?.saveProfile(uid, profile))
    },
    addAttempts(list) {
      setData((d) => d && { ...d, stats: foldStats(d.stats, list), attempts: [...d.attempts, ...list] }); persist(be?.addAttempts(uid, list))
    },
    toggleBookmark(b) {
      const on = !data?.bookmarks.some((x) => x.qid === b.qid)
      setData((d) => d && { ...d, bookmarks: d.bookmarks.filter((x) => x.qid !== b.qid).concat(on ? [b] : []) })
      persist(be?.setBookmark(uid, b, on))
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

/** Target exams, or all exams when none picked. */
export function useTargets() {
  const { data, index } = useApp()
  const t = data?.profile.targets ?? []
  return t.length ? t : Object.keys(index?.taxonomy.exams ?? {})
}

/** Exams the user has bought (full access). Empty for a brand new user — everyone starts on the free preview. */
export function useOwnedExams() {
  const { data } = useApp()
  return data?.profile.entitlements ?? []
}
