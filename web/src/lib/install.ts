/** "Add to Home Screen": Android/Chrome hands us an install prompt to call; iPhone/iPad Safari has none, so we show the manual steps. */
import { useSyncExternalStore } from 'react'

export type InstallKind = 'prompt' | 'ios' | null

/** Pure, so it can be tested: which install route (if any) fits this browser. */
export function installKind(o: { standalone: boolean; hasPrompt: boolean; ios: boolean; touch: boolean }): InstallKind {
  if (o.standalone || !o.touch) return null // already installed, or a desktop (the browser's own install icon covers it)
  if (o.hasPrompt) return 'prompt'
  return o.ios ? 'ios' : null
}

export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
export const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) // iPadOS reports as a Mac
/** An iPhone/iPad home-screen app: its storage is separate from Safari's and popups misbehave there. */
export const isIosStandalone = () => isIos() && isStandalone()

interface PromptEvent extends Event { prompt(): Promise<void>; userChoice: Promise<{ outcome: string }> }
let deferred: PromptEvent | null = null
let howto = false
let version = 0
const listeners = new Set<() => void>()
const emit = () => { version++; listeners.forEach((l) => l()) }

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e as PromptEvent; emit() })
  window.addEventListener('appinstalled', () => { deferred = null; emit() })
}

const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb) } }
const snapshot = () => version

/** What the install button should do right now, plus the iOS how-to sheet's open state. */
export function useInstall() {
  useSyncExternalStore(subscribe, snapshot, snapshot)
  const kind = installKind({ standalone: isStandalone(), hasPrompt: !!deferred, ios: isIos(), touch: matchMedia('(pointer:coarse)').matches })
  return {
    kind,
    howto,
    closeHowto: () => { howto = false; emit() },
    install: async () => {
      if (deferred) { const d = deferred; deferred = null; emit(); await d.prompt().catch(() => {}) }
      else if (isIos()) { howto = true; emit() }
    },
  }
}

const DISMISS = 'qb:install-dismissed', DAYS = 14
export const installDismissed = () => { try { return Date.now() - Number(localStorage.getItem(DISMISS) ?? 0) < DAYS * 864e5 } catch { return false } }
export const dismissInstall = () => { try { localStorage.setItem(DISMISS, String(Date.now())) } catch { /* the bar just reappears */ } }
