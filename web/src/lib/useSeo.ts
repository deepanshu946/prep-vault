import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { BUSINESS } from './business'

/** Always the production address, never the host the page was opened on: preview and workers.dev copies must point search engines at the real site. */
const ORIGIN = `https://${BUSINESS.domain}`
const INDEX = 'index,follow,max-image-preview:large,max-snippet:-1'

/** One signed-in student's own pages, the exam-taking screens and the unlock pages (a thin copy of each exam page): nothing a search result should land on. */
const PRIVATE = /^\/(login|account|dashboard|bookmarks|mock|test|result|admin)(\/|$)|^\/tests\/|^\/exams\/[^/]+\/unlock$/

export const canonicalOf = (pathname: string) => ORIGIN + (pathname.length > 1 ? pathname.replace(/\/+$/, '') : '')
export const robotsOf = (pathname: string) => (PRIVATE.test(pathname) ? 'noindex,nofollow' : INDEX)

function setHead(tag: 'link' | 'meta', key: 'rel' | 'name', name: string, attr: 'href' | 'content', value: string) {
  let el = document.head.querySelector(`${tag}[${key}="${name}"]`)
  if (!el) { el = document.createElement(tag); el.setAttribute(key, name); document.head.appendChild(el) }
  el.setAttribute(attr, value)
}
const setRobots = (v: string) => setHead('meta', 'name', 'robots', 'content', v)

let lastPath: string | null = null, moves = 0
const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)
/** True while the visitor is still on the page the server sent for this exact address (the prerender writes its path into a meta tag). Search engines
 * load every URL fresh, so on that page the title written for search results must stay; the shorter tab title only applies after in-app navigation. */
export const onServedPage = (pathname: string) =>
  moves === 0 && document.querySelector('meta[name="prerender-path"]')?.getAttribute('content') === trim(pathname)

/** Keeps the canonical URL and robots tag in step with the address. The prerendered pages already carry the right ones; every other route is served the
 * home page's HTML by the host, so without this each of them would claim to be a copy of the home page. Mount it before the routes (effects run in tree order). */
export function RouteSeo() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (lastPath !== null && lastPath !== pathname) moves++
    lastPath = pathname
    setHead('link', 'rel', 'canonical', 'href', canonicalOf(pathname))
    setRobots(robotsOf(pathname))
  }, [pathname])
  return null
}

/** For a page that should not be listed whatever its address (the 404 page): marks it noindex while mounted. */
export function useNoindex() {
  const { pathname } = useLocation()
  useEffect(() => {
    setRobots('noindex,follow')
    return () => setRobots(robotsOf(pathname))
  }, [pathname])
}
