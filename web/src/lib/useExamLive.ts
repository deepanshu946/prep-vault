import { useEffect, useState } from 'react'
import { loadExamLive } from './content'
import type { ExamLive } from './exams'

/** The live overlay of one exam: undefined while loading, null when it has none (use the exam file's own timeline). */
export function useExamLive(id: string | null | undefined) {
  const [live, setLive] = useState<ExamLive | null | undefined>(undefined)
  useEffect(() => {
    setLive(undefined)
    if (id) loadExamLive(id).then(setLive)
  }, [id])
  return live
}
