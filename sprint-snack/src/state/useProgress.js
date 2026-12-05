import { use } from 'react'
import { ProgressContext } from './ProgressContext.js'

export function useProgress() {
  const ctx = use(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>')
  return ctx
}
