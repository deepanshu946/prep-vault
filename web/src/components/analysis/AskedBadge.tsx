import { Link } from 'react-router'
import { useAnalysisExams, useAskedIn } from '../../lib/analysisLinks'

type Asked = { asked: number; of: number }
/** "8/9 papers": in how many past papers a chapter appeared. Small enough for a list row. */
export const AskedPill = ({ a }: { a: Asked }) => <span className="an-asked" title={`Asked in ${a.asked} of ${a.of} past papers`}>{a.asked}/{a.of} papers</span>

/** A line under a chapter title linking to its analysis; nothing at all when the exam has no analysis of that chapter. */
export function AskedLine({ exam, subject, chapter }: { exam: string; subject: string; chapter: string }) {
  const a = useAskedIn(exam)(`${subject}/${chapter}`)
  if (!a) return null
  return <Link className="an-asked-line" to={`/analysis/${exam}/${subject}/${chapter}`}>Asked in {a.asked} of {a.of} past papers · see the analysis →</Link>
}

/** A link into an exam's analysis, shown only when that exam has one. */
export function AnalysisLink({ exam, className, children }: { exam: string; className?: string; children: React.ReactNode }) {
  const has = useAnalysisExams()?.has(exam)
  return has ? <Link className={className} to={`/analysis/${exam}`}>{children}</Link> : null
}
