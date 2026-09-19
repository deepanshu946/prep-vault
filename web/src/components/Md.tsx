import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import { contentUrl } from '../lib/content'

const remark = [remarkGfm, remarkMath], rehype = [rehypeKatex]
const url = (u: string) => contentUrl(defaultUrlTransform(u))
const components = {
  img: (p: any) => <img src={p.src} alt={p.alt ?? ''} loading="lazy" />,
  table: (p: any) => <div className="tscroll"><table>{p.children}</table></div>,
}
const inline = { ...components, p: (p: any) => <span className="md-p">{p.children}</span> }

/** Markdown + GFM tables + $LaTeX$; content-relative image paths resolve under /content. */
export function Md({ children, inline: isInline, className }: { children?: string; inline?: boolean; className?: string }) {
  return (
    <div className={`md ${className ?? ''}`}>
      <ReactMarkdown remarkPlugins={remark} rehypePlugins={rehype} urlTransform={url} components={isInline ? inline : components}>
        {children ?? ''}
      </ReactMarkdown>
    </div>
  )
}
