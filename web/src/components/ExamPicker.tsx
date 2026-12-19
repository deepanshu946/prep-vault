import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router'
import { useApp, useFocus, useOwnedExams } from '../state'
import { hasPractice, loadExamsCatalog, type ExamCatalogEntry } from '../lib/exams'

/** Opens the exam picker from anywhere (Home, the exam chips, empty states). */
export const openPicker = () => window.dispatchEvent(new Event('qb-pick'))
const DISMISSED = 'qb-pick-dismissed' // "Just browsing" keeps the automatic popup away for a few days (stored as a timestamp)
const QUIET = 3 * 24 * 3600 * 1000
const wasDismissed = () => { try { return Date.now() - Number(localStorage.getItem(DISMISSED)) < QUIET } catch { return false } }
const DELAY = 1000 // the popup appears this long after the visitor's first touch, scroll or key press, never on its own

const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true } as const
/** One line icon and one theme colour pair per field of study. Colours are tokens, so every theme recolours them. */
const FIELD: Record<string, { tone: string; icon: ReactNode }> = {
  'Engineering': { tone: 'accent', icon: <svg {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" /></svg> },
  'GATE': { tone: 'accent', icon: <svg {...p}><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3M9 9h6v6H9z" /></svg> },
  'Medical': { tone: 'bad', icon: <svg {...p}><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" /></svg> },
  'Science & Research': { tone: 'review', icon: <svg {...p}><path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 14h9" /></svg> },
  'Law': { tone: 'warn', icon: <svg {...p}><path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8" /></svg> },
  'Management': { tone: 'ok', icon: <svg {...p}><path d="M4 19V10M10 19V5M16 19v-7M2 19h20" /></svg> },
  'Civil Services & Defence': { tone: 'accent', icon: <svg {...p}><path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></svg> },
  'Police & Intelligence': { tone: 'review', icon: <svg {...p}><path d="M12 3l8 3v6c0 4.5-3.3 8.2-8 9-4.7-.8-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg> },
  'SSC': { tone: 'ok', icon: <svg {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg> },
  'Banking': { tone: 'warn', icon: <svg {...p}><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></svg> },
  'Railways': { tone: 'bad', icon: <svg {...p}><rect x="6" y="3" width="12" height="14" rx="3" /><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4M9.5 14h.01M14.5 14h.01" /></svg> },
  'Teaching': { tone: 'review', icon: <svg {...p}><path d="M3 5h18v11H3zM8 21l4-5 4 5" /></svg> },
  'Design': { tone: 'ok', icon: <svg {...p}><path d="M12 20a8 8 0 1 1 8-8c0 2-1.5 3-3 3h-2a2 2 0 0 0-1 3.7A1 1 0 0 1 12 20z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7.5" r="1" /><circle cx="14.5" cy="7.5" r="1" /></svg> },
  'Commerce': { tone: 'accent', icon: <svg {...p}><path d="M7 4h10M7 9h10M10 9c4 0 4 6 0 6H7l7 6" /></svg> },
}
const FALLBACK = FIELD['Science & Research']
/** Fields in the order most students look for them (by how many sit those exams). */
const FIELD_ORDER = ['Engineering', 'GATE', 'Medical', 'Civil Services & Defence', 'Police & Intelligence', 'SSC', 'Banking', 'Management', 'Science & Research', 'Railways', 'Law', 'Teaching', 'Commerce', 'Design']

const Check = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
const Lock = () => <svg {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
const Cal = () => <svg {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg>

/**
 * The exam picker. Opens by itself one second after the visitor first interacts with Home (touch, scroll, key), for anyone with no exam yet
 * (new guest, new account), and from
 * openPicker() for everyone else. What is ticked becomes the student's exams; the first new one becomes the one the site shows.
 * Any practice exam can be picked, bought or not: without a purchase it gets the 7-day trial, then the free preview.
 */
export function ExamPicker() {
  const { index, data, setTargets, setActive, active, notify } = useApp()
  const focus = useFocus(), owned = useOwnedExams()
  const { pathname } = useLocation()
  const [cat, setCat] = useState<ExamCatalogEntry[] | null>(null)
  const [manual, setManual] = useState(false)
  const [touched, setTouched] = useState(false) // the visitor has used the page: a popup over a page nobody has touched hurts a search landing (Google's intrusive-interstitial rule) and its load speed
  const [due, setDue] = useState(false) // the one-second wait is over
  const [skipped, setSkipped] = useState(wasDismissed)
  const [sel, setSel] = useState<string[]>([])
  const [field, setField] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const needs = !!data && !!index && focus.length === 0
  const auto = needs && !skipped && pathname === '/' // only on Home: never over a policy page, an exam page or a checkout someone was sent to
  const open = manual || (auto && due)

  useEffect(() => {
    if (!auto || touched) return
    const on = () => setTouched(true), evs = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const
    evs.forEach((e) => window.addEventListener(e, on, { once: true, passive: true }))
    return () => evs.forEach((e) => window.removeEventListener(e, on))
  }, [auto, touched])
  useEffect(() => {
    if (!auto || !touched) { setDue(false); return }
    const t = setTimeout(() => setDue(true), DELAY)
    return () => clearTimeout(t)
  }, [auto, touched])
  useEffect(() => { const on = () => setManual(true); window.addEventListener('qb-pick', on); return () => window.removeEventListener('qb-pick', on) }, [])
  useEffect(() => { if (open && !cat) loadExamsCatalog().then((c) => setCat(c.exams), () => {}) }, [open, cat])
  useEffect(() => { if (open) { setSel(focus.filter((e) => !owned.includes(e))); setQ('') } }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
  const close = () => {
    if (auto) {
      try { localStorage.setItem(DISMISSED, String(Date.now())) } catch { /* private mode: it may come back on the next visit */ }
      setSkipped(true)
      notify('Browsing without an exam. Pick one anytime from Home.')
    }
    setManual(false)
  }
  const closeRef = useRef(close)
  closeRef.current = close
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow, from = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    box.current?.focus({ preventScroll: true }) // into the dialog, but not the search box: that would raise the keyboard on phones
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') closeRef.current() }
    document.addEventListener('keydown', key)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', key); from?.focus?.({ preventScroll: true }) }
  }, [open])

  const groups = useMemo(() => {
    if (!cat || !index) return []
    const qty = (e: ExamCatalogEntry) => Object.values(index.counts[e.id] ?? {}).reduce((t, c) => t + c.n, 0)
    const by = new Map<string, { live: ExamCatalogEntry[]; soon: ExamCatalogEntry[] }>()
    for (const e of cat) {
      const g = by.get(e.category) ?? by.set(e.category, { live: [], soon: [] }).get(e.category)!
      ;(hasPractice(index, e.id) ? g.live : g.soon).push(e)
    }
    const order = (n: string) => { const i = FIELD_ORDER.indexOf(n); return i < 0 ? 99 : i }
    return [...by].map(([name, g]) => ({ name, live: g.live.sort((a, b) => qty(b) - qty(a)), soon: g.soon }))
      .sort((a, b) => order(a.name) - order(b.name))
  }, [cat, index])
  useEffect(() => { if (open && !field && groups.length) setField((groups.find((g) => g.live.some((e) => sel.includes(e.id) || owned.includes(e.id))) ?? groups[0]).name) }, [open, groups.length]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!open || !index) return null
  const tax = index.taxonomy
  const name = (id: string) => cat?.find((e) => e.id === id)?.name ?? tax.exams[id] ?? id
  const facts = (id: string) => {
    const n = Object.values(index.counts[id] ?? {}).reduce((t, c) => t + c.n, 0), pp = index.papers.filter((x) => x.exam === id).length
    return `${n.toLocaleString('en-IN')} questions${pp ? ` · ${pp} paper${pp === 1 ? '' : 's'}` : ''}`
  }
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const total = sel.length + owned.length
  const save = () => {
    if (!total) return
    // ids the picker cannot show (exams without practice yet) are kept as they were
    const kept = (data?.profile.targets ?? []).filter((e) => !(e in tax.exams))
    setTargets([...kept, ...sel])
    const added = sel.find((e) => !focus.includes(e)) // the exam just chosen becomes the one the site shows
    const all = [...owned, ...sel]
    if (added) setActive(added)
    else if (!active || !all.includes(active)) setActive(all[0])
    setManual(false)
    notify(total === 1 ? `${name(all[0])} is your exam now` : `Saved your ${total} exams`)
  }

  const needle = q.trim().toLowerCase()
  const hit = (e: ExamCatalogEntry) => !needle || e.name.toLowerCase().includes(needle) || e.id.replace(/_/g, ' ').includes(needle) || e.category.toLowerCase().includes(needle)
  const shown = needle
    ? groups.map((g) => ({ ...g, live: g.live.filter(hit), soon: g.soon.filter(hit) })).filter((g) => g.live.length + g.soon.length)
    : groups.filter((g) => g.name === field)
  const picked = (g: (typeof groups)[number]) => g.live.filter((e) => sel.includes(e.id) || owned.includes(e.id)).length

  return createPortal(
    <div className="xp-back" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className="xp" role="dialog" aria-modal="true" aria-labelledby="xp-h" tabIndex={-1} ref={box}>
        <header className="xp-head">
          <div className="xp-title">
            <h2 id="xp-h">{needs ? 'Which exam are you preparing for?' : 'Your exams'}</h2>
            <p>Pick one or more.<span className="xp-more"> Home, Practice, Mocks and your Dashboard follow them, and you can change them anytime.</span></p>
          </div>
          <button type="button" className="ibtn xp-x" onClick={close} aria-label="Close"><svg {...p}><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          <label className="xp-search">
            <svg {...p}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${cat?.length ?? ''} exams`} aria-label="Search exams" autoComplete="off" />
          </label>
        </header>
        <div className="xp-body">
          <nav className="xp-fields" aria-label="Fields of study">
            {groups.map((g) => {
              const f = FIELD[g.name] ?? FALLBACK, n = picked(g)
              return (
                <button key={g.name} type="button" className={`xp-field t-${f.tone}`} aria-current={!needle && g.name === field} onClick={(e) => { setField(g.name); setQ(''); list.current?.scrollTo(0, 0); e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }) }}>
                  <span className="xp-ic">{f.icon}</span><span className="xp-fn">{g.name}</span>
                  <span className={`xp-n${n ? ' sel' : ''}`}>{n || g.live.length + g.soon.length}</span>
                </button>
              )
            })}
          </nav>
          <div className="xp-exams" ref={list}>
            {!cat && <p className="muted">Loading exams…</p>}
            {shown.map((g) => {
              const f = FIELD[g.name] ?? FALLBACK
              return (
                <section key={g.name} className="xp-sec">
                  {needle && <h3>{g.name}</h3>}
                  {g.live.length > 0 && (
                    <div className="xp-grid">
                      {g.live.map((e) => {
                        const isOwned = owned.includes(e.id), on = isOwned || sel.includes(e.id)
                        return (
                          <button key={e.id} type="button" className={`xp-exam t-${f.tone}`} aria-pressed={on} disabled={isOwned} onClick={() => toggle(e.id)} title={isOwned ? 'You own this exam, so it is always one of yours' : undefined}>
                            <span className="xp-ic">{f.icon}</span>
                            <span className="xp-t"><b>{e.name}</b><small>{isOwned ? 'Unlocked · always yours' : facts(e.id)}</small></span>
                            <span className="xp-box" aria-hidden="true">{isOwned ? <Lock /> : on ? <Check /> : null}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}
                  {g.soon.length > 0 && (
                    <>
                      <h4>Dates and syllabus only<span>Practice is not ready for these yet. Open one to see its dates and syllabus.</span></h4>
                      <div className="xp-soons">{g.soon.map((e) => <Link key={e.id} to={`/exams/${e.id}`} className="xp-soon" onClick={close}><Cal />{e.name}</Link>)}</div>
                    </>
                  )}
                </section>
              )
            })}
            {cat && !shown.length && <p className="muted xp-none">No exam matches “{q.trim()}”. Try a short name like GATE, CLAT or SSC.</p>}
          </div>
        </div>
        <footer className="xp-foot">
          <div className="xp-tray" aria-live="polite">
            {total ? <>
              {owned.map((e) => <span key={e} className="xp-chip own"><Lock />{name(e)}</span>)}
              {sel.map((e) => <span key={e} className="xp-chip">{name(e)}<button type="button" onClick={() => toggle(e)} aria-label={`Remove ${name(e)}`}><svg {...p}><path d="M6 6l12 12M18 6L6 18" /></svg></button></span>)}
            </> : <span className="xp-empty">Tick at least one exam to continue</span>}
          </div>
          <div className="xp-act">
            <button type="button" className="btn ghost" onClick={close}>{needs ? 'Just browsing' : 'Cancel'}</button>
            <button type="button" className="btn primary" disabled={!total} onClick={save}>{needs ? 'Start preparing' : 'Save my exams'}</button>
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
