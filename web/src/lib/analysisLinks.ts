import { useCallback, useEffect, useState } from 'react'
import { get } from './content'
import { askedIn, type AnalysisDoc, type AnalysisIndex } from './analysis'

/** The exams that have an Analysis page (one small cached file). null while loading or if the file is missing, so a link simply doesn't show. */
export function useAnalysisExams() {
  const [s, set] = useState<Set<string> | null>(null)
  useEffect(() => {
    let live = true
    get<AnalysisIndex>('analysis/index.json').then((i) => { if (live) set(new Set(i.exams.map((e) => e.exam))) }).catch(() => {})
    return () => { live = false }
  }, [])
  return s
}

/** `asked(key)` = { asked, of } for a chapter of this exam, from the exam's analysis file; null when there is none. */
export function useAskedIn(exam: string | null) {
  const [doc, setDoc] = useState<AnalysisDoc | null>(null)
  useEffect(() => {
    let live = true
    setDoc(null)
    if (exam) get<AnalysisDoc>(`analysis/${exam}.json`).then((d) => { if (live) setDoc(d) }).catch(() => {})
    return () => { live = false }
  }, [exam])
  return useCallback((key: string) => (doc ? askedIn(doc, key) : null), [doc])
}
