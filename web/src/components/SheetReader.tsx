import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import 'pdfjs-dist/legacy/web/pdf_viewer.css'
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import type { EventBus, PDFViewer } from 'pdfjs-dist/legacy/web/pdf_viewer.mjs'
import type { PDFDocumentProxy } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { zoomStep } from '../lib/learn'

const Ico = ({ d, size = 18 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const I = {
  prev: 'M15 6l-6 6 6 6', next: 'M9 6l6 6-6 6', up: 'M6 15l6-6 6 6', down: 'M6 9l6 6 6-6', minus: 'M5 12h14', plus: 'M12 5v14M5 12h14',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', exit: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', rail: 'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 4v16',
  save: 'M12 4v11M7 10l5 5 5-5M5 20h14', search: 'M16 16l4.5 4.5M11 17.5a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13z', close: 'M6 6l12 12M18 6L6 18',
}
const NARROW = '(max-width:1000px)'

/** Zoom that fits the page to the pane with a small gutter (wider on desktop than on a phone), capped so a huge monitor does not blow the page up. */
const fitScale = (v: PDFViewer) => {
  const pv = v.getPageView(0)
  if (!pv) return 1
  const gutter = matchMedia('(max-width:700px)').matches ? 6 : 16, pts = pv.viewport.width / pv.viewport.scale
  return Math.min((v.container.clientWidth - 2 * gutter) / ((pts * 96) / 72), 1.5)
}

interface Props {
  pdf: string; title: string; subtitle: string; fileName: string; backTo: string
  /** [section title, page it starts on] */
  topics: [string, number][]
  /** 0-based page from the URL; the reader reports the page it scrolls to through onPage */
  page: number; onPage: (i: number) => void
  /** extra panel content under the contents list: read alongside, practice link, neighbouring chapters */
  side?: ReactNode
}

/** The sheet as a real PDF (pdf.js): smooth continuous scroll, zoom (buttons, ctrl+wheel, pinch, double tap), selectable text, search, thumbnails and full screen.
 *  Desktop is a three-pane workbench; on a phone it becomes a full-screen reader with a floating control pill and bottom sheets. */
export default function SheetReader({ pdf, title, subtitle, fileName, backTo, topics, page, onPage, side }: Props) {
  const root = useRef<HTMLDivElement>(null), scroller = useRef<HTMLDivElement>(null), pagesEl = useRef<HTMLDivElement>(null), railEl = useRef<HTMLDivElement>(null)
  const thumbs = useRef<(HTMLCanvasElement | null)[]>([])
  const viewer = useRef<PDFViewer | null>(null), bus = useRef<EventBus | null>(null), doc = useRef<PDFDocumentProxy | null>(null)
  const fitMode = useRef(true) // true until the student zooms by hand; then the zoom stays put when the pane resizes
  const cur = useRef(-1), ready = useRef(false), pageRef = useRef(page), onPageRef = useRef(onPage)
  pageRef.current = page; onPageRef.current = onPage

  const [state, setState] = useState<'load' | 'ok' | 'err'>('load'), [tries, setTries] = useState(0)
  const [n, setN] = useState(0), [scale, setScale] = useState(1)
  const [full, setFull] = useState(false), [rail, setRail] = useState(true), [open, setOpen] = useState<null | 'contents' | 'pages'>(null)
  const [txt, setTxt] = useState(String(page + 1))
  const [q, setQ] = useState(''), [found, setFound] = useState<{ cur: number; total: number; none: boolean } | null>(null)

  // open the PDF in pdf.js (loaded on demand, so the Learn list stays light)
  useEffect(() => {
    let dead = false, task: { destroy(): Promise<void> } | null = null
    ready.current = false; cur.current = -1; fitMode.current = true
    setState('load'); setN(0)
    ;(async () => {
      const lib = await import('pdfjs-dist/legacy/build/pdf.mjs')
      ;(globalThis as { pdfjsLib?: unknown }).pdfjsLib = lib // the viewer module reads the library from this global when it loads
      const web = await import('pdfjs-dist/legacy/web/pdf_viewer.mjs')
      if (dead) return
      lib.GlobalWorkerOptions.workerSrc = workerUrl
      const eventBus = new web.EventBus(), linkService = new web.PDFLinkService({ eventBus })
      const findController = new web.PDFFindController({ eventBus, linkService })
      const v = new web.PDFViewer({ container: scroller.current!, viewer: pagesEl.current!, eventBus, linkService, findController, removePageBorders: true, maxCanvasPixels: 16_777_216 })
      linkService.setViewer(v)
      eventBus.on('pagesinit', () => {
        v.currentScale = fitScale(v)
        v.currentPageNumber = Math.min(pageRef.current, v.pagesCount - 1) + 1
        cur.current = v.currentPageNumber - 1; ready.current = true
        setState('ok')
      })
      eventBus.on('pagechanging', (e: { pageNumber: number }) => { if (!ready.current) return; cur.current = e.pageNumber - 1; onPageRef.current(e.pageNumber - 1) })
      eventBus.on('scalechanging', (e: { scale: number }) => setScale(e.scale))
      const found = (e: { matchesCount?: { current: number; total: number }; state?: number }) => e.matchesCount && setFound({ cur: e.matchesCount.current, total: e.matchesCount.total, none: e.state === 1 })
      eventBus.on('updatefindmatchescount', found); eventBus.on('updatefindcontrolstate', found)
      const t = lib.getDocument({ url: pdf }); task = t
      const d = await t.promise
      if (dead) { t.destroy().catch(() => {}); return }
      doc.current = d; viewer.current = v; bus.current = eventBus
      setN(d.numPages)
      v.setDocument(d); linkService.setDocument(d, null)
    })().catch((e) => { console.error('cheat sheet reader', e); if (!dead) setState('err') })
    return () => {
      dead = true; ready.current = false
      viewer.current?.setDocument(null as never); viewer.current = null; bus.current = null; doc.current = null
      pagesEl.current?.replaceChildren(); task?.destroy().catch(() => {})
    }
  }, [pdf, tries])

  // the URL moved the page (contents, thumbnail, link): scroll there unless it only echoes what the reader reported
  useEffect(() => {
    const v = viewer.current
    if (state === 'ok' && v && page !== cur.current && page < v.pagesCount) { cur.current = page; v.currentPageNumber = page + 1 }
    setTxt(String(page + 1))
  }, [page, state])

  // thumbnails are small canvases drawn from the same document
  useEffect(() => {
    const d = doc.current
    if (state !== 'ok' || !d) return
    let dead = false
    ;(async () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      for (let i = 1; i <= d.numPages && !dead; i++) {
        const p = await d.getPage(i), c = thumbs.current[i - 1]
        if (!c) continue
        const vp = p.getViewport({ scale: (92 * dpr) / p.getViewport({ scale: 1 }).width })
        c.width = vp.width; c.height = vp.height
        await p.render({ canvas: c, viewport: vp }).promise
      }
    })().catch(() => {})
    return () => { dead = true }
  }, [state])

  // keep the thumbnail of the current page in view
  useEffect(() => {
    const r = railEl.current, b = r?.children[page] as HTMLElement | undefined
    if (!r || !b) return
    if (b.offsetTop < r.scrollTop + 8 || b.offsetTop + b.offsetHeight > r.scrollTop + r.clientHeight - 8) r.scrollTop = b.offsetTop - 14
  }, [page, n])

  // on desktop the wheel scrolls the pages once the pointer is over them, so bring the reader up under the sticky header on arrival instead of leaving half of it below the fold
  useEffect(() => {
    const head = () => document.querySelector('.app-top')?.getBoundingClientRect().height ?? 56
    const place = () => root.current?.style.setProperty('--lr-hdr', `${head()}px`) // the header wraps taller on tablets, and the frame is sized to what is left
    place(); window.addEventListener('resize', place)
    if (!matchMedia('(max-width:700px)').matches) {
      const top = root.current?.getBoundingClientRect().top
      if (top !== undefined && top > head() + 8) window.scrollBy({ top: top - head() - 8 })
    }
    return () => window.removeEventListener('resize', place)
  }, [])

  // fit-to-width follows the pane (rail hidden, window resized, full screen); a manual zoom level stays
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    let raf = 0
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const v = viewer.current
        if (!v) return
        if (fitMode.current) v.currentScale = fitScale(v)
        else v.update()
      })
    })
    ro.observe(el)
    return () => { ro.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  // ctrl/cmd + wheel (trackpad pinch), two-finger pinch and double tap zoom around the pointer; the touch-action in CSS hands pinch to us
  useEffect(() => {
    const el = scroller.current
    if (!el || state !== 'ok') return
    const v = () => viewer.current!
    let last = 0, tapT = 0, tapX = 0, tapY = 0
    const dist = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY)
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return
      e.preventDefault(); fitMode.current = false
      v().updateScale({ scaleFactor: Math.exp(-Math.max(-40, Math.min(40, e.deltaY)) * 0.01), origin: [e.clientX, e.clientY], drawingDelay: 250 })
    }
    const onStart = (e: TouchEvent) => { if (e.touches.length === 2) last = dist(e.touches) }
    const onMove = (e: TouchEvent) => {
      if (e.touches.length !== 2 || !last) return
      e.preventDefault(); fitMode.current = false
      const d = dist(e.touches), t = e.touches
      v().updateScale({ scaleFactor: d / last, origin: [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2], drawingDelay: 150 })
      last = d
    }
    const onEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) last = 0
      if (e.touches.length || e.changedTouches.length !== 1) return
      const t = e.changedTouches[0], now = Date.now()
      if (now - tapT < 300 && Math.hypot(t.clientX - tapX, t.clientY - tapY) < 30) {
        e.preventDefault(); tapT = 0
        const vv = v()
        if (fitMode.current) { fitMode.current = false; vv.updateScale({ scaleFactor: 2.2, origin: [t.clientX, t.clientY] }) } else { fitMode.current = true; vv.currentScale = fitScale(vv) }
      } else { tapT = now; tapX = t.clientX; tapY = t.clientY }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchmove', onMove, { passive: false })
    el.addEventListener('touchend', onEnd, { passive: false })
    return () => { el.removeEventListener('wheel', onWheel); el.removeEventListener('touchstart', onStart); el.removeEventListener('touchmove', onMove); el.removeEventListener('touchend', onEnd) }
  }, [state])

  // full screen: the browser's own when it has one, and a fixed overlay either way (iPhone has no element full screen)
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

  const goto = (i: number) => { const v = viewer.current; if (v && i >= 0 && i < v.pagesCount) v.currentPageNumber = i + 1 }
  const jump = (i: number) => { goto(i); if (matchMedia(NARROW).matches) setOpen(null) }
  const zoom = (dir: 1 | -1) => { const v = viewer.current; if (v) { fitMode.current = false; v.currentScale = zoomStep(v.currentScale, dir) } }
  const fit = () => { const v = viewer.current; if (v) { fitMode.current = true; v.currentScale = fitScale(v) } }
  const find = (query: string, again = false, back = false) => {
    if (!query) { setFound(null); bus.current?.dispatch('findbarclose', { source: root.current }); return }
    bus.current?.dispatch('find', { source: root.current, type: again ? 'again' : '', query, caseSensitive: false, entireWord: false, highlightAll: true, findPrevious: back, matchDiacritics: false })
  }

  // keys: arrows turn pages (when nothing is zoomed sideways), + - 0 zoom, f full screen, Esc leaves full screen or a sheet
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test((e.target as HTMLElement)?.tagName ?? '')) return
      const v = viewer.current, s = scroller.current
      if (e.key === 'Escape') { if (open) setOpen(null); else if (full && !document.fullscreenElement) setFull(false); return }
      if (!v || !s) return
      const sideways = s.scrollWidth > s.clientWidth + 2
      if (e.key === 'ArrowRight' && !sideways) v.currentPageNumber = Math.min(v.currentPageNumber + 1, v.pagesCount)
      else if (e.key === 'ArrowLeft' && !sideways) v.currentPageNumber = Math.max(v.currentPageNumber - 1, 1)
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
            {Array.from({ length: n }, (_, i) => {
              const cap = topics.filter(([, p]) => p === i + 1).map(([t]) => t)[0]
              return (
                <button key={i} className={i === page ? 'on' : ''} aria-label={`Page ${i + 1}`} aria-current={i === page ? 'page' : undefined} onClick={() => jump(i)}>
                  <canvas ref={(c) => { thumbs.current[i] = c }} />
                  <span className="mono fine">{i + 1}</span>
                  {cap && <span className="cap">{cap}</span>}
                </button>
              )
            })}
          </div>
        </nav>

        <div className="lr-stage">
          <div className="lr-scroll" ref={scroller} tabIndex={0} aria-label={`${title} cheat sheet, scrollable pages`}><div className="pdfViewer" ref={pagesEl} /></div>
          {state === 'load' && <div className="lr-msg" role="status">Opening the sheet…</div>}
          {state === 'err' && (
            <div className="lr-msg" role="alert">
              <b>The sheet didn't open</b>
              <span>Check your connection, or download the PDF instead.</span>
              <div className="row"><button className="btn sm" onClick={() => setTries((x) => x + 1)}>Try again</button><a className="btn sm primary" href={pdf} download={fileName}>Download PDF</a></div>
            </div>
          )}
        </div>

        <aside className="lr-side" aria-label="Contents">
          {tabs}
          <div className="lr-side-in">
            <form className="lr-find" role="search" onSubmit={(e) => { e.preventDefault(); find(q, true); if (matchMedia(NARROW).matches) setOpen(null) }}>
              <label><Ico d={I.search} size={16} /><input type="search" value={q} onChange={(e) => { setQ(e.target.value); find(e.target.value) }} placeholder="Search in this sheet" aria-label="Search in this sheet" /></label>
              {q && <span className="fine mono" aria-live="polite">{found ? (found.none || !found.total ? 'No match' : `${found.cur}/${found.total}`) : ''}</span>}
              <button type="button" className="lr-ib sm" aria-label="Previous match" disabled={!found?.total} onClick={() => find(q, true, true)}><Ico d={I.up} size={16} /></button>
              <button type="button" className="lr-ib sm" aria-label="Next match" disabled={!found?.total} onClick={() => find(q, true)}><Ico d={I.down} size={16} /></button>
            </form>
            <div className="lr-toc">
              <h3>In this sheet</h3>
              <ol>
                {topics.map(([t, p], i) => (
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
