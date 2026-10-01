import { useSyncExternalStore } from 'react'

/** Same breakpoint the stylesheet uses for the phone layout (bottom tab bar, bottom sheets). */
export const PHONE_QUERY = '(max-width:700px)'
const subscribe = (cb: () => void) => { const m = matchMedia(PHONE_QUERY); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb) }
export const usePhone = () => useSyncExternalStore(subscribe, () => matchMedia(PHONE_QUERY).matches, () => false)
