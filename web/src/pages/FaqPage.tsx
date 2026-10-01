import { Faq } from '../components/Faq'
import { useTitle } from '../lib/useTitle'

/** /faq: the same answers as every unlock page, in one place. */
export function FaqPage() {
  useTitle('FAQ')
  return (
    <div className="grid" style={{ gap: 18, maxWidth: 820 }}>
      <div className="page-head">
        <span className="eyebrow">Help</span>
        <h1>FAQ</h1>
        <p>The free trial, the free preview, payments and how Prep Vault works.</p>
      </div>
      <Faq />
    </div>
  )
}
