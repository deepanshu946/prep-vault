// Dev-only review queue (route exists only when import.meta.env.DEV). Saves through the Vite middleware in vite.config.ts.
import { useEffect, useState } from 'react'
import { Md } from '../components/Md'
import { contentUrl } from '../lib/content'
import type { Key, Question } from '../lib/types'

interface Item { qid: string; file: string; status: string; reason: string; paper_url?: string; key_url?: string; question: Question & { official_answer?: Key; blind_check?: { answer: Key; agree: boolean; confidence?: string; note?: string } } }

const L = 'ABCDEFGH'
const fmt = (a: Key | undefined): string =>
  a == null ? '—' : Array.isArray(a) ? a.map((i) => L[i]).join(', ') : typeof a === 'object' ? `${a.min} to ${a.max}` : typeof a === 'number' && Number.isInteger(a) && a < 8 ? `${L[a]} (${a})` : String(a)

/** "B" -> 1, "A,C" -> [0,2], "463" -> 463, "463 to 464" -> {min,max}. */
export function parseKey(type: Question['type'], s: string): Key | undefined {
  s = s.trim().toUpperCase()
  if (type === 'mcq') return /^[A-H]$/.test(s) ? L.indexOf(s) : undefined
  if (type === 'msq') {
    const xs = s.split(/[\s,;]+/).filter(Boolean)
    return xs.length && xs.every((x) => /^[A-H]$/.test(x)) ? [...new Set(xs.map((x) => L.indexOf(x)))].sort() : undefined
  }
  const m = s.match(/^(-?\d+(?:\.\d+)?)(?:\s*TO\s*(-?\d+(?:\.\d+)?))?$/)
  return !m ? undefined : m[2] ? { min: +m[1], max: +m[2] } : +m[1]
}

export default function AdminReview() {
  const [queue, setQueue] = useState<Item[] | null>(null)
  const [msg, setMsg] = useState('')
  useEffect(() => { fetch('/__admin/queue').then((r) => r.json()).then(setQueue, (e) => setMsg(String(e))) }, [])

  const decide = async (body: Record<string, unknown>) => {
    setMsg('Saving and rebuilding…')
    const r = await fetch('/__admin/decision', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const j = await r.json()
    if (!r.ok) return setMsg(j.error)
    setQueue(j); setMsg(`Saved ${body.action} for ${body.qid}. Content rebuilt.`)
  }

  if (!queue) return <div className="app-body muted">{msg || 'Loading review queue…'}</div>
  return (
    <main className="app-body grid" style={{ gap: 14, maxWidth: 900, margin: '0 auto' }}>
      <div><div className="eyebrow">Admin · dev only</div><h2 style={{ fontSize: 22, marginTop: 4 }}>Review queue ({queue.length})</h2>
        <p className="muted">Flagged, disputed and unverified questions. Every decision is written to content/reviews.json or corrections.json and the content is rebuilt.</p></div>
      {msg && <pre className="card pad" style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{msg}</pre>}
      {queue.map((x) => <ReviewCard key={x.qid} x={x} decide={decide} />)}
      {!queue.length && <p className="muted">Nothing to review.</p>}
    </main>
  )
}

function ReviewCard({ x, decide }: { x: Item; decide: (b: Record<string, unknown>) => void }) {
  const q = x.question
  const [mode, setMode] = useState<'' | 'correct' | 'drop' | 'edit'>('')
  const [ans, setAns] = useState(''), [text, setText] = useState(''), [stem, setStem] = useState(q.stem), [opts, setOpts] = useState((q.options ?? []).join('\n'))
  const parsed = parseKey(q.type, ans)
  return (
    <div className="card pad grid" style={{ gap: 10 }}>
      <div className="row between"><b className="mono">{x.qid}</b><span className="chip on">{x.status}</span></div>
      <div className="fine">{x.file} · {x.paper_url && <a href={x.paper_url} target="_blank" rel="noreferrer">paper</a>}{x.key_url && <> · <a href={x.key_url} target="_blank" rel="noreferrer">official key</a></>}</div>
      <Md>{q.stem}</Md>
      {q.images?.map((u) => <a key={u} href={contentUrl(u)} target="_blank" rel="noreferrer"><img src={contentUrl(u)} alt="" style={{ maxWidth: '100%' }} /></a>)}
      {q.options && <ol type="A" style={{ margin: 0 }}>{q.options.map((o, i) => <li key={i}><Md inline>{o}</Md></li>)}</ol>}
      <table className="pattern"><tbody>
        <tr><td>Stored answer ({q.type})</td><td className="mono">{fmt(q.answer)}</td></tr>
        {q.official_answer !== undefined && <tr><td>Official key</td><td className="mono">{fmt(q.official_answer)}</td></tr>}
        <tr><td>Blind check</td><td>{q.blind_check ? <><span className="mono">{fmt(q.blind_check.answer)}</span> · {q.blind_check.agree ? 'agrees' : 'DISAGREES'} · {q.blind_check.confidence} · {q.blind_check.note}</> : 'none'}</td></tr>
        <tr><td>Flag</td><td>{x.reason}</td></tr>
        {q.solution && <tr><td>Solution</td><td><Md>{q.solution}</Md></td></tr>}
      </tbody></table>
      <div className="row" style={{ gap: 8 }}>
        <button className="btn primary sm" onClick={() => decide({ qid: x.qid, action: 'approve', note: text || undefined })}>Approve stored answer</button>
        <button className="btn sm" onClick={() => setMode('correct')}>Correct…</button>
        <button className="btn sm" onClick={() => setMode('drop')}>Drop…</button>
        <button className="btn sm" onClick={() => setMode('edit')}>Edit text…</button>
      </div>
      {mode === 'correct' && <div className="grid" style={{ gap: 6 }}>
        <input placeholder={q.type === 'mcq' ? 'Answer, e.g. B' : q.type === 'msq' ? 'Answers, e.g. A, C' : 'Value, e.g. 463 or 463 to 464'} value={ans} onChange={(e) => setAns(e.target.value)} />
        <span className="fine">Parsed: {parsed === undefined ? 'invalid' : fmt(parsed)}</span>
        <textarea rows={3} placeholder="Reason: shown to students next to the official key (rule b)" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn primary sm" disabled={parsed === undefined || !text.trim()} onClick={() => decide({ qid: x.qid, action: 'correct', answer: parsed, reason: text })}>Save correction</button>
      </div>}
      {mode === 'drop' && <div className="grid" style={{ gap: 6 }}>
        <textarea rows={2} placeholder="Why it is not scored (shown to students)" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn primary sm" disabled={!text.trim()} onClick={() => decide({ qid: x.qid, action: 'drop', note: text })}>Drop question</button>
      </div>}
      {mode === 'edit' && <div className="grid" style={{ gap: 6 }}>
        <textarea rows={5} value={stem} onChange={(e) => setStem(e.target.value)} />
        {q.options && <textarea rows={q.options.length + 1} value={opts} onChange={(e) => setOpts(e.target.value)} title="One option per line" />}
        <button className="btn primary sm" onClick={() => decide({ qid: x.qid, action: 'edit', stem, ...(q.options ? { options: opts.split('\n').map((o) => o.trim()).filter(Boolean) } : {}) })}>Save text fix</button>
      </div>}
      {!mode && <input placeholder="Optional note for approval" value={text} onChange={(e) => setText(e.target.value)} />}
    </div>
  )
}
