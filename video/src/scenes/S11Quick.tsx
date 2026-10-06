import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import B from '../../public/rec/quick/boxes.json'
import { Sfx } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { E, prog } from '../motion'
import { Ring, StillWindow } from '../site/StillWindow'
import { useCue } from '../timeline'

const bm = B['01-bookmark'].bookmarkBtn, rep = B['03-report'].reportDialog

export function S11Quick() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const tBm = cue('bookmark'), tRep = cue('report'), tDark = cue('dark'), tDev = cue('device') - 0.25

  // "dark mode": an iris wipe from the theme toggle (top right of the header)
  const iris = prog(t, tDark - 0.05, 0.7, E.p3io)
  // "any device": the window shrinks to a laptop on the left, a phone slides in on the right
  const dev = prog(t, tDev, 0.8, E.p3io)
  const shot = (s: string) => `rec/quick/${s}.png`

  const light = [{ src: shot('01-bookmark'), at: 0 }, { src: shot('02-bookmarked'), at: tBm + 0.12 }, { src: shot('03-report'), at: tRep - 0.1 }]
  const shots = [
    { at: 0, x: 1300, y: 230, s: 1.9 },
    { at: tRep - 0.15, x: 1215, y: 640, s: 1.75 },
    { at: tDark - 0.25, x: 800, y: 500, s: 1.0 },
  ]
  const frameBox = { left: 180 - 60 * dev, width: 1560 - 560 * dev, height: 830 - 300 * dev }
  return (
    <Stage glow={[30, 10, 80, 96]}>
      <StillWindow t={t} enterAt={0.05} layers={light} shots={shots} top={50 + 120 * dev} frame={frameBox}
        cursor={[{ at: 0.5, x: 1380, y: 330 }, { at: tBm - 0.05, x: bm.x + 16, y: bm.y + 16 }]} clicks={[tBm]}
        overlay={<Ring t={t} at={tRep} until={tDark - 0.3} box={rep} r={10} />} />
      {/* dark copy of the same window, revealed through a growing circle from the toggle */}
      {iris > 0 && (
        <div style={{ clipPath: `circle(${iris * 160}% at ${88 - 20 * dev}% ${8 + 10 * dev}%)`, position: 'absolute', inset: 0 }}>
          <StillWindow t={t} layers={[{ src: shot('04-dark'), at: 0 }]} shots={shots} top={50 + 120 * dev} frame={frameBox} />
        </div>
      )}
      {/* phone */}
      {dev > 0 && (
        <AbsoluteFill>
          <div style={{ position: 'absolute', left: 1180 + (1 - dev) * 500, top: 90, width: 330, height: 714, borderRadius: 54, padding: 12, background: '#05070D', boxShadow: '0 50px 110px -30px rgba(0,0,0,.9), 0 0 0 2px rgba(243,241,236,.12)', opacity: dev, transform: `rotate(${(1 - dev) * 8}deg)` }}>
            <Img src={staticFile(shot('05-mobile'))} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', borderRadius: 42 }} />
          </div>
        </AbsoluteFill>
      )}
      <Sfx cues={[['click', tBm], ['pop', tBm + 0.1], ['whoosh-soft', tRep - 0.15, 0.6], ['press', tRep], ['toggle', tDark - 0.05], ['whoosh', tDev, 0.7]]} />
    </Stage>
  )
}
