// Backs up all user data + error reports from Firestore to backups/firestore-YYYY-MM-DD.json (the free plan has no managed backups).
// Needs a service-account key: Firebase console > Project settings > Service accounts > Generate new private key.
// Keep the key outside the repo. Run from web/:
//   GOOGLE_APPLICATION_CREDENTIALS=~/keys/prep-vault.json node scripts/export-users.mjs
// Cost: one read per document (a few hundred for <100 users), well inside the 50k/day free quota.
import fs from 'node:fs'
import path from 'node:path'
import { initializeApp, applicationDefault } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const db = getFirestore(initializeApp({ credential: applicationDefault() }))
const docs = async (ref) => Object.fromEntries((await ref.get()).docs.map((d) => [d.id, d.data()]))

const users = {}
for (const u of await db.collection('users').listDocuments()) { // listDocuments also finds users whose profile doc is missing
  const [profile, months, bookmarks, mocks] = await Promise.all([u.get(), ...['months', 'bookmarks', 'mocks'].map((c) => docs(u.collection(c)))])
  users[u.id] = { profile: profile.data() ?? null, months, bookmarks, mocks }
}
const reports = await docs(db.collection('reports'))

const out = path.resolve(import.meta.dirname, '../../backups', `firestore-${new Date().toISOString().slice(0, 10)}.json`)
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, JSON.stringify({ exported: new Date().toISOString(), users, reports }, null, 1))
console.log(`${Object.keys(users).length} users, ${Object.keys(reports).length} reports -> ${out}`)
