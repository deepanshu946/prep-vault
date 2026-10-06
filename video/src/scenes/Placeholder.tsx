import { AbsoluteFill } from 'remotion'
import { Stage } from '../components/Stage'
import { FONT } from '../fonts'
import { C } from '../theme'
import { useCue } from '../timeline'

/** Stand-in for a scene not built yet: shows its id and the line, so the full timeline plays end to end. */
export function Placeholder() {
  const { scene } = useCue()
  return (
    <Stage>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', padding: 160, textAlign: 'center' }}>
        <div style={{ fontFamily: FONT.mono, color: C.sky, fontSize: 28, letterSpacing: '.1em' }}>SCENE {scene.id.slice(1)} · TO BUILD</div>
        <div style={{ fontFamily: FONT.display, color: C.moon, fontSize: 64, marginTop: 24, lineHeight: 1.1 }}>{scene.words.map((w) => w.w).join(' ')}</div>
      </AbsoluteFill>
    </Stage>
  )
}
