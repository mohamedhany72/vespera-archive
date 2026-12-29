import { useEffect, useRef } from 'react'

import { whenIdle } from './when-idle'

export function useHomeMotion() {
  const scope = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = scope.current
    if (!root) return
    let revert = () => {}
    let cancelled = false
    const cancelIdle = whenIdle(() => {
      void import('./home').then(({ startHomeMotion }) => {
        if (!cancelled) revert = startHomeMotion(root)
      })
    })
    return () => {
      cancelled = true
      cancelIdle()
      revert()
    }
  }, [])
  return scope
}
