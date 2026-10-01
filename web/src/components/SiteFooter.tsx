import { Link } from 'react-router'
import { useApp } from '../state'
import { Logo, shortName } from './ui'
import { BUSINESS } from '../lib/business'

export function SiteFooter() {
  const { index } = useApp()
  const tax = index?.taxonomy
  return (
    <footer className="app-foot">
      <div className="app-foot-in">
        <div className="foot-brand">
          <span className="brand"><Logo /><span className="brand-name">Prep Vault</span></span>
          <p>Past papers, chapter-wise practice and full-length timed mocks for competitive exams. Free preview and a 7-day trial; unlock an exam once for lifetime access. No ads, and every question credits its source.</p>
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
          {Object.keys(tax?.exams ?? {}).slice(0, 5).map((e) => <Link key={e} to={`/exams/${e}`}>{tax ? shortName(tax, e) : e}</Link>)}
          <Link to="/exams" className="foot-more">Browse all exams →</Link>
        </nav>
        <div className="foot-note">
          <h3>Content</h3>
          <p>Official question papers and answer keys, reproduced for education; solutions written by us. Open-licensed sources keep their licence. Answers are checked against the official key and an independent re-solve.</p>
          <p><Link to="/faq">FAQ</Link> · <a href={`mailto:${BUSINESS.supportEmail}`}>{BUSINESS.supportEmail}</a></p>
        </div>
        <nav aria-label="Legal">
          <h3>Company</h3>
          <Link to="/contact">Contact us</Link>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms &amp; conditions</Link>
          <Link to="/refunds">Cancellation &amp; refunds</Link>
          <Link to="/delivery">Delivery</Link>
        </nav>
      </div>
      <div className="app-foot-bar">
        <span>© {new Date().getFullYear()} Prep Vault</span>
        <span>{index ? `${index.papers.length} past papers · ${Object.keys(index.taxonomy.exams).length} exams` : ''}</span>
      </div>
    </footer>
  )
}
