import { useState } from 'react'
import { Md } from './Md'
import { I } from './ui'
import { useUnlockGate } from './gateContext'
import { useShortcuts } from '../lib/shortcuts'
import { evaluate, fmtMarks, isAttempted, keyText, labelsOf, marksOf, negOf, signed } from '../lib/scoring'
import { kindOf, licenseBadge } from '../lib/content'
import type { Note, QTag, Question as Q, Response } from '../lib/types'

/** NTA-style on-screen numeric keypad (JEE mocks: the answer box is filled from here, not the keyboard). */
function Keypad({ value, onChange, disabled }: { value: string; onChange: (v: string) => void; disabled: boolean }) {
  const add = (c: string) => {
    if (c === '-') return onChange(value.startsWith('-') ? value.slice(1) : '-' + value)
    if (c === '.' && value.includes('.')) return
    onChange(value + c)
  }
  return (
    <div className="keypad" role="group" aria-label="Numeric keypad">
      {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '-'].map((c) => <button key={c} type="button" disabled={disabled} onClick={() => add(c)}>{c === '-' ? '±' : c}</button>)}
      <button type="button" className="wide" disabled={disabled} onClick={() => onChange(value.slice(0, -1))} aria-label="Backspace">⌫</button>
      <button type="button" className="wide" disabled={disabled} onClick={() => onChange('')}>Clear</button>
    </div>
  )
}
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
  /** Practice: shows a calculator button beside Bookmark; `calcOn` marks it pressed while the calculator is open. */
  onCalc?: () => void
  calcOn?: boolean
  onReport?: (reason: string, text: string) => Promise<void>
  /** practice, free-preview question (unlocked by quota, not owned): the written solution is a paid perk —
   * correctness feedback (verdict, correct-option highlight) still shows, only the explanation is upsold. */
  solutionLocked?: { exam: string; examName: string }
  /** Keyboard: what the arrow keys / Enter (after checking) / M do on this screen. Practice and mocks pass these; review leaves shortcuts off. */
  /** Practice only: this question's private note and tags, and how to save a change. */
  note?: Note
  onNote?: (n: { note: string; tags: QTag[] }) => void
  nav?: { next?: () => void; prev?: () => void; mark?: () => void }
}

