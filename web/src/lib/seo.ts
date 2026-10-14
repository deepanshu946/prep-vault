export const SITE_URL = 'https://prepvault.online'

/** Public pages search engines may index; everything else (your account, dashboard, bookmarks, a running mock, results, chapter
 * question lists, the test builder, unknown URLs) is noindex, so they never show up as thin or duplicate pages. */
const PUBLIC = [/^\/$/, /^\/exams$/, /^\/exams\/[a-z0-9_]+$/, /^\/practice$/, /^\/practice\/[a-z0-9_]+(\/(pyq|bank))?$/, /^\/mocks$/, /^\/tests$/, /^\/faq$/, /^\/(privacy|terms|refunds|contact|delivery)$/]

/** Robots and canonical for a path. `known(exam)` says whether an exam id exists (a typo'd /exams/xyz is a 404, not a page). */
export function seoFor(path: string, known: (exam: string) => boolean) {
  const p = path.length > 1 ? path.replace(/\/+$/, '') : path
  const exam = /^\/(?:exams|practice)\/([a-z0-9_]+)/.exec(p)?.[1]
  const index = PUBLIC.some((r) => r.test(p)) && (!exam || known(exam))
  return { index, canonical: SITE_URL + (p === '/' ? '/' : p) }
}
