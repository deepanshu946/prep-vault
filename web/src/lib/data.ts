/**
 * The only module that knows where user data lives.
 * Firebase (Auth + Firestore) when VITE_FIREBASE_* env vars are set, otherwise "local mode":
 * a fake signed-in user and everything in localStorage. Both implement `Backend` and use the same layout:
 * profile + stats summary, attempts as compact strings grouped by month, bookmarks, mocks.
 */
import { foldStats } from './stats'
import { isIosStandalone } from './install'
import type { Attempt, Bookmark, MockSession, Note, Profile, Stats, User, UserData } from './types'

export interface Backend {
  mode: 'local' | 'firebase'
  onUser(cb: (u: User | null) => void): () => void
  signInGoogle(): Promise<void>
  signInEmail(email: string, password: string): Promise<void>
  signUpEmail(name: string, email: string, password: string): Promise<void>
  resetPassword(email: string): Promise<void>
  /** Firebase ID token for the server API (null in local mode). `force` re-mints it, e.g. after the email got verified. */
  idToken(force?: boolean): Promise<string | null>
  sendVerification(): Promise<void>
  /** Re-reads the account from Firebase (did they click the verification link yet?). */
  reloadUser(): Promise<User | null>
  signOut(): Promise<void>
  load(uid: string): Promise<UserData>
  saveProfile(uid: string, p: Profile): Promise<void>
  /** Wipes this user's attempts, bookmarks, mocks, stats and goal. Keeps the login, name and exam picks (and purchases, which live on the server). */
  deleteMyData(uid: string, keep: Profile): Promise<void>
  addAttempts(uid: string, list: Attempt[]): Promise<void>
  setBookmark(uid: string, b: Bookmark, on: boolean): Promise<void>
  saveMock(uid: string, m: MockSession): Promise<void>
  /** Saves a note/tags on a question; a note with no text and no tags removes it. */
  setNote(uid: string, n: Note): Promise<void>
  report(uid: string, r: { qid: string; reason: string; text: string }): Promise<void>
  /** Admin only (firestore.rules): every user report, and marking one handled. Local mode has none. */
  listReports(): Promise<StoredReport[]>
  setReportResolved(id: string, resolved: boolean): Promise<void>
}
export interface StoredReport { id: string; qid: string; reason: string; text: string; uid: string; at: number; resolved?: boolean }

const env = import.meta.env
const config = {
  apiKey: env.VITE_FIREBASE_API_KEY, authDomain: env.VITE_FIREBASE_AUTH_DOMAIN, projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET, messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID, appId: env.VITE_FIREBASE_APP_ID,
}
const emptyStats = (): Stats => ({ sub: {}, days: [] })
const emptyData = (name: string): UserData => ({ profile: { name, targets: [] }, stats: emptyStats(), attempts: [], bookmarks: [], mocks: [], notes: [] })

// One attempt = one string "qid|ok|ms|at|mode|file|subject/chapter/subtopic|exam,exam" (Firestore can't nest arrays).
// ponytail: a month doc holds ~9k of these before Firestore's 1 MB limit; split months into parts if anyone gets close.
export const encodeAttempt = (a: Attempt) =>
  [a.qid, a.ok ? 1 : 0, Math.round(a.ms), a.at, a.mode === 'mock' ? 'm' : 'p', a.file, `${a.subject}/${a.chapter}/${a.subtopic}`, a.exams.join(',')].join('|')
export function decodeAttempt(s: string): Attempt {
  const [qid, ok, ms, at, mode, file, tag, exams] = s.split('|'), [subject, chapter, subtopic] = tag.split('/')
  return { qid, ok: ok === '1', ms: +ms, at: +at, mode: mode === 'm' ? 'mock' : 'practice', file, subject, chapter, subtopic, exams: exams ? exams.split(',') : [] }
}
export const monthOf = (at: number) => new Date(at).toLocaleDateString('en-CA').slice(0, 7) // YYYY-MM, local time
const byMonth = (list: Attempt[]) => {
  const m: Record<string, string[]> = {}
  for (const a of list) (m[monthOf(a.at)] ??= []).push(encodeAttempt(a))
  return m
}

