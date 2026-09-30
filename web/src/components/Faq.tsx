import { FAQ, SUPPORT_EMAIL } from '../lib/faq'

/** The grouped FAQ (see lib/faq.ts). Used on the unlock page and on /faq. */
export function Faq() {
  return (
    <div className="faq-groups">
      {FAQ.map((g) => (
        <div key={g.title}>
          <h3 className="faq-group">{g.title}</h3>
          <div className="faq">{g.items.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>
        </div>
      ))}
      <p className="fine">Still stuck? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
    </div>
  )
}
