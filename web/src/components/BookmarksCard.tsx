import { Link, useNavigate } from 'react-router'
import { useApp } from '../state'
import { bookmarkTag } from '../lib/content'
import { Empty } from './Illustrations'

/** The latest few bookmarks, short, with "View all" to the bookmarks page. The whole card opens that page; the question links open the question in Practice. */
export function BookmarksCard({ limit = 5 }: { limit?: number }) {
  const { data } = useApp()
  const nav = useNavigate()
  if (!data) return null
  const all = [...data.bookmarks].sort((a, b) => b.at - a.at), more = all.length - limit
  return (
    <div className="card pad bm-card" role="group" aria-label="Bookmarks" onClick={(e) => { if (!(e.target as HTMLElement).closest('a,button')) nav('/bookmarks') }}>
      <div className="sec-title"><span>Bookmarks <span className="fine">{all.length}</span></span><Link to="/bookmarks">View all →</Link></div>
      {all.length ? (
        <div className="bm-list">
          {all.slice(0, limit).map((b) => (
            <div key={b.qid}>
              <Link to={`/practice/${b.subject}/${b.chapter}?q=${encodeURIComponent(b.qid)}`} className="clamp1">{b.label}</Link>
              <span className="pill">{bookmarkTag(b)}</span>
            </div>
          ))}
        </div>
      ) : <Empty kind="bookmark" title="Nothing saved yet">Tap the ribbon on any question to keep it here.</Empty>}
      {more > 0 && <Link className="bm-more" to="/bookmarks">+ {more} more</Link>}
    </div>
  )
}
