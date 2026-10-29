import { useEffect, useRef, useState } from 'react'
import { useSticky } from '../lib/tabMemory'
import { Link } from 'react-router'
import { useAccess, useApp } from '../state'
import { useUnlockGate } from '../components/gateContext'
import { Question } from '../components/Question'
import { Select } from '../components/Select'
import { Md } from '../components/Md'
import { Empty } from '../components/Illustrations'
import { ErrorState, shortName } from '../components/ui'
import { FROM_DB, bookmarkTag, chapterOf, examsOf, loadChapter, loadQuestion, sourceTag } from '../lib/content'
import { hasFullAccess, unlockExamFor } from '../lib/paywall'
import { isCorrect } from '../lib/scoring'
import { useTitle } from '../lib/useTitle'
import type { Bookmark, Question as Q, Response } from '../lib/types'

/** Opens one bookmarked question in place so it can be attempted right here. */
function Attempt({ b }: { b: Bookmark }) {
  const { index, data, addAttempts, toggleBookmark, saveNote, report } = useApp()
  const access = useAccess()
  const gate = useUnlockGate()
  const [q, setQ] = useState<Q | null | undefined>(undefined)
  const [resp, setResp] = useState<Response>(null)
  const [err, setErr] = useState('')
  const since = useRef(Date.now())
  // one question by id; only a build without a database has to load the whole chapter file to find it
  useEffect(() => { (FROM_DB ? loadQuestion(b.qid) : loadChapter(b.subject, b.chapter).then((qs) => qs.find((x) => x.id === b.qid) ?? null)).then(setQ, (e) => setErr(e.message)) }, [b.qid])
  if (err) return <ErrorState title="Couldn't load this question" message={err} home={false} />
  if (q === undefined) return <div className="skel skel-card" role="status" aria-busy="true" aria-label="Loading question…" />
  if (!q) return <p className="muted">This question is no longer in the bank. <Link to={`/practice/${b.subject}/${b.chapter}`}>Open the chapter</Link></p>
  const tax = index!.taxonomy, chapter = chapterOf(tax, b.subject, b.chapter).chapter
  const exam = unlockExamFor(q) ?? chapter?.exams[0] ?? ''
  if (q.locked) return (
    <div className="empty" style={{ padding: 18 }}>
      <h3>This question is locked</h3>
      <p>Your free trial has ended or this exam isn't unlocked yet.</p>
      <button className="btn primary" onClick={() => gate(exam)}>Unlock {shortName(tax, exam)} →</button>
    </div>
  )
  const note = data?.notes.find((n) => n.qid === b.qid)
  return (
    <Question key={q.id} q={q} mode="practice" label={q.number ? `Q.${q.number}` : 'Question'} crumbs={`${sourceTag(q)} · ${chapter?.name ?? b.chapter}`}
      response={resp} onResponse={setResp}
      onCheck={() => addAttempts([{ qid: q.id, file: q.file!, subject: q.subject, chapter: q.chapter, subtopic: q.subtopic, exams: examsOf(q), ok: isCorrect(q, resp), at: Date.now(), ms: Math.min(Date.now() - since.current, 600000), mode: 'practice' }])}
      bookmarked onBookmark={() => toggleBookmark(b)} note={note}
      onNote={(n) => saveNote({ qid: q.id, subject: q.subject, chapter: q.chapter, note: n.note, tags: n.tags, at: Date.now() })}
      onReport={(reason, text) => report({ qid: q.id, reason, text })}
      solutionLocked={examsOf(q).some((e) => hasFullAccess(access, e)) ? undefined : { exam, examName: shortName(tax, exam) }} />
  )
}

/** /bookmarks: every saved question. Attempt it here, or open it in Practice where its chapter and filters are. */
export function Bookmarks() {
  useTitle('Bookmarks')
  const { data, index, toggleBookmark } = useApp()
  const [find, setFind] = useSticky('bookmarks:find', ''), [src, setSrc] = useSticky('bookmarks:src', ''), [sort, setSort] = useSticky<'new' | 'old'>('bookmarks:sort', 'new')
  const [open, setOpen] = useSticky<string | null>('bookmarks:open', null)
  if (!data || !index) return null
  const tax = index.taxonomy
  const sources = [...new Set(data.bookmarks.map(bookmarkTag))].sort()
  const needle = find.trim().toLowerCase()
  const list = data.bookmarks
    .filter((b) => (!src || bookmarkTag(b) === src) && (!needle || b.label.toLowerCase().includes(needle) || bookmarkTag(b).toLowerCase().includes(needle)))
    .sort((a, b) => (sort === 'new' ? b.at - a.at : a.at - b.at))

  return (
    <div className="bm-page">
      <div className="page-head">
        <span className="eyebrow">Saved for later</span>
        <h1>Bookmarks <span className="h-sub">{data.bookmarks.length}</span></h1>
        <p>Attempt a saved question right here, or open it in Practice to work through its whole chapter.</p>
      </div>
      {!data.bookmarks.length ? (
        <div className="card"><Empty kind="bookmark" title="No bookmarks yet" action={<Link className="btn primary" to="/practice">Start practising</Link>}>Tap the ribbon on any question to keep it here.</Empty></div>
      ) : (
        <>
          <div className="ptool card">
            <div className="ptool-row">
              <label className="psearch">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
                <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Search your bookmarks…" aria-label="Search bookmarks" />
              </label>
              <div className="ptool-right">
                {sources.length > 1 && <Select label="Source" value={src} onChange={setSrc} options={[{ value: '', label: 'All sources' }, ...sources.map((t) => ({ value: t, label: t }))]} />}
                <Select label="Sort" prefix="Sort" value={sort} onChange={(v) => setSort(v as 'new' | 'old')} options={[{ value: 'new', label: 'Newest first' }, { value: 'old', label: 'Oldest first' }]} />
              </div>
            </div>
            {(find.trim() || src) && <div className="pactive"><span className="pcount">Showing <b>{list.length}</b> of {data.bookmarks.length}</span><button className="linkbtn" style={{ margin: 0 }} onClick={() => { setFind(''); setSrc('') }}>Clear all</button></div>}
          </div>
          <div className="bm-rows">
            {list.map((b) => {
              const ch = chapterOf(tax, b.subject, b.chapter).chapter
              const isOpen = open === b.qid, link = `/practice/${b.subject}/${b.chapter}?q=${encodeURIComponent(b.qid)}`
              return (
                <article key={b.qid} className={`bm-row card${isOpen ? ' open' : ''}`}>
                  <div className="bm-head">
                    <div className="bm-main">
                      <div className="bm-meta"><span className="pill">{bookmarkTag(b)}</span><span className="fine">{ch?.name ?? b.chapter} · saved {new Date(b.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></div>
                      <Link to={link} className="bm-stem" title="Open in Practice"><Md inline>{b.label}</Md></Link>
                    </div>
                    <div className="bm-act">
                      <button className={`btn sm${isOpen ? '' : ' primary'}`} onClick={() => setOpen(isOpen ? null : b.qid)} aria-expanded={isOpen}>{isOpen ? 'Close' : 'Attempt'}</button>
                      <Link className="btn sm" to={link}>Open in Practice</Link>
                      <button className="ibtn" aria-label="Remove bookmark" title="Remove bookmark" onClick={() => { toggleBookmark(b); if (isOpen) setOpen(null) }}>×</button>
                    </div>
                  </div>
                  {isOpen && <div className="bm-attempt"><Attempt b={b} /></div>}
                </article>
              )
            })}
            {!list.length && <p className="muted">No bookmarks match.</p>}
          </div>
        </>
      )}
    </div>
  )
}
