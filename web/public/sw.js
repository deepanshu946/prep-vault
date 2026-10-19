// Prep Vault service worker: makes the site installable and keeps the app shell fast. It deliberately caches nothing else:
// questions, paywall answers (/api/*), Supabase, Firebase and Razorpay always go to the network, so access and content are never stale.
const V = 'pv-shell-1'
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.add('/offline.html')).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== V) await caches.delete(k); await self.clients.claim() })())
})
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url)
  if (r.method !== 'GET' || u.origin !== self.location.origin) return
  if (u.pathname.startsWith('/assets/') || u.pathname.startsWith('/fonts/')) { // hashed / versioned filenames never change contents: cache first
    e.respondWith(caches.open(V).then(async (c) => (await c.match(r)) || fetch(r).then((res) => { if (res.ok) c.put(r, res.clone()); return res })))
  } else if (r.mode === 'navigate') {
    e.respondWith(fetch(r).catch(() => caches.match('/offline.html')))
  }
})
