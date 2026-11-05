import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const CONTENT = path.resolve(import.meta.dirname, '../content')
const readJson = (f: string, dflt: unknown = {}) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : dflt)

/**
 * Dev-server only (`apply: 'serve'`): backs the /admin/review page. Nothing here exists in `npm run build`.
 * GET  /__admin/queue     -> content/review_queue.json
 * POST /__admin/decision  {qid, action: approve|drop|edit|correct, note?, stem?, options?, answer?, reason?}
 *   approve/drop/edit -> content/reviews.json; correct -> content/corrections.json (rule b)
 *   then reruns tools/build_all.py + the site content build; a failed build restores the file.
 */
function adminReview(): Plugin {
  const queueFile = path.join(CONTENT, 'review_queue.json')
  return {
    name: 'admin-review',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__admin', async (req, res) => {
        const send = (code: number, body: unknown) => { res.statusCode = code; res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(body)) }
        try {
          if (req.method === 'GET' && req.url === '/queue') return send(200, readJson(queueFile, []))
          if (req.method !== 'POST' || req.url !== '/decision') return send(404, { error: 'not found' })
          let raw = ''
          for await (const chunk of req) raw += chunk
          const d = JSON.parse(raw)
          const item = readJson(queueFile, []).find((x: any) => x.qid === d.qid)
          if (!item) return send(400, { error: `${d.qid} is not in the review queue` })
          const stamp = { by: os.userInfo().username, date: new Date().toISOString().slice(0, 10) }
          let file: string, update: (all: any) => void
          if (d.action === 'correct') {
            if (d.answer == null || !String(d.reason ?? '').trim()) return send(400, { error: 'correct needs an answer and a reason' })
            file = path.join(CONTENT, 'corrections.json')
            update = (all) => { all[d.qid] = { answer: d.answer, reason: d.reason.trim(), ...stamp } }
          } else if (['approve', 'drop', 'edit'].includes(d.action)) {
            if (d.action === 'drop' && !String(d.note ?? '').trim()) return send(400, { error: 'drop needs a note (shown to students)' })
            if (d.action === 'edit' && typeof d.stem !== 'string' && !Array.isArray(d.options)) return send(400, { error: 'edit needs stem or options' })
            file = path.join(CONTENT, 'reviews.json')
            update = (all) => {
              const r = { ...all[d.qid], ...stamp }
              if (d.note) r.note = d.note
              if (d.action === 'approve') Object.assign(r, { status: 'approved', answer: item.question.answer })
              if (d.action === 'drop') r.status = 'dropped'
              if (d.action === 'edit') {
                if (typeof d.stem === 'string') r.stem = d.stem
                if (Array.isArray(d.options)) r.options = d.options.map(String)
              }
              all[d.qid] = r
            }
          } else return send(400, { error: `unknown action ${d.action}` })
          const before = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null
          const all = readJson(file)
          update(all)
          fs.writeFileSync(file, JSON.stringify(all, null, 1) + '\n')
          try {
            execFileSync('python3', ['tools/build_all.py'], { cwd: path.dirname(CONTENT), stdio: 'pipe' })
          } catch (e: any) {
            if (before == null) fs.rmSync(file); else fs.writeFileSync(file, before)
            execFileSync('python3', ['tools/build_all.py'], { cwd: path.dirname(CONTENT), stdio: 'pipe' })
            return send(422, { error: `Build failed, decision not saved:\n${String(e.stdout ?? '') + String(e.stderr ?? '')}`.slice(0, 4000) })
          }
          execFileSync('node', ['scripts/build-content.mjs'], { cwd: import.meta.dirname, stdio: 'pipe' })
          send(200, readJson(queueFile, []))
        } catch (e: any) {
          send(500, { error: String(e.message ?? e) })
        }
      })
    },
  }
}

// KaTeX + markdown make the main chunk ~750 kB (230 kB gzipped); fine for this app.
// Dev: /api is the Worker; run `npx wrangler dev` (port 8787) next to `npm run dev`.
/** PostCSS: every rule that uses :hover moves into @media (hover:hover), so on a phone a tapped card or button never stays stuck in its hover look. Source order is unchanged. */
const hoverOnly = () => ({
  postcssPlugin: 'hover-only',
  Rule(rule: any, { AtRule }: any) {
    for (let p = rule.parent; p; p = p.parent) {
      if (p.type === 'atrule' && (/hover\s*:\s*hover/.test(p.params ?? '') || /keyframes$/.test(p.name))) return // already guarded, or an animation step
    }
    const sels: string[] = rule.selectors
    const hov = sels.filter((s) => s.includes(':hover')), rest = sels.filter((s) => !s.includes(':hover'))
    if (!hov.length) return
    const at = new AtRule({ name: 'media', params: '(hover:hover)' })
    at.append(rule.clone({ selectors: hov }))
    if (rest.length) { rule.selectors = rest; rule.after(at) } else rule.replaceWith(at)
  },
})
hoverOnly.postcss = true

export default defineConfig({ plugins: [react(), adminReview()], css: { postcss: { plugins: [hoverOnly()] } }, build: { chunkSizeWarningLimit: 1000 }, server: { proxy: { '/api': 'http://localhost:8787' } } })
