import { Audio, Sequence, staticFile, useVideoConfig } from 'remotion'

// Synthesized UI sounds in public/sfx (made by sfx.sh). Volumes sit under the voice; music is quieter still.
export type SfxName = 'click' | 'press' | 'pop' | 'whoosh' | 'whoosh-soft' | 'thud' | 'chime' | 'tick' | 'key' | 'impact' | 'shimmer' | 'rise' | 'toggle'

const LEVEL: Record<SfxName, number> = {
  click: 0.5, press: 0.45, pop: 0.32, whoosh: 0.32, 'whoosh-soft': 0.26, thud: 0.6, chime: 0.35,
  tick: 0.14, key: 0.22, impact: 0.65, shimmer: 0.22, rise: 0.25, toggle: 0.45,
}

/** Sound cues for a scene: [name, scene-seconds] pairs. Each plays once from its moment. */
export function Sfx({ cues }: { cues: [SfxName, number, number?][] }) {
  const { fps } = useVideoConfig()
  return (
    <>
      {cues.filter(([, at]) => Number.isFinite(at) && at >= 0).map(([name, at, gain = 1], i) => (
        <Sequence key={i} from={Math.round(at * fps)} durationInFrames={Math.round(1.2 * fps)} name={`sfx ${name}`}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={LEVEL[name] * gain} />
        </Sequence>
      ))}
    </>
  )
}
