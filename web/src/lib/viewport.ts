import { useSyncExternalStore } from 'react'

/** Same breakpoint the stylesheet uses for the phone layout (bottom tab bar, bottom sheets). */
export const PHONE_QUERY = '(max-width:700px)'
/** Practice shows the list or one question (not both) on phones, and also on a landscape phone, whose screen is wide but only ~350px tall. Keep in step with the matching @media in styles.css. */
export const LIST_QUERY = '(max-width:700px), (orientation:landscape) and (max-height:500px)'
const subscribe = (cb: () => void) => { const m = matchMedia(PHONE_QUERY); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb) }
export const usePhone = () => useSyncExternalStore(subscribe, () => matchMedia(PHONE_QUERY).matches, () => false)
