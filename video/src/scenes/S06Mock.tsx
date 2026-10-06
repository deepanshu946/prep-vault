import { useCurrentFrame, useVideoConfig } from 'remotion'
import B from '../../public/rec/mock/boxes.json'
import { Sfx } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { E, prog, rise } from '../motion'
import { NUMBERS } from '../numbers'
import { Ring, StillWindow } from '../site/StillWindow'
import { C } from '../theme'
import { useCue } from '../timeline'

const row = B['01-list'].paperRow, cbt = B['03-cbt'], cell = B['04-marked'].markedCell

export function S06Mock() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const t600 = cue('six-hundred-plus'), tMocks = cue('mocks'), tCbt = cue('exam-style') - 0.15
  const tTimer = cue('timer'), tPal = cue('palette'), tMark = cue('mark'), tReview = cue('review'), tDay = cue('exam day')

  return (
    <Stage glow={[12, 8, 90, 96]}>
      <StillWindow
        t={t} enterAt={0.05}
        layers={[{ src: 'rec/mock/01-list.png', at: 0 }, { src: 'rec/mock/03-cbt.png', at: tCbt }, { src: 'rec/mock/04-marked.png', at: tMark + 0.12 }]}
        shots={[
          { at: 0, x: 600, y: 520, s: 1.2 },
          { at: tCbt - 0.05, x: 800, y: 500, s: 1.0 },
          { at: tTimer - 0.3, x: 1440, y: 150, s: 2.6 },
          { at: tPal - 0.3, x: 1450, y: 330, s: 2.1 },
          { at: tMark - 0.45, x: 600, y: 360, s: 1.5 },
          { at: tReview - 0.2, x: 1330, y: 330, s: 2.3 },
          { at: tDay - 0.25, x: 800, y: 500, s: 1.0 },
        ]}
        cursor={[{ at: 0.7, x: 520, y: 760 }, { at: tMocks - 0.1, x: row.x + 150, y: row.y + 130 }, { at: tMark - 0.35, x: cbt.markBtn.x + 90, y: cbt.markBtn.y + 20 }]}
        clicks={[tMocks + 0.05, tMark + 0.05]}
        overlay={<>
          <Ring t={t} at={t600 + 0.3} until={tCbt} box={row} r={12} />
          <Ring t={t} at={tTimer} until={tPal - 0.3} box={cbt.timer} />
          <Ring t={t} at={tPal} until={tMark - 0.4} box={{ x: 1305, y: 176, w: 290, h: 360 }} />
          <Ring t={t} at={tReview} until={tDay - 0.2} box={cell} pad={5} r={8} />
        </>}
      />
      {/* "600+ past papers as full mocks" badge over the list */}
      <div style={{ position: 'absolute', left: 1240, top: 92, ...rise(t, t600 - 0.1, 0.6, 18), opacity: rise(t, t600 - 0.1, 0.6, 18).opacity * (1 - prog(t, tCbt - 0.2, 0.3, E.p3out)) }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, padding: '18px 28px', borderRadius: 22, background: C.mid, border: `1.5px solid ${C.ribbon}`, boxShadow: '0 24px 60px -20px rgba(0,0,0,.7)' }}>
          <span style={{ fontFamily: FONT.display, fontSize: 76, color: C.moon, lineHeight: 1 }}>{NUMBERS.pyqMocks}</span>
          <span style={{ fontFamily: FONT.text, fontWeight: 600, fontSize: 26, color: C.dim, lineHeight: 1.2 }}>past papers<br />as full mocks</span>
        </div>
      </div>
      <Sfx cues={[['pop', t600], ['click', tMocks + 0.05], ['whoosh-soft', tCbt], ['whoosh-soft', tTimer - 0.3, 0.6], ['tick', tTimer + 0.1], ['whoosh-soft', tPal - 0.3, 0.6], ['tick', tPal + 0.1], ['click', tMark + 0.05], ['pop', tReview], ['whoosh-soft', tDay - 0.25, 0.7]]} />
    </Stage>
  )
}
