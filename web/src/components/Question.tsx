import { useState } from 'react'
import { Md } from './Md'
import { I } from './ui'
import { evaluate, fmtMarks, isAttempted, keyText, marksOf, signed } from '../lib/scoring'
import { licenseBadge } from '../lib/content'
import type { Question as Q, Response } from '../lib/types'

const KEYS = 'ABCDEFGH'
const REASONS = ['Wrong answer key', 'Typo in question', 'Figure / table missing', 'Solution unclear', 'Other']

export interface QuestionProps {
  q: Q
  label: string
  /** practice: instant check · mock: no feedback · review: read-only with verdict + solution */
  mode: 'practice' | 'mock' | 'review'
  response: Response
  onResponse?: (r: Response) => void
  /** practice: called once when the user checks their answer */
  onCheck?: () => void
  crumbs?: string
  marked?: boolean
  /** mock: reason the question can't be attempted (section attempt limit) */
  locked?: string
  bookmarked?: boolean
  onBookmark?: () => void
  onReport?: (reason: string, text: string) => Promise<void>
}

export function Question({ q, label, mode, response, onResponse, onCheck, crumbs, marked, locked, bookmarked, onBookmark, onReport }: QuestionProps) {
  const [checked, setChecked] = useState(false)
  const [sol, setSol] = useState(mode === 'review')
  const [report, setReport] = useState<'closed' | 'open' | 'sent'>('closed')
  const [reason, setReason] = useState(REASONS[0])
  const [text, setText] = useState('')
  const [reportErr, setReportErr] = useState('')
  const mock = mode === 'mock', done = mode === 'review' || checked
  const neg = q.meta?.negative_fraction ?? {}
  const negMarks = marksOf(q) * (neg[q.type] ?? 0)
  const attempted = isAttempted(q, response)
  const v = evaluate(q, response, neg)
  const opts = q.options ?? []
  const imgOpts = opts.some((o) => o.includes('!['))
  const inline = q.stem + opts.join('')
  const extraImgs = (q.images ?? []).filter((p) => !inline.includes(p))
  const disabled = done || !!locked

  const pick = (i: number) => {
    if (disabled || !onResponse) return
    if (q.type === 'msq') {
      const cur = Array.isArray(response) ? response : []
      onResponse(cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i].sort((a, b) => a - b))
    } else onResponse(response === i ? null : i)
  }
  const isSel = (i: number) => (Array.isArray(response) ? response.includes(i) : response === i)
  const keys = new Set<number>(q.answer == null || q.type === 'nat' ? [] : Array.isArray(q.answer) ? q.answer : [q.answer as number])

  return (
    <article className="q">
      <div className="q-head">
        <span className="q-no">{label}</span>
        <span className={`pill ${q.type}`}>{q.type.toUpperCase()}</span>
        {q.verified && <span className="vmark" title={q.corrected ? 'The official key was wrong; the answer shown is the corrected one' : 'Answer key checked against the official key and an independent solve'}>✓ {q.corrected ? 'corrected key' : 'checked key'}</span>}
        <span className="q-marks">+{fmtMarks(marksOf(q))}{negMarks ? <> <span className="n">−{fmtMarks(negMarks)}</span></> : q.type !== 'mcq' ? ' · no negative' : ''}</span>
        <span className="q-tools">
          {onBookmark && <button className={`ibtn ${bookmarked ? 'on' : ''}`} onClick={onBookmark} aria-label="Bookmark" aria-pressed={!!bookmarked}>{bookmarked ? I.bmOn : I.bm}</button>}
          {!mock && onReport && <button className="ibtn" onClick={() => setReport(report === 'open' ? 'closed' : 'open')} aria-label="Report an error">{I.flag}</button>}
        </span>
      </div>
      {!mock && crumbs && <div className="crumbs">{crumbs}</div>}
      {!mock && q.dropped && <div className="flag">{I.warn}<span><strong>Dropped.</strong> Removed from scoring by the exam body; shown for completeness.{q.flag ? ` ${q.flag}` : ''}</span></div>}
      {!mock && q.corrected && !q.dropped && <div className="flag fixed">{I.warn}<span><strong>Answer corrected.</strong> {q.flag ?? `The official key (${keyText(q, q.official_answer ?? null)}) was wrong; this question is scored against the corrected answer.`}</span></div>}
      {!mock && q.flag && !q.corrected && !q.dropped && <div className="flag">{I.warn}<span><strong>Under review.</strong> {q.flag} Scored against the official key until review is complete.</span></div>}
      {marked && <div className="review-note">● Marked for review</div>}

      <div className="q-body">
        <Md className="stem-t">{q.stem}</Md>
        {extraImgs.map((src) => <figure className="fig" key={src}><Md>{`![Figure](${src})`}</Md></figure>)}
        {q.type === 'nat' ? (
          <>
            <div className={`nat ${done && !mock ? (v.status === 'correct' ? 'ok' : 'bad') : ''}`}>
              <input inputMode="decimal" placeholder="0.00" aria-label="Numeric answer" disabled={disabled}
                value={typeof response === 'string' || typeof response === 'number' ? String(response) : ''}
                onChange={(e) => onResponse?.(e.target.value.replace(/[^0-9.eE+-]/g, ''))} />
            </div>
            {done && !mock
              ? <div className="natfb" style={{ color: `var(--${v.status === 'correct' ? 'ok' : 'bad'})` }}>
                  {v.status === 'correct' ? '✓ Accepted' : attempted ? '✗ Not accepted' : 'Not answered'} · answer <b className="mono">{keyText(q)}</b>
                  {q.alt_answers?.length ? <> (also accepted: {q.alt_answers.map((k) => keyText(q, k)).join('; ')})</> : null}
                </div>
              : <div className="hint">Numeric answer · round as the question asks</div>}
          </>
        ) : (
          <>
            <div className={`opts ${q.type === 'msq' ? 'msq' : ''} ${imgOpts ? 'img' : ''}`} role={q.type === 'msq' ? 'group' : 'radiogroup'}>
              {opts.map((o, i) => {
                const sel = isSel(i), cor = keys.has(i)
                let c = sel ? 'sel' : '', tag = ''
                if (done && !mock && !q.dropped) {
                  if (cor && sel) { c = 'correct'; tag = '✓ Your answer' }
                  else if (cor) { c = q.type === 'msq' && attempted ? 'missed' : 'correct'; tag = q.type === 'msq' && attempted ? 'Missed' : 'Correct answer' }
                  else if (sel) { c = 'wrong'; tag = '✗ Your answer' }
                  else c = 'dim'
                }
                return (
                  <button key={i} className={`opt ${c}`} disabled={disabled} onClick={() => pick(i)} role={q.type === 'msq' ? 'checkbox' : 'radio'} aria-checked={sel}>
                    <span className="key">{KEYS[i]}</span><Md inline>{o}</Md><span className="tag">{tag}</span>
                  </button>
                )
              })}
            </div>
            {q.type === 'msq' && !done && <div className="hint">One or more correct · all-or-nothing, no negative marks</div>}
          </>
        )}
        {locked && <div className="hint" style={{ color: 'var(--warn)' }}>{locked}</div>}
      </div>

      {!mock && (
        <>
          <div className="q-act">
            {!done ? (
              <>
                <button className="btn primary" disabled={!attempted} onClick={() => { setChecked(true); onCheck?.() }}>Check answer</button>
                {attempted && <button className="btn ghost" onClick={() => onResponse?.(null)}>Clear</button>}
              </>
            ) : (
              <>
                <span className={`verdict ${v.status === 'correct' ? 'ok' : v.marks < 0 ? 'bad' : 'zero'}`}>
                  {{ correct: 'Correct', wrong: 'Incorrect', unattempted: 'Not attempted', dropped: 'Dropped · not scored' }[v.status]}
                  {v.status !== 'dropped' && <span className="mk">{signed(v.marks)}</span>}
                </span>
                {v.status === 'wrong' && q.type === 'msq' && <span className="fine">all-or-nothing</span>}
              </>
            )}
            <button className={`btn ${done ? '' : 'ghost'} sm solbtn`} onClick={() => setSol(!sol)} aria-expanded={sol}>{sol ? 'Hide' : 'Show'} solution</button>
          </div>
          {sol && (
            <div className="sol">
              <div className="row between"><h4>Solution</h4><span className="pill ok">Answer: {keyText(q)}</span></div>
              {q.solution ? <Md>{q.solution}</Md> : <p className="muted">No written solution yet.</p>}
            </div>
          )}
          {report !== 'closed' && onReport && (
            <div className="report">
              {report === 'sent' ? <b>Thanks — report sent. We'll review {label}.</b> : (
                <>
                  <b>Report an error in {label}</b>
                  <div className="reasons">{REASONS.map((r) => <button key={r} type="button" className={`chip ${r === reason ? 'on' : ''}`} onClick={() => setReason(r)}>{r}</button>)}</div>
                  <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={3000} placeholder="What's wrong? A page number or reference helps us fix it faster." />
                  {reportErr && <p className="err" role="alert">{reportErr}</p>}
                  <div className="row" style={{ justifyContent: 'flex-end' }}>
                    <button className="btn ghost sm" onClick={() => setReport('closed')}>Cancel</button>
                    <button className="btn primary sm" onClick={() => { setReportErr(''); onReport(reason, text).then(() => setReport('sent'), (e) => setReportErr(e.message || 'Could not send the report. Try again.')) }}>Send report</button>
                  </div>
                </>
              )}
            </div>
          )}
          <div className="q-foot">
            <span className="credit">{I.src}
              {(q.source_url ?? q.meta?.source_url)?.startsWith('http') ? <a href={q.source_url ?? q.meta?.source_url} target="_blank" rel="noreferrer">{q.source_label ?? q.meta?.source}</a> : <span>{q.source_label ?? q.meta?.source}</span>}
              <span className="lic" title={q.meta?.license}>{licenseBadge(q.meta?.license)}</span>
            </span>
            {onReport && <button className="linkbtn" onClick={() => setReport('open')}>Report an error</button>}
          </div>
        </>
      )}
    </article>
  )
}
