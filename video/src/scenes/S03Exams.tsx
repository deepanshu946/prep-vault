import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { Sfx, type SfxName } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { E, prog, rise, tw } from '../motion'
import { C } from '../theme'
import { useCue } from '../timeline'

// All 12 fields on the site (content/exams categories) with their top exams. `cue` = the spoken word that lights the card;
// fields the voice does not name cascade in right after "jobs".
const FIELDS: { cue?: string; name: string; ex: string[] }[] = [
  { cue: 'engineering', name: 'Engineering', ex: ['JEE Main', 'JEE Advanced', 'BITSAT', 'GATE', 'MHT CET'] },
  { cue: 'medical', name: 'Medical', ex: ['NEET UG', 'NEET PG', 'INI-CET', 'FMGE'] },
  { cue: 'management', name: 'Management', ex: ['CAT', 'XAT', 'SNAP', 'NMAT'] },
  { cue: 'law', name: 'Law', ex: ['CLAT', 'AILET', 'CLAT PG'] },
  { cue: 'banking', name: 'Banking', ex: ['IBPS PO', 'SBI PO', 'RBI Grade B'] },
  { cue: 'government', name: 'SSC', ex: ['SSC CGL', 'SSC CHSL', 'SSC GD', 'SSC JE'] },
  { cue: 'government', name: 'Railways', ex: ['RRB NTPC', 'RRB ALP', 'RRB Group D'] },
  { cue: 'government', name: 'Civil Services & Defence', ex: ['UPSC CSE', 'NDA', 'CDS', 'AFCAT'] },
  { name: 'Science & Research', ex: ['IIT JAM', 'CUET UG', 'CSIR NET', 'TIFR'] },
  { name: 'Design', ex: ['NIFT', 'NATA', 'UCEED', 'CEED'] },
  { name: 'Commerce', ex: ['CA Foundation'] },
  { name: 'Teaching', ex: ['CTET'] },
]
const NAMES = ['JEE Main', 'NEET UG', 'CAT', 'GATE CS', 'CUET UG', 'CLAT', 'SSC CGL', 'IIT JAM', 'UPSC CSE', 'IBPS PO', 'NIFT', 'CA Foundation', 'XAT', 'BITSAT', 'NEET PG', 'TIFR', 'RRB NTPC', 'CEED', 'SBI PO', 'AILET', 'WBJEE', 'NDA', 'CSIR NET', 'MHT CET']

// layout: 4 x 3 grid of field cards under a header band; all inside the top 83% (caption band clear)
const GX = 110, GY = 226, CW = 410, CH = 186, GAP = 22

