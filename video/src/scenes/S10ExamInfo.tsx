import { useCurrentFrame, useVideoConfig } from 'remotion'
import B from '../../public/rec/examinfo/boxes.json'
import { Sfx } from '../components/Sfx'
import { Stage } from '../components/Stage'
import { StillWindow, Ring } from '../site/StillWindow'
import { useCue } from '../timeline'

const next = B['02-dates'].nextUp, notices = B['03-notices'].notices, coming = B['05-home-comingup'].comingUp

export function S10ExamInfo() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const t = frame / fps
  const { cue } = useCue()
  const tDates = cue('dates'), tNotices = cue('notices'), tLive = cue('live'), tDead = cue('deadline')

  return (
    <Stage glow={[50, 6, 90, 96]}>
      <StillWindow
        t={t} enterAt={0.05}
        layers={[{ src: 'rec/examinfo/02-dates.png', at: 0 }, { src: 'rec/examinfo/03-notices.png', at: tNotices - 0.1 }, { src: 'rec/examinfo/05-home-comingup.png', at: tLive - 0.15 }]}
        shots={[
          { at: 0, x: 800, y: 420, s: 1.15 },
          { at: tNotices - 0.1, x: 655, y: 260, s: 1.3 },
          { at: tLive - 0.15, x: 1400, y: 410, s: 1.75 },
        ]}
        overlay={<>
          <Ring t={t} at={tDates} until={tNotices - 0.15} box={next} r={12} />
          <Ring t={t} at={tNotices + 0.1} until={tLive - 0.2} box={notices} r={10} />
          {/* the SSC CHSL "last date for online application" row (rows measured from the still: ~70.6px each, 3rd row at y 317-387) */}
          <Ring t={t} at={tDead - 0.1} box={{ x: coming.x + 6, y: 318, w: coming.w - 12, h: 68 }} pad={2} r={10} />
        </>}
      />
      <Sfx cues={[['tick', tDates], ['whoosh-soft', tNotices - 0.1, 0.6], ['tick', tNotices + 0.1], ['whoosh-soft', tLive - 0.15, 0.6], ['pop', tDead - 0.1]]} />
    </Stage>
  )
}
