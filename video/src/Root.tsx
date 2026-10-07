import { Composition, staticFile, type CalculateMetadataFunction } from 'remotion'
import './fonts'
import { Video, SCENES } from './Video'
import { Vertical } from './Vertical'
import { Thumbnail } from './Thumbnail'
import { place, totalSeconds, type PlacedScene, type WordsFile } from './timeline'

const FPS = 30
type Props = { scenes: PlacedScene[] }

// The whole timeline comes from the narration: words.json (made by words.py) gives each scene's length and word times.
const fromVoice: CalculateMetadataFunction<Props> = async () => {
  const vo: WordsFile = await fetch(staticFile('vo/words.json')).then((r) => r.json())
  if (vo.scenes.length !== SCENES.length) throw new Error(`words.json has ${vo.scenes.length} scenes, Video.tsx defines ${SCENES.length}`)
  const scenes = place(vo, SCENES)
  return { durationInFrames: Math.ceil(totalSeconds(scenes) * FPS), props: { scenes } }
}

export function Root() {
  return (
    <>
      <Composition id="Launch" component={Video} width={1920} height={1080} fps={FPS} durationInFrames={FPS} defaultProps={{ scenes: [] }} calculateMetadata={fromVoice} />
      <Composition id="LaunchVertical" component={Vertical} width={1080} height={1920} fps={FPS} durationInFrames={FPS} defaultProps={{ scenes: [] }} calculateMetadata={fromVoice} />
      <Composition id="Thumbnail" component={Thumbnail} width={1280} height={720} fps={FPS} durationInFrames={1} />
    </>
  )
}
