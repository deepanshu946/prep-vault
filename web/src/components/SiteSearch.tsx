import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router'
import { useActiveExam, useApp, useCatalog, useFocus, useFollowed } from '../state'
import { isTyping } from '../lib/shortcuts'
import { PAGES, searchSite, type Hit } from '../lib/search'
import { examSections, shortName } from './ui'

/** Opens the site search from anywhere (header button, empty states). */
export const openSearch = (q = '') => window.dispatchEvent(new CustomEvent('qb-search', { detail: q }))

const GROUP: Record<Hit['kind'], string> = { exam: 'Exams', chapter: 'Chapters', topic: 'Topics', paper: 'Mock tests', page: 'Pages', question: 'Search inside questions' }
const ICON: Record<Hit['kind'], React.ReactNode> = {
  exam: <path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />,
  chapter: <path d="M5 4h11l3 3v13H5zM9 11h6M9 15h6" />,
  topic: <path d="M5 7h14M5 12h14M5 17h9" />,
  paper: <><circle cx="12" cy="13" r="7" /><path d="M12 9v4l2.5 2M9.5 3h5" /></>,
  page: <path d="M4 12h16M14 6l6 6-6 6" />,
  question: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
}
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
export const SEARCH_KEY = isMac ? '⌘K' : 'Ctrl K'

/** Site-wide search: exams (all 78, with or without practice), chapters, topics, mock papers, pages, and question text. */
export function SiteSearch() {
  const { index } = useApp()
  const catalog = useCatalog()
  const focus = useFocus(), followed = useFollowed(), active = useActiveExam()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [cur, setCur] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const show = (e: Event) => { setQ((e as CustomEvent<string>).detail ?? ''); setOpen(true) }
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o); return }
      if (e.key === '/' && !isTyping(e.target) && !document.querySelector('[role="dialog"]')) { e.preventDefault(); setQ(''); setOpen(true) }
    }
    // prepvault.online/?q=gate opens the search with that text (the site search box Google can show for the site, see index.html)
    const deep = new URLSearchParams(location.search).get('q')
    if (deep) { setQ(deep); setOpen(true); history.replaceState(history.state, '', location.pathname + location.hash) }
    window.addEventListener('qb-search', show)
    document.addEventListener('keydown', key)
    return () => { window.removeEventListener('qb-search', show); document.removeEventListener('keydown', key) }
  }, [])
  useEffect(() => { if (open) { setCur(0); requestAnimationFrame(() => input.current?.focus()) } }, [open])
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  const mine = useMemo(() => (active ? [active, ...focus.filter((e) => e !== active)] : focus), [active, focus.join()])
  const hits = useMemo<Hit[]>(() => {
    if (!index) return []
    const short = (e: string) => (index.taxonomy.exams[e] ? shortName(index.taxonomy, e) : catalog?.find((x) => x.id === e)?.name ?? e)
    if (!q.trim()) {
      // nothing typed yet: your exams and the main pages, so the box is useful before the first key
      const yours: Hit[] = [...mine, ...followed].map((e) => ({ kind: 'exam', key: `e${e}`, label: catalog?.find((x) => x.id === e)?.name ?? short(e), sub: index.taxonomy.exams[e] ? 'Your exam · syllabus, dates and pattern' : 'Following · dates and syllabus', to: `/exams/${e}`, score: 0 }))
      return [...yours, ...PAGES.slice(0, 6).map((p) => ({ kind: 'page' as const, key: `p${p.to}`, label: p.label, sub: 'Page', to: p.to, score: 0 }))]
    }
    return searchSite(q, { index, catalog: catalog ?? [], mine, active, short, sections: (e) => examSections(index.taxonomy, e) })
  }, [q, index, catalog, mine, active, followed.join()])
  useEffect(() => { setCur(0) }, [q])
  useEffect(() => { list.current?.querySelector(`[data-i="${cur}"]`)?.scrollIntoView({ block: 'nearest' }) }, [cur])

  if (!open) return null
  const close = () => setOpen(false)
  const go = (h: Hit | undefined) => { if (!h) return; close(); nav(h.to) }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setCur((c) => Math.min(hits.length - 1, c + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setCur((c) => Math.max(0, c - 1)) }
    else if (e.key === 'Enter') { e.preventDefault(); go(hits[cur]) }
    else if (e.key === 'Escape') { e.preventDefault(); close() }
  }
  let last: Hit['kind'] | null = null
  return createPortal(
    <div className="ss-back" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className="ss" role="dialog" aria-modal="true" aria-label="Search Prep Vault" onKeyDown={onKey}>
        <div className="ss-in">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search exams, chapters, topics, papers or question text"
            aria-label="Search" role="combobox" aria-expanded="true" aria-controls="ss-list" aria-activedescendant={hits[cur] ? `ss-${cur}` : undefined} autoComplete="off" spellCheck={false} />
          <button className="ss-esc" onClick={close} aria-label="Close search">Esc</button>
        </div>
        <div className="ss-list" id="ss-list" role="listbox" ref={list}>
          {!q.trim() && <div className="ss-g">Jump to</div>}
          {hits.map((h, i) => {
            const head = q.trim() && h.kind !== last ? <div className="ss-g" key={`g${h.kind}`}>{GROUP[h.kind]}</div> : null
            last = h.kind
            return [head, (
              <button key={h.key} id={`ss-${i}`} data-i={i} role="option" aria-selected={i === cur} className={`ss-row${i === cur ? ' on' : ''}`} onMouseMove={() => cur !== i && setCur(i)} onClick={() => go(h)}>
                <span className={`ss-ic k-${h.kind}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICON[h.kind]}</svg></span>
                <span className="ss-t"><b>{h.label}</b><small>{h.sub}</small></span>
                <span className="ss-go" aria-hidden="true">↵</span>
              </button>
            )]
          })}
          {q.trim() && !hits.length && (
            <div className="ss-empty">
              <b>No match for “{q.trim()}”</b>
              <span>{q.trim().length < 3 ? 'Type at least 3 letters to search inside question text.' : 'Try an exam name (GATE, CLAT), a chapter (Thermodynamics) or a field (Law).'}</span>
            </div>
          )}
        </div>
        <div className="ss-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>Esc</kbd> close</span><span className="ss-hint">{SEARCH_KEY} or / from any page</span></div>
      </div>
    </div>,
    document.body,
  )
}
