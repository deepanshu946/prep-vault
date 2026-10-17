// Full-page screenshot of the running dev server:
//   node tools/notes/preview/cdp_shot.mjs <url> <out.png> [width=1280] [scheme=dark|light] [waitSelector=.learn-grid,.learn-view,.learn-empty]
import { openPage } from './cdp.mjs'

const [url, out, w = '1280', scheme = 'dark', sel = '.learn-grid,.learn-view,.learn-empty'] = process.argv.slice(2)
const p = await openPage(url, { width: Number(w), scheme, wait: sel })
try {
  await p.sleep(1200) // images
  await p.shot(out)
  console.log(`${out}  (${w}px, ${scheme}); page loaded: ${p.ok}; horizontal overflow: ${await p.eval('document.documentElement.scrollWidth > document.documentElement.clientWidth')}`)
} finally { await p.close() }