export function S03Exams() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const tNum = cue('seventy-five-plus')
  const tPlace = cue('one place')
  const tGrid = cue('engineering') - 0.35 // the big number docks to the header as the grid opens
  const tRest = cue('jobs') + 0.25
  const tNew = cue('new')
  const n = Math.round(tw(t, tNum - 0.1, 1.1, 0, 75, E.p4out))
  const dock = prog(t, tGrid, 0.7, E.p3io)
  const at = (f: (typeof FIELDS)[number], i: number) => (f.cue ? cue(f.cue) - 0.12 + (f.cue === 'government' ? (i - 5) * 0.09 : 0) : tRest + (i - 8) * 0.09)
  const lastSpoken = FIELDS.reduce((a, f, i) => (f.cue && t >= at(f, i) ? (f.cue === 'government' ? 'government' : f.cue) : a), '')

  return (
    <Stage glow={[20, 15, 90, 95]}>
      {/* perspective marquee of exam names, far behind and dim */}
      <AbsoluteFill style={{ perspective: 1400, opacity: (0.11 + 0.05 * prog(t, tNum, 1.5)) * (1 - 0.6 * dock) }}>
        <div style={{ position: 'absolute', inset: '-20% -10%', transform: 'rotateX(28deg) rotateZ(-8deg)', display: 'flex', gap: 80, justifyContent: 'center' }}>
          {[0, 1, 2, 3, 4].map((col) => (
            <div key={col} style={{ display: 'grid', gap: 34, transform: `translateY(${-((t * (38 + col * 9)) % 600) - col * 140}px)`, filter: 'blur(1px)' }}>
              {[...NAMES, ...NAMES].slice(col * 3, col * 3 + 26).map((nm, i) => <div key={i} style={{ fontFamily: FONT.display, fontSize: 64, color: C.moon, whiteSpace: 'nowrap' }}>{nm}</div>)}
            </div>
          ))}
        </div>
      </AbsoluteFill>

      {/* 75+ : centred hero first, then docks into the header band (handoff by FLIP-style interpolation) */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1080 }}>
        <div style={{
          position: 'absolute', left: 960 + (GX - 960) * dock, top: 300 + (66 - 300) * dock,
          transform: `translateX(${-50 * (1 - dock)}%) scale(${1 - 0.62 * dock})`, transformOrigin: 'left top',
          display: 'flex', alignItems: 'baseline', gap: 26 + 30 * dock, whiteSpace: 'nowrap',
        }}>
          <div style={{ ...rise(t, tNum - 0.1, 0.5, 20), fontFamily: FONT.display, fontSize: 300, lineHeight: 0.9, color: C.moon, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>
            {n}<span style={{ color: C.ribbon }}>+</span>
          </div>
          <div>
            <div style={{ ...rise(t, tNum + 0.3, 0.6, 16), fontFamily: FONT.text, fontWeight: 600, fontSize: 40, letterSpacing: '.16em', textTransform: 'uppercase', color: C.sky }}>exams</div>
            <div style={{ ...rise(t, tPlace - 0.05, 0.6, 16), fontFamily: FONT.display, fontStyle: 'italic', fontSize: 92, color: C.moon, lineHeight: 1.05 }}>in one place.</div>
          </div>
        </div>
        {/* header rule + "12 fields" counter once docked */}
        <div style={{ position: 'absolute', left: GX + 1210, top: 104, opacity: prog(t, tGrid + 0.4, 0.5), fontFamily: FONT.text, fontWeight: 600, fontSize: 24, letterSpacing: '.14em', textTransform: 'uppercase', color: C.dim, textAlign: 'right', width: 480 }}>
          across <span style={{ color: C.moon }}>{Math.min(12, FIELDS.filter((f, i) => t >= at(f, i)).length)}</span> fields
        </div>
        <div style={{ position: 'absolute', left: GX, top: 190, height: 1.5, width: (1920 - 2 * GX) * prog(t, tGrid + 0.25, 0.8, E.p3io), background: C.hair }} />
      </div>

      {/* the grid: each card is a box holding its field name and exam boxes */}
      {FIELDS.map((f, i) => {
        const a = at(f, i)
        const k = prog(t, a, 0.55, E.p3out)
        const on = !!f.cue && lastSpoken === (f.cue === 'government' ? 'government' : f.cue) && t < tRest + 0.2
        const col = i % 4, row = Math.floor(i / 4)
        return (
          <div key={f.name} style={{
            position: 'absolute', left: GX + col * (CW + GAP), top: GY + row * (CH + GAP), width: CW, height: CH,
            opacity: k, transform: `translateY(${(1 - k) * 34}px) scale(${0.95 + 0.05 * k})`,
            padding: '22px 24px', borderRadius: 22, boxSizing: 'border-box',
            background: on ? 'linear-gradient(160deg, #2B2B47, #1B2442)' : 'linear-gradient(160deg, #17264A, #111D3B)',
            border: `1.5px solid ${on ? C.ribbon : C.hair}`,
            boxShadow: on ? '0 0 0 6px rgba(240,138,75,.09), 0 26px 60px -24px rgba(240,138,75,.55)' : '0 22px 50px -30px rgba(0,0,0,.7)',
          }}>
            {/* long names step down so every name sits inside its card (card text width ~360px) */}
            <div style={{ fontFamily: FONT.display, fontSize: f.name.length > 20 ? 30 : f.name.length > 15 ? 34 : 38, lineHeight: 1.05, color: C.moon, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, marginTop: 16 }}>
              {f.ex.map((e, j) => {
                const q = prog(t, a + 0.18 + j * 0.05, 0.4, E.p3out)
                return (
                  <span key={e} style={{
                    opacity: q, transform: `translateY(${(1 - q) * 10}px)`,
                    fontFamily: FONT.text, fontWeight: 500, fontSize: 20, color: on ? C.moon : 'rgba(243,241,236,.86)',
                    padding: '6px 13px', borderRadius: 999, background: on ? 'rgba(240,138,75,.16)' : 'rgba(157,187,230,.10)',
                    border: `1px solid ${on ? 'rgba(240,138,75,.45)' : 'rgba(157,187,230,.22)'}`, whiteSpace: 'nowrap',
                  }}>{e}</span>
                )
              })}
            </div>
          </div>
        )
      })}

      <Sfx cues={[
        ...[0, 0.12, 0.24, 0.36, 0.5, 0.66].map((d) => ['tick', tNum + d] as [SfxName, number]),
        ['whoosh-soft', tGrid],
        ...FIELDS.map((f, i) => [f.cue ? 'pop' : 'tick', at(f, i) + 0.05, f.cue ? 0.9 : 1.4] as [SfxName, number, number]),
        ['rise', tNew - 0.1],
      ]} />
      {/* "new exams are added every day": a NEW box slides over the grid's lower edge */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: GY + 3 * (CH + GAP) - 4, display: 'flex', justifyContent: 'center', ...rise(t, tNew - 0.1, 0.6, 30) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '16px 30px', borderRadius: 999, border: '1.5px solid rgba(240,138,75,.7)', background: '#1D2342', boxShadow: `0 0 ${46 * prog(t, tNew, 0.8)}px -6px rgba(240,138,75,.5)` }}>
          <span style={{ fontFamily: FONT.text, fontWeight: 700, fontSize: 20, letterSpacing: '.12em', color: C.mid, background: C.ribbon, borderRadius: 8, padding: '6px 12px' }}>NEW</span>
          <span style={{ fontFamily: FONT.display, fontSize: 38, color: C.moon }}>New exams added every day</span>
        </div>
      </div>
    </Stage>
  )
}
