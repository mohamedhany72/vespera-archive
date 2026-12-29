import { ScrollTrigger, gsap } from './gsap'

const MOTION = '(prefers-reduced-motion: no-preference)'

export function startHomeMotion(root: HTMLElement) {
  const context = gsap.context(() => {
    const media = gsap.matchMedia()
    media.add(
      { motion: MOTION, wide: `${MOTION} and (min-width: 64rem)` },
      ({ conditions }) => {
        if (!conditions?.motion) return
        const release = hero(Boolean(conditions.wide))
        if (conditions.wide) runway()
        return release
      },
    )
  }, root)

  void document.fonts.ready.then(() => ScrollTrigger.refresh())
  return () => context.revert()
}

/** The aperture opens to the full photo over one screen of scrolling. */
function hero(wide: boolean) {
  const words = gsap.utils.toArray<HTMLElement>(
    '[data-hero-copy], [data-hero-link]',
  )
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '[data-hero]',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: ({ progress }) =>
          words.forEach((word) => {
            word.inert = progress >= 0.35
          }),
      },
    })
    .to('[data-hero-aperture]', { '--p': 1, duration: 1 }, 0)
    .to(words, { opacity: 0, y: wide ? -48 : -24, duration: 0.35 }, 0)
    .to('[data-hero-fade]', { opacity: 0, duration: 0.35 }, 0.1)
    .to('[data-hero-scrim]', { opacity: 1, duration: 0.35 }, 0.35)
  return () =>
    words.forEach((word) => {
      word.inert = false
    })
}

/**
 * Each step moves every look one place up the line and one size larger. The
 * lead fades out and joins again at the end. Only transform and opacity change.
 */
function runway() {
  const looks = gsap.utils.toArray<HTMLElement>('[data-look]')
  const track = document.querySelector<HTMLElement>('[data-runway-track]')
  const stage = document.querySelector<HTMLElement>('[data-runway-stage]')
  if (!track || !stage || looks.length === 0) return
  const rtl = document.documentElement.dir === 'rtl'
  const last = looks.length - 1

  // Read at refresh, so a resize lands on the new sizes.
  const width = (slot: number) => looks[slot].offsetWidth
  const edge = (slot: number) =>
    looks[slot].offsetLeft + (rtl ? looks[slot].offsetWidth : 0)

  const line = gsap.timeline({
    scrollTrigger: {
      trigger: track,
      start: 'top 84px',
      end: () => `+=${track.offsetHeight - stage.offsetHeight}`,
      scrub: 0.3,
      invalidateOnRefresh: true,
    },
  })

  looks.forEach((look, home) => {
    const photo = look.querySelector('[data-look-photo]')
    const copy = look.querySelector('[data-look-copy]')
    const meters = look.querySelectorAll('[data-meter]')
    const values = look.querySelectorAll('[data-value]')
    gsap.set(meters, { transformOrigin: rtl ? 'right' : 'left' })

    for (let step = 0; step < last; step += 1) {
      const from = (home - step + looks.length) % looks.length
      const to = from === 0 ? last : from - 1
      const x = () => edge(to) - edge(home)
      const scale = () => width(to) / width(home)
      const valueX = () => (width(to) - width(home)) * (rtl ? -1 : 1)

      if (from === 0) {
        line
          .to([photo, copy], { opacity: 0, duration: 0.2, ease: 'none' }, step)
          .set([photo, copy], { x }, step + 0.5)
          .set(photo, { scale }, step + 0.5)
          .set(meters, { scaleX: scale }, step + 0.5)
          .set(values, { x: valueX }, step + 0.5)
          .to(
            [photo, copy],
            { opacity: 1, duration: 0.35, ease: 'none' },
            step + 0.65,
          )
      } else {
        // Position leads and size follows, which keeps the growing photo clear
        // of the heading.
        line
          .to([photo, copy], { x, duration: 1, ease: 'power2.out' }, step)
          .to(photo, { scale, duration: 1, ease: 'power2.in' }, step)
          .to(meters, { scaleX: scale, duration: 1, ease: 'power2.out' }, step)
          .to(values, { opacity: 0, duration: 0.1, ease: 'none' }, step + 0.3)
          .set(values, { x: valueX }, step + 0.5)
          .to(values, { opacity: 1, duration: 0.15, ease: 'none' }, step + 0.75)
      }
    }
  })
}
