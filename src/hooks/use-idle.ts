import { useEffect, useState } from 'react'

/** Turns true once the page has settled, or at once when `now` is set. */
export function useIdle(now = false) {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    if (idle) return
    if (now) {
      setIdle(true)
      return
    }
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setIdle(true), {
        timeout: 4000,
      })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(() => setIdle(true), 2000)
    return () => clearTimeout(id)
  }, [idle, now])
  return idle
}
