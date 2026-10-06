import type { CSSProperties, ReactNode } from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { Sfx, type SfxName } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { E, prog, tw } from '../motion'
import { C } from '../theme'
import { useCue } from '../timeline'

/** Where the clutter collapses to; S02 starts with its glowing point exactly here (handoff). */
export const FOCUS = { x: 960, y: 450 }

const PDFS = [
  { name: 'JEE_2019_final_FINAL(2).pdf', x: 110, y: 90, r: -13 },
  { name: 'physics_notes_scan.pdf', x: 390, y: 150, r: 8 },
  { name: 'PYQ_2021_no_soln.pdf', x: 150, y: 400, r: -6 },
  { name: 'chem_formula (1).pdf', x: 450, y: 440, r: 13 },
]
const CHAT = [
  { who: 'Rohit', c: '#7FB8F0', text: 'anyone has the 2021 paper??' },
  { who: 'Ananya', c: '#E79AC0', text: 'answer key is wrong for Q.14' },
  { who: 'Kabir', c: '#9BD48A', text: 'pdf pls' },
  { who: 'Rohit', c: '#7FB8F0', text: 'link expired bro' },
]
// far layer: blurred, dim clutter that drifts in behind (depth, never the subject)
const FAR = [
  { k: 'pdf', x: 640, y: 40, r: 18, s: 0.62 },
  { k: 'bubble', x: 900, y: 760, r: -4, s: 0.8, text: 'notes link???' },
  { k: 'pdf', x: 1620, y: 650, r: -16, s: 0.6 },
  { k: 'bubble', x: 60, y: 880, r: 3, s: 0.8, text: 'which book for organic?' },
  { k: 'pdf', x: -40, y: 560, r: 22, s: 0.55 },
]

