/** Site-wide English/Hindi via the Google Translate widget. Machine translation: some questions will read badly, by design (see the language button's title).
 *  The widget translates the live DOM, so React must survive it wrapping text in <font> tags (patch below), and maths is marked translate="no". */
const COOKIE = 'googtrans'
export const isHindi = () => /(?:^|;\s*)googtrans=\/en\/hi/.test(document.cookie)

function setCookie(v: string, maxAge: number) {
  const host = location.hostname
  for (const d of ['', `; domain=${host}`, `; domain=.${host}`]) document.cookie = `${COOKIE}=${v}; path=/; max-age=${maxAge}${d}`
}

// Known React + Google Translate clash: the widget moves/wraps text nodes, then React removes a node that is no longer where it expects it.
if (typeof Node !== 'undefined') {
  const rc = Node.prototype.removeChild, ib = Node.prototype.insertBefore
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T { return child.parentNode === this ? rc.call(this, child) as T : child }
  Node.prototype.insertBefore = function <T extends Node>(this: Node, n: T, ref: Node | null): T { return ref && ref.parentNode !== this ? n : ib.call(this, n, ref) as T }
}

let loading = false
/** Loads the widget (once). It reads the googtrans cookie itself and translates the page when it is set. */
export function loadTranslate() {
  if (loading) return
  loading = true
  const host = document.createElement('div')
  host.id = 'google_translate_element'
  host.className = 'notranslate'
  host.style.display = 'none'
  document.body.appendChild(host)
  ;(window as any).googleTranslateInit = () => new (window as any).google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'hi', autoDisplay: false }, host.id)
  const s = document.createElement('script')
  s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateInit'
  s.async = true
  s.onerror = () => { loading = false; host.remove() }
  document.head.appendChild(s)
}

/** Hindi: set the cookie and tell the widget (no reload, so a test in progress is not lost). English: clear the cookie and reload, the one reliable way to restore the original DOM. */
export function setHindi(on: boolean) {
  if (on) {
    setCookie('/en/hi', 31536000)
    loadTranslate()
    const t = setInterval(() => {
      const sel = document.querySelector<HTMLSelectElement>('select.goog-te-combo')
      if (!sel) return
      clearInterval(t)
      sel.value = 'hi'
      sel.dispatchEvent(new Event('change'))
    }, 150)
    setTimeout(() => clearInterval(t), 10000)
  } else {
    setCookie('', 0)
    location.reload()
  }
}

if (typeof document !== 'undefined' && isHindi()) window.addEventListener('DOMContentLoaded', loadTranslate)
