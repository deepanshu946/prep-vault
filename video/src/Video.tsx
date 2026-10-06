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
import { Placeholder } from './scenes/Placeholder'

interface SceneDef extends SceneSpec { C: ComponentType; enter: Cut; exit: Cut }

// One entry per narration line (narration.txt). lead/tail are silence around the voice, in seconds.
export const SCENES: SceneDef[] = [
  { C: S01Hook, lead: 0.4, tail: 1.0, captions: true, enter: 'none', exit: 'none' },
  { C: S02Reveal, lead: 0.55, tail: 1.5, captions: false, enter: 'none', exit: 'zoom' },
  { C: S03Exams, lead: 0.3, tail: 0.6, captions: true, enter: 'zoom', exit: 'left' },
  { C: S04Numbers, lead: 0.3, tail: 0.7, captions: true, enter: 'left', exit: 'up' },
  { C: Placeholder, lead: 0.3, tail: 0.6, captions: true, enter: 'up', exit: 'left' },
  { C: Placeholder, lead: 0.3, tail: 0.7, captions: true, enter: 'left', exit: 'left' },
  { C: S07Analysis, lead: 0.3, tail: 0.9, captions: true, enter: 'left', exit: 'up' },
  { C: Placeholder, lead: 0.3, tail: 0.7, captions: true, enter: 'up', exit: 'left' },
  { C: S09Dashboard, lead: 0.3, tail: 0.7, captions: true, enter: 'left', exit: 'left' },
  { C: Placeholder, lead: 0.3, tail: 0.6, captions: true, enter: 'left', exit: 'up' },
  { C: Placeholder, lead: 0.3, tail: 0.6, captions: true, enter: 'up', exit: 'zoom' },
  { C: S12End, lead: 0.35, tail: 3.0, captions: false, enter: 'zoom', exit: 'none' },
]

export function Video({ scenes }: { scenes: PlacedScene[] }) {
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
            {def.enter === 'left' || def.enter === 'up' ? <Sfx cues={[['whoosh-soft', 0, 0.8]]} /> : null}
          </Sequence>
        )
      })}
      <Captions scenes={scenes} />
    </AbsoluteFill>
  )
}