/**
 * Queues items and hands them to `flush` in one go: every `max` items, `ms` after the first queued item, or on flush().
 * Failed items are re-queued. `onChange` gets every item not yet confirmed (queued + in flight), for crash-safe mirroring.
 */
export function makeBuffer<T>(flush: (items: T[]) => Promise<void>, max = 10, ms = 30000, onChange?: (unsaved: T[]) => void) {
  let q: T[] = [], timer: ReturnType<typeof setTimeout> | undefined
  const inflight = new Set<T[]>()
  const changed = () => onChange?.([...inflight].flat().concat(q))
  const run = async () => {
    clearTimeout(timer); timer = undefined
    const items = q; q = []
    if (!items.length) return
    inflight.add(items)
    try { await flush(items) } catch (e) { q = items.concat(q); timer ??= setTimeout(() => run().catch(() => {}), ms); throw e } finally { inflight.delete(items); changed() }
  }
  return {
    add(items: T[]) {
      q.push(...items); changed()
      if (q.length >= max) return run()
      timer ??= setTimeout(() => run().catch((e) => console.error('Saving attempts failed, will retry', e)), ms)
      return Promise.resolve()
    },
    flush: run,
    get size() { return q.length },
  }
}
// Firestore rejects `undefined`; JSON round-trip drops it.
const clean = <T,>(o: T): T => JSON.parse(JSON.stringify(o))

// ---------------- local mode ----------------
export function localBackend(): Backend {
  const user: User = { uid: 'local', name: 'Local user', local: true }
  // qb:{uid} = {profile, stats, bookmarks, mocks}; qb:{uid}:m:{YYYY-MM} = encoded attempts of that month
  type Doc = Omit<UserData, 'attempts'>
  const key = (uid: string) => `qb:${uid}`, mkey = (uid: string, m: string) => `${key(uid)}:m:${m}`
  const get = (k: string, dflt: any) => { try { return JSON.parse(localStorage.getItem(k) ?? 'null') ?? dflt } catch { return dflt } }
  const set = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { console.error('localStorage write failed', e) } }
  const read = (uid: string): Doc => { const { attempts: _, ...d } = emptyData(user.name); return { ...d, ...get(key(uid), {}) } }
  const write = (uid: string, f: (d: Doc) => void) => { const d = read(uid); f(d); set(key(uid), d) }
  const addAttempts = async (uid: string, list: Attempt[]) => {
    for (const [m, xs] of Object.entries(byMonth(list))) set(mkey(uid, m), get(mkey(uid, m), []).concat(xs))
    write(uid, (d) => { d.stats = foldStats(d.stats, list) })
  }
  const unsupported = async () => { throw new Error('Sign-in needs Firebase. Add the VITE_FIREBASE_* values to web/.env (see README).') }
  return {
    mode: 'local',
    onUser(cb) { cb(user); return () => {} },
    signInGoogle: unsupported, signInEmail: unsupported, signUpEmail: unsupported, resetPassword: unsupported,
    async idToken() { return null }, async sendVerification() {}, async reloadUser() { return null },
    async signOut() {},
    async load(uid) {
      const old = get(key(uid), {}) as { attempts?: Attempt[] }
      if (old.attempts) { // one-time move from the old layout (one array of attempt objects)
        write(uid, (d) => { delete (d as any).attempts })
        await addAttempts(uid, old.attempts)
      }
      const months = Object.keys(localStorage).filter((k) => k.startsWith(mkey(uid, ''))).sort()
      return { ...read(uid), attempts: months.flatMap((k) => get(k, []).map(decodeAttempt)) }
    },
    async saveProfile(uid, p) { write(uid, (d) => { d.profile = p }) },
    async deleteMyData(uid, keep) {
      for (const k of Object.keys(localStorage)) if (k.startsWith(mkey(uid, ''))) localStorage.removeItem(k)
      const { attempts: _, ...d } = emptyData(keep.name)
      set(key(uid), { ...d, profile: { name: keep.name, targets: keep.targets, ...(keep.sessions ? { sessions: keep.sessions } : {}) }, notes: [] })
    },
    addAttempts,
    async setBookmark(uid, b, on) { write(uid, (d) => { d.bookmarks = d.bookmarks.filter((x) => x.qid !== b.qid).concat(on ? [b] : []) }) },
    async saveMock(uid, m) { write(uid, (d) => { d.mocks = d.mocks.filter((x) => x.id !== m.id).concat([clean(m)]) }) },
    async setNote(uid, n) { write(uid, (d) => { d.notes = (d.notes ?? []).filter((x) => x.qid !== n.qid).concat(n.note.trim() || n.tags.length ? [clean(n)] : []) }) },
    async report(uid, r) { write(uid, (d) => { ((d as any).reports ??= []).push({ ...r, at: Date.now() }) }) },
    async listReports() { return [] },
    async setReportResolved() {},
  }
}

