/** Runs once the page is quiet, or at the first sign of scrolling. */
export function whenIdle(run: () => void) {
  let done = false
  const signals = ['wheel', 'touchstart', 'keydown', 'scroll'] as const
  const stop = () => {
    done = true
    signals.forEach((name) => window.removeEventListener(name, start))
    clearTimeout(timer)
    if (idle !== undefined) window.cancelIdleCallback(idle)
  }
  const start = () => {
    if (done) return
    stop()
    run()
  }
  signals.forEach((name) =>
    window.addEventListener(name, start, { passive: true, once: true }),
  )
  const hasIdle = 'requestIdleCallback' in window
  const idle = hasIdle
    ? window.requestIdleCallback(start, { timeout: 3000 })
    : undefined
  const timer = setTimeout(start, hasIdle ? 4000 : 1500)
  return stop
}
