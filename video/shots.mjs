// Stills of the live site for the motion-graphics scenes. Usage: node shots.mjs [path ...]
// Saves public/shots/<name>.png at 1600x1000 CSS px, 2x pixel density, light theme.
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const SITE = 'https://prepvault.online'
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['/', '/exams', '/practice', '/mocks', '/tests', '/exams/jee_main']
mkdirSync(new URL('./public/shots/', import.meta.url), { recursive: true })

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2, colorScheme: 'light' })
const page = await ctx.newPage()
for (const path of PAGES) {
  await page.goto(SITE + path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  const name = path === '/' ? 'home' : path.slice(1).replace(/\//g, '_')
  await page.screenshot({ path: new URL(`./public/shots/${name}.png`, import.meta.url).pathname })
  console.log(name, page.url(), await page.title())
}
await browser.close()
