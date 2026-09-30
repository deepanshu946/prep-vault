import { Component, type ReactNode } from 'react'
import { ErrorState } from './ui'

/** A new deploy replaces the hashed page files, so a tab opened before it can fail to fetch one of them. */
export const isStaleChunk = (e: unknown) => /dynamically imported module|Importing a module script failed|Failed to fetch dynamically/i.test(String((e as Error)?.message ?? e))
const RELOADED = 'qb:chunk-reload'

/** Catches a crash in a page and shows a readable message instead of a blank screen. `resetKey` (the route) clears the error when
 * the student moves to another page, without remounting a page that is still fine. A stale-version failure reloads once on its own, then falls back to the message. */
export class ErrorBoundary extends Component<{ children: ReactNode; resetKey?: string }, { error: unknown }> {
  state = { error: null as unknown }
  componentDidUpdate(prev: { resetKey?: string }) { if (this.state.error != null && prev.resetKey !== this.props.resetKey) this.setState({ error: null }) }
  static getDerivedStateFromError(error: unknown) { return { error } }
  componentDidCatch(error: unknown) {
    console.error('Page crashed:', error)
    if (isStaleChunk(error)) {
      try { if (sessionStorage.getItem(RELOADED) !== '1') { sessionStorage.setItem(RELOADED, '1'); location.reload() } } catch { /* storage blocked: show the message */ }
    }
  }
  render() {
    const { error } = this.state
    if (error == null) return this.props.children
    return isStaleChunk(error)
      ? <ErrorState title="Prep Vault was just updated" message="Reload to get the latest version. Your progress is saved." />
      : <ErrorState message="This page hit an unexpected problem. Reloading usually fixes it, and your progress is saved. If it keeps happening, email support@prepvault.online." />
  }
}
