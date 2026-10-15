import { Link } from 'react-router'
import { useApp } from '../state'
import { Logo, shortName } from './ui'
import { BUSINESS } from '../lib/business'

// Compact production-style footer: brand + three short link groups, then one slim legal bar.
export function SiteFooter() {
  const { index } = useApp()
  const tax = index?.taxonomy
  return (
    <footer className="app-foot">
      <div className="app-foot-in">
        <div className="foot-brand">
          <span className="brand"><Logo /><span className="brand-name">Prep Vault</span></span>
          <p>Past papers, chapter-wise practice and timed mocks. Free preview, 7-day trial, no ads. Official papers reproduced for education; solutions written by us.</p>
        </div>
        <nav aria-label="Practise">
          <h3>Practise</h3>
          <Link to="/practice">Question bank</Link>
          <Link to="/mocks">PYQ mock tests</Link>
          <Link to="/dashboard">Your progress</Link>
          <Link to="/bookmarks">Bookmarks</Link>
        </nav>
        <nav aria-label="Popular exams">
          <h3>Popular exams</h3>
          {Object.keys(tax?.exams ?? {}).slice(0, 3).map((e) => <Link key={e} to={`/exams/${e}`}>{tax ? shortName(tax, e) : e}</Link>)}
          <Link to="/exams" className="foot-more">Browse all exams →</Link>
        </nav>
        <nav aria-label="Help">
          <h3>Help</h3>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact us</Link>
          <a href={`mailto:${BUSINESS.supportEmail}`}>{BUSINESS.supportEmail}</a>
        </nav>
      </div>
      <div className="app-foot-bar">
        <span>© {new Date().getFullYear()} Prep Vault{index ? ` · ${index.papers.length} papers · ${Object.keys(index.taxonomy.exams).length} exams` : ''}</span>
        <nav aria-label="Legal">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/refunds">Cancellation &amp; refunds</Link>
          <Link to="/delivery">Delivery</Link>
        </nav>
      </div>
    </footer>
  )
}
