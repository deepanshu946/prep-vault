import { DAY, dayKey } from './stats'
import type { Attempt } from './types'

export const GOAL_CHOICES = [10, 20, 30, 50]

/** Questions answered today, across every exam. */
export const todayCount = (attempts: Attempt[], now = Date.now()) => attempts.filter((a) => dayKey(a.at) === dayKey(now)).length

/** Consecutive days (ending today, or yesterday if today isn't done yet) on which at least `goal` questions were answered. */
export function goalStreak(attempts: Attempt[], goal: number, now = Date.now()) {
  if (goal <= 0) return 0
  const per = new Map<string, number>()
  for (const a of attempts) per.set(dayKey(a.at), (per.get(dayKey(a.at)) ?? 0) + 1)
  const met = (t: number) => (per.get(dayKey(t)) ?? 0) >= goal
  let t = met(now) ? now : now - DAY, n = 0
  while (met(t)) { n++; t -= DAY }
  return n
}
