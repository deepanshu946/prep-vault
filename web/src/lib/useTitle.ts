import { useEffect } from 'react'
import { onServedPage } from './useSeo'

const SITE = 'Prep Vault'
/** Sets the browser tab title for the current page ("Dashboard · Prep Vault") and puts the default back when leaving it. */
export function useTitle(title?: string) {
  useEffect(() => {
    const prev = document.title
    if (title && !onServedPage(location.pathname)) document.title = `${title} · ${SITE}`
    return () => { document.title = prev }
  }, [title])
}
