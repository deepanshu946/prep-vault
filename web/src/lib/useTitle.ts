import { useEffect } from 'react'

const SITE = 'Prep Vault'
/** Sets the browser tab title for the current page ("Dashboard · Prep Vault") and puts the default back when leaving it. */
export function useTitle(title?: string) {
  useEffect(() => {
    const prev = document.title
    if (title) document.title = `${title} · ${SITE}`
    return () => { document.title = prev }
  }, [title])
}