// ---------------- Firebase ----------------
// Layout: users/{uid} = Profile + stats; users/{uid}/months/{YYYY-MM} = {a: encoded attempts}; users/{uid}/bookmarks/{qid};
// users/{uid}/mocks/{id}; reports/{auto}. Attempts are buffered: one batch (month doc + stats) per 10 answers / 30 s / tab hidden / sign-out.
export async function firebaseBackend(): Promise<Backend> {
  const [{ initializeApp }, A, F] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')])
  const app = initializeApp(config)
  const auth = A.getAuth(app), db = F.getFirestore(app)
  const toUser = (u: import('firebase/auth').User): User => ({ uid: u.uid, name: u.displayName || u.email?.split('@')[0] || 'Student', email: u.email ?? undefined, verified: u.emailVerified, password: u.providerData.some((p) => p.providerId === 'password') })
  const col = (uid: string, name: string) => F.collection(db, 'users', uid, name)
  const all = async <T,>(uid: string, name: string) => (await F.getDocs(col(uid, name))).docs.map((d) => d.data() as T)
  // Unsaved answers are mirrored to localStorage, so a crash or killed tab loses nothing: they are re-sent at the next sign-in.
  // ponytail: if the tab dies after the server saved a batch but before it confirmed, that batch's stats count twice (months dedupe).
  let bufUid = ''
  const pendingKey = (uid: string) => `qb:pending:${uid}`
  const buf = makeBuffer<Attempt>(async (list) => {
    const b = F.writeBatch(db), delta = foldStats(emptyStats(), list), inc = F.increment
    for (const [m, xs] of Object.entries(byMonth(list))) b.set(F.doc(col(bufUid, 'months'), m), { a: F.arrayUnion(...xs) }, { merge: true })
    const sub = Object.fromEntries(Object.entries(delta.sub).map(([k, c]) => [k, { n: inc(c.n), correct: inc(c.correct), ms: inc(c.ms) }]))
    b.set(F.doc(db, 'users', bufUid), { stats: { sub, days: F.arrayUnion(...delta.days) } }, { merge: true })
    await b.commit()
  }, 10, 30000, (unsaved) => {
    try { if (unsaved.length) localStorage.setItem(pendingKey(bufUid), JSON.stringify(unsaved)); else localStorage.removeItem(pendingKey(bufUid)) } catch {}
  })
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') buf.flush().catch((e) => console.error('Saving attempts failed, will retry', e))
  })
  return {
    mode: 'firebase',
    onUser: (cb) => A.onAuthStateChanged(auth, (u) => cb(u ? toUser(u) : null)),
    // An iPhone home-screen app cannot complete a popup sign-in, so it goes through a full-page redirect and onUser picks the session up on return.
    async signInGoogle() {
      const g = new A.GoogleAuthProvider()
      if (!isIosStandalone()) return void await A.signInWithPopup(auth, g)
      // The page is about to be replaced, so setGuest(false) after sign-in never runs: a guest must leave guest mode now, or the app
      // comes back from Google on the local backend and drops the sign-in.
      try { localStorage.removeItem(GUEST) } catch {}
      await A.signInWithRedirect(auth, g)
    },
    async signInEmail(e, p) { await A.signInWithEmailAndPassword(auth, e, p) },
    async signUpEmail(name, e, p) {
      const c = await A.createUserWithEmailAndPassword(auth, e, p)
      await A.updateProfile(c.user, { displayName: name })
      await A.sendEmailVerification(c.user).catch((e) => console.error('Verification email failed', e)) // can be resent from the banner
    },
    resetPassword: (e) => A.sendPasswordResetEmail(auth, e),
    async idToken(force) { return (await auth.currentUser?.getIdToken(force)) ?? null },
    async sendVerification() { if (auth.currentUser) await A.sendEmailVerification(auth.currentUser) },
    async reloadUser() { if (!auth.currentUser) return null; await auth.currentUser.reload(); return toUser(auth.currentUser) },
    async signOut() { await buf.flush(); await A.signOut(auth) },
    async load(uid) {
      let pending: Attempt[] = []
      try { pending = JSON.parse(localStorage.getItem(pendingKey(uid)) ?? '[]') } catch {}
      if (pending.length) { // answers from a session that ended before they were saved
        if (bufUid && bufUid !== uid) await buf.flush()
        bufUid = uid
        await buf.add(pending).then(() => buf.flush()).catch((e) => console.error('Re-sending unsaved answers failed, will retry', e))
      }
      // Reads: 1 profile + 1 per month with activity + bookmarks + mocks.
      // ponytail: loads every month; load only recent ones (and use stats for older totals) once users have years of history.
      const [p, months, bookmarks, mocks, notes] = await Promise.all([
        F.getDoc(F.doc(db, 'users', uid)), all<{ a: string[] }>(uid, 'months'), all<Bookmark>(uid, 'bookmarks'), all<MockSession>(uid, 'mocks'), all<Note>(uid, 'notes'),
      ])
      const d = emptyData(auth.currentUser?.displayName ?? 'Student'), { stats, ...profile } = (p.data() ?? {}) as Profile & { stats?: Stats }
      const attempts = months.flatMap((m) => m.a.map(decodeAttempt)).sort((x, y) => x.at - y.at)
      return { profile: { ...d.profile, ...profile }, stats: { ...d.stats, ...stats }, attempts, bookmarks, mocks, notes }
    },
    saveProfile: (uid, p) => F.setDoc(F.doc(db, 'users', uid), clean(p), { merge: true }),
    async deleteMyData(uid, keep) {
      await buf.flush().catch(() => {}) // anything still buffered must not reappear after the wipe
      try { localStorage.removeItem(pendingKey(uid)) } catch {}
      for (const name of ['months', 'bookmarks', 'mocks', 'notes']) {
        const docs = (await F.getDocs(col(uid, name))).docs
        for (let i = 0; i < docs.length; i += 400) { const b = F.writeBatch(db); docs.slice(i, i + 400).forEach((d) => b.delete(d.ref)); await b.commit() }
      }
      await F.setDoc(F.doc(db, 'users', uid), clean({ name: keep.name, targets: keep.targets, sessions: keep.sessions, goal: 0, stats: emptyStats() })) // no merge: replaces the old stats
    },
    async addAttempts(uid, list) {
      if (bufUid && bufUid !== uid) await buf.flush()
      bufUid = uid
      await buf.add(list)
    },
    setBookmark: (uid, b, on) => (on ? F.setDoc(F.doc(col(uid, 'bookmarks'), b.qid), clean(b)) : F.deleteDoc(F.doc(col(uid, 'bookmarks'), b.qid))),
    saveMock: (uid, m) => F.setDoc(F.doc(col(uid, 'mocks'), m.id), clean(m)),
    setNote: (uid, n) => (n.note.trim() || n.tags.length ? F.setDoc(F.doc(col(uid, 'notes'), n.qid), clean(n)) : F.deleteDoc(F.doc(col(uid, 'notes'), n.qid))),
    async report(uid, r) { await F.addDoc(F.collection(db, 'reports'), { ...r, uid, at: Date.now() }) },
    async listReports() { return (await F.getDocs(F.collection(db, 'reports'))).docs.map((d) => ({ ...d.data(), id: d.id }) as StoredReport) },
    setReportResolved: (id, resolved) => F.updateDoc(F.doc(db, 'reports', id), { resolved }),
  }
}

