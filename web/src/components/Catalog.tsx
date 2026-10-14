import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useApp, useFocus, useOwnedExams } from '../state'
import { hasPractice, loadExamsCatalog, type ExamCatalogEntry } from '../lib/exams'
import { tileLine } from '../lib/examSpotlight'
import { useAllLive } from '../lib/useExamLive'

/** Every exam we track, grouped by field (Engineering, Law, Banking, ...) with search. Exams we have practice for come first in each
 * group; the rest are marked "Coming soon". `tiles`: small one-line rows with an Add button on the right (Home); otherwise the big
 * cards of the /exams page. `compact` starts every group collapsed. */
export function Catalog({ compact = false, tiles = false }: { compact?: boolean; tiles?: boolean }) {
  const { index, setTargets, data } = useApp()
  const focus = useFocus(), owned = useOwnedExams()
  const [cat, setCat] = useState<{ exams: ExamCatalogEntry[]; categories: string[] } | null>(null)
  const [active, setActive] = useState('All')
  const [q, setQ] = useState('')
  const [onlyPractice, setOnlyPractice] = useState(false)
  const allLive = useAllLive()
  useEffect(() => { loadExamsCatalog().then((c) => setCat({ exams: c.exams, categories: c.categories })) }, [])
  if (!cat || !index) return <p className="muted">Loading exams…</p>

  const live = (id: string) => hasPractice(index, id)
  const needle = q.trim().toLowerCase()
  const match = (e: ExamCatalogEntry) =>
    (!needle || e.name.toLowerCase().includes(needle) || e.category.toLowerCase().includes(needle)) && (!onlyPractice || live(e.id))
  const groups = cat.categories
    .filter((c) => active === 'All' || c === active)
    // practice-available exams first inside a group (stable sort keeps the catalog's own order otherwise)
    .map((c) => ({ c, exams: cat.exams.filter((e) => e.category === c && match(e)).sort((a, b) => Number(live(b.id)) - Number(live(a.id))) }))
    .filter((g) => g.exams.length)
    // fields where we actually have practice go first
    .sort((a, b) => b.exams.filter((e) => live(e.id)).length - a.exams.filter((e) => live(e.id)).length)
  const picked = data?.profile.targets ?? []
  const toggleFocus = (id: string) => setTargets(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id])

  return (
    <div className="catalog">
      <div className="excat-bar">
        <input className="excat-search input" aria-label="Search exams" placeholder="Search exams — “GATE”, “law”, “medical”…" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className={`chip ${onlyPractice ? 'on' : ''}`} aria-pressed={onlyPractice} onClick={() => setOnlyPractice(!onlyPractice)}>Practice available only</button>
      </div>
      <div className="excat-cats">
        <button className={`chip ${active === 'All' ? 'on' : ''}`} onClick={() => setActive('All')}>All {cat.exams.length}</button>
        {cat.categories.map((c) => <button key={c} className={`chip ${active === c ? 'on' : ''}`} onClick={() => setActive(c)}>{c}</button>)}
      </div>
      {groups.map(({ c, exams }) => (
        <details key={c} className="cat-section" open={!compact || !!needle || active !== 'All'}>
          <summary><h3>{c}</h3><span className="muted">{exams.length} exam{exams.length === 1 ? '' : 's'} · {exams.filter((e) => live(e.id)).length} with practice</span></summary>
          <div className={tiles ? 'tile-grid' : 'excat-grid'}>
            {exams.map((e) => {
              const isLive = live(e.id), inFocus = focus.includes(e.id), isOwned = owned.includes(e.id)
              const papers = index.papers.filter((p) => p.exam === e.id).length
              const qCount = Object.values(index.counts[e.id] ?? {}).reduce((s, x) => s + x.n, 0)
              const next = tileLine(allLive?.[e.id], Date.now())
              if (tiles) return (
                <div key={e.id} className={`exam-tile${inFocus ? ' mine' : ''}${isLive ? '' : ' soon'}`}>
                  <Link to={`/exams/${e.id}`} className="et-main" title={`${e.name}: syllabus, pattern and dates`}>
                    <b>{e.name}</b>
                    <span>{isLive ? `${papers} paper${papers === 1 ? '' : 's'} · ${qCount.toLocaleString()} Q` : next ?? 'Coming soon'}</span>
                    {isLive && next && <span className="et-next">{next}</span>}
                  </Link>
                  {isLive && (isOwned
                    ? <span className="et-add done">Unlocked</span>
                    : <button className={`et-add${inFocus ? ' done' : ''}`} aria-pressed={inFocus} aria-label={`${inFocus ? 'Remove' : 'Add'} ${e.name}`} onClick={() => toggleFocus(e.id)}>{inFocus ? '✓ Added' : '+ Add'}</button>)}
                </div>
              )
              return (
                <article key={e.id} className={`excat-card${inFocus ? ' mine' : ''}`}>
                  <Link to={`/exams/${e.id}`} className="excat-main">
                    <div className="excat-top">
                      <h3>{e.name}</h3>
                      <span className={`pill ${isLive ? 'ok' : 'warnp'}`}>{isLive ? 'Practice' : 'Coming soon'}</span>
                    </div>
                    {next && <div className="excat-next">{next}</div>}
                    {isLive && <div className="excat-facts">{papers} paper{papers === 1 ? '' : 's'} · {qCount.toLocaleString()} question{qCount === 1 ? '' : 's'}</div>}
                  </Link>
                  {isLive
                    ? <button className={`btn sm excat-focus${inFocus ? ' on' : ''}`} aria-pressed={inFocus} disabled={isOwned} title={isOwned ? 'You own this exam' : undefined} onClick={() => toggleFocus(e.id)}>{isOwned ? '✓ Unlocked' : inFocus ? '✓ My exam' : '+ Add to my exams'}</button>
                    : <button className={`btn sm excat-focus${picked.includes(e.id) ? ' on' : ''}`} aria-pressed={picked.includes(e.id)} title="Get its countdown and dates on Home" onClick={() => toggleFocus(e.id)}>{picked.includes(e.id) ? '✓ Following' : 'Follow for dates'}</button>}
                </article>
              )
            })}
          </div>
        </details>
      ))}
      {!groups.length && <p className="muted">No exams match these filters.</p>}
    </div>
  )
}
