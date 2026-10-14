import { Link } from 'react-router'
import { Logo } from './ui'
import { BUSINESS } from '../lib/business'

/** One quiet line: the brand, help and the policy pages (Razorpay needs Contact, Terms, Refunds and Delivery reachable from every page).
 * Product links live in the header and the phone tab bar, and the content note is in the FAQ. */
export function SiteFooter() {
  return (
    <footer className="app-foot">
      <div className="app-foot-in">
        <Link to="/" className="brand foot-brand" aria-label="Prep Vault home"><Logo /><span className="brand-name">Prep Vault</span></Link>
        <nav aria-label="Help and policies">
          <Link to="/faq">Help and FAQ</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/refunds">Refunds</Link>
          <Link to="/delivery">Delivery</Link>
        </nav>
        <span className="foot-meta"><a href={`mailto:${BUSINESS.supportEmail}`}>{BUSINESS.supportEmail}</a><span>© {new Date().getFullYear()} Prep Vault</span></span>
      </div>
    </footer>
  )
}
