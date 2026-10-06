import { createContext, useContext } from 'react'

export interface Word { w: string; s: number; e: number }
export interface SceneVo { id: string; audio: string; duration: number; words: Word[] }
export interface WordsFile { scenes: SceneVo[] }

/** How each scene sits on the timeline: silence before the voice starts (lead) and after it ends (tail), in seconds. */
export interface SceneSpec { lead: number; tail: number; captions: boolean }

export interface PlacedScene extends SceneVo, SceneSpec {
  index: number
  start: number // absolute seconds
  length: number // lead + duration + tail
}

export function place(vo: WordsFile, specs: SceneSpec[]): PlacedScene[] {
  let at = 0
  return vo.scenes.map((s, index) => {
    const spec = specs[index] ?? { lead: 0.35, tail: 0.6, captions: true }
    const placed = { ...s, ...spec, index, start: at, length: spec.lead + s.duration + spec.tail }
    at += placed.length
    return placed
  })
}

export const totalSeconds = (scenes: PlacedScene[]) => scenes.reduce((t, s) => t + s.length, 0)

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, '')

/** The scene being rendered, so components can ask "when is the word X spoken?". */
export const SceneCtx = createContext<PlacedScene | null>(null)

/**
 * cue('timer') -> scene-relative seconds at which that word starts (lead included).
 * Multi-word cues match a run of words ('mark for review'). `nth` picks a later occurrence.
 * A missing cue throws, so a script edit that removes a cue word fails loudly instead of silently mistiming.
 */
export function useCue() {
  const scene = useContext(SceneCtx)
  if (!scene) throw new Error('useCue outside a scene')
  const toks = scene.words.map((w) => norm(w.w))
  const find = (phrase: string, nth = 0) => {
    const want = phrase.split(/\s+/).map(norm)
    let seen = 0
    for (let i = 0; i + want.length <= toks.length; i++) {
      if (want.every((t, k) => toks[i + k] === t)) {
        if (seen++ === nth) return i
      }
    }
    throw new Error(`cue "${phrase}" (#${nth}) not in scene ${scene.id}: ${scene.words.map((w) => w.w).join(' ')}`)
  }
  const cue = (phrase: string, nth = 0) => scene.lead + scene.words[find(phrase, nth)].s
  /** when that word (or the last word of the phrase) finishes */
  const cueEnd = (phrase: string, nth = 0) => {
    const i = find(phrase, nth) + phrase.split(/\s+/).length - 1
    return scene.lead + scene.words[i].e
  }
  return { cue, cueEnd, scene, voEnd: scene.lead + scene.duration, length: scene.length }
}