export function S01Hook() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue, voEnd } = useCue()
  const tPdf = cue('pdfs') - 0.15
  const tTg = cue('telegram') - 0.1
  const tSol = cue('no solutions')
  const tStamp = cue('solutions')
  const tStand = cue('stand') - 0.2
  // collapse: everything accelerates into FOCUS right after the last word
  const tCol = voEnd + 0.1
  const col = prog(t, tCol, 0.6, E.p3in)
  const point = prog(t, tCol + 0.45, 0.25, E.p3out)
  // nerves: a tiny jitter that grows as the clutter piles up (finite, deterministic)
  const nerves = tw(t, tTg, voEnd - tTg, 0, 1.8, E.linear)

  const pull = (x: number, y: number, w: number, h: number): CSSProperties => {
    const cx = x + w / 2, cy = y + h / 2
    return {
      transform: `translate(${(FOCUS.x - cx) * col}px, ${(FOCUS.y - cy) * col}px) scale(${1 - 0.94 * col})`,
      filter: col > 0 ? `blur(${col * 14}px)` : undefined,
      opacity: 1 - prog(t, tCol + 0.35, 0.25, E.linear),
    }
  }
  const jit = (seed: number): CSSProperties => ({
    transform: `translate(${Math.sin(t * 23 + seed) * nerves}px, ${Math.cos(t * 19 + seed * 2) * nerves}px)`,
  })

  return (
    <Stage glow={[82, 10, 8, 100]}>
      {/* darker, colder opening: the stage lifts a touch as the noise builds */}
      <AbsoluteFill style={{ background: '#050B18', opacity: 0.55 - 0.25 * prog(t, 0, voEnd, E.linear) }} />

      {/* far layer */}
      {FAR.map((f, i) => {
        const k = prog(t, tTg + 0.4 + i * 0.35, 1.2, E.p3out)
        return (
          <Abs key={i} x={f.x} y={f.y} w={360} h={450} style={pull(f.x, f.y, 360, 450)}>
            <div style={{ opacity: 0.35 * k, filter: 'blur(5px)', transform: `scale(${f.s}) rotate(${f.r}deg) translateY(${(1 - k) * 40}px)`, transformOrigin: 'top left' }}>
              {f.k === 'pdf' ? <PdfCard name="" /> : <Bubble who="" c={C.sky} text={f.text ?? ''} />}
            </div>
          </Abs>
        )
      })}

      {/* PDFs: a messy pile, left */}
      {PDFS.map((p, i) => {
        const s = tPdf + i * 0.08
        const k = prog(t, s, 0.65, E.p3out)
        return (
          <Abs key={p.name} x={p.x} y={p.y} w={360} h={450} style={pull(p.x, p.y, 360, 450)}>
            <div style={{ ...jit(i), width: '100%', height: '100%' }}>
              <div style={{ opacity: Math.min(1, k * 2.5), transform: `translateY(${(1 - k) * -190}px) rotate(${p.r + (1 - k) * 22}deg)`, width: '100%', height: '100%' }}>
                <PdfCard name={p.name} />
              </div>
            </div>
          </Abs>
        )
      })}

      {/* the paper with no solutions, centre; the stamp slams on "solutions" */}
      <Abs x={735} y={110} w={480} h={620} style={{ ...pull(735, 110, 480, 620), zIndex: 2 }}>
        <div style={jit(4)}>
          <div style={{ opacity: prog(t, tSol, 0.35), transform: `translateY(${(1 - prog(t, tSol, 0.6)) * 70}px) rotate(-3deg)` }}>
            <ScanPaper />
            <Stamp t={t} at={tStamp} />
          </div>
        </div>
      </Abs>

      {/* Telegram group, right */}
      <Abs x={1250} y={90} w={620} h={600} style={pull(1250, 90, 620, 600)}>
        <div style={jit(9)}>
          <div style={{ opacity: prog(t, tTg - 0.1, 0.4), transform: `translateX(${(1 - prog(t, tTg - 0.1, 0.6)) * 90}px)` }}>
            <ChatHead />
            <div style={{ display: 'grid', gap: 16, marginTop: 20, justifyItems: 'start' }}>
              {CHAT.map((m, i) => {
                const k = prog(t, tTg + 0.12 + i * 0.24, 0.45, E.p3out)
                return (
                  <div key={i} style={{ opacity: k, transform: `translateY(${(1 - k) * 26}px) scale(${0.94 + 0.06 * k})`, transformOrigin: 'left bottom' }}>
                    <Bubble {...m} />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </Abs>

      {/* "where you stand": a blank chart with a question mark, overlapping the paper */}
      <Abs x={1120} y={600} w={440} h={270} style={{ ...pull(1120, 600, 440, 270), zIndex: 3 }}>
        <div style={jit(7)}>
          <div style={{ opacity: prog(t, tStand, 0.35), transform: `translateY(${(1 - prog(t, tStand, 0.6)) * 50}px) rotate(2deg)` }}>
            <BlankChart t={t} at={tStand} />
          </div>
        </div>
      </Abs>

      <Sfx cues={[
        ...PDFS.map((_, i) => ['thud', tPdf + i * 0.08 + 0.35, 0.35] as [SfxName, number, number]),
        ...CHAT.map((_, i) => ['pop', tTg + 0.12 + i * 0.24] as [SfxName, number]),
        ['whoosh-soft', tSol], ['thud', tStamp + 0.08], ['tick', tStand + 0.4], ['whoosh', tCol + 0.05],
        // exam-pressure clock: quiet ticks that speed up as the clutter piles on, stopping at the collapse
        ...clockTicks(tPdf, tCol).map((a) => ['tick', a, 0.55] as [SfxName, number, number]),
      ]} />
      {/* the point everything collapses into */}
      <div style={{ position: 'absolute', left: FOCUS.x - 9, top: FOCUS.y - 9, width: 18, height: 18, borderRadius: '50%', background: C.moon, opacity: point, boxShadow: '0 0 30px 8px rgba(243,241,236,.55), 0 0 120px 40px rgba(157,187,230,.25)' }} />
    </Stage>
  )
}

/** Tick times from a to b, the gap shrinking from 0.6s to 0.22s (a clock that gets more urgent). */
function clockTicks(a: number, b: number) {
  const out: number[] = []
  for (let x = a; x < b - 0.1; ) { out.push(x); x += 0.6 - 0.38 * ((x - a) / (b - a)) }
  return out
}

function Abs({ x, y, w, h, style, children }: { x: number; y: number; w: number; h: number; style?: CSSProperties; children: ReactNode }) {
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }}>{children}</div>
}

function PdfCard({ name }: { name: string }) {
  return (
    <div style={{ width: 360, height: 450, borderRadius: 16, background: '#F4F1EA', boxShadow: '0 28px 56px -18px rgba(0,0,0,.75)', padding: 30, display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden' }}>
      <div style={{ alignSelf: 'flex-start', background: '#D0453A', color: '#fff', fontFamily: FONT.text, fontWeight: 700, fontSize: 22, padding: '5px 12px', borderRadius: 7, letterSpacing: '.04em' }}>PDF</div>
      {[86, 70, 92, 58, 80, 64, 74, 52].map((w, i) => <div key={i} style={{ height: 11, width: `${w}%`, background: '#D9D3C6', borderRadius: 6 }} />)}
      {name && <div style={{ marginTop: 'auto', fontFamily: FONT.mono, fontSize: 19, lineHeight: 1.3, color: '#4A463F', overflowWrap: 'anywhere' }}>{name}</div>}
    </div>
  )
}

function ChatHead() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '18px 22px', borderRadius: 20, background: '#16233F', border: `1px solid ${C.hair}`, boxShadow: '0 24px 50px -20px rgba(0,0,0,.7)' }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,#3AA3E3,#1E6FB8)', display: 'grid', placeItems: 'center' }}>
        <svg width="32" height="32" viewBox="0 0 24 24"><path d="M21.5 3.5 2.8 10.7c-1 .4-1 1.1-.2 1.4l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8L22.9 5c.3-1.3-.5-1.9-1.4-1.5Z" fill="#fff" /></svg>
      </div>
      <div>
        <div style={{ fontFamily: FONT.text, fontWeight: 700, fontSize: 30, color: C.moon }}>JEE 2026 Prep Group</div>
        <div style={{ fontFamily: FONT.text, fontSize: 22, color: C.dim }}>48,219 members · 312 unread</div>
      </div>
    </div>
  )
}

