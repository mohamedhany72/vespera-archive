import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
// The address bar of a phone resizes the page all the time. Ignore that.
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger }
