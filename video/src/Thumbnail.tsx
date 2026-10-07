import { AbsoluteFill, Img, staticFile } from 'remotion'
import { LogoMark } from './components/Logo'
import { Stage } from './components/Stage'
import { FONT } from './fonts'
import { C } from './theme'

// YouTube thumbnail, 1280x720. Promise, not numbers: the site's own hero line ("Practice like it's the real exam"),
// proved by the real JEE Main 2026 CBT screen with its exam timer blown up.
const SHOT = 'rec/mock/03b-selected.png' // 1600x1000 CSS px capture
const TIMER = { x: 1376, y: 10, w: 129, h: 37 } // boxes.json 03-cbt.timer
const CAND = { x: 1235, y: 12, w: 68, h: 34 } // "Local user" label to cover

export function Thumbnail() {
  return (
    <Stage glow={[80, 20, 10, 100]}>
      {/* the CBT screen, big and tilted */}
      <AbsoluteFill style={{ perspective: 1500 }}>
        <div style={{ position: 'absolute', left: 560, top: 120, width: 820, height: 512, transform: 'rotateY(-20deg) rotateX(5deg)', borderRadius: 20, overflow: 'hidden', boxShadow: '0 50px 90px -24px rgba(0,0,0,.9), 0 0 0 2px rgba(240,138,75,.4), 0 0 80px -10px rgba(240,138,75,.35)' }}>
          <Img src={staticFile(SHOT)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left top' }} />
          <Cover k={820 / 1600} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(11,22,48,.98) 0%, rgba(11,22,48,.9) 40%, rgba(11,22,48,.1) 64%, transparent 100%)' }} />

      {/* magnified exam timer, like a loupe pulled off the screen */}
      <div style={{ position: 'absolute', left: 880, top: 64, width: (TIMER.w + 12) * 2.3, height: (TIMER.h + 16) * 2.3, borderRadius: 24, overflow: 'hidden', background: '#FFFEFB', boxShadow: '0 30px 60px -18px rgba(0,0,0,.85), 0 0 0 4px #F08A4B', transform: 'rotate(-4deg)' }}>
        <div style={{ position: 'absolute', left: -(TIMER.x - 6) * 2.3, top: -(TIMER.y - 8) * 2.3, width: 1600 * 2.3, height: 1000 * 2.3 }}>
          <Img src={staticFile(SHOT)} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 930, top: 200, whiteSpace: 'nowrap', fontFamily: FONT.text, fontWeight: 800, fontSize: 22, letterSpacing: '.14em', color: C.ribbon, background: C.mid, borderRadius: 10, padding: '8px 14px', transform: 'rotate(-4deg)', boxShadow: '0 10px 30px -8px rgba(0,0,0,.8)' }}>REAL EXAM TIMER</div>

      {/* brand */}
      <div style={{ position: 'absolute', left: 56, top: 44, display: 'flex', alignItems: 'center', gap: 14 }}>
        <LogoMark size={52} />
        <span style={{ fontFamily: FONT.display, fontSize: 44, color: C.moon }}>Prep Vault</span>
      </div>

      {/* the promise */}
      <div style={{ position: 'absolute', left: 52, top: 126, width: 720 }}>
        <div style={{ fontFamily: FONT.display, fontSize: 76, lineHeight: 1, color: C.moon }}>Practice like it’s</div>
        <div style={{ fontFamily: FONT.display, fontSize: 150, lineHeight: 0.95, color: C.moon, letterSpacing: '-0.02em', marginTop: 10 }}>
          the <span style={{ color: C.ribbon, fontStyle: 'italic' }}>REAL</span>
        </div>
        <div style={{ fontFamily: FONT.display, fontSize: 150, lineHeight: 0.95, color: C.moon, letterSpacing: '-0.02em' }}>exam.</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginTop: 26, padding: '12px 22px', borderRadius: 14, background: C.ribbon, color: C.mid, fontFamily: FONT.text, fontWeight: 800, fontSize: 32 }}>
          Real past-paper mocks for every exam
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', marginTop: 12, padding: '10px 20px', borderRadius: 14, border: `2px solid ${C.sky}`, background: 'rgba(157,187,230,.10)', color: C.moon, fontFamily: FONT.text, fontWeight: 700, fontSize: 28 }}>
          <span style={{ color: C.ribbon, marginRight: 10 }}>+</span>Chapter-wise question bank with solutions
        </div>
      </div>
    </Stage>
  )
}

/** The local capture's "Local user" label, replaced by the same candidate name as the video. k = display scale. */
function Cover({ k }: { k: number }) {
  return (
    <div style={{ position: 'absolute', left: (CAND.x - 90) * k, top: CAND.y * k, width: (CAND.w + 92) * k, height: CAND.h * k, background: '#FFFEFB', textAlign: 'right', fontFamily: FONT.siteUi, lineHeight: 1.15 }}>
      <div style={{ color: '#6B6862', fontSize: 11.5 * k }}>Candidate</div>
      <div style={{ fontWeight: 700, color: '#1D1C1A', fontSize: 13.5 * k }}>Aarav Sharma</div>
    </div>
  )
}
