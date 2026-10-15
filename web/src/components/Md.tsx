import { memo } from 'react'
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import { contentUrl } from '../lib/content'

const remark = [remarkGfm, remarkMath], rehype = [rehypeKatex]
const url = (u: string) => contentUrl(defaultUrlTransform(u))
const components = {
  // Google Translate must not touch maths: KaTeX renders letters and numbers that machine translation would mangle
  span: ({ node, ...p }: any) => <span {...p} translate={String(p.className ?? '').includes('katex') ? 'no' : undefined} />,
  // a markdown image title is the figure's caption, shown right below the image: ![Figure 1](img/x.png "P-V diagram")
  img: (p: any) => p.title
    ? <span className="figcap"><img src={p.src} alt={p.alt ?? ''} loading="lazy" /><span className="cap">{p.title}</span></span>
    : <img src={p.src} alt={p.alt ?? ''} className={p.alt === 'eq' ? 'eq' : undefined} loading="lazy" />,
  table: (p: any) => <div className="tscroll"><table>{p.children}</table></div>,
}
const inline = { ...components, p: (p: any) => <span className="md-p">{p.children}</span> }

/** Memoised: parsing markdown and KaTeX is the costliest part of a render, and the mock clock re-renders its page every second. */
/** Markdown + GFM tables + $LaTeX$; content-relative image paths resolve under /content. */
export const Md = memo(function Md({ children, inline: isInline, className }: { children?: string; inline?: boolean; className?: string }) {
  return (
    <div className={`md ${className ?? ''}`}>
      <ReactMarkdown remarkPlugins={remark} rehypePlugins={rehype} urlTransform={url} components={isInline ? inline : components}>
        {children ?? ''}
      </ReactMarkdown>
    </div>
  )
})