function Bubble({ who, c, text }: { who: string; c: string; text: string }) {
  return (
    <div style={{ display: 'inline-block', maxWidth: 560, padding: '14px 22px 16px', borderRadius: '20px 20px 20px 6px', background: '#1E2C4A', border: `1px solid ${C.hair}`, boxShadow: '0 16px 36px -18px rgba(0,0,0,.7)' }}>
      {who && <div style={{ fontFamily: FONT.text, fontWeight: 700, fontSize: 21, color: c }}>{who}</div>}
      <div style={{ fontFamily: FONT.text, fontSize: 30, color: C.moon, marginTop: 2, whiteSpace: 'nowrap' }}>{text}</div>
    </div>
  )
}

function ScanPaper() {
  return (
    <div style={{ width: 480, height: 620, borderRadius: 12, background: '#EDEAE2', boxShadow: '0 34px 70px -20px rgba(0,0,0,.8)', padding: '36px 38px', filter: 'contrast(1.05) saturate(.8)' }}>
      <div style={{ fontFamily: FONT.siteSerif, fontSize: 28, fontWeight: 600, color: '#2B2925' }}>JEE Main 2024 · Shift 2</div>
      <div style={{ fontFamily: FONT.text, fontSize: 19, color: '#6B6760', marginTop: 6 }}>Question paper with answer key</div>
      <div style={{ height: 1, background: '#CFC9BC', margin: '20px 0' }} />
      {[14, 15, 16].map((q) => (
        <div key={q} style={{ marginBottom: 26 }}>
          <div style={{ fontFamily: FONT.siteSerif, fontSize: 23, color: '#3A3732' }}>Q.{q}</div>
          {[92, 76, 60].map((w, i) => <div key={i} style={{ height: 10, width: `${w}%`, background: '#D3CDC0', borderRadius: 5, marginTop: 10 }} />)}
          <div style={{ fontFamily: FONT.mono, fontSize: 19, color: '#6B6760', marginTop: 10 }}>Ans: ({['B', 'D', 'A'][q - 14]}) · solution: —</div>
        </div>
      ))}
    </div>
  )
}

/** Red rubber stamp: lands from 1.6x with a hard settle and one ring of ink (logo-sting impact, adapted). */
function Stamp({ t, at }: { t: number; at: number }) {
  if (t < at - 0.05) return null
  const k = prog(t, at - 0.05, 0.3, E.expo)
  const ring = prog(t, at + 0.2, 0.45, E.p3out)
  return (
    <div style={{ position: 'absolute', left: 20, top: 250, width: 440, height: 140, display: 'grid', placeItems: 'center' }}>
      <div style={{ position: 'absolute', width: 340, height: 340, borderRadius: '50%', border: '4px solid rgba(214,58,48,.6)', transform: `scale(${0.4 + 1.6 * ring})`, opacity: ring > 0 && ring < 1 ? 1 - ring : 0 }} />
      <div style={{ transform: `rotate(-12deg) scale(${1.6 - 0.6 * k})`, opacity: Math.min(1, k * 2), border: '7px solid #D63A30', color: '#D63A30', borderRadius: 14, padding: '12px 26px', fontFamily: FONT.text, fontWeight: 800, fontSize: 40, letterSpacing: '.05em', background: 'rgba(237,234,226,.75)', whiteSpace: 'nowrap' }}>ANSWER KEY ONLY</div>
    </div>
  )
}

function BlankChart({ t, at }: { t: number; at: number }) {
  const draw = prog(t, at, 0.7, E.p3out)
  const q = prog(t, at + 0.35, 0.5, E.expo)
  return (
    <div style={{ width: 440, height: 270, borderRadius: 18, background: '#121F3B', border: `1px solid ${C.hair}`, padding: 22, position: 'relative', boxShadow: '0 30px 60px -20px rgba(0,0,0,.75)' }}>
      <div style={{ fontFamily: FONT.text, fontSize: 23, color: C.dim }}>Your progress</div>
      <svg width="400" height="180" style={{ position: 'absolute', left: 20, bottom: 18 }}>
        <path d="M10 10 V170 H390" stroke="rgba(243,241,236,.35)" strokeWidth="2" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        <path d="M10 130 H390" stroke="rgba(243,241,236,.18)" strokeWidth="2" strokeDasharray="6 8" fill="none" opacity={draw} />
      </svg>
      <div style={{ position: 'absolute', right: 46, top: 36, fontFamily: FONT.display, fontSize: 150, lineHeight: 1, color: C.ribbon, opacity: q, transform: `scale(${0.75 + 0.25 * q})` }}>?</div>
    </div>
  )
}
