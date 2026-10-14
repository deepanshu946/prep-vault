import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useApp } from '../state'
import { examPhase, loadExamInfo, type ExamInfo } from '../lib/exams'
import { countdownLine } from '../lib/examSpotlight'
import { useExamLive } from '../lib/useExamLive'
import { shortName } from './ui'

/** "N days to <exam>" under the page head of Practice, Mocks and Tests: the site following the exam's timeline. Renders nothing without a dated exam. */
export function ExamCountdownNote({ exam }: { exam: string | null | undefined }) {
  const { data, index } = useApp()
  const live = useExamLive(exam)
  const [info, setInfo] = useState<ExamInfo | null>(null)
  useEffect(() => {
    setInfo(null)
    if (exam) loadExamInfo(exam).then(setInfo, () => setInfo(null))
  }, [exam])
  if (!exam || !index || !info || live === undefined) return null
  const line = countdownLine(examPhase(info, live, Date.now(), data?.profile.sessions?.[exam]), shortName(index.taxonomy, exam))
  return line ? <div className="fine">{line} <Link to={`/exams/${exam}#dates`}>Dates →</Link></div> : null
}
