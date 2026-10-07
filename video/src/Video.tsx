import type { ComponentType } from 'react'
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion'
import { Captions } from './components/Captions'
import { Sfx } from './components/Sfx'
import { Shell, type Cut } from './components/Shell'
import { SceneCtx, type PlacedScene, type SceneSpec } from './timeline'
import { S01Hook } from './scenes/S01Hook'
import { S02Reveal } from './scenes/S02Reveal'
import { S12End } from './scenes/S12End'
import { S03Exams } from './scenes/S03Exams'
import { S04Numbers } from './scenes/S04Numbers'
import { S09Dashboard } from './scenes/S09Dashboard'
import { S07Analysis } from './scenes/S07Analysis'
import { S05Practice } from './scenes/S05Practice'
import { S06Mock } from './scenes/S06Mock'
import { S08Tests } from './scenes/S08Tests'
import { S10ExamInfo } from './scenes/S10ExamInfo'
import { S11Quick } from './scenes/S11Quick'

interface SceneDef extends SceneSpec { C: ComponentType; enter: Cut; exit: Cut }

// One entry per narration line (narration.txt). lead/tail are silence around the voice, in seconds.
export const SCENES: SceneDef[] = [
  { C: S01Hook, lead: 0.4, tail: 1.0, captions: true, enter: 'none', exit: 'none' },
  { C: S02Reveal, lead: 0.55, tail: 1.5, captions: false, enter: 'none', exit: 'zoom' },
  { C: S03Exams, lead: 0.3, tail: 0.6, captions: true, enter: 'zoom', exit: 'left' },
  { C: S04Numbers, lead: 0.3, tail: 0.7, captions: true, enter: 'left', exit: 'up' },
  { C: S05Practice, lead: 0.3, tail: 0.8, captions: true, enter: 'up', exit: 'left' },
  { C: S06Mock, lead: 0.3, tail: 0.8, captions: true, enter: 'left', exit: 'left' },
  { C: S07Analysis, lead: 0.3, tail: 0.9, captions: true, enter: 'left', exit: 'up' },
  { C: S08Tests, lead: 0.3, tail: 0.9, captions: true, enter: 'up', exit: 'left' },
  { C: S09Dashboard, lead: 0.3, tail: 0.7, captions: true, enter: 'left', exit: 'left' },
  { C: S10ExamInfo, lead: 0.3, tail: 0.6, captions: true, enter: 'left', exit: 'up' },
  { C: S11Quick, lead: 0.3, tail: 0.8, captions: true, enter: 'up', exit: 'zoom' },
  { C: S12End, lead: 0.35, tail: 3.0, captions: false, enter: 'zoom', exit: 'none' },
]

// The track (public/music/bed.mp3, 176s) resolves into its own ending from 160s: start it so that ending lands on the end card.
const TRACK_OUTRO = 160
const VOICE_BED = 0.1, GAP_BED = 0.2

/** Music bed: low under the hook, swells on the logo slam, ducks under every line of narration, fades out at the very end. */
function Music({ scenes }: { scenes: PlacedScene[] }) {
  const { fps, durationInFrames } = useVideoConfig()
  const end = scenes[scenes.length - 1]
  const offset = Math.max(0, TRACK_OUTRO - end.start)
  const s2 = scenes[1]
  const slam = s2.start + s2.lead + (s2.words.find((w) => /^prep/i.test(w.w))?.s ?? 0) + 0.45
  const total = durationInFrames / fps
  const ramp = (x: number) => Math.max(0, Math.min(1, x))
  const volume = (f: number) => {
    const t = f / fps
    // 1 while any line is being spoken (0.3s ramps either side), else 0
    const speaking = Math.max(...scenes.map((s) => { const a = s.start + s.lead, b = a + s.duration; return ramp(Math.min((t - (a - 0.35)) / 0.3, (b + 0.35 - t) / 0.3)) }))
    let v = GAP_BED - (GAP_BED - VOICE_BED) * speaking
    if (t < slam) v *= 0.35 + 0.35 * ramp(t / slam) // hold back under the hook
    else if (t < slam + 1.2) v = Math.max(v, 0.26 * (1 - ramp((t - slam - 0.6) / 0.6)) + v * ramp((t - slam - 0.6) / 0.6)) // the swell
    return v * ramp((total - t) / 1.6) * ramp(t / 0.4) // fade in/out
  }
  return <Audio src={staticFile('music/bed.mp3')} trimBefore={Math.round(offset * fps)} volume={volume} />
}

export function Video({ scenes, captions = true }: { scenes: PlacedScene[]; captions?: boolean }) {
  const { fps } = useVideoConfig()
  const f = (s: number) => Math.round(s * fps)
  return (
    <AbsoluteFill style={{ background: '#0B1630' }}>
      {scenes.map((sc) => {
        const def = SCENES[sc.index]
        return (
          <Sequence key={sc.id} from={f(sc.start)} durationInFrames={f(sc.start + sc.length) - f(sc.start)} name={sc.id}>
            <SceneCtx.Provider value={sc}>
              <Shell enter={def.enter} exit={def.exit} length={sc.length}><def.C /></Shell>
            </SceneCtx.Provider>
            <Sequence from={f(sc.lead)} name={`${sc.id} voice`}><Audio src={staticFile(sc.audio)} /></Sequence>
            {def.enter === 'left' || def.enter === 'up' ? <Sfx cues={[['whoosh-soft', 0, 0.8]]} /> : def.enter === 'zoom' && sc.index !== SCENES.length - 1 ? <Sfx cues={[['whoosh', 0, 0.7]]} /> : null}
          </Sequence>
        )
      })}
      <Music scenes={scenes} />
      {captions && <Captions scenes={scenes} />}
    </AbsoluteFill>
  )
}
