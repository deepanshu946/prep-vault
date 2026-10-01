import { useState } from 'react'
import { dismissInstall, installDismissed, useInstall } from '../lib/install'

/** Account-menu entry; renders nothing where installing is not possible (desktop, or already installed). */
export function InstallItem({ done }: { done: () => void }) {
  const { kind, install } = useInstall()
  if (!kind) return null
  return <button role="menuitem" className="acct-item" onClick={() => { done(); install() }}>Install app</button>
}

/** A dismissible strip on Home: Android installs in one tap, iPhone shows the steps. */
export function InstallBar() {
  const { kind, install } = useInstall()
  const [hidden, setHidden] = useState(installDismissed)
  if (!kind || hidden) return null
  return (
    <div className="install-bar" role="region" aria-label="Install the app">
      <img src="/icon-192.png" alt="" width="40" height="40" />
      <div><b>Install Prep Vault</b><span>Open it from your home screen, like an app</span></div>
      <button className="btn primary sm" onClick={install}>Install</button>
      <button className="iconbtn" aria-label="Dismiss" onClick={() => { dismissInstall(); setHidden(true) }}>×</button>
    </div>
  )
}

/** iPhone and iPad have no install prompt, so this tells the student where the button is. Mounted once, in the app shell. */
export function InstallHowTo() {
  const { howto, closeHowto } = useInstall()
  if (!howto) return null
  return (
    <div className="modal-back" onClick={(e) => e.target === e.currentTarget && closeHowto()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="ih-t">
        <h3 id="ih-t" style={{ fontSize: 19 }}>Add Prep Vault to your Home Screen</h3>
        <ol className="rules">
          <li>Tap the <b>Share</b> button <svg className="ih-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1" /></svg> in Safari's toolbar.</li>
          <li>Scroll down and tap <b>Add to Home Screen</b>.</li>
          <li>Tap <b>Add</b>. Prep Vault now opens full screen, like an app.</li>
        </ol>
        <button className="btn primary" onClick={closeHowto}>Got it</button>
      </div>
    </div>
  )
}
