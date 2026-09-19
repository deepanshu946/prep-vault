/**
 * The only module that knows where user data lives.
 * Firebase (Auth + Firestore) when VITE_FIREBASE_* env vars are set, otherwise "local mode":
 * a fake signed-in user and everything in localStorage. Both implement `Backend`.
 */
import type { Attempt, Bookmark, MockSession, Profile, User, UserData } from './types'

export interface Backend {
  mode: 'local' | 'firebase'
  onUser(cb: (u: User | null) => void): () => void
  signInGoogle(): Promise<void>
  signInEmail(email: string, password: string): Promise<void>
  signUpEmail(name: string, email: string, password: string): Promise<void>
  resetPassword(email: string): Promise<void>
  signOut(): Promise<void>
  load(uid: string): Promise<UserData>
  saveProfile(uid: string, p: Profile): Promise<void>
  addAttempts(uid: string, list: Attempt[]): Promise<void>
  setBookmark(uid: string, b: Bookmark, on: boolean): Promise<void>
  saveMock(uid: string, m: MockSession): Promise<void>
  report(uid: string, r: { qid: string; reason: string; text: string }): Promise<void>
}

const env = import.meta.env
const config = {
  apiKey: env.VITE_FIREBASE_API_KEY, authDomain: env.VITE_FIREBASE_AUTH_DOMAIN, projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET, messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID, appId: env.VITE_FIREBASE_APP_ID,
}
const emptyData = (name: string): UserData => ({ profile: { name, targets: [] }, attempts: [], bookmarks: [], mocks: [] })
// Firestore rejects `undefined`; JSON round-trip drops it.
const clean = <T,>(o: T): T => JSON.parse(JSON.stringify(o))

// ---------------- local mode ----------------
function localBackend(): Backend {
  const user: User = { uid: 'local', name: 'Local user', local: true }
  const key = (uid: string) => `qb:${uid}`
  const read = (uid: string): UserData => {
    try { return { ...emptyData(user.name), ...JSON.parse(localStorage.getItem(key(uid)) ?? '{}') } } catch { return emptyData(user.name) }
  }
  const write = (uid: string, f: (d: UserData) => void) => {
    const d = read(uid); f(d)
    try { localStorage.setItem(key(uid), JSON.stringify(d)) } catch (e) { console.error('localStorage write failed', e) }
  }
  const unsupported = async () => { throw new Error('Sign-in needs Firebase. Add the VITE_FIREBASE_* values to web/.env (see README).') }
  return {
    mode: 'local',
    onUser(cb) { cb(user); return () => {} },
    signInGoogle: unsupported, signInEmail: unsupported, signUpEmail: unsupported, resetPassword: unsupported,
    async signOut() {},
    async load(uid) { return read(uid) },
    async saveProfile(uid, p) { write(uid, (d) => { d.profile = p }) },
    async addAttempts(uid, list) { write(uid, (d) => { d.attempts.push(...list) }) },
    async setBookmark(uid, b, on) { write(uid, (d) => { d.bookmarks = d.bookmarks.filter((x) => x.qid !== b.qid).concat(on ? [b] : []) }) },
    async saveMock(uid, m) { write(uid, (d) => { d.mocks = d.mocks.filter((x) => x.id !== m.id).concat([clean(m)]) }) },
    async report(uid, r) { write(uid, (d) => { ((d as any).reports ??= []).push({ ...r, at: Date.now() }) }) },
  }
}

// ---------------- Firebase ----------------
// Layout: users/{uid} = Profile; users/{uid}/attempts/{auto}; users/{uid}/bookmarks/{qid}; users/{uid}/mocks/{id}; reports/{auto}.
async function firebaseBackend(): Promise<Backend> {
  const [{ initializeApp }, A, F] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')])
  const app = initializeApp(config)
  const auth = A.getAuth(app), db = F.getFirestore(app)
  const toUser = (u: import('firebase/auth').User): User => ({ uid: u.uid, name: u.displayName || u.email?.split('@')[0] || 'Student', email: u.email ?? undefined })
  const col = (uid: string, name: string) => F.collection(db, 'users', uid, name)
  const all = async <T,>(uid: string, name: string) => (await F.getDocs(col(uid, name))).docs.map((d) => d.data() as T)
  return {
    mode: 'firebase',
    onUser: (cb) => A.onAuthStateChanged(auth, (u) => cb(u ? toUser(u) : null)),
    async signInGoogle() { await A.signInWithPopup(auth, new A.GoogleAuthProvider()) },
    async signInEmail(e, p) { await A.signInWithEmailAndPassword(auth, e, p) },
    async signUpEmail(name, e, p) {
      const c = await A.createUserWithEmailAndPassword(auth, e, p)
      await A.updateProfile(c.user, { displayName: name })
    },
    resetPassword: (e) => A.sendPasswordResetEmail(auth, e),
    signOut: () => A.signOut(auth),
    async load(uid) {
      // ponytail: reads the whole attempt log on sign-in; move to per-day aggregate docs once users have many thousands of attempts.
      const [p, attempts, bookmarks, mocks] = await Promise.all([
        F.getDoc(F.doc(db, 'users', uid)), all<Attempt>(uid, 'attempts'), all<Bookmark>(uid, 'bookmarks'), all<MockSession>(uid, 'mocks'),
      ])
      const d = emptyData(auth.currentUser?.displayName ?? 'Student')
      return { profile: { ...d.profile, ...(p.data() as Profile | undefined) }, attempts, bookmarks, mocks }
    },
    saveProfile: (uid, p) => F.setDoc(F.doc(db, 'users', uid), clean(p)),
    async addAttempts(uid, list) {
      for (let i = 0; i < list.length; i += 450) {
        const b = F.writeBatch(db)
        list.slice(i, i + 450).forEach((a) => b.set(F.doc(col(uid, 'attempts')), clean(a)))
        await b.commit()
      }
    },
    setBookmark: (uid, b, on) => (on ? F.setDoc(F.doc(col(uid, 'bookmarks'), b.qid), clean(b)) : F.deleteDoc(F.doc(col(uid, 'bookmarks'), b.qid))),
    saveMock: (uid, m) => F.setDoc(F.doc(col(uid, 'mocks'), m.id), clean(m)),
    async report(uid, r) { await F.addDoc(F.collection(db, 'reports'), { ...r, uid, at: Date.now() }) },
  }
}

export const backend: Promise<Backend> = config.apiKey && config.projectId ? firebaseBackend() : Promise.resolve(localBackend())
