import { useEffect, useMemo, useReducer } from 'react'
import { ProgressContext } from './ProgressContext.js'
import { progressReducer } from './progressReducer.js'
import { loadProgress, saveProgress } from './storage.js'

export function ProgressProvider({ children }) {
  const [state, dispatch] = useReducer(progressReducer, undefined, loadProgress)

  // Syncing to an external system (localStorage) is what effects are for.
  useEffect(() => {
    saveProgress(state)
  }, [state])

  const value = useMemo(() => ({ state, dispatch }), [state])
  return <ProgressContext value={value}>{children}</ProgressContext>
}
