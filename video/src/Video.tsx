import type { ComponentType } from 'react'
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion'
import { Captions } from './components/Captions'
import { Shell, type Cut } from './components/Shell'
import { SceneCtx, type PlacedScene, type SceneSpec } from './timeline'
import { S01Hook } from './scenes/S01Hook'
import { S02Reveal } from './scenes/S02Reveal'
import { S12End } from './scenes/S12End'
import { Placeholder } from './scenes/Placeholder'

interface SceneDef extends SceneSpec { C: ComponentType; enter: Cut; exit: Cut }

// One entry per narration line (narration.txt). lead/tail are silence around the voice, in seconds.
export const SCENES: SceneDef[] = [
  { C: S01Hook, lead: 0.4, tail: 1.0, captions: true, enter: 'none', exit: 'none' },
  { C: S02Reveal, lead: 0.55, tail: 1.5, captions: false, enter: 'none', exit: 'zoom' },
  { C: Placeholder, lead: 0.3, tail: 0.6, captions: true, enter: 'zoom', exit: 'left' },
  { C: Placeholder, lead: 0.3, tail: 0.7, captions: true, enter: 'left', exit: 'up' },
  { C: Placeholder, lead: 0.3, tail: 0.6, captions: true, enter: 'up', exit: 'left' },
  { C: Placeholder, lead: 0.3, tail: 0.7, captions: true, enter: 'left', exit: 'left' },
  { C: Placeholder, lead: 0.3, tail: 0.7, captions: true, enter: 'left', exit: 'up' },
  { C: Placeholder, lead: 0.3, tail: 0.7, captions: true, enter: 'up', exit: 'left' },
  { C: Placeholder, lead: 0.3, tail: 0.7, captions: true, enter: 'left', exit: 'left' },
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
          </Sequence>
        )
      })}
      <Captions scenes={scenes} />
    </AbsoluteFill>
  )
}
