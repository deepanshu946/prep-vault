import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Md } from './Md'

describe('Md figure captions', () => {
  it('shows a markdown image title as a caption right below the image', () => {
    const html = renderToStaticMarkup(<Md>{'Stem\n\n![Figure 1](img/jee_main/x/q09-f1.png "Fig. 1: P-V diagram")'}</Md>)
    expect(html).toMatch(/<span class="figcap"><img [^>]*src="[^"]*q09-f1\.png"[^>]*\/><span class="cap">Fig\. 1: P-V diagram<\/span><\/span>/)
  })
  it('an image without a title renders as before (no caption element)', () => {
    const html = renderToStaticMarkup(<Md>{'![Figure 1](img/jee_main/x/q09-f1.png)'}</Md>)
    expect(html).toContain('<img ')
    expect(html).not.toContain('figcap')
  })
})
