export type ExamTabId = 'overview' | 'pattern' | 'apply' | 'trends' | 'prepare'

export interface ExamTabDef {
  id: ExamTabId
  label: string
  anchors: readonly string[]
}

export const EXAM_TABS: readonly ExamTabDef[] = [
  { id: 'overview', label: 'Overview & Dates', anchors: ['overview', 'dates', 'counselling'] },
  { id: 'pattern', label: 'Pattern & Syllabus', anchors: ['pattern', 'syllabus'] },
  { id: 'apply', label: 'Eligibility & Apply', anchors: ['apply'] },
  { id: 'trends', label: 'Trends & Cutoffs', anchors: ['trends', 'analysis', 'results'] },
  { id: 'prepare', label: 'Prepare & Guides', anchors: ['prepare', 'guides', 'practice', 'faq'] },
]

/** Filter the 5 top-level tabs down to those that have content for this exam. */
export function availableExamTabs(flags: Record<ExamTabId, boolean>): ExamTabDef[] {
  return EXAM_TABS.filter((t) => flags[t.id])
}

/** Resolve a URL hash (e.g. "#dates", "#prepare", "#results") to its owning tab id. */
export function tabForHash(hash: string, available: readonly ExamTabId[]): ExamTabId {
  const clean = hash.replace(/^#/, '').toLowerCase()
  if (clean) {
    const byTab = available.find((t) => t === clean)
    if (byTab) return byTab
    const def = EXAM_TABS.find((t) => t.anchors.includes(clean))
    if (def && available.includes(def.id)) return def.id
  }
  return available[0] ?? 'overview'
}
