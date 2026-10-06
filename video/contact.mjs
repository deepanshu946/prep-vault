// Contact sheet (tiles left-to-right, top-to-bottom in argument order): renders stills at chosen moments and tiles them into out/contact.png (HyperFrames' pre-render check).
// Usage: node contact.mjs [--comp=Launch] s01@1.2 s01@8.6 s12@end-1 12.5 ...
//   sNN@x  = x seconds into scene NN (negative or "end-x" counts from the scene's end); a bare number = absolute seconds.
import { bundle } from '@remotion/bundler'
import { renderStill, selectComposition } from '@remotion/renderer'
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import path from 'node:path'

const here = path.dirname(new URL(import.meta.url).pathname)
const args = process.argv.slice(2)
const comp = (args.find((a) => a.startsWith('--comp=')) ?? '--comp=Launch').slice(7)
const marks = args.filter((a) => !a.startsWith('--'))

const serveUrl = await bundle({ entryPoint: path.join(here, 'src/index.ts'), publicDir: path.join(here, 'public') })
// --ruler: rebuilt site screens show their whole canvas with a 100px grid (to read camera coordinates)
const inputProps = args.includes('--ruler') ? { ruler: true } : {}
const c = await selectComposition({ serveUrl, id: comp, inputProps })
const scenes = c.props.scenes
const fps = c.fps

const toSec = (m) => {
  const r = /^s(\d\d)@(end)?(-?[\d.]+)$/.exec(m)
  if (!r) return Number(m)
  const sc = scenes.find((s) => s.id === `s${r[1]}`)
  const x = Number(r[3])
  return r[2] || x < 0 ? sc.start + sc.length - Math.abs(x) : sc.start + x
}

const dir = path.join(here, 'out/contact')
rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true })
const files = []
for (const [i, m] of marks.entries()) {
  const frame = Math.min(c.durationInFrames - 1, Math.max(0, Math.round(toSec(m) * fps)))
  const out = path.join(dir, `${String(i).padStart(2, '0')}.png`)
  await renderStill({ composition: c, serveUrl, output: out, frame, scale: args.includes('--ruler') ? 1 : Number((args.find((a) => a.startsWith('--scale=')) ?? '--scale=0.5').slice(8)), inputProps })
  files.push(out)
  console.log(m, '-> frame', frame, `(${(frame / fps).toFixed(2)}s)`)
}
const cols = Math.min(Number((args.find((a) => a.startsWith('--cols=')) ?? '--cols=3').slice(7)), files.length)
if (files.length === 1) execFileSync('cp', [files[0], path.join(here, 'out/contact.png')])
else execFileSync('ffmpeg', ['-v', 'error', '-y', ...files.flatMap((f) => ['-i', f]), '-filter_complex',
  `${files.map((_, i) => `[${i}:v]`).join('')}xstack=inputs=${files.length}:layout=${files.map((_, i) => `${(i % cols) ? Array.from({ length: i % cols }, () => 'w0').join('+') : '0'}_${Math.floor(i / cols) ? Array.from({ length: Math.floor(i / cols) }, () => 'h0').join('+') : '0'}`).join('|')}:fill=black`,
  path.join(here, 'out/contact.png')])
console.log('out/contact.png', `${scenes.length} scenes, ${(c.durationInFrames / fps).toFixed(1)}s total`)