const MERGED_KEY = (uid: string) => `qb:merged:${uid}`
/**
 * One-time migration: a guest who practised or bookmarked before creating a real account
 * must not lose it. Called the first time a real Firebase sign-in loads (see state.tsx); a no-op after
 * the first successful run for that account, and a no-op if this browser never had any guest data.
 * `setGuest(false)` only clears the guest flag and reloads — it never touches this browser's `qb:local*`
 * data on its own, so without this the guest's progress would just sit there, orphaned, forever.
 */
export async function migrateGuestData(b: Backend, uid: string): Promise<void> {
  if (b.mode !== 'firebase') return
  try { if (localStorage.getItem(MERGED_KEY(uid))) return } catch { return }
  let guest: UserData
  try { guest = await localBackend().load('local') } catch { return }
  const hasGuestData = guest.attempts.length || guest.bookmarks.length || guest.mocks.length || guest.notes?.length || guest.profile.targets.length || Object.keys(guest.profile.sessions ?? {}).length
  if (!hasGuestData) { try { localStorage.setItem(MERGED_KEY(uid), '1') } catch {}; return }
  const existing = await b.load(uid)
  await b.saveProfile(uid, {
    name: existing.profile.name,
    targets: [...new Set([...existing.profile.targets, ...guest.profile.targets])],
    goal: existing.profile.goal ?? guest.profile.goal,
    sessions: { ...guest.profile.sessions, ...existing.profile.sessions },
  })
  if (guest.attempts.length) await b.addAttempts(uid, guest.attempts)
  for (const bm of guest.bookmarks) await b.setBookmark(uid, bm, true)
  for (const m of guest.mocks) await b.saveMock(uid, m)
  for (const n of guest.notes ?? []) await b.setNote(uid, n)
  try {
    localStorage.setItem(MERGED_KEY(uid), '1')
    // clear so a different guest session in this browser later doesn't inherit this account's old data
    localStorage.removeItem('qb:local')
    for (const k of Object.keys(localStorage)) if (k.startsWith('qb:local:m:')) localStorage.removeItem(k)
  } catch { /* private mode: merge already committed server-side, only the local cleanup is skipped */ }
}

