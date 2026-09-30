import { useCallback, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { useApp } from '../state'
import { GateCtx } from './gateContext'
import { TrialEndedDialog } from './TrialEndedDialog'
import { trialEndedFor } from '../lib/paywall'
import { stampUpsell } from './UpsellModal'

/** Wraps the app shell. Opening anything locked goes through `useUnlockGate()`: after the trial, a popup explains and sends the
 * student to the exam's unlock page; in every other case (guest, never had a trial) it goes straight to the unlock page. */
export function UnlockGateProvider({ children }: { children: ReactNode }) {
  const { access } = useApp()
  const nav = useNavigate()
  const [exam, setExam] = useState<string | null>(null)
  const gate = useCallback((e: string) => {
    if (access && trialEndedFor(access, e)) { stampUpsell(); setExam(e) } else nav(`/exams/${e}/unlock`)
  }, [access, nav])
  return (
    <GateCtx.Provider value={gate}>
      {children}
      {exam && <TrialEndedDialog exam={exam} locked onClose={() => setExam(null)} />}
    </GateCtx.Provider>
  )
}
