// Markdown + LaTeX -> HTML exactly like web/src/components/Md.tsx (same react-markdown, remark-gfm, remark-math, rehype-katex).
// stdin: JSON {id: {stem, options: [..]}}  ->  stdout: JSON {id: {stem: html, options: [html, ..]}}   (options rendered inline, as the site does)
import { createRequire } from 'node:module'
import ReactMarkdown from '../web/node_modules/react-markdown/index.js'
import remarkGfm from '../web/node_modules/remark-gfm/index.js'
import remarkMath from '../web/node_modules/remark-math/index.js'
import rehypeKatex from '../web/node_modules/rehype-katex/index.js'

const require = createRequire(import.meta.url)
const React = require('../web/node_modules/react')
const { renderToStaticMarkup } = require('../web/node_modules/react-dom/server.js')
const h = React.createElement
const components = { img: p => h('img', { src: p.src, alt: p.alt ?? '' }), table: p => h('div', { className: 'tscroll' }, h('table', null, p.children)) }
const inline = { ...components, p: p => h('span', { className: 'md-p' }, p.children) }
const Md = (text, isInline) => renderToStaticMarkup(h('div', { className: 'md' }, h(ReactMarkdown, { remarkPlugins: [remarkGfm, remarkMath], rehypePlugins: [rehypeKatex], components: isInline ? inline : components }, text ?? '')))

let input = ''
for await (const c of process.stdin) input += c
const out = {}
for (const [k, q] of Object.entries(JSON.parse(input))) out[k] = { stem: Md(q.stem, false), options: (q.options || []).map(o => Md(o, true)) }
process.stdout.write(JSON.stringify(out))
