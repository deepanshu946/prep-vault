// Normalise markdown+LaTeX strings so two independent transcriptions can be compared symbol by symbol.
// stdin: JSON array of strings. stdout: JSON array of {norm, error}. Math ($...$, $$...$$) is rendered to MathML by KaTeX
// (the same renderer the site uses) and reduced to its element structure + leaf text, so `\frac12` == `\frac{1}{2}`,
// `\left(` == `(`, and spacing commands vanish; text is reduced to lowercase words and symbols. A LaTeX error is reported.
import katex from '../web/node_modules/katex/dist/katex.mjs'

const MATH = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g
const KEEP = new Set(['mfrac', 'msup', 'msub', 'msubsup', 'msqrt', 'mroot', 'mover', 'munder', 'munderover', 'mtable', 'mtr', 'mtd'])
const CHARS = { '−': '-', '–': '-', '—': '-', '×': '×', '⋅': '·', '′': "'", '’': "'", '‘': "'", '“': '"', '”': '"', ' ': ' ' }
const fold = (s) => s.replace(/[−–—×⋅′’‘“” ]/g, (c) => CHARS[c])

function mathNorm(tex) {
  const ml = katex.renderToString(tex, { output: 'mathml', throwOnError: true, strict: false })
    .replace(/<annotation[\s\S]*?<\/annotation>/g, '')
  const out = []
  for (const m of ml.matchAll(/<(\/?)([a-z]+)[^>]*>([^<]*)/g)) {
    const [, close, tag, text] = m
    if (KEEP.has(tag)) out.push(close ? ')' : `${tag}(`)
    const t = fold(text).replace(/[\s\u2061-\u2064]+/g, '')
    if (t) out.push(t)
  }
  return out.join('')
}

function textNorm(s) {
  return fold(s).toLowerCase().replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim()
}

function norm(s) {
  let out = '', last = 0
  for (const m of s.matchAll(MATH)) {
    out += textNorm(s.slice(last, m.index)) + ' ⟨' + mathNorm(m[1] ?? m[2]) + '⟩ '
    last = m.index + m[0].length
  }
  out += textNorm(s.slice(last))
  return out.replace(/\s+/g, ' ').trim()
}

let buf = ''
process.stdin.on('data', (d) => (buf += d))
process.stdin.on('end', () => {
  const res = JSON.parse(buf).map((s) => {
    try { return { norm: norm(s ?? ''), error: null } } catch (e) { return { norm: textNorm(s ?? ''), error: String(e.message).slice(0, 200) } }
  })
  process.stdout.write(JSON.stringify(res))
})
