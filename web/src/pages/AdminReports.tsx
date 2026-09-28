// Hidden admin page (route ADMIN_PATH, see lib/admin.ts): every user report grouped by question, with the question and its source,
// and a "Copy" button that formats it as plain text to paste to Claude. Read-only apart from marking a report resolved.
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router'
import { Md } from '../components/Md'
import { useApp } from '../state'
import { ADMIN_EMAIL } from '../lib/admin'
import { contentUrl, loadQuestion } from '../lib/content'
import type { StoredReport } from '../lib/data'
import { keyText } from '../lib/scoring'
import type { Question } from '../lib/types'

const when = (at: number) => new Date(at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })

/** Plain-text block for one question and its reports: what gets pasted to Claude. */
export function reportText(qid: string, q: Question | null | undefined, rs: StoredReport[]): string {
  const L = 'ABCDEFGH'
  const lines = [`QUESTION ${qid}`]
  if (q) {
    lines.push(`file: ${q.file}`, `source: ${[q.meta?.source, q.source_label, q.source_url ?? q.meta?.source_url].filter(Boolean).join(' | ')}`,
      `type: ${q.type} | chapter: ${q.subject}/${q.chapter}/${q.subtopic}${q.flag ? ` | flag: ${q.flag}` : ''}`,
      '', `Stem: ${q.stem}`, ...(q.options ?? []).map((o, i) => `  ${L[i]}) ${o}`),
      `Stored answer: ${keyText(q)}${q.corrected ? ` (corrected; official key: ${keyText(q, q.official_answer)})` : ''}`,
      ...(q.solution ? [`Solution: ${q.solution}`] : []))
  } else lines.push('(question text not loaded)')
  lines.push('', `REPORTS (${rs.length}):`, ...rs.map((r) => `- [${r.reason}] ${r.text}  (${when(r.at)})`))
  return lines.join('\n')
}

export function AdminReports() {
  const { user, be } = useApp()
  const [reports, setReports] = useState<StoredReport[] | null>(null)
  const [qs, setQs] = useState<Record<string, Question | null>>({})
  const [err, setErr] = useState(''), [showDone, setShowDone] = useState(false), [copied, setCopied] = useState('')
  const isAdmin = !!user && !user.local && user.email === ADMIN_EMAIL

  useEffect(() => {
    if (!isAdmin || !be) return
    be.listReports().then(async (rs) => {
      setReports(rs)
      for (const qid of new Set(rs.map((r) => r.qid))) loadQuestion(qid).then((q) => setQs((m) => ({ ...m, [qid]: q })), () => setQs((m) => ({ ...m, [qid]: null })))
    }, (e) => setErr(String(e.message ?? e)))
  }, [isAdmin, be])

  if (!isAdmin) return <Navigate to="/" replace />
  if (err) return <div className="app-body"><p className="err">{err}</p></div>
  if (!reports) return <div className="app-body muted">Loading reports…</div>

  const groups = new Map<string, StoredReport[]>()
  for (const r of [...reports].sort((a, b) => b.at - a.at)) if (showDone || !r.resolved) groups.set(r.qid, [...(groups.get(r.qid) ?? []), r])
  const copy = (text: string, key: string) => navigator.clipboard.writeText(text).then(() => { setCopied(key); setTimeout(() => setCopied(''), 1500) })
  const resolve = (r: StoredReport) => be!.setReportResolved(r.id, !r.resolved).then(() => setReports((xs) => xs!.map((x) => (x.id === r.id ? { ...x, resolved: !r.resolved } : x))), (e) => setErr(String(e.message ?? e)))
  const all = () => [...groups].map(([qid, rs]) => reportText(qid, qs[qid], rs)).join('\n\n----------\n\n')

  return (
    <div className="grid" style={{ gap: 14, maxWidth: 900, margin: '0 auto' }}>
      <div className="page-head">
        <span className="eyebrow">Admin</span>
        <h2>User reports · {groups.size} question{groups.size === 1 ? '' : 's'}</h2>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn primary sm" disabled={!groups.size} onClick={() => copy(all(), 'all')}>{copied === 'all' ? 'Copied' : 'Copy all for Claude'}</button>
          <label className="fine"><input type="checkbox" checked={showDone} onChange={(e) => setShowDone(e.target.checked)} /> show resolved</label>
        </div>
      </div>
      {[...groups].map(([qid, rs]) => {
        const q = qs[qid]
        return (
          <div key={qid} className="card pad grid" style={{ gap: 10 }}>
            <div className="row between">
              <b className="mono">{qid}</b>
              <button className="btn sm" onClick={() => copy(reportText(qid, q, rs), qid)}>{copied === qid ? 'Copied' : 'Copy'}</button>
            </div>
            {q === undefined ? <span className="fine">Loading question…</span> : q === null ? <span className="fine">Question not found (or the site isn't in Supabase mode).</span> : <>
              <div className="fine">
                {q.file} · {[q.meta?.source, q.source_label].filter(Boolean).join(' · ')}
                {(q.source_url ?? q.meta?.source_url) && <> · <a href={q.source_url ?? q.meta?.source_url} target="_blank" rel="noreferrer">source</a></>}
                {q.flag && <> · flag: {q.flag}</>}
              </div>
              <Md>{q.stem}</Md>
              {q.images?.map((u) => <img key={u} src={contentUrl(u)} alt="" style={{ maxWidth: '100%' }} />)}
              {q.options && <ol type="A" style={{ margin: 0 }}>{q.options.map((o, i) => <li key={i}><Md inline>{o}</Md></li>)}</ol>}
              <div className="mono">Stored answer: {keyText(q)}{q.corrected && ` (corrected; official ${keyText(q, q.official_answer)})`}</div>
              {q.solution && <details><summary className="fine">Solution</summary><Md>{q.solution}</Md></details>}
            </>}
            <div className="grid" style={{ gap: 6 }}>
              {rs.map((r) => (
                <div key={r.id} className="card pad row between" style={{ gap: 10, opacity: r.resolved ? 0.55 : 1 }}>
                  <div><span className="chip">{r.reason}</span> {r.text}<div className="fine">{when(r.at)} · {r.uid.slice(0, 6)}</div></div>
                  <button className="btn sm" onClick={() => resolve(r)}>{r.resolved ? 'Reopen' : 'Resolve'}</button>
                </div>
              ))}
            </div>
          </div>
        )
      })}
      {!groups.size && <p className="muted">No open reports.</p>}
    </div>
  )
}
