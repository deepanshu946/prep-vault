// Tells Bing, Yandex, Seznam and other IndexNow engines which URLs changed. Run after a deploy: `npm run indexnow`.
// Reads dist/sitemap.xml, so run `npm run build` first. The key file public/<KEY>.txt proves we own the site (the key is public by design).
// Google does not use IndexNow: it finds changes through the sitemap submitted in Search Console.
import fs from 'node:fs'
import path from 'node:path'

const KEY = 'e80e6d06621e7c615d7dc71301d998aa'
const HOST = 'prepvault.online'
const sitemap = fs.readFileSync(path.resolve(import.meta.dirname, '../dist/sitemap.xml'), 'utf8')
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
if (!urlList.length) throw new Error('indexnow: no URLs in dist/sitemap.xml')

// One request carries up to 10,000 URLs.
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
})
console.log(`indexnow: ${urlList.length} URLs -> HTTP ${res.status}${res.status === 200 || res.status === 202 ? ' (accepted)' : ' (see https://www.indexnow.org/documentation)'}`)
if (res.status >= 400) process.exitCode = 1
