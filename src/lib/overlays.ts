import { createStore } from './store'

export type Overlay = 'bag' | 'menu' | null

const store = createStore<Overlay>(null)

export const useOverlay = store.use
export const openOverlay = (overlay: Exclude<Overlay, null>) =>
  store.set(overlay)
export const closeOverlay = () => store.set(null)
