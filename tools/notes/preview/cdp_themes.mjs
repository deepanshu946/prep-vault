// Screenshot the Learn hub and viewer in each named site theme:  node tools/notes/preview/cdp_themes.mjs <outDir> [theme,theme,...]
import { openPage } from './cdp.mjs'

const [outDir, list = 'sepia,oled,blush,sunrise'] = process.argv.slice(2)
for (const t of list.split(',')) {
  for (const [name, url, sel] of [['hub', 'http://127.0.0.1:5199/learn', '.learn-grid'], ['view', 'http://127.0.0.1:5199/learn/jee_main/phy/kinematics?p=2', '.learn-view']]) {
    const p = await openPage(url, { width: 1100, wait: sel })
    try {
      await p.eval(`document.documentElement.dataset.theme = ${JSON.stringify(t)}`)
      await p.sleep(1500)
      await p.shot(`${outDir}/${name}-${t}.png`)
      console.log(`${outDir}/${name}-${t}.png`)
    } finally { await p.close() }
  }
}
