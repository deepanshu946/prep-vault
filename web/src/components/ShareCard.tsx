import { useState } from 'react'

export interface ShareCardProps {
  /** Heading shown on the card, e.g. "Share with a friend". */
  title: string
  /** Short subtitle explaining what the link opens. */
  subtitle: string
  /** Full share message (without URL). */
  text: string
  /** Relative path on prepvault.online, e.g. "/exams/jee_main". */
  path: string
  /** Campaign content tag for cookieless UTM attribution. */
  campaign?: string
}

const SITE = 'https://prepvault.online'

/** Compact share card using Prep Vault's existing card & button styles (WhatsApp, Telegram, X, Copy, Native Share). */
export function ShareCard({ title, subtitle, text, path, campaign = 'student-share' }: ShareCardProps) {
  const [copied, setCopied] = useState(false)
  const sep = path.includes('?') ? '&' : '?'
  const makeUrl = (src: string) => `${SITE}${path}${sep}utm_source=${src}&utm_medium=share&utm_campaign=${encodeURIComponent(campaign)}`
  const copyUrl = makeUrl('copy')
  const fullCopy = `${text}\n${copyUrl}`

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  }

  const canNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
  const onNative = () => navigator.share({ title: 'Prep Vault', text, url: makeUrl('native') }).catch(() => {})

  return (
    <div className="card pad" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <div style={{ minWidth: 220, flex: '1 1 260px' }}>
        <div className="sec-title" style={{ marginBottom: 4 }}><span>{title}</span></div>
        <p className="muted" style={{ margin: 0, fontSize: 13 }}>{subtitle}</p>
      </div>
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <a className="btn sm primary" href={`https://wa.me/?text=${encodeURIComponent(`${text}\n${makeUrl('whatsapp')}`)}`} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="btn sm" href={`https://t.me/share/url?url=${encodeURIComponent(makeUrl('telegram'))}&text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Telegram</a>
        <a className="btn sm" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(makeUrl('x'))}`} target="_blank" rel="noreferrer">X</a>
        <button type="button" className="btn sm" onClick={onCopy}>{copied ? 'Copied!' : 'Copy link'}</button>
        {canNative && <button type="button" className="btn sm ghost" onClick={onNative}>More…</button>}
      </div>
    </div>
  )
}
