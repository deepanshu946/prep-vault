import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { backend, type Backend } from './lib/data'
import { loadIndex } from './lib/content'
import type { Attempt, Bookmark, ContentIndex, MockSession, User, UserData } from './lib/types'

interface App {
  be: Backend | null; user: User | null | undefined; data: UserData | null; index: ContentIndex | null; error: string
  setTargets(t: string[]): void
  addAttempts(list: Attempt[]): void
  toggleBookmark(b: Bookmark): void
  /** Updates state now; persists debounced (flush=true writes immediately). */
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

  useEffect(() => {
    loadIndex().then(setIndex, (e) => setError(String(e.message ?? e)))
    let off = () => {}
    backend.then((b) => {
      setBe(b)
      off = b.onUser(async (u) => {
        setUser(u); setData(null)
        if (u) {
          try {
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
    addAttempts(list) {
      setData((d) => d && { ...d, attempts: [...d.attempts, ...list] }); persist(be?.addAttempts(uid, list))
    },
    toggleBookmark(b) {
      const on = !data?.bookmarks.some((x) => x.qid === b.qid)
      setData((d) => d && { ...d, bookmarks: d.bookmarks.filter((x) => x.qid !== b.qid).concat(on ? [b] : []) })
      persist(be?.setBookmark(uid, b, on))
    },
    saveMock(m, flush) {
      setData((d) => d && { ...d, mocks: d.mocks.filter((x) => x.id !== m.id).concat([m]) })
      clearTimeout(timers.current[m.id])
      if (flush) return persist(be?.saveMock(uid, m)) as Promise<void>
      timers.current[m.id] = window.setTimeout(() => persist(be?.saveMock(uid, m)), 800)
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
