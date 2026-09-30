import { createContext, useContext } from 'react'

/** `gate(exam)`: the student tried to open something locked. If their free trial has ended, explain that in a popup and offer the
 * unlock page; otherwise go straight to it. Provided by Shell (see UnlockGate.tsx). */
export const GateCtx = createContext<(exam: string) => void>(() => {})
export const useUnlockGate = () => useContext(GateCtx)
