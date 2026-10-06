import { useCurrentFrame, useVideoConfig } from 'remotion'
import B from '../../public/rec/practice/boxes.json'
import { Sfx } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { E, prog } from '../motion'
import { StillWindow } from '../site/StillWindow'
import { SITE } from '../theme'
import { useCue } from '../timeline'

const ch = B['01-chapters'].chapter1, A = B['02-question'].optA

// Worked solution for the captured question (JEE Main PYQ, Units & Measurements); the site's key (A) checked by hand:
// p = S^a I^b h^c with p=[MLT^-1], S=[MT^-2], I=[ML^2], h=[ML^2T^-1]  ->  M: a+b+c=1, L: 2b+2c=1, T: -2a-c=-1  ->  a=1/2, c=0, b=1/2
const STEPS = [
  'Write p = Sᵃ Iᵇ hᶜ and match dimensions on both sides.',
  'p = [M L T⁻¹],  S = [M T⁻²],  I = [M L²],  h = [M L² T⁻¹]',
  'M:  a + b + c = 1     L:  2b + 2c = 1     T:  −2a − c = −1',
  'So a = ½,  c = 0,  b = ½   ⇒   p = S¹ᐟ² I¹ᐟ² h⁰   ✓ (A)',
]

export function S05Practice() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue, cueEnd } = useCue()
  const tCh = cueEnd('chapter', 1) // "chapter by chapter": the click lands as the phrase ends
  const tPick = cue('detailed')
  const tSol = cue('solution') - 0.25
  const solY = 512, solH = 300

  return (
    <Stage glow={[85, 10, 15, 92]}>
      <StillWindow
        t={t} enterAt={0.1}
        layers={[{ src: 'rec/practice/01-chapters.png', at: 0 }, { src: 'rec/practice/02-question.png', at: tCh + 0.2 }, { src: 'rec/practice/03-answered.png', at: tPick + 0.06 }]}
        shots={[
          { at: 0, x: 720, y: 470, s: 1.1 },
          { at: tCh + 0.15, x: 1215, y: 330, s: 1.85 },
          { at: tSol - 0.1, x: 1215, y: 520, s: 1.6 },
        ]}
        cursor={[{ at: 0.6, x: 520, y: 640 }, { at: tCh - 0.05, x: ch.x + 240, y: ch.y + ch.h / 2 }, { at: tPick - 0.05, x: A.x + 300, y: A.y + A.h / 2 }]}
        clicks={[tCh, tPick]}
        overlay={(
          // the step-by-step solution unfolds below the answered question (rebuilt in the site's look: guests cannot open solutions live)
          <div style={{ position: 'absolute', left: A.x, top: solY, width: A.w, height: solH * prog(t, tSol, 0.6, E.p3out), overflow: 'hidden', background: SITE.bg, zIndex: 5 }}>
            <div style={{ margin: '6px 0 0', padding: '14px 18px 16px', background: '#FFFFFF', border: `1px solid ${SITE.line}`, borderLeft: `3px solid ${SITE.ok}`, borderRadius: 8, fontFamily: FONT.siteUi, color: SITE.ink }}>
              <div style={{ fontFamily: FONT.siteMono, fontSize: 11.5, letterSpacing: '.08em', color: SITE.muted }}>SOLUTION</div>
              {STEPS.map((s, i) => {
                const k = prog(t, tSol + 0.2 + i * 0.17, 0.4, E.p3out)
                return <div key={i} style={{ fontSize: i === 3 ? 15.5 : 14.5, fontWeight: i === 3 ? 600 : 400, marginTop: 9, opacity: k, transform: `translateX(${(1 - k) * -14}px)`, color: i === 3 ? SITE.ok : SITE.ink, fontFamily: i === 1 || i === 2 ? FONT.siteMono : FONT.siteUi, whiteSpace: 'pre' }}>{s}</div>
              })}
            </div>
          </div>
        )}
      />
      <Sfx cues={[['click', tCh], ['whoosh-soft', tCh + 0.15, 0.6], ['click', tPick], ['chime', tPick + 0.1], ['rise', tSol, 0.7], ...STEPS.map((_, i) => ['tick', tSol + 0.2 + i * 0.17, 0.7] as ['tick', number, number])]} />
    </Stage>
  )
}