export function Question({ q, label, mode, response, onResponse, onCheck, crumbs, marked, locked, bookmarked, onBookmark, onCalc, calcOn, onReport, solutionLocked, nav, note, onNote }: QuestionProps) {
  const [noteOpen, setNoteOpen] = useState(false)
  const [draft, setDraft] = useState(note?.note ?? '')
  const gate = useUnlockGate()
  const [checked, setChecked] = useState(false)
  const [sol, setSol] = useState(mode === 'review')
  const [report, setReport] = useState<'closed' | 'open' | 'sent'>('closed')
  const [reason, setReason] = useState(REASONS[0])
  const [text, setText] = useState('')
  const [reportErr, setReportErr] = useState('')
  const mock = mode === 'mock', done = mode === 'review' || checked
  const neg = q.meta?.negative_fraction ?? {}
  const negMarks = negOf(q, neg)
  const KEYS = labelsOf(q), jee = mock && q.meta?.interface === 'jee'
  const attempted = isAttempted(q, response)
  const v = evaluate(q, response, neg)
  const opts = q.options ?? []
  const imgOpts = opts.some((o) => o.includes('!['))
  // options that only exist as buttons: the printed options are inside the question image
  const bare = opts.length > 0 && opts.every((o) => !o.trim())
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
  useShortcuts((a) => {
    switch (a.type) {
      case 'opt': if (a.i < opts.length && !disabled) { pick(a.i); return true } return false
      case 'enter':
        if (mock) { nav?.next?.(); return !!nav?.next }
        if (!done) { if (!attempted) return false; setChecked(true); onCheck?.(); return true }
        nav?.next?.(); return !!nav?.next
      case 'next': nav?.next?.(); return !!nav?.next
      case 'prev': nav?.prev?.(); return !!nav?.prev
      case 'solution': if (mock) return false; setSol((x) => !x); return true
      case 'bookmark': onBookmark?.(); return !!onBookmark
      case 'mark': nav?.mark?.(); return !!nav?.mark
    }
  }, mode !== 'review' && !locked)
  const isSel = (i: number) => (Array.isArray(response) ? response.includes(i) : response === i)
  const keys = new Set<number>(q.answer == null || q.type === 'nat' ? [] : Array.isArray(q.answer) ? q.answer : [q.answer as number])

  return (
    <article className="q">
      <div className="q-head">
        <span className="q-no">{label}</span>
        <span className={`pill ${q.type}`}>{q.type.toUpperCase()}</span>
        {q.verified && <span className="vmark" title={q.corrected ? 'The official key was wrong; the answer shown is the corrected one' : 'Answer key checked against the official key and an independent solve'}>✓ {q.corrected ? 'corrected key' : 'checked key'}</span>}
        <span className="q-marks">+{fmtMarks(marksOf(q))}{negMarks ? <> <span className="n">−{fmtMarks(negMarks)}</span></> : q.type !== 'mcq' ? ' · no negative' : ''}{q.partial ? ' · partial marks' : ''}</span>
        <span className="q-tools">
          {onCalc && <button className={`ibtn ${calcOn ? 'on acc' : ''}`} onClick={onCalc} aria-label="Calculator" aria-pressed={!!calcOn} title="Calculator">{I.calc}</button>}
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
              <input inputMode={jee ? 'none' : 'decimal'} placeholder={jee ? '' : '0.00'} aria-label="Numeric answer" disabled={disabled} readOnly={jee}
                value={typeof response === 'string' || typeof response === 'number' ? String(response) : ''}
                onChange={(e) => onResponse?.(e.target.value.replace(/[^0-9.eE+-]/g, ''))} />
            </div>
            {jee && <Keypad disabled={disabled} value={typeof response === 'string' ? response : typeof response === 'number' ? String(response) : ''} onChange={(v) => onResponse?.(v)} />}
            {done && !mock
              ? <div className="natfb" style={{ color: `var(--${v.status === 'correct' ? 'ok' : 'bad'})` }}>
                  {v.status === 'correct' ? '✓ Accepted' : attempted ? '✗ Not accepted' : 'Not answered'} · answer <b className="mono">{keyText(q)}</b>
                  {q.alt_answers?.length ? <> (also accepted: {q.alt_answers.map((k) => keyText(q, k)).join('; ')})</> : null}
                </div>
              : <div className="hint">{jee ? 'Enter the numerical value with the keypad' : 'Numeric answer · round as the question asks'}</div>}
          </>
        ) : (
          <>
            <div className={`opts ${q.type === 'msq' ? 'msq' : ''} ${imgOpts ? 'img' : ''} ${bare ? 'bare' : ''}`} role={q.type === 'msq' ? 'group' : 'radiogroup'}>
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
                    <span className="key">{KEYS[i]}</span>{!bare && <Md inline>{o}</Md>}<span className="tag">{tag}</span>
                  </button>
                )
              })}
            </div>
            {q.type === 'msq' && !done && <div className="hint">{q.partial ? `One or more correct · partial marks for each correct option if none is wrong${negMarks ? `, −${fmtMarks(negMarks)} for any wrong option` : ''}` : 'One or more correct · all-or-nothing, no negative marks'}</div>}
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
                <span className={`verdict ${v.status === 'correct' || v.status === 'partial' ? 'ok' : v.marks < 0 ? 'bad' : 'zero'}`}>
                  {{ correct: 'Correct', partial: 'Partly correct', wrong: 'Incorrect', unattempted: 'Not attempted', dropped: 'Dropped · not scored' }[v.status]}
                  {v.status !== 'dropped' && <span className="mk">{signed(v.marks)}</span>}
                </span>
                {v.status === 'wrong' && q.type === 'msq' && !q.partial && <span className="fine">all-or-nothing</span>}
              </>
            )}
            <button className={`btn ${done ? '' : 'ghost'} sm solbtn`} onClick={() => setSol(!sol)} aria-expanded={sol}>{sol ? 'Hide' : 'Show'} solution</button>
          </div>
          {sol && (
            solutionLocked ? (
              <div className="sol sol-locked">
                <h4>Solution</h4>
                <p>🔒 Unlock {solutionLocked.examName} to see the detailed step-by-step solution for every question.</p>
                <button className="btn primary sm" onClick={() => gate(solutionLocked.exam)}>Unlock {solutionLocked.examName} →</button>
              </div>
            ) : (
              <div className="sol">
                <div className="row between"><h4>Solution</h4><span className="pill ok">Answer: {keyText(q)}</span></div>
                {q.solution ? <Md>{q.solution}</Md> : <p className="muted">{q.slim ? 'Loading solution…' : 'No written solution yet.'}</p>}
              </div>
            )
          )}
          {onNote && (
            <div className="q-notes">
              <div className="q-tags">
                {(['confused', 'revisit'] as QTag[]).map((t) => {
                  const on = !!note?.tags.includes(t)
                  return <button key={t} type="button" className={`chip ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => onNote({ note: note?.note ?? draft, tags: on ? (note?.tags ?? []).filter((x) => x !== t) : [...(note?.tags ?? []), t] })}>{t === 'confused' ? 'Confused' : 'Revisit'}</button>
                })}
                {!noteOpen && !note?.note && <button type="button" className="chip" onClick={() => setNoteOpen(true)}>+ Add a note</button>}
              </div>
              {(noteOpen || !!note?.note) && (
                <textarea className="input q-note" rows={3} maxLength={2000} placeholder="Your private note: a trick, a formula, why you slipped…" aria-label="Private note" value={draft}
                  onChange={(e) => setDraft(e.target.value)} onBlur={() => { if (draft !== (note?.note ?? '')) onNote({ note: draft, tags: note?.tags ?? [] }) }} />
              )}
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
            {kindOf(q) === 'pyq' && (
              <span className="credit">{I.src}
                {(q.source_url ?? q.meta?.source_url)?.startsWith('http') ? <a href={q.source_url ?? q.meta?.source_url} target="_blank" rel="noreferrer">{q.source_label ?? q.meta?.source}</a> : <span>{q.source_label ?? q.meta?.source}</span>}
                <span className="lic" title={q.meta?.license}>{licenseBadge(q.meta?.license)}</span>
              </span>
            )}
            {onReport && <button className="linkbtn" onClick={() => setReport('open')}>Report an error</button>}
          </div>
        </>
      )}
    </article>
  )
}
