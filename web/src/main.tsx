import { createRoot } from 'react-dom/client'
import 'katex/dist/katex.min.css'
import './styles.css'
import './themes.generated.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<App />)

// Installable app shell (see public/sw.js); production only, so the dev server never serves a stale cached build.
if (import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}) })
