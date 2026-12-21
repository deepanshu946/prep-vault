/** Sectional timing (CAT: 40 min per section, no going back). A paper or test has it when EVERY section carries `duration_min`.
 * Nothing extra is stored: the sections run one after the other from the session's start, so which one is open follows from the clock. Pure, tested in sectional.test.ts. */
export interface Slot { id: string; start: number; end: number } // minutes after the start

export function sectionalPlan(secs: { id: string; duration_min?: number }[]): Slot[] | null {
  if (secs.length < 2 || secs.some((s) => !((s.duration_min ?? 0) > 0))) return null
  let t = 0
  return secs.map((s) => ({ id: s.id, start: t, end: (t += s.duration_min!) }))
}

/** Length of the whole test in minutes: the sum of the section times, or `fallback` for a test with one clock. */
export const totalMinutes = (secs: { id: string; duration_min?: number }[], fallback: number) => { const p = sectionalPlan(secs); return p ? p[p.length - 1].end : fallback }

/** Index of the section open at `now`; the last one once the time is over. */
export function openSection(plan: Slot[], startedAt: number, now: number): number {
  const i = plan.findIndex((p) => (now - startedAt) / 60000 < p.end)
  return i < 0 ? plan.length - 1 : i
}

/** When section `i` closes (ms). */
export const sectionEndsAt = (plan: Slot[], i: number, startedAt: number) => startedAt + plan[i].end * 60000

/** Group questions contiguously in the order of `secs`, preserving relative order within each section.
 *  Unknown or missing section ids sort after declared sections. Returns whether any question moved. */
export function orderBySections<T extends { section?: string }>(
  qs: T[],
  secs?: { id: string }[],
): { questions: T[]; reordered: boolean } {
  if (!secs?.length || qs.length <= 1) return { questions: qs, reordered: false }
  const rank = new Map(secs.map((s, i) => [s.id, i]))
  const fallback = secs.length
  const sorted = qs
    .map((q, idx) => ({ q, idx, r: rank.get(q.section ?? '') ?? fallback }))
    .sort((a, b) => a.r - b.r || a.idx - b.idx)
    .map((x) => x.q)
  const reordered = sorted.some((q, i) => q !== qs[i])
  return { questions: reordered ? sorted : qs, reordered }
}

/** Remaining ms on a mock session (frozen at `pausedAt` while paused). */
export const mockTimeLeft = (m: { endsAt: number; pausedAt?: number }, now = Date.now()) => m.endsAt - (m.pausedAt ?? now)

/** Freeze a running mock session's clock. */
export function pauseMockSession<T extends { endsAt: number; pausedAt?: number }>(m: T, now = Date.now()): T {
  return m.pausedAt != null ? m : { ...m, pausedAt: now }
}

/** Resume a paused mock session, shifting `endsAt` and `pausedMs` forward by the paused duration. */
export function resumeMockSession<T extends { endsAt: number; pausedAt?: number; pausedMs?: number }>(m: T, now = Date.now()): T {
  if (m.pausedAt == null) return m
  const delta = Math.max(0, now - m.pausedAt)
  return { ...m, pausedAt: undefined, endsAt: m.endsAt + delta, pausedMs: (m.pausedMs ?? 0) + delta }
}

/** Effective start timestamp for sectional timers (shifts forward by accumulated pause time). */
export const effectiveStart = (m: { startedAt: number; pausedMs?: number }) => m.startedAt + (m.pausedMs ?? 0)

/** Active elapsed time in ms, excluding any paused intervals. */
export const activeElapsedMs = (
  m: { startedAt: number; submittedAt?: number; pausedMs?: number; pausedAt?: number },
  now = Date.now(),
) => Math.max(0, (m.submittedAt ?? m.pausedAt ?? now) - m.startedAt - (m.pausedMs ?? 0))
