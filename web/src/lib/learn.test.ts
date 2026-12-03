import { describe, expect, it } from 'vitest'
import { chapterMatch, examNeighbours, fmtBytes, learnSections, neighbours, parseResume, sheetFileName, zoomStep, type LearnSheet } from './learn'

const sheet = (title: string, topics: [string, number][] = [['Vectors', 2]]): LearnSheet => ({
  title, no: 1, subject: 'phy', chapter: 'x', pages: 5, formulas: 40, topics, refs: [], updated: 'Oct 2026', theme: 'ocean',
  colors: { acc: '#000', dark: '#000', soft: '#000', tint: '#000' }, pdf: 'a.pdf', pdfBytes: 1, zip: 'a.zip', zipBytes: 1, images: [], thumb: 't.jpg',
})
const raw = [{
  id: 'physics', name: 'Physics',
  chapters: [
    { subject: 'phy', ch: { id: 'units', name: 'Units & Measurements' } },
    { subject: 'phy', ch: { id: 'kinematics', name: 'Kinematics' } },
    { subject: 'phy', ch: { id: 'laws', name: 'Laws of Motion' } },
    { subject: 'phy', ch: { id: 'jee-unsorted', name: 'Unsorted' } },
  ],
}]

describe('learnSections', () => {
  const s = learnSections(raw, { 'phy/kinematics': sheet('Kinematics'), 'phy/laws': sheet('Laws') })
  it('drops unsorted buckets and numbers chapters inside the section', () => {
    expect(s[0].chapters.map((c) => [c.no, c.id])).toEqual([[1, 'units'], [2, 'kinematics'], [3, 'laws']])
  })
  it('attaches sheets by subject/chapter key and counts the ready ones', () => {
    expect(s[0].ready).toBe(2)
    expect(s[0].chapters[0].sheet).toBeUndefined()
    expect(s[0].chapters[1].sheet?.title).toBe('Kinematics')
  })
  it('skips sections that have no chapters', () => {
    expect(learnSections([{ id: 'e', name: 'Empty', chapters: [] }], {})).toEqual([])
  })
})

describe('chapterMatch', () => {
  const s = learnSections(raw, { 'phy/kinematics': sheet('Kinematics', [['Projectile motion', 4], ['Relative velocity', 3]]) })
  const [units, kin] = s[0].chapters
  it('matches everything for an empty query', () => expect(chapterMatch(units, '  ')).toBe(''))
  it('matches the chapter name', () => expect(chapterMatch(kin, 'kinem')).toBe(''))
  it('matches a topic inside a ready sheet and names it', () => expect(chapterMatch(kin, 'projectile')).toBe('Projectile motion'))
  it('does not match topics of a chapter without a sheet', () => expect(chapterMatch(units, 'projectile')).toBeNull())
})

describe('neighbours', () => {
  const s = learnSections(raw, { 'phy/units': sheet('U'), 'phy/laws': sheet('L') })[0]
  it('finds the previous and next ready chapter, skipping chapters without a sheet', () => {
    expect(neighbours(s, 'phy/units')).toEqual({ prev: undefined, next: s.chapters[2] })
    expect(neighbours(s, 'phy/laws').prev?.id).toBe('units')
  })
  it('returns nothing for a chapter without a sheet', () => expect(neighbours(s, 'phy/kinematics')).toEqual({}))
})

describe('examNeighbours', () => {
  const secs = learnSections([
    { id: 's1', name: 'S1', chapters: [{ subject: 'phy', ch: { id: 'a', name: 'A' } }] },
    { id: 's2', name: 'S2', chapters: [{ subject: 'phy', ch: { id: 'b', name: 'B' } }] },
    { id: 's3', name: 'S3', chapters: [{ subject: 'phy', ch: { id: 'c', name: 'C' } }] },
  ], { 'phy/a': sheet('A'), 'phy/c': sheet('C') })
  it('walks across sections for single-chapter section exams', () => {
    expect(examNeighbours(secs, 'phy/a').next?.id).toBe('c')
    expect(examNeighbours(secs, 'phy/c').prev?.id).toBe('a')
  })
})

describe('formatting', () => {
  it('formats sizes', () => { expect(fmtBytes(400 * 1024)).toBe('400 KB'); expect(fmtBytes(1.5 * (1 << 20))).toBe('1.5 MB') })
  it('builds a safe download name', () => expect(sheetFileName('JEE Main', 'Physics', { no: 2, name: 'Work, Energy & Power' }, 'pdf')).toBe('Prep Vault - JEE Main - Physics - 02 Work, Energy & Power.pdf'))
})

describe('zoomStep', () => {
  it('moves to the next level above or below', () => { expect(zoomStep(1, 1)).toBe(1.25); expect(zoomStep(1, -1)).toBe(0.75) })
  it('steps from a fitted width that sits between levels', () => { expect(zoomStep(0.45, 1)).toBe(0.5); expect(zoomStep(0.97, 1)).toBe(1); expect(zoomStep(0.97, -1)).toBe(0.75) })
  it('stays at the ends', () => { expect(zoomStep(4, 1)).toBe(4); expect(zoomStep(0.25, -1)).toBe(0.25) })
})

describe('parseResume', () => {
  it('reads a valid saved position', () => expect(parseResume('{"exam":"jee_main","subject":"phy","chapter":"kinematics","page":3}')).toEqual({ exam: 'jee_main', subject: 'phy', chapter: 'kinematics', page: 3 }))
  it('ignores missing, broken or malformed values', () => {
    for (const raw of [null, '', 'nope', '{}', '{"exam":"a","subject":"b","chapter":"c","page":0}', '{"exam":"a","subject":"b","chapter":"c","page":"2"}']) expect(parseResume(raw)).toBeNull()
  })
})
