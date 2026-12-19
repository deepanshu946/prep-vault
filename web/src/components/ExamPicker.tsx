import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { useApp, useFocus, useOwnedExams } from '../state'
import { loadExamsCatalog, type ExamCatalogEntry } from '../lib/exams'
import { FALLBACK, FIELD, examFactSummary, groupCatalogExams } from '../lib/examPickerData'

/** Opens the exam picker from anywhere (Home, the exam chips, empty states). */
export const openPicker = () => window.dispatchEvent(new Event('qb-pick'))

const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true } as const
const Check = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
const Lock = () => <svg {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
const Cal = () => <svg {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg>

/**
 * On-demand exam switcher & picker modal.
 * Opens exclusively via `openPicker()` (`qb-pick` event) — never pops up automatically on page load.
 */
export function ExamPicker() {
  const { index, data, setTargets, setActive, active, notify } = useApp()
  const focus = useFocus(), owned = useOwnedExams()
  const [cat, setCat] = useState<ExamCatalogEntry[] | null>(null)
  const [open, setOpen] = useState(false)
  const [sel, setSel] = useState<string[]>([])
  const [field, setField] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const needs = !!data && !!index && focus.length === 0

  useEffect(() => { const on = () => setOpen(true); window.addEventListener('qb-pick', on); return () => window.removeEventListener('qb-pick', on) }, [])
  useEffect(() => { if (open && !cat) loadExamsCatalog().then((c) => setCat(c.exams), () => {}) }, [open, cat])
  useEffect(() => { if (open) { setSel(focus.filter((e) => !owned.includes(e))); setQ('') } }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => setOpen(false)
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

  const groups = useMemo(() => (cat && index ? groupCatalogExams(cat, index) : []), [cat, index])
  useEffect(() => {
    if (open && !field && groups.length) {
      setField((groups.find((g) => g.live.some((e) => sel.includes(e.id) || owned.includes(e.id))) ?? groups[0]).name)
    }
  }, [open, groups.length]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!open || !index) return null
  const tax = index.taxonomy
  const name = (id: string) => cat?.find((e) => e.id === id)?.name ?? tax.exams[id] ?? id
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const total = sel.length + owned.length

  const save = () => {
    if (!total) return
    const kept = (data?.profile.targets ?? []).filter((e) => !(e in tax.exams))
    setTargets([...kept, ...sel])
    const added = sel.find((e) => !focus.includes(e))
    const all = [...owned, ...sel]
    if (added) setActive(added)
    else if (!active || !all.includes(active)) setActive(all[0])
    setOpen(false)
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
                            <span className="xp-t"><b>{e.name}</b><small>{isOwned ? 'Unlocked · always yours' : examFactSummary(index, e.id).label}</small></span>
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
            <button type="button" className="btn ghost" onClick={close}>Cancel</button>
            <button type="button" className="btn primary" disabled={!total} onClick={save}>{needs ? 'Start preparing' : 'Save my exams'}</button>
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
