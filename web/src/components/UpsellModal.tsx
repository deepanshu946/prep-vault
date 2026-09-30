import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { useActiveExam, useApp } from '../state'
import { TrialEndedDialog } from './TrialEndedDialog'
import { UPSELL_KEY, shouldShowUpsell } from '../lib/paywall'

const readShown = () => { try { return Number(localStorage.getItem(UPSELL_KEY)) || 0 } catch { return 0 } }
export const stampUpsell = () => { try { localStorage.setItem(UPSELL_KEY, String(Date.now())) } catch { /* private mode: it may show again next visit */ } }

/** Once-a-day reminder after the free trial ends. */
export function UpsellModal() {
  const { access } = useApp()
  const exam = useActiveExam()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(() => !!access && shouldShowUpsell(access, exam, readShown()))
  useEffect(() => { if (open) stampUpsell() }, [open])
  if (!open || !exam || pathname.endsWith('/unlock')) return null
  return <TrialEndedDialog exam={exam} onClose={() => setOpen(false)} />
}
