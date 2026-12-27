import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { zoomStep } from '../lib/learn'

const Ico = ({ d, size = 18 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const I = {
  prev: 'M15 6l-6 6 6 6', next: 'M9 6l6 6-6 6', minus: 'M5 12h14', plus: 'M12 5v14M5 12h14',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', exit: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', rail: 'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 4v16',
  save: 'M12 4v11M7 10l5 5 5-5M5 20h14', search: 'M16 16l4.5 4.5M11 17.5a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13z', close: 'M6 6l12 12M18 6L6 18',
}
const NARROW = '(max-width:1000px)'
const clampScale = (s: number) => Math.max(0.25, Math.min(4, s))

interface Props {
  pdf: string; images: string[]; title: string; subtitle: string; fileName: string; backTo: string
  /** [section title, page it starts on] */
  topics: [string, number][]
  /** 0-based page from the URL; the reader reports the page it scrolls to through onPage */
  page: number; onPage: (i: number) => void
  /** extra panel content under the contents list: read alongside, practice link, neighbouring chapters */
  side?: ReactNode
}

/** Fast, zero-PDF.js sheet reader using lazy-loaded page images (`p-N.jpg`).
 *  Only page 1 (and nearby scrolled pages) are fetched on open; the full PDF downloads only when the user clicks Download PDF / Open PDF. */
export default function SheetReader({ pdf, images, title, subtitle, fileName, backTo, topics, page, onPage, side }: Props) {
  const root = useRef<HTMLDivElement>(null), scroller = useRef<HTMLDivElement>(null), railEl = useRef<HTMLDivElement>(null)
  const pageRefs = useRef<(HTMLDivElement | null)[]>([])
  const cur = useRef(page), onPageRef = useRef(onPage), lockUntil = useRef(0)
  onPageRef.current = onPage

  const n = images.length
  const [scale, setScale] = useState(1)
  const [full, setFull] = useState(false), [rail, setRail] = useState(true), [open, setOpen] = useState<null | 'contents' | 'pages'>(null)
  const [txt, setTxt] = useState(String(page + 1))
  const [q, setQ] = useState('')
  const [loaded, setLoaded] = useState<Record<number, true>>({})
  const [failed, setFailed] = useState<Record<number, true>>({})

  // Jump to initial page once mounted if opened with ?p=N
  useEffect(() => {
    cur.current = page
    setTxt(String(page + 1))
    if (page > 0) {
      lockUntil.current = Date.now() + 600
      pageRefs.current[page]?.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
  }, [images]) // eslint-disable-line react-hooks/exhaustive-deps

  // Track the visible page via IntersectionObserver as the user scrolls
  useEffect(() => {
    const el = scroller.current
    if (!el || !n) return
    const ratios = new Map<number, number>()
    const io = new IntersectionObserver((entries) => {
      if (Date.now() < lockUntil.current) return
      for (const e of entries) {
        const idx = Number((e.target as HTMLElement).dataset.idx)
        if (!Number.isNaN(idx)) ratios.set(idx, e.intersectionRatio)
      }
      let best = cur.current, bestR = -1
      for (const [idx, r] of ratios) {
        if (r > bestR) { bestR = r; best = idx }
      }
      if (bestR > 0 && best !== cur.current) {
        cur.current = best
        onPageRef.current(best)
      }
    }, { root: el, threshold: [0, 0.15, 0.35, 0.6, 0.85] })
    for (let i = 0; i < n; i++) {
      const node = pageRefs.current[i]
      if (node) io.observe(node)
    }
    return () => io.disconnect()
  }, [n, images])

  // Sync page input and scroll if the URL changed externally (contents click, thumbnail click, back/forward)
  useEffect(() => {
    setTxt(String(page + 1))
    if (page !== cur.current && page >= 0 && page < n) {
      cur.current = page
      lockUntil.current = Date.now() + 500
      pageRefs.current[page]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [page, n])

  // Keep the thumbnail of the current page in view
  useEffect(() => {
    const r = railEl.current, b = r?.children[page] as HTMLElement | undefined
    if (!r || !b) return
    if (b.offsetTop < r.scrollTop + 8 || b.offsetTop + b.offsetHeight > r.scrollTop + r.clientHeight - 8) r.scrollTop = b.offsetTop - 14
  }, [page, n])

  // Size reader cleanly under the sticky header on desktop
  useEffect(() => {
    const head = () => document.querySelector('.app-top')?.getBoundingClientRect().height ?? 56
    const place = () => root.current?.style.setProperty('--lr-hdr', `${head()}px`)
    place(); window.addEventListener('resize', place)
    if (!matchMedia('(max-width:700px)').matches) {
      const top = root.current?.getBoundingClientRect().top
      if (top !== undefined && top > head() + 8) window.scrollBy({ top: top - head() - 8 })
    }
    return () => window.removeEventListener('resize', place)
  }, [])

  // Ctrl/Cmd + wheel zooms smoothly around the page
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return
      e.preventDefault()
      setScale((s) => clampScale(s * Math.exp(-Math.max(-40, Math.min(40, e.deltaY)) * 0.01)))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const toggleFull = () => {
    if (full) { setFull(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}) }
    else { setFull(true); root.current?.requestFullscreen?.().catch(() => {}) }
  }
  useEffect(() => {
    const onFs = () => { if (!document.fullscreenElement) setFull(false) }
    document.addEventListener('fullscreenchange', onFs)
    document.documentElement.classList.add('lr-lock')
    return () => { document.removeEventListener('fullscreenchange', onFs); document.documentElement.classList.remove('lr-lock') }
  }, [])

  const goto = (i: number) => {
    if (i < 0 || i >= n) return
    cur.current = i
    lockUntil.current = Date.now() + 500
    onPageRef.current(i)
    pageRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const jump = (i: number) => { goto(i); if (matchMedia(NARROW).matches) setOpen(null) }
  const zoom = (dir: 1 | -1) => setScale((s) => zoomStep(s, dir))
  const fit = () => setScale(1)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test((e.target as HTMLElement)?.tagName ?? '')) return
      const s = scroller.current
      if (e.key === 'Escape') { if (open) setOpen(null); else if (full && !document.fullscreenElement) setFull(false); return }
      if (!s) return
      const sideways = s.scrollWidth > s.clientWidth + 2
      if (e.key === 'ArrowRight' && !sideways) goto(Math.min(cur.current + 1, n - 1))
      else if (e.key === 'ArrowLeft' && !sideways) goto(Math.max(cur.current - 1, 0))
      else if (e.key === '+' || e.key === '=') zoom(1)
      else if (e.key === '-') zoom(-1)
      else if (e.key === '0') fit()
      else if (e.key === 'f') toggleFull()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }) // eslint-disable-line react-hooks/exhaustive-deps

  const cp = page + 1
  const here = topics.filter(([, p]) => p === cp).map(([t]) => t)
  const running = here.length ? '' : [...topics].reverse().find(([, p]) => p <= cp)?.[0] ?? ''
  const on = (t: string) => here.includes(t) || t === running
  const pct = `${Math.round(scale * 100)}%`
  const commit = () => { const x = parseInt(txt, 10); if (x >= 1 && x <= n) goto(x - 1); else setTxt(String(page + 1)) }
  const filteredTopics = q.trim() ? topics.filter(([t]) => t.toLowerCase().includes(q.trim().toLowerCase())) : topics

  const tabs = (
    <div className="lr-tabs" role="tablist">
      <button role="tab" aria-selected={open === 'contents'} className={open === 'contents' ? 'on' : ''} onClick={() => setOpen('contents')}>Contents</button>
      <button role="tab" aria-selected={open === 'pages'} className={open === 'pages' ? 'on' : ''} onClick={() => setOpen('pages')}>Pages</button>
      <button className="lr-ib" aria-label="Close" onClick={() => setOpen(null)}><Ico d={I.close} /></button>
    </div>
  )

  return (
    <div ref={root} className={`lr${full ? ' full' : ''}${rail ? '' : ' no-rail'}`} data-open={open ?? ''}>
      <div className="lr-top">
        <Link className="lr-ib" to={backTo} aria-label="Back to the cheat sheets"><Ico d={I.prev} size={22} /></Link>
        <div className="lr-ttl"><b>{title}</b><span>{subtitle}</span></div>
        <a className="lr-ib" href={pdf} download={fileName} aria-label="Download the PDF"><Ico d={I.save} size={22} /></a>
      </div>

      <div className="lr-bar" role="toolbar" aria-label="Reader controls">
        <button className={`lr-ib only-wide${rail ? ' on' : ''}`} aria-label="Show page thumbnails" aria-pressed={rail} onClick={() => setRail((x) => !x)}><Ico d={I.rail} /></button>
        <button className="lr-ib only-narrow" aria-label="Contents and pages" onClick={() => setOpen('contents')}><Ico d={I.list} /></button>
        <span className="lr-sep" />
        <button className="lr-ib" aria-label="Previous page" disabled={page <= 0} onClick={() => goto(page - 1)}><Ico d={I.prev} /></button>
        <label className="lr-pg"><input className="lr-pn" inputMode="numeric" value={txt} aria-label="Page number" onChange={(e) => setTxt(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} /> of {n || '…'}</label>
        <button className="lr-ib" aria-label="Next page" disabled={!n || page >= n - 1} onClick={() => goto(page + 1)}><Ico d={I.next} /></button>
        <span className="lr-sep" />
        <button className="lr-ib" aria-label="Zoom out" onClick={() => zoom(-1)}><Ico d={I.minus} /></button>
        <button className="btn sm lr-zoom" onClick={fit} title="Fit to width" aria-label={`Zoom ${pct}, press to fit the width`}>{pct}</button>
        <button className="lr-ib" aria-label="Zoom in" onClick={() => zoom(1)}><Ico d={I.plus} /></button>
        <div className="lr-grow">
          <a className="btn sm" href={pdf} target="_blank" rel="noopener noreferrer">Open PDF ↗</a>
          <button className="btn sm" onClick={toggleFull} aria-pressed={full}><Ico d={full ? I.exit : I.full} size={16} />{full ? 'Exit full screen' : 'Full screen'}</button>
        </div>
      </div>

      <div className="lr-body">
        <nav className="lr-rail" aria-label="Pages">
          {tabs}
          <div className="lr-thumbs" ref={railEl}>
            {images.map((src, i) => {
              const cap = topics.filter(([, p]) => p === i + 1).map(([t]) => t)[0]
              return (
                <button key={i} className={i === page ? 'on' : ''} aria-label={`Page ${i + 1}`} aria-current={i === page ? 'page' : undefined} onClick={() => jump(i)}>
                  <img src={src} alt="" loading="lazy" decoding="async" width="92" height="130" />
                  <span className="mono fine">{i + 1}</span>
                  {cap && <span className="cap">{cap}</span>}
                </button>
              )
            })}
          </div>
        </nav>

        <div className="lr-stage">
          <div className="lr-scroll" ref={scroller} tabIndex={0} aria-label={`${title} cheat sheet, scrollable pages`}>
            {n === 0 ? (
              <div className="lr-msg" role="alert">
                <b>Preview images unavailable</b>
                <span>Download or open the PDF directly to read this sheet.</span>
                <div className="row"><a className="btn sm primary" href={pdf} download={fileName}>Download PDF</a></div>
              </div>
            ) : (
              <div className="lr-pages" style={{ '--lr-scale': scale } as React.CSSProperties}>
                {images.map((src, i) => (
                  <div key={src} data-idx={i} ref={(el) => { pageRefs.current[i] = el }} className={`lr-img-page${loaded[i] ? ' is-ready' : ''}`}>
                    {failed[i] ? (
                      <div className="lr-img-err">
                        <span>Page {i + 1} didn't load.</span>
                        <a className="btn sm" href={pdf} target="_blank" rel="noopener noreferrer">Open PDF ↗</a>
                      </div>
                    ) : (
                      <img
                        src={src}
                        alt={`${title} — page ${i + 1}`}
                        loading={Math.abs(i - page) <= 1 ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={i === page ? 'high' : 'auto'}
                        onDoubleClick={() => setScale((s) => (s > 1.05 ? 1 : 1.75))}
                        onLoad={() => setLoaded((prev) => (prev[i] ? prev : { ...prev, [i]: true }))}
                        onError={() => setFailed((prev) => (prev[i] ? prev : { ...prev, [i]: true }))}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="lr-side" aria-label="Contents">
          {tabs}
          <div className="lr-side-in">
            <form className="lr-find" role="search" onSubmit={(e) => { e.preventDefault(); if (filteredTopics.length) jump(filteredTopics[0][1] - 1) }}>
              <label><Ico d={I.search} size={16} /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jump to topic" aria-label="Filter topics in this sheet" /></label>
              {q && <span className="fine mono" aria-live="polite">{filteredTopics.length}</span>}
            </form>
            <div className="lr-toc">
              <h3>In this sheet</h3>
              <ol>
                {filteredTopics.length === 0 ? <li className="muted fine" style={{ padding: '6px 8px' }}>No matching topic</li> : filteredTopics.map(([t, p], i) => (
                  <li key={`${t}-${i}`}><button className={on(t) ? 'on' : ''} aria-current={on(t) ? 'true' : undefined} onClick={() => jump(p - 1)}><span>{t}</span><span className="mono fine">p. {p}</span></button></li>
                ))}
              </ol>
            </div>
            {side}
          </div>
        </aside>
      </div>

      <div className="lr-pill">
        <div role="toolbar" aria-label="Reader controls">
          <button className="lr-ib on" aria-label="Contents and pages" onClick={() => setOpen('contents')}><Ico d={I.list} size={22} /></button>
          <button className="lr-ib" aria-label="Previous page" disabled={page <= 0} onClick={() => goto(page - 1)}><Ico d={I.prev} size={22} /></button>
          <span className="mono lr-pgn" aria-live="polite">{page + 1} / {n || '…'}</span>
          <button className="lr-ib" aria-label="Next page" disabled={!n || page >= n - 1} onClick={() => goto(page + 1)}><Ico d={I.next} size={22} /></button>
          <button className="lr-ib" aria-label="Fit the page to the screen width" onClick={fit}><Ico d={I.full} size={22} /></button>
        </div>
      </div>

      {open && <button className="lr-scrim" aria-label="Close" onClick={() => setOpen(null)} />}
    </div>
  )
}
