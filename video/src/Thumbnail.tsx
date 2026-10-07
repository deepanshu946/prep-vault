import { AbsoluteFill, Img, staticFile } from 'remotion'
import { LogoMark } from './components/Logo'
import { Stage } from './components/Stage'
import { FONT } from './fonts'
import { C } from './theme'

// YouTube thumbnail, 1280x720: few, huge words that read at phone size; real site screens as proof.
const CHIPS = ['JEE', 'NEET', 'CAT', 'GATE', 'SSC', 'UPSC']

export function Thumbnail() {
  return (
    <Stage glow={[78, 30, 8, 100]}>
      {/* real screens, tilted, on the right */}
      <AbsoluteFill style={{ perspective: 1400 }}>
        <Screen src="rec/practice/03-answered.png" left={640} top={250} w={620} rot={-16} z={-120} />
        <Screen src="rec/mock/04-marked.png" left={560} top={70} w={720} rot={-22} z={0} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(11,22,48,.98) 0%, rgba(11,22,48,.92) 42%, rgba(11,22,48,.15) 70%, transparent 100%)' }} />
      {/* brand */}
      <div style={{ position: 'absolute', left: 56, top: 44, display: 'flex', alignItems: 'center', gap: 14 }}>
        <LogoMark size={52} />
        <span style={{ fontFamily: FONT.display, fontSize: 44, color: C.moon }}>Prep Vault</span>
      </div>
      {/* the hook */}
      <div style={{ position: 'absolute', left: 52, top: 132 }}>
        <div style={{ fontFamily: FONT.display, fontSize: 190, lineHeight: 0.86, color: C.moon, letterSpacing: '-0.03em' }}>
          75<span style={{ color: C.ribbon }}>+</span> <span style={{ fontSize: 150 }}>Exams</span>
        </div>
        <div style={{ fontFamily: FONT.display, fontStyle: 'italic', fontSize: 104, lineHeight: 1, color: C.ribbon, marginTop: 12 }}>One place.</div>
        <div style={{ display: 'flex', gap: 10, marginTop: 30 }}>
          {CHIPS.map((c) => <span key={c} style={{ fontFamily: FONT.text, fontWeight: 700, fontSize: 30, color: C.mid, background: C.moon, borderRadius: 12, padding: '8px 16px' }}>{c}</span>)}
        </div>
        <div style={{ fontFamily: FONT.text, fontWeight: 600, fontSize: 32, color: C.sky, marginTop: 24 }}>2 lakh+ questions · Real CBT mocks · Solutions</div>
      </div>
    </Stage>
  )
}

function Screen({ src, left, top, w, rot, z }: { src: string; left: number; top: number; w: number; rot: number; z: number }) {
  return (
    <div style={{ position: 'absolute', left, top, width: w, height: w * 0.625, transform: `translateZ(${z}px) rotateY(${rot}deg) rotateX(4deg)`, borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 80px -24px rgba(0,0,0,.9), 0 0 0 2px rgba(240,138,75,.35), 0 0 60px -10px rgba(240,138,75,.35)' }}>
      <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left top' }} />
      {src.includes('/mock/') && (
        // the local capture says "Local user" (box 1235,12 68x34 in 1600px image space): same name as the video
        <div style={{ position: 'absolute', left: (1235 - 90) * (w / 1600), top: 12 * (w / 1600), width: 160 * (w / 1600), height: 34 * (w / 1600), background: '#FFFEFB', textAlign: 'right', fontFamily: FONT.siteUi, lineHeight: 1.15, fontSize: 11.5 * (w / 1600) }}>
          <div style={{ color: '#6B6862' }}>Candidate</div><div style={{ fontWeight: 700, color: '#1D1C1A', fontSize: 13.5 * (w / 1600) }}>Aarav Sharma</div>
        </div>
      )}
    </div>
  )
}
