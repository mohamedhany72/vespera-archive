import { useRouter } from '@tanstack/react-router'
import type Lenis from 'lenis'
import { useEffect } from 'react'

import { whenIdle } from './when-idle'

let lenis: Lenis | null = null
let paused = 0

/** Lenis for mouse and trackpad. Touch keeps its own native scrolling. */
export function useSmoothScroll() {
  const router = useRouter()
  useEffect(() => {
    const wanted = window.matchMedia(
      '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)',
    )
    let dispose = () => {}

    const start = () => {
      let cancelled = false
      const cancelIdle = whenIdle(() => {
        void Promise.all([import('lenis'), import('./gsap')]).then(
          ([{ default: LenisClass }, { gsap, ScrollTrigger }]) => {
            if (cancelled) return
            const instance = new LenisClass({ lerp: 0.12, anchors: true })
            const tick = (time: number) => instance.raf(time * 1000)
            instance.on('scroll', ScrollTrigger.update)
            gsap.ticker.add(tick)
            gsap.ticker.lagSmoothing(0)
            if (paused > 0) instance.stop()
            lenis = instance
            // Leftover speed must not carry over to the next page.
            const unsubscribe = router.subscribe('onBeforeLoad', (event) => {
              if (event.pathChanged && paused === 0) {
                instance.stop()
                instance.start()
              }
            })
            release = () => {
              unsubscribe()
              gsap.ticker.remove(tick)
              instance.destroy()
              lenis = null
            }
          },
        )
      })
      let release = () => {}
      return () => {
        cancelled = true
        cancelIdle()
        release()
      }
    }

    const sync = () => {
      dispose()
      dispose = wanted.matches ? start() : () => {}
    }
    sync()
    wanted.addEventListener('change', sync)
    return () => {
      wanted.removeEventListener('change', sync)
      dispose()
    }
  }, [router])
}

/** Holds the page still behind an open drawer or menu. */
export function usePausedScroll(active: boolean) {
  useEffect(() => {
    if (!active) return
    paused += 1
    lenis?.stop()
    return () => {
      paused -= 1
      if (paused === 0) lenis?.start()
    }
  }, [active])
}
