import { DAY, acc, groupBy, latestByQ } from './stats'
import type { Attempt } from './types'

/** One run of the summary sentence: plain text, or a highlighted number/name. */
export type Part = { t: string; tone?: 'em' | 'bad' | 'ok' }

const MIN_SUBJECT = 20, MIN_CHAPTER = 5
/**
 * The Dashboard's opening paragraph, written from the student's own attempts: this week against last week, the strongest
 * subject, and the subject pulling accuracy down with its weakest chapters. Every claim has a minimum number of attempts behind it.
 * `subjectName` / `chapterName` turn ids into names. Pure, so it is tested.
 */
export function progressStory(attempts: Attempt[], subjectName: (s: string) => string, chapterName: (s: string, c: string) => string, now = Date.now()): Part[] {
  const wk = attempts.filter((a) => a.at > now - 7 * DAY).length, prev = attempts.filter((a) => a.at <= now - 7 * DAY && a.at > now - 14 * DAY).length
  const n = (x: number) => x.toLocaleString('en-IN')
  const out: Part[] = []
  if (wk) {
    out.push({ t: 'You answered ' }, { t: `${n(wk)} question${wk === 1 ? '' : 's'}`, tone: 'em' }, { t: ' this week' })
    if (prev) out.push({ t: wk === prev ? ', the same as last week. ' : `, ${n(Math.abs(wk - prev))} ${wk > prev ? 'more' : 'fewer'} than last week. ` })
    else out.push({ t: '. ' })
  } else if (attempts.length) out.push({ t: "You haven't practised this week yet. " })
  else return [{ t: 'Answer a few questions and this page explains your progress: where you are strong, what is pulling you down, and what to do next.' }]

  const subs = [...groupBy(attempts, (a) => a.subject)].map(([s, l]) => ({ s, n: l.length, a: acc(l)! })).filter((x) => x.n >= MIN_SUBJECT).sort((a, b) => b.a - a.a)
  if (subs.length) {
    const best = subs[0]
    out.push({ t: subjectName(best.s), tone: 'ok' }, { t: ` is your strongest subject at ${Math.round(best.a)}%. ` })
    const worst = subs[subs.length - 1]
    if (subs.length > 1 && worst.a < 65 && best.a - worst.a >= 5) {
      const chs = [...groupBy(attempts.filter((a) => a.subject === worst.s), (a) => a.chapter)].map(([c, l]) => ({ c, n: l.length, a: acc(l)! }))
        .filter((x) => x.n >= MIN_CHAPTER && x.a < 55).sort((a, b) => a.a - b.a).slice(0, 2)
      out.push({ t: `${subjectName(worst.s)} is pulling you down`, tone: 'bad' })
      if (chs.length) {
        const top = Math.floor(Math.max(...chs.map((x) => x.a)) / 5) * 5 + 5 // the next multiple of 5 strictly above the best of them
        out.push({ t: `: ${chs.map((x) => chapterName(worst.s, x.c)).join(' and ')} ${chs.length === 1 ? 'is' : 'are'} below ${top}%.` })
      } else out.push({ t: ` at ${Math.round(worst.a)}%.` })
    }
  } else {
    const solved = latestByQ(attempts).size
    out.push({ t: `${n(solved)} solved so far. Subject strengths show up after ${MIN_SUBJECT} questions in a subject.` })
  }
  return out
}
