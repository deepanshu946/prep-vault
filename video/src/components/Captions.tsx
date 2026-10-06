import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { FONT } from '../fonts'
import { C } from '../theme'
import type { PlacedScene, Word } from '../timeline'

// Spoken form -> how it reads on screen.
const DISPLAY: [RegExp, string][] = [
  [/^seventy-five-plus/i, '75+'],
  [/^six-hundred-plus/i, '600+'],
  [/^twenty-eight$/i, '28,000'],
  [/^twelve$/i, '12,000'],
  [/^two$/i, '2'],
]
const DROP_AFTER = new Set(['28,000', '12,000']) // "twenty-eight thousand" -> one token

interface Cw { text: string; s: number; e: number }
interface Group { words: Cw[]; s: number; e: number }

const MAX_WORDS = 4 // caption-pill-karaoke grouping
const PAUSE = 0.1
const HOLD_AFTER = 0.3
const LEAD = 0.05

function captionWords(scenes: PlacedScene[]): Cw[][] {
  return scenes.map((sc) => {
    const out: Cw[] = []
    sc.words.forEach((w: Word, i) => {
      const prev = out[out.length - 1]
      if (prev && DROP_AFTER.has(prev.text.replace(/[.,]$/, '')) && /^thousand/i.test(w.w)) {
        prev.e = sc.start + sc.lead + w.e
        prev.text += w.w.replace(/^thousand/i, '') // keep trailing punctuation
        return
      }
      const isLakh = /^two$/i.test(w.w) && /^lakh/i.test(sc.words[i + 1]?.w ?? '')
      let text = w.w
      for (const [re, rep] of DISPLAY) if (re.test(text) && (rep !== '2' || isLakh)) { text = text.replace(re, rep); break }
      out.push({ text, s: sc.start + sc.lead + w.s, e: sc.start + sc.lead + w.e })
    })
    // "prepvault dot online" -> "prepvault.online"
    for (let i = 0; i + 2 < out.length; i++) {
      if (/^prepvault$/i.test(out[i].text) && /^dot$/i.test(out[i + 1].text) && /^online/i.test(out[i + 2].text)) {
        out.splice(i, 3, { text: 'prepvault.online', s: out[i].s, e: out[i + 2].e })
      }
    }
    return out
  })
}

function groups(words: Cw[]): Group[] {
  const gs: Group[] = []
  let cur: Cw[] = []
  const push = () => { if (cur.length) gs.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e }); cur = [] }
  words.forEach((w, i) => {
    cur.push(w)
    const next = words[i + 1]
    if (cur.length >= MAX_WORDS || !next || /[,.:!?]$/.test(w.text) || next.s - w.e >= PAUSE) push()
  })
  return gs
}

/** Word-by-word karaoke captions in the bottom band. The word being spoken glows ribbon orange; spoken words are moonlight; upcoming ones are dim. */
export function Captions({ scenes }: { scenes: PlacedScene[] }) {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()
  const t = frame / fps
  const vertical = height > width
  const cw = captionWords(scenes)
  const all = scenes.flatMap((sc, i) => (sc.captions ? groups(cw[i]) : []))
  const gi = all.findIndex((g, i) => t >= g.s - LEAD && t < Math.min(all[i + 1]?.s ?? Infinity, g.e + HOLD_AFTER))
  if (gi < 0) return null
  const g = all[gi]
  const since = t - (g.s - LEAD)
  const enter = Math.min(1, since / 0.12)
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: vertical ? 420 : 64 }}>
      <div
        style={{
          display: 'flex', gap: '0.32em', flexWrap: 'wrap', justifyContent: 'center', maxWidth: vertical ? 900 : 1500,
          padding: '14px 30px 16px', borderRadius: 18,
          background: 'rgba(8,16,36,.72)', border: `1px solid ${C.hair}`, backdropFilter: 'blur(14px)',
          boxShadow: '0 10px 40px -12px rgba(0,0,0,.6)',
          fontFamily: FONT.text, fontWeight: 600, fontSize: vertical ? 54 : 46, letterSpacing: '-0.01em', lineHeight: 1.2,
          opacity: enter, transform: `translateY(${(1 - enter) * 10}px)`,
        }}
      >
        {g.words.map((w, i) => {
          const active = t >= w.s - LEAD && t < (g.words[i + 1]?.s ?? w.e + HOLD_AFTER) - LEAD
          const done = t >= w.s - LEAD
          return <span key={i} style={{ color: active ? C.ribbon : done ? C.moon : 'rgba(243,241,236,.38)' }}>{w.text}</span>
        })}
      </div>
    </AbsoluteFill>
  )
}