export const firebaseConfigured = !!(config.apiKey && config.projectId)
/** Guest mode: local mode (this browser only) even when Firebase is configured. Switching reloads the app. */
const GUEST = 'qb:guest'
/** Firebase keeps a signed-in user in this IndexedDB database, created the first time Firebase starts in a browser. A first-time visitor (most of
 * those who arrive from a search) has none, so there is nothing to restore: starting Firebase (~200 KB, plus Google's sign-in iframe) just to learn
 * "signed out" and then reloading into guest mode (see Gate in App.tsx) cost a phone several seconds. The login page always needs Firebase. */
async function neverSignedIn() {
  if (!firebaseConfigured || typeof location === 'undefined' || location.pathname.startsWith('/login')) return false
  try {
    const dbs = await indexedDB.databases?.()
    return !!dbs && !dbs.some((d) => d.name === 'firebaseLocalStorageDb') // no databases(): cannot tell, so start Firebase as before
  } catch { return false }
}
export const isGuest = (() => { try { return localStorage.getItem(GUEST) === '1' } catch { return false } })() || (await neverSignedIn())
/** `next`: path to return to after signing in (Login reads `?next=`), e.g. the unlock page a guest came from. */
export function setGuest(on: boolean, next?: string) {
  try { if (on) localStorage.setItem(GUEST, '1'); else localStorage.removeItem(GUEST) } catch {}
  location.assign(on ? '/' : next ? `/login?next=${encodeURIComponent(next)}` : '/login')
}
export const backend: Promise<Backend> = firebaseConfigured && !isGuest && typeof window !== 'undefined' ? firebaseBackend() : Promise.resolve(localBackend())
