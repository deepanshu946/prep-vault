import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router'
import { useApp, useCatalog, useFocus, useFollowed, useNeedsPick, useOwnedExams } from '../state'
import { hasPractice, type ExamCatalogEntry } from '../lib/exams'
import { norm, rank } from '../lib/search'

/** Opens the exam picker from anywhere (header switcher, Home, empty states). */
export const openPicker = () => window.dispatchEvent(new Event('qb-pick'))
const BROWSING = 'qb-browsing' // "Just browsing" closes the forced picker for this tab only

const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true } as const
const FIELD: Record<string, { cls: string; icon: React.ReactNode }> = {
  'Engineering': { cls: 'f-eng', icon: <svg {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" /></svg> },
  'Medical': { cls: 'f-med', icon: <svg {...p}><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" /></svg> },
  'Science & Research': { cls: 'f-sci', icon: <svg {...p}><path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 14h9" /></svg> },
  'Law': { cls: 'f-law', icon: <svg {...p}><path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8" /></svg> },
  'Management': { cls: 'f-mba', icon: <svg {...p}><path d="M4 19V10M10 19V5M16 19v-7M2 19h20" /></svg> },
  'Civil Services & Defence': { cls: 'f-gov', icon: <svg {...p}><path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></svg> },
  'SSC': { cls: 'f-ssc', icon: <svg {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg> },
  'Banking': { cls: 'f-bank', icon: <svg {...p}><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></svg> },
  'Railways': { cls: 'f-rail', icon: <svg {...p}><rect x="6" y="3" width="12" height="14" rx="3" /><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4M9.5 14h.01M14.5 14h.01" /></svg> },
  'Teaching': { cls: 'f-teach', icon: <svg {...p}><path d="M3 5h18v11H3zM8 21l4-5 4 5" /></svg> },
  'Design': { cls: 'f-des', icon: <svg {...p}><path d="M12 20a8 8 0 1 1 8-8c0 2-1.5 3-3 3h-2a2 2 0 0 0-1 3.7A1 1 0 0 1 12 20z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7.5" r="1" /><circle cx="14.5" cy="7.5" r="1" /></svg> },
  'Commerce': { cls: 'f-com', icon: <svg {...p}><path d="M7 4h10M7 9h10M10 9c4 0 4 6 0 6H7l7 6" /></svg> },
}
/** Fields in the order most students look for them (by how many sit those exams), not by how much content we have. */
const FIELD_ORDER = ['Engineering', 'Medical', 'Civil Services & Defence', 'SSC', 'Banking', 'Management', 'Science & Research', 'Railways', 'Law', 'Teaching', 'Commerce', 'Design']
const fieldOf = (c: string) => FIELD[c] ?? { cls: 'f-sci', icon: FIELD['Science & Research'].icon }

/** The exam picker. Opens by itself for anyone with no exams (new guest, new account, or all exams removed), and from openPicker(). */
export function ExamPicker() {
  const { index, data, setTargets, setActive, active, notify } = useApp()
  const catalog = useCatalog()
  const focus = useFocus(), followed = useFollowed(), owned = useOwnedExams()
  const needs = useNeedsPick()
  const { pathname } = useLocation()
  const [manual, setManual] = useState(false)
  const [browsing, setBrowsing] = useState(() => { try { return sessionStorage.getItem(BROWSING) === '1' } catch { return false } })
  const [sel, setSel] = useState<string[]>([])
  const [field, setField] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const box = useRef<HTMLDivElement>(null)
  // forced only on the main pages: never over a policy page, the unlock page or an exam's own page someone was sent to
  const forcedHere = pathname === '/' || pathname.startsWith('/practice') || pathname === '/dashboard' || pathname === '/mocks' || pathname === '/tests'
  const forced = needs && !browsing && forcedHere && !!data
  const open = manual || forced

  useEffect(() => { const on = () => setManual(true); window.addEventListener('qb-pick', on); return () => window.removeEventListener('qb-pick', on) }, [])
  useEffect(() => { if (open) { setSel([...focus.filter((e) => !owned.includes(e)), ...followed]); setQ('') } }, [open])
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape' && !forced) setManual(false) }
    document.addEventListener('keydown', key)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', key) }
  }, [open, forced])

  const groups = useMemo(() => {
    if (!catalog || !index) return []
    const qty = (e: ExamCatalogEntry) => Object.values(index.counts[e.id] ?? {}).reduce((t, c) => t + c.n, 0)
    const by = new Map<string, { live: ExamCatalogEntry[]; soon: ExamCatalogEntry[] }>()
    for (const e of catalog) {
      const g = by.get(e.category) ?? by.set(e.category, { live: [], soon: [] }).get(e.category)!
      ;(hasPractice(index, e.id) ? g.live : g.soon).push(e)
    }
    const order = (n: string) => { const i = FIELD_ORDER.indexOf(n); return i < 0 ? 99 : i }
    return [...by].map(([name, g]) => ({ name, live: g.live.sort((a, b) => qty(b) - qty(a)), soon: g.soon, n: g.live.reduce((t, e) => t + qty(e), 0) }))
      .sort((a, b) => order(a.name) - order(b.name) || b.n - a.n)
  }, [catalog, index])
  useEffect(() => { if (open && !field && groups.length) setField(groups.find((g) => g.live.some((e) => sel.includes(e.id)))?.name ?? groups[0].name) }, [open, groups.length])

  if (!open || !index) return null
  const tax = index.taxonomy
  const name = (id: string) => catalog?.find((e) => e.id === id)?.name ?? tax.exams[id] ?? id
  const facts = (id: string) => {
    const n = Object.values(index.counts[id] ?? {}).reduce((t, c) => t + c.n, 0), pp = index.papers.filter((x) => x.exam === id).length
    return `${n.toLocaleString('en-IN')} questions${pp ? ` · ${pp} paper${pp === 1 ? '' : 's'}` : ''}`
  }
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const close = () => {
    if (forced) { try { sessionStorage.setItem(BROWSING, '1') } catch { /* private mode: closes for this view only */ } setBrowsing(true) }
    setManual(false)
  }
  const save = () => {
    if (!sel.length && !owned.length) return
    setTargets(sel)
    const all = [...owned, ...sel]
    if (!active || !all.includes(active)) setActive(all.find((e) => tax.exams[e]) ?? all[0])
    setManual(false)
    notify(sel.length + owned.length === 1 ? `${name(all[0])} is your exam now` : `Saved your ${all.length} exams`)
  }

  const needle = norm(q), words = needle.split(' ').filter(Boolean)
  const hit = (e: ExamCatalogEntry) => !words.length || rank(`${e.name} ${e.id.replace(/_/g, ' ')} ${tax.exam_syllabus?.[e.id]?.short ?? ''}`, words, needle) > 0 || rank(e.category, words, needle) > 0
  const shown = words.length ? groups.map((g) => ({ ...g, live: g.live.filter(hit), soon: g.soon.filter(hit) })).filter((g) => g.live.length + g.soon.length) : groups.filter((g) => g.name === field)
  const picked = (g: (typeof groups)[number]) => [...g.live, ...g.soon].filter((e) => sel.includes(e.id) || owned.includes(e.id)).length

  const Card = (e: ExamCatalogEntry) => {
    const isOwned = owned.includes(e.id), on = isOwned || sel.includes(e.id)
    return (
      <button key={e.id} type="button" className="xp-exam" aria-pressed={on} disabled={isOwned} onClick={() => toggle(e.id)} title={isOwned ? 'You own this exam, so it is always one of your exams' : undefined}>
        <span className={`bub${on ? ' on' : ''}`} aria-hidden="true" />
        <span className="xp-t"><b>{e.name}</b><small>{isOwned ? 'Unlocked · always yours' : facts(e.id)}</small></span>
      </button>
    )
  }
  const Soon = (e: ExamCatalogEntry) => {
    const on = sel.includes(e.id)
    return <button key={e.id} type="button" className="xp-soon" aria-pressed={on} onClick={() => toggle(e.id)} title={on ? 'Following: dates, syllabus and countdown on Home' : 'Follow for dates, syllabus and a countdown'}>{on && <span className="bub sm on" aria-hidden="true" />}{e.name}</button>
  }
  const total = sel.length + owned.length

  return createPortal(
    <div className="xp-back" onMouseDown={(e) => { if (e.target === e.currentTarget && !forced) close() }}>
      <div className="xp" role="dialog" aria-modal="true" aria-labelledby="xp-h" ref={box}>
        <div className="xp-grab" aria-hidden="true" />
        <header className="xp-head">
          <div>
            <h2 id="xp-h">{forced ? 'Which exams are you preparing for?' : 'Your exams'}</h2>
            <p>Pick one or more. Home, Practice, Mocks and your Dashboard show only these, and you can change them anytime.</p>
          </div>
          <label className="xp-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${catalog?.length ?? ''} exams`} aria-label="Search exams" autoComplete="off" />
            {q && <button type="button" className="xp-clear" onClick={() => setQ('')} aria-label="Clear search">×</button>}
          </label>
          {!forced && <button type="button" className="ibtn xp-x" onClick={close} aria-label="Close">×</button>}
        </header>
        <div className="xp-body">
          <nav className="xp-fields" aria-label="Fields">
            {groups.map((g) => {
              const f = fieldOf(g.name), n = picked(g)
              return (
                <button key={g.name} type="button" className={`xp-field ${f.cls}`} aria-current={!words.length && g.name === field} onClick={() => { setField(g.name); setQ('') }}>
                  <span className="xp-g">{f.icon}</span><span className="xp-fn">{g.name}</span>
                  <span className={`xp-n${n ? ' sel' : ''}`}>{n || g.live.length + g.soon.length}</span>
                </button>
              )
            })}
          </nav>
          <div className="xp-exams">
            {!catalog && <div className="skel-grid">{[0, 1, 2, 3].map((i) => <div key={i} className="skel skel-card" />)}</div>}
            {shown.map((g) => (
              <section key={g.name} className="xp-sec">
                <h3>{g.name}</h3>
                {g.live.length > 0 && <div className="xp-grid">{g.live.map(Card)}</div>}
                {g.soon.length > 0 && <>
                  <h4>Dates and syllabus only <span>Practice coming soon. Follow to get the countdown and dates on Home.</span></h4>
                  <div className="xp-soons">{g.soon.map(Soon)}</div>
                </>}
              </section>
            ))}
            {catalog && words.length > 0 && !shown.length && <p className="muted xp-none">No exam matches “{q.trim()}”. Try a short name like GATE, CLAT or SSC.</p>}
          </div>
        </div>
        <footer className="xp-foot">
          <div className="xp-tray" aria-live="polite">
            {total ? <>
              {owned.map((e) => <span key={e} className="xp-chip own">{name(e)}</span>)}
              {sel.map((e) => <span key={e} className="xp-chip">{name(e)}<button type="button" onClick={() => toggle(e)} aria-label={`Remove ${name(e)}`}>×</button></span>)}
            </> : <span className="xp-empty">Pick at least one exam to continue</span>}
          </div>
          <div className="xp-act">
            <button type="button" className="btn ghost" onClick={close}>{forced ? 'Just browsing' : 'Cancel'}</button>
            <button type="button" className="btn primary" disabled={!total} onClick={save}>{forced ? 'Start preparing' : 'Save my exams'}</button>
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
