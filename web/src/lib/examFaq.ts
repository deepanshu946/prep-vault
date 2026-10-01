/** Plain-language questions and answers about one exam, built only from facts in its info file. Shown on the exam page and marked up
 * for search engines (the two must match), so a fact the file itself flags as unverified is left out. Erasable types only: the
 * build script (scripts/prerender.mjs) imports this file directly with Node. */
import type { ExamInfo } from './exams'

export const ok = (s?: string | null): s is string => !!s && !/not verified|unverified|not published yet|to be announced/i.test(s)
const dot = (s: string) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`)

export function examFaq(info: ExamInfo): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = []
  const add = (q: string, parts: (string | undefined | null | false)[]) => {
    const a = parts.filter((p): p is string => !!p).map(dot).join(' ')
    if (a) out.push({ q, a })
  }
  const name = info.name
  add(`What is ${name}?`, [
    info.full_name && info.full_name !== name ? `${name} stands for ${info.full_name}` : undefined,
    ok(info.purpose) && info.purpose, info.conducting_body && `It is conducted by ${info.conducting_body}`, info.level && `Level: ${info.level}`,
  ])
  const e = info.eligibility
  add(`Who is eligible for ${name}?`, [ok(e?.education) && `Education: ${e!.education}`, ok(e?.age) && `Age limit: ${e!.age}`, ok(e?.attempts) && `Attempts: ${e!.attempts}`, ok(e?.nationality) && `Nationality: ${e!.nationality}`])
  const papers = (info.pattern?.papers ?? []).map((p) => {
    const bits = [p.duration_min && `${p.duration_min} minutes`, p.total_questions && `${p.total_questions} questions`, p.total_marks && `${p.total_marks} marks`].filter(Boolean)
    return bits.length ? `${p.name}: ${bits.join(', ')}` : ''
  }).filter(Boolean)
  add(`What is the exam pattern of ${name}?`, [...papers, ok(info.mode) && `Mode: ${info.mode}`])
  add(`How often is ${name} held?`, [ok(info.frequency) && info.frequency])
  const dated = (info.timeline?.events ?? []).filter((ev) => ev.date && ok(ev.date)).slice(0, 6)
  add(`When is ${name} held?`, dated.length ? [`${info.timeline?.cycle ? `${info.timeline.cycle} cycle: ` : ''}${dated.map((ev) => `${ev.event} ${ev.date}`).join('; ')}`] : [])
  add(`How are candidates selected through ${name}?`, [ok(info.selection_process) && info.selection_process])
  add(`What is the application fee for ${name}?`, [ok(info.application_fee) && info.application_fee])
  return out
}
